(()=>{var $h=0,Pu=1,jh=2;var Ca=1,Kh=2,mr=3,bi=0,an=1,Zn=2,bs=0,gr=1,In=2,Iu=3,Lu=4,Qh=5;var Ss=100,ef=101,tf=102,nf=103,sf=104,rf=200,af=201,of=202,lf=203,Du=204,Nu=205,cf=206,uf=207,df=208,hf=209,ff=210,pf=211,mf=212,gf=213,yf=214,zo=0,Go=1,Vo=2,Ks=3,Wo=4,Xo=5,qo=6,Yo=7,Fu=0,xf=1,vf=2,Si=0,Uu=1,Ou=2,ku=3,yr=4,Bu=5,Hu=6,zu=7;var Gu=300,Ms=301,xr=302,El=303,Tl=304,oi=1e3,yi=1001,Zo=1002,en=1003,_f=1004;var Pa=1005;var En=1006,wl=1007;var ki=1008;var Ln=1009,Vu=1010,Wu=1011,vr=1012,Rl=1013,ui=1014,di=1015,hi=1016,Al=1017,Cl=1018,Es=1020,Xu=35902,qu=35899,Yu=1021,Zu=1022,fi=1023,Ni=1026,Bi=1027,Ju=1028,Pl=1029,ns=1030,Il=1031;var Ll=1033,Ia=33776,La=33777,Da=33778,Na=33779,Dl=35840,Nl=35841,Fl=35842,Ul=35843,Ol=36196,kl=37492,Bl=37496,Hl=37488,zl=37489,Fa=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,jl=37816,Kl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Ua=36285,lc=36286;var jr=2300,Jo=2301,ko=2302,yu=2303,xu=2400,vu=2401,_u=2402;var bf=3200;var cc=0,Sf=1,nn="",qt="srgb",Kr="srgb-linear",Qr="linear",Et="srgb";var Bo=7680;var Mf=519,Ef=512,Tf=513,wf=514,$u=515,Rf=516,Af=517,ju=518,Ku=519,Qu=35044;var ed="300 es",Xn=2e3,Qs=2001;function Cm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=er("canvas");return n.style.display="block",n}var hh={},tr=null;function ea(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function Pf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Pf(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Pf(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gs(...n){let e=n.join(" ");e in hh||(hh[e]=!0,We(...n))}function If(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lf={[zo]:zo,[Vo]:qo,[Wo]:Wo,[Ks]:Xo,[Go]:Go,[qo]:Vo,[Yo]:Yo,[Xo]:Ks},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,Yr=Math.PI/180,nr=180/Math.PI;function Hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function td(n,e){return(n%e+e)%e}function Im(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lm(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function Dm(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function Nm(n,e=1){return e-Math.abs(td(n,e*2)-e)}function Fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Um(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Om(n,e){return n+Math.floor(Math.random()*(e-n+1))}function km(n,e){return n+Math.random()*(e-n)}function Bm(n){return n*(.5-Math.random())}function Hm(n){n!==void 0&&(fh=n);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(n){return n*Yr}function Gm(n){return n*nr}function Vm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(n,e){if(e.constructor===Float32Array)return n;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function sd(n,e){if(e.constructor===Float32Array)return n;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ht={DEG2RAD:Yr,RAD2DEG:nr,generateUUID:Hi,clamp:rt,euclideanModulo:td,mapLinear:Im,inverseLerp:Lm,lerp:Zr,damp:Dm,pingpong:Nm,smoothstep:Fm,smootherstep:Um,randInt:Om,randFloat:km,randFloatSpread:Bm,seededRandom:Hm,degToRad:zm,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:nd,setQuaternionFromProperEuler:Xm,normalize:sd,denormalize:id},ud=class ud{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ud.prototype.isVector2=!0;var ue=ud,qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dd=class dd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dd.prototype.isVector3=!0;var L=dd,Yc=new L,ph=new qn,hd=class hd{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],E=s[4],S=s[7],R=s[2],T=s[5],y=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*m+o*E+l*T,r[6]=a*p+o*S+l*y,r[1]=c*_+u*v+d*R,r[4]=c*m+u*E+d*T,r[7]=c*p+u*S+d*y,r[2]=h*_+f*v+g*R,r[5]=h*m+f*E+g*T,r[8]=h*p+f*S+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var Qe=hd,Zc=new Qe,mh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===nn?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var mt=qm();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=er("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Zm=0,$c=new L,pn=class n extends xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,s=yi,r=En,a=ki,o=fi,l=Ln,c=n.DEFAULT_ANISOTROPY,u=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Hi(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Gu;pn.DEFAULT_ANISOTROPY=1;var fd=class fd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(f+1)/2,R=(p+1)/2,T=(u+h)/4,y=(d+_)/4,M=(g+m)/4;return E>S&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=y/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fd.prototype.isVector4=!0;var Dt=fd,jo=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ml=class Ml{constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,$m)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),qi.crossVectors(i,Nn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),qi.crossVectors(i,Nn)),qi.normalize(),uo.crossVectors(Nn,qi),s[0]=qi.x,s[4]=uo.x,s[8]=Nn.x,s[1]=qi.y,s[5]=uo.y,s[9]=Nn.y,s[2]=qi.z,s[6]=uo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],E=i[7],S=i[11],R=i[15],T=s[0],y=s[4],M=s[8],D=s[12],A=s[1],I=s[5],U=s[9],H=s[13],P=s[2],B=s[6],V=s[10],k=s[14],ie=s[3],W=s[7],$=s[11],K=s[15];return r[0]=a*T+o*A+l*P+c*ie,r[4]=a*y+o*I+l*B+c*W,r[8]=a*M+o*U+l*V+c*$,r[12]=a*D+o*H+l*k+c*K,r[1]=u*T+d*A+h*P+f*ie,r[5]=u*y+d*I+h*B+f*W,r[9]=u*M+d*U+h*V+f*$,r[13]=u*D+d*H+h*k+f*K,r[2]=g*T+_*A+m*P+p*ie,r[6]=g*y+_*I+m*B+p*W,r[10]=g*M+_*U+m*V+p*$,r[14]=g*D+_*H+m*k+p*K,r[3]=v*T+E*A+S*P+R*ie,r[7]=v*y+E*I+S*B+R*W,r[11]=v*M+E*U+S*V+R*$,r[15]=v*D+E*H+S*k+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=l*f-c*h,E=o*f-c*d,S=o*h-l*d,R=a*f-c*u,T=a*h-l*u,y=a*d-o*u;return t*(_*v-m*E+p*S)-i*(g*v-m*R+p*T)+s*(g*E-_*R+p*y)-r*(g*S-_*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-i*a,E=t*l-s*a,S=t*c-r*a,R=i*l-s*o,T=i*c-r*o,y=s*c-r*l,M=u*_-d*g,D=u*m-h*g,A=u*p-f*g,I=d*m-h*_,U=d*p-f*_,H=h*p-f*m,P=v*H-E*U+S*I+R*A-T*D+y*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(o*H-l*U+c*I)*B,e[1]=(s*U-i*H-r*I)*B,e[2]=(_*y-m*T+p*R)*B,e[3]=(h*T-d*y-f*R)*B,e[4]=(l*A-a*H-c*D)*B,e[5]=(t*H-s*A+r*D)*B,e[6]=(m*S-g*y-p*E)*B,e[7]=(u*y-h*S+f*E)*B,e[8]=(a*U-o*A+c*M)*B,e[9]=(i*A-t*U-r*M)*B,e[10]=(g*T-_*S+p*v)*B,e[11]=(d*S-u*T-f*v)*B,e[12]=(o*D-a*I-l*M)*B,e[13]=(t*I-i*D+s*M)*B,e[14]=(_*E-g*R-m*v)*B,e[15]=(u*R-d*E+h*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,v=l*c,E=l*u,S=l*d,R=i.x,T=i.y,y=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+S)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(h+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+E)*y,s[9]=(m-v)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,u=1/o,d=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Xn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Xn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ml.prototype.isMatrix4=!0;var wt=Ml,Ns=new L,si=new wt,Jm=new L(0,0,0),$m=new L(1,1,1),qi=new L,uo=new L,Nn=new L,yh=new wt,xh=new qn,Fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,vh=new L,Fs=new qn,Ri=new wt,ho=new L,Br=new L,Km=new L,Qm=new qn,_h=new L(1,0,0),bh=new L(0,1,0),Sh=new L(0,0,1),Mh={type:"added"},e0={type:"removed"},Us={type:"childadded",child:null},jc={type:"childremoved",child:null},tn=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Fi,i=new qn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Qe}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ho.copy(e):ho.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Br,ho,this.up):Ri.lookAt(ho,Br,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),Us.child=e,this.dispatchEvent(Us),Us.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),jc.child=e,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new L(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var at=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=td(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kc(a,r,e+1/3),this.g=Kc(a,r,e),this.b=Kc(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return mt.workingToColorSpace(fn.copy(this),e),Math.round(rt(fn.r*255,0,255))*65536+Math.round(rt(fn.g*255,0,255))*256+Math.round(rt(fn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=qt){mt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(fo);let i=Zr(Yi.h,fo.h,t),s=Zr(Yi.s,fo.s,t),r=Zr(Yi.l,fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ze;ze.NAMES=Df;var na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new L,Ai=new L,Qc=new L,Ci=new L,Os=new L,ks=new L,Eh=new L,eu=new L,tu=new L,nu=new L,iu=new Dt,su=new Dt,ru=new Dt,Li=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Ai.subVectors(i,t),Qc.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Ai),l=ri.dot(Qc),c=Ai.dot(Ai),u=Ai.dot(Qc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Ai.subVectors(e,t),ri.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ri.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),ks.subVectors(r,i),eu.subVectors(e,i);let l=Os.dot(eu),c=ks.dot(eu);if(l<=0&&c<=0)return t.copy(i);tu.subVectors(e,s);let u=Os.dot(tu),d=ks.dot(tu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Os,a);nu.subVectors(e,r);let f=Os.dot(nu),g=ks.dot(nu);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ks,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Eh.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Eh,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(Os,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),po.copy(i.boundingBox)),po.applyMatrix4(e.matrixWorld),this.union(po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),mo.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),Hs.subVectors(e.b,Hr),zs.subVectors(e.c,Hr),Zi.subVectors(Hs,Bs),Ji.subVectors(zs,Hs),ds.subVectors(Bs,zs);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-ds.z,ds.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,ds.z,0,-ds.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-ds.y,ds.x,0];return!au(t,Bs,Hs,zs,mo)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Bs,Hs,zs,mo))?!1:(go.crossVectors(Zi,Ji),t=[go.x,go.y,go.z],au(t,Bs,Hs,zs,mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new L,new L,new L,new L,new L,new L,new L,new L],ai=new L,po=new li,Bs=new L,Hs=new L,zs=new L,Zi=new L,Ji=new L,ds=new L,Hr=new L,mo=new L,go=new L,hs=new L;function au(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xt=new L,yo=new ue,n0=0,Mn=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qu,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}};var sa=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},i0=new li,zr=new L,ou=new L,ys=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):i0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(ou)),this.expandByPoint(zr.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s0=0,Wn=new wt,lu=new tn,Gs=new L,Fn=new li,Gr=new li,Qt=new L,Yt=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cm(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Fn.min,Gr.min),Fn.expandByPoint(Qt),Qt.addVectors(Fn.max,Gr.max),Fn.expandByPoint(Qt)):(Fn.expandByPoint(Gr.min),Fn.expandByPoint(Gr.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qt.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),Qt.add(Gs)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new L,l[D]=new L;let u=new L,d=new L,h=new L,f=new ue,g=new ue,_=new ue,m=new L,p=new L;function v(D,A,I){c[D]=c[A]=c[I]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,A),h.fromBufferAttribute(i,I),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(U),o[D].add(m),o[A].add(m),o[I].add(m),l[D].add(p),l[A].add(p),l[I].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){let I=E[D],U=I.start,H=I.count;for(let P=U,B=U+H;P<B;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new L,R=new L,T=new L,y=new L;function M(D){T.fromBufferAttribute(s,D),y.copy(T);let A=o[D];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),R.crossVectors(y,A);let U=R.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,A=i.count;D<A;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Mn(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qu,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Th(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new L,aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.data.array)}},cu=new L,r0=new L,a0=new Qe,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cu.subVectors(i,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o0=0,vi=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=gr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Vr=new L,Ws=new L,Xs=new L,qs=new ue,Wr=new ue,Nf=new wt,xo=new L,Xr=new L,vo=new L,wh=new ue,uu=new ue,Rh=new ue,ci=class extends tn{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qo(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new aa(i,3,0,!1)),Vs.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;_o(xo.set(-.5,-.5,0),Xs,a,Ws,s,r),_o(Xr.set(.5,-.5,0),Xs,a,Ws,s,r),_o(vo.set(.5,.5,0),Xs,a,Ws,s,r),wh.set(0,0),uu.set(1,0),Rh.set(1,1);let o=e.ray.intersectTriangle(xo,Xr,vo,!1,Vr);if(o===null&&(_o(Xr.set(-.5,.5,0),Xs,a,Ws,s,r),uu.set(0,1),o=e.ray.intersectTriangle(xo,vo,Xr,!1,Vr),o===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Li.getInterpolation(Vr,xo,Xr,vo,wh,uu,Rh,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function _o(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*qs.x-s*qs.y,Wr.y=s*qs.x+r*qs.y):Wr.copy(qs),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(Nf)}var Ii=new L,du=new L,bo=new L,So=new L,ar=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){du.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),So.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=So.dot(this.direction),l=-So.dot(bo),c=So.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(du).addScaledVector(bo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,E=i.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(u),y,M,D,A,I,U,H,P,B,V,k,ie;if(S>=R&&S>=T?(D=l,U=d,B=g,ie=p,l>=0?(y=c,M=u,A=h,I=f,H=_,P=m,V=v,k=E):(y=u,M=c,A=f,I=h,H=m,P=_,V=E,k=v)):R>=T?(D=c,U=h,B=_,ie=v,c>=0?(y=u,M=l,A=f,I=d,H=m,P=g,V=E,k=p):(y=l,M=u,A=d,I=f,H=g,P=m,V=p,k=E)):(D=u,U=f,B=m,ie=E,u>=0?(y=l,M=c,A=d,I=h,H=g,P=_,V=p,k=v):(y=c,M=l,A=h,I=d,H=_,P=g,V=v,k=p)),D===0)return null;let W=y/D,$=M/D,K=1/D,Re=A-W*U,Ne=I-$*U,q=H-W*B,le=P-$*B,we=V-W*ie,Pe=k-$*ie,ge=we*le-Pe*q,Ie=Re*Pe-Ne*we,Tt=q*Ne-le*Re;if(s){if(ge<0||Ie<0||Tt<0)return null}else if((ge<0||Ie<0||Tt<0)&&(ge>0||Ie>0||Tt>0))return null;let ke=ge+Ie+Tt;if(ke===0)return null;let Xe=K*(ge*U+Ie*B+Tt*ie);return(ke>0?Xe<0:Xe>0)?null:this.at(Xe/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new wt,fs=new ar,Mo=new ys,Ch=new L,Eo=new L,To=new L,wo=new L,hu=new L,Ro=new L,Ph=new L,Ao=new L,Ge=class extends tn{constructor(e=new Yt,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(hu.fromBufferAttribute(d,e),a?Ro.addScaledVector(hu,u):Ro.addScaledVector(hu.sub(t),u))}t.add(Ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Mo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Mo,Ch)===null||fs.origin.distanceToSquared(Ch)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=E;S<R;S+=3){let T=o.getX(S),y=o.getX(S+1),M=o.getX(S+2);s=Co(this,p,e,i,c,u,d,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=Co(this,a,e,i,c,u,d,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=E;S<R;S+=3){let T=S,y=S+1,M=S+2;s=Co(this,p,e,i,c,u,d,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,E=m+1,S=m+2;s=Co(this,a,e,i,c,u,d,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function l0(n,e,t,i,s,r,a,o){let l;if(e.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:n}}function Co(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,To),n.getVertexPosition(c,wo);let u=l0(n,e,t,i,Eo,To,wo,Ph);if(u){let d=new L;Li.getBarycoord(Ph,Eo,To,wo,d),s&&(u.uv=Li.getInterpolatedAttribute(s,o,l,c,d,new ue)),r&&(u.uv1=Li.getInterpolatedAttribute(r,o,l,c,d,new ue)),a&&(u.normal=Li.getInterpolatedAttribute(a,o,l,c,d,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};Li.getNormal(Eo,To,wo,h.normal),u.face=h,u.barycoord=d}return u}var el=class extends pn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,u=en,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=new ys,c0=new ue(.5,.5),Po=new L,ji=class{constructor(e=new Pn,t=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,p-g,R-v).normalize(),s[1].setComponents(c+a,f+u,p+g,R+v).normalize(),s[2].setComponents(c+o,f+d,p+_,R+E).normalize(),s[3].setComponents(c-o,f-d,p-_,R-E).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,p-m,R-S).normalize();else if(s[4].setComponents(c-l,f-h,p-m,R-S).normalize(),t===Xn)s[5].setComponents(c+l,f+h,p+m,R+S).normalize();else if(t===Qs)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=c0.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new wt,tl=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var or=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lh=new wt,bu=new ar,Io=new ys,Lo=new L,oa=class extends tn{constructor(e=new Yt,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Lh.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);Lo.fromBufferAttribute(d,m),Dh(Lo,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Lo.fromBufferAttribute(d,g),Dh(Lo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dh(n,e,t,i,s,r,a){let o=bu.distanceSqToPoint(n);if(o<t){let l=new L;bu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends pn{constructor(e=[],t=Ms,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},On=class extends pn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends pn{constructor(e,t,i=ui,s,r,a,o=en,l=en,c,u=Ni,d=1){if(u!==Ni&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Ui{constructor(e,t=ui,i=Ms,s,r,a=en,o=en,l,c=Ni){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function g(_,m,p,v,E,S,R,T,y,M,D){let A=S/y,I=R/M,U=S/2,H=R/2,P=T/2,B=y+1,V=M+1,k=0,ie=0,W=new L;for(let $=0;$<V;$++){let K=$*I-H;for(let Re=0;Re<B;Re++){let Ne=Re*A-U;W[_]=Ne*v,W[m]=K*E,W[p]=P,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=T>0?1:-1,u.push(W.x,W.y,W.z),d.push(Re/y),d.push(1-$/M),k+=1}}for(let $=0;$<M;$++)for(let K=0;K<y;K++){let Re=h+K+B*$,Ne=h+K+B*($+1),q=h+(K+1)+B*($+1),le=h+(K+1)+B*$;l.push(Re,Ne,le),l.push(Ne,q,le),ie+=6}o.addGroup(f,ie,D),f+=ie,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class n extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+r,_=s+1,m=new L,p=new L;for(let v=0;v<=g;v++){let E=0,S=0,R=0,T=0;if(v<=i){let D=v/i,A=D*Math.PI/2;S=-u-e*Math.cos(A),R=e*Math.sin(A),T=-e*Math.cos(A),E=D*d}else if(v<=i+r){let D=(v-i)/r;S=-u+D*t,R=e,T=0,E=d+D*h}else{let D=(v-i-r)/i,A=D*Math.PI/2;S=u+e*Math.sin(A),R=e*Math.cos(A),T=e*Math.sin(A),E=d+h+D*d}let y=Math.max(0,Math.min(1,E/f)),M=0;v===0?M=.5/s:v===g&&(M=-.5/s);for(let D=0;D<=s;D++){let A=D/s,I=A*Math.PI*2,U=Math.sin(I),H=Math.cos(I);p.x=-R*H,p.y=S,p.z=R*U,o.push(p.x,p.y,p.z),m.set(-R*H,T,R*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,y)}if(v>0){let D=(v-1)*_;for(let A=0;A<s;A++){let I=D+A,U=D+A+1,H=v*_+A,P=v*_+A+1;a.push(I,U,H),a.push(U,P,H)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ha=class n extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,u=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function v(){let S=new L,R=new L,T=0,y=(t-e)/i;for(let M=0;M<=r;M++){let D=[],A=M/r,I=A*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,P=H*l+o,B=Math.sin(P),V=Math.cos(P);R.x=I*B,R.y=-A*i+m,R.z=I*V,d.push(R.x,R.y,R.z),S.set(B,y,V).normalize(),h.push(S.x,S.y,S.z),f.push(H,1-A),D.push(g++)}_.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let A=_[D][M],I=_[D+1][M],U=_[D+1][M+1],H=_[D][M+1];(e>0||D!==0)&&(u.push(A,I,H),T+=3),(t>0||D!==r-1)&&(u.push(I,U,H),T+=3)}c.addGroup(p,T,0),p+=T}function E(S){let R=g,T=new ue,y=new L,M=0,D=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let P=U/s*l+o,B=Math.cos(P),V=Math.sin(P);y.x=D*V,y.y=m*A,y.z=D*B,d.push(y.x,y.y,y.z),h.push(0,A,0),T.x=B*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){let H=R+U,P=I+U;S===!0?u.push(P,P+1,H):u.push(P+1,P,H),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new wt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends lr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Nh=new L,Fh=new L,fu=new rd,pu=new rd,mu=new rd,il=class extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),c=Fh);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),fu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),pu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),mu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),pu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),mu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(fu.calc(l),pu.calc(l),mu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function u0(n,e){let t=1-n;return t*t*e}function d0(n,e){return 2*(1-n)*n*e}function h0(n,e){return n*n*e}function Jr(n,e,t,i){return u0(n,e)+d0(n,t)+h0(n,i)}function f0(n,e){let t=1-n;return t*t*t*e}function p0(n,e){let t=1-n;return 3*t*t*n*e}function m0(n,e){return 3*(1-n)*n*n*e}function g0(n,e){return n*n*n*e}function $r(n,e,t,i,s){return f0(n,e)+p0(n,t)+m0(n,i)+g0(n,s)}var fa=class extends kn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends kn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y),$r(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends kn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends kn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends kn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y),Jr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Uh(o,l.x,c.x,u.x,d.x),Uh(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:fa,CubicBezierCurve3:sl,EllipseCurve:lr,LineCurve:pa,LineCurve3:rl,QuadraticBezierCurve:ma,QuadraticBezierCurve3:al,SplineCurve:ga}),ol=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xs=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pa(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ma(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new fa(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ga(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new lr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cr=class extends xs{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xs().fromJSON(s))}return this}};function y0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ff(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=S0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ya(r,a,t,o,l,c,0),a}function Ff(n,e,t,i,s){let r;if(s===D0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Oh(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Oh(a/i|0,n[a],n[a+1],r);return r&&ur(r,r.next)&&(va(r),r=r.next),r}function vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ur(t,t.next)||Ot(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ya(n,e,t,i,s,r,a){if(!n)return;!a&&r&&R0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?v0(n,i,s,r):x0(n)){e.push(l.i,n.i,c.i),va(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=_0(vs(n),e),ya(n,e,t,i,s,r,2)):a===2&&b0(n,e,t,i,s,r):ya(vs(n),e,t,i,s,r,1);break}}}function x0(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&qr(s,o,r,l,a,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function v0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),m=Math.max(u,d,h),p=Mu(f,g,e,t,i),v=Mu(_,m,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=p&&S&&S.z<=v;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&qr(o,u,l,d,c,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,d,c,h,S.x,S.y)&&Ot(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&qr(o,u,l,d,c,h,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,d,c,h,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function _0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ur(i,s)&&Of(i,t,t.next,s)&&xa(i,s)&&xa(s,i)&&(e.push(i.i,t.i,s.i),va(t),va(t.next),t=n=s),t=t.next}while(t!==n);return vs(t)}function b0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&P0(a,o)){let l=kf(a,o);a=vs(a,a.next),l=vs(l,l.next),ya(a,e,t,i,s,r,0),ya(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function S0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ff(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(C0(c))}s.sort(M0);for(let r=0;r<s.length;r++)t=E0(s[r],t);return t}function M0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function E0(n,e){let t=T0(n,e);if(!t)return e;let i=kf(t,n);return vs(i,i.next),vs(t,t.next)}function T0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ur(n,t))return t;do{if(ur(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Uf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);xa(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&w0(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function w0(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function R0(n,e,t,i){let s=n;do s.z===0&&(s.z=Mu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,A0(s)}function A0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Mu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function C0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Uf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function qr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Uf(n,e,t,i,s,r,a,o)}function P0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!I0(n,e)&&(xa(n,e)&&xa(e,n)&&L0(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||ur(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ur(n,e){return n.x===e.x&&n.y===e.y}function Of(n,e,t,i){let s=No(Ot(n,e,t)),r=No(Ot(n,e,i)),a=No(Ot(t,i,n)),o=No(Ot(t,i,e));return!!(s!==r&&a!==o||s===0&&Do(n,t,e)||r===0&&Do(n,i,e)||a===0&&Do(t,n,i)||o===0&&Do(t,e,i))}function Do(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function No(n){return n>0?1:n<0?-1:0}function I0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Of(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xa(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function L0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kf(n,e){let t=Eu(n.i,n.x,n.y),i=Eu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Oh(n,e,t,i){let s=Eu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Tu=class{static triangulate(e,t,i=2){return y0(e,t,i)}},ms=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kh(e),Bh(i,e);let a=e.length;t.forEach(kh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bh(i,t[l]);let o=Tu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _a=class n extends Yt{constructor(e=new cr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:N0,E,S=!1,R,T,y,M;if(p){E=p.getSpacedPoints(u),S=!0,h=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(u,ee),T=new L,y=new L,M=new L}h||(m=0,f=0,g=0,_=0);let D=o.extractPoints(c),A=D.shape,I=D.holes;if(!ms.isClockWise(A)){A=A.reverse();for(let ee=0,he=I.length;ee<he;ee++){let ce=I[ee];ms.isClockWise(ce)&&(I[ee]=ce.reverse())}}function H(ee){let ce=10000000000000001e-36,be=ee[0];for(let xe=1;xe<=ee.length;xe++){let Ve=xe%ee.length,Ae=ee[Ve],Ye=Ae.x-be.x,ct=Ae.y-be.y,nt=Ye*Ye+ct*ct,N=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(be.x),Math.abs(be.y)),yt=ce*N*N;if(nt<=yt){ee.splice(Ve,1),xe--;continue}be=Ae}}H(A),I.forEach(H);let P=I.length,B=A;for(let ee=0;ee<P;ee++){let he=I[ee];A=A.concat(he)}function V(ee,he,ce){return he||Je("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,ce)}let k=A.length;function ie(ee,he,ce){let be,xe,Ve,Ae=ee.x-he.x,Ye=ee.y-he.y,ct=ce.x-ee.x,nt=ce.y-ee.y,N=Ae*Ae+Ye*Ye,yt=Ae*nt-Ye*ct;if(Math.abs(yt)>Number.EPSILON){let it=Math.sqrt(N),ht=Math.sqrt(ct*ct+nt*nt),ve=he.x-Ye/it,xt=he.y+Ae/it,Le=ce.x-nt/ht,Ze=ce.y+ct/ht,w=((Le-ve)*nt-(Ze-xt)*ct)/(Ae*nt-Ye*ct);be=ve+Ae*w-ee.x,xe=xt+Ye*w-ee.y;let x=be*be+xe*xe;if(x<=2)return new ue(be,xe);Ve=Math.sqrt(x/2)}else{let it=!1;Ae>Number.EPSILON?ct>Number.EPSILON&&(it=!0):Ae<-Number.EPSILON?ct<-Number.EPSILON&&(it=!0):Math.sign(Ye)===Math.sign(nt)&&(it=!0),it?(be=-Ye,xe=Ae,Ve=Math.sqrt(N)):(be=Ae,xe=Ye,Ve=Math.sqrt(N/2))}return new ue(be/Ve,xe/Ve)}let W=[];for(let ee=0,he=B.length,ce=he-1,be=ee+1;ee<he;ee++,ce++,be++)ce===he&&(ce=0),be===he&&(be=0),W[ee]=ie(B[ee],B[ce],B[be]);let $=[],K,Re=W.concat();for(let ee=0,he=P;ee<he;ee++){let ce=I[ee];K=[];for(let be=0,xe=ce.length,Ve=xe-1,Ae=be+1;be<xe;be++,Ve++,Ae++)Ve===xe&&(Ve=0),Ae===xe&&(Ae=0),K[be]=ie(ce[be],ce[Ve],ce[Ae]);$.push(K),Re=Re.concat(K)}let Ne;if(m===0)Ne=ms.triangulateShape(B,I);else{let ee=[],he=[];for(let ce=0;ce<m;ce++){let be=ce/m,xe=f*Math.cos(be*Math.PI/2),Ve=g*Math.sin(be*Math.PI/2)+_;for(let Ae=0,Ye=B.length;Ae<Ye;Ae++){let ct=V(B[Ae],W[Ae],Ve);Ie(ct.x,ct.y,-xe),be===0&&ee.push(ct)}for(let Ae=0,Ye=P;Ae<Ye;Ae++){let ct=I[Ae];K=$[Ae];let nt=[];for(let N=0,yt=ct.length;N<yt;N++){let it=V(ct[N],K[N],Ve);Ie(it.x,it.y,-xe),be===0&&nt.push(it)}be===0&&he.push(nt)}}Ne=ms.triangulateShape(ee,he)}let q=Ne.length,le=g+_;for(let ee=0;ee<k;ee++){let he=h?V(A[ee],Re[ee],le):A[ee];S?(y.copy(R.normals[0]).multiplyScalar(he.x),T.copy(R.binormals[0]).multiplyScalar(he.y),M.copy(E[0]).add(y).add(T),Ie(M.x,M.y,M.z)):Ie(he.x,he.y,0)}for(let ee=1;ee<=u;ee++)for(let he=0;he<k;he++){let ce=h?V(A[he],Re[he],le):A[he];S?(y.copy(R.normals[ee]).multiplyScalar(ce.x),T.copy(R.binormals[ee]).multiplyScalar(ce.y),M.copy(E[ee]).add(y).add(T),Ie(M.x,M.y,M.z)):Ie(ce.x,ce.y,d/u*ee)}for(let ee=m-1;ee>=0;ee--){let he=ee/m,ce=f*Math.cos(he*Math.PI/2),be=g*Math.sin(he*Math.PI/2)+_;for(let xe=0,Ve=B.length;xe<Ve;xe++){let Ae=V(B[xe],W[xe],be);Ie(Ae.x,Ae.y,d+ce)}for(let xe=0,Ve=I.length;xe<Ve;xe++){let Ae=I[xe];K=$[xe];for(let Ye=0,ct=Ae.length;Ye<ct;Ye++){let nt=V(Ae[Ye],K[Ye],be);S?Ie(nt.x,nt.y+E[u-1].y,E[u-1].x+ce):Ie(nt.x,nt.y,d+ce)}}}we(),Pe();function we(){let ee=s.length/3;if(h){let he=0,ce=k*he;for(let be=0;be<q;be++){let xe=Ne[be];Tt(xe[2]+ce,xe[1]+ce,xe[0]+ce)}he=u+m*2,ce=k*he;for(let be=0;be<q;be++){let xe=Ne[be];Tt(xe[0]+ce,xe[1]+ce,xe[2]+ce)}}else{for(let he=0;he<q;he++){let ce=Ne[he];Tt(ce[2],ce[1],ce[0])}for(let he=0;he<q;he++){let ce=Ne[he];Tt(ce[0]+k*u,ce[1]+k*u,ce[2]+k*u)}}i.addGroup(ee,s.length/3-ee,0)}function Pe(){let ee=s.length/3,he=0;ge(B,he),he+=B.length;for(let ce=0,be=I.length;ce<be;ce++){let xe=I[ce];ge(xe,he),he+=xe.length}i.addGroup(ee,s.length/3-ee,1)}function ge(ee,he){let ce=ee.length;for(;--ce>=0;){let be=ce,xe=ce-1;xe<0&&(xe=ee.length-1);for(let Ve=0,Ae=u+m*2;Ve<Ae;Ve++){let Ye=k*Ve,ct=k*(Ve+1),nt=he+be+Ye,N=he+xe+Ye,yt=he+xe+ct,it=he+be+ct;ke(nt,N,yt,it)}}}function Ie(ee,he,ce){l.push(ee),l.push(he),l.push(ce)}function Tt(ee,he,ce){Xe(ee),Xe(he),Xe(ce);let be=s.length/3,xe=v.generateTopUV(i,s,be-3,be-2,be-1);qe(xe[0]),qe(xe[1]),qe(xe[2])}function ke(ee,he,ce,be){Xe(ee),Xe(he),Xe(be),Xe(he),Xe(ce),Xe(be);let xe=s.length/3,Ve=v.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);qe(Ve[0]),qe(Ve[1]),qe(Ve[3]),qe(Ve[1]),qe(Ve[2]),qe(Ve[3])}function Xe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function qe(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return F0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Su[s.type]().fromJSON(s)),new n(i,e.options)}},N0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-d),new ue(h,1-g),new ue(_,1-p)]:[new ue(o,1-l),new ue(u,1-d),new ue(f,1-g),new ue(m,1-p)]}};function F0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class n extends Yt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new L,h=new ue,f=new L,g=new L,_=new L,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let E=i+v*u*s,S=Math.sin(E),R=Math.cos(E);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*S,d.y=e[T].y,d.z=e[T].x*R,a.push(d.x,d.y,d.z),h.x=v/t,h.y=T/(e.length-1),o.push(h.x,h.y);let y=l[3*T+0]*S,M=l[3*T+1],D=l[3*T+0]*R;c.push(y,M,D)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,R=S,T=S+e.length,y=S+e.length+1,M=S+1;r.push(R,T,M),r.push(y,M,T)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ki=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let E=0;E<c;E++){let S=E*d-r;g.push(S,-v,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let E=v+c*p,S=v+c*(p+1),R=v+1+c*(p+1),T=v+1+c*p;f.push(E,S,T),f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nt=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new L,h=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],E=p/i,S=a+E*o,R=e*Math.cos(S),T=Math.sqrt(e*e-R*R),y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let D=M/t,A=s+D*r;d.x=-T*Math.cos(A),d.y=R,d.z=T*Math.sin(A),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(D+y,1-E),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let E=u[p][v+1],S=u[p][v],R=u[p+1][v],T=u[p+1][v+1];(p!==0||a>0)&&f.push(E,S,T),(p!==i-1||l<Math.PI)&&f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new L,f=new L,g=new L;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hh(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Ts(n[t]);for(let s in i)e[s]=i[s]}return e}function Hh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ad(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Bf={clone:Ts,merge:mn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ll=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var cl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends Qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=e,o=2*t-i;break;case _u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,l=2*i-t;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+v*a[c+R]+E*a[l+R]+S*a[d+R];return r}},hl=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},fl=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pl=class extends Qi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*h+g*2,v=d[p],E=d[p+1],S=e*h+g*2,R=u[S],T=u[S+1],y=H0(i,t,v,R,s);r[g]=Hf(y,_,E,T,m)}return r}};function Hf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function B0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function H0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Hf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=B0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fo(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fo(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fo(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Jo;var es=class extends Bn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};gl.prototype.ValueTypeName="number";var yl=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Bn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=jr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="vector";var Ho={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Vh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Vh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vh(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new vl,hr=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,_l=class extends hr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ho.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Zs.get(a);d===void 0&&(d=[],Zs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=er("img");function l(){u(),t&&t(this);let d=Zs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ho.remove(`image:${e}`);let h=Zs.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ho.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ea=class extends hr{constructor(e){super(e)}load(e,t,i,s){let r=new pn,a=new _l(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ta=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends Ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new wt,Wh=new L,Xh=new L,bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new L,Oo=new qn,gi=new L,wa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Oo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Uo,Oo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Oo,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new L,qh=new ue,Yh=new ue,Sn=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Yh),t.subVectors(Yh,qh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ra=class extends wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends bl{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,$s=1,pr=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Js,$s,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Js,$s,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Js,$s,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Js,$s,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",z0=new RegExp("["+od+"]","g"),ld="[^"+od+"]",G0="[^"+od.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",ld),W0=/(WCOD+)?/.source.replace("WCOD",G0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),Y0=new RegExp("^"+V0+W0+X0+q0+"$"),Z0=["material","materials","bones","map"],Ru=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=Y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Ru;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qb=new Float32Array(1);var Zh=new wt,Aa=class{constructor(e,t,i=0,s=1/0){this.ray=new ar(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(e,t=!0,i=[]){return Au(e,this,i,t),i.sort(Jh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,i,t);return i.sort(Jh),i}};function Jh(n,e){return n.distance-e.distance}function Au(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],e,t,!0)}}var pd=class pd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};pd.prototype.isMatrix2=!0;var Cu=pd;function cd(n,e,t,i){let s=J0(i);switch(t){case Yu:return n*e;case Ju:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case ns:return n*e*2/s.components*s.byteLength;case Il:return n*e*2/s.components*s.byteLength;case Zu:return n*e*3/s.components*s.byteLength;case fi:return n*e*4/s.components*s.byteLength;case Ll:return n*e*4/s.components*s.byteLength;case Ia:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case kl:case Hl:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Fa:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ua:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J0(n){switch(n){case Ln:case Vu:return{byteLength:1,components:1};case vr:case Wu:case hi:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case ui:case Rl:case di:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function j0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,$g=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_y=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,gx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,_x=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:K0,alphahash_pars_fragment:Q0,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:hg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:yg,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:_g,common:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Mg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:wg,colorspace_fragment:Rg,colorspace_pars_fragment:Ag,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Vg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:zg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:$g,lights_fragment_maps:jg,lights_fragment_end:Kg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:ay,map_particle_pars_fragment:oy,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:uy,morphcolor_vertex:dy,morphnormal_vertex:hy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:yy,normal_pars_vertex:xy,normal_vertex:vy,normalmap_pars_fragment:_y,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:My,iridescence_pars_fragment:Ey,opaque_fragment:Ty,packing:wy,premultiplied_alpha_fragment:Ry,project_vertex:Ay,dithering_fragment:Cy,dithering_pars_fragment:Py,roughnessmap_fragment:Iy,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Fy,shadowmask_pars_fragment:Uy,skinbase_vertex:Oy,skinning_pars_vertex:ky,skinning_vertex:By,skinnormal_vertex:Hy,specularmap_fragment:zy,specularmap_pars_fragment:Gy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:$y,background_vert:jy,background_frag:Ky,backgroundCube_vert:Qy,backgroundCube_frag:ex,cube_vert:tx,cube_frag:nx,depth_vert:ix,depth_frag:sx,distance_vert:rx,distance_frag:ax,equirect_vert:ox,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:hx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:yx,meshnormal_frag:xx,meshphong_vert:vx,meshphong_frag:_x,meshphysical_vert:bx,meshphysical_frag:Sx,meshtoon_vert:Mx,meshtoon_frag:Ex,points_vert:Tx,points_frag:wx,shadow_vert:Rx,shadow_frag:Ax,sprite_vert:Cx,sprite_frag:Px},Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ei={basic:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:mn([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ei.physical={uniforms:mn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var dc={r:0,b:0,g:0},Ix=new wt,up=new Qe;up.set(-1,0,0,0,1,0,0,0,1);function Lx(n,e,t,i,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function g(v){let E=!1,S=f(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,E){let S=f(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ge(new Oi(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Ts(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=mt.getTransfer(S.colorSpace)!==Et,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ge(new Ki(2,2),new _i({name:"BackgroundMaterial",uniforms:Ts(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,E){v.getRGB(dc,ad(n)),t.buffers.color.setClear(dc.r,dc.g,dc.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Dx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,U,H,P,B){let V=!1,k=d(I,P,H,U);r!==k&&(r=k,c(r.object)),V=f(I,P,H,B),V&&g(I,P,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(I,U,H,P),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,U,H,P){let B=P.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let k=I.isInstancedMesh===!0?I.id:0,ie=V[k];ie===void 0&&(ie={},V[k]=ie);let W=ie[H.id];W===void 0&&(W={},ie[H.id]=W);let $=W[B];return $===void 0&&($=h(l()),W[B]=$),$}function h(I){let U=[],H=[],P=[];for(let B=0;B<t;B++)U[B]=0,H[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,U,H,P){let B=r.attributes,V=U.attributes,k=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=B[W],Re=V[W];if(Re===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),K===void 0||K.attribute!==Re||Re&&K.data!==Re.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function g(I,U,H,P){let B={},V=U.attributes,k=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=V[W];K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let Re={};Re.attribute=K,K&&K.data&&(Re.data=K.data),B[W]=Re,k++}r.attributes=B,r.attributesNum=k,r.index=P}function _(){let I=r.newAttributes;for(let U=0,H=I.length;U<H;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){let H=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;H[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),B[I]!==U&&(n.vertexAttribDivisor(I,U),B[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let H=0,P=U.length;H<P;H++)U[H]!==I[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(I,U,H,P,B,V,k){k===!0?n.vertexAttribIPointer(I,U,H,B,V):n.vertexAttribPointer(I,U,H,P,B,V)}function S(I,U,H,P){_();let B=P.attributes,V=H.getAttributes(),k=U.defaultAttributeValues;for(let ie in V){let W=V[ie];if(W.location>=0){let $=B[ie];if($===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let K=$.normalized,Re=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let q=Ne.buffer,le=Ne.type,we=Ne.bytesPerElement,Pe=le===n.INT||le===n.UNSIGNED_INT||$.gpuType===Rl;if($.isInterleavedBufferAttribute){let ge=$.data,Ie=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Tt=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke,ge.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ke=0;ke<W.locationSize;ke++)E(W.location+ke,Re/W.locationSize,le,K,Ie*we,(Tt+Re/W.locationSize*ke)*we,Pe)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)p(W.location+ge,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<W.locationSize;ge++)m(W.location+ge);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ge=0;ge<W.locationSize;ge++)E(W.location+ge,Re/W.locationSize,le,K,Re*we,Re/W.locationSize*ge*we,Pe)}}else if(k!==void 0){let K=k[ie];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}v()}function R(){D();for(let I in i){let U=i[I];for(let H in U){let P=U[H];for(let B in P){let V=P[B];for(let k in V)u(V[k].object),delete V[k];delete P[B]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let H in U){let P=U[H];for(let B in P){let V=P[B];for(let k in V)u(V[k].object),delete V[k];delete P[B]}}delete i[I.id]}function y(I){for(let U in i){let H=i[U];for(let P in H){let B=H[P];if(B[I.id]===void 0)continue;let V=B[I.id];for(let k in V)u(V[k].object),delete V[k];delete B[I.id]}}}function M(I){for(let U in i){let H=i[U],P=I.isInstancedMesh===!0?I.id:0,B=H[P];if(B!==void 0){for(let V in B){let k=B[V];for(let ie in k)u(k[ie].object),delete k[ie];delete B[V]}delete H[P],Object.keys(H).length===0&&delete i[U]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Nx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==fi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Ln&&y!==di&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:R,samples:T}}function Ux(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Pn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,E=v*4,S=p.clippingState||null;l.value=S,S=u(g,h,E,f);for(let R=0;R!==E;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ba=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:bs});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=En),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Gf=256,Ox=3,kx=20,dp=256,hp=16,Bx=3,Hx=new L,zx=new ze,Ha=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Ge(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(zx));let m=new pr(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,nd(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===xr?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Vf(e,!1,!1),i=Math.log2(e)-Ox;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Bx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Vf(n,e,t){return new Ba(n,{minFilter:ki,generateMipmaps:e,type:hi,colorSpace:Kr,depthBuffer:t})}function za(n,e,t){return new _i({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:an,blending:bs,depthTest:!1,depthWrite:!1})}function Gx(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function Vx(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function Wx(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kx}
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
	`)}function Wf(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xf(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===El||f===Tl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Ba(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===El||f===Tl,_=f===Ms||f===xr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Ha(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ha(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===El?h.mapping=Ms:f===Tl&&(h.mapping=xr),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function qx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function Yx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?ra:sa,S=new E(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let y=_.array;p=_.version;for(let M=0,D=0;M<v;M+=3){let A=y[M+0],I=y[M+1],U=y[M+2];R[D++]=A,R[D++]=I,R[D++]=I,R[D++]=U,R[D++]=U,R[D++]=A}}else{p=m.version;for(let y=0,M=0;y<v;y+=3){let D=y+0,A=y+1,I=y+2;R[M++]=D,R[M++]=A,R[M++]=A,R[M++]=I,R[M++]=I,R[M++]=D}}S.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Zx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,e,t){let i=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*R*4*d),y=new ta(T,S,R,d);y.type=di,y.needsUpdate=!0;let M=E*4;for(let A=0;A<d;A++){let I=m[A],U=p[A],H=v[A],P=S*R*4*A;for(let B=0;B<I.count;B++){let V=B*M;f===!0&&(s.fromBufferAttribute(I,B),T[P+V+0]=s.x,T[P+V+1]=s.y,T[P+V+2]=s.z,T[P+V+3]=0),g===!0&&(s.fromBufferAttribute(U,B),T[P+V+4]=s.x,T[P+V+5]=s.y,T[P+V+6]=s.z,T[P+V+7]=0),_===!0&&(s.fromBufferAttribute(H,B),T[P+V+8]=s.x,T[P+V+9]=s.y,T[P+V+10]=s.z,T[P+V+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new ue(S,R)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function jx(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Kx={[Uu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[yr]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function Qx(n,e,t,i,s,r){let a=new Un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Yt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ge(u,d),f=new Ra(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,E=[],S=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),l!==null&&l.setSize(R,T);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(R,T)}},this.setEffects=function(R){E=R,S=E.length>0&&E[0].isRenderPass===!0;let T=a.width,y=a.height;E.length>0&&o===null&&(o=new Un(T,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(T,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ui(T,y),r===!0&&(c.format=Bi,c.type=Es)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<E.length;D++){let A=E[D];A.setSize&&A.setSize(T,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(R,T){if(m||R.toneMapping===Si&&E.length===0)return!1;if(v=T,T!==null){let y=T.width,M=T.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Si,!0},this.hasRenderPass=function(){return S},this.end=function(R,T){R.toneMapping=p,m=!0;let y=a,M=o;for(let D=0;D<E.length;D++){let A=E[D];A.enabled!==!1&&(A.render(R,M,y,T),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,d.defines={},mt.getTransfer(g)===Et&&(d.defines.SRGB_TRANSFER="");let D=Kx[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(v),R.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var fp=new pn,pp=new Ui(1,1),mp=new ca(1),gp=new ta,yp=new Ko,xp=new la,qf=[],Yf=[],Zf=new Float32Array(16),Jf=new Float32Array(9),$f=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qf[s];if(r===void 0&&(r=new Float32Array(s),qf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pc(n,e){let t=Yf[e];t===void 0&&(t=new Int32Array(e),Yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;$f.set(i),n.uniformMatrix2fv(this.addr,!1,$f),Jt(t,i)}}function rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),Jt(t,i)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),Jt(t,i)}}function ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function mc(n){return n.version===0&&(n.compareFunction=Ku,n.needsUpdate=!0),n}function mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mc(pp):r=fp,t.setTexture2D(e||r,s)}function gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||yp,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mc(mp):r=xp,t.setTextureCube(e||r,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gp,s)}function vv(n){switch(n){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return hv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return xv}}function _v(n,e){n.uniform1fv(this.addr,e)}function bv(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function Sv(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function Mv(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tv(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wv(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rv(n,e){n.uniform1iv(this.addr,e)}function Av(n,e){n.uniform2iv(this.addr,e)}function Cv(n,e){n.uniform3iv(this.addr,e)}function Pv(n,e){n.uniform4iv(this.addr,e)}function Iv(n,e){n.uniform1uiv(this.addr,e)}function Lv(n,e){n.uniform2uiv(this.addr,e)}function Dv(n,e){n.uniform3uiv(this.addr,e)}function Nv(n,e){n.uniform4uiv(this.addr,e)}function Fv(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=mc(pp):a=fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Uv(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yp,r[a])}function Ov(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mc(mp):a=xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=pc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gp,r[a])}function Bv(n){switch(n){case 5126:return _v;case 35664:return bv;case 35665:return Sv;case 35666:return Mv;case 35674:return Ev;case 35675:return Tv;case 35676:return wv;case 5124:case 35670:return Rv;case 35667:case 35671:return Av;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}var yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},md=/(\w+)(\])?(\[|\.)?/g;function jf(n,e){n.seq.push(e),n.map[e.id]=e}function Hv(n,e,t){let i=n.name,s=i.length;for(md.lastIndex=0;;){let r=md.exec(i),a=md.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(t,c===void 0?new yd(o,n,e):new xd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new vd(o),jf(t,d)),t=d}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zv=37297,Gv=0;function Vv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Qf=new Qe;function Wv(n){mt._getMatrix(Qf,mt.workingColorSpace,n);let e=`mat3( ${Qf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Vv(n.getShaderSource(e),o)}else return r}function Xv(n,e){let t=Wv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qv={[Uu]:"Linear",[Ou]:"Reinhard",[ku]:"Cineon",[yr]:"ACESFilmic",[Hu]:"AgX",[zu]:"Neutral",[Bu]:"Custom"};function Yv(n,e){let t=qv[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new L;function Zv(){mt.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function $v(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ka(n){return n!==""}function tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(n){return n.replace(Kv,Qv)}function Qv(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(e_,t_)}function t_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var n_={[Ca]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function i_(n){return n_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[xr]:"ENVMAP_MODE_REFRACTION"};function r_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function o_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a_[n.combine]||"ENVMAP_BLENDING_NONE"}function l_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=i_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(t),d=o_(t),h=Jv(t),f=$v(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(_=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ot.tonemapping_pars_fragment:"",t.toneMapping!==Si?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),a=_d(a),a=tp(a,t),a=np(a,t),o=_d(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,E=p+m+o,S=Kf(s,s.VERTEX_SHADER,v),R=Kf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(R)||"",P=I.trim(),B=U.trim(),V=H.trim(),k=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,R);else{let W=ep(s,S,"vertex"),$=ep(s,R,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?We("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(ie=!1);ie&&(A.diagnostics={runnable:k,programLog:P,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(R),y=new _r(s,g),M=jv(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,zv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var c_=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sd(e),t.set(e,i)),i}},Sd=class{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}};function u_(n){return n===ns||n===Fa||n===Ua}function d_(n,e,t,i,s,r){let a=new sr,o=new bd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,D,A,I,U){let H=A.fog,P=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||B,V),ie=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=$!==void 0?$.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let Ne,q,le,we;if(ie){let ye=Ei[ie];Ne=ye.vertexShader,q=ye.fragmentShader}else{Ne=y.vertexShader,q=y.fragmentShader;let ye=o.getVertexShaderStage(y),st=o.getFragmentShaderStage(y);o.update(y,ye,st),le=ye.id,we=st.id}let Pe=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,Tt=I.isBatchedMesh===!0,ke=!!y.map,Xe=!!y.matcap,qe=!!k,ee=qe&&k.isPMREMTexture===!0,he=!!y.aoMap,ce=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Ve=!!y.displacementMap,Ae=!!y.emissiveMap,Ye=!!y.metalnessMap,ct=!!y.roughnessMap,nt=y.anisotropy>0,N=y.clearcoat>0,yt=y.diffuseRoughness>0,it=y.dispersion>0,ht=y.retroreflectivity>0,ve=y.iridescence>0,xt=y.sheen>0,Le=y.transmission>0,Ze=nt&&!!y.anisotropyMap,w=N&&!!y.clearcoatMap,x=N&&!!y.clearcoatNormalMap,O=N&&!!y.clearcoatRoughnessMap,te=yt&&!!y.diffuseRoughnessMap,Q=ve&&!!y.iridescenceMap,de=ve&&!!y.iridescenceThicknessMap,fe=xt&&!!y.sheenColorMap,Y=xt&&!!y.sheenRoughnessMap,j=!!y.specularMap,pe=!!y.specularColorMap,C=!!y.specularIntensityMap,J=Le&&!!y.transmissionMap,Z=Le&&!!y.thicknessMap,me=!!y.gradientMap,ae=!!y.alphaMap,oe=y.alphaTest>0,Be=!!y.alphaHash,Ke=!!y.extensions,se=Si;y.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ce=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,et={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:q,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Tt,batchingColor:Tt&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:Xe,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ce.length-1:null,envMapSize:ee?Ce[0].width:null,aoMap:he,lightMap:ce,bumpMap:be,normalMap:xe,displacementMap:Ve,emissiveMap:Ae,normalMapObjectSpace:xe&&y.normalMapType===Sf,normalMapTangentSpace:xe&&y.normalMapType===cc,packedNormalMap:xe&&y.normalMapType===cc&&u_(y.normalMap.format),metalnessMap:Ye,roughnessMap:ct,anisotropy:nt,anisotropyMap:Ze,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:yt,diffuseRoughnessMap:te,dispersion:it,retroreflection:ht,iridescence:ve,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:xt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:j,specularColorMap:pe,specularIntensityMap:C,transmission:Le,transmissionMap:J,thicknessMap:Z,gradientMap:me,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:Be,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:he&&f(y.aoMap.channel),lightMapUv:ce&&f(y.lightMap.channel),bumpMapUv:be&&f(y.bumpMap.channel),normalMapUv:xe&&f(y.normalMap.channel),displacementMapUv:Ve&&f(y.displacementMap.channel),emissiveMapUv:Ae&&f(y.emissiveMap.channel),metalnessMapUv:Ye&&f(y.metalnessMap.channel),roughnessMapUv:ct&&f(y.roughnessMap.channel),anisotropyMapUv:Ze&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:pe&&f(y.specularColorMap.channel),specularIntensityMapUv:C&&f(y.specularIntensityMap.channel),transmissionMapUv:J&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||nt),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(ke||ae),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Ae&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zn,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=h[y.type],D;if(M){let A=Ei[M];D=Bf.clone(A.uniforms)}else D=y.uniforms;return D}function E(y,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new l_(n,M,y,s),c.push(D),u.set(M,D)),D}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function h_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function f_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let E=o(h,f,g,_,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(h,f,g,_,m,p){let v=o(h,f,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||f_),i.length>1&&i.sort(f||rp),s.length>1&&s.sort(f||rp)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function p_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ap,n.set(i,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function m_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function g_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y_=0;function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v_(n){let e=new m_,t=g_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new wt,a=new wt;function o(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,E=0,S=0,R=0,T=0,y=0,M=0,D=0,A=0;c.sort(x_);for(let U=0,H=c.length;U<H;U++){let P=c[U],B=P.color,V=P.intensity,k=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ns?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);A++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=ie;let Re=$.getViewportCount();for(let Ne=0;Ne<Re;Ne++)i.sunShadowMatrix[_+Ne]=$.getMatrix(Ne),i.sunShadowCascade[_+Ne]=$._cascadeData[Ne];_+=Re,g++}i.sun[f]=W,f++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[v]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,$.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=ie,y++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=W,E++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=P.shadow.matrix,T++}i.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[S]=W,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==E||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==M||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=A,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=v,I.rectAreaLength=E,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=A,i.version=y_++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(S.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function op(n){let e=new v_(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function __(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(n),e.set(s,[o])):r>=a.length?(o=new op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`,M_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],E_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lp=new wt,Oa=new L,gd=new L;function T_(n,e,t){let i=new ji,s=new ue,r=new ue,a=new Dt,o=new cl,l=new ul,c={},u=t.maxTextureSize,d={[bi]:an,[an]:bi,[Zn]:Zn},h=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let p=this.type;this.render=function(T,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Kh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let D=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(bs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=T.length;P<B;P++){let V=T[P],k=V.shadow;if(k===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ie=k.getFrameExtents();s.multiply(ie),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===mr){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(s.x,s.y,{format:ns,type:hi,minFilter:En,magFilter:En,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Ui(s.x,s.y,di),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en}else V.isPointLight?(k.map=new Ba(s.x),k.map.depthTexture=new ca(s.x,ui)):(k.map=new Un(s.x,s.y),k.map.depthTexture=new Ui(s.x,s.y,ui)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Ni,this.type===Ca?(k.map.depthTexture.compareFunction=W?ju:$u,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,M);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Re=0;Re<$;Re++){let Ne=k.getCamera(Re);if(V.isPointLight){let q=k.camera,le=k.matrix,we=V.distance||q.far;we!==q.far&&(q.far=we,q.updateProjectionMatrix()),Oa.setFromMatrixPosition(V.matrixWorld),q.position.copy(Oa),gd.copy(q.position),gd.add(M_[Re]),q.up.copy(E_[Re]),q.lookAt(gd),q.updateMatrixWorld(),le.makeTranslation(-Oa.x,-Oa.y,-Oa.z),lp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(lp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(k.map),n.clear());let q=k.getViewport(Re);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=k.getFrustum(Re),S(y,M,Ne,V,K,this.type)}k.isPointLightShadow!==!0&&this.type===mr&&v(k,M),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,A,I)};function v(T,y){let M=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Un(s.x,s.y,{format:ns,type:hi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,M,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,M,f,_,null)}function E(T,y,M,D){let A=null,I=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let B=P[H];B===void 0&&(B=A.clone(),P[H]=B,y.addEventListener("dispose",R)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,D===mr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function S(T,y,M,D,A,I){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===mr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=e.update(T),B=T.material;if(Array.isArray(B)){let V=P.groups;for(let k=0,ie=V.length;k<ie;k++){let W=V[k],$=B[W.materialIndex];if($&&$.visible){let K=E(T,$,D,I);T.onBeforeShadow(n,T,y,M,P,K,W),n.renderBufferDirect(M,null,P,K,T,W),T.onAfterShadow(n,T,y,M,P,K,W)}}}else if(B.visible){let V=E(T,B,D,I);T.onBeforeShadow(n,T,y,M,P,V,null),n.renderBufferDirect(M,null,P,V,T,null),T.onAfterShadow(n,T,y,M,P,V,null)}}let H=T.children;for(let P=0,B=H.length;P<B;P++)S(H[P],y,M,D,A,I)}function R(T){T.target.removeEventListener("dispose",R);for(let M in c){let D=c[M],A=T.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function w_(n,e){function t(){let C=!1,J=new Dt,Z=null,me=new Dt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!C&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){C=ae},setClear:function(ae,oe,Be,Ke,se){se===!0&&(ae*=Ke,oe*=Ke,Be*=Ke),J.set(ae,oe,Be,Ke),me.equals(J)===!1&&(n.clearColor(ae,oe,Be,Ke),me.copy(J))},reset:function(){C=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,Z=null,me=null,ae=null;return{setReversed:function(oe){if(J!==oe){let Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),J=oe;let Ke=ae;ae=null,this.setClear(Ke)}},getReversed:function(){return J},setTest:function(oe){oe?ge(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(oe){Z!==oe&&!C&&(n.depthMask(oe),Z=oe)},setFunc:function(oe){if(J&&(oe=Lf[oe]),me!==oe){switch(oe){case zo:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case qo:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=oe}},setLocked:function(oe){C=oe},setClear:function(oe){ae!==oe&&(ae=oe,J&&(oe=1-oe),n.clearDepth(oe))},reset:function(){C=!1,Z=null,me=null,ae=null,J=!1}}}function s(){let C=!1,J=null,Z=null,me=null,ae=null,oe=null,Be=null,Ke=null,se=null;return{setTest:function(Ce){C||(Ce?ge(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!C&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,et,ye){(Z!==Ce||me!==et||ae!==ye)&&(n.stencilFunc(Ce,et,ye),Z=Ce,me=et,ae=ye)},setOp:function(Ce,et,ye){(oe!==Ce||Be!==et||Ke!==ye)&&(n.stencilOp(Ce,et,ye),oe=Ce,Be=et,Ke=ye)},setLocked:function(Ce){C=Ce},setClear:function(Ce){se!==Ce&&(n.clearStencil(Ce),se=Ce)},reset:function(){C=!1,J=null,Z=null,me=null,ae=null,oe=null,Be=null,Ke=null,se=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,S=null,R=null,T=null,y=null,M=new ze(0,0,0),D=0,A=!1,I=null,U=null,H=null,P=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ie=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=ie>=2);let $=null,K={},Re=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),q=new Dt().fromArray(Re),le=new Dt().fromArray(Ne);function we(C,J,Z,me){let ae=new Uint8Array(4),oe=n.createTexture();n.bindTexture(C,oe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Z;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(J+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return oe}let Pe={};Pe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(Ks),be(!1),xe(Pu),ge(n.CULL_FACE),he(bs);function ge(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ie(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Tt(C,J){return h[C]!==J?(n.bindFramebuffer(C,J),h[C]=J,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=J),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=J),!0):!1}function ke(C,J){let Z=g,me=!1;if(C){Z=f.get(J),Z===void 0&&(Z=[],f.set(J,Z));let ae=C.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Be=ae.length;oe<Be;oe++)Z[oe]=n.COLOR_ATTACHMENT0+oe;Z.length=ae.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function Xe(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let qe={[Ss]:n.FUNC_ADD,[ef]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};qe[nf]=n.MIN,qe[sf]=n.MAX;let ee={[rf]:n.ZERO,[af]:n.ONE,[of]:n.SRC_COLOR,[Du]:n.SRC_ALPHA,[ff]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[Nu]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[uf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function he(C,J,Z,me,ae,oe,Be,Ke,se,Ce){if(C===bs){m===!0&&(Ie(n.BLEND),m=!1);return}if(m===!1&&(ge(n.BLEND),m=!0),C!==Qh){if(C!==p||Ce!==A){if((v!==Ss||R!==Ss)&&(n.blendEquation(n.FUNC_ADD),v=Ss,R=Ss),Ce)switch(C){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",C);break}else switch(C){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case In:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",C);break}E=null,S=null,T=null,y=null,M.set(0,0,0),D=0,p=C,A=Ce}return}ae=ae||J,oe=oe||Z,Be=Be||me,(J!==v||ae!==R)&&(n.blendEquationSeparate(qe[J],qe[ae]),v=J,R=ae),(Z!==E||me!==S||oe!==T||Be!==y)&&(n.blendFuncSeparate(ee[Z],ee[me],ee[oe],ee[Be]),E=Z,S=me,T=oe,y=Be),(Ke.equals(M)===!1||se!==D)&&(n.blendColor(Ke.r,Ke.g,Ke.b,se),M.copy(Ke),D=se),p=C,A=!1}function ce(C,J){C.side===Zn?Ie(n.CULL_FACE):ge(n.CULL_FACE);let Z=C.side===an;J&&(Z=!Z),be(Z),C.blending===gr&&C.transparent===!1?he(bs):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ae(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function xe(C){C!==$h?(ge(n.CULL_FACE),C!==U&&(C===Pu?n.cullFace(n.BACK):C===jh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),U=C}function Ve(C){C!==H&&(k&&n.lineWidth(C),H=C)}function Ae(C,J,Z){C?(ge(n.POLYGON_OFFSET_FILL),(P!==J||B!==Z)&&(P=J,B=Z,a.getReversed()&&(J=-J,Z=-Z),n.polygonOffset(J,Z))):Ie(n.POLYGON_OFFSET_FILL)}function Ye(C){C?ge(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function ct(C){C===void 0&&(C=n.TEXTURE0+V-1),$!==C&&(n.activeTexture(C),$=C)}function nt(C,J,Z){Z===void 0&&($===null?Z=n.TEXTURE0+V-1:Z=$);let me=K[Z];me===void 0&&(me={type:void 0,texture:void 0},K[Z]=me),(me.type!==C||me.texture!==J)&&($!==Z&&(n.activeTexture(Z),$=Z),n.bindTexture(C,J||Pe[C]),me.type=C,me.texture=J)}function N(){let C=K[$];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function ht(){try{n.texSubImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function ve(){try{n.texSubImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function Ze(){try{n.texStorage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function w(){try{n.texStorage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function x(){try{n.texImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function O(){try{n.texImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function te(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function Q(C,J){d[C]!==J&&(n.pixelStorei(C,J),d[C]=J)}function de(C){q.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function fe(C){le.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),le.copy(C))}function Y(C,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let me=Z.get(C);me===void 0&&(me=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,me,me),Z.set(C,me))}function j(C,J,Z){let ae=c.get(J).get(C);l[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,K={},h={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,S=null,R=null,T=null,y=null,M=new ze(0,0,0),D=0,A=!1,I=null,U=null,H=null,P=null,B=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Ie,bindFramebuffer:Tt,drawBuffers:ke,useProgram:Xe,setBlending:he,setMaterial:ce,setFlipSided:be,setCullFace:xe,setLineWidth:Ve,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:ct,bindTexture:nt,unbindTexture:N,compressedTexImage2D:yt,compressedTexImage3D:it,texImage2D:x,texImage3D:O,pixelStorei:Q,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:Ze,texStorage3D:w,texSubImage2D:ht,texSubImage3D:ve,compressedTexSubImage2D:xt,compressedTexSubImage3D:Le,scissor:de,viewport:fe,reset:pe}}function R_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):er("canvas")}function v(w,x,O){let te=1,Q=Ze(w);if((Q.width>O||Q.height>O)&&(te=O/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(te*Q.width),fe=Math.floor(te*Q.height);h===void 0&&(h=p(de,fe));let Y=x?p(de,fe):h;return Y.width=de,Y.height=fe,Y.getContext("2d").drawImage(w,0,0,de,fe),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+fe+")."),Y}else return"data"in w&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,x,O,te,Q,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8),O===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),O===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),x===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8),O===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),O===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(O===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),O===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){let j=de?Qr:mt.getTransfer(Q);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=j===Et?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),O===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(w,x){let O;return w?x===null||x===ui||x===Es?O=n.DEPTH24_STENCIL8:x===di?O=n.DEPTH32F_STENCIL8:x===vr&&(O=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===Es?O=n.DEPTH_COMPONENT24:x===di?O=n.DEPTH_COMPONENT32F:x===vr&&(O=n.DEPTH_COMPONENT16),O}function M(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);i.get(w).__ref=x,g.add(x),_.register(w,x,x)}function A(w){let x=i.get(w).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function I(w){H(w.target)}function U(w){P(w.target)}function H(w){w.removeEventListener("dispose",I),A(w),V(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",U),A(w),ie(w)}function B(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):H(x))}g.clear(),d.clear()}function V(w){let x=i.get(w);if(x.__webglInit===void 0)return;let O=w.source,te=f.get(O);if(te){let Q=te[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(w),Object.keys(te).length===0&&f.delete(O)}i.remove(w)}function k(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let O=w.source,te=f.get(O);delete te[x.__cacheKey],a.memory.textures--}function ie(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&H(O),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let de=0;de<x.__webglFramebuffer[Q].length;de++)n.deleteFramebuffer(x.__webglFramebuffer[Q][de]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=w.textures;for(let Q=0,de=te.length;Q<de;Q++){let fe=i.get(te[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(w)}let W=0;function $(){W=0}function K(){return W}function Re(w){W=w}function Ne(){let w=W;return w>=s.maxTextures&&We("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function le(w,x){let O=i.get(w);if(w.isVideoTexture&&xt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let te=w.image;if(te===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(O,w,x);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function we(w,x){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ce(O,w,x);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function Pe(w,x){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ce(O,w,x);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function ge(w,x){let O=i.get(w);if(w.version>0&&O.__version!==w.version){be(O,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}let Ie={[oi]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},Tt={[en]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},ke={[Ef]:n.NEVER,[Ku]:n.ALWAYS,[Tf]:n.LESS,[$u]:n.LEQUAL,[wf]:n.EQUAL,[ju]:n.GEQUAL,[Rf]:n.GREATER,[Af]:n.NOTEQUAL};function Xe(w,x){if(x.type===di&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===En||x.magFilter===wl||x.magFilter===Pa||x.magFilter===ki||x.minFilter===En||x.minFilter===wl||x.minFilter===Pa||x.minFilter===ki)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ie[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ie[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ie[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Tt[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Tt[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ke[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===en||x.minFilter!==Pa&&x.minFilter!==ki||x.type===di&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function qe(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",I),D(x));let te=x.source,Q=f.get(te);Q===void 0&&(Q={},f.set(te,Q));let de=q(x);if(de!==w.__cacheKey){Q[de]===void 0&&(Q[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[de].usedTimes++;let fe=Q[w.__cacheKey];fe!==void 0&&(Q[w.__cacheKey].usedTimes--,fe.usedTimes===0&&k(x)),w.__cacheKey=de,w.__webglTexture=Q[de].texture}return O}function ee(w,x,O){return Math.floor(Math.floor(w/O)/x)}function he(w,x,O,te){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,O,te,x.data);else{de.sort((C,J)=>C.start-J.start);let fe=0;for(let C=1;C<de.length;C++){let J=de[fe],Z=de[C],me=J.start+J.count,ae=ee(Z.start,x.width,4),oe=ee(J.start,x.width,4);Z.start<=me+1&&ae===oe&&ee(Z.start+Z.count-1,x.width,4)===ae?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++fe,de[fe]=Z)}de.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let C=0,J=de.length;C<J;C++){let Z=de[C],me=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),oe=me%x.width,Be=Math.floor(me/x.width),Ke=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,oe,Be,Ke,se,O,te,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function ce(w,x,O){let te=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=n.TEXTURE_3D);let Q=qe(w,x),de=x.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+O);let fe=i.get(de);if(de.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=mt.getPrimaries(mt.workingColorSpace),Ce=x.colorSpace===nn?null:mt.getPrimaries(x.colorSpace),et=x.colorSpace===nn||se===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let j=v(x.image,!1,s.maxTextureSize);j=Le(x,j);let pe=r.convert(x.format,x.colorSpace),C=r.convert(x.type),J=T(x.internalFormat,pe,C,x.normalized,x.colorSpace,x.isVideoTexture);Xe(te,x);let Z,me=x.mipmaps,ae=x.isVideoTexture!==!0,oe=fe.__version===void 0||Q===!0,Be=de.dataReady,Ke=M(x,j);if(x.isDepthTexture)J=y(x.format===Bi,x.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,J,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,pe,C,null));else if(x.isDataTexture)if(me.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Ke,J,me[0].width,me[0].height);for(let se=0,Ce=me.length;se<Ce;se++)Z=me[se],ae?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,pe,C,Z.data);x.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,Ke,J,j.width,j.height),Be&&he(x,j,pe,C)):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,pe,C,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,J,me[0].width,me[0].height,j.depth);for(let se=0,Ce=me.length;se<Ce;se++)if(Z=me[se],x.format!==fi)if(pe!==null)if(ae){if(Be)if(x.layerUpdates.size>0){let et=cd(Z.width,Z.height,x.format,x.type);for(let ye of x.layerUpdates){let st=Z.data.subarray(ye*et/Z.data.BYTES_PER_ELEMENT,(ye+1)*et/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ye,Z.width,Z.height,1,pe,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,pe,C,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Ke,J,me[0].width,me[0].height);for(let se=0,Ce=me.length;se<Ce;se++)Z=me[se],x.format!==fi?pe!==null?ae?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,pe,C,Z.data)}else if(x.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,J,j.width,j.height,j.depth),Be)if(x.layerUpdates.size>0){let se=cd(j.width,j.height,x.format,x.type);for(let Ce of x.layerUpdates){let et=j.data.subarray(Ce*se/j.data.BYTES_PER_ELEMENT,(Ce+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,j.width,j.height,1,pe,C,et)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,C,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,j.width,j.height,j.depth,0,pe,C,j.data);else if(x.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,Ke,J,j.width,j.height,j.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,C,j.data)):t.texImage3D(n.TEXTURE_3D,0,J,j.width,j.height,j.depth,0,pe,C,j.data);else if(x.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,Ke,J,j.width,j.height);else{let se=j.width,Ce=j.height;for(let et=0;et<Ke;et++)t.texImage2D(n.TEXTURE_2D,et,J,se,Ce,0,pe,C,null),se>>=1,Ce>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(x),se.onpaint=Ce=>{let et=Ce.changedElements;for(let ye of d)et.includes(ye.image)&&(ye.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let et=n.RGBA,ye=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,ye,st,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ae&&oe){let se=Ze(me[0]);t.texStorage2D(n.TEXTURE_2D,Ke,J,se.width,se.height)}for(let se=0,Ce=me.length;se<Ce;se++)Z=me[se],ae?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,pe,C,Z):t.texImage2D(n.TEXTURE_2D,se,J,pe,C,Z);x.generateMipmaps=!1}else if(ae){if(oe){let se=Ze(j);t.texStorage2D(n.TEXTURE_2D,Ke,J,se.width,se.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,C,j)}else t.texImage2D(n.TEXTURE_2D,0,J,pe,C,j);E(x)&&x.mipmapsAutoUpdate===!0&&S(te),fe.__version=de.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function be(w,x,O){if(x.image.length!==6)return;let te=qe(w,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let de=i.get(Q);if(Q.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+O);let fe=mt.getPrimaries(mt.workingColorSpace),Y=x.colorSpace===nn?null:mt.getPrimaries(x.colorSpace),j=x.colorSpace===nn||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,J=[];for(let ye=0;ye<6;ye++)!pe&&!C?J[ye]=v(x.image[ye],!0,s.maxCubemapSize):J[ye]=C?x.image[ye].image:x.image[ye],J[ye]=Le(x,J[ye]);let Z=J[0],me=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),oe=T(x.internalFormat,me,ae,x.normalized,x.colorSpace),Be=x.isVideoTexture!==!0,Ke=de.__version===void 0||te===!0,se=Q.dataReady,Ce=M(x,Z);Xe(n.TEXTURE_CUBE_MAP,x);let et;if(x.isDepthTexture){if(oe=y(x.format===Bi,x.type),Ke)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,Z.width,Z.height,0,me,ae,null)}else if(pe){Be&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,oe,Z.width,Z.height);for(let ye=0;ye<6;ye++){et=J[ye].mipmaps;for(let st=0;st<et.length;st++){let bt=et[st];x.format!==fi?me!==null?Be?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,bt.width,bt.height,me,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,oe,bt.width,bt.height,0,bt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,0,0,bt.width,bt.height,me,ae,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st,oe,bt.width,bt.height,0,me,ae,bt.data)}}}else{if(et=x.mipmaps,Be&&Ke){et.length>0&&Ce++;let ye=Ze(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,oe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(C){Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,J[ye].width,J[ye].height,me,ae,J[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,J[ye].width,J[ye].height,0,me,ae,J[ye].data);for(let st=0;st<et.length;st++){let Qn=et[st].image[ye].image;Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,Qn.width,Qn.height,me,ae,Qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,oe,Qn.width,Qn.height,0,me,ae,Qn.data)}}else{Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,me,ae,J[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,oe,me,ae,J[ye]);for(let st=0;st<et.length;st++){let bt=et[st];Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,0,0,me,ae,bt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,st+1,oe,me,ae,bt.image[ye])}}}E(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function xe(w,x,O,te,Q,de){let fe=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),j=T(O.internalFormat,fe,Y,O.normalized,O.colorSpace),pe=i.get(x),C=i.get(O);if(C.__renderTarget=x,!pe.__hasExternalTextures){let J=Math.max(1,x.width>>de),Z=Math.max(1,x.height>>de);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,j,J,Z,x.depth,0,fe,Y,null):t.texImage2D(Q,de,j,J,Z,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ve(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,C.__webglTexture,0,ht(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,C.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(w,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let te=x.depthTexture,Q=te&&te.isDepthTexture?te.type:null,de=y(x.stencilBuffer,Q),fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(x),de,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(x),de,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,de,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,w)}else{let te=x.textures;for(let Q=0;Q<te.length;Q++){let de=te[Q],fe=r.convert(de.format,de.colorSpace),Y=r.convert(de.type),j=T(de.internalFormat,fe,Y,de.normalized,de.colorSpace);ve(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(x),j,x.width,x.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(x),j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(w,x,O){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let de=te?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||de.width!==x.width||de.height!==x.height)&&(de.width=x.width,de.height=x.height,x.depthTexture.needsUpdate=!0),te?ge(x.depthTexture,0):le(x.depthTexture,0);let fe=Q.__webglTexture,Y=ht(x),j=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,pe=x.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ni)ve(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else if(x.depthTexture.format===Bi)ve(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(w){let x=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=te}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)Ae(x.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Ae(x.__webglFramebuffer[0],w,0):Ae(x.__webglFramebuffer,w,0);else if(O){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=n.createRenderbuffer(),Ve(x.__webglDepthbuffer[te],w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ve(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,x,O){let te=i.get(w);x!==void 0&&xe(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ye(w)}function nt(w){let x=w.texture,O=i.get(w),te=i.get(x);w.addEventListener("dispose",U),D(w);let Q=w.textures,de=w.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=x.version,a.memory.textures++),de){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let j=0;j<x.mipmaps.length;j++)O.__webglFramebuffer[Y][j]=n.createFramebuffer()}else O.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[Y]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,j=Q.length;Y<j;Y++){let pe=i.get(Q[Y]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ve(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let j=Q[Y];O.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let pe=r.convert(j.format,j.colorSpace),C=r.convert(j.type),J=T(j.internalFormat,pe,C,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Z=ht(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)xe(O.__webglFramebuffer[Y][j],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else xe(O.__webglFramebuffer[Y],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,j=Q.length;Y<j;Y++){let pe=Q[Y],C=i.get(pe),J=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),Xe(J,pe),xe(O.__webglFramebuffer,w,pe,n.COLOR_ATTACHMENT0+Y,J,0),E(pe)&&S(J)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Xe(Y,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)xe(O.__webglFramebuffer[j],w,x,n.COLOR_ATTACHMENT0,Y,j);else xe(O.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,Y,0);E(x)?S(Y):x.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ye(w)}function N(w){let x=w.textures;for(let O=0,te=x.length;O<te;O++){let Q=x[O];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let de=R(w),fe=i.get(Q).__webglTexture;t.bindTexture(de,fe),S(de),t.unbindTexture()}}}let yt=[];function it(w){if(w.samples>0){if(ve(w)===!1){let x=w.textures,O=w.width,te=w.height,Q=n.COLOR_BUFFER_BIT,de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(w),Y=x.length>1;if(Y)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let C=i.get(x[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,O,te,0,0,O,te,Q,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&yt.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let C=i.get(x[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Le(w,x){let O=w.colorSpace,te=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Kr&&O!==nn&&(mt.getTransfer(O)===Et?(te!==fi||Q!==Ln)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",O)),x}function Ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=Re,this.setTexture2D=le,this.setTexture2DArray=we,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=ct,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ve,this.dispose=B}function A_(n,e){function t(i,s=nn){let r,a=mt.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Wu)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===fi)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===Ia||i===La||i===Da||i===Na)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Nl||i===Fl||i===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===kl||i===Bl||i===Hl||i===zl||i===Fa||i===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===kl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hl)return r.COMPRESSED_R11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===jl||i===Kl||i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===Ua||i===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _i({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends xi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Md,p={},v=t.getContextAttributes(),E=null,S=null,R=[],T=[],y=new ue,M=null,D=null,A=new Sn;A.viewport=new Dt;let I=new Sn;I.viewport=new Dt;let U=[A,I],H=new Sl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=R[q];return le===void 0&&(le=new rr,R[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=R[q];return le===void 0&&(le=new rr,R[q]=le),le.getGripSpace()},this.getHand=function(q){let le=R[q];return le===void 0&&(le=new rr,R[q]=le),le.getHandSpace()};function V(q){let le=T.indexOf(q.inputSource);if(le===-1)return;let we=R[le];we!==void 0&&(we.update(q.inputSource,q.frame,c||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ie);for(let q=0;q<R.length;q++){let le=T[q];le!==null&&(T[q]=null,R[q].disconnect(le))}P=null,B=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,S=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Pe=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=v.stencil?Bi:Ni,Pe=v.stencil?Es:ui);let Ie={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Un(h.textureWidth,h.textureHeight,{format:fi,type:Ln,depthTexture:new Ui(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Un(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(q){for(let le=0;le<q.removed.length;le++){let we=q.removed[le],Pe=T.indexOf(we);Pe>=0&&(T[Pe]=null,R[Pe].disconnect(we))}for(let le=0;le<q.added.length;le++){let we=q.added[le],Pe=T.indexOf(we);if(Pe===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=T.length){T.push(we),Pe=Ie;break}else if(T[Ie]===null){T[Ie]=we,Pe=Ie;break}if(Pe===-1)break}let ge=R[Pe];ge&&ge.connect(we)}}function W(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,we=q.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(we=m.depthFar)),H.near=I.near=A.near=le,H.far=I.far=A.far=we,(P!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,B=H.far),H.layers.mask=q.layers.mask|6,A.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let Pe=q.parent,ge=H.cameras;W(H,Pe);for(let Ie=0;Ie<ge.length;Ie++)W(ge[Ie],Pe);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),$(q,H,Pe)};function $(q,le,we){we===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=nr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let K=null;function Re(q,le){if(u=le.getViewerPose(c||a),g=le,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;we.length!==H.cameras.length&&(H.cameras.length=0,Pe=!0);for(let ke=0;ke<we.length;ke++){let Xe=we[ke],qe=null;if(f!==null)qe=f.getViewport(Xe);else{let he=d.getViewSubImage(h,Xe);qe=he.viewport,ke===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let ee=U[ke];ee===void 0&&(ee=new Sn,ee.layers.enable(ke),ee.viewport=new Dt,U[ke]=ee),ee.matrix.fromArray(Xe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Xe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(qe.x,qe.y,qe.width,qe.height),ke===0&&(H.matrix.copy(ee.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Pe===!0&&H.cameras.push(ee)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ke=d.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<we.length;ke++){let Xe=we[ke].camera;if(Xe){let qe=p[Xe];qe||(qe=new ua,p[Xe]=qe);let ee=d.getCameraImage(Xe);qe.sourceTexture=ee}}}}for(let we=0;we<R.length;we++){let Pe=T[we],ge=R[we];Pe!==null&&ge!==void 0&&ge.update(Pe,le,c||a)}K&&K(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ne=new cp;Ne.setAnimationLoop(Re),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},I_=new wt,vp=new Qe;vp.set(-1,0,0,0,1,0,0,0,1);function L_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ad(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,S=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D_(n,e,t,i){let s={},r={};function a(v,E){let S=E.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let R=E.program;i.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let E=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,y=S.length;T<y;T++){let M=S[T];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)u(M[D],T,D,R);else u(M,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,E,S,R){if(h(v,E,S,R)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let A=y[D],I=_(A,!0);d(A,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function d(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function h(v,E,S,R){let T=v.value,y=E+"_"+S;if(Array.isArray(T)){R[y]===void 0&&(R[y]=[]);let M=R[y],D=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(D=!0);return D}return f(T,R,y)}function f(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let R=E[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let E=v.uniforms,S=0,R=16;for(let y=0,M=E.length;y<M;y++){let D=Array.isArray(E[y])?E[y]:[E[y]];for(let A=0,I=D.length;A<I;A++){let U=D[A],H=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(E[y])||Array.isArray(U.value),B=S;for(let k=0,ie=H.length;k<ie;k++){let W=H[k],$=_(W,P),K=S%R,Re=K%$.boundary,Ne=K+Re;S+=Re,Ne!==0&&R-Ne<$.storage&&(S+=R-Ne),k===0&&(B=S),S+=$.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let T=S%R;return T>0&&(S+=R-T),v.__size=S,v.__cache={},this}function _(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):We("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let E=v.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function F_(){return Mi===null&&(Mi=new el(N_,16,16,ns,hi),Mi.name="DFG_LUT",Mi.minFilter=En,Mi.magFilter=En,Mi.wrapS=yi,Mi.wrapT=yi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var fc=class{constructor(e={}){let{canvas:t=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Ll,Il,Pl]),p=new Set([Ln,ui,vr,Es,Al,Cl]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,T=null,y=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,H=null,P=null,B=null;this._outputColorSpace=qt;let V=0,k=0,ie=null,W=-1,$=null,K=new Dt,Re=new Dt,Ne=null,q=new ze(0),le=0,we=t.width,Pe=t.height,ge=1,Ie=null,Tt=null,ke=new Dt(0,0,we,Pe),Xe=new Dt(0,0,we,Pe),qe=!1,ee=new ji,he=new tl,ce=!1,be=!1,xe=new wt,Ve=new L,Ae=new Dt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function nt(){return ie===null?ge:1}let N=i;function yt(b,F){return t.getContext(b,F)}let it,ht,ve,xt,Le,Ze,w,x,O,te,Q,de,fe,Y,j,pe,C,J,Z,me,ae,oe,Be;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){let F="webgl2";if(N=yt(F,b),N===null)throw yt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(b){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Je("WebGLRenderer: "+b.message),b}function Ke(){it=new qx(N),it.init(),ae=new A_(N,it),ht=new Fx(N,it,e,ae),ve=new w_(N,it),ht.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),H=N.createFramebuffer(),P=N.createFramebuffer(),B=N.createFramebuffer(),xt=new Jx(N),Le=new h_,Ze=new R_(N,it,ve,Le,ht,ae,xt),w=new Xx(A),x=new j0(N),oe=new Dx(N,x),O=new Yx(N,x,xt,oe),te=new jx(N,O,x,oe,xt),J=new $x(N,ht,Ze),j=new Ux(Le),Q=new d_(A,w,it,ht,oe,j),de=new L_(A,Le),fe=new p_,Y=new __(it),C=new Lx(A,w,ve,te,g,l),pe=new T_(A,te,ht),Be=new D_(N,xt,ht,ve),Z=new Nx(N,it,xt),me=new Zx(N,it,xt),xt.programs=Q.programs,A.capabilities=ht,A.extensions=it,A.properties=Le,A.renderLists=fe,A.shadowMap=pe,A.state=ve,A.info=xt}_!==Ln&&(D=new Qx(_,t.width,t.height,o,s,r));let se=new Ed(A,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=it.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=it.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(b){b!==void 0&&(ge=b,this.setSize(we,Pe,!1))},this.getSize=function(b){return b.set(we,Pe)},this.setSize=function(b,F,X=!0){if(se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}we=b,Pe=F,t.width=Math.floor(b*ge),t.height=Math.floor(F*ge),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(we*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(b,F,X){we=b,Pe=F,ge=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Ln){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,F,X,z){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,F,X,z),ve.viewport(K.copy(ke).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,F,X,z){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,F,X,z),ve.scissor(Re.copy(Xe).multiplyScalar(nt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){ve.setScissorTest(qe=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let z=0;if(b){let G=!1;if(ie!==null){let Se=ie.texture.format;G=m.has(Se)}if(G){let Se=ie.texture.type,De=p.has(Se),_e=C.getClearColor(),Te=C.getClearAlpha(),He=_e.r,tt=_e.g,ft=_e.b;De?(v[0]=He,v[1]=tt,v[2]=ft,v[3]=Te,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=He,E[1]=tt,E[2]=ft,E[3]=Te,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}F&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C.dispose(),fe.dispose(),Y.dispose(),Ze.dispose(),Le.dispose(),w.dispose(),te.dispose(),O.dispose(),oe.dispose(),Be.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Nr),se.removeEventListener("sessionend",ti),jt.stop()};function Ce(b){b.preventDefault(),ea("WebGLRenderer: Context Lost."),I=!0}function et(){ea("WebGLRenderer: Context Restored."),I=!1;let b=xt.autoReset,F=pe.enabled,X=pe.autoUpdate,z=pe.needsUpdate,G=pe.type;Ke(),xt.autoReset=b,pe.enabled=F,pe.autoUpdate=X,pe.needsUpdate=z,pe.type=G}function ye(b){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let F=b.target;F.removeEventListener("dispose",st),bt(F)}function bt(b){Qn(b),Le.remove(b)}function Qn(b){let F=Le.get(b).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,z,G,Se){F===null&&(F=Ye);let De=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=mi(b,F,X,z,G);ve.setMaterial(z,De);let Te=X.index,He=1;if(z.wireframe===!0){if(Te=O.getWireframeAttribute(X),Te===void 0)return;He=2}let tt=X.drawRange,ft=X.attributes.position,Fe=tt.start*He,pt=(tt.start+tt.count)*He;Se!==null&&(Fe=Math.max(Fe,Se.start*He),pt=Math.min(pt,(Se.start+Se.count)*He)),Te!==null?(Fe=Math.max(Fe,0),pt=Math.min(pt,Te.count)):ft!=null&&(Fe=Math.max(Fe,0),pt=Math.min(pt,ft.count));let Wt=pt-Fe;if(Wt<0||Wt===1/0)return;oe.setup(G,z,_e,X,Te);let Pt,At=Z;if(Te!==null&&(Pt=x.get(Te),At=me,At.setIndex(Pt)),G.isMesh)z.wireframe===!0?(ve.setLineWidth(z.wireframeLinewidth*nt()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(G.isLine){let un=z.linewidth;un===void 0&&(un=1),ve.setLineWidth(un*nt()),G.isLineSegments?At.setMode(N.LINES):G.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else G.isPoints?At.setMode(N.POINTS):G.isSprite&&At.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(it.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let un=G._multiDrawStarts,Ue=G._multiDrawCounts,_n=G._multiDrawCount,St=Te?x.get(Te).bytesPerElement:1,cs=Le.get(z).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)cs.setValue(N,"_gl_DrawID",dn),At.render(un[dn]/St,Ue[dn])}else if(G.isInstancedMesh)At.renderInstances(Fe,Wt,G.count);else if(X.isInstancedBufferGeometry){let un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,un);At.renderInstances(Fe,Wt,Ue)}else At.render(Fe,Wt)};function ei(b,F,X,z){U!==null&&b.isNodeMaterial&&U.setObject(z,b),ce===!0&&j.setState(b,X,!1),b.transparent===!0&&b.side===Zn&&b.forceSinglePass===!1?(b.side=an,b.needsUpdate=!0,An(b,F,z),b.side=bi,b.needsUpdate=!0,An(b,F,z),b.side=Zn):An(b,F,z)}this.compile=function(b,F,X=null){X===null&&(X=b),U!==null&&U.renderStart(b,F,X),T=Y.get(X),T.init(F),M.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),be=this.localClippingEnabled,ce=j.init(this.clippingPlanes,be),ce===!0&&j.setGlobalState(this.clippingPlanes,F),U!==null&&pe.render(T.state.shadowsArray,X,F);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let _e=Se[De];ei(_e,X,F,G),z.add(_e)}else ei(Se,X,F,G),z.add(Se)}),T=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(b,F,X=null){let z=this.compile(b,F,X);return new Promise(G=>{function Se(){if(z.forEach(function(De){let Te=Le.get(De).currentProgram;(Te===void 0||Te.isReady())&&z.delete(De)}),z.size===0){G(b);return}setTimeout(Se,10)}it.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let wn=null;function Rn(b){wn&&wn(b)}function Nr(){jt.stop()}function ti(){jt.start()}let jt=new cp;jt.setAnimationLoop(Rn),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(b){wn=b,se.setAnimationLoop(b),b===null?jt.stop():jt.start()},se.addEventListener("sessionstart",Nr),se.addEventListener("sessionend",ti),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,F);let X=se.enabled===!0&&se.isPresenting===!0,z=D!==null&&(ie===null||X)&&D.begin(A,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,F,ie),T=Y.get(b,M.length),T.init(F),T.state.textureUnits=Ze.getTextureUnits(),M.push(T),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):ee.setFromProjectionMatrix(xe,Xn,F.reversedDepth),be=this.localClippingEnabled,ce=j.init(this.clippingPlanes,be),R=fe.get(b,y.length),R.init(),y.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&cn(De,F,-1/0,A.sortObjects)}cn(b,F,0,A.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&R.sort(Ie,Tt),ct=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ct&&C.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&j.beginShadows();let G=T.state.shadowsArray;if(pe.render(G,b,F),ce===!0&&j.endShadows(),(z&&D.hasRenderPass())===!1){let De=R.opaque,_e=R.transmissive;if(T.setupLights(),F.isArrayCamera){let Te=F.cameras;if(_e.length>0)for(let He=0,tt=Te.length;He<tt;He++){let ft=Te[He];ni(De,_e,b,ft)}ct&&C.render(b);for(let He=0,tt=Te.length;He<tt;He++){let ft=Te[He];Fr(R,b,ft,ft.viewport)}}else _e.length>0&&ni(De,_e,b,F),ct&&C.render(b),Fr(R,b,F)}ie!==null&&k===0&&(Ze.updateMultisampleRenderTarget(ie),Ze.updateRenderTargetMipmap(ie)),z&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,F),oe.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(T=M[M.length-1],Ze.setTextureUnits(T.state.textureUnits),ce===!0&&j.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,U!==null&&U.renderEnd()};function cn(b,F,X,z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let De=F.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(De)){z&&Ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let _e=te.update(b),Te=b.material;Te.visible&&R.push(b,_e,Te,X,Ae.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let De=F.isArrayCamera?he:ee;if(!b.frustumCulled||b.intersectsFrustum(De)){let _e=te.update(b),Te=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ae.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ae.copy(_e.boundingSphere.center)),Ae.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray(Te)){let He=_e.groups;for(let tt=0,ft=He.length;tt<ft;tt++){let Fe=He[tt],pt=Te[Fe.materialIndex];pt&&pt.visible&&R.push(b,_e,pt,X,Ae.z,Fe,F)}}else Te.visible&&R.push(b,_e,Te,X,Ae.z,null,F)}}}let Se=b.children;for(let De=0,_e=Se.length;De<_e;De++)cn(Se[De],F,X,z)}function Fr(b,F,X,z){let{opaque:G,transmissive:Se,transparent:De}=b;T.setupLightsView(X),ce===!0&&j.setGlobalState(A.clippingPlanes,X),z&&ve.viewport(K.copy(z)),G.length>0&&yn(G,F,X),Se.length>0&&yn(Se,F,X),De.length>0&&yn(De,F,X),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ni(b,F,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Fe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:Fe?hi:Ln,minFilter:ki,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Se=T.state.transmissionRenderTarget[z.id],De=z.viewport||K;Se.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),Te=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(q),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),ct&&C.render(X);let tt=A.toneMapping;A.toneMapping=Si;let ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ce===!0&&j.setGlobalState(A.clippingPlanes,z),yn(b,X,z),Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se),it.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let pt=0,Wt=F.length;pt<Wt;pt++){let Pt=F[pt],{object:At,geometry:un,material:Ue,group:_n}=Pt;if(Ue.side===Zn&&At.layers.test(z.layers)){let St=Ue.side;Ue.side=an,Ue.needsUpdate=!0,xn(At,X,z,un,Ue,_n),Ue.side=St,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se))}A.setRenderTarget(_e,Te,He),A.setClearColor(q,le),ft!==void 0&&(z.viewport=ft),A.toneMapping=tt}function yn(b,F,X){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Se=b.length;G<Se;G++){let De=b[G],{object:_e,geometry:Te,group:He}=De,tt=De.material;tt.allowOverride===!0&&z!==null&&(tt=z),_e.layers.test(X.layers)&&xn(_e,F,X,Te,tt,He)}}function xn(b,F,X,z,G,Se){U!==null&&G.isNodeMaterial&&U.setObject(b,G),b.onBeforeRender(A,F,X,z,G,Se),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,F,X,z,b,Se),G.transparent===!0&&G.side===Zn&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Se),G.side=bi,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Se),G.side=Zn):A.renderBufferDirect(X,F,z,G,b,Se),b.onAfterRender(A,F,X,z,G,Se)}function Ur(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function An(b,F,X){F.isScene!==!0&&(F=Ye);let z=Le.get(b),G=T.state.lights,Se=T.state.shadowsArray,De=G.state.version,_e=Q.getParameters(b,G.state,Se,F,X,T.state.lightProbeGridArray),Te=Q.getProgramCacheKey(_e),He=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=w.get(b.envMap||z.environment,tt),z.envMapRotation=z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",st),He=new Map,z.programs=He,z.programVariants=new Map);let ft=He.get(Te);if(ft!==void 0){if(z.currentProgram===ft&&z.lightsStateVersion===De)return Or(b,_e),ft}else _e.uniforms=Q.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,X,_e),b.onBeforeCompile(_e,A),ft=Q.acquireProgram(_e,Te),He.set(Te,ft),z.uniforms=_e.uniforms;let Fe=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=j.uniform),Or(b,_e),z.needsLights=Cn(b),z.lightsStateVersion=De,z.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Ur(T.state.lightProbeGridArray),z.currentProgram=ft,z.uniformsList=null,ft}function Gn(b,F,X,z,G){let Se=Le.get(b),De=Se.currentProgram.id+","+z+","+G,_e=Se.programVariants.get(De);return _e===void 0?(_e=An(b,F,X),Se.programVariants.set(De,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=z,Se.toneMapping=G),_e}function vn(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=_r.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Or(b,F){let X=Le.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function mi(b,F,X,z,G){F.isScene!==!0&&(F=Ye),Ze.resetTextureUnits();let Se=F.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,_e=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,He=w.get(z.envMap||De,Te),tt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ft=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!X.morphAttributes.position,pt=!!X.morphAttributes.normal,Wt=!!X.morphAttributes.color,Pt=Si;z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Pt=A.toneMapping);let At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=At!==void 0?At.length:0,Ue=Le.get(z),_n=T.state.lights;if(ce===!0&&(be===!0||b!==$)){let Ut=b===$&&z.id===W;j.setState(z,b,Ut)}let St=!1,cs=!1;z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&Ue.batching===!1||!G.isBatchedMesh&&Ue.batching===!0||G.isBatchedMesh&&Ue.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ue.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ue.instancing===!1||!G.isInstancedMesh&&Ue.instancing===!0||G.isSkinnedMesh&&Ue.skinning===!1||!G.isSkinnedMesh&&Ue.skinning===!0||G.isInstancedMesh&&Ue.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ue.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ue.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ue.instancingMorph===!1&&G.morphTexture!==null||Ue.envMap!==He||z.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==j.numPlanes||Ue.numIntersection!==j.numIntersection)||Ue.vertexAlphas!==tt||Ue.vertexTangents!==ft||Ue.morphTargets!==Fe||Ue.morphNormals!==pt||Ue.morphColors!==Wt||Ue.morphTargetsCount!==un||Ue.numLightProbeGrids!==Ur(T.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==_e||Ue.toneMapping!==Pt)&&(cs=!0):(St=!0,Ue.__version=z.version);let dn=Ue.currentProgram;(St===!0||cs===!0)&&(dn=cs===!0?Gn(z,F,G,_e,Pt):An(z,F,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,dn,Ue));let co=!1,Xi=!1,us=!1,vt=dn.getUniforms(),rn=Ue.uniforms;if(ve.useProgram(dn.program)&&(co=!0,Xi=!0,us=!0),z.id!==W&&(W=z.id,Xi=!0),co||$!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(N,"projectionMatrix",b.projectionMatrix),vt.setValue(N,"viewMatrix",b.matrixWorldInverse);let Kt=vt.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,Ve.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&vt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&vt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Xi=!0,us=!0)}if(Ue.needsLights&&(_n.state.sunShadowMap.length>0&&vt.setValue(N,"sunShadowMap",_n.state.sunShadowMap,Ze),_n.state.directionalShadowMap.length>0&&vt.setValue(N,"directionalShadowMap",_n.state.directionalShadowMap,Ze),_n.state.spotShadowMap.length>0&&vt.setValue(N,"spotShadowMap",_n.state.spotShadowMap,Ze),_n.state.pointShadowMap.length>0&&vt.setValue(N,"pointShadowMap",_n.state.pointShadowMap,Ze)),G.isSkinnedMesh){vt.setOptional(N,G,"bindMatrix"),vt.setOptional(N,G,"bindMatrixInverse");let Ut=G.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(N,"boneTexture",Ut.boneTexture,Ze))}G.isBatchedMesh&&(vt.setOptional(N,G,"batchingTexture"),vt.setValue(N,"batchingTexture",G._matricesTexture,Ze),vt.setOptional(N,G,"batchingIdTexture"),vt.setValue(N,"batchingIdTexture",G._indirectTexture,Ze),vt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(N,"batchingColorTexture",G._colorsTexture,Ze));let ii=X.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&J.update(G,X,dn),(Xi||Ue.receiveShadow!==G.receiveShadow)&&(Ue.receiveShadow=G.receiveShadow,vt.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=F_()),Xi){if(vt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights&&Vn(rn,us),Se&&z.fog===!0&&de.refreshFogUniforms(rn,Se),de.refreshMaterialUniforms(rn,z,ge,Pe,T.state.transmissionRenderTarget[b.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ut=S,Kt=0;for(let wi of T.state.lightProbeGridArray)wi.texture!==null&&(Ut.textures[Kt]=wi.texture,Ut.min[Kt]=wi.boundingBox.min,Ut.max[Kt]=wi.boundingBox.max,Ut.resolution[Kt]=wi.resolution,Kt++);for(let wi in Ut)Ut[wi].length=Kt;rn.probesSH.value=Ut.textures,rn.probesMin.value=Ut.min,rn.probesMax.value=Ut.max,rn.probesResolution.value=Ut.resolution}_r.upload(N,vn(Ue),rn,Ze)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(N,vn(Ue),rn,Ze),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&vt.setValue(N,"center",G.center),vt.setValue(N,"modelViewMatrix",G.modelViewMatrix),vt.setValue(N,"normalMatrix",G.normalMatrix),vt.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ut=z.uniformsGroups;for(let Kt=0,wi=Ut.length;Kt<wi;Kt++){let dh=Ut[Kt];Be.update(dh,dn),Be.bind(dh,dn)}}return dn}function Vn(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Cn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,F,X){let z=Le.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Le.get(b.texture).__webglTexture=F,Le.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=Le.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){ie=b,V=F,k=X;let z=null,G=!1,Se=!1;if(b){let _e=Le.get(b);if(_e.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(N.FRAMEBUFFER,_e.__webglFramebuffer),K.copy(b.viewport),Re.copy(b.scissor),Ne=b.scissorTest,ve.viewport(K),ve.scissor(Re),ve.setScissorTest(Ne),W=-1;return}else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(_e.__hasExternalTextures)Ze.rebindTextures(b,Le.get(b.texture).__webglTexture,Le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let tt=b.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&Le.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);let He=Le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[F])?z=He[F][X]:z=He[F],G=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?z=Le.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[X]:z=He,K.copy(b.viewport),Re.copy(b.scissor),Ne=b.scissorTest}else K.copy(ke).multiplyScalar(ge).floor(),Re.copy(Xe).multiplyScalar(ge).floor(),Ne=qe;if(X!==0&&(z=H),ve.bindFramebuffer(N.FRAMEBUFFER,z)&&ve.drawBuffers(b,z),ve.viewport(K),ve.scissor(Re),ve.setScissorTest(Ne),G){let _e=Le.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(Se){let _e=F;for(let Te=0;Te<b.textures.length;Te++){let He=Le.get(b.textures[Te]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Te,He.__webglTexture,X,_e)}}else if(b!==null&&X!==0){let _e=Le.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,X)}W=-1};function kr(b){let F=Le.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=ht.textureFormatReadable(b.format),F.__typeReadable=ht.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,z,G,Se,De,_e=0){if(!(b&&b.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De],Array.isArray(Te)&&(Te=Te[0])),Te){ve.bindFramebuffer(N.FRAMEBUFFER,Te);try{let He=b.textures[_e],tt=He.format,ft=He.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let Fe=kr(He);if(Fe.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G&&N.readPixels(F,X,z,G,ae.convert(tt),ae.convert(ft),Se)}finally{let He=ie!==null?Le.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,z,G,Se,De,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Te=Te[De],Array.isArray(Te)&&(Te=Te[0])),Te)if(F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G){ve.bindFramebuffer(N.FRAMEBUFFER,Te);let He=b.textures[_e],tt=He.format,ft=He.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let Fe=kr(He);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(F,X,z,G,ae.convert(tt),ae.convert(ft),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Wt=ie!==null?Le.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(N.FRAMEBUFFER,Wt);let Pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await If(N,Pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let z=Math.pow(2,-X),G=Math.floor(b.image.width*z),Se=Math.floor(b.image.height*z),De=F!==null?F.x:0,_e=F!==null?F.y:0;Ze.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,De,_e,G,Se),ve.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,z=null,G=0,Se=0){let De,_e,Te,He,tt,ft,Fe,pt,Wt,Pt=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(X!==null)De=X.max.x-X.min.x,_e=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,tt=X.min.y,ft=X.isBox3?X.min.z:0;else{let vt=Math.pow(2,-G);De=Math.floor(Pt.width*vt),_e=Math.floor(Pt.height*vt),b.isDataArrayTexture?Te=Pt.depth:b.isData3DTexture?Te=Math.floor(Pt.depth*vt):Te=1,He=0,tt=0,ft=0}z!==null?(Fe=z.x,pt=z.y,Wt=z.z):(Fe=0,pt=0,Wt=0);let At=ae.convert(F.format),un=ae.convert(F.type),Ue;F.isData3DTexture?(Ze.setTexture3D(F,0),Ue=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),Ue=N.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),Ue=N.TEXTURE_2D),ve.activeTexture(N.TEXTURE0),ve.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=ve.getParameter(N.UNPACK_ROW_LENGTH),St=ve.getParameter(N.UNPACK_IMAGE_HEIGHT),cs=ve.getParameter(N.UNPACK_SKIP_PIXELS),dn=ve.getParameter(N.UNPACK_SKIP_ROWS),co=ve.getParameter(N.UNPACK_SKIP_IMAGES);ve.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,He),ve.pixelStorei(N.UNPACK_SKIP_ROWS,tt),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,ft);let Xi=b.isDataArrayTexture||b.isData3DTexture,us=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let vt=Le.get(b),rn=Le.get(F),ii=Le.get(vt.__renderTarget),Ut=Le.get(rn.__renderTarget);ve.bindFramebuffer(N.READ_FRAMEBUFFER,ii.__webglFramebuffer),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Kt=0;Kt<Te;Kt++)Xi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(b).__webglTexture,G,ft+Kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,Se,Wt+Kt)),N.blitFramebuffer(He,tt,He+De,tt+_e,Fe,pt,Fe+De,pt+_e,N.DEPTH_BUFFER_BIT,N.NEAREST);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Le.has(b)){let vt=Le.get(b),rn=Le.get(F);ve.bindFramebuffer(N.READ_FRAMEBUFFER,P),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let ii=0;ii<Te;ii++)Xi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.__webglTexture,G,ft+ii):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vt.__webglTexture,G),us?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,Se,Wt+ii):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,Se),G!==0?N.blitFramebuffer(He,tt,He+De,tt+_e,Fe,pt,Fe+De,pt+_e,N.COLOR_BUFFER_BIT,N.NEAREST):us?N.copyTexSubImage3D(Ue,Se,Fe,pt,Wt+ii,He,tt,De,_e):N.copyTexSubImage2D(Ue,Se,Fe,pt,He,tt,De,_e);ve.bindFramebuffer(N.READ_FRAMEBUFFER,null),ve.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else us?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ue,Se,Fe,pt,Wt,De,_e,Te,At,un,Pt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,Se,Fe,pt,Wt,De,_e,Te,At,Pt.data):N.texSubImage3D(Ue,Se,Fe,pt,Wt,De,_e,Te,At,un,Pt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,Fe,pt,De,_e,At,un,Pt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Fe,pt,Pt.width,Pt.height,At,Pt.data):N.texSubImage2D(N.TEXTURE_2D,Se,Fe,pt,De,_e,At,un,Pt);ve.pixelStorei(N.UNPACK_ROW_LENGTH,_n),ve.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),ve.pixelStorei(N.UNPACK_SKIP_PIXELS,cs),ve.pixelStorei(N.UNPACK_SKIP_ROWS,dn),ve.pixelStorei(N.UNPACK_SKIP_IMAGES,co),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Ue),ve.unbindTexture()},this.initRenderTarget=function(b){Le.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){V=0,k=0,ie=null,ve.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function U_(n,e,t){if(e<=n)return t<e?0:1;let i=(t-n)/(e-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}function O_(n,e,t,i){if(n.kind==="axis-band"){let v=n.axis==="x"?e:n.axis==="z"?i:t,E=n.min,S=n.max;return v<E?E-v:v>S?v-S:-Math.min(v-E,S-v)}if(n.kind==="ellipsoid"){let[v,E,S]=n.center,[R,T,y]=n.radii;return(Math.sqrt(((e-v)/R)**2+((t-E)/T)**2+((i-S)/y)**2)-1)*Math.min(R,T,y)}let[s,r,a]=n.start,[o,l,c]=n.end,u=o-s,d=l-r,h=c-a,f=u*u+d*d+h*h,g=f>0?((e-s)*u+(t-r)*d+(i-a)*h)/f:0;g=g<0?0:g>1?1:g;let _=Math.sqrt((e-(s+u*g))**2+(t-(r+d*g))**2+(i-(a+h*g))**2),m=n.startRadius,p=n.endRadius;return _-(m+(p-m)*g)}function k_(n,e,t,i){let s=O_(n,e,t,i);return n.softness<=0?s<=0?1:0:1-U_(-n.softness*.5,n.softness*.5,s)}function B_(n,e,t){let i=n.getAttribute("position"),s=new Float32Array(i.count*3),r=new ze(e),a=new ze,o=new ze,l=t.map(c=>new ze(c.color));for(let c=0;c<i.count;c+=1){let u=i.getX(c),d=i.getY(c),h=i.getZ(c);o.copy(r);for(let f=0;f<t.length;f+=1){let g=k_(t[f],u,d,h);g<=0||(a.copy(l[f]),o.lerp(a,g))}s[c*3]=o.r,s[c*3+1]=o.g,s[c*3+2]=o.b}n.setAttribute("color",new Mn(s,3))}function H_(n,e){let t=new cr;if(n.length>0){t.moveTo(n[0][0],n[0][1]);for(let i=1;i<n.length;i+=1)t.lineTo(n[i][0],n[i][1])}for(let i of e??[]){if(i.length<3)continue;let s=new xs;s.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r+=1)s.lineTo(i[r][0],i[r][1]);s.closePath(),t.holes.push(s)}return t}function z_(n,e,t,i,s=24){let r=[];for(let a=0;a<s;a+=1){let o=a/s*Math.PI*2;r.push([n+Math.cos(o)*t,e+Math.sin(o)*i])}return r}function is(n){let e=[...n.holes??[],...(n.ovalHoles??[]).map(i=>z_(i.cx,i.cy,i.rx,i.ry))],t=H_(n.points,e);return new _a(t,{depth:n.depth,bevelEnabled:!1,steps:1})}function G_(n){let e=n.points.map(([t,i])=>new ue(Math.max(1e-4,t),i));return new ba(e,n.segments??24)}function V_(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Mt(n,e,t){if(typeof n=="number")return n;if(n&&typeof n=="object"){let i=n;for(let s of e)if(typeof i[s]=="number")return i[s]}return t}function W_(n){let e=/^#[0-9a-f]{3}$/i.test(n)?"#"+n.slice(1).split("").map(i=>i+i).join(""):n,t=/^#[0-9a-f]{6}$/i.test(e)?Number.parseInt(e.slice(1),16):9075295;return[Sr(t>>16&255),Sr(t>>8&255),Sr(t&255)]}function X_(n){let e=n.colorVariation?.palette;if(Array.isArray(e)&&e.length>0)return e.filter(s=>typeof s=="string");let t=n.albedo?.secondary;return[n.baseColor??n.color??n.albedo?.dominant,...Array.isArray(t)?t:[]].filter(s=>typeof s=="string"&&s.startsWith("#"))}function Gt(n){return Math.max(0,Math.min(1,n))}function Sr(n){return Math.max(30,Math.min(240,Math.round(n)))}function q_(n){return Math.max(.02,Math.min(1,n))}function _p(n){return Math.max(1,Math.min(2.5,n))}function Y_(n){return n>=.5?1:0}function Z_(n){let e=typeof n.baseColor=="string"?n.baseColor:"#8A7A5F";return new ze().setStyle(e,qt)}function bp(n){return n*n*(3-2*n)}function yc(n,e,t,i,s){let r=(n%i+i)%i,a=(e%s+s)%s,o=Math.imul(r+t*17,374761393)^Math.imul(a+t*31,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967295}function J_(n,e,t,i,s){let r=n*i,a=e*s,o=Math.floor(r),l=Math.floor(a),c=bp(r-o),u=bp(a-l),d=yc(o,l,t,i,s),h=yc(o+1,l,t,i,s),f=yc(o,l+1,t,i,s),g=yc(o+1,l+1,t,i,s);return Ht.lerp(Ht.lerp(d,h,c),Ht.lerp(f,g,c),u)}function $_(n){let t=(Array.isArray(n.surfaceFrequencyBands)?n.surfaceFrequencyBands:[]).flatMap(i=>{if(!i||typeof i!="object")return[];let s=i,r=typeof s.frequency=="number"?s.frequency:0,a=typeof s.amplitude=="number"?s.amplitude:0;if(r<=0||a<=0)return[];let o=Array.isArray(s.stretch)?s.stretch:[1,1],l=`${String(s.pattern??"")} ${String(s.role??"")}`.toLowerCase();return[{frequency:r,amplitude:a,stretchX:typeof o[0]=="number"?Math.max(.1,o[0]):1,stretchY:typeof o[1]=="number"?Math.max(.1,o[1]):1,ridge:/(ridge|groove|grain|fiber|striated|crack)/.test(l)}]});return t.length>0?t:[{frequency:2,amplitude:.42,stretchX:1,stretchY:1,ridge:!1},{frequency:12,amplitude:.22,stretchX:1,stretchY:1,ridge:!1},{frequency:56,amplitude:.08,stretchX:1,stretchY:1,ridge:!1}]}function Td(n,e,t,i){let s=0,r=0;for(let a=0;a<t.length;a+=1){let o=t[a],l=Math.max(1,Math.round(o.frequency*o.stretchX)),c=Math.max(1,Math.round(o.frequency*o.stretchY)),u=J_(n,e,i+a*1013,l,c);o.ridge&&(u=1-Math.abs(u*2-1)),s+=u*o.amplitude,r+=o.amplitude}return r>0?Gt(s/r):.5}function j_(n,e){if(n.length===1)return n[0];let t=Gt(e)*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),s=t-i,r=n[i],a=n[i+1];return[Math.round(Ht.lerp(r[0],a[0],s)),Math.round(Ht.lerp(r[1],a[1],s)),Math.round(Ht.lerp(r[2],a[2],s))]}function Sp(n){let e=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);return e?[Sr(Number(e[1])),Sr(Number(e[2])),Sr(Number(e[3]))]:[138,122,95]}function K_(n,e,t){let i=n.stops.length>=2?n.stops:[{offset:0,color:"rgba(138,122,95,1)"},{offset:1,color:"rgba(138,122,95,1)"}],s;if(n.type==="radial"){let[u,d]=n.axis,h=e-u,f=t-d,g=Math.max(.001,Math.hypot(Math.max(u,1-u),Math.max(d,1-d)));s=Gt(Math.hypot(h,f)/g)}else{let[u,d]=n.axis,h=(e-.5)*u+(t-.5)*d,f=.5*(Math.abs(u)+Math.abs(d))||.5;s=Gt(h/f+.5)}let r=s*(i.length-1),a=Math.min(i.length-2,Math.max(0,Math.floor(r))),o=r-a,l=Sp(i[a].color),c=Sp(i[a+1].color);return[Ht.lerp(l[0],c[0],o),Ht.lerp(l[1],c[1],o),Ht.lerp(l[2],c[2],o)]}function Ga(n,e,t,i,s){n[e]=Math.max(0,Math.min(255,Math.round(t))),n[e+1]=Math.max(0,Math.min(255,Math.round(i))),n[e+2]=Math.max(0,Math.min(255,Math.round(s))),n[e+3]=255}function Va(n){let e=document.createElement("canvas");return e.width=n,e.height=n,e}function Wa(n,e,t,i){let s=new On(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[2,2];return s.colorSpace=e,s.wrapS=oi,s.wrapT=oi,s.repeat.set(typeof a[0]=="number"?a[0]:2,typeof a[1]=="number"?a[1]:2),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function Xa(n,e){let t=n.referencePbr;if(!t||typeof t!="object"||t.usable===!1)return null;let i=typeof t.confidence=="number"?t.confidence:typeof t.estimatedFidelity=="number"?t.estimatedFidelity:0,s=typeof t.targetThreshold=="number"?t.targetThreshold:.7;if(i<s)return null;let r=t.maps;if(!r||typeof r!="object")return null;let a=r[e];if(!a||typeof a!="object")return null;let o=a,l=typeof o.url=="string"&&o.url.trim()?o.url:o.path;return typeof l=="string"&&l.trim()?l:null}function qa(n,e,t,i){let s=new Ea().load(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[1,1];return s.colorSpace=e,s.wrapS=oi,s.wrapT=oi,s.repeat.set(typeof a[0]=="number"?a[0]:1,typeof a[1]=="number"?a[1]:1),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function Q_(n,e){let t=Xa(n,"albedo"),i=Xa(n,"roughness"),s=Xa(n,"height"),r=Xa(n,"normal"),a=Xa(n,"ao");return!t||!i||!s||!r||!a?null:{albedo:qa(t,qt,n,e),roughness:qa(i,nn,n,e),height:qa(s,nn,n,e),normal:qa(r,nn,n,e),ao:qa(a,nn,n,e),source:"reference-pixel-extraction"}}function eb(n,e,t){if(typeof document>"u")return null;let i=(t.qualityPriority??"reference-fidelity")==="reference-fidelity",s=t.textureSize??e.textureResolution,r=typeof s=="number"&&Number.isFinite(s)?s:i?1024:512,a=Math.max(256,Math.min(2048,2**Math.round(Math.log2(r)))),o={albedo:Va(a),roughness:Va(a),height:Va(a),normal:Va(a),ao:Va(a)},l={albedo:o.albedo.getContext("2d"),roughness:o.roughness.getContext("2d"),height:o.height.getContext("2d"),normal:o.normal.getContext("2d"),ao:o.ao.getContext("2d")};if(!l.albedo||!l.roughness||!l.height||!l.normal||!l.ao)return null;let c={albedo:l.albedo.createImageData(a,a),roughness:l.roughness.createImageData(a,a),height:l.height.createImageData(a,a),normal:l.normal.createImageData(a,a),ao:l.ao.createImageData(a,a)},u=V_(n),d=$_(e),h=new Float32Array(a*a),f=new Float32Array(a*a),g=X_(e),_=typeof e.baseColor=="string"?e.baseColor:"#8A7A5F",m=(g.length>=2?g:[_,"#6E614B","#A08F70"]).map(W_),p=Gt(Mt(e.roughness,["base"],.76)),v=Gt(Mt(e.roughness,["variation"],.18)),E=Gt(Mt(e.colorVariation,["amplitude","variation"],.18)),S=Gt(Mt(e.colorVariation,["heightCorrelation"],.3)),R=e.colorGradient;for(let M=0;M<a;M+=1){let D=M/a;for(let A=0;A<a;A+=1){let I=A/a,U=M*a+A,H=Td(I,D,d,u+101),P=Td(I,D,d,u+7001),B=Td(I,D,d,u+15013);h[U]=H,f[U]=Gt(p+(P-.5)*v*2);let V;if(R)V=K_(R,I,D);else{let k=Gt(.5+(B-.5)*E*2+(H-.5)*S);V=j_(m,k)}Ga(c.albedo.data,U*4,V[0],V[1],V[2])}}let T=Math.max(.05,Mt(e.normal,["strength","amplitude"],.35)),y=Gt(Mt(e.ambientOcclusion,["cavityStrength","strength"],.35));for(let M=0;M<a;M+=1){let D=(M-1+a)%a*a,A=(M+1)%a*a;for(let I=0;I<a;I+=1){let U=(I-1+a)%a,H=(I+1)%a,P=M*a+I,B=h[P],V=(h[M*a+H]-h[M*a+U])*T*6,k=(h[A+I]-h[D+I])*T*6,ie=1/Math.sqrt(V*V+k*k+1),W=-V*ie,$=-k*ie,K=ie,Re=(h[M*a+U]+h[M*a+H]+h[D+I]+h[A+I])*.25,Ne=Math.max(0,Re-B),q=Gt(1-y*(Ne*12+(1-B)*.16)),le=P*4,we=B*255,Pe=f[P]*255;Ga(c.height.data,le,we,we,we),Ga(c.roughness.data,le,Pe,Pe,Pe),Ga(c.normal.data,le,(W*.5+.5)*255,($*.5+.5)*255,(K*.5+.5)*255),Ga(c.ao.data,le,q*255,q*255,q*255)}}return l.albedo.putImageData(c.albedo,0,0),l.roughness.putImageData(c.roughness,0,0),l.height.putImageData(c.height,0,0),l.normal.putImageData(c.normal,0,0),l.ao.putImageData(c.ao,0,0),{albedo:Wa(o.albedo,qt,e,t),roughness:Wa(o.roughness,nn,e,t),height:Wa(o.height,nn,e,t),normal:Wa(o.normal,nn,e,t),ao:Wa(o.ao,nn,e,t),source:"procedural"}}function ws(n,e,t,i=!1){let r=e.textureless?.declared===!0?null:Q_(e,t)??eb(n,e,t),a=new Sa({color:r?16777215:Z_(e),roughness:r?1:Gt(Mt(e.roughness,["base"],.76)),metalness:Y_(Mt(e.metalness,["base"],0)),clearcoat:Gt(Mt(e.clearcoat,["base","amount"],0)),clearcoatRoughness:Gt(Mt(e.clearcoatRoughness,["base"],.25)),transmission:Gt(Mt(e.transmission,["base","amount"],0)),ior:_p(Mt(e.ior,["base","value"],1.5)),thickness:Math.max(0,Mt(e.thickness,["base","amount"],0)),attenuationDistance:Math.max(.001,Mt(e.attenuationDistance,["base","value"],1/0)),attenuationColor:new ze(typeof e.attenuationColor=="string"?e.attenuationColor:"#ffffff"),sheen:Gt(Mt(e.sheen,["base","amount"],0)),sheenColor:new ze(typeof e.sheenColor=="string"?e.sheenColor:"#ffffff"),sheenRoughness:Gt(Mt(e.sheenRoughness,["base"],1)),iridescence:Gt(Mt(e.iridescence,["base","amount"],0)),iridescenceIOR:_p(Mt(e.iridescenceIOR,["base","value"],1.3)),anisotropy:Gt(Mt(e.anisotropy,["base","amount"],0)),anisotropyRotation:Mt(e.anisotropy,["rotation"],0),specularIntensity:q_(Mt(e.specularF0??e.f0??e.specularIntensity,["base","value"],1)),specularColor:new ze(typeof e.specularColor=="string"?e.specularColor:"#ffffff"),emissive:new ze(typeof e.emissive=="string"?e.emissive:"#000000"),emissiveIntensity:Math.max(0,Mt(e.emissiveIntensity,["base"],1)),opacity:Gt(Mt(e.opacity,["base"],1)),transparent:Mt(e.transmission,["base","amount"],0)>0||Mt(e.opacity,["base"],1)<1,alphaTest:Math.max(0,Mt(e.alpha,["cutoff","alphaTest"],0)),wireframe:t.wireframe??!1,side:e.doubleSided===!0?Zn:bi,flatShading:e.flatShading===!0});if(r){a.map=r.albedo,a.roughnessMap=r.roughness,a.normalMap=r.normal,a.normalScale.setScalar(Math.max(.05,Mt(e.normal,["strength","amplitude"],.35))),a.aoMap=r.ao,a.aoMap.channel=0,a.aoMapIntensity=Mt(e.ambientOcclusion,["cavityStrength","strength"],.35);let o=i||e.denseMesh===!0||e.geometryDensity==="dense"||e.topologyClass==="dense",l=Math.max(0,Mt(e.bump,["amplitude","strength"],0)),c=o?Math.max(.05,l):l;c>0&&(a.bumpMap=r.height,a.bumpScale=c);let u=Math.max(0,Mt(e.displacement,["amplitude","strength"],0)),d=o?Math.max(.005,u):u;d>0&&(a.displacementMap=r.height,a.displacementScale=d,a.displacementBias=-d*.5)}return a.envMapIntensity=Mt(e,["envMapIntensity"],.8),a.userData.sculptMaterial=e,a.userData.proceduralMapsIndependent=!0,a.userData.pbrConstraints={albedoRange:[30,240],binaryMetalness:!0,f0Range:[.02,1],iorRange:[1,2.5]},a.userData.pbrTextureSource=r?.source??"flat-fallback",a.userData.referencePbr=e.referencePbr??null,a.userData.referenceMaterialId=e.referenceMaterialId??e.materialReference?.profileId??null,a.userData.materialEvidence=e.materialEvidence??null,a.userData.validationViews=e.materialReference?.validationViews??[],a.needsUpdate=!0,a}function Mp(n,e){return Array.isArray(n)&&n.length===3&&n.every(t=>typeof t=="number")?new L(n[0],n[1],n[2]):new L(e[0],e[1],e[2])}function Ep(n,e){return typeof n=="number"&&Number.isFinite(n)?n:e}function It(n){if(!n||typeof n!="object")return null;let e=n,t=Mp(e.localStart,[0,0,0]),s=Mp(e.localEnd,[0,1,0]).clone().sub(t),r=s.length();if(r<=1e-4)return null;let a=s.clone().normalize(),o=new qn().setFromUnitVectors(new L(0,1,0),a),l=Math.max(.005,Ep(e.baseRadius,.06)),c=Math.max(.003,Ep(e.endRadius,l*.55));return{start:t,midpoint:s.multiplyScalar(.5),quaternion:o,length:r,baseRadius:l,endRadius:c}}function Tp(n={}){let e=new at;e.name="Atlantic Salmon",e.userData.reconstructionEvidence={itemFamily:null,subtype:null,componentAdapter:null,route:null,exactnessTier:null,referenceCamera:{solved:!1,fovDegrees:40,aspect:1,orientation:{yaw:0,pitch:0,roll:0},positionHint:[0,0,3],note:"For likeness work, solve the reference camera (forge/stage1_intake/solve_camera_pose.py) so the review render aligns with the photo and the reference can be projected. Confirm by overlay review."},approximationNotes:[]},e.userData.materialPipeline={},e.userData.materialReferenceRegistry=null;let t={};t.skin=ws("skin",{id:"skin",name:"Wet salmon skin (vertex-painted countershade)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#ffffff",color:"#ffffff",albedo:{dominant:"#3A5851",secondary:["#4A665C","#617C6F","#2F4A41"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#3A5851","#4A665C","#617C6F","#2F4A41","#7C998D"],pattern:"reference-derived pixel palette",amplitude:.13,heightCorrelation:.42},roughness:{base:.69,variation:.107,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"dorsal-speckles",region:"dorsal-flank",kind:"spot-pattern",color:"#1d2622"},{id:"lateral-line",region:"mid-flank",kind:"line",color:"#6f817b"},{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#ADBAB8","#405B4F","#9AAFAA","#A3AFAF","#979C9A"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)","identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)","extract_pbr_evidence confidence 0.86 recorded in material-evidence/skin-report.json (maps not used)"]}},n),t.fin=ws("fin",{id:"fin",name:"Fin membrane",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#575b4b",color:"#575b4b",albedo:{dominant:"#565C49",secondary:["#646A56","#484D3C","#36382E"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#565C49","#646A56","#484D3C","#36382E","#757C67"],pattern:"reference-derived pixel palette",amplitude:.098,heightCorrelation:.42},roughness:{base:.702,variation:.065,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#585A4C","#626855","#616653","#4A4D40","#393935"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges","extract_pbr_evidence confidence 0.847 recorded in material-evidence/fin-report.json (maps not used)"]}},n),t.eye=ws("eye",{id:"eye",name:"Eye (amber iris)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#6e7a6a",color:"#6e7a6a",albedo:{dominant:"#556758",secondary:["#2D3D31","#405244","#131712"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#556758","#2D3D31","#405244","#131712","#6D7C68"],pattern:"reference-derived pixel palette",amplitude:.176,heightCorrelation:.42},roughness:{base:.69,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#4C5F55","#596957","#4B5548","#4C544E","#4A5B51"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-eye.png: 28x20 px crop, iris reads as flat pale ring","extract_pbr_evidence confidence 0.86 recorded in material-evidence/eye-report.json (maps not used)"]}},n),t.pupil=ws("pupil",{id:"pupil",name:"Pupil",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#1c231a",color:"#1c231a",albedo:{dominant:"#0E120D",secondary:["#171E16","#2A3227","#5D6B56"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0E120D","#171E16","#2A3227","#5D6B56","#43503E"],pattern:"reference-derived pixel palette",amplitude:.161,heightCorrelation:.42},roughness:{base:.686,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#5F6D57","#525F4E","#21291F","#151914","#111210"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-pupil.png: 8x7 px flat dark disc","extract_pbr_evidence confidence 0.847 recorded in material-evidence/pupil-report.json (maps not used)"]}},n),t.mouth=ws("mouth",{id:"mouth",name:"Mouth slit",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#2b3733",color:"#2b3733",albedo:{dominant:"#14191A",secondary:["#546B63","#060C0C","#3B4F47"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#14191A","#546B63","#060C0C","#3B4F47","#293230"],pattern:"reference-derived pixel palette",amplitude:.169,heightCorrelation:.42},roughness:{base:.691,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#1D2726","#2C3832","#3A4C46","#272F2E","#404147"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-mouth.png: 1-2 px dark line","extract_pbr_evidence confidence 0.86 recorded in material-evidence/mouth-report.json (maps not used)"]}},n),t.louse=ws("louse",{id:"louse",name:"Sea louse carapace",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#726753",color:"#726753",albedo:{dominant:"#B1BAB5",secondary:["#989F99","#717872","#47453D"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#B1BAB5","#989F99","#717872","#47453D","#D4D5CE"],pattern:"reference-derived pixel palette",amplitude:.194,heightCorrelation:.42},roughness:{base:.697,variation:.055,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:.05,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"plastic",texturePalette:["#91A5A3","#ABB8B3","#B2B2AD","#A1A7A1","#B0B9B4"],proceduralTexture:"flat-clearcoat",clearcoat:{base:.2,variation:0},clearcoatRoughness:{base:.3,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.7,textureless:{declared:!0,evidence:["warm-pixel sample: lice are 3-6 px blobs, no internal detail","extract_pbr_evidence confidence 0.86 recorded in material-evidence/louse-report.json (maps not used)"]}},n),t.jaw=ws("jaw",{id:"jaw",name:"Lower jaw skin (pale)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#c3ccca",color:"#c3ccca",albedo:{dominant:"#0C0C0F",secondary:["#151418","#050508","#202A2A"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0C0C0F","#151418","#050508","#202A2A","#3E4F4F"],pattern:"reference-derived pixel palette",amplitude:.082,heightCorrelation:.42},roughness:{base:.68,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#212527","#3F4441","#646968","#646A69","#919997"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-jaw.png: flat pale region, no visible grain","extract_pbr_evidence confidence 0.838 recorded in material-evidence/jaw-report.json (maps not used)"]}},n);let i={root:e},s={},r={},a={},o={},l=It(null),c=new at;c.name="Salmon body__pivot",c.scale.set(1,1,1),l?(c.position.copy(l.start),c.rotation.set(1.5707963267948966,0,0)):(c.position.set(0,0,0),c.rotation.set(1.5707963267948966,0,0)),c.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.userData.actionProfile={animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},(i.root??e).add(c),i.root=c;let u=l?new ut(l.endRadius,l.baseRadius,l.length,8,4):G_({points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28});l||u.scale(.55,1,1),B_(u,"#c3ccca",[{id:"dorsal-dark",kind:"axis-band",color:"#305049",softness:.04,axis:"z",min:-.2,max:-.035},{id:"flank-mid",kind:"axis-band",color:"#8fa39d",softness:.03,axis:"z",min:-.035,max:.02},{id:"head-teal",kind:"ellipsoid",color:"#4f6e66",softness:.04,center:[0,.38,-.01],radii:[.08,.12,.1]},{id:"lower-jaw-pale",kind:"ellipsoid",color:"#e6e8e2",softness:.015,center:[0,.44,.045],radii:[.04,.06,.03]}]);let d=new Ge(u,t.skin??new dt({color:8947848}));d.name="Salmon body",d.material=d.material.clone(),d.material.vertexColors=!0,d.material.color.setRGB(1,1,1),l&&(d.position.copy(l.midpoint),d.quaternion.copy(l.quaternion)),d.castShadow=n.castShadow??!0,d.receiveShadow=n.receiveShadow??!0,d.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.add(d),s.root=d,a.root={type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o.root??(o.root=[]),o.root.push(c);let h=It(null),f=new at;f.name="Caudal fin__pivot",f.scale.set(1,1,1),h?(f.position.copy(h.start),f.rotation.set(-1.5708,-1.5708,0)):(f.position.set(.004,-.415,0),f.rotation.set(-1.5708,-1.5708,0)),f.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.userData.actionProfile={animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(f),i["caudal-fin"]=f;let g=h?new ut(h.endRadius,h.baseRadius,h.length,8,4):is({points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008});h||g.scale(1,1,1);let _=new Ge(g,t.fin??new dt({color:8947848}));_.name="Caudal fin",h&&(_.position.copy(h.midpoint),_.quaternion.copy(h.quaternion)),_.castShadow=n.castShadow??!0,_.receiveShadow=n.receiveShadow??!0,_.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.add(_),s["caudal-fin"]=_,a["caudal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["caudal-fin"]??(o["caudal-fin"]=[]),o["caudal-fin"].push(f);let m=It(null),p=new at;p.name="Dorsal fin__pivot",p.scale.set(1,1,1),m?(p.position.copy(m.start),p.rotation.set(-1.5708,-1.5708,0)):(p.position.set(.003,-.2,-.105),p.rotation.set(-1.5708,-1.5708,0)),p.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(p),i["dorsal-fin"]=p;let v=m?new ut(m.endRadius,m.baseRadius,m.length,8,4):is({points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006});m||v.scale(1,1,1);let E=new Ge(v,t.fin??new dt({color:8947848}));E.name="Dorsal fin",m&&(E.position.copy(m.midpoint),E.quaternion.copy(m.quaternion)),E.castShadow=n.castShadow??!0,E.receiveShadow=n.receiveShadow??!0,E.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.add(E),s["dorsal-fin"]=E,a["dorsal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["dorsal-fin"]??(o["dorsal-fin"]=[]),o["dorsal-fin"].push(p);let S=It(null),R=new at;R.name="Adipose fin__pivot",R.scale.set(1,1,1),S?(R.position.copy(S.start),R.rotation.set(-1.5708,-1.5708,0)):(R.position.set(.003,-.3,-.058),R.rotation.set(-1.5708,-1.5708,0)),R.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(R),i["adipose-fin"]=R;let T=S?new ut(S.endRadius,S.baseRadius,S.length,8,4):is({points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006});S||T.scale(1,1,1);let y=new Ge(T,t.fin??new dt({color:8947848}));y.name="Adipose fin",S&&(y.position.copy(S.midpoint),y.quaternion.copy(S.quaternion)),y.castShadow=n.castShadow??!0,y.receiveShadow=n.receiveShadow??!0,y.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.add(y),s["adipose-fin"]=y,a["adipose-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["adipose-fin"]??(o["adipose-fin"]=[]),o["adipose-fin"].push(R);let M=It(null),D=new at;D.name="Anal fin__pivot",D.scale.set(1,1,1),M?(D.position.copy(M.start),D.rotation.set(-1.5708,-1.5708,0)):(D.position.set(.003,-.27,.06),D.rotation.set(-1.5708,-1.5708,0)),D.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(D),i["anal-fin"]=D;let A=M?new ut(M.endRadius,M.baseRadius,M.length,8,4):is({points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006});M||A.scale(1,1,1);let I=new Ge(A,t.fin??new dt({color:8947848}));I.name="Anal fin",M&&(I.position.copy(M.midpoint),I.quaternion.copy(M.quaternion)),I.castShadow=n.castShadow??!0,I.receiveShadow=n.receiveShadow??!0,I.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.add(I),s["anal-fin"]=I,a["anal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["anal-fin"]??(o["anal-fin"]=[]),o["anal-fin"].push(D);let U=It(null),H=new at;H.name="Pectoral fin L__pivot",H.scale.set(1,1,1),U?(H.position.copy(U.start),H.rotation.set(-0,-1.4208,1.5708)):(H.position.set(.062,.19,.085),H.rotation.set(-0,-1.4208,1.5708)),H.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(H),i["pectoral-fin-l"]=H;let P=U?new ut(U.endRadius,U.baseRadius,U.length,8,4):is({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});U||P.scale(1,1,1);let B=new Ge(P,t.fin??new dt({color:8947848}));B.name="Pectoral fin L",U&&(B.position.copy(U.midpoint),B.quaternion.copy(U.quaternion)),B.castShadow=n.castShadow??!0,B.receiveShadow=n.receiveShadow??!0,B.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.add(B),s["pectoral-fin-l"]=B,a["pectoral-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-l"]??(o["pectoral-fin-l"]=[]),o["pectoral-fin-l"].push(H);let V=It(null),k=new at;k.name="Pelvic fin L__pivot",k.scale.set(1,1,1),V?(k.position.copy(V.start),k.rotation.set(-0,-1.4808,1.5708)):(k.position.set(.0434,-.06,.1),k.rotation.set(-0,-1.4808,1.5708)),k.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},k.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(k),i["pelvic-fin-l"]=k;let ie=V?new ut(V.endRadius,V.baseRadius,V.length,8,4):is({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});V||ie.scale(1,1,1);let W=new Ge(ie,t.fin??new dt({color:8947848}));W.name="Pelvic fin L",V&&(W.position.copy(V.midpoint),W.quaternion.copy(V.quaternion)),W.castShadow=n.castShadow??!0,W.receiveShadow=n.receiveShadow??!0,W.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},k.add(W),s["pelvic-fin-l"]=W,a["pelvic-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-l"]??(o["pelvic-fin-l"]=[]),o["pelvic-fin-l"].push(k);let $=It(null),K=new at;K.name="Eye L__pivot",K.scale.set(1,1,1),$?(K.position.copy($.start),K.rotation.set(0,0,0)):(K.position.set(.0446,.385,-.03),K.rotation.set(0,0,0)),K.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(K),i["eye-l"]=K;let Re=$?new ut($.endRadius,$.baseRadius,$.length,8,4):new Nt(.5,16,10);$||Re.scale(.024,.042,.042);let Ne=new Ge(Re,t.eye??new dt({color:8947848}));Ne.name="Eye L",$&&(Ne.position.copy($.midpoint),Ne.quaternion.copy($.quaternion)),Ne.castShadow=n.castShadow??!0,Ne.receiveShadow=n.receiveShadow??!0,Ne.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.add(Ne),s["eye-l"]=Ne,a["eye-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-l"]??(o["eye-l"]=[]),o["eye-l"].push(K);let q=It(null),le=new at;le.name="Pupil L__pivot",le.scale.set(1,1,1),q?(le.position.copy(q.start),le.rotation.set(0,0,0)):(le.position.set(.0536,.389,-.03),le.rotation.set(0,0,0)),le.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(le),i["pupil-l"]=le;let we=q?new ut(q.endRadius,q.baseRadius,q.length,8,4):new Nt(.5,16,10);q||we.scale(.012,.022,.022);let Pe=new Ge(we,t.pupil??new dt({color:8947848}));Pe.name="Pupil L",q&&(Pe.position.copy(q.midpoint),Pe.quaternion.copy(q.quaternion)),Pe.castShadow=n.castShadow??!0,Pe.receiveShadow=n.receiveShadow??!0,Pe.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.add(Pe),s["pupil-l"]=Pe,a["pupil-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-l"]??(o["pupil-l"]=[]),o["pupil-l"].push(le);let ge=It(null),Ie=new at;Ie.name="Pectoral fin R__pivot",Ie.scale.set(1,1,1),ge?(Ie.position.copy(ge.start),Ie.rotation.set(-3.14159,-1.4208,-1.5708)):(Ie.position.set(-.062,.19,.085),Ie.rotation.set(-3.14159,-1.4208,-1.5708)),Ie.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ie.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(Ie),i["pectoral-fin-r"]=Ie;let Tt=ge?new ut(ge.endRadius,ge.baseRadius,ge.length,8,4):is({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});ge||Tt.scale(1,1,1);let ke=new Ge(Tt,t.fin??new dt({color:8947848}));ke.name="Pectoral fin R",ge&&(ke.position.copy(ge.midpoint),ke.quaternion.copy(ge.quaternion)),ke.castShadow=n.castShadow??!0,ke.receiveShadow=n.receiveShadow??!0,ke.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ie.add(ke),s["pectoral-fin-r"]=ke,a["pectoral-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-r"]??(o["pectoral-fin-r"]=[]),o["pectoral-fin-r"].push(Ie);let Xe=It(null),qe=new at;qe.name="Pelvic fin R__pivot",qe.scale.set(1,1,1),Xe?(qe.position.copy(Xe.start),qe.rotation.set(-3.14159,-1.4808,-1.5708)):(qe.position.set(-.0434,-.06,.1),qe.rotation.set(-3.14159,-1.4808,-1.5708)),qe.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},qe.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(qe),i["pelvic-fin-r"]=qe;let ee=Xe?new ut(Xe.endRadius,Xe.baseRadius,Xe.length,8,4):is({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});Xe||ee.scale(1,1,1);let he=new Ge(ee,t.fin??new dt({color:8947848}));he.name="Pelvic fin R",Xe&&(he.position.copy(Xe.midpoint),he.quaternion.copy(Xe.quaternion)),he.castShadow=n.castShadow??!0,he.receiveShadow=n.receiveShadow??!0,he.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},qe.add(he),s["pelvic-fin-r"]=he,a["pelvic-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-r"]??(o["pelvic-fin-r"]=[]),o["pelvic-fin-r"].push(qe);let ce=It(null),be=new at;be.name="Eye R__pivot",be.scale.set(1,1,1),ce?(be.position.copy(ce.start),be.rotation.set(0,0,0)):(be.position.set(-.0446,.385,-.03),be.rotation.set(0,0,0)),be.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},be.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(be),i["eye-r"]=be;let xe=ce?new ut(ce.endRadius,ce.baseRadius,ce.length,8,4):new Nt(.5,16,10);ce||xe.scale(.024,.042,.042);let Ve=new Ge(xe,t.eye??new dt({color:8947848}));Ve.name="Eye R",ce&&(Ve.position.copy(ce.midpoint),Ve.quaternion.copy(ce.quaternion)),Ve.castShadow=n.castShadow??!0,Ve.receiveShadow=n.receiveShadow??!0,Ve.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},be.add(Ve),s["eye-r"]=Ve,a["eye-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-r"]??(o["eye-r"]=[]),o["eye-r"].push(be);let Ae=It(null),Ye=new at;Ye.name="Pupil R__pivot",Ye.scale.set(1,1,1),Ae?(Ye.position.copy(Ae.start),Ye.rotation.set(0,0,0)):(Ye.position.set(-.0536,.389,-.03),Ye.rotation.set(0,0,0)),Ye.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ye.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(Ye),i["pupil-r"]=Ye;let ct=Ae?new ut(Ae.endRadius,Ae.baseRadius,Ae.length,8,4):new Nt(.5,16,10);Ae||ct.scale(.012,.022,.022);let nt=new Ge(ct,t.pupil??new dt({color:8947848}));nt.name="Pupil R",Ae&&(nt.position.copy(Ae.midpoint),nt.quaternion.copy(Ae.quaternion)),nt.castShadow=n.castShadow??!0,nt.receiveShadow=n.receiveShadow??!0,nt.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ye.add(nt),s["pupil-r"]=nt,a["pupil-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-r"]??(o["pupil-r"]=[]),o["pupil-r"].push(Ye);let N=It(null),yt=new at;yt.name="Lower jaw (pale, hooked)__pivot",yt.scale.set(1,1,1),N?(yt.position.copy(N.start),yt.rotation.set(.1,0,0)):(yt.position.set(0,.405,.042),yt.rotation.set(.1,0,0)),yt.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},yt.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},(i.root??e).add(yt),i["lower-jaw"]=yt;let it=N?new ut(N.endRadius,N.baseRadius,N.length,8,4):new Nt(.5,16,10);N||it.scale(.082,.17,.05);let ht=new Ge(it,t.jaw??new dt({color:8947848}));ht.name="Lower jaw (pale, hooked)",N&&(ht.position.copy(N.midpoint),ht.quaternion.copy(N.quaternion)),ht.castShadow=n.castShadow??!0,ht.receiveShadow=n.receiveShadow??!0,ht.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},yt.add(ht),s["lower-jaw"]=ht,a["lower-jaw"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["lower-jaw"]??(o["lower-jaw"]=[]),o["lower-jaw"].push(yt);let xt=It({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),Le=new at;Le.name="Mouth line L__pivot",Le.scale.set(1,1,1),xt?(Le.position.copy(xt.start),Le.rotation.set(0,0,0)):(Le.position.set(.0568,.35,.05),Le.rotation.set(0,0,0)),Le.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Le.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(Le),i["mouth-line-l"]=Le;let Ze=xt?new ut(xt.endRadius,xt.baseRadius,xt.length,8,4):new ut(.5,.5,1,10,4);xt||Ze.scale(1,1,1);let w=new Ge(Ze,t.mouth??new dt({color:8947848}));w.name="Mouth line L",xt&&(w.position.copy(xt.midpoint),w.quaternion.copy(xt.quaternion)),w.castShadow=n.castShadow??!0,w.receiveShadow=n.receiveShadow??!0,w.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Le.add(w),s["mouth-line-l"]=w,a["mouth-line-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-l"]??(o["mouth-line-l"]=[]),o["mouth-line-l"].push(Le);let O=It({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),te=new at;te.name="Mouth line R__pivot",te.scale.set(1,1,1),O?(te.position.copy(O.start),te.rotation.set(0,0,0)):(te.position.set(-.0568,.35,.05),te.rotation.set(0,0,0)),te.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},te.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(te),i["mouth-line-r"]=te;let Q=O?new ut(O.endRadius,O.baseRadius,O.length,8,4):new ut(.5,.5,1,10,4);O||Q.scale(1,1,1);let de=new Ge(Q,t.mouth??new dt({color:8947848}));de.name="Mouth line R",O&&(de.position.copy(O.midpoint),de.quaternion.copy(O.quaternion)),de.castShadow=n.castShadow??!0,de.receiveShadow=n.receiveShadow??!0,de.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},te.add(de),s["mouth-line-r"]=de,a["mouth-line-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-r"]??(o["mouth-line-r"]=[]),o["mouth-line-r"].push(te);let fe=It(null),Y=new at;Y.name="Sea louse 1__pivot",Y.scale.set(1,1,1),fe?(Y.position.copy(fe.start),Y.rotation.set(0,0,0)):(Y.position.set(.071,.08,-.06),Y.rotation.set(0,0,0)),Y.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Y),i["louse-01"]=Y;let j=fe?new ut(fe.endRadius,fe.baseRadius,fe.length,8,4):new Nt(.5,16,10);fe||j.scale(.008,.024,.015);let pe=new Ge(j,t.louse??new dt({color:8947848}));pe.name="Sea louse 1",fe&&(pe.position.copy(fe.midpoint),pe.quaternion.copy(fe.quaternion)),pe.castShadow=n.castShadow??!0,pe.receiveShadow=n.receiveShadow??!0,pe.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.add(pe),s["louse-01"]=pe,a["louse-01"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-01"]??(o["louse-01"]=[]),o["louse-01"].push(Y);let C=It(null),J=new at;J.name="Sea louse 2__pivot",J.scale.set(1,1,1),C?(J.position.copy(C.start),J.rotation.set(0,0,0)):(J.position.set(.0708,-.05,-.03),J.rotation.set(0,0,0)),J.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(J),i["louse-02"]=J;let Z=C?new ut(C.endRadius,C.baseRadius,C.length,8,4):new Nt(.5,16,10);C||Z.scale(.008,.024,.015);let me=new Ge(Z,t.louse??new dt({color:8947848}));me.name="Sea louse 2",C&&(me.position.copy(C.midpoint),me.quaternion.copy(C.quaternion)),me.castShadow=n.castShadow??!0,me.receiveShadow=n.receiveShadow??!0,me.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.add(me),s["louse-02"]=me,a["louse-02"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-02"]??(o["louse-02"]=[]),o["louse-02"].push(J);let ae=It(null),oe=new at;oe.name="Sea louse 3__pivot",oe.scale.set(1,1,1),ae?(oe.position.copy(ae.start),oe.rotation.set(0,0,0)):(oe.position.set(.0771,.02,.02),oe.rotation.set(0,0,0)),oe.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(oe),i["louse-03"]=oe;let Be=ae?new ut(ae.endRadius,ae.baseRadius,ae.length,8,4):new Nt(.5,16,10);ae||Be.scale(.008,.024,.015);let Ke=new Ge(Be,t.louse??new dt({color:8947848}));Ke.name="Sea louse 3",ae&&(Ke.position.copy(ae.midpoint),Ke.quaternion.copy(ae.quaternion)),Ke.castShadow=n.castShadow??!0,Ke.receiveShadow=n.receiveShadow??!0,Ke.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.add(Ke),s["louse-03"]=Ke,a["louse-03"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-03"]??(o["louse-03"]=[]),o["louse-03"].push(oe);let se=It(null),Ce=new at;Ce.name="Sea louse 4__pivot",Ce.scale.set(1,1,1),se?(Ce.position.copy(se.start),Ce.rotation.set(0,0,0)):(Ce.position.set(.0674,-.12,-.01),Ce.rotation.set(0,0,0)),Ce.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ce.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Ce),i["louse-04"]=Ce;let et=se?new ut(se.endRadius,se.baseRadius,se.length,8,4):new Nt(.5,16,10);se||et.scale(.008,.024,.015);let ye=new Ge(et,t.louse??new dt({color:8947848}));ye.name="Sea louse 4",se&&(ye.position.copy(se.midpoint),ye.quaternion.copy(se.quaternion)),ye.castShadow=n.castShadow??!0,ye.receiveShadow=n.receiveShadow??!0,ye.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ce.add(ye),s["louse-04"]=ye,a["louse-04"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-04"]??(o["louse-04"]=[]),o["louse-04"].push(Ce);let st=It(null),bt=new at;bt.name="Sea louse 5__pivot",bt.scale.set(1,1,1),st?(bt.position.copy(st.start),bt.rotation.set(0,0,0)):(bt.position.set(.0713,.2,-.05),bt.rotation.set(0,0,0)),bt.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},bt.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(bt),i["louse-05"]=bt;let Qn=st?new ut(st.endRadius,st.baseRadius,st.length,8,4):new Nt(.5,16,10);st||Qn.scale(.008,.024,.015);let ei=new Ge(Qn,t.louse??new dt({color:8947848}));ei.name="Sea louse 5",st&&(ei.position.copy(st.midpoint),ei.quaternion.copy(st.quaternion)),ei.castShadow=n.castShadow??!0,ei.receiveShadow=n.receiveShadow??!0,ei.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},bt.add(ei),s["louse-05"]=ei,a["louse-05"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-05"]??(o["louse-05"]=[]),o["louse-05"].push(bt);let wn=It(null),Rn=new at;Rn.name="Sea louse 6__pivot",Rn.scale.set(1,1,1),wn?(Rn.position.copy(wn.start),Rn.rotation.set(0,0,0)):(Rn.position.set(.0735,.1,.05),Rn.rotation.set(0,0,0)),Rn.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Rn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Rn),i["louse-06"]=Rn;let Nr=wn?new ut(wn.endRadius,wn.baseRadius,wn.length,8,4):new Nt(.5,16,10);wn||Nr.scale(.008,.024,.015);let ti=new Ge(Nr,t.louse??new dt({color:8947848}));ti.name="Sea louse 6",wn&&(ti.position.copy(wn.midpoint),ti.quaternion.copy(wn.quaternion)),ti.castShadow=n.castShadow??!0,ti.receiveShadow=n.receiveShadow??!0,ti.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Rn.add(ti),s["louse-06"]=ti,a["louse-06"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-06"]??(o["louse-06"]=[]),o["louse-06"].push(Rn);let jt=It(null),cn=new at;cn.name="Sea louse 7__pivot",cn.scale.set(1,1,1),jt?(cn.position.copy(jt.start),cn.rotation.set(0,0,0)):(cn.position.set(-.064,-.02,-.07),cn.rotation.set(0,0,0)),cn.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},cn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(cn),i["louse-07"]=cn;let Fr=jt?new ut(jt.endRadius,jt.baseRadius,jt.length,8,4):new Nt(.5,16,10);jt||Fr.scale(.008,.024,.015);let ni=new Ge(Fr,t.louse??new dt({color:8947848}));ni.name="Sea louse 7",jt&&(ni.position.copy(jt.midpoint),ni.quaternion.copy(jt.quaternion)),ni.castShadow=n.castShadow??!0,ni.receiveShadow=n.receiveShadow??!0,ni.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},cn.add(ni),s["louse-07"]=ni,a["louse-07"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-07"]??(o["louse-07"]=[]),o["louse-07"].push(cn);let yn=It(null),xn=new at;xn.name="Sea louse 8__pivot",xn.scale.set(1,1,1),yn?(xn.position.copy(yn.start),xn.rotation.set(0,0,0)):(xn.position.set(-.0788,.12,-0),xn.rotation.set(0,0,0)),xn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(xn),i["louse-08"]=xn;let Ur=yn?new ut(yn.endRadius,yn.baseRadius,yn.length,8,4):new Nt(.5,16,10);yn||Ur.scale(.008,.024,.015);let An=new Ge(Ur,t.louse??new dt({color:8947848}));An.name="Sea louse 8",yn&&(An.position.copy(yn.midpoint),An.quaternion.copy(yn.quaternion)),An.castShadow=n.castShadow??!0,An.receiveShadow=n.receiveShadow??!0,An.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.add(An),s["louse-08"]=An,a["louse-08"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-08"]??(o["louse-08"]=[]),o["louse-08"].push(xn);let Gn=It(null),vn=new at;vn.name="Sea louse 9__pivot",vn.scale.set(1,1,1),Gn?(vn.position.copy(Gn.start),vn.rotation.set(0,0,0)):(vn.position.set(-.0601,-.15,-.04),vn.rotation.set(0,0,0)),vn.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},vn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(vn),i["louse-09"]=vn;let Or=Gn?new ut(Gn.endRadius,Gn.baseRadius,Gn.length,8,4):new Nt(.5,16,10);Gn||Or.scale(.008,.024,.015);let mi=new Ge(Or,t.louse??new dt({color:8947848}));mi.name="Sea louse 9",Gn&&(mi.position.copy(Gn.midpoint),mi.quaternion.copy(Gn.quaternion)),mi.castShadow=n.castShadow??!0,mi.receiveShadow=n.receiveShadow??!0,mi.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},vn.add(mi),s["louse-09"]=mi,a["louse-09"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-09"]??(o["louse-09"]=[]),o["louse-09"].push(vn);let Vn=It(null),Cn=new at;Cn.name="Sea louse 10__pivot",Cn.scale.set(1,1,1),Vn?(Cn.position.copy(Vn.start),Cn.rotation.set(0,0,0)):(Cn.position.set(-.0713,.27,-.02),Cn.rotation.set(0,0,0)),Cn.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Cn),i["louse-10"]=Cn;let kr=Vn?new ut(Vn.endRadius,Vn.baseRadius,Vn.length,8,4):new Nt(.5,16,10);Vn||kr.scale(.008,.024,.015);let b=new Ge(kr,t.louse??new dt({color:8947848}));return b.name="Sea louse 10",Vn&&(b.position.copy(Vn.midpoint),b.quaternion.copy(Vn.quaternion)),b.castShadow=n.castShadow??!0,b.receiveShadow=n.receiveShadow??!0,b.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.add(b),s["louse-10"]=b,a["louse-10"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-10"]??(o["louse-10"]=[]),o["louse-10"].push(Cn),e.userData.sculptRuntime={nodes:i,meshes:s,sockets:r,colliders:a,destructionGroups:o},e.userData.lookDevTargets={qualityPriority:"reference-fidelity",materialPass:{albedoPaletteRequired:!0,roughnessVariationRequired:!0,normalOrBumpRequired:!0,localOverridesRequired:!0,minimumTextureResolution:1024,preferredTextureResolution:2048,independentMapChannels:["albedo","roughness","height","normal","ambient-occlusion"],requiredSurfaceFrequencyBands:["macro","meso","micro"],geometryReliefRequiredWhenSilhouetteAffected:!0,referencePbrExtraction:{requiredWhenSourceImagePresent:!0,targetThreshold:.7,stopOnLowConfidence:!0,script:"forge/stage1_intake/extract_pbr_evidence.py",acceptedLimitation:"single-image extraction is reference-derived inference, not exact photogrammetry"},mustAvoid:["single flat albedo per material","uniform roughness","albedo texture reused as roughness/height/normal/AO","single-frequency random noise","plastic-looking smooth bark, stone, cloth, foliage, or aged material","local color/detail described only in prose without material masks","claiming exact PBR recovery when confidence is below the target threshold"]},lightingPass:{requiredTerms:["key light","fill light","rim or environment light","exposure","tone mapping","background","contact shadow"],mustAvoid:["ambient-only lighting","flat value range","missing contact shadow","reference lighting copied without separating material readability"]},screenshotReview:["Compare albedo palette and local color zones.","Compare roughness/normal/bump response under light.","Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.","Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.","Capture a neutral-light render to verify material readability without reference lighting.","Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.","Capture a reference-matched render from the same camera framing as the source."]},e.userData.actionReadiness={note:"Use root.userData.sculptRuntime.nodes for transforms, sockets for attachments, colliders for physics proxies, and destructionGroups for breakable sets."},e}function wp(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(.45,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new On(t)}function Rp(){let n=new at;n.name="laser-robot";let e=new dt({color:1382427,metalness:.35,roughness:.55}),t=new dt({color:3817800,metalness:.5,roughness:.4}),i=new dt({color:5989484,metalness:.7,roughness:.3}),s=.2,r=.9,a=new ci(new Yn({map:wp("rgba(90,170,255,.85)","rgba(40,110,255,.35)"),blending:In,transparent:!0,depthWrite:!1,opacity:.55}));a.scale.set(.95,1.85,1),a.position.z=-.25,a.name="halo",n.add(a),n.add(new Ge(new da(s,r,8,24),e));for(let p of[-1,1]){let v=new Ge(new Oi(.035,r+.1,.07),t);v.position.set(p*(s-.004),0,.03),n.add(v)}let o=new Ge(new Oi(.012,r*.95,.01),t);o.position.set(0,-.08,s-.002),n.add(o);let l=new Ge(new ut(.05,.065,.1,16),i);l.position.y=r/2+s+.03,n.add(l);let c=new Ge(new ut(.009,.009,12,6),new dt({color:657930}));c.position.y=r/2+s+6,n.add(c);let u=new at;u.name="leds";let d=new Tn({color:14676479});for(let p=0;p<3;p++)for(let v of[-1,1]){let E=new Ge(new Nt(.026,12,8),d);E.position.set(v*.048,.42-p*.085,s-.01),u.add(E)}n.add(u);let h=new Ge(new dr(.058,.014,10,24),i);h.position.set(0,.07,s-.005),n.add(h);let f=new Ge(new Nt(.042,16,12),new Tn({color:2779964}));f.position.set(0,.07,s-.012),f.name="lens",n.add(f);let g=new ci(new Yn({map:wp("rgba(220,255,230,1)","rgba(70,255,120,.6)"),blending:In,transparent:!0,depthWrite:!1,opacity:0}));g.scale.setScalar(.26),g.position.set(0,.07,s+.03),g.name="lensGlow",n.add(g);let _=new Ge(new dr(.07,.016,10,24),i);_.position.set(0,-.3,s-.005),n.add(_);let m=new Ge(new ha(.06,20),new dt({color:660504,roughness:.1,metalness:.2}));return m.position.set(0,-.3,s-.012),n.add(m),n}var tb=7,Pd=3,Ap=3.2,Np=1,nb=34,wr=2.6,os=-2.8,Ct=n=>document.getElementById(n),on=Ct("scene"),Jn={score:Ct("score"),wave:Ct("wave"),bar:Ct("liceBar"),level:Ct("liceLevel"),start:Ct("start"),over:Ct("over"),overScore:Ct("overScore"),overWhy:Ct("overWhy"),welfare:Ct("welfare")},Rr=new fc({canvas:on,antialias:!0,powerPreference:"high-performance"});Rr.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Rr.toneMapping=yr;Rr.toneMappingExposure=1.05;Rr.outputColorSpace=qt;var Bt=new ia,Fp=new ze("#0d4a57");Bt.background=Fp;Bt.fog=new na(Fp,.085);var kt=new Sn(52,1,.05,60);kt.position.set(0,0,6.2);kt.lookAt(0,0,0);var Id=new L(0,0,6.2),Ld=new L(0,0,0),gn={pos:Id.clone(),look:Ld.clone(),tPos:Id.clone(),tLook:Ld.clone(),ease:2.2,shake:0};Bt.add(new fr(10479342,666163,1.5));var Up=new _s(14285823,2);Up.position.set(-2,8,4);Bt.add(Up);var Ud=new _s(16777215,.55);Ud.position.copy(kt.position);Bt.add(Ud);function ib(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(190,230,230,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(0,64),e.lineTo(64,0),e.lineTo(128,64),e.lineTo(64,128),e.closePath(),e.stroke();let t=new On(n);return t.wrapS=t.wrapT=oi,t.repeat.set(26,8),t.colorSpace=qt,t}var Op=new Ge(new ut(11,11,14,48,1,!0),new Tn({map:ib(),transparent:!0,side:an,depthWrite:!1,fog:!0}));Op.position.set(0,0,-2);Bt.add(Op);function sb(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(220,255,255,0.55)"),t.addColorStop(1,"rgba(220,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=e.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.5,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=i,e.fillRect(0,0,64,256),new On(n)}var rb=sb(),kp=[];for(let n=0;n<6;n++){let e=new Ge(new Ki(1.2+Math.random(),9),new Tn({map:rb,transparent:!0,blending:In,depthWrite:!1,opacity:.25,fog:!1}));e.position.set(-5+n*2+Math.random(),2.5,-4-Math.random()*3),e.rotation.z=-.25+Math.random()*.1,e.userData.phase=Math.random()*10,kp.push(e),Bt.add(e)}var Od=500,kd=new Yt,bc=new Float32Array(Od*3);for(let n=0;n<Od;n++)bc[n*3]=(Math.random()-.5)*16,bc[n*3+1]=(Math.random()-.5)*10,bc[n*3+2]=-9+Math.random()*13;kd.setAttribute("position",new Mn(bc,3));var ab=new oa(kd,new or({color:13627376,size:.03,transparent:!0,opacity:.6,depthWrite:!1}));Bt.add(ab);var zt=Rp(),rs=1,Er=1.1;zt.position.set(rs,0,Er);zt.scale.setScalar(.85);Bt.add(zt);var Qa=zt.getObjectByName("lens"),ob=zt.getObjectByName("lensGlow"),Bp=zt.getObjectByName("leds"),wd=Bp.children.map(n=>{let e=n.material.clone();return n.material=e,e}),Cp=new ze(14676479),lb=new ze(2901074),cb=new ze(8380671),Ya=0,Bd=new Ge(new Ki(40,Np*2),new Tn({color:4652922,transparent:!0,opacity:.035,depthWrite:!1,blending:In}));Bd.position.set(-1.5,0,-1.5);Bt.add(Bd);var Hd=Tp({}),ub=Hd.userData.sculptRuntime,db=Object.keys(ub.nodes).filter(n=>n.startsWith("louse-")).sort(),Hp=new dt({color:16747050,emissive:5905920,roughness:.55});function xc(n,e){let t=null;return n.traverse(i=>{!t&&i.name===e&&(t=i)}),t}var sn=[];function hb(n){let e=Hd.clone(!0);e.scale.setScalar(1.75);let t=new at;t.add(e),Bt.add(t);let i=[];for(let r of db){let a=xc(e,`Sea louse ${Number(r.split("-")[1])}__pivot`);if(!a)continue;let o=a.children.find(l=>l.isMesh);o&&(o.material=Hp,o.scale.multiplyScalar(2.3),a.visible=!1,i.push({mesh:o,node:a,on:!1,pop:0,side:Math.sign(a.position.x)||1,baseZ:o.rotation.z,seed:Math.random()*10}))}let s={root:t,model:e,tail:xc(e,"Caudal fin__pivot"),pects:[xc(e,"Pectoral fin L__pivot"),xc(e,"Pectoral fin R__pivot")].filter(Boolean),lice:i,dir:n%2?1:-1,speed:.6+Math.random()*.5,y:0,z:0,phase:Math.random()*10,scorch:0};return Ic(s,!0),s}function Ic(n,e){n.y=os+.4+Math.random()*(wr-os-.8),n.z=-2.4+Math.random()*2.2,n.speed=(.55+Math.random()*.55)*yb();let t=zd(n.z)+1.2,i=e?(Math.random()*2-1)*t:-n.dir*t;n.root.position.set(i,n.y,n.z),n.root.rotation.set(0,n.dir>0?Math.PI/2:-Math.PI/2,0)}function zd(n){let e=kt.position.z-n;return 2*Math.tan(Ht.degToRad(kt.fov/2))*e*kt.aspect/2}function ls(n){return n.dir>0?-1:1}var Sc=new Tn({color:6160268,transparent:!0,opacity:0,blending:In,depthWrite:!1}),as=new Ge(new ut(.045,.045,1,10,1,!0),Sc),Dd=new Tn({color:15400943,transparent:!0,opacity:0,blending:In,depthWrite:!1});as.add(new Ge(new ut(.014,.014,1,6,1,!0),Dd));Bt.add(as);var zp=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(120,255,160,0.8)"),t.addColorStop(1,"rgba(0,255,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new On(n)})(),eo=new ci(new Yn({map:zp,blending:In,depthWrite:!1,transparent:!0,opacity:0}));eo.scale.setScalar(.9);Bt.add(eo);var fb=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");return e.strokeStyle="rgba(170,255,200,1)",e.lineWidth=7,e.shadowColor="rgba(90,255,140,1)",e.shadowBlur=12,e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),new On(n)})(),Mc=[];function vc(n,e=.9,t=16777215){let i=new ci(new Yn({map:fb,color:t,blending:In,transparent:!0,depthWrite:!1}));i.position.copy(n),Bt.add(i),Mc.push({s:i,life:.38,max:.38,size:e})}var $a=new ci(new Yn({map:zp,blending:In,depthWrite:!1,transparent:!0,opacity:0}));$a.scale.setScalar(.35);Bt.add($a);var Gp=new L,Vp=new L,pb=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let e=n.getContext("2d");return e.strokeStyle="rgba(220,255,255,.9)",e.lineWidth=2,e.beginPath(),e.arc(16,16,12,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,.8)",e.beginPath(),e.arc(12,11,3,0,Math.PI*2),e.fill(),new On(n)})(),ja=[];function Pp(n,e=.05){if(ja.length>70)return;let t=new ci(new Yn({map:pb,transparent:!0,depthWrite:!1,opacity:.8}));t.position.copy(n).add(new L((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),t.scale.setScalar(e*(.6+Math.random()*.8)),Bt.add(t),ja.push({s:t,life:2+Math.random(),vy:.45+Math.random()*.35,seed:Math.random()*10})}var Ec=[];function Mr(n,e,t="#b8ffcf",i=20){Ec.push({text:n,at:e.clone(),born:performance.now()/1e3,t:0,color:t,size:i})}var Tc=[],mb=new Nt(.025,6,4),gb=new Tn({color:16765562}),wc=[];function Rd(n,e=16765562,t=10){for(let i=0;i<t;i++){let s=new Ge(mb,e===16765562?gb:new Tn({color:e}));s.position.copy(n),Bt.add(s),Tc.push({p:s,v:new L((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2),life:.5+Math.random()*.3})}}var Hn=null;function Tr(n,e,t,i="sine",s=.12){if(!Hn)return;let r=Hn.createOscillator(),a=Hn.createGain();r.type=i,r.frequency.setValueAtTime(n,Hn.currentTime),r.frequency.exponentialRampToValueAtTime(e,Hn.currentTime+t),a.gain.setValueAtTime(s,Hn.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,Hn.currentTime+t),r.connect(a).connect(Hn.destination),r.start(),r.stop(Hn.currentTime+t)}var Ac=n=>{try{navigator.vibrate?.(n)}catch{}},re={running:!1,score:0,best:Number(localStorage.getItem("penPatrolBest")||0),wave:1,elapsed:0,spawnTimer:0,robotTargetY:0,pending:null,beamT:0,welfare:100,combo:0,mode:"arcade",paused:!1},Rt={progress:0,resting:!0,target:null};function yb(){return 1+(re.wave-1)*.12}function xb(){return Math.max(.45,2.1-(re.wave-1)*.22)}function Lc(){let n=0;for(let e of sn)for(let t of e.lice)t.on&&n++;return n}function Dc(){let n=[...sn].sort(()=>Math.random()-.5);for(let e of n){let t=ls(e),i=e.lice.filter(r=>!r.on&&(r.side===t||Math.random()<.25));if(!i.length)continue;let s=i[Math.random()*i.length|0];s.on=!0,s.pop=0,s.node.visible=!0;return}}function As(){Jn.score.textContent=String(re.score),Jn.wave.textContent=String(re.wave);let n=Lc()/sn.length,e=Math.min(1,n/Pd);Jn.bar.style.width=`${(e*100).toFixed(1)}%`,Jn.bar.style.background=e<.5?"#46ff7a":e<.8?"#ffd23f":"#ff5a3c",Jn.level.textContent=n.toFixed(2),Jn.welfare.textContent=`${Math.round(re.welfare)}%`,Jn.welfare.parentElement.hidden=re.welfare>=100,Nc(),vb.style.setProperty("--d",re.running&&re.mode==="arcade"?String(Math.max(0,(e-.6)/.4)):"0")}function Nc(){let n=document.body.classList;n.toggle("playing",re.running&&re.mode==="arcade"&&!re.paused),n.toggle("paused",re.running&&re.paused)}var vb=Ct("danger"),Za=Ct("banner");function Gd(n,e=""){Za.querySelector("b").textContent=n,Za.querySelector("span").textContent=e,Za.classList.remove("go"),Za.offsetWidth,Za.classList.add("go")}var Cc=new ue,Vt=new L;function Rs(n){return n.getWorldPosition(Vt),Vt.project(kt),{x:(Vt.x*.5+.5)*on.clientWidth,y:(-Vt.y*.5+.5)*on.clientHeight,behind:Vt.z>1}}var Ka=new Aa;function Wp(n,e){if(!re.running||re.mode!=="arcade")return;let t=on.getBoundingClientRect(),i=n-t.left,s=e-t.top,r=null;for(let c of sn){let u=ls(c);for(let d of c.lice){if(!d.on||d.side!==u)continue;let h=Rs(d.mesh);if(h.behind)continue;let f=Math.hypot(h.x-i,h.y-s);f<nb&&(!r||f<r.d)&&(r={f:c,l:d,d:f})}}if(r){r.l.mesh.getWorldPosition(Vt),Ip({fish:r.f,louse:r.l,point:Vt.clone()});return}Cc.set(i/t.width*2-1,-(s/t.height)*2+1),Ka.setFromCamera(Cc,kt);let a=Ka.intersectObjects(sn.map(c=>c.root),!0);if(a.length){let c=sn.find(u=>{let d=a[0].object;for(;d;){if(d===u.root)return!0;d=d.parent}return!1});Ip({fish:c,louse:null,point:a[0].point.clone(),local:c.root.worldToLocal(a[0].point.clone())});return}let o=new Pn(new L(0,0,1),-Er),l=new L;Ka.ray.intersectPlane(o,l),re.robotTargetY=Ht.clamp(l.y,os,wr)}function Ip(n){re.pending=n,re.robotTargetY=Ht.clamp(n.point.y,os,wr),Tr(520,600,.05,"triangle",.05)}function Vd(n){let e=new L;Qa.getWorldPosition(e);let t=n.louse?n.louse.mesh.getWorldPosition(new L):n.local?n.fish.root.localToWorld(n.local.clone()):n.point,i=e.distanceTo(t);if(as.scale.set(1,i,1),as.position.copy(e).add(t).multiplyScalar(.5),as.quaternion.setFromUnitVectors(new L(0,1,0),t.clone().sub(e).normalize()),re.beamT=.3,eo.position.copy(t),Gp.copy(e),Vp.copy(t),vc(e,.35,10354619),n.louse&&n.louse.on){n.louse.on=!1,n.louse.node.visible=!1;let s=new Ge(n.louse.mesh.geometry,Hp);n.louse.mesh.getWorldQuaternion(s.quaternion),n.louse.mesh.getWorldScale(s.scale),s.position.copy(t),Bt.add(s),wc.push({o:s,v:new L((Math.random()-.5)*.4,.3,.6),life:1.2}),Rd(t),vc(t,.9),re.combo++;let r=10*Math.min(5,re.combo);if(re.score+=r,Mr(re.combo>1?`+${r} \xD7${Math.min(5,re.combo)}`:`+${r}`,t,"#b8ffcf",re.combo>1?24:20),document.body.classList.remove("show-hint"),n.fish.lice.every(a=>!a.on)){let a=n.fish.root.position.clone().add(new L(0,.35,.3));Mr("CLEAN \u2713",a,"#7dffb0",18),Rd(n.fish.root.position,8257456,14),vc(n.fish.root.position,1.8,8257456)}Tr(1800,240,.18,"sawtooth",.07),Ac(18)}else re.combo=0,re.welfare=Math.max(0,re.welfare-12),n.fish.scorch=1,Rd(t,16734780,6),vc(t,.7,16738890),gn.shake=.12,Mr("\u221212% welfare",t,"#ff8f78",16),Tr(180,90,.25,"square",.08),Ac([40,40,40]),re.welfare<=0&&Wd("Fish welfare reached 0%. A laser that hurts the salmon is worse than the lice.");As()}var to=!1,Nd={x:0,y:0,t:0};on.addEventListener("pointerdown",n=>{on.setPointerCapture(n.pointerId),to=!1,Nd={x:n.clientX,y:n.clientY,t:performance.now()}});on.addEventListener("pointermove",n=>{if(!(!(n.buttons&1)&&n.pointerType==="mouse")&&(Math.hypot(n.clientX-Nd.x,n.clientY-Nd.y)>14&&(to=!0),to&&re.running&&re.mode==="arcade")){let e=on.getBoundingClientRect();Cc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Ka.setFromCamera(Cc,kt);let t=new L;Ka.ray.intersectPlane(new Pn(new L(0,0,1),-Er),t),re.robotTargetY=Ht.clamp(t.y,os,wr),re.pending=null}});on.addEventListener("pointerup",n=>{to||Wp(n.clientX,n.clientY),to=!1});function Fc(n="arcade"){if(!Hn)try{Hn=new(window.AudioContext||window.webkitAudioContext)}catch{Hn=null}Hn?.resume(),Object.assign(re,{running:!0,paused:!1,score:0,wave:1,elapsed:0,spawnTimer:.6,pending:null,welfare:100,combo:0,robotTargetY:0,mode:n}),document.body.classList.toggle("show-hint",n==="arcade"),Ct("pause").classList.add("hidden"),Rt.target=null,Rt.progress=0,document.body.classList.toggle("therapy",n==="therapy");for(let e of sn){for(let t of e.lice)t.on=!1,t.node.visible=!1;Ic(e,!0)}for(let e=0;e<3;e++)Dc();Jn.start.classList.add("hidden"),Jn.over.classList.add("hidden"),As(),Gd(n==="therapy"?"Therapy":"Wave 1",n==="therapy"?"Each repetition fires the laser":"Tap the orange lice")}function Wd(n){if(!re.running)return;re.running=!1,re.paused=!1,Ct("pause").classList.add("hidden"),document.body.classList.remove("show-hint");let e=re.score>re.best;e&&(re.best=re.score,localStorage.setItem("penPatrolBest",String(re.best))),Jn.overScore.textContent=String(re.score),Ct("overBestBox").textContent=e?"New best":re.best>0?`Best ${re.best}`:"",qp(),Jn.overWhy.textContent=n,Ct("overTrace").textContent="",Ct("overTitle").textContent="Round over",Ct("overScoreLabel").textContent="Score",Jn.over.classList.remove("hidden"),As(),Tr(400,80,.6,"triangle",.1),Ac([80,60,160])}Ct("play").addEventListener("click",()=>Fc("arcade"));Ct("again").addEventListener("click",()=>Fc("arcade"));function Xp(){!re.running||re.mode!=="arcade"||re.paused||(re.paused=!0,re.pending=null,Ct("pause").classList.remove("hidden"),Nc())}function _b(){re.paused&&(re.paused=!1,Ct("pause").classList.add("hidden"),Nc())}Ct("pauseBtn").addEventListener("click",Xp);Ct("resume").addEventListener("click",_b);Ct("quit").addEventListener("click",()=>{re.paused=!1,Wd("You ended the round.")});document.addEventListener("visibilitychange",()=>{document.hidden&&(Rc=0,Xp())});function qp(){let n=Ct("startBest");n.hidden=re.best<=0,n.textContent=`Best ${re.best}`}qp();function Pc(n,e){if(!n.on||n.side!==ls(e))return!1;let t=Rs(n.mesh);return!t.behind&&t.x>24&&t.x<on.clientWidth-60&&t.y>90&&t.y<on.clientHeight-150}function Fd(){let n=null;for(let e of sn)for(let t of e.lice){if(!Pc(t,e))continue;let i=Math.abs(t.mesh.getWorldPosition(Vt).y-zt.position.y)+Math.abs(e.root.position.x-rs)*.15;(!n||i<n.d)&&(n={fish:e,louse:t,d:i})}return n&&{fish:n.fish,louse:n.louse}}function bb(n){if(!Rt.resting){re.spawnTimer-=n;let t=0;for(let i of sn)for(let s of i.lice)Pc(s,i)&&t++;re.spawnTimer<=0&&(t<3||Lc()<sn.length)&&(re.spawnTimer=2.5,Dc())}let e=Rt.target;(!e||!Pc(e.louse,e.fish))&&(Rt.target=Fd()),Rt.target&&(re.robotTargetY=Ht.clamp(Rt.target.louse.mesh.getWorldPosition(Vt).y,os,wr))}function Sb(){if(!re.running)return!1;if((!Rt.target||!Pc(Rt.target.louse,Rt.target.fish))&&(Rt.target=Fd()),!Rt.target){let t=on.clientWidth,i=on.clientHeight,s=sn.filter(r=>{let a=Rs(r.root);return!a.behind&&a.x>40&&a.x<t-80&&a.y>110&&a.y<i-170}).sort((r,a)=>Math.abs(r.root.position.y-zt.position.y)-Math.abs(a.root.position.y-zt.position.y));for(let r of s){let a=r.lice.find(o=>!o.on&&o.side===ls(r));if(a){a.on=!0,a.pop=1,a.node.visible=!0,a.node.scale.setScalar(1);break}}Rt.target=Fd()}if(!Rt.target)return Mr("Rep counted",Qa.getWorldPosition(new L),"#b8ffcf",18),!1;let{fish:n,louse:e}=Rt.target;return Vd({fish:n,louse:e,point:e.mesh.getWorldPosition(new L)}),Rt.target=null,!0}function Yp(){re.running=!1,re.paused=!1,re.pending=null,Rt.target=null,document.body.classList.remove("show-hint"),Nc()}var Ft={active:!1,boxes:0,aim:null,hero:null};function Lp(){for(let n of sn)for(let e of n.lice)e.on=!1,e.node.visible=!1}var Zp={begin(){Yp(),Object.assign(re,{score:0,combo:0,welfare:100,wave:1}),Ft.active=!0,Ft.boxes=0,Ft.aim=null,document.body.classList.add("demo"),Lp();let n=sn[0];n.dir=1,n.root.rotation.set(0,Math.PI/2,0),n.hold=new L(rs-2.1,.15,-.1),n.root.position.set(rs-6,.15,-.1),n.y=.15,Ft.hero=n,re.robotTargetY=.9,As()},end(){Ft.active=!1,Ft.aim=null,Ft.boxes=0,document.body.classList.remove("demo"),Ft.hero&&(Ft.hero.hold=void 0,Ic(Ft.hero,!0),Ft.hero=null),Lp(),Zp.cam(Id,Ld,2.2),re.robotTargetY=0},cam(n,e,t=2.2){gn.tPos.copy(n),gn.tLook.copy(e),gn.ease=t},infest(n){let e=Ft.hero,t=ls(e),s=e.lice.filter(r=>!r.on&&r.side===t).slice(0,n);for(let r of s)r.on=!0,r.pop=0,r.node.visible=!0;return s},liceOn(){return Ft.hero?Ft.hero.lice.filter(n=>n.on&&n.side===ls(Ft.hero)):[]},zap(n){let e=Ft.hero;Vd({fish:e,louse:n,point:n.mesh.getWorldPosition(new L)})},robotY(n){re.robotTargetY=n},world(n){return n.getWorldPosition(new L)},screen(n){return Vt.copy(n).project(kt),{x:(Vt.x*.5+.5)*on.clientWidth,y:(-Vt.y*.5+.5)*on.clientHeight}},robot:zt,lens:Qa,leds:Bp,demo:Ft,ROBOT_Z:Er,robotX:()=>rs,pop:Mr},Ja=Ct("fx"),$e=Ja.getContext("2d"),ss=new li().setFromObject(Hd);ss.min.multiplyScalar(1.75);ss.max.multiplyScalar(1.75);var Ad=new L,Mb=1.8,_c=new Map,Dp=null,Cd=0;function Eb(n,e,t){for(let i=Ec.length-1;i>=0;i--){let s=Ec[i];if(s.t=t-s.born,s.t>1.1){Ec.splice(i,1);continue}Vt.copy(s.at).project(kt);let r=(Vt.x*.5+.5)*n,a=(-Vt.y*.5+.5)*e-s.t*46,o=s.t<.12?Jp(s.t/.12):1;$e.globalAlpha=Math.min(1,(1.1-s.t)*3),$e.font=`900 ${Math.round(s.size*o)}px system-ui, sans-serif`,$e.textAlign="center",$e.lineWidth=4,$e.strokeStyle="rgba(0,30,30,.7)",$e.strokeText(s.text,r,a),$e.fillStyle=s.color,$e.fillText(s.text,r,a)}$e.globalAlpha=1}function Jp(n){return 1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2)}function Tb(n){let e=Math.min(window.devicePixelRatio||1,2),t=on.clientWidth,i=on.clientHeight;if((Ja.width!==Math.round(t*e)||Ja.height!==Math.round(i*e))&&(Ja.width=Math.round(t*e),Ja.height=Math.round(i*e)),$e.setTransform(e,0,0,e,0,0),$e.clearRect(0,0,t,i),Eb(t,i,n),!re.running&&!Ft.active)return;if(Ft.boxes>0){$e.lineWidth=1.6,$e.strokeStyle="rgba(255,74,74,.92)";let p=0;for(let v of sn){if(!Ft.active&&Math.abs(v.root.position.y-zt.position.y)>Mb)continue;let E=ls(v);for(let S of v.lice){if(!S.on||S.side!==E)continue;let R=Rs(S.mesh);if(R.behind)continue;let T=Math.min(1,Math.max(0,Ft.boxes*6-p++));if(T<=0)continue;let y=_c.get(S)??n;_c.set(S,y);let M=Math.min(1,(n-y)/.25)*T,D=9+(1-M)*10;$e.globalAlpha=M,$e.strokeRect(R.x-D,R.y-D,D*2,D*2),$e.globalAlpha=1}}}for(let[p]of _c)p.on||_c.delete(p);let s=Ft.active?Ft.aim:re.pending?{fish:re.pending.fish,louse:re.pending.louse}:Rt.target,r=s?s.louse||s.fish:null;if(r!==Dp&&(Dp=r,Cd=n),!s)return;let a=Math.min(1,(n-Cd)/.22),o=1/0,l=1/0,c=-1/0,u=-1/0;s.fish.root.updateMatrixWorld();for(let p=0;p<8;p++){Ad.set(p&1?ss.max.x:ss.min.x,p&2?ss.max.y:ss.min.y,p&4?ss.max.z:ss.min.z).applyMatrix4(s.fish.root.matrixWorld).project(kt);let v=(Ad.x*.5+.5)*t,E=(-Ad.y*.5+.5)*i;o=Math.min(o,v),c=Math.max(c,v),l=Math.min(l,E),u=Math.max(u,E)}let d=8+(1-a)*40,h=Math.min(18,(c-o)/4);o-=d,l-=d,c+=d,u+=d,$e.globalAlpha=a,$e.strokeStyle="rgba(255,255,255,.92)",$e.lineWidth=2.5,$e.beginPath();for(let[p,v,E,S]of[[o,l,1,1],[c,l,-1,1],[o,u,1,-1],[c,u,-1,-1]])$e.moveTo(p+E*h,v),$e.lineTo(p,v),$e.lineTo(p,v+S*h);$e.stroke();let f=Rs(Qa),g=s.louse?Rs(s.louse.mesh):{x:(o+c)/2,y:(l+u)/2,behind:!1},_=Qa.getWorldPosition(new L).distanceTo(s.louse?s.louse.mesh.getWorldPosition(Vt):s.fish.root.position),m=Math.min(1,Math.max(0,(n-Cd-.1)/.35));$e.globalAlpha=1,$e.setLineDash([4,5]),$e.lineDashOffset=-n*30,$e.lineWidth=1.2,$e.strokeStyle="rgba(255,255,255,.6)",$e.beginPath(),$e.moveTo(f.x,f.y),$e.lineTo(f.x+(g.x-f.x)*m,f.y+(g.y-f.y)*m),$e.stroke(),$e.setLineDash([]),$e.globalAlpha=m,$e.fillStyle="#fff",$e.font="700 15px system-ui, sans-serif",$e.textAlign="center",$e.fillText(`${_.toFixed(1)}m`,(f.x+g.x)/2,(f.y+g.y)/2-8),$e.globalAlpha=1,re.mode==="therapy"&&s.louse&&!Ft.active&&($e.strokeStyle=Rt.resting?"rgba(255,255,255,.35)":"#5dff8c",$e.lineWidth=4,$e.beginPath(),$e.arc(g.x,g.y,17,-Math.PI/2,-Math.PI/2+Math.max(.001,Rt.progress)*Math.PI*2),$e.stroke(),!Rt.resting&&Rt.progress>.84&&($e.strokeStyle=`rgba(93,255,140,${.4+.4*Math.sin(n*14)})`,$e.lineWidth=2,$e.beginPath(),$e.arc(g.x,g.y,24,0,Math.PI*2),$e.stroke()))}function $p(){let n=window.innerWidth,e=window.innerHeight;Rr.setSize(n,e,!1),kt.aspect=n/e,kt.fov=n<e?62:50,kt.updateProjectionMatrix();let t=e/(2*Math.tan(Ht.degToRad(kt.fov/2))*(kt.position.z-Er));rs=zd(Er)-Math.max(.32,36/t),zt.position.x=rs}window.addEventListener("resize",$p);$p();for(let n=0;n<tb;n++)sn.push(hb(n));var Rc=0;function jp(n){requestAnimationFrame(jp);let e=n/1e3,t=Rc&&!re.paused?Math.min(.05,e-Rc):0;Rc=e;for(let l of kp)l.material.opacity=.16+.1*Math.sin(e*.7+l.userData.phase);let i=kd.attributes.position;for(let l=0;l<Od;l++){let c=i.getY(l)-t*.08;c<-5&&(c=5),i.setY(l,c),i.setX(l,i.getX(l)+Math.sin(e*.5+l)*t*.03)}i.needsUpdate=!0;for(let l of sn){l.phase+=t*(4+l.speed*3);let c=zd(l.z)+1.4;l.hold?(l.root.position.x+=(l.hold.x+Math.sin(e*.35)*.08-l.root.position.x)*Math.min(1,t*2),l.root.position.z+=(l.hold.z-l.root.position.z)*Math.min(1,t*2),l.y=l.hold.y):l.root.position.x+=l.dir*l.speed*t,l.root.position.y=l.y+Math.sin(l.phase*.25)*.12,l.root.rotation.y=(l.dir>0?Math.PI/2:-Math.PI/2)+Math.sin(l.phase)*.06,l.tail&&(l.tail.rotation.y=Math.sin(l.phase)*.45);for(let u of l.pects)u.rotation.x=Math.sin(l.phase*.8)*.15;for(let u of l.lice)u.on&&(u.pop<1&&(u.pop=Math.min(1,u.pop+t*3),u.node.scale.setScalar(Math.max(.05,Jp(u.pop)))),u.mesh.rotation.z=u.baseZ+Math.sin(e*7+u.seed)*.28);l.scorch>0&&(l.scorch=Math.max(0,l.scorch-t*1.5),l.model.position.x=Math.sin(e*60)*.03*l.scorch),!l.hold&&l.dir*l.root.position.x>c&&(l.dir*=-1,Ic(l,!1))}let s=re.robotTargetY-zt.position.y,r=Ht.clamp(s*7,-Ap,Ap);Ya+=(r-Ya)*Math.min(1,t*9),zt.position.y+=Ht.clamp(Ya*t,-Math.abs(s),Math.abs(s)),zt.rotation.z=Ht.clamp(Ya*.05,-.12,.12)+Math.sin(e*.9)*.015,zt.position.x=rs+Math.sin(e*1.3)*.02,Bd.position.y=zt.position.y,Math.abs(Ya)>.4&&Math.random()<t*14&&Pp(Vt.set(zt.position.x,zt.position.y+.7,zt.position.z),.05),Math.random()<t*.8&&Pp(Vt.set((Math.random()-.5)*6,os,-1-Math.random()*2),.04);let a=1-Math.exp(-t*gn.ease);if(gn.pos.lerp(gn.tPos,a),gn.look.lerp(gn.tLook,a),gn.shake=Math.max(0,gn.shake-t*.6),kt.position.copy(gn.pos),gn.shake>0&&kt.position.add(Vt.set(Math.sin(e*71)*gn.shake,Math.sin(e*53)*gn.shake,0)),kt.lookAt(gn.look),kt.updateMatrixWorld(),Ud.position.copy(kt.position),re.running&&re.mode==="therapy")bb(t);else if(re.running){re.elapsed+=t;let l=1+Math.floor(re.elapsed/25);if(l!==re.wave&&(re.wave=l,Gd(`Wave ${l}`,"The lice are breeding faster"),Tr(300,900,.3,"triangle",.06),As()),re.spawnTimer-=t,re.spawnTimer<=0&&(re.spawnTimer=xb()*(.7+Math.random()*.6),Dc(),As()),re.pending){let c=re.pending,u=c.louse?c.louse.mesh.getWorldPosition(Vt).y:c.local?c.fish.root.localToWorld(Vt.copy(c.local)).y:c.point.y;re.robotTargetY=Ht.clamp(u,os,wr),Math.abs(zt.position.y-u)<Np*.35&&(re.pending=null,c.louse&&(!c.louse.on||c.louse.side!==ls(c.fish))?(Mr("It got away",c.fish.root.position,"#ffd38f",16),re.combo=0):Vd(c))}Lc()/sn.length>=Pd&&Wd(`The pen passed ${Pd.toFixed(1)} lice per fish. In Norway the legal limit is far lower \u2014 0.5 adult female lice per fish.`)}if(re.beamT>0){let l=1-re.beamT/.3;as.scale.x=as.scale.z=1.8-1.4*l,$a.material.opacity=l<.35?1:0,$a.position.lerpVectors(Gp,Vp,Math.min(1,l/.3)),re.beamT-=t,Sc.opacity=Math.max(0,re.beamT/.3)*.8,Dd.opacity=Math.max(0,re.beamT/.3),eo.material.opacity=Sc.opacity}else Sc.opacity=0,Dd.opacity=0,eo.material.opacity=0,$a.material.opacity=0;for(let l=Mc.length-1;l>=0;l--){let c=Mc[l];c.life-=t;let u=1-c.life/c.max;c.s.scale.setScalar(c.size*(.15+.85*(1-(1-u)*(1-u)))),c.s.material.opacity=Math.max(0,1-u),c.life<=0&&(Bt.remove(c.s),c.s.material.dispose(),Mc.splice(l,1))}for(let l=ja.length-1;l>=0;l--){let c=ja[l];c.life-=t,c.s.position.y+=c.vy*t,c.s.position.x+=Math.sin(e*3+c.seed)*t*.08,c.s.material.opacity=Math.min(.8,c.life),c.life<=0&&(Bt.remove(c.s),c.s.material.dispose(),ja.splice(l,1))}for(let l=Tc.length-1;l>=0;l--){let c=Tc[l];c.life-=t,c.v.y-=t*1.5,c.p.position.addScaledVector(c.v,t),c.p.scale.setScalar(Math.max(.01,c.life*2)),c.life<=0&&(Bt.remove(c.p),Tc.splice(l,1))}for(let l=wc.length-1;l>=0;l--){let c=wc[l];c.life-=t,c.v.y-=t*.9,c.o.position.addScaledVector(c.v,t),c.o.rotation.x+=t*6,c.o.scale.multiplyScalar(1-t*.6),c.life<=0&&(Bt.remove(c.o),wc.splice(l,1))}let o=!!re.pending||re.mode==="therapy"&&re.running&&Rt.progress>.05&&!Rt.resting;for(let l=0;l<wd.length;l++)o?wd[l].color.copy(Math.sin(e*30)>0?Cp:cb):wd[l].color.lerpColors(lb,Cp,.35+.65*Math.max(0,Math.sin(e*3.2-l*.9)));ob.material.opacity=Math.max(re.beamT/.3,re.mode==="therapy"&&!Rt.resting?Rt.progress*.8:0),Tb(e),Rr.render(Bt,kt)}requestAnimationFrame(jp);As();var Dn={startRound:Fc,stopRound:Yp,therapy:Rt,therapyFire:Sb,tone:Tr,buzz:Ac,banner:Gd,demo:Zp,get score(){return re.score},get running(){return re.running}};window.__penPatrol={beam:as,robot:zt,state:re,therapy:Rt,fishes:sn,spawnLouse:Dc,startRound:Fc,screenOf:Rs,onTap:Wp,liceTotal:Lc};var Ti=Object.freeze({knee:{label:"Seated knee extension",view:"Side view",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Extend within approved range",back:"Return to start"},slide:{label:"Heel slide",view:"Side view of bed",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Slide within approved range",back:"Slide back to start"},march:{label:"Seated hip flexion",view:"Side view",joints:[11,23,25],jointNames:["Shoulder","Hip","Knee"],out:"Move within approved range",back:"Return to start"},ankle:{label:"Ankle movement",view:"Side view of lower leg and foot",joints:[25,27,31],jointNames:["Knee","Ankle","Foot"],out:"Move ankle within approved range",back:"Return to start"}}),$t=Object.freeze({maxReps:30,maxHoldMs:1e4,maxGapMs:500,confirmMs:240,minDelta:6,margin:.025,minVisibility:.65,maxSamples:12,minSamples:6,maxSpread:7}),zn=Number.isFinite,Kp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Xd(n){return!!n&&zn(n.x)&&zn(n.y)&&zn(n.visibility)&&n.visibility>=$t.minVisibility&&n.x>$t.margin&&n.x<1-$t.margin&&n.y>$t.margin&&n.y<1-$t.margin}function qd(n,e){let t=Ti[n];return!t||e!=="left"&&e!=="right"?[]:t.joints.map(i=>i+(e==="right"?1:0))}function wb(n,e,t,i,s){if(!n||!e||!t||!zn(i)||!zn(s)||i<=0||s<=0)return null;let r=(n.x-e.x)*i,a=(n.y-e.y)*s,o=(t.x-e.x)*i,l=(t.y-e.y)*s,c=Math.hypot(r,a),u=Math.hypot(o,l);return c<4||u<4?null:Math.acos(Kp((r*o+a*l)/(c*u),-1,1))*180/Math.PI}function Qp(n,e,t,i,s){let r=qd(e,t);if(r.length!==3||!Array.isArray(n)||n.length<33)return{valid:!1,reason:"joints",ids:r,visible:r.map(()=>!1)};let a=r.map(d=>n[d]),o=a.map(Xd);if(!o.every(Boolean))return{valid:!1,reason:"joints",ids:r,visible:o};let l=Math.max(...a.map(d=>d.x))-Math.min(...a.map(d=>d.x)),c=Math.max(...a.map(d=>d.y))-Math.min(...a.map(d=>d.y));if(Math.hypot(l,c)<.105)return{valid:!1,reason:"small",ids:r,visible:o};let u=wb(a[0],a[1],a[2],i,s);return{valid:zn(u),reason:zn(u)?"":"geometry",value:u??void 0,ids:r,visible:o,anchor:{x:a[0].x,y:a[0].y}}}function Yd(n){if(!Array.isArray(n)||n.length<$t.minSamples||n.length>$t.maxSamples||!n.every(zn))return null;let e=n.slice().sort((i,s)=>i-s),t=e[e.length-1]-e[0];return t>$t.maxSpread?null:{value:e[Math.floor(e.length/2)],spread:t}}function em(n,e){if(!n||!e||![n.value,e.value,n.spread,e.spread].every(zn))return null;let t=e.value-n.value;return Math.abs(t)<Math.max($t.minDelta,n.spread*2.5,e.spread*2.5)?null:{start:n.value,delta:t}}function Zd(n,e,t,i){return!(n in Ti)||e!=="left"&&e!=="right"||!Number.isInteger(t)||t<1||t>$t.maxReps||!Number.isInteger(i)||i<0||i>$t.maxHoldMs?null:{exercise:n,side:e,reps:t,holdMs:i}}function tm(n,e){return!n||!e||!zn(e.start)||!zn(e.delta)||Math.abs(e.delta)<$t.minDelta||!Zd(n.exercise,n.side,n.reps,n.holdMs)?null:{phase:"START",count:0,limit:n.reps,holdMs:n.holdMs,start:e.start,delta:e.delta,since:null,last:null,progress:0,reason:""}}function zi(n,e){return{...n,phase:"START",since:null,last:null,progress:0,reason:e}}function nm(n,e,t,i=!0){if(!n||n.phase==="DONE")return{state:n,event:"none"};if(!i||!zn(e)||!zn(t))return{state:zi(n,"tracking"),event:"lost"};if(n.last!==null&&(t<=n.last||t-n.last>$t.maxGapMs))return{state:{...zi(n,"gap"),last:t},event:"lost"};let s=(e-n.start)/n.delta,r={...n,last:t,progress:Kp(s),reason:""},a="none";if(s>1.28||s<-.35)return{state:{...zi(r,"range"),last:t},event:"reset"};let o=s>=-.22&&s<=.22,l=s>=.84&&s<=1.18,c=(u,d)=>u?(r.since===null&&(r.since=t),t-r.since>=d):(r.since=null,!1);if(r.phase==="START")c(o,$t.confirmMs)&&(r.phase="OUT",r.since=null,a="ready");else if(r.phase==="OUT")c(l,$t.confirmMs)&&(r.phase=r.holdMs>0?"HOLD":"RETURN",r.since=r.holdMs>0?t:null,a="endpoint");else if(r.phase==="HOLD"){if(!l)return{state:{...zi(r,"hold-interrupted"),last:t},event:"hold-interrupted"};c(!0,r.holdMs)&&(r.phase="RETURN",r.since=null,a="return")}else if(r.phase==="RETURN")c(o,$t.confirmMs)&&(r.count++,r.since=null,r.phase=r.count>=r.limit?"DONE":"OUT",a=r.phase==="DONE"?"complete":"rep");else return{state:zi(r,"state"),event:"reset"};return{state:r,event:a}}var Ab="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21",Cb="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",Jd=new URLSearchParams(location.search),Ps=Jd.get("sim")==="1",no=null,Cs=null;function Uc(n,e,t){let i=0;return Promise.race([n,new Promise((s,r)=>{i=window.setTimeout(()=>r(new Error(t)),e)})]).finally(()=>clearTimeout(i))}var Pb=new Function("u","return import(u)");function Ib(){if(no)return Promise.resolve(no);if(Cs)return Cs;let n=Jd.get("mpbase")||Ab;return Cs=(async()=>{let t=await Pb(n+"/vision_bundle.mjs");if(!t.FilesetResolver||!t.PoseLandmarker)throw new Error("Pose SDK unavailable");let i=await t.FilesetResolver.forVisionTasks(n+"/wasm"),s=r=>({baseOptions:{modelAssetPath:Jd.get("mpmodel")||Cb,delegate:r},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6,minTrackingConfidence:.6,outputSegmentationMasks:!1});try{return await t.PoseLandmarker.createFromOptions(i,s("GPU"))}catch{return await t.PoseLandmarker.createFromOptions(i,s("CPU"))}})().then(t=>(no=t,Cs=null,t),t=>{throw Cs=null,t}),Cs.catch(()=>{}),Cs}function sm(n){return{video:n,stream:null,mirror:!0,generation:0}}function $d(n){n.generation++;let e=n.stream;if(n.stream=null,e)for(let t of e.getTracks())try{t.stop()}catch{}n.video.srcObject=null}async function rm(n,e,t){$d(n);let i=n.generation;if(Ps){n.mirror=!1,await Uc(Lb(),1e3,"sim");return}if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error("Open the game over HTTPS in Chrome or Safari to use the camera.");let s;try{let a=navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:e},width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:24}}});a.then(o=>{i!==n.generation&&o.getTracks().forEach(l=>l.stop())},()=>{}),s=await Uc(a,3e4,"Camera permission timed out.")}catch(a){throw new Error(a?.name==="NotAllowedError"?"Camera permission denied. Allow it in the browser settings, then retry.":a?.name==="NotFoundError"?"No camera found on this device.":String(a?.message||"The camera could not start."))}if(i!==n.generation){s.getTracks().forEach(a=>a.stop());return}n.stream=s;let r=s.getVideoTracks()[0];if(!r)throw new Error("No video track was returned.");n.mirror=(r.getSettings?.().facingMode||e)!=="environment",n.video.classList.toggle("mirror",n.mirror),n.video.muted=!0,n.video.srcObject=s,r.addEventListener("ended",()=>{i===n.generation&&t()}),await Uc(n.video.play(),7e3,"The camera preview could not start."),await Uc(Ib(),45e3,"Body tracking did not load. Check the connection and retry, or play by touch.")}var ln={pose:"start",exercise:"knee",side:"left",t0:performance.now()};async function Lb(){}var Db={knee:[95,160],slide:[170,105],march:[95,65],ankle:[95,125]};function Nb(n){let e=Array.from({length:33},()=>({x:.5,y:.5,visibility:.2})),[t,i,s]=qd(ln.exercise,ln.side),[r,a]=Db[ln.exercise],o=0;if(ln.pose==="end")o=1;else if(ln.pose==="cycle"){let g=(n-ln.t0)/1e3%5.2,_=m=>m*m*(3-2*m);o=g<1.2?0:g<2?_((g-1.2)/.8):g<3.6?1:g<4.4?1-_((g-3.6)/.8):0}let l=r+(a-r)*o+(Math.random()-.5)*.8,c={x:.5,y:.52},u=-150*Math.PI/180,d={x:c.x+Math.cos(u)*.2*.75,y:c.y+Math.sin(u)*.2},h=u+l*Math.PI/180,f={x:c.x+Math.cos(h)*.22*.75,y:c.y+Math.sin(h)*.22};for(let[g,_]of[[t,d],[i,c],[s,f]])e[g]={x:_.x,y:_.y,visibility:.99};return e}var im=-1;function am(n,e){if(Ps)return{landmarks:Nb(e),w:640,h:480};let t=n.video;return!n.stream||!no||t.readyState<2||t.currentTime===im?null:(im=t.currentTime,{landmarks:no.detectForVideo(t,e)?.landmarks?.[0]||null,w:t.videoWidth||640,h:t.videoHeight||480})}var Fb=[[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];function om(n,e,t,i,s,r,a){if(n.clearRect(0,0,e,t),!i)return;let o=c=>(r?1-c.x:c.x)*e,l=(c,u,d)=>{!a(i[c])||!a(i[u])||(n.strokeStyle=d?"#5dff8c":"rgba(210,240,230,.45)",n.lineWidth=d?Math.max(4,e/100):Math.max(2,e/220),n.lineCap="round",n.beginPath(),n.moveTo(o(i[c]),i[c].y*t),n.lineTo(o(i[u]),i[u].y*t),n.stroke())};for(let[c,u]of Fb)l(c,u,!1);for(let c=1;c<s.length;c++)l(s[c-1],s[c],!0);for(let c of s){let u=i[c];a(u)&&(n.fillStyle="#eafff0",n.beginPath(),n.arc(o(u),u.y*t,Math.max(4,e/115),0,Math.PI*2),n.fill())}}var Kd=n=>n*Math.PI/180,Ar=(n,e,t)=>({x:n.x+Math.cos(Kd(e))*t,y:n.y+Math.sin(Kd(e))*t}),Oc=(n,e,t)=>n+(e-n)*t;function jd(n,e){if(n==="slide"){let m={x:44,y:56},p=Oc(175,100,e),v=Math.sqrt(1301-1300*Math.cos(Kd(p))),E=Math.acos(Math.min(1,(676+v*v-625)/(52*v))),S={x:m.x+Math.cos(-E)*26,y:m.y+Math.sin(-E)*26},R={x:m.x+v,y:m.y},T={x:m.x-30,y:m.y};return{pts:{head:{x:T.x-9,y:T.y-2},sh:T,hip:m,knee:S,ankle:R,toe:Ar(R,-80,9)},tracked:["hip","knee","ankle"],bed:!0}}let r={x:40,y:44},a=Ar(r,-95,27),o=Ar(a,-95,9),l=0,c=90,u=0;n==="knee"&&(c=Oc(90,165,e)),n==="march"&&(l=Oc(0,-28,e)),n==="ankle"&&(u=Oc(0,-28,e));let d=Ar(r,l,26),h=l+180-c,f=Ar(d,h,25),g=Ar(f,h-90+u,9);return{pts:{head:o,sh:a,hip:r,knee:d,ankle:f,toe:g},tracked:n==="march"?["sh","hip","knee"]:n==="ankle"?["knee","ankle","toe"]:["hip","knee","ankle"]}}var Ub=[["sh","hip"],["hip","knee"],["knee","ankle"],["ankle","toe"]];function io(n,e,t,i,s,r,a,o={}){let l=Math.min(i/100,s/75),c=e+(i-100*l)/2,u=t+(s-75*l)/2,d=T=>c+T.x*l,h=T=>u+T.y*l,f=Math.max(1.5,2.6*l);n.save(),n.lineCap="round",n.lineJoin="round";let g=jd(r,a);n.strokeStyle="rgba(200,235,235,.28)",n.lineWidth=f,n.beginPath(),g.bed?(n.moveTo(c+4*l,u+60*l),n.lineTo(c+96*l,u+60*l)):(n.moveTo(c+22*l,u+49*l),n.lineTo(c+52*l,u+49*l),n.moveTo(c+24*l,u+49*l),n.lineTo(c+24*l,u+18*l),n.moveTo(c+26*l,u+49*l),n.lineTo(c+26*l,u+72*l),n.moveTo(c+50*l,u+49*l),n.lineTo(c+50*l,u+72*l)),n.stroke();let _=(T,y,M,D)=>{for(let[A,I]of Ub){let U=T.tracked.includes(A)&&T.tracked.includes(I);n.strokeStyle=U&&D?D:y,n.lineWidth=M,n.beginPath(),n.moveTo(d(T.pts[A]),h(T.pts[A])),n.lineTo(d(T.pts[I]),h(T.pts[I])),n.stroke()}};o.ghosts!==!1&&(n.setLineDash([3*l,3*l]),_(jd(r,0),"rgba(234,252,255,.22)",f*.7),_(jd(r,1),"rgba(93,255,140,.35)",f*.7),n.setLineDash([])),n.fillStyle="#eafcff",n.beginPath(),n.arc(d(g.pts.head),h(g.pts.head),6*l,0,Math.PI*2),n.fill(),n.strokeStyle="#eafcff",n.lineWidth=f*1.3,n.beginPath(),n.moveTo(d(g.pts.head),h(g.pts.head)),n.lineTo(d(g.pts.sh),h(g.pts.sh)),n.stroke(),_(g,"#eafcff",f*1.3,o.color||"#5dff8c");let[m,p,v]=g.tracked.map(T=>g.pts[T]),E=Math.atan2(m.y-p.y,m.x-p.x),R=Math.atan2(v.y-p.y,v.x-p.x)-E;for(;R>Math.PI;)R-=2*Math.PI;for(;R<-Math.PI;)R+=2*Math.PI;n.strokeStyle="rgba(93,255,140,.75)",n.lineWidth=f*.8,n.beginPath(),n.arc(d(p),h(p),9*l,E,E+R,R<0),n.stroke(),n.fillStyle="#ffffff";for(let T of[m,p,v])n.beginPath(),n.arc(d(T),h(T),2.6*l,0,Math.PI*2),n.fill();n.restore()}function so(n,e=1){let s=Math.max(.5,e),r=.9,a=1.1+.9+s+r,o=Math.floor(n/a),l=n-o*a,c=u=>u*u*(3-2*u);return l<1.1?{k:0,phase:"START",cycle:o,len:a}:l<1.1+.9?{k:c((l-1.1)/.9),phase:"OUT",cycle:o,len:a}:l<1.1+.9+s?{k:1,phase:"HOLD",cycle:o,len:a}:{k:1-c((l-1.1-.9-s)/r),phase:"RETURN",cycle:o,len:a}}function lm(n,e,t,i,s,r){n.save(),n.strokeStyle="rgba(255,255,255,.18)",n.lineWidth=i*.22,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.strokeStyle=r?"#b8ffcf":"#5dff8c",n.beginPath(),n.arc(e,t,i,-Math.PI/2,-Math.PI/2+Math.max(.001,s)*Math.PI*2),n.stroke(),n.restore()}var Ob=115,kb=1800*1e3,Bb=300*1e3,je=n=>document.getElementById(n),ro=new URLSearchParams(location.search),um=je("video"),Is=je("poseCv"),dm=Is.getContext("2d"),Gi=sm(um),lt={screen:"none",calStage:"start",voice:!1,preserve:0,notice:""},ne={config:null,start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,lastInfer:-1,started:0,lastActivity:0,lastSpeech:-1e9,background:null,bgCheckAt:0,anchor:null,modelReady:!1},ao=0;function gt(n,e){let t=je(n);t.textContent!==e&&(t.textContent=e)}function $n(n,e=!1){if(!(!e&&!lt.voice)&&!(!e&&performance.now()-ne.lastSpeech<2500))try{let t=window.speechSynthesis;if(!t||!window.SpeechSynthesisUtterance)return;if(e)t.cancel();else if(t.speaking)return;let i=new SpeechSynthesisUtterance(n);i.lang="en-US",i.rate=.86,i.volume=.8,t.speak(i),ne.lastSpeech=performance.now()}catch{}}function eh(){try{window.speechSynthesis?.cancel()}catch{}}var hm=["start","rx","cal","over"];function Ir(n){lt.screen=n;let e=n==="rx"?"rx":n==="cal"?"cal":n==="done"?"over":"";for(let s of hm)je(s).classList.toggle("hidden",s!==e);je("tbar").classList.toggle("hidden",n!=="play"),je("dock").classList.toggle("hidden",n!=="play"||Ps);let t=je("camStage"),i=je(n==="play"?"dock":"calStageHome");t.parentElement!==i&&i.appendChild(t)}var Bc=null;async function fm(){try{!Bc&&navigator.wakeLock?.request&&!document.hidden&&(Bc=await navigator.wakeLock.request("screen"))}catch{}}function Vi(){$d(Gi),cancelAnimationFrame(ao),ao=0,ne.modelReady=!1,ne.lastInfer=-1,dm.clearRect(0,0,Is.width,Is.height),Bc?.release().catch(()=>{}),Bc=null}var Cr=je("rxFig"),Qd=0;function Hb(){cancelAnimationFrame(Qd);let n=performance.now(),e=t=>{if(lt.screen!=="rx")return;Qd=requestAnimationFrame(e);let i=je("rxEx").value||"knee",s=Math.min(3,Number(je("rxHold").value)||0),r=so((t-n)/1e3,s),a=Math.min(devicePixelRatio||1,2),o=Cr.clientWidth,l=Cr.clientHeight;Cr.width!==Math.round(o*a)&&(Cr.width=Math.round(o*a),Cr.height=Math.round(l*a));let c=Cr.getContext("2d");c.setTransform(a,0,0,a,0,0),c.clearRect(0,0,o,l),io(c,0,0,o*.62,l,i,r.k);let u=[["START","Start"],["OUT","Move"],["HOLD","Hold"],["RETURN","Return"]];c.textAlign="left",u.forEach(([d,h],f)=>{let g=d===r.phase,_=10+f*(l-14)/4;c.fillStyle=g?"#5dff8c":"rgba(255,255,255,.08)",c.beginPath(),c.roundRect(o*.66,_,o*.32,(l-14)/4-5,7),c.fill(),c.fillStyle=g?"#062a12":"rgba(234,252,255,.75)",c.font=`${g?800:600} 12px system-ui`,c.fillText(h,o*.66+10,_+(l-14)/8+1)})};Qd=requestAnimationFrame(e)}function pm(){Dn.stopRound(),Vi(),Ir("rx"),oo(),Hb(),$n("Helper: choose the exercise and repetitions already prescribed.")}function mm(){let n=s=>je(s).value,e=Number(n("rxReps")),t=Number(n("rxHold")),i=[];return n("rxEx")||i.push("exercise"),n("rxSide")||i.push("side"),(!n("rxReps")||!Number.isInteger(e)||e<1||e>$t.maxReps)&&i.push("repetitions (1\u201330)"),(n("rxHold")===""||!Number.isInteger(t)||t<0||t>10)&&i.push("hold (0\u201310 s)"),je("rxOk").checked||i.push("clinician approval"),i}function oo(){let n=mm();je("rxGo").disabled=n.length>0,gt("rxErr",n.length?"Still needed: "+n.join(", ")+".":"")}for(let n of["rxEx","rxSide","rxReps","rxHold","rxOk"])je(n).addEventListener("input",oo),je(n).addEventListener("change",oo);function zb(){if(mm().length){oo();return}let n=je("rxEx").value,e=je("rxSide").value,t=Zd(n,e,Number(je("rxReps").value),Number(je("rxHold").value)*1e3);if(!t){oo();return}lt.voice=je("rxVoice").checked,ne.config=t,ln.exercise=t.exercise,ln.side=t.side,lt.preserve=0,gm(0)}function gm(n){let e=ne.config;lt.preserve=n,lt.calStage="start",ln.pose="start",Object.assign(ne,{start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,background:null,anchor:null}),je("calRec").disabled=!0,je("calRetry").hidden=!0,gt("calTitle","Frame the movement."),gt("calText",`Helper: aim at the ${Ti[e.exercise].jointNames.join(", ").toLowerCase()}. ${Ti[e.exercise].view}. Then record the start position.`),gt("calRec","Record start"),gt("calErr",""),xm(null),Ir("cal"),ne.modelReady?vm():ym()}async function ym(){let n=Gi.generation+1;gt("camLabel",Ps?"Simulated body":"Allow camera"),gt("calErr",""),je("calRetry").hidden=!0,ne.started=performance.now(),ne.lastActivity=ne.started;try{let e=je("rxCam").value==="environment"?"environment":"user";if(gt("camLabel",Ps?"Simulated body":"Live camera \xB7 loading tracking"),await rm(Gi,e,()=>{lt.screen==="play"?(Hc("Camera disconnected."),Vi()):lo("Camera disconnected. Retry with your helper.")}),n!==Gi.generation)return;ne.modelReady=!0,gt("camLabel","Find the required joints"),$n("Camera on. Ask your helper to aim the phone at the required joints."),fm(),vm()}catch(e){lo(String(e?.message||"The camera could not start."))}}function lo(n){Vi(),gt("camLabel","Camera off"),gt("calErr",n),je("calRetry").hidden=!1,je("calRec").disabled=!0,lt.screen!=="cal"&&Ir("cal"),$n("The camera is unavailable. Ask your helper to check the setup.")}function xm(n){let e=ne.config?Ti[ne.config.exercise].jointNames:[],t=je("joints"),i=e.map((s,r)=>s+String(!!n?.visible?.[r])).join("|");t.dataset.key!==i&&(t.dataset.key=i,t.replaceChildren(...e.map((s,r)=>{let a=document.createElement("span");return a.className="joint"+(n?.visible?.[r]?" ok":""),a.textContent=(n?.visible?.[r]?"\u2713 ":"")+s,a})))}function Gb(){if(lt.screen!=="cal"||!ne.measure?.valid||performance.now()-ne.lastInfer>350)return;let n=Yd(ne.samples);if(!n){gt("calErr","Wait for a stable view.");return}if(lt.calStage==="start"){ne.start=n,lt.calStage="end",ln.pose="end",ne.samples=[],je("calRec").disabled=!0,gt("calTitle","Record the approved endpoint."),gt("calText","Helper: record only the endpoint prescribed for this player. Never extend farther to satisfy the game."),gt("calRec","Record endpoint"),$n("Record the approved endpoint. Do not move farther for the camera.");return}let e=em(ne.start,n);if(!e){gt("calErr","The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.");return}let t=tm(ne.config,e);if(!t){gt("calErr","The prescription or calibration is invalid.");return}t.count=lt.preserve,ne.cycle=t,ne.samples=[],ne.lastActivity=performance.now(),ln.pose="cycle",ln.t0=performance.now(),lt.preserve===0&&Dn.startRound("therapy"),Dn.therapy.resting=!1,Ir("play"),Pr(),$n("Return to your recorded starting position. The robot fires each time you finish a repetition.")}function Hc(n){ne.cycle&&(ne.cycle=zi(ne.cycle,"camera"),ne.needsReframe=!0,ne.manualRest=!0,lt.notice=n+" Ask your helper to reframe and record the positions again.",Pr())}function Pr(){if(lt.screen!=="play"||!ne.cycle||!ne.config)return;let n=ne.cycle,e=Ti[ne.config.exercise],t=ne.needsReframe?"Camera needs adjustment":ne.manualRest?"Resting":n.phase==="START"?"Return to start":n.phase==="OUT"?e.out:n.phase==="HOLD"?"Hold as prescribed":n.phase==="RETURN"?e.back:"Session complete";gt("tTitle",t),gt("tCount",`${n.count} / ${n.limit}`),gt("tText",lt.notice||(ne.manualRest?"Completed repetitions are saved.":"Move only within your approved range. Rest whenever you need."));let i=["START","OUT","HOLD","RETURN"],s=je("phases").children;for(let l=0;l<4;l++)s[l].classList.toggle("active",!ne.manualRest&&i[l]===n.phase),s[l].classList.toggle("past",i.indexOf(n.phase)>l),l===2&&(s[l].hidden=n.holdMs===0);gt("tRest",ne.needsReframe?"Reframe camera":ne.manualRest?"Resume":"Rest");let r=je("tFig"),a=Math.min(devicePixelRatio||1,2);r.width!==r.clientWidth*a&&(r.width=r.clientWidth*a,r.height=r.clientHeight*a);let o=r.getContext("2d");o.setTransform(a,0,0,a,0,0),o.clearRect(0,0,r.clientWidth,r.clientHeight),io(o,0,0,r.clientWidth,r.clientHeight,ne.config.exercise,ne.manualRest?0:n.progress,{color:n.phase==="HOLD"?"#b8ffcf":"#5dff8c"}),Dn.therapy.resting=ne.manualRest||ne.needsReframe||!ne.measure?.valid,Dn.therapy.progress=Dn.therapy.resting?0:n.progress}function Vb(n,e,t){if(!ne.cycle||ne.needsReframe||ne.manualRest){Pr();return}if(t){Hc("The camera view or lighting changed.");return}let i=nm(ne.cycle,n.value,e,n.valid);ne.cycle=i.state,i.event==="lost"?lt.notice="Tracking paused. Start again from the recorded position.":i.event==="reset"?lt.notice="Return to your recorded start. Do not increase the movement.":i.event==="hold-interrupted"?lt.notice="Hold interrupted. Rest, or return to your starting position.":(i.event!=="none"||n.valid)&&(lt.notice="");let s=Ti[ne.config.exercise];i.event==="ready"&&$n(s.out),i.event==="endpoint"&&(ne.lastActivity=e,Dn.tone(700,900,.12,"sine",.05),$n(ne.cycle.phase==="HOLD"?"Hold only as prescribed.":"Return to your starting position.")),i.event==="return"&&$n("Return to your starting position."),(i.event==="rep"||i.event==="complete")&&(ne.lastActivity=e,Dn.therapyFire(),$n(i.event==="complete"?"Session complete. Rest comfortably.":`${ne.cycle.count}.`)),Pr(),i.event==="complete"&&zc(!0)}var th=document.createElement("canvas");th.width=32;th.height=24;var cm=th.getContext("2d",{willReadFrequently:!0});function Wb(n){if(Ps||n-ne.bgCheckAt<300)return!1;ne.bgCheckAt=n;try{cm.drawImage(um,0,0,32,24);let e=cm.getImageData(0,0,32,24).data,t=[];for(let r=0;r<24;r++)for(let a=0;a<32;a++){if(a>3&&a<28&&r>3&&r<20)continue;let o=(r*32+a)*4;t.push(e[o]*.299+e[o+1]*.587+e[o+2]*.114|0)}let i=ne.background;if(ne.background=t,!i||i.length!==t.length)return!1;let s=0;for(let r=0;r<t.length;r++)Math.abs(t[r]-i[r])>32&&s++;return s/t.length>.48}catch{return!1}}function Xb(n,e){xm(n);let t=n.valid&&!e;if(je("camStage").classList.toggle("ready",t),!t){ne.samples=[],je("calRec").disabled=!0,gt("camLabel",e?"Camera view changed":n.reason==="small"?"Move phone closer":"Show required joints"),gt("calErr",e?"Keep the phone stationary.":n.reason==="small"?"Ask the helper to bring the phone closer.":"Adjust the phone, not your body."),e&&lt.calStage==="end"&&(ne.start=null,lt.calStage="start",ln.pose="start",gt("calRec","Record start"),gt("calTitle","Record the starting position."));return}ne.samples.push(n.value),ne.samples.length>$t.maxSamples&&ne.samples.shift();let i=Yd(ne.samples);je("calRec").disabled=!i,gt("camLabel",i?"Steady \xB7 ready to record":"Hold the position comfortably"),gt("calErr","")}function qb(n){if(!ne.modelReady||!ne.config||n-ne.lastInfer<Ob)return;let e;try{e=am(Gi,n)}catch{lt.screen==="play"?(Hc("Body tracking failed."),Vi()):lo("Body tracking failed. Retry the camera.");return}if(!e)return;ne.lastInfer=n;let t=Qp(e.landmarks,ne.config.exercise,ne.config.side,e.w,e.h),i=Wb(n);ne.measure=t,(Is.width!==e.w||Is.height!==e.h)&&(Is.width=e.w,Is.height=e.h),om(dm,e.w,e.h,e.landmarks,t.ids,Gi.mirror,Xd),t.valid&&t.anchor&&ne.anchor&&Math.hypot(t.anchor.x-ne.anchor.x,t.anchor.y-ne.anchor.y)>.006&&(ne.lastActivity=n),ne.anchor=t.valid?t.anchor:null,lt.screen==="cal"?Xb(t,i):lt.screen==="play"&&(gt("camLabel",t.valid&&!i?"Joints tracked":i?"View changed":"Tracking lost"),je("camStage").classList.toggle("ready",t.valid&&!i),Vb(t,n,i))}function vm(){cancelAnimationFrame(ao);let n=Gi.generation,e=t=>{if(!(n!==Gi.generation||lt.screen!=="cal"&&lt.screen!=="play")){if(!document.hidden){if(t-ne.started>kb||t-ne.lastActivity>Bb){lt.screen==="play"?zc(!1):lo("The camera turned off after inactivity. Retry when ready.");return}lt.screen==="play"&&ne.lastInfer>=0&&t-ne.lastInfer>700&&ne.cycle&&!ne.manualRest&&(ne.cycle=zi(ne.cycle,"gap"),ne.measure=null,lt.notice="Tracking paused. Return to the recorded starting position.",Pr()),qb(t)}ao=requestAnimationFrame(e)}};ao=requestAnimationFrame(e)}function Yb(){if(ne.cycle){if(ne.needsReframe){gm(ne.cycle.count);return}ne.manualRest=!ne.manualRest,ne.cycle=zi(ne.cycle,"rest"),lt.notice="",ne.manualRest?$n("Rest comfortably."):(ne.lastActivity=performance.now(),ln.t0=performance.now(),$n("Return to your recorded starting position.")),Pr()}}function Zb(n){if(ne.config)try{let e=JSON.parse(localStorage.getItem("penPatrolSessions")||"[]");e.push({at:new Date().toISOString(),exercise:ne.config.exercise,side:ne.config.side,done:n,reps:ne.config.reps}),localStorage.setItem("penPatrolSessions",JSON.stringify(e.slice(-60)))}catch{}}function zc(n){let e=ne.cycle?.count??lt.preserve,t=ne.config?.reps??0;Vi(),Dn.stopRound(),Dn.therapy.resting=!0,Zb(e),gt("overTitle",n?"Pen clear.":"Enough for now."),gt("overWhy",`${e} / ${t} game-detected repetitions of ${ne.config?Ti[ne.config.exercise].label.toLowerCase():"the exercise"}. This is not a medical assessment. Rest comfortably.`),gt("overTrace","Saved on this phone only: date, exercise, side and count."),gt("overScoreLabel","Repetitions"),gt("overScore",`${e} / ${t}`),document.body.classList.add("therapy-done"),Ir("done"),$n(n?"Session complete. Rest comfortably.":"Camera off. Rest comfortably.",lt.voice)}function _m(){Vi(),eh(),Dn.stopRound(),document.body.classList.remove("therapy","therapy-done"),ne.cycle=null;for(let n of hm)je(n).classList.toggle("hidden",n!=="start");je("tbar").classList.add("hidden"),je("dock").classList.add("hidden"),lt.screen="none"}je("therapyBtn").addEventListener("click",pm);je("rxBack").addEventListener("click",_m);je("rxGo").addEventListener("click",zb);je("calRec").addEventListener("click",Gb);je("calRetry").addEventListener("click",()=>{lt.calStage="start",ln.pose="start",ne.start=null,ne.samples=[],gt("calRec","Record start"),ym()});je("calBack").addEventListener("click",()=>{lt.preserve>0?zc(!1):(Vi(),Ir("rx"))});je("tRest").addEventListener("click",Yb);var kc=0;je("tEnd").addEventListener("click",()=>{if(performance.now()-kc<3e3){kc=0,zc(!1);return}kc=performance.now(),gt("tEnd","Tap again to end"),setTimeout(()=>{performance.now()-kc>=2900&&gt("tEnd","End")},3e3)});je("overHome").addEventListener("click",_m);je("again").addEventListener("click",()=>document.body.classList.remove("therapy","therapy-done"));document.addEventListener("visibilitychange",()=>{if(!document.hidden){Gi.stream&&fm();return}eh(),lt.screen==="play"?(Hc("The app was interrupted."),Vi()):lt.screen==="cal"&&ne.modelReady&&lo("The app was interrupted. Retry the camera.")});window.addEventListener("pagehide",()=>{eh(),Vi()});if(ro.get("mode")==="therapy"){let n=(e,t)=>{t!==null&&(je(e).value=t)};n("rxEx",ro.get("exercise")),n("rxSide",ro.get("side")),n("rxReps",ro.get("reps")),n("rxHold",ro.get("hold")),pm()}window.__therapy={ui:lt,session:ne,sim:ln};var Kn=n=>document.getElementById(n),Jb=(n,e)=>{let t=Kn(n);t.textContent!==e&&(t.textContent=e)},Tm=Kn("story"),Ls=Kn("storyCv"),Me=Ls.getContext("2d"),Oe=Dn.demo,Wi=(n,e,t)=>new L(n,e,t),rh=()=>Oe.demo.hero.root.position;var bm=[],jn=()=>innerWidth>innerHeight;function ah(n,e,t,i,s=1.3){let r=jn()?50:62,a=innerWidth/innerHeight,o=Math.tan(r/2*Math.PI/180),l=jn()?.48:1,c=Math.max(2.4,e/(o*a*l)),u=o*c*a,d=o*c,h=Wi(n.x+(.5-t)*2*u,n.y+(i-.5)*2*d,n.z);Oe.cam(h.clone().add(Wi(0,0,c)),h,s)}function nh(n=.45,e=.55){let t=rh(),i=Oe.robotX(),s=Wi((t.x-.35+i)/2,.35,(t.z+Oe.ROBOT_Z)/2);ah(s,(i-t.x)/2+1,jn()?.25:.5,jn()?e:n)}var Lr=[{dur:4.6,kicker:"How it works",title:"A salmon pen in the fjord",body:"Farmed salmon circle inside a floating net pen, up to 200,000 fish in one.",enter(){Oe.cam(Wi(0,2.4,10),Wi(0,0,-2),9),setTimeout(()=>Oe.cam(Wi(0,.3,6.6),Wi(0,0,0),.7),60),Oe.robotY(1.2)}},{dur:5.4,kicker:"The problem",title:"Sea lice",body:"Parasites about the size of a grain of rice. They graze on the salmon\u2019s skin, and they breed fast.",enter(){ah(rh().clone(),1.05,jn()?.25:.5,.42,1.6)},tick(n){let e=Oe.liceOn().length;e<3&&n>.9+e*.55&&Oe.infest(1)},callouts:[{at:()=>{let n=Oe.liceOn()[0];return n?Oe.world(n.mesh):rh()},text:"Sea louse \xB7 ~1 cm",dx:.18,dy:-.2,delay:1.4}]},{dur:6.2,kicker:"The machine",title:"An underwater laser robot",body:"It hangs in the pen on a cable and rides up and down. Thousands of them now patrol Norway\u2019s pens.",enter(){Oe.robotY(.4),ah(Wi(Oe.robotX(),.6,Oe.ROBOT_Z),.95,jn()?.34:.62,.45,1.4)},callouts:[{at:()=>Oe.world(Oe.leds),text:"LEDs light the fish",dx:-.42,dy:-.12,delay:.9},{at:()=>Oe.world(Oe.lens),text:"Camera + laser lens",dx:-.42,dy:.05,delay:1.8},{at:()=>Oe.world(Oe.robot).add(Wi(0,1.3,0)),text:"Cable: moves it up and down",dx:-.36,dy:-.02,delay:2.7}]},{dur:5,kicker:"It looks",title:"It finds every louse",body:"Recognition software scans each passing fish and boxes the lice it can see.",enter(){nh(),Oe.infest(1)},tick(n){Oe.demo.boxes=Math.min(1,Math.max(0,(n-.8)/2.2))}},{dur:4.6,kicker:"It aims",title:"It locks on",body:"The robot rides to the louse\u2019s depth and aims from about two metres away.",enter(){bm=Oe.liceOn();let n=bm[0];n&&(Oe.robotY(Oe.world(n.mesh).y),Oe.demo.aim={fish:Oe.demo.hero,louse:n})}},{dur:5,kicker:"It fires",title:"A green pulse",body:"A short laser pulse knocks the louse off. The salmon swims on.",enter(){Vc=0},tick(n){let e=Oe.liceOn();Vc<2&&n>.6+Vc*1.9&&e[0]&&(Oe.robotY(Oe.world(e[0].mesh).y),Oe.zap(e[0]),Vc++,Oe.demo.aim=e[1]?{fish:Oe.demo.hero,louse:e[1]}:null)}},{dur:6,kicker:"Arcade",title:"You run the robot: tap",body:"Tap a louse and the robot fires. Miss and hit the fish, and its welfare drops.",enter(){nh(),Oe.demo.aim=null,Oe.liceOn().length<2&&Oe.infest(2-Oe.liceOn().length)},draw(n,e,t){let i=Oe.liceOn(),s=i[0]?Oe.screen(Oe.world(i[0].mesh)):{x:e/2,y:t/2},r=n%2.2,a=s.x+40*Math.max(0,1-r/.6),o=s.y+55*Math.max(0,1-r/.6)+12;r>.6&&r<1.2&&(Me.strokeStyle=`rgba(255,255,255,${1.2-r})`,Me.lineWidth=2,Me.beginPath(),Me.arc(s.x,s.y,8+(r-.6)*60,0,Math.PI*2),Me.stroke()),$b(a,o,r>.6&&r<.8)},tick(n){let e=n%2.2,t=Oe.liceOn();e>.65&&!ih&&t[0]&&(ih=!0,Oe.robotY(Oe.world(t[0].mesh).y),setTimeout(()=>{let i=Oe.liceOn()[0];i&&Oe.zap(i)},350)),e<.3&&(ih=!1,t.length||Oe.infest(1))}},{dur:9.5,kicker:"Therapy",title:"Or your movement is the trigger",body:"In Therapy mode the camera counts each prescribed repetition. Start, move, hold, return: then it fires.",enter(){nh(.57,.74),Gc=-1,Oe.liceOn().length<2&&Oe.infest(2)},draw(n,e,t){let i=so(n,.8),s=jn()?Math.min(e*.3,220):Math.min(e*.62,260),r=s*.78,a=14,o=jn()?10:Math.max(56,t*.08);Me.fillStyle="rgba(3,22,28,.78)",sh(a,o,s,r,14),Me.fill(),Me.strokeStyle="rgba(93,255,140,.5)",Me.lineWidth=1.5,sh(a,o,s,r,14),Me.stroke(),io(Me,a+8,o+8,s-16,r*.62,"knee",i.k);let l=["START","OUT","HOLD","RETURN"],c=["Start","Move","Hold","Return"],u=(s-24)/4;for(let h=0;h<4;h++){let f=l[h]===i.phase,g=a+12+h*u,_=o+r*.7;Me.fillStyle=f?"#5dff8c":"rgba(255,255,255,.08)",sh(g+2,_,u-4,22,7),Me.fill(),Me.fillStyle=f?"#062a12":"rgba(234,252,255,.8)",Me.font=`${f?800:600} 11px system-ui`,Me.textAlign="center",Me.fillText(c[h],g+u/2,_+15)}Me.fillStyle="#5dff8c",Me.font="900 20px system-ui",Me.textAlign="left",Me.fillText(`${Math.min(3,i.cycle)} / 3`,a+14,o+r-12),Me.fillStyle="rgba(234,252,255,.7)",Me.font="600 11px system-ui",Me.fillText("repetitions",a+62,o+r-14);let d=Oe.liceOn();if(d[0]){let h=Oe.screen(Oe.world(d[0].mesh));lm(Me,h.x,h.y,17,i.k,i.phase==="HOLD")}},tick(n){let e=so(n,.8),t=Oe.liceOn();t[0]&&(Oe.robotY(Oe.world(t[0].mesh).y),Oe.demo.aim={fish:Oe.demo.hero,louse:t[0]}),e.cycle>Gc&&(Gc>=0&&t[0]&&Oe.zap(t[0]),Gc=e.cycle,Oe.liceOn().length<2&&Oe.infest(1))}}],ih=!1,Gc=-1,Vc=0;function sh(n,e,t,i,s){Me.beginPath(),Me.moveTo(n+s,e),Me.arcTo(n+t,e,n+t,e+i,s),Me.arcTo(n+t,e+i,n,e+i,s),Me.arcTo(n,e+i,n,e,s),Me.arcTo(n,e,n+t,e,s),Me.closePath()}function $b(n,e,t){Me.save(),Me.translate(n,e),Me.scale(t?.9:1,t?.9:1),Me.fillStyle="#ffffff",Me.strokeStyle="rgba(0,30,30,.6)",Me.lineWidth=2,Me.beginPath(),Me.roundRect(-5,-14,10,26,5),Me.fill(),Me.stroke(),Me.beginPath(),Me.roundRect(-9,4,22,22,8),Me.fill(),Me.stroke(),Me.restore()}function jb(n,e,t,i,s){let r=e-n.delay;if(r<=0)return;let a=n.at(),o="isVector3"in a?Oe.screen(a):a,l=Math.min(jn()?t*.47:t-16,Math.max(16,o.x+n.dx*Math.min(t,i))),c=Math.min(i*(jn()?.85:.62),Math.max(jn()?24:70,o.y+n.dy*i)),u=Math.min(1,r/.45);Me.fillStyle="#ffffff",Me.beginPath(),Me.arc(o.x,o.y,3.5,0,Math.PI*2),Me.fill(),Me.strokeStyle=`rgba(255,255,255,${.7-r*1.4%1*.7})`,Me.lineWidth=1.5,Me.beginPath(),Me.arc(o.x,o.y,4+r*1.4%1*14,0,Math.PI*2),Me.stroke();let d=l,h=c+6;Me.strokeStyle="rgba(255,255,255,.85)",Me.lineWidth=1.4,Me.beginPath(),Me.moveTo(o.x,o.y);let f=Math.min(1,u*2);if(Me.lineTo(o.x+(d-o.x)*f,o.y+(h-o.y)*f),Me.stroke(),u<.5)return;let g=l<o.x;Me.font="700 14px system-ui, sans-serif";let _=n.text,m=_.slice(0,Math.ceil(_.length*Math.min(1,(r-.25)/.6))),p=Me.measureText(_).width,v=g?Math.max(8,d-p-6):Math.min((jn()?t*.48:t)-p-8,d);Me.beginPath(),Me.moveTo(d,h),Me.lineTo(g?v:v+p,h),Me.globalAlpha=(u-.5)*2,Me.stroke(),Me.globalAlpha=1,Me.textAlign="left",Me.lineWidth=4,Me.strokeStyle="rgba(0,30,30,.75)",Me.strokeText(m,v,h-6),Me.fillStyle=s===0?"#ffffff":"#dff8ff",Me.fillText(m,v,h-6)}var pi=-1,wm=0,Xc=0,oh=0,Dr=!1,Sm=Kn("sKick"),Mm=Kn("sTitle"),Em=Kn("sBody"),lh=Kn("sDots");function Kb(n){Sm.textContent=n.kicker,Mm.replaceChildren(...n.title.split(" ").flatMap((e,t)=>{let i=document.createElement("span");return i.textContent=e,i.style.animationDelay=`${.12+t*.07}s`,t?[document.createTextNode(" "),i]:[i]})),Em.textContent=n.body;for(let e of[Sm,Mm,Em])e.classList.remove("in"),e.offsetWidth,e.classList.add("in");[...lh.children].forEach((e,t)=>{e.classList.toggle("on",t<pi),e.style.setProperty("--p",t<pi?"1":"0")}),Jb("sNext",pi===Lr.length-1?"Done":"Next")}function qc(n){if(n>=Lr.length){uh();return}pi=n,wm=performance.now()/1e3,Kb(Lr[pi]),Lr[pi].enter?.()}function Rm(n){if(!Dr)return;oh=requestAnimationFrame(Rm);let e=n/1e3,t=Xc?Math.min(.05,e-Xc):0;Xc=e;let i=Lr[pi],s=e-wm;i.tick?.(s,t);let r=Math.min(window.devicePixelRatio||1,2),a=innerWidth,o=innerHeight;(Ls.width!==Math.round(a*r)||Ls.height!==Math.round(o*r))&&(Ls.width=Math.round(a*r),Ls.height=Math.round(o*r)),Me.setTransform(r,0,0,r,0,0),Me.clearRect(0,0,a,o),i.callouts?.forEach((l,c)=>jb(l,s,a,o,c)),i.draw?.(s,a,o),lh.children[pi]?.style.setProperty("--p",String(Math.min(1,s/i.dur))),s>=i.dur&&qc(pi+1)}function ch(){if(!Dr){Dr=!0;try{localStorage.setItem("penPatrolIntroSeen","1")}catch{}for(let n of["start","over"])Kn(n).classList.add("hidden");Tm.classList.remove("hidden"),lh.replaceChildren(...Lr.map(()=>document.createElement("i"))),Oe.begin(),Xc=0,qc(0),oh=requestAnimationFrame(Rm)}}function uh(){Dr&&(Dr=!1,cancelAnimationFrame(oh),Tm.classList.add("hidden"),Me.clearRect(0,0,Ls.width,Ls.height),Oe.end(),Kn("start").classList.remove("hidden"))}Kn("howBtn").addEventListener("click",ch);Kn("sSkip").addEventListener("click",n=>{n.stopPropagation(),uh()});Kn("sNext").addEventListener("click",()=>qc(pi+1));var Wc=new URLSearchParams(location.search),Am=!1;try{Am=!!localStorage.getItem("penPatrolIntroSeen")}catch{}(Wc.get("intro")==="1"||!Am&&Wc.get("intro")!=="0"&&!Wc.get("mode")&&Wc.get("sim")!=="1")&&setTimeout(ch,400);window.__explainer={play:ch,stop:uh,go:n=>qc(n),get scene(){return pi},get playing(){return Dr}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
