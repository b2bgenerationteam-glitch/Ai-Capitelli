(()=>{var Fu=0,Bc=1,Nu=2;var Kr=1,Io=2,Js=3,Li=0,rn=1,Yn=2,ns=0,Ws=1,Yr=2,Rc=3,Ic=4,Ou=5;var is=100,ku=101,zu=102,Qu=103,Gu=104,Hu=200,Vu=201,Ju=202,Wu=203,Dc=204,Lc=205,Ku=206,Yu=207,Xu=208,qu=209,Zu=210,ju=211,$u=212,ed=213,td=214,Ya=0,Xa=1,qa=2,Rs=3,Za=4,ja=5,$a=6,eo=7,Pc=0,nd=1,id=2,Xn=0,Uc=1,Fc=2,Nc=3,Xr=4,Oc=5,kc=6,zc=7;var Qc=300,mi=301,Pi=302,qr=303,Zr=304,qi=1e3,Gn=1001,to=1002,Et=1003,Do=1004;var Gc=1005;var nn=1006,sd=1007;var ss=1008;var on=1009,Hc=1010,Vc=1011,Ks=1012,Lo=1013,Dn=1014,an=1015,Ln=1016,Po=1017,Uo=1018,rs=1020,Jc=35902,Wc=35899,Kc=1021,Yc=1022,Pn=1023,Vn=1026,qn=1027,Fo=1028,No=1029,Ui=1030,Oo=1031;var ko=1033,jr=33776,$r=33777,ea=33778,ta=33779,zo=35840,Qo=35841,Go=35842,Ho=35843,Vo=36196,Jo=37492,Wo=37496,Ko=37488,Yo=37489,na=37490,Xo=37491,qo=37808,Zo=37809,jo=37810,$o=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,ia=36285,ml=36286;var mr=2300,no=2301,Wa=2302,mc=2303,gc=2400,Ac=2401,xc=2402;var rd=3200;var gl=0,ad=1,gi="",tn="srgb",gr="srgb-linear",Ar="linear",At="srgb";var Ka=7680;var od=519,ld=512,cd=513,hd=514,Xc=515,ud=516,dd=517,qc=518,Zc=519,fd=35044;var jc="300 es",yn=2e3,Is=2001;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yf.Float16Array=Float16Array);function Xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=xr("canvas");return i.style.display="block",i}var jh={},Ds=null;function $c(...i){let e="THREE."+i.shift();Ds?Ds("log",e,...i):console.log(e,...i)}function md(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=md(i);let e="THREE."+i.shift();if(Ds)Ds("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=md(i);let e="THREE."+i.shift();if(Ds)Ds("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hn(...i){let e=i.join(" ");e in jh||(jh[e]=!0,et(...i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ad={[Ya]:Ya,[qa]:$a,[Za]:Za,[Rs]:ja,[Xa]:Xa,[$a]:qa,[eo]:eo,[ja]:Rs},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,io=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function qf(i,e){return(i%e+e)%e}function Hl(i,e,t){return(1-t)*i+t*e}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let A=l*u+c*f+h*m+d*_;A<0&&(u=-u,f=-f,m=-m,_=-_,A=-A);let g=1-o;if(A<.9995){let M=Math.acos(A),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new F,$h=new Wn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],A=s[3],g=s[6],M=s[1],b=s[4],C=s[7],B=s[2],w=s[5],p=s[8];return r[0]=a*_+o*M+l*B,r[3]=a*A+o*b+l*w,r[6]=a*g+o*C+l*p,r[1]=c*_+h*M+d*B,r[4]=c*A+h*b+d*w,r[7]=c*g+h*C+d*p,r[2]=u*_+f*M+m*B,r[5]=u*A+f*b+m*w,r[8]=u*g+f*C+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new st,eu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:Ar,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var ft=$f();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=xr("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var tp=0,Kl=new F,sn=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=nn,a=ss,o=Pn,l=on,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ys(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Qc;sn.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],A=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-A)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+A)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,C=(f+1)/2,B=(g+1)/2,w=(h+u)/4,p=(d+_)/4,y=(m+A)/4;return b>C&&b>B?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=p/n):C>B?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=w/s,r=y/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=p/r,s=y/r),this.set(n,s,r,t),this}let M=Math.sqrt((A-m)*(A-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(A-m)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,A)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,_,A){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ci.crossVectors(n,fn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ci.crossVectors(n,fn)),Ci.normalize(),ga.crossVectors(fn,Ci),s[0]=Ci.x,s[4]=ga.x,s[8]=fn.x,s[1]=Ci.y,s[5]=ga.y,s[9]=fn.y,s[2]=Ci.z,s[6]=ga.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],A=n[10],g=n[14],M=n[3],b=n[7],C=n[11],B=n[15],w=s[0],p=s[4],y=s[8],U=s[12],T=s[1],k=s[5],H=s[9],z=s[13],K=s[2],Z=s[6],ae=s[10],q=s[14],ue=s[3],se=s[7],fe=s[11],Se=s[15];return r[0]=a*w+o*T+l*K+c*ue,r[4]=a*p+o*k+l*Z+c*se,r[8]=a*y+o*H+l*ae+c*fe,r[12]=a*U+o*z+l*q+c*Se,r[1]=h*w+d*T+u*K+f*ue,r[5]=h*p+d*k+u*Z+f*se,r[9]=h*y+d*H+u*ae+f*fe,r[13]=h*U+d*z+u*q+f*Se,r[2]=m*w+_*T+A*K+g*ue,r[6]=m*p+_*k+A*Z+g*se,r[10]=m*y+_*H+A*ae+g*fe,r[14]=m*U+_*z+A*q+g*Se,r[3]=M*w+b*T+C*K+B*ue,r[7]=M*p+b*k+C*Z+B*se,r[11]=M*y+b*H+C*ae+B*fe,r[15]=M*U+b*z+C*q+B*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],_=e[7],A=e[11],g=e[15],M=l*f-c*u,b=o*f-c*d,C=o*u-l*d,B=a*f-c*h,w=a*u-l*h,p=a*d-o*h;return t*(_*M-A*b+g*C)-n*(m*M-A*B+g*w)+s*(m*b-_*B+g*p)-r*(m*C-_*w+A*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],_=e[13],A=e[14],g=e[15],M=t*o-n*a,b=t*l-s*a,C=t*c-r*a,B=n*l-s*o,w=n*c-r*o,p=s*c-r*l,y=h*_-d*m,U=h*A-u*m,T=h*g-f*m,k=d*A-u*_,H=d*g-f*_,z=u*g-f*A,K=M*z-b*H+C*k+B*T-w*U+p*y;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/K;return e[0]=(o*z-l*H+c*k)*Z,e[1]=(s*H-n*z-r*k)*Z,e[2]=(_*p-A*w+g*B)*Z,e[3]=(u*w-d*p-f*B)*Z,e[4]=(l*T-a*z-c*U)*Z,e[5]=(t*z-s*T+r*U)*Z,e[6]=(A*C-m*p-g*b)*Z,e[7]=(h*p-u*C+f*b)*Z,e[8]=(a*H-o*T+c*y)*Z,e[9]=(n*T-t*H-r*y)*Z,e[10]=(m*w-_*C+g*M)*Z,e[11]=(d*C-h*w-f*M)*Z,e[12]=(o*U-a*k-l*y)*Z,e[13]=(t*k-n*U+s*y)*Z,e[14]=(_*b-m*B-A*M)*Z,e[15]=(h*B-d*b+u*M)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,A=a*d,g=o*d,M=l*c,b=l*h,C=l*d,B=n.x,w=n.y,p=n.z;return s[0]=(1-(_+g))*B,s[1]=(f+C)*B,s[2]=(m-b)*B,s[3]=0,s[4]=(f-C)*w,s[5]=(1-(u+g))*w,s[6]=(A+M)*w,s[7]=0,s[8]=(m+b)*p,s[9]=(A-M)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,d=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===yn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Is)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===yn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Is)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new F,En=new xt,np=new F(0,0,0),ip=new F(1,1,1),Ci=new F,ga=new F,fn=new F,nu=new xt,iu=new Wn,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,su=new F,As=new Wn,ii=new xt,Aa=new F,ar=new F,rp=new F,ap=new Wn,ru=new F(1,0,0),au=new F(0,1,0),ou=new F(0,0,1),lu={type:"added"},op={type:"removed"},xs={type:"childadded",child:null},Yl={type:"childremoved",child:null},Xl=!0,ql=!0,Gt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new hi,n=new Wn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new st}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Xl,this.matrixWorldAutoUpdate=ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ar,Aa,this.up):ii.lookAt(Aa,ar,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ii),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),xs.child=e,this.dispatchEvent(xs),xs.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ql=e}};Gt.DEFAULT_UP=new F(0,1,0);var Jt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let A=t.getJointPose(_,n),g=this._getHandJoint(c,_);A!==null&&(g.matrix.fromArray(A.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=A.radius),g.visible=A!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function Zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=qf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zl(a,r,e+1/3),this.g=Zl(a,r,e),this.b=Zl(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ft.workingToColorSpace(Xt.copy(this),e),Math.round(ut(Xt.r*255,0,255))*65536+Math.round(ut(Xt.g*255,0,255))*256+Math.round(ut(Xt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=tn){ft.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ji),Tn.s===0&&(Tn.h=Ji.h),Ji.s===0&&(Ji.h=Tn.h);let n=Hl(Tn.h,Ji.h,t),s=Hl(Tn.s,Ji.s,t),r=Hl(Tn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new rt;rt.NAMES=xd;var vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new F,si=new F,jl=new F,ri=new F,_s=new F,vs=new F,cu=new F,$l=new F,ec=new F,tc=new F,nc=new Mt,ic=new Mt,sc=new Mt,yr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bn.subVectors(s,t),si.subVectors(n,t),jl.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(si),l=Bn.dot(jl),c=si.dot(si),h=si.dot(jl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),si.subVectors(e,t),Bn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Bn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),vs.subVectors(r,n),$l.subVectors(e,n);let l=_s.dot($l),c=vs.dot($l);if(l<=0&&c<=0)return t.copy(n);ec.subVectors(e,s);let h=_s.dot(ec),d=vs.dot(ec);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_s,a);tc.subVectors(e,r);let f=_s.dot(tc),m=vs.dot(tc);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(vs,o);let A=h*m-f*d;if(A<=0&&d-h>=0&&f-m>=0)return cu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(cu,o);let g=1/(A+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(_s,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(or),_a.subVectors(this.max,or),Ms.subVectors(e.a,or),ys.subVectors(e.b,or),Cs.subVectors(e.c,or),!rc(cp,Ms,ys,Cs,_a)))return!1;wi.subVectors(ys,Ms),Si.subVectors(Cs,ys),Wi.subVectors(Ms,Cs);let t=[0,-wi.z,wi.y,0,-Si.z,Si.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Si.z,0,-Si.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Si.y,Si.x,0,-Wi.y,Wi.x,0];return rc(t,Ms,ys,Cs,_a)?(va.crossVectors(wi,Si),t=[va.x,va.y,va.z],rc(t,Ms,ys,Cs,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,xa=new Kn,Ms=new F,ys=new F,Cs=new F,wi=new F,Si=new F,Wi=new F,or=new F,_a=new F,va=new F,Ki=new F,cp=[1,0,0,0,1,0,0,0,1];function rc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lt=new F,Ma=new ye,hp=0,Zt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fd,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.array)}};var Zi=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ji=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new Kn,lr=new F,ac=new F,ui=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(ac)),this.expandByPoint(lr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dp=0,Mn=new xt,oc=new Gt,ws=new F,pn=new Kn,cr=new Kn,zn=new F,ya=new F,Ca=new F,Bt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?ji:Zi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,pn.min),Ca.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(ya.addVectors(pn.min,cr.min),Ca.addVectors(pn.max,cr.max),pn.expandByPoint(ya),pn.expandByPoint(Ca)):(pn.expandByPoint(cr.min),pn.expandByPoint(cr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zn.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),zn.add(ws)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new F,l[U]=new F;let h=new F,d=new F,u=new F,f=new ye,m=new ye,_=new ye,A=new F,g=new F;function M(U,T,k){c[U]=c[T]=c[k]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,k),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let H=1/(m.x*_.y-_.x*m.y);isFinite(H)&&(A.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(H),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(H),o[U].add(A),o[T].add(A),o[k].add(A),l[U].add(g),l[T].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,T=b.length;U<T;++U){let k=b[U],H=k.start,z=k.count;for(let K=H,Z=Math.min(e.count,H+z);K<Z;K+=3)M(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let C=new F,B=new F,w=new F,p=new F;function y(U){w.fromBufferAttribute(s,U),p.copy(w);let T=o[U];C.copy(T),C.sub(w.multiplyScalar(w.dot(T))).normalize(),C.lengthSq()===0&&(Math.abs(p.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(p,C).normalize()),B.crossVectors(p,T);let H=B.dot(l[U])<0?-1:1;a.setXYZW(U,C.x,C.y,C.z,H)}for(let U=0,T=n.count;U<T;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),_=e.getX(u+1),A=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,A),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,A),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,A=l.length;_<A;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Zt(u,h,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new F,fp=new F,pp=new st,In=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lc.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,di=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Ws,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Lc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new F,cc=new F,wa=new F,Sa=new F,Fs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Sa.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Sa.dot(this.direction),l=-Sa.dot(wa),c=Sa.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cc).addScaledVector(wa,u),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,A=t.z-a.z,g=n.x-a.x,M=n.y-a.y,b=n.z-a.z,C=Math.abs(l),B=Math.abs(c),w=Math.abs(h),p,y,U,T,k,H,z,K,Z,ae,q,ue;if(C>=B&&C>=w?(U=l,H=d,Z=m,ue=g,l>=0?(p=c,y=h,T=u,k=f,z=_,K=A,ae=M,q=b):(p=h,y=c,T=f,k=u,z=A,K=_,ae=b,q=M)):B>=w?(U=c,H=u,Z=_,ue=M,c>=0?(p=h,y=l,T=f,k=d,z=A,K=m,ae=b,q=g):(p=l,y=h,T=d,k=f,z=m,K=A,ae=g,q=b)):(U=h,H=f,Z=A,ue=b,h>=0?(p=l,y=c,T=d,k=u,z=m,K=_,ae=g,q=M):(p=c,y=l,T=u,k=d,z=_,K=m,ae=M,q=g)),U===0)return null;let se=p/U,fe=y/U,Se=1/U,Fe=T-se*H,je=k-fe*H,ee=z-se*Z,Ie=K-fe*Z,R=ae-se*ue,D=q-fe*ue,P=R*Ie-D*ee,G=Fe*D-je*R,Q=ee*je-Ie*Fe;if(s){if(P<0||G<0||Q<0)return null}else if((P<0||G<0||Q<0)&&(P>0||G>0||Q>0))return null;let N=P+G+Q;if(N===0)return null;let oe=Se*(P*H+G*Z+Q*ue);return(N>0?oe<0:oe>0)?null:this.at(oe/N,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ns=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hu=new xt,Yi=new Fs,ba=new ui,uu=new F,Ea=new F,Ta=new F,Ba=new F,du=new F,fu=new F,pu=new F,Ra=new ye,Ia=new ye,Da=new ye,hc=new Mt,La=new Mt,mu=new F,Pa=new F,It=class extends Gt{constructor(e=new Bt,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(hc.fromBufferAttribute(a[c],t),o?La.addScaledVector(hc,d):La.addScaledVector(hc.sub(n),d))}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ba.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ba,uu)===null||Yi.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let A=u[m],g=a[A.materialIndex],M=Math.max(A.start,f.start),b=Math.min(o.count,Math.min(A.start+A.count,f.start+f.count));for(let C=M,B=b;C<B;C+=3){let w=o.getX(C),p=o.getX(C+1),y=o.getX(C+2);s=Ua(this,g,e,n,c,h,d,w,p,y),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let A=m,g=_;A<g;A+=3){let M=o.getX(A),b=o.getX(A+1),C=o.getX(A+2);s=Ua(this,a,e,n,c,h,d,M,b,C),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let A=u[m],g=a[A.materialIndex],M=Math.max(A.start,f.start),b=Math.min(l.count,Math.min(A.start+A.count,f.start+f.count));for(let C=M,B=b;C<B;C+=3){let w=C,p=C+1,y=C+2;s=Ua(this,g,e,n,c,h,d,w,p,y),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let A=m,g=_;A<g;A+=3){let M=A,b=A+1,C=A+2;s=Ua(this,a,e,n,c,h,d,M,b,C),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function gp(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function Ua(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,Ta),i.getVertexAttribute("position",c,Ba);let h=gp(i,e,t,n,Ea,Ta,Ba,mu);if(h){let d=new F;yr.getBarycoord(mu,Ea,Ta,Ba,d),s&&(i.getVertexAttribute("uv",o,Ra),i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,Da),h.uv=new ye().addScaledVector(Ra,d.x).addScaledVector(Ia,d.y).addScaledVector(Da,d.z)),r&&(i.getVertexAttribute("uv1",o,Ra),i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,Da),h.uv1=new ye().addScaledVector(Ra,d.x).addScaledVector(Ia,d.y).addScaledVector(Da,d.z)),a&&(i.getVertexAttribute("normal",o,du),i.getVertexAttribute("normal",l,fu),i.getVertexAttribute("normal",c,pu),h.normal=new F().addScaledVector(du,d.x).addScaledVector(fu,d.y).addScaledVector(pu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};yr.getNormal(Ea,Ta,Ba,u.normal),h.face=u,h.barycoord=d}return h}var Cr=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ss=new xt,gu=new xt,Fa=[],Au=new Kn,Ap=new xt,hr=new It,ur=new ui,ks=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),Au.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),ur.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),gu.multiplyMatrices(n,Ss),hr.matrixWorld=gu,hr.raycast(e,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Fo,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new ui,xp=new ye(.5,.5),Na=new F,Ei=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],A=r[10],g=r[11],M=r[12],b=r[13],C=r[14],B=r[15];if(s[0].setComponents(c-a,f-h,g-m,B-M).normalize(),s[1].setComponents(c+a,f+h,g+m,B+M).normalize(),s[2].setComponents(c+o,f+d,g+_,B+b).normalize(),s[3].setComponents(c-o,f-d,g-_,B-b).normalize(),n)s[4].setComponents(l,u,A,C).normalize(),s[5].setComponents(c-l,f-u,g-A,B-C).normalize();else if(s[4].setComponents(c-l,f-u,g-A,B-C).normalize(),t===yn)s[5].setComponents(c+l,f+u,g+A,B+C).normalize();else if(t===Is)s[5].setComponents(l,u,A,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=xp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new xt,oo=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var lo=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_u=new xt,_c=new Fs,Oa=new ui,ka=new F,wr=class extends Gt{constructor(e=new Bt,t=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;_u.copy(s).invert(),_c.copy(e.ray).applyMatrix4(_u);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){let A=c.getX(m);ka.fromBufferAttribute(d,A),vu(ka,A,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)ka.fromBufferAttribute(d,m),vu(ka,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vu(i,e,t,n,s,r,a){let o=_c.distanceSqToPoint(i);if(o<t){let l=new F;_c.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sr=class extends sn{constructor(e=[],t=mi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends sn{constructor(e,t,n=Dn,s,r,a,o=Et,l=Et,c,h=Vn,d=1){if(h!==Vn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Er=class extends fi{constructor(e,t=Dn,n=mi,s,r,a=Et,o=Et,l,c=Vn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function m(_,A,g,M,b,C,B,w,p,y,U){let T=C/p,k=B/y,H=C/2,z=B/2,K=w/2,Z=p+1,ae=y+1,q=0,ue=0,se=new F;for(let fe=0;fe<ae;fe++){let Se=fe*k-z;for(let Fe=0;Fe<Z;Fe++){let je=Fe*T-H;se[_]=je*M,se[A]=Se*b,se[g]=K,c.push(se.x,se.y,se.z),se[_]=0,se[A]=0,se[g]=w>0?1:-1,h.push(se.x,se.y,se.z),d.push(Fe/p),d.push(1-fe/y),q+=1}}for(let fe=0;fe<y;fe++)for(let Se=0;Se<p;Se++){let Fe=u+Se+Z*fe,je=u+Se+Z*(fe+1),ee=u+(Se+1)+Z*(fe+1),Ie=u+(Se+1)+Z*fe;l.push(Fe,je,Ie),l.push(je,ee,Ie),ue+=6}o.addGroup(f,ue,U),f+=ue,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $i=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],A=n/2,g=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function M(){let C=new F,B=new F,w=0,p=(t-e)/n;for(let y=0;y<=r;y++){let U=[],T=y/r,k=T*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,K=z*l+o,Z=Math.sin(K),ae=Math.cos(K);B.x=k*Z,B.y=-T*n+A,B.z=k*ae,d.push(B.x,B.y,B.z),C.set(Z,p,ae).normalize(),u.push(C.x,C.y,C.z),f.push(z,1-T),U.push(m++)}_.push(U)}for(let y=0;y<s;y++)for(let U=0;U<r;U++){let T=_[U][y],k=_[U+1][y],H=_[U+1][y+1],z=_[U][y+1];(e>0||U!==0)&&(h.push(T,k,z),w+=3),(t>0||U!==r-1)&&(h.push(k,H,z),w+=3)}c.addGroup(g,w,0),g+=w}function b(C){let B=m,w=new ye,p=new F,y=0,U=C===!0?e:t,T=C===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,A*T,0),u.push(0,T,0),f.push(.5,.5),m++;let k=m;for(let H=0;H<=s;H++){let K=H/s*l+o,Z=Math.cos(K),ae=Math.sin(K);p.x=U*ae,p.y=A*T,p.z=U*Z,d.push(p.x,p.y,p.z),u.push(0,T,0),w.x=Z*.5+.5,w.y=ae*.5*T+.5,f.push(w.x,w.y),m++}for(let H=0;H<s;H++){let z=B+H,K=k+H;C===!0?h.push(K,K+1,z):h.push(K+1,K,z),y+=3}c.addGroup(g,y,C===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var co=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new F,C=new F,B=new F;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],C),f(t[w+2],B),l(b,C,B,M)}function l(M,b,C,B){let w=B+1,p=[];for(let y=0;y<=w;y++){p[y]=[];let U=M.clone().lerp(C,y/w),T=b.clone().lerp(C,y/w),k=w-y;for(let H=0;H<=k;H++)H===0&&y===w?p[y][H]=U:p[y][H]=U.clone().lerp(T,H/k)}for(let y=0;y<w;y++)for(let U=0;U<2*(w-y)-1;U++){let T=Math.floor(U/2);U%2===0?(u(p[y][T+1]),u(p[y+1][T]),u(p[y][T])):(u(p[y][T+1]),u(p[y+1][T+1]),u(p[y+1][T]))}}function c(M){let b=new F;for(let C=0;C<r.length;C+=3)b.x=r[C+0],b.y=r[C+1],b.z=r[C+2],b.normalize().multiplyScalar(M),r[C+0]=b.x,r[C+1]=b.y,r[C+2]=b.z}function h(){let M=new F;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let C=A(M)/2/Math.PI+.5,B=g(M)/Math.PI+.5;a.push(C,1-B)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],C=a[M+2],B=a[M+4],w=Math.max(b,C,B),p=Math.min(b,C,B);w>.9&&p<.1&&(b<.2&&(a[M+0]+=1),C<.2&&(a[M+2]+=1),B<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let C=M*3;b.x=e[C+0],b.y=e[C+1],b.z=e[C+2]}function m(){let M=new F,b=new F,C=new F,B=new F,w=new ye,p=new ye,y=new ye;for(let U=0,T=0;U<r.length;U+=9,T+=6){M.set(r[U+0],r[U+1],r[U+2]),b.set(r[U+3],r[U+4],r[U+5]),C.set(r[U+6],r[U+7],r[U+8]),w.set(a[T+0],a[T+1]),p.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),B.copy(M).add(b).add(C).divideScalar(3);let k=A(B);_(w,T+0,M,k),_(p,T+2,b,k),_(y,T+4,C,k)}}function _(M,b,C,B){B<0&&M.x===1&&(a[b]=M.x-1),C.x===0&&C.z===0&&(a[b]=B/2/Math.PI+.5)}function A(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new xt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mu=new F,yu=new F,uc=new th,dc=new th,fc=new th,uo=class extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),A=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),A<1e-4&&(A=_),uc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,A),dc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,A),fc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,A)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),dc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),fc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(uc.calc(l),dc.calc(l),fc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _p(i,e){let t=1-i;return t*t*e}function vp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function fr(i,e,t,n){return _p(i,e)+vp(i,t)+Mp(i,n)}function yp(i,e){let t=1-i;return t*t*t*e}function Cp(i,e){let t=1-i;return 3*t*t*i*e}function wp(i,e){return 3*(1-i)*i*i*e}function Sp(i,e){return i*i*i*e}function pr(i,e,t,n,s){return yp(i,e)+Cp(i,t)+wp(i,n)+Sp(i,s)}var Br=class extends gn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends gn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rr=class extends gn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends gn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends gn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends gn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y),fr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Cu(o,l.x,c.x,h.x,d.x),Cu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:uo,CubicBezierCurve:Br,CubicBezierCurve3:fo,EllipseCurve:zs,LineCurve:Rr,LineCurve3:po,QuadraticBezierCurve:Ir,QuadraticBezierCurve3:mo,SplineCurve:Dr}),go=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lr=class extends go{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ir(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Br(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Dr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new zs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pi=class extends Lr{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Lr().fromJSON(s))}return this}};function bp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_d(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ip(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Pr(r,a,t,o,l,c,0),a}function _d(i,e,t,n,s){let r;if(s===Gp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=wu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=wu(a/n|0,i[a],i[a+1],r);return r&&Qs(r,r.next)&&(Fr(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||bt(t.prev,t,t.next)===0)){if(Fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Tp(i,n,s,r):Ep(i)){e.push(l.i,i.i,c.i),Fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bp(es(i),e),Pr(i,e,t,n,s,r,2)):a===2&&Rp(i,e,t,n,s,r):Pr(es(i),e,t,n,s,r,1);break}}}function Ep(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&dr(s,o,r,l,a,c,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(bt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),_=Math.max(o,l,c),A=Math.max(h,d,u),g=Mc(f,m,e,t,n),M=Mc(_,A,e,t,n),b=i.prevZ,C=i.nextZ;for(;b&&b.z>=g&&C&&C.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=A&&b!==s&&b!==a&&dr(o,h,l,d,c,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0||(b=b.prevZ,C.x>=f&&C.x<=_&&C.y>=m&&C.y<=A&&C!==s&&C!==a&&dr(o,h,l,d,c,u,C.x,C.y)&&bt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=A&&b!==s&&b!==a&&dr(o,h,l,d,c,u,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;C&&C.z<=M;){if(C.x>=f&&C.x<=_&&C.y>=m&&C.y<=A&&C!==s&&C!==a&&dr(o,h,l,d,c,u,C.x,C.y)&&bt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Bp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Qs(n,s)&&Md(n,t,t.next,s)&&Ur(n,s)&&Ur(s,n)&&(e.push(n.i,t.i,s.i),Fr(t),Fr(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function Rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kp(a,o)){let l=yd(a,o);a=es(a,a.next),l=es(l,l.next),Pr(a,e,t,n,s,r,0),Pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=_d(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Op(c))}s.sort(Dp);for(let r=0;r<s.length;r++)t=Lp(s[r],t);return t}function Dp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lp(i,e){let t=Pp(i,e);if(!t)return e;let n=yd(t,i);return es(n,n.next),es(t,t.next)}function Pp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Qs(i,t))return t;do{if(Qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ur(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Up(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Up(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Fp(i,e,t,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Op(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vd(i,e,t,n,s,r,a,o)}function kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zp(i,e)&&(Ur(i,e)&&Ur(e,i)&&Qp(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Qs(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qs(i,e){return i.x===e.x&&i.y===e.y}function Md(i,e,t,n){let s=Qa(bt(i,e,t)),r=Qa(bt(i,e,n)),a=Qa(bt(t,n,i)),o=Qa(bt(t,n,e));return!!(s!==r&&a!==o||s===0&&za(i,t,e)||r===0&&za(i,n,e)||a===0&&za(t,i,n)||o===0&&za(t,e,n))}function za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qa(i){return i>0?1:i<0?-1:0}function zp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ur(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function Qp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wu(i,e,t,n){let s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cc=class{static triangulate(e,t,n=2){return bp(e,t,n)}},li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Su(e),bu(n,e);let a=e.length;t.forEach(Su);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,bu(n,t[l]);let o=Cc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ti=class i extends Bt{constructor(e=new pi([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Hp,b,C=!1,B,w,p,y;if(g){b=g.getSpacedPoints(h),C=!0,u=!1;let I=g.isCatmullRomCurve3?g.closed:!1;B=g.computeFrenetFrames(h,I),w=new F,p=new F,y=new F}u||(A=0,f=0,m=0,_=0);let U=o.extractPoints(c),T=U.shape,k=U.holes;!li.isClockWise(T)&&(T=T.reverse());for(let I=0,V=k.length;I<V;I++){let W=k[I];li.isClockWise(W)&&(k[I]=W.reverse())}function z(I){let W=10000000000000001e-36,$=I[0];for(let J=1;J<=I.length;J++){let ce=J%I.length,me=I[ce],Qe=me.x-$.x,ke=me.y-$.y,ve=Qe*Qe+ke*ke,E=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs($.x),Math.abs($.y)),Ge=W*E*E;if(ve<=Ge){I.splice(ce,1),J--;continue}$=me}}z(T),k.forEach(z);let K=k.length,Z=T;for(let I=0;I<K;I++){let V=k[I];T=T.concat(V)}function ae(I,V,W){return V||Ze("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(V,W)}let q=T.length;function ue(I,V,W){let $,J,ce,me=I.x-V.x,Qe=I.y-V.y,ke=W.x-I.x,ve=W.y-I.y,E=me*me+Qe*Qe,Ge=me*ve-Qe*ke;if(Math.abs(Ge)>Number.EPSILON){let Ee=Math.sqrt(E),it=Math.sqrt(ke*ke+ve*ve),de=V.x-Qe/Ee,Ye=V.y+me/Ee,Me=W.x-ve/it,Ne=W.y+ke/it,S=((Me-de)*ve-(Ne-Ye)*ke)/(me*ve-Qe*ke);$=de+me*S-I.x,J=Ye+Qe*S-I.y;let x=$*$+J*J;if(x<=2)return new ye($,J);ce=Math.sqrt(x/2)}else{let Ee=!1;me>Number.EPSILON?ke>Number.EPSILON&&(Ee=!0):me<-Number.EPSILON?ke<-Number.EPSILON&&(Ee=!0):Math.sign(Qe)===Math.sign(ve)&&(Ee=!0),Ee?($=-Qe,J=me,ce=Math.sqrt(E)):($=me,J=Qe,ce=Math.sqrt(E/2))}return new ye($/ce,J/ce)}let se=[];for(let I=0,V=Z.length,W=V-1,$=I+1;I<V;I++,W++,$++)W===V&&(W=0),$===V&&($=0),se[I]=ue(Z[I],Z[W],Z[$]);let fe=[],Se,Fe=se.concat();for(let I=0,V=K;I<V;I++){let W=k[I];Se=[];for(let $=0,J=W.length,ce=J-1,me=$+1;$<J;$++,ce++,me++)ce===J&&(ce=0),me===J&&(me=0),Se[$]=ue(W[$],W[ce],W[me]);fe.push(Se),Fe=Fe.concat(Se)}let je;if(A===0)je=li.triangulateShape(Z,k);else{let I=[],V=[];for(let W=0;W<A;W++){let $=W/A,J=f*Math.cos($*Math.PI/2),ce=m*Math.sin($*Math.PI/2)+_;for(let me=0,Qe=Z.length;me<Qe;me++){let ke=ae(Z[me],se[me],ce);G(ke.x,ke.y,-J),$===0&&I.push(ke)}for(let me=0,Qe=K;me<Qe;me++){let ke=k[me];Se=fe[me];let ve=[];for(let E=0,Ge=ke.length;E<Ge;E++){let Ee=ae(ke[E],Se[E],ce);G(Ee.x,Ee.y,-J),$===0&&ve.push(Ee)}$===0&&V.push(ve)}}je=li.triangulateShape(I,V)}let ee=je.length,Ie=m+_;for(let I=0;I<q;I++){let V=u?ae(T[I],Fe[I],Ie):T[I];C?(p.copy(B.normals[0]).multiplyScalar(V.x),w.copy(B.binormals[0]).multiplyScalar(V.y),y.copy(b[0]).add(p).add(w),G(y.x,y.y,y.z)):G(V.x,V.y,0)}for(let I=1;I<=h;I++)for(let V=0;V<q;V++){let W=u?ae(T[V],Fe[V],Ie):T[V];C?(p.copy(B.normals[I]).multiplyScalar(W.x),w.copy(B.binormals[I]).multiplyScalar(W.y),y.copy(b[I]).add(p).add(w),G(y.x,y.y,y.z)):G(W.x,W.y,d/h*I)}for(let I=A-1;I>=0;I--){let V=I/A,W=f*Math.cos(V*Math.PI/2),$=m*Math.sin(V*Math.PI/2)+_;for(let J=0,ce=Z.length;J<ce;J++){let me=ae(Z[J],se[J],$);G(me.x,me.y,d+W)}for(let J=0,ce=k.length;J<ce;J++){let me=k[J];Se=fe[J];for(let Qe=0,ke=me.length;Qe<ke;Qe++){let ve=ae(me[Qe],Se[Qe],$);C?G(ve.x,ve.y+b[h-1].y,b[h-1].x+W):G(ve.x,ve.y,d+W)}}}R(),D();function R(){let I=s.length/3;if(u){let V=0,W=q*V;for(let $=0;$<ee;$++){let J=je[$];Q(J[2]+W,J[1]+W,J[0]+W)}V=h+A*2,W=q*V;for(let $=0;$<ee;$++){let J=je[$];Q(J[0]+W,J[1]+W,J[2]+W)}}else{for(let V=0;V<ee;V++){let W=je[V];Q(W[2],W[1],W[0])}for(let V=0;V<ee;V++){let W=je[V];Q(W[0]+q*h,W[1]+q*h,W[2]+q*h)}}n.addGroup(I,s.length/3-I,0)}function D(){let I=s.length/3,V=0;P(Z,V),V+=Z.length;for(let W=0,$=k.length;W<$;W++){let J=k[W];P(J,V),V+=J.length}n.addGroup(I,s.length/3-I,1)}function P(I,V){let W=I.length;for(;--W>=0;){let $=W,J=W-1;J<0&&(J=I.length-1);for(let ce=0,me=h+A*2;ce<me;ce++){let Qe=q*ce,ke=q*(ce+1),ve=V+$+Qe,E=V+J+Qe,Ge=V+J+ke,Ee=V+$+ke;N(ve,E,Ge,Ee)}}}function G(I,V,W){l.push(I),l.push(V),l.push(W)}function Q(I,V,W){oe(I),oe(V),oe(W);let $=s.length/3,J=M.generateTopUV(n,s,$-3,$-2,$-1);ne(J[0]),ne(J[1]),ne(J[2])}function N(I,V,W,$){oe(I),oe(V),oe($),oe(V),oe(W),oe($);let J=s.length/3,ce=M.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);ne(ce[0]),ne(ce[1]),ne(ce[3]),ne(ce[1]),ne(ce[2]),ne(ce[3])}function oe(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function ne(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vc[s.type]().fromJSON(s)),new i(n,e.options)}},Hp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],A=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-d),new ye(u,1-m),new ye(_,1-g)]:[new ye(o,1-l),new ye(h,1-d),new ye(f,1-m),new ye(A,1-g)]}};function Vp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bi=class i extends co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Nr=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],_=[],A=[];for(let g=0;g<h;g++){let M=g*u-a;for(let b=0;b<c;b++){let C=b*d-r;m.push(C,-M,0),_.push(0,0,1),A.push(b/o),A.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let b=M+c*g,C=M+c*(g+1),B=M+1+c*(g+1),w=M+1+c*g;f.push(b,C,w),f.push(C,B,w)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gs=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],m=[],_=[],A=[];for(let g=0;g<=n;g++){let M=[],b=g/n,C=a+b*o,B=e*Math.cos(C),w=Math.sqrt(e*e-B*B),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let U=y/t,T=s+U*r;d.x=-w*Math.cos(T),d.y=B,d.z=w*Math.sin(T),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),A.push(U+p,1-b),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let b=h[g][M+1],C=h[g][M],B=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&f.push(b,C,w),(g!==n-1||l<Math.PI)&&f.push(C,B,w)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,m=new F;for(let _=0;_<=n;_++){let A=a+_/n*o;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(A))*Math.cos(M),f.y=(e+t*Math.cos(A))*Math.sin(M),f.z=t*Math.sin(A),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let A=1;A<=s;A++){let g=(s+1)*_+A-1,M=(s+1)*(_-1)+A-1,b=(s+1)*(_-1)+A,C=(s+1)*_+A;l.push(g,M,C),l.push(M,b,C)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Cd={clone:as,merge:jt},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xo=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,o=2*t-n;break;case xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=e,l=2*n-t;break;case xc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,A=_*m,g=-u*A+2*u*_-u*m,M=(1+u)*A+(-1.5-2*u)*_+(-.5+u)*m+1,b=(-1-f)*A+(1.5+f)*_+.5*m,C=f*A-f*_;for(let B=0;B!==o;++B)r[B]=g*a[h+B]+M*a[c+B]+b*a[l+B]+C*a[d+B];return r}},Mo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},yo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Co=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),_=1-m;for(let A=0;A!==o;++A)r[A]=a[c+A]*_+a[l+A]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let _=a[c+m],A=a[l+m],g=f*u+m*2,M=d[g],b=d[g+1],C=e*u+m*2,B=h[C],w=h[C+1],p=Xp(n,t,M,B,s);r[m]=wd(p,_,b,w,A)}return r}};function wd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bs(t,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bs(e.times,Array),values:bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ga(e.settings)&&(n.settings={inTangents:bs(e.settings.inTangents,Array),outTangents:bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ga(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ga(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=t[d+m];if(_!==t[u+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=no;var Ii=class extends xn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var So=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="number";var bo=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends xn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=mr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new To,Bo=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qr=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pc=new xt,Ru=new F,Iu=new F,Gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new F,Va=new Wn,Qn=new F,Hr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Va,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ha,Va,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bi=new F,Du=new ye,Lu=new ye,qt=class extends Hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Lu),t.subVectors(Lu,Du)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wc=class extends Gr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},ts=class extends Hs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vr=class extends Hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sc=class extends Gr{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Es=-90,Ts=1,Vs=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Es,Ts,e,t);s.layers=this.layers,this.add(s);let r=new qt(Es,Ts,e,t);r.layers=this.layers,this.add(r);let a=new qt(Es,Ts,e,t);a.layers=this.layers,this.add(a);let o=new qt(Es,Ts,e,t);o.layers=this.layers,this.add(o);let l=new qt(Es,Ts,e,t);l.layers=this.layers,this.add(l);let c=new qt(Es,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ro=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",qp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Zp="[^"+ih.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",sh),$p=/(WCOD+)?/.source.replace("WCOD",Zp),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),n0=new RegExp("^"+jp+$p+e0+t0+"$"),i0=["material","materials","bones","map"],Ja=["__proto__","constructor","prototype"],bc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ja.includes(n)||Ja.includes(t.objectIndex)||Ja.includes(s)||Ja.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=bc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d3=new Float32Array(1);var Pu=new xt,Wr=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(Uu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,n,t);return n.sort(Uu),n}};function Uu(i,e){return i.distance-e.distance}function Ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],e,t,!0)}}var Tc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function rh(i,e,t,n){let s=s0(n);switch(t){case Kc:return i*e;case Fo:return i*e/s.components*s.byteLength;case No:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ko:return i*e*4/s.components*s.byteLength;case jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case Ho:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Go:return Math.max(i,8)*Math.max(e,8)/2;case Vo:case Jo:case Ko:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case na:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(i){switch(i){case on:case Hc:return{byteLength:1,components:1};case Ks:case Vc:case Ln:return{byteLength:2,components:1};case Po:case Uo:return{byteLength:2,components:4};case Dn:case Lo:case an:return{byteLength:4,components:1};case Jc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function d0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let _=u[f],A=u[m];A.start<=_.start+_.count+1?_.count=Math.max(_.count,A.start+A.count-_.start):(++f,u[f]=A)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let A=u[m];i.bufferSubData(h,A.start*d.BYTES_PER_ELEMENT,d,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,E0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ANISOTROPY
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
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,h1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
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
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:A0,alphatest_pars_fragment:x0,aomap_fragment:_0,aomap_pars_fragment:v0,batching_pars_vertex:M0,batching_vertex:y0,begin_vertex:C0,beginnormal_vertex:w0,bsdfs:S0,iridescence_fragment:b0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:I0,color_fragment:D0,color_pars_fragment:L0,color_pars_vertex:P0,color_vertex:U0,common:F0,defaultnormal_vertex:N0,displacementmap_pars_vertex:O0,displacementmap_vertex:k0,emissivemap_fragment:z0,emissivemap_pars_fragment:Q0,colorspace_fragment:G0,colorspace_pars_fragment:H0,envmap_fragment:V0,envmap_common_pars_fragment:J0,envmap_pars_fragment:W0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:s1,envmap_vertex:Y0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Z0,fog_pars_fragment:j0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:a1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:d1,lights_fragment_end:f1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:x1,map_fragment:_1,map_pars_fragment:v1,map_particle_fragment:M1,map_particle_pars_fragment:y1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:w1,morphinstance_vertex:S1,morphcolor_vertex:b1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:B1,normal_fragment_begin:R1,normal_fragment_maps:I1,normal_pars_fragment:D1,normal_pars_vertex:L1,normal_vertex:P1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:k1,opaque_fragment:z1,packing:Q1,premultiplied_alpha_fragment:G1,project_vertex:H1,dithering_fragment:V1,dithering_pars_fragment:J1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:K1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:Z1,skinbase_vertex:j1,skinning_pars_vertex:$1,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:Am,depth_vert:xm,depth_frag:_m,distance_vert:vm,distance_frag:Mm,equirect_vert:ym,equirect_frag:Cm,linedashed_vert:wm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Bm,meshmatcap_vert:Rm,meshmatcap_frag:Im,meshnormal_vert:Dm,meshnormal_frag:Lm,meshphong_vert:Pm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Nm,meshtoon_vert:Om,meshtoon_frag:km,points_vert:zm,points_frag:Qm,shadow_vert:Gm,shadow_frag:Hm,sprite_vert:Vm,sprite_frag:Jm},aa=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ns});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=nn),new Vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new It(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new aa(i,{minFilter:ss,generateMipmaps:e,type:Ln,colorSpace:gr,depthBuffer:t})}function qs(i,e,t){return new An({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:rn,blending:ns,depthTest:!1,depthWrite:!1})}function bd(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,Td=256,Km=512,lh=class{constructor(e){this._cubeMapGenerator=new vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),Wm),o=Math.min(2*a,Td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ml(a,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ym());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===mi||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Al(s),Td),Km);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ym(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},jn={basic:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:jt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:jt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:jt([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:jt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:jt([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:jt([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:jt([Oe.common,Oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:jt([Oe.lights,Oe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};jn.physical={uniforms:jt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var xl={r:0,b:0,g:0},Xm=new xt,Yd=new st;Yd.set(-1,0,0,0,1,0,0,0,1);function qm(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function _(B){let w=B.isScene===!0?B.background:null;if(w&&w.isTexture){let p=w.mapping;(p===mi||p===Pi||p===qr||p===Zr)&&B.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=A(B):w=e.get(w)}return w}function A(B){let w=B.background,p=f.get(B);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(B,p));let y=B.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==y){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;m===null&&(m=new lh(i)),p.renderTarget=m.fromTexture(w,y,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(B){let w=!1,p=_(B);p===null?b(a,o):p&&p.isColor&&(b(p,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(B,w){let p=_(w);p&&p.isCubeTexture?(c===void 0&&(c=new It(new Cn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:as(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,U,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=ft.getTransfer(p.colorSpace)!==At,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new It(new Nr(2,2),new An({name:"BackgroundMaterial",uniforms:as(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ft.getTransfer(p.colorSpace)!==At,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null))}function b(B,w){B.getRGB(xl,nh(i)),t.buffers.color.setClear(xl.r,xl.g,xl.b,w,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(B,w=1){a.set(B),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(B){o=B,b(a,o)},render:g,addToRenderList:M,dispose:C}}function Zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,H,z,K,Z){let ae=!1,q=d(k,K,z,H);r!==q&&(r=q,c(r.object)),ae=f(k,K,z,Z),ae&&m(k,K,z,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,C(k,H,z,K),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function d(k,H,z,K){let Z=K.wireframe===!0,ae=n[H.id];ae===void 0&&(ae={},n[H.id]=ae);let q=k.isInstancedMesh===!0?k.id:0,ue=ae[q];ue===void 0&&(ue={},ae[q]=ue);let se=ue[z.id];se===void 0&&(se={},ue[z.id]=se);let fe=se[Z];return fe===void 0&&(fe=u(l()),se[Z]=fe),fe}function u(k){let H=[],z=[],K=[];for(let Z=0;Z<t;Z++)H[Z]=0,z[Z]=0,K[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:K,object:k,attributes:{},index:null}}function f(k,H,z,K){let Z=r.attributes,ae=H.attributes,q=0,ue=z.getAttributes();for(let se in ue)if(ue[se].location>=0){let Se=Z[se],Fe=ae[se];if(Fe===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&(Fe=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&(Fe=k.instanceColor)),Se===void 0||Se.attribute!==Fe||Fe&&Se.data!==Fe.data)return!0;q++}return r.attributesNum!==q||r.index!==K}function m(k,H,z,K){let Z={},ae=H.attributes,q=0,ue=z.getAttributes();for(let se in ue)if(ue[se].location>=0){let Se=ae[se];Se===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&(Se=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&(Se=k.instanceColor));let Fe={};Fe.attribute=Se,Se&&Se.data&&(Fe.data=Se.data),Z[se]=Fe,q++}r.attributes=Z,r.attributesNum=q,r.index=K}function _(){let k=r.newAttributes;for(let H=0,z=k.length;H<z;H++)k[H]=0}function A(k){g(k,0)}function g(k,H){let z=r.newAttributes,K=r.enabledAttributes,Z=r.attributeDivisors;z[k]=1,K[k]===0&&(i.enableVertexAttribArray(k),K[k]=1),Z[k]!==H&&(i.vertexAttribDivisor(k,H),Z[k]=H)}function M(){let k=r.newAttributes,H=r.enabledAttributes;for(let z=0,K=H.length;z<K;z++)H[z]!==k[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function b(k,H,z,K,Z,ae,q){q===!0?i.vertexAttribIPointer(k,H,z,Z,ae):i.vertexAttribPointer(k,H,z,K,Z,ae)}function C(k,H,z,K){_();let Z=K.attributes,ae=z.getAttributes(),q=H.defaultAttributeValues;for(let ue in ae){let se=ae[ue];if(se.location>=0){let fe=Z[ue];if(fe===void 0&&(ue==="instanceMatrix"&&k.instanceMatrix&&(fe=k.instanceMatrix),ue==="instanceColor"&&k.instanceColor&&(fe=k.instanceColor)),fe!==void 0){let Se=fe.normalized,Fe=fe.itemSize,je=e.get(fe);if(je===void 0)continue;let ee=je.buffer,Ie=je.type,R=je.bytesPerElement,D=Ie===i.INT||Ie===i.UNSIGNED_INT||fe.gpuType===Lo;if(fe.isInterleavedBufferAttribute){let P=fe.data,G=P.isInterleavedBuffer===!0?P.stride:P.itemSize,Q=fe.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let N=0;N<se.locationSize;N++)g(se.location+N,P.meshPerAttribute);k.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let N=0;N<se.locationSize;N++)A(se.location+N);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let N=0;N<se.locationSize;N++)b(se.location+N,Fe/se.locationSize,Ie,Se,G*R,(Q+Fe/se.locationSize*N)*R,D)}else{if(fe.isInstancedBufferAttribute){for(let P=0;P<se.locationSize;P++)g(se.location+P,fe.meshPerAttribute);k.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let P=0;P<se.locationSize;P++)A(se.location+P);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let P=0;P<se.locationSize;P++)b(se.location+P,Fe/se.locationSize,Ie,Se,Fe*R,Fe/se.locationSize*P*R,D)}}else if(q!==void 0){let Se=q[ue];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(se.location,Se);break;case 3:i.vertexAttrib3fv(se.location,Se);break;case 4:i.vertexAttrib4fv(se.location,Se);break;default:i.vertexAttrib1fv(se.location,Se)}}}}M()}function B(){U();for(let k in n){let H=n[k];for(let z in H){let K=H[z];for(let Z in K){let ae=K[Z];for(let q in ae)h(ae[q].object),delete ae[q];delete K[Z]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let H=n[k.id];for(let z in H){let K=H[z];for(let Z in K){let ae=K[Z];for(let q in ae)h(ae[q].object),delete ae[q];delete K[Z]}}delete n[k.id]}function p(k){for(let H in n){let z=n[H];for(let K in z){let Z=z[K];if(Z[k.id]===void 0)continue;let ae=Z[k.id];for(let q in ae)h(ae[q].object),delete ae[q];delete Z[k.id]}}}function y(k){for(let H in n){let z=n[H],K=k.isInstancedMesh===!0?k.id:0,Z=z[K];if(Z!==void 0){for(let ae in Z){let q=Z[ae];for(let ue in q)h(q[ue].object),delete q[ue];delete Z[ae]}delete z[K],Object.keys(z).length===0&&delete n[H]}}}function U(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:A,disableUnusedAttributes:M}}function jm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $m(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Pn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==on&&p!==an&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:A,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:C,maxSamples:B,samples:w}}function eg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,A=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!A)r?h(null):c();else{let M=r?0:n,b=M*4,C=g.clippingState||null;l.value=C,C=h(m,u,b,f);for(let B=0;B!==b;++B)C[B]=t[B];g.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,A=null;if(_!==0){if(A=l.value,m!==!0||A===null){let g=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(A===null||A.length<g)&&(A=new Float32Array(g));for(let b=0,C=f;b!==_;++b,C+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(A,C),A[C+3]=a.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,A}}var Bd=256,tg=3,ng=20,Xd=256,qd=16,ig=3,sg=new F,rg=new rt,yl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(rg));let A=new Vs(n,s,h);return A.position.copy(o),A.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bd,Al(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Pi?this._setSize(e.image.length===0?Bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-tg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ag(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function og(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function lg(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===qr||f===Zr)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new aa(m.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===qr||f===Zr,_=f===mi||f===Pi;if(m||_){let A=t.get(u),g=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new yl(i)),A=m?n.fromEquirectangular(u,A):n.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,t.set(u,A),A.texture;if(A!==void 0)return A.texture;{let M=u.image;return m&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new yl(i)),A=m?n.fromEquirectangular(u):n.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,t.set(u,A),u.addEventListener("dispose",h),A.texture):null}}}return u}function o(u,f){return f===qr?u.mapping=mi:f===Zr&&(u.mapping=Pi),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function hg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hn("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let A in m.attributes)e.remove(m.attributes[A]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let A in _)e.update(_[A],i.ARRAY_BUFFER)}function d(m){let _=m.index,A=m.attributes.position,g=0;if(A===void 0)return;let M=_!==null?_.count:A.count-1,b=A.count>=65535?ji:Zi,C=new b(Math.ceil(M/3)*6,1),B=C.array;if(_!==null){let p=_.array;g=_.version;for(let y=0,U=0;y<M;y+=3){let T=p[y+0],k=p[y+1],H=p[y+2];B[U++]=T,B[U++]=k,B[U++]=k,B[U++]=H,B[U++]=H,B[U++]=T}}else{g=A.version;for(let p=0,y=0;p<M;p+=3){let U=p+0,T=p+1,k=p+2;B[y++]=U,B[y++]=T,B[y++]=T,B[y++]=k,B[y++]=k,B[y++]=U}}C.version=g;let w=r.get(m);w&&e.remove(w),r.set(m,C)}function u(m){let _=r.get(m);if(_){let A=m.index;A!==null&&_.version<A.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function dg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let A=0;A<f;A++)_+=u[A];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,A=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let C=o.attributes.position.count*b,B=1;C>e.maxTextureSize&&(B=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let w=new Float32Array(C*B*4*d),p=new _r(w,C,B,d);p.type=an,p.needsUpdate=!0;let y=b*4;for(let T=0;T<d;T++){let k=A[T],H=g[T],z=M[T],K=C*B*4*T;for(let Z=0;Z<k.count;Z++){let ae=Z*y;f===!0&&(s.fromBufferAttribute(k,Z),w[K+ae+0]=s.x,w[K+ae+1]=s.y,w[K+ae+2]=s.z,w[K+ae+3]=0),m===!0&&(s.fromBufferAttribute(H,Z),w[K+ae+4]=s.x,w[K+ae+5]=s.y,w[K+ae+6]=s.z,w[K+ae+7]=0),_===!0&&(s.fromBufferAttribute(z,Z),w[K+ae+8]=s.x,w[K+ae+9]=s.y,w[K+ae+10]=s.z,w[K+ae+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new ye(C,B)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function Ag(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let d=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(h,d),f=new Vr(-1,1,1,-1,0,1),m=null,_=null,A=!1,g,M=null,b=[],C=!1,B=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let y=0;y<b.length;y++){let U=b[y];U.setSize&&U.setSize(w,p)}},this.setEffects=function(w){b=w,C=b.length>0&&b[0].isRenderPass===!0;let p=a.width,y=a.height;b.length>0&&o===null&&(o=new mn(p,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new mn(p,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&b.some(T=>T.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new fi(p,y),r===!0&&(c.format=qn,c.type=rs)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let T=0;T<b.length;T++){let k=b[T];k.setSize&&k.setSize(p,y),U&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(w,p){if(A||w.toneMapping===Xn&&b.length===0)return!1;if(M=p,p!==null){let y=p.width,U=p.height;(a.width!==y||a.height!==U)&&this.setSize(y,U)}return C===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Xn,!0},this.hasRenderPass=function(){return C},this.end=function(w){w.toneMapping=g,A=!0;let p=performance.now(),y=(p-B)/1e3;B=p;let U=a,T=o;for(let k=0;k<b.length;k++){let H=b[k];H.enabled!==!1&&(H.render(w,T,U,y),H.needsSwap!==!1&&(U=T,T=T===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,d.defines={},ft.getTransfer(m)===At&&(d.defines.SRGB_TRANSFER="");let k=gg[_];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(M),w.render(u,f),M=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Zd=new sn,jd=new fi(1,1),$d=new Er(1),ef=new _r,tf=new ao,nf=new Sr,Rd=[],Id=[],Dd=new Float32Array(16),Ld=new Float32Array(9),Pd=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),Nt(t,n)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Nt(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),Nt(t,n)}}function Sg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function Sl(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(jd):r=Zd,t.setTexture2D(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tf,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl($d):r=nf,t.setTextureCube(e||r,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ef,s)}function Ng(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return Mg;case 35674:return yg;case 35675:return Cg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Bg;case 36294:return Rg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function Og(i,e){i.uniform1fv(this.addr,e)}function kg(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function zg(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hg(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vg(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jg(i,e){i.uniform1iv(this.addr,e)}function Wg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Yg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Zg(i,e){i.uniform3uiv(this.addr,e)}function jg(i,e){i.uniform4uiv(this.addr,e)}function $g(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sl(jd):a=Zd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e2(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tf,r[a])}function t2(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sl($d):a=nf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n2(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ef,r[a])}function i2(i){switch(i){case 5126:return Og;case 35664:return kg;case 35665:return zg;case 35666:return Qg;case 35674:return Gg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Jg;case 35667:case 35671:return Wg;case 35668:case 35672:return Kg;case 35669:case 35673:return Yg;case 5125:return Xg;case 36294:return qg;case 36295:return Zg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ng(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function s2(i,e,t){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(t,c===void 0?new ch(o,i,e):new hh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new uh(o),Ud(t,d)),t=d}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);s2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r2=37297,a2=0;function o2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nd=new st;function l2(i){ft._getMatrix(Nd,ft.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ar:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o2(i.getShaderSource(e),o)}else return r}function c2(i,e){let t=l2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h2={[Uc]:"Linear",[Fc]:"Reinhard",[Nc]:"Cineon",[Xr]:"ACESFilmic",[kc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function u2(i,e){let t=h2[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new F;function d2(){ft.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function p2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ra(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g2=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(g2,A2)}function A2(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(x2,_2)}function _2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var v2={[Kr]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function M2(i){return v2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y2={[Pi]:"ENVMAP_MODE_REFRACTION"};function C2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":y2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w2={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function S2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w2[i.combine]||"ENVMAP_BLENDING_NONE"}function b2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=M2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C2(t),d=S2(t),u=f2(t),f=p2(r),m=s.createProgram(),_,A,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),_.length>0&&(_+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ra).join(`
`),A.length>0&&(A+=`
`)):(_=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),A=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?u2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,c2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=dh(a),a=kd(a,t),a=zd(a,t),o=dh(o),o=kd(o,t),o=zd(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,A=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let M=g+_+a,b=g+A+o,C=Fd(s,s.VERTEX_SHADER,M),B=Fd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,C),s.attachShader(m,B),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(T){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(B)||"",K=k.trim(),Z=H.trim(),ae=z.trim(),q=!0,ue=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,B);else{let se=Od(s,C,"vertex"),fe=Od(s,B,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+K+`
`+se+`
`+fe)}else K!==""?et("WebGLProgram: Program Info Log:",K):(Z===""||ae==="")&&(ue=!1);ue&&(T.diagnostics={runnable:q,programLog:K,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ae,prefix:A}})}s.deleteShader(C),s.deleteShader(B),p=new Xs(s,m),y=m2(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,r2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=B,this}var E2=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=E2++,this.code=e,this.usedTimes=0}};function T2(i){return i===Ui||i===na||i===ia}function B2(i,e,t,n,s,r){let a=new Ps,o=new fh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,U,T,k,H){let z=T.fog,K=k.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,ae=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=e.get(p.envMap||Z,ae),ue=u[p.type],se=n.precision;p.precision!==null&&(se=n.getMaxPrecision(p.precision),se!==p.precision&&et("WebGLProgram.getParameters:",p.precision,"not supported, using",se,"instead."));let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Se=fe!==void 0?fe.length:0,Fe=0;K.morphAttributes.position!==void 0&&(Fe=1),K.morphAttributes.normal!==void 0&&(Fe=2),K.morphAttributes.color!==void 0&&(Fe=3);let je,ee,Ie,R;if(ue){let Ue=jn[ue];je=Ue.vertexShader,ee=Ue.fragmentShader}else{je=p.vertexShader,ee=p.fragmentShader;let Ue=o.getVertexShaderStage(p),ot=o.getFragmentShaderStage(p);o.update(p,Ue,ot),Ie=Ue.id,R=ot.id}let D=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),G=k.isInstancedMesh===!0,Q=k.isBatchedMesh===!0,N=!!p.map,oe=!!p.matcap,ne=!!q,I=ne&&q.isPMREMTexture===!0,V=!!p.aoMap,W=!!p.lightMap,$=!!p.bumpMap&&p.wireframe===!1,J=!!p.normalMap,ce=!!p.displacementMap,me=!!p.emissiveMap,Qe=!!p.metalnessMap,ke=!!p.roughnessMap,ve=p.anisotropy>0,E=p.clearcoat>0,Ge=p.diffuseRoughness>0,Ee=p.dispersion>0,it=p.retroreflectivity>0,de=p.iridescence>0,Ye=p.sheen>0,Me=p.transmission>0,Ne=ve&&!!p.anisotropyMap,S=E&&!!p.clearcoatMap,x=E&&!!p.clearcoatNormalMap,Y=E&&!!p.clearcoatRoughnessMap,pe=Ge&&!!p.diffuseRoughnessMap,he=de&&!!p.iridescenceMap,we=de&&!!p.iridescenceThicknessMap,ge=Ye&&!!p.sheenColorMap,te=Ye&&!!p.sheenRoughnessMap,re=!!p.specularMap,be=!!p.specularColorMap,He=!!p.specularIntensityMap,L=Me&&!!p.transmissionMap,le=Me&&!!p.thicknessMap,Ae=!!p.gradientMap,Ce=!!p.alphaMap,De=p.alphaTest>0,Pe=!!p.alphaHash,$e=!!p.extensions,xe=Xn;p.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xe=i.toneMapping);let at=I?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ke={shaderID:ue,shaderType:p.type,shaderName:p.name,vertexShader:je,fragmentShader:ee,defines:p.defines,customVertexShaderID:Ie,customFragmentShaderID:R,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:se,batching:Q,batchingColor:Q&&k._colorsTexture!==null,instancing:G,instancingColor:G&&k.instanceColor!==null,instancingMorph:G&&k.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:N,matcap:oe,envMap:ne,envMapMode:ne&&q.mapping,envMapPMREM:I,envMapMaxLod:I?at.length-1:null,envMapSize:I?at[0].width:null,aoMap:V,lightMap:W,bumpMap:$,normalMap:J,displacementMap:ce,emissiveMap:me,normalMapObjectSpace:J&&p.normalMapType===ad,normalMapTangentSpace:J&&p.normalMapType===gl,packedNormalMap:J&&p.normalMapType===gl&&T2(p.normalMap.format),metalnessMap:Qe,roughnessMap:ke,anisotropy:ve,anisotropyMap:Ne,clearcoat:E,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:Y,diffuseRoughness:Ge,diffuseRoughnessMap:pe,dispersion:Ee,retroreflection:it,iridescence:de,iridescenceMap:he,iridescenceThicknessMap:we,sheen:Ye,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:re,specularColorMap:be,specularIntensityMap:He,transmission:Me,transmissionMap:L,thicknessMap:le,gradientMap:Ae,opaque:p.transparent===!1&&p.blending===Ws&&p.alphaToCoverage===!1,alphaMap:Ce,alphaTest:De,alphaHash:Pe,combine:p.combine,mapUv:N&&f(p.map.channel),aoMapUv:V&&f(p.aoMap.channel),lightMapUv:W&&f(p.lightMap.channel),bumpMapUv:$&&f(p.bumpMap.channel),normalMapUv:J&&f(p.normalMap.channel),displacementMapUv:ce&&f(p.displacementMap.channel),emissiveMapUv:me&&f(p.emissiveMap.channel),metalnessMapUv:Qe&&f(p.metalnessMap.channel),roughnessMapUv:ke&&f(p.roughnessMap.channel),anisotropyMapUv:Ne&&f(p.anisotropyMap.channel),clearcoatMapUv:S&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(p.sheenRoughnessMap.channel),specularMapUv:re&&f(p.specularMap.channel),specularColorMapUv:be&&f(p.specularColorMap.channel),specularIntensityMapUv:He&&f(p.specularIntensityMap.channel),transmissionMapUv:L&&f(p.transmissionMap.channel),thicknessMapUv:le&&f(p.thicknessMap.channel),alphaMapUv:Ce&&f(p.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(J||ve),vertexNormals:!!K.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(N||Ce),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||K.attributes.normal===void 0&&J===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:N&&p.map.isVideoTexture===!0&&ft.getTransfer(p.map.colorSpace)===At,decodeVideoTextureEmissive:me&&p.emissiveMap.isVideoTexture===!0&&ft.getTransfer(p.emissiveMap.colorSpace)===At,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Yn,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||Q)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function _(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)y.push(U),y.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(A(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function A(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let y=u[p.type],U;if(y){let T=jn[y];U=Cd.clone(T.uniforms)}else U=p.uniforms;return U}function b(p,y){let U=h.get(y);return U!==void 0?++U.usedTimes:(U=new b2(i,y,p,s),c.push(U),h.set(y,U)),U}function C(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function B(p){o.remove(p)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:C,releaseShaderCache:B,programs:c,dispose:w}}function R2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,A,g){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:A,group:g},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=m,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=A,M.group=g),e++,M}function l(u,f,m,_,A,g,M){M.reversedDepth===!0&&(A=-A);let b=o(u,f,m,_,A,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(u,f,m,_,A,g){let M=o(u,f,m,_,A,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||I2),n.length>1&&n.sort(f||Hd),s.length>1&&s.sort(f||Hd)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function D2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vd,i.set(n,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new rt};break;case"SpotLight":t={position:new F,direction:new F,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function P2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U2=0;function F2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N2(i){let e=new L2,t=P2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new xt,a=new xt;function o(c){let h=0,d=0,u=0,f=0,m=0,_=0,A=0,g=0,M=0,b=0,C=0,B=0,w=0,p=0,y=0,U=0;c.sort(F2);for(let k=0,H=c.length;k<H;k++){let z=c[k],K=z.color,Z=z.intensity,ae=z.distance,q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ui?q=z.shadow.map.texture:q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=K.r*Z,d+=K.g*Z,u+=K.b*Z;else if(z.isSunLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let se=z.shadow,fe=t.get(z);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[m]=fe,n.sunShadowMap[m]=q;let Se=se.getViewportCount();for(let Fe=0;Fe<Se;Fe++)n.sunShadowMatrix[_+Fe]=se.getMatrix(Fe),n.sunShadowCascade[_+Fe]=se._cascadeData[Fe];_+=Se,m++}n.sun[f]=ue,f++}else if(z.isDirectionalLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let se=z.shadow,fe=t.get(z);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,n.directionalShadow[A]=fe,n.directionalShadowMap[A]=q,n.directionalShadowMatrix[A]=z.shadow.matrix,B++}n.directional[A]=ue,A++}else if(z.isSpotLight){let ue=e.get(z);ue.position.setFromMatrixPosition(z.matrixWorld),ue.color.copy(K).multiplyScalar(Z),ue.distance=ae,ue.coneCos=Math.cos(z.angle),ue.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ue.decay=z.decay,n.spot[M]=ue;let se=z.shadow;if(z.map&&(n.spotLightMap[y]=z.map,y++,se.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[M]=se.matrix,z.castShadow){let fe=t.get(z);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,n.spotShadow[M]=fe,n.spotShadowMap[M]=q,p++}M++}else if(z.isRectAreaLight){let ue=e.get(z);ue.color.copy(K).multiplyScalar(Z),ue.halfWidth.set(z.width*.5,0,0),ue.halfHeight.set(0,z.height*.5,0),n.rectArea[b]=ue,b++}else if(z.isPointLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),ue.distance=z.distance,ue.decay=z.decay,z.castShadow){let se=z.shadow,fe=t.get(z);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,fe.shadowCameraNear=se.camera.near,fe.shadowCameraFar=se.camera.far,n.pointShadow[g]=fe,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=z.shadow.matrix,w++}n.point[g]=ue,g++}else if(z.isHemisphereLight){let ue=e.get(z);ue.skyColor.copy(z.color).multiplyScalar(Z),ue.groundColor.copy(z.groundColor).multiplyScalar(Z),n.hemi[C]=ue,C++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==f||T.directionalLength!==A||T.pointLength!==g||T.spotLength!==M||T.rectAreaLength!==b||T.hemiLength!==C||T.numSunShadows!==m||T.numDirectionalShadows!==B||T.numPointShadows!==w||T.numSpotShadows!==p||T.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=A,n.spot.length=M,n.rectArea.length=b,n.point.length=g,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,T.sunLength=f,T.directionalLength=A,T.pointLength=g,T.spotLength=M,T.rectAreaLength=b,T.hemiLength=C,T.numSunShadows=m,T.numDirectionalShadows=B,T.numPointShadows=w,T.numSpotShadows=p,T.numSpotMaps=y,n.version=U2++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,A=0,g=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let C=c[M];if(C.isSunLight){let B=n.sun[d];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),d++}else if(C.isDirectionalLight){let B=n.directional[u];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),u++}else if(C.isSpotLight){let B=n.spot[m];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),m++}else if(C.isRectAreaLight){let B=n.rectArea[_];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let B=n.point[f];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){let B=n.hemi[A];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),A++}}}return{setup:o,setupView:l,state:n}}function Jd(i){let e=new N2(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jd(i),e.set(s,[o])):r>=a.length?(o=new Jd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,Q2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],G2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Wd=new xt,sa=new F,oh=new F;function H2(i,e,t){let n=new Ei,s=new ye,r=new ye,a=new Mt,o=new xo,l=new _o,c={},h=t.maxTextureSize,d={[Li]:rn,[rn]:Li,[Yn]:Yn},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:k2,fragmentShader:z2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(m,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(w,p,y){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||w.length===0)return;this.type===Io&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let U=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ns),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=g!==this.type;z&&p.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Z=>Z.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Z=w.length;K<Z;K++){let ae=w[K],q=ae.shadow;if(q===void 0){et("WebGLShadowMap:",ae,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ue=q.getFrameExtents();s.multiply(ue),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,q.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=se,q.map===null||z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Js){if(ae.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new mn(s.x,s.y,{format:Ui,type:Ln,minFilter:nn,magFilter:nn,generateMipmaps:!1}),q.map.texture.name=ae.name+".shadowMap",q.map.depthTexture=new fi(s.x,s.y,an),q.map.depthTexture.name=ae.name+".shadowMapDepth",q.map.depthTexture.format=Vn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et}else ae.isPointLight?(q.map=new aa(s.x),q.map.depthTexture=new Er(s.x,Dn)):(q.map=new mn(s.x,s.y),q.map.depthTexture=new fi(s.x,s.y,Dn)),q.map.depthTexture.name=ae.name+".shadowMap",q.map.depthTexture.format=Vn,this.type===Kr?(q.map.depthTexture.compareFunction=se?qc:Xc,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let fe=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ae.isPointLight!==!0&&q.updateMatrices(ae,y);let Se=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let Fe=0;Fe<fe;Fe++){let je=q.getCamera(Fe);if(ae.isPointLight){let ee=q.camera,Ie=q.matrix,R=ae.distance||ee.far;R!==ee.far&&(ee.far=R,ee.updateProjectionMatrix()),sa.setFromMatrixPosition(ae.matrixWorld),ee.position.copy(sa),oh.copy(ee.position),oh.add(Q2[Fe]),ee.up.copy(G2[Fe]),ee.lookAt(oh),ee.updateMatrixWorld(),Ie.makeTranslation(-sa.x,-sa.y,-sa.z),Wd.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Wd,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Fe),i.clear();else{Fe===0&&(i.setRenderTarget(q.map),i.clear());let ee=q.getViewport(Fe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),H.viewport(a)}n=q.getFrustum(Fe),C(p,y,je,ae,Se,this.type)}q.isPointLightShadow!==!0&&this.type===Js&&M(q,y),q.needsUpdate=!1}g=this.type,A.needsUpdate=!1,i.setRenderTarget(U,T,k)};function M(w,p){let y=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Ui,type:Ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,y,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,y,f,_,null)}function b(w,p,y,U){let T=null,k=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)T=k;else if(T=y.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=T.uuid,z=p.uuid,K=c[H];K===void 0&&(K={},c[H]=K);let Z=K[z];Z===void 0&&(Z=T.clone(),K[z]=Z,p.addEventListener("dispose",B)),T=Z}if(T.visible=p.visible,T.wireframe=p.wireframe,U===Js?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:d[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let H=i.properties.get(T);H.light=y}return T}function C(w,p,y,U,T,k){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Js)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let K=e.update(w),Z=w.material;if(Array.isArray(Z)){let ae=K.groups;for(let q=0,ue=ae.length;q<ue;q++){let se=ae[q],fe=Z[se.materialIndex];if(fe&&fe.visible){let Se=b(w,fe,U,k);w.onBeforeShadow(i,w,p,y,K,Se,se),i.renderBufferDirect(y,null,K,Se,w,se),w.onAfterShadow(i,w,p,y,K,Se,se)}}}else if(Z.visible){let ae=b(w,Z,U,k);w.onBeforeShadow(i,w,p,y,K,ae,null),i.renderBufferDirect(y,null,K,ae,w,null),w.onAfterShadow(i,w,p,y,K,ae,null)}}let z=w.children;for(let K=0,Z=z.length;K<Z;K++)C(z[K],p,y,U,T,k)}function B(w){w.target.removeEventListener("dispose",B);for(let y in c){let U=c[y],T=w.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}function V2(i,e){function t(){let L=!1,le=new Mt,Ae=null,Ce=new Mt(0,0,0,0);return{setMask:function(De){Ae!==De&&!L&&(i.colorMask(De,De,De,De),Ae=De)},setLocked:function(De){L=De},setClear:function(De,Pe,$e,xe,at){at===!0&&(De*=xe,Pe*=xe,$e*=xe),le.set(De,Pe,$e,xe),Ce.equals(le)===!1&&(i.clearColor(De,Pe,$e,xe),Ce.copy(le))},reset:function(){L=!1,Ae=null,Ce.set(-1,0,0,0)}}}function n(){let L=!1,le=!1,Ae=null,Ce=null,De=null;return{setReversed:function(Pe){if(le!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),le=Pe;let xe=De;De=null,this.setClear(xe)}},getReversed:function(){return le},setTest:function(Pe){Pe?P(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Pe){Ae!==Pe&&!L&&(i.depthMask(Pe),Ae=Pe)},setFunc:function(Pe){if(le&&(Pe=Ad[Pe]),Ce!==Pe){switch(Pe){case Ya:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Pe}},setLocked:function(Pe){L=Pe},setClear:function(Pe){De!==Pe&&(De=Pe,le&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){L=!1,Ae=null,Ce=null,De=null,le=!1}}}function s(){let L=!1,le=null,Ae=null,Ce=null,De=null,Pe=null,$e=null,xe=null,at=null;return{setTest:function(Ke){L||(Ke?P(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Ke){le!==Ke&&!L&&(i.stencilMask(Ke),le=Ke)},setFunc:function(Ke,Ue,ot){(Ae!==Ke||Ce!==Ue||De!==ot)&&(i.stencilFunc(Ke,Ue,ot),Ae=Ke,Ce=Ue,De=ot)},setOp:function(Ke,Ue,ot){(Pe!==Ke||$e!==Ue||xe!==ot)&&(i.stencilOp(Ke,Ue,ot),Pe=Ke,$e=Ue,xe=ot)},setLocked:function(Ke){L=Ke},setClear:function(Ke){at!==Ke&&(i.clearStencil(Ke),at=Ke)},reset:function(){L=!1,le=null,Ae=null,Ce=null,De=null,Pe=null,$e=null,xe=null,at=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,A=!1,g=null,M=null,b=null,C=null,B=null,w=null,p=null,y=new rt(0,0,0),U=0,T=!1,k=null,H=null,z=null,K=null,Z=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ue=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(se)[1]),q=ue>=1):se.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),q=ue>=2);let fe=null,Se={},Fe=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ee=new Mt().fromArray(Fe),Ie=new Mt().fromArray(je);function R(L,le,Ae,Ce){let De=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(L,Pe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Ae;$e++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(le+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Pe}let D={};D[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(i.DEPTH_TEST),a.setFunc(Rs),J(!1),ce(Bc),P(i.CULL_FACE),W(ns);function P(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function G(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Q(L,le){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===le&&u[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),u[i.DRAW_FRAMEBUFFER]=le,u[i.READ_FRAMEBUFFER]=le,!0):u[L]===le?!1:(i.bindFramebuffer(L,le),u[L]=le,!0)}function N(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function oe(L,le){let Ae=m,Ce=!1;if(L){Ae=f.get(le),Ae===void 0&&(Ae=[],f.set(le,Ae));let De=L.textures;if(Ae.length!==De.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,$e=De.length;Pe<$e;Pe++)Ae[Pe]=i.COLOR_ATTACHMENT0+Pe;Ae.length=De.length,Ce=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Ae)}function ne(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let I={[is]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};I[Qu]=i.MIN,I[Gu]=i.MAX;let V={[Hu]:i.ZERO,[Vu]:i.ONE,[Ju]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function W(L,le,Ae,Ce,De,Pe,$e,xe,at,Ke){if(L===ns){A===!0&&(G(i.BLEND),A=!1);return}if(A===!1&&(P(i.BLEND),A=!0),L!==Ou){if(L!==g||Ke!==T){if((M!==is||B!==is)&&(i.blendEquation(i.FUNC_ADD),M=is,B=is),Ke)switch(L){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",L);break}b=null,C=null,w=null,p=null,y.set(0,0,0),U=0,g=L,T=Ke}return}De=De||le,Pe=Pe||Ae,$e=$e||Ce,(le!==M||De!==B)&&(i.blendEquationSeparate(I[le],I[De]),M=le,B=De),(Ae!==b||Ce!==C||Pe!==w||$e!==p)&&(i.blendFuncSeparate(V[Ae],V[Ce],V[Pe],V[$e]),b=Ae,C=Ce,w=Pe,p=$e),(xe.equals(y)===!1||at!==U)&&(i.blendColor(xe.r,xe.g,xe.b,at),y.copy(xe),U=at),g=L,T=!1}function $(L,le){L.side===Yn?G(i.CULL_FACE):P(i.CULL_FACE);let Ae=L.side===rn;le&&(Ae=!Ae),J(Ae),L.blending===Ws&&L.transparent===!1?W(ns):W(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ce=L.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function ce(L){L!==Fu?(P(i.CULL_FACE),L!==H&&(L===Bc?i.cullFace(i.BACK):L===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),H=L}function me(L){L!==z&&(q&&i.lineWidth(L),z=L)}function Qe(L,le,Ae){L?(P(i.POLYGON_OFFSET_FILL),(K!==le||Z!==Ae)&&(K=le,Z=Ae,a.getReversed()&&(le=-le,Ae=-Ae),i.polygonOffset(le,Ae))):G(i.POLYGON_OFFSET_FILL)}function ke(L){L?P(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function ve(L){L===void 0&&(L=i.TEXTURE0+ae-1),fe!==L&&(i.activeTexture(L),fe=L)}function E(L,le,Ae){Ae===void 0&&(fe===null?Ae=i.TEXTURE0+ae-1:Ae=fe);let Ce=Se[Ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},Se[Ae]=Ce),(Ce.type!==L||Ce.texture!==le)&&(fe!==Ae&&(i.activeTexture(Ae),fe=Ae),i.bindTexture(L,le||D[L]),Ce.type=L,Ce.texture=le)}function Ge(){let L=Se[fe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function de(){try{i.texSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function S(){try{i.texStorage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function x(){try{i.texStorage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){Ze("WebGLState:",L)}}function pe(){try{i.texImage3D(...arguments)}catch(L){Ze("WebGLState:",L)}}function he(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function we(L,le){d[L]!==le&&(i.pixelStorei(L,le),d[L]=le)}function ge(L){ee.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function te(L){Ie.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ie.copy(L))}function re(L,le){let Ae=c.get(le);Ae===void 0&&(Ae=new WeakMap,c.set(le,Ae));let Ce=Ae.get(L);Ce===void 0&&(Ce=i.getUniformBlockIndex(le,L.name),i.uniformBlockBinding(le,Ce,Ce),Ae.set(L,Ce))}function be(L,le,Ae){let De=c.get(le).get(L);l[De]!==Ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,Ae),l[De]=Ae)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},fe=null,Se={},u={},l={},f=new WeakMap,m=[],_=null,A=!1,g=null,M=null,b=null,C=null,B=null,w=null,p=null,y=new rt(0,0,0),U=0,T=!1,k=null,H=null,z=null,K=null,Z=null,ee.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:P,disable:G,bindFramebuffer:Q,getBoundFramebuffer:N,drawBuffers:oe,useProgram:ne,setBlending:W,setMaterial:$,setFlipSided:J,setCullFace:ce,setLineWidth:me,setPolygonOffset:Qe,setScissorTest:ke,activeTexture:ve,bindTexture:E,unbindTexture:Ge,compressedTexImage2D:Ee,compressedTexImage3D:it,texImage2D:Y,texImage3D:pe,pixelStorei:we,getParameter:he,updateUBOMapping:re,uniformBlockBinding:be,texStorage2D:S,texStorage3D:x,texSubImage2D:de,texSubImage3D:Ye,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ge,viewport:te,reset:He}}function J2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(S=>m.delete(S)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return A?new OffscreenCanvas(S,x):xr("canvas")}function M(S,x,Y){let pe=1,he=Ne(S);if((he.width>Y||he.height>Y)&&(pe=Y/Math.max(he.width,he.height)),pe<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let we=Math.floor(pe*he.width),ge=Math.floor(pe*he.height);u===void 0&&(u=g(we,ge));let te=x?g(we,ge):u;return te.width=we,te.height=ge,te.getContext("2d").drawImage(S,0,0,we,ge),et("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+we+"x"+ge+")."),te}else return"data"in S&&et("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),S;return S}function b(S){return S.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function C(S){i.generateMipmap(S)}function B(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,x,Y,pe,he,we=!1){if(S!==null){if(i[S]!==void 0)return i[S];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ge;pe&&(ge=e.get("EXT_texture_norm16"),ge||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=x;if(x===i.RED&&(Y===i.FLOAT&&(te=i.R32F),Y===i.HALF_FLOAT&&(te=i.R16F),Y===i.UNSIGNED_BYTE&&(te=i.R8),Y===i.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),Y===i.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),x===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.R8UI),Y===i.UNSIGNED_SHORT&&(te=i.R16UI),Y===i.UNSIGNED_INT&&(te=i.R32UI),Y===i.BYTE&&(te=i.R8I),Y===i.SHORT&&(te=i.R16I),Y===i.INT&&(te=i.R32I)),x===i.RG&&(Y===i.FLOAT&&(te=i.RG32F),Y===i.HALF_FLOAT&&(te=i.RG16F),Y===i.UNSIGNED_BYTE&&(te=i.RG8),Y===i.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),Y===i.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RG8UI),Y===i.UNSIGNED_SHORT&&(te=i.RG16UI),Y===i.UNSIGNED_INT&&(te=i.RG32UI),Y===i.BYTE&&(te=i.RG8I),Y===i.SHORT&&(te=i.RG16I),Y===i.INT&&(te=i.RG32I)),x===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Y===i.UNSIGNED_INT&&(te=i.RGB32UI),Y===i.BYTE&&(te=i.RGB8I),Y===i.SHORT&&(te=i.RGB16I),Y===i.INT&&(te=i.RGB32I)),x===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Y===i.UNSIGNED_INT&&(te=i.RGBA32UI),Y===i.BYTE&&(te=i.RGBA8I),Y===i.SHORT&&(te=i.RGBA16I),Y===i.INT&&(te=i.RGBA32I)),x===i.RGB&&(Y===i.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),Y===i.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),x===i.RGBA){let re=we?Ar:ft.getTransfer(he);Y===i.FLOAT&&(te=i.RGBA32F),Y===i.HALF_FLOAT&&(te=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(te=re===At?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),Y===i.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function p(S,x){let Y;return S?x===null||x===Dn||x===rs?Y=i.DEPTH24_STENCIL8:x===an?Y=i.DEPTH32F_STENCIL8:x===Ks&&(Y=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Dn||x===rs?Y=i.DEPTH_COMPONENT24:x===an?Y=i.DEPTH_COMPONENT32F:x===Ks&&(Y=i.DEPTH_COMPONENT16),Y}function y(S,x){return b(S)===!0||S.isFramebufferTexture&&S.minFilter!==Et&&S.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function U(S){let x=new WeakRef(S);n.get(S).__ref=x,m.add(x),_.register(S,x,x)}function T(S){let x=n.get(S).__ref;x!==void 0&&(m.delete(x),_.unregister(x))}function k(S){z(S.target)}function H(S){K(S.target)}function z(S){S.removeEventListener("dispose",k),T(S),ae(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function K(S){S.removeEventListener("dispose",H),T(S),ue(S)}function Z(){for(let S of m){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?K(x):z(x))}m.clear(),d.clear()}function ae(S){let x=n.get(S);if(x.__webglInit===void 0)return;let Y=S.source,pe=f.get(Y);if(pe){let he=pe[x.__cacheKey];he.usedTimes--,he.usedTimes===0&&q(S),Object.keys(pe).length===0&&f.delete(Y)}n.remove(S)}function q(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let Y=S.source,pe=f.get(Y);delete pe[x.__cacheKey],a.memory.textures--}function ue(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let Y=S.depthTexture;if(Y&&Y.renderTarget===S&&z(Y),S.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(x.__webglFramebuffer[he]))for(let we=0;we<x.__webglFramebuffer[he].length;we++)i.deleteFramebuffer(x.__webglFramebuffer[he][we]);else i.deleteFramebuffer(x.__webglFramebuffer[he]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[he])}else{if(Array.isArray(x.__webglFramebuffer))for(let he=0;he<x.__webglFramebuffer.length;he++)i.deleteFramebuffer(x.__webglFramebuffer[he]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let he=0;he<x.__webglColorRenderbuffer.length;he++)x.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[he]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let pe=S.textures;for(let he=0,we=pe.length;he<we;he++){let ge=n.get(pe[he]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(pe[he])}n.remove(S)}let se=0;function fe(){se=0}function Se(){return se}function Fe(S){se=S}function je(){let S=se;return S>=s.maxTextures&&et("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,S}function ee(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function Ie(S,x){let Y=n.get(S);if(S.isVideoTexture&&Ye(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&Y.__version!==S.version){let pe=S.image;if(pe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,S,x);return}}else S.isExternalTexture&&(Y.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+x)}function R(S,x){let Y=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&Y.__version!==S.version){W(Y,S,x);return}else S.isExternalTexture&&(Y.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+x)}function D(S,x){let Y=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&Y.__version!==S.version){W(Y,S,x);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+x)}function P(S,x){let Y=n.get(S);if(S.version>0&&Y.__version!==S.version){$(Y,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+x)}let G={[qi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Q={[Et]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[sd]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},N={[ld]:i.NEVER,[Zc]:i.ALWAYS,[cd]:i.LESS,[Xc]:i.LEQUAL,[hd]:i.EQUAL,[qc]:i.GEQUAL,[ud]:i.GREATER,[dd]:i.NOTEQUAL};function oe(S,x){let Y=x.magFilter,pe=x.minFilter;if(x.type===an&&x.format!==Vn&&x.format!==qn&&e.has("OES_texture_float_linear")===!1&&((Y!==Et||pe!==Et&&pe!==Do)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Et,pe=pe!==Et&&pe!==nn&&x.mipmaps.length>0?Do:Et),i.texParameteri(S,i.TEXTURE_WRAP_S,G[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,G[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,G[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Q[Y]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Q[pe]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,N[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Et||x.minFilter!==Gc&&x.minFilter!==ss||x.type===an&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(S,x){let Y=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",k),U(x));let pe=x.source,he=f.get(pe);he===void 0&&(he={},f.set(pe,he));let we=ee(x);if(we!==S.__cacheKey){he[we]===void 0&&(he[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),he[we].usedTimes++;let ge=he[S.__cacheKey];ge!==void 0&&(he[S.__cacheKey].usedTimes--,ge.usedTimes===0&&q(x)),S.__cacheKey=we,S.__webglTexture=he[we].texture}return Y}function I(S,x,Y){return Math.floor(Math.floor(S/Y)/x)}function V(S,x,Y,pe){let we=S.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,Y,pe,x.data);else{we.sort((He,L)=>He.start-L.start);let ge=0;for(let He=1;He<we.length;He++){let L=we[ge],le=we[He],Ae=L.start+L.count,Ce=I(le.start,x.width,4),De=I(L.start,x.width,4);le.start<=Ae+1&&Ce===De&&I(le.start+le.count-1,x.width,4)===Ce?L.count=Math.max(L.count,le.start+le.count-L.start):(++ge,we[ge]=le)}we.length=ge+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let He=0,L=we.length;He<L;He++){let le=we[He],Ae=Math.floor(le.start/4),Ce=Math.ceil(le.count/4),De=Ae%x.width,Pe=Math.floor(Ae/x.width),$e=Ce,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,De,Pe,$e,xe,Y,pe,x.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function W(S,x,Y){let pe=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(pe=i.TEXTURE_3D);let he=ne(S,x),we=x.source;t.bindTexture(pe,S.__webglTexture,i.TEXTURE0+Y);let ge=n.get(we);if(we.version!==ge.__version||he===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let xe=ft.getPrimaries(ft.workingColorSpace),at=x.colorSpace===gi?null:ft.getPrimaries(x.colorSpace),Ke=x.colorSpace===gi||xe===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let re=M(x.image,!1,s.maxTextureSize);re=Me(x,re);let be=r.convert(x.format,x.colorSpace),He=r.convert(x.type),L=w(x.internalFormat,be,He,x.normalized,x.colorSpace,x.isVideoTexture);oe(pe,x);let le,Ae=x.mipmaps,Ce=x.isVideoTexture!==!0,De=ge.__version===void 0||he===!0,Pe=we.dataReady,$e=y(x,re);if(x.isDepthTexture)L=p(x.format===qn,x.type),De&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,L,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,L,re.width,re.height,0,be,He,null));else if(x.isDataTexture)if(Ae.length>0){Ce&&De&&t.texStorage2D(i.TEXTURE_2D,$e,L,Ae[0].width,Ae[0].height);for(let xe=0,at=Ae.length;xe<at;xe++)le=Ae[xe],Ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,be,He,le.data):t.texImage2D(i.TEXTURE_2D,xe,L,le.width,le.height,0,be,He,le.data);x.generateMipmaps=!1}else Ce?(De&&t.texStorage2D(i.TEXTURE_2D,$e,L,re.width,re.height),Pe&&V(x,re,be,He)):t.texImage2D(i.TEXTURE_2D,0,L,re.width,re.height,0,be,He,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ce&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,L,Ae[0].width,Ae[0].height,re.depth);for(let xe=0,at=Ae.length;xe<at;xe++)if(le=Ae[xe],x.format!==Pn)if(be!==null)if(Ce){if(Pe)if(x.layerUpdates.size>0){let Ke=rh(le.width,le.height,x.format,x.type);for(let Ue of x.layerUpdates){let ot=le.data.subarray(Ue*Ke/le.data.BYTES_PER_ELEMENT,(Ue+1)*Ke/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ue,le.width,le.height,1,be,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,re.depth,be,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,L,le.width,le.height,re.depth,0,le.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,re.depth,be,He,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,L,le.width,le.height,re.depth,0,be,He,le.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Ce&&De&&t.texStorage2D(i.TEXTURE_2D,$e,L,Ae[0].width,Ae[0].height);for(let xe=0,at=Ae.length;xe<at;xe++)le=Ae[xe],x.format!==Pn?be!==null?Ce?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,be,le.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,L,le.width,le.height,0,le.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,be,He,le.data):t.texImage2D(i.TEXTURE_2D,xe,L,le.width,le.height,0,be,He,le.data)}else if(x.isDataArrayTexture)if(Ce){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,L,re.width,re.height,re.depth),Pe)if(x.layerUpdates.size>0){let xe=rh(re.width,re.height,x.format,x.type);for(let at of x.layerUpdates){let Ke=re.data.subarray(at*xe/re.data.BYTES_PER_ELEMENT,(at+1)*xe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,re.width,re.height,1,be,He,Ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,be,He,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,re.width,re.height,re.depth,0,be,He,re.data);else if(x.isData3DTexture)Ce?(De&&t.texStorage3D(i.TEXTURE_3D,$e,L,re.width,re.height,re.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,be,He,re.data)):t.texImage3D(i.TEXTURE_3D,0,L,re.width,re.height,re.depth,0,be,He,re.data);else if(x.isFramebufferTexture){if(De)if(Ce)t.texStorage2D(i.TEXTURE_2D,$e,L,re.width,re.height);else{let xe=re.width,at=re.height;for(let Ke=0;Ke<$e;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,L,xe,at,0,be,He,null),xe>>=1,at>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==xe){xe.appendChild(re),d.add(x),xe.onpaint=ot=>{let Dt=ot.changedElements;for(let Sn of d)Dt.includes(Sn.image)&&(Sn.needsUpdate=!0)},xe.requestPaint();return}let at;try{at=xe.getElementImageDefaultSize(re)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;xe.requestPaint();return}let Ke=Math.ceil(at.width),Ue=Math.ceil(at.height);if(Ke===0||Ue===0)return;(De||S.__width!==Ke||S.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ke,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=Ke,S.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ke,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ce&&De){let xe=Ne(Ae[0]);t.texStorage2D(i.TEXTURE_2D,$e,L,xe.width,xe.height)}for(let xe=0,at=Ae.length;xe<at;xe++)le=Ae[xe],Ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,be,He,le):t.texImage2D(i.TEXTURE_2D,xe,L,be,He,le);x.generateMipmaps=!1}else if(Ce){if(De){let xe=Ne(re);t.texStorage2D(i.TEXTURE_2D,$e,L,xe.width,xe.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,He,re)}else t.texImage2D(i.TEXTURE_2D,0,L,be,He,re);b(x)&&x.mipmapsAutoUpdate===!0&&C(pe),ge.__version=we.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function $(S,x,Y){if(x.image.length!==6)return;let pe=ne(S,x),he=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+Y);let we=n.get(he);if(he.version!==we.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let ge=ft.getPrimaries(ft.workingColorSpace),te=x.colorSpace===gi?null:ft.getPrimaries(x.colorSpace),re=x.colorSpace===gi||ge===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let be=x.isCompressedTexture||x.image[0].isCompressedTexture,He=x.image[0]&&x.image[0].isDataTexture,L=[];for(let Ue=0;Ue<6;Ue++)!be&&!He?L[Ue]=M(x.image[Ue],!0,s.maxCubemapSize):L[Ue]=He?x.image[Ue].image:x.image[Ue],L[Ue]=Me(x,L[Ue]);let le=L[0],Ae=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type),De=w(x.internalFormat,Ae,Ce,x.normalized,x.colorSpace),Pe=x.isVideoTexture!==!0,$e=we.__version===void 0||pe===!0,xe=he.dataReady,at=y(x,le);oe(i.TEXTURE_CUBE_MAP,x);let Ke;if(x.isDepthTexture){if(De=p(x.format===qn,x.type),$e)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,le.width,le.height,0,Ae,Ce,null)}else if(be){Pe&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,De,le.width,le.height);for(let Ue=0;Ue<6;Ue++){Ke=L[Ue].mipmaps;for(let ot=0;ot<Ke.length;ot++){let Dt=Ke[ot];x.format!==Pn?Ae!==null?Pe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,Dt.width,Dt.height,Ae,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,De,Dt.width,Dt.height,0,Dt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,Dt.width,Dt.height,Ae,Ce,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,De,Dt.width,Dt.height,0,Ae,Ce,Dt.data)}}}else{if(Ke=x.mipmaps,Pe&&$e){Ke.length>0&&at++;let Ue=Ne(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(He){Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,L[Ue].width,L[Ue].height,Ae,Ce,L[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,L[Ue].width,L[Ue].height,0,Ae,Ce,L[Ue].data);for(let ot=0;ot<Ke.length;ot++){let Sn=Ke[ot].image[Ue].image;Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,Sn.width,Sn.height,Ae,Ce,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,De,Sn.width,Sn.height,0,Ae,Ce,Sn.data)}}else{Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Ae,Ce,L[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,Ae,Ce,L[Ue]);for(let ot=0;ot<Ke.length;ot++){let Dt=Ke[ot];Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,Ae,Ce,Dt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,De,Ae,Ce,Dt.image[Ue])}}}b(x)&&x.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),we.__version=he.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function J(S,x,Y,pe,he,we){let ge=r.convert(Y.format,Y.colorSpace),te=r.convert(Y.type),re=w(Y.internalFormat,ge,te,Y.normalized,Y.colorSpace),be=n.get(x),He=n.get(Y);if(He.__renderTarget=x,!be.__hasExternalTextures){let L=Math.max(1,x.width>>we),le=Math.max(1,x.height>>we);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,we,re,L,le,x.depth,0,ge,te,null):t.texImage2D(he,we,re,L,le,0,ge,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,he,He.__webglTexture,0,it(x)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,he,He.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(S,x,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let pe=x.depthTexture,he=pe&&pe.isDepthTexture?pe.type:null,we=p(x.stencilBuffer,he),ge=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(x),we,x.width,x.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(x),we,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,we,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,S)}else{let pe=x.textures;for(let he=0;he<pe.length;he++){let we=pe[he],ge=r.convert(we.format,we.colorSpace),te=r.convert(we.type),re=w(we.internalFormat,ge,te,we.normalized,we.colorSpace);de(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(x),re,x.width,x.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(S,x,Y){let pe=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(x.depthTexture);he.__renderTarget=x;let we=pe?x.depthTexture.image[0]:x.depthTexture.image;(!he.__webglTexture||we.width!==x.width||we.height!==x.height)&&(we.width=x.width,we.height=x.height,x.depthTexture.needsUpdate=!0),pe?P(x.depthTexture,0):Ie(x.depthTexture,0);let ge=he.__webglTexture,te=it(x),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,be=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Vn)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,re,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,re,ge,0);else if(x.depthTexture.format===qn)de(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,re,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(S){let x=n.get(S),Y=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let pe=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),pe){let he=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,pe.removeEventListener("dispose",he)};pe.addEventListener("dispose",he),x.__depthDisposeCallback=he}x.__boundDepthTexture=pe}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)me(x.__webglFramebuffer[pe],S,pe);else S.texture.mipmaps.length>0?me(x.__webglFramebuffer[0],S,0):me(x.__webglFramebuffer,S,0);else if(Y){x.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[pe]),x.__webglDepthbuffer[pe]===void 0)x.__webglDepthbuffer[pe]=i.createRenderbuffer(),ce(x.__webglDepthbuffer[pe],S,!1);else{let he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=x.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ce(x.__webglDepthbuffer,S,!1);else{let he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(S,x,Y){let pe=n.get(S);x!==void 0&&J(pe.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Qe(S)}function ve(S){let x=S.texture,Y=n.get(S),pe=n.get(x);S.addEventListener("dispose",H),U(S);let he=S.textures,we=S.isWebGLCubeRenderTarget===!0,ge=he.length>1;if(ge||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=x.version,a.memory.textures++),we){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(x.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let re=0;re<x.mipmaps.length;re++)Y.__webglFramebuffer[te][re]=i.createFramebuffer()}else Y.__webglFramebuffer[te]=i.createFramebuffer()}else{if(x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<x.mipmaps.length;te++)Y.__webglFramebuffer[te]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ge)for(let te=0,re=he.length;te<re;te++){let be=n.get(he[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&de(S)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<he.length;te++){let re=he[te];Y.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);let be=r.convert(re.format,re.colorSpace),He=r.convert(re.type),L=w(re.internalFormat,be,He,re.normalized,re.colorSpace,S.isXRRenderTarget===!0),le=it(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,L,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(Y.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),oe(i.TEXTURE_CUBE_MAP,x);for(let te=0;te<6;te++)if(x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)J(Y.__webglFramebuffer[te][re],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else J(Y.__webglFramebuffer[te],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(x)?C(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,re=he.length;te<re;te++){let be=he[te],He=n.get(be),L=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(L=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,He.__webglTexture),oe(L,be),J(Y.__webglFramebuffer,S,be,i.COLOR_ATTACHMENT0+te,L,0),b(be)&&C(L)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,pe.__webglTexture),oe(te,x),x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)J(Y.__webglFramebuffer[re],S,x,i.COLOR_ATTACHMENT0,te,re);else J(Y.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,te,0);b(x)?C(te):x.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Qe(S)}function E(S){let x=S.textures;for(let Y=0,pe=x.length;Y<pe;Y++){let he=x[Y];if(b(he)&&he.mipmapsAutoUpdate===!0){let we=B(S),ge=n.get(he).__webglTexture;t.bindTexture(we,ge),C(we),t.unbindTexture()}}}let Ge=[];function Ee(S){if(S.samples>0){if(de(S)===!1){let x=S.textures,Y=S.width,pe=S.height,he=i.COLOR_BUFFER_BIT,we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(S),te=x.length>1;if(te)for(let be=0;be<x.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let be=0;be<x.length;be++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let He=n.get(x[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,he,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+be),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Ge.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<x.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,ge.__webglColorRenderbuffer[be]);let He=n.get(x[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(S){return Math.min(s.maxSamples,S.samples)}function de(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ye(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Me(S,x){let Y=S.colorSpace,pe=S.format,he=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||Y!==gr&&Y!==gi&&(ft.getTransfer(Y)===At?(pe!==Pn||he!==on)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",Y)),x}function Ne(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=fe,this.getTextureUnits=Se,this.setTextureUnits=Fe,this.setTexture2D=Ie,this.setTexture2DArray=R,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=ke,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=J,this.useMultisampledRTT=de,this.dispose=Z}function W2(i,e){function t(n,s=gi){let r,a=ft.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Pn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===jr||n===$r||n===ea||n===ta)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Qo||n===Go||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Jo||n===Wo||n===Ko||n===Yo||n===na||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Jo)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Zo||n===jo||n===$o||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===ia||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:K2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",A=new mh,g={},M=t.getContextAttributes(),b=null,C=null,B=[],w=[],p=new ye,y=null,U=null,T=new qt;T.viewport=new Mt;let k=new qt;k.viewport=new Mt;let H=[T,k],z=new Ro,K=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ie=B[ee];return Ie===void 0&&(Ie=new Us,B[ee]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ie=B[ee];return Ie===void 0&&(Ie=new Us,B[ee]=Ie),Ie.getGripSpace()},this.getHand=function(ee){let Ie=B[ee];return Ie===void 0&&(Ie=new Us,B[ee]=Ie),Ie.getHandSpace()};function ae(ee){let Ie=w.indexOf(ee.inputSource);if(Ie===-1)return;let R=B[Ie];R!==void 0&&(R.update(ee.inputSource,ee.frame,c||a),R.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ue);for(let ee=0;ee<B.length;ee++){let Ie=w[ee];Ie!==null&&(w[ee]=null,B[ee].disconnect(Ie))}K=null,Z=null,A.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,C=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),U!==null){let ee=U.camera;ee.fov=U.fov,ee.zoom=U.zoom,ee.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,D=null,P=null;M.depth&&(P=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,R=M.stencil?qn:Vn,D=M.stencil?rs:Dn);let G={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(G),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),C=new mn(u.textureWidth,u.textureHeight,{format:Pn,type:on,depthTexture:new fi(u.textureWidth,u.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let R={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,R),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new mn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ue(ee){for(let Ie=0;Ie<ee.removed.length;Ie++){let R=ee.removed[Ie],D=w.indexOf(R);D>=0&&(w[D]=null,B[D].disconnect(R))}for(let Ie=0;Ie<ee.added.length;Ie++){let R=ee.added[Ie],D=w.indexOf(R);if(D===-1){for(let G=0;G<B.length;G++)if(G>=w.length){w.push(R),D=G;break}else if(w[G]===null){w[G]=R,D=G;break}if(D===-1)break}let P=B[D];P&&P.connect(R)}}function se(ee,Ie){Ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Ie=ee.near,R=ee.far;A.texture!==null&&(A.depthNear>0&&(Ie=A.depthNear),A.depthFar>0&&(R=A.depthFar)),z.near=k.near=T.near=Ie,z.far=k.far=T.far=R,(K!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,Z=z.far),z.layers.mask=ee.layers.mask|6,T.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let D=ee.parent,P=z.cameras;se(z,D);for(let G=0;G<P.length;G++)se(P[G],D);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),U===null&&ee.isPerspectiveCamera&&(U={camera:ee,fov:ee.fov,zoom:ee.zoom}),fe(ee,z,D)};function fe(ee,Ie,R){R===null?ee.matrix.copy(Ie.matrixWorld):(ee.matrix.copy(R.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ie.projectionMatrix),ee.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=io*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(z)},this.getCameraTexture=function(ee){return g[ee]};let Se=null;function Fe(ee,Ie){if(h=Ie.getViewerPose(c||a),m=Ie,h!==null){let R=h.views;f!==null&&(e.setRenderTargetFramebuffer(C,f.framebuffer),e.setRenderTarget(C));let D=!1;R.length!==z.cameras.length&&(z.cameras.length=0,D=!0);for(let N=0;N<R.length;N++){let oe=R[N],ne=null;if(f!==null)ne=f.getViewport(oe);else{let V=d.getViewSubImage(u,oe);ne=V.viewport,N===0&&(e.setRenderTargetTextures(C,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(C))}let I=H[N];I===void 0&&(I=new qt,I.layers.enable(N),I.viewport=new Mt,H[N]=I),I.matrix.fromArray(oe.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(oe.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(ne.x,ne.y,ne.width,ne.height),N===0&&(z.matrix.copy(I.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),D===!0&&z.cameras.push(I)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let N=d.getDepthInformation(R[0]);N&&N.isValid&&N.texture&&A.init(N,s.renderState)}if(P&&P.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let N=0;N<R.length;N++){let oe=R[N].camera;if(oe){let ne=g[oe];ne||(ne=new Tr,g[oe]=ne);let I=d.getCameraImage(oe);ne.sourceTexture=I}}}}for(let R=0;R<B.length;R++){let D=w[R],P=B[R];D!==null&&P!==void 0&&P.update(D,Ie,c||a)}Se&&Se(ee,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),m=null}let je=new Kd;je.setAnimationLoop(Fe),this.setAnimationLoop=function(ee){Se=ee},this.dispose=function(){}}},X2=new xt,sf=new st;sf.set(-1,0,0,0,1,0,0,0,1);function q2(i,e){function t(A,g){A.matrixAutoUpdate===!0&&A.updateMatrix(),g.value.copy(A.matrix)}function n(A,g){g.color.getRGB(A.fogColor.value,nh(i)),g.isFog?(A.fogNear.value=g.near,A.fogFar.value=g.far):g.isFogExp2&&(A.fogDensity.value=g.density)}function s(A,g,M,b,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(A,g):g.isMeshLambertMaterial?(r(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(A,g),d(A,g)):g.isMeshPhongMaterial?(r(A,g),h(A,g),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(A,g),u(A,g),g.isMeshPhysicalMaterial&&f(A,g,C)):g.isMeshMatcapMaterial?(r(A,g),m(A,g)):g.isMeshDepthMaterial?r(A,g):g.isMeshDistanceMaterial?(r(A,g),_(A,g)):g.isMeshNormalMaterial?r(A,g):g.isLineBasicMaterial?(a(A,g),g.isLineDashedMaterial&&o(A,g)):g.isPointsMaterial?l(A,g,M,b):g.isSpriteMaterial?c(A,g):g.isShadowMaterial?(A.color.value.copy(g.color),A.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(A,g){A.opacity.value=g.opacity,g.color&&A.diffuse.value.copy(g.color),g.emissive&&A.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.bumpMap&&(A.bumpMap.value=g.bumpMap,t(g.bumpMap,A.bumpMapTransform),A.bumpScale.value=g.bumpScale,g.side===rn&&(A.bumpScale.value*=-1)),g.normalMap&&(A.normalMap.value=g.normalMap,t(g.normalMap,A.normalMapTransform),A.normalScale.value.copy(g.normalScale),g.side===rn&&A.normalScale.value.negate()),g.displacementMap&&(A.displacementMap.value=g.displacementMap,t(g.displacementMap,A.displacementMapTransform),A.displacementScale.value=g.displacementScale,A.displacementBias.value=g.displacementBias),g.emissiveMap&&(A.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,A.emissiveMapTransform)),g.specularMap&&(A.specularMap.value=g.specularMap,t(g.specularMap,A.specularMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest);let M=e.get(g),b=M.envMap,C=M.envMapRotation;b&&(A.envMap.value=b,A.envMapRotation.value.setFromMatrix4(X2.makeRotationFromEuler(C)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(sf),A.reflectivity.value=g.reflectivity,A.ior.value=g.ior,A.refractionRatio.value=g.refractionRatio),g.lightMap&&(A.lightMap.value=g.lightMap,A.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,A.lightMapTransform)),g.aoMap&&(A.aoMap.value=g.aoMap,A.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,A.aoMapTransform))}function a(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform))}function o(A,g){A.dashSize.value=g.dashSize,A.totalSize.value=g.dashSize+g.gapSize,A.scale.value=g.scale}function l(A,g,M,b){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.size.value=g.size*M,A.scale.value=b*.5,g.map&&(A.map.value=g.map,t(g.map,A.uvTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function c(A,g){A.diffuse.value.copy(g.color),A.opacity.value=g.opacity,A.rotation.value=g.rotation,g.map&&(A.map.value=g.map,t(g.map,A.mapTransform)),g.alphaMap&&(A.alphaMap.value=g.alphaMap,t(g.alphaMap,A.alphaMapTransform)),g.alphaTest>0&&(A.alphaTest.value=g.alphaTest)}function h(A,g){A.specular.value.copy(g.specular),A.shininess.value=Math.max(g.shininess,1e-4)}function d(A,g){g.gradientMap&&(A.gradientMap.value=g.gradientMap)}function u(A,g){A.metalness.value=g.metalness,g.metalnessMap&&(A.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,A.metalnessMapTransform)),A.roughness.value=g.roughness,g.roughnessMap&&(A.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,A.roughnessMapTransform)),g.envMap&&(A.envMapIntensity.value=g.envMapIntensity)}function f(A,g,M){A.ior.value=g.ior,g.diffuseRoughness>0&&(A.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),g.sheen>0&&(A.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),A.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(A.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,A.sheenColorMapTransform)),g.sheenRoughnessMap&&(A.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,A.sheenRoughnessMapTransform))),g.clearcoat>0&&(A.clearcoat.value=g.clearcoat,A.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(A.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,A.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(A.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&A.clearcoatNormalScale.value.negate())),g.dispersion>0&&(A.dispersion.value=g.dispersion),g.retroreflectivity>0&&(A.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(A.iridescence.value=g.iridescence,A.iridescenceIOR.value=g.iridescenceIOR,A.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(A.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,A.iridescenceMapTransform)),g.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),g.transmission>0&&(A.transmission.value=g.transmission,A.transmissionSamplerMap.value=M.texture,A.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(A.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,A.transmissionMapTransform)),A.thickness.value=g.thickness,g.thicknessMap&&(A.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=g.attenuationDistance,A.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(A.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(A.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=g.specularIntensity,A.specularColor.value.copy(g.specularColor),g.specularColorMap&&(A.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,A.specularColorMapTransform)),g.specularIntensityMap&&(A.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,g){g.matcap&&(A.matcap.value=g.matcap)}function _(A,g){let M=e.get(g).light;A.referencePosition.value.setFromMatrixPosition(M.matrixWorld),A.nearDistance.value=M.shadow.camera.near,A.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z2(i,e,t,n){let s={},r={};function a(M,b){let C=b.program;n.uniformBlockBinding(M,C,s[M.id])}function o(M,b){let C=s[M.id];C===void 0&&(m(M),C=l(M),s[M.id]=C,M.addEventListener("dispose",A));let B=b.program;n.updateUBOMapping(M,B);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let b=i.createBuffer(),C=M.__size,B=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,B),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],C=M.uniforms,B=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,p=C.length;w<p;w++){let y=C[w];if(Array.isArray(y))for(let U=0,T=y.length;U<T;U++)h(y[U],w,U,B);else h(y,w,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,C,B){if(u(M,b,C,B)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let y=0;for(let U=0;U<p.length;U++){let T=p[U],k=_(T,!0);d(T,M.__data,y),y+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,b,C){typeof M=="number"||typeof M=="boolean"?b[C]=M:M.isMatrix3?(b[C]=M.elements[0],b[C+1]=M.elements[1],b[C+2]=M.elements[2],b[C+3]=0,b[C+4]=M.elements[3],b[C+5]=M.elements[4],b[C+6]=M.elements[5],b[C+7]=0,b[C+8]=M.elements[6],b[C+9]=M.elements[7],b[C+10]=M.elements[8],b[C+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-C),C):M.toArray(b,C)}function u(M,b,C,B){let w=M.value,p=b+"_"+C;if(Array.isArray(w)){B[p]===void 0&&(B[p]=[]);let y=B[p],U=!1;for(let T=0;T<w.length;T++)f(w[T],y,T)===!0&&(U=!0);return U}return f(w,B,p)}function f(M,b,C){if(b[C]===void 0)return typeof M=="number"||typeof M=="boolean"?b[C]=M:ArrayBuffer.isView(M)?b[C]=M.slice():b[C]=M.clone(),!0;{let B=b[C];if(typeof M=="number"||typeof M=="boolean"){if(B!==M)return b[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(B.equals(M)===!1)return B.copy(M),!0}}return!1}function m(M){let b=M.uniforms,C=0,B=16;for(let p=0,y=b.length;p<y;p++){let U=Array.isArray(b[p])?b[p]:[b[p]];for(let T=0,k=U.length;T<k;T++){let H=U[T],z=Array.isArray(H.value)?H.value:[H.value],K=Array.isArray(b[p])||Array.isArray(H.value),Z=C;for(let q=0,ue=z.length;q<ue;q++){let se=z[q],fe=_(se,K),Se=C%B,Fe=Se%fe.boundary,je=Se+Fe;C+=Fe,je!==0&&B-je<fe.storage&&(C+=B-je),q===0&&(Z=C),C+=fe.storage}let ae=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ae((C-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let w=C%B;return w>0&&(C+=B-w),M.__size=C,M.__cache={},this}function _(M,b){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=16,C.storage=48):M.isMatrix4?(C.boundary=16,C.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function A(M){let b=M.target;b.removeEventListener("dispose",A),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var j2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function $2(){return Zn===null&&(Zn=new Cr(j2,16,16,Ui,Ln),Zn.name="DFG_LUT",Zn.minFilter=nn,Zn.magFilter=nn,Zn.wrapS=Gn,Zn.wrapT=Gn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Cl=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,A=new Set([ko,Oo,No]),g=new Set([on,Dn,Ks,rs,Po,Uo]),M=new Uint32Array(4),b=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},B=null,w=null,p=[],y=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1,H=null,z=null,K=null,Z=null;this._outputColorSpace=tn;let ae=0,q=0,ue=null,se=-1,fe=null,Se=new Mt,Fe=new Mt,je=null,ee=new rt(0),Ie=0,R=t.width,D=t.height,P=1,G=null,Q=null,N=new Mt(0,0,R,D),oe=new Mt(0,0,R,D),ne=!1,I=new Ei,V=new oo,W=!1,$=!1,J=new xt,ce=new F,me=new Mt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function ve(){return ue===null?P:1}let E=n;function Ge(v,O){return t.getContext(v,O)}let Ee,it,de,Ye,Me,Ne,S,x,Y,pe,he,we,ge,te,re,be,He,L,le,Ae,Ce,De,Pe;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),E===null){let O="webgl2";if(E=Ge(O,v),E===null)throw Ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(v){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Ze("WebGLRenderer: "+v.message),v}function $e(){Ee=new hg(E),Ee.init(),Ce=new W2(E,Ee),it=new $m(E,Ee,e,Ce),de=new V2(E,Ee),it.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),z=E.createFramebuffer(),K=E.createFramebuffer(),Z=E.createFramebuffer(),Ye=new fg(E),Me=new R2,Ne=new J2(E,Ee,de,Me,it,Ce,Ye),S=new cg(T),x=new d0(E),De=new Zm(E,x),Y=new ug(E,x,Ye,De),pe=new mg(E,Y,x,De,Ye),L=new pg(E,it,Ne),re=new eg(Me),he=new B2(T,S,Ee,it,De,re),we=new q2(T,Me),ge=new D2,te=new O2(Ee),He=new qm(T,S,de,pe,m,l),be=new H2(T,pe,it),Pe=new Z2(E,Ye,it,de),le=new jm(E,Ee,Ye),Ae=new dg(E,Ee,Ye),Ye.programs=he.programs,T.capabilities=it,T.extensions=Ee,T.properties=Me,T.renderLists=ge,T.shadowMap=be,T.state=de,T.info=Ye}_!==on&&(U=new Ag(_,t.width,t.height,o,s,r));let xe=new gh(T,E);this.xr=xe,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let v=Ee.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ee.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(v){v===void 0||v===P||(P=v,this.setSize(R,D,!1))},this.getSize=function(v){return v.set(R,D)},this.setSize=function(v,O,ie=!0){if(xe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}R=v,D=O,t.width=Math.floor(v*P),t.height=Math.floor(O*P),ie===!0&&(t.style.width=v+"px",t.style.height=O+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,O)},this.getDrawingBufferSize=function(v){return v.set(R*P,D*P).floor()},this.setDrawingBufferSize=function(v,O,ie){R=v,D=O,P=ie,t.width=Math.floor(v*ie),t.height=Math.floor(O*ie),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,v,O)},this.setEffects=function(v){if(_===on){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let O=0;O<v.length;O++)if(v[O].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Se)},this.getViewport=function(v){return v.copy(N)},this.setViewport=function(v,O,ie,X){v.isVector4?N.set(v.x,v.y,v.z,v.w):N.set(v,O,ie,X),de.viewport(Se.copy(N).multiplyScalar(ve()).round())},this.getScissor=function(v){return v.copy(oe)},this.setScissor=function(v,O,ie,X){v.isVector4?oe.set(v.x,v.y,v.z,v.w):oe.set(v,O,ie,X),de.scissor(Fe.copy(oe).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){de.setScissorTest(ne=v)},this.setOpaqueSort=function(v){G=v},this.setTransparentSort=function(v){Q=v},this.getClearColor=function(v){return v.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(v=!0,O=!0,ie=!0){let X=0;if(v){let j=!1;if(ue!==null){let Te=ue.texture.format;j=A.has(Te)}if(j){let Te=ue.texture.type,Ve=g.has(Te),Be=He.getClearColor(),ze=He.getClearAlpha(),Xe=Be.r,tt=Be.g,dt=Be.b;Ve?(M[0]=Xe,M[1]=tt,M[2]=dt,M[3]=ze,E.clearBufferuiv(E.COLOR,0,M)):(b[0]=Xe,b[1]=tt,b[2]=dt,b[3]=ze,E.clearBufferiv(E.COLOR,0,b))}else X|=E.COLOR_BUFFER_BIT}O&&(X|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(X|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&E.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),U!==null&&U.dispose(),He.dispose(),ge.dispose(),te.dispose(),Ne.dispose(),Me.dispose(),S.dispose(),pe.dispose(),Y.dispose(),De.dispose(),Pe.dispose(),he.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Gh),xe.removeEventListener("sessionend",Hh),Gi.stop()};function at(v){v.preventDefault(),$c("WebGLRenderer: Context Lost."),k=!0}function Ke(){$c("WebGLRenderer: Context Restored."),k=!1;let v=Ye.autoReset,O=be.enabled,ie=be.autoUpdate,X=be.needsUpdate,j=be.type;$e(),Ye.autoReset=v,be.enabled=O,be.autoUpdate=ie,be.needsUpdate=X,be.type=j}function Ue(v){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ot(v){let O=v.target;O.removeEventListener("dispose",ot),Dt(O)}function Dt(v){Sn(v),Me.remove(v)}function Sn(v){let O=Me.get(v).programs;O!==void 0&&(O.forEach(function(ie){he.releaseProgram(ie)}),(v.isShaderMaterial||v.isNodeMaterial)&&he.releaseShaderCache(v))}this.renderBufferDirect=function(v,O,ie,X,j,Te){O===null&&(O=Qe);let Ve=j.isMesh&&j.matrixWorld.determinantAffine()<0,Be=Vf(v,O,ie,X,j);de.setMaterial(X,Ve);let ze=ie.index,Xe=1;if(X.wireframe===!0){if(ze=Y.getWireframeAttribute(ie),ze===void 0)return;Xe=2}let tt=ie.drawRange,dt=ie.attributes.position,We=tt.start*Xe,ht=(tt.start+tt.count)*Xe;Te!==null&&(We=Math.max(We,Te.start*Xe),ht=Math.min(ht,(Te.start+Te.count)*Xe)),ze!==null?(We=Math.max(We,0),ht=Math.min(ht,ze.count)):dt!=null&&(We=Math.max(We,0),ht=Math.min(ht,dt.count));let Tt=ht-We;if(Tt<0||Tt===1/0)return;De.setup(j,X,Be,ie,ze);let Ct,vt=le;if(ze!==null&&(Ct=x.get(ze),vt=Ae,vt.setIndex(Ct)),j.isMesh)X.wireframe===!0?(de.setLineWidth(X.wireframeLinewidth*ve()),vt.setMode(E.LINES)):vt.setMode(E.TRIANGLES);else if(j.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),de.setLineWidth(Wt*ve()),j.isLineSegments?vt.setMode(E.LINES):j.isLineLoop?vt.setMode(E.LINE_LOOP):vt.setMode(E.LINE_STRIP)}else j.isPoints?vt.setMode(E.POINTS):j.isSprite&&vt.setMode(E.TRIANGLES);if(j.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Wt=j._multiDrawStarts,Je=j._multiDrawCounts,en=j._multiDrawCount,gt=ze?x.get(ze).bytesPerElement:1,Hi=Me.get(X).currentProgram.getUniforms();for(let Kt=0;Kt<en;Kt++)Hi.setValue(E,"_gl_DrawID",Kt),vt.render(Wt[Kt]/gt,Je[Kt])}else if(j.isInstancedMesh)vt.renderInstances(We,Tt,j.count);else if(ie.isInstancedBufferGeometry){let Wt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Je=Math.min(ie.instanceCount,Wt);vt.renderInstances(We,Tt,Je)}else vt.render(We,Tt)};function Qh(v,O,ie,X){H!==null&&v.isNodeMaterial&&H.setObject(X,v),W===!0&&re.setState(v,ie,!1),v.transparent===!0&&v.side===Yn&&v.forceSinglePass===!1?(v.side=rn,v.needsUpdate=!0,rr(v,O,X),v.side=Li,v.needsUpdate=!0,rr(v,O,X),v.side=Yn):rr(v,O,X)}this.compile=function(v,O,ie=null){ie===null&&(ie=v),H!==null&&H.renderStart(v,O,ie),w=te.get(ie),w.init(O),y.push(w),ie.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),v!==ie&&v.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),$=this.localClippingEnabled,W=re.init(this.clippingPlanes,$),W===!0&&re.setGlobalState(this.clippingPlanes,O),H!==null&&be.render(w.state.shadowsArray,ie,O);let X=new Set;return v.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Te=j.material;if(Te)if(Array.isArray(Te))for(let Ve=0;Ve<Te.length;Ve++){let Be=Te[Ve];Qh(Be,ie,O,j),X.add(Be)}else Qh(Te,ie,O,j),X.add(Te)}),w=y.pop(),H!==null&&H.renderEnd(),X},this.compileAsync=function(v,O,ie=null){let X=this.compile(v,O,ie);return new Promise(j=>{function Te(){if(X.forEach(function(Ve){let ze=Me.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&X.delete(Ve)}),X.size===0){j(v);return}setTimeout(Te,10)}Ee.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let zl=null;function Gf(v){zl&&zl(v)}function Gh(){Gi.stop()}function Hh(){Gi.start()}let Gi=new Kd;Gi.setAnimationLoop(Gf),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(v){zl=v,xe.setAnimationLoop(v),v===null?Gi.stop():Gi.start()},xe.addEventListener("sessionstart",Gh),xe.addEventListener("sessionend",Hh),this.render=function(v,O){if(O!==void 0&&O.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(v,O);let ie=xe.enabled===!0&&xe.isPresenting===!0,X=U!==null&&(ue===null||ie)&&U.begin(T,ue);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(O),O=xe.getCamera()),v.isScene===!0&&v.onBeforeRender(T,v,O,ue),w=te.get(v,y.length),w.init(O),w.state.textureUnits=Ne.getTextureUnits(),y.push(w),J.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?V.setFromArrayCamera(O):I.setFromProjectionMatrix(J,yn,O.reversedDepth),$=this.localClippingEnabled,W=re.init(this.clippingPlanes,$),B=ge.get(v,p.length),B.init(),p.push(B),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ve=T.xr.getDepthSensingMesh();Ve!==null&&Ql(Ve,O,-1/0,T.sortObjects)}Ql(v,O,0,T.sortObjects),B.finish(),H!==null&&H.updateLights(w.state.lightsArray),T.sortObjects===!0&&B.sort(G,Q),ke=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ke&&He.addToRenderList(B,v),this.info.autoReset===!0&&this.info.reset(),W===!0&&re.beginShadows();let j=w.state.shadowsArray;if(be.render(j,v,O),W===!0&&re.endShadows(),(X&&U.hasRenderPass())===!1){let Ve=B.opaque,Be=B.transmissive;if(w.setupLights(),O.isArrayCamera){let ze=O.cameras;if(Be.length>0)for(let Xe=0,tt=ze.length;Xe<tt;Xe++){let dt=ze[Xe];Jh(Ve,Be,v,dt)}ke&&He.render(v);for(let Xe=0,tt=ze.length;Xe<tt;Xe++){let dt=ze[Xe];Vh(B,v,dt,dt.viewport)}}else Be.length>0&&Jh(Ve,Be,v,O),ke&&He.render(v),Vh(B,v,O)}ue!==null&&q===0&&(Ne.updateMultisampleRenderTarget(ue),Ne.updateRenderTargetMipmap(ue)),X&&U.end(T),v.isScene===!0&&v.onAfterRender(T,v,O),De.resetDefaultState(),se=-1,fe=null,y.pop(),y.length>0?(w=y[y.length-1],Ne.setTextureUnits(w.state.textureUnits),W===!0&&re.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?B=p[p.length-1]:B=null,H!==null&&H.renderEnd()};function Ql(v,O,ie,X){if(v.visible===!1)return;if(v.layers.test(O.layers)){if(v.isGroup)ie=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(O);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let Ve=O.isArrayCamera?V:I;if(!v.frustumCulled||v.intersectsFrustum(Ve)){X&&me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let Be=pe.update(v),ze=v.material;ze.visible&&B.push(v,Be,ze,ie,me.z,null,O)}}else if(v.isMesh||v.isLine||v.isPoints){let Ve=O.isArrayCamera?V:I;if(!v.frustumCulled||v.intersectsFrustum(Ve)){let Be=pe.update(v),ze=v.material;if(X&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),me.copy(v.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),me.copy(Be.boundingSphere.center)),me.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(ze)){let Xe=Be.groups;for(let tt=0,dt=Xe.length;tt<dt;tt++){let We=Xe[tt],ht=ze[We.materialIndex];ht&&ht.visible&&B.push(v,Be,ht,ie,me.z,We,O)}}else ze.visible&&B.push(v,Be,ze,ie,me.z,null,O)}}}let Te=v.children;for(let Ve=0,Be=Te.length;Ve<Be;Ve++)Ql(Te[Ve],O,ie,X)}function Vh(v,O,ie,X){let{opaque:j,transmissive:Te,transparent:Ve}=v;w.setupLightsView(ie),W===!0&&re.setGlobalState(T.clippingPlanes,ie),X&&de.viewport(Se.copy(X)),j.length>0&&pa(j,O,ie),Te.length>0&&pa(Te,O,ie),Ve.length>0&&pa(Ve,O,ie),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Jh(v,O,ie,X){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let We=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new mn(1,1,{generateMipmaps:!0,type:We?Ln:on,minFilter:ss,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Te=w.state.transmissionRenderTarget[X.id],Ve=X.viewport||Se;Te.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);let Be=T.getRenderTarget(),ze=T.getActiveCubeFace(),Xe=T.getActiveMipmapLevel();T.setRenderTarget(Te),T.getClearColor(ee),Ie=T.getClearAlpha(),Ie<1&&T.setClearColor(16777215,.5),T.clear(),ke&&He.render(ie);let tt=T.toneMapping;T.toneMapping=Xn;let dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),W===!0&&re.setGlobalState(T.clippingPlanes,X),pa(v,ie,X),Ne.updateMultisampleRenderTarget(Te),Ne.updateRenderTargetMipmap(Te),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ht=0,Tt=O.length;ht<Tt;ht++){let Ct=O[ht],{object:vt,geometry:Wt,material:Je,group:en}=Ct;if(Je.side===Yn&&vt.layers.test(X.layers)){let gt=Je.side;Je.side=rn,Je.needsUpdate=!0,Wh(vt,ie,X,Wt,Je,en),Je.side=gt,Je.needsUpdate=!0,We=!0}}We===!0&&(Ne.updateMultisampleRenderTarget(Te),Ne.updateRenderTargetMipmap(Te))}T.setRenderTarget(Be,ze,Xe),T.setClearColor(ee,Ie),dt!==void 0&&(X.viewport=dt),T.toneMapping=tt}function pa(v,O,ie){let X=O.isScene===!0?O.overrideMaterial:null;for(let j=0,Te=v.length;j<Te;j++){let Ve=v[j],{object:Be,geometry:ze,group:Xe}=Ve,tt=Ve.material;tt.allowOverride===!0&&X!==null&&(tt=X),Be.layers.test(ie.layers)&&Wh(Be,O,ie,ze,tt,Xe)}}function Wh(v,O,ie,X,j,Te){H!==null&&j.isNodeMaterial&&H.setObject(v,j),v.onBeforeRender(T,O,ie,X,j,Te),v.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),j.onBeforeRender(T,O,ie,X,v,Te),j.transparent===!0&&j.side===Yn&&j.forceSinglePass===!1?(j.side=rn,j.needsUpdate=!0,T.renderBufferDirect(ie,O,X,j,v,Te),j.side=Li,j.needsUpdate=!0,T.renderBufferDirect(ie,O,X,j,v,Te),j.side=Yn):T.renderBufferDirect(ie,O,X,j,v,Te),v.onAfterRender(T,O,ie,X,j,Te)}function Kh(v){let O=0;for(let ie of v)ie.texture!==null&&O++;return O}function rr(v,O,ie){O.isScene!==!0&&(O=Qe);let X=Me.get(v),j=w.state.lights,Te=w.state.shadowsArray,Ve=j.state.version,Be=he.getParameters(v,j.state,Te,O,ie,w.state.lightProbeGridArray),ze=he.getProgramCacheKey(Be),Xe=X.programs;X.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;X.envMap=S.get(v.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&v.envMap===null?O.environmentRotation:v.envMapRotation,Xe===void 0&&(v.addEventListener("dispose",ot),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let dt=Xe.get(ze);if(dt!==void 0){if(X.currentProgram===dt&&X.lightsStateVersion===Ve)return Xh(v,Be),dt}else Be.uniforms=he.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,ie,Be),v.onBeforeCompile(Be,T),dt=he.acquireProgram(Be,ze),Xe.set(ze,dt),X.uniforms=Be.uniforms;let We=X.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(We.clippingPlanes=re.uniform),Xh(v,Be),X.needsLights=Wf(v),X.lightsStateVersion=Ve,X.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.sunLights.value=j.state.sun,We.sunLightShadows.value=j.state.sunShadow,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.sunShadowMatrix.value=j.state.sunShadowMatrix,We.sunShadowCascade.value=j.state.sunShadowCascade,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=Kh(w.state.lightProbeGridArray),X.currentProgram=dt,X.uniformsList=null,dt}function Hf(v,O,ie,X,j){let Te=Me.get(v),Ve=Te.currentProgram.id+","+X+","+j,Be=Te.programVariants.get(Ve);return Be===void 0?(Be=rr(v,O,ie),Te.programVariants.set(Ve,Be)):(Te.currentProgram=Be,Te.uniformsList=null,Te.outputColorSpace=X,Te.toneMapping=j),Be}function Yh(v){if(v.uniformsList===null){let O=v.currentProgram.getUniforms();v.uniformsList=Xs.seqWithValue(O.seq,v.uniforms)}return v.uniformsList}function Xh(v,O){let ie=Me.get(v);ie.outputColorSpace=O.outputColorSpace,ie.batching=O.batching,ie.batchingColor=O.batchingColor,ie.instancing=O.instancing,ie.instancingColor=O.instancingColor,ie.instancingMorph=O.instancingMorph,ie.skinning=O.skinning,ie.morphTargets=O.morphTargets,ie.morphNormals=O.morphNormals,ie.morphColors=O.morphColors,ie.morphTargetsCount=O.morphTargetsCount,ie.numClippingPlanes=O.numClippingPlanes,ie.numIntersection=O.numClipIntersection,ie.vertexAlphas=O.vertexAlphas,ie.vertexTangents=O.vertexTangents,ie.toneMapping=O.toneMapping}function Vf(v,O,ie,X,j){O.isScene!==!0&&(O=Qe),Ne.resetTextureUnits();let Te=O.fog,Ve=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Be=ue===null?T.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ft.workingColorSpace,ze=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=S.get(X.envMap||Ve,ze),tt=X.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,dt=!!ie.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),We=!!ie.morphAttributes.position,ht=!!ie.morphAttributes.normal,Tt=!!ie.morphAttributes.color,Ct=Xn;X.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=T.toneMapping);let vt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Wt=vt!==void 0?vt.length:0,Je=Me.get(X),en=w.state.lights;if(W===!0&&($===!0||v!==fe)){let wt=v===fe&&X.id===se;re.setState(X,v,wt)}let gt=!1,Hi=!1;X.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==en.state.version||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Xe||X.fog===!0&&Je.fog!==Te||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==re.numPlanes||Je.numIntersection!==re.numIntersection)||Je.vertexAlphas!==tt||Je.vertexTangents!==dt||Je.morphTargets!==We||Je.morphNormals!==ht||Je.morphColors!==Tt||Je.morphTargetsCount!==Wt||Je.numLightProbeGrids!==Kh(w.state.lightProbeGridArray)?gt=!0:(Je.outputColorSpace!==Be||Je.toneMapping!==Ct)&&(Hi=!0):(gt=!0,Je.__version=X.version);let Kt=Je.currentProgram;(gt===!0||Hi===!0)&&(Kt=Hi===!0?Hf(X,O,j,Be,Ct):rr(X,O,j),H&&X.isNodeMaterial&&H.onUpdateProgram(X,Kt,Je));let ma=!1,yi=!1,Vi=!1,mt=Kt.getUniforms(),Qt=Je.uniforms;if(de.useProgram(Kt.program)&&(ma=!0,yi=!0,Vi=!0),X.id!==se&&(se=X.id,yi=!0),ma||fe!==v){de.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),mt.setValue(E,"projectionMatrix",v.projectionMatrix),mt.setValue(E,"viewMatrix",v.matrixWorldInverse);let Ut=mt.map.cameraPosition;Ut!==void 0&&Ut.setValue(E,ce.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&mt.setValue(E,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(E,"isOrthographic",v.isOrthographicCamera===!0),fe!==v&&(fe=v,yi=!0,Vi=!0)}if(Je.needsLights&&(en.state.sunShadowMap.length>0&&mt.setValue(E,"sunShadowMap",en.state.sunShadowMap,Ne),en.state.directionalShadowMap.length>0&&mt.setValue(E,"directionalShadowMap",en.state.directionalShadowMap,Ne),en.state.spotShadowMap.length>0&&mt.setValue(E,"spotShadowMap",en.state.spotShadowMap,Ne),en.state.pointShadowMap.length>0&&mt.setValue(E,"pointShadowMap",en.state.pointShadowMap,Ne)),j.isSkinnedMesh){mt.setOptional(E,j,"bindMatrix"),mt.setOptional(E,j,"bindMatrixInverse");let wt=j.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),mt.setValue(E,"boneTexture",wt.boneTexture,Ne))}j.isBatchedMesh&&(mt.setOptional(E,j,"batchingTexture"),mt.setValue(E,"batchingTexture",j._matricesTexture,Ne),mt.setOptional(E,j,"batchingIdTexture"),mt.setValue(E,"batchingIdTexture",j._indirectTexture,Ne),mt.setOptional(E,j,"batchingColorTexture"),j._colorsTexture!==null&&mt.setValue(E,"batchingColorTexture",j._colorsTexture,Ne));let bn=ie.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&L.update(j,ie,Kt),(yi||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,mt.setValue(E,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Qt.envMapIntensity.value=O.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=$2()),yi){if(mt.setValue(E,"toneMappingExposure",T.toneMappingExposure),Je.needsLights&&Jf(Qt,Vi),Te&&X.fog===!0&&we.refreshFogUniforms(Qt,Te),we.refreshMaterialUniforms(Qt,X,P,D,w.state.transmissionRenderTarget[v.id]),Je.needsLights&&Je.numLightProbeGrids>0){let wt=C,Ut=0;for(let kn of w.state.lightProbeGridArray)kn.texture!==null&&(wt.textures[Ut]=kn.texture,wt.min[Ut]=kn.boundingBox.min,wt.max[Ut]=kn.boundingBox.max,wt.resolution[Ut]=kn.resolution,wt.intensity[Ut]=kn.intensity,Ut++);for(let kn in wt)wt[kn].length=Ut;Qt.probesSH.value=wt.textures,Qt.probesMin.value=wt.min,Qt.probesMax.value=wt.max,Qt.probesResolution.value=wt.resolution,Qt.probesIntensity.value=wt.intensity}Xs.upload(E,Yh(Je),Qt,Ne)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xs.upload(E,Yh(Je),Qt,Ne),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(E,"center",j.center),mt.setValue(E,"modelViewMatrix",j.modelViewMatrix),mt.setValue(E,"normalMatrix",j.normalMatrix),mt.setValue(E,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let wt=X.uniformsGroups;for(let Ut=0,kn=wt.length;Ut<kn;Ut++){let Zh=wt[Ut];Pe.update(Zh,Kt),Pe.bind(Zh,Kt)}}return Kt}function Jf(v,O){v.ambientLightColor.needsUpdate=O,v.sunLights.needsUpdate=O,v.sunLightShadows.needsUpdate=O,v.directionalLights.needsUpdate=O,v.directionalLightShadows.needsUpdate=O,v.pointLights.needsUpdate=O,v.pointLightShadows.needsUpdate=O,v.spotLights.needsUpdate=O,v.spotLightShadows.needsUpdate=O,v.rectAreaLights.needsUpdate=O,v.hemisphereLights.needsUpdate=O}function Wf(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(v,O,ie){let X=Me.get(v);X.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Me.get(v.texture).__webglTexture=O,Me.get(v.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ie,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,O){let ie=Me.get(v);ie.__webglFramebuffer=O,ie.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(v,O=0,ie=0){ue=v,ae=O,q=ie;let X=null,j=!1,Te=!1;if(v){let Be=Me.get(v);if(Be.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(E.FRAMEBUFFER,Be.__webglFramebuffer),Se.copy(v.viewport),Fe.copy(v.scissor),je=v.scissorTest,de.viewport(Se),de.scissor(Fe),de.setScissorTest(je),se=-1;return}else if(Be.__webglFramebuffer===void 0)Ne.setupRenderTarget(v);else if(Be.__hasExternalTextures)Ne.rebindTextures(v,Me.get(v.texture).__webglTexture,Me.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let tt=v.depthTexture;if(Be.__boundDepthTexture!==tt){if(tt!==null&&Me.has(tt)&&(v.width!==tt.image.width||v.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(v)}}let ze=v.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Te=!0);let Xe=Me.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?X=Xe[O][ie]:X=Xe[O],j=!0):v.samples>0&&Ne.useMultisampledRTT(v)===!1?X=Me.get(v).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[ie]:X=Xe,Se.copy(v.viewport),Fe.copy(v.scissor),je=v.scissorTest}else Se.copy(N).multiplyScalar(P).round(),Fe.copy(oe).multiplyScalar(P).round(),je=ne;if(ie!==0&&(X=z),de.bindFramebuffer(E.FRAMEBUFFER,X)&&de.drawBuffers(v,X),de.viewport(Se),de.scissor(Fe),de.setScissorTest(je),j){let Be=Me.get(v.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Be.__webglTexture,ie)}else if(Te){let Be=O;for(let ze=0;ze<v.textures.length;ze++){let Xe=Me.get(v.textures[ze]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+ze,Xe.__webglTexture,ie,Be)}}else if(v!==null&&ie!==0){let Be=Me.get(v.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Be.__webglTexture,ie)}se=-1};function qh(v){let O=Me.get(v);return(O.__readFormat!==v.format||O.__readType!==v.type)&&(O.__readFormat=v.format,O.__readType=v.type,O.__formatReadable=it.textureFormatReadable(v.format),O.__typeReadable=it.textureTypeReadable(v.type)),O}this.readRenderTargetPixels=function(v,O,ie,X,j,Te,Ve,Be=0){if(!(v&&v.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),Array.isArray(ze)&&(ze=ze[0]),ze){let Xe=de.getBoundFramebuffer(E.READ_FRAMEBUFFER);de.bindFramebuffer(E.READ_FRAMEBUFFER,ze);try{let tt=v.textures[Be],dt=tt.format,We=tt.type;v.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Be);let ht=qh(tt);if(ht.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=v.width-X&&ie>=0&&ie<=v.height-j&&E.readPixels(O,ie,X,j,Ce.convert(dt),Ce.convert(We),Te)}finally{de.bindFramebuffer(E.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(v,O,ie,X,j,Te,Ve,Be=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve]),Array.isArray(ze)&&(ze=ze[0]),ze)if(O>=0&&O<=v.width-X&&ie>=0&&ie<=v.height-j){let Xe=de.getBoundFramebuffer(E.READ_FRAMEBUFFER);de.bindFramebuffer(E.READ_FRAMEBUFFER,ze);let tt=v.textures[Be],dt=tt.format,We=tt.type;v.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Be);let ht=qh(tt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Tt),E.bufferData(E.PIXEL_PACK_BUFFER,Te.byteLength,E.STREAM_READ),E.readPixels(O,ie,X,j,Ce.convert(dt),Ce.convert(We),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(E.READ_FRAMEBUFFER,Xe);let Ct=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await gd(E,Ct,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Tt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Te),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Tt),E.deleteSync(Ct),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,O=null,ie=0){let X=Math.pow(2,-ie),j=Math.floor(v.image.width*X),Te=Math.floor(v.image.height*X),Ve=O!==null?O.x:0,Be=O!==null?O.y:0;Ne.setTexture2D(v,0),de.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,ie,0,0,Ve,Be,j,Te),de.unbindTexture()},this.copyTextureToTexture=function(v,O,ie=null,X=null,j=0,Te=0){let Ve,Be,ze,Xe,tt,dt,We,ht,Tt,Ct=v.isCompressedTexture?v.mipmaps[Te]:v.image;if(ie!==null)Ve=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,ze=ie.isBox3?ie.max.z-ie.min.z:1,Xe=ie.min.x,tt=ie.min.y,dt=ie.isBox3?ie.min.z:0;else{let mt=Math.pow(2,-j);Ve=Math.floor(v.width*mt),Be=Math.floor(v.height*mt),v.isDataArrayTexture?ze=Ct.depth:v.isData3DTexture?ze=Math.floor(Ct.depth*mt):ze=1,Xe=0,tt=0,dt=0}X!==null?(We=X.x,ht=X.y,Tt=X.z):(We=0,ht=0,Tt=0);let vt=Ce.convert(O.format),Wt=Ce.convert(O.type),Je;O.isData3DTexture?(Ne.setTexture3D(O,0),Je=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ne.setTexture2DArray(O,0),Je=E.TEXTURE_2D_ARRAY):(Ne.setTexture2D(O,0),Je=E.TEXTURE_2D),de.activeTexture(E.TEXTURE0),de.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);let en=de.getParameter(E.UNPACK_ROW_LENGTH),gt=de.getParameter(E.UNPACK_IMAGE_HEIGHT),Hi=de.getParameter(E.UNPACK_SKIP_PIXELS),Kt=de.getParameter(E.UNPACK_SKIP_ROWS),ma=de.getParameter(E.UNPACK_SKIP_IMAGES);de.pixelStorei(E.UNPACK_ROW_LENGTH,Ct.width),de.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ct.height),de.pixelStorei(E.UNPACK_SKIP_PIXELS,Xe),de.pixelStorei(E.UNPACK_SKIP_ROWS,tt),de.pixelStorei(E.UNPACK_SKIP_IMAGES,dt);let yi=v.isDataArrayTexture||v.isData3DTexture,Vi=O.isDataArrayTexture||O.isData3DTexture;if(v.isDepthTexture){let mt=Me.get(v),Qt=Me.get(O),bn=Me.get(mt.__renderTarget),wt=Me.get(Qt.__renderTarget);de.bindFramebuffer(E.READ_FRAMEBUFFER,bn.__webglFramebuffer),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<ze;Ut++)yi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Me.get(v).__webglTexture,j,dt+Ut),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Me.get(O).__webglTexture,Te,Tt+Ut)),E.blitFramebuffer(Xe,tt,Xe+Ve,tt+Be,We,ht,We+Ve,ht+Be,E.DEPTH_BUFFER_BIT,E.NEAREST);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(j!==0||v.isRenderTargetTexture||Me.has(v)){let mt=Me.get(v),Qt=Me.get(O);de.bindFramebuffer(E.READ_FRAMEBUFFER,K),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,Z);for(let bn=0;bn<ze;bn++)yi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.__webglTexture,j,dt+bn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,mt.__webglTexture,j),Vi?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Qt.__webglTexture,Te,Tt+bn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Qt.__webglTexture,Te),j!==0?E.blitFramebuffer(Xe,tt,Xe+Ve,tt+Be,We,ht,We+Ve,ht+Be,E.COLOR_BUFFER_BIT,E.NEAREST):Vi?E.copyTexSubImage3D(Je,Te,We,ht,Tt+bn,Xe,tt,Ve,Be):E.copyTexSubImage2D(Je,Te,We,ht,Xe,tt,Ve,Be);de.bindFramebuffer(E.READ_FRAMEBUFFER,null),de.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Vi?v.isDataTexture||v.isData3DTexture?E.texSubImage3D(Je,Te,We,ht,Tt,Ve,Be,ze,vt,Wt,Ct.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Je,Te,We,ht,Tt,Ct.width,Ct.height,ze,vt,Ct.data):E.texSubImage3D(Je,Te,We,ht,Tt,Ve,Be,ze,vt,Wt,Ct):v.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Te,We,ht,Ve,Be,vt,Wt,Ct.data):v.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Te,We,ht,Ct.width,Ct.height,vt,Ct.data):E.texSubImage2D(E.TEXTURE_2D,Te,We,ht,Ve,Be,vt,Wt,Ct);de.pixelStorei(E.UNPACK_ROW_LENGTH,en),de.pixelStorei(E.UNPACK_IMAGE_HEIGHT,gt),de.pixelStorei(E.UNPACK_SKIP_PIXELS,Hi),de.pixelStorei(E.UNPACK_SKIP_ROWS,Kt),de.pixelStorei(E.UNPACK_SKIP_IMAGES,ma),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&E.generateMipmap(Je),de.unbindTexture()},this.initRenderTarget=function(v){Me.get(v).__webglFramebuffer===void 0&&Ne.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ne.setTextureCube(v,0):v.isData3DTexture?Ne.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ne.setTexture2DArray(v,0):Ne.setTexture2D(v,0),de.unbindTexture()},this.resetState=function(){ae=0,q=0,ue=null,de.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function cf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=af(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let m=af(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function af(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Zt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let _=h.getComponent(u,m);o.setComponent(u+d,m,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var hf=new Float64Array(1),of=new Int32Array(hf.buffer);function uf(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*s),d=0;for(let w of n){let p=w.itemSize;for(let y=0;y<r;y++)for(let U=0;U<p;U++){let T=Math.trunc(w.getComponent(y,U)*l+c)+0;h[y*s+d+U]=T===T?T:.5}d+=p}let u=1;for(;u<r*2;)u<<=1;let f=u-1,m=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),A=new Uint32Array(r),g=new Uint32Array(a),M=0;for(let w=0;w<a;w++){let p=t?t.getX(w):w,y=_[p];if(y===4294967295){let U=p*s,T=-2128831035;for(let H=0;H<s;H++)hf[0]=h[U+H],T^=of[0]^of[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let k=T&f;for(;;){let H=m[k];if(H===4294967295){A[M]=p,y=M++,m[k]=p;break}let z=H*s,K=!0;for(let Z=0;Z<s;Z++)if(h[z+Z]!==h[U+Z]){K=!1;break}if(K){y=_[H];break}k=k+1&f}_[p]=y}g[w]=y}let b=A.subarray(0,M),C=new Map,B=i.clone();for(let w in i.attributes)B.setAttribute(w,lf(i.attributes[w],b,C));for(let w in i.morphAttributes)B.morphAttributes[w]=i.morphAttributes[w].map(p=>lf(p,b,C));return B.setIndex(M>65535?new ji(g.buffer,1):new Zi(g,1)),B}function lf(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var oa=new F;function wn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;oa.copy(e),oa[n]=0,oa.normalize();let c=.5*a/(a+o),h=1-oa.angleTo(i)/l;return Math.sign(oa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var bl=class i extends Cn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new F,A=.5/a;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*A,c.y-=Math.sign(c.y)*A,c.z-=Math.sign(c.z)*A,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[M+0]=wn(_,c,"z","y",r,n),f[M+1]=1-wn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-wn(_,c,"z","y",r,n),f[M+1]=1-wn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-wn(_,c,"x","z",r,e),f[M+1]=wn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-wn(_,c,"x","z",r,e),f[M+1]=1-wn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-wn(_,c,"x","y",r,e),f[M+1]=1-wn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=wn(_,c,"x","y",r,e),f[M+1]=1-wn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var nt={nx:101,ny:143,p:8,q:"eQJ7An4CgAKBAoICggKBAn8CfQJ7AngCdwJ2AnYCdwJ5AnsCfgKDAooCkgKcAqYCsQK6AsQCzALUAtwC5ALtAvYC/wIGAw4DFgMeAyYDLwM4A0EDSQNRA1kDYQNnA2wDcAN0A3gDfAOBA4cDiwOMA40DkQOYA6ADqgOzA7sDwwPKA88D0gPVA9cD2wPhA+cD7wP4AwMEEAQdBCsEOgRJBFkEaAR4BIgEmwSvBMME1gTqBP0EEgUpBUQFYAV9BZsFvAXgBQYGLAZJBngCegJ9An8CgQKBAoECgAJ/AnwCegJ4AnYCdQJ2AncCeAJ6An4CggKJApICnAKmArECugLDAswC1ALcAuQC7QL2Av4CBgMOAxYDHwMnAzADOQNCA0sDUwNcA2QDawNwA3QDeAN8A4ADhgONA5ADkgOUA5gDnwOoA7IDvAPFA80D1APYA9sD3gPgA+QD6gPwA/cDAAQLBBcEJQQzBEIEUgRhBG8EfgSNBJ4EsQTEBNYE6AT7BBAFKAVDBWAFfgWcBb4F4gUJBi8GTAZ3AnkCfAJ+AoACgQKBAoACfgJ8AnkCdwJ2AnUCdQJ2AngCegJ9AoECiAKRApwCpgKxAroCwwLLAtMC2wLjAuwC9QL9AgYDDgMXAx8DKAMyAzsDRQNOA1cDYANpA3ADdQN6A34DggOHA40DlAOZA5sDnQOiA6oDtAO/A8kD0gPaA+ED5QPoA+sD7QPxA/YD/AMDBAwEFgQjBDEEQARPBF4EbQR7BIgElgSlBLYExgTXBOgE+gQOBSYFQgVhBYAFnwXBBecFDgY1BlIGdwJ5AnwCfgKAAoECgQKAAn4CfAJ5AncCdgJ1AnUCdgJ4AnkCfAKBAogCkQKcAqYCsAK5AsICygLSAtkC4QLqAvMC/AIFAw4DFwMgAykDMwM+A0gDUgNbA2UDbQN1A3sDgAOFA4kDjgOVA5wDoQOkA6gDrgO3A8IDzQPXA+AD6QPvA/QD9wP5A/sD/wMEBAoEEQQZBCQEMQQ/BE4EXQRtBHwEigSWBKMErwS9BMsE2QToBPkEDQUmBUIFYgWCBaMFxgXsBRMGOgZYBnYCeQJ8An4CgAKBAoECgAJ/An0CegJ4AnYCdgJ2AncCeAJ6An0CgQKIApECmwKmAq8CuALAAsgC0ALYAuAC6ALxAvoCAwMNAxcDIAMqAzUDQANLA1UDXwNpA3IDeQOAA4YDiwORA5YDnQOkA6oDrwO0A7wDxgPRA9wD5gPvA/cD/gMDBAYECAQLBA4EFAQaBCEEKgQ0BEEETwReBG0EfQSMBJoEpgSxBLwExgTRBNwE6gT6BA4FJgVDBWMFhQWmBcoF8QUYBj8GXQZ3AnkCfAJ/AoECggKDAoICgAJ+AnsCeQJ4AncCdwJ4AnkCewJ+AoICiQKRApsCpQKuArYCvgLGAs4C1QLdAuYC7wL4AgEDCwMVAx8DKgM1A0EDTQNYA2MDbAN1A30DhQOMA5IDmAOeA6UDrQO0A7oDwQPKA9UD4APrA/UD/gMGBA0EEgQWBBkEHAQgBCYELAQ0BDwERwRTBGEEbgR9BIwEmwSpBLUEwATJBNEE2QThBO0E/AQOBSYFQwVjBYUFqAXNBfQFGwZCBl8GdwJ6An0CgAKCAoQChAKDAoECfwJ9AnsCeQJ4AnkCegJ7An0CfwKEAooCkgKbAqQCrAK0ArwCxALLAtMC2wLjAuwC9QL/AgkDFAMeAykDNQNCA08DWwNmA3ADeQOBA4oDkgOaA6ADpwOuA7YDvwPHA9AD2gPlA+8D+gMEBA4EFgQeBCMEKAQrBC8ENAQ7BEIESQRSBFwEaAR0BIAEjQSbBKoEuATEBM8E1wTdBOIE6ATyBP8EEAUnBUIFYwWFBakFzgX1BRwGQgZfBngCewJ+AoEChAKFAoYChQKDAoECfwJ8AnsCegJ6AnsCfQJ+AoEChQKLApICmgKiAqoCsgK6AsICyQLQAtcC4ALqAvMC/QIHAxIDHQMoAzQDQgNQA10DaANzA30DhQOOA5gDoQOoA68DtwPBA8sD1QPgA+sD9QP/AwkEFAQfBCgEMAQ2BDwEQQRGBEwEUwRaBGIEawR0BH8EiQSTBJ4EqwS5BMcE0wTeBOYE6gTuBPIE+gQFBRQFKQVDBWMFhQWoBc0F9AUbBkEGXgZ5AnwCfwKDAoUChwKHAocChQKDAoACfgJ9AnwCfAJ9An4CgAKDAocCjAKTApoCoQKoArACtwK/AsYCzQLUAt0C5wLxAvsCBQMQAxsDJwM0A0IDUANeA2oDdgOAA4kDkwOdA6cDsAO4A8EDzQPZA+UD8QP9AwcEEAQaBCYEMQQ7BEQETARSBFkEXwRlBG0EdQR8BIQEjQSWBJ4EpgSwBLsEyQTWBOIE7AT0BPkE+wT/BAUFDgUbBS0FRgVkBYUFpwXMBfMFGgZABl0GeQJ8AoAChAKGAogCiQKIAocChAKCAoACfgJ+An4CfwKAAoIChQKJAo4CkwKZAqACpwKuArUCvALDAsoC0gLbAuUC7wL5AgMDDgMaAyYDNANCA1EDXwNsA3gDgwONA5cDogOtA7YDvwPKA9gD5gP0AwEEDgQYBCIELAQ4BEQETwRZBGEEaQRxBHgEfwSGBI4ElQScBKMEqwSyBLkEwQTMBNgE5ATwBPoEAgUHBQoFDQURBRgFIwUzBUoFZgWGBagFzQXzBRoGQQZfBnoCfQKBAoUCiAKJAooCiQKIAoYChAKBAoACfwJ/AoACggKEAocCiwKPApQCmgKfAqUCrAKzAroCwQLIAtAC2QLjAu0C9wICAw0DGgMmAzQDQgNRA18DbQN5A4UDkAObA6YDsQO8A8YD0wPjA/MDAgQRBB4EKgQ1BEAETARZBGQEbwR5BIEEiQSRBJgEnwSmBKwEsgS4BL8ExgTMBNQE3QToBPME/gQHBRAFFgUaBR0FIQUmBS8FPAVRBWsFigWrBc8F9QUdBkQGYwZ6An4CggKFAogCigKLAooCiQKHAoUCgwKBAoACgQKCAoQChgKJAo0CkQKWApoCoAKlAqsCsQK4Ar8CxgLOAtcC4QLrAvUCAAMNAxkDJgM0A0IDUQNfA20DegOGA5IDngOqA7UDwQPMA9sD7gMABBEEIQQvBDwESARUBGEEbgR7BIYEkASaBKMEqgSyBLkEvgTDBMgEzQTTBNoE4QToBPEE+gQEBQ0FFgUfBSYFKwUvBTMFNwU9BUkFXAV0BZEFsQXUBfoFIgZLBmoGewJ+AoIChgKJAosCiwKLAooCiAKGAoQCggKCAoICgwKFAogCiwKPApMClwKbAqACpQKqArACtwK+AsUCzALVAt8C6QLzAv8CCwMYAyUDMwNBA1ADXgNrA3kDhgOTA58DrAO5A8UD0wPkA/gDDAQeBC8EPwRNBFoEZwR1BIIEjwSbBKYEsAS6BMIEygTQBNYE2QTdBOEE5wTtBPQE/AQEBQ0FFQUdBSYFLgU2BT0FQQVFBUkFTwVZBWkFgAWaBbgF2gUABigGUgZzBnoCfgKCAoYCiQKLAowCiwKKAogChgKEAoMCggKDAoQChgKJAo0CkQKVApgCnQKhAqYCqwKwArYCvALDAssC1ALdAuYC8QL9AgkDFgMjAzEDPwNNA1sDaAN2A4QDkgOgA64DvAPKA9kD7AMDBBgEKwQ9BE0EXQRrBHgEhgSUBKIErgS6BMQEzgTXBN8E5wTsBO8E8gT2BPsEAQUIBQ8FFwUfBScFLgU2BT8FRgVNBVMFVwVcBWIFawV6BY4FpgXBBeEFBwYwBloGewZ6An4CggKFAogCiwKLAosCigKIAoYChAKDAoMChAKFAogCiwKPApMClgKaAp4CowKnAqwCsAK2ArwCwgLKAtIC2wLkAu4C+gIHAxQDIQMuAzwDSgNWA2QDcgOBA5ADnwOvA78DzwPgA/QDDAQjBDcESQRbBGsEeQSHBJYEpASyBL8EygTVBOAE6gTzBPwEAgUHBQoFDQURBRYFHAUjBSsFMgU6BUEFSQVRBVgFXgVkBWoFcAV3BYEFjgWfBbMFzAXqBQ8GNwZhBoIGegJ9AoEChQKIAooCiwKLAooCiAKGAoUChAKEAoUChgKJAo0CkQKVApgCnAKgAqQCqQKtArECtgK8AsICyQLRAtkC4gLsAvcCBAMQAx0DKgM4A0UDUQNeA20DfAONA50DrwPBA9QD5gP8AxYELQRCBFUEZwR3BIYElASjBLIEwATNBNgE5ATvBPoEBQUQBRgFHQUhBSQFJwUsBTEFNwU/BUYFTgVWBV4FZQVrBXAFdgV9BYUFjgWXBaMFsgXDBdkF9gUZBkAGaQaJBnoCfQKAAoQChwKJAooCigKJAogChgKEAoQChAKFAocCigKOApMClwKaAp4CogKmAqsCrwKzArgCvQLCAsgC0ALYAuAC6gL1AgEDDQMZAyYDMwNAA0wDWQNoA3gDiQObA68DwwPXA+wDAwQdBDUESgReBHAEgQSQBJ4ErQS8BMoE1wTjBO8E+wQHBRQFIAUqBTEFNgU5BT0FQQVFBUsFUgVaBWIFagVyBXgFfQWBBYcFjwWaBaQFrgW5BcUF1AXoBQIGJAZKBnEGkAZ5AnwCgAKDAoYCiAKJAokCiAKHAoUChAKEAoQChgKIAowCkAKVApkCnQKgAqQCqQKtArECtgK6Ar8CwwLJAtAC1wLgAukC8wL/AgoDFQMhAy4DOwNHA1QDZAN1A4YDmQOtA8MD2QPvAwcEIQQ6BFAEZAR4BIkEmASmBLUExATSBN4E6wT3BAQFEQUfBS0FOQVCBUgFTAVQBVQFWQVfBWUFbQV1BX4FhQWLBY8FkgWYBaIFrQW5BcQFzgXaBecF+AURBjEGVQZ6BpcGeAJ7An8CggKFAocCiAKIAocChgKFAoQCgwKEAoYCiQKNApIClwKbAp8CogKmAqsCsAK0ArkCvQLBAsYCygLQAtgC4ALpAvMC/gIIAxIDHQMpAzYDQwNRA2EDcwOFA5cDrAPCA9kD8AMJBCQEPQRTBGkEfQSPBJ8ErQS8BMoE2ATkBPEE/gQMBRoFKQU3BUQFTwVXBV0FYgVnBW0FcgV5BYEFiQWRBZkFngWhBaUFqwW1BcEFzQXZBeMF7gX6BQsGIgY/BmEGhAafBngCegJ+AoECgwKFAoYChgKGAoUChAKDAoMChAKHAooCjgKUApkCnQKhAqUCqQKtArICtwK8AsACxALIAs0C0gLZAuEC6gL0Av0CBwMQAxoDJQMyAz8DTgNfA3EDgwOWA6oDwQPZA/EDCwQmBD8EVgRsBIEElASkBLMEwQTPBNwE6QT2BAQFEwUiBTEFQAVOBVkFYwVrBXMFegWABYYFjQWVBZ0FpQWtBbIFtgW5Bb8FyQXWBeIF7QX4BQMGDwYfBjMGTgZtBo4GqAZ3AnkCfAJ/AoIChAKFAoUChQKEAoMCgwKDAoQChwKLApAClQKbAp8CowKnAqsCsAK1ArkCvgLDAscCywLPAtQC2gLiAusC9AL+AgYDDgMYAyMDLwM9A0wDXgNwA4IDlQOpA8AD2QPyAwwEKARBBFgEbwSEBJgEqAS3BMUE0wTgBO0E+wQKBRkFKAU4BUcFVgViBW0FeAWBBYoFkgWZBaEFqQWxBbkFwQXHBcsFzgXUBd4F6gX1BQAGCwYXBiQGMgZFBl0GeQaXBq4GdgJ5AnsCfgKBAoICgwKEAoMCgwKCAoICggKEAocCjAKRApcCnAKhAqUCqQKuArICtwK8AsACxQLJAs0C0QLWAtwC5ALsAvUC/gIGAw4DFwMhAy0DOwNLA10DbwOCA5QDqQPAA9kD8wMOBCsERQRcBHEEhwSaBKsEugTJBNYE5ATxBP8EDwUfBS4FPgVOBV0FagV2BYIFjgWYBaEFqgWzBbwFxQXOBdcF3QXhBeQF6gXyBf0FCAYSBh0GKgY3BkUGVwZsBoQGnga0BnYCeAJ6An0CfwKBAoICggKCAoICgQKBAoIChAKIAowCkgKYAp0CowKnAqwCsAK1ArkCvgLCAsYCywLPAtMC2QLfAuYC7gL2Av8CCAMQAxgDIgMtAzoDSgNcA24DgQOUA6kDwQPbA/YDEgQvBEkEXwR1BIkEnQSuBL0EywTaBOgE9gQEBRQFJAU1BUUFVQVkBXIFfwWNBZoFpgWxBbsFxgXRBdsF5QXuBfUF+QX8BQEGCQYSBhwGJQYxBj4GSwZZBmgGegaPBqYGuAZ1AncCeQJ8An4CgAKBAoECgQKBAoACgAKBAoQChwKNApICmAKeAqQCqQKuArMCtwK8AsACxALIAs0C0QLXAtwC4wLpAvAC+AIBAwoDEgMaAyQDLwM7A0oDXANuA4EDlQOrA8QD3gP5AxUEMwRNBGMEeASMBJ8EsAS/BM4E3QTsBPsECgUaBSsFOwVLBVwFbAV7BYkFlwWlBbMFwAXMBdkF5gXyBf4FBwYPBhMGFgYaBiEGKQYxBjsGRQZSBmAGbQZ6BokGmgatBr4GdAJ2AngCewJ9An4CfwKAAoACfwJ/An8CgAKDAocCjAKSApgCngKkAqoCsAK1AroCvgLCAsYCywLQAtUC2gLhAucC7QL0AvsCBAMNAxYDHgMnAzIDPgNMA10DbwOCA5YDrgPHA+ID/AMZBDcEUARmBHoEjQSfBLEEwQTRBOEE8AQABRAFIQUyBUIFUgViBXIFggWRBaAFsAW/Bc4F3AXsBfsFCQYWBiAGKAYsBi8GMwY5BkAGRwZPBloGZgZzBn8GiwaXBqUGtQbDBnQCdQJ3AnkCewJ9An4CfgJ+An4CfgJ+AoACggKHAowCkgKYAp4CpQKrArECtwK8AsACxQLKAs8C1ALaAuAC5gLtAvMC+QIAAwkDEQMaAyIDLAM2A0IDUANfA3EDhAOZA7EDywPlAwAEHAQ5BFIEZgR6BIwEnwSxBMIE0wTkBPQEBAUVBSYFOAVIBVgFaAV4BYgFmAWpBboFywXbBewF/gUQBiAGLQY4BkAGRQZJBk0GUgZYBl4GZQZvBnsGhwaSBpwGpgaxBr8GywZzAnQCdgJ4AnoCewJ8An0CfQJ9An0CfQJ/AoEChgKLApEClwKeAqQCqwKyArgCvgLDAsgCzgLUAtoC4ALmAu0C9AL6AgADBwMPAxcDHwMoAzIDPANIA1UDZAN1A4gDnQO1A84D6QMCBB0EOQRRBGUEdwSKBJ0EsATCBNQE5gT3BAcFGAUrBT0FTQVdBWwFfQWOBZ8FsQXFBdgF6gX9BREGJQY3BkUGUQZaBmAGZQZpBm0GcgZ4Bn4GiAaTBp4GpwavBrcGwAbLBtYGcgJ0AnUCdwJ4AnoCewJ7AnsCewJ7AnwCfQKAAoQCigKQApYCnQKkAqsCsgK5Ar8CxQLLAtIC2gLhAucC7gL1AvsCAgMIAw8DFgMdAyUDLgM4A0MDTwNcA2sDewONA6IDuQPSA+wDBQQeBDgETwRiBHQEhwSaBK0EwATTBOYE9wQIBRoFLgVABVEFYAVwBYEFkwWmBbsF0AXlBfkFDgYlBjoGTgZdBmoGcwZ7BoEGhgaKBo4GkwaZBqIGrAa1Br0GwwbJBtEG2gbjBnICcwJ0AnYCdwJ4AnkCeQJ5AnkCegJ6AnwCfwKDAogCjgKVApwCpAKrArICuQLAAscCzgLXAt8C5wLvAvYC/AIDAwoDEAMXAx0DJAMsAzUDQANLA1YDYwNyA4IDlAOoA74D1gPuAwYEHgQ3BEwEXgRwBIIElgSpBLwEzwTjBPUEBwUaBS4FQAVRBWEFcgWEBZgFrgXEBdwF8gUJBh8GNwZPBmMGdAaBBo0GlgadBqIGpwaqBq8GtAa8BsUGzQbTBtgG3AbiBuoG8wZxAnICcwJ1AnYCdwJ3AngCeAJ4AngCeQJ6An0CggKHAo0ClAKcAqMCqwKyArkCwQLJAtEC2wLkAu0C9QL9AgQDCwMSAxgDHwMlAywDMwM8A0cDUwNfA2sDegOKA5sDrgPDA9oD8QMHBB0ENARIBFoEawR9BJAEogS1BMkE3QTwBAMFFwUqBT0FTwVgBXMFiAWeBbUFzgXnBQAGGQYxBkoGYgZ4BooGmQamBrEGugbABsQGxwbLBtEG2AbfBuYG6wbvBvIG9wb+BgUHcAJxAnICcwJ0AnUCdgJ2AnYCdgJ2AncCeAJ8AoAChgKMApQCmwKjAqoCsgK6AsICywLUAt4C6ALyAvwCBAMMAxMDGgMhAycDLQM0AzsDRQNQA1sDZwN0A4IDkgOjA7UDyQPeA/IDBwQbBDEERARVBGUEdwSIBJoErATABNQE6QT9BBEFJAU3BUkFXQVyBYoFowW9BdgF9AUPBikGQwZdBnYGjAagBrIGwgbPBtgG3wbjBuYG6gbvBvYG/QYCBwYHCAcLBw4HFAcaB28CcAJxAnICcwJ0AnQCdAJ0AnQCdQJ1AncCegJ+AoQCiwKSApoCogKqArECugLDAs0C1wLiAu0C+AICAwwDFQMcAyMDKgMwAzcDPQNFA04DWQNlA3ADfQOMA5sDrAO8A84D4QP0AwYEGQQuBEAEUARgBHAEgASRBKIEtgTLBOAE9QQKBR0FMAVDBVkFcQWMBagFxAXhBf8FHAY4BlQGbwaJBqEGtgbLBt0G7Ab3Bv4GAgcGBwoHDwcVBxsHIAcjByQHJgcpBy4HMwdvAm8CcAJxAnICcgJyAnMCcwJzAnMCcwJ1AngCfAKCAokCkQKZAqECqQKxAroCxALPAtoC5gLyAv4CCQMUAx0DJgMtAzQDOgNBA0cDTwNYA2MDbwN6A4cDlQOkA7QDwwPUA+QD9QMFBBcEKgQ7BEsEWQRpBHgEiASZBKwEwgTYBO0EAgUWBSkFPQVUBXAFjQWrBcoF6QUIBigGRgZjBoAGnAa1Bs0G5Ab4BgkHFAccByEHJQcpBy8HNQc6Bz4HQAdBB0MHRQdIB00HbgJvAm8CcAJwAnECcQJxAnECcQJxAnICcwJ2AnoCgAKHAo8ClwKgAqkCsQK7AsYC0QLdAuoC+AIFAxEDHQMnAzADOAM+A0UDTANSA1oDYwNuA3kDhQORA58DrQO7A8kD2APnA/UDBAQUBCYENgRFBFMEYQRwBIAEkQSkBLoE0ATmBPsEDwUjBTgFUQVtBY0FrQXNBe4FEAYxBlEGcQaQBq4GygbkBv0GEwckBzEHOQc/B0QHSQdPB1UHWgddB14HXwdhB2IHZgdqB20CbgJuAm4CbwJvAm8CbwJvAm8CbwJwAnECcwJ4An0ChAKMApUCngKoArICvALHAtMC4ALvAv4CDAMZAyUDMQM7A0MDSgNRA1cDXgNlA24DeQOEA48DmwOoA7UDwgPPA9wD6QP2AwMEEQQhBDAEPgRLBFoEaQR4BIoEngSzBMoE3wT0BAoFHwU1BU4FbAWMBa4FzwXzBRYGOgZbBn0GnwbBBt8G/AYWBy0HQAdNB1cHXwdlB2wHcgd4B30HfweBB4IHgweFB4gHjQdtAm0CbQJtAm0CbgJuAm4CbgJuAm4CbgJvAnECdQJ6AoECiQKSAp0CpwKyAr0CyQLWAuQC8wIEAxMDIQMuAzoDRQNNA1UDXANiA2kDcAN5A4QDjgOZA6UDsQO9A8gD0wPfA+oD9QMBBA4EHAQqBDcERARSBGEEcQSDBJcErQTDBNgE7gQEBRsFMgVMBWoFiwWuBdEF9gUcBkEGZQaJBq4G0gb0BhIHLgdGB1oHaQd1B38HiAePB5cHngejB6YHpwepB6oHqwevB7MHbAJsAmwCbAJsAmwCbAJsAmwCbAJsAmwCbQJvAnMCeAJ+AocCkAKbAqYCsgK+AssC2ALnAvcCCAMYAycDNANBA00DVgNeA2UDbANzA3oDgwONA5cDogOsA7cDwgPMA9YD4APqA/QD/gMKBBcEJAQwBD0ESwRbBGsEfQSRBKcEvQTRBOcE/gQWBS8FSgVpBYsFrgXTBfkFIQZIBm0Gkwa7BuIGBQclB0IHWwdxB4IHkQeeB6kHswe8B8QHygfOB9AH0QfSB9QH2AfdB2sCawJrAmsCawJrAmoCagJqAmoCagJqAmsCbQJwAnUCfAKFAo8CmgKlArECvgLMAtoC6QL6AgsDGwMrAzkDRwNTA1wDZQNtA3QDewODA4sDlQOfA6gDsgO8A8YD0APYA+ED6QPyA/sDBQQRBB4EKgQ3BEUEVARkBHYEiwShBLUEyQTfBPcEEQUsBUkFaQWMBbAF1QX8BSYGTwZ2Bp4GyAbwBhUHNgdTB28HhgebB60HvQfMB9gH4wftB/UH+gf9B/8HAAgCCAYIDAhrAmoCagJqAmkCaQJpAmkCaQJpAmkCaQJpAmsCbgJzAnoCgwKNApgCpAKwAr0CzALbAusC+wIMAx0DLQM8A0sDVwNhA2oDcwN7A4MDiwOTA5sDpAOtA7YDwAPJA9ID2QPgA+gD7wP2AwAECwQXBCMEMAQ+BE0EXQRwBIQEmgSuBMIE1wTwBAwFKQVIBWoFjgWzBdkFAQYsBlcGgQarBtUG/wYkB0UHZQeCB5wHtAfKB98H8QcACA4IGggkCCsILwgyCDQINwg8CEIIagJpAmkCaAJoAmcCZwJnAmcCZwJnAmcCZwJoAmwCcQJ4AoECiwKWAqECrQK7AssC2wLrAvsCDAMeAy8DPwNOA1sDZgNvA3gDgQOJA5EDmQOhA6kDsQO5A8IDywPSA9kD3wPmA+wD8gP7AwYEEQQdBCoENwRHBFcEaQR+BJMEqAS7BNEE6wQIBSYFRwVrBZEFtwXdBQcGMwZfBosGtgbiBg0HMgdVB3UHlQeyB80H5wf/BxUIKAg5CEcIVAhdCGIIZghpCG0IdAh7CGkCaQJoAmcCZgJmAmUCZQJlAmUCZQJlAmUCZgJqAm8CdQJ+AokCkwKeAqoCuALIAtgC6QL5AgsDHQMvA0EDUQNeA2oDcwN8A4YDjgOWA50DpQOsA7MDuwPDA8sD0gPYA94D4wPpA+4D9gMABAsEFgQjBDEEQARRBGQEeQSOBKMEtwTNBOgEBgUmBUgFbQWUBbsF4gUNBjoGZwaVBsIG7wYaB0EHZQeHB6gHxwflBwIIHgg4CE4IYQhyCIEIjAiTCJkIngikCK0ItghoAmgCZwJmAmUCZAJkAmMCYwJjAmMCYwJjAmUCaAJsAnMCewKFAo8CmgKlArMCwwLUAuUC9gIJAxwDMANCA1MDYgNuA3gDgQOKA5MDmgOhA6gDrgO1A7wDwwPKA9ED1wPcA+ED5gPrA/ID/AMGBBAEHAQqBDoETARfBHUEiwSgBLUEzAToBAcFJwVKBXAFmAXABekFFAZCBnAGnwbOBv0GKgdSB3cHmwe+B+AHAAgfCD4IWwh0CIoIngiuCLwIxQjNCNUI3gjqCPQIaAJnAmYCZAJjAmMCYgJiAmICYQJhAmICYgJjAmYCagJwAngCgQKLApUCoAKuAr0CzgLfAvICBgMbAy8DQwNVA2UDcQN7A4UDjgOWA54DpAOqA7ADtgO8A8MDygPQA9UD2gPfA+QD6APvA/cDAAQKBBYEJAQ1BEgEXARyBIkEnwS1BM0E6gQKBSsFTgV0BZ0FxgXwBRwGSwZ6BqkG2gYLBzoHZQeMB7IH1wf6BxwIPghgCIAInAi0CMoI3QjsCPgIAwkPCRsJKQk2CWcCZgJlAmMCYgJhAmECYAJgAmACYAJgAmECYgJlAmkCbgJ1An4ChgKQApsCpwK3AscC2QLtAgIDGAMuA0IDVgNmA3QDfgOIA5ADmAOfA6YDrAOxA7cDvQPDA8kDzgPTA9gD3QPhA+UD6wPzA/wDBQQRBCAEMgRFBFoEcQSIBJ8EtwTRBO8EDwUvBVIFeQWiBcwF9wUkBlQGhAa1BuYGGQdKB3cHoAfIB+8HFAg4CF0IggimCMUI4Aj4CA0JHgksCToJSQlZCWkJdwlnAmUCZAJiAmECYAJfAl8CXgJeAl4CXwJfAmECZAJoAmwCcwJ6AoICiwKVAqECsALAAtIC5wL9AhQDKgNAA1UDZgN0A38DiAORA5kDoAOmA6wDsgO3A70DwgPIA80D0QPWA9oD3gPiA+gD7wP3AwEEDgQeBDEERQRaBHEEiQSiBLsE1gT0BBQFNQVXBX0FpwXSBf4FLAZdBo8GwAbzBicHWQeHB7IH3AcGCC0IVAh8CKUIzAjuCAwJJgk9CVAJYQlxCYMJlgmoCbcJZgJlAmMCYQJgAl8CXgJdAl0CXQJdAl0CXgJgAmMCZwJrAnECeAJ/AocCkAKbAqoCugLMAuEC9wIOAyUDPANRA2QDcgN9A4cDkAOXA54DpQOrA7EDtwO8A8IDxwPLA88D0wPXA9sD3wPkA+sD9AP/Aw0EHwQyBEYEWwRzBIwEpgTABN0E/AQbBTsFXQWEBa0F2QUFBjUGZwaaBs0GAQc1B2gHlwfDB+8HHAhGCHAInAjJCPQIGgk7CVgJcQmGCZgJqwm/CdQJ5wn3CWUCZAJiAmACXwJeAl0CXAJcAlwCXAJdAl4CYAJjAmYCawJwAnYCfAKDAosClgKkArQCxgLaAvECCAMfAzUDSwNfA24DeQODA4wDlAObA6IDqQOvA7UDuwPBA8UDygPNA9AD0wPXA9sD4APoA/ID/wMPBCEENQRJBF8EdgSQBKwEyATlBAQFJAVEBWYFjAW2BeEFDwY/BnMGqAbbBhAHRAd3B6YH1AcDCDIIYAiPCL4I8AgfCUgJbAmLCaYJvQnSCecJ/AkSCicKNgplAmQCYQJgAl4CXQJcAlsCWwJbAlsCXAJdAl8CYgJmAmsCbwJ1AnoCgQKIApMCoAKvAsAC1ALpAgADFwMuA0QDVwNmA3IDfQOGA48DlwOeA6YDrQOzA7kDvwPEA8cDygPNA9AD0wPXA90D5gPxAwAEEgQmBDoETwRkBHwElwSzBNAE7wQOBS4FTgVxBZcFwQXsBRkGSwaABrUG6gYeB1IHhQe1B+QHFghJCHsIrgjhCBYJSQl0CZoJuwnYCfEJBwoeCjYKTQpiCnIKZQJjAmECXwJdAlwCWwJbAlsCWwJbAlwCXQJfAmICZgJrAm8CdAJ5An8ChgKQApwCqgK7As4C4wL5Ag8DJQM6A00DXANpA3UDfwOJA5EDmgOiA6kDsAO3A7wDwQPFA8cDygPNA9AD1APbA+UD8gMDBBYEKwRABFUEawSFBKAEvQTaBPkEGQU6BVsFfgWlBc4F+gUnBlgGjQbDBvcGKwdfB5IHwwf1ByoIYQiXCM0IBAk7CXAJnQnDCeYJBAoeCjYKTgpoCoEKmAqpCmQCYwJhAl8CXQJcAlsCWgJaAloCWwJcAl0CYAJjAmcCawJwAnQCeQJ/AoYCjwKaAqcCtgLIAtwC8QIHAxwDLwNBA1ADXgNqA3YDgQOKA5QDnQOlA6wDswO5A70DwQPEA8YDygPNA9ID2QPmA/UDBwQcBDIESAReBHUEjwSsBMkE5gQFBScFSQVrBY4FtgXgBQsGOAZpBp0G0gYGBzkHbgehB9QHCAhACHsItQjuCCcJYQmWCcMJ6gkNCiwKSAphCnsKlwqyCswK3gpkAmMCYAJeAlwCWwJaAloCWgJbAlsCXAJeAmACZAJnAmwCcAJ1AnoCfwKGAo8CmQKkArICwwLWAuoC/wISAyQDNANDA1EDXwNsA3gDggOMA5YDnwOnA64DtAO5A7wDwAPDA8YDygPQA9oD6AP6Aw4EIwQ6BFEEaASBBJwEugTXBPQEFAU2BVoFfQWiBckF9AUfBkwGfAavBuIGFQdJB30HsgfnBx4IWQiYCNQIDwlKCYUJuwnoCQ8KMgpSCm8KigqmCsQK4Qr9ChALZAJiAmACXgJcAlsCWgJaAloCWwJcAl0CXwJhAmQCaAJsAnECdgJ7AoEChwKPApgCowKvAr8C0QLkAvcCCQMaAykDNwNGA1QDYgNvA3oDhAOOA5gDoAOoA68DtAO4A7wDvwPDA8gDzwPbA+0DAQQWBCsEQgRaBHIEjASpBMgE5gQEBSQFRwVsBZAFtQXeBQkGNAZgBo8GwQbzBiUHWAeNB8QH+gc0CHIIswjyCC8JawmmCdsJCAovClMKdAqSCq8KzQrsCgwLKAs9C2QCYgJgAl4CXAJbAlsCWgJbAlwCXQJeAmACYgJmAmkCbQJyAncCfAKCAokCkAKZAqICrgK8AswC3gLwAgEDEQMfAy0DOwNKA1gDZQNwA3sDhQOPA5kDogOpA7ADtAO4A7wDwAPGA88D3wP0AwoEIAQ1BEwEZAR9BJgEtwTXBPcEFQU2BVkFfgWjBckF8wUeBkkGdQaiBtMGBAc1B2kHnwfWBw8ISgiLCM4IDglMCYgJwwn4CSYKTQpyCpQKtArTCvIKEwszC1ALZAtkAmICYAJeAlwCWwJbAlsCWwJcAl4CXwJhAmQCZwJqAm4CcwJ4An4ChAKKApICmgKiAq0CuQLIAtkC6gL6AgkDFwMkAzIDQANOA1oDZgNwA3oDhQOQA5oDowOrA7ADtAO4A74DxQPRA+QD/QMWBCwEQQRYBHAEigSmBMYE6AQJBSoFSwVvBZMFuAXeBQkGNAZfBooGtwbmBhcHSAd8B7MH7AcmCGMIpQjoCCoJaAmkCd8JFQpCCmsKkQq1CtcK+AoYCzkLWQt2C4oLZAJiAmACXgJcAlsCWwJbAlwCXQJfAmACYwJlAmgCbAJwAnQCegKAAoUCjAKTApoCowKsArgCxQLVAuQC9AICAxADHAMpAzYDQwNPA1oDZANvA3oDhgORA5wDpgOsA7EDtgO9A8cD1gPsAwgEIwQ5BE4EZQR9BJgEtQTWBPoEHQVABWIFhgWpBc4F9QUgBksGdgagBswG+wYrB10HkQfIBwMIPgh8CL8IAwlECYIJvgn5CS8KXQqHCq8K1gr6ChwLPQtfC34LmQusC2QCYgJgAl4CXAJcAlsCXAJdAl4CYAJiAmQCZwJqAm0CcQJ2AnsCgQKHAo0ClAKbAqQCrAK3AsMC0QLgAu4C/AIJAxQDHwMrAzcDQgNMA1cDYgNuA3oDhwOUA54DpwOuA7UDvgPLA90D9gMUBDAERwRcBHMEjASoBMYE6QQOBTMFVwV6BZ4FwQXmBQ0GOAZjBo0GtwbjBhIHQQdyB6YH3wcaCFYIlQjYCBsJXAmaCdYJEQpHCncKoQrLCvMKGAs8C14LfwueC7gLygtkAmMCYAJeAl0CXAJcAlwCXQJfAmECYwJlAmgCawJuAnICdwJ9AoICiAKOApUCnAKkAq0CtgLBAs4C2wLpAvYCAQMMAxUDHwMpAzMDPgNJA1UDYgNvA3wDiQOWA6ADqgO2A8MD0wPnAwEEIAQ8BFQEagSCBJ0EugTaBP0EIwVJBW4FkwW3BdsFAAYoBlIGfQamBs8G+wYqB1kHiQe9B/UHMQhvCK4I8AgzCXMJsAntCSgKXwqOCroK5AoNCzMLVwt6C5wLugvTC+QLZQJjAmACXgJdAlwCXAJdAl4CYAJiAmQCZwJpAm0CcAJ0AngCfgKDAokCjwKWAp0CpQKtArYCwALLAtcC4wLvAvkCAgMKAxIDGwMkAy8DOwNIA1YDZANxA34DjAOaA6gDuAPKA94D9AMPBC0ESQRiBHkElASxBNAE8QQVBTsFYgWHBawF0gX3BRwGRAZuBpcGwAbpBhQHQwdyB6EH1AcMCEkIhwjGCAgJSwmKCccJAwo+CnUKpQrRCvsKJAtLC28Lkwu0C9IL6wv8C2UCYwJhAl8CXQJdAl0CXQJfAmACYwJlAmgCawJuAnECdQJ6An8ChAKKApAClgKeAqUCrAK1Ar4CyQLTAt4C6ALwAvgC/wIGAw4DFgMhAy4DPQNMA1kDZwN1A4QDlAOnA70D1APrAwIEHQQ7BFcEcASKBKcExgTnBAkFLgVVBXsFoAXGBe0FEwY5BmEGiQayBtoGAwcvB10HjAe5B+sHIwhgCJ8I3gggCWEJoAncCRgKUwqKCroK5goQCzkLYAuEC6cLyQvmCwAMEQxlAmMCYQJfAl4CXQJdAl4CYAJhAmMCZgJoAmsCbwJyAnYCewJ/AoUCigKQApcCngKkAqwCtAK9AsYCzwLYAuEC6QLvAvYC/AIDAwwDFgMkAzQDQwNRA18DbgN+A5IDqQPDA94D9wMQBCsESQRlBIAEnAS7BN0E/wQiBUgFbgWUBbkF3wUHBi4GVAZ7BqMGywbzBhsHRwd1B6MH0AcBCDkIdgi1CPQINQl2CbQJ7wkqCmUKmwrLCvcKIQtKC3ALlAu2C9gL9gsPDCAMZQJkAmICYAJfAl4CXgJfAmACYgJkAmcCaQJsAnACcwJ3AnsCgAKFAosCkAKXAp0CpAKrArICuwLDAssC0wLbAuIC6ALuAvUC/AIFAxADHQMtAz0DSwNaA2oDfQOTA60DygPoAwMEHQQ4BFcEdASQBK8E0AT0BBcFOwVhBYcFrQXSBfgFIAZHBmwGkga6BuIGCQcxB1wHiQe3B+QHFQhNCIoIyAgHCUgJiAnFCf8JOApyCqgK2AoECy8LVwt8C58LwQviCwAMGgwrDGYCZAJiAmECYAJfAl8CYAJhAmMCZQJnAmoCbQJwAnQCeAJ8AoEChgKLApEClwKcAqMCqQKwArgCwALHAs4C1QLcAuIC6QLwAvgCAQMMAxoDKQM5A0gDWQNrA4ADmAOzA9MD8gMPBCoERgRmBIYEpATFBOgEDAUwBVQFegWhBccF7AUSBjgGXgaDBqgG0Ab4Bh8HRgdwB5wHyQf2BygIYAidCNsIGQlZCZgJ1QkNCkUKfAqxCuEKDgs5C2ILhguoC8kL6gsIDCEMMgxmAmUCYwJiAmECYAJgAmECYgJkAmYCaAJqAm0CcQJ0AngCfQKCAocCjAKRApYCnAKhAqcCrgK1ArwCwgLJAtAC1gLdAuQC7AL1AgADCwMZAygDOANIA1oDbgOFA54DuwPbA/wDGgQ2BFQEdwSZBLoE3AQABSYFSgVuBZQFuwXhBQYGKwZRBnUGmAa9BuQGDAczB1oHgweuB9oHCAg6CHMIrwjsCCkJaQmnCeMJGgpQCoUKuAroChULQQtpC40LrgvPC+8LDAwmDDcMZwJmAmQCYwJiAmICYgJiAmQCZQJnAmkCawJuAnECdQJ5An0CggKHAowCkQKWApsCoAKmAqwCswK5Ar8CxQLLAtIC2QLgAukC8wL/AgsDGQMoAzgDSQNcA3IDiwOmA8QD5AMEBCMEQQRiBIgErATPBPMEGAU+BWIFhgWsBdMF+gUeBkIGZwaKBqwGzwb1Bh0HRQdrB5MHvgfqBxcISgiCCL4I+wg3CXYJtAnuCSUKWQqNCr4K7AoZC0ULbQuRC7IL0gvxCw4MKAw5DGgCZwJlAmQCYwJjAmMCZAJlAmYCZwJpAmsCbgJxAnUCeQJ9AoIChwKMApEClgKbAp8CpQKqArACtgK7AsECxwLOAtUC3QLmAvEC/QILAxoDKgM7A0wDYAN3A5EDrQPMA+wDDQQtBE4EcQSbBMIE5gQLBTEFVgV7BZ8FxQXsBRIGNgZZBnwGnwa/BuIGBwcuB1UHfAekB84H+QcmCFgIkAjMCAgJRAmBCb4J+AkuCmEKkwrDCu8KGwtGC24Lkwu0C9ML8gsODCgMOgxoAmgCZgJlAmUCZAJlAmUCZgJnAmgCagJsAm4CcQJ1AnkCfgKDAocCjAKRApUCmgKfAqMCqAKuArMCuAK+AsQCywLRAtgC4gLtAvoCCQMaAy0DPgNQA2QDfAOYA7UD1AP1AxcEOQRcBIMErwTZBP8EJAVKBXAFlQW5Bd8FBgYrBk4GcAaTBrQG1Ab1BhkHPwdmB4wHtAfeBwkINQhmCJ0I2AgUCU8JiwnHCQAKNQpoCpgKxgrxChsLRQttC5MLtAvTC/ELDQwnDDkMaQJoAmcCZwJmAmYCZgJmAmcCaAJpAmoCbAJuAnECdQJ5An4CgwKHAowCkQKVApoCngKiAqYCqwKwArUCuwLBAsgCzgLVAt4C6gL4AggDGwMvA0MDVQNpA4IDngO9A9wD/gMiBEcEbASWBMYE8QQYBT4FZAWKBa8F0wX5BSAGRAZlBoYGqAbJBugGCAcrB1AHdQebB8MH7QcYCEMIcgioCOIIHQlXCZIJzQkFCjoKawqbCsgK8AoYC0ELaQuPC7ALzwvtCwkMIww2DGoCaQJoAmgCZwJnAmcCZwJoAmkCaQJrAmwCbgJxAnUCeQJ9AoIChwKMApAClQKZAp0CoQKlAqkCrgKzArkCvwLFAssC0gLbAucC9QIHAxwDMgNHA1oDbwOIA6UDxAPlAwkELwRXBH8ErATdBAoFMgVYBX4FpAXJBe0FEwY4BlsGfAabBrwG3Ab7BhoHOwdfB4QHqQfRB/oHJAhOCH0IsQjqCCMJWwmVCc8JBgo6CmsKmgrGCu0KEws7C2MLiAupC8gL5gsCDB0MMAxqAmoCaQJoAmgCaAJoAmgCaQJpAmoCawJsAm4CcQJ1AnkCfQKCAocCiwKPApQCmAKcAp8CowKnAqwCsQK2ArwCwwLJAtAC2QLlAvQCBgMcAzQDSwNgA3YDkAOtA80D7wMVBD8EaQSUBMME9gQkBUwFcgWYBb4F4wUHBiwGUQZzBpIGsQbQBu8GDQcrB0wHbweSB7cH3QcFCC4IWAiFCLgI7wgmCV0JlQnOCQQKNwpnCpUKwArnCgwLMwtaC34Lnwu+C9sL+QsUDCgMagJqAmkCaQJpAmkCaQJpAmkCaQJqAmsCbAJuAnECdAJ4An0CgQKGAooCjgKSApYCmgKeAqECpQKqAq4CtAK6AsECxwLOAtgC5AL0AgcDHQM2A08DZgN9A5gDtgPXA/sDJARQBH4ErATcBBAFPgVmBYwFswXZBf4FIgZGBmkGigaoBsYG5AYCBx8HPAdcB34HoQfDB+gHDgg2CF8IjAi9CPIIJglbCZIJygn/CTAKXwqNCrcK3goDCykLTwtyC5ILsQvPC+0LCQwdDGoCagJpAmkCaQJpAmkCaQJpAmkCagJqAmwCbgJwAnMCdwJ8AoAChQKJAo0CkQKVApgCnAKgAqQCqAKtArICuAK/AsYCzgLYAuUC9QIIAx8DOQNTA2sDhAOgA8AD4gMIBDMEYgSSBMIE9AQpBVcFfwWmBcwF8wUXBjoGXQZ/Bp8GvQbbBvgGFAcwB00HbAeNB68HzwfxBxYIPAhkCJAIwAjxCCQJVwmMCcMJ9gknClUKgQqrCtIK+AoeC0MLZQuEC6MLwgvhC/4LEgxpAmkCaQJpAmkCaQJpAmkCaQJpAmkCagJrAm0CbwJzAnYCewJ/AoQCiAKLAo8CkwKXApoCngKiAqcCqwKxArcCvgLGAs4C2QLnAvcCCgMiAzwDVwNxA4wDqQPKA+0DFQRDBHQEpQTWBAkFPwVuBZcFvQXkBQoGLQZPBnAGkgayBtAG7QYKByYHQAdcB3sHmwe7B9oH+gccCEAIZwiRCL4I7ggeCVAJhAm6CewJHApJCnUKngrFCusKEQs2C1gLdwuXC7cL1gvzCwgMaQJpAmkCaAJoAmgCaAJoAmgCaQJpAmkCagJsAm4CcQJ1AnkCfgKCAoYCigKNApEClQKZAp0CoQKmAqoCsAK3Ar4CxgLQAtwC6gL7Ag4DJgNAA1sDdgOTA7ID1QP6AyMEUgSEBLYE6AQcBVMFgwWsBdMF+QUeBkEGYQaBBqIGwgbhBv4GGwc2B1AHbAeJB6gHxQfjBwEIIQhDCGcIjgi6COgIFwlHCXoJrgngCQ8KOwpnCpAKtwrdCgMLKAtLC2sLiwusC8sL6Qv+C2gCaAJoAmgCaAJoAmgCaAJoAmgCaAJoAmkCawJtAnACdAJ4AnwCgAKEAogCiwKPApMClwKcAqACpQKqArACtwK+AscC0QLeAu4C/wITAysDRQNgA3wDmgO8A+EDCAQyBGIElATGBPgELAVlBZYFwQXpBQ8GMgZTBnIGkgazBtMG8QYPBywHRwdhB3sHlwezB88H6wcHCCUIRAhlCIoIswjfCA0JPAluCaEJ0gkACiwKWAqBCqgKzQr0ChoLPgtgC4ELogvBC98L9AtmAmYCZgJmAmYCZgJmAmYCZgJmAmYCZwJnAmkCawJuAnICdgJ6An4CggKFAokCjQKRApYCmwKgAqUCqgKwArcCvwLIAtMC4QLxAgQDGQMwA0oDZQOCA6IDxQPsAxQEQARvBKIE1AQFBTsFdQWoBdQF/AUiBkUGZQaDBqIGwwbiBgAHHgc7B1YHcAeJB6MHvgfYB/EHDAgoCEUIYgiECKoI1QgCCTAJYQmTCcMJ8AkdCkgKcgqYCr4K5QoMCzELVAt2C5gLuAvVC+oLZQJlAmUCZQJlAmUCZQJlAmUCZQJlAmUCZgJnAmkCbAJwAnQCeAJ7An8CgwKHAosCjwKUApoCnwKlAqoCsQK4AsACyQLVAuMC9QIIAx0DNQNPA2sDiAOpA84D9gMgBEwEewStBN8EEgVIBYMFtwXjBQwGMgZWBnYGlAazBtIG8QYOBysHSAdjB3wHlQetB8YH3wf2Bw8IKQhDCF4IfQiiCMsI9ggjCVMJgwmyCd8JDAo4CmIKiQqvCtcK/gokC0gLawuNC60LygveC2MCYwJjAmMCYwJjAmMCYwJjAmMCYwJjAmQCZQJoAmoCbQJxAnUCeQJ8AoAChAKIAo0CkwKZAp8CpQKrArECuQLBAsoC1gLlAvcCDAMiAzkDVANwA48DsQPYAwEEKgRWBIYEuATrBB4FVQWRBcYF8wUcBkMGaAaJBqcGxQbjBgAHHAc4B1UHcAeIB58HtwfOB+QH+gcRCCkIQAhZCHYImAjACOoIFQlDCXEJnwnMCfkJJgpSCnoKoArICu8KFQs6C14LgQuiC74L0QthAmECYQJhAmECYQJhAmECYQJhAmECYgJiAmQCZgJoAmsCbgJyAnUCeQJ9AoEChgKLApEClwKeAqUCqwKyArkCwgLLAtYC5gL5Ag4DJQM9A1gDdQOWA7kD4QMKBDQEYASQBMME9wQrBWQFoQXWBQMGLAZUBnoGnAa7BtkG9gYRBysHRQdhB3sHkwepB78H1QfpB/0HEggnCD0IVAhvCI8ItQjdCAYJMglfCYwJuAnlCRQKQQpqCpEKuQrgCgYLKwtQC3ULlQuxC8QLYAJgAmACYAJgAmACYAJgAmACYAJgAmACYQJiAmQCZgJpAmwCbwJyAnYCegJ+AoMCiQKPApYCnQKkAqsCsgK6AsICzALXAuYC+gIPAycDQANcA3oDmwPAA+gDEwQ9BGkEmQTNBAIFOAVyBbAF5QUSBjsGZAaKBq4GzQbrBgcHIQc5B1IHbAeFB5wHsQfGB9kH7Af+BxEIJQg5CE8IaAiHCKsI0Aj3CCEJTQl4CaQJ0gkBCi8KWQqCCqoK0Qr4Ch0LRAtpC4sLpgu5C14CXgJeAl4CXgJeAl4CXgJeAl4CXgJeAl8CYAJiAmQCZgJpAm0CcAJzAncCfAKBAocCjgKVApwCowKqArICugLDAswC2ALnAvoCEAMnA0EDXgN+A6ADxgPvAxsERgRyBKME1wQOBUYFgQXABfUFIgZLBnMGmga9Bt0G/AYYBzAHRwdfB3cHjwelB7gHywfdB+4H/gcPCCIINghKCGEIfwigCMQI6QgRCTsJZQmRCb4J7gkdCkgKcgqbCsMK6goRCzgLXwuBC54LsQtdAl0CXQJdAl0CXQJdAl0CXQJdAl0CXQJeAl8CYAJiAmUCZwJqAm4CcQJ1AnoCgAKGAo0CkwKbAqICqQKxAroCwwLNAtgC5wL6AhADJwNCA2ADgQOkA8sD9gMiBE4EewStBOIEGgVTBZAF0AUGBjMGWwaCBqgGywbrBgoHJwdAB1YHbAeCB5kHrAe+B88H3wfuB/0HDQgfCDEIRAhbCHYIlQi3CNoIAAkoCVIJfQmqCdoJCgo2CmAKigq1Ct0KBQstC1ULeAuWC6oLXAJcAlwCXAJcAlwCXAJcAlwCXAJcAlwCXQJeAl8CYQJjAmYCaQJsAm8CcwJ4An4ChQKLApICmQKgAqgCsAK5AsMCzQLZAucC+gIPAycDQwNiA4QDqAPQA/sDKQRXBIUEtwTtBCYFYQWeBd8FFgZDBmwGkga3BtgG+QYYBzUHTgdkB3gHjgeiB7QHxAfTB+AH7Qf6BwoIGwgtCD8IVAhtCIsIqgjLCO8IFgk/CWkJlgnGCfUJIgpOCnoKpgrRCvoKIwtLC3ALjgujC1sCWwJbAlwCXAJcAlwCXAJcAlwCXAJcAl0CXgJfAmECYwJlAmgCagJuAnICdwJ9AoMCiQKQApcCnwKnAq8CuQLDAs0C2ALnAvoCDwMoA0UDZQOIA60D1QMBBDAEXwSNBMAE9wQxBW0FqwXtBSQGUgZ7BqEGxQbmBgUHJAdCB1sHcQeEB5gHqge6B8gH1QfgB+wH+AcGCBcIKAg5CE0IZQiBCJ4IvQjfCAUJLAlWCYMJsgniCQ8KPAppCpgKxArvChkLQQtnC4YLnAtbAlsCWwJbAlwCXAJcAlwCXAJcAlwCXAJdAl0CXwJgAmICZAJnAmkCbQJxAnUCewKBAocCjgKVAp0CpQKuArgCwgLMAtgC5gL5AhADKQNHA2kDjQOxA9oDBwQ2BGYElQTIBAAFOgV2BbUF9wUvBl4GiAavBtIG8gYRBzAHTQdmB3sHjgehB7EHvwfLB9UH4AfpB/QHAggSCCIIMghFCF0IdwiTCLAI0AjzCBoJQwlwCZ8Jzwn8CSoKWgqKCrgK4woOCzcLXQt9C5MLWgJbAlsCXAJcAlwCXAJdAl0CXQJdAl0CXQJeAl8CYAJiAmQCZgJpAmwCbwJ0AnkCfwKFAowClAKcAqUCrgK4AsECywLXAuYC+gIRAywDSwNuA5IDtwPfAwwEPARsBJwEzwQHBUEFfQW8Bf4FNwZnBpIGugbeBv4GHAc6B1YHbweDB5YHpwe2B8IHzAfVB90H5gfxB/0HCwgbCCoIPQhTCG0IhwiiCMAI4ggHCTAJXAmMCbsJ6gkZCkoKewqqCtYKAQsqC1ALcQuHC1sCWwJcAlwCXQJdAl0CXQJdAl4CXgJeAl4CXwJgAmECYgJkAmYCaAJrAm8CcwJ4An0CgwKKApMCmwKkAq0CtwLBAssC1gLmAvoCEwMwA1ADcwOXA7wD5AMRBEEEcQSgBNQEDAVGBYIFwQUCBjwGbQaZBsMG6AYJByYHQwdeB3UHiQebB6wHuQfDB8sH0wfaB+MH7Af4BwUIEwgiCDQISQhiCHsIkwivCNAI9AgcCUgJdwmnCdYJBwo5CmsKmgrHCvEKGwtAC2ELdwtbAlwCXAJdAl4CXgJeAl8CXwJfAl8CXwJfAmACYQJiAmMCZQJmAmgCawJuAnICdwJ8AoICiQKRApoCowKtArcCwQLLAtcC5wL8AhYDMwNTA3cDmwPAA+gDFQRFBHQEowTXBA4FSQWFBcMFBQY/BnAGngbJBu8GEQcvB0sHZAd7B44HnweuB7sHwwfKB9AH1wffB+gH8gf+BwsIGggqCD8IVghtCIUInwi/COIICQk1CWMJlAnECfUJKApbCosKtwrhCgoLLwtPC2ULWwJcAl0CXgJfAl8CYAJgAmACYAJgAmACYQJhAmICYwJkAmUCZwJpAmsCbgJyAnYCewKBAogCkQKZAqMCrAK3AsICzQLZAuoC/wIZAzYDVgN5A54DwwPrAxgERwR1BKQE1wQPBUkFhQXEBQcGQAZxBp8GygbyBhQHMwdPB2gHfgePB58Hrge5B8EHxwfMB9IH2gfiB+0H+AcECBEIIAgzCEgIXgh1CJAIrgjRCPcIIQlPCYAJsQnkCRgKSwp6CqYKzwr3ChsLOwtRC1wCXQJeAl8CYAJhAmECYgJiAmICYgJiAmICYwJkAmQCZQJmAmgCaQJrAm4CcgJ2AnsCgQKIApACmQKiAqwCtwLDAs8C3QLuAgMDHAM4A1cDegOeA8QD7AMYBEYEcwSiBNQEDAVGBYMFwgUFBj4GbgabBsYG7gYSBzIHTwdoB3wHjQebB6gHswe7B8AHxQfLB9IH2wflB/AH/AcICBUIJQg4CE0IZAh/CJ0IvwjjCAwJOglrCZ0J0AkFCjgKaAqTCrsK4QoECyQLOwtdAl4CXwJgAmICYgJjAmQCZAJkAmQCZAJkAmQCZQJmAmYCZwJpAmoCbAJuAnICdgJ7AoACiAKQApgCoQKrArcCxALRAuAC8gIHAx4DOQNXA3kDngPDA+sDFwRDBG8EnATOBAUFQAV8BbwF/wU3BmcGkga8BuQGCQcqB0gHYQd1B4QHkgeeB6kHsAe2B7sHwQfIB9EH2wfnB/IH/QcJCBcIKAg8CFMIbgiNCKwIzwj2CCQJVQmHCbsJ8AkkClQKfgqlCsoK7QoNCyQLXgJfAmACYgJjAmQCZQJlAmUCZQJmAmYCZgJmAmYCZwJoAmgCaQJrAmwCbwJyAnYCewKAAocCjwKXAqACqwK3AsUC0wLiAvQCCQMgAzkDVwN4A5wDwQPpAxMEPgRoBJQExQT8BDYFcgWxBfQFKwZaBoQGrQbUBvkGGwc5B1MHZwd2B4IHjweZB6EHpwetB7QHvAfFB9AH2wfnB/EH/QcKCBoILAhDCF8IfQibCLwI4ggPCUAJcgmmCdsJDwo/CmgKjgqzCtYK9woPC18CYAJiAmMCZAJmAmYCZwJnAmcCZwJnAmcCZwJoAmgCaQJpAmoCawJtAm8CcgJ2AnsCgAKHAo4ClgKfAqoCtwLFAtQC5AL2AgoDIAM5A1YDdgOZA74D5AMMBDYEXwSJBLkE7gQnBWMFoQXiBRkGRgZvBpcGvgbiBgMHIQc7B08HXwdsB3gHgweLB5IHmQeiB6wHtgfBB80H2AfkB+8H/AcMCB4INAhPCGwIigipCM4I+ggqCVsJjwnECfgJJwpRCncKnArACuEK+gpgAmECYwJlAmYCZwJoAmgCaQJpAmgCaAJoAmgCaQJpAmkCagJqAmsCbQJvAnICdgJ6AoAChwKOApYCngKpArYCxALTAuMC9QIKAyADOANUA3QDlgO5A90DBAQrBFIEewSpBN0EFAVOBYsFygX/BSsGUwZ6BqAGwwbjBgAHGwcwB0AHTwdcB2cHcAd3B4AHiweWB6IHrge7B8cH0wffB+0H/QcPCCUIPwhbCHcIlgi6COQIEwlDCXYJqwneCQ4KOApfCoUKqgrNCuYKYQJjAmQCZgJoAmkCagJqAmoCagJqAmkCaQJpAmkCaQJqAmoCawJsAm0CbwJyAnYCegKAAoYCjgKVAp4CqAK1AsQC0wLjAvUCCgMgAzgDUwNxA5EDsgPUA/kDHgREBGoElgTIBP0ENQVvBasF3wUKBjIGWQZ9Bp8GvQbaBvQGCgccBywHOgdGB1AHWQdjB28HfQeLB5gHpQeyB78HzgfdB+4HAQgWCC4ISQhlCIMIpgjPCPwILAleCZIJxQn1CR8KSApwCpYKuQrTCmMCZAJmAmgCaQJqAmsCawJrAmsCagJqAmoCaQJpAmoCagJqAmsCbAJtAm8CcgJ2AnsCgAKHAo4ClgKeAqkCtQLDAtIC4wL1AgsDIQM5A1IDbgOLA6kDygPsAxAEMwRYBIEEsATjBBgFTwWJBbsF5QUNBjMGVwZ4BpUGsQbLBuIG9QYGBxUHIgctBzgHRAdSB2EHcAd/B44HnAerB7sHzAfeB/EHBggdCDcIUghwCJIIuwjnCBYJRwl7Ca4J3QkJCjMKXAqDCqcKwAplAmYCaAJpAmsCbAJsAmwCbAJsAmsCagJqAmkCaQJqAmoCagJrAmwCbQJvAnICdgJ7AoECiAKPApcCoAKqArYCwwLSAuMC9wINAyQDOgNRA2oDhAOgA74D3gMABCIERARrBJYExgT3BCwFYwWSBbwF4wUJBi0GTgZrBocGoQa4BswG3QbuBvwGCQcVByMHMgdCB1MHYwd0B4QHlAelB7gHzAffB/QHCwglCD8IXQh/CKcI0wgCCTMJZgmZCcgJ9AkfCkoKcgqVCq4KZwJoAmoCawJtAm0CbgJuAm0CbAJrAmoCagJpAmkCaQJpAmoCagJrAm0CbwJzAncCfAKCAokCkQKZAqICrAK3AsQC0wLlAvoCEQMnAzwDUANmA3wDlQOxA9AD8AMPBC8EUgR6BKYE1AQFBTkFZwWPBbYF3AUABiAGPgZaBnQGiwafBrEGwgbSBuAG7wb+Bg4HHwcxB0MHVgdpB3oHjQehB7YHygfgB/gHEQgsCEkIawiTCL8I7ggfCVIJhAm0CeAJDQo4CmAKgwqbCmkCagJsAm0CbgJvAm8CbwJuAm0CawJqAmkCaAJoAmgCaQJpAmoCawJtAm8CcwJ4An0ChAKLApMCnAKlAq8CugLGAtUC6AL9AhQDKgM9A08DYQN1A4sDpAPBA98D/AMZBDkEXQSFBK8E3QQNBTkFYAWGBawF0AXxBQ4GKgZEBlsGbwaBBpQGpQa1BsUG1gboBvkGDAcgBzYHSwdfB3IHhwedB7MHygfjB/0HGAg1CFcIfwisCNsIDAk/CXEJoAnOCfsJKApQCnMKigpsAm0CbgJwAnACcQJxAnACbwJtAmsCagJoAmgCZwJnAmgCaAJpAmsCbAJvAnMCeQJ/AoUCjQKVAp8CqAKyArwCyQLYAusCAAMXAysDPQNNA10DbQOBA5gDsgPOA+kDBAQhBEEEZQSMBLUE4wQNBTMFWAV9BaAFwAXeBfoFFAYqBj0GUAZjBnYGiAabBq0GwAbTBucG/QYVBy0HQgdXB20HhAecB7QHzgfqBwYIJAhGCG4ImgjICPkILAlfCY8JvQnrCRkKQgpkCnwKbgJvAnECcgJyAnICcgJxAm8CbQJrAmkCaAJmAmYCZgJnAmcCaQJqAmwCbwJ0AnoCgAKHAo8CmAKhAqsCtAK/AswC2wLtAgIDGAMrAzwDSgNYA2cDeAOMA6QDvgPXA+4DCAQlBEUEaASOBLkE4AQFBSkFTAVuBY0FqgXGBd8F9QUJBhwGMAZEBlgGbAaBBpUGqQa/BtcG8gYMByMHOQdRB2oHgwedB7gH1Qf0BxMINgheCIkItgjmCBkJTAl9CawJ3AkKCjMKVwpvCnECcgJzAnQCdAJ0AnMCcgJwAm0CawJoAmcCZQJlAmUCZQJmAmgCaQJsAm8CdAJ7AoICiQKRApoCowKtArcCwgLPAt8C8QIEAxgDKgM5A0cDVANhA3ADgQOWA60DxAPZA+8DCQQlBEQEZwSOBLME1gT4BBoFOQVXBXIFjQWmBbwFzwXjBfgFDgYkBjoGUAZnBn0GlAavBswG5wYABxkHMgdNB2gHgwegB8AH4AcBCCUITAh2CKMI0ggFCTgJawmbCcsJ+gklCkkKYwp0AnUCdgJ2AnYCdgJ1AnMCcAJtAmoCaAJmAmQCYwJkAmQCZQJnAmkCawJvAnQCewKDAosCkwKcAqYCsAK6AsYC1ALjAvQCBgMYAygDNwNEA1EDXQNpA3gDigOeA7IDxAPXA+0DBgQiBEEEZgSIBKkEyQToBAYFIQU7BVUFbgWDBZcFqwXBBdgF8AUIBiAGOQZRBmoGhgalBsIG3Qb3BhMHMAdNB2oHigerB84H8AcVCDwIZQiRCL8I8ggnCVoJiwm8CewJFwo9ClcKdgJ3AngCeAJ4AncCdgJ0AnECbQJqAmcCZQJjAmICYgJjAmQCZgJoAmsCbwJ0AnwChAKMApQCngKoArICvgLKAtgC5wL3AggDGAMoAzUDQgNPA1oDZANwA38DkQOhA7EDwQPTA+gDAQQdBD8EXwR9BJsEuATUBO4EBgUfBTcFTQVhBXUFjAWlBb0F1wXxBQwGJgZBBl8GfwadBrkG1QbzBhMHMgdSB3QHmAe8B98HBQgsCFYIgQivCOIIFwlMCX4JrwnfCQsKMgpNCnkCeQJ6AnoCeQJ4AncCdAJxAm0CagJmAmQCYgJhAmECYgJkAmYCaAJrAm8CdAJ8AoQCjAKVAp8CqQK1AsECzwLdAusC+gIJAxkDKAM1A0EDTQNWA18DaQN1A4MDkAOdA6oDuQPLA98D+QMYBDUEUQRsBIcEoQS6BNEE6QQABRUFKQU/BVcFcAWKBaUFwQXeBfoFFwY2BlcGdgaTBrAG0QbzBhYHOQdeB4MHqAfNB/IHGwhFCHEIoAjTCAkJPQlwCaIJ0gn+CSUKQAp7AnsCewJ7AnoCeQJ3AnQCcQJtAmkCZgJjAmECYAJgAmECYwJmAmgCawJvAnQCewKDAowClQKfAqoCtgLEAtIC4ALuAvwCCwMaAygDNAM/A0oDUgNZA2EDagN1A38DiAOTA58DrQO/A9UD8QMLBCQEOwRUBGwEhASaBLAExgTbBPEEBwUgBToFVAVxBY4FrQXLBeoFCgYsBksGaQaIBqsG0Qb4Bh4HRQdsB5IHtwfeBwgIMwhgCI8Iwwj5CC4JYAmSCcIJ7wkWCjEKfAJ8AnwCfAJ7AnoCeAJ1AnECbQJpAmUCYgJgAl8CYAJhAmMCZQJoAmsCbwJ1AnsCgwKLApQCnwKqArcCxALTAuIC8AL+AgwDGgMnAzIDPANFA0wDUgNYA14DZgNtA3QDfQOGA5IDoQO0A80D4wP4AwwEIQQ3BE0EYgR3BIwEogS3BM8E6AQDBR4FOwVaBXsFmwW7BdwF/gUeBj4GXwaEBq0G1wYAByoHUwd7B6EHyAfzByAITgh/CLMI6AgdCU4JfwmvCdsJAgodCn0CfQJ9An0CewJ6AncCdAJxAmwCaAJlAmICYAJfAl8CYQJjAmYCaQJsAnACdQJ7AoICigKTAp0CqAK1AsMC0gLiAvEC/wINAxoDJQMvAzcDPgNEA0gDTQNSA1gDXQNjA2sDcwN9A4oDmwOvA8ID0wPjA/QDCAQcBDAERARZBG4EhQScBLYE0QTsBAkFKgVMBW0FjwWxBdMF9QUWBjkGYQaMBrcG4gYPBzoHYweLB7QH4AcPCD0IbgiiCNcICgk7CWsJmgnGCewJBwp+An4CfQJ9AnsCeQJ3AnQCcAJsAmgCZAJhAl8CXgJfAmECYwJmAmkCbAJwAnUCewKCAokCkQKaAqUCsQK/As8C4ALwAv8CDQMYAyIDKQMvAzUDOgM9A0ADRANJA04DVANbA2MDbAN3A4UDlgOlA7IDvgPMA90D7wMBBBQEKQQ+BFUEbQSHBKEEvQTaBPsEHgVBBWMFhgWpBcwF8AUWBj8GawaWBsMG8QYfB0sHdQegB80H/AcrCFwIjwjDCPUIJAlUCYIJrQnTCe4JfgJ+An0CfAJ7AnkCdgJzAm8CawJnAmMCYQJfAl4CXwJhAmMCZgJqAm0CcQJ2AnsCgQKIAo8CmAKiAq0CuwLKAtsC7QL9AgoDFQMcAyIDJgMrAy8DMQMzAzYDOgM/A0UDTANUA1wDZgNyA38DiwOUA5wDpwO0A8QD1QPnA/sDEQQnBD8EWQR0BI8ErATNBPEEFQU5BVwFgAWlBcsF8wUdBkkGdQaiBtIGAgcxB10Hige4B+cHFghHCHoIrQjeCAwJOgloCZIJuAnTCX4CfQJ9AnsCegJ4AnUCcgJuAmoCZgJjAmACXwJeAl8CYQJkAmcCawJuAnICdwJ8AoEChwKOApYCngKpArYCxQLWAugC+AIGAw8DFQMaAx0DIQMkAyUDJwMpAy0DMQM3Az8DRgNOA1YDYANqA3MDeAN+A4YDkQOeA60DvwPSA+cD/QMVBC8ESgRlBIIEowTHBOwEEQU1BVoFgQWoBdEF/AUoBlMGgQayBuUGFgdEB3IHogfRBwAIMQhkCJYIxgjzCCEJTgl5CZ4JuQl9An0CfAJ6AnkCdwJ0AnECbQJqAmYCYgJgAl8CXgJgAmICZQJoAmwCcAJ0AngCfQKCAocCjQKUApwCpgKyAsEC0QLiAvIC/wIIAw4DEQMVAxgDGgMbAxwDHQMgAyUDKgMxAzkDQANHA04DVgNbA18DYgNoA3IDfQOLA5sDrQPBA9cD7wMJBCQEPgRbBHwEoQTHBOwEEQU4BV8FhwWxBdwFCAYzBmEGlAbIBvsGKwdaB4oHugfpBxoITAh+CK4I2wgICTYJYAmGCaEJfQJ8AnsCeQJ3AnUCcwJwAmwCaQJlAmICYAJeAl8CYAJiAmUCaQJtAnECdQJ5An4CggKHAo0CkwKaAqMCrwK9AswC2wLpAvYC/wIFAwkDDAMPAxEDEQMSAxMDFAMYAx0DIwMqAzADNgM7A0ADRANGA0gDTQNVA18DawN5A4oDnQOyA8oD5AP/AxkENgRXBHwEogTIBO8EFwU/BWYFkAW6BeYFEwZBBnQGqgbeBg8HPwdwB6AH0AcACDMIZQiUCMEI7wgcCUcJbQmHCXwCewJ6AngCdgJ0AnECbgJrAmgCZAJhAl8CXgJfAmACYwJmAmoCbgJyAnYCegJ+AoMChwKNApICmQKiAqwCuQLGAtMC4ALrAvQC+wIAAwMDBgMHAwgDCAMIAwkDCwMPAxUDGwMgAyQDJwMrAy0DLgMwAzUDPANFA08DWwNqA3wDkAOnA8ED3AP3AxQENQRZBH8EpQTNBPYEHgVGBW4FmQXFBfIFIgZVBosGwAbzBiQHVQeGB7YH5gcZCEsIeginCNQIAgksCVIJbQl7AnoCeQJ3AnUCcgJwAm0CagJnAmMCYQJfAl4CXwJhAmMCZwJrAm8CcwJ3AnsCfwKDAogCjAKSApgCoAKpArQCwALMAtYC4ALpAvAC9gL6Av0C/gL+Av4C/QL9Av8CAgMHAwwDEAMTAxYDGAMaAxsDHQMhAygDLwM3A0IDTwNgA3MDigOjA74D2QP2AxcEOgRgBIYErgTXBAAFJwVPBXoFpwXVBQQGOAZvBqQG2AYKBz0HbgedB84HAAgxCGAIjQi6COcIEQk3CVEJegJ5AncCdQJzAnECbgJsAmkCZgJjAmACXgJeAl8CYQJkAmcCbAJwAnQCeAJ8AoAChAKIAowCkQKXAp4CpgKwAroCxALNAtYC3gLmAuwC8ALzAvQC9ALzAvIC8gLyAvUC+QL9AgEDBAMGAwgDCQMLAw0DEQMWAxwDIwMsAzgDRwNaA3ADiAOjA74D2wP7Ax4EQgRoBI8EuQThBAkFMgVdBYsFuAXoBRwGUwaKBr4G8gYlB1cHhwe3B+gHGAhFCHEInAjICPIIGAkyCXkCeAJ2AnQCcgJvAm0CagJoAmUCYgJfAl4CXQJeAmACYwJnAmwCcAJ0AngCfAKAAoQChwKLApAClQKcAqMCqwK0ArwCxALMAtMC2wLgAuUC6ALpAugC5wLmAuUC5gLoAusC7gLxAvQC9gL4AvoC/AL+AgIDBQMKAw8DFwMiAzEDQgNXA28DiQOjA8ED4QMDBCYESgRwBJkEwgTrBBUFQQVvBZ4FzQUBBjgGcAamBtsGEAdCB3EHoAfQB/4HKQhTCHwIpwjPCPQIDgl4AnYCdAJyAnACbgJrAmkCZgJjAmECXgJdAl0CXgJgAmMCZwJrAm8CdAJ4AnwCfwKDAoYCigKPApMCmQKfAqYCrgK1ArwCwgLJAtAC1QLZAtwC3QLcAtsC2QLZAtkC2wLdAuAC4gLlAucC6gLsAu8C8QLzAvYC+gL/AgYDEAMeAy4DQgNYA3IDjAOqA8oD6wMNBC8EVAR9BKYE0AT7BCkFWAWGBbYF6gUhBloGkQbHBvwGLgddB4sHuAflBw4INQhcCIUIqwjPCOkIdgJ1AnMCcQJuAmwCagJoAmUCYgJgAl0CXAJcAl0CXwJiAmYCagJvAnMCdwJ7An8CggKFAokCjQKRApYCnAKiAqgCrgK0AroCwALFAsoCzgLQAtEC0ALPAs0CzQLNAs4C0ALSAtUC1wLZAtwC3wLhAuQC5gLpAuwC8QL4AgIDDwMeAzADRgNeA3kDlgO2A9cD+AMZBD0EZQSOBLgE5QQUBUQFcwWjBdcFDwZIBn8GtgbrBh0HSwd3B6IHzQf0BxkIPghkCIkIqwjDCHQCcwJxAm8CbQJrAmgCZgJkAmECXgJcAlsCWwJcAl4CYQJlAmkCbQJxAnUCeQJ9AoEChAKIAosCkAKUApkCngKjAqkCrgKzArcCvAK/AsICxALFAsQCwwLCAsICwgLDAsQCxgLIAskCzALOAtEC1ALWAtkC3ALfAuUC7QL3AgIDEAMhAzUDTQNnA4QDpAPFA+UDBgQqBFEEegSlBNIEAgUzBWQFlAXJBQAGOQZwBqYG3AYNBzkHYweMB7UH2wf/ByEIRAhmCIYInQhyAnECbwJtAmsCaQJnAmQCYgJfAl0CWwJaAloCWwJdAmACYwJnAmsCbwJzAncCewJ/AoIChgKKAo4CkgKWApsCnwKkAqgCrAKwArMCtgK4ArkCuQK5ArgCtwK3ArgCuAK5ArsCvAK9Ar8CwQLDAsYCyALLAs8C0wLaAuMC7QL4AgQDEwMnAz4DWAN1A5QDtQPWA/YDGgRBBGoElQTCBPMEJQVXBYkFvgX1BSwGYwaYBs0G/QYoB08HdgedB8IH5AcECCQIQwhgCHYIcAJuAm0CawJpAmcCZQJjAmACXgJbAlkCWAJYAlkCWwJeAmECZQJpAm0CcQJ1AnkCfQKAAoQCiAKMAo8CkwKYApwCoAKjAqcCqgKsAq4CrwKwArACsAKvAq8CrwKvAq8CsAKxArICswK0ArUCtwK5ArwCvwLEAsoC0QLaAuUC7wL6AggDGwMyA0sDaAOIA6kDygPrAw4ENgRfBIkEtgTnBBsFTgWBBbYF7QUjBlgGjAbABu8GFwc8B2EHhgepB8kH6AcFCCEIPAhQCG0CbAJqAmkCZwJlAmMCYQJfAlwCWgJYAlYCVgJXAlkCXAJfAmMCZwJqAm4CcgJ3AnoCfgKCAoYCigKNApEClQKZAp0CoAKjAqUCpwKpAqkCqgKqAqkCqQKoAqgCqAKpAqoCqgKrAqsCrAKtAq8CsQKzArcCvALCAsoC1ALfAukC8wIBAxMDKQNDA2ADgAOhA8ED4gMGBC4EVwSBBK4E3wQTBUcFewWxBegFHQZQBoMGtQbiBgkHKwdOB3AHkQewB8wH5wcBCBkIKwhqAmkCaAJnAmUCYwJhAl8CXQJaAlgCVgJVAlQCVQJXAloCXQJgAmQCaAJsAnACdAJ4AnwCgAKEAogCjAKPApMClwKaAp0CoAKjAqQCpgKmAqYCpgKlAqUCpAKkAqQCpAKlAqUCpgKmAqcCqAKpAqsCrgKxArYCvQLFAtAC2gLkAu4C+wINAyQDPQNbA3oDmwO7A9wDAAQoBFEEewSoBNkEDgVCBXYFrAXjBRcGSQZ6BqoG1gb7BhsHOwdaB3kHlQewB8kH4Qf2BwYIaAJnAmYCZAJjAmECXwJdAlsCWQJWAlQCUwJSAlMCVQJXAloCXgJiAmUCaQJtAnECdQJ5An4CggKGAooCjgKRApUCmAKbAp4CoQKjAqQCpQKkAqQCowKiAqECoQKgAqACoQKiAqICowKjAqUCpgKoAqoCrgKyArkCwQLLAtYC4ALqAvcCCQMgAzoDVwN2A5cDtwPYA/wDIwRMBHYEowTVBAkFPQVxBagF3gURBkEGcQafBskG7AYKBycHRAdfB3gHkQepB78H0wfhB2UCZAJjAmICYQJfAl4CXAJZAlcCVAJSAlECUQJRAlMCVQJYAlwCXwJiAmYCagJuAnMCdwJ8AoAChAKIAowCkAKTApcCmgKdAqACogKkAqQCpAKjAqICoQKfAp8CngKeAp4CnwKgAqACoQKiAqQCpgKoAqsCsAK1Ar0CxwLSAtwC5wL1AgcDHQM3A1MDcwOUA7QD1QP5AyAESQRzBKAE0QQFBTkFbQWjBdkFCwY6BmgGlAa8Bt0G+QYUBy4HRgddB3QHiwefB7AHvQdiAmICYQJgAl8CXgJcAloCWAJVAlMCUQJQAk8CUAJRAlMCVgJZAl0CYAJjAmcCbAJwAnUCeQJ+AoIChwKKAo4CkgKWApkCnAKgAqICpAKlAqQCowKhAqACngKdAp0CnAKdAp0CngKfAqACoQKiAqQCpwKqAq0CswK6AsMCzgLZAuUC8wIFAxsDNANQA3ADkQOzA9QD+AMfBEcEcQSeBM8EAwU2BWoFoAXUBQUGMgZeBogGrgbOBukGAgcZBy8HRAdZB28HgQeRB5sHYAJgAl8CXgJdAlwCWwJZAlcCVAJSAlACTgJOAk4CUAJSAlQCWAJbAl4CYQJlAmkCbgJyAncCfAKBAoUCiQKNApEClAKYApwCnwKiAqQCpAKkAqICoQKfAp0CnAKbApsCmwKbApwCnAKdAp8CoAKiAqUCpwKrArACtgLAAssC1wLkAvMCBQMZAzEDTQNsA44DsQPTA/gDHgRFBG4EmwTMBAAFMwVnBZsFzgX9BSkGUgZ6Bp4GvAbXBu8GBAcYBysHPwdSB2MHcAd5B14CXgJdAl0CXAJbAlkCWAJWAlMCUQJPAk4CTQJOAk8CUQJTAlYCWQJcAl8CYwJnAmwCcAJ1AnoCfwKDAocCiwKPApMClwKaAp4CoQKiAqMCogKhAp8CnQKbApoCmQKYApgCmAKZApkCmgKbAp0CnwKhAqQCqAKsArMCvALIAtUC4wLzAgQDGAMuA0kDaQOLA68D0gP3Ax0EQwRrBJcEyAT7BC8FYgWVBcYF8wUdBkQGaQaMBqkGwwbaBu4GAQcSByQHNQdDB08HVwdcAlwCXAJbAlsCWgJYAlcCVQJTAlECTwJOAk0CTgJPAlACUwJVAlgCWwJeAmICZgJqAm8CdAJ5An0CgQKGAooCjgKSApUCmQKdAp8CoQKhAqECnwKeApwCmgKYApcClgKWApYClgKWApcCmAKaApwCngKhAqUCqQKvArkCxQLTAuIC8wIFAxgDLgNHA2cDigOuA9ID9gMbBEAEZwSSBMME9gQpBVsFjAW8BecFDwY0BlgGeAaVBq4GxAbZBuoG+gYKBxkHJgcwBzcHWwJbAloCWgJaAlkCWAJWAlUCUwJRAk8CTgJOAk4CTwJRAlMCVQJYAloCXQJhAmUCaQJuAnICdwJ8AoAChAKIAowCkAKUApgCmwKeAp8CoAKfAp4CnAKaApgClgKVApQClAKUApMCkwKUApUClwKZApsCngKiAqYCrQK3AsMC0gLiAvQCBgMaAy8DSQNnA4kDrQPRA/QDGQQ9BGMEjQS9BPAEIQVSBYEFrwXYBf8FIgZEBmQGfwaYBq4GwgbTBuIG8Qb+BgkHEgcYB1oCWgJaAlkCWQJYAlcCVgJVAlMCUQJQAk8CTwJPAlACUgJUAlYCWAJbAl0CYQJkAmkCbQJyAnYCewJ/AoMChwKLAo8CkwKWApkCnAKdAp4CnQKcApoCmAKWApUCkwKSApICkQKRApECkQKSApQClgKYApsCnwKkAqsCtgLDAtIC4wL1AgkDHgMzA0wDagOLA60D0APyAxYEOQReBIgEtgTnBBcFRQVyBZ4FxwXsBQ4GLwZNBmcGfwaVBqkGugbJBtYG4gbsBvQG+QZZAlkCWQJZAlgCWAJXAlYCVQJUAlMCUQJRAlECUQJSAlMCVQJXAlkCWwJeAmECZQJpAm0CcQJ2AnoCfgKCAoYCigKNApEClAKXApoCmwKbApsCmQKYApYClAKTApECkAKPAo8CjgKOAo4CjwKQApIClQKYApwCogKqArYCxALUAuUC+AINAyMDOQNSA24DjQOtA84D7wMSBDUEWQSBBK0E3AQKBTYFYQWLBbMF1wX5BRgGNQZOBmUGewaPBqAGrga5BsQGzQbVBtoGWQJZAlkCWAJYAlgCVwJXAlYCVQJUAlMCUwJTAlMCVAJVAlcCWQJbAl0CXwJiAmUCaQJtAnECdQJ6An0CgQKFAogCjAKPApIClQKXApgCmQKYApcClQKUApICkAKPAo4CjQKMAosCiwKLAowCjQKPApIClQKaAqACqgK3AsYC1wLoAvwCEQMoAz8DVwNyA48DrgPMA+wDDgQwBFMEeQSjBM8E+wQlBU8FeAWeBcIF4wUCBh0GNQZLBmAGdAaFBpIGnganBrAGtwa7BlgCWAJYAlgCWAJYAlgCVwJXAlYCVgJVAlUCVQJWAlcCWAJZAlsCXQJeAmECYwJnAmoCbgJyAnYCegJ9AoEChAKHAooCjQKQApMClAKWApYClQKUApMCkQKQAo4CjQKMAosCigKJAogCiAKIAooCjAKPApMCmAKfAqoCuQLKAtwC7gIBAxcDLQNEA1wDdgORA64DywPqAwsELARNBHAEmATBBOsEEwU8BWUFiwWuBc4F6wUGBh0GMgZGBloGagZ3BoIGjAaTBpkGnQZYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWAJYAlgCWQJaAlsCXAJdAl8CYAJiAmUCaAJrAm8CcgJ2AnoCfQKAAoMChgKJAowCjgKQApICkwKTApICkgKQAo8CjgKMAosCigKJAogChgKFAoUChQKGAokCjAKQApYCngKqArsCzgLhAvUCCAMdAzIDSANfA3gDkwOtA8kD5wMIBCcERgRnBIsEsgTaBAEFKQVRBXYFmAW3BdQF7QUDBhcGKwY9Bk0GWgZlBm4GdQZ6BnwGWAJYAlgCWAJYAlkCWQJZAlkCWgJaAloCWwJbAlwCXQJeAl8CYAJhAmMCZAJnAmkCbAJwAnMCdwJ6An0CgAKDAoUCiAKKAowCjQKPApACkAKPAo8CjgKNAosCigKJAogChwKFAoQCggKCAoICgwKFAokCjQKUAp0CqgK9AtIC5wL7Ag8DIwM3A0sDYQN5A5MDrAPHA+UDBAQiBD8EXAR+BKIExwTuBBUFPAVgBYAFngW6BdMF6AX6BQwGHgYtBjoGRQZOBlQGWAZZBlgCWAJYAlgCWQJZAlkCWgJbAlsCXAJdAl0CXgJfAmACYQJhAmICYwJlAmYCaAJrAm4CcQJ0AncCewJ9AoACggKEAoYCiAKKAosCjAKNAo0CjAKMAosCigKJAogChwKGAoQCgwKBAoACfwJ/AoACggKGAosCkgKcAqsCvgLVAuwCAQMVAygDOgNNA2MDegOSA6sDxQPiAwAEHQQ3BFMEcQSTBLYE2gQABSUFSAVnBYQFnwW3BcsF3QXtBf4FDAYZBiMGLAYxBjUGNgZYAlgCWQJZAlkCWQJaAlsCXAJdAl4CXwJgAmECYgJjAmMCZAJlAmUCZgJoAmoCbAJvAnICdQJ4AnsCfQKAAoIChAKFAoYCiAKJAokCigKKAooCiQKJAogChwKGAoUChAKCAoECfwJ9AnwCfAJ9An8CgwKJApACmwKrAr8C1wLuAgQDGAMrAz0DUANjA3oDkQOpA8ID3gP7AxcEMARKBGYEhQSlBMYE6QQNBS4FTAVoBYIFmQWsBb0FzQXcBekF9QX/BQcGDQYQBhIGWQJZAlkCWQJZAloCWwJcAl0CXgJgAmECYgJjAmQCZQJmAmYCZwJnAmgCaQJrAm0CcAJzAnYCeAJ7An4CgAKBAoMChAKFAoYChgKHAocChwKHAocChgKGAoUChAKDAoICgAJ/An0CewJ6AnkCegJ8AoAChgKPApoCqgK/AtYC7gIFAxoDLQNAA1EDZAN5A48DpgO/A9oD9QMQBCgEQQRbBHgElASyBNEE8QQRBS4FSQViBXgFigWaBakFtwXDBc0F1gXeBeUF6QXrBVkCWQJZAlkCWgJbAlsCXQJeAmACYQJjAmQCZQJmAmcCaAJoAmgCaQJqAmsCbAJuAnECcwJ2AnkCewJ9An8CgQKCAoMCgwKEAoQChAKFAoUChAKEAoQChAKDAoICgQKAAn4CfQJ7AnkCdwJ3AngCegJ+AoQCjQKZAqkCvgLVAu0CBAMaAy4DQQNSA2QDdwONA6MDuwPUA+4DCAQgBDgEUQRrBIQEngS5BNYE8wQPBSkFQAVVBWYFdQWDBZAFmwWkBawFtAW6BcAFwwVZAlkCWQJaAloCWwJcAl4CXwJhAmMCZAJmAmcCaAJpAmkCagJqAmoCawJsAm0CbwJxAnQCdgJ5AnsCfQJ/AoACgQKBAoICggKCAoICggKCAoICggKCAoICgQKAAn8CfgJ9AnsCeQJ3AnYCdQJ2AngCfAKCAowCmAKoArwC0gLqAgIDGQMuA0EDUgNjA3YDigOfA7YDzgPnAwAEFwQuBEYEXgR1BIwEowS9BNgE8gQKBSAFMwVDBVIFXwVrBXQFfAWDBYsFkgWYBZwFWQJaAloCWwJbAlwCXQJfAmACYgJkAmYCZwJoAmkCagJqAmsCawJrAmwCbQJuAnACcgJ0AncCeQJ8An0CfwKAAoACgQKBAoACgAKAAoACgAKAAoACgAKAAn8CfwJ+An0CewJ5AncCdQJ0AnQCdAJ2AnoCgQKKApYCpgK5AtAC6AIAAxcDLQNBA1IDYgN0A4cDmwOwA8gD4AP3Aw0EIwQ6BFEEZwR8BJEEqATABNcE7QQCBRMFIwUxBT0FRwVQBVcFXQVkBWwFcgV3BVoCWgJbAlsCXAJdAl4CXwJhAmMCZQJmAmgCaQJqAmsCawJrAmwCbAJsAm0CbgJwAnICdAJ3AnkCfAJ9An8CfwKAAoACgAJ/An8CfwJ/An8CfgJ+An4CfgJ+An0CfAJ7AnoCeAJ2AnQCcwJzAnMCdQJ5An8CiQKVAqQCtwLOAuYC/gIWAywDQANQA2EDcgOEA5cDrAPCA9oD8QMGBBsEMQRHBFwEcASEBJkErgTEBNgE6wT8BAoFGAUjBS0FNQU7BUEFSAVPBVYFWwU=",B:[[47,2,1,[-926,5431,-361,5545,-387,5673,-952,5559]],[10,0,1,[-3611,5637,-3681,5625,-3671,5567,-3601,5579]],[45,0,1,[-3749,-5365,-3741,-5195,-3871,-5189,-3879,-5359]],[66,0,1,[-3606,-4927,-3587,-4777,-3710,-4761,-3729,-4911]],[66,0,1,[-3355,-4908,-3351,-4741,-3493,-4738,-3497,-4904]],[39,0,0,[-3133,-4933,-3125,-4853,-3232,-4841,-3233,-4852,-3272,-4848,-3276,-4888,-3250,-4890,-3257,-4961,-3161,-4970,-3157,-4931]],[30,3,1,[-3474,-5243,-3482,-5301,-3440,-5307,-3432,-5250]],[37,0,0,[-3511,-5051,-3600,-5046,-3606,-5161,-3633,-5160,-3640,-5287,-3560,-5291,-3555,-5198,-3519,-5200]],[30,3,1,[-3752,-5425,-3691,-5425,-3691,-5369,-3751,-5369]],[30,3,1,[-3256,-5355,-3241,-5317,-3293,-5297,-3308,-5335]],[41,0,0,[-3082,-5611,-2949,-5438,-3059,-5370,-3145,-5335,-3214,-5326,-3228,-5389,-3338,-5368,-3335,-5290,-3400,-5280,-3409,-5353,-3485,-5355,-3495,-5464,-3658,-5442,-3671,-5526,-3253,-5582]],[30,3,1,[-3927,-5499,-3790,-5517,-3784,-5468,-3921,-5450]],[53,0,1,[-1701,-5577,-1892,-5562,-1898,-5648,-1707,-5663]],[30,3,1,[-1883,-5213,-1368,-5250,-1365,-5210,-1880,-5172]],[70,0,1,[-1883,-5212,-1892,-5345,-1377,-5381,-1368,-5248]],[66,0,0,[-1779,-4887,-2485,-4830,-2502,-5010,-2240,-5030,-2241,-5062,-1792,-5064]],[44,2,0,[-2147,-5152,-2435,-5148,-2494,-5154,-2572,-5191,-2686,-5286,-2856,-5504,-2778,-5572,-2764,-5557,-2719,-5587,-2629,-5499,-2474,-5546,-2199,-5552,-2190,-5424,-2088,-5429,-2096,-5507,-1993,-5505,-1991,-5382,-2035,-5364,-2032,-5254,-1988,-5257,-1986,-5164]],[66,0,0,[-3436,-5042,-3435,-5002,-3479,-4997,-3478,-5064,-3457,-5067,-3461,-5109,-3156,-5150,-3155,-5175,-2857,-5223,-2810,-5255,-2747,-5175,-2863,-5137,-3145,-5085]],[66,0,0,[-2813,-5095,-2769,-5099,-2760,-5014,-2803,-5004,-2800,-4973,-2867,-4972,-2867,-5015,-3019,-5006,-3013,-5085,-2814,-5120]],[30,3,1,[-3082,-4473,-3007,-4468,-3010,-4413,-3086,-4417]],[66,0,0,[-3174,-4116,-3160,-4308,-3027,-4299,-3036,-4174,-3101,-4179,-3105,-4111]],[66,0,1,[-3185,-3985,-3169,-4185,-2978,-4169,-2995,-3969]],[10,0,1,[-2466,-4164,-2516,-4174,-2505,-4227,-2455,-4216]],[30,0,1,[-2003,-4426,-2166,-4409,-2176,-4503,-2013,-4520]],[86,0,0,[-1019,-4139,-1090,-4134,-1099,-4186,-979,-4204,-967,-4142,-968,-4112,-1019,-4107]],[86,0,0,[-1232,-4124,-1267,-4353,-1130,-4368,-1083,-4090,-1119,-4080,-1112,-4039,-931,-4066,-912,-3919,-1141,-3862,-1146,-3883,-1195,-3871,-1233,-4052]],[72,0,0,[-1322,-4058,-1270,-3733,-1421,-3692,-1440,-3747,-1463,-3737,-1492,-3795,-1452,-3814,-1459,-3859,-1434,-3869,-1440,-3919,-1552,-3893,-1571,-4004,-1411,-4046,-1436,-4171,-1501,-4169,-1652,-4120,-1634,-4018,-1675,-4007,-1632,-3861,-1576,-3876,-1522,-3736,-1591,-3710,-1618,-3793,-1795,-3727,-1793,-3793,-1820,-3776,-1839,-3643,-1897,-3650,-1859,-4032,-1788,-4124,-1674,-4197,-1508,-4250,-1379,-4272]],[72,0,1,[-911,-3501,-1109,-3453,-1146,-3610,-949,-3657]],[72,0,0,[-1142,-3245,-1105,-3088,-1287,-3064,-1291,-3083,-1489,-3058,-1806,-3061,-1805,-3186,-1934,-3202,-1924,-3271,-1750,-3241,-1751,-3200,-1693,-3206,-1617,-3237,-1609,-3172,-1383,-3199,-1388,-3264,-1457,-3244,-1454,-3225,-1515,-3217,-1517,-3276,-1361,-3320,-1408,-3482,-1740,-3362,-1923,-3327,-1918,-3395,-1762,-3444,-1783,-3507,-1448,-3613,-1421,-3534,-1361,-3555,-1383,-3625,-1431,-3620,-1452,-3679,-1270,-3730,-1227,-3530]],[86,0,1,[-2223,-3216,-2221,-3426,-2026,-3424,-2028,-3214]],[86,0,1,[-2442,-3262,-2590,-3272,-2575,-3488,-2428,-3478]],[72,0,0,[-2011,-3799,-2031,-3492,-2077,-3495,-2076,-3511,-2133,-3514,-2129,-3569,-2312,-3580,-2309,-3626,-2255,-3623,-2247,-3752,-2091,-3742,-2087,-3804]],[86,0,0,[-2344,-3638,-2452,-3627,-2579,-3631,-2549,-4040,-2437,-4039,-2438,-4061,-2396,-4063,-2394,-4142,-2258,-4158,-2262,-4284,-1923,-4306,-1922,-4260,-2030,-4258,-2031,-4227,-2126,-4217,-2117,-4133,-1928,-4162,-1946,-4050,-2004,-4038,-2005,-4014,-2064,-4008,-2066,-4034,-2134,-4031,-2133,-4064,-2369,-4039,-2369,-3969,-2077,-3953,-2062,-3989,-1999,-3984,-2004,-3890,-2125,-3901,-2130,-3857,-2252,-3859,-2257,-3742,-2315,-3743,-2309,-3907,-2380,-3913,-2382,-3859,-2336,-3858]],[66,0,1,[-3559,-4129,-3453,-4133,-3450,-4027,-3555,-4024]],[66,0,1,[-3577,-4300,-3449,-4299,-3450,-4188,-3578,-4190]],[66,0,1,[-3352,-4689,-3346,-4534,-3475,-4528,-3481,-4684]],[66,0,1,[-3715,-4517,-3714,-4642,-3588,-4641,-3589,-4516]],[66,0,1,[-3834,-4057,-3834,-4266,-3707,-4267,-3707,-4057]],[30,0,1,[-3869,-3996,-3867,-4047,-3832,-4046,-3834,-3995]],[110,1,0,[-3871,-2162,-3682,-2177,-3677,-2063,-3828,-2065,-3880,-2080,-3901,-2113,-3893,-2144]],[28,0,1,[-3365,-2962,-3354,-2786,-3472,-2778,-3483,-2954]],[30,3,1,[-3483,-2953,-3492,-3088,-3374,-3095,-3366,-2960]],[66,0,1,[-3374,-3095,-3492,-3088,-3505,-3301,-3387,-3309]],[32,0,0,[-3070,-2554,-3038,-2554,-3036,-2646,-2940,-2644,-2943,-2497,-3071,-2500]],[27,0,1,[-2709,-2613,-2811,-2616,-2810,-2658,-2708,-2655]],[13,0,1,[-2762,-2680,-2707,-2678,-2708,-2655,-2762,-2657]],[66,0,1,[-3137,-2897,-2692,-2886,-2694,-2801,-3139,-2812]],[86,0,0,[-2084,-2720,-2092,-2596,-2453,-2620,-2451,-2644,-2644,-2656,-2637,-2763,-2434,-2749,-2431,-2786,-2395,-2784,-2400,-2697,-2268,-2689,-2266,-2732]],[72,0,0,[-2190,-2972,-2068,-2974,-2081,-2765,-2263,-2767,-2262,-2796,-2375,-2802,-2374,-2830,-2634,-2816,-2627,-2916,-2242,-2961,-2234,-2843,-2199,-2840]],[86,0,0,[-2049,-3017,-2510,-2962,-2515,-3073,-2252,-3081,-2252,-3127,-2156,-3126,-2157,-3185,-2042,-3183]],[86,0,0,[-2469,-3177,-2593,-3180,-2588,-3241,-2253,-3244,-2252,-3127,-2374,-3135,-2373,-3165,-2468,-3161]],[30,0,1,[-2613,-3141,-2509,-3150,-2505,-3100,-2609,-3091]],[86,0,0,[-996,-2826,-1200,-2784,-1227,-2942,-1391,-2923,-1385,-2768,-1588,-2782,-1606,-2925,-1522,-2918,-1520,-2984,-1273,-2993,-1075,-3011]],[86,0,1,[-989,-2827,-962,-2698,-1059,-2678,-1087,-2807]],[86,0,1,[-1117,-2667,-962,-2698,-934,-2559,-1089,-2528]],[86,0,0,[-1702,-2686,-1979,-2715,-1977,-2764,-1862,-2762,-1858,-2877,-1913,-2877,-1912,-2832,-1959,-2834,-1967,-2997,-1807,-3007,-1797,-2796,-1376,-2767,-1382,-2672,-1299,-2673,-1302,-2613,-1559,-2627,-1706,-2650]],[86,0,1,[-1997,-2392,-1983,-2615,-1879,-2608,-1893,-2385]],[86,0,1,[-1572,-2151,-1845,-2155,-1843,-2271,-1570,-2267]],[86,0,0,[-1522,-2300,-1676,-2312,-1653,-2490,-1554,-2491,-1481,-2505,-1370,-2506,-1373,-2471,-1410,-2467,-1445,-2433,-1456,-2399,-1451,-2371,-1504,-2362,-1518,-2345,-1524,-2315]],[110,1,0,[-977,-2521,-957,-2317,-1407,-2227,-1414,-2259,-1482,-2256,-1510,-2270,-1522,-2300,-1524,-2315,-1518,-2345,-1504,-2362,-1451,-2371,-1456,-2399,-1397,-2408,-1410,-2467]],[30,3,0,[-1469,-2227,-1482,-2256,-1414,-2259,-1409,-2236]],[96,0,0,[-869,-1770,-1375,-1843,-1372,-1880,-1267,-1861,-1260,-1889,-943,-1861,-946,-1948,-1e3,-1949,-1003,-1979,-1370,-1958,-1374,-2052,-1613,-2043,-1612,-2141,-1376,-2152,-1369,-2126,-991,-2134,-995,-2281,-866,-2303,-852,-2126]],[86,0,1,[-1370,-1958,-1575,-1947,-1579,-2027,-1374,-2037]],[75,0,1,[-2010,-1972,-1615,-1946,-1620,-1873,-2015,-1899]],[72,0,1,[-1997,-2086,-1644,-2074,-1647,-1988,-2e3,-1999]],[86,0,0,[-1899,-2255,-1843,-2271,-1838,-2155,-1915,-2091,-1992,-2171]],[72,0,1,[-2122,-2021,-2138,-1880,-2323,-1901,-2307,-2042]],[72,0,1,[-2685,-2021,-2338,-1993,-2346,-1893,-2693,-1921]],[72,0,0,[-2095,-2559,-2105,-2393,-2184,-2398,-2182,-2439,-2223,-2442,-2226,-2388,-2281,-2391,-2278,-2442,-2344,-2446,-2348,-2375,-2601,-2390,-2606,-2302,-2667,-2305,-2653,-2518,-2561,-2513,-2564,-2462,-2524,-2460,-2519,-2543,-2176,-2524,-2173,-2564]],[72,0,0,[-2289,-2354,-2108,-2350,-2125,-2088,-2412,-2107,-2418,-2071,-2449,-2072,-2447,-2099,-2667,-2092,-2673,-2180,-2670,-2252,-2512,-2274,-2383,-2262,-2385,-2242,-2231,-2230,-2242,-2147,-2211,-2145,-2202,-2267,-2287,-2273]],[32,0,1,[-2963,-2270,-2850,-2266,-2852,-2204,-2965,-2208]],[26,0,1,[-2722,-2409,-2827,-2411,-2825,-2481,-2720,-2479]],[72,0,0,[-2172,-1286,-2181,-1051,-2405,-1046,-2408,-1093,-2590,-1091,-2591,-1106,-2691,-1107,-2687,-1200,-2275,-1188,-2270,-1282]],[72,0,0,[-2539,-1503,-2713,-1514,-2699,-1806,-2566,-1807,-2561,-1871,-2513,-1868,-2519,-1810,-2553,-1811,-2556,-1772,-2320,-1762,-2311,-1858,-2218,-1854,-2223,-1799,-2143,-1804,-2156,-1612,-2349,-1608,-2344,-1477,-2219,-1478,-2212,-1574,-2158,-1574,-2172,-1357,-2270,-1351,-2272,-1333,-2714,-1335,-2712,-1422,-2451,-1419,-2454,-1688,-2548,-1683]],[86,0,0,[-1921,-1349,-2057,-1356,-2018,-1831,-1632,-1803,-1645,-1658,-1886,-1680]],[86,0,1,[-1439,-1644,-1645,-1658,-1635,-1804,-1429,-1790]],[86,0,1,[-895,-1619,-1367,-1665,-1354,-1796,-882,-1749]],[86,0,1,[-1335,-1726,-1364,-1451,-1464,-1461,-1435,-1737]],[86,0,1,[-1320,-1350,-1535,-1358,-1531,-1466,-1316,-1458]],[86,0,0,[-1130,-1461,-1124,-1502,-896,-1492,-908,-1349,-1320,-1361,-1316,-1458]],[72,0,0,[-1234,-1040,-1376,-1051,-1364,-1192,-1327,-1189,-1317,-1309,-1228,-1302,-1231,-1270,-1157,-1264,-1164,-1174,-1223,-1179]],[86,0,1,[-1662,-1164,-1656,-1296,-1589,-1293,-1595,-1161]],[72,0,0,[-2001,-1161,-2070,-1161,-2070,-1301,-1888,-1301,-1889,-1235,-1913,-1235,-1913,-1123,-2001,-1123]],[86,0,0,[-1960,-786,-2102,-788,-2087,-1103,-1970,-1092,-1988,-829,-1962,-828]],[72,0,0,[-1407,-1023,-1405,-874,-1700,-869,-1702,-926,-1801,-921,-1798,-761,-1874,-762,-1875,-838,-1952,-837,-1952,-905,-1976,-902,-1971,-973,-1815,-980,-1815,-1035,-1697,-1037,-1696,-1012]],[72,0,1,[-1117,-819,-1115,-710,-1377,-704,-1379,-813]],[86,0,0,[-1109,-559,-1020,-572,-962,-446,-1022,-421,-1169,-409,-1177,-517,-1108,-521]],[72,0,1,[-1541,-531,-1293,-509,-1303,-405,-1550,-427]],[45,0,1,[-1675,-643,-1726,-644,-1725,-669,-1674,-668]],[72,0,1,[-1656,-642,-1664,-469,-1781,-474,-1773,-647]],[72,0,1,[-2121,-453,-2111,-623,-1964,-614,-1975,-444]],[72,0,0,[-2373,-855,-2372,-901,-2197,-893,-2221,-607,-2522,-598,-2533,-505,-2496,-508,-2495,-452,-2329,-463,-2323,-549,-2229,-544,-2236,-431,-2314,-423,-2414,-394,-2603,-380,-2600,-512,-2636,-513,-2638,-579,-2703,-580,-2701,-628,-2544,-624,-2542,-705,-2270,-723,-2268,-847]],[72,0,1,[-2210,-1002,-2211,-939,-2418,-942,-2417,-1005]],[72,0,0,[-2468,-953,-2475,-768,-2555,-771,-2553,-811,-2642,-814,-2639,-912,-2532,-908,-2530,-955]],[86,0,0,[-2663,-1055,-2745,-1059,-2740,-1109,-2622,-1104,-2625,-1011,-2664,-1012]],[72,0,1,[-2778,-757,-2653,-745,-2660,-668,-2785,-680]],[72,0,1,[-2741,-466,-2808,-473,-2791,-626,-2723,-618]],[36,0,1,[-2789,-365,-2792,-418,-2693,-422,-2690,-370]],[41,0,1,[-3892,-784,-3893,-1045,-3764,-1046,-3763,-785]],[43,0,1,[-3409,-1094,-3419,-947,-3556,-957,-3545,-1104]],[31,0,1,[-3366,-764,-3491,-768,-3488,-861,-3363,-857]],[43,0,1,[-3368,-1337,-3376,-1201,-3511,-1208,-3504,-1345]],[66,0,0,[-3392,-1683,-3577,-1686,-3575,-1752,-3519,-1751,-3518,-1811,-3452,-1809,-3453,-1764,-3391,-1763]],[44,0,0,[-3470,-1443,-3581,-1449,-3576,-1552,-3493,-1548,-3491,-1588,-3413,-1584,-3419,-1466,-3468,-1469]],[44,0,1,[-3669,-1629,-3671,-1506,-3887,-1509,-3885,-1632]],[27,0,1,[-3876,-1718,-3870,-1824,-3686,-1814,-3693,-1707]],[43,0,0,[-3704,-1301,-3608,-1294,-3615,-1191,-3702,-1197,-3705,-1162,-3929,-1179,-3920,-1293,-3706,-1277]],[7,0,1,[-3310,2850,-3293,2774,-3260,2781,-3277,2857]],[44,0,0,[-3572,2795,-3531,2682,-3438,2717,-3459,2776,-3408,2795,-3428,2848]],[39,0,1,[-3598,2933,-3463,2970,-3493,3081,-3629,3044]],[27,0,1,[-3320,3035,-3272,2866,-3111,2911,-3159,3081]],[30,0,1,[-3430,3160,-3499,3128,-3474,3074,-3406,3105]],[28,0,0,[-3313,3343,-3378,3324,-3344,3208,-3307,3219,-3292,3170,-3187,3201,-3220,3312,-3239,3306,-3250,3341,-3307,3325]],[32,0,1,[-3746,3336,-3719,3233,-3557,3275,-3584,3379]],[35,0,1,[-3368,3572,-3242,3601,-3270,3724,-3396,3695]],[66,0,1,[-3506,3642,-3621,3669,-3658,3512,-3543,3485]],[46,0,0,[-3548,3990,-3508,3809,-3394,3834,-3416,3935,-3464,3924,-3482,4005]],[66,0,1,[-3386,5026,-3506,4994,-3469,4850,-3348,4881]],[66,0,1,[-3524,4996,-3645,4965,-3607,4820,-3487,4852]],[66,0,1,[-3313,4762,-3433,4730,-3395,4586,-3275,4618]],[66,0,1,[-3460,4726,-3580,4695,-3542,4550,-3422,4582]],[17,0,1,[-3550,4231,-3502,4239,-3508,4273,-3556,4266]],[36,0,1,[-3507,4258,-3471,4111,-3329,4146,-3365,4294]],[40,0,0,[-2781,4350,-2799,4417,-2921,4395,-2908,4338,-2920,4332,-2902,4265,-2887,4267,-2874,4211,-2755,4233,-2767,4301,-2787,4301,-2799,4347]],[43,0,1,[-3e3,4602,-2963,4454,-2821,4489,-2858,4637]],[32,0,0,[-2933,5015,-2984,5126,-3095,5073,-3074,5028,-3081,5005,-3052,4961,-3075,4944,-3021,4846,-3041,4828,-3006,4773,-3025,4763,-2983,4692,-2866,4774,-2921,4879,-2904,4891,-2957,5004]],[57,0,0,[-1053,5376,-1086,5547,-1166,5531,-1156,5481,-1210,5471,-1199,5414,-1217,5410,-1205,5351,-1156,5361,-1150,5330,-1080,5343,-1086,5370]],[48,0,0,[-2736,4067,-2753,4151,-2875,4122,-2856,4032,-2842,4036,-2815,3919,-2833,3912,-2783,3725,-2669,3747,-2675,3802,-2656,3805,-2671,3880,-2689,3876,-2705,3930,-2692,3935,-2714,4066]],[44,0,1,[-3212,3993,-3175,3846,-3033,3881,-3070,4028]],[41,0,1,[-3160,3790,-3123,3642,-2981,3677,-3018,3825]],[66,0,1,[-2910,3372,-2950,3481,-3026,3453,-2986,3344]],[66,0,1,[-2877,3145,-2709,3186,-2726,3258,-2895,3216]],[66,0,1,[-2773,3170,-2924,3133,-2887,2984,-2736,3021]],[66,0,1,[-2859,2990,-2816,2816,-2670,2852,-2713,3026]],[47,0,1,[-2800,2574,-2540,2644,-2578,2784,-2837,2714]],[48,0,1,[-1978,2617,-1698,2672,-1725,2812,-2005,2757]],[30,0,1,[-1842,2824,-1739,2844,-1749,2896,-1852,2876]],[66,0,0,[-1171,2428,-1257,2410,-1247,2357,-1230,2360,-1226,2343,-1308,2326,-1291,2245,-1139,2278]],[30,0,1,[-1247,2357,-1243,2339,-1226,2343,-1230,2361]],[66,0,0,[-1549,2259,-1565,2367,-1640,2356,-1623,2237,-1683,2228,-1674,2169,-1406,2209,-1409,2228,-1351,2237,-1358,2288]],[66,0,0,[-1562,2372,-1420,2383,-1427,2468,-1514,2461,-1511,2419,-1566,2415]],[110,1,1,[-1242,2340,-1271,2474,-1371,2453,-1343,2318]],[66,0,0,[-1390,2514,-1399,2586,-1579,2564,-1580,2573,-1687,2561,-1690,2581,-1781,2570,-1762,2411,-1699,2418,-1705,2475]],[66,0,1,[-1883,2538,-1969,2523,-1948,2406,-1862,2422]],[66,0,1,[-1790,2320,-1935,2306,-1929,2238,-1783,2252]],[66,0,1,[-1938,1938,-2138,1906,-2131,1861,-1931,1894]],[66,0,0,[-1702,2214,-1778,2208,-1768,2076,-1660,2076,-1657,2040,-1729,2027,-1719,1922,-1558,1935,-1568,1914,-1553,1863,-1510,1871,-1528,2026,-1421,2033,-1402,1948,-1327,1944,-1337,2034,-1243,2047,-1234,2005,-1082,2030,-1110,2169,-1211,2144,-1437,2134,-1611,2078,-1617,2128,-1696,2115]],[66,0,0,[-1124,1908,-1366,1909,-1363,1852,-1217,1835,-1079,1840,-1070,1979,-1106,1988]],[30,0,1,[-1047,1787,-991,1787,-991,1837,-1047,1837]],[38,0,0,[-1520,1843,-1523,1565,-1450,1564,-1448,1691,-1275,1689,-1275,1649,-1077,1647,-1076,1711,-1129,1712,-1128,1796,-1419,1800,-1419,1842]],[66,0,1,[-1363,1633,-1364,1543,-1277,1541,-1275,1632]],[66,2,0,[-1861,1409,-2024,1417,-2076,1289,-1861,1271,-1863,1220,-1740,1242,-1569,1263,-1569,1320,-1515,1321,-1517,1287,-1452,1269,-1276,1279,-1272,1319,-1078,1309,-851,1247,-751,1244,-725,1375,-1126,1448,-1371,1452,-1370,1409,-1321,1408,-1320,1354,-1403,1356,-1408,1456,-1440,1464,-1647,1417,-1765,1372]],[28,0,0,[-1662,1045,-1632,1225,-1681,1234,-1706,1086,-1756,1094,-1774,988,-1722,979,-1710,1053]],[33,0,0,[-1881,2073,-1878,2152,-1939,2141,-1938,1975,-1858,1974,-1839,1855,-1911,1846,-1879,1477,-1679,1463,-1550,1501,-1552,1660,-1607,1661,-1614,1548,-1651,1539,-1650,1570,-1718,1566,-1721,1539,-1749,1540,-1761,1680,-1553,1720,-1550,1806,-1741,1804,-1758,1944,-1800,1944,-1802,2072]],[30,0,1,[-2047,1683,-1954,1694,-1961,1754,-2054,1744]],[34,0,0,[-2342,1198,-2407,1192,-2411,1019,-2147,1007,-2144,1077,-2203,1082,-2207,1125,-2135,1112,-2127,1165,-2245,1187,-2309,1184,-2306,1089,-2341,1091]],[28,0,1,[-2613,1157,-2608,1069,-2499,1075,-2504,1163]],[31,0,0,[-2605,1421,-2621,1201,-2516,1193,-2506,1327,-2177,1302,-2183,1224,-2147,1221,-2135,1386]],[46,0,1,[-3034,1377,-3177,1337,-3142,1213,-3e3,1252]],[22,3,1,[-2935,1467,-3010,1449,-2996,1392,-2921,1409]],[54,0,1,[-3048,1654,-3273,1594,-3243,1482,-3018,1542]],[50,0,1,[-2810,1420,-2671,1463,-2749,1710,-2887,1666]],[40,0,1,[-2906,2228,-3069,2181,-3029,2043,-2866,2089]],[66,0,1,[-2765,1804,-2818,1996,-2925,1967,-2872,1774]],[54,0,0,[-2400,1888,-2556,1843,-2524,1732,-2347,1783,-2350,1794,-2256,1821,-2379,2251,-2471,2225,-2474,2238,-2657,2186,-2625,2073,-2465,2119]],[48,0,0,[-2453,2394,-2491,2527,-2574,2504,-2572,2497,-2741,2449,-2713,2349,-2544,2397,-2536,2371]],[45,0,1,[-3082,2285,-2934,2327,-2972,2458,-3120,2415]],[42,0,0,[-3249,2691,-3519,2617,-3486,2497,-3366,2531,-3318,2356,-3453,2319,-3426,2221,-3250,2269,-3278,2371,-3247,2379,-3293,2548,-3216,2569]],[43,0,1,[-3404,2138,-3375,2023,-3264,2050,-3293,2166]],[51,0,1,[-3325,1827,-3103,1887,-3139,2021,-3362,1960]],[49,0,1,[-3795,1966,-3942,1976,-3950,1851,-3803,1841]],[66,0,1,[-3877,1638,-3731,1653,-3741,1750,-3887,1735]],[45,0,1,[-3634,1411,-3643,1543,-3799,1532,-3789,1400]],[41,0,1,[-3291,1669,-3094,1708,-3118,1827,-3315,1788]],[40,0,1,[-3640,1381,-3757,1378,-3756,1345,-3639,1348]],[45,0,1,[-3541,1302,-3823,1282,-3811,1115,-3529,1136]],[7,0,1,[-3497,980,-3502,1080,-3556,1078,-3551,977]],[48,0,0,[-3597,849,-3494,858,-3498,894,-3612,883,-3616,920,-3782,904,-3773,805,-3595,822]],[25,0,1,[-3651,779,-3649,743,-3599,746,-3601,781]],[56,0,1,[-3602,484,-3609,721,-3743,717,-3736,479]],[58,0,1,[-3562,279,-3714,266,-3702,127,-3549,141]],[65,0,1,[-3682,-324,-3680,-19,-3800,-18,-3802,-323]],[72,0,0,[-2813,-316,-2254,-339,-2260,-271,-2347,-271,-2347,-188,-2395,-188,-2395,-266,-2816,-259]],[80,0,0,[-2813,-160,-2270,-150,-2276,20,-2356,18,-2356,0,-2378,0,-2377,-84,-2511,-85,-2513,51,-2822,81]],[66,0,1,[-2918,1175,-3086,1132,-3053,1004,-2885,1047]],[28,0,1,[-2828,930,-2835,971,-2859,966,-2852,926]],[28,0,1,[-2712,1087,-2686,986,-2615,1004,-2640,1105]],[13,0,0,[-2748,820,-2664,834,-2669,859,-2722,850,-2738,941,-2768,936]],[41,0,1,[-2968,767,-2791,793,-2809,914,-2985,887]],[35,0,1,[-2661,850,-2585,881,-2610,942,-2686,911]],[66,0,0,[-2120,705,-2190,699,-2200,509,-2092,501,-2091,588,-2125,596]],[44,0,1,[-2554,768,-2736,735,-2719,644,-2538,677]],[29,0,0,[-1589,533,-1574,743,-1636,748,-1648,577,-1771,585,-1779,468,-1650,459,-1645,536]],[66,0,0,[-1912,711,-2042,708,-2040,614,-2015,614,-2015,583,-1919,585,-1922,528,-1842,529,-1845,661,-1915,660]],[42,0,0,[-1842,828,-1636,810,-1636,936,-2421,941,-2417,870,-2345,867,-2344,828,-1907,806,-1911,734,-1845,727]],[31,0,0,[-1916,1106,-2067,1112,-2069,1003,-1867,995,-1867,1169,-1916,1168]],[42,0,1,[-1382,732,-1372,852,-1520,863,-1530,744]],[44,0,0,[-1510,1236,-1572,1236,-1572,1143,-1603,1143,-1603,1076,-1577,1076,-1577,1014,-1621,1014,-1621,948,-1477,949,-1478,1155,-1510,1155]],[30,0,0,[-1205,1050,-1158,1045,-1143,1208,-1276,1221,-1282,1162,-1439,1177,-1464,916,-1275,898,-1271,948,-1378,958,-1366,1079,-1279,1071,-1273,1127,-1198,1120]],[66,0,1,[-1033,1184,-1083,1190,-1107,988,-1056,982]],[34,0,1,[-1144,730,-1127,885,-1250,899,-1267,744]],[48,0,1,[-1187,508,-1175,630,-1300,642,-1312,520]],[66,0,0,[-1404,272,-1605,295,-1626,110,-1507,97,-1515,33,-1431,23]],[44,0,1,[-1843,225,-1706,223,-1705,309,-1841,311]],[30,0,0,[-1800,245,-1800,255,-1844,253,-1847,324,-1893,322,-1892,281,-1856,282,-1854,242]],[72,0,0,[-1215,-206,-1229,-371,-1112,-394,-1071,-185,-1124,-174,-1113,-89,-1729,-37,-1727,-17,-2124,1,-2133,-80,-1940,-82,-1931,-164,-2133,-183,-2127,-286,-1572,-275,-1574,-201]],[86,0,1,[-1380,-345,-1252,-349,-1250,-291,-1378,-286]],[26,0,1,[-1450,-264,-1381,-262,-1383,-204,-1452,-205]],[72,0,0,[-732,-146,-984,-108,-989,-180,-885,-194,-932,-429,-849,-446]],[37,0,0,[-890,451,-853,671,-918,682,-935,578,-993,587,-1012,471]],[66,0,1,[-937,765,-839,749,-823,844,-921,860]],[66,0,1,[-917,1183,-956,947,-899,937,-859,1173]],[66,0,1,[-635,914,-586,1197,-736,1223,-786,941]],[66,0,1,[-309,931,-331,806,-239,789,-217,915]],[66,0,0,[-24,1070,-216,1150,-246,1076,-112,1020,-165,893,-185,901,-231,788,-167,761,-175,742,-80,703,-58,755,-110,776,-89,829,-118,841]],[40,0,0,[186,995,18,1074,-34,962,70,914,89,955,154,925]],[66,0,1,[48,705,98,823,44,847,-7,728]],[30,3,1,[1123,-177,1126,-118,1088,-116,1085,-174]],[66,0,0,[1439,593,1319,677,1244,570,1324,514,1298,477,1338,448]],[30,3,0,[1800,1012,1845,955,2107,1261,2042,1341,1932,1172]],[30,0,1,[-23,1115,-2,1166,-163,1235,-184,1184]],[66,0,1,[-245,1440,-521,1511,-541,1433,-265,1363]],[66,0,0,[-634,1286,-641,1204,-599,1198,-545,1205,-533,1255,-400,1217,-342,1343,-711,1374,-716,1303]],[66,0,0,[-746,1572,-852,1571,-851,1454,-660,1457,-664,1726,-748,1725]],[66,0,0,[-506,1748,-495,1857,-744,1871,-754,1937,-771,1937,-770,1995,-1015,1988,-1026,1858,-968,1855,-970,1946,-885,1946,-860,1841,-939,1830,-935,1776,-988,1763,-976,1707,-1013,1703,-996,1624,-1086,1619,-1077,1544,-998,1533,-998,1574,-867,1587,-870,1771,-822,1772,-624,1751]],[70,2,0,[-379,2044,-380,2225,-1038,2186,-1010,2069,-969,2031]],[30,0,1,[-613,1945,-682,1956,-693,1889,-625,1877]],[66,0,0,[-317,1994,-533,1995,-533,1951,-471,1949,-475,1860,-321,1856,-323,1770,-266,1764,-240,1879,-82,1857,-76,1954]],[110,1,1,[-345,2184,-349,2099,-127,2089,-123,2174]],[66,0,0,[-469,2372,-481,2457,-577,2453,-582,2519,-630,2515,-627,2500,-716,2489,-736,2589,-626,2609,-627,2678,-798,2633,-761,2404,-698,2417,-684,2231,-575,2231,-589,2342]],[29,0,0,[-773,2422,-808,2628,-1114,2543,-1132,2534,-1144,2516,-1149,2497,-1112,2370,-1055,2365,-1084,2482,-998,2498,-848,2538,-848,2488,-884,2492,-902,2400,-986,2397,-983,2339,-1030,2336,-1030,2268,-980,2273,-979,2210,-847,2204,-809,2380,-854,2397,-842,2429]],[66,0,1,[-562,2675,-536,2568,-220,2644,-246,2752]],[66,0,1,[896,3765,891,3853,790,3847,794,3759]],[30,0,1,[938,3827,941,3772,1018,3776,1015,3832]],[35,0,1,[682,3897,996,3889,999,4001,685,4010]],[66,0,1,[-587,4282,-640,4472,-760,4439,-707,4248]],[66,0,0,[-247,4303,-92,4325,-106,4422,-127,4419,-138,4495,-164,4491,-168,4516,-257,4503,-248,4438,-228,4441,-223,4402,-260,4396]],[27,0,0,[-810,4923,-919,4921,-914,4842,-868,4840,-861,4774,-733,4789,-760,4983,-816,5e3]],[41,0,1,[-801,5097,-836,5261,-973,5231,-938,5068]],[30,3,1,[-634,5270,-731,5280,-739,5203,-642,5193]],[38,0,1,[-560,5164,-680,5183,-697,5072,-577,5053]],[66,0,1,[-367,4812,-213,4819,-227,5108,-381,5101]],[30,3,1,[502,4207,407,4209,406,4173,501,4171]],[66,0,1,[1004,4367,892,4363,895,4273,1008,4277]],[52,0,0,[744,4226,633,4203,655,4103,1142,4123,1252,4140,1249,4237,1003,4226,1002,4253]],[27,0,1,[1305,4363,1109,4351,1113,4289,1308,4300]],[30,0,1,[2581,4626,2531,4637,2521,4593,2571,4582]],[30,0,1,[2330,4337,2327,4268,2377,4266,2380,4335]],[30,3,1,[3052,3481,3090,3380,3162,3407,3124,3508]],[47,0,1,[2916,2990,3059,2885,3145,3004,3002,3108]],[30,3,1,[3288,3060,3142,3161,3078,3068,3224,2968]],[30,3,1,[3643,2809,3616,2745,3666,2724,3693,2788]],[30,3,1,[3871,2461,3826,2444,3843,2398,3888,2414]],[10,0,1,[3904,1037,3881,1090,3835,1071,3857,1017]],[30,0,1,[1859,-1349,1911,-1346,1909,-1304,1857,-1307]],[72,0,1,[631,-572,726,-463,625,-375,530,-484]],[72,0,0,[-813,-679,-514,-780,-316,-162,-445,-122,-611,-574,-760,-526]],[72,0,0,[-907,-474,-962,-446,-1020,-572,-1048,-804,-915,-829,-895,-591,-923,-583]],[72,0,0,[-922,-1102,-922,-848,-1044,-845,-1049,-997,-1103,-1e3,-1092,-1313,-1015,-1318,-1015,-1191,-978,-1191,-967,-1247,-987,-1252,-979,-1302,-906,-1296]],[30,0,1,[6,-1347,11,-1267,-57,-1263,-62,-1342]],[30,3,1,[-518,-1545,-493,-1396,-542,-1388,-567,-1537]],[72,0,0,[-654,-1278,-839,-1302,-819,-1449,-780,-1970,-578,-1957,-565,-1796,-575,-1496,-659,-1505,-660,-1704,-744,-1708,-745,-1508,-662,-1497,-665,-1426,-632,-1423,-640,-1335,-653,-1335]],[90,0,0,[-293,-1639,-523,-1666,-520,-1779,-264,-1759,-265,-1723,-168,-1706,-179,-1615]],[30,3,1,[-243,-1505,-241,-1549,-204,-1548,-206,-1503]],[20,3,0,[-120,-1739,-112,-1825,-54,-1819,-59,-1765,-86,-1768,-89,-1736]],[86,0,0,[230,-2148,176,-2066,86,-2129,114,-2156,151,-2138,182,-2179]],[30,0,0,[128,-2096,176,-2066,127,-1995,84,-1998]],[72,0,0,[109,-1702,-3,-1728,-4,-2004,127,-1995,117,-1839,61,-1837,61,-1805,114,-1786]],[30,3,0,[-112,-1961,-45,-1955,-47,-1923,-94,-1926,-95,-1912,-116,-1914]],[110,1,1,[-321,-2014,-190,-2208,-53,-2116,-185,-1922]],[30,0,1,[-162,-2174,-184,-2141,-219,-2164,-197,-2198]],[86,0,1,[-369,-2181,-255,-2111,-317,-2011,-431,-2081]],[30,0,0,[-213,-1885,-186,-1824,-258,-1812,-278,-1901,-226,-1900]],[86,0,0,[-721,-2178,-564,-2225,-543,-2172,-563,-2149,-430,-2081,-471,-1983,-634,-2050]],[86,0,1,[-564,-2225,-746,-2171,-787,-2310,-606,-2363]],[30,3,1,[37,-2715,55,-2653,13,-2641,-6,-2702]],[30,0,1,[-159,-2877,-156,-2807,-217,-2804,-221,-2874]],[72,0,0,[-674,-2826,-675,-2802,-823,-2763,-816,-2738,-552,-2789,-301,-2776,-55,-2794,-65,-2873,2,-2878,44,-2746,-44,-2719,-38,-2681,-92,-2677,-112,-2726,-151,-2716,-138,-2662,-299,-2657,-370,-2670,-353,-2581,-266,-2598,-244,-2522,-381,-2473,-378,-2462,-541,-2423,-542,-2411,-761,-2366,-852,-2617,-918,-2828,-846,-2857,-595,-2876,-589,-2838]],[86,0,0,[-794,-3196,-741,-3015,-337,-3029,-329,-2980,-280,-2980,-274,-2934,-756,-2927,-913,-2904,-927,-2965,-958,-3017,-989,-3122]],[30,3,1,[-277,-3041,-277,-3001,-307,-3001,-307,-3041]],[86,0,1,[12,-3079,18,-2952,-150,-2944,-156,-3071]],[86,0,0,[91,-2966,13,-2956,12,-3089,39,-3092,21,-3263,354,-3298,398,-3130,337,-3113,339,-3086,418,-3110,426,-3015,303,-2985,136,-2969,127,-3047,234,-3065,219,-3179,75,-3157]],[86,0,0,[191,-2678,134,-2896,284,-2910,290,-2853,185,-2837,208,-2752,283,-2777,286,-2710]],[30,0,1,[689,-2721,732,-2734,764,-2628,720,-2615]],[30,0,0,[780,-2716,950,-2760,965,-2656,897,-2649,882,-2689,792,-2663]],[28,0,0,[1004,-2715,1001,-2750,1345,-2687,1322,-2628,1152,-2657]],[30,3,0,[1124,-2980,1046,-3114,1138,-3127,1180,-3011]],[33,0,0,[1166,-2887,964,-2799,880,-2949,788,-3183,764,-3181,729,-3369,815,-3379,842,-3206,928,-2997,961,-2999,1007,-2902,1129,-2962]],[40,0,0,[854,-2938,687,-2845,671,-2874,724,-2903,708,-2933,822,-2996]],[50,0,1,[973,-3255,969,-3274,1066,-3290,1069,-3272]],[39,0,0,[914,-3184,904,-3223,1112,-3265,1138,-3127,1031,-3112,1021,-3205]],[30,3,1,[1312,-3241,1231,-3224,1219,-3280,1300,-3297]],[30,0,0,[1246,-2745,1172,-2759,1179,-2851,1257,-2805]],[1,0,1,[2418,-2308,2439,-2389,2500,-2373,2479,-2292]],[57,0,1,[1398,-3915,1427,-3825,1161,-3741,1132,-3830]],[66,2,0,[896,-3261,849,-3405,1031,-3465,995,-3578,1464,-3723,1493,-3648,1455,-3637,1551,-3418,1396,-3360]],[66,0,0,[882,-3688,697,-3644,689,-3688,744,-3700,722,-3781,822,-3802,814,-3839,614,-3808,601,-3871,719,-3890,696,-3998,934,-4063,1022,-3721,916,-3696,907,-3732,873,-3724]],[30,3,1,[688,-4024,694,-3968,574,-3956,568,-4011]],[86,0,0,[78,-3555,67,-3607,0,-3600,-19,-3711,150,-3731,153,-3705,173,-3708,177,-3687,200,-3690,209,-3568]],[30,0,1,[528,-3543,599,-3555,609,-3493,539,-3481]],[86,0,0,[90,-3445,78,-3555,209,-3568,219,-3455,286,-3461,294,-3308,-13,-3271,-34,-3437]],[86,0,1,[-252,-3241,-273,-3408,-34,-3437,-13,-3271]],[86,0,1,[-274,-3405,-294,-3554,-173,-3570,-153,-3421]],[86,0,1,[-306,-3551,-320,-3681,-118,-3702,-104,-3572]],[86,0,0,[-825,-3577,-844,-3645,-484,-3690,-460,-3548,-524,-3535,-478,-3365,-369,-3381,-335,-3078,-451,-3069,-480,-3344,-1010,-3157,-1095,-3407,-872,-3472,-861,-3424,-961,-3386,-931,-3309,-560,-3453,-599,-3627,-718,-3607,-698,-3490,-818,-3454,-833,-3518,-768,-3540,-779,-3586]],[86,0,0,[-600,-3869,-587,-3741,-962,-3697,-983,-3873,-857,-3888,-853,-3851,-780,-3860,-772,-3797,-699,-3806,-705,-3856]],[72,2,0,[-153,-3783,-587,-3741,-612,-4010,-738,-3998,-726,-3870,-780,-3860,-795,-3936,-867,-3930,-891,-4038,-927,-4036,-931,-4066,-961,-4062,-967,-4142,-649,-4180,-670,-4287,-1033,-4270,-1043,-4325,-1120,-4309,-1130,-4368,-1024,-4385,5,-4490,44,-4480,58,-4464,80,-4409,238,-3835]],[66,0,0,[738,-4659,769,-4545,707,-4530,719,-4469,644,-4455,623,-4511,471,-4472,460,-4635,531,-4646,546,-4535,681,-4574,667,-4638]],[52,2,0,[1254,-5109,1589,-3915,1482,-3892,1436,-4042,1104,-3943,1086,-3994,1038,-3985,958,-4301,844,-4272,727,-4698,825,-4734,835,-4721,995,-4771,969,-4855,1190,-4914,1145,-5079]],[66,0,1,[768,-4802,738,-4849,858,-4924,888,-4877]],[30,3,1,[855,-4922,944,-4987,976,-4943,888,-4877]],[71,0,1,[483,-5257,740,-5692,861,-5621,604,-5186]],[30,3,0,[656,-5166,573,-5205,687,-5399,719,-5381,785,-5493,823,-5471,800,-5383,777,-5377]],[30,0,1,[260,-5284,215,-5279,212,-5307,256,-5312]],[67,0,0,[79,-5328,252,-5350,256,-5312,212,-5307,226,-5242,92,-5225]],[47,0,0,[539,-4736,507,-4844,590,-4868,608,-4808,638,-4816,648,-4782,620,-4774,624,-4761]],[30,3,0,[-344,-5125,-349,-5058,-369,-5060,-368,-5085,-381,-5087,-378,-5127]],[52,2,0,[-759,-5082,-755,-5018,-960,-4993,-1107,-4998,-1108,-5005,-1175,-5003,-1196,-5351,-961,-5372,-964,-5421,-896,-5424,-896,-5430,-614,-5442,-611,-5265,-816,-5253,-804,-5079]],[66,0,0,[-265,-5139,-271,-5049,-315,-5052,-308,-5138,-369,-5146,-363,-5209,-280,-5201,-282,-5140]],[30,3,0,[-271,-5049,-264,-5159,-236,-5158,-228,-5051]],[43,0,1,[26,-5119,-123,-5105,-143,-5309,6,-5323]],[66,0,0,[36,-5689,61,-5437,-148,-5415,-161,-5540,7,-5557,-6,-5685]],[30,3,0,[-6,-5694,1,-5618,-30,-5611,-31,-5652,-102,-5646,-103,-5689]],[30,3,1,[-612,-5592,-619,-5661,-561,-5666,-555,-5597]],[110,1,1,[1106,-5524,912,-5522,911,-5608,1105,-5610]],[30,3,1,[1248,-5652,1247,-5602,1186,-5603,1186,-5653]],[66,0,0,[1254,-5109,1145,-5079,1156,-5179,1261,-5192,1271,-5103]]],T:[[[-2510,-4329,-2598,-4345,-2612,-4266,-2524,-4250],0],[[-1270,-4384,-1276,-4460,-1364,-4453,-1358,-4377],0],[[-1276,-4460,-1284,-4559,-1391,-4550,-1383,-4451],1],[[-1868,-4334,-1875,-4403,-1941,-4396,-1934,-4327],0],[[-2642,-3615,-2656,-3539,-2598,-3528,-2584,-3605],0],[[-2639,-2882,-2692,-2886,-2697,-2824,-2643,-2820],0],[[-2774,-2056,-2708,-2051,-2704,-2112,-2770,-2117],0],[[-2795,-1329,-2740,-1325,-2736,-1385,-2791,-1389],0],[[-2860,-644,-2865,-588,-2809,-583,-2804,-639],0],[[-2239,52,-2236,124,-2178,121,-2181,49],0],[[-2906,168,-2837,166,-2839,104,-2908,106],0],[[-1384,-38,-1382,14,-1336,12,-1338,-40],0],[[-606,9,-633,-89,-709,-68,-682,30],1],[[60,-292,-16,-289,-14,-223,63,-226],0],[[533,-322,464,-320,466,-247,535,-249],0],[[885,-441,815,-401,850,-338,921,-377],0],[[810,-625,779,-691,728,-667,759,-602],0],[[746,-1886,810,-1892,804,-1955,740,-1949],0],[[647,-2447,597,-2402,640,-2353,690,-2398],0],[[579,-3083,426,-3036,452,-2954,604,-3002],1],[[269,-3826,294,-3758,348,-3777,324,-3846],0],[[-632,-4448,-562,-4454,-567,-4515,-637,-4509],0],[[100,-4587,-4,-4576,7,-4480,110,-4491],0],[[1105,-5528,1105,-5549,1083,-5548,1084,-5528],2],[[-1456,-2399,-1397,-2408,-1406,-2467,-1465,-2459],2],[[-197,-2198,-219,-2164,-184,-2141,-162,-2174],2],[[-1230,2361,-1226,2343,-1243,2339,-1247,2357],2]],M:[[-2237,105,-2850,132,-2814,-697,-2796,-848,-2686,-2191,-2676,-2408,-2607,-3557,-2576,-3935,-2535,-4253],[849,-421,780,-611],[1147,-954,1067,-737,904,-407],[758,-681,673,-872],[77,-4491,298,-3807,293,-3754,322,-3667,426,-3265,472,-3121,650,-2404,778,-1926,779,-1582],[-2516,-4294,-1855,-4361,-1646,-4395,-1362,-4428],[-565,-4484,1,-4543],[-1274,-4433,-635,-4481],[833,-369,534,-276],[465,-275,62,-259],[-15,-245,-623,-52],[-574,99,-590,33],[-652,123,-667,66],[-1383,-9,-2179,92],[-701,-40,-1337,-14]],K:[[500,-1335,513,-1420,583,-1558,629,-1620,779,-1582],[930,-1426,944,-1507,924,-1537],[779,-1582,924,-1537,940,-1581,986,-1592,1054,-1571,1106,-1539,1152,-1478,1194,-1394,1163,-1379,1201,-1223,1190,-1130,1218,-1120,1212,-1092,1201,-1063,1147,-954],[946,-882,884,-1266,930,-1426],[651,-868,606,-941,510,-1226,502,-1261],[1147,-954,1111,-924,946,-882,842,-906,651,-868]],S:[[30,0,[1135,-5476,962,-5480,881,-5493]],[70,0,[351,-5201,647,-5700]],[18,1,[-810,-5002,-535,-5036,-508,-5051,-502,-5065,-478,-5555,-481,-5575,-503,-5587,-510,-5603,-512,-5700]],[36,0,[-550,-5487,-1255,-5437]],[70,0,[-1258,-5700,-1259,-5238,-1285,-5164,-1329,-5111]],[60,0,[-2621,-5108,-2677,-5159,-3101,-5700]],[30,0,[-3824,-5700,-3800,-5572]],[60,0,[-3242,-2030,-3245,-2214,-3311,-2953]],[60,0,[-2695,-1873,-2666,-2406,-2627,-2928]],[60,0,[-2627,-2928,-2725,-2926,-3139,-2941,-3311,-2953]],[36,0,[-2882,-2934,-2849,-3311,-2697,-3295,-2725,-2926]],[60,0,[-3311,-2953,-3331,-3317,-3308,-4378]],[60,0,[-3849,-4377,-3308,-4378]],[60,0,[-4e3,-4376,-3849,-4377]],[60,0,[-3849,-4377,-3881,-5033,-3720,-5042]],[60,0,[-3308,-4378,-3176,-4568,-3052,-4715,-2947,-4787,-2775,-4843,-2699,-4896,-2663,-4943,-2621,-5108]],[30,0,[-1255,-5437,-1850,-5401,-1893,-5389,-1901,-5355,-1903,-5097]],[36,0,[-1670,-4900,-1685,-5096]],[18,1,[-1573,-5053,-1775,-5046]],[60,0,[-1481,-5072,-1563,-5091,-1626,-5097,-1992,-5098,-2456,-5081,-2568,-5090,-2621,-5108]],[18,1,[-1554,-5129,-1573,-5057,-1565,-4993,-1542,-4943,-1492,-4890,-1478,-4747,-1507,-4687,-1508,-4665,-1497,-4639]],[18,1,[-1797,-4874,-1495,-4895]],[18,1,[-2930,-3344,-2859,-4025,-2823,-4305,-2805,-4326,-1861,-4417]],[60,0,[-1378,-4353,-1683,-4322]],[36,0,[-1850,-4330,-1872,-4461]],[60,0,[-1683,-4322,-1850,-4330]],[36,0,[-1872,-4461,-1885,-4610,-1628,-4628,-1540,-4548]],[36,0,[-1610,-4460,-1643,-4474,-1670,-4476,-1872,-4461]],[60,0,[-1683,-4322,-1610,-4460,-1540,-4548]],[18,1,[-1214,-4576,-1413,-4556,-1428,-4565,-1497,-4639]],[60,0,[-1540,-4548,-1378,-4353]],[18,1,[-1326,-4335,-1314,-4381,-1331,-4564]],[60,0,[-1378,-4353,-1326,-4335,-1300,-4287,-1212,-3747]],[55,0,[-1314,-4381,55,-4508,122,-4308,250,-3794]],[18,1,[-1214,-4576,-251,-4658,68,-4677]],[36,0,[-1010,-4659,-1011,-4717,-1002,-4730,-987,-4736,-129,-4806,62,-4854]],[18,1,[-1212,-4786,-469,-4874,-421,-4896,-391,-4920,-371,-4946,-333,-5025,-276,-5025]],[60,0,[-90,-4734,-938,-4667,-1155,-4636,-1214,-4648,-1358,-4701]],[60,0,[-1540,-4548,-1473,-4613,-1358,-4701]],[18,1,[-1244,-4573,-1194,-4709,-1197,-4748,-1212,-4786,-1225,-4919]],[60,0,[-1358,-4701,-1382,-4955]],[60,0,[-1349,-4967,-1382,-4955]],[55,0,[-810,-5002,-1179,-4967,-1349,-4967]],[60,0,[-1329,-5111,-1307,-5075,-1303,-5034,-1318,-4995,-1349,-4967]],[60,0,[-1382,-4955,-1429,-4962,-1464,-4988,-1483,-5028,-1481,-5072]],[60,0,[-1481,-5072,-1457,-5112,-1416,-5135,-1370,-5135,-1329,-5111]],[30,0,[78,-5020,31,-5362]],[36,0,[121,-4974,66,-5031,36,-5051,-37,-5049,-276,-5025]],[18,1,[-261,-4718,-269,-4795]],[60,0,[165,-4758,0,-4735,-90,-4734]],[70,0,[229,-4758,165,-4758]],[70,0,[165,-4758,123,-4779,91,-4814,75,-4866,82,-4920]],[60,0,[-90,-4734,-25,-4766,31,-4811,62,-4854,82,-4920]],[70,0,[82,-4920,98,-4949,121,-4974,147,-4990]],[70,0,[147,-4990,209,-5e3,268,-4978,309,-4931]],[70,0,[309,-4931,321,-4879]],[70,0,[321,-4879,315,-4839,296,-4802,266,-4774,229,-4758]],[60,0,[321,-4879,365,-4763,376,-4648]],[60,0,[376,-4648,229,-4758]],[70,0,[147,-4990,219,-5040,254,-5072,351,-5201]],[70,0,[351,-5201,314,-5061,309,-4931]],[60,0,[376,-4648,615,-4704,759,-4756,875,-4814,997,-4918,1080,-5006,1125,-5109,1137,-5245,1133,-5700]],[60,0,[250,-3794,393,-3833,536,-3860]],[60,0,[376,-4648,536,-3860]],[36,0,[393,-3833,201,-4584]],[60,0,[250,-3794,460,-3016]],[60,0,[460,-3016,735,-3101]],[60,0,[735,-3101,777,-3095,800,-3075,869,-2938]],[36,0,[654,-3432,567,-3403,532,-3373,524,-3340,580,-3195]],[60,0,[536,-3860,654,-3432,735,-3101]],[36,0,[393,-3833,449,-3645]],[36,0,[1327,-2620,1269,-2610,1215,-2613,1113,-2646,1030,-2685,976,-2739,869,-2938]],[60,0,[-952,-2850,-741,-2887,-397,-2915,-42,-2932,276,-2958,460,-3016]],[60,0,[-874,-2558,-840,-2452,-822,-2336]],[18,1,[-891,-2435,-840,-2452]],[36,0,[-822,-2336,-756,-2346,-576,-2386]],[60,0,[-822,-2336,-799,-2130]],[60,0,[-1525,-2168,-822,-2336]],[60,0,[-874,-2558,-1205,-2503,-1307,-2505,-1566,-2534]],[20,1,[-891,-2435,-968,-2424]],[60,0,[-952,-2850,-874,-2558]],[60,0,[-1028,-3071,-952,-2850]],[60,0,[-1044,-3122,-537,-3301]],[60,0,[-1192,-3620,-977,-3675,250,-3794]],[60,0,[-1136,-3417,-853,-3498]],[60,0,[-1192,-3620,-1136,-3417]],[60,0,[-1212,-3747,-1192,-3620]],[55,0,[-1212,-3747,-1455,-3682]],[60,0,[-1136,-3417,-1044,-3122]],[60,0,[-1044,-3122,-1028,-3071]],[60,0,[-1989,-3001,-1807,-3023,-1241,-3045,-1028,-3071]],[18,1,[-1987,-3043,-2039,-3046]],[30,0,[-1980,-3158,-1779,-3138]],[60,0,[-1989,-3001,-1935,-3841,-1912,-3962,-1884,-4053,-1856,-4105,-1683,-4322]],[18,1,[-1950,-3616,-2003,-3618]],[60,0,[-2627,-2928,-2555,-4043,-2507,-4278,-1850,-4330]],[60,0,[-1989,-3001,-2627,-2928]],[18,1,[-1992,-2923,-2053,-2930]],[60,0,[-2058,-1878,-1989,-3001]],[36,0,[-2039,-2240,-1980,-2256,-1818,-2357]],[18,1,[-2033,-2340,-2092,-2342]],[60,0,[-2058,-1878,-2695,-1873]],[18,1,[-2057,-1901,-2119,-1905]],[18,1,[-2214,506,-2228,403,-2252,381,-2263,349,-2247,27,-2233,16,-2223,-401,-2174,-1031,-2053,-2930,-2025,-3150,-1993,-3812,-1925,-4081,-1909,-4181,-1911,-4325]],[60,0,[-2102,-1341,-2058,-1878]],[60,0,[-2102,-1341,-2373,-1325,-2721,-1332]],[18,1,[-2099,-1381,-2152,-1383]],[60,0,[-2188,-403,-2102,-1341]],[30,0,[-1778,-1325,-1724,-1096,-1714,-1074,-1687,-1051,-1572,-1011]],[30,0,[-2126,-1078,-1832,-1076]],[60,0,[-863,-1319,-1366,-1353,-1778,-1325,-2102,-1341]],[60,0,[-863,-1319,-852,-685,-826,-504,-812,-471]],[18,1,[-853,-700,-772,-717]],[20,1,[-772,-717,-488,-804]],[18,1,[-488,-804,-417,-827]],[60,0,[-833,-1757,-863,-1319]],[60,0,[-2058,-1878,-1443,-1836,-833,-1757]],[36,0,[-1011,-1908,-816,-1905]],[60,0,[-799,-2130,-803,-2019,-833,-1757]],[20,1,[-738,-2015,-738,-1970]],[20,1,[-559,-1960,-293,-1905]],[60,0,[-799,-2130,-657,-2037,-454,-1964,-294,-1931,-181,-1919]],[18,1,[-181,-1919,-85,-2e3,-37,-2024,22,-2075]],[36,0,[-294,-1931,-293,-1857]],[26,1,[2147,-2325,1967,-1675,1929,-1514,1903,-1453,1867,-1408,1802,-1397,1726,-1398,1622,-1388,1579,-1372,1539,-1338,1514,-1235,1525,-1127,1521,-953]],[36,0,[992,-378,986,-404,1005,-449,1151,-652,1267,-791,1349,-915,1394,-1042,1420,-1154,1431,-1278,1429,-1386,1399,-1480,1299,-1591,1148,-1643]],[18,1,[1023,-1129,904,-1136,825,-1247,788,-1239,760,-1216,758,-1162,774,-924,857,-425,889,-353,928,-301,975,-282]],[18,1,[818,-669,791,-662]],[20,1,[-181,-1919,-148,-1792,-137,-1613,-150,-1548,-149,-1412,-105,-1272,-68,-1220,-37,-1145,-3,-1032,111,-764,138,-727,273,-598,346,-519,393,-478,478,-440]],[20,1,[-417,-827,-81,-921]],[18,1,[-81,-921,24,-967]],[16,1,[-637,34,-489,-24,-449,-64,-385,-92,-54,-201,143,-220,275,-224,348,-213,398,-188,559,-230,624,-270,913,-279]],[16,1,[975,-276,913,-279,873,-302,810,-320,701,-308,658,-310,557,-396,478,-440]],[20,1,[791,-662,622,-622,450,-507,393,-478]],[18,1,[649,-317,658,-326,499,-474,535,-508,541,-530,539,-567]],[70,0,[-261,1332,-397,1022,-465,786,-519,548,-558,334,-595,268]],[36,0,[-686,610,-519,548]],[70,0,[-595,268,-692,255,-2162,450]],[36,0,[-1185,159,-1344,178]],[36,0,[-1171,322,-1185,159,-788,102]],[18,1,[-788,102,-669,138,-643,258]],[18,1,[-719,402,-631,333,-643,258]],[36,0,[-824,701,-893,285]],[36,0,[-671,715,-719,402]],[60,0,[-670,-88,-600,169,-589,230,-595,268]],[60,0,[-812,-471,-676,-156,-670,-88]],[60,0,[-2206,37,-2141,42,-1917,28,-1389,-40,-670,-88]],[60,0,[-2188,-403,-1817,-414,-1429,-384,-1014,-414,-812,-471]],[60,0,[-2189,-372,-2188,-403]],[18,1,[-2181,-463,-2218,-467]],[60,0,[-2824,-340,-2571,-345,-2189,-372]],[60,0,[-2206,37,-2367,63,-2833,105,-2824,-340]],[60,0,[-2206,37,-2205,-122,-2189,-372]],[70,0,[-2406,479,-2273,465]],[70,0,[-2162,450,-2273,465]],[60,0,[-2162,450,-2202,123,-2206,37]],[60,0,[-2406,479,-2477,897,-2474,952,-2449,985,-2092,974]],[18,1,[-3242,295,-3198,303,-2977,424,-2177,340]],[20,1,[-3269,292,-3242,295]],[18,1,[-3422,276,-3269,292]],[60,0,[-3874,386,-3434,379]],[60,0,[-4e3,396,-3874,386]],[60,0,[-3434,379,-3323,-673]],[36,0,[-3461,-146,-3379,-139]],[36,0,[-3398,44,-3475,38,-3451,-351,-3359,-352]],[60,0,[-2824,-340,-2803,-604,-2721,-1332]],[60,0,[-3323,-673,-3287,-1032,-3242,-2030]],[60,0,[-2721,-1332,-2717,-1512,-2695,-1873]],[60,0,[-4e3,-1939,-3299,-2028,-3242,-2030]],[60,0,[-4e3,-683,-3982,-657,-3323,-673]],[70,0,[-1645,5700,-1536,5482,-1152,4839,-978,4560,-798,4198]],[55,0,[-86,5700,-301,5431,-388,5306,-394,5355,-464,5224,-524,5011,-550,4669,-555,4274,-537,3944,-561,3827]],[30,0,[-555,4274,-481,4247,-16,4286]],[30,0,[-1536,5482,-1190,5533,-1082,5555,-1047,5553,-1027,5541,-1014,5518,-934,5278,-937,5260,-959,5245,-1330,5135]],[30,0,[-698,4766,-545,4768]],[30,0,[-916,4715,-955,4904,-942,4924,-859,4957,-729,4960,-706,4943,-698,4766]],[30,0,[-698,4766,-849,4740,-916,4715]],[30,0,[-1037,4655,-916,4715]],[30,0,[-4e3,4774,-3760,4851]],[36,0,[-3276,4120,-2993,4181]],[60,0,[-3205,5059,-2839,3541]],[30,0,[-3358,3431,-3473,3793]],[70,0,[-3168,3456,-3358,3431,-3528,3424,-3756,3480,-3846,3446]],[70,0,[-2839,3541,-3168,3456]],[50,0,[-3037,3265,-2683,3369]],[18,1,[-3114,3241,-3037,3265]],[60,0,[-3522,2220,-3509,2237,-3506,2260,-3698,3030,-3800,3354,-3846,3446]],[70,0,[-3846,3446,-3935,3579,-4e3,3660]],[30,0,[-3727,3472,-3745,3573,-3781,3711,-3881,4061]],[22,1,[-4e3,2325,-3780,2310,-3771,2175]],[60,0,[-4e3,1605,-3908,1513,-3849,1370,-3874,386]],[70,0,[-3729,2174,-4e3,2205]],[70,0,[-3522,2220,-3541,2208,-3649,2180,-3729,2174]],[50,0,[-3780,2310,-3747,2309,-3728,2230,-3564,2269,-3545,2292,-3482,2309]],[18,1,[-3482,2309,-3668,3037,-3762,3360,-3755,3377,-3617,3373,-3220,3432,-3187,3429,-3171,3417,-3122,3271,-2617,1480]],[18,1,[-2441,2586,-2864,2470]],[60,0,[-3168,3456,-3130,3355,-2964,2852,-2686,1823,-2580,1474,-2086,1454]],[18,1,[-3482,2309,-3107,855,-3044,722,-2954,637,-2902,604,-2848,586,-2506,546,-2470,573]],[60,0,[-3729,2174,-3528,1378,-3505,1206,-3478,835,-3434,379]],[70,0,[-3522,2220,-3488,2177,-3138,826,-3100,741,-3041,651,-2928,562,-2796,519,-2406,479]],[60,0,[-2092,974,-2086,1454]],[36,0,[-2175,1457,-2243,1640,-2485,1607]],[60,0,[-1394,1476,-1534,1516,-1541,1846,-1561,1856,-1647,1870]],[60,0,[-1394,1476,-1477,1472,-1737,1405,-1904,1446,-2086,1454]],[60,0,[-2092,974,-1468,932,-1457,1154]],[60,0,[-261,1332,-303,1351,-428,1387,-1334,1479,-1394,1476]],[18,1,[-238,2844,-206,2756,-97,2381,-62,2199,-53,2061,-68,1846,-101,1693,-338,1209,-433,964,-479,803,-531,567,-579,387,-631,333,-688,297,-1994,469,-2362,531,-2387,573]],[18,1,[-1541,1846,-1434,1856,-1390,1851,-1334,1821]],[60,0,[-1008,2019,-1024,1983,-1060,1843,-1078,1821,-1157,1815,-1334,1821]],[60,0,[-40,2016,-1008,2019]],[60,0,[-1008,2019,-1034,2046,-1088,2259,-1186,2536]],[60,0,[-1186,2536,-1601,2456]],[18,1,[-2121,1455,-2160,1767,-2404,2530,-2441,2586,-2742,3564]],[70,0,[-798,4198,-1378,3943,-1662,3827,-2121,3693,-2548,3608,-2839,3541]],[18,1,[-2733,3533,-2068,3685,-1613,3819,-1347,3928,-852,4093,-816,4085,-741,4026,-531,3750,-491,3679,-426,3507,-229,2873,-238,2844,-1024,2641]],[70,0,[-798,4198,-561,3827]],[70,0,[-561,3827,-495,3722,-460,3647]],[60,0,[-195,2819,-1e3,2634,-1186,2536]],[70,0,[-460,3647,-405,3499,-195,2819]],[70,0,[-195,2819,-134,2628,-64,2364,-35,2141,-40,2016]],[55,0,[-460,3647,-226,3726,-62,3756,247,3762,356,3751,794,3742,1191,3743,1339,3730,1451,3684,1503,3597,1536,3507,1594,3021,1621,2922,1819,2459,1845,2335,1851,2167,1833,1940,1794,1693,1758,1536,1680,1361,1545,1154,1146,696,1038,540,964,325,925,167,910,50,945,-216,975,-276,992,-378]],[70,0,[-40,2016,-58,1798,-104,1633,-261,1332]],[30,0,[2792,3985,2589,3699,2526,3591,2486,3499,2468,3429,2473,3269,2565,2963,2631,2830,2721,2691,2836,2615,3032,2593,3151,2622,3214,2663,3414,2946]],[26,1,[1451,3684,1491,3794,1499,3849,1501,4033,1520,4130,1572,4247,1633,4290,1711,4316,2031,4318,2335,4366,2436,4362,2508,4340,2582,4300,2665,4223,2721,4144,2792,3985,2940,3822,3139,3621,3206,3528,3307,3436,3558,3165,3637,3067,3751,2978,3816,2951,3886,2937,4e3,2928]],[26,1,[4e3,264,3797,283]],[26,1,[3797,283,3558,331,3114,386,2824,593,2661,624,2535,599,2424,522,2286,13,2235,-83,2070,-194,1833,-318,1791,-401,1785,-504,1789,-659,1766,-726,1730,-769,1586,-914,1521,-953,1485,-896,1376,-758,1196,-567,1109,-491,1065,-440,992,-378]],[26,1,[4e3,-1075,3810,-1113,3747,-1113,3703,-1080,3690,-1023,3663,-621,3673,-366,3692,-213,3751,21,3797,283]],[16,1,[2472,-3285,2471,-3174,2423,-3084,2322,-2995,2320,-2895,2328,-2822,2288,-2770,2230,-2671,2163,-2536,2138,-2379,2147,-2325]],[26,1,[3022,-3822,2955,-3745,2864,-3623,2612,-3349,2537,-3307,2362,-3251,2202,-3185,1416,-2667,1327,-2620]],[16,1,[4e3,-4889,3938,-4867,3867,-4868,3731,-4842,3676,-4809,3623,-4805,3566,-4733,3548,-4670,3431,-4514,3343,-4356,3294,-4306,3246,-4138,3222,-4089,3161,-3991,3085,-3888,3022,-3822]]],A:[[60,[-4e3,3443,-3850,3169,-3604,2193,-3408,1461,-3377,1253,-3352,704,-3242,-303,-3169,-1418,-3126,-2428,-3212,-2951,-3225,-3409,-3214,-4231,-3199,-4339,-3179,-4411,-3051,-4593,-2921,-4677,-2549,-4751,-1474,-4845,-1267,-4851,-524,-4946,-443,-4985,-387,-5084,-365,-5370,-384,-5700]]],U:[[1,[-1536,5482,-1631,5700,-510,5700,-1536,5482]],[1,[-1707,5700,-1600,5437,-1282,4911,-1236,4768,-1037,4362,-1005,4229,-1052,4188,-1163,4126,-1417,4022,-1674,3926,-2127,3782,-2559,3679,-2901,5172,-4e3,4899,-4e3,5700,-1707,5700]],[1,[-470,4211,-163,4245,-152,4178,28,4201,6,4544,-516,4510,-517,4788,-46,4806,-20,5159,-312,5176,-325,5259,20,5700,4e3,5700,4e3,3160,3771,3250,3224,3721,3209,3775,3268,3861,3253,3932,2695,4606,2576,4673,2404,4696,2266,4658,2121,4587,2077,4497,2014,4416,1733,4403,1576,4359,1431,4296,1226,4434,1071,4429,526,4386,588,4223,354,4226,348,4101,268,4106,295,3918,328,3778,-63,3775,-146,3765,-322,3718,-385,3721,-426,3752,-466,3860,-496,4013,-515,4180,-470,4211]],[1,[2535,3551,2792,3985,3139,3621,3108,3567,3007,3603,2889,3595,2807,3532,2571,3072,2533,3160,2505,3305,2503,3428,2535,3551]],[1,[2335,4366,2436,4362,2508,4340,2582,4300,2665,4223,2721,4144,2792,3985,2607,3674,2546,3641,2396,3450,2338,2791,2157,2812,2116,3070,2138,3176,1910,3349,2335,4366]],[1,[2320,4331,1910,3349,1785,3411,1619,3511,1562,3529,1493,3708,1533,3739,1527,4018,1564,4160,1592,4225,1617,4255,1667,4276,1741,4292,2051,4288,2226,4301,2320,4331]],[1,[1562,3529,1619,3511,1785,3411,1910,3349,2048,3241,2059,3092,2005,3088,2039,2869,2091,2413,2091,2138,2066,1879,2001,1705,1919,1543,1799,1353,1715,1384,1778,1548,1813,1710,1851,1964,1864,2170,1851,2362,1859,2429,1672,2864,1616,3034,1585,3233,1562,3529]],[1,[1310,3703,1436,3573,1474,3490,1517,3235,1540,3024,1719,2536,1737,2367,1726,2189,1690,1942,443,847,252,902,109,1003,165,1227,-151,1390,-51,1641,-21,1754,131,1802,91,1910,71,1996,24,1995,19,2160,-26,2435,478,2543,449,2933,-143,2845,-382,3531,-373,3596,-319,3655,-284,3673,-103,3724,118,3729,405,3720,1230,3717,1310,3703]],[1,[1612,1878,1690,1942,1667,1740,1619,1560,1509,1307,1416,1202,1263,1105,1010,994,689,821,595,756,585,805,938,1118,1628,1834,1612,1878]],[1,[2622,1086,2837,1532,2942,1677,3231,1470,3020,1085,2919,1120,2818,976,2622,1086]],[1,[2576,2543,2878,2473,2941,2484,3031,2525,3116,2691,3195,2757,3364,2961,3463,2926,3531,2825,3616,2745,3195,2028,2837,1532,2578,994,2461,1053,2417,1141,2583,1562,2546,1599,2644,2015,2572,2031,2479,1725,2371,1735,2479,2115,2576,2543]],[1,[3643,2809,3572,2869,3528,3059,3448,3175,3297,3381,3108,3567,3139,3621,3206,3528,3307,3436,3558,3165,3637,3067,3751,2978,3816,2951,4e3,2928,4e3,2573,3944,2569,3958,2477,4e3,2471,4e3,2102,3941,2067,3730,2158,3584,1799,3391,1762,3231,1470,2942,1677,3195,2028,3616,2745,3643,2809]],[1,[2500,-3352,2691,-3430,2864,-3623,3161,-3991,3204,-4328,3172,-4371,3143,-4461,3155,-4521,3198,-4603,3174,-4824,3163,-4842,2958,-4791,2859,-4791,2759,-4857,2619,-4839,2497,-4845,2422,-4653,2370,-4217,2446,-3410,2500,-3352]],[2,[1056,-1928,1132,-1828,1438,-1702,1930,-1717,1968,-1936,1056,-1928]],[2,[1597,-1431,1796,-1450,1848,-1486,1925,-1689,1991,-1984,979,-1973,1018,-1831,1495,-1607,1597,-1431]],[2,[1179,-1158,1182,-1225,1153,-1301,1068,-1268,1016,-1382,943,-1419,901,-1262,967,-905,1109,-943,1130,-965,1164,-1041,1028,-1065,1058,-1185,1179,-1158]],[2,[626,-954,661,-900,843,-939,938,-922,884,-1266,930,-1426,944,-1507,659,-1589,622,-1533,593,-1535,549,-1463,518,-1335,536,-1334,533,-1260,520,-1260,626,-954]],[1,[2661,624,2666,-1262,2543,-1344,1913,-1413,1903,-1453,1867,-1408,1622,-1388,1579,-1372,1539,-1338,1514,-1235,1525,-1127,1521,-953,1586,-914,1766,-726,1789,-659,1791,-401,1833,-318,2070,-194,2235,-83,2286,13,2424,522,2535,599,2661,624]],[1,[2424,522,2395,578,2460,701,2622,1086,2818,976,2919,1120,3020,1085,3231,1470,3552,1249,3353,885,3404,802,3287,364,3114,386,2824,593,2661,624,2535,599,2424,522]],[1,[1756,646,2183,1098,2297,1108,2280,935,1895,517,1756,646]],[1,[1586,-914,1521,-953,1376,-758,1196,-567,1109,-491,1003,-252,966,-137,943,53,954,154,1182,81,1263,429,1535,247,1756,646,1895,517,1869,132,1991,102,2100,559,2461,1053,2578,994,2460,701,2395,578,2424,522,2286,13,2235,-83,2070,-194,1833,-318,1791,-401,1789,-659,1766,-726,1586,-914]],[1,[-167,552,-171,438,-161,326,-291,-156,-456,-102,-435,-31,-576,34,-449,679,-167,552]],[2,[649,-317,557,-396,393,-478,138,-727,111,-764,-3,-1032,-37,-1145,-68,-1220,-105,-1272,-127,-1333,-149,-1412,-153,-1481,-137,-1613,-523,-1666,-523,-1542,-460,-1223,-835,-1205,-813,-679,-514,-780,-316,-162,-303,-152,-15,-245,-16,-289,60,-292,62,-259,465,-275,464,-320,533,-322,534,-276,649,-317]],[2,[73,-4667,-235,-4650,-1284,-4559,-1274,-4433,-635,-4481,-637,-4509,-567,-4515,-565,-4484,1,-4543,-1,-4577,94,-4587,73,-4667]],[2,[-1480,-4537,-1408,-4422,-1362,-4428,-1364,-4453,-1386,-4490,-1391,-4548,-1480,-4537]],[2,[-1664,-4553,-1643,-4507,-1633,-4505,-1598,-4547,-1656,-4605,-1634,-4555,-1664,-4553]],[2,[-1616,-4399,-1455,-4417,-1513,-4476,-1536,-4480,-1561,-4464,-1616,-4399]],[4,[-949,-3657,-962,-3697,-988,-3900,-1141,-3862,-1146,-3883,-1288,-3846,-1240,-3592,-949,-3657]],[4,[-977,-3675,-1007,-3883,-1227,-3834,-1192,-3620,-977,-3675]],[2,[-2708,-4346,-2192,-4399,-2205,-4521,-2056,-4534,-2058,-4678,-2732,-4609,-2708,-4346]],[2,[-2768,-4300,-2930,-3344,-2673,-3316,-2598,-4345,-1879,-4419,-1908,-4733,-2707,-4667,-2901,-4629,-3037,-4493,-2791,-4463,-2768,-4300]],[1,[-2715,3515,-2116,3657,-1654,3788,-1367,3907,-827,4072,-748,4011,-685,3923,-584,3777,-485,3581,-456,3507,-266,2864,-1e3,2655,-1017,2771,-1219,2725,-1311,3048,-2134,2834,-2130,2753,-2433,2591,-2715,3515]],[2,[-1262,-5009,-1230,-4998,-1224,-5063,-1235,-5109,-1268,-5095,-1257,-5052,-1262,-5009]],[2,[-1426,-4903,-1488,-4949,-1508,-4974,-1530,-5031,-1562,-5052,-1552,-4985,-1524,-4937,-1482,-4899,-1426,-4903]],[2,[-1393,-5014,-1375,-5020,-1363,-5044,-1375,-5068,-1393,-5074,-1412,-5066,-1422,-5049,-1412,-5021,-1393,-5014]],[2,[-1577,-4896,-1518,-4900,-1565,-4962,-1583,-5045,-1577,-4896]],[2,[-1567,-4608,-1544,-4602,-1511,-4632,-1547,-4672,-1552,-4668,-1529,-4642,-1567,-4608]],[2,[-1330,-4917,-1267,-4924,-1246,-4954,-1286,-4964,-1330,-4917]],[2,[-1026,-4756,-1029,-4799,-1137,-4787,-1178,-4674,-1106,-4690,-1046,-4749,-1026,-4756]],[2,[-1210,-4587,-1002,-4606,-268,-4666,-274,-4685,-927,-4632,-1150,-4598,-1203,-4604,-1210,-4587]],[2,[-947,-4703,-279,-4754,-277,-4773,-948,-4721,-947,-4703]],[2,[-259,-4756,-80,-4770,-78,-4786,-263,-4774,-259,-4756]],[2,[213,-4787,270,-4824,285,-4890,250,-4948,185,-4965,141,-4947,124,-4930,106,-4886,107,-4862,114,-4839,144,-4802,166,-4791,213,-4787]],[1,[1765,-4336,1822,-4393,1917,-4421,2064,-4492,1995,-5700,1540,-5700,1569,-5371,1599,-5200,1372,-5039,1581,-4317,1765,-4336]],[1,[2040,-4926,2463,-4873,2497,-4845,2619,-4839,2759,-4857,2866,-4911,3073,-4939,3176,-5e3,3212,-5132,3454,-5700,1995,-5700,2040,-4926]],[1,[3917,-2741,3701,-2807,3425,-2853,3232,-2866,3114,-2853,3089,-3138,3110,-3418,3161,-3678,3254,-3997,3167,-4069,3161,-3991,2864,-3623,2766,-3518,2756,-3473,2641,-3297,2576,-3022,2232,-2549,2147,-2325,1929,-1514,1903,-1453,1913,-1413,2543,-1344,2666,-1262,2661,624,2824,593,3114,386,3287,364,3404,802,3353,885,3605,1346,3946,1859,4e3,1865,4e3,-2677,3917,-2741]],[3,[3089,-3138,3114,-2853,3232,-2866,3425,-2853,3701,-2807,3917,-2741,4e3,-2677,4e3,-5700,3454,-5700,3212,-5132,3176,-5e3,3073,-4939,2866,-4911,2759,-4857,2859,-4791,2958,-4791,3163,-4842,3174,-4824,3198,-4603,3155,-4521,3143,-4461,3172,-4371,3204,-4328,3167,-4069,3254,-3997,3161,-3678,3110,-3418,3089,-3138]],[3,[3231,1470,3391,1762,3584,1799,3730,2158,3941,2067,4e3,2102,4e3,1865,3946,1859,3605,1346,3552,1249,3231,1470]],[3,[3958,2477,3944,2569,4e3,2573,4e3,2471,3958,2477]],[3,[2055,-1984,2147,-2325,2232,-2549,2576,-3022,2641,-3297,2756,-3473,2766,-3518,2691,-3430,2500,-3352,2446,-3410,2373,-4187,2396,-4483,2422,-4653,2497,-4845,2463,-4873,2040,-4926,2064,-4492,1917,-4421,1822,-4393,1765,-4336,1581,-4317,1569,-4190,1725,-3563,1706,-3430,1648,-3282,1633,-3092,1268,-2959,1218,-2932,1409,-2672,1269,-2610,1215,-2613,1065,-2599,889,-2540,773,-2432,650,-2404,778,-1926,782,-1723,898,-1900,979,-1973,2055,-1984]],[3,[1869,132,1895,517,2280,935,2297,1108,2417,1141,2461,1053,2100,559,1991,102,1869,132]],[3,[1800,1012,1845,955,2107,1261,2042,1341,2226,1751,2333,1907,2415,2189,2503,2573,2533,2734,2571,3072,2617,3035,2613,2764,2576,2543,2479,2115,2371,1735,2479,1725,2572,2031,2644,2015,2546,1599,2583,1562,2417,1141,2297,1108,2183,1098,1756,646,1535,247,1313,388,1338,448,1439,593,1800,1012]],[3,[1765,1052,1284,698,1139,622,1559,1125,1655,1267,1715,1384,1799,1353,1919,1543,2001,1705,2066,1879,2091,2138,2091,2413,2039,2869,2005,3088,2059,3092,2048,3241,2138,3176,2116,3070,2157,2812,2338,2791,2396,3450,2546,3641,2607,3674,2535,3551,2503,3428,2505,3305,2533,3160,2571,3072,2533,2734,2415,2189,2333,1907,2226,1751,2042,1341,1932,1172,1800,1012,1765,1052]],[3,[873,-302,810,-320,701,-308,649,-317,534,-276,535,-249,466,-247,465,-275,62,-259,63,-226,-14,-223,-15,-245,-291,-156,-161,326,-171,438,-165,623,160,704,252,902,443,847,1612,1878,1628,1834,938,1118,585,805,595,756,689,821,1010,994,1263,1105,1416,1202,1509,1307,1619,1560,1667,1740,1726,2189,1824,2179,1801,1889,1751,1588,1663,1374,1570,1224,1139,737,1040,590,956,399,817,464,743,337,644,74,636,-38,678,-109,754,-152,866,-164,873,-302]]],V:[[-1523,5567,-1230,5567],[-1550,5622,-971,5622],[-1578,5677,-760,5677],[-2557,3762,-2296,3762],[-2570,3817,-2082,3817],[-2582,3872,-1910,3872],[-2595,3927,-1737,3927],[-2608,3982,-1582,3982],[-2620,4037,-1435,4037],[-2633,4092,-1299,4092],[-2645,4147,-1166,4147],[-2658,4202,-1067,4202],[-2671,4257,-1032,4257],[-2683,4312,-1045,4312],[-2696,4367,-1061,4367],[-2709,4422,-1088,4422],[-2721,4477,-1114,4477],[-2734,4532,-1141,4532],[-2746,4587,-1168,4587],[-2759,4642,-1194,4642],[-2772,4697,-1221,4697],[-2784,4752,-1250,4752],[-2797,4807,-1270,4807],[-2809,4862,-1287,4862],[-2822,4917,-1309,4917],[-3980,4972,-3789,4972],[-2835,4972,-1343,4972],[-3980,5027,-3568,5027],[-2847,5027,-1376,5027],[-3980,5082,-3348,5082],[-2860,5082,-1410,5082],[-3980,5137,-3127,5137],[-2873,5137,-1443,5137],[-3980,5192,-2906,5192],[-2897,5192,-1477,5192],[-3980,5247,-1509,5247],[-3980,5302,-1542,5302],[-3980,5357,-1575,5357],[-3980,5412,-1608,5412],[-3980,5467,-1634,5467],[-3980,5522,-1657,5522],[-3980,5577,-3703,5577],[-3571,5577,-1680,5577],[-3980,5632,-3710,5632],[-3580,5632,-1702,5632],[3866,3231,3980,3231],[3759,3286,3980,3286],[3695,3341,3980,3341],[3631,3396,3980,3396],[3567,3451,3980,3451],[3503,3506,3980,3506],[3439,3561,3980,3561],[3376,3616,3980,3616],[3312,3671,3980,3671],[3248,3726,3980,3726],[-416,3781,-161,3781],[3237,3781,3980,3781],[-436,3836,294,3836],[3275,3836,3980,3836],[-452,3891,281,3891],[3282,3891,3980,3891],[-463,3946,270,3946],[3267,3946,3980,3946],[-473,4001,261,4001],[3222,4001,3980,4001],[-481,4056,252,4056],[3176,4056,3980,4056],[-487,4111,249,4111],[3131,4111,3980,4111],[-494,4166,-169,4166],[-86,4166,331,4166],[3085,4166,3980,4166],[47,4221,334,4221],[3040,4221,3980,4221],[43,4276,546,4276],[2994,4276,3980,4276],[40,4331,525,4331],[2949,4331,3980,4331],[36,4386,506,4386],[1333,4386,1599,4386],[2903,4386,3980,4386],[33,4441,978,4441],[1250,4441,2009,4441],[2858,4441,3980,4441],[29,4496,2051,4496],[2812,4496,3980,4496],[-497,4551,-191,4551],[25,4551,2081,4551],[2767,4551,3980,4551],[-497,4606,2115,4606],[2721,4606,3980,4606],[-497,4661,2226,4661],[2638,4661,3980,4661],[-497,4716,3980,4716],[-431,4771,3980,4771],[-25,4826,3980,4826],[-21,4881,3980,4881],[-17,4936,3980,4936],[-13,4991,3980,4991],[-9,5046,3980,5046],[-4,5101,3980,5101],[0,5156,3980,5156],[-297,5211,3980,5211],[-294,5266,3980,5266],[-251,5321,3980,5321],[-208,5376,3980,5376],[-165,5431,3980,5431],[-122,5486,3980,5486],[-78,5541,3980,5541],[-35,5596,3980,5596],[8,5651,3980,5651],[2829,3902,2682,3761],[2866,3862,2580,3588],[2903,3821,2534,3468],[2941,3781,2524,3382],[2980,3742,2525,3307],[3019,3703,2929,3618],[2731,3428,2537,3243],[3057,3664,3013,3622],[2654,3278,2550,3178],[2287,2817,2331,2935],[2685,3887,2740,4033],[2231,2824,2349,3141],[2561,3711,2708,4105],[2175,2831,2367,3346],[2436,3534,2672,4165],[2157,2942,2632,4216],[2139,3052,2588,4256],[2137,3202,2542,4290],[2090,3235,2493,4315],[2044,3269,2440,4331],[1999,3305,2346,4237],[1953,3340,2168,3916],[1864,3394,2234,4282],[1814,3419,2173,4278],[1766,3446,2112,4275],[1718,3474,2050,4268],[1671,3503,1990,4269],[1622,3530,1931,4269],[1573,3554,1872,4270],[1544,3627,1812,4271],[1551,3789,1753,4272],[1549,3925,1689,4260],[1580,4142,1610,4215],[1609,3493,1645,3005],[1667,3459,1714,2820],[1807,1560,1812,1487],[1724,3424,1780,2674],[1847,1759,1867,1497],[1782,3390,1847,2515],[1883,2029,1916,1580],[1839,3362,1964,1676],[1896,3333,2011,1789],[1955,3288,2053,1957],[2013,3243,2023,3109],[-332,3612,-305,3370],[-95,1475,-85,1379],[-281,3652,-224,3136],[-52,1583,-26,1348],[-227,3668,-143,2903],[-11,1713,33,1318],[-173,3683,-84,2874],[40,1752,91,1288],[-120,3698,-30,2882],[21,2425,66,2016],[93,1769,150,1257],[163,1138,175,1033],[-65,3705,25,2890],[75,2436,142,1828],[146,1789,241,934],[-10,3706,79,2898],[129,2448,299,909],[45,3707,134,2906],[183,2459,356,892],[100,3709,188,2914],[237,2471,413,876],[156,3708,243,2923],[291,2483,467,894],[211,3706,297,2931],[345,2494,517,939],[267,3704,352,2939],[399,2506,568,983],[322,3703,406,2947],[453,2518,618,1028],[378,3701,461,2949],[482,2764,668,1072],[433,3700,719,1117],[489,3700,769,1161],[544,3699,820,1206],[600,3699,870,1250],[655,3699,921,1295],[710,3699,971,1339],[766,3698,1021,1384],[821,3698,1072,1428],[876,3698,1122,1473],[932,3698,1173,1517],[987,3698,1223,1562],[1042,3697,1273,1606],[1098,3697,1324,1651],[1153,3697,1374,1695],[1208,3697,1425,1740],[1265,3690,1475,1784],[1323,3660,1526,1829],[1386,3596,1576,1873],[1453,3487,1627,1916],[1579,2852,1675,1979],[1657,2642,1706,2197],[1390,1209,1464,1287],[1215,1106,1553,1459],[1084,1048,1608,1595],[942,980,1637,1705],[785,895,1654,1802],[2983,1119,3181,1481],[2930,1137,3136,1513],[2798,1010,3091,1546],[2750,1037,3046,1578],[2702,1064,3001,1610],[2654,1091,2956,1642],[2560,1025,2619,1126],[3059,1874,3576,2755],[2511,1050,3535,2793],[2467,1085,3498,2838],[2442,1149,3464,2888],[2573,1482,3350,2804],[2577,1597,3164,2595],[2602,1748,3089,2576],[2645,1929,2964,2473],[2644,2036,2890,2455],[2412,1751,2524,1940],[2587,2048,2831,2463],[2442,1910,2775,2476],[2501,2118,2719,2489],[2540,2294,2662,2502],[3937,2090,3980,2295],[3885,2113,3958,2457],[3834,2135,3886,2381],[3903,2462,3925,2565],[3928,2580,3980,2827],[3782,2158,3828,2372],[3852,2486,3940,2905],[3730,2178,3885,2909],[3628,1959,3831,2919],[3540,1811,3778,2936],[3481,1799,3671,2694],[3697,2819,3727,2961],[3423,1788,3618,2708],[3645,2839,3679,2999],[3357,1741,3530,2559],[3597,2875,3631,3036],[3265,1574,3442,2409],[3565,2990,3585,3087],[3197,1519,3354,2260],[3148,1554,3266,2110],[3100,1589,3181,1976],[3051,1624,3102,1865],[3002,1659,3022,1755],[2433,-3760,2418,-4493],[2496,-3386,2469,-4717],[2551,-3394,2521,-4824],[2605,-3417,2576,-4821],[2660,-3442,2631,-4820],[2714,-3501,2686,-4827],[2768,-3559,2741,-4835],[2821,-3618,2797,-4808],[2875,-3685,2853,-4772],[2928,-3756,2908,-4771],[2982,-3819,2963,-4771],[3036,-3870,3017,-4784],[3090,-3933,3072,-4797],[3143,-4020,3135,-4422],[3133,-4511,3127,-4812],[1585,-947,1586,-1341],[1640,-900,1641,-1362],[1694,-845,1696,-1367],[1749,-789,1751,-1370],[1804,-701,1806,-1369],[1858,-336,1861,-1277],[1913,-308,1916,-1275],[1968,-279,1971,-1387],[2023,-250,2026,-1381],[2078,-221,2081,-1375],[2133,-185,2136,-1369],[2188,-149,2191,-1363],[2243,-112,2246,-1357],[2298,-25,2301,-1351],[2352,150,2356,-1345],[2407,351,2411,-1339],[2461,514,2466,-1333],[2516,531,2521,-1327],[2571,531,2576,-1298],[2626,531,2630,-1261],[2541,848,2462,583],[2656,1044,2533,627],[2705,1016,2594,639],[2755,988,2655,651],[2804,961,2710,643],[2882,1033,2764,633],[2956,1086,2818,623],[3007,1068,2868,596],[3101,1192,2915,562],[3226,1420,2963,529],[3281,1411,3010,495],[3329,1378,3057,461],[3376,1345,3105,427],[3424,1312,3157,409],[3472,1279,3384,984],[3347,857,3212,402],[3340,643,3267,395],[1860,576,2268,1015],[1820,614,2257,1085],[1519,-898,1749,-690],[1487,-853,1760,-606],[1453,-810,1758,-534],[1418,-766,1760,-458],[2144,-111,2230,-33],[1383,-724,1776,-369],[1915,-244,2276,83],[1345,-684,2303,181],[1307,-644,2329,279],[1270,-604,2356,378],[1232,-564,1956,90],[2023,151,2382,476],[1192,-526,1891,106],[2046,245,2386,553],[1150,-490,1850,143],[2068,340,2411,650],[1113,-450,1855,222],[2091,435,2469,777],[1089,-397,1860,300],[2113,529,2516,893],[1066,-344,1866,379],[2243,721,2531,981],[1042,-291,1871,458],[2403,939,2489,1017],[1020,-237,1065,-196],[1156,-114,1533,227],[1560,251,1860,522],[1001,-180,1057,-129],[1104,-87,1483,256],[1643,400,1819,560],[984,-121,1186,62],[1201,75,1435,287],[1725,549,1779,598],[974,-56,1123,79],[1223,169,1387,317],[966,11,1063,98],[1245,263,1339,348],[-294,-90,-189,414],[-348,-80,-216,552],[-400,-60,-268,575],[-444,-5,-319,598],[-496,19,-370,621],[-547,42,-422,645],[-888,2708,-293,2884],[-992,2734,-309,2937],[-1006,2787,-324,2989],[-1215,2783,-340,3042],[-1230,2836,-355,3095],[-1245,2889,-371,3148],[-1260,2942,-387,3200],[-2431,2653,-2273,2699],[-1275,2995,-402,3253],[-2447,2705,-2152,2793],[-1290,3048,-418,3306],[-2463,2758,-433,3359],[-2480,2810,-449,3411],[-2496,2863,-464,3464],[-2512,2916,-481,3516],[-2528,2968,-502,3568],[-2544,3021,-525,3618],[-2560,3073,-550,3668],[-2576,3126,-576,3718],[-2592,3179,-602,3767],[-2608,3231,-635,3815],[-2624,3284,-668,3863],[-2640,3337,-701,3910],[-2650,3391,-734,3958],[-2672,3442,-772,4004],[-2688,3494,-2604,3519],[-1368,3885,-826,4045],[1968,-5680,2035,-4500],[1912,-5680,1981,-4474],[1857,-5680,1927,-4448],[1802,-5680,1874,-4429],[1747,-5680,1819,-4413],[1692,-5680,1767,-4366],[1637,-5680,1713,-4351],[1582,-5680,1604,-5286],[1610,-5183,1658,-4345],[1557,-5146,1603,-4339],[1504,-5108,1537,-4541],[1451,-5071,1468,-4778],[2778,-4889,2475,-4889],[2962,-4944,2059,-4944],[3136,-4999,2055,-4999],[3170,-5054,2052,-5054],[3185,-5109,2049,-5109],[3204,-5164,2046,-5164],[3228,-5219,2043,-5219],[3251,-5274,2040,-5274],[3274,-5329,2037,-5329],[3298,-5384,2033,-5384],[3321,-5439,2030,-5439],[3344,-5494,2027,-5494],[3368,-5549,2024,-5549],[3391,-5604,2021,-5604],[3415,-5659,2018,-5659],[1949,-1430,1949,-1490],[2004,-1423,2004,-1704],[2059,-1417,2059,-1903],[2114,-1411,2114,-2102],[2169,-1405,2169,-2300],[2224,-1399,2224,-2472],[2279,-1393,2279,-2580],[2334,-1387,2334,-2655],[2389,-1381,2389,-2300],[2389,-2316,2389,-2731],[2444,-1375,2444,-2270],[2444,-2419,2444,-2807],[2499,-1369,2499,-2270],[2499,-2404,2499,-2882],[2554,-1361,2554,-2958],[2609,-1324,2609,-3075],[2664,-1287,2664,-3295],[2719,584,2719,-3380],[2774,574,2774,-3466],[2829,555,2829,-3544],[2884,516,2884,-3604],[2939,476,2939,-3677],[2994,437,2994,-3747],[3049,398,3049,-3815],[3104,360,3104,-2836],[3104,-3492,3104,-3875],[3159,352,3159,-2838],[3159,-3744,3159,-3950],[3214,345,3214,-2844],[3214,-3932,3214,-4004],[3269,339,3269,-2843],[3324,332,3324,-2839],[3379,325,3379,-2836],[3434,318,3434,-2831],[3489,311,3489,-2822],[3544,304,3544,-2813],[3599,294,3599,-2804],[3654,283,3654,-290],[3654,-907,3654,-2795],[3709,272,3709,-30],[3709,-1120,3709,-2784],[3764,-1141,3764,-2767],[3819,-1140,3819,-2750],[3874,-1129,3874,-2733],[3929,-1118,3929,-2706],[3382,644,3382,381],[3437,998,3437,374],[3492,1098,3492,367],[3547,1199,3547,361],[3602,1300,3602,351],[3657,1389,3657,340],[3712,1472,3712,329],[3767,1554,3767,318],[3822,1637,3822,1098],[3822,1023,3822,309],[3877,1720,3877,1120],[3877,993,3877,304],[3932,1793,3932,1047],[3932,1027,3932,298],[3925,-1061,3925,243],[3870,-1072,3870,248],[3815,-1083,3815,224],[3760,-1085,3760,-57],[3705,-830,3705,-335]],F:[[3929,-4154],[3970,-5455],[3512,-4561],[3754,-5172],[3840,-4055],[3878,-4257],[3293,-3315],[3980,-4582],[3961,-2891],[3633,-2850],[3585,-5296],[3376,-4207],[3193,-5023],[3406,-3761],[3924,-3940],[3369,-3657],[3349,-5044],[3618,-3370],[3856,-4544],[3676,-5573],[3894,-4076],[3225,-4647],[3965,-4401],[3879,-4505],[3140,-3260],[3846,-2926],[3736,-3820],[3412,-3569],[3218,-4190],[3464,-3834],[3355,-5360],[3587,-4226],[3379,-3893],[3919,-3919],[3620,-4724],[3696,-4156],[3230,-3464],[2985,-4839],[3884,-3243],[3778,-3792],[3381,-2984],[3812,-4667],[3687,-3901],[3410,-3796],[3360,-5358],[3872,-2768],[3792,-4630],[3545,-3370],[3634,-3176],[3245,-3430],[3236,-2889],[3718,-4553],[3732,-5498],[3907,-3604],[3732,-3800],[3859,-4444],[3698,-3056],[3544,-3324],[3962,-3705],[3998,-4223],[3916,-5640],[3956,-5191],[3800,-4798],[3684,-5326],[3531,-4921],[3871,-5294],[3488,-3010],[3427,-3672],[3764,-3562],[3782,-5023],[3888,-4177],[3895,-3588],[3669,-2825],[3121,-3217],[3746,-4577],[3857,-4156],[3929,-3367],[3992,-3545],[3926,-2905],[3069,-4926],[3155,-3167],[3994,-4439],[3556,-4053],[3340,-2987],[3319,-3630],[3662,-5690],[3173,-3379],[3680,-2896],[3257,-4432],[3873,-2810],[3669,-3033],[3462,-3162],[3163,-3410],[3700,-3831],[3800,-3655],[3882,-4088],[3664,-2903],[3740,-3081],[3454,-3405],[3945,-4370],[3628,-2819],[3355,-3008],[3407,-5076],[3981,-4275],[3297,-3349],[3910,-5692],[3617,-5269],[3390,-3120],[3203,-3524],[3667,-4066],[3161,-3463],[3735,-4185],[3894,-5181],[3899,-5686],[3943,-3858],[3301,-4393],[3387,-4136],[3298,-4179],[3687,-4762],[3622,-2937],[3673,-3888],[3615,-3002],[3338,-2997],[2830,-4842],[3451,-3980],[3925,-4745],[3536,-5013],[3893,-5383],[3380,-3885],[3403,-5307],[3822,-3449],[3482,-3475],[3748,-4123],[3557,-5622],[3226,-4726],[3204,-2904],[3927,-5520],[3484,-5101],[3182,-3554],[3769,-5563],[3951,-3396],[3249,-3277],[3068,-4912],[3895,-3225],[3533,-5217],[3148,-2902],[3827,-4322],[3144,-4890],[3476,-4139],[3830,-4330],[3560,-4316],[3597,-2976],[3878,-4608],[3597,-5095],[3873,-3887],[3625,-3923],[3597,-4380],[3377,-5376],[3995,-5189],[3773,-3781],[3691,-4098],[3442,-4663],[3521,-4700],[3900,-2896],[3213,-4302],[3946,-5235],[3869,-4007],[3483,-3349],[3226,-4756],[3918,-5426],[3245,-5105],[3740,-4138],[3903,-3315],[3598,-4557],[3568,-3433],[3524,-4340],[3797,-3107],[3761,-3868],[3290,-3359],[3424,-3930],[3583,-4284],[3127,-4950],[3256,-3246],[3351,-4516],[3726,-4874],[3728,-5361],[3399,-4666],[3988,-3387],[3547,-5226],[3112,-3248],[3948,-5589],[3468,-5101],[3636,-5686],[3678,-4075],[3548,-4242],[3595,-3179],[3509,-4473],[3734,-5665],[3609,-4611],[3634,-4608],[3487,-5578],[3695,-3693],[3821,-3042],[3439,-5266],[3610,-3571],[3657,-5450],[3391,-4375],[3776,-5432],[3678,-4688],[3603,-5207],[3527,-3430],[3617,-3377],[3519,-4137],[3590,-5336],[3587,-5251],[3340,-4298],[3657,-3770],[3359,-3635],[3242,-4260],[3281,-3414],[3966,-5017],[3803,-5164],[3245,-4658],[3327,-3532],[3494,-4794],[3444,-5663],[3338,-2987],[3640,-2861],[3816,-5336],[3808,-3598],[3138,-3255],[3240,-4065],[3380,-3792],[3951,-3970],[3927,-2801],[3394,-4604],[3302,-4687],[3379,-3820],[3694,-5144],[3444,-5298],[3792,-4972],[3952,-5007],[3490,-4391],[3955,-4599],[3492,-2991],[3784,-2996],[3377,-5078],[3629,-3604],[3737,-3723],[3770,-2808],[3204,-3280],[3296,-4452],[3991,-5227],[3396,-3243],[3573,-4467],[3741,-4940],[3418,-4127],[3839,-5323],[3981,-4640],[3973,-3488],[3387,-3014],[3680,-3456],[3957,-2897],[3168,-3132],[2959,-4805],[3987,-5329],[3508,-3437],[3782,-2850],[3597,-4128],[3103,-3096],[3223,-3650],[3980,-5023],[3817,-5457],[3958,-3745],[3199,-3257],[3645,-3319],[3252,-3185],[3733,-4168],[3360,-3220],[3261,-3222],[3208,-4674],[3185,-4908],[3492,-4097],[3899,-4589],[3954,-3990],[3410,-4109],[3515,-3652],[3984,-3814],[3785,-5588],[3340,-5077],[3564,-3307],[3461,-3563],[3819,-3380],[3574,-5167],[3162,-3587],[3377,-4518],[3454,-5113],[3881,-4735],[3703,-3733],[3337,-3423],[3524,-3459],[3442,-4e3],[3394,-5317],[3939,-3058],[3590,-2845],[3813,-5197],[3703,-3887],[3642,-5245],[3512,1404],[3873,2034],[3673,1776],[3597,1604],[3303,1590],[3766,1870],[3905,1847],[3408,1593],[3589,1649],[3683,1826],[3557,1776],[3596,1507],[3671,1559],[3496,1568],[3318,1559],[3978,2013],[3325,1421],[3711,1785],[3448,1651],[3512,1616],[3712,2093],[3801,1860],[3697,1810],[3614,1365],[3775,1790],[3660,1765],[3251,1467],[3676,1852],[3579,1595],[3944,2012],[3601,1690],[3623,1698],[3846,1847],[3802,2122],[3808,1918],[3774,2096],[3469,1378],[3802,1663],[3663,1567],[3402,1712],[3425,1467],[2042,-2536],[1659,-2455],[2172,-4686],[743,-2187],[1721,-3964],[1981,-3128],[1992,-3140],[2080,-3153],[1977,-3948],[1794,-4095],[1710,-2729],[2366,-2878],[1816,-2067],[1883,-2411],[1836,-4338],[1081,-2313],[2415,-3726],[2197,-4020],[2330,-4536],[2319,-4155],[919,-2015],[1546,-2201],[1443,-2977],[2330,-4203],[2403,-4826],[2038,-3024],[821,-2322],[2380,-4577],[2107,-2346],[1048,-2333],[1657,-3885],[1536,-2259],[1368,-2032],[1479,-2503],[2196,-3067],[1596,-2674],[2258,-4047],[1787,-3189],[1700,-3696],[1657,-2584],[2354,-4748],[1956,-3709],[2096,-4902],[2234,-4077],[1999,-4278],[1916,-2380],[2375,-4426],[2150,-3235],[1779,-3891],[1670,-3130],[1854,-2654],[2154,-3012],[1687,-2e3],[1882,-4234],[2358,-4457],[1801,-2072],[2386,-4522],[1609,-2835],[2161,-3747],[1336,-2393],[1927,-4237],[2397,-4665],[1093,-2408],[2356,-3496],[2227,-4047],[2240,-4676],[2204,-4814],[2059,-4594],[2309,-3596],[1698,-3364],[2258,-2820],[1383,-2205],[1002,-2383],[867,-2083],[1815,-3768],[1421,-2618],[1960,-3426],[1078,-2048],[2145,-3072],[2281,-3698],[2250,-4090],[1684,-2497],[1707,-3256],[2135,-3682],[1359,-2755],[2320,-4273],[2070,-3931],[2086,-3543],[2035,-2705],[1596,-2857],[2159,-4886],[1610,-4294],[1720,-2146],[1838,-2873],[1758,-3785],[2292,-4667],[2253,-2801],[1239,-2078],[1846,-2152],[1e3,-2400],[2459,-2878],[2026,-3659],[1958,-3586],[1256,-2411],[1721,-2260],[2056,-3699],[1890,-3277],[1267,-2280],[1732,-3490],[1616,-2454],[796,-2386],[1423,-2805],[1991,-2133],[2167,-4788],[1921,-2924],[2150,-4471],[2405,-3209],[1957,-2802],[2430,-2948],[836,-1899],[1657,-4137],[904,-2294],[1113,-2334],[1090,-2412],[1357,-2797],[1197,-2400],[2107,-2951],[1894,-2349],[1687,-1986],[2385,-3337],[1546,-2296],[2305,-4496],[1786,-3806],[2376,-3955],[1686,-2510],[949,-2369],[1513,-2810],[1673,-3322],[939,-2393],[1795,-2554],[2310,-4267],[1217,-2111],[2260,-3273],[1914,-3782],[1629,-2351],[1975,-3813],[1823,-2668],[1756,-3070],[1770,-3384],[1508,-2363],[2168,-3898],[2262,-3160],[2351,-2826],[1832,-3916],[2196,-2819],[2280,-3459],[1919,-2248],[1778,-3094],[2185,-3991],[2025,-2525],[1018,-2470],[1478,-2313],[2059,-3695],[2003,-3758],[1626,-2019],[1883,-4304],[1374,-2586],[1869,-3525],[2056,-4068],[1326,-2529],[985,-2337],[733,-2182],[1935,-3114],[2003,-4144],[1850,-2300],[1622,-4270],[2395,-3162],[1797,-4056],[2057,-4677],[2285,-3778],[1759,-2364],[1820,-4318],[1906,-4212],[815,-1904],[1360,-2970],[1341,-2285],[1123,-2072],[1772,-2406],[1034,-1979],[1814,-4341],[2212,-4622],[2035,-3494],[1875,-2323],[2250,-4627],[1789,-2760],[2054,-3551],[2337,-4400],[2409,-3448],[2015,-2982],[1210,-2563],[1458,-2923],[2110,-3376],[2011,-4406],[2441,-3421],[2362,-3471],[2178,-3797],[2634,-3318],[1658,-2707],[1979,-2565],[765,-2266],[2211,-4274],[1379,-2941],[2136,-3762],[971,-2032],[1403,-2423],[1183,-2148],[1736,-4001],[2186,-3062],[2227,-4041],[1787,-4189],[1721,-3603],[1977,-4041],[1935,-2489],[1747,-2806],[808,-1835],[2411,-3468],[2284,-3593],[2551,-3280],[2105,-4448],[2248,-4383],[1332,-2206],[2024,-3902],[857,-2292],[1573,-2289],[968,-2117],[2049,-2302],[1584,-3057],[2311,-4518],[1581,-3027],[2047,-3161],[1952,-2706],[1790,-4270],[2195,-4849],[2215,-2830],[2002,-3240],[1161,-2170],[2318,-3576],[2337,-4026],[2121,-2949],[2198,-2788],[1466,-2556],[808,-2103],[1907,-3730],[1463,-2503],[1933,-3828],[2336,-3078],[2068,-3144],[2140,-2589],[2006,-4114],[1935,-2813],[1668,-2065],[1910,-3038],[1512,-2923],[713,-2402],[1907,-3093],[1333,-2469],[2280,-4476],[2026,-4094],[2301,-4737],[2259,-4856],[2321,-3494],[1574,-2667],[1638,-4260],[2015,-3638],[1231,-2323],[844,-1874],[1961,-4314],[1310,-2228],[1677,-3287],[2379,-3535],[2333,-3693],[1270,-2372],[1791,-2027],[823,-1908],[1811,-3453],[1961,-1988],[1724,-3990],[1324,-2838],[2128,-4565],[2099,-4765],[2133,-3380],[2386,-3671],[1130,-2254],[2403,-3513],[1956,-4022],[1815,-4269],[1483,-2768],[2116,-4328],[1710,-2316],[1827,-3417],[2122,-3009],[1263,-2148],[1952,-2126],[2448,-3340],[2584,-3071],[1390,-2084],[1699,-2032],[1896,-4178],[2176,-4339],[796,-1753],[1768,-3209],[1252,-2475],[2115,-4586],[1480,-2456],[1841,-3632],[2090,-4271],[1764,-2843],[1843,-2294],[2166,-4606],[2029,-2122],[1690,-2749],[1891,-2857],[699,-2223],[2284,-3059],[1681,-3360],[2198,-3636],[2386,-3571],[2005,-2124],[2079,-4745],[2191,-2972],[969,-2545],[1444,-2086],[2093,-4375],[1429,-2439],[1472,-2525],[1714,-3764],[2071,527],[1894,451],[1934,530],[2325,1104],[2175,683],[2148,695],[2202,825],[2377,947],[1904,346],[2058,611],[2350,1043],[2189,735],[2419,1094],[1989,581],[2261,821],[2333,1012],[2366,1038],[2123,759],[1992,338],[1401,389],[2484,2195],[1559,725],[1563,657],[2355,1495],[2279,1196],[1406,422],[1466,557],[2406,2020],[2405,1498],[1636,753],[2471,1573],[2502,1467],[2528,2486],[1487,568],[1943,882],[1495,348],[2309,1384],[2542,1670],[2328,1359],[1882,900],[2141,1065],[2271,1176],[2380,1262],[2484,1572],[2618,1957],[2512,2298],[2425,1178],[2508,1546],[1833,733],[2473,2162],[1468,398],[2219,1222],[2314,1701],[2172,1197],[2354,1329],[2422,1392],[2377,1643],[2323,1505],[2219,1224],[2222,1626],[1486,336],[1473,493],[2549,2622],[2339,1155],[1534,657],[2137,1403],[1472,320],[1608,436],[1511,596],[1454,522],[2359,1941],[2078,1116],[2468,1555],[2386,1818],[2368,1423],[2264,1613],[2512,1514],[2307,1338],[1512,567],[2273,1587],[1425,470],[2459,2896],[2340,2246],[2270,2658],[2446,2818],[1919,1209],[2289,2647],[2393,3181],[1962,1612],[1852,1234],[2246,2472],[2454,3029],[2321,2791],[2244,1935],[1664,1138],[2084,1637],[2100,3191],[1627,1161],[1920,1446],[2175,2565],[2073,2791],[1412,831],[2143,2611],[2120,1736],[1348,856],[2312,2229],[2402,2992],[2157,2357],[1887,1288],[1966,1377],[1517,1001],[2476,2828],[1480,913],[1776,1161],[2150,2772],[1872,1238],[1825,1203],[1656,987],[2447,2690],[2502,2645],[2071,1634],[2183,2789],[2537,2900],[2127,2151],[2132,1688],[2444,2549],[2130,2101],[1525,1063],[1708,1143],[2374,2433],[2313,2767],[2120,1886],[1604,993],[2351,2411],[2039,2983],[2174,2726],[2318,2745],[1932,1407],[2002,1499],[1818,1348],[2187,2243],[2072,1940],[2344,2023],[2009,1400],[2058,3118],[1532,911],[1648,992],[2366,2840],[2052,1529],[2174,2415],[2299,2395],[2256,2110],[2367,3027],[2245,2522],[2109,2879],[1558,1074],[2099,2229],[1854,1408],[2109,2777],[2267,2401],[2318,2360],[1626,965],[2095,1692],[2449,2979],[2376,2729],[1780,1132],[2385,2919],[2061,2754],[2136,1552],[2134,2025],[2278,2601],[2105,2434],[2393,2409],[1679,1241],[1527,1007],[2022,1553],[2484,3025],[100,133],[434,423],[46,342],[604,541],[70,61],[1566,1793],[817,707],[1645,1464],[1072,815],[162,-53],[1686,1551],[740,405],[59,33],[1717,2050],[376,378],[412,323],[578,701],[-26,-137],[1362,1104],[646,971],[281,640],[97,485],[680,900],[1363,1648],[129,606],[377,65],[194,536],[377,394],[980,895],[406,-121],[1548,1266],[284,403],[523,529],[959,643],[116,690],[1544,1370],[532,878],[526,214],[-100,498],[154,379],[-6,510],[709,462],[822,597],[561,762],[705,931],[-196,-89],[888,503],[-66,67],[749,787],[327,144],[719,544],[657,540],[985,643],[-33,307],[210,665],[1496,1290],[561,257],[344,257],[697,971],[-210,-11],[802,863],[1050,1309],[250,53],[130,272],[937,1144],[-11,608],[1739,2132],[124,247],[542,-15],[1197,851],[555,406],[210,689],[1567,1382],[427,78],[495,716],[1281,1019],[398,-37],[1572,1780],[1263,1531],[1724,1826],[564,692],[6,415],[17,-100],[1748,1958],[198,-181],[1783,1938],[-96,184],[220,576],[502,88],[1028,713],[247,11],[821,843],[841,-187],[17,60],[95,505],[577,690],[355,433],[73,176],[579,239],[607,726],[846,756],[170,627],[146,340],[829,832],[616,684],[644,729],[511,420],[-51,628],[286,65],[1036,614],[75,401],[380,363],[1679,1665],[838,1050],[693,992],[56,-143],[966,592],[1015,783],[-31,20],[676,934],[1410,1695],[652,695],[871,860],[-135,-90],[139,105],[959,551],[588,-166],[772,720],[404,618],[665,419],[421,524],[565,-180],[330,654],[556,-108],[408,143],[1107,817],[1364,1057],[916,1127],[256,238],[1629,1527],[390,301],[369,607],[-16,184],[311,49],[422,238],[1203,995],[1739,1734],[1047,803],[1301,1597],[174,249],[479,609],[53,-148],[1424,1651],[-172,187],[215,509],[593,298],[258,441],[1202,1496],[161,14],[-178,133],[-50,561],[730,1053],[810,523],[-55,-161],[1661,1595],[702,559],[392,722],[419,681],[9,66],[511,475],[596,716],[374,355],[605,593],[1507,1735],[111,607],[586,65],[591,129],[299,-64],[124,-77],[925,625],[341,140],[751,974],[127,-257],[422,282],[-2950,-607],[-2910,-1034],[-2986,-1059],[-3011,-598],[-2976,-349],[-3106,-343],[-3081,-601],[-3038,-348],[-3019,-1118],[-2919,-1122],[-2782,-3554]],L:[[-1096,-4600],[-1524,-4760],[-1914,-4564],[-2572,-4401],[-2278,-4464],[-1540,-4885],[-1164,-4801],[-1174,-4924]],X:{locanda:[-905,4598,-835,4482,-708,4558,-756,4639,-838,4589,-859,4625,-905,4598],residenza:[624,-4069,548,-4055,512,-4349,733,-4397,745,-4355,732,-4352,746,-4284,834,-4306,844,-4272,958,-4301,972,-4245,790,-4196,797,-4166,828,-4169,833,-4105,795,-4096,714,-4097,706,-4199,753,-4204,737,-4262,615,-4231,624,-4069]},P:{locanda:[1067,[516,-4058,536,-3860,654,-3432,735,-3101,460,-3016,419,-3003,276,-2958,-42,-2932,-397,-2915,-741,-2887,-952,-2850,-874,-2558,-840,-2452,-822,-2336,-799,-2130,-803,-2019,-816,-1905,-833,-1757,-845,-1522,-863,-1319,-853,-700,-852,-685,-826,-504,-812,-471,-740,-305,-676,-156,-670,-88,-640,20,-637,34,-600,169,-589,230,-595,268,-558,334,-519,548,-465,786,-397,1022,-261,1332,-143,1550,-104,1633,-79,1722,-58,1798,-47,1935,-40,2016,-35,2141,-64,2364,-134,2628,-195,2819,-405,3499,-460,3647,-495,3722,-561,3827,-798,4198,-978,4560,-821,4447]],castello:[648,[516,-4058,536,-3860,654,-3432,735,-3101,460,-3016,419,-3003,276,-2958,-42,-2932,-397,-2915,-741,-2887,-952,-2850,-874,-2558,-840,-2452,-822,-2336,-799,-2130,-726,-2085,-657,-2037,-583,-2012,-454,-1964,-294,-1931,-181,-1919,-168,-1862,-148,-1792,-140,-1678,-137,-1613,-150,-1548,-153,-1481,-149,-1412,-127,-1333,-105,-1272,-68,-1220,-37,-1145,-3,-1032,24,-967,68,-860,111,-764,138,-727,187,-679,273,-598,346,-519,393,-478,430,-497,450,-507,539,-567,622,-622,736,-650,791,-662,818,-669,857,-425,821,-389]],borgo:[206,[516,-4058,536,-3860,393,-3833,298,-3807,250,-3794,-977,-3675,-1192,-3620,-1094,-3669]],vigne:[729,[516,-4058,536,-3860,654,-3432,735,-3101,777,-3095,800,-3075,869,-2938,923,-2841,976,-2739,1030,-2685,1113,-2646,1215,-2613,1269,-2610,1327,-2620,1416,-2667,1582,-2780,1842,-2945,2033,-3073,2202,-3185,2362,-3251,2472,-3285,2471,-3174,2423,-3084,2322,-2995,2320,-2895,2328,-2822,2288,-2770,2230,-2671,2163,-2536,2138,-2379,2147,-2325,2110,-2196,2055,-1984,2021,-1872,1967,-1675,1929,-1514,1903,-1453,1867,-1408,1802,-1397,1726,-1398,1665,-1390,1622,-1388,1579,-1372,1539,-1338,1514,-1235,1525,-1127,1522,-1026,1521,-953,1586,-914,1648,-852,1730,-769,1766,-726,1789,-659,1785,-504,1791,-401,1833,-318,2070,-194,2235,-83,2110,0]]},C:[859,-1111]};var t3=i=>(i.deleteAttribute("normal"),i.deleteAttribute("uv"),uf(i)),Ah=11,Ot=()=>(Ah=Ah*16807%2147483647,Ah/2147483647),_n=(i,e)=>i+Ot()*(e-i),js=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Fi=80,Ni=114,df=(()=>{let i=atob(nt.q),e=new Uint8Array(i.length);for(let t=0;t<i.length;t++)e[t]=i.charCodeAt(t);return new Int16Array(e.buffer)})(),la=i=>xh[i];function Vt(i,e){let t=js((i+Fi/2)/Fi)*(nt.nx-1),n=js((e+Ni/2)/Ni)*(nt.ny-1),s=Math.min(nt.nx-2,t|0),r=Math.min(nt.ny-2,n|0),a=t-s,o=n-r,l=r*nt.nx+s;return(la(l)*(1-a)+la(l+1)*a)*(1-o)+(la(l+nt.nx)*(1-a)+la(l+nt.nx+1)*a)*o}var xh=Float32Array.from(df,(i,e)=>df[e]/200-2.9),mf=(i,e,t,n)=>{let s=Vt(i,e);for(let r=0;r<nt.ny;r++)for(let a=0;a<nt.nx;a++){let o=(a/(nt.nx-1)-.5)*Fi,l=(r/(nt.ny-1)-.5)*Ni,c=Math.max(Math.abs(o-i)/t,Math.abs(l-e)/n),h=1-js((c-1)/.7),d=r*nt.nx+a;xh[d]=xh[d]*(1-h)+s*h}},Ht=i=>{let e=[];for(let t=0;t<i.length;t+=2)e.push([i[t]/100,-i[t+1]/100]);return e},Mh=Object.fromEntries(Object.entries(nt.P).map(([i,e])=>[i,{m:e[0],p:i==="locanda"?Ht(e[1]).slice(0,-1):Ht(e[1])}]));mf(6.3,42,1.9,2.4);mf(-8.9,-45.6,1.7,1.7);var xi={uN:{value:0},uT:{value:0},uF:{value:1}},ff=(i,e)=>{let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++)e[n][1]>i[1]!=e[s][1]>i[1]&&i[0]<(e[s][0]-e[n][0])*(i[1]-e[n][1])/(e[s][1]-e[n][1])+e[n][0]&&(t=!t);return t},yt=(i,e={})=>new kr({color:i,roughness:.88,...e}),yh=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new br(n);return s.colorSpace=tn,s.anisotropy=8,s},_h=yh(256,256,(i,e,t)=>{i.fillStyle="#b8a88c",i.fillRect(0,0,e,t);for(let n=0,s=0;n<t;n+=16,s++)for(let r=-(s%2)*14;r<e;){let a=18+Math.floor(Ot()*3)*6,o=Ot();i.fillStyle=o<.12?"#a5714f":o<.3?"#cdbf9f":o<.6?"#c4b494":o<.8?"#d6c9ad":"#b5a486",i.fillRect(r+1,n+1,a-2,14),r+=a}});_h.wrapS=_h.wrapT=qi;var vh=yh(128,128,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t);for(let n=0;n<e;n+=16){let s=i.createLinearGradient(n,0,n+16,0);s.addColorStop(0,"#8a7a74"),s.addColorStop(.45,"#ffffff"),s.addColorStop(1,"#9a8a84"),i.fillStyle=s,i.fillRect(n,0,16,t);for(let r=0;r<t;r+=16)i.fillStyle=`rgba(${Ot()<.5?"90,40,20":"255,235,210"},${Ot()*.28})`,i.fillRect(n,r,16,16),i.fillStyle="rgba(60,30,20,.35)",i.fillRect(n,r,16,2)}});vh.wrapS=vh.wrapT=qi;var Re={muri:yt("#fff",{vertexColors:!0}),coppi:yt("#fff",{vertexColors:!0,map:vh}),pietra:yt("#fff",{map:_h}),gesso:yt("#efe8dc"),noce:yt("#5d3f2a",{roughness:.45}),bianco:yt("#fdfcfa"),legno:yt("#b98855"),parquet:yt("#c49460"),senape:yt("#d79a12"),cuoio:yt("#8d5e3b"),grigio:yt("#b9b4ac"),scuro:yt("#4b4641"),orchidea:yt("#b01fae"),verde:yt("#6d8a4a"),bosco:yt("#fff"),tenda:yt("#f3e7cc"),oro:yt("#c9a04a",{metalness:.8,roughness:.3}),ferro:yt("#5b514a"),acqua:yt("#2fb4c6",{roughness:.06,emissive:"#0e9db5",emissiveIntensity:0}),vetro:yt("#cfe6f2",{transparent:!0,opacity:.35,roughness:.1}),pann:yt("#fff",{emissive:"#ff8a66",emissiveIntensity:0}),bott:yt("#3d2a22"),pavi:yt("#ddd2c0"),vite:yt("#fff",{vertexColors:!0,side:2})},n3=i=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,xi),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 f;varying vec4 vf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vf=f;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vf;uniform float uN,uT,uF;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float luceF=0.;`).replace("#include <color_fragment>",`#include <color_fragment>
 {float sd=abs(vf.w);vec2 g=vec2(vf.x,vf.y/3.);vec2 c=floor(g),q=fract(g);float fw=max(fwidth(g.x),fwidth(g.y)),vis=1.-smoothstep(.22,.75,fw),a=max(fw*.7,.012);
 diffuseColor.rgb*=.93+.1*hs(floor(vf.xy*vec2(3.,2.))+sd)*vis;diffuseColor.rgb*=mix(.78,1.,smoothstep(.0,.7,vf.y));
 if(vf.w>0.&&vf.y<vf.z-.35){float h1=hs(c+sd*7.),h2=hs(vec2(sd,3.)),pt=c.y<.5&&h1<.34?1.:0.,lo=mix(.3,.0,pt),hi=mix(.8,.76,pt),lx=mix(.165,.2,pt),dx=abs(q.x-.5);
  float w=(1.-smoothstep(lx-a,lx+a,dx))*smoothstep(lo-a,lo+a,q.y)*(1.-smoothstep(hi-a,hi+a,q.y)),k=(1.-smoothstep(lx+.045-a,lx+.045+a,dx))*smoothstep(lo-.05-a,lo-.05+a,q.y)*(1.-smoothstep(hi+.045-a,hi+.045+a,q.y));
  float pe=(1.-pt)*step(h2,.72)*(1.-smoothstep(.31-a,.31+a,dx))*smoothstep(lo-a,lo+a,q.y)*(1.-smoothstep(hi-a,hi+a,q.y));
  vec3 cp=h2<.3?vec3(.16,.25,.17):h2<.5?vec3(.27,.17,.11):vec3(.42,.38,.32);cp*=mix(.95,.8+.3*step(.5,fract(q.y*22.)),1.-smoothstep(.008,.025,fwidth(g.y)));
  float op=smoothstep(.0,.6,vis+.35);vec3 b=mix(diffuseColor.rgb,vec3(.93,.9,.84),k*.8*op);b=mix(b,cp,pe*(1.-k)*op);b=mix(b,pt>.5?vec3(.24,.16,.11):vec3(.13,.16,.2)*(1.+q.y),w*op);diffuseColor.rgb=mix(diffuseColor.rgb,b,step(vf.y,floor(vf.z/3.+.12)*3.));
  luceF=w*step(vf.y,floor(vf.z/3.+.12)*3.)*step(h1*1.02,uF)*step(pt,.5)*uN*(.6+.6*hs(c.yx+sd));}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.6,.26)*luceF*1.5;`)},i);n3(Re.muri);Re.vite.onBeforeCompile=i=>{i.uniforms.uV=xi.uV,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 o;uniform vec3 uV;`).replace("#include <begin_vertex>","vec3 transformed=position+o*uV;")};xi.uV={value:new F(1,1,1)};var ln=class{constructor(e,t){this.v=[],this.n=[],this.c=[],this.u=e?[]:null,this.f=t?[]:null}tri(e,t,n,s,r,a,o,l,c,h){let d=t[0]-e[0],u=t[1]-e[1],f=t[2]-e[2],m=n[0]-e[0],_=n[1]-e[1],A=n[2]-e[2],g=[u*A-f*_,f*m-d*A,d*_-u*m],M=Math.hypot(...g)||1;g=g.map(b=>b/M),this.v.push(...e,...t,...n),this.n.push(...g,...g,...g),s&&this.c.push(...s,...s,...s),this.u&&this.u.push(...r,...a,...o),this.f&&this.f.push(...l,...c,...h)}quad(e,t,n,s,r,a=[],o=[]){this.tri(e,t,n,r,a[0],a[1],a[2],o[0],o[1],o[2]),this.tri(e,n,s,r,a[0],a[2],a[3],o[0],o[2],o[3])}mesh(e){let t=new Bt,n=(r,a,o)=>t.setAttribute(r,new pt(a,o));n("position",this.v,3),n("normal",this.n,3),this.c.length&&n("color",this.c,3),this.u&&n("uv",this.u,2),this.f&&n("f",this.f,4);let s=new It(t,e);return s.castShadow=s.receiveShadow=!0,s}},Nn=class{constructor(e){this.p=e,this.m=new Map}add(e,t,n=0,s=0,r=0,a=0){t=t.index?t.toNonIndexed():t;for(let o of Object.keys(t.attributes))["position","normal"].includes(o)||t.deleteAttribute(o);return a&&t.rotateY(a),t.translate(n,s,r),(this.m.get(e)||this.m.set(e,[]).get(e)).push(t),this}box(e,t,n,s,r,a,o,l){return this.add(e,new Cn(t,n,s),r,a+n/2,o,l)}fine(){let e=[];for(let[t,n]of this.m){let s=new It(cf(n),t);s.castShadow=t!==Re.vetro,s.receiveShadow=!0,this.p.add(s),e.push(s)}return this.m.clear(),e}},Un=i=>{let e=new rt(i);return[e.r,e.g,e.b]},pf=(i,e)=>i.map(t=>js(t*(1+_n(-e,e)))),Ai=i=>{let e=0;for(let t=0;t<i.length;t++){let[n,s]=i[t],[r,a]=i[(t+1)%i.length];e+=n*a-r*s}return e>0?i:[...i].reverse()},Fn=(i,e,t,n,s,r,a=10,o=t,l)=>{for(let c=0;c<e.length;c++){let h=e[c],d=e[(c+1)%e.length],u=Math.hypot(d[0]-h[0],d[1]-h[1])*a;if(u<.05)continue;let f=u<1.6?.001:Math.max(1,Math.round(u/2.9)),m=(n-o)*a,_=(t-o)*a,A=u<1.6?-Math.abs(r):r;i.quad([d[0],t,d[1]],[h[0],t,h[1]],[h[0],n,h[1]],[d[0],n,d[1]],s,l?[[u/5,_/5],[0,_/5],[0,m/5],[u/5,m/5]]:[],[[f,_,m,A],[0,_,m,A],[0,m,m,A],[f,m,m,A]])}};function gf(i){let e={g:new Jt,stanze:[],piani:[]};i.add(e.g);let t=Math.min(innerWidth,innerHeight)<600,n=t?22:36,s=R=>(R+Fi/2)*n,r=R=>(R+Ni/2)*n;e.disegna=R=>yh(Fi*n,Ni*n,(D,P,G)=>{let Q=[["#c9c6a4","#cfcba9"],["#bccb90","#c5d29a"],["#c0c78d","#cbcf9a"],["#cfc290","#d8cb9d"]][R];D.fillStyle=Q[0],D.fillRect(0,0,P,G);for(let I=0;I<5e3;I++)D.fillStyle=I%2?Q[1]:"rgba(120,120,70,.08)",D.beginPath(),D.ellipse(Ot()*P,Ot()*G,4+Ot()*26,3+Ot()*14,Ot()*3,0,7),D.fill();let N=(I,V)=>{D.beginPath(),I.forEach(([W,$],J)=>J?D.lineTo(s(W),r($)):D.moveTo(s(W),r($))),D.closePath(),D.fillStyle=V,D.fill()};D.fillStyle="#ded5c4";let oe=[[-28.3,-1.2],[-25,43.3],[-24.8,43.6],[1.2,45.8],[7.9,16],[8.3,5],[-6,0]];for(let[I,V]of nt.U)N(Ht(V),[,["#b7a584","#b9ad7f","#b3ad79","#c1a877"][R],["#a9ab80","#a3bd6d","#9ab564","#aeae6e"][R],["#8f8a68","#87a05c","#7b9655","#a3884f"][R],"#e8dcc6","#cfc9ba"][I]);D.lineJoin=D.lineCap="round";let ne=(I,V,W)=>{D.beginPath(),Ht(I).forEach(([$,J],ce)=>ce?D.lineTo(s($),r(J)):D.moveTo(s($),r(J))),D.lineWidth=V*n,D.strokeStyle=W,D.stroke()};for(let I of nt.B){let V=Ht(I[3])[0];ff(V,oe)&&(D.beginPath(),Ht(I[3]).forEach(([W,$],J)=>J?D.lineTo(s(W),r($)):D.moveTo(s(W),r($))),D.closePath(),D.lineWidth=1.5*n,D.strokeStyle="#ddd3c1",D.stroke())}for(let[I,V]of nt.A)ne(V,I/100+.14,"#8c8f6a"),ne(V,I/100,"#6fa3a5");for(let[I,V,W]of nt.S)ne(W,I/100+.1,V?"#cdbf9f":"#c2b8a6");for(let[I,V,W]of nt.S)ne(W,I/100,V?"#e3d6b8":"#efe9dd");for(let I of nt.B)D.beginPath(),Ht(I[3]).forEach(([V,W],$)=>$?D.lineTo(s(V),r(W)):D.moveTo(s(V),r(W))),D.closePath(),D.lineWidth=.22*n,D.strokeStyle="rgba(70,60,45,.13)",D.stroke()});{let R=new Bt,D=[],P=[],G=[];for(let Q=0;Q<nt.ny;Q++)for(let N=0;N<nt.nx;N++){let oe=N/(nt.nx-1),ne=Q/(nt.ny-1);if(D.push((oe-.5)*Fi,la(Q*nt.nx+N),(ne-.5)*Ni),P.push(oe,1-ne),N<nt.nx-1&&Q<nt.ny-1){let I=Q*nt.nx+N,V=I+nt.nx;G.push(I,V,I+1,I+1,V,V+1)}}R.setAttribute("position",new pt(D,3)),R.setAttribute("uv",new pt(P,2)),R.setIndex(G),R.computeVertexNormals(),e.ter=new It(R,yt("#fff",{roughness:.97})),e.ter.receiveShadow=e.ter.castShadow=!0,e.g.add(e.ter)}{let R=new ln,D=160,P=[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]],G=Fi/2,Q=Ni/2,N=["#b99f78","#a98a63","#96764f"].map(Un);for(let ne of P)for(let I=0;I<D;I++){let V=ke=>[(ne[0]+(ne[2]-ne[0])*ke)*G,(ne[1]+(ne[3]-ne[1])*ke)*Q],W=V(I/D),$=V((I+1)/D),J=Vt(...W),ce=Vt(...$),me=1,Qe=1;[[.86,N[0]],[.5,N[1]],[0,N[2]]].forEach(([ke,ve])=>{let E=(Ge,Ee)=>-1.3+(Ge+1.3)*Ee;R.quad([W[0],E(J,ke),W[1]],[$[0],E(ce,ke),$[1]],[$[0],E(ce,me),$[1]],[W[0],E(J,me),W[1]],ve),me=ke})}let oe=R.mesh(yt("#fff",{vertexColors:!0}));e.g.add(oe)}{let R=new It(new bl(Fi+4,3,Ni+4,4,.7),Re.noce);R.position.y=-2.75,R.castShadow=R.receiveShadow=!0,e.g.add(R)}let a=new ln(!1,!0),o=new ln(!0),l=o,c=["#efe3cb","#ead6b0","#e6c9a0","#f2ead9","#e2c3a0","#ecd9bd","#dfd0b8","#e9bf95"].map(Un),h=["#c08a6c","#cb9a7a","#b98468","#c79072","#c4957c"].map(Un),d=Un("#c9c7c1"),u=[],f=(R,D,P,G,Q)=>{let N=new F(...R),oe=new F(...D),ne=oe.clone().sub(N).normalize(),I=new F().subVectors(oe,N).cross(new F(...P).sub(N)).normalize(),V=I.clone().cross(ne),W=$=>{let J=new F(...$).sub(N);return[J.dot(ne)*1.6,J.dot(V)*1.6]};G?l.quad(R,D,P,G,Q,[W(R),W(D),W(P),W(G)]):l.tri(R,D,P,Q,W(R),W(D),W(P))},m=(R,D,P,G)=>{let[Q,N,oe,ne]=R;Math.hypot(N[0]-Q[0],N[1]-Q[1])<Math.hypot(oe[0]-N[0],oe[1]-N[1])&&([Q,N,oe,ne]=[N,oe,ne,Q]);let I=Math.hypot(N[0]-Q[0],N[1]-Q[1]),V=Math.hypot(oe[0]-N[0],oe[1]-N[1]),W=[(N[0]-Q[0])/I,(N[1]-Q[1])/I],$=[(oe[0]-N[0])/V,(oe[1]-N[1])/V],J=.05,ce=(Ge,Ee,it)=>[Ge[0]+W[0]*Ee+$[0]*it,Ge[1]+W[1]*Ee+$[1]*it];Q=ce(Q,-J,-J),N=ce(N,J,-J),oe=ce(oe,J,J),ne=ce(ne,-J,J);let me=Math.min(V*.27,.36),Qe=G?Math.min(V/2,I*.42):0,ke=ce(ce(Q,0,(V+2*J)/2),Qe,0),ve=ce(ce(N,0,(V+2*J)/2),-Qe,0),E=(Ge,Ee)=>[Ge[0],D+Ee,Ge[1]];if(f(E(N,0),E(Q,0),E(ke,me),E(ve,me),P),f(E(ne,0),E(oe,0),E(ve,me),E(ke,me),P),G)f(E(Q,0),E(ne,0),E(ke,me),null,P),f(E(oe,0),E(N,0),E(ve,me),null,P);else{let Ge=c[0];a.tri(E(Q,0),E(ne,0),E(ke,me),Ge,0,0,0,[0,0,0,-1],[0,0,0,-1],[0,0,0,-1]),a.tri(E(oe,0),E(N,0),E(ve,me),Ge,0,0,0,[0,0,0,-1],[0,0,0,-1],[0,0,0,-1])}if(I>.9&&Ot()<.75){let Ge=_n(.25,.75),Ee=_n(-.22,.22);u.push([ke[0]+(ve[0]-ke[0])*Ge+$[0]*Ee*V,D+me*.72,ke[1]+(ve[1]-ke[1])*Ge+$[1]*Ee*V])}return me},_=(R,D,P,G,Q=o)=>{let N=new pi(R.map(W=>new ye(W[0],-W[1]))),oe=Math.abs(li.area(N.getPoints())),ne=G?.02:Math.min(.17,Math.sqrt(oe)*.09),I=new Ti(N,{depth:.001,bevelEnabled:!0,bevelThickness:G?.05:ne*.62,bevelSize:ne,bevelOffset:-ne+(G?0:.04),bevelSegments:1}).toNonIndexed();I.rotateX(-Math.PI/2);let V=I.attributes.position;for(let W=0;W<V.count;W+=3){let $=[0,1,2].map(ce=>[V.getX(W+ce),D+V.getY(W+ce),V.getZ(W+ce)]);if(Math.max(...$.map(ce=>ce[1]))<D+5e-4)continue;let J=ce=>[ce[0]*1.6,ce[2]*1.6];Q.tri($[0],$[1],$[2],P,J($[0]),J($[1]),J($[2]))}},A=(R,D,P,G,Q)=>{R=Ai(R);let N=R.map(J=>Vt(...J)),oe=Math.min(...N)-.25,ne=N.reduce((J,ce)=>J+ce)/N.length,I=Math.max(ne+D,Math.max(...N)+.22),V=P===3?-_n(1,90):P===1?-3:_n(1,90),W=P===2?Un("#e3dfd6"):Q||pf(c[Ot()*c.length|0],.05),$=P===2?d:pf(h[Ot()*h.length|0],.1);return Fn(a,R,oe,I,W,V,10,ne),G&&R.length===4?m(R,I,$,P===0&&Ot()<.45):_(R,I,$,P===2),I};for(let[R,D,P,G]of nt.B)A(Ht(G),R/100,D,P);let g=new ln(!0),M=[],b=(R,D,P,G=.2)=>{let Q=Math.hypot(D[0]-R[0],D[1]-R[1]),N=Math.max(1,Math.round(Q/G)),oe=-Math.atan2(D[1]-R[1],D[0]-R[0]);for(let ne=0;ne<N;ne++){let I=(ne+.5)/N;M.push([R[0]+(D[0]-R[0])*I,P,R[1]+(D[1]-R[1])*I,oe])}},C=(R,D,P=.17)=>{let G=[];for(let N=0;N<R.length-1;N++){let oe=Math.hypot(R[N+1][0]-R[N][0],R[N+1][1]-R[N][1]),ne=Math.max(1,Math.round(oe/.5));for(let I=0;I<ne;I++)G.push([R[N][0]+(R[N+1][0]-R[N][0])*I/ne,R[N][1]+(R[N+1][1]-R[N][1])*I/ne])}G.push(R.at(-1));let Q=G.map(N=>Vt(...N));Q=Q.map((N,oe)=>{let ne=0,I=0;for(let V=-3;V<=3;V++)Q[oe+V]!=null&&(ne+=Q[oe+V],I++);return ne/I});for(let N=0;N<G.length-1;N++){let oe=G[N],ne=G[N+1],I=Math.hypot(ne[0]-oe[0],ne[1]-oe[1])||1,V=-(ne[1]-oe[1])/I*P/2,W=(ne[0]-oe[0])/I*P/2,$=[[oe[0]-V*1,oe[1]-W],[ne[0]-V,ne[1]-W],[ne[0]+V,ne[1]+W],[oe[0]+V,oe[1]+W]],J=Math.min(Q[N],Q[N+1])-.45,ce=(Q[N]+Q[N+1])/2+D;Fn(g,Ai($),J,ce,null,1,10,J,1),g.quad([$[3][0],ce,$[3][1]],[$[2][0],ce,$[2][1]],[$[1][0],ce,$[1][1]],[$[0][0],ce,$[0][1]],null,[[0,0],[.1,0],[.1,.04],[0,.04]]),b([oe[0]+V*.6,oe[1]+W*.6],[ne[0]+V*.6,ne[1]+W*.6],ce)}},B=(R,D,P={})=>{R=Ai(R);let G=R.reduce((I,V)=>[I[0]+V[0]/R.length,I[1]+V[1]/R.length],[0,0]),Q=Vt(...G),N=Q+D,oe=I=>R.map(V=>[G[0]+(V[0]-G[0])*I,G[1]+(V[1]-G[1])*I]);Fn(g,R,Q-.6,N,null,1,10,Q-.6,1);let ne=oe(1.12);if(Fn(g,ne,N-.1,N+.1,null,1,10,N-.1,1),R.length===4)for(let I of[N+.1])g.quad([ne[3][0],I,ne[3][1]],[ne[2][0],I,ne[2][1]],[ne[1][0],I,ne[1][1]],[ne[0][0],I,ne[0][1]],null,[[0,0],[.3,0],[.3,.3],[0,.3]]);if(P.tetto){let I=oe(1.18),V=h[0];for(let W=0;W<R.length;W++){let $=I[W],J=I[(W+1)%R.length];f([J[0],N+.1,J[1]],[$[0],N+.1,$[1]],[G[0],N+.1+P.tetto,G[1]],null,V)}}else for(let I=0;I<R.length;I++)b(ne[I],ne[(I+1)%R.length],N+.1,.19);return N};for(let R of nt.M)C(Ht(R),.92);for(let R of nt.K)C(Ht(R),1.05,.2);for(let[R,D]of nt.T){let P=Ht(R);B(P,D===2?2.7:D===1?1.6:1.45,D===2?{tetto:.65}:{})}let w=[nt.C[0]/100,-nt.C[1]/100],p=(R,D)=>[w[0]+R/10,w[1]-D/10],y=(R,D,P,G=.12)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q,N])=>p(R+(Q*Math.cos(G)-N*Math.sin(G))*P/2,D+(Q*Math.sin(G)+N*Math.cos(G))*P/2));for(let[R,D,P,G]of[[-36,-19,6,1.5],[-26,-46,6.5,1.5],[12,-46,6,1.5],[33,-13,5.5,1.45],[-23,20,6,1.6],[27,17,6,1.6],[8,-33,5,1.4]])B(y(R,D,P),G);e.mastio=B(y(30.5,1,8.6),2.75),A([[10,-46],[19,-45],[25,-42],[29,-36],[31,-28],[21,-18],[16,-27],[9,-32]].map(R=>p(...R)),.95,1,0,Un("#d9c8a6")),A([[-20,-46],[-2,-43],[-3,-36],[-21,-39]].map(R=>p(...R)),.7,1,1,Un("#d9c8a6"));{let R=new pi([[-.055,-.02],[.055,-.02],[.055,.15],[0,.09],[-.055,.15]].map(N=>new ye(...N))),D=new Ti(R,{depth:.07,bevelEnabled:!1});D.translate(0,0,-.035);let P=D.attributes.uv;for(let N=0;N<P.count;N++)P.setXY(N,P.getX(N)*2,P.getY(N)*2);let G=new ks(D,Re.pietra,M.length),Q=new Gt;M.forEach((N,oe)=>{Q.position.set(N[0],N[1],N[2]),Q.rotation.set(0,N[3],0),Q.updateMatrix(),G.setMatrixAt(oe,Q.matrix)}),G.castShadow=G.receiveShadow=!0,e.g.add(G)}{let R=[],D=[],P=[],G=[],Q=[];for(let oe of nt.V){let ne=[oe[0]/100,-oe[1]/100],I=[oe[2]/100,-oe[3]/100],V=Math.hypot(I[0]-ne[0],I[1]-ne[1]),W=Math.max(1,Math.round(V/.42)),$=-(I[1]-ne[1])/V,J=(I[0]-ne[0])/V;for(let ce=0;ce<=W;ce++){let me=ce/W,Qe=ne[0]+(I[0]-ne[0])*me,ke=ne[1]+(I[1]-ne[1])*me,ve=Vt(Qe,ke),E=_n(.75,1.2),Ge=ce===0||ce===W?.55:1,Ee=R.length/3,it=_n(.72,1.22);for(let[de,Ye]of[[-.075,.02],[-.095,.13],[0,.2],[.095,.13],[.075,.02]]){R.push(Qe,ve,ke),D.push($*de*E*Ge,Ye*E*Ge,J*de*E*Ge);let Me=new F($*de*8,Ye>.15?1:.35,J*de*8).normalize();P.push(Me.x,Me.y,Me.z);let Ne=it*(Ye<.05?.55:Ye>.15?1.1:.9);G.push(Ne,Ne,Ne)}if(ce<W)for(let de=0;de<4;de++){let Ye=Ee+de;Q.push(Ye,Ye+5,Ye+1,Ye+1,Ye+5,Ye+6)}}}let N=new Bt;for(let[oe,ne]of[["position",R],["o",D],["normal",P],["color",G]])N.setAttribute(oe,new pt(ne,3));N.setIndex(Q),e.viti=new It(N,Re.vite),e.viti.frustumCulled=!1,e.viti.receiveShadow=!0,e.g.add(e.viti)}{let R=t3(new Bi(.26,t?1:2)),D=R.attributes.position;for(let Q=0;Q<D.count;Q++){let N=D.getX(Q)*4,oe=D.getY(Q)*4,ne=D.getZ(Q)*4,I=.84+.12*Math.sin(N*3+oe*2.3)+.11*Math.sin(ne*3.4-oe*2);D.setXYZ(Q,D.getX(Q)*I,D.getY(Q)*I*1.12+.26,D.getZ(Q)*I)}R.computeVertexNormals();let P=nt.F.map(Q=>[Q[0]/100,-Q[1]/100]);for(let Q=0;Q<150;Q++){let N=nt.B[Ot()*nt.B.length|0],oe=Ht(N[3])[0],ne=oe[0]+_n(-1.6,1.6),I=oe[1]+_n(-1.6,1.6);Math.abs(ne)<39.5&&Math.abs(I)<56.5&&U(ne,I)&&P.push([ne,I])}e.bosco=new ks(R,Re.bosco,P.length);let G=new Gt;e.alb=P.map(()=>Ot()),P.forEach((Q,N)=>{let oe=_n(.7,1.35);G.position.set(Q[0],Vt(...Q)-.05,Q[1]),G.rotation.set(0,Ot()*6,0),G.scale.set(oe,oe*_n(.9,1.25),oe),G.updateMatrix(),e.bosco.setMatrixAt(N,G.matrix)}),e.bosco.castShadow=e.bosco.receiveShadow=!0,e.g.add(e.bosco)}function U(R,D){let P=G=>{let Q=!1;for(let N=0,oe=G.length-1;N<G.length;oe=N++)G[N][1]>D!=G[oe][1]>D&&R<(G[oe][0]-G[N][0])*(D-G[N][1])/(G[oe][1]-G[N][1])+G[N][0]&&(Q=!Q);return Q};return nt.B.some(G=>{let Q=Ht(G[3]);return Math.abs(Q[0][0]-R)<9&&(P(Q)||Q.some(N=>Math.hypot(N[0]-R,N[1]-D)<.35))})||Object.values(nt.X).some(G=>Ht(G).some(Q=>Math.hypot(Q[0]-R,Q[1]-D)<3))?!1:!nt.S.some(G=>Ht(G[2]).some((Q,N,oe)=>{let ne=oe[N+1];if(!ne)return!1;let I=(ne[0]-Q[0])**2+(ne[1]-Q[1])**2,V=js(((R-Q[0])*(ne[0]-Q[0])+(D-Q[1])*(ne[1]-Q[1]))/(I||1));return Math.hypot(Q[0]+(ne[0]-Q[0])*V-R,Q[1]+(ne[1]-Q[1])*V-D)<G[0]/200+.2}))}e.aloni=[];for(let R of nt.S)if(!R[1]&&R[0]>=50){let D=Ht(R[2]);for(let P=0;P<D.length-1;P++){let G=Math.hypot(D[P+1][0]-D[P][0],D[P+1][1]-D[P][1]);for(let Q=1.2;Q<G;Q+=3.4){let N=D[P][0]+(D[P+1][0]-D[P][0])*Q/G+.35,oe=D[P][1]+(D[P+1][1]-D[P][1])*Q/G+.2;e.aloni.push([N,Vt(N,oe)+.55,oe,.75])}}}for(let R of[...nt.K,...nt.M.slice(4)])Ht(R).forEach(([P,G],Q)=>{Q%2===0&&e.aloni.push([P,Vt(P,G)+.15,G,1.5])});{let R=new Nn(e.g);for(let D of e.aloni)D[3]<1&&R.box(Re.ferro,.014,.52,.014,D[0],D[1]-.55,D[2]);R.fine()}e.g.add(a.mesh(Re.muri),l.mesh(Re.coppi),g.mesh(Re.pietra));{let R=new Nn(e.g);for(let D of u)R.box(Re.gesso,.07,.2,.07,D[0],D[1],D[2]);R.fine()}let T=(R,D,P,G=0,Q=1.8,N=Re.senape)=>{let oe=Math.cos(G),ne=Math.sin(G),I=(W,$)=>[D+W*oe+$*ne,P-W*ne+$*oe],V=I(0,0);R.box(Re.bianco,Q,.5,2.1,V[0],.12,V[1],G),V=I(0,-1.1),R.box(N,Q+.2,1.05,.12,V[0],.1,V[1],G);for(let W of Q>1.3?[-Q/4,Q/4]:[0])V=I(W,-.75),R.box(Re.gesso,.62,.14,.42,V[0],.62,V[1],G);V=I(Q/2+.4,-.85),R.box(Re.legno,.45,.45,.4,V[0],.1,V[1],G)},k=(R,D,P,G=0,Q=Re.cuoio)=>{R.box(Q,.42,.46,.42,D,.08,P,G),R.box(Q,.42,.5,.07,D-Math.sin(G)*.2,.5,P-Math.cos(G)*.2,G)},H=(R,D,P,G=Re.bianco,Q=.95)=>{R.box(G,Q,.06,Q,D,.72,P),R.box(Re.cuoio,.12,.65,.12,D,.1,P),k(R,D-Q*.75,P,Math.PI/2),k(R,D+Q*.75,P,-Math.PI/2),k(R,D,P-Q*.75,0),k(R,D,P+Q*.75,Math.PI)},z=(R,D,P,G=.1)=>{let Q=new Jt;return Q.position.set(R,Vt(R,D)+.02,D),Q.rotation.y=P,Q.scale.setScalar(G),e.g.add(Q),Q},K=(R,D,P,G)=>[[R,-D],[P,-D],[P,-G],[R,-G]],Z=(R,D,P)=>{let G=new ln(!0);_(D.map(N=>[N[0]/10,N[1]/10]),0,h[0],!1,G);let Q=G.mesh(Re.coppi);Q.scale.setScalar(10),Q.position.y=P,R.add(Q)},ae=e.R=z(5.1,43.46,-.105),q=[[0,0],[21.8,0],[21.8,14.2],[8,14.2],[8,29],[0,29]].map(([R,D])=>[R,-D]),ue=3.15,se=Un("#ead79a");{let R=new Nn(ae);R.box(Re.pavi,9.5,.12,16.5,12.7,-.05,-22.4),R.box(Re.bianco,6,.16,11.6,13.6,0,-22.4),R.box(Re.acqua,5.3,.18,10.9,13.6,.01,-22.4),R.box(Re.vetro,2.2,.08,4,9.1,2.7,-17.5);for(let P of[-15.8,-19.3])R.box(Re.bianco,.12,2.7,.12,10.1,0,P);for(let P=0;P<3;P++)R.box(Re.pann,.14,1.3,1.9,17.2,.1,-16-P*2.2);for(let P=0;P<26;P++)R.add(Re.bott,new Gs(_n(.08,.17),6,5),17.1,_n(.35,1.25),-15.2-Ot()*6);for(let P=0;P<4;P++)R.box(Re.bianco,.65,.3,1.7,9.6,.08,-21.5-P*1.9,Math.PI/2);for(let P of[[9,-28.6],[16.8,-28.8],[11.5,-15.2]])R.box(Re.scuro,.8,.6,.8,P[0],0,P[1]),R.add(Re.verde,new Bi(.6,2),P[0],1.05,P[1]);R.fine();let D=new ln(!0);Fn(D,Ai(K(8,30.1,17.6,30.7)),0,4.2,null,1,1,0,1),Fn(D,Ai(K(17.6,14.2,18.1,30.7)),0,3.6,null,1,1,0,1),ae.add(D.mesh(Re.pietra))}{let R=Ai(K(18.4,17.5,27.5,29.5)),D=new ln(!1,!0);Fn(D,R,-1,6.4,Un("#e9dcc0"),33,1,0),ae.add(D.mesh(Re.muri)),Z(ae,R,6.4)}[[[1,0,14.4,0,14.2],[2,14.4,21.8,0,7],[-1,14.4,21.8,7,14.2],[4,0,8,14.2,21.6],[-2,0,8,21.6,29]],[[7,0,7.2,0,6.2],[8,7.2,14.4,0,6.2],[-2,14.4,21.8,0,6.2],[-3,0,21.8,6.2,8],[-2,8,14.4,8,14.2],[-2,14.4,21.8,8,14.2],[-2,0,8,8,14.2],[3,0,8,14.2,21.6],[-2,0,8,21.6,29]],[[-2,0,7.2,0,6.2],[-2,7.2,14.4,0,6.2],[-2,14.4,21.8,0,6.2],[-3,0,21.8,6.2,8],[-2,14.4,21.8,8,14.2],[6,0,8,8,14.2],[-1,8,14.4,8,14.2],[5,0,8,14.2,29]]].forEach((R,D)=>{let P=new Jt;P.position.y=D*ue,ae.add(P);let G=new Jt,Q=new Jt;P.add(G,Q);let N=new ln(!1,!0);Fn(N,Ai(q),0,ue,se,-1,1,0);let oe=new ln(!1,!0);Fn(oe,Ai(q),0,ue,se,17+D*0,1,D?-0:0),G.add(oe.mesh(Re.muri));let ne=new Nn(G),I=new Nn(Q),V=new pi(q.map(J=>new ye(J[0],-J[1]))),W=new Ti(V,{depth:.14,bevelEnabled:!1});W.rotateX(-Math.PI/2);let $=new Nn(P);$.add(Re.gesso,W,0,-.08,0),$.fine();for(let J=0;J<6;J++){let ce=q[J],me=q[(J+1)%6],Qe=Math.hypot(me[0]-ce[0],me[1]-ce[1]);ne.box(Re.bianco,Math.abs(me[0]-ce[0])||.3,ue-.04,Math.abs(me[1]-ce[1])||.3,(ce[0]+me[0])/2-(me[1]!==ce[1]?Math.sign((ce[0]+me[0])/2-(J===3?7:4))*.17:0),.02,(ce[1]+me[1])/2+(ce[1]===me[1]?(J===0?-1:1)*.17:0))}R.forEach(([J,ce,me,Qe,ke])=>{let ve=(ce+me)/2,E=-(Qe+ke)/2,Ge=me-ce,Ee=ke-Qe,it=J===1||J===2||J===-3||J===-1?"#e6d9c2":J===6?"#cbb392":"#c49460",de=yt(it,{emissive:"#ffad42",emissiveIntensity:0}),Ye=new It(new Cn(Ge-.1,.05,Ee-.1),de);if(Ye.position.set(ve,.09,E),Ye.receiveShadow=!0,Q.add(Ye),me<21&&!(me===8&&Qe>14)&&ne.box(Re.bianco,.14,ue-.06,Ee,me,.03,E),ke<(ve<8?28.9:14)&&ne.box(Re.bianco,Ge,ue-.06,.14,ve,.03,-ke),J>=0){let Me=new It(new Cn(Ge-.1,2.4,Ee-.1),new Ns);Me.material.visible=!1,Me.position.set(ve,1.2,E),Me.userData.stanza=J,P.add(Me),e.stanze.push({n:J,f:D,m:de,c:Me,g:P,cx:ve,cz:E})}if(J===-2&&(T(I,ve-.6,E+(Ee>6.5?-1:0),0,1.7,Ot()<.5?Re.senape:Re.cuoio),I.box(Re.legno,1.4,.75,.55,ve+Ge/2-1.2,.1,E+Ee/2-.7)),J===4&&(T(I,ve-1.2,E-1.6,0,1.9),I.box(Re.vetro,.08,2.2,2.6,me-.3,.1,E)),J===3&&(T(I,ve-1.1,E-1.6,0,1.9),I.box(Re.legno,1.5,.75,.6,ve+2.2,.1,E+2.4),I.add(Re.orchidea,new Bi(.26,1),ve+2.2,1.15,E+2.4),k(I,ve+2.2,E+1.7,0)),J===7&&(T(I,ve-1.7,E-.6,0,1),T(I,ve+.7,E-.6,0,1)),J===8&&T(I,ve-.5,E-.6,0,1.9,Re.cuoio),J===5){T(I,ve-1.3,E-4.6,0,1.9),I.box(Re.grigio,3.4,1.1,.35,ve-1.4,.1,E-2.2),H(I,ve+1.7,E+1.4,Re.legno,1.1);for(let Me of[-2.4,-1])I.box(Re.cuoio,.9,.45,.9,ve+Me,.1,E+4.6),I.box(Re.cuoio,.9,.95,.18,ve+Me,.1,E+5.1)}if(J===6){let Me=new Gs(1,24,10,0,6.2832,Math.PI/2,Math.PI/2);Me.scale(1,.72,.55),I.add(Re.bianco,Me,ve-1.5,.85,E-1.6);let Ne=new Or(1,.05,6,28);Ne.rotateX(Math.PI/2),Ne.scale(1,1,.55),I.add(Re.bianco,Ne,ve-1.5,.85,E-1.6),I.box(Re.vetro,.06,2,2,ve+1.6,.1,E-1.8),I.box(Re.bianco,1.1,.8,.5,ve+1,.1,E+2.4)}if(J===1){I.box(Re.legno,6,1.05,1,7.4,.1,-11.4),I.box(Re.legno,1,1.05,2.4,10.9,.1,-12);for(let Me=0;Me<11;Me++)I.add([Re.senape,Re.cuoio,Re.bianco,Re.verde][Me%4],new $i(.18,.2,.14,12),4.8+Me*.5,1.22,-11.4);for(let[Me,Ne]of[[2.4,-2.6],[6,-2.6],[9.6,-2.6],[2.4,-6.4],[6,-6.4],[9.6,-6.4],[12.8,-4.4]])H(I,Me,Ne,Re.legno,.9)}if(J===2){I.box(Re.legno,5.4,2.1,.4,18.1,.1,-.6);for(let Me=0;Me<44;Me++)I.add(Re.bott,new $i(.07,.07,.12,6).rotateX(Math.PI/2),15.7+Me%11*.48,.45+(Me/11|0)*.5,-.86);I.box(Re.vetro,6.8,2.3,.06,18.1,.1,-6.7)}}),ne.fine(),I.fine(),e.piani.push({g:P,mu:G,ar:Q})});{let R=new Jt;R.position.y=3*ue,ae.add(R);let D=h[0],P=new ln(!0),G=.45,Q=2.2,N=(W,$,J)=>[W,J,-$],oe=(W,$)=>[[0,0],[W/2.4,0],[W/2.4,$/2.4],[0,$/2.4]],ne=(W,$,J,ce)=>{W-=G,$+=G,J-=G,ce+=G;let me=$-W,Qe=ce-J,ke=Math.min(me,Qe)/2,ve=ke*.42,E=me>Qe?[[W+ke,(J+ce)/2],[$-ke,(J+ce)/2]]:[[(W+$)/2,J+ke],[(W+$)/2,ce-ke]],Ge=N(W,J,0),Ee=N($,J,0),it=N($,ce,0),de=N(W,ce,0),Ye=N(...E[0],ve),Me=N(...E[1],ve),Ne=(S,x,Y,pe)=>{let he=Math.hypot(x[0]-S[0],x[2]-S[2]);pe?P.quad(S,x,Y,pe,D,oe(he,ke*1.1)):P.tri(S,x,Y,D,[0,0],[he/2.4,0],[he/4.8,ke*1.1/2.4])};me>Qe?(Ne(Ge,Ee,Me,Ye),Ne(it,de,Ye,Me),Ne(de,Ge,Ye),Ne(Ee,it,Me)):(Ne(de,Ge,Ye,Me),Ne(Ee,it,Me,Ye),Ne(Ge,Ee,Ye),Ne(it,de,Me))};ne(0,21.8,0,14.2),ne(0,8,0,29);let I=P.mesh(Re.coppi);R.add(I);let V=new Nn(R);V.box(Re.gesso,.7,1.6,.7,15,1.6,-5),V.box(Re.gesso,.6,1.4,.6,3.2,1,-22),V.fine(),e.piani.push({g:R})}let Se=Ai(Ht(nt.X.locanda).slice(0,-1)),Fe=Se.reduce((R,D)=>[R[0]+D[0]/Se.length,R[1]+D[1]/Se.length],[0,0]),je=e.L=z(Fe[0],Fe[1],0),ee=Se.map(R=>[(R[0]-Fe[0])*10,(R[1]-Fe[1])*10]);e.lc=Fe;{let R=0,D=0;ee.forEach((ve,E)=>{let Ge=ee[(E+1)%ee.length],Ee=Math.hypot(Ge[0]-ve[0],Ge[1]-ve[1]);Ee>D&&(D=Ee,R=E)});let P=ee[R],G=ee[(R+1)%ee.length],Q=[(G[0]-P[0])/D,(G[1]-P[1])/D],N=[-Q[1],Q[0]],oe=ve=>ve[0]*N[0]+ve[1]*N[1];ee.reduce((ve,E)=>ve+oe([E[0]-P[0],E[1]-P[1]]),0)<0&&(N=[-N[0],-N[1]]);let ne=(ve,E)=>[P[0]+Q[0]*ve+N[0]*E,P[1]+Q[1]*ve+N[1]*E],I=-Math.atan2(Q[1],Q[0]),V=e.muL=new Jt;je.add(V);let W=new ln(!1,!0);Fn(W,ee,-1.2,3.2,Un("#efe6d2"),41,1,0),V.add(W.mesh(Re.muri));let $=new Nn(je),J=new pi(ee.map(ve=>new ye(ve[0],-ve[1]))),ce=new Ti(J,{depth:.12,bevelEnabled:!1});ce.rotateX(-Math.PI/2),$.add(Re.parquet,ce,0,-.02,0),((ve,E,Ge,Ee,it,de,Ye,Me=0)=>{let Ne=ne(it,de);$.box(ve,E,Ge,Ee,Ne[0],Ye,Ne[1],I+Me)})(Re.legno,D-2,2.4,.45,D/2,7.9,.1);for(let ve=0;ve<96;ve++){let E=ne(1.6+ve%24*(D-3.2)/23,7.62);$.add(Re.bott,new $i(.08,.08,.14,6).rotateX(Math.PI/2),E[0],.45+(ve/24|0)*.55,E[1],0)}for(let ve of[2.2,5.6,9,12.4])for(let E of[2.2,5.2]){let Ge=ne(ve,E);H($,Ge[0],Ge[1])}for(let[ve,E]of[[1.8,10],[1.8,12.8],[4.4,10.6]]){let Ge=ne(ve,E);ff(Ge,ee)&&H($,Ge[0],Ge[1])}{let ve=[ee,ee].map(()=>0),E=-1,Ge=1e9;ee.forEach((ge,te)=>{let re=ee[(te+1)%ee.length];Math.hypot(re[0]-ge[0],re[1]-ge[1])>11&&te!==R&&(ge[0]+re[0])/2<Ge&&(Ge=(ge[0]+re[0])/2,E=te)});let Ee=ee[E],it=ee[(E+1)%ee.length],de=Math.hypot(it[0]-Ee[0],it[1]-Ee[1]),Ye=[(it[0]-Ee[0])/de,(it[1]-Ee[1])/de],Me=[-Ye[1],Ye[0]];ee.reduce((ge,te)=>ge+(te[0]-Ee[0])*Me[0]+(te[1]-Ee[1])*Me[1],0)<0&&(Me=[-Me[0],-Me[1]]);let Ne=(ge,te)=>[Ee[0]+Ye[0]*ge+Me[0]*te,Ee[1]+Ye[1]*ge+Me[1]*te],S=-Math.atan2(Ye[1],Ye[0]),x=(ge,te,re,be,He,L,le)=>{let Ae=Ne(He,L);$.box(ge,te,re,be,Ae[0],le,Ae[1],S)};x(Re.pavi,de+4,.14,5.8,de/2,-6/2,-.03);for(let ge of[1,4.6,8.2,11.8,15])for(let te of[-1.6,-4.2]){let re=Ne(ge,te);H($,re[0],re[1],Re.bianco,1)}for(let ge of[-1.6,de/2,de+1.6])for(let te of[-.3,-5.5])x(Re.cuoio,.2,3,.2,ge,te,0);for(let ge=0;ge<10;ge++){let te=Ne(-1.5+ge*(de+3)/9,-6.3);$.add(Re.verde,new Bi(.7,2),te[0],.7,te[1])}$.fine();let pe=e.tendaL=new Jt;je.add(pe);let he=new Nn(pe),we=Ne(de/2,-3);he.box(Re.tenda,de+4,.12,5.8,we[0],3,we[1],S);for(let ge=0;ge<12;ge++){let te=Ne(-1.4+ge*(de+2.8)/11,-3);he.box(Re.bianco,.12,.2,5.8,te[0],3.02,te[1],S)}he.fine()}let Qe=e.suL=new Jt;Qe.position.y=3.2,je.add(Qe);let ke=new ln(!1,!0);Fn(ke,ee,0,3.2,Un("#efe6d2"),43,1,0),Qe.add(ke.mesh(Re.muri)),Z(Qe,ee,3.2)}e.perc={};for(let[R,{p:D}]of Object.entries(Mh)){let P=[0];for(let J=1;J<D.length;J++)P.push(P[J-1]+Math.hypot(D[J][0]-D[J-1][0],D[J][1]-D[J-1][1]));let G=P.at(-1),Q=Math.ceil(G/.35),N=[];for(let J=0,ce=1;J<=Q;J++){let me=G*J/Q;for(;ce<D.length-1&&P[ce]<me;)ce++;let Qe=js((me-P[ce-1])/(P[ce]-P[ce-1]||1));N.push([D[ce-1][0]+(D[ce][0]-D[ce-1][0])*Qe,D[ce-1][1]+(D[ce][1]-D[ce-1][1])*Qe])}let oe=[],ne=[],I=[];N.forEach((J,ce)=>{let me=N[Math.max(0,ce-1)],Qe=N[Math.min(Q,ce+1)],ke=Math.hypot(Qe[0]-me[0],Qe[1]-me[1])||1,ve=-(Qe[1]-me[1])/ke*.09,E=(Qe[0]-me[0])/ke*.09,Ge=Vt(...J)+.07;if(oe.push(J[0]+ve,Ge,J[1]+E,J[0]-ve,Ge,J[1]-E),ne.push(ce/Q,0,ce/Q,1),ce<Q){let Ee=ce*2;I.push(Ee,Ee+1,Ee+2,Ee+2,Ee+1,Ee+3)}});let V=new Bt;V.setAttribute("position",new pt(oe,3)),V.setAttribute("uv",new pt(ne,2)),V.setIndex(I);let W=new An({side:2,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{a:{value:0},t:xi.uT,n:{value:G}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float a,t,n;void main(){if(v.x>a)discard;float p=fract(v.x*n*.28-t*.7);gl_FragColor=vec4(mix(vec3(.62,.4,.07),vec3(1.,.82,.36),smoothstep(.55,1.,p)),1.);}"}),$=new It(V,W);$.visible=!1,e.g.add($),e.perc[R]=$}{let R=e.aloni.length,D=new Float32Array(R*3),P=new Float32Array(R);e.aloni.forEach((N,oe)=>{D.set(N.slice(0,3),oe*3),P[oe]=N[3]});let G=new Bt;G.setAttribute("position",new Zt(D,3)),G.setAttribute("s",new Zt(P,1)),e.alo=new An({transparent:!0,depthWrite:!1,blending:Yr,uniforms:{n:{value:0},h:{value:800}},vertexShader:"attribute float s;uniform float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(s*h*1.9/-p.z,h*.3);}",fragmentShader:"uniform float n;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*7.)*.42+exp(-r*r*140.)*1.4;gl_FragColor=vec4(vec3(1.,.64,.28)*a*n,a*n);}"});let Q=new wr(G,e.alo);Q.frustumCulled=!1,e.g.add(Q),e.pAlo=Q}let Ie={};return e.stagione=R=>{e.ter.material.map=Ie[R]??=e.disegna(R),e.ter.material.needsUpdate=!0,xi.uV.value.set(...[[.45,.62,.45],[.8,.85,.8],[1.1,1.05,1.1],[1.05,1,1.05]][R]),Re.vite.color.set(["#7d6348","#9fbc52","#5f8a3a","#d08a2c"][R]);let D=new rt,P=[["#8a7a62","#5f6b45","#77694f"],["#8fae55","#7b9d4c","#a3bb63"],["#5f7f41","#52733a","#6f8d4c"],["#b9832f","#8c8a3c","#a85c2c"]][R];e.alb.forEach((G,Q)=>e.bosco.setColorAt(Q,D.set(P[G*2.99|0]).multiplyScalar(.85+G*.3))),e.bosco.instanceColor.needsUpdate=!0,Re.verde.color.set(["#75775a","#83a552","#5f7a45","#8f8a45"][R])},e.stagione(2),e}var cn=[{f:"piscina_giorno",fn:"piscina_notte",n:["La piscina","The pool","Der Pool"],d:["Un dehors riservato, accanto al muro di pietra.","A private courtyard beside the old stone wall.","Ein geschützter Hof neben der alten Steinmauer."],c:[[80,45,["Il muro di pietra","The stone wall","Die Steinmauer"],["Chiude il cortile su un lato e lo ripara dalla strada.","It closes one side of the courtyard.","Sie schließt den Hof auf einer Seite ab."]],[59,62,["I pannelli a fiori","The flower panels","Die Blumenpaneele"],["Metallo traforato. Di sera sono illuminati.","Cut metal, lit in the evening.","Durchbrochenes Metall, abends beleuchtet."]]],l:[],p:[[38,59,1],[13,52,3]]},{f:"cappa",n:["La colazione","Breakfast","Das Frühstück"],d:["Il bancone dove al mattino trovate torte, frutta e uova.","The counter where cakes, fruit and eggs are served in the morning.","Die Theke, an der morgens Kuchen, Obst und Eier bereitstehen."],c:[[32,28,["Il castello di Soave","Soave castle","Die Burg von Soave"],["Stampato sulla cappa della cucina. Quello vero è in paese.","Printed on the kitchen hood. The real one is in the village.","Auf der Dunstabzugshaube gedruckt. Die echte steht im Ort."]],[62,52,["Il bancone","The counter","Die Theke"],["Nel programma qui sotto potete già indicare cosa vi piace.","In the plan below you can already say what you like.","Im Programm unten können Sie schon angeben, was Sie mögen."]]],l:[[92,17],[62,42],[96,60],[12,3]],p:[[4,50,2],[92,42,0]]},{f:"cantina_vetro",n:["La cantina","The wine room","Der Weinraum"],d:["Una stanza di vetro con le bottiglie in vista.","A glass room with the bottles on display.","Ein Raum aus Glas, die Flaschen stehen offen im Regal."],c:[[80,40,["Le bottiglie","The bottles","Die Flaschen"],["Scaffali a parete, dal pavimento al soffitto.","Wall racks from floor to ceiling.","Wandregale vom Boden bis zur Decke."]],[56,52,["Le porte in vetro","The glass doors","Die Glastüren"],["Scorrevoli, con maniglie a tutta altezza.","Sliding, with full-height handles.","Schiebetüren mit hohen Griffen."]]],l:[[77,12],[63,24],[91,17],[17,19]],p:[[4,50,0],[26,48,3],[70,62,9]]},{f:"orchidea",z:.16,n:["Camera senape","Mustard room","Senfgelbes Zimmer"],d:["Testata imbottita, parquet e travi a vista.","Padded headboard, wooden floor and exposed beams.","Gepolstertes Kopfteil, Parkett und sichtbare Balken."],b:1,c:[[86,57,["La testata","The headboard","Das Kopfteil"],["Imbottita, color senape, larga quanto il letto.","Padded, mustard yellow, as wide as the bed.","Gepolstert, senfgelb, so breit wie das Bett."]],[27,64,["La scrivania","The desk","Der Schreibtisch"],["Accanto alla finestra, con la sua sedia.","Next to the window, with a chair.","Neben dem Fenster, mit Stuhl."]],[57,45,["Il guardaroba","The wardrobe","Die Garderobe"],["Aperto, con ripiani e tenda.","Open, with shelves and a curtain.","Offen, mit Regalen und Vorhang."]]],l:[[75,47],[62,86],[34,57]],p:[[46,49,6],[27,42,4]]},{f:"portafinestra",n:["Camera con portafinestra","Room with garden door","Zimmer mit Fenstertür"],d:["Si esce all’esterno direttamente dalla camera.","You can step outside straight from the room.","Vom Zimmer geht es direkt ins Freie."],b:1,c:[[48,82,["Le luci sotto il letto","The lights under the bed","Licht unter dem Bett"],["Restano basse: utili per muoversi di notte.","Low lights, useful for moving around at night.","Niedriges Licht, praktisch in der Nacht."]],[78,56,["Il letto","The bed","Das Bett"],["Matrimoniale, con prese su entrambi i lati.","Double, with sockets on both sides.","Doppelbett mit Steckdosen auf beiden Seiten."]]],l:[[48,80],[70,92],[75,50]],p:[[21,50,0],[98,50,5]]},{f:"mansarda",n:["Camera in mansarda","Attic room","Zimmer im Dachgeschoss"],d:["Ampia, con tavolo da lavoro e poltrone in pelle.","Spacious, with a work table and leather armchairs.","Geräumig, mit Arbeitstisch und Ledersesseln."],b:1,c:[[73,78,["Le poltrone","The armchairs","Die Sessel"],["Due, color cuoio, separate dalla zona letto.","Two, tan leather, away from the bed.","Zwei, cognacfarben, getrennt vom Bettbereich."]],[47,62,["Il tavolo","The table","Der Tisch"],["Due sedie e lo spazio per il computer.","Two chairs and space for a laptop.","Zwei Stühle und Platz für den Laptop."]],[20,60,["La zona letto","The sleeping area","Der Schlafbereich"],["Dietro il mobile a giorno, sotto le finestre.","Behind the open shelves, under the windows.","Hinter dem offenen Regal, unter den Fenstern."]]],l:[[64,46],[33,49],[52,60]],p:[[58,62,6],[67,44,7]]},{f:"bagno",n:["Bagno con vasca","Bathroom with tub","Bad mit Wanne"],d:["Vasca, doccia e rivestimento effetto pietra.","Bathtub, shower and stone-effect walls.","Badewanne, Dusche und Wände in Steinoptik."],c:[[29,66,["La vasca","The bathtub","Die Badewanne"],["Ovale, a centro stanza, sotto la finestra.","Oval, freestanding, under the window.","Oval, freistehend, unter dem Fenster."]],[91,16,["La doccia","The shower","Die Dusche"],["Separata, con soffione largo.","Separate, with a wide shower head.","Separat, mit großem Duschkopf."]]],l:[[3,42],[95,40],[30,56]],p:[[60,50,5],[8,55,8]]},{f:"dueletti",n:["Camera a due letti","Twin room","Zweibettzimmer"],d:["Letti separati, per amici o colleghi.","Separate beds, for friends or colleagues.","Getrennte Betten, für Freunde oder Kollegen."],b:1,c:[[30,68,["I letti","The beds","Die Betten"],["Due singoli sotto la stessa testata.","Two singles under one headboard.","Zwei Einzelbetten mit gemeinsamem Kopfteil."]],[94,47,["I quadri","The pictures","Die Bilder"],["Una stampa incorniciata accanto alla porta.","A framed print next to the door.","Ein gerahmter Druck neben der Tür."]]],l:[[30,86],[53,78],[46,54]],p:[[76,54,6],[3,60,8]]},{f:"ambrata",n:["Camera ambra","Amber room","Bernsteinzimmer"],d:["Luce calda sopra la testata, bagno in camera.","Warm light above the headboard, en-suite bathroom.","Warmes Licht über dem Kopfteil, Bad im Zimmer."],b:1,c:[[22,48,["La testata","The headboard","Das Kopfteil"],["Color cuoio, con la luce nascosta dietro.","Tan, with hidden lighting behind it.","Cognacfarben, mit verstecktem Licht dahinter."]],[90,54,["Il bagno in camera","The en-suite","Das Bad"],["Dietro la porta scorrevole.","Behind the sliding door.","Hinter der Schiebetür."]]],l:[[22,36],[48,88],[19,94],[95,30]],p:[[86,68,6],[60,45,9]]},{f:"sala_vini",z:.17,n:["Ristorante: sala dei vini","Restaurant: wine room","Restaurant: Weinsaal"],d:["Siete alla Locanda, il ristorante della famiglia a Soave.","You are at the Locanda, the family’s restaurant in Soave.","Sie sind in der Locanda, dem Restaurant der Familie in Soave."],s:1,c:[[85,55,["I vini","The wines","Die Weine"],["Selezionati dalle cantine di Soave.","Selected from the wineries of Soave.","Ausgewählt bei den Weingütern von Soave."]],[33,80,["I tavoli","The tables","Die Tische"],["È consigliata la prenotazione.","Booking is recommended.","Reservierung empfohlen."]]],l:[[45,20],[63,30],[33,31],[78,58]],p:[[50,52,10],[40,55,0]]},{f:"terrazza",n:["Ristorante: terrazza","Restaurant: terrace","Restaurant: Terrasse"],d:["Coperta, circondata dal verde.","Covered and surrounded by greenery.","Überdacht und von Grün umgeben."],c:[[33,68,["Il tavolo","The table","Der Tisch"],["All’aperto anche se piove, grazie alla copertura.","Outdoors even in the rain, thanks to the roof.","Dank Überdachung auch bei Regen draußen."]],[33,40,["Gli ulivi","The olive trees","Die Olivenbäume"],["Lungo la siepe che chiude la terrazza.","Along the hedge around the terrace.","Entlang der Hecke um die Terrasse."]]],l:[[20,58],[49,67],[55,48],[31,66]],p:[[56,42,9],[88,46,0]]}];var ca=[["Uova","Eggs","Eier"],["Miele","Honey","Honig"],["Torte","Cakes","Kuchen"],["Frutta","Fruit","Obst"],["Formaggi","Cheese","Käse"],["Croissant","Croissant","Croissant"],["Cappuccino","Cappuccino","Cappuccino"]],Ch=[[["Risotto all’Amarone","Amarone risotto","Amarone-Risotto"],["Bigolo all’anitra","Bigoli with duck","Bigoli mit Ente"]],[["Baccalà alla vicentina","Vicenza-style salt cod","Stockfisch nach Vicentiner Art"],["Tagliata di manzo","Sliced beef","Rindertagliata"]],[["Tiramisù","Tiramisù","Tiramisu"],["Sbrisolona","Almond crumble","Mandelkuchen"]]];var _t={n0:["Soave","Soave","Soave"],n1:["Le camere","Rooms","Zimmer"],n2:["Il ristorante","Restaurant","Restaurant"],richiesta:["Chiedi disponibilità","Check availability","Verfügbarkeit anfragen"],h1:["Ai Capitelli, a Soave","Ai Capitelli, in Soave","Ai Capitelli, in Soave"],sotto:["La Residenza è accanto alle mura, il ristorante è a un chilometro, tra i vigneti. Il modellino riproduce il paese in scala reale: giratelo e toccate un luogo.","The Residenza is next to the town walls, the restaurant one kilometre away among the vineyards. The model shows the real town to scale: turn it and tap a place.","Die Residenza liegt an der Stadtmauer, das Restaurant einen Kilometer entfernt in den Weinbergen. Das Modell zeigt den Ort maßstabsgetreu: Drehen Sie es und tippen Sie auf einen Ort."],cam:["Camere nella Residenza","Rooms in the Residenza","Zimmer in der Residenza"],altri:["Gli altri spazi","Other spaces","Weitere Räume"],tav:["Cena alla Locanda","Dinner at the Locanda","Essen in der Locanda"],tavT:["Il ristorante della famiglia, in Via Monti 2. Una sala dei vini, sale interne e una terrazza coperta.","The family’s restaurant, at Via Monti 2. A wine room, indoor dining rooms and a covered terrace.","Das Restaurant der Familie, Via Monti 2. Ein Weinsaal, Innenräume und eine überdachte Terrasse."],orari:["Orari","Opening hours","Öffnungszeiten"],piatti:["Dal menu","From the menu","Aus der Karte"],piattiT:["Toccate i piatti che vi interessano: li aggiungiamo alla richiesta.","Tap the dishes you like: we add them to your request.","Tippen Sie auf Gerichte, die Sie interessieren: Wir fügen sie der Anfrage hinzu."],visita:["Entra nella camera","Step into the room","Zimmer betreten"],visitaL:["Guarda in 3D","See it in 3D","In 3D ansehen"],scelgo:["Scelgo questa camera","Choose this room","Dieses Zimmer wählen"],scelta:["Camera scelta","Room chosen","Zimmer gewählt"],vediC:["Vedi le camere","See the rooms","Zimmer ansehen"],vediR:["Vedi il ristorante","See the restaurant","Restaurant ansehen"],piedi:["a piedi dalla Residenza","on foot from the Residenza","zu Fuß von der Residenza"],qui:["Si parte da qui","Your starting point","Ihr Ausgangspunkt"],intero:["Tutto il paese","Whole town","Ganzer Ort"],ruota:["Gira","Rotate","Drehen"],nord:["Rimetti il nord in alto","Reset to north","Nach Norden ausrichten"],piu:["Avvicina","Zoom in","Vergrößern"],meno:["Allontana","Zoom out","Verkleinern"],largo:["Modellino a tutto schermo","Full-screen model","Modell im Vollbild"],stretto:["Mostra camere e ristorante","Show rooms and restaurant","Zimmer und Restaurant zeigen"],ora:["Ora","Time","Uhrzeit"],stag:[["Inverno","Winter","Winter"],["Primavera","Spring","Frühling"],["Estate","Summer","Sommer"],["Autunno","Autumn","Herbst"]],rh:["La vostra richiesta","Your request","Ihre Anfrage"],rt:["Contiene la camera e i piatti che avete scelto.","It includes the room and dishes you chose.","Sie enthält das gewählte Zimmer und die Gerichte."],riceve:["La Residenza la riceve in italiano","The Residenza receives it in Italian","Die Residenza erhält sie auf Italienisch"],nome:["Il vostro nome","Your name","Ihr Name"],arrivo:["Giorno di arrivo","Arrival date","Anreisetag"],quanti:["In quanti siete","How many are you","Wie viele Gäste"],colaz:["A colazione","For breakfast","Zum Frühstück"],manda:["Invia la richiesta","Send request","Anfrage senden"],cond:["Manda le scelte a chi viene con voi","Share with your travel companion","Mit Mitreisenden teilen"],manca:["Manca il giorno di arrivo.","Please add your arrival date.","Bitte geben Sie den Anreisetag an."],demo:["Richiesta pronta. Questa è una demo e non invia nulla: nel sito vero il messaggio arriva alla Residenza.","Request ready. This is a demo and sends nothing: on the real site it goes to the Residenza.","Anfrage bereit. Dies ist eine Demo und sendet nichts: Auf der echten Website geht sie an die Residenza."],copiato:["Link copiato.","Link copied.","Link kopiert."],chiudi:["Chiudi","Close","Schließen"],torna:["Torna indietro","Go back","Zurück"],nota:["Demo di B2B Generation. Strade, edifici, mura e quote sono in scala da dati cartografici; facciate, tetti, interni e nomi delle camere sono indicativi.","Demo by B2B Generation. Streets, buildings, walls and heights are to scale from map data; façades, roofs, interiors and room names are indicative.","Demo von B2B Generation. Straßen, Gebäude, Mauern und Höhen sind maßstabsgetreu nach Kartendaten; Fassaden, Dächer, Innenräume und Zimmernamen sind Richtwerte."],no3d:["Questo dispositivo non mostra il 3D.","This device cannot show 3D.","Dieses Gerät kann kein 3D anzeigen."]},$s=[{k:"residenza",f:"piscina_giorno",n:["Residenza Ai Capitelli","Residenza Ai Capitelli","Residenza Ai Capitelli"],b:["Residenza","Residenza","Residenza"],d:["Via Covergnino 15. Camere, piscina e colazione.","Via Covergnino 15. Rooms, pool and breakfast.","Via Covergnino 15. Zimmer, Pool und Frühstück."],p:[6.3,42.4,1.5],v:[6.4,42.2,.5,13.5,2.35,.62],s:1},{k:"locanda",f:"terrazza",n:["Locanda Ai Capitelli","Locanda Ai Capitelli","Locanda Ai Capitelli"],b:["Locanda","Locanda","Locanda"],d:["Via Monti 2. Il ristorante, tra i vigneti a nord del paese.","Via Monti 2. The restaurant, among the vineyards north of town.","Via Monti 2. Das Restaurant in den Weinbergen nördlich des Ortes."],p:[-8.7,-45.5,1.1],v:[-9,-45.3,.3,12,-1.05,.6],s:2},{k:"castello",f:"castello",n:["Castello scaligero","Scaliger castle","Skaligerburg"],b:["Castello","Castle","Burg"],d:["Tre cortili e il mastio. Le mura scendono da qui e circondano il paese.","Three courtyards and a keep. From here the walls run down and around the town.","Drei Höfe und der Bergfried. Von hier ziehen sich die Mauern um den Ort."],p:[8.6,11,4.6],v:[8.4,12.3,.8,29,-.85,.42]},{k:"borgo",f:"",n:["Centro storico","Old town","Altstadt"],b:["Centro storico","Old town","Altstadt"],d:["Dentro le mura, a pochi minuti dalla Residenza.","Inside the walls, a few minutes from the Residenza.","Innerhalb der Mauern, wenige Minuten von der Residenza."],p:[-10.5,27,2.6],v:[-9,27,.3,40,.35,.6]},{k:"vigne",f:"",n:["Vigneti sulla collina","Hillside vineyards","Weinberge am Hang"],b:["Vigneti","Vineyards","Weinberge"],d:["Alle spalle del castello. Da qui si vedono il paese e la pianura.","Behind the castle, with views over the town and the plain.","Hinter der Burg, mit Blick auf den Ort und die Ebene."],p:[21,0,.8],v:[19,3,.6,38,2.2,.38]}],Af=[[["Lunedì","Monday","Montag"],"19:00–22:00"],[["Martedì–sabato","Tuesday–Saturday","Dienstag–Samstag"],"12:00–14:00, 19:00–22:00"],[["Domenica","Sunday","Sonntag"],"12:00–14:00"]],wh=[{f:"sala_vini",e:9,n:["Sala dei vini","Wine room","Weinsaal"]},{f:"terrazza",e:10,n:["Terrazza coperta","Covered terrace","Überdachte Terrasse"]},{f:"sala",n:["Sala interna","Dining room","Speisesaal"]},{f:"vetrata",n:["Sala con vetrata","Room with a view","Raum mit Fensterfront"]},{f:"salacol",n:["Sala piccola","Small room","Kleiner Raum"]}];var Le=i=>document.getElementById(i),$t=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vn=(i,e,t)=>(t=$t((t-i)/(e-i)),t*t*(3-2*t)),vi=(i,e,t)=>i+(e-i)*t,Oi=matchMedia("(prefers-reduced-motion:reduce)").matches,Th=()=>innerWidth<861,Il=Math.PI*2,On=0,ct=i=>Array.isArray(i)?i[On]:i,Bf=cn.map((i,e)=>i.b?e:-1).filter(i=>i>=0),Rf=[0,1,2,6],_e={sez:0,luogo:-1,cam:4,scelta:-1,ris:0,d:"",g:2,h:17.5,stag:2,ord:new Set,col:new Set,largo:!1},ni=Le("gl"),zt;try{zt=new Cl({canvas:ni,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("no3d")}var ti=new Mr,kt=new qt(30,1,.4,420),Rt=gf(ti),un=new Jr("#fff",3),Dl=new Qr("#fff","#d9c9b0",1.4),xf=ti.background=new rt;un.castShadow=!0;un.shadow.mapSize.setScalar(Th()?2048:4096);un.shadow.bias=-5e-4;un.shadow.normalBias=.03;ti.add(un,un.target,Dl);ti.fog=new vr("#fff",150,330);var Bh=new ts("#ffb968",0,26,1.5),ua=new ts("#ffb45c",0,3,1.3),Rh=new ts("#ffb968",0,4,1.3);Bh.position.set(5.4,Vt(5,12)+2.2,14.6);Rh.position.set(-9.6,Vt(-9,-45)+.9,-45);ti.add(Bh,ua,Rh);zt&&(zt.shadowMap.enabled=!0,zt.shadowMap.type=Io,zt.shadowMap.autoUpdate=!1,zt.toneMapping=Xr,zt.toneMappingExposure=1.02);var er=1,cs=1,hs=Math.min(devicePixelRatio||1,Th()?1.75:2),zi=!0,_f=Math.min(hs,1);function Ih(){let i=Le("palco");er=i.clientWidth||1,cs=i.clientHeight||1,zt&&(zt.setPixelRatio(hs),zt.setSize(er,cs,!1),Rt.alo.uniforms.h.value=cs*hs),kt.aspect=er/cs,kt.fov=kt.aspect<1?38:30,kt.updateProjectionMatrix(),zi=!0}var i3=()=>_e.d||`${new Date().getFullYear()+1}-${["01-15","04-20","06-20","10-12"][_e.stag]}`;function s3(i){let e=new Date(i3()+"T12:00"),t=Math.floor((e-new Date(e.getFullYear(),0,0))/864e5),n=d=>{let u=new Date(e.getFullYear(),d+1,0);return u.setDate(u.getDate()-u.getDay()),u},s=e>=n(2)&&e<n(9),r=Math.PI/180,a=-23.44*r*Math.cos(Il*(t+10)/365),o=45.42*r,l=(i-(s?13.25:12.25))*15*r,c=Math.asin(Math.sin(o)*Math.sin(a)+Math.cos(o)*Math.cos(a)*Math.cos(l)),h=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(o)-Math.tan(a)*Math.cos(o));return{el:c/r,x:-Math.sin(h)*Math.cos(c),y:Math.sin(c),z:Math.cos(h)*Math.cos(c)}}var El=new rt,vf=new rt,bh=new F(0,1,0),Dh=0,Tl=0,ha=new F;function Lh(){let i=s3(_e.h),e=Dh=1-vn(-7,5,i.el),t=1-vn(4,24,i.el);i.el>-1.5?(bh.set(i.x,Math.max(i.y,.12),i.z).normalize(),un.intensity=3*vn(-1.5,9,i.el),un.color.set("#fff3de").lerp(El.set("#ff9a4d"),t)):(bh.set(-.5,.7,.5).normalize(),un.intensity=.7*vn(-1.5,-7,i.el),un.color.set("#9db4ff")),Dl.intensity=vi(1.55,.55,e),Dl.color.set("#fbfcff").lerp(El.set("#ffd2b0"),t*(1-e)*.7).lerp(vf.set("#6f86d6"),e),Dl.groundColor.set("#d9c9b0").lerp(El.set("#2b2a4a"),e),xf.set("#f1eee7").lerp(El.set("#f3cfae"),t*(1-e)*.9).lerp(vf.set("#0a0f22"),vn(.35,1,e)),ti.fog.color.copy(xf),xi.uN.value=vn(.35,.75,e),xi.uF.value=_e.h>22.8||_e.h<6?.12:.62,Rt.alo.uniforms.n.value=vn(.4,.9,e),Rt.pAlo.visible=e>.4,Re.acqua.emissiveIntensity=e*1.1,Re.pann.emissiveIntensity=e*1.2,Bh.intensity=60*vn(.45,1,e),Rh.intensity=3*vn(.4,.8,e),document.body.classList.toggle("buio",e>.6),If(!0)}function If(i){let e=$t(qe.d*.62,7,74);if(!i&&e<Tl*1.02&&e>Tl*.45&&ha.distanceTo(os)<Tl*.35)return;Tl=e,ha.copy(os),e>60&&ha.set(0,0,0),un.target.position.copy(ha),un.position.copy(ha).addScaledVector(bh,130);let t=un.shadow.camera;t.left=t.bottom=-e,t.right=t.top=e,t.near=10,t.far=250,t.updateProjectionMatrix(),un.shadow.normalBias=.012+e*6e-4,zt&&(zt.shadowMap.needsUpdate=!0),zi=!0}var qe={x:0,z:0,y:0,d:150,a:-.5,e:.55},Pt={a:0,e:0},os=new F,hn=null,tr=null,Qi=!Oi,Fl=!1,$n=0,Mi=0,_i=0,ki=0,Mf=0,Ph=()=>({x:0,z:4,y:0,d:kt.aspect<1?215:kt.aspect<1.25?186:165,a:qe.a,e:.6}),r3=i=>((i+Math.PI)%Il+Il)%Il-Math.PI;function nr(i,e={}){let t={...qe},n=e.lib?0:r3(i.a-qe.a),s=Math.hypot(i.x-t.x,i.z-t.z);hn={da:t,v:{...i,a:qe.a+n},t:0,T:Oi?.01:$t(.9+s*.018+Math.abs(Math.log(i.d/t.d))*.42+Math.abs(n)*.18,1,2.7),su:Math.min(1.1,s/90)},Pt.a=Pt.e=0,tr=null,Qi=!1,dn()}var Df=i=>{let e=i.v,t=kt.aspect<1?1.5:kt.aspect<1.1?1.22:1;return{x:e[0],z:e[1],y:e[2],d:e[3]*t,a:e[4],e:e[5]}};function a3(i){let e=Rt.stanze.find(n=>n.n===i);Mi=1,ki=0;let t=new F(e?e.cx:13.6,0,e?e.cz:-22).applyMatrix4(Rt.R.matrixWorld);nr({x:vi(t.x,6.1,.45),z:vi(t.z,42.2,.45),y:.35+(e?e.f*.315:0),d:(e?7.2:8.4)*(kt.aspect<1?1.5:1.15),a:e?.45:1.9,e:e?.98:.72}),ds=e?i:-1,Ll=e?e.f:0,e||(Mi=i===0?0:1)}var ds=-1,Ll=2,ls=2,Nl=!1,Pl=0,da=16,Bl=0;function dn(){Nl||(Nl=!0,Pl=performance.now(),requestAnimationFrame(Lf))}var ei=new F,Uh=!0;function Lf(i){if(!Uh||document.hidden){Nl=!1;return}let e=$t((i-Pl)/1e3,0,.05),t=Math.max(0,i-Pl);Pl=i;let n=a=>Oi?1:1-Math.exp(-e*a),s=zi;if(zi=!1,hn){hn.t+=e/hn.T;let a=$t(hn.t),o=a<.5?8*a**4:1-8*(1-a)**4,l=vi(a*a*(3-2*a),o,.35),{da:c,v:h}=hn;for(let d of["x","y","z","a","e"])qe[d]=vi(c[d],h[d],l);qe.d=Math.exp(vi(Math.log(c.d),Math.log(h.d),l))*(1+Math.sin(Math.PI*l)*hn.su*$t(26/Math.min(c.d,h.d),0,2)*.6),a>=1&&(hn=null),s=!0}else if(Qi&&!Fl&&(qe.a+=e*.07,s=!0),!Fl&&(Math.abs(Pt.a)>.002||Math.abs(Pt.e)>.002)){qe.a+=Pt.a*e,qe.e+=Pt.e*e;let a=Math.exp(-e*3.4);Pt.a*=a,Pt.e*=a,s=!0}if(tr!=null){let a=Math.log(tr/qe.d);Math.abs(a)<.002?tr=null:qe.d*=Math.exp(a*n(9)),s=!0}if(qe.e=$t(qe.e,.1,1.5),qe.d=$t(qe.d,4.5,240),Math.abs(Mi-$n)>5e-4||Math.abs(ki-_i)>5e-4){let a=(o,l)=>{let c=l-o,h=e/.85;return Oi||Math.abs(c)<h?l:o+Math.sign(c)*h};$n=a($n,Mi),_i=a(_i,ki),($n===Mi&&_i===ki||(Bl&1)===0)&&zt&&(zt.shadowMap.needsUpdate=!0),s=!0}{let a=vn(0,1,$n);$n===0?ls=Ll:ls!==Ll&&(ls=Ll,zt&&(zt.shadowMap.needsUpdate=!0),s=!0),Rt.piani.forEach((o,l)=>{let c=l>ls;o.g.position.y=(o.y0??=o.g.position.y)+(c?a*a*(9+l*4):0),o.g.visible=!(c&&a>.96),o.mu&&(o.mu.scale.y=l===ls?1-.6*a:1)}),Rt.suL.position.y=3.2+vn(0,1,_i)**2*11,Rt.suL.visible=_i<.96,Rt.muL.scale.y=1-.62*vn(0,1,_i),Rt.tendaL.position.y=vn(0,1,_i)**2*8,Rt.tendaL.visible=_i<.96}for(let a of Rt.stanze){let o=a.n===ds&&$n>.3?.5:0;Math.abs(o-a.m.emissiveIntensity)>.005&&(a.m.emissiveIntensity+=(o-a.m.emissiveIntensity)*n(7),s=!0)}{let a=Rt.stanze.find(l=>l.n===ds),o=a&&$n>.3?Dh*1.6:0;a&&(ei.set(a.cx,a.f*3.15+2.4,a.cz).applyMatrix4(Rt.R.matrixWorld),ua.position.copy(ei)),Math.abs(o-ua.intensity)>.01&&(ua.intensity+=(o-ua.intensity)*n(6),s=!0)}let r=$s[_e.luogo]?.k;for(let a in Rt.perc){let o=Rt.perc[a],l=o.material.uniforms.a,c=a===r&&_e.sez===0||a==="locanda"&&_e.sez===2?1.01:0;c?(o.visible=!0,l.value<c&&(l.value=Math.min(c,l.value+e/(Oi?.01:2.2))),Oi||(xi.uT.value+=e,s=!0)):o.visible&&(o.visible=!1,l.value=0,s=!0)}if(s){let a=Vt(qe.x,qe.z);os.set(qe.x,(qe.d>90?vi(a,1,.8):a)+qe.y,qe.z);let o=Math.cos(qe.e);kt.position.set(os.x+Math.sin(qe.a)*o*qe.d,os.y+Math.sin(qe.e)*qe.d,os.z+Math.cos(qe.a)*o*qe.d);let l=kt.position;Math.abs(l.x)<40&&Math.abs(l.z)<57&&(l.y=Math.max(l.y,Vt(l.x,l.z)+1.2)),kt.lookAt(os),kt.near=Math.max(.3,qe.d*.03),kt.updateProjectionMatrix(),ti.fog.near=qe.d+60,ti.fog.far=qe.d+230,kt.updateMatrixWorld(),(!hn||hn.t>.55)&&If(),zt&&zt.render(ti,kt),o3(),Le("ago").style.transform=`rotate(${qe.a}rad)`,Mf=i,Bl++,t<120&&(da+=(t-da)*.06),Bl>50&&da>21&&hs>_f&&(hs=Math.max(_f,hs*.82),Bl=0,da=16,Ih())}s||i-Mf<300?requestAnimationFrame(Lf):Nl=!1}var Pf=$s.map((i,e)=>{let t=document.createElement("button");return t.className="segno"+(i.s?" nostro":""),t.innerHTML="<span></span>",t.onclick=()=>Nh(e),Le("segni").append(t),{b:t,l:i,i:e}}),Uf=Bf.map(i=>{let e=document.createElement("button");return e.className="segno st",e.innerHTML="<span></span>",e.onclick=()=>ps(i),Le("segni").append(e),{b:e,n:i,s:Rt.stanze.find(t=>t.n===i)}});function yf(i,e,t,n,s){if(s){ei.set(e,t,n).project(kt);let r=(ei.x+1)/2*er,a=(1-ei.y)/2*cs;if(s=ei.z<1&&r>30&&r<er-30&&a>34&&a<cs-10,s&&i.parentElement&&!i.classList.contains("st")){let o=i.firstChild.offsetWidth/2;s=!Eh.some(l=>Math.abs(l[0]-r)<l[2]+o+4&&Math.abs(l[1]-a)<36),s&&Eh.push([r,a,o])}i.style.transform=`translate(${r}px,${a}px)`}i.classList.toggle("no",!s)}var Eh=[];function o3(){Eh=[];for(let i of Pf){let e=i.l.p;yf(i.b,e[0],Vt(e[0],e[1])+e[2],e[1],qe.d>24&&!(_e.sez&&qe.d<60))}for(let i of Uf)ei.set(i.s.cx,i.s.f*3.15+1.3,i.s.cz).applyMatrix4(Rt.R.matrixWorld),yf(i.b,ei.x,ei.y,ei.z,_e.sez===1&&$n>.9&&i.s.f===ls&&qe.d<24),i.b.classList.toggle("sc",i.n===ds)}var us=new Map,Ol=0,fa=0,Ul=null,kl=0;ni.oncontextmenu=i=>i.preventDefault();ni.addEventListener("pointerdown",i=>{ni.setPointerCapture(i.pointerId),us.set(i.pointerId,[i.clientX,i.clientY]),us.size===1&&(Ol=0),fa=0,Ul=null,Fl=!0,Qi=!1,Pt.a=Pt.e=0,kl=performance.now(),dn()});var Cf=(i,e)=>{let t=qe.d*.54/cs,n=Math.cos(qe.a),s=Math.sin(qe.a);qe.x=$t(qe.x-(i*n+e*s/Math.max(.35,Math.sin(qe.e)))*t,-39,39),qe.z=$t(qe.z-(-i*s+e*n/Math.max(.35,Math.sin(qe.e)))*t,-56,56)};ni.addEventListener("pointermove",i=>{let e=us.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1],s=performance.now(),r=Math.max(4,s-kl)/1e3;if(kl=s,Ol+=Math.hypot(t,n),e[0]=i.clientX,e[1]=i.clientY,Ol>5&&(hn=null),us.size===1)if(i.buttons&2||i.shiftKey)Cf(t,n);else{let a=5.2/Math.max(520,er),o=-t*a,l=n*.0042;qe.a+=o,qe.e=$t(qe.e+l,.1,1.5);let c=.35;Pt.a=$t(vi(Pt.a,o/r,c),-5,5),Pt.e=$t(vi(Pt.e,l/r,c),-2,2)}else{let[a,o]=[...us.values()],l=Math.hypot(a[0]-o[0],a[1]-o[1]),c=[(a[0]+o[0])/2,(a[1]+o[1])/2];fa&&(qe.d=$t(qe.d*fa/l,4.5,240),Cf(c[0]-Ul[0],c[1]-Ul[1])),fa=l,Ul=c,Pt.a=Pt.e=0}zi=!0,dn()});var Rl=new Wr,wf=new ye,Ff=i=>{if(us.delete(i.pointerId)){if(fa=0,us.size||(Fl=!1,performance.now()-kl>70&&(Pt.a=Pt.e=0)),i.type==="pointerup"&&Ol<7){let e=ni.getBoundingClientRect();if(wf.set((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2),Rl.setFromCamera(wf,kt),_e.sez===1&&$n>.9){let t=Rl.intersectObjects(Rt.stanze.filter(n=>n.f===ls).map(n=>n.c))[0];if(t){let n=t.object.userData.stanza;return cn[n].b||Rf.includes(n)?ps(n):0}}Rl.intersectObject(Rt.R,!0).length?ir(1):Rl.intersectObject(Rt.L,!0).length&&ir(2)}dn()}};ni.addEventListener("pointerup",Ff);ni.addEventListener("pointercancel",Ff);var Fh=i=>{hn=null,Qi=!1,tr=$t((tr??qe.d)*i,4.5,240),dn()};ni.addEventListener("wheel",i=>{i.preventDefault(),Fh(Math.exp($t(i.deltaY*(i.deltaMode?18:1),-120,120)*(i.ctrlKey?.009:.0017)))},{passive:!1});Le("zp").onclick=()=>Fh(.68);Le("zm").onclick=()=>Fh(1.47);Le("nord").onclick=()=>nr({...qe,a:0});Le("gir").onclick=()=>{Qi=!Qi,hn=null,dn()};Le("int").onclick=()=>{_e.luogo=-1,Mi=ki=0,nr(Ph(),{lib:1}),_e.sez===0&&fs()};Le("largo").onclick=()=>{_e.largo=!_e.largo,document.body.classList.toggle("largo",_e.largo),Nf()};var Nf=()=>{Le("largo").setAttribute("aria-label",ct(_e.largo?_t.stretto:_t.largo)),Le("largo").title=ct(_e.largo?_t.stretto:_t.largo),Le("largo").setAttribute("aria-pressed",_e.largo)};function ir(i){let e=_e.sez!==i;if(_e.sez=i,_e.largo&&Le("largo").click(),i===0&&(Mi=ki=0,ds=-1,_e.luogo=-1,nr(Ph(),{lib:1})),i===1){ps(_e.cam,e);return}i===2&&(Mi=0,ki=1,ds=-1,nr({...Df($s[1]),e:.72,d:6.4*(kt.aspect<1?1.45:1.1)})),fs(1)}function Nh(i){_e.sez=0,_e.luogo=i,Mi=ki=0,ds=-1,nr(Df($s[i])),fs(),Le("pannello").querySelector(`[data-l="${i}"]`)?.scrollIntoView({block:"nearest",behavior:Oi?"auto":"smooth"})}function ps(i,e){let t=e||_e.sez!==1;_e.sez=1,_e.cam=i,_e.luogo=-1,a3(i),fs(t)}var Sf=(i,e,t,n)=>`<button class="foto" data-v="${e??""}" ${e==null?"disabled":""}><img src="img/${i}.jpg" alt="${t}">${e==null?"":`<b>${n}</b>`}</button>`,Of=(i,e,t)=>i.map((n,s)=>`<button data-${e}="${s}" aria-pressed="${t.has(s)}">${ct(n)}</button>`).join(""),Oh=Ch.flat(),bf=i=>{let e=Mh[i];return e?`${e.m>=1e3?(e.m/1e3).toFixed(1).replace(".",On===1?".":",")+" km":Math.round(e.m/10)*10+" m"}, ${Math.max(1,Math.round(e.m/75))} min ${ct(_t.piedi)}`:ct(_t.qui)};function fs(i){let e=Le("pannello"),t=e.scrollTop,n="";if(document.body.dataset.sez=_e.sez,[...Le("nav").children].forEach((s,r)=>s.setAttribute("aria-current",r===_e.sez)),_e.sez===0&&(n=`<div class="co"><h1>${ct(_t.h1)}</h1><p>${ct(_t.sotto)}</p></div><div class="due"><button class="grande" data-z="1"><img src="img/m/portafinestra.webp" alt=""><b>${ct(_t.vediC)}</b></button><button class="grande" data-z="2"><img src="img/m/sala_vini.webp" alt=""><b>${ct(_t.vediR)}</b></button></div><div class="luoghi">${$s.map((s,r)=>`<button data-l="${r}" aria-pressed="${r===_e.luogo}"><strong>${ct(s.n)}</strong><span>${ct(s.d)}</span><em>${bf(s.k)}</em></button>`).join("")}</div>`),_e.sez===1){let s=cn[_e.cam],r=s.b;n=`${Sf(s.f,_e.cam,ct(s.n),ct(r?_t.visita:_t.visitaL))}<div class="stri">${Bf.map(a=>`<button data-c="${a}" aria-pressed="${a===_e.cam}"><img src="img/${cn[a].f}.jpg" alt=""><span>${ct(cn[a].n)}</span></button>`).join("")}</div><div class="co"><h2>${ct(s.n)}</h2><p>${ct(s.d)}</p><ul>${s.c.map(a=>`<li><strong>${ct(a[2])}.</strong> ${ct(a[3])}</li>`).join("")}</ul>${r?`<button class="btn ${_e.scelta===_e.cam?"":"pieno"}" data-s="${_e.cam}">${ct(_e.scelta===_e.cam?_t.scelta:_t.scelgo)}</button>`:""}<h3>${ct(_t.altri)}</h3></div><div class="stri q">${Rf.map(a=>`<button data-c="${a}" aria-pressed="${a===_e.cam}"><img src="img/${cn[a].f}.jpg" alt=""><span>${ct(cn[a].n)}</span></button>`).join("")}</div>`}if(_e.sez===2){let s=wh[_e.ris];n=`${Sf(s.f,s.e,ct(s.n),ct(_t.visitaL))}<div class="stri">${wh.map((r,a)=>`<button data-r="${a}" aria-pressed="${a===_e.ris}"><img src="img/${r.f}.jpg" alt=""><span>${ct(r.n)}</span></button>`).join("")}</div><div class="co"><h2>${ct(_t.tav)}</h2><p>${ct(_t.tavT)}</p><p class="dist">${bf("locanda")}</p><h3>${ct(_t.orari)}</h3><dl>${Af.map(r=>`<dt>${ct(r[0])}</dt><dd>${r[1]}</dd>`).join("")}</dl></div><div class="piatti">${[1,2,3,4].map(r=>`<img src="img/p${r}.jpg" alt="">`).join("")}</div><div class="co"><h3>${ct(_t.piatti)}</h3><p>${ct(_t.piattiT)}</p><div class="pil">${Of(Oh,"p",_e.ord)}</div></div>`}e.innerHTML=n+`<div class="co fine"><button class="btn pieno" data-q="1">${ct(_t.richiesta)}</button><p class="nota">${ct(_t.nota)}</p><p class="nota">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a>. Terrain Tiles: Mapzen, Tinitaly/SRTM via AWS.</p></div>`,e.scrollTop=i?0:t,e.querySelectorAll(".stri [aria-pressed=true]").forEach(s=>{let r=s.parentElement;r.scrollLeft=s.offsetLeft-r.clientWidth/2+s.offsetWidth/2}),dn(),zi=!0}Le("pannello").onclick=i=>{let e=i.target.closest("button");if(!e)return;let t=e.dataset;if(t.v)return l3(+t.v);if(t.z)return ir(+t.z);if(t.l)return Nh(+t.l);if(t.c&&(ps(+t.c),Le("pannello").scrollTo({top:0,behavior:Oi?"auto":"smooth"})),t.r&&(_e.ris=+t.r,fs()),t.s&&(_e.scelta=_e.scelta===+t.s?-1:+t.s,fs()),t.p){let n=+t.p;_e.ord.has(n)?_e.ord.delete(n):_e.ord.add(n),e.setAttribute("aria-pressed",_e.ord.has(n))}t.q&&zf();for(let n of["c","r","s"])t[n]&&Le("pannello").querySelector(`[data-${n}="${t[n]}"]`)?.focus({preventScroll:!0})};Le("nav").onclick=i=>{let e=i.target.closest("button");e&&ir([...Le("nav").children].indexOf(e))};Le("casa").onclick=()=>ir(0);var kf=i=>`${String(i|0).padStart(2,"0")}:${String(Math.round(i%1*60)).padStart(2,"0")}`,Sh=0;Le("ora").oninput=i=>{_e.h=+i.target.value,Le("oraT").textContent=kf(_e.h),Sh||(Sh=requestAnimationFrame(()=>{Sh=0,Lh(),dn()}))};function kh(i){_e.stag=i,Rt.stagione(i),[...Le("stagioni").children].forEach((e,t)=>e.setAttribute("aria-pressed",t===i)),Lh(),dn()}Le("stagioni").onclick=i=>{let e=i.target.closest("button");e&&(_e.d="",kh([...Le("stagioni").children].indexOf(e)))};function l3(i){Uh=!1,Le("foto").hidden=!1,Le("fr").src=`camere.html?s=${i}&l=${On}${Dh>.6&&i<9?"&n=1":""}`,Le("chf").focus()}function zh(){Le("foto").hidden=!0,Le("fr").src="about:blank",Uh=!0,zi=!0,dn(),Le("pannello").querySelector(".foto")?.focus({preventScroll:!0})}Le("chf").onclick=zh;addEventListener("message",i=>{if(i.source!==Le("fr").contentWindow)return;let e=i.data?.capitelli;cn[e]?.b&&(zh(),_e.scelta=e,ps(e))});var Ef=(i,e)=>i.length<2?i.join(""):i.slice(0,-1).join(", ")+[" e "," and "," und "][e]+i.at(-1);function Tf(i){let e=(o,l,c)=>[o,l,c][i],t=_e.g,n=t===1,s=o=>new Date(o+"T12:00").toLocaleDateString(["it-IT","en-GB","de-DE"][i],{weekday:"long",day:"numeric",month:"long"}),r=e(`Buongiorno,
`,`Good morning,
`,`Guten Tag,
`)+e(`${n?"vorrei":"vorremmo"} dormire da voi, in ${t} ${n?"persona":"persone"}`,`${n?"I":"we"} would like to stay with you, ${t} ${n?"person":"people"}`,`${n?"ich möchte":"wir möchten"} bei Ihnen übernachten, ${t} ${n?"Person":"Personen"}`)+(_e.d?e(`, ${s(_e.d)}`,`, on ${s(_e.d)}`,`, am ${s(_e.d)}`):"")+".";_e.scelta>=0&&(r+=e(`
Camera preferita: `,`
Preferred room: `,`
Wunschzimmer: `)+cn[_e.scelta].n[i]+"."),_e.ord.size&&(r+=e(`
Al ristorante ci interessano: `,`
At the restaurant we would like: `,`
Im Restaurant interessieren uns: `)+Ef([..._e.ord].sort((o,l)=>o-l).map(o=>Oh[o][i]),i)+"."),_e.col.size&&(r+=e(`
A colazione: `,`
For breakfast: `,`
Zum Frühstück: `)+Ef([..._e.col].sort((o,l)=>o-l).map(o=>ca[o][i]),i)+"."),!i&&On&&(r+=`
Lingua dell’ospite: ${["","inglese","tedesco"][On]}.`);let a=Le("nome").value.trim();return r+e(`
Grazie`,`
Thank you`,`
Vielen Dank`)+(a?", "+a:"")}var c3=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function sr(){Le("mio").textContent=Tf(On),Le("ita").textContent=Tf(0),Le("itaB").hidden=!On,Le("rd").value=_e.d,Le("osp").innerHTML=[1,2,3,4].map(i=>`<button type="button" data-g="${i}" aria-pressed="${i===_e.g}">${i}</button>`).join(""),Le("col").innerHTML=Of(ca,"b",_e.col)}function zf(){Le("esito").textContent="",sr(),Le("rich").hidden=!1,Le("chr").focus()}Le("chiedi").onclick=zf;Le("chr").onclick=()=>Le("rich").hidden=!0;Le("rich").onclick=i=>{i.target===Le("rich")&&(Le("rich").hidden=!0)};Le("nome").oninput=sr;Le("rd").min=c3(new Date);Le("rd").oninput=()=>{_e.d=Le("rd").value,_e.d&&kh([0,0,1,1,1,2,2,2,3,3,3,0][+_e.d.slice(5,7)-1]),sr()};Le("osp").onclick=i=>{let e=i.target.closest("button");e&&(_e.g=+e.dataset.g,sr(),Le("osp").children[_e.g-1].focus())};Le("col").onclick=i=>{let e=i.target.closest("button");if(e){let t=+e.dataset.b;_e.col.has(t)?_e.col.delete(t):_e.col.add(t),sr(),Le("col").children[t].focus()}};Le("manda").onclick=()=>Le("esito").textContent=ct(_e.d?_t.demo:_t.manca);Le("cond").onclick=async()=>{let i=new URLSearchParams({l:On,g:_e.g,c:_e.scelta,d:_e.d,b:[..._e.col].join("."),p:[..._e.ord].join(".")}),e=location.href.split("#")[0]+"#p?"+i;try{if(Th()&&navigator.share)return await navigator.share({title:"Ai Capitelli, Soave",url:e});await navigator.clipboard.writeText(e),Le("esito").textContent=ct(_t.copiato)}catch(t){t.name!=="AbortError"&&(Le("esito").textContent=e)}};function h3(){if(!location.hash.startsWith("#p?"))return;let i=new URLSearchParams(location.hash.slice(3)),e=(s,r,a,o)=>{let l=parseInt(i.get(s));return l>=r&&l<=a?l:o};On=e("l",0,2,0),_e.g=e("g",1,4,2);let t=e("c",0,cn.length-1,-1);t>=0&&cn[t].b&&(_e.cam=_e.scelta=t),/^\d{4}-\d\d-\d\d$/.test(i.get("d")||"")&&!isNaN(new Date(i.get("d")))&&(_e.d=i.get("d"),_e.stag=[0,0,1,1,1,2,2,2,3,3,3,0][+_e.d.slice(5,7)-1]);let n=(s,r,a)=>(i.get(s)||"").split(".").forEach(o=>o!==""&&r[+o]&&a.add(+o));return n("b",ca,_e.col),n("p",Oh,_e.ord),t>=0}addEventListener("keydown",i=>{if(i.key==="Escape"){Le("foto").hidden?Le("rich").hidden=!0:zh();return}if(!Le("foto").hidden||!Le("rich").hidden||i.target.tagName==="INPUT")return;let e={ArrowLeft:[-1.6,0],ArrowRight:[1.6,0],ArrowUp:[0,.7],ArrowDown:[0,-.7]}[i.key];e&&document.activeElement===ni&&(i.preventDefault(),hn=null,Qi=!1,Pt.a=e[0],Pt.e=e[1],dn())});function Qf(i){On=i,document.documentElement.lang=["it","en","de"][i],document.querySelectorAll("[data-t]").forEach(e=>e.textContent=ct(_t[e.dataset.t])),document.querySelectorAll("[data-a]").forEach(e=>{e.title=ct(_t[e.dataset.a]),e.setAttribute("aria-label",e.title)}),Le("lingue").innerHTML=["IT","EN","DE"].map((e,t)=>`<button aria-pressed="${t===i}">${e}</button>`).join(""),[...Le("lingue").children].forEach((e,t)=>e.onclick=()=>Qf(t)),Le("stagioni").innerHTML=_t.stag.map((e,t)=>`<button aria-pressed="${t===_e.stag}">${ct(e)}</button>`).join(""),Pf.forEach(e=>e.b.firstChild.textContent=ct(e.l.b)),Uf.forEach(e=>e.b.firstChild.textContent=ct(cn[e.n].n)),Nf(),Le("rich").hidden||sr(),fs()}var u3=h3();ti.updateMatrixWorld(!0);Ih();Object.assign(qe,Ph(),{a:-.5});Qf(On);Le("ora").value=_e.h;Le("oraT").textContent=kf(_e.h);kh(_e.stag);new ResizeObserver(()=>{Ih(),dn()}).observe(Le("palco"));document.addEventListener("visibilitychange",()=>{zi=!0,dn()});u3&&ps(_e.cam);dn();window.__prova={st:_e,vis:qe,sezione:ir,luogo:Nh,camera:ps,luce:Lh,info:()=>({pr:hs,med:da,...zt?.info.render}),fermo:()=>{Qi=!1}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
