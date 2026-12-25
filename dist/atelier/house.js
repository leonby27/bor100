(()=>{var Tc=Uint8Array.fromBase64||(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],h=i[e.charCodeAt(r++)];s[o++]=a<<2|c>>4,s[o++]=c<<4|l>>2,s[o++]=l<<6|h}return s}})();function Gi(i,t,e,n,s="",r=1){return'<label><span class="t-value">'+i+"<b>"+n+s+'</b></span><input aria-label="'+i+'" type="range" min="'+t+'" max="'+e+'" value="'+n+'" step="'+r+'"></label>'}var eh=0,vl=1,nh=2;var Ml=1,pr=2,wn=3,Bn=0,ze=1,sn=2,Wn=0,Mi=1,Sl=2,bl=3,Tl=4,ih=5,si=100,sh=101,rh=102,oh=103,ah=104,lh=200,ch=201,hh=202,uh=203,no=204,io=205,fh=206,dh=207,ph=208,mh=209,gh=210,_h=211,xh=212,yh=213,vh=214,Lo=0,Do=1,Uo=2,Si=3,No=4,Fo=5,Oo=6,Bo=7,wl=0,Mh=1,Sh=2,Xn=0,bh=1,Th=2,wh=3,Eh=4,Ah=5,Ch=6,Rh=7;var El=300,Ii=301,Pi=302,zo=303,ko=304,mr=306,so=1e3,ii=1001,ro=1002,en=1003,Ih=1004;var gr=1005;var hn=1006,Vo=1007;var hi=1008;var dn=1009,Al=1010,Cl=1011,Ms=1012,Go=1013,ui=1014,En=1015,Ss=1016,Ho=1017,Wo=1018,bs=1020,Rl=35902,Il=35899,Pl=1021,Ll=1022,rn=1023,ss=1026,Ts=1027,Dl=1028,Xo=1029,Ul=1030,qo=1031;var Yo=1033,_r=33776,xr=33777,yr=33778,vr=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,jo=36196,Qo=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,la=37815,ca=37816,ha=37817,ua=37818,fa=37819,da=37820,pa=37821,ma=36492,ga=36494,_a=36495,xa=36283,ya=36284,va=36285,Ma=36286;var Gs=2300,oo=2301,eo=2302,ll=2400,cl=2401,hl=2402;var Ph=3200,Lh=3201;var Nl=0,Dh=1,qn="",Oe="srgb",bi="srgb-linear",Hs="linear",ee="srgb";var yi=7680;var ul=519,Uh=512,Nh=513,Fh=514,Fl=515,Oh=516,Bh=517,zh=518,kh=519,fl=35044;var Ol="300 es",cn=2e3,Ws=2001;var zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=1234567,ns=Math.PI/180,rs=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Bl(i,t){return(i%t+t)%t}function df(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pf(i,t,e){return i!==t?(e-i)/(t-i):0}function zs(i,t,e){return(1-e)*i+e*t}function mf(i,t,e,n){return zs(i,t,1-Math.exp(-e*n))}function gf(i,t=1){return t-Math.abs(Bl(i,t*2)-t)}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vf(i,t){return i+Math.random()*(t-i)}function Mf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&(wc=i);let t=wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bf(i){return i*ns}function Tf(i){return i*rs}function wf(i){return(i&i-1)===0&&i!==0}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zl={DEG2RAD:ns,RAD2DEG:rs,generateUUID:Li,clamp:Yt,euclideanModulo:Bl,mapLinear:df,inverseLerp:pf,lerp:zs,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:yf,randFloat:vf,randFloatSpread:Mf,seededRandom:Sf,degToRad:bf,radToDeg:Tf,isPowerOfTwo:wf,ceilPowerOfTwo:Ef,floorPowerOfTwo:Af,setQuaternionFromProperEuler:Cf,normalize:Fe,denormalize:es},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==p||l!==m||h!==g){let d=1-a,u=c*p+l*m+h*g+f*_,S=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let E=Math.sqrt(M),w=Math.atan2(E,u*S);d=Math.sin(d*w)/E,a=Math.sin(a*w)/E}let x=a*S;if(c=c*d+p*x,l=l*d+m*x,h=h*d+g*x,f=f*d+_*x,d===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*m-l*p,t[e+1]=c*g+h*p+l*f-a*m,t[e+2]=l*g+h*m+a*p-c*f,t[e+3]=h*g-a*f-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),p=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*m*g,this._y=l*m*f-p*h*g,this._z=l*h*g+p*m*f,this._w=l*h*f-p*m*g;break;case"YXZ":this._x=p*h*f+l*m*g,this._y=l*m*f-p*h*g,this._z=l*h*g-p*m*f,this._w=l*h*f+p*m*g;break;case"ZXY":this._x=p*h*f-l*m*g,this._y=l*m*f+p*h*g,this._z=l*h*g+p*m*f,this._w=l*h*f-p*m*g;break;case"ZYX":this._x=p*h*f-l*m*g,this._y=l*m*f+p*h*g,this._z=l*h*g-p*m*f,this._w=l*h*f+p*m*g;break;case"YZX":this._x=p*h*f+l*m*g,this._y=l*m*f+p*h*g,this._z=l*h*g-p*m*f,this._w=l*h*f-p*m*g;break;case"XZY":this._x=p*h*f-l*m*g,this._y=l*m*f-p*h*g,this._z=l*h*g+p*m*f,this._w=l*h*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new B,Ec=new kn,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],p=n[2],m=n[5],g=n[8],_=s[0],d=s[3],u=s[6],S=s[1],M=s[4],x=s[7],E=s[2],w=s[5],b=s[8];return r[0]=o*_+a*S+c*E,r[3]=o*d+a*M+c*w,r[6]=o*u+a*x+c*b,r[1]=l*_+h*S+f*E,r[4]=l*d+h*M+f*w,r[7]=l*u+h*x+f*b,r[2]=p*_+m*S+g*E,r[5]=p*d+m*M+g*w,r[8]=p*u+m*x+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,p=a*c-h*r,m=l*r-o*c,g=e*f+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new Wt;function kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=Xs("canvas");return i.style.display="block",i}var Ac={};function os(i){i in Ac||(Ac[i]=!0,console.warn(i))}function Gh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Kt=Rf();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Xs("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,as=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pf=0,Ba=new B,Ge=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=hn,o=hi,a=rn,c=dn,l=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Li(),this.name="",this.source=new as(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=El;Ge.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],m=c[5],g=c[9],_=c[2],d=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(m+1)/2,E=(u+1)/2,w=(h+p)/4,b=(f+_)/4,C=(g+d)/4;return M>x&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=b/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=C/r),this.set(n,s,r,e),this}let S=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(f-_)/S,this.z=(p-h)/S,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ge(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new as(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qs=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Ir.subVectors(this.max,Ds),Wi.subVectors(t.a,Ds),Xi.subVectors(t.b,Ds),qi.subVectors(t.c,Ds),Kn.subVectors(Xi,Wi),jn.subVectors(qi,Xi),mi.subVectors(Wi,qi);let e=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-mi.y,mi.x,0];return!za(e,Wi,Xi,qi,Ir)||(e=[1,0,0,0,1,0,0,0,1],!za(e,Wi,Xi,qi,Ir))?!1:(Pr.crossVectors(Kn,jn),e=[Pr.x,Pr.y,Pr.z],za(e,Wi,Xi,qi,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new B,new B,new B,new B,new B,new B,new B,new B],on=new B,Rr=new ri,Wi=new B,Xi=new B,qi=new B,Kn=new B,jn=new B,mi=new B,Ds=new B,Ir=new B,Pr=new B,gi=new B;function za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);let a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Lf=new ri,Us=new B,ka=new B,Ti=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(ka)),this.expandByPoint(Us.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ln=new B,Va=new B,Lr=new B,Qn=new B,Ga=new B,Dr=new B,Ha=new B,ls=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Va.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Va);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=Qn.dot(this.direction),c=-Qn.dot(Lr),l=Qn.lengthSq(),h=Math.abs(1-o*o),f,p,m,g;if(h>0)if(f=o*c-a,p=o*a-c,g=r*h,f>=0)if(p>=-g)if(p<=g){let _=1/h;f*=_,p*=_,m=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Va).addScaledVector(Lr,p),m}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){Ga.subVectors(e,t),Dr.subVectors(n,t),Ha.crossVectors(Ga,Dr);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);let c=a*this.direction.dot(Dr.crossVectors(Qn,Dr));if(c<0)return null;let l=a*this.direction.dot(Ga.cross(Qn));if(l<0||c+l>o)return null;let h=-a*Qn.dot(Ha);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,p,m,g,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,p,m,g,_,d)}set(t,e,n,s,r,o,a,c,l,h,f,p,m,g,_,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=g,u[11]=_,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=p-_*l,e[9]=-a*c,e[2]=_-p*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,m=c*f,g=l*h,_=l*f;e[0]=p+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,m=c*f,g=l*h,_=l*f;e[0]=p-_*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,m=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-m,e[8]=p*l+_,e[1]=c*f,e[5]=_*l+p,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-p*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=p-_*f}else if(t.order==="XZY"){let p=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+_,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Uf)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),ti.crossVectors(n,Ye),ti.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),ti.crossVectors(n,Ye)),ti.normalize(),Ur.crossVectors(Ye,ti),s[0]=ti.x,s[4]=Ur.x,s[8]=Ye.x,s[1]=ti.y,s[5]=Ur.y,s[9]=Ye.y,s[2]=ti.z,s[6]=Ur.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],p=n[9],m=n[13],g=n[2],_=n[6],d=n[10],u=n[14],S=n[3],M=n[7],x=n[11],E=n[15],w=s[0],b=s[4],C=s[8],y=s[12],v=s[1],A=s[5],P=s[9],N=s[13],z=s[2],F=s[6],H=s[10],J=s[14],U=s[3],$=s[7],j=s[11],gt=s[15];return r[0]=o*w+a*v+c*z+l*U,r[4]=o*b+a*A+c*F+l*$,r[8]=o*C+a*P+c*H+l*j,r[12]=o*y+a*N+c*J+l*gt,r[1]=h*w+f*v+p*z+m*U,r[5]=h*b+f*A+p*F+m*$,r[9]=h*C+f*P+p*H+m*j,r[13]=h*y+f*N+p*J+m*gt,r[2]=g*w+_*v+d*z+u*U,r[6]=g*b+_*A+d*F+u*$,r[10]=g*C+_*P+d*H+u*j,r[14]=g*y+_*N+d*J+u*gt,r[3]=S*w+M*v+x*z+E*U,r[7]=S*b+M*A+x*F+E*$,r[11]=S*C+M*P+x*H+E*j,r[15]=S*y+M*N+x*J+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],m=t[14],g=t[3],_=t[7],d=t[11],u=t[15];return g*(+r*c*f-s*l*f-r*a*p+n*l*p+s*a*m-n*c*m)+_*(+e*c*m-e*l*p+r*o*p-s*o*m+s*l*h-r*c*h)+d*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*p+s*o*f-n*o*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],m=t[11],g=t[12],_=t[13],d=t[14],u=t[15],S=f*d*l-_*p*l+_*c*m-a*d*m-f*c*u+a*p*u,M=g*p*l-h*d*l-g*c*m+o*d*m+h*c*u-o*p*u,x=h*_*l-g*f*l+g*a*m-o*_*m-h*a*u+o*f*u,E=g*f*c-h*_*c-g*a*p+o*_*p+h*a*d-o*f*d,w=e*S+n*M+s*x+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return t[0]=S*b,t[1]=(_*p*r-f*d*r-_*s*m+n*d*m+f*s*u-n*p*u)*b,t[2]=(a*d*r-_*c*r+_*s*l-n*d*l-a*s*u+n*c*u)*b,t[3]=(f*c*r-a*p*r-f*s*l+n*p*l+a*s*m-n*c*m)*b,t[4]=M*b,t[5]=(h*d*r-g*p*r+g*s*m-e*d*m-h*s*u+e*p*u)*b,t[6]=(g*c*r-o*d*r-g*s*l+e*d*l+o*s*u-e*c*u)*b,t[7]=(o*p*r-h*c*r+h*s*l-e*p*l-o*s*m+e*c*m)*b,t[8]=x*b,t[9]=(g*f*r-h*_*r-g*n*m+e*_*m+h*n*u-e*f*u)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*b,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*b,t[12]=E*b,t[13]=(h*_*s-g*f*s+g*n*p-e*_*p-h*n*d+e*f*d)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*d-e*a*d)*b,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*p+e*a*p)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,p=r*l,m=r*h,g=r*f,_=o*h,d=o*f,u=a*f,S=c*l,M=c*h,x=c*f,E=n.x,w=n.y,b=n.z;return s[0]=(1-(_+u))*E,s[1]=(m+x)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(m-x)*w,s[5]=(1-(p+u))*w,s[6]=(d+S)*w,s[7]=0,s[8]=(g+M)*b,s[9]=(d-S)*b,s[10]=(1-(p+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);let l=1/r,h=1/o,f=1/a;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,e.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===cn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ws)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===cn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ws)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Yi=new B,an=new le,Df=new B(0,0,0),Uf=new B(1,1,1),ti=new B,Ur=new B,Ye=new B,Ic=new le,Pc=new kn,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,Lc=new B,Zi=new kn,Dn=new le,Nr=new B,Ns=new B,Ff=new B,Of=new kn,Dc=new B(1,0,0),Uc=new B(0,1,0),Nc=new B(0,0,1),Fc={type:"added"},Bf={type:"removed"},Ji={type:"childadded",child:null},Wa={type:"childremoved",child:null},Se=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new un,n=new kn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Wt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ns,Nr,this.up):Dn.lookAt(Nr,Ns,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new B(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new B,Un=new B,Xa=new B,Nn=new B,$i=new B,Ki=new B,Oc=new B,qa=new B,Ya=new B,Za=new B,Ja=new me,$a=new me,Ka=new me,Fn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Un.subVectors(n,e),Xa.subVectors(t,e);let o=ln.dot(ln),a=ln.dot(Un),c=ln.dot(Xa),l=Un.dot(Un),h=Un.dot(Xa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(l*c-a*h)*p,g=(o*h-a*c)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ja.setScalar(0),$a.setScalar(0),Ka.setScalar(0),Ja.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ja,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Un.subVectors(t,e),ln.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),ln.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),Ki.subVectors(r,n),qa.subVectors(t,n);let c=$i.dot(qa),l=Ki.dot(qa);if(c<=0&&l<=0)return e.copy(n);Ya.subVectors(t,s);let h=$i.dot(Ya),f=Ki.dot(Ya);if(h>=0&&f<=h)return e.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);Za.subVectors(t,r);let m=$i.dot(Za),g=Ki.dot(Za);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ki,a);let d=h*g-m*f;if(d<=0&&f-h>=0&&m-g>=0)return Oc.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Oc,a);let u=1/(d+_+p);return o=_*u,a=p*u,e.copy(n).addScaledVector($i,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Bl(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ja(o,r,t+1/3),this.g=ja(o,r,t),this.b=ja(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Kt.workingToColorSpace(Re.copy(this),t),Math.round(Yt(Re.r*255,0,255))*65536+Math.round(Yt(Re.g*255,0,255))*256+Math.round(Yt(Re.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Oe){Kt.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Fr);let n=zs(ei.h,Fr.h,e),s=zs(ei.s,Fr.s,e),r=zs(ei.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Jt;Jt.NAMES=Hh;var zf=0,Mn=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Mi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new B,Or=new mt,kf=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}};var Ys=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zs=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vf=0,tn=new le,Qa=new Se,ji=new B,Ze=new ri,Fs=new ri,Ee=new B,ce=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ze.min,Fs.min),Ze.expandByPoint(Ee),Ee.addVectors(Ze.max,Fs.max),Ze.expandByPoint(Ee)):(Ze.expandByPoint(Fs.min),Ze.expandByPoint(Fs.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ee.fromBufferAttribute(a,l),c&&(ji.fromBufferAttribute(t,l),Ee.add(ji)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let l=new B,h=new B,f=new B,p=new mt,m=new mt,g=new mt,_=new B,d=new B;function u(C,y,v){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,v),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(l),f.sub(l),m.sub(p),g.sub(p);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(A),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(A),a[C].add(_),a[y].add(_),a[v].add(_),c[C].add(d),c[y].add(d),c[v].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,y=S.length;C<y;++C){let v=S[C],A=v.start,P=v.count;for(let N=A,z=A+P;N<z;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new B,x=new B,E=new B,w=new B;function b(C){E.fromBufferAttribute(s,C),w.copy(E);let y=a[C];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),x.crossVectors(w,y);let A=x.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,A)}for(let C=0,y=S.length;C<y;++C){let v=S[C],A=v.start,P=v.count;for(let N=A,z=A+P;N<z;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),m=0,g=0;for(let _=0,d=c.length;_<d;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let u=0;u<h;u++)p[g++]=l[m++]}return new Ae(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],m=t(p,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new le,_i=new ls,Br=new Ti,zc=new B,zr=new B,kr=new B,Vr=new B,tl=new B,Gr=new B,kc=new B,Hr=new B,he=class extends Se{constructor(t=new ce,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(tl.fromBufferAttribute(f,t),o?Gr.addScaledVector(tl,h):Gr.addScaledVector(tl.sub(e),h))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Br.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Br,zc)===null||_i.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let d=p[g],u=o[d.materialIndex],S=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let x=S,E=M;x<E;x+=3){let w=a.getX(x),b=a.getX(x+1),C=a.getX(x+2);s=Wr(this,u,t,n,l,h,f,w,b,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,u=_;d<u;d+=3){let S=a.getX(d),M=a.getX(d+1),x=a.getX(d+2);s=Wr(this,o,t,n,l,h,f,S,M,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let d=p[g],u=o[d.materialIndex],S=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let x=S,E=M;x<E;x+=3){let w=x,b=x+1,C=x+2;s=Wr(this,u,t,n,l,h,f,w,b,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let d=g,u=_;d<u;d+=3){let S=d,M=d+1,x=d+2;s=Wr(this,o,t,n,l,h,f,S,M,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Gf(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Bn,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,zr),i.getVertexPosition(c,kr),i.getVertexPosition(l,Vr);let h=Gf(i,t,e,n,zr,kr,Vr,kc);if(h){let f=new B;Fn.getBarycoord(kc,zr,kr,Vr,f),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,f,new mt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,f,new mt)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new B,materialIndex:0};Fn.getNormal(zr,kr,Vr,p.normal),h.face=p,h.barycoord=f}return h}var He=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function g(_,d,u,S,M,x,E,w,b,C,y){let v=x/b,A=E/C,P=x/2,N=E/2,z=w/2,F=b+1,H=C+1,J=0,U=0,$=new B;for(let j=0;j<H;j++){let gt=j*A-N;for(let Dt=0;Dt<F;Dt++){let St=Dt*v-P;$[_]=St*S,$[d]=gt*M,$[u]=z,l.push($.x,$.y,$.z),$[_]=0,$[d]=0,$[u]=w>0?1:-1,h.push($.x,$.y,$.z),f.push(Dt/b),f.push(1-j/C),J+=1}}for(let j=0;j<C;j++)for(let gt=0;gt<b;gt++){let Dt=p+gt+F*j,St=p+gt+F*(j+1),kt=p+(gt+1)+F*(j+1),k=p+(gt+1)+F*j;c.push(Dt,St,k),c.push(St,kt,k),U+=6}a.addGroup(m,U,y),m+=U,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=Di(i[e]);for(let s in n)t[s]=n[s]}return t}function Hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Wh={clone:Di,merge:Le},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Js=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new B,Vc=new mt,Gc=new mt,Ie=class extends Js{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Gc),e.subVectors(Gc,Vc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ns*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qi=-90,ts=1,ho=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Qi,ts,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Qi,ts,t,e);r.layers=this.layers,this.add(r);let o=new Ie(Qi,ts,t,e);o.layers=this.layers,this.add(o);let a=new Ie(Qi,ts,t,e);a.layers=this.layers,this.add(a);let c=new Ie(Qi,ts,t,e);c.layers=this.layers,this.add(c);let l=new Ie(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$s=class extends Ge{constructor(t=[],e=Ii,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uo=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Wn});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=hn),new ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pe=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),u=this._getHandJoint(l,_);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var us=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var el=new B,Yf=new B,Zf=new Wt,Je=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=el.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Ti,Jf=new mt(.5,.5),Xr=new B,fs=class{constructor(t=new Je,e=new Je,n=new Je,s=new Je,r=new Je,o=new Je){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],m=r[7],g=r[8],_=r[9],d=r[10],u=r[11],S=r[12],M=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-o,m-h,u-g,E-S).normalize(),s[1].setComponents(l+o,m+h,u+g,E+S).normalize(),s[2].setComponents(l+a,m+f,u+_,E+M).normalize(),s[3].setComponents(l-a,m-f,u-_,E-M).normalize(),n)s[4].setComponents(c,p,d,x).normalize(),s[5].setComponents(l-c,m-p,u-d,E-x).normalize();else if(s[4].setComponents(l-c,m-p,u-d,E-x).normalize(),e===cn)s[5].setComponents(l+c,m+p,u+d,E+x).normalize();else if(e===Ws)s[5].setComponents(c,p,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);let e=Jf.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sn=class extends Mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fo=new B,po=new B,Hc=new le,Os=new ls,qr=new Ti,nl=new B,Wc=new B,mo=class extends Se{constructor(t=new ce,e=new Sn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fo.fromBufferAttribute(e,s-1),po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fo.distanceTo(po);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Hc.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Hc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=m,d=g-1;_<d;_+=l){let u=h.getX(_),S=h.getX(_+1),M=Yr(this,t,Os,c,u,S,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(m),u=Yr(this,t,Os,c,_,d,g-1);u&&e.push(u)}}else{let m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=m,d=g-1;_<d;_+=l){let u=Yr(this,t,Os,c,_,_+1,_);u&&e.push(u)}if(this.isLineLoop){let _=Yr(this,t,Os,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(fo.fromBufferAttribute(a,s),po.fromBufferAttribute(a,r),e.distanceSqToSegment(fo,po,nl,Wc)>n)return;nl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:Wc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xc=new B,qc=new B,wi=class extends mo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xc.fromBufferAttribute(e,s),qc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xc.distanceTo(qc);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ks=class extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends Ge{constructor(t,e,n=ui,s,r,o,a=en,c=en,l,h=ss,f=1){if(h!==ss&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new as(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qs=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var tr=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],m=[],g=0,_=[],d=n/2,u=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function S(){let x=new B,E=new B,w=0,b=(e-t)/n;for(let C=0;C<=r;C++){let y=[],v=C/r,A=v*(e-t)+t;for(let P=0;P<=s;P++){let N=P/s,z=N*c+a,F=Math.sin(z),H=Math.cos(z);E.x=A*F,E.y=-v*n+d,E.z=A*H,f.push(E.x,E.y,E.z),x.set(F,b,H).normalize(),p.push(x.x,x.y,x.z),m.push(N,1-v),y.push(g++)}_.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let v=_[y][C],A=_[y+1][C],P=_[y+1][C+1],N=_[y][C+1];(t>0||y!==0)&&(h.push(v,A,N),w+=3),(e>0||y!==r-1)&&(h.push(A,P,N),w+=3)}l.addGroup(u,w,0),u+=w}function M(x){let E=g,w=new mt,b=new B,C=0,y=x===!0?t:e,v=x===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,d*v,0),p.push(0,v,0),m.push(.5,.5),g++;let A=g;for(let P=0;P<=s;P++){let z=P/s*c+a,F=Math.cos(z),H=Math.sin(z);b.x=y*H,b.y=d*v,b.z=y*F,f.push(b.x,b.y,b.z),p.push(0,v,0),w.x=F*.5+.5,w.y=H*.5*v+.5,m.push(w.x,w.y),g++}for(let P=0;P<s;P++){let N=E+P,z=A+P;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),C+=3}l.addGroup(u,C,x===!0?1:2),u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ds=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new B,x=new B,E=new B;for(let w=0;w<e.length;w+=3)m(e[w+0],M),m(e[w+1],x),m(e[w+2],E),c(M,x,E,S)}function c(S,M,x,E){let w=E+1,b=[];for(let C=0;C<=w;C++){b[C]=[];let y=S.clone().lerp(x,C/w),v=M.clone().lerp(x,C/w),A=w-C;for(let P=0;P<=A;P++)P===0&&C===w?b[C][P]=y:b[C][P]=y.clone().lerp(v,P/A)}for(let C=0;C<w;C++)for(let y=0;y<2*(w-C)-1;y++){let v=Math.floor(y/2);y%2===0?(p(b[C][v+1]),p(b[C+1][v]),p(b[C][v])):(p(b[C][v+1]),p(b[C+1][v+1]),p(b[C+1][v]))}}function l(S){let M=new B;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(S),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let S=new B;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let x=d(S)/2/Math.PI+.5,E=u(S)/Math.PI+.5;o.push(x,1-E)}g(),f()}function f(){for(let S=0;S<o.length;S+=6){let M=o[S+0],x=o[S+2],E=o[S+4],w=Math.max(M,x,E),b=Math.min(M,x,E);w>.9&&b<.1&&(M<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function m(S,M){let x=S*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){let S=new B,M=new B,x=new B,E=new B,w=new mt,b=new mt,C=new mt;for(let y=0,v=0;y<r.length;y+=9,v+=6){S.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),w.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),E.copy(S).add(M).add(x).divideScalar(3);let A=d(E);_(w,v+0,S,A),_(b,v+2,M,A),_(C,v+4,x,A)}}function _(S,M,x,E){E<0&&S.x===1&&(o[M]=S.x-1),x.x===0&&x.z===0&&(o[M]=E/2/Math.PI+.5)}function d(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Zr=new B,Jr=new B,il=new B,$r=new Fn,er=class extends ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ns*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),p={},m=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:d,c:u}=$r;if(_.fromBufferAttribute(a,l[0]),d.fromBufferAttribute(a,l[1]),u.fromBufferAttribute(a,l[2]),$r.getNormal(il),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,f[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let M=(S+1)%3,x=f[S],E=f[M],w=$r[h[S]],b=$r[h[M]],C=`${x}_${E}`,y=`${E}_${x}`;y in p&&p[y]?(il.dot(p[y].normal)<=r&&(m.push(w.x,w.y,w.z),m.push(b.x,b.y,b.z)),p[y]=null):C in p||(p[C]={index0:l[S],index1:l[M],normal:il.clone()})}}for(let g in p)if(p[g]){let{index0:_,index1:d}=p[g];Zr.fromBufferAttribute(a,_),Jr.fromBufferAttribute(a,d),m.push(Zr.x,Zr.y,Zr.z),m.push(Jr.x,Jr.y,Jr.z)}this.setAttribute("position",new Zt(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},$e=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new le;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Yt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ps=class extends $e{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*h-m*f+this.aX,l=p*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends ps{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,m*=h,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kr=new B,sl=new Gl,rl=new Gl,ol=new Gl,Vn=class extends $e{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),l=Kr);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),sl.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,g,_,d),rl.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,g,_,d),ol.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),rl.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),ol.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return n.set(sl.calc(c),rl.calc(c),ol.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $f(i,t){let e=1-i;return e*e*t}function Kf(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function ks(i,t,e,n){return $f(i,t)+Kf(i,e)+jf(i,n)}function Qf(i,t){let e=1-i;return e*e*e*t}function td(i,t){let e=1-i;return 3*e*e*i*t}function ed(i,t){return 3*(1-i)*i*i*t}function nd(i,t){return i*i*i*t}function Vs(i,t,e,n,s){return Qf(i,t)+td(i,e)+ed(i,n)+nd(i,s)}var nr=class extends $e{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends $e{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vs(t,s.x,r.x,o.x,a.x),Vs(t,s.y,r.y,o.y,a.y),Vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ir=class extends $e{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ms=class extends $e{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends $e{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends $e{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y),ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends $e{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yc(a,c.x,l.x,h.x,f.x),Yc(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},yo=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:Vn,CubicBezierCurve:nr,CubicBezierCurve3:xo,EllipseCurve:ps,LineCurve:ir,LineCurve3:ms,QuadraticBezierCurve:sr,QuadraticBezierCurve3:rr,SplineCurve:or}),gs=class extends $e{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yo[s.type]().fromJSON(s))}return this}},Ei=class extends gs{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ir(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sr(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new nr(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new or(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ps(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends Ei{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ei().fromJSON(s))}return this}};function id(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ld(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let m=i[p],g=i[p+1];m<a&&(a=m),g<c&&(c=g),m>h&&(h=m),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return ar(r,o,e,a,c,l,0),o}function Xh(i,t,e,n,s){let r;if(s===yd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Zc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Zc(o/n|0,i[o],i[o+1],r);return r&&_s(r,r.next)&&(cr(r),r=r.next),r}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_s(e,e.next)||de(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?rd(i,n,s,r):sd(i)){t.push(c.i,i.i,l.i),cr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=od(Ai(i),t),ar(i,t,e,n,s,r,2)):o===2&&ad(i,t,e,n,s,r):ar(Ai(i),t,e,n,s,r,1);break}}}function sd(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),m=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=m&&Bs(s,a,r,c,o,l,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(de(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,p=o.y,m=Math.min(a,c,l),g=Math.min(h,f,p),_=Math.max(a,c,l),d=Math.max(h,f,p),u=dl(m,g,t,e,n),S=dl(_,d,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=u&&x&&x.z<=S;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&Bs(a,h,c,f,l,p,M.x,M.y)&&de(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=m&&x.x<=_&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Bs(a,h,c,f,l,p,x.x,x.y)&&de(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=u;){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&Bs(a,h,c,f,l,p,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=S;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Bs(a,h,c,f,l,p,x.x,x.y)&&de(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function od(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_s(n,s)&&Yh(n,e,e.next,s)&&lr(n,s)&&lr(s,n)&&(t.push(n.i,e.i,s.i),cr(e),cr(e.next),e=i=s),e=e.next}while(e!==i);return Ai(e)}function ad(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gd(o,a)){let c=Zh(o,a);o=Ai(o,o.next),c=Ai(c,c.next),ar(o,t,e,n,s,r,0),ar(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ld(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Xh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(md(l))}s.sort(cd);for(let r=0;r<s.length;r++)e=hd(s[r],e);return e}function cd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function hd(i,t){let e=ud(i,t);if(!e)return t;let n=Zh(e,i);return Ai(n,n.next),Ai(e,e.next)}function ud(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_s(i,e))return e;do{if(_s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);lr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&fd(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function fd(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function dd(i,t,e,n){let s=i;do s.z===0&&(s.z=dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pd(s)}function pd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function md(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Bs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qh(i,t,e,n,s,r,o,a)}function gd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_d(i,t)&&(lr(i,t)&&lr(t,i)&&xd(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||_s(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _s(i,t){return i.x===t.x&&i.y===t.y}function Yh(i,t,e,n){let s=Qr(de(i,t,e)),r=Qr(de(i,t,n)),o=Qr(de(e,n,i)),a=Qr(de(e,n,t));return!!(s!==r&&o!==a||s===0&&jr(i,e,t)||r===0&&jr(i,n,t)||o===0&&jr(e,i,n)||a===0&&jr(e,t,n))}function jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function _d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lr(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function xd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zh(i,t){let e=pl(i.i,i.x,i.y),n=pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zc(i,t,e,n){let s=pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ml=class{static triangulate(t,e,n=2){return id(t,e,n)}},vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jc(t),$c(n,t);let o=t.length;e.forEach(Jc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,$c(n,e[c]);let a=ml.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Jc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var oi=class i extends ce{constructor(t=new Gn([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:vd,M,x=!1,E,w,b,C;u&&(M=u.getSpacedPoints(h),x=!0,p=!1,E=u.computeFrenetFrames(h,!1),w=new B,b=new B,C=new B),p||(d=0,m=0,g=0,_=0);let y=a.extractPoints(l),v=y.shape,A=y.holes;if(!vi.isClockWise(v)){v=v.reverse();for(let ot=0,K=A.length;ot<K;ot++){let nt=A[ot];vi.isClockWise(nt)&&(A[ot]=nt.reverse())}}function N(ot){let nt=10000000000000001e-36,it=ot[0];for(let rt=1;rt<=ot.length;rt++){let tt=rt%ot.length,ht=ot[tt],at=ht.x-it.x,ut=ht.y-it.y,I=at*at+ut*ut,T=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(it.x),Math.abs(it.y)),G=nt*T*T;if(I<=G){ot.splice(tt,1),rt--;continue}it=ht}}N(v),A.forEach(N);let z=A.length,F=v;for(let ot=0;ot<z;ot++){let K=A[ot];v=v.concat(K)}function H(ot,K,nt){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(K,nt)}let J=v.length;function U(ot,K,nt){let it,rt,tt,ht=ot.x-K.x,at=ot.y-K.y,ut=nt.x-ot.x,I=nt.y-ot.y,T=ht*ht+at*at,G=ht*I-at*ut;if(Math.abs(G)>Number.EPSILON){let Y=Math.sqrt(T),st=Math.sqrt(ut*ut+I*I),Z=K.x-at/Y,Mt=K.y+ht/Y,pt=nt.x-I/st,Ct=nt.y+ut/st,It=((pt-Z)*I-(Ct-Mt)*ut)/(ht*I-at*ut);it=Z+ht*It-ot.x,rt=Mt+at*It-ot.y;let dt=it*it+rt*rt;if(dt<=2)return new mt(it,rt);tt=Math.sqrt(dt/2)}else{let Y=!1;ht>Number.EPSILON?ut>Number.EPSILON&&(Y=!0):ht<-Number.EPSILON?ut<-Number.EPSILON&&(Y=!0):Math.sign(at)===Math.sign(I)&&(Y=!0),Y?(it=-at,rt=ht,tt=Math.sqrt(T)):(it=ht,rt=at,tt=Math.sqrt(T/2))}return new mt(it/tt,rt/tt)}let $=[];for(let ot=0,K=F.length,nt=K-1,it=ot+1;ot<K;ot++,nt++,it++)nt===K&&(nt=0),it===K&&(it=0),$[ot]=U(F[ot],F[nt],F[it]);let j=[],gt,Dt=$.concat();for(let ot=0,K=z;ot<K;ot++){let nt=A[ot];gt=[];for(let it=0,rt=nt.length,tt=rt-1,ht=it+1;it<rt;it++,tt++,ht++)tt===rt&&(tt=0),ht===rt&&(ht=0),gt[it]=U(nt[it],nt[tt],nt[ht]);j.push(gt),Dt=Dt.concat(gt)}let St;if(d===0)St=vi.triangulateShape(F,A);else{let ot=[],K=[];for(let nt=0;nt<d;nt++){let it=nt/d,rt=m*Math.cos(it*Math.PI/2),tt=g*Math.sin(it*Math.PI/2)+_;for(let ht=0,at=F.length;ht<at;ht++){let ut=H(F[ht],$[ht],tt);ct(ut.x,ut.y,-rt),it===0&&ot.push(ut)}for(let ht=0,at=z;ht<at;ht++){let ut=A[ht];gt=j[ht];let I=[];for(let T=0,G=ut.length;T<G;T++){let Y=H(ut[T],gt[T],tt);ct(Y.x,Y.y,-rt),it===0&&I.push(Y)}it===0&&K.push(I)}}St=vi.triangulateShape(ot,K)}let kt=St.length,k=g+_;for(let ot=0;ot<J;ot++){let K=p?H(v[ot],Dt[ot],k):v[ot];x?(b.copy(E.normals[0]).multiplyScalar(K.x),w.copy(E.binormals[0]).multiplyScalar(K.y),C.copy(M[0]).add(b).add(w),ct(C.x,C.y,C.z)):ct(K.x,K.y,0)}for(let ot=1;ot<=h;ot++)for(let K=0;K<J;K++){let nt=p?H(v[K],Dt[K],k):v[K];x?(b.copy(E.normals[ot]).multiplyScalar(nt.x),w.copy(E.binormals[ot]).multiplyScalar(nt.y),C.copy(M[ot]).add(b).add(w),ct(C.x,C.y,C.z)):ct(nt.x,nt.y,f/h*ot)}for(let ot=d-1;ot>=0;ot--){let K=ot/d,nt=m*Math.cos(K*Math.PI/2),it=g*Math.sin(K*Math.PI/2)+_;for(let rt=0,tt=F.length;rt<tt;rt++){let ht=H(F[rt],$[rt],it);ct(ht.x,ht.y,f+nt)}for(let rt=0,tt=A.length;rt<tt;rt++){let ht=A[rt];gt=j[rt];for(let at=0,ut=ht.length;at<ut;at++){let I=H(ht[at],gt[at],it);x?ct(I.x,I.y+M[h-1].y,M[h-1].x+nt):ct(I.x,I.y,f+nt)}}}D(),O();function D(){let ot=s.length/3;if(p){let K=0,nt=J*K;for(let it=0;it<kt;it++){let rt=St[it];lt(rt[2]+nt,rt[1]+nt,rt[0]+nt)}K=h+d*2,nt=J*K;for(let it=0;it<kt;it++){let rt=St[it];lt(rt[0]+nt,rt[1]+nt,rt[2]+nt)}}else{for(let K=0;K<kt;K++){let nt=St[K];lt(nt[2],nt[1],nt[0])}for(let K=0;K<kt;K++){let nt=St[K];lt(nt[0]+J*h,nt[1]+J*h,nt[2]+J*h)}}n.addGroup(ot,s.length/3-ot,0)}function O(){let ot=s.length/3,K=0;X(F,K),K+=F.length;for(let nt=0,it=A.length;nt<it;nt++){let rt=A[nt];X(rt,K),K+=rt.length}n.addGroup(ot,s.length/3-ot,1)}function X(ot,K){let nt=ot.length;for(;--nt>=0;){let it=nt,rt=nt-1;rt<0&&(rt=ot.length-1);for(let tt=0,ht=h+d*2;tt<ht;tt++){let at=J*tt,ut=J*(tt+1),I=K+it+at,T=K+rt+at,G=K+rt+ut,Y=K+it+ut;Et(I,T,G,Y)}}}function ct(ot,K,nt){c.push(ot),c.push(K),c.push(nt)}function lt(ot,K,nt){bt(ot),bt(K),bt(nt);let it=s.length/3,rt=S.generateTopUV(n,s,it-3,it-2,it-1);L(rt[0]),L(rt[1]),L(rt[2])}function Et(ot,K,nt,it){bt(ot),bt(K),bt(it),bt(K),bt(nt),bt(it);let rt=s.length/3,tt=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);L(tt[0]),L(tt[1]),L(tt[3]),L(tt[1]),L(tt[2]),L(tt[3])}function bt(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function L(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Md(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yo[s.type]().fromJSON(s)),new i(n,t.options)}},vd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-f),new mt(p,1-g),new mt(_,1-u)]:[new mt(a,1-c),new mt(h,1-f),new mt(m,1-g),new mt(d,1-u)]}};function Md(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hr=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bn=class i extends ce{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new B,p=new mt,m=new B,g=new B,_=new B,d=0,u=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:d=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,m.x=u*1,m.y=-d,m.z=u*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:d=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,m.x=u*1,m.y=-d,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let S=0;S<=e;S++){let M=n+S*h*s,x=Math.sin(M),E=Math.cos(M);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*x,f.y=t[w].y,f.z=t[w].x*E,o.push(f.x,f.y,f.z),p.x=S/e,p.y=w/(t.length-1),a.push(p.x,p.y);let b=c[3*w+0]*x,C=c[3*w+1],y=c[3*w+0]*E;l.push(b,C,y)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){let x=M+S*t.length,E=x,w=x+t.length,b=x+t.length+1,C=x+1;r.push(E,w,C),r.push(b,C,w)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ve=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,m=[],g=[],_=[],d=[];for(let u=0;u<h;u++){let S=u*p-o;for(let M=0;M<l;M++){let x=M*f-r;g.push(x,-S,0),_.push(0,0,1),d.push(M/a),d.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){let M=S+l*u,x=S+l*(u+1),E=S+1+l*(u+1),w=S+1+l*u;m.push(M,x,w),m.push(x,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Tn=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new B,p=new B,m=[],g=[],_=[],d=[];for(let u=0;u<=n;u++){let S=[],M=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let w=E/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),d.push(w+x,1-M),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let M=h[u][S+1],x=h[u][S],E=h[u+1][S],w=h[u+1][S+1];(u!==0||o>0)&&m.push(M,x,w),(u!==n-1||c<Math.PI)&&m.push(x,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new B,f=new B,p=new B;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let _=g/s*r,d=m/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(_),f.y=(t+e*Math.cos(d))*Math.sin(_),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let _=(s+1)*m+g-1,d=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,S=(s+1)*m+g;o.push(_,d,S),o.push(d,u,S)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ai=class i extends ce{constructor(t=new rr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new mt,h=new B,f=[],p=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function _(){for(let M=0;M<e;M++)d(M);d(r===!1?e:0),S(),u()}function d(M){h=t.getPointAt(M/e,h);let x=o.normals[M],E=o.binormals[M];for(let w=0;w<=s;w++){let b=w/s*Math.PI*2,C=Math.sin(b),y=-Math.cos(b);c.x=y*x.x+C*E.x,c.y=y*x.y+C*E.y,c.z=y*x.z+C*E.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){let E=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),b=(s+1)*M+x,C=(s+1)*(M-1)+x;g.push(E,w,C),g.push(w,b,C)}}function S(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xs=class extends Mn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Be=class extends Mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vo=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},So=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cl:r=t,a=2*e-n;break;case hl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:o=t,c=2*n-e;break;case hl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,u=-p*d+2*p*_-p*g,S=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,M=(-1-m)*d+(1.5+m)*_+.5*g,x=m*d-m*_;for(let E=0;E!==a;++E)r[E]=u*o[h+E]+S*o[l+E]+M*o[c+E]+x*o[f+E];return r}},bo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},To=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Sd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,p=f-n,m=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[p+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=oo;var li=class extends Ke{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Gs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="color";var Eo=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="number";var Ao=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)kn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ur=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Ke{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Gs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="vector";var Ro=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jh=new Ro,Io=class{constructor(t){this.manager=t!==void 0?t:Jh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ys=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},al=new le,Kc=new B,jc=new B,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vs=class extends Js{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_l=class extends gl{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new _l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Po=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hl="\\[\\]\\.:\\/",bd=new RegExp("["+Hl+"]","g"),Wl="[^"+Hl+"]",Td="[^"+Hl.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",Wl),Ed=/(WCOD+)?/.source.replace("WCOD",Td),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Rd=new RegExp("^"+wd+Ed+Ad+Cd+"$"),Id=["material","materials","bones","map"],xl=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(t){let e=Rd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Id.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=xl;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var Qc=new le,dr=class{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(t,e=!0,n=[]){return yl(t,this,n,e),n.sort(th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yl(t[s],this,n,e);return n.sort(th),n}};function th(i,t){return i.distance-t.distance}function yl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yl(r[o],t,e,!0)}}function Xl(i,t,e,n){let s=Pd(n);switch(e){case Pl:return i*t;case Dl:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case Ll:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case _r:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case ga:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xa:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pd(i){switch(i){case dn:case Al:return{byteLength:1,components:1};case Ms:case Cl:case Ss:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case ui:case Go:case En:return{byteLength:4,components:1};case Rl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){let g=f[p],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,f[p]=_)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){let _=f[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Hd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:Jd,begin_vertex:$d,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:xp,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Tp,fog_fragment:wp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:Tm,skinbase_vertex:wm,skinning_pars_vertex:Em,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Hm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:_0,sprite_frag:x0},wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},An={basic:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Le([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Le([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Le([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Le([wt.points,wt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Le([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Le([wt.common,wt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Le([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Le([wt.sprite,wt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Le([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Le([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};An.physical={uniforms:Le([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Sa={r:0,b:0,g:0},Ui=new un,y0=new le;function v0(i,t,e,n,s,r,o){let a=new Jt(0),c=r===!0?0:1,l,h,f=null,p=0,m=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1,E=g(M);E===null?u(a,c):E&&E.isColor&&(u(E,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(M,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===mr)?(h===void 0&&(h=new he(new He(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Di(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(x.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(Ui)),h.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ee,(f!==E||p!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,p=E.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new he(new ve(2,2),new fn({name:"BackgroundMaterial",uniforms:Di(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(E.colorSpace)!==ee,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||p!==E.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,p=E.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,x){M.getRGB(Sa,Vl(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,u(a,c)},render:_,addToRenderList:d,dispose:S}}function M0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(v,A,P,N,z){let F=!1,H=f(N,P,A);r!==H&&(r=H,l(r.object)),F=m(v,N,P,z),F&&g(v,N,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(v,A,P,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,A,P){let N=P.wireframe===!0,z=n[v.id];z===void 0&&(z={},n[v.id]=z);let F=z[A.id];F===void 0&&(F={},z[A.id]=F);let H=F[N];return H===void 0&&(H=p(c()),F[N]=H),H}function p(v){let A=[],P=[],N=[];for(let z=0;z<e;z++)A[z]=0,P[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:N,object:v,attributes:{},index:null}}function m(v,A,P,N){let z=r.attributes,F=A.attributes,H=0,J=P.getAttributes();for(let U in J)if(J[U].location>=0){let j=z[U],gt=F[U];if(gt===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),j===void 0||j.attribute!==gt||gt&&j.data!==gt.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(v,A,P,N){let z={},F=A.attributes,H=0,J=P.getAttributes();for(let U in J)if(J[U].location>=0){let j=F[U];j===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let gt={};gt.attribute=j,j&&j.data&&(gt.data=j.data),z[U]=gt,H++}r.attributes=z,r.attributesNum=H,r.index=N}function _(){let v=r.newAttributes;for(let A=0,P=v.length;A<P;A++)v[A]=0}function d(v){u(v,0)}function u(v,A){let P=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;P[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),z[v]!==A&&(i.vertexAttribDivisor(v,A),z[v]=A)}function S(){let v=r.newAttributes,A=r.enabledAttributes;for(let P=0,N=A.length;P<N;P++)A[P]!==v[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function M(v,A,P,N,z,F,H){H===!0?i.vertexAttribIPointer(v,A,P,z,F):i.vertexAttribPointer(v,A,P,N,z,F)}function x(v,A,P,N){_();let z=N.attributes,F=P.getAttributes(),H=A.defaultAttributeValues;for(let J in F){let U=F[J];if(U.location>=0){let $=z[J];if($===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){let j=$.normalized,gt=$.itemSize,Dt=t.get($);if(Dt===void 0)continue;let St=Dt.buffer,kt=Dt.type,k=Dt.bytesPerElement,D=kt===i.INT||kt===i.UNSIGNED_INT||$.gpuType===Go;if($.isInterleavedBufferAttribute){let O=$.data,X=O.stride,ct=$.offset;if(O.isInstancedInterleavedBuffer){for(let lt=0;lt<U.locationSize;lt++)u(U.location+lt,O.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let lt=0;lt<U.locationSize;lt++)d(U.location+lt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let lt=0;lt<U.locationSize;lt++)M(U.location+lt,gt/U.locationSize,kt,j,X*k,(ct+gt/U.locationSize*lt)*k,D)}else{if($.isInstancedBufferAttribute){for(let O=0;O<U.locationSize;O++)u(U.location+O,$.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let O=0;O<U.locationSize;O++)d(U.location+O);i.bindBuffer(i.ARRAY_BUFFER,St);for(let O=0;O<U.locationSize;O++)M(U.location+O,gt/U.locationSize,kt,j,gt*k,gt/U.locationSize*O*k,D)}}else if(H!==void 0){let j=H[J];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(U.location,j);break;case 3:i.vertexAttrib3fv(U.location,j);break;case 4:i.vertexAttrib4fv(U.location,j);break;default:i.vertexAttrib1fv(U.location,j)}}}}S()}function E(){C();for(let v in n){let A=n[v];for(let P in A){let N=A[P];for(let z in N)h(N[z].object),delete N[z];delete A[P]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let P in A){let N=A[P];for(let z in N)h(N[z].object),delete N[z];delete A[P]}delete n[v.id]}function b(v){for(let A in n){let P=n[A];if(P[v.id]===void 0)continue;let N=P[v.id];for(let z in N)h(N[z].object),delete N[z];delete P[v.id]}}function C(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:d,disableUnusedAttributes:S}}function S0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];e.update(m,n,1)}function c(l,h,f,p){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==rn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==dn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==En&&!C)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function T0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Je,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):l();else{let S=r?0:n,M=S*4,x=u.clippingState||null;c.value=x,x=h(g,p,M,m);for(let E=0;E!==M;++E)x[E]=e[E];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,m,g){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=c.value,g!==!0||d===null){let u=m+_*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<u)&&(d=new Float32Array(u));for(let M=0,x=m;M!==_;++M,x+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function w0(i){let t=new WeakMap;function e(o,a){return a===zo?o.mapping=Ii:a===ko&&(o.mapping=Pi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zo||a===ko)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Es=4,$h=[.125,.215,.35,.446,.526,.582],Oi=20,ql=new vs,Kh=new Jt,Yl=null,Zl=0,Jl=0,$l=!1,Fi=(1+Math.sqrt(5))/2,ws=1/Fi,jh=[new B(-Fi,ws,0),new B(Fi,ws,0),new B(-ws,0,Fi),new B(ws,0,Fi),new B(0,Fi,-ws),new B(0,Fi,ws),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],E0=new B,wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=E0}=r;Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yl,Zl,Jl),this._renderer.xr.enabled=$l,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ss,format:rn,colorSpace:bi,depthBuffer:!1},s=Qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,n,s,r){let c=new Ie(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(Kh),f.toneMapping=Xn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new nn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),d=new he(new He,_),u=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,u=!0):(_.color.copy(Kh),u=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;ba(s,x*E,M>2?E:0,E,E),f.setRenderTarget(s),u&&f.render(d,c),f.render(t,c)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ba(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jh[(s-r-1)%jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new he(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Oi-1),_=r/g,d=isFinite(r)?1+Math.floor(h*_):Oi;d>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Oi}`);let u=[],S=0;for(let b=0;b<Oi;++b){let C=b/_,y=Math.exp(-C*C/2);u.push(y),b===0?S+=y:b<d&&(S+=2*y)}for(let b=0;b<u.length;b++)u[b]=u[b]/S;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let x=this._sizeLods[s],E=3*x*(s>M-Es?s-M+Es:0),w=4*(this._cubeSize-x);ba(e,E,w,3*x,2*x),c.setRenderTarget(e),c.render(f,ql)}};function A0(i){let t=[],e=[],n=[],s=i,r=i-Es+1+$h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Es?c=$h[o-i+Es-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,_=3,d=2,u=1,S=new Float32Array(_*g*m),M=new Float32Array(d*g*m),x=new Float32Array(u*g*m);for(let w=0;w<m;w++){let b=w%3*2/3-1,C=w>2?0:-1,y=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];S.set(y,_*g*w),M.set(p,d*g*w);let v=[w,w,w,w,w,w];x.set(v,u*g*w)}let E=new ce;E.setAttribute("position",new Ae(S,_)),E.setAttribute("uv",new Ae(M,d)),E.setAttribute("faceIndex",new Ae(x,u)),t.push(E),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qh(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){let n=new Float32Array(Oi),s=new B(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function tu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function eu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===zo||c===ko,h=c===Ii||c===Pi;if(l||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new wa(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new wa(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function l(f){let p=[],m=f.index,g=f.attributes.position,_=0;if(m!==null){let S=m.array;_=m.version;for(let M=0,x=S.length;M<x;M+=3){let E=S[M+0],w=S[M+1],b=S[M+2];p.push(E,w,w,b,b,E)}}else if(g!==void 0){let S=g.array;_=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let E=M+0,w=M+1,b=M+2;p.push(E,w,w,b,b,E)}}else return;let d=new(kl(p)?Zs:Ys)(p,1);d.version=_;let u=r.get(f);u&&t.remove(u),r.set(f,d)}function h(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function L0(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function l(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*o,g),e.update(m,n,g))}function h(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let d=0;for(let u=0;u<g;u++)d+=m[u];e.update(d,n,1)}function f(p,m,g,_){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)l(p[u]/o,m[u],_[u]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,g);let u=0;for(let S=0;S<g;S++)u+=m[S]*_[S];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function D0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let y=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*f),b=new qs(w,x,E,f);b.type=En,b.needsUpdate=!0;let C=M*4;for(let v=0;v<f;v++){let A=d[v],P=u[v],N=S[v],z=x*E*4*v;for(let F=0;F<A.count;F++){let H=F*C;m===!0&&(s.fromBufferAttribute(A,F),w[z+H+0]=s.x,w[z+H+1]=s.y,w[z+H+2]=s.z,w[z+H+3]=0),g===!0&&(s.fromBufferAttribute(P,F),w[z+H+4]=s.x,w[z+H+5]=s.y,w[z+H+6]=s.z,w[z+H+7]=0),_===!0&&(s.fromBufferAttribute(N,F),w[z+H+8]=s.x,w[z+H+9]=s.y,w[z+H+10]=s.z,w[z+H+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:b,size:new mt(x,E)},n.set(a,p),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function N0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var vu=new Ge,nu=new js(1,1),Mu=new qs,Su=new co,bu=new $s,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;au.set(n),i.uniformMatrix2fv(this.addr,!1,au),Te(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Te(e,n)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;ru.set(n),i.uniformMatrix4fv(this.addr,!1,ru),Te(e,n)}}function H0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nu.compareFunction=Fl,r=nu):r=vu,e.setTexture2D(t||r,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Su,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bu,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mu,s)}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lg(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vu,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Su,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bu,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mu,r[o])}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return vg}}var jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function lu(i,t){i.seq.push(t),i.map[t.id]=t}function Sg(i,t,e){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lu(e,l===void 0?new jl(a,i,t):new Ql(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new tc(a),lu(e,f)),e=f}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Sg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bg=37297,Tg=0;function wg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hu=new Wt;function Eg(i){Kt._getMatrix(hu,Kt.workingColorSpace,i);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(t),a)}else return r}function Ag(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cg(i,t){let e;switch(t){case bh:e="Linear";break;case Th:e="Reinhard";break;case wh:e="Cineon";break;case Eh:e="ACESFilmic";break;case Ch:e="AgX";break;case Rh:e="Neutral";break;case Ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new B;function Rg(){Kt.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mr(i){return i!==""}function fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(Dg,Ng)}var Ug=new Map;function Ng(i,t){let e=qt[t];if(e===void 0){let n=Ug.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(i){return i.replace(Fg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Pi:t="ENVMAP_TYPE_CUBE";break;case mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Pi&&(t="ENVMAP_MODE_REFRACTION"),t}function Vg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mh:t="ENVMAP_BLENDING_MIX";break;case Sh:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Bg(e),l=zg(e),h=kg(e),f=Vg(e),p=Gg(e),m=Ig(e),g=Pg(r),_=s.createProgram(),d,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),u.length>0&&(u+=`
`)):(d=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),u=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=ec(o),o=fu(o,e),o=du(o,e),a=ec(a),a=fu(a,e),a=du(a,e),o=pu(o),a=pu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=S+d+o,x=S+u+a,E=cu(s,s.VERTEX_SHADER,M),w=cu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(w)||"",F=P.trim(),H=N.trim(),J=z.trim(),U=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let j=uu(s,E,"vertex"),gt=uu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+j+`
`+gt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||J==="")&&($=!1);$&&(A.diagnostics={runnable:U,programLog:F,vertexShader:{log:H,prefix:d},fragmentShader:{log:J,prefix:u}})}s.deleteShader(E),s.deleteShader(w),C=new As(s,_),y=Lg(s,_)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,bg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var Wg=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ic(t),e.set(t,n)),n}},ic=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};function Xg(i,t,e,n,s,r,o){let a=new cs,c=new nc,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,v,A,P,N){let z=P.fog,F=N.geometry,H=y.isMeshStandardMaterial?P.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),U=J&&J.mapping===mr?J.image.height:null,$=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,gt=j!==void 0?j.length:0,Dt=0;F.morphAttributes.position!==void 0&&(Dt=1),F.morphAttributes.normal!==void 0&&(Dt=2),F.morphAttributes.color!==void 0&&(Dt=3);let St,kt,k,D;if($){let te=An[$];St=te.vertexShader,kt=te.fragmentShader}else St=y.vertexShader,kt=y.fragmentShader,c.update(y),k=c.getVertexShaderID(y),D=c.getFragmentShaderID(y);let O=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),ct=N.isInstancedMesh===!0,lt=N.isBatchedMesh===!0,Et=!!y.map,bt=!!y.matcap,L=!!J,ot=!!y.aoMap,K=!!y.lightMap,nt=!!y.bumpMap,it=!!y.normalMap,rt=!!y.displacementMap,tt=!!y.emissiveMap,ht=!!y.metalnessMap,at=!!y.roughnessMap,ut=y.anisotropy>0,I=y.clearcoat>0,T=y.dispersion>0,G=y.iridescence>0,Y=y.sheen>0,st=y.transmission>0,Z=ut&&!!y.anisotropyMap,Mt=I&&!!y.clearcoatMap,pt=I&&!!y.clearcoatNormalMap,Ct=I&&!!y.clearcoatRoughnessMap,It=G&&!!y.iridescenceMap,dt=G&&!!y.iridescenceThicknessMap,Tt=Y&&!!y.sheenColorMap,Ot=Y&&!!y.sheenRoughnessMap,Nt=!!y.specularMap,At=!!y.specularColorMap,Xt=!!y.specularIntensityMap,V=st&&!!y.transmissionMap,yt=st&&!!y.thicknessMap,vt=!!y.gradientMap,Lt=!!y.alphaMap,_t=y.alphaTest>0,ft=!!y.alphaHash,Ft=!!y.extensions,Ht=Xn;y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let se={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:St,fragmentShader:kt,defines:y.defines,customVertexShaderID:k,customFragmentShaderID:D,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:lt,batchingColor:lt&&N._colorsTexture!==null,instancing:ct,instancingColor:ct&&N.instanceColor!==null,instancingMorph:ct&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:bt,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:U,aoMap:ot,lightMap:K,bumpMap:nt,normalMap:it,displacementMap:p&&rt,emissiveMap:tt,normalMapObjectSpace:it&&y.normalMapType===Dh,normalMapTangentSpace:it&&y.normalMapType===Nl,metalnessMap:ht,roughnessMap:at,anisotropy:ut,anisotropyMap:Z,clearcoat:I,clearcoatMap:Mt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ct,dispersion:T,iridescence:G,iridescenceMap:It,iridescenceThicknessMap:dt,sheen:Y,sheenColorMap:Tt,sheenRoughnessMap:Ot,specularMap:Nt,specularColorMap:At,specularIntensityMap:Xt,transmission:st,transmissionMap:V,thicknessMap:yt,gradientMap:vt,opaque:y.transparent===!1&&y.blending===Mi&&y.alphaToCoverage===!1,alphaMap:Lt,alphaTest:_t,alphaHash:ft,combine:y.combine,mapUv:Et&&_(y.map.channel),aoMapUv:ot&&_(y.aoMap.channel),lightMapUv:K&&_(y.lightMap.channel),bumpMapUv:nt&&_(y.bumpMap.channel),normalMapUv:it&&_(y.normalMap.channel),displacementMapUv:rt&&_(y.displacementMap.channel),emissiveMapUv:tt&&_(y.emissiveMap.channel),metalnessMapUv:ht&&_(y.metalnessMap.channel),roughnessMapUv:at&&_(y.roughnessMap.channel),anisotropyMapUv:Z&&_(y.anisotropyMap.channel),clearcoatMapUv:Mt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(y.sheenRoughnessMap.channel),specularMapUv:Nt&&_(y.specularMap.channel),specularColorMapUv:At&&_(y.specularColorMap.channel),specularIntensityMapUv:Xt&&_(y.specularIntensityMap.channel),transmissionMapUv:V&&_(y.transmissionMap.channel),thicknessMapUv:yt&&_(y.thicknessMap.channel),alphaMapUv:Lt&&_(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(it||ut),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Et||Lt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===ee,decodeVideoTextureEmissive:tt&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function u(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(S(v,y),M(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function S(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let v=g[y.type],A;if(v){let P=An[v];A=Wh.clone(P.uniforms)}else A=y.uniforms;return A}function E(y,v){let A;for(let P=0,N=h.length;P<N;P++){let z=h[P];if(z.cacheKey===v){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Hg(i,v,y,r),h.push(A)),A}function w(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function b(y){c.remove(y)}function C(){c.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:C}}function qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,m,g,_,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=d),t++,u}function a(f,p,m,g,_,d){let u=o(f,p,m,g,_,d);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(f,p,m,g,_,d){let u=o(f,p,m,g,_,d);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,p){e.length>1&&e.sort(f||Yg),n.length>1&&n.sort(p||gu),s.length>1&&s.sort(p||gu)}function h(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _u,i.set(n,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kg=0;function jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qg(i){let t=new Jg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new le,o=new le;function a(l){let h=0,f=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,_=0,d=0,u=0,S=0,M=0,x=0,E=0,w=0,b=0;l.sort(jg);for(let y=0,v=l.length;y<v;y++){let A=l[y],P=A.color,N=A.intensity,z=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*N,f+=P.g*N,p+=P.b*N;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],N);b++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,U=e.get(A);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=A.shadow.matrix,S++}n.directional[m]=H,m++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(P).multiplyScalar(N),H.distance=z,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[_]=H;let J=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,J.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=F,x++}_++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(P).multiplyScalar(N),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[d]=H,d++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let J=A.shadow,U=e.get(A);U.shadowIntensity=J.intensity,U.shadowBias=J.bias,U.shadowNormalBias=J.normalBias,U.shadowRadius=J.radius,U.shadowMapSize=J.mapSize,U.shadowCameraNear=J.camera.near,U.shadowCameraFar=J.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=H,g++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(N),H.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[u]=H,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==d||C.hemiLength!==u||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=d,C.hemiLength=u,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=b,n.version=Kg++)}function c(l,h){let f=0,p=0,m=0,g=0,_=0,d=h.matrixWorldInverse;for(let u=0,S=l.length;u<S;u++){let M=l[u];if(M.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),f++}else if(M.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),m++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(d),_++}}}return{setup:a,setupView:c,state:n}}function xu(i){let t=new Qg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xu(i),t.set(s,[a])):r>=o.length?(a=new xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(i,t,e){let n=new fs,s=new mt,r=new mt,o=new me,a=new vo({depthPacking:Lh}),c=new Mo,l={},h=e.maxTextureSize,f={[Bn]:ze,[ze]:Bn,[sn]:sn},p=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let u=this.type;this.render=function(w,b,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Wn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=u!==wn&&this.type===wn,z=u===wn&&this.type!==wn;for(let F=0,H=w.length;F<H;F++){let J=w[F],U=J.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();if(s.multiply($),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,U.mapSize.y=r.y)),U.map===null||N===!0||z===!0){let gt=this.type!==wn?{minFilter:en,magFilter:en}:{};U.map!==null&&U.map.dispose(),U.map=new vn(s.x,s.y,gt),U.map.texture.name=J.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let j=U.getViewportCount();for(let gt=0;gt<j;gt++){let Dt=U.getViewport(gt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),P.viewport(o),U.updateMatrices(J,gt),n=U.getFrustum(),x(b,C,U.camera,J,this.type)}U.isPointLightShadow!==!0&&this.type===wn&&S(U,C),U.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(y,v,A)};function S(w,b){let C=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,C,p,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,C,m,_,null)}function M(w,b,C,y){let v=null,A=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)v=A;else if(v=C.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=v.uuid,N=b.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let F=z[N];F===void 0&&(F=v.clone(),z[N]=F,b.addEventListener("dispose",E)),v=F}if(v.visible=b.visible,v.wireframe=b.wireframe,y===wn?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:f[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=i.properties.get(v);P.light=C}return v}function x(w,b,C,y,v){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let N=t.update(w),z=w.material;if(Array.isArray(z)){let F=N.groups;for(let H=0,J=F.length;H<J;H++){let U=F[H],$=z[U.materialIndex];if($&&$.visible){let j=M(w,$,y,v);w.onBeforeShadow(i,w,b,C,N,j,U),i.renderBufferDirect(C,null,N,j,w,U),w.onAfterShadow(i,w,b,C,N,j,U)}}}else if(z.visible){let F=M(w,z,y,v);w.onBeforeShadow(i,w,b,C,N,F,null),i.renderBufferDirect(C,null,N,F,w,null),w.onAfterShadow(i,w,b,C,N,F,null)}}let P=w.children;for(let N=0,z=P.length;N<z;N++)x(P[N],b,C,y,v)}function E(w){w.target.removeEventListener("dispose",E);for(let C in l){let y=l[C],v=w.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var s_={[Lo]:Do,[Uo]:Oo,[No]:Bo,[Si]:Fo,[Do]:Lo,[Oo]:Uo,[Bo]:No,[Fo]:Si};function r_(i,t){function e(){let V=!1,yt=new me,vt=null,Lt=new me(0,0,0,0);return{setMask:function(_t){vt!==_t&&!V&&(i.colorMask(_t,_t,_t,_t),vt=_t)},setLocked:function(_t){V=_t},setClear:function(_t,ft,Ft,Ht,se){se===!0&&(_t*=Ht,ft*=Ht,Ft*=Ht),yt.set(_t,ft,Ft,Ht),Lt.equals(yt)===!1&&(i.clearColor(_t,ft,Ft,Ht),Lt.copy(yt))},reset:function(){V=!1,vt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,yt=!1,vt=null,Lt=null,_t=null;return{setReversed:function(ft){if(yt!==ft){let Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),yt=ft;let Ht=_t;_t=null,this.setClear(Ht)}},getReversed:function(){return yt},setTest:function(ft){ft?O(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(ft){vt!==ft&&!V&&(i.depthMask(ft),vt=ft)},setFunc:function(ft){if(yt&&(ft=s_[ft]),Lt!==ft){switch(ft){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=ft}},setLocked:function(ft){V=ft},setClear:function(ft){_t!==ft&&(yt&&(ft=1-ft),i.clearDepth(ft),_t=ft)},reset:function(){V=!1,vt=null,Lt=null,_t=null,yt=!1}}}function s(){let V=!1,yt=null,vt=null,Lt=null,_t=null,ft=null,Ft=null,Ht=null,se=null;return{setTest:function(te){V||(te?O(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!V&&(i.stencilMask(te),yt=te)},setFunc:function(te,In,yn){(vt!==te||Lt!==In||_t!==yn)&&(i.stencilFunc(te,In,yn),vt=te,Lt=In,_t=yn)},setOp:function(te,In,yn){(ft!==te||Ft!==In||Ht!==yn)&&(i.stencilOp(te,In,yn),ft=te,Ft=In,Ht=yn)},setLocked:function(te){V=te},setClear:function(te){se!==te&&(i.clearStencil(te),se=te)},reset:function(){V=!1,yt=null,vt=null,Lt=null,_t=null,ft=null,Ft=null,Ht=null,se=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,m=[],g=null,_=!1,d=null,u=null,S=null,M=null,x=null,E=null,w=null,b=new Jt(0,0,0),C=0,y=!1,v=null,A=null,P=null,N=null,z=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=J>=2);let $=null,j={},gt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),St=new me().fromArray(gt),kt=new me().fromArray(Dt);function k(V,yt,vt,Lt){let _t=new Uint8Array(4),ft=i.createTexture();i.bindTexture(V,ft),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<vt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(yt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return ft}let D={};D[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(Si),nt(!1),it(vl),O(i.CULL_FACE),ot(Wn);function O(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function X(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function ct(V,yt){return f[V]!==yt?(i.bindFramebuffer(V,yt),f[V]=yt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=yt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function lt(V,yt){let vt=m,Lt=!1;if(V){vt=p.get(yt),vt===void 0&&(vt=[],p.set(yt,vt));let _t=V.textures;if(vt.length!==_t.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ft=_t.length;ft<Ft;ft++)vt[ft]=i.COLOR_ATTACHMENT0+ft;vt.length=_t.length,Lt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(vt)}function Et(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let bt={[si]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};bt[oh]=i.MIN,bt[ah]=i.MAX;let L={[lh]:i.ZERO,[ch]:i.ONE,[hh]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[dh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(V,yt,vt,Lt,_t,ft,Ft,Ht,se,te){if(V===Wn){_===!0&&(X(i.BLEND),_=!1);return}if(_===!1&&(O(i.BLEND),_=!0),V!==ih){if(V!==d||te!==y){if((u!==si||x!==si)&&(i.blendEquation(i.FUNC_ADD),u=si,x=si),te)switch(V){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,M=null,E=null,w=null,b.set(0,0,0),C=0,d=V,y=te}return}_t=_t||yt,ft=ft||vt,Ft=Ft||Lt,(yt!==u||_t!==x)&&(i.blendEquationSeparate(bt[yt],bt[_t]),u=yt,x=_t),(vt!==S||Lt!==M||ft!==E||Ft!==w)&&(i.blendFuncSeparate(L[vt],L[Lt],L[ft],L[Ft]),S=vt,M=Lt,E=ft,w=Ft),(Ht.equals(b)===!1||se!==C)&&(i.blendColor(Ht.r,Ht.g,Ht.b,se),b.copy(Ht),C=se),d=V,y=!1}function K(V,yt){V.side===sn?X(i.CULL_FACE):O(i.CULL_FACE);let vt=V.side===ze;yt&&(vt=!vt),nt(vt),V.blending===Mi&&V.transparent===!1?ot(Wn):ot(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function it(V){V!==eh?(O(i.CULL_FACE),V!==A&&(V===vl?i.cullFace(i.BACK):V===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),A=V}function rt(V){V!==P&&(H&&i.lineWidth(V),P=V)}function tt(V,yt,vt){V?(O(i.POLYGON_OFFSET_FILL),(N!==yt||z!==vt)&&(i.polygonOffset(yt,vt),N=yt,z=vt)):X(i.POLYGON_OFFSET_FILL)}function ht(V){V?O(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function at(V){V===void 0&&(V=i.TEXTURE0+F-1),$!==V&&(i.activeTexture(V),$=V)}function ut(V,yt,vt){vt===void 0&&($===null?vt=i.TEXTURE0+F-1:vt=$);let Lt=j[vt];Lt===void 0&&(Lt={type:void 0,texture:void 0},j[vt]=Lt),(Lt.type!==V||Lt.texture!==yt)&&($!==vt&&(i.activeTexture(vt),$=vt),i.bindTexture(V,yt||D[V]),Lt.type=V,Lt.texture=yt)}function I(){let V=j[$];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(V){St.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),St.copy(V))}function Ot(V){kt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),kt.copy(V))}function Nt(V,yt){let vt=l.get(yt);vt===void 0&&(vt=new WeakMap,l.set(yt,vt));let Lt=vt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(yt,V.name),vt.set(V,Lt))}function At(V,yt){let Lt=l.get(yt).get(V);c.get(yt)!==Lt&&(i.uniformBlockBinding(yt,Lt,V.__bindingPointIndex),c.set(yt,Lt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,j={},f={},p=new WeakMap,m=[],g=null,_=!1,d=null,u=null,S=null,M=null,x=null,E=null,w=null,b=new Jt(0,0,0),C=0,y=!1,v=null,A=null,P=null,N=null,z=null,St.set(0,0,i.canvas.width,i.canvas.height),kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:X,bindFramebuffer:ct,drawBuffers:lt,useProgram:Et,setBlending:ot,setMaterial:K,setFlipSided:nt,setCullFace:it,setLineWidth:rt,setPolygonOffset:tt,setScissorTest:ht,activeTexture:at,bindTexture:ut,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:It,texImage3D:dt,updateUBOMapping:Nt,uniformBlockBinding:At,texStorage2D:pt,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:st,compressedTexSubImage2D:Z,compressedTexSubImage3D:Mt,scissor:Tt,viewport:Ot,reset:Xt}}function o_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Xs("canvas")}function _(I,T,G){let Y=1,st=ut(I);if((st.width>G||st.height>G)&&(Y=G/Math.max(st.width,st.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(Y*st.width),Mt=Math.floor(Y*st.height);f===void 0&&(f=g(Z,Mt));let pt=T?g(Z,Mt):f;return pt.width=Z,pt.height=Mt,pt.getContext("2d").drawImage(I,0,0,Z,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Z+"x"+Mt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function d(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,G,Y,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=T;if(T===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),T===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){let Mt=st?Hs:Kt.getTransfer(Y);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Mt===ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(I,T){let G;return I?T===null||T===ui||T===bs?G=i.DEPTH24_STENCIL8:T===En?G=i.DEPTH32F_STENCIL8:T===Ms&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ui||T===bs?G=i.DEPTH_COMPONENT24:T===En?G=i.DEPTH_COMPONENT32F:T===Ms&&(G=i.DEPTH_COMPONENT16),G}function E(I,T){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function b(I){let T=I.target;T.removeEventListener("dispose",b),v(T)}function C(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,Y=p.get(G);if(Y){let st=Y[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(I),Object.keys(Y).length===0&&p.delete(G)}n.remove(I)}function y(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,Y=p.get(G);delete Y[T.__cacheKey],o.memory.textures--}function v(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let st=0;st<T.__webglFramebuffer[Y].length;st++)i.deleteFramebuffer(T.__webglFramebuffer[Y][st]);else i.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[Y]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=I.textures;for(let Y=0,st=G.length;Y<st;Y++){let Z=n.get(G[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[Y])}n.remove(I)}let A=0;function P(){A=0}function N(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function F(I,T){let G=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function H(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){D(G,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function J(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){D(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function U(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){O(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let $={[so]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},j={[en]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},gt={[Uh]:i.NEVER,[kh]:i.ALWAYS,[Nh]:i.LESS,[Fl]:i.LEQUAL,[Fh]:i.EQUAL,[zh]:i.GEQUAL,[Oh]:i.GREATER,[Bh]:i.NOTEQUAL};function Dt(I,T){if(T.type===En&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===hn||T.magFilter===Vo||T.magFilter===gr||T.magFilter===hi||T.minFilter===hn||T.minFilter===Vo||T.minFilter===gr||T.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==gr&&T.minFilter!==hi||T.type===En&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let Y=T.source,st=p.get(Y);st===void 0&&(st={},p.set(Y,st));let Z=z(T);if(Z!==I.__cacheKey){st[Z]===void 0&&(st[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[Z].usedTimes++;let Mt=st[I.__cacheKey];Mt!==void 0&&(st[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&y(T)),I.__cacheKey=Z,I.__webglTexture=st[Z].texture}return G}function kt(I,T,G){return Math.floor(Math.floor(I/G)/T)}function k(I,T,G,Y){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,Y,T.data);else{Z.sort((dt,Tt)=>dt.start-Tt.start);let Mt=0;for(let dt=1;dt<Z.length;dt++){let Tt=Z[Mt],Ot=Z[dt],Nt=Tt.start+Tt.count,At=kt(Ot.start,T.width,4),Xt=kt(Tt.start,T.width,4);Ot.start<=Nt+1&&At===Xt&&kt(Ot.start+Ot.count-1,T.width,4)===At?Tt.count=Math.max(Tt.count,Ot.start+Ot.count-Tt.start):(++Mt,Z[Mt]=Ot)}Z.length=Mt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let dt=0,Tt=Z.length;dt<Tt;dt++){let Ot=Z[dt],Nt=Math.floor(Ot.start/4),At=Math.ceil(Ot.count/4),Xt=Nt%T.width,V=Math.floor(Nt/T.width),yt=At,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Xt,V,yt,vt,G,Y,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function D(I,T,G){let Y=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=i.TEXTURE_3D);let st=St(I,T),Z=T.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+G);let Mt=n.get(Z);if(Z.version!==Mt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let pt=Kt.getPrimaries(Kt.workingColorSpace),Ct=T.colorSpace===qn?null:Kt.getPrimaries(T.colorSpace),It=T.colorSpace===qn||pt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let dt=_(T.image,!1,s.maxTextureSize);dt=at(T,dt);let Tt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),Nt=M(T.internalFormat,Tt,Ot,T.colorSpace,T.isVideoTexture);Dt(Y,T);let At,Xt=T.mipmaps,V=T.isVideoTexture!==!0,yt=Mt.__version===void 0||st===!0,vt=Z.dataReady,Lt=E(T,dt);if(T.isDepthTexture)Nt=x(T.format===Ts,T.type),yt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Nt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,Tt,Ot,null));else if(T.isDataTexture)if(Xt.length>0){V&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,Xt[0].width,Xt[0].height);for(let _t=0,ft=Xt.length;_t<ft;_t++)At=Xt[_t],V?vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,Ot,At.data):e.texImage2D(i.TEXTURE_2D,_t,Nt,At.width,At.height,0,Tt,Ot,At.data);T.generateMipmaps=!1}else V?(yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,dt.width,dt.height),vt&&k(T,dt,Tt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,Tt,Ot,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Nt,Xt[0].width,Xt[0].height,dt.depth);for(let _t=0,ft=Xt.length;_t<ft;_t++)if(At=Xt[_t],T.format!==rn)if(Tt!==null)if(V){if(vt)if(T.layerUpdates.size>0){let Ft=Xl(At.width,At.height,T.format,T.type);for(let Ht of T.layerUpdates){let se=At.data.subarray(Ht*Ft/At.data.BYTES_PER_ELEMENT,(Ht+1)*Ft/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ht,At.width,At.height,1,Tt,se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,dt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Nt,At.width,At.height,dt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,dt.depth,Tt,Ot,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Nt,At.width,At.height,dt.depth,0,Tt,Ot,At.data)}else{V&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,Xt[0].width,Xt[0].height);for(let _t=0,ft=Xt.length;_t<ft;_t++)At=Xt[_t],T.format!==rn?Tt!==null?V?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Nt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At.width,At.height,Tt,Ot,At.data):e.texImage2D(i.TEXTURE_2D,_t,Nt,At.width,At.height,0,Tt,Ot,At.data)}else if(T.isDataArrayTexture)if(V){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Nt,dt.width,dt.height,dt.depth),vt)if(T.layerUpdates.size>0){let _t=Xl(dt.width,dt.height,T.format,T.type);for(let ft of T.layerUpdates){let Ft=dt.data.subarray(ft*_t/dt.data.BYTES_PER_ELEMENT,(ft+1)*_t/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,dt.width,dt.height,1,Tt,Ot,Ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Ot,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,dt.width,dt.height,dt.depth,0,Tt,Ot,dt.data);else if(T.isData3DTexture)V?(yt&&e.texStorage3D(i.TEXTURE_3D,Lt,Nt,dt.width,dt.height,dt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Ot,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,dt.width,dt.height,dt.depth,0,Tt,Ot,dt.data);else if(T.isFramebufferTexture){if(yt)if(V)e.texStorage2D(i.TEXTURE_2D,Lt,Nt,dt.width,dt.height);else{let _t=dt.width,ft=dt.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Nt,_t,ft,0,Tt,Ot,null),_t>>=1,ft>>=1}}else if(Xt.length>0){if(V&&yt){let _t=ut(Xt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Nt,_t.width,_t.height)}for(let _t=0,ft=Xt.length;_t<ft;_t++)At=Xt[_t],V?vt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt,Ot,At):e.texImage2D(i.TEXTURE_2D,_t,Nt,Tt,Ot,At);T.generateMipmaps=!1}else if(V){if(yt){let _t=ut(dt);e.texStorage2D(i.TEXTURE_2D,Lt,Nt,_t.width,_t.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ot,dt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Tt,Ot,dt);d(T)&&u(Y),Mt.__version=Z.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function O(I,T,G){if(T.image.length!==6)return;let Y=St(I,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Z=n.get(st);if(st.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+G);let Mt=Kt.getPrimaries(Kt.workingColorSpace),pt=T.colorSpace===qn?null:Kt.getPrimaries(T.colorSpace),Ct=T.colorSpace===qn||Mt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,Tt=[];for(let ft=0;ft<6;ft++)!It&&!dt?Tt[ft]=_(T.image[ft],!0,s.maxCubemapSize):Tt[ft]=dt?T.image[ft].image:T.image[ft],Tt[ft]=at(T,Tt[ft]);let Ot=Tt[0],Nt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Xt=M(T.internalFormat,Nt,At,T.colorSpace),V=T.isVideoTexture!==!0,yt=Z.__version===void 0||Y===!0,vt=st.dataReady,Lt=E(T,Ot);Dt(i.TEXTURE_CUBE_MAP,T);let _t;if(It){V&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Xt,Ot.width,Ot.height);for(let ft=0;ft<6;ft++){_t=Tt[ft].mipmaps;for(let Ft=0;Ft<_t.length;Ft++){let Ht=_t[Ft];T.format!==rn?Nt!==null?V?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft,0,0,Ht.width,Ht.height,Nt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft,0,0,Ht.width,Ht.height,Nt,At,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft,Xt,Ht.width,Ht.height,0,Nt,At,Ht.data)}}}else{if(_t=T.mipmaps,V&&yt){_t.length>0&&Lt++;let ft=ut(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Xt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(dt){V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Tt[ft].width,Tt[ft].height,Nt,At,Tt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Xt,Tt[ft].width,Tt[ft].height,0,Nt,At,Tt[ft].data);for(let Ft=0;Ft<_t.length;Ft++){let se=_t[Ft].image[ft].image;V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft+1,0,0,se.width,se.height,Nt,At,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft+1,Xt,se.width,se.height,0,Nt,At,se.data)}}else{V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Nt,At,Tt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Xt,Nt,At,Tt[ft]);for(let Ft=0;Ft<_t.length;Ft++){let Ht=_t[Ft];V?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft+1,0,0,Nt,At,Ht.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ft+1,Xt,Nt,At,Ht.image[ft])}}}d(T)&&u(i.TEXTURE_CUBE_MAP),Z.__version=st.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function X(I,T,G,Y,st,Z){let Mt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Ct=M(G.internalFormat,Mt,pt,G.colorSpace),It=n.get(T),dt=n.get(G);if(dt.__renderTarget=T,!It.__hasExternalTextures){let Tt=Math.max(1,T.width>>Z),Ot=Math.max(1,T.height>>Z);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Z,Ct,Tt,Ot,T.depth,0,Mt,pt,null):e.texImage2D(st,Z,Ct,Tt,Ot,0,Mt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,st,dt.__webglTexture,0,rt(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,st,dt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Y=T.depthTexture,st=Y&&Y.isDepthTexture?Y.type:null,Z=x(T.stencilBuffer,st),Mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=rt(T);tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Z,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,I)}else{let Y=T.textures;for(let st=0;st<Y.length;st++){let Z=Y[st],Mt=r.convert(Z.format,Z.colorSpace),pt=r.convert(Z.type),Ct=M(Z.internalFormat,Mt,pt,Z.colorSpace),It=rt(T);G&&tt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Ct,T.width,T.height):tt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let st=Y.__webglTexture,Z=rt(T);if(T.depthTexture.format===ss)tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(T.depthTexture.format===Ts)tt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Et(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",st)};Y.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=Y}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?lt(T.__webglFramebuffer[0],I):lt(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[Y],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Z)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(I,T,G){let Y=n.get(I);T!==void 0&&X(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Et(I)}function L(I){let T=I.texture,G=n.get(I),Y=n.get(T);I.addEventListener("dispose",b);let st=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=T.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)G.__webglFramebuffer[pt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let pt=0,Ct=st.length;pt<Ct;pt++){let It=n.get(st[pt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&tt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){let Ct=st[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let It=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),Tt=M(Ct.internalFormat,It,dt,Ct.colorSpace,I.isXRRenderTarget===!0),Ot=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ct=0;Ct<T.mipmaps.length;Ct++)X(G.__webglFramebuffer[pt][Ct],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct);else X(G.__webglFramebuffer[pt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);d(T)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let pt=0,Ct=st.length;pt<Ct;pt++){let It=st[pt],dt=n.get(It),Tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,dt.__webglTexture),Dt(Tt,It),X(G.__webglFramebuffer,I,It,i.COLOR_ATTACHMENT0+pt,Tt,0),d(It)&&u(Tt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Y.__webglTexture),Dt(pt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ct=0;Ct<T.mipmaps.length;Ct++)X(G.__webglFramebuffer[Ct],I,T,i.COLOR_ATTACHMENT0,pt,Ct);else X(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,pt,0);d(T)&&u(pt),e.unbindTexture()}I.depthBuffer&&Et(I)}function ot(I){let T=I.textures;for(let G=0,Y=T.length;G<Y;G++){let st=T[G];if(d(st)){let Z=S(I),Mt=n.get(st).__webglTexture;e.bindTexture(Z,Mt),u(Z),e.unbindTexture()}}}let K=[],nt=[];function it(I){if(I.samples>0){if(tt(I)===!1){let T=I.textures,G=I.width,Y=I.height,st=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(I),pt=T.length>1;if(pt)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let Ct=I.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);let dt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,G,Y,0,0,G,Y,st,i.NEAREST),c===!0&&(K.length=0,nt.length=0,K.push(i.COLOR_ATTACHMENT0+It),I.depthBuffer&&I.resolveDepthBuffer===!1&&(K.push(Z),nt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);let dt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function tt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function at(I,T){let G=I.colorSpace,Y=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==bi&&G!==qn&&(Kt.getTransfer(G)===ee?(Y!==rn||st!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=U,this.rebindTextures=bt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=X,this.useMultisampledRTT=tt}function a_(i,t){function e(n,s=qn){let r,o=Kt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return i.BYTE;if(n===Cl)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===rn)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===_r||n===xr||n===yr||n===vr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===_a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===ya||n===va||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,m=null,g=null,_=typeof XRWebGLBinding<"u",d=new sc,u={},S=e.getContextAttributes(),M=null,x=null,E=[],w=[],b=new mt,C=null,y=new Ie;y.viewport=new me;let v=new Ie;v.viewport=new me;let A=[y,v],P=new Po,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let O=E[D];return O===void 0&&(O=new hs,E[D]=O),O.getTargetRaySpace()},this.getControllerGrip=function(D){let O=E[D];return O===void 0&&(O=new hs,E[D]=O),O.getGripSpace()},this.getHand=function(D){let O=E[D];return O===void 0&&(O=new hs,E[D]=O),O.getHandSpace()};function F(D){let O=w.indexOf(D.inputSource);if(O===-1)return;let X=E[O];X!==void 0&&(X.update(D.inputSource,D.frame,l||o),X.dispatchEvent({type:D.type,data:D.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let D=0;D<E.length;D++){let O=w[D];O!==null&&(w[D]=null,E[D].disconnect(O))}N=null,z=null,d.reset();for(let D in u)delete u[D];t.setRenderTarget(M),m=null,p=null,f=null,s=null,x=null,k.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ct=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=S.stencil?Ts:ss,ct=S.stencil?bs:ui);let Et={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new vn(p.textureWidth,p.textureHeight,{format:rn,type:dn,depthTexture:new js(p.textureWidth,p.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let X={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new vn(m.framebufferWidth,m.framebufferHeight,{format:rn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(D){for(let O=0;O<D.removed.length;O++){let X=D.removed[O],ct=w.indexOf(X);ct>=0&&(w[ct]=null,E[ct].disconnect(X))}for(let O=0;O<D.added.length;O++){let X=D.added[O],ct=w.indexOf(X);if(ct===-1){for(let Et=0;Et<E.length;Et++)if(Et>=w.length){w.push(X),ct=Et;break}else if(w[Et]===null){w[Et]=X,ct=Et;break}if(ct===-1)break}let lt=E[ct];lt&&lt.connect(X)}}let U=new B,$=new B;function j(D,O,X){U.setFromMatrixPosition(O.matrixWorld),$.setFromMatrixPosition(X.matrixWorld);let ct=U.distanceTo($),lt=O.projectionMatrix.elements,Et=X.projectionMatrix.elements,bt=lt[14]/(lt[10]-1),L=lt[14]/(lt[10]+1),ot=(lt[9]+1)/lt[5],K=(lt[9]-1)/lt[5],nt=(lt[8]-1)/lt[0],it=(Et[8]+1)/Et[0],rt=bt*nt,tt=bt*it,ht=ct/(-nt+it),at=ht*-nt;if(O.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(at),D.translateZ(ht),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),lt[10]===-1)D.projectionMatrix.copy(O.projectionMatrix),D.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let ut=bt+ht,I=L+ht,T=rt-at,G=tt+(ct-at),Y=ot*L/I*ut,st=K*L/I*ut;D.projectionMatrix.makePerspective(T,G,Y,st,ut,I),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function gt(D,O){O===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(O.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let O=D.near,X=D.far;d.texture!==null&&(d.depthNear>0&&(O=d.depthNear),d.depthFar>0&&(X=d.depthFar)),P.near=v.near=y.near=O,P.far=v.far=y.far=X,(N!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,z=P.far),P.layers.mask=D.layers.mask|6,y.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let ct=D.parent,lt=P.cameras;gt(P,ct);for(let Et=0;Et<lt.length;Et++)gt(lt[Et],ct);lt.length===2?j(P,y,v):P.projectionMatrix.copy(y.projectionMatrix),Dt(D,P,ct)};function Dt(D,O,X){X===null?D.matrix.copy(O.matrixWorld):(D.matrix.copy(X.matrixWorld),D.matrix.invert(),D.matrix.multiply(O.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(O.projectionMatrix),D.projectionMatrixInverse.copy(O.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=rs*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(D){c=D,p!==null&&(p.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(D){return u[D]};let St=null;function kt(D,O){if(h=O.getViewerPose(l||o),g=O,h!==null){let X=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let ct=!1;X.length!==P.cameras.length&&(P.cameras.length=0,ct=!0);for(let L=0;L<X.length;L++){let ot=X[L],K=null;if(m!==null)K=m.getViewport(ot);else{let it=f.getViewSubImage(p,ot);K=it.viewport,L===0&&(t.setRenderTargetTextures(x,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(x))}let nt=A[L];nt===void 0&&(nt=new Ie,nt.layers.enable(L),nt.viewport=new me,A[L]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(K.x,K.y,K.width,K.height),L===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ct===!0&&P.cameras.push(nt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let L=f.getDepthInformation(X[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<X.length;L++){let ot=X[L].camera;if(ot){let K=u[ot];K||(K=new Qs,u[ot]=K);let nt=f.getCameraImage(ot);K.sourceTexture=nt}}}}for(let X=0;X<E.length;X++){let ct=w[X],lt=E[X];ct!==null&&lt!==void 0&&lt.update(ct,O,l||o)}St&&St(D,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let k=new yu;k.setAnimationLoop(kt),this.setAnimationLoop=function(D){St=D},this.dispose=function(){}}},Ni=new un,h_=new le;function u_(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Vl(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,S,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&m(d,u,x)):u.isMeshMatcapMaterial?(r(d,u),g(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),_(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?c(d,u,S,M):u.isSpriteMaterial?l(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===ze&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===ze&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let S=t.get(u),M=S.envMap,x=S.envMapRotation;M&&(d.envMap.value=M,Ni.copy(x),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),d.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Ni)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function c(d,u,S,M){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*S,d.scale.value=M*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function l(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function m(d,u,S){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ze&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,u){u.matcap&&(d.matcap.value=u.matcap)}function _(d,u){let S=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",d));let E=M.program;n.updateUBOMapping(S,E);let w=t.render.frame;r[S.id]!==w&&(p(S),r[S.id]=w)}function h(S){let M=f();S.__bindingPointIndex=M;let x=i.createBuffer(),E=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let M=s[S.id],x=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,b=x.length;w<b;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,v=C.length;y<v;y++){let A=C[y];if(m(A,w,y,E)===!0){let P=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],z=0;for(let F=0;F<N.length;F++){let H=N[F],J=_(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+z,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,M,x,E){let w=S.value,b=M+"_"+x;if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:E[b]=w.clone(),!0;{let C=E[b];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[b]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){let M=S.uniforms,x=0,E=16;for(let b=0,C=M.length;b<C;b++){let y=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,A=y.length;v<A;v++){let P=y[v],N=Array.isArray(P.value)?P.value:[P.value];for(let z=0,F=N.length;z<F;z++){let H=N[z],J=_(H),U=x%E,$=U%J.boundary,j=U+$;x+=$,j!==0&&E-j<J.storage&&(x+=E-j),P.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=J.storage}}}let w=x%E;return w>0&&(x+=E-w),S.__size=x,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function d(S){let M=S.target;M.removeEventListener("dispose",d);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Sr=class{constructor(t={}){let{canvas:e=Vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),_=new Int32Array(4),d=null,u=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Oe;let w=0,b=0,C=null,y=-1,v=null,A=new me,P=new me,N=null,z=new Jt(0),F=0,H=e.width,J=e.height,U=1,$=null,j=null,gt=new me(0,0,H,J),Dt=new me(0,0,H,J),St=!1,kt=new fs,k=!1,D=!1,O=new le,X=new B,ct=new me,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function bt(){return C===null?U:1}let L=n;function ot(R,W){return e.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let W="webgl2";if(L=ot(W,R),L===null)throw ot(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,nt,it,rt,tt,ht,at,ut,I,T,G,Y,st,Z,Mt,pt,Ct,It,dt,Tt,Ot,Nt,At,Xt;function V(){K=new I0(L),K.init(),Nt=new a_(L,K),nt=new b0(L,K,t,Nt),it=new r_(L,K),nt.reversedDepthBuffer&&p&&it.buffers.depth.setReversed(!0),rt=new D0(L),tt=new qg,ht=new o_(L,K,it,tt,nt,Nt,rt),at=new w0(x),ut=new R0(x),I=new zd(L),At=new M0(L,I),T=new P0(L,I,rt,At),G=new N0(L,T,I,rt),dt=new U0(L,nt,ht),pt=new T0(tt),Y=new Xg(x,at,ut,K,nt,At,pt),st=new u_(x,tt),Z=new Zg,Mt=new t_(K),It=new v0(x,at,ut,it,G,m,c),Ct=new i_(x,G,nt),Xt=new f_(L,rt,nt,it),Tt=new S0(L,K,rt),Ot=new L0(L,K,rt),rt.programs=Y.programs,x.capabilities=nt,x.extensions=K,x.properties=tt,x.renderLists=Z,x.shadowMap=Ct,x.state=it,x.info=rt}V();let yt=new rc(x,L);this.xr=yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(H,J,!1))},this.getSize=function(R){return R.set(H,J)},this.setSize=function(R,W,Q=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,J=W,e.width=Math.floor(R*U),e.height=Math.floor(W*U),Q===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(H*U,J*U).floor()},this.setDrawingBufferSize=function(R,W,Q){H=R,J=W,U=Q,e.width=Math.floor(R*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,W,Q,et){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,W,Q,et),it.viewport(A.copy(gt).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(Dt)},this.setScissor=function(R,W,Q,et){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,W,Q,et),it.scissor(P.copy(Dt).multiplyScalar(U).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){it.setScissorTest(St=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Q=!0){let et=0;if(R){let q=!1;if(C!==null){let xt=C.texture.format;q=xt===Yo||xt===qo||xt===Xo}if(q){let xt=C.texture.type,Rt=xt===dn||xt===ui||xt===Ms||xt===bs||xt===Ho||xt===Wo,Ut=It.getClearColor(),Pt=It.getClearAlpha(),Vt=Ut.r,Gt=Ut.g,Bt=Ut.b;Rt?(g[0]=Vt,g[1]=Gt,g[2]=Bt,g[3]=Pt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Vt,_[1]=Gt,_[2]=Bt,_[3]=Pt,L.clearBufferiv(L.COLOR,0,_))}else et|=L.COLOR_BUFFER_BIT}W&&(et|=L.DEPTH_BUFFER_BIT),Q&&(et|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),It.dispose(),Z.dispose(),Mt.dispose(),tt.dispose(),at.dispose(),ut.dispose(),G.dispose(),At.dispose(),Xt.dispose(),Y.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",yn),yt.removeEventListener("sessionend",xc),di.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=rt.autoReset,W=Ct.enabled,Q=Ct.autoUpdate,et=Ct.needsUpdate,q=Ct.type;V(),rt.autoReset=R,Ct.enabled=W,Ct.autoUpdate=Q,Ct.needsUpdate=et,Ct.type=q}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){let W=R.target;W.removeEventListener("dispose",ft),Ft(W)}function Ft(R){Ht(R),tt.remove(R)}function Ht(R){let W=tt.get(R).programs;W!==void 0&&(W.forEach(function(Q){Y.releaseProgram(Q)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Q,et,q,xt){W===null&&(W=lt);let Rt=q.isMesh&&q.matrixWorld.determinant()<0,Ut=af(R,W,Q,et,q);it.setMaterial(et,Rt);let Pt=Q.index,Vt=1;if(et.wireframe===!0){if(Pt=T.getWireframeAttribute(Q),Pt===void 0)return;Vt=2}let Gt=Q.drawRange,Bt=Q.attributes.position,$t=Gt.start*Vt,ne=(Gt.start+Gt.count)*Vt;xt!==null&&($t=Math.max($t,xt.start*Vt),ne=Math.min(ne,(xt.start+xt.count)*Vt)),Pt!==null?($t=Math.max($t,0),ne=Math.min(ne,Pt.count)):Bt!=null&&($t=Math.max($t,0),ne=Math.min(ne,Bt.count));let xe=ne-$t;if(xe<0||xe===1/0)return;At.setup(q,et,Ut,Q,Pt);let oe,ie=Tt;if(Pt!==null&&(oe=I.get(Pt),ie=Ot,ie.setIndex(oe)),q.isMesh)et.wireframe===!0?(it.setLineWidth(et.wireframeLinewidth*bt()),ie.setMode(L.LINES)):ie.setMode(L.TRIANGLES);else if(q.isLine){let zt=et.linewidth;zt===void 0&&(zt=1),it.setLineWidth(zt*bt()),q.isLineSegments?ie.setMode(L.LINES):q.isLineLoop?ie.setMode(L.LINE_LOOP):ie.setMode(L.LINE_STRIP)}else q.isPoints?ie.setMode(L.POINTS):q.isSprite&&ie.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let zt=q._multiDrawStarts,ue=q._multiDrawCounts,Qt=q._multiDrawCount,Xe=Pt?I.get(Pt).bytesPerElement:1,Vi=tt.get(et).currentProgram.getUniforms();for(let qe=0;qe<Qt;qe++)Vi.setValue(L,"_gl_DrawID",qe),ie.render(zt[qe]/Xe,ue[qe])}else if(q.isInstancedMesh)ie.renderInstances($t,xe,q.count);else if(Q.isInstancedBufferGeometry){let zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ue=Math.min(Q.instanceCount,zt);ie.renderInstances($t,xe,ue)}else ie.render($t,xe)};function se(R,W,Q){R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,Cr(R,W,Q),R.side=Bn,R.needsUpdate=!0,Cr(R,W,Q),R.side=sn):Cr(R,W,Q)}this.compile=function(R,W,Q=null){Q===null&&(Q=R),u=Mt.get(Q),u.init(W),M.push(u),Q.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),R!==Q&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let et=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let Ut=xt[Rt];se(Ut,Q,q),et.add(Ut)}else se(xt,Q,q),et.add(xt)}),u=M.pop(),et},this.compileAsync=function(R,W,Q=null){let et=this.compile(R,W,Q);return new Promise(q=>{function xt(){if(et.forEach(function(Rt){tt.get(Rt).currentProgram.isReady()&&et.delete(Rt)}),et.size===0){q(R);return}setTimeout(xt,10)}K.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let te=null;function In(R){te&&te(R)}function yn(){di.stop()}function xc(){di.start()}let di=new yu;di.setAnimationLoop(In),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(R){te=R,yt.setAnimationLoop(R),R===null?di.stop():di.start()},yt.addEventListener("sessionstart",yn),yt.addEventListener("sessionend",xc),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(W),W=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,C),u=Mt.get(R,M.length),u.init(W),M.push(u),O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),kt.setFromProjectionMatrix(O,cn,W.reversedDepth),D=this.localClippingEnabled,k=pt.init(this.clippingPlanes,D),d=Z.get(R,S.length),d.init(),S.push(d),yt.enabled===!0&&yt.isPresenting===!0){let xt=x.xr.getDepthSensingMesh();xt!==null&&Da(xt,W,-1/0,x.sortObjects)}Da(R,W,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort($,j),Et=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Et&&It.addToRenderList(d,R),this.info.render.frame++,k===!0&&pt.beginShadows();let Q=u.state.shadowsArray;Ct.render(Q,R,W),k===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=d.opaque,q=d.transmissive;if(u.setupLights(),W.isArrayCamera){let xt=W.cameras;if(q.length>0)for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){let Pt=xt[Rt];vc(et,q,R,Pt)}Et&&It.render(R);for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){let Pt=xt[Rt];yc(d,R,Pt,Pt.viewport)}}else q.length>0&&vc(et,q,R,W),Et&&It.render(R),yc(d,R,W);C!==null&&b===0&&(ht.updateMultisampleRenderTarget(C),ht.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,W),At.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],k===!0&&pt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function Da(R,W,Q,et){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||kt.intersectsSprite(R)){et&&ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(O);let Rt=G.update(R),Ut=R.material;Ut.visible&&d.push(R,Rt,Ut,Q,ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||kt.intersectsObject(R))){let Rt=G.update(R),Ut=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ct.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ct.copy(Rt.boundingSphere.center)),ct.applyMatrix4(R.matrixWorld).applyMatrix4(O)),Array.isArray(Ut)){let Pt=Rt.groups;for(let Vt=0,Gt=Pt.length;Vt<Gt;Vt++){let Bt=Pt[Vt],$t=Ut[Bt.materialIndex];$t&&$t.visible&&d.push(R,Rt,$t,Q,ct.z,Bt)}}else Ut.visible&&d.push(R,Rt,Ut,Q,ct.z,null)}}let xt=R.children;for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++)Da(xt[Rt],W,Q,et)}function yc(R,W,Q,et){let q=R.opaque,xt=R.transmissive,Rt=R.transparent;u.setupLightsView(Q),k===!0&&pt.setGlobalState(x.clippingPlanes,Q),et&&it.viewport(A.copy(et)),q.length>0&&Ar(q,W,Q),xt.length>0&&Ar(xt,W,Q),Rt.length>0&&Ar(Rt,W,Q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function vc(R,W,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[et.id]===void 0&&(u.state.transmissionRenderTarget[et.id]=new vn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ss:dn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let xt=u.state.transmissionRenderTarget[et.id],Rt=et.viewport||A;xt.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);let Ut=x.getRenderTarget(),Pt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(xt),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Et&&It.render(Q);let Gt=x.toneMapping;x.toneMapping=Xn;let Bt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),u.setupLightsView(et),k===!0&&pt.setGlobalState(x.clippingPlanes,et),Ar(R,Q,et),ht.updateMultisampleRenderTarget(xt),ht.updateRenderTargetMipmap(xt),K.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ne=0,xe=W.length;ne<xe;ne++){let oe=W[ne],ie=oe.object,zt=oe.geometry,ue=oe.material,Qt=oe.group;if(ue.side===sn&&ie.layers.test(et.layers)){let Xe=ue.side;ue.side=ze,ue.needsUpdate=!0,Mc(ie,Q,et,zt,ue,Qt),ue.side=Xe,ue.needsUpdate=!0,$t=!0}}$t===!0&&(ht.updateMultisampleRenderTarget(xt),ht.updateRenderTargetMipmap(xt))}x.setRenderTarget(Ut,Pt,Vt),x.setClearColor(z,F),Bt!==void 0&&(et.viewport=Bt),x.toneMapping=Gt}function Ar(R,W,Q){let et=W.isScene===!0?W.overrideMaterial:null;for(let q=0,xt=R.length;q<xt;q++){let Rt=R[q],Ut=Rt.object,Pt=Rt.geometry,Vt=Rt.group,Gt=Rt.material;Gt.allowOverride===!0&&et!==null&&(Gt=et),Ut.layers.test(Q.layers)&&Mc(Ut,W,Q,Pt,Gt,Vt)}}function Mc(R,W,Q,et,q,xt){R.onBeforeRender(x,W,Q,et,q,xt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(x,W,Q,et,R,xt),q.transparent===!0&&q.side===sn&&q.forceSinglePass===!1?(q.side=ze,q.needsUpdate=!0,x.renderBufferDirect(Q,W,et,q,R,xt),q.side=Bn,q.needsUpdate=!0,x.renderBufferDirect(Q,W,et,q,R,xt),q.side=sn):x.renderBufferDirect(Q,W,et,q,R,xt),R.onAfterRender(x,W,Q,et,q,xt)}function Cr(R,W,Q){W.isScene!==!0&&(W=lt);let et=tt.get(R),q=u.state.lights,xt=u.state.shadowsArray,Rt=q.state.version,Ut=Y.getParameters(R,q.state,xt,W,Q),Pt=Y.getProgramCacheKey(Ut),Vt=et.programs;et.environment=R.isMeshStandardMaterial?W.environment:null,et.fog=W.fog,et.envMap=(R.isMeshStandardMaterial?ut:at).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",ft),Vt=new Map,et.programs=Vt);let Gt=Vt.get(Pt);if(Gt!==void 0){if(et.currentProgram===Gt&&et.lightsStateVersion===Rt)return bc(R,Ut),Gt}else Ut.uniforms=Y.getUniforms(R),R.onBeforeCompile(Ut,x),Gt=Y.acquireProgram(Ut,Pt),Vt.set(Pt,Gt),et.uniforms=Ut.uniforms;let Bt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),bc(R,Ut),et.needsLights=cf(R),et.lightsStateVersion=Rt,et.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.directionalShadowMap.value=q.state.directionalShadowMap,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotShadowMap.value=q.state.spotShadowMap,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMap.value=q.state.pointShadowMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Gt,et.uniformsList=null,Gt}function Sc(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=As.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function bc(R,W){let Q=tt.get(R);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function af(R,W,Q,et,q){W.isScene!==!0&&(W=lt),ht.resetTextureUnits();let xt=W.fog,Rt=et.isMeshStandardMaterial?W.environment:null,Ut=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bi,Pt=(et.isMeshStandardMaterial?ut:at).get(et.envMap||Rt),Vt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Gt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Bt=!!Q.morphAttributes.position,$t=!!Q.morphAttributes.normal,ne=!!Q.morphAttributes.color,xe=Xn;et.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=x.toneMapping);let oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ie=oe!==void 0?oe.length:0,zt=tt.get(et),ue=u.state.lights;if(k===!0&&(D===!0||R!==v)){let Ne=R===v&&et.id===y;pt.setState(et,R,Ne)}let Qt=!1;et.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ue.state.version||zt.outputColorSpace!==Ut||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Pt||et.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==pt.numPlanes||zt.numIntersection!==pt.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Gt||zt.morphTargets!==Bt||zt.morphNormals!==$t||zt.morphColors!==ne||zt.toneMapping!==xe||zt.morphTargetsCount!==ie)&&(Qt=!0):(Qt=!0,zt.__version=et.version);let Xe=zt.currentProgram;Qt===!0&&(Xe=Cr(et,W,q));let Vi=!1,qe=!1,Ls=!1,fe=Xe.getUniforms(),je=zt.uniforms;if(it.useProgram(Xe.program)&&(Vi=!0,qe=!0,Ls=!0),et.id!==y&&(y=et.id,qe=!0),Vi||v!==R){it.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),fe.setValue(L,"projectionMatrix",R.projectionMatrix),fe.setValue(L,"viewMatrix",R.matrixWorldInverse);let Ve=fe.map.cameraPosition;Ve!==void 0&&Ve.setValue(L,X.setFromMatrixPosition(R.matrixWorld)),nt.logarithmicDepthBuffer&&fe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&fe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,qe=!0,Ls=!0)}if(q.isSkinnedMesh){fe.setOptional(L,q,"bindMatrix"),fe.setOptional(L,q,"bindMatrixInverse");let Ne=q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),fe.setValue(L,"boneTexture",Ne.boneTexture,ht))}q.isBatchedMesh&&(fe.setOptional(L,q,"batchingTexture"),fe.setValue(L,"batchingTexture",q._matricesTexture,ht),fe.setOptional(L,q,"batchingIdTexture"),fe.setValue(L,"batchingIdTexture",q._indirectTexture,ht),fe.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&fe.setValue(L,"batchingColorTexture",q._colorsTexture,ht));let Qe=Q.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&dt.update(q,Q,Xe),(qe||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,fe.setValue(L,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(je.envMap.value=Pt,je.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&W.environment!==null&&(je.envMapIntensity.value=W.environmentIntensity),qe&&(fe.setValue(L,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&lf(je,Ls),xt&&et.fog===!0&&st.refreshFogUniforms(je,xt),st.refreshMaterialUniforms(je,et,U,J,u.state.transmissionRenderTarget[R.id]),As.upload(L,Sc(zt),je,ht)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(As.upload(L,Sc(zt),je,ht),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&fe.setValue(L,"center",q.center),fe.setValue(L,"modelViewMatrix",q.modelViewMatrix),fe.setValue(L,"normalMatrix",q.normalMatrix),fe.setValue(L,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Ne=et.uniformsGroups;for(let Ve=0,Ua=Ne.length;Ve<Ua;Ve++){let pi=Ne[Ve];Xt.update(pi,Xe),Xt.bind(pi,Xe)}}return Xe}function lf(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function cf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,Q){let et=tt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),tt.get(R.texture).__webglTexture=W,tt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Q=tt.get(R);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let hf=L.createFramebuffer();this.setRenderTarget=function(R,W=0,Q=0){C=R,w=W,b=Q;let et=!0,q=null,xt=!1,Rt=!1;if(R){let Pt=tt.get(R);if(Pt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(L.FRAMEBUFFER,null),et=!1;else if(Pt.__webglFramebuffer===void 0)ht.setupRenderTarget(R);else if(Pt.__hasExternalTextures)ht.rebindTextures(R,tt.get(R.texture).__webglTexture,tt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(Pt.__boundDepthTexture!==Bt){if(Bt!==null&&tt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(R)}}let Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Rt=!0);let Gt=tt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?q=Gt[W][Q]:q=Gt[W],xt=!0):R.samples>0&&ht.useMultisampledRTT(R)===!1?q=tt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[Q]:q=Gt,A.copy(R.viewport),P.copy(R.scissor),N=R.scissorTest}else A.copy(gt).multiplyScalar(U).floor(),P.copy(Dt).multiplyScalar(U).floor(),N=St;if(Q!==0&&(q=hf),it.bindFramebuffer(L.FRAMEBUFFER,q)&&et&&it.drawBuffers(R,q),it.viewport(A),it.scissor(P),it.setScissorTest(N),xt){let Pt=tt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pt.__webglTexture,Q)}else if(Rt){let Pt=W;for(let Vt=0;Vt<R.textures.length;Vt++){let Gt=tt.get(R.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,Q,Pt)}}else if(R!==null&&Q!==0){let Pt=tt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(R,W,Q,et,q,xt,Rt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){it.bindFramebuffer(L.FRAMEBUFFER,Pt);try{let Vt=R.textures[Ut],Gt=Vt.format,Bt=Vt.type;if(!nt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-et&&Q>=0&&Q<=R.height-q&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(W,Q,et,q,Nt.convert(Gt),Nt.convert(Bt),xt))}finally{let Vt=C!==null?tt.get(C).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,W,Q,et,q,xt,Rt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(W>=0&&W<=R.width-et&&Q>=0&&Q<=R.height-q){it.bindFramebuffer(L.FRAMEBUFFER,Pt);let Vt=R.textures[Ut],Gt=Vt.format,Bt=Vt.type;if(!nt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(W,Q,et,q,Nt.convert(Gt),Nt.convert(Bt),0);let ne=C!==null?tt.get(C).__webglFramebuffer:null;it.bindFramebuffer(L.FRAMEBUFFER,ne);let xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gh(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.deleteBuffer($t),L.deleteSync(xe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Q=0){let et=Math.pow(2,-Q),q=Math.floor(R.image.width*et),xt=Math.floor(R.image.height*et),Rt=W!==null?W.x:0,Ut=W!==null?W.y:0;ht.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Rt,Ut,q,xt),it.unbindTexture()};let uf=L.createFramebuffer(),ff=L.createFramebuffer();this.copyTextureToTexture=function(R,W,Q=null,et=null,q=0,xt=null){xt===null&&(q!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=q,q=0):xt=0);let Rt,Ut,Pt,Vt,Gt,Bt,$t,ne,xe,oe=R.isCompressedTexture?R.mipmaps[xt]:R.image;if(Q!==null)Rt=Q.max.x-Q.min.x,Ut=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,Vt=Q.min.x,Gt=Q.min.y,Bt=Q.isBox3?Q.min.z:0;else{let Qe=Math.pow(2,-q);Rt=Math.floor(oe.width*Qe),Ut=Math.floor(oe.height*Qe),R.isDataArrayTexture?Pt=oe.depth:R.isData3DTexture?Pt=Math.floor(oe.depth*Qe):Pt=1,Vt=0,Gt=0,Bt=0}et!==null?($t=et.x,ne=et.y,xe=et.z):($t=0,ne=0,xe=0);let ie=Nt.convert(W.format),zt=Nt.convert(W.type),ue;W.isData3DTexture?(ht.setTexture3D(W,0),ue=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ht.setTexture2DArray(W,0),ue=L.TEXTURE_2D_ARRAY):(ht.setTexture2D(W,0),ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let Qt=L.getParameter(L.UNPACK_ROW_LENGTH),Xe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vi=L.getParameter(L.UNPACK_SKIP_PIXELS),qe=L.getParameter(L.UNPACK_SKIP_ROWS),Ls=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);let fe=R.isDataArrayTexture||R.isData3DTexture,je=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Qe=tt.get(R),Ne=tt.get(W),Ve=tt.get(Qe.__renderTarget),Ua=tt.get(Ne.__renderTarget);it.bindFramebuffer(L.READ_FRAMEBUFFER,Ve.__webglFramebuffer),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let pi=0;pi<Pt;pi++)fe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(R).__webglTexture,q,Bt+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(W).__webglTexture,xt,xe+pi)),L.blitFramebuffer(Vt,Gt,Rt,Ut,$t,ne,Rt,Ut,L.DEPTH_BUFFER_BIT,L.NEAREST);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||tt.has(R)){let Qe=tt.get(R),Ne=tt.get(W);it.bindFramebuffer(L.READ_FRAMEBUFFER,uf),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,ff);for(let Ve=0;Ve<Pt;Ve++)fe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,q,Bt+Ve):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,q),je?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,xt,xe+Ve):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,xt),q!==0?L.blitFramebuffer(Vt,Gt,Rt,Ut,$t,ne,Rt,Ut,L.COLOR_BUFFER_BIT,L.NEAREST):je?L.copyTexSubImage3D(ue,xt,$t,ne,xe+Ve,Vt,Gt,Rt,Ut):L.copyTexSubImage2D(ue,xt,$t,ne,Vt,Gt,Rt,Ut);it.bindFramebuffer(L.READ_FRAMEBUFFER,null),it.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else je?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(ue,xt,$t,ne,xe,Rt,Ut,Pt,ie,zt,oe.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(ue,xt,$t,ne,xe,Rt,Ut,Pt,ie,oe.data):L.texSubImage3D(ue,xt,$t,ne,xe,Rt,Ut,Pt,ie,zt,oe):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,$t,ne,Rt,Ut,ie,zt,oe.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,$t,ne,oe.width,oe.height,ie,oe.data):L.texSubImage2D(L.TEXTURE_2D,xt,$t,ne,Rt,Ut,ie,zt,oe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vi),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ls),xt===0&&W.generateMipmaps&&L.generateMipmap(ue),it.unbindTexture()},this.initRenderTarget=function(R){tt.get(R).__webglFramebuffer===void 0&&ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ht.setTextureCube(R,0):R.isData3DTexture?ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ht.setTexture2DArray(R,0):ht.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){w=0,b=0,C=null,it.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Tu=[["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",[[730,305],[985,305],[985,30],[1220,30],[1220,770],[730,770]],801,352,"4,90 \xD7 4,65 \u043C + \u043D\u0438\u0448\u0430 2,35 \xD7 2,75 \u043C","\u041A\u0443\u0445\u043D\u044F \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043D\u0438\u0448\u0443 \u0443 \u0442\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F. \u0417\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0443\u043C\u0435\u0441\u0442\u044F\u0442\u0441\u044F \u0447\u0435\u0442\u0432\u0435\u0440\u043E. \u0418\u0437 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0435\u0441\u0442\u044C \u0432\u044B\u0445\u043E\u0434 \u043D\u0430 \u0437\u0430\u043F\u0430\u0434 \u0432 \u0441\u0430\u0434, \u0430 \u0432\u0442\u043E\u0440\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043A\u043D\u043E \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u043E \u043D\u0430 \u044E\u0433. \u041D\u0430 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435."],["\u0421\u043F\u0430\u043B\u044C\u043D\u044F",[30,430,360,340],235,596,"3,60 \xD7 3,40 \u043C","\u041A\u0440\u043E\u0432\u0430\u0442\u044C 160 \xD7 200 \u0441\u043C, \u0434\u0432\u0435 \u0442\u0443\u043C\u0431\u044B \u0438 \u0448\u043A\u0430\u0444 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 60 \u0441\u043C. \u0417\u0430\u043F\u0430\u0434\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u0441 \u043F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043E\u0442\u043E\u043F\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u0431\u043E\u0440\u0430."],["\u0414\u0435\u0442\u0441\u043A\u0430\u044F",[400,430,320,340],555,593,"3,20 \xD7 3,40 \u043C","\u041A\u0440\u043E\u0432\u0430\u0442\u044C 90 \xD7 200 \u0441\u043C \u0441\u0442\u043E\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0442\u0435\u043D\u044B. \u0423 \u043E\u043A\u043D\u0430 \u0435\u0441\u0442\u044C \u0441\u0442\u043E\u043B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u0432\u0435\u0440\u044C\u044E \u2014 \u0448\u043A\u0430\u0444. \u0414\u043B\u044F \u0442\u0438\u0448\u0438\u043D\u044B \u043D\u0443\u0436\u043D\u0430 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0430 \u0441 \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435\u043C."],["\u041A\u0430\u0431\u0438\u043D\u0435\u0442",[30,30,320,265],188,172,"3,20 \xD7 2,65 \u043C","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u0412\u0434\u043E\u043B\u044C \u0441\u0442\u0435\u043D\u044B \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0430\u044F \u043A\u0443\u0448\u0435\u0442\u043A\u0430. \u041F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0430\u044F \u0441\u0435\u0442\u044C \u0438 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0434\u0432\u0443\u0445 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432."],["\u0421\u0430\u043D\u0443\u0437\u0435\u043B",[565,30,220,265],674,176,"2,20 \xD7 2,65 \u043C","\u0414\u0443\u0448 100 \xD7 100 \u0441\u043C, \u0443\u043D\u0438\u0442\u0430\u0437 \u0438 \u0440\u0430\u043A\u043E\u0432\u0438\u043D\u0430. \u0421\u0442\u043E\u044F\u043A\u0438 \u0443 \u043E\u0431\u0449\u0435\u0439 \u0441 \u0442\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435\u043C \u0441\u0442\u0435\u043D\u044B. \u041F\u0435\u0440\u0435\u0434 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E, \u0432\u044B\u0442\u044F\u0436\u043A\u0443, \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0435 \u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 \u0434\u0432\u0435\u0440\u0438 \u0432 \u0445\u043E\u043B\u043B."],["\u0422\u0430\u043C\u0431\u0443\u0440",[360,30,195,265],459,161,"1,95 \xD7 2,65 \u043C","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0432\u0445\u043E\u0434, \u0434\u0432\u0435 \u0434\u0432\u0435\u0440\u0438 \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u0448\u043A\u0430\u0444 \u0434\u043B\u044F \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u043E\u0434\u0435\u0436\u0434\u044B. \u0414\u043B\u044F \u043A\u0440\u044B\u043B\u044C\u0446\u0430 \u043D\u0443\u0436\u043D\u044B \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0438 \u0437\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u043E\u0441\u0430\u0434\u043A\u043E\u0432."],["\u0422\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435",[795,30,180,265],883,175,"1,80 \xD7 2,65 \u043C","\u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0443\u0445\u043D\u0435\u0439 \u0438 \u0441\u0430\u043D\u0443\u0437\u043B\u043E\u043C \u0441\u043E\u0431\u0440\u0430\u043D\u044B \u0432\u0432\u043E\u0434 \u0432\u043E\u0434\u044B, \u0432\u043E\u0434\u043E\u043D\u0430\u0433\u0440\u0435\u0432\u0430\u0442\u0435\u043B\u044C \u0438 \u0441\u0442\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043B\u044F \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u0438 \u0437\u0430\u043C\u0435\u043D\u044B \u0442\u0435\u0445\u043D\u0438\u043A\u0438. \u041C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u0433\u0430\u0437\u043E\u0432\u043E\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0435 \u0437\u0430\u043B\u043E\u0436\u0435\u043D\u043E."],["\u0425\u043E\u043B\u043B",[30,305,700,115],386,362,"7,00 \xD7 1,15 \u043C","\u041F\u0440\u044F\u043C\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0431\u0435\u0437 \u0441\u0442\u0443\u043F\u0435\u043D\u0435\u0439 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u0412 \u0433\u043B\u0443\u0445\u043E\u043C \u0442\u043E\u0440\u0446\u0435 \u043F\u043E\u043C\u0435\u0441\u0442\u0438\u0442\u0441\u044F \u0431\u0435\u043B\u044C\u0435\u0432\u043E\u0439 \u0448\u043A\u0430\u0444. \u0414\u043E \u0437\u0430\u043A\u0430\u0437\u0430 \u0434\u0432\u0435\u0440\u0435\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u0434\u0432\u0435\u0440\u0438 \u0441\u0430\u043D\u0443\u0437\u043B\u0430."]].map(([i,t,e,n,s,r],o)=>{let[[a,c,l,h]]=[t],f=typeof a=="number"?[[a,c],[a+l,c],[a+l,c+h],[a,c+h]]:t,p=Math.abs(f.reduce((m,[g,_],d)=>{let[u,S]=f[(d+1)%f.length];return m+g*S-_*u},0))/2e4;return{name:i,p:f,area:p,x:e,y:n,size:s,desc:r,i:o}}),F1=Tu.reduce((i,t)=>i+t.area,0),De=[["x",0,0,1250,30,[[110,150,90,140],[438,100,0,220,"ld"],[635,80,150,70],[1040,120,105,125]]],["x",0,770,1250,30,[[135,150,90,140],[485,150,90,140],[838,300,0,235,"patio"]]],["y",30,0,770,30,[]],["y",30,1220,770,30,[[384,320,0,235]]],["x",30,295,985,10,[[238,90,0,210,"ru"],[440,90,0,210,"ru"],[583,80,0,210,"ld"],[816,86,0,210,"lu"]]],["x",30,420,730,10,[[267,90,0,210,"rd"],[423,90,0,210,"ld"]]],...[350,555,785,975].map(i=>["y",30,i,295,10,[]]),...[390,720].map(i=>["y",430,i,770,10,[]])],d_=De.slice(0,4).flatMap(([i,t,e,n,s,r],o)=>r.map(([a,c,l,h,f])=>({face:["\u0412\u043E\u0441\u0442\u043E\u043A","\u0417\u0430\u043F\u0430\u0434","\u0421\u0435\u0432\u0435\u0440","\u042E\u0433"][o],x:a,w:c,h,s:l,type:f}))),Yn=[["desk",102,33,160,63],["chair",155,99,53,49],["sofa",34,113,80,170,90],["plant",289,38,53,53],["cab",306,103,40,87],["cab",363,52,60,220],["bench",521,144,31,53],["shower",567,32,100,100],["toilet",716,50,67,40],["sink",731,186,52,92],["tank",807,39,62,62],["washer",911,33,61,62],["cab",931,202,41,90],["cab",32,308,61,109],["rug",64,488,218,230],["night",35,472,45,43],["night",35,691,45,43],["bed",34,523,200,160],["cab",327,540,60,223],["plant",268,704,51,51],["rug",470,509,156,162],["child",626,469,90,200],["desk",482,711,135,56],["chair",523,662,47,45,180],["cab",403,552,57,152],["plant",659,713,48,48],["kitchen",988,32,230,60],["counter",1159,92,59,201],["fridge",989,96,63,64],["chair",959,309,49,46,180],["chair",959,447,49,46],["chair",891,379,43,43,90],["chair",1033,379,43,45,270],["table",928,346,110,110],["rug",809,483,303,223],["tv",733,514,37,173],["sofa",1025,489,94,198,270],["coffee",875,536,89,113],["plant",745,691,67,67],["plant",1147,313,66,66]];var wu=41*2.8,ac=d_.reduce((i,t)=>i+t.w*t.h/1e4,0),O1=(12.5+.8)*(8+.8)/Math.cos(26*Math.PI/180);var p_=["\u0412","\u0417","\u0421","\u042E"],lc=(i,t)=>i+String(t+1).padStart(2,"0"),Zn=[],Jn=[],Eu=[],Ru=[],Au=[];var Aa=[150,2717,5283,7850],Cu=[50,Aa[1],Aa[2],7950],br=[{id:"\u04121",name:"\u0412\u043E\u0434\u043E\u043F\u0440\u043E\u0432\u043E\u0434",x:9060,y:1150,d:32,sleeve:63,boot:140,type:"ROFLEX 30"},{id:"\u041A1",name:"\u041A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F",x:6880,y:1430,d:110,sleeve:160,boot:200,type:"ROFLEX 100"}];for(let i=0;i<3;i++)for(let t=0;t<10;t++){let e=50+t*1240,n=Cu[i],s=1240,r=Cu[i+1]-n,o={id:lc("\u041F",Zn.length),x:e,y:n,w:s,h:r,t:224,i:t,j:i};o.port=br.find(a=>a.x>e&&a.x<e+s&&a.y>n&&a.y<n+r),o.port&&(o.port.floor=o.id),Zn.push(o)}var cc=[];for(let i=0;i<4;i++){let a=function(c,l,h,f){let p=i===2?[237,1284,2331,3378,4425,5472,6520,7763]:Array.from({length:Math.ceil((l-c)/1250)+1},(g,_)=>_);if(i!==2)for(let g=0;g<p.length;g++)p[g]=Math.round(c+g*(l-c)/(p.length-1));let m={side:i,left:c,right:l,base:h,height:f,panels:[]};cc.push(m);for(let g=1;g<p.length;g++){let _=p[g-1],d=p[g]-_,u={id:lc(p_[i],s++),side:i,x:_,w:d,y:h,h:f,t:174};g>1&&Ru.push({side:i,x:_,y:h,h:f,first:Jn.at(-1).id,last:u.id}),Jn.push(u),m.panels.push(u)}},t=i<2?63:237,e=i<2?12437:7763,n=De[i][5].map(([c,l,h,f])=>[10*c,10*l,10*h,10*f]),s=0,r=t,o=t;for(let[c,l,h,f]of[...n,[e,0,0,0]]){let p=l?c-70:c;if(r<p&&a(r,p,0,2800),!l)break;let m=lc("\u041E",Eu.length);Eu.push({id:m,side:i,x:c,w:l,y:h,h:f,head:l+140,depth:2720-h-f,post:h+f-70}),h?a(c,c+l,0,h-55):(Au.push({side:i,x:o,w:c-o}),o=c+l),r=c+l+70}Au.push({side:i,x:o,w:e-o})}function m_(i,t,e){let n=Math.floor((i-2*e)/t);if(n<0)throw RangeError("\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A");let s=(i-t*n)/2;return Array.from({length:n+1},(r,o)=>s+o*t)}var Iu=[["\u041A\u04201","\u0422\u043E\u0440\u0435\u0446 \u043F\u043E\u043B\u0430","3,5 \xD7 41",150,40,2,"floor",[...Zn.filter(i=>i.j!==1).map(i=>[i.id,i.w]),...Zn.filter(i=>i.i===0||i.i===9).map(i=>[i.id+" \u0431\u043E\u043A",i.h-110])]],["\u041A\u04202","\u041D\u0438\u0437 \u0441\u0442\u0435\u043D\u044B","3,5 \xD7 41",160,40,2,"wall",Jn.map(i=>[i.id,i.w])],["\u041A\u04203","\u0423\u0433\u043E\u043B 174 \u043C\u043C","JD plus 8 \xD7 240",400,120,1,"wall",["\u0421\u0412","\u0421\u0417","\u042E\u0412","\u042E\u0417"].map(i=>[i,2800])],["\u041A\u04204","\u0421\u0442\u044B\u043A \u0441\u0442\u0435\u043D\u044B","3,8 \xD7 41",150,45,4,"wall",Ru.map(i=>[i.first+" / "+i.last,i.h===2800?2650:i.h-70])],["\u041A\u04205","\u0412\u0435\u0440\u0445 \u0441\u0442\u0435\u043D\u044B","3,5 \xD7 41",150,40,2,"top",Jn.filter(i=>i.h===2800).map(i=>[i.id,i.w])]].map(([i,t,e,n,s,r,o,a])=>{let c=a.map(([l,h])=>{let f=m_(h,n,s);return{id:l,length:h,positions:f,count:f.length*r}});return{code:i,part:t,size:e,pitch:n,margin:s,rows:r,ref:o,schedule:c,total:c.reduce((l,h)=>l+h.count,0)}}),g_=i=>i.reduce((t,e)=>t+e,0),k1=g_(Iu.map(i=>i.total)),V1=["\u041F21","\u041701","\u0421\u0417","\u042106 / \u042107","\u041701"].map((i,t)=>Iu[t].schedule.find(e=>e.id===i));function Tr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<i.length;++h){let f=i[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Pu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][p]);let g=Pu(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ae(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let p=0,m=h.count;p<m;p++)for(let g=0;g<e;g++){let _=h.getComponent(p,g);a.setComponent(p+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Lu=[[0,"\u0412\u0438\u043D\u0442\u043E\u0432\u044B\u0435 \u0441\u0432\u0430\u0438","\u0421\u0432\u0430\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442 \u0432\u0435\u0441 \u0434\u043E\u043C\u0430 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043B\u043E\u043F\u0430\u0441\u0442\u0438 \u0432 \u0433\u0440\u0443\u043D\u0442.","\u0413\u0435\u043E\u0434\u0435\u0437\u0438\u0441\u0442 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442 \u043E\u0441\u0438 \u0434\u043E\u043C\u0430 \u043D\u0430 \u0443\u0447\u0430\u0441\u0442\u043E\u043A. \u0414\u043E \u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0431\u043E\u0442 \u0431\u0440\u0438\u0433\u0430\u0434\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439.","\u0421\u043F\u0435\u0446\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0437\u0430\u0432\u0438\u043D\u0447\u0438\u0432\u0430\u0435\u0442 \u0441\u0432\u0430\u0438 \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043E\u043F\u043E\u0440\u044B \u0431\u0440\u0438\u0433\u0430\u0434\u0430 \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u0438\u043D\u0443, \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043A\u0440\u0443\u0442\u044F\u0449\u0438\u0439 \u043C\u043E\u043C\u0435\u043D\u0442.","\u0418\u043D\u0436\u0435\u043D\u0435\u0440 \u0441\u0432\u0435\u0440\u0438\u043B \u0436\u0443\u0440\u043D\u0430\u043B \u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \u0438 \u043F\u0440\u0438\u043D\u044F\u043B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0439. \u0415\u0441\u043B\u0438 \u0441\u0432\u0430\u044F \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u043B\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435, \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0449\u0438\u043A.","\u0421\u0442\u0432\u043E\u043B","\u0412\u0438\u043D\u0442\u043E\u0432\u0430\u044F \u043B\u043E\u043F\u0430\u0441\u0442\u044C","\u0417\u0434\u0435\u0441\u044C \u0432\u043C\u0435\u0441\u0442\u043E \u043F\u043B\u0438\u0442\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0441\u0432\u0430\u0438. \u0413\u0440\u0443\u043D\u0442 \u043F\u043E\u043A\u0430\u0437\u0430\u043D \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u043C. \u0421\u0435\u0442\u043A\u0430, \u0434\u043B\u0438\u043D\u0430 \u0438 \u0447\u0438\u0441\u043B\u043E \u0441\u0432\u0430\u0439 \u0443\u0441\u043B\u043E\u0432\u043D\u044B. \u0418\u0445 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u043F\u043E \u0433\u0435\u043E\u043B\u043E\u0433\u0438\u0438, \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u043C, \u043F\u0440\u043E\u043C\u0435\u0440\u0437\u0430\u043D\u0438\u044E \u0438 \u043A\u043E\u0440\u0440\u043E\u0437\u0438\u043E\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u0438."],[0,"\u041E\u0433\u043E\u043B\u043E\u0432\u043A\u0438","\u041E\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u2014 \u0441\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430, \u0447\u0435\u0440\u0435\u0437 \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0431\u0430\u043B\u043A\u0430 \u043E\u043F\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0432\u0430\u044E.","\u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u0451\u043C\u043A\u0438 \u0441\u0432\u0430\u0439 \u0433\u0435\u043E\u0434\u0435\u0437\u0438\u0441\u0442 \u043E\u0442\u043C\u0435\u0447\u0430\u0435\u0442 \u043E\u0431\u0449\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u043F\u043E\u0440. \u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0438\u043A\u0438 \u043F\u043E\u0434\u0433\u043E\u0442\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0432\u0435\u0440\u0445 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0432\u0430\u0438.","\u0411\u0440\u0438\u0433\u0430\u0434\u0430 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0435\u0442 \u043E\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043F\u043E \u0443\u0437\u043B\u0443 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F \u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0437\u0430\u0449\u0438\u0442\u0443 \u043C\u0435\u0442\u0430\u043B\u043B\u0430 \u043E\u0442 \u043A\u043E\u0440\u0440\u043E\u0437\u0438\u0438.","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F, \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F \u043E\u0441\u0435\u0439 \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435.","\u041E\u0433\u043E\u043B\u043E\u0432\u043E\u043A","\u0421\u0442\u0432\u043E\u043B \u0441\u0432\u0430\u0438","\u0422\u0438\u043F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u044C \u0441\u0432\u044F\u0437\u0435\u0439 \u043C\u0435\u0436\u0434\u0443 \u0441\u0432\u0430\u044F\u043C\u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440."],[0,"\u041E\u0431\u0432\u044F\u0437\u043A\u0430 \u0441\u0432\u0430\u0439","\u0411\u0430\u043B\u043A\u0438 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u044E\u0442 \u043E\u043F\u043E\u0440\u044B. \u0422\u0435\u043F\u0435\u0440\u044C \u0443 \u043F\u043E\u043B\u0430 \u0438 \u0441\u0442\u0435\u043D \u0435\u0441\u0442\u044C \u043E\u0431\u0449\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435.","\u041D\u0430 \u043E\u0433\u043E\u043B\u043E\u0432\u043A\u0430\u0445 \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u0443\u044E \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E \u043C\u0435\u0436\u0434\u0443 \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C \u0438 \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u043E\u0439.","\u0423\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u0435 \u0431\u0430\u043B\u043A\u0438 \u0438 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u0438\u043D\u044B, \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u0438\u0445 \u0438 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u044E\u0442 \u043A \u043E\u043F\u043E\u0440\u0430\u043C. \u0421\u0442\u044B\u043A\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u044E\u0442 \u043F\u043E \u0447\u0435\u0440\u0442\u0435\u0436\u0443.","\u0421\u0432\u0435\u0440\u0435\u043D\u044B \u043E\u0441\u0438, \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438, \u0440\u043E\u0432\u043D\u043E\u0441\u0442\u044C, \u043E\u043F\u0438\u0440\u0430\u043D\u0438\u0435 \u0431\u0430\u043B\u043E\u043A \u0438 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043E\u0442 \u0441\u0434\u0432\u0438\u0433\u0430 \u0438 \u043E\u0442\u0440\u044B\u0432\u0430.","\u0411\u0430\u043B\u043A\u0430 \u043E\u0431\u0432\u044F\u0437\u043A\u0438","\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u0438\u043D\u0430","\u0421\u0435\u0447\u0435\u043D\u0438\u044F \u0431\u0430\u043B\u043E\u043A, \u0441\u0442\u044B\u043A\u0438, \u0437\u0430\u0449\u0438\u0442\u0430 \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u044B \u0438 \u043A\u0440\u0435\u043F\u0451\u0436 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430."],[1,"\u0423\u0442\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0439 \u043F\u043E\u043B","\u041F\u0430\u043D\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043A\u0438 \u043C\u0435\u0436\u0434\u0443 \u0431\u0430\u043B\u043A\u0430\u043C\u0438. \u041F\u043E\u0434 \u0434\u043E\u043C\u043E\u043C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0432\u043E\u0437\u0434\u0443\u0445.","\u041F\u043E \u043A\u0430\u0440\u0442\u0435 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043A\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442 \u043F\u0435\u0440\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C \u0438 \u043C\u0435\u0441\u0442\u0430 \u0432\u0432\u043E\u0434\u043E\u0432. \u041D\u0438\u0436\u043D\u044E\u044E \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0437\u0430\u0449\u0438\u0449\u0430\u044E\u0442 \u043E\u0442 \u0432\u043B\u0430\u0433\u0438, \u0432\u0435\u0442\u0440\u0430 \u0438 \u0432\u0440\u0435\u0434\u0438\u0442\u0435\u043B\u0435\u0439 \u043F\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0435\u043B\u044F.","\u0423\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0430\u043D\u0435\u043B\u0438 \u043D\u0430 \u043E\u043F\u043E\u0440\u044B. \u0421\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u043A\u0440\u043E\u043C\u043A\u0438 \u0447\u0435\u0440\u0435\u0437 \u0432\u0441\u0442\u0430\u0432\u043A\u0438, \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0437\u0438\u0440\u0443\u044E\u0442 \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u044B\u043A \u043F\u043E \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u043E\u043C\u0443 \u0443\u0437\u043B\u0443.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u043E\u043F\u0438\u0440\u0430\u043D\u0438\u0435, \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F, \u0441\u0443\u0445\u043E\u0441\u0442\u044C \u043A\u0440\u043E\u043C\u043E\u043A, \u0437\u0430\u0449\u0438\u0442\u0430 \u0441\u043D\u0438\u0437\u0443 \u0438 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E\u0441\u0442\u044C \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0437\u0430\u0446\u0438\u0438. \u041F\u0440\u043E\u0445\u043E\u0434\u043A\u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u044B \u0434\u043E \u0440\u0430\u0441\u043A\u0440\u043E\u044F.","\u041F\u0430\u043D\u0435\u043B\u044C \u043F\u043E\u043B\u0430","\u041E\u043F\u043E\u0440\u043D\u0430\u044F \u0431\u0430\u043B\u043A\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430 \u043F\u043E\u043B, \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u0438 \u0432\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E. \u0412\u0430\u0440\u0438\u0430\u043D\u0442 \u043D\u0430 \u0441\u0432\u0430\u044F\u0445 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u043B\u0438\u0442\u0443."],[1,"\u0412\u0432\u043E\u0434\u044B \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439","\u0412\u043E\u0434\u0430 \u0438 \u043A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0438\u0437 \u0433\u0440\u0443\u043D\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u043B \u0432\u043E\u0437\u043B\u0435 \u0442\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F.","\u0422\u0440\u0443\u0431\u044B \u043F\u043E\u0434 \u0434\u043E\u043C\u043E\u043C \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u0430. \u0414\u043B\u044F \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u0432\u043E\u0434\u043E\u043C \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F \u0438 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u0433\u0438\u043B\u044C\u0437\u044B.","\u0421\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u044B\u0432\u043E\u0434\u044B, \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u0432\u043E\u0434\u0443 \u043E\u0442 \u0437\u0430\u043C\u0435\u0440\u0437\u0430\u043D\u0438\u044F \u0438 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u043B. \u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u044B, \u0443\u043A\u043B\u043E\u043D\u044B \u0441\u0442\u043E\u043A\u0430, \u0437\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u043C\u043E\u0440\u043E\u0437\u0430 \u0438 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C. \u0422\u0440\u0443\u0431\u044B \u043D\u0435 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u044E\u0442 \u043D\u0435\u0441\u0443\u0449\u0438\u0435 \u0431\u0430\u043B\u043A\u0438.","\u0412\u043E\u0434\u0430","\u041A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F","\u0421\u0438\u043D\u0438\u0439 \u0446\u0432\u0435\u0442 \u043E\u0431\u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u0432\u043E\u0434\u0443, \u0441\u0435\u0440\u044B\u0439 \u2014 \u043A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044E. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u0447\u043A\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0430."],[1,"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0442\u0435\u043D","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0437\u0430\u0434\u0430\u0451\u0442 \u043B\u0438\u043D\u0438\u044E, \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0432\u0441\u0442\u0430\u043D\u0435\u0442 \u043D\u0438\u0436\u043D\u0438\u0439 \u043F\u0430\u0437 \u0421\u0418\u041F-\u043F\u0430\u043D\u0435\u043B\u0438.","\u041F\u043E \u043F\u043B\u0430\u043D\u0443 \u0440\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0443\u0440, \u0443\u0433\u043B\u044B, \u0432\u0445\u043E\u0434 \u0438 \u0432\u044B\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434. \u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u043E\u0447\u0438\u0449\u0430\u044E\u0442 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043F\u043E \u0443\u0440\u043E\u0432\u043D\u044E.","\u0423\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0443\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u0435 \u0438 \u043A\u0440\u0435\u043F\u044F\u0442 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0435 \u043A \u043D\u0435\u0441\u0443\u0449\u0435\u043C\u0443 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044E \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443. \u0423 \u043F\u043E\u0440\u043E\u0433\u043E\u0432 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u0435 \u0440\u0430\u0437\u0440\u044B\u0432\u044B.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438, \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u043F\u043E\u0440\u043E\u0433\u043E\u0432 \u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0439. \u041F\u0440\u043E\u0431\u043D\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u0441\u0430\u0434\u0438\u0442\u0441\u044F \u043D\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0443\u044E.","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0430\u044F","\u041F\u043E\u0440\u043E\u0433","\u0412 \u043C\u0435\u0441\u0442\u0430\u0445 \u043E\u043A\u043E\u043D \u0434\u043E \u043F\u043E\u043B\u0430 \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u0443\u044E\u0442 \u043E\u043F\u043E\u0440\u044B, \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E \u0438 \u043E\u0442\u0432\u043E\u0434 \u0432\u043E\u0434\u044B."],[2,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0443\u0433\u043E\u043B","\u0414\u0432\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u043F\u043E\u0434 \u043F\u0440\u044F\u043C\u044B\u043C \u0443\u0433\u043B\u043E\u043C \u0437\u0430\u0434\u0430\u044E\u0442 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0441\u0442\u0435\u043D.","\u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0438\u043A\u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043F\u0435\u0440\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0443\u044E. \u0421\u0440\u0430\u0437\u0443 \u043A\u0440\u0435\u043F\u044F\u0442 \u0435\u0451 \u0438 \u0441\u0442\u0430\u0432\u044F\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0435 \u043F\u043E\u0434\u043F\u043E\u0440\u043A\u0438 \u2014 \u0443\u043A\u043E\u0441\u0438\u043D\u044B.","\u0412\u0442\u043E\u0440\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C \u043F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u0447\u0435\u0440\u0435\u0437 \u0443\u0433\u043B\u043E\u0432\u043E\u0439 \u0431\u0440\u0443\u0441 \u0441 \u0443\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u0435\u043C. \u0415\u0451 \u0442\u0430\u043A\u0436\u0435 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0438 \u0440\u0430\u0441\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C, \u043F\u0440\u044F\u043C\u043E\u0439 \u0443\u0433\u043E\u043B \u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C. \u0414\u043E \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u043E\u0434\u044A\u0451\u043C\u043D\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A\u0430\u0436\u0434\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0434\u0451\u0436\u043D\u043E \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0430.","\u0423\u0433\u043B\u043E\u0432\u043E\u0439 \u0441\u0442\u044B\u043A","\u0423\u043A\u043E\u0441\u0438\u043D\u0430","\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B. \u0418\u0445 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E, \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043D\u044F\u0442\u0438\u044F \u0437\u0430\u0434\u0430\u0451\u0442 \u043F\u043B\u0430\u043D \u043C\u043E\u043D\u0442\u0430\u0436\u0430."],[2,"\u0421\u0442\u0435\u043D\u044B \u043E\u0442 \u0443\u0433\u043B\u0430","\u0421\u0442\u0435\u043D\u0430 \u0440\u0430\u0441\u0442\u0451\u0442 \u0432 \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0443\u0433\u043B\u0430. \u041C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043F\u0430\u043D\u0435\u043B\u044F\u043C\u0438 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0441\u0442\u0430\u0432\u043A\u0430.","\u041F\u043E \u0437\u0430\u0432\u043E\u0434\u0441\u043A\u0438\u043C \u043D\u043E\u043C\u0435\u0440\u0430\u043C \u043F\u043E\u0434\u0430\u044E\u0442 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043A\u0440\u043E\u043C\u043A\u0438 \u0438 \u043D\u0430\u043D\u043E\u0441\u044F\u0442 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A.","\u0421\u0442\u044B\u043A\u0443\u044E\u0442 \u0432\u0441\u0442\u0430\u0432\u043A\u0443 \u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C, \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u044E\u0442 \u043E\u0431\u0435 \u043E\u0431\u0448\u0438\u0432\u043A\u0438. \u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u043F\u0440\u043E\u0451\u043C\u0435 \u0441\u0440\u0430\u0437\u0443 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442 \u0440\u0430\u043C\u043A\u0443 \u0438 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u0443. \u0414\u043E\u0431\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u043E\u0434\u043F\u043E\u0440\u043A\u0438 \u043F\u043E \u0445\u043E\u0434\u0443 \u0440\u0430\u0431\u043E\u0442.","\u041F\u043E\u043A\u0430 \u0441\u0442\u044B\u043A\u0438 \u0432\u0438\u0434\u043D\u044B, \u0441\u0432\u0435\u0440\u0435\u043D\u044B \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F, \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0448\u0432\u043E\u0432, \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C \u0441\u0442\u0435\u043D\u044B \u0438 \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u043F\u0440\u043E\u0451\u043C\u043E\u0432.","\u0421\u0442\u044B\u043A \u043F\u0430\u043D\u0435\u043B\u0435\u0439","\u041F\u0440\u043E\u0451\u043C","\u0420\u0430\u0441\u043A\u043B\u0430\u0434\u043A\u0430 \u043F\u0430\u043D\u0435\u043B\u0435\u0439 \u0443\u0441\u043B\u043E\u0432\u043D\u0430\u044F. \u0411\u0440\u0443\u0441, \u0448\u043F\u043E\u043D\u043A\u0438, \u043A\u0440\u0435\u043F\u0451\u0436 \u0438 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u043A \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0434\u043B\u044F \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B."],[2,"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043F\u0440\u043E\u0451\u043C\u044B","\u041D\u0430\u0434 \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043E\u043A\u043D\u043E\u043C \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u0430. \u0421 \u0435\u0451 \u043A\u043E\u043D\u0446\u043E\u0432 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u0432\u043D\u0438\u0437.","\u041D\u0430 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0438 \u044E\u0436\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u0430\u0445 \u0441\u0442\u0430\u0432\u044F\u0442 \u0431\u043E\u043A\u043E\u0432\u044B\u0435 \u0441\u0442\u043E\u0439\u043A\u0438 \u0438 \u0443\u0447\u0430\u0441\u0442\u043A\u0438 \u0441\u0442\u0435\u043D \u0441 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u043C\u0438 \u0441\u0432\u044F\u0437\u044F\u043C\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043E\u043F\u043E\u0440\u044B \u043F\u043E\u0434 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438.","\u0411\u0440\u0438\u0433\u0430\u0434\u0430 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u0435\u0442 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u0438, \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0435\u0442 \u0438\u0445 \u0438 \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u043A\u043E\u043D\u0442\u0443\u0440 \u0441\u0442\u0435\u043D. \u0421\u0442\u0435\u043A\u043B\u043E \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0442 \u043F\u043E\u0441\u043B\u0435 \u043A\u0440\u043E\u0432\u043B\u0438.","\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u043E\u0440 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u043E\u043F\u0438\u0440\u0430\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u0435\u043A \u0438 \u043F\u0443\u0442\u044C \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0434\u043E \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430. \u041F\u0440\u043E\u0451\u043C\u044B \u043F\u0440\u043E\u043C\u0435\u0440\u0435\u043D\u044B \u043F\u043E \u0448\u0438\u0440\u0438\u043D\u0435, \u0432\u044B\u0441\u043E\u0442\u0435 \u0438 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044F\u043C.","\u041F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u0430","\u0421\u0442\u043E\u0439\u043A\u0430","\u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0434\u0432\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0445 \u043F\u0440\u043E\u0451\u043C\u0430 3,0 \u0438 3,2 \u043C. \u0418\u0445 \u0443\u0441\u0438\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0434\u043E \u0437\u0430\u043A\u0430\u0437\u0430 \u043F\u0430\u043D\u0435\u043B\u0435\u0439."],[2,"\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u043E\u0431\u0432\u044F\u0437\u043A\u0430","\u041D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u043E\u0431\u0432\u044F\u0437\u043A\u0430 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u0435\u0442 \u0432\u0435\u0440\u0445 \u043F\u0430\u043D\u0435\u043B\u0435\u0439 \u0438 \u0434\u0430\u0451\u0442 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043E\u043F\u043E\u0440 \u043A\u0440\u044B\u0448\u0438.","\u041E\u0447\u0438\u0449\u0430\u044E\u0442 \u0432\u0435\u0440\u0445\u043D\u0438\u0435 \u043F\u0430\u0437\u044B, \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0443\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u0435 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0442\u043E\u0440\u0446\u044B \u043F\u0430\u043D\u0435\u043B\u0435\u0439 \u0432\u0435\u0440\u0445\u043D\u0438\u043C \u0431\u0440\u0443\u0441\u043E\u043C \u043F\u043E \u0443\u0437\u043B\u0430\u043C \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0435\u043B\u044F.","\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u0443\u0447\u0430\u0441\u0442\u043A\u0438 \u043E\u0431\u0432\u044F\u0437\u043A\u0438 \u043D\u0430 \u0441\u0442\u044B\u043A\u0430\u0445 \u0438 \u0443\u0433\u043B\u0430\u0445. \u0420\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043C\u0435\u0441\u0442\u0430 \u0444\u0435\u0440\u043C \u0438 \u0438\u0445 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0439 \u043A \u0441\u0442\u0435\u043D\u0430\u043C.","\u041F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C \u043E\u043F\u043E\u0440 \u0438 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \u043F\u0440\u0438\u043D\u044F\u0442\u044B. \u0412\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u0432\u044F\u0437\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0434\u043E \u043F\u0440\u0438\u0451\u043C\u043A\u0438 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438.","\u0412\u0435\u0440\u0445\u043D\u0438\u0439 \u0431\u0440\u0443\u0441","\u041E\u043F\u043E\u0440\u0430 \u043D\u0430\u0434 \u043E\u043A\u043D\u043E\u043C","\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E\u0441\u0442\u044C \u0441\u0432\u044F\u0437\u0435\u0439 \u043E\u0442 \u043A\u0440\u043E\u0432\u043B\u0438 \u0434\u043E \u0441\u0432\u0430\u0439, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0443\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u043F\u0440\u0438 \u0432\u0435\u0442\u0440\u043E\u0432\u043E\u043C \u043E\u0442\u0440\u044B\u0432\u0435."],[3,"\u041F\u0435\u0440\u0432\u0430\u044F \u0444\u0435\u0440\u043C\u0430","\u0424\u0435\u0440\u043C\u0430 \u2014 \u0436\u0451\u0441\u0442\u043A\u0438\u0439 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442 \u0432\u0435\u0441 \u043A\u0440\u044B\u0448\u0438 \u043D\u0430 \u0434\u0432\u0435 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B.","\u0411\u0440\u0438\u0433\u0430\u0434\u0430 \u0433\u043E\u0442\u043E\u0432\u0438\u0442 \u043F\u043E\u0434\u043C\u043E\u0441\u0442\u0438, \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0443, \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u0432\u044F\u0437\u0438 \u0438 \u0437\u043E\u043D\u0443 \u043F\u043E\u0434\u044A\u0451\u043C\u0430. \u041D\u0430 \u0437\u0435\u043C\u043B\u0435 \u0441\u0432\u0435\u0440\u044F\u0435\u0442 \u043C\u0430\u0440\u043A\u0438\u0440\u043E\u0432\u043A\u0443 \u0438 \u0446\u0435\u043B\u043E\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0444\u0435\u0440\u043C\u044B.","\u041A\u0440\u0430\u043D \u043F\u043E\u0434\u0430\u0451\u0442 \u0444\u0435\u0440\u043C\u0443 \u043D\u0430 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B. \u041C\u043E\u043D\u0442\u0430\u0436\u043D\u0438\u043A\u0438 \u043A\u0440\u0435\u043F\u044F\u0442 \u0435\u0451 \u043A \u0441\u0442\u0435\u043D\u0430\u043C \u0438 \u0440\u0430\u0441\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u043F\u043E \u043F\u043B\u0430\u043D\u0443 \u043F\u043E\u0434\u044A\u0451\u043C\u0430 \u0434\u043E \u043E\u0442\u0446\u0435\u043F\u043A\u0438.","\u041E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0437\u0430 \u043C\u043E\u043D\u0442\u0430\u0436 \u043F\u0440\u0438\u043D\u044F\u043B \u043E\u043F\u043E\u0440\u043D\u044B\u0435 \u0443\u0437\u043B\u044B, \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C \u043F\u0435\u0440\u0432\u043E\u0439 \u0444\u0435\u0440\u043C\u044B.","\u0424\u0435\u0440\u043C\u0430","\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C","\u041F\u043E\u0434\u044A\u0451\u043C \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u043E\u0431\u0443\u0447\u0435\u043D\u043D\u0430\u044F \u0431\u0440\u0438\u0433\u0430\u0434\u0430. \u041B\u044E\u0434\u0438 \u043D\u0435 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u043F\u043E\u0434 \u0433\u0440\u0443\u0437\u043E\u043C. \u0421\u0445\u0435\u043C\u0430 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u043E\u043F\u043E\u0432\u043A\u0443 \u0438 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043E\u0447\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B."],[3,"\u0424\u0435\u0440\u043C\u044B \u0438 \u0441\u0432\u044F\u0437\u0438","\u0424\u0435\u0440\u043C\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0432\u043C\u0435\u0441\u0442\u0435 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u043C \u0438 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u0432\u044F\u0437\u044F\u043C.","\u041A\u0430\u0436\u0434\u0443\u044E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u0444\u0435\u0440\u043C\u0443 \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u044B, \u043A\u0440\u0435\u043F\u044F\u0442 \u0438 \u0441\u0440\u0430\u0437\u0443 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u044E\u0442 \u0441 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0439 \u0447\u0430\u0441\u0442\u044C\u044E \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438.","\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0435 \u0441\u0432\u044F\u0437\u0438 \u043C\u0435\u0436\u0434\u0443 \u0444\u0435\u0440\u043C\u0430\u043C\u0438. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043E\u0442 \u0432\u0435\u0442\u0440\u043E\u0432\u043E\u0433\u043E \u043E\u0442\u0440\u044B\u0432\u0430.","\u0418\u043D\u0436\u0435\u043D\u0435\u0440 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043B \u0448\u0430\u0433, \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C. \u0412\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u043D\u0438\u043C\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u0438\u0441\u0442\u0430.","\u0414\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C","\u041F\u043E\u044F\u0441 \u0444\u0435\u0440\u043C\u044B","\u0428\u0430\u0433, \u0444\u043E\u0440\u043C\u0430 \u0440\u0435\u0448\u0451\u0442\u043A\u0438, \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0438 \u0441\u0432\u044F\u0437\u0438 \u0432 \u043C\u043E\u0434\u0435\u043B\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0424\u0435\u0440\u043C\u044B \u043D\u0435\u043B\u044C\u0437\u044F \u0441\u0430\u043C\u043E\u0432\u043E\u043B\u044C\u043D\u043E \u043F\u043E\u0434\u0440\u0435\u0437\u0430\u0442\u044C \u043F\u043E\u0434 \u043A\u0430\u043D\u0430\u043B\u044B."],[3,"\u0424\u0440\u043E\u043D\u0442\u043E\u043D\u044B \u0438 \u0441\u0432\u0435\u0441\u044B","\u0424\u0440\u043E\u043D\u0442\u043E\u043D \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0439 \u0442\u043E\u0440\u0435\u0446 \u0447\u0435\u0440\u0434\u0430\u043A\u0430. \u0421\u0432\u0435\u0441 \u0432\u044B\u043D\u043E\u0441\u0438\u0442 \u043A\u0440\u0430\u0439 \u043A\u0440\u044B\u0448\u0438 \u0437\u0430 \u0441\u0442\u0435\u043D\u0443.","\u041F\u043E \u0442\u043E\u0440\u0446\u0435\u0432\u044B\u043C \u0444\u0435\u0440\u043C\u0430\u043C \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u043A\u0430\u0440\u043A\u0430\u0441 \u0444\u0440\u043E\u043D\u0442\u043E\u043D\u043E\u0432, \u043E\u043F\u043E\u0440\u044B \u0441\u0432\u0435\u0441\u043E\u0432 \u0438 \u0437\u0430\u0449\u0438\u0442\u043D\u0443\u044E \u043E\u0431\u0448\u0438\u0432\u043A\u0443. \u041E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0435 \u043F\u0443\u0442\u0438 \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u0438 \u0447\u0435\u0440\u0434\u0430\u043A\u0430.","\u041C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u043B\u043E\u0431\u043E\u0432\u044B\u0435 \u0434\u043E\u0441\u043A\u0438, \u043E\u043F\u043E\u0440\u044B \u0434\u043B\u044F \u0432\u043E\u0434\u043E\u0441\u0442\u043E\u043A\u0430 \u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u043E\u0439 \u043A\u0430\u0440\u043D\u0438\u0437\u043D\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438.","\u041A\u0440\u0430\u044F \u0441\u043A\u0430\u0442\u043E\u0432 \u043F\u0440\u044F\u043C\u044B\u0435, \u0441\u0432\u0435\u0441\u044B \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B, \u043C\u0435\u0441\u0442\u0430 \u043F\u0440\u0438\u0442\u043E\u043A\u0430 \u0438 \u0432\u044B\u0445\u043E\u0434\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u043C\u0438.","\u0424\u0440\u043E\u043D\u0442\u043E\u043D","\u041B\u043E\u0431\u043E\u0432\u0430\u044F \u0434\u043E\u0441\u043A\u0430","\u041F\u0440\u0438\u043D\u044F\u0442 \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0447\u0435\u0440\u0434\u0430\u043A. \u0422\u0435\u043F\u043B\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F \u043F\u0440\u043E\u0439\u0434\u0451\u0442 \u043F\u043E \u043F\u043E\u0442\u043E\u043B\u043A\u0443 \u0436\u0438\u043B\u043E\u0433\u043E \u044D\u0442\u0430\u0436\u0430."],[3,"\u041F\u043E\u0434\u043A\u0440\u043E\u0432\u0435\u043B\u044C\u043D\u0430\u044F \u043C\u0435\u043C\u0431\u0440\u0430\u043D\u0430","\u041C\u0435\u043C\u0431\u0440\u0430\u043D\u0430 \u043E\u0442\u0432\u043E\u0434\u0438\u0442 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u0443\u044E \u0432\u043E\u0434\u0443 \u0438 \u043A\u043E\u043D\u0434\u0435\u043D\u0441\u0430\u0442 \u043D\u0430\u0440\u0443\u0436\u0443 \u043A \u043A\u0430\u0440\u043D\u0438\u0437\u0443.","\u041D\u0430 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u043D\u043E\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u043E\u043B\u043E\u0441\u044B \u043E\u0442 \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043A\u0440\u0430\u044F \u0441\u043A\u0430\u0442\u0430 \u0432\u0432\u0435\u0440\u0445 \u0442\u0430\u043A, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0434\u0430 \u0441\u0442\u0435\u043A\u0430\u043B\u0430 \u043F\u043E\u0432\u0435\u0440\u0445 \u043D\u0438\u0436\u043D\u0435\u0439 \u043F\u043E\u043B\u043E\u0441\u044B.","\u041E\u0444\u043E\u0440\u043C\u043B\u044F\u044E\u0442 \u0441\u0442\u044B\u043A\u0438, \u043A\u043E\u043D\u0451\u043A, \u0432\u044B\u0445\u043E\u0434\u044B \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0438 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u043F\u043E \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438 \u043A\u0440\u043E\u0432\u0435\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u044B. \u041F\u043E\u043B\u043E\u0441\u044B \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u043F\u043E \u043C\u0435\u0440\u0435 \u0443\u043A\u043B\u0430\u0434\u043A\u0438.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0441\u0442\u043E\u0440\u043E\u043D\u0430 \u0443\u043A\u043B\u0430\u0434\u043A\u0438, \u043D\u0430\u0445\u043B\u0451\u0441\u0442\u044B, \u043E\u0442\u0432\u043E\u0434 \u043A \u043A\u0430\u043F\u0435\u043B\u044C\u043D\u0438\u043A\u0443 \u0438 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0434\u043E\u043A.","\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u041A\u0430\u0440\u043D\u0438\u0437","\u0412 \u043C\u043E\u0434\u0435\u043B\u0438 \u0441\u043B\u043E\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u044B \u0434\u043B\u044F \u043D\u0430\u0433\u043B\u044F\u0434\u043D\u043E\u0441\u0442\u0438. \u041D\u0430 \u0441\u0442\u0440\u043E\u0439\u043A\u0435 \u043C\u0435\u043C\u0431\u0440\u0430\u043D\u0443 \u0438 \u043F\u0440\u0438\u0436\u0438\u043C\u043D\u044B\u0435 \u0440\u0435\u0439\u043A\u0438 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E."],[3,"\u0420\u0435\u0439\u043A\u0438 \u0438 \u043E\u0431\u0440\u0435\u0448\u0451\u0442\u043A\u0430","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0435\u0439\u043A\u0438 \u0438\u0434\u0443\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u043A\u0430\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430, \u0437\u0430\u0442\u0435\u043C \u0434\u043E\u0441\u043A\u0438 \u043F\u043E\u043F\u0435\u0440\u0451\u043A \u0434\u043B\u044F \u043E\u043F\u043E\u0440\u044B \u043C\u0435\u0442\u0430\u043B\u043B\u0430.","\u0412\u0434\u043E\u043B\u044C \u0432\u0435\u0440\u0445\u043D\u0438\u0445 \u043F\u043E\u044F\u0441\u043E\u0432 \u0444\u0435\u0440\u043C \u043A\u0440\u0435\u043F\u044F\u0442 \u043A\u043E\u043D\u0442\u0440\u0440\u0435\u0439\u043A\u0438. \u041E\u043D\u0438 \u043F\u0440\u0438\u0436\u0438\u043C\u0430\u044E\u0442 \u043C\u0435\u043C\u0431\u0440\u0430\u043D\u0443 \u0438 \u0444\u043E\u0440\u043C\u0438\u0440\u0443\u044E\u0442 \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B.","\u041F\u043E\u043F\u0435\u0440\u0451\u043A \u0441\u043A\u0430\u0442\u0430 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043E\u0431\u0440\u0435\u0448\u0451\u0442\u043A\u0443 \u043F\u043E \u043A\u0430\u0440\u0442\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F. \u041A\u0440\u0430\u044F \u0438 \u043C\u0435\u0441\u0442\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u043E\u043A \u0443\u0441\u0438\u043B\u0438\u0432\u0430\u044E\u0442 \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443.","\u041E\u0442 \u043A\u0430\u0440\u043D\u0438\u0437\u0430 \u043A \u043A\u043E\u043D\u044C\u043A\u0443 \u0435\u0441\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \u0432\u043E\u0437\u0434\u0443\u0445\u0430. \u0428\u0430\u0433 \u0438 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C \u043E\u043F\u043E\u0440 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u043C\u0443 \u043F\u0440\u043E\u0444\u0438\u043B\u044E.","\u041E\u0431\u0440\u0435\u0448\u0451\u0442\u043A\u0430","\u041A\u043E\u043D\u0442\u0440\u0440\u0435\u0439\u043A\u0430","\u041F\u043E\u043A\u0430\u0437\u0430\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u0434\u043B\u044F \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043F\u0430\u043D\u0435\u043B\u0435\u0439, \u0434\u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0449\u0438\u0445 \u043E\u0431\u0440\u0435\u0448\u0451\u0442\u043A\u0443. \u0414\u043B\u044F \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u0438\u0442\u044C\u0441\u044F \u0441\u043F\u043B\u043E\u0448\u043D\u043E\u0439 \u043D\u0430\u0441\u0442\u0438\u043B."],[3,"\u041C\u0435\u0442\u0430\u043B\u043B \u043D\u0430 \u0441\u043A\u0430\u0442\u0430\u0445","\u041A\u0440\u043E\u0432\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0438\u0434\u0443\u0442 \u043E\u0442 \u043A\u0430\u0440\u043D\u0438\u0437\u0430 \u0434\u043E \u043A\u043E\u043D\u044C\u043A\u0430. \u041F\u0440\u0438\u043F\u043E\u0434\u043D\u044F\u0442\u044B\u0439 \u0448\u043E\u0432 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0435 \u043B\u0438\u0441\u0442\u044B.","\u041A\u0440\u043E\u0432\u0435\u043B\u044C\u0449\u0438\u043A\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044E, \u043D\u0438\u0436\u043D\u0438\u0435 \u043F\u043B\u0430\u043D\u043A\u0438 \u0438 \u043F\u0435\u0440\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C. \u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0443\u043A\u043B\u0430\u0434\u043A\u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0437\u0430\u043C\u043E\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F.","\u041F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u0442\u044B\u043A\u0443\u044E\u0442 \u043F\u0430\u043D\u0435\u043B\u0438 \u0438 \u043A\u0440\u0435\u043F\u044F\u0442 \u0438\u0445 \u043F\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0439. \u041E\u0444\u043E\u0440\u043C\u043B\u044F\u044E\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u043A\u0438.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0437\u0430\u043C\u043A\u0438, \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F, \u043A\u0440\u043E\u043C\u043A\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E\u043B\u0438\u043D\u0435\u0439\u043D\u043E\u0441\u0442\u044C \u043A\u0430\u0440\u043D\u0438\u0437\u0430. \u0423\u0434\u0430\u043B\u0435\u043D\u044B \u0441\u0442\u0440\u0443\u0436\u043A\u0430 \u0438 \u0437\u0430\u0449\u0438\u0442\u043D\u0430\u044F \u043F\u043B\u0451\u043D\u043A\u0430.","\u0421\u0442\u043E\u044F\u0447\u0438\u0439 \u0448\u043E\u0432","\u041B\u0438\u0441\u0442 \u043C\u0435\u0442\u0430\u043B\u043B\u0430","\u0421\u043A\u0430\u0442\u044B \u043D\u0430\u043A\u043B\u043E\u043D\u0435\u043D\u044B \u043D\u0430 26\xB0. \u041E\u043A\u043E\u043D\u0447\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C, \u043A\u0440\u0435\u043F\u0451\u0436 \u0438 \u0441\u043D\u0435\u0433\u043E\u0437\u0430\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u043E\u043C."],[3,"\u041A\u043E\u043D\u0451\u043A \u0438 \u0432\u043E\u0434\u043E\u0441\u0442\u043E\u043A","\u041A\u043E\u043D\u0451\u043A \u043F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0435\u0440\u0445\u043D\u0438\u0439 \u0441\u0442\u044B\u043A \u0441\u043A\u0430\u0442\u043E\u0432. \u0416\u0435\u043B\u043E\u0431\u0430 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442 \u0434\u043E\u0436\u0434\u044C \u0438 \u0443\u0432\u043E\u0434\u044F\u0442 \u0435\u0433\u043E \u043E\u0442 \u043E\u043F\u043E\u0440.","\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043A\u043E\u043D\u044C\u043A\u043E\u0432\u044B\u0435 \u0438 \u0442\u043E\u0440\u0446\u0435\u0432\u044B\u0435 \u043F\u043B\u0430\u043D\u043A\u0438 \u0441 \u0443\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u044F\u043C\u0438. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0435 \u0432\u044B\u0445\u043E\u0434\u044B \u0432\u043E\u0437\u0434\u0443\u0445\u0430, \u0441\u0442\u0430\u0432\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u0443 \u043E\u0442 \u0441\u043D\u0435\u0433\u0430 \u043F\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u0443.","\u041D\u0430 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u043A\u0440\u043E\u043D\u0448\u0442\u0435\u0439\u043D\u044B \u043D\u0430\u0432\u0435\u0448\u0438\u0432\u0430\u044E\u0442 \u0436\u0435\u043B\u043E\u0431\u0430, \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u0438\u0445 \u0441 \u0442\u0440\u0443\u0431\u0430\u043C\u0438 \u0438 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u0432\u043E\u0434\u0443 \u043A \u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u043E\u0442\u0432\u043E\u0434\u0430.","\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0441\u0442\u044B\u043A\u0438 \u0438 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F. \u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u043E\u0442\u0432\u043E\u0434 \u0432\u043E\u0434\u044B \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u044B \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.","\u041A\u043E\u043D\u0451\u043A","\u0416\u0435\u043B\u043E\u0431","\u041E\u0441\u043D\u043E\u0432\u043D\u0430\u044F \u043A\u0440\u043E\u0432\u043B\u044F \u0441\u043E\u0431\u0440\u0430\u043D\u0430. \u0414\u0430\u043B\u044C\u0448\u0435 \u0434\u043E\u043C \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043E\u0442 \u0432\u0435\u0442\u0440\u0430 \u0438 \u0443\u0442\u0435\u043F\u043B\u044F\u044E\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u0435."],[4,"\u041E\u043A\u043D\u0430 \u0438 \u0434\u0432\u0435\u0440\u0438","\u0420\u0430\u043C\u044B \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u0451\u043C\u044B. \u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u0443\u044E \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043E\u0442 \u043A\u0440\u044B\u0448\u0438 \u043F\u043E-\u043F\u0440\u0435\u0436\u043D\u0435\u043C\u0443 \u043D\u0435\u0441\u0443\u0442 \u0441\u0442\u0435\u043D\u044B \u0438 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u0438.","\u041F\u043E\u0441\u043B\u0435 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0431\u043C\u0435\u0440\u0430 \u043C\u043E\u043D\u0442\u0430\u0436\u043D\u0438\u043A\u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043E\u043F\u043E\u0440\u044B \u0438 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u043C. \u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u0441\u0442\u0435\u043A\u043B\u043E\u043F\u0430\u043A\u0435\u0442\u044B \u043F\u043E\u0434\u0430\u044E\u0442 \u043F\u043E\u0434\u044A\u0451\u043C\u043D\u044B\u043C \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435\u043C.","\u0423\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F, \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0437\u0438\u0440\u0443\u044E\u0442 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u0438 \u043F\u043E\u0440\u043E\u0433\u0438. \u0412\u043D\u0438\u0437\u0443 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u044E\u0442 \u0432\u044B\u0445\u043E\u0434 \u0432\u043E\u0434\u044B \u043D\u0430\u0440\u0443\u0436\u0443.","\u0421\u0442\u0432\u043E\u0440\u043A\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E, \u0443\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u044F \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E \u0443 \u043F\u043E\u043B\u0430, \u043E\u0442\u043B\u0438\u0432\u044B \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u043F\u043E\u0440\u043E\u0433.","\u0412\u044B\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434","\u042E\u0436\u043D\u043E\u0435 \u043E\u043A\u043D\u043E","\u041D\u0430 \u044D\u0442\u043E\u043C \u0448\u0430\u0433\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0431\u043B\u043E\u043A\u043E\u0432. \u041E\u043F\u043E\u0440\u044B \u043F\u043E\u0434 \u0441\u0442\u0435\u043A\u043B\u043E\u043C \u0438 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u0430."],[4,"\u041F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0438","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u0442\u0435\u043D\u044B \u0434\u0435\u043B\u044F\u0442 \u0434\u043E\u043C \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u0414\u043B\u044F \u043D\u0430\u0433\u043B\u044F\u0434\u043D\u043E\u0441\u0442\u0438 \u043A\u0440\u044B\u0448\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441\u043A\u0440\u044B\u0442\u0430.","\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043E\u043A \u043F\u043E \u0447\u0435\u0440\u0442\u0435\u0436\u0443 \u0438 \u043E\u043F\u043E\u0440\u044B \u043F\u043E\u0434 \u043D\u0438\u043C\u0438. \u0420\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u0438, \u0437\u0430\u043A\u043B\u0430\u0434\u043D\u044B\u0435 \u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439.","\u041C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u043A\u0430\u0440\u043A\u0430\u0441\u044B, \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u043A \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044E \u0438 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0437\u0432\u0443\u043A\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0438. \u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u043A\u0438 \u0438 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F \u0441\u0435\u0442\u0435\u0439 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043E\u0431\u0448\u0438\u0432\u043A\u0443.","\u041F\u0440\u043E\u0445\u043E\u0434\u044B \u0438 \u0434\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0451\u043C\u044B \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0443\u0437\u043B\u044B \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u0442\u044C \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435.","\u041F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0430","\u041F\u0440\u043E\u0451\u043C \u0434\u0432\u0435\u0440\u0438","\u041A\u0440\u044B\u0448\u0430 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u0414\u043B\u044F \u044F\u0441\u043D\u043E\u0441\u0442\u0438 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0433\u043E\u0442\u043E\u0432\u0430\u044F \u0444\u043E\u0440\u043C\u0430 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043E\u043A \u0431\u0435\u0437 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u0442\u043E\u0435\u043A \u0438 \u043E\u0431\u0448\u0438\u0432\u043E\u043A."],[4,"\u0423\u0442\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0442\u043E\u043B\u043A\u0430","\u0422\u0435\u043F\u043B\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E\u0442\u043E\u043B\u043A\u0430. \u0412\u044B\u0448\u0435 \u043D\u0435\u0433\u043E \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0432\u0435\u0442\u0440\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u0447\u0435\u0440\u0434\u0430\u043A.","\u0421 \u0442\u0451\u043F\u043B\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u044B\u0439 \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u044B\u0439 \u0441\u043B\u043E\u0439 \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443. \u041F\u0440\u043E\u043A\u043B\u0435\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F \u043A \u0441\u0442\u0435\u043D\u0430\u043C \u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439.","\u0412 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0443\u0442\u0435\u043F\u043B\u0438\u0442\u0435\u043B\u044C \u0431\u0435\u0437 \u0449\u0435\u043B\u0435\u0439. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043A\u0440\u0430\u044F \u0443 \u043A\u0430\u0440\u043D\u0438\u0437\u0430, \u043B\u044E\u043A \u0438 \u043F\u0443\u0442\u0438 \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u0438.","\u0423\u0442\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0441\u0443\u0445\u043E\u0435 \u0438 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E\u0435, \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u043B\u044B \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B \u0433\u0435\u0440\u043C\u0435\u0442\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u043E\u0433\u043D\u0435\u0437\u0430\u0449\u0438\u0442\u043D\u0430\u044F \u043E\u0431\u0448\u0438\u0432\u043A\u0430.","\u0423\u0442\u0435\u043F\u043B\u0438\u0442\u0435\u043B\u044C","\u041A\u0440\u0430\u0439 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F","\u0414\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430 \u0441\u043A\u0440\u044B\u0442\u044B \u0441\u043A\u0430\u0442\u044B \u0438 \u0444\u0435\u0440\u043C\u044B. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D \u0441\u043B\u043E\u0439 \u0432 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u043D\u0438\u0436\u043D\u0438\u0445 \u043F\u043E\u044F\u0441\u043E\u0432, \u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0440\u0430\u0441\u0447\u0451\u0442\u043E\u043C."],[4,"\u0424\u0430\u0441\u0430\u0434 \u0438 \u043F\u0440\u0438\u0451\u043C\u043A\u0430","\u0417\u0430 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0439 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u043A\u043E\u0439 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0437\u0430\u0437\u043E\u0440 \u0434\u043B\u044F \u043E\u0442\u0432\u043E\u0434\u0430 \u0432\u043B\u0430\u0433\u0438. \u041A\u043E\u0440\u043E\u0431\u043A\u0430 \u0434\u043E\u043C\u0430 \u0441\u043E\u0431\u0440\u0430\u043D\u0430.","\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0448\u0432\u044B \u0421\u0418\u041F \u0438 \u0437\u0430\u0449\u0438\u0442\u0443 \u043E\u0442 \u043E\u0441\u0430\u0434\u043A\u043E\u0432. \u041C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0432\u0435\u0442\u0440\u043E\u0437\u0430\u0449\u0438\u0442\u0443 \u0438 \u043F\u043E\u0434\u0441\u0438\u0441\u0442\u0435\u043C\u0443 \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043F\u0443\u0442\u0451\u043C \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0437\u0430 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u043A\u043E\u0439.","\u041A\u0440\u0435\u043F\u044F\u0442 \u0434\u043E\u0441\u043A\u0438, \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u044E\u0442 \u0443\u0433\u043B\u044B, \u043E\u0442\u043B\u0438\u0432\u044B \u0438 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u044F. \u041E\u0441\u043C\u0430\u0442\u0440\u0438\u0432\u0430\u044E\u0442 \u043D\u0438\u0437 \u0441\u0442\u0435\u043D, \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0435 \u043F\u043E\u0434\u043F\u043E\u043B\u044C\u0435, \u0441\u0432\u0435\u0441\u044B \u0438 \u0432\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434.","\u0421\u043E\u0431\u0440\u0430\u043D\u044B \u0430\u043A\u0442\u044B \u0438 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u0440\u0430\u0431\u043E\u0442. \u0414\u043E \u0437\u0430\u0441\u0435\u043B\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0441\u0435\u0442\u0438, \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F, \u043E\u0442\u0434\u0435\u043B\u043A\u0430 \u0438 \u043F\u0440\u0438\u0451\u043C\u043A\u0430 \u0434\u043E\u043C\u0430.","\u041E\u0431\u043B\u0438\u0446\u043E\u0432\u043A\u0430","\u041F\u0440\u0438\u043C\u044B\u043A\u0430\u043D\u0438\u0435 \u043E\u043A\u043D\u0430","\u0412 \xAB\u042D\u0442\u0430\u043F\u0430\u0445 \u0440\u0430\u0431\u043E\u0442\xBB \u0435\u0441\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u043E\u043A \u0434\u043B\u044F \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439 \u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438."]];var Bi=14724465,Cn=11893574,__=10905142,Du=13934693,Uu=16116695,Ca=16183772,pn=4608603,ke=2504510,Is=8688537,Nu=15033385,Fu=3753296,Ou=4754345,Bu=6.25,zu=4,uc=26*Math.PI/180,zi=Math.tan(uc),mn=3+3.85*zi,hc=(...i)=>new B(...i);function ku({film:i=!1,complete:t=!1}={}){let e=new pe,n=Lu.map(([k,D])=>{let O=new pe;return O.name=D,e.add(O),O}),s=[],r=new Map,o=k=>(r.has(k)||r.set(k,new Be({color:k,roughness:.79,metalness:[ke,pn,Fu].includes(k)?.22:.02})),r.get(k)),a=new He,c=new Pe(1,1,1,24),l=[],h={},f;function p(k,D=[0,1.1,0],O=!1){return f=new pe,f.userData={offset:D,turn:O},n[k].add(f),f}function m(k,D,O,X,ct,lt=1,Et=1,bt=1){let L=new he(k,o(D));return L.position.set(O,X,ct),L.scale.set(lt,Et,bt),L.castShadow=L.receiveShadow=!0,f.add(L),L}function g(k,D,O,X,ct,lt,Et,bt=0){let L=m(a,Et,k,D,O,X,ct,lt);return L.rotation.x=bt,L}function _(k,D,O,X,ct,lt){return m(c,lt,k,D,O,X,ct,X)}function d(k,D,O,X,ct){let lt=hc(...k),Et=hc(...D),bt=Et.clone().sub(lt),L=lt.lerp(Et,.5),ot=g(...L.toArray(),O,bt.length(),X,ct);return ot.quaternion.setFromUnitVectors(hc(0,1,0),bt.normalize()),ot}let u=Array.from({length:6},(k,D)=>-6.1+D*2.44),S=i?Aa.map(k=>(k-4e3)/1e3):[-3.85,-3.85/3,3.85/3,3.85],M=[],x=[];for(let k=0;k<=52;k++){let D=k/52,O=D*2*Math.PI*1.17;for(let[X,ct]of[[.078,0],[.283,0],[.283,.034],[.078,.034]])M.push(Math.cos(O)*X,-2.85+D*.33+ct,Math.sin(O)*X);if(k)for(let X=0;X<4;X++){let ct=4*k+X,lt=4*k+(X+1)%4;x.push(ct-4,lt-4,lt,ct-4,lt,ct)}}let E=new ce;E.setAttribute("position",new Zt(M,3)),E.setIndex(x),E.computeVertexNormals();let w=new Pe(.098,0,.33,24);for(let k of S)for(let D of u){if(p(0,[0,2.32,0],!0).position.set(D,0,k),_(0,-1.696,0,.1,2.272,pn),_(0,-.585,0,.105,.05,Is),_(0,-.555,0,.082,.011,ke),m(w,ke,0,-2.99,0),m(E,pn,0,0,0),p(1,[0,1,0]),_(D,-.64,k,.126,.21,ke),g(D,-.54,k,.38,.04,.38,pn),!i)for(let O of[-1,1])for(let X of[-1,1])_(D+.145*O,-.507,k+.145*X,.021,.027,Is);if(i)for(let O=0;O<2;O++)l.push(p(2,[0,.28,0])),g(D,-.516+.008*O,k,.244,.008,.244,O?3487289:5592146);else g(D,-.512,k,.34,.016,.34,ke)}for(let k of S){let D=p(2);k===3.85&&(h.girder=D),g(0,i?-.364:-.372,k,12.41,i?.28:.264,.216,Bi);for(let O of u)for(let X of[-1,1])g(O,i?-.422:-.423,k+X*.115,.14,.164,.015,pn)}for(let k of[0,5,1,2,3,4]){let D=u[k];p(2);for(let O=1;O<S.length;O++)g(D,i?-.364:-.372,(S[O-1]+S[O])/2,.21,i?.28:.264,S[O]-S[O-1]-.216,13736545)}if(i){for(let k=0;k<10;k++)for(let D of Zn.filter(O=>O.i===k)){let Et=function(bt,L,ot,K,nt){if(!D.port)return g(O,bt,X,K,L,nt,ot);let it=new Gn;it.moveTo(-K/2,-nt/2),it.lineTo(-K/2,nt/2),it.lineTo(K/2,nt/2),it.lineTo(K/2,-nt/2),it.closePath();let rt=new Ei;rt.absarc((D.port.x-6250)/1e3-O,X-(D.port.y-4e3)/1e3,D.port.sleeve/2e3,0,Math.PI*2,!1),it.holes.push(rt),m(new oi(it,{depth:L,bevelEnabled:!1,curveSegments:32}),ot,O,bt-L/2,X).rotation.x=-Math.PI/2};p(3,[0,1.05,0]).userData.id=D.id;let O=(D.x+D.w/2-6250)/1e3,X=(D.y+D.h/2-4e3)/1e3,ct=D.w/1e3,lt=D.h/1e3;Et(-.112,.2,Ca,ct-.11,lt-.11);for(let bt of[-.006,-.218])Et(bt,.012,Du,ct-.003,lt-.003);for(let bt of[-1,1])g(O+bt*(ct-.055)/2,-.112,X,.055,.2,lt-.11,Cn),g(O,-.112,X+bt*(lt-.055)/2,ct,.2,.055,Cn)}for(let k of br){let D=(k.x-6250)/1e3,O=(k.y-4e3)/1e3,X=k.d/2e3;p(4,[0,-.73,0]).userData.id=k.id,_(D,-.32,O,X,1.16,k.id==="\u04121"?Ou:pn),_(D,-.116,O,k.sleeve/2e3,.23,ke),_(D,.261,O,X*.84,.003,ke),g(D,.002,O,k.boot/1e3,.004,k.boot/1e3,ke),_(D,.015,O,X+.004,.03,ke)}}else for(let k=0;k<10;k++){p(3,[0,1.05,0]);for(let D=0;D<3;D++){let O=-5.58+k*1.24,X=D?S[D]:-3.95,ct=D===2?3.95:S[D+1],lt=ct-X,Et=(X+ct)/2;g(O,-.12,Et,1.23,.188,lt-.01,Ca);for(let bt of[-.227,-.013])g(O,bt,Et,1.231,.026,lt-.01,Du);g(O-.589,-.12,Et,.057,.19,lt-.008,Cn),k===9&&g(O+.589,-.12,Et,.057,.19,lt-.008,Cn),D!==1&&g(O,-.12,(D?1:-1)*3.922,1.23,.19,.052,Cn)}}if(!i)for(let[k,D,O,X]of[[2.81,-2.85,.069,Ou],[.63,-2.57,.097,pn]])p(4,[0,.57,0]),_(k,-.48,D,O+.046,1.06,ke),_(k,-.45,D,O,1.75,X),_(k,.42,D,O*1.11,.07,X),_(k,.46,D,O*.8,.012,ke),_(k,.021,D,O+.12,.042,Is);function b(k,D,O,X,ct,lt,Et,bt){if(!(X-O<5e-4||lt<=0))return k==="x"?g((O+X)*.005-Bu,ct+lt/2,D,(X-O)*.01,lt,Et,bt):g(D,ct+lt/2,(O+X)*.005-zu,Et,lt,(X-O)*.01,bt)}let C=[-3.85,3.85,-6.1,6.1];for(let k=0;k<4;k++){let it=function(at,ut,I,T,G){if(G<=T||I<=ut)return;if(i){let st=cc.find(Z=>Z.side===k&&Z.left===Math.round(ut*10)&&Z.right===Math.round(I*10));if(!st)throw Error("\u041D\u0435\u0442 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043A\u0438 "+k+": "+ut+"\u2026"+I);for(let[Z,Mt]of st.panels.entries()){if(!t&&(Mt.id==="\u042106"||Mt.id==="\u042107"))continue;let pt=p(at,[0,1.66,0]);pt.userData.id=Mt.id;let Ct=Mt.x/10,It=(Mt.x+Mt.w)/10;K(Ct+4.8,It-4.8,T,G-T,.15,Ca);for(let dt of[-1,1]){let Tt=K(Ct+.25,It-.25,0,Mt.h/1e3,.012,Z%2?13938041:14727561);Tt.position[D==="x"?"z":"x"]+=dt*.081}K(Ct,Ct+4.8,T,G-T,.15,Cn),K(It-4.8,It,T,G-T,.15,Cn)}return}p(at,[0,1.66,0]);let Y=Math.ceil((I-ut)/124);for(let st=0;st<Y;st++){let Z=ut+st*(I-ut)/Y,Mt=ut+(st+1)*(I-ut)/Y;K(Z+.45,Mt-.45,T,G-T,.152,Ca);for(let pt of[-1,1]){let Ct=K(Z+.5,Mt-.5,T,G-T,.014,st%2?13938041:14727561);Ct.position[D=="x"?"z":"x"]+=pt*.083}K(Z,Z+3.4,T,G-T,.159,Cn),K(Mt-3.4,Mt,T,G-T,.159,Cn)}},[D,O,X,ct,lt,Et]=De[k],bt=C[k],L=D==="x"?i?6.3:6:i?23.7:24,ot=D==="x"?i?1243.7:1244:i?776.3:776,K=(at,ut,I,T,G,Y)=>b(D,bt,at,ut,I,T,G,Y);p(5,[0,.8,0]);let nt=L;for(let[at,ut]of[...Et.filter(I=>!I[2]),[ot,0]])K(nt,at,0,.07,i?.15:.155,Bi),nt=at+ut;p(9,[0,.74,0]),K(L,ot,2.72,.08,i?.15:.19,Bi);let rt=k===0||k===2?7:8;k===1&&(L=i?6.3:6,it(6,L,i?128:111,.07,2.72),L=i?128:111),k===2&&!i&&(it(6,652,ot,.07,2.72),ot=652);for(let[at,ut,I,T,G]of[...Et,[ot,0]]){let Y=at-(ut?7:0);if(it(rt,L,Y,.07,2.72),!ut)break;let st=I*.01,Z=(I+T)*.01,Mt=p(rt);i&&G==="patio"&&(h.jambs=Mt);for(let Ot of[at-7,at+ut])K(Ot,Ot+7,.07,i?Z-.07:2.65,i?.174:.182,Cn);I&&(it(rt,at,at+ut,.07,st-.055),i&&p(rt),K(at,at+ut,st-.055,.055,.18,Bi));let pt=p(rt,[0,1.2,0]);i&&G==="patio"&&(h.lintel=pt);let Ct=i?7:0;K(at-Ct,at+ut+Ct,Z,2.72-Z,i?.174:.182,12747588);let It=p(17,D==="x"?[0,0,k?1.8:-1.8]:[k===2?-1.8:1.8,0,0]);G==="patio"&&(h.frame=It);let dt=G&&G!="patio";K(at,at+ut,st,T*.01,.07,dt?8738102:9286590);let Tt=ut>220?3:ut>100?2:1;for(let Ot=0;Ot<=Tt;Ot++){let Nt=at+(ut-6)*Ot/Tt;K(Nt,Nt+6,st,T*.01,.236,ke)}for(let Ot of[st,Z-.06])K(at,at+ut,Ot,.06,.237,ke);L=at+ut+7}let tt=(at,ut,I,T)=>{if(ut<=at||T<.001)return;let G=K(at,ut,I,T,.048,12683598);G.position[D==="x"?"z":"x"]+=(k%2?1:-1)*.126;for(let Y=at;Y<ut-1;Y+=14){let st=K(Y,Y+1,I,T,.008,8934961);st.position[D==="x"?"z":"x"]+=(k%2?1:-1)*.151}},ht=D==="x"?0:30;for(let[at,ut,I,T]of[...Et,[D==="x"?1250:770,0]])p(20,D==="x"?[0,0,k?1:-1]:[k===2?-1:1,0,0]),tt(ht,at,0,2.8),ut&&(tt(at,at+ut,0,I*.01),tt(at,at+ut,(I+T)*.01,2.8-(I+T)*.01)),ht=at+ut}for(let[k,D,O]of[[6,[-5.48,1.94,3.75],[-4.55,.04,1.98]],[6,[-5.98,2.04,3.06],[-4.1,.04,2.9]],[7,[-5.98,2,-1.8],[-4.3,.04,-1.8]],[7,[-2.44,2,-3.75],[-2.44,.04,-2.05]],[8,[1.76,2,3.75],[1.76,.04,2.05]],[8,[5.98,2,-2.5],[4.41,.04,-2.5]]])s.push(p(k,[0,.7,0])),d(D,O,.07,.07,Nu);let y=Array.from({length:16},(k,D)=>-6.1+D*12.2/15);for(let[k,D]of y.entries()){p(k?11:10,[0,1.8,0]),g(D,2.875,0,.107,.15,7.88,Bi);for(let O of[-1,1]){let X=O*3.85;d([D,mn,0],[D,mn-zi*4.4,O*4.4],.108,.158,Bi),d([D,mn,0],[D,2.9,O*1.28],.086,.1,12683858),d([D,2.9,O*1.28],[D,mn-2.4*zi,O*2.4],.086,.1,12683858),g(D,2.92,X,.115,.23,.18,Is);for(let[ct,lt]of[[2.92,O*1.28],[mn-2.4*zi,O*2.4]])g(D,ct,lt,.12,.17,.19,Is)}if(g(D,mn-.018,0,.12,.19,.3,Is),k===0){s.push(p(10,[0,1,0]));for(let O of[-1.84,1.84])d([D,3.94,O],[-3.87,.05,O],.086,.086,Nu)}if(k){p(11,[0,.55,0]);for(let O of[-2.4,0,2.4])d([y[k-1],mn-zi*Math.abs(O)-.14,O],[D,mn-zi*Math.abs(O)-.14,O],.075,.08,12089917)}}for(let k of[-1,1]){p(11,[0,.62,0]);for(let D of[-1,1])d([D*5.96,2.96,3.6*k],[0,mn-.09,.06*k],.077,.089,__)}let v=new Gn;v.moveTo(-3.98,2.795),v.lineTo(0,mn+.04),v.lineTo(3.98,2.795),v.closePath();let A=new oi(v,{depth:.07,bevelEnabled:!1}),P=(k,D=0)=>mn-Math.abs(k)*zi+D;for(let k of[-1,1]){p(12,[k*1.3,.1,0]);let D=m(A,14197347,k===1?6.18:-6.25,0,0);D.rotation.y=Math.PI/2;for(let X=-27;X<28;X++){let ct=X*.14,lt=P(ct)-2.81;g(k*6.253,2.8+lt/2,ct,.012,lt,.014,10052656)}g(0,2.735,4.36*k,13.3,.22,.07,7428158);let O=(X,ct,lt,Et,bt,L,ot)=>g(X,P(ct,L),ct*k,lt,bt,Et/Math.cos(uc),ot,k*uc);for(let X=0;X<4;X++)p(13,[0,1.05,.32*k]),O(0,3.85-X*1.1,13.3,1.099,.022,.103,X%2?8229781:8887968);for(let X of[...y,-6.55,6.55])p(14,[0,.77,0]),O(X,2.2,.073,4.4,.065,.154,Bi);for(let X=0;X<13;X++)p(14,[0,.7,0]),O(0,.1+X*.35,13.3,.115,.052,.222,14394470);for(let X=0;X<26;X++){let ct=.5115384615384616,lt=-6.65+ct*(X+.5);p(15,[0,1.22,k*.25]),O(lt,2.21,ct-.002,4.42,.022,.267,Fu),O(lt-ct/2+.011,2.21,.025,4.42,.05,.303,2635329)}p(16,[0,.72,0]),O(0,.09,13.41,.21,.043,.346,ke);for(let X of[-6.65,6.65])O(X,2.2,.062,4.47,.205,.211,ke);g(0,2.89,4.49*k,13.38,.114,.177,pn);for(let X of[-6.05,6.05])p(16,[0,0,k*.8]),d([X,2.88,4.49*k],[X,2.41,4.08*k],.107,.11,pn),_(X,1.06,4.08*k,.062,2.77,pn),d([X,-.32,4.08*k],[X,-.51,4.4*k],.103,.104,pn)}for(let[k,D,O,X,ct,lt]of De.slice(4)){let Et=D;for(let[bt,L,ot,K]of[...lt,[X,0]]){p(18,[0,1.5,0]);let nt=(O+ct/2)/100-(k==="x"?zu:Bu);b(k,nt,Et,bt,0,2.7,.1,Uu),L&&b(k,nt,bt,bt+L,K/100,2.7-K/100,.1,Uu),Et=bt+L}}for(let k=0;k<15;k++)p(19,[0,1,0]),g(-5.6933+k*12.2/15,2.826,0,.8,.237,7.61,15123324);let N=n[6].children;i||N.splice(1,0,N.splice(2,1)[0]);let z=n[7].children,F=z.filter(k=>!s.includes(k)&&k.children[0].position.z===-3.85),H=z.filter(k=>!s.includes(k)&&!F.includes(k)),J=z.filter(k=>s.includes(k));z.splice(0,z.length,...i?H.reverse():H,J[0],...F.slice(0,4),J[1],...F.slice(4));let U=n[8].children,$=U.filter(k=>!s.includes(k)&&k.children[0].position.z===3.85),j=U.filter(k=>!s.includes(k)&&!$.includes(k)),gt=U.filter(k=>s.includes(k));U.splice(0,U.length,...$.slice(0,6),gt[0],...$.slice(6),j[0],gt[1],...j.slice(1));let Dt=new Be({vertexColors:!0,roughness:.84}),St=new Sn({color:3749420,transparent:!0,opacity:.22}),kt=new Set;return n.forEach((k,D)=>k.children.forEach(O=>{let X=[],ct=[];for(let bt of O.children){bt.updateMatrix();let L=bt.geometry.index?bt.geometry.toNonIndexed():bt.geometry.clone();L.applyMatrix4(bt.matrix),L.deleteAttribute("uv");let ot=bt.material.color,K=new Float32Array(L.attributes.position.count*3);for(let nt=0;nt<K.length;nt+=3)ot.toArray(K,nt);if(L.setAttribute("color",new Ae(K,3)),X.push(L),D<13&&bt.geometry===a&&bt.scale.length()>.36){let nt=new er(L);ct.push(nt)}kt.add(bt.geometry)}if(!X.length)return;O.clear();let lt=Tr(X),Et=new he(lt,Dt);Et.castShadow=Et.receiveShadow=!0,O.add(Et),ct.length&&O.add(new wi(Tr(ct),St));for(let bt of[...X,...ct])bt.dispose();O.userData.initial=O.position.clone()})),kt.forEach(k=>k.dispose()),r.forEach(k=>k.dispose()),{root:e,levels:n,temp:s,pads:l,featured:h}}function Ra(i=!1,t=!0,e=!0,n=null){let s=new pe,r={},o={};s.scale.setScalar(.01),s.name="\u0411\u043E\u0440 100";let a=["\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u0421\u0442\u0435\u043D\u044B \u0438 \u043F\u0440\u043E\u0451\u043C\u044B","\u041A\u0440\u043E\u0432\u043B\u044F","\u041E\u0431\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430"].map(_=>{let d=new pe;return d.name=_,s.add(d),d}),c=0,l=3291195,h=16118506,f=13408613,p=15130576,m=8951681;function g(_,d,u,S,M,x,E=h,w=0){if(S<=0||M<=0||x<=0)return;let b=r[E]??=new Be({color:E,roughness:.84,transparent:E===10012377,opacity:E===10012377?.44:1}),C=o[w]??=w?new Pe(.5,.5,1,24):new He,y=new he(C,b);return y.scale.set(S,x,M),y.position.set(_+S/2-625,u+x/2,d+M/2-400),y.castShadow=y.receiveShadow=!b.transparent,a[c].add(y),y}g(0,0,-28,1250,800,26,9734782);for(let _=0;_<40;_++)g(0,_*20,-2,1250,20,2,[14993314,15323311,15060139][_%3]);if(g(355,30,0,625,270,1,13290438),g(985,30,0,235,165,1,13290438),c=1,De.forEach(([_,d,u,S,M,x],E)=>{let w=d,b=i||!e?280:116;function C(y,v,A,P,N,z=0,F=M){if(P<=A||A>=b||v<=0)return;let H=Math.min(P,b)-A,J=_=="x"?[y,u+z,A,v,F,H]:[u+z,y,A,F,v,H];if(g(...J,N),N===h&&E<4){let U=[-1.6,M,-1.6,M][E];C(y,v,A,P,f,U,1.6);for(let $=y+2;$<y+v;$+=14)C($,1,A,P,10054724,U+(U<0?-.3:1.55),.45)}N===h&&P>=b&&(J[2]=b,J[5]=1.4,g(...J,l))}for(let[y,v,A,P,N]of[...x,[S,0]]){if(C(w,y-w,0,b,h),w=y+v,!v)break;if(C(y,v,0,A,h),C(y,v,A+P,b,h),!N||N=="patio"){if(n&&N==="patio")for(let F of[y,y+2*v/3])C(F,v/3,A,A+P,10012377,14,2);else C(y,v,A,A+P,10012377,14,2);C(y,v,A,A+6,l,10,10),C(y,v,A+P-6,A+P,l,10,10);let z=v>220?3:v>100?2:1;for(let F=0;F<=z;F++)C(y+(v-6)*F/z,6,A,A+P,l,10,10)}else if(n){let z=E===0?l:12028512;for(let F of[-1,1]){let H=F<0?-1.5:M;for(let J of[y-6,y+v-2])C(J,8,0,P+6,z,H,1.5);C(y+2,v-4,P-2,P+6,z,H,1.5)}for(let F of[y,y+v-2])C(F,2,0,P,z);C(y,v,P-2,P,z)}else E===0&&C(y,v,0,P,6313031,12,7)}}),c=2,i){let _=26*Math.PI/180;for(let d of[-1,1]){let u=440/Math.cos(_),S=g(-40,400+d*220-u/2,280+180*Math.tan(_),1330,u,12,l);S.rotation.x=d*_;for(let E=0;E<26;E++){let w=g(-6+E*50,400+d*220-u/2,280+180*Math.tan(_)+10,2.2,u,4,4278603);w.rotation.x=d*_}for(let E=0;E<29;E++){let w=d===1?400+E*14:400-(E+1)*14,b=Math.max(0,Math.tan(_)*(400-E*14));for(let C of[-1.6,1250])g(C,w,280,1.6,14,b,f)}let M=new Gn;M.moveTo(-400,280),M.lineTo(0,280+400*Math.tan(_)),M.lineTo(400,280),M.closePath();let x=new he(new oi(M,{depth:28,bevelEnabled:!1}),r[f]);x.rotation.y=Math.PI/2,x.position.x=d<0?-625:597,x.castShadow=!0,a[2].add(x)}}if(c=3,t)for(let[_,d,u,S,M,x]of Yn){let E=(w,b,C,y=0)=>g(d,u,w,S,M,b,C,y);if(_=="rug")n||E(0,2,13221549);else if(_=="plant"){E(1,38,12619106,1);for(let w=0;w<8;w++){let b=g(d+S*.28,u+M*.33,31,S*.45,M*.35,36+w%3*8,w%2?6849874:5398840,1);b.rotation.order="YXZ",b.rotation.y=w*2.39,b.rotation.x=.24+w/8,b.position.x+=Math.sin(w*2.39)*S*.28,b.position.z+=Math.cos(w*2.39)*M*.28}}else if(_=="bed"||_=="child")E(2,34,f),E(36,18,h),_=="bed"?(g(d+71,u,54,S-71,M,7,m),g(d+14,u+9,54,38,67,13),g(d+14,u+85,54,38,67,13)):(g(d,u+61,54,S,M-61,7,13737082),g(d+10,u+9,54,S-20,34,11));else if(_=="sofa"){E(0,40,p),g(d+(x==90?0:S-18),u,40,18,M,43,13616308);for(let w of[u,u+M-14])g(d,w,40,S,14,21,p);for(let w=0;w<3;w++)g(d+(x==90?18:0),u+15+w*(M-28)/3,40,S-18,(M-28)/3-2,9,15722972)}else if(["desk","chair","coffee","table","bench"].includes(_)){let w=_=="desk"||_=="table"?71:40;E(w,6,_=="chair"?14269080:f,_=="coffee"||_=="table"?1:0);for(let b of[.21,.79])for(let C of[.21,.79])g(d+S*b-2,u+M*C-2,0,4,4,w,7492672);if(_=="chair"){let b=g(d,u+M/2-2,46,S,4,38,f);b.rotation.y=-x*Math.PI/180||0,b.position.z+=Math.cos((x||0)*Math.PI/180)*M*.43,b.position.x-=Math.sin((x||0)*Math.PI/180)*S*.43}_=="desk"&&g(d+32,u+9,77,64,5,39,l)}else _=="tank"||_=="toilet"?E(0,_=="tank"?145:42,h,1):_=="shower"?(E(0,6,h),g(d+S-2,u,7,2,M,170,10012377)):_=="tv"?(E(0,38,f),g(d+5,u+15,46,6,M-30,85,l)):_=="cab"||_=="fridge"?E(1,i||!e?210:103,_=="cab"?13941143:12568259):_=="night"?E(0,44,f):(E(1,83,14537926),E(84,5,h),_=="counter"&&g(d+6,u+32,89,47,63,2,l),_=="kitchen"&&g(d+19,u+9,89,69,40,2,8886941))}return n&&n({house:s,layers:a,box:g}),s}var{cos:we,sin:ge,PI:Ue,abs:fc,pow:x_}=Math;function wr(i,t,e,n=0){let s=new Tn(1,48,22),r=s.attributes.position,o=(a,c)=>Math.sign(a)*x_(fc(a),c);for(let a=0;a<r.count;a++){let c=r.getX(a),l=r.getY(a),h=r.getZ(a),f=o(c,.42),p=o(h,.42),m=1-.048*Math.exp(-l*l*24),_=(ge(f*14+n)*we(p*7)+.5*ge(p*18+n))*(f*f+p*p)*.046;r.setXYZ(a,f*i*.5*m,e*.5*(o(l,.77)+_-.055*we(3*p+f)),p*t*.5*m)}return s.computeVertexNormals(),s}function ki(i,t,e,n){let s=new ve(1,1,76,72).rotateX(-Ue/2),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)+.5,c=r.getZ(o)*2,l=Math.min(1,Math.max(0,(a-.05)/.9)),h=Math.max(0,fc(a-.5)-.45)*31,f=i>90?6.6:2.6,p=fc(c),m=Math.max(0,(p-.77)/.23),g=Math.sign(c)*(Math.min(p/.77,1)*t*.5+ge(m*1.5)*5),_=e*(1-we(m*1.55)),d=ge(l*32+c*4+n)*1.12+we(23*c+l*5)*.49+ge(c*10+l*15)*.71,u=2.3*Math.exp(-((l-.055)**2)*400),S=ge(14*l+3*we(c*5+n))+ge(19*c+8*l+ge(3*c))+ge(44*c+12*l+n)*.34,M=f*(we(h)-1)-f*.44*m*m,E=(i>90?.71:.53)*(S*.94+d*(.55+p*.48)+u*.78);r.setXYZ(o,(l-.5)*i+Math.sign(a-.5)*ge(h)*f*.55+1.5*ge(c*4+n)+.74*we(11*c+l),M+E-_,g+Math.sign(c)*m*d*.68)}return s.computeVertexNormals(),s}function Vu({add:i,box:t,cyl:e,plant:n,vase:s}){let r=(l,h,f,p,m)=>i(new bn(p.map(([g,_])=>new mt(g,_)),36),m,l,h,f),o=(l,h,f)=>{let[p,m,g]=l[0],_=new Vn(l.map(([d,u,S])=>new B(d-p,S-g,u-m)));i(new ai(_,24,h,8),f,p,m,g)};function a(l,h,f,p){r(l,h,f,[[0,0],[3.3,0],[4.3,1],[4.55,8],[4.5,8.35],[4.12,8.35],[3.9,.8],[0,.8]],p),o([[l+4,h,f+6.6],[l+7,h,f+7],[l+7.6,h,f+4.4],[l+4,h,f+1.3]],.51,p),e(l,h,f+6.8,4.14,.12,"coffee")}function c(l,h,f,p,m,g,_){let d=ge(g),u=we(g);t(l-p/2,h-1.6,f-m/2,p,3.2,m,"walnut",.65,0,g),t(l+d*1.7-p/2+1.2,h+u*1.7-.16,f-m/2+1.2,p-2.4,.32,m-2.4,"ivory",0,0,g),i(new ve(p-12,m-12,9,10),_,l+d*1.94,h+u*1.94,f,0,g)}c(32,598,172,129,75,Ue/2,"hills"),c(32,139,159,80,97,Ue/2,"dunes"),c(718.4,562,157,49,66,-Ue/2,"dunes"),c(718.4,621,157,49,66,-Ue/2,"hills"),c(504,32,158,52,79,0,"hills"),c(564,417.6,154,54,71,Ue,"hills"),c(631,417.6,154,54,71,Ue,"dunes"),o([[1042,38,92],[1042,38,114],[1042,41,120],[1042,53,120],[1042,58,113]],1.25,"brass"),e(1042,58,111,1.72,4,"metal");for(let l=0;l<11;l++){let h=2.4*l,f=12+8*ge(l*3.6),p=29+9*we(l*2.7),m=u=>[983+we(h)*(2+f*u*u),401+ge(h)*(2+f*u*u),96+p*u];o([m(0),m(.36),m(.75),m(1)],.168,"olive");for(let u=1;u<=6;u++){let[S,M,x]=m(.16+.12*u),E=h+(u%2?1:-1)*1.3,w=new ve(1,1,4,6),b=w.attributes.position;for(let C=0;C<b.count;C++){let y=b.getY(C)+.5,v=b.getX(C);b.setXYZ(C,v*4.4*(.01+ge(y*Ue)**.63),y*6.8,ge(y*Ue)*.91-v*v*.9)}w.computeVertexNormals(),i(w,u%3?"olive":"foliage",S,M,x,.85+.4*we(u+l),E,u*.09)}let[g,_,d]=m(1);if(l%3)for(let u=0;u<3;u++){let S=g+we(2.1*u)*1.34,M=_+ge(2.1*u)*1.34,x=d+.67*u;for(let E=0;E<6;E++){let w=E*Ue/3;i(new Tn(1,6,4).scale(.57,.24,1.08),"ivory",S+ge(w)*.98,M+we(w)*.98,x,-.51,w)}e(S,M,x,.48,.56,"ochre")}}for(let l=0;l<4;l++){let h=l*Ue/2,f=983+we(h)*36,p=401+ge(h)*36;e(f,p,74.06,17,.32,"basket"),r(f,p,74.4,[[0,0],[8,0],[13,1.8],[13,2.2],[11.3,2],[8,1],[0,1]],"ceramic"),r(f,p,75.5,[[0,0],[5,0],[8.6,3.7],[8.4,4],[8,3.8],[5,.6],[0,.6]],"sageGlaze");let m=f-ge(h)*15,g=p+we(h)*15;t(m-10,g-.65,74.45,20,1.3,.55,"steel",.25,0,-h);let _=f+ge(h)*14,d=p-we(h)*14;t(_-9,d-3,74.4,18,6,.86,"linen",.38,0,-h)}a(962,382,74.1,"ivory"),a(1004,420,74.1,"sageGlaze"),t(1155,111,147,65,182,4,"oak",.7),t(1160,111,146.5,1.8,181,.55,"led"),t(1216,102,89,3.6,189,57,"stone");for(let l=0;l<4;l++)t(1157,104+l*49.7,76,.88,40,1.4,"brass"),t(1157.6,93+l*50,42,.73,48,.5,"walnut");for(let l=0;l<5;l++)t(994+l*46,96,76,33,1.7,1.1,"brass"),t(992+l*46,96,42,41,.8,.42,"walnut");for(let l=0;l<4;l++)e(1180,142+19*l,151,7,18+l%2*6,l%2?"ceramic":"sageGlaze"),e(1180,142+19*l,169+l%2*6,7.2,1.5,"oak");n(1183,259,151,13,56),t(1209,215,89,3.5,34,40,"oak",1.5,0,0,.13),t(1203,238,89,3.5,27,32,"walnut",1.5,0,0,.15),r(1183,245,89,[[0,0],[9,0],[15,9],[14.5,9.5],[13.7,9],[8,1],[0,1]],"ivory");for(let l=0;l<6;l++)i(new Tn(4.4,14,9),l%2?"pear":"ochre",1183+we(2.4*l)*8,245+ge(2.4*l)*7,97+l*.42);for(let l of[122,155])t(1035,95,l,2,3,23,"steel",.8);for(let[l,h,f]of[[237,63,1],[594,733,-1]]){a(l+9,h+f*7,76,"ceramic"),i(new Tn(1,18,10).scale(3.6,1.75,5.7),"metal",l-24,h+f*13,77.4),e(l+13,h-f*16,f<0?90:76,3.8,10,"sageGlaze");for(let p=0;p<6;p++)e(l+13+we(p)*2,h-f*16+ge(p)*2,f<0?93:79,.43,14+p*.7,p%2?"oak":"metal",.38,0,.08*we(p))}n(143,48,76,9,38),n(498,755,90,7,32),t(34,184,139,21,79,3.1,"oak",.5),n(45,236,142,8,47);for(let l=0;l<6;l++)t(36,189+l*4.6,142,16,4,19+l%3*3,["sage","clay","walnut"][l%3]);for(let l of[489,711])t(34.1,l-8,73,1.1,16,8,"metal",.5);for(let[l,h]of[[361,260],[1219,344],[786,259],[349,229]])t(l-1,h,100,2,8,8,"cream",.46),t(l-1.16,h+1,101,2.32,6,6,"ivory",.36);for(let[l,h,f]of[[228,50,1],[591,750,-1]]){let p=f<0?90:76;e(l,h,p,8,.95,"metal"),e(l,h,p+.8,1,109-p,"brass"),o([[l,h,109],[l,h+f*3,113],[l-11,h+f*8,113],[l-13,h+f*9,110]],.82,"brass"),e(l-13,h+f*9,102,3,8.5,"metal",7.9),e(l-13,h+f*9,101.9,7.3,.16,"led")}t(565,30,.5,2.4,264.5,264,"tile"),t(565,30,.5,220,1.9,146,"tile"),t(782,30,.5,2.5,264.5,264,"tile"),t(565,30,.5,220,265,.65,"tile"),t(663,30,6,2.8,2,195,"metal"),t(663,129,6,2.8,1.6,195,"metal"),t(663,30,199,2.8,102,2,"metal"),t(567,127,198,98,2,2,"metal"),t(582,33,6.1,4,81,.32,"metal"),o([[580,35,96],[579,50,59],[574,78,60],[574,85,128]],1.03,"steel"),e(574,85,128,1.75,27,"steel"),e(574,85,151,4.7,3,"metal",4.7,0,Ue/2),t(567.5,93,108,13,34,2,"metal",.6);for(let l=0;l<3;l++)e(573,99+10*l,110,3.3,14+l*2,l===1?"ivory":"amber"),e(573,99+10*l,124+l*2,1.62,3,"metal");for(let l=0;l<2;l++)t(568.8,176+l*37,120,6,34,2,"brass",.5),t(572,178+l*37,60,5.5,30,61,l?"linen":"sage",2),t(577,178+l*37,101,.8,30,20,l?"linen":"sage",.35);o([[773,224,89],[773,224,110],[769,224,113],[755,224,113],[752,224,108]],1.35,"brass"),r(752,224,89,[[0,0],[13,0],[18.5,10],[18.4,11],[17.6,11],[16.5,10],[6,2],[0,2]],"ceramic"),e(752,224,91.1,2.1,.4,"steel"),e(757,258,89,3.9,15,"amber"),e(757,258,104,1.8,3.8,"brass"),t(757,257,107,6,1.7,1.4,"brass"),t(778,184,112,3.5,85,85,"oak",1.3),t(777,184,197,4,85,1.5,"led");for(let l=0;l<3;l++)t(729,190,20+l*20,2,85,.5,"walnut");for(let[l,h,f]of[[19.2,1.35,"steel"],[15.6,2.4,"black"],[13.8,.46,"steel"]])i(new Hn(l,h,10,40),f,941,99.6,40);i(new Hn(4,.45,8,24),"steel",958,98.8,72),t(957.8,99,74,.4,.5,1.65,"ivory"),t(907,33,136,68,33,3.5,"oak",.65);for(let l=0;l<3;l++)t(915,38,139.5+l*6,33,24,5.9,l%2?"sage":"linen",2.45);for(let l of[957,967])e(l,53,139.5,4,17,"ivory"),e(l,53,156.5,2,3,"sageGlaze");for(let l of[819,845])o([[l,64,146],[l,64,162],[l,44,168],[l,34,168]],1.4,"steel"),e(l,64,150,2.5,4,"brass");for(let l of[8,137])e(833,64,l,26.35,1,"steel");t(821,89,91,24,3,14,"metal",1),t(825,92,95,10,1,5,"greenGlass"),e(840,93,96,2.7,1.5,"steel",2.7,Ue/2);for(let[l,h,f]of[[22,96,"steel"],[19,97,"black"],[15,98,"greenGlass"]])e(941,h,40,l,2,f,l,Ue/2);for(let l=0;l<4;l++)e(941+l*3,96,69,1.05,1,"steel",1.05,Ue/2);t(360,158,218,58,80,3,"oak",.65);for(let l=0;l<3;l++)e(549,82+24*l,156,1.65,13,"metal",1.65,0,Ue/2);s(376,213,221,7,20,"sageGlaze")}var dc=[{id:"Workshop",name:"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",rect:[-15.4,-4.2,4.3,5.4]},{id:"Sauna",name:"\u0411\u0430\u043D\u044F",rect:[-11,-18.7,4.6,4.8]},{id:"Guesthouse",name:"\u0413\u043E\u0441\u0442\u0435\u0432\u043E\u0439 \u0434\u043E\u043C\u0438\u043A",rect:[3.6,-18.7,8,4.6]}],Gu=[[-16.8,-14,6],[-6.3,-7.2,3.9],[-9.35,-.75,3.55],[-3.6,-2.5,2.88],[11.3,-14,4.7],[15,-19,4.2],[17,-12,3.3],[15.2,21.3,3.8],[-17,17.8,4.8],[-24,-6,5],[-23,13,6]],Hu=[[-6,23],[-4.3,23],[.52,16],[2.5,10],[2.44,4.91],[1.45,.4],[4.18,-4.4],[5,-9.6],[-9,-13.1],[-12.68,-2.5],[-10.78,4.86],[-7.4,5.47],[-2.25,5.83],[9.7,21],[-12.7,7.06],[.23,21]];var Wu=Array.from({length:7},(i,t)=>{let e=t*2*Math.PI/7;return[7.6+Math.sin(e)*2,-7.6+Math.cos(e)*2,e]});var Xu=[9.9,2.7,6.12,5.31],$n=(i,t)=>[-25-100*i,1800-100*t];var qu=([i,t,e,n])=>[...$n(i+e/2,t+n/2),e*100,n*100];var y_=dc.map(({rect:[i,t,e,n]})=>[i,t+n/2+.8,e,1.6]);var ov=[[780,366,145],[306,482,222],[475,486,141],[278,242,323],[624,248,20],[483,80,180],[855,245,9],[460,364,90],[988,854,180],[...$n(5.96,2.04),276],[...$n(4.3,-6.5),257],[...$n(-11.8,1.35),340],[...$n(-13.1,3.8),152],[...$n(-10.2,-10.65),174],[...$n(3.5,-9.6),180],[988,704,180]],Yu=[315,-280,350,280],Zu=[730,800,490,260],Er=[];for(let[i,t,e,n,s,r]of De){let a=function(c){c>o&&Er.push(i==="x"?[o,e,c-o,s]:[e,o,s,c-o])},o=t;for(let[c,l,h,,f]of r){if(h||!f)continue;let p=f==="patio"?l/3+3:3;a(c+p),o=c+l-p}a(n)}var av=Er.concat(Yn.filter(([i])=>i!=="rug").map(([,i,t,e,n])=>[i,t,e,n])),v_=[...dc.map(i=>i.rect),[16.9,14,2.46,5.25],...[12,14,16].map(i=>[12.4,i,3.55,1.22]),...[3.23,6.81].map(i=>[i,17.65,1.92,4.32]),...[1.32,5,8.68].flatMap(i=>[14.62,20.18].map(t=>[i,t,.17,.17])),[-12.66,-15.86,1.12,.54],[6.4,-15.58,1.65,.67]].map(qu),lv=[...Gu.map(([i,t,e])=>[i,t,e*.019]),...Hu.map(([i,t])=>[i,t,.075]),...Wu.map(([i,t])=>[i,t,.48]),[7.6,-7.6,.76],[5.42,2.8,.47],[-8.61,8.44,.47],[-11.41,8.44,.47],[-9.35,8.35,.25]].map(([i,t,e])=>[...$n(i,t),e*100+20]),cv=Er.concat(v_),[hv,uv,fv,dv]=Xu;var{sin:_e,cos:We,PI:ye}=Math,fi=B,M_=12091731,S_=3423036,b_=15130577,T_=16118506,Ju={hills:[16777215,.82],dunes:[16777215,.82],ivory:[16775402,.48],coffee:[3481105,.14],tile:[15657700,.36,220],basket:[13675899,.89,35],steel:[10658980,.29,70,.63],sageGlaze:[6387562,.22],amber:[8865316,.24],greenGlass:[3427408,.14,60,.26],pear:[10266946,.49],ochre:[14850085,.56],deck:[12095078,.65,190],oak:[15124120,.52,180],walnut:[9990734,.48,145],floor:[12887684,.49,201],paint:[16645109,.86,250],stone:[15131096,.39,218],rug:[14273974,.92,52],linen:[15854557,.88,46],sage:[8754050,.85,60],clay:[12942161,.89,64],upholstery:[14537403,.91,72],metal:[3619386,.28,80,.47],ceramic:[16776698,.26,100],led:[16770751,.32],device:[1382427,.18,60,.23],brass:[14064976,.32,60,.68],screen:[1317660,.17,100,.32],glass:[13492717,.09],black:[1382683,.6],mat:[6838088,.92,40],foliage:[5796408,.52],olive:[8689233,.52],cream:[15458509,.6],exterior:[11697230,.65,160],shade:[10049842,.77,135]},w_=new Map([[M_,"oak"],[13408613,"exterior"],[10054724,"shade"],[12028512,"oak"],[S_,"metal"],[3291195,"metal"],[b_,"cream"],[T_,"paint"],[10012377,"glass"]]);function Ia(i,t,e,n,s){n=Math.min(n,i*.49,t*.49,e*.49);let r=m=>Math.ceil(m/s)+(n?4:0),o=new He(i,t,e,r(i),r(t),r(e));if(!n)return o;let a=o.attributes.position,c=o.attributes.normal,l=new fi,h=new fi,f=new fi(i/2,t/2,e/2);function p(m,g){let _=r(g*2),d=Math.round((m/g+1)*_*.5);return d<2?-g+n*d*.5:d>_-2?g-n*(_-d)*.5:(g-n)*((d-2)/(_-4)*2-1)}for(let m=0;m<a.count;m++){l.fromBufferAttribute(a,m);for(let g of["x","y","z"])l[g]=p(l[g],f[g]),h[g]=zl.clamp(l[g],n-f[g],f[g]-n);l.sub(h).normalize(),c.setXYZ(m,l.x,l.y,l.z),h.addScaledVector(l,n),a.setXYZ(m,h.x,h.y,h.z)}return o}function $u(){let i=new Map,t=new Se,e=513,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function s(d,u,S,M,x,E=0,w=0,b=0){t.position.set(S-625,x,M-400),t.rotation.set(E,w,b,"YXZ"),t.updateMatrix();let{position:C,normal:y,uv:v}=d.attributes,A=Ju[u]?.[2]||100,P=new fi,N=new fi,z=n();if(u==="hills"||u==="dunes"||u==="foliage"||u==="olive")d.applyMatrix4(t.matrix);else if(u!=="linen"&&u!=="upholstery"&&u!=="clay"&&u!=="sage"&&u!=="rug"&&u!=="mat"){d.applyMatrix4(t.matrix);for(let F=0;F<C.count;F++){P.fromBufferAttribute(y,F),N.fromBufferAttribute(C,F);let H=Math.abs(P.x)>.7?N.z:N.x,J=Math.abs(P.y)>.7?N.z:N.y;(u==="floor"||u==="deck"||u==="walnut"||u==="oak"&&x<0)&&([H,J]=[J,H]),v.setXY(F,H/A+(u==="oak"||u==="walnut"?z:0),J/A)}}else{d.computeBoundingBox();let F=d.boundingBox.getSize(new fi);for(let H=0;H<C.count;H++)if(N.fromBufferAttribute(C,H),d.type==="BoxGeometry"){let J=d.groups.findIndex($=>H<=d.index.getX($.start+$.count-2)),U=Math.floor(J/2);v.setXY(H,(U===0?N.z:N.x)/A,(U===1?N.z:N.y)/A)}else d.type==="SphereGeometry"?v.setXY(H,(N.x+.25*N.y)/A,(N.z+.19*N.y)/A):v.setXY(H,v.getX(H)*(F.x+F.y)/A,v.getY(H)*(F.z+F.y)/A);d.applyMatrix4(t.matrix)}return i.has(u)||i.set(u,[]),i.get(u).push(d),d}function r(d,u,S,M,x,E,w="cream",b=0,C=0,y=0,v=0){let A=w==="deck"?20:w==="rug"?6:w==="stone"?7:Math.min(M,E,x)<3?20:8;return s(Ia(M,E,x,b,A),w,d+M/2,u+x/2,S+E/2,C,y,v)}function o(d,u,S,M,x,E,w=M,b=0,C=0,y=1){let v=M<1.6?8:M<7?14:36;return s(new Pe(M,w,x,v,Math.ceil(x/9)).scale(1,1,y),E,d,u,S+x/2,b,0,C)}let a=Ra(!0,!1,!1,()=>{});for(let d of a.children.slice(1,3))for(let u of d.children){let S=w_.get(u.material.color.getHex())??"metal",{x:M,y:x,z:E}=u.position,{x:w,y:b,z:C}=u.scale;if(u.geometry.type!=="BoxGeometry"){let y=u.geometry.clone();y.setIndex(Array.from({length:y.attributes.position.count},(v,A)=>A)),s(y,S,625+M,400+E,x,u.rotation.x,u.rotation.y)}else s(Ia(w,b,C,0,S==="paint"?8:S==="exterior"?18:48),S,625+M,400+E,x,u.rotation.x,u.rotation.y)}s(new ve(1250,800,145,94).rotateX(ye/2),"paint",625,400,270),s(Ia(1250,28.6,800,0,85),"stone",625,400,-14.7);function c(d,u,S,M,x,E){s(new ve(S,M,Math.ceil(S/5),Math.ceil(M/5)).rotateX(-ye/2),E,d+S/2,u+M/2,x)}c(0,0,1250,800,0,"floor"),c(355,30,625,270,.3,"stone"),c(985,30,235,165,.3,"stone");for(let[d,u,S,M]of Er)M===10||M===30?r(d,u-1,0,S,M+2,7,"cream"):r(d-1,u,0,S+2,M,7,"cream");for(let[d,u,S,M]of[Yu,Zu])for(let x=0;x<M;x+=14)r(d,u+x,-14,S,Math.min(13.55,M-x),14,"deck");r(438,30,1,5,97,217,"metal"),r(443,110,85,4,3,44,"brass",.6),r(446,42,.65,83,56,.7,"mat");for(let d of[401,564])r(d,-8,140,11,6,36,"metal",.6),r(d+2,-9,143,7,2,30,"led");r(437,-2,0,3,32,220,"metal"),r(536,-2,0,3,32,220,"metal"),r(438,-2,217,100,32,3,"metal"),r(435,-2,0,106,32,.8,"metal");for(let[d,u,S,M]of[[110,20,150,90],[635,20,80,150],[1040,20,120,105],[135,735,150,90],[485,735,150,90]])r(d-2,u,M-3,S+4,u===20?15:45,3,"oak",.5);r(30,467,0,3,277,113,"walnut");for(let d=0;d<46;d++)r(33,468+d*6,1,1,5,112,"oak");for(let d of[492,714])o(57,d,104,.42,166,"metal"),o(57,d,95,6,14,"brass",11),o(57,d,94.9,10,.5,"led");function l(d,u,S,M,x){let E=[];for(let b=0;b<48;b++){let C=b*ye/24,y=v=>Math.sign(v)*Math.pow(Math.abs(v),.27);E.push(new fi(y(We(C))*(M/2-.6),0,y(_e(C))*(x/2-.6)))}let w=new Vn(E,!0);s(new ai(w,56,.36,6,!0),"upholstery",d,u,S)}function h(d,u,S,M,x,E){let w=[[0,0],[.65,0],[.86,.02],[1,.25],[.92,.56],[.46,.78],[.4,.85],[.4,1],[.31,1],[.29,.8],[0,.7]];s(new bn(w.map(([b,C])=>new mt(M*b,x*C)),24),E,d,u,S)}function f(d,u,S,M,x){let E=[[0,0],[.66,0],[.71,.02],[.85,.21],[.94,.52],[1,.93],[1,1],[.91,1],[.91,.92],[0,.91]];if(s(new bn(E.map(([w,b])=>new mt(w*M,x*.26*b)),42),"cream",d,u,S),o(d,u,S+x*.248,M*.893,.4,"mat"),x>100){for(let w=0;w<3;w++){let b=w*2.39+u*.01,C=x*(.68-w*.089),y=A=>new fi(_e(b)*M*(.09+.57*A*A),C*A,We(b)*M*(.09+.57*A*A)),v=new Vn([y(0),y(.5),y(1)]);s(new ai(v,15,.68,7),"walnut",d,u,S+x*.246);for(let A=0;A<12;A++){let P=.21+A*.071,N=y(P),z=b+A*2.4,F=(.9+n()*.45)*M*(1.28-.4*P),H=P*.8+.11+n()*.4,J=new ve(1,1,6,12),U=J.attributes.position;for(let $=0;$<U.count;$++){let j=U.getY($)+.5,gt=U.getX($),Dt=.59*F*(.01+_e(ye*j)**.78),St=(.08*Math.abs(gt)+.016*_e(j*17+A)*gt)*_e(ye*j);U.setXYZ($,Dt*gt,F*(j*H-.82*j*j+St),F*j*(1.12-.46*P))}J.computeVertexNormals(),s(J,A%4?"foliage":"olive",d+N.x,u+N.z,S+x*.246+N.y,0,z,.3*_e(z))}}return}for(let w=0;w<20;w++){let b=w*2.3999,C=(.5+n()*.45)*x,y=M*(.45+n()*.89),v=new ve(1,1,4,9),A=v.attributes.position;for(let P=0;P<A.count;P++){let N=.5+A.getY(P),z=A.getX(P),F=M*.78*(.02+Math.sin(ye*N)**.72);A.setXYZ(P,F*z,C*(N-.39*N*N+z*z*.1),y*N*N*1.35)}v.computeVertexNormals(),s(v,w%3?"foliage":"olive",d+_e(b)*M*.23,u+We(b)*M*.23,S+x*.22,0,b)}}function p(d,u,S){for(let M=0;M<3;M++){let x=M*.102;r(d,u,S+M*3,20,27,3,["mat","clay","sage"][M],.2,0,x),r(d-.1,u+.2,S+M*3+.4,20.2,26.6,2.2,"cream",0,0,x)}}function m(d,u,S,M,x=!1){let E=new ve(1,1,86,38),w=E.attributes.position;for(let b=0;b<w.count;b++){let C=w.getX(b),y=w.getY(b)+.5,v=C*S*(1.28-.35*y)+_e(C*35+y*5)*.8;w.setXYZ(b,v,y*M+1.8+We(34*C)*.6,_e(C*39+y*.65+We(C*13)*.53)*4.6+_e(81*C-y)*1.27+We(11*C+y*2)*2.1+_e(C*130+y*3)*.44)}E.computeVertexNormals(),s(E,"linen",d,u,0,0,x?-ye/2:0);for(let b=-3;b<=3;b++)s(new Hn(2.35,.4,5,14),"brass",d+(x?0:5.7*b),u+(x?5.7*b:0),265.5,0,x?0:ye/2)}for(let[d,u]of[[135,285],[485,635],[838,1138]]){r(d-37,748,265,u-d+74,3,3,"metal");for(let S of[d-11,u+10])m(S,748,40,265)}for(let d of[381,722])m(1205,d,42,265,!0);r(1204,354,265,3,402,3,"metal");for(let[d,u,S,M,x,E=0]of Yn){let w=u+M/2,b=S+x/2,C=(y,v,A,P=0)=>r(u,S,y,M,x,v,A,P);if(d==="plant"&&f(w,b,0,M*.29,126),d==="rug"){C(.1,1.1,"rug");for(let y of[5,8]){for(let v of[u+y,u+M-y])r(v,S+y,1.2,.9,x-2*y,.15,"cream");for(let v of[S+y,S+x-y])r(u+y,v,1.2,M-2*y,.9,.15,"cream")}}if(d==="sofa"){let y=E===90;for(let P of[u+10,u+M-10])for(let N of[S+10,S+x-10])o(P,N,0,3,12,"walnut",2);C(10,21,"upholstery",6);let v=y?u:u+M-16;r(v,S,25,16,x,50,"upholstery",6);for(let P of[S,S+x-15])r(u,P,21,M,15,42,"upholstery",6);let A=(x-30)/3;for(let P=0;P<3;P++){let N=S+15+P*A;r(u+(y?14:0),N,28,M-14,A-.6,17,"upholstery",6),l(w+(y?7:-7),N+(A-.6)/2,40.5,M-14,A-.6),r(v+(y?13:-13),N,42,19,A-.6,42,"upholstery",8,0,0,y?.16:-.16)}for(let P of[1,-1])s(wr(45,45,19,P),P>0?"sage":"clay",w+(y?0:4),b+P*(x/2-39),62,P*.15,P*.24,y?1.18:-1.18);if(!y){let P=new ve(1,1,44,28),N=P.attributes.position;for(let z=0;z<N.count;z++){let F=N.getX(z)+.5,H=N.getY(z),J=Math.min(1,Math.max(0,(F-.49)*9)),U=_e(H*24+F*6)+.6*_e(H*37-F*3)+.35*We(H*60);N.setXYZ(z,53-51*Math.min(1,F/.5)-8*_e(J*ye/2)+U*J,1.6*U*(1-J)-7*(1-We(J*ye/2))-Math.max(0,F-.6)*83,48*H+_e(F*6)*2.5)}P.computeVertexNormals();for(let z=0;z<42;z++){let F=z/41-.5,H=_e(F*24+6)+.6*_e(F*37-3)+.35*We(F*60),J=4+n()*2.2;o(u-6+H,b+48*F+_e(6)*2.5,7.4-J,.36,J+.45,"sage",.52,.23*_e(z*1.6),.14*We(3*z))}s(P,"sage",u,b,47.5)}}if(d==="bed"||d==="child"){let y=d==="child";if(C(6,25,"oak",2),C(30,21,"linen",6),y)s(wr(75,49,21),"linen",w,S+27,59,.11),s(ki(x-50,M,29,.3),"clay",w,S+52+(x-50)/2,58,0,-ye/2),s(ki(24,M+7,28,2),"linen",w,S+75,63,0,-ye/2),s(ki(46,M+7,32,1),"rug",w,S+x-34,63,0,-ye/2);else{for(let v of[-1,1])s(wr(55,74,22,v),"linen",u+34,b+v*38,60,0,v*.06,-.25),s(wr(47,65,21,v+.6),"upholstery",u+43,b+v*35,72,.06,v*.1,-.38);s(ki(M-57,x,31,2),"linen",u+59+(M-57)/2,b,60),s(ki(33,x+7,29,3),"linen",u+78,b,65),s(ki(60,x+7,35,3.8),"sage",u+M-39,b,65)}}if(d==="night"&&(C(5,42,"walnut",1),r(u+M,S+1,19,1,x-2,1,"metal"),S>600?p(u+10,S+6,47):h(w,b,47,7,19,"ceramic")),d==="table"||d==="coffee"){let y=d==="table",v=y?74:38,A=M*.5,P=[[0,-4],[A-3,-4],[A-.7,-2.6],[A,-1.7],[A,-.75],[A-.46,-.1],[A-1,0],[0,0]];s(new bn(P.map(N=>new mt(...N)),72).scale(1,1,x/M),"oak",w,b,v),o(w,b,0,M*.17,v-4,"walnut",M*.28,0,0,x/M);for(let N=0;N<52;N++){let z=N*2*ye/52,F=new Pe(.98,1.36,v-6,7),H=F.attributes.position;for(let J=0;J<H.count;J++){let U=.5-H.getY(J)/(v-6);H.setXYZ(J,H.getX(J)+M*(.169+.11*U)*We(z),H.getY(J),H.getZ(J)+x*(.169+.11*U)*_e(z))}F.computeVertexNormals(),s(F,"walnut",w,b,v/2-1.3)}y?h(w,b,v,10,26,"cream"):(p(u+18,S+25,v),o(w+16,b+17,v,7,7,"ceramic",3),o(w+16,b+17,v+7,6,.1,"mat"))}if(d==="chair"){let y=-E*ye/180;for(let P of[-1,1])for(let N of[-1,1])o(w+P*15,b+N*15,0,2.1,43,"walnut",1.45,-N*.12,P*.12);r(u+1,S+1,40,M-2,x-2,6,"oak",2),r(u+2,S+2,45,M-4,x-4,5,"sage",2);for(let P of[-1,1])o(w+_e(y)*17.3+We(y)*P*15,b+We(y)*17.3-_e(y)*P*15,44,1.28,30,"walnut");let v=Ia(45,15,3.8,1.7,3),A=v.attributes.position;for(let P=0;P<A.count;P++){let N=A.getX(P)/22.5;A.setXYZ(P,A.getX(P),A.getY(P)-N*N*1.4,A.getZ(P)-N*N*7)}v.computeVertexNormals(),s(v,"oak",w+_e(y)*21,b+We(y)*21,75,-.13,y);for(let P of[-1,1])o(w+P*15,b,21,1.18,30,"walnut",1.18,ye/2)}if(d==="desk"||d==="bench"){let y=d==="desk"?76:46;C(y-4,4,"oak",1);for(let v of[u+6,u+M-6])for(let A of[S+6,S+x-6])o(v,A,0,2.4,y-4,"walnut",1.8);if(d==="desk"){let v=S<200?-1:1,A=v>0?90:y;r(w-12,b-7+v*10,A,24,14,1,"metal"),o(w,b+v*11,A,2,22,"metal"),r(w-32,b-1+v*11,A+12,64,3,38,"device",1),r(w-18,b-5-v*14,y,36,11,1.2,"metal",.45);for(let P=0;P<4;P++)for(let N=0;N<13;N++)r(w-17+N*2.6,b-4.4-v*14+P*2.5,y+1.2,2.2,1.9,.35,"black");p(u+7,S+17,y)}else C(y,6,"sage",2)}if(d==="tv"&&(C(10,30,"walnut",1.5),r(u+2,S+9,61,4,x-18,86,"device",1.3),r(u+6,S+10,62,.25,x-20,84,"screen"),p(u+7,S+9,40),h(w,S+x-17,40,10,17,"cream")),d==="cab"&&C(1,210,"walnut"),d==="shower"&&(C(0,6,"stone"),r(u+M-2,S,7,2,x,191,"glass")),d==="tank"&&o(w,b,0,M*.49,146,"ceramic"),d==="toilet"&&o(w,b,0,M*.42,42,"ceramic",M*.27,0,0,.62),d==="fridge"&&C(0,211,"metal",2),d==="washer"&&C(0,87,"ceramic",1),["sink","kitchen","counter"].includes(d)){if(C(6,d==="kitchen"?66:79,"walnut"),d!=="kitchen"&&C(85,4,"stone",.7),d==="counter"){r(u+5,S+34,89,49,60,1,"device",.35);for(let y of[-1,1])for(let v of[-1,1])s(new Hn(9,.2,4,28),"cream",w+11*y,S+64+15*v,90.1,ye/2)}if(d==="kitchen"){for(let[y,v,A,P]of[[0,0,20,x],[86,0,M-86,x],[20,0,66,10],[20,50,66,x-50]])r(u+y,S+v,85,A,P,4,"stone",.2);r(u+20,S+10,72,66,40,1,"metal");for(let[y,v,A,P]of[[20,10,66,1],[20,49,66,1],[20,11,1,38],[85,11,1,38]])r(u+y,S+v,73,A,P,16.3,"metal",.4);o(u+53,S+29,73,4,.4,"steel"),o(u+53,S+29,73.4,2.7,.1,"black"),f(u+108,S+24,89,10,39);for(let y=0;y<3;y++)o(u+155+y*17,S+15,89,7,14+y*5,"ceramic")}}}for(let[d,u,S,M,x]of Yn)if(d!=="rug"){if(d==="shower"&&(r(u+14,S,94,4,5,114,"metal",1.2),r(u+14,S,206,4,31,3,"metal"),r(u+4,S+20,203,24,24,3,"metal",1),r(u+4,S+2,98,24,5,5,"metal")),d==="cab"){let E=M>x,w=u===306||u===931||u===327?u-1:u+M,b=Math.ceil(Math.max(M,x)/53);for(let C=0;C<b;C++)if(E)r(u+C*M/b,S+x,5,M/b-.6,1,204,"oak");else{let y=S+C*x/b;r(w,y,5,1,x/b-.65,204,"oak"),r(w-1,y+6,91,3,1.5,26,"metal")}}if(d==="sink"&&r(u+1,S+4,85,46,x-8,3.9,"stone",.9),d==="toilet"&&(r(u+48,S,41,17,40,43,"ceramic",3.3),r(u+50,S+14,84,6,12,1,"metal"),o(u+26,S+20,42,22,3,"ceramic",22,0,0,.81),o(u+26,S+20,45,20,.48,"cream",20,0,0,.78),o(u+26,S+20,45.48,22,1.44,"ceramic",22,0,0,.81),r(u+41,S+12,45,5,16,2,"steel",.72)),d==="washer"&&(r(u+5,S+x+2,69,20,1,8,"metal"),o(u+47,S+x+3,72,4,2,"metal",4,ye/2),r(u-1,S+x,2,M,2,83,"ceramic"),o(u+30,S+x+3,40,20,5,"device",20,ye/2)),d==="kitchen"){for(let E=0;E<5;E++)r(u+E*46,S+x,7,45.4,1,73,"oak"),(E===0||E===4)&&r(u+E*46,S,144,45.4,35,83,"cream");o(u+54,S+6,89,2.2,7,"brass")}if(d==="counter")for(let E=0;E<4;E++)r(u-1,S+E*50,7,1,49.4,73,"oak");d==="fridge"&&r(u,S+x,149,M,1,1,"metal")}for(let[d,u,S,M,x,E]of[[135,784,150,90,140,-1],[485,784,150,90,140,-1],[110,16,150,90,140,1],[1040,16,120,105,125,1]]){let w=d+S/2;for(let b of[w-5,w+4])r(b,u-2,M+5,1.3,4,x-10,"metal",.35);r(w-1.6,u+E*5-1,M+x*.5-5,3.2,2,10,"metal",.55),o(w,u+E*7,M+x*.5,1.12,6,"metal",1.12,ye/2),o(w,u+E*10,M+x*.5-11,.98,12,"metal")}for(let d of[932,1041]){o(d,761,77,.9,53,"metal");for(let u of[81,126])o(d,770,u,1,18,"metal",1,ye/2)}for(let[d,u]of[[485,164],[220,363],[630,363],[200,166],[666,144],[884,162],[186,590],[552,588],[1104,202],[820,537],[1110,630]])o(d,u,268,7,2,"cream"),o(d,u,267.8,5.6,.2,"led");o(983,400,190,.45,80,"black");let g=[[23,172],[24,172.6],[22,174],[17,176.8],[13,180],[10,184],[8,188],[6,189],[2,189],[2,193],[0,193]];s(new bn(g.map(d=>new mt(...d)),64),"metal",983,400,0),o(983,400,171.85,24,.82,"brass"),o(983,400,188,4.4,5,"brass"),o(983,400,171.65,23,.15,"led");for(let[d,u,S,M,x]of[[554,173,68,82,-1],[731,700,62,81,1]]){r(d-1,u-S/2,115,2,S,M,"walnut"),r(d+x*1.1-.3,u-S/2+2,117,.6,S-4,M-4,"cream");for(let E=0;E<3;E++){let w=new tr(S*(.15+E*.02),48);s(w,["clay","sage","walnut"][E],d+x*(1.55+E*.1),u+(E-1)*S*.13,115+M*(.67-.18*E),0,x*ye/2)}}Vu({add:s,box:r,cyl:o,plant:f,vase:h});let _=new pe;_.scale.setScalar(.01);for(let[d,u]of i){let[S,M,,x=0]=Ju[d],E=Tr(u),w=new Be({color:S,roughness:M,metalness:x});w.name=d,["foliage","olive","linen","clay","sage","rug"].includes(d)&&(w.side=sn),d==="glass"&&Object.assign(w,{transparent:!0,opacity:.043,depthWrite:!1}),d==="led"&&w.emissive.set(16767900).multiplyScalar(3);let b=new he(E,w);b.castShadow=b.receiveShadow=d!=="glass",_.add(b)}return _}var jt=(...i)=>new B(...i),E_=new He;function Rn(i,t,e,n,s,r,o=1,a=1,c=1){let l=new he(t,e.isMaterial?e:new Be({color:e,roughness:.83}));return l.position.set(n,s,r),l.scale.set(o,a,c),l.castShadow=l.receiveShadow=!0,i.add(l),l}var gn=(i,...t)=>Rn(i,E_,...t);function Ku(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Ks(n);return s.colorSpace=Oe,s.anisotropy=4,s}function ju(){let i=[];for(let n of[-6.25,6.25])i.push(jt(n,.04,4.14),jt(n,.04,5.25),jt(n-.15,.04,5.15),jt(n+.15,.04,4.85));for(let n of[-4,4])i.push(jt(-6.39,.04,n),jt(-7.5,.04,n),jt(-7.4,.04,n+.15),jt(-7.1,.04,n-.15));i.push(jt(-7.25,.04,-4.18),jt(-7.25,.04,4.18),jt(-6.43,.04,5),jt(6.43,.04,5));function t(n,s,r,o){let a=(p,m)=>jt((p-625)/100,.04,(m-400)/100),c=a(n,s),l=a(n+r,s),h=a(n+r,s+o),f=a(n,s+o);i.push(c,l,l,h,h,f,f,c)}for(let[n,s,r,o,a,c]of De){let l=s;for(let[h,f]of[...c,[o,0]])n==="x"?t(l,r,h-l,a):t(r,l,a,h-l),l=h+f}for(let[,n,s,r,o]of Yn)t(n,s,r,o);return new wi(new ce().setFromPoints(i),new Sn({color:2307124,transparent:!0}))}function pc(i=!1){let t=new pe;if(i){gn(t,9149286,0,-.52,0,180,.35,180);for(let s=0;s<90;s++){let r=s*2.39996,o=11+s*19%14,a=Math.cos(r)*o,c=Math.sin(r)*o,l=3+Math.sin(s)*1.3;gn(t,6374185,a,l/2,c,.2,l,.2);for(let h=0;h<4;h++)Rn(t,new ds(1,1,12),[4677430,4742977,7702611,9871965][h],a,l*(.59+.42*h),c,(.74-h*.1)*l,l,(.74-h*.1)*l)}return t}gn(t,9598042,0,-1.24,0,18,.48,13),gn(t,10265982,0,-.96,0,18,.095,13);for(let s=0;s<17;s++)gn(t,s%2?12091731:12816219,3.63,-.11,4.05+.139*s,4.9,.13,.135);for(let s of[1.32,3.63,5.94])gn(t,7557435,s,-.53,5.98,.14,.82,.14);for(let s=0;s<5;s++)gn(t,12627348,3.65,-.19-.16*s,6.17+.28*s,1.96,.14,.28);let e=new ds(1,1,12),n=new Pe(.065,.105,1,7);for(let[s,r,o]of[[-7.8,3.7,1],[-7,5,.65],[-8,-.25,1.3],[-7.45,-4.8,1.45],[7.8,-4.6,1.26],[7.6,-2.5,.9],[6,-5.45,.85],[3,-5.53,1.17],[-2,-5.35,1.4],[-3.73,-5.23,.9]]){Rn(t,n,5850674,s,.3*o,r,1,2.4*o,1);for(let a=0;a<4;a++)Rn(t,e,[4742209,5335889,6979933,8557162][a],s,-.85+(1.4+a*.65)*o,r,(1.05-.14*a)*o,1.85*o,(1.05-.14*a)*o).rotation.y=a*.59}for(let s=0;s<24;s++)Rn(t,new hr(1,0),s%2?8227657:6058835,-6+s*.28,-.85,4.82+.31*Math.sin(s),.52,.38+.24*Math.cos(s),.47);return t}function Qu(){let{w:i,h:t,t:e,x:n}=Jn.find(_=>_.id==="\u041201"),s=jt((n+i/2-6250)/1e3,t/2e3,-3.85),r=new pe,o=new pe;r.position.copy(s);let a=812,c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Ku(512,1024,_=>{_.fillStyle="#ca965e",_.fillRect(0,0,512,1024);for(let d=0;d<22e3;d++)_.save(),_.translate(c()*512,c()*1024),_.rotate(c()*Math.PI),_.fillStyle=["#a47b4999","#ebc68e9d","#c58d568c","#f7d8a489","#82573550"][d%5],_.fillRect(0,0,4+c()*22,c()*5),_.restore()}),h=new Be({map:l,roughness:.95}),f=gn(r,15920867,0,0,0,i/1e3,t/1e3,(e-24)/1e3),p=[-1,1].map(_=>gn(r,h,0,0,.081*_,i/1e3,t/1e3,.012)),m=Ku(512,230,_=>{_.fillStyle="#bc3916",_.fillRect(0,0,512,230),_.fillStyle="#fff9eb",_.font="bold 105px sans-serif",_.fillText("\u041201",30,119),_.font="30px sans-serif",_.fillText("967 \xD7 2 800 \xD7 174",32,194);for(let d=0;d<44;d++)_.fillRect(280+4*d,35,c()*3+1,85)}),g=Rn(r,new ve,new nn({map:m}),.03,.86,-.091,.68,.306);g.rotation.y=Math.PI,r.add(o),gn(o,3619900,0,0,-.41,.4,.32,.38),gn(o,15165224,0,.12,-.4,.42,.12,.43);for(let[_,d,u,S]of[[.113,.12,-.18,7634042],[.03,.14,-.066,4474440]])Rn(o,new Pe(_,_,d,24),S,0,0,u).rotation.x=Math.PI/2;return{group:r,origin:s,foam:f,sides:p,label:g,router:o}}var A_=[["\u042D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430",13724437,2.36,[[538,107,538,356,169,356,169,100],[169,356,169,655],[538,356,1100,356,1100,103],[565,356,565,673],[861,356,861,110],[1100,356,1100,602]]],["\u0412\u043E\u0434\u0430",1209291,.6,[[887,-8,887,146,612,146,612,75],[742,146,742,223],[740,146,740,73],[887,146,1030,146,1030,57],[945,146,945,65],[842,146,842,68]]],["\u0413\u043E\u0440\u044F\u0447\u0430\u044F \u0432\u043E\u0434\u0430",12862009,.87,[[810,68,810,165,629,165,629,78],[757,165,757,264],[810,165,1048,165,1048,57]]],["\u041A\u0430\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F",5584768,-.24,[[699,-8,699,252,757,252],[699,83,618,83],[699,100,750,100],[699,252,1080,252,1080,62],[959,252,959,65]]],["\u0412\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u044F",34428,2.7,[[855,-8,855,348,203,348,203,142],[203,348,203,616],[529,348,529,598],[855,348,981,348,981,605],[896,-8,896,186,678,186],[896,186,1086,186,1086,96],[896,186,896,235]]]];function tf(){return A_.map(([i,t,e,n],s)=>{let r=new pe,o=[],a=new nn({color:t}),c=new nn({color:16775641}),l=new Tn(.068,10,8);for(let h of n){let f=[];for(let m=0;m<h.length;m+=2)f.push(jt((h[m]-625)/100,e,(h[m+1]-400)/100));s===0&&f.push(f.at(-1).clone().setY(.45)),s===3&&f.push(f.at(-1).clone().setY(.4));let p=new gs;for(let m=1;m<f.length;m++){let g=f[m-1],_=f[m],d=g.clone().lerp(_,.5),u=[.043,.055,.05,.077,.089][s];Rn(r,new Pe(u,u,g.distanceTo(_),10),a,...d.toArray()).quaternion.setFromUnitVectors(jt(0,1,0),_.clone().sub(g).normalize()),p.add(new ms(g,_))}for(let m of f)Rn(r,l,a,...m.toArray(),1.42,1.42,1.42);o.push([Rn(r,l,c,0,0,0),p])}return r.traverse(h=>{h.castShadow=!1}),{group:r,flow:o,name:i}})}var mc=i=>Math.max(0,Math.min(i,1)),_n=(i,t,e)=>i+(t-i)*e;function re(i,t,e){let n=mc((i-t)/(e-t));return n*n*(3-2*n)}var Ps=[["\u0421\u0432\u0430\u0438",[0,1],-2.8],["\u041E\u0431\u0432\u044F\u0437\u043A\u0430",[2],-1.6],["\u041F\u043E\u043B",[3,4],-.68],["\u0421\u0442\u0435\u043D\u044B",[5,6,7,8,9,17,18,20],.34],["\u0424\u0435\u0440\u043C\u044B",[10,11,12,19],2.08],["\u041A\u0440\u043E\u0432\u043B\u044F",[13,14,15,16],3.7]],C_=[[.08,.22],[.17,.23],[.21,.32],[.29,.43],[.38,.43],[.4,.46],[.43,.49],[.45,.63],[.47,.65],[.63,.69],[.72,.76],[.74,.81],[.77,.82],[.8,.85],[.82,.87],[.85,.94],[.9,.95],[.62,.73],[.55,.7],[.7,.74],[.91,1]],R_=new Jt(15003120);function ef(i){let t=new Sr({alpha:!0,antialias:!0,powerPreference:"low-power"});t.shadowMap.enabled=!0,t.shadowMap.type=pr;let e=new us,n=new Ie(26,1,.04,250),s=new Ri(16773081,2.25);s.position.set(6,15,9),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:48}),s.shadow.mapSize.set(1536,1536),s.shadow.bias=-33e-5,s.shadow.normalBias=.018;let r=new ys(16775920,14803420,1.66),o=new Ri(13756415,.72);o.position.set(-5,7,-10);let a=new he(new ve(90,90),new xs({opacity:.139}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0;let{root:c,levels:l,temp:h}=ku({film:!0,complete:!0});for(let St of h)St.removeFromParent();let f=pc(),p=ju(),m=Qu(),g=tf(),_=Ra(!1,!0,!0),d=_.children[3],u=_.children[0],S=g.map(St=>St.group),M=new nn({transparent:!0,opacity:.043,depthWrite:!1,color:7503227}),x=new Sn({transparent:!0,opacity:.08,depthWrite:!1,color:3754053}),E=new nn({transparent:!0,opacity:.08,depthWrite:!1,color:8485221}),w=new Be({color:15162914}),b=[];for(let[St,kt]of l.entries()){let k=Ps.findIndex(([,D])=>D.includes(St));for(let[D,O]of kt.children.entries()){let[X,ct]=O.children;b.push({i:St,section:k,obj:O,body:X,lines:ct,ink:ct?.material,mat:X.material,j:D/Math.max(1,kt.children.length-1)})}}let C=b.find(St=>St.obj.userData.id==="\u041201"),y=new pe;y.add(...S),e.add(s,r,o,a,c,f,p,m.group,_,y);let v,A,P,N,z=document.createElement("canvas"),F=z.getContext("2d");i.prepend(t.domElement,z),z.hidden=!0,z.style.pointerEvents="none";let H=i.querySelector(".t-ring"),J=new dr;function U(St,kt){J.setFromCamera(new mt(St*2-1,1-kt*2),n);let k=J.intersectObjects(b.filter(D=>D.obj.visible).map(D=>D.body),!1)[0];return k?b.find(D=>D.body===k.object).section:-1}function $(St,kt,k,D,O,X,ct=26){n.aspect=v/A,n.fov=ct;let lt=D/(2*Math.tan(ct*Math.PI/360));n.position.set(St+Math.sin(O)*Math.cos(X)*lt,kt+Math.sin(X)*lt,k+Math.cos(O)*Math.cos(X)*lt),n.lookAt(St,kt,k),n.updateProjectionMatrix(),n.updateMatrixWorld()}function j(St,kt){return Math.max(St,kt*A/v)}function gt(){if(v=i.clientWidth,A=i.clientHeight,!v||!A)return!1;let St=Math.min(devicePixelRatio,1.7,Math.sqrt(2e6/(v*A)));return(t.domElement.width!==Math.floor(v*St)||t.domElement.height!==Math.floor(A*St))&&(t.setDrawingBufferSize(v,A,St),z.width=t.domElement.width,z.height=t.domElement.height),!0}function Dt(St,kt){if(!gt())return;let{chapter:k,t:D,turn:O,tilt:X,focus:ct,mode:lt,layer:Et}=St,bt=k===1?St.spread??re(D,0,.52):0,L=k===3,ot=k===4,K=L&&lt===2,nt=K&&Et>=0;t.clippingPlanes=[],t.shadowMap.enabled=!K,e.background=null,s.intensity=2.25,r.intensity=1.66,a.visible=!K,a.position.y=-3.18-bt*2.8,P&&(P.visible=N.visible=!1),z.hidden=H.hidden=!0,_.visible=ot,u.visible=!0,_.children[1].visible=!1,d.visible=!0,f.visible=!1,f.scale.y=1,y.visible=L;for(let[rt,{group:tt,flow:ht}]of g.entries()){tt.visible=!nt||rt===Et-3;for(let[at,ut]of ht){at.visible=!St.reduced;let I=kt*27e-5%1;ut.getPoint(rt===3?1-I:I,at.position)}}if(m.group.visible=k===2&&D<.84,p.visible=k===0&&D<.38||ot&&D<.54,c.visible=!0,p.visible){let rt=ot?re(D,-.06,.22):re(D,-.14,.085);p.geometry.setDrawRange(0,2*Math.floor(p.geometry.attributes.position.count*rt/2)),p.material.opacity=ot?1-re(D,.28,.54):1-re(D,.1,.38)}for(let rt of b){let{i:tt,section:ht,obj:at,lines:ut,body:I,mat:T,j:G}=rt;if(at.position.copy(at.userData.initial),at.rotation.y=0,at.scale.setScalar(1),at.visible=!0,I.material=T,ut&&(ut.visible=!0,ut.material=rt.ink),k===0){let[Y,st]=C_[tt],Z=re(D,Y+(st-Y)*.64*G,Y+(st-Y)*(.36+.64*G));if(at.visible=Z>0,tt===0)at.position.y=(1-Z)*2.65,at.rotation.y=(1-Z)*Math.PI*5;else{let[Mt,pt,Ct]=at.userData.offset;at.position.addScaledVector(jt(Mt,pt,Ct),(1-Z)*1.6)}Z<.22&&(at.scale.y=Math.max(.005,Z/.22))}else if(k===1){if(at.position.y+=Ps[ht][2]*bt,tt===20){let[Y,,st]=at.userData.offset;at.position.x+=Y*bt*1.6,at.position.z+=st*bt*1.6}ct>=0&&ht!==ct&&(I.material=E,ut&&(ut.visible=!1))}else if(k===2){let Y=re(D,.69,.79),st=re(D,.79+.11*G,.865+.11*G);at.visible=tt<=5&&Y>0||tt>=6&&tt<=9&&st>0,tt<=5?at.position.y-=(1-Y)*3.2:at.position.y+=(1-st)*1.55,rt===C&&(at.visible=D>=.84,at.position.y=0,I.material=w)}else if(L)K&&(Et===0&&tt===20||Et===1&&[5,6,7,8,9,18].includes(tt)||Et===2&&[10,11,12,14].includes(tt)||Et===8&&tt<3||(I.material=M,at.visible=tt<=9||tt===17||tt===18,ut&&(ut.material=x)));else{let Y=re(D,.22,.52);at.visible=[5,6,7,8,9,17,18,20].includes(tt)&&Y>0,at.scale.y=Math.max(.001,Y)}}let it=[];if(k===0){let rt=re(D,.015,.31),tt=re(D,.81,.97);D<.115&&(it=[["12,5 \u043C",jt(0,.04,5),0],["8 \u043C",jt(-7.25,.04,0),1]]),f.visible=tt>0,f.position.y=-2.3*(1-tt),a.position.y=_n(-3.18,-1.5,tt),$(0,_n(0,.64,tt),0,j(12.8+tt*4.5,19+tt*6),.53*rt+.29*Math.sin(D*3.1)+O,1.56-rt*1.05+X)}if(k===1){let rt=re(D,0,.22);f.visible=rt<1,f.position.y=-3.6*rt,f.scale.y=1-rt*.99,a.position.y=_n(-1.5,-3.18,rt)-bt*2.8,$(0,_n(.64,1.28,rt),0,_n(j(17.3,25),j(12.4+bt*9.4,19.5+bt*2.5),rt),_n(.542,.64-.32*D,rt)+O,_n(.51,.36,rt)+X,_n(26,17,rt)),bt>.25&&(it=Ps.map(([tt,,ht],at)=>[tt,jt(6.7,[-1.95,-.41,-.09,1.45,3.8,4.55][at]+ht*bt,1.45),at]))}if(k===2){let rt=re(D,.18,.4),tt=re(D,.38,.59),ht=re(D,.6,.84),{group:at,origin:ut,sides:I,label:T,router:G}=m;at.position.copy(ut).add(jt(0,1.12,-2.6).multiplyScalar(1-ht)),at.rotation.y=.27*(1-ht),I.forEach((st,Z)=>st.position.z=(Z?1:-1)*(.081+.68*(1-rt))),T.visible=D>.54,T.scale.y=.306*re(D,.54,.595),G.visible=D>.35&&D<.615,G.position.set(-.483,1.44-tt*2.88,-.85*(1-re(D,.35,.4)+re(D,.58,.615)));let Y=at.position.clone().lerp(jt(0,.29,0),ht);$(...Y.toArray(),_n(j(3.95,3.75),j(11.4,19.4),ht),Math.PI+1.11-.48*rt-.26*ht+O,.28+.13*ht+X),D<.18&&(it=[["\u041E\u0421\u041F \xB7 12 \u043C\u043C",jt(0,.83,-.76),0],["\u0423\u0442\u0435\u043F\u043B\u0438\u0442\u0435\u043B\u044C \xB7 150 \u043C\u043C",jt(0,-.04,0),1],["\u041E\u0421\u041F \xB7 12 \u043C\u043C",jt(0,-.9,.76),2]].map(([st,Z,Mt])=>[st,at.localToWorld(Z),Mt]))}if(L&&($(0,.74,0,j(13.3,19.1),.47-.43*D+O,(K?.85:.5)+X),lt===1)){let rt=St.axis,tt=St.cut??.1+.8*D,ht=[jt(-1,0,0),jt(0,-1,0),jt(0,0,-1)][rt];t.clippingPlanes=[new Je(ht,_n([-6.5,-3.15,-4.5][rt],[6.5,5.5,4.5][rt],tt))]}if(ot){let rt=re(D,.12,.58),tt=re(D,.58,1),ht=re(D,.36,.61);if(a.position.y=-.23,u.visible=D>.165,d.visible=ht>0,d.scale.y=Math.max(.001,ht),$(0,0,0,j(11.2,17.4),-.32*rt,1.57-.54*rt),tt>0){P||(P=$u(),N=pc(!0),e.add(P,N)),re(D,.64,.76)>0&&(P.visible=!0,_.visible=c.visible=a.visible=!1,t.clippingPlanes=[new Je(jt(0,-1,0),2.69)],e.background=R_,N.visible=D>.86,r.intensity=2.15);let ut=n.position.clone(),I=jt(1.55,1.69,-.34),T=jt(3.1,1.42,2.24);n.position.copy(ut.lerp(I,tt)),t.clippingPlanes.length&&(t.clippingPlanes[0].constant+=12*re(n.position.y,2.52,2.09)),n.lookAt(jt(0,0,0).lerp(T,tt)),n.fov=_n(26,Math.min(96,2*Math.atan(Math.tan(.875)/n.aspect)*180/Math.PI),tt),n.updateProjectionMatrix()}}if(L&&lt===0){let rt=(St.lens?.[0]??.27+.5*D)*v,tt=(St.lens?.[1]??.48)*A,ht=Math.min(v,A)*St.radius;for(let ut of b)ut.obj.visible=ut.i<10||ut.i===18,ut.body.material=M,ut.lines&&(ut.lines.material=x);a.visible=!1,t.render(e,n);let at=z.width/v;F.setTransform(at,0,0,at,0,0),F.clearRect(0,0,v,A),F.save(),F.beginPath(),F.arc(rt,tt,ht,0,Math.PI*2),F.clip(),F.fillStyle="#e7e9e3",F.fillRect(0,0,v,A),F.drawImage(t.domElement,0,0,v,A),F.restore(),z.hidden=H.hidden=!1,Object.assign(H.style,{width:2*ht+"px",height:2*ht+"px",left:rt+"px",top:tt+"px"});for(let ut of b)ut.obj.visible=!0,ut.body.material=ut.mat,ut.lines&&(ut.lines.material=ut.ink);a.visible=!0,y.visible=!1}return t.render(e,n),it.map(([rt,tt,ht])=>(tt.project(n),{name:rt,i:ht,x:mc(tt.x*.5+.5)*v,y:mc(.5-tt.y*.5)*A}))}return{draw:Dt,pick:U,canvas:t.domElement}}function gc(){let i;function t({walls:n,wasm:s,day:r,azimuth:o,aperture:a}){let c=[];for(let[u,S,M,x,E,w]of n){let b=(y,v,A,P)=>{y>=v||A>=P||(u==="x"?c.push(y,v,M,M+E,A,P):c.push(M,M+E,y,v,A,P))},C=S;for(let[y,v,A,P,N]of w)N==="patio"&&(y+=(v-a)/2,v=a),b(C,y,0,280),b(y,y+v,0,N==="ld"&&M===0?280:A),b(y,y+v,A+P,280),C=y+v;b(C,x,0,280)}if(!i&&s)try{i=new WebAssembly.Instance(new WebAssembly.Module(s)).exports}catch{}i&&new Float64Array(i.memory.buffer).set(c);function l(u,S,M,x){for(let E=0;E<c.length;E+=6){let w=(c[E]-u)*M,b=(c[E+1]-u)*M,C=(c[E+2]-S)*x,y=(c[E+3]-S)*x;if(Math.max(c[E+4],Math.min(w,b),Math.min(C,y))<=Math.min(c[E+5],Math.max(w,b),Math.max(C,y)))return 0}return 1}let h=i?.lit||l,f=Math.PI/180,p=54*f,m=23.44*f*Math.sin(2*Math.PI*(r-81)/365),g=Math.cos,_=Math.sin,d=new Uint8Array(1e4);for(let u=7.5;u<1440;u+=15){let S=(u/4-180)*f,M=_(p)*_(m)+g(p)*g(m)*g(S);if(M<.001)continue;let x=_(p)*g(m)*g(S)-g(p)*_(m),E=g(m)*_(S),w=(x*g(o*f)+E*_(o*f))/M,b=(E*g(o*f)-x*_(o*f))/M,C=1/(w||1e-10),y=1/(b||1e-10);for(let v=0;v<d.length;v++){let A=v%125*10+5,P=Math.floor(v/125)*10+5;A+w*280>0&&A+w*280<1250&&P+b*280>0&&P+b*280<800||(d[v]+=h(A,P,C,y,c.length*Float64Array.BYTES_PER_ELEMENT))}}return{grid:d,accelerated:!!i}}function e({panels:n,length:s,kerf:r}){let o=n.filter(f=>f.h===2800),a=n.filter(f=>f.h!==2800).sort((f,p)=>p.h-f.h),c=[],l=a.map(f=>[f]);function h(f){if(c.length>=l.length)return;if(f===a.length){l=c.map(g=>g.slice());return}let p=new Set,m=a[f];for(let g of c){let _=g.reduce((d,u)=>d+u.h+r,0);_+m.h>s||p.has(_)||(p.add(_),g.push(m),h(f+1),g.pop())}c.push([m]),h(f+1),c.pop()}return h(0),[...o.map(f=>[f]),...l]}return({task:n,...s})=>n==="sun"?t(s):e(s)}var nf=Tc("AGFzbQEAAAABCgFgBXx8fHx/AX8DAgEABQMBAAEHEAIGbWVtb3J5AgADbGl0AAAKfQF7AgF/BHwCQANAIAUgBE8NASACIAUrAwAgAKGiIQYgAiAFKwMIIAChoiEHIAMgBSsDECABoaIhCCADIAUrAxggAaGiIQkgBSsDICAGIAekIAggCaSlpSAFKwMoIAYgB6UgCCAJpaSkZQRAQQAPCyAFQTBqIQUMAAsLQQEL");var P_=["\u0421\u0432\u0435\u0442","\u0420\u0430\u0441\u043A\u0440\u043E\u0439","\u0422\u0435\u043F\u043B\u043E","\u041F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F","\u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438 \u0441\u043C\u0435\u0442\u0430"],L_=[["\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u043E\u043B\u043D\u0446\u0430 \u043D\u0430 \u043F\u043E\u043B\u0443?","\u0427\u0435\u043C \u0442\u0435\u043C\u043D\u0435\u0435 \u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439, \u0442\u0435\u043C \u0434\u043E\u043B\u044C\u0448\u0435 \u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u043D\u0430 \u043F\u043E\u043B. \u041F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0434\u043E\u043C \u0438\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0448\u0438\u0440\u0438\u043D\u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0432 \u0441\u0430\u0434.","\u041F\u0440\u0438\u043C\u0435\u0440 \u0434\u043B\u044F \u0448\u0438\u0440\u043E\u0442\u044B 54\xB0 \u0441. \u0448. \u0428\u0430\u0433 15 \u043C\u0438\u043D\u0443\u0442. \u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u043C \u0441\u0442\u0435\u043D\u044B \u0438 \u043F\u0440\u043E\u0451\u043C\u044B, \u0431\u0435\u0437 \u043E\u0431\u043B\u0430\u043A\u043E\u0432, \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432, \u0440\u0430\u043C \u0438 \u0441\u0432\u0435\u0441\u043E\u0432."],["33 \u0434\u0435\u0442\u0430\u043B\u0438 \u043D\u0430 \u043B\u0438\u0441\u0442\u0430\u0445","\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043E\u043A \u0443\u0439\u0434\u0451\u0442 \u043D\u0430 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B. \u0414\u0435\u0442\u0430\u043B\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u043E\u0442\u043D\u043E\u0441\u044F\u0442\u0441\u044F \u043A \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u0435.","\u0428\u0438\u0440\u0438\u043D\u0430 \u043B\u0438\u0441\u0442\u0430 1 250 \u043C\u043C. \u0411\u0435\u0437 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0435\u0442\u0430\u043B\u0435\u0439, \u0441 \u0437\u0430\u0437\u043E\u0440\u043E\u043C \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438. \u042D\u0441\u043A\u0438\u0437 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043A\u0438 \u0431\u0435\u0437 \u043F\u0440\u0438\u043F\u0443\u0441\u043A\u043E\u0432 \u043D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443."],["\u0413\u0434\u0435 \u0443\u0445\u043E\u0434\u0438\u0442 \u0442\u0435\u043F\u043B\u043E?","\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0442\u0435\u043F\u043B\u043E\u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043D\u044B \u0438 \u043F\u0440\u043E\u0451\u043C\u044B \u043F\u0440\u0438 \u0440\u0430\u0437\u043D\u044B\u0445 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430\u0445. \u0427\u0435\u043C \u044F\u0440\u0447\u0435 \u0443\u0447\u0430\u0441\u0442\u043E\u043A, \u0442\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u043E\u0442\u043E\u043A \u043D\u0430 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0439 \u043C\u0435\u0442\u0440.","\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C Q = U \xD7 \u043F\u043B\u043E\u0449\u0430\u0434\u044C \xD7 \u0440\u0430\u0437\u043D\u043E\u0441\u0442\u044C \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440. \u0412\u043D\u0443\u0442\u0440\u0438 +20 \xB0C. \u0411\u0435\u0437 \u043A\u0440\u044B\u0448\u0438, \u043F\u043E\u043B\u0430, \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u0438 \u0438 \u043C\u043E\u0441\u0442\u0438\u043A\u043E\u0432 \u0445\u043E\u043B\u043E\u0434\u0430."],["\u0422\u0440\u0443\u0431\u0430 \u0438 \u0441\u0442\u044B\u043A \u043F\u043E\u043B\u0430","\u0421\u043C\u0435\u0441\u0442\u0438\u0442\u0435 \u0433\u0438\u043B\u044C\u0437\u0443 \u0432\u043E\u0434\u043E\u043F\u0440\u043E\u0432\u043E\u0434\u0430 \u04121 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043A\u0438 \u043F\u043E\u043B\u0430. \u041A\u0440\u0430\u0441\u043D\u044B\u043C \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043E \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u044B\u043A\u043E\u043C.","\u0413\u0438\u043B\u044C\u0437\u0430 \xD863 \u043C\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0442\u043E\u043B\u044C\u043A\u043E \u0435\u0451 \u043A\u043E\u043D\u0442\u0443\u0440 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0433\u0440\u0430\u043D\u0438\u0446 \u043F\u0430\u043D\u0435\u043B\u0435\u0439. \u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0432\u0432\u043E\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u0432 \u041F08."],["\u041E\u043A\u043D\u043E \u0432 \u0441\u0430\u0434","\u041C\u0435\u043D\u044F\u0439\u0442\u0435 \u0448\u0438\u0440\u0438\u043D\u0443 \u0438 \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u043E\u0440\u0442\u0430\u043B\u0430 \u0432 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u0435. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u0440\u043E\u043F\u043E\u0440\u0446\u0438\u0438, \u0440\u044F\u0434\u043E\u043C \u2014 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u043E\u0441\u0442\u0435\u043A\u043B\u0435\u043D\u0438\u044F.","\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0442\u0430\u0432\u043A\u0430 \u0437\u0430 \u043C\xB2. \u0411\u0435\u0437 \u043C\u043E\u043D\u0442\u0430\u0436\u0430, \u0443\u0441\u0438\u043B\u0435\u043D\u0438\u044F \u0438 \u0444\u0443\u0440\u043D\u0438\u0442\u0443\u0440\u044B. \u042D\u0442\u043E\u0442 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u043E\u0441\u043D\u043E\u0432\u043D\u0443\u044E \u0441\u043C\u0435\u0442\u0443 \u0438 \u0447\u0435\u0440\u0442\u0435\u0436\u0438."]],sf=[[["\u0414\u0435\u043D\u044C \u0433\u043E\u0434\u0430",1,365,172,""],["\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0434\u043E\u043C\u0430",-180,180,0,"\xB0",5],["\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u043E\u0451\u043C\u0430",180,390,300," \u0441\u043C",10]],[["\u0414\u043B\u0438\u043D\u0430 \u043B\u0438\u0441\u0442\u0430",2800,3200,2800," \u043C\u043C",10],["\u0417\u0430\u0437\u043E\u0440",0,10,4," \u043C\u043C"]],[["\u041D\u0430 \u0443\u043B\u0438\u0446\u0435",-30,15,-10," \xB0C"],["U \u0441\u0442\u0435\u043D",.1,.6,.22," \u0412\u0442/(\u043C\xB2\xB7\u041A)",.01],["U \u043F\u0440\u043E\u0451\u043C\u043E\u0432",.6,2.4,1.3," \u0412\u0442/(\u043C\xB2\xB7\u041A)",.1]],[["\u0421\u0434\u0432\u0438\u0433 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438",-600,1100,0," \u043C\u043C",10],["\u0421\u0434\u0432\u0438\u0433 \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",-800,1800,0," \u043C\u043C",10]],[["\u0428\u0438\u0440\u0438\u043D\u0430",180,390,300," \u0441\u043C",10],["\u0412\u044B\u0441\u043E\u0442\u0430",190,250,235," \u0441\u043C",5],["\u0426\u0435\u043D\u0430 \u0437\u0430 \u043C\xB2",150,1e3,460," BYN",10]]],D_=["#b9663c","#495d44","#ac914f","#455b67"],xn=(i,t=1)=>i.toLocaleString("ru-RU",{maximumFractionDigits:t}),U_=i=>new Date(Date.UTC(2025,0,i)).toLocaleDateString("ru-RU",{timeZone:"UTC",day:"numeric",month:"long"});function rf(){let i=document.querySelector("#study"),t=b=>i.querySelector(b),e=t(".t-studies"),n=t(".t-form"),s=t("canvas"),r=s.getContext("2d"),o=t(".t-result div"),a=-1,c,l=!1,h=null,f=0,p=gc();function m(b){if(l=!0,c===void 0)try{let y="const compute=("+gc.toString()+")(); self.onmessage=e=>self.postMessage(compute(e.data))",v=URL.createObjectURL(new Blob([y],{type:"text/javascript"}));c=new Worker(v),URL.revokeObjectURL(v)}catch{c=null}function C(y){if(l=!1,b.index===f&&b.paint(y),h){let v=h;h=null,m(v)}}if(!c)return setTimeout(()=>C(p(b.data)),0);c.onmessage=y=>C(y.data),c.onerror=y=>{y.preventDefault(),c.terminate(),c=null,C(p(b.data))},c.postMessage(b.data)}function g(b,C){let y={index:f,data:b,paint:C};l?h=y:m(y)}function _(b,C,y){t(".t-stat").innerHTML=b+"<span>"+C+"</span>",o.textContent=y,s.setAttribute("aria-label",C+". "+y)}function d(b,C,y,v,A){r.fillStyle=A,r.fillRect(b,C,y,v)}function u(b,C,y,v,A="#242721"){r.fillStyle=A,r.font="550 "+v+"px Inter, Arial",r.textAlign="center",r.fillText(b,C,y)}function S(){r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,1e3,640)}function M(b,C,y){for(let[v,[A,P,N,z,F,H]]of De.entries()){let J=(U,$,j)=>A==="x"?d(U,N,$,F,j):d(N,U,F,$,j);J(P,z-P,v<4?C:"#73796d");for(let[U,$,,,j]of H)j==="patio"&&(U+=($-b)/2,$=b),J(U,$,v<4?y:"#e7e5d9")}}function x(){f++;let[b,C,y]=Array.from(n.querySelectorAll("input"),(v,A)=>{let P=+v.value;return n.querySelectorAll("b")[A].textContent=!a&&!A?U_(P):xn(P,2)+sf[a][A][4],P});if(a===0)g({task:"sun",walls:De,wasm:nf,day:b,azimuth:C,aperture:y},({grid:v,accelerated:A})=>{S();let P=0,N=0;for(let z=0;z<v.length;z++){let F=v[z];F&&(P+=.01),N=Math.max(N,F),d(z%125*8,Math.floor(z/125)*8,8,8,F?"hsl("+Math.max(14,48-F*1.6)+" 85% "+Math.max(43,83-F*2)+"%)":"#d7dace")}r.scale(.8,.8),M(y,"#373a34","#99a9a0"),_(xn(P)+" \u043C\xB2","\u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u043F\u0440\u044F\u043C\u043E\u0439 \u0441\u0432\u0435\u0442 \u0437\u0430 \u0434\u0435\u043D\u044C","\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0432 \u043E\u0434\u043D\u043E\u0439 \u0442\u043E\u0447\u043A\u0435 \u2014 "+xn(N/4,2)+" \u0447. "+(A?"\u0420\u0430\u0441\u0447\u0451\u0442 \u0432 WebAssembly.":"\u0420\u0430\u0441\u0447\u0451\u0442 \u0432 JavaScript."))});else if(a===1)g({task:"pack",panels:Jn,length:b,kerf:C},v=>{S();let A=Math.min(96/1250,197/b);v.forEach((N,z)=>{let F=12+z%10*99,H=7+Math.floor(z/10)*212;d(F,H,1250*A,b*A,"#d0d0c3");let J=H;for(let U of N)d(F,J,U.w*A,U.h*A-1,D_[U.side]),u(U.id,F+U.w*A/2,J+26,17,"white"),J+=(U.h+C)*A});let P=1-Jn.reduce((N,z)=>N+z.w*z.h,0)/(v.length*1250*b);_(v.length+" \u0448\u0442.","\u0437\u0430\u0433\u043E\u0442\u043E\u0432\u043E\u043A \u043D\u0430 33 \u0434\u0435\u0442\u0430\u043B\u0438","\u041D\u0435\u0437\u0430\u043D\u044F\u0442\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u2014 "+xn(100*P)+" %. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043E\u043D\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0441\u0435\u0440\u044B\u043C.")});else if(a===2){S();let v=20-b,A=(wu-ac)*C*v,P=ac*y*v,N=z=>"hsl("+Math.max(3,53-z*v*.82)+" 88% "+Math.max(39,85-z*v*.64)+"%)";r.scale(.8,.8),d(0,0,1250,800,"#dedfd5"),M(300,N(C),N(y)),_(xn((A+P)/1e3,2)+" \u043A\u0412\u0442","\u0447\u0435\u0440\u0435\u0437 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u043F\u0440\u043E\u0451\u043C\u044B","\u0421\u0442\u0435\u043D\u044B \u2014 "+xn(A,0)+" \u0412\u0442. \u041F\u0440\u043E\u0451\u043C\u044B \u2014 "+xn(P,0)+" \u0412\u0442. \u0426\u0432\u0435\u0442\u0430 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435.")}else if(a===3){S();let v=br[0],A=v.x+b,P=v.y+C,N=Zn.find(F=>A>=F.x&&A<F.x+F.w&&P>=F.y&&P<F.y+F.h),z=Math.min(A-N.x,N.x+N.w-A,P-N.y,N.y+N.h-P)-v.sleeve/2;r.scale(.19,.19),r.translate(-6400,-120);for(let F of Zn)d(F.x,F.y,F.w-12,F.h-12,F===N?"#b7c5ad":"#d6d5c9"),u(F.id,F.x+F.w/2,F.y+395,130);r.lineWidth=7,r.strokeStyle="#222";for(let F of[v.sleeve/2,115])r.beginPath(),r.arc(A,P,F,0,2*Math.PI),F<100?(r.fillStyle=z<=0?"#d64119":"#263628",r.fill()):r.stroke();_(xn(Math.abs(z))+" \u043C\u043C",z<=0?"\u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u0435 \u0441\u0442\u044B\u043A\u0430":"\u043E\u0442 \u0433\u0438\u043B\u044C\u0437\u044B \u0434\u043E \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u0441\u0442\u044B\u043A\u0430",N.id+" \xB7 "+(z<=0?"\u0413\u0438\u043B\u044C\u0437\u0430 \u0437\u0430\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u0441\u0442\u044B\u043A.":"\u041A\u043E\u043D\u0442\u0443\u0440 \u0433\u0438\u043B\u044C\u0437\u044B \u0432\u043D\u0443\u0442\u0440\u0438 \u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438."))}else{S();let v=b*C/1e4;d(25,231,950,213,"#c89565");for(let A=26;A<974;A+=10)d(A,231,1.3,213,"#a16a42");d(0,208,1e3,25,"#363e3a"),d(35,444,930,14,"#52514b");for(let[A,P,N,z,F]of De[1][5]){F==="patio"&&(A+=(P-b)/2,P=b,z=C);let H=25+A*.76,J=444-(N+z)*.76;d(H,J,P*.76,z*.76,"#373a34"),d(H+5,J+5,P*.76-10,z*.76-10,F?"#b9d1c9":"#c3c4b8");let U=F?3:2;for(let $=1;$<U;$++)d(H+P*.76*$/U-2,J,4,z*.76,"#373a34");F&&u(b+" \u0441\u043C",H+P*.38,510,27)}u("12,5 \u043C",500,169,32),_(xn(v*y,0)+" BYN",xn(v,2)+" \u043C\xB2 \u043E\u0441\u0442\u0435\u043A\u043B\u0435\u043D\u0438\u044F","\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043A \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u043C\u0443 \u043F\u0440\u043E\u0451\u043C\u0443 \u2014 "+xn((v-7.05)*y,0)+" BYN.")}}function E(b){a=b,Array.from(e.children).forEach((A,P)=>A.setAttribute("aria-pressed",String(P===b)));let[C,y,v]=L_[b];n.innerHTML="<h3>"+C+"</h3><p>"+y+"</p>"+sf[b].map(A=>Gi(...A)).join("")+'<div class="t-stat" aria-live="polite">\u2026</div><small>'+v+"</small>",n.oninput=x,x()}for(let[b,C]of P_.entries()){let y=document.createElement("button");y.textContent=C,y.onclick=()=>E(b),e.append(y)}let w=new IntersectionObserver(([b])=>{b.isIntersecting&&(w.disconnect(),a<0&&E(0))},{rootMargin:"500px"});w.observe(i)}var _c=["\u0421\u0431\u043E\u0440\u043A\u0430","\u0421\u043B\u043E\u0438","\u041F\u0430\u043D\u0435\u043B\u044C \u041201","\u0420\u0435\u043D\u0442\u0433\u0435\u043D","\u0418\u0437 \u043F\u043B\u0430\u043D\u0430 \u0432 \u0434\u043E\u043C"],Pa=[0,.31,.465,.665,.824,1],N_=[.127,.412,.48,.72,.88],F_=["\u0424\u0430\u0441\u0430\u0434","\u041F\u0430\u043D\u0435\u043B\u0438","\u0424\u0435\u0440\u043C\u044B","\u042D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430","\u0412\u043E\u0434\u0430","\u0413\u043E\u0440\u044F\u0447\u0430\u044F \u0432\u043E\u0434\u0430","\u0421\u0442\u043E\u043A\u0438","\u0412\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u044F","\u0421\u0432\u0430\u0438"],O_=["24 \u043E\u043F\u043E\u0440\u044B \xB7 6 \u0440\u044F\u0434\u043E\u0432 \u043F\u043E 4","\u0411\u0430\u043B\u043A\u0438 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u044E\u0442 \u043E\u043F\u043E\u0440\u044B","30 \u043F\u0430\u043D\u0435\u043B\u0435\u0439 \xB7 224 \u043C\u043C","33 \u043F\u0430\u043D\u0435\u043B\u0438 \xB7 174 \u043C\u043C","\u0423\u043A\u043B\u043E\u043D \u0441\u043A\u0430\u0442\u043E\u0432 26\xB0","\u0414\u0432\u0430 \u0441\u043A\u0430\u0442\u0430 \u0441 \u0444\u0430\u043B\u044C\u0446\u0435\u0432\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C"],B_=[[0,"\u0412\u0441\u0451 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441 \u043B\u0438\u043D\u0438\u0439","\u041A\u043E\u043D\u0442\u0443\u0440 \u0434\u043E\u043C\u0430 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 12,5 \xD7 8 \u043C\u0435\u0442\u0440\u043E\u0432. \u041D\u0430 \u043F\u043B\u0430\u043D\u0435 \u0443\u0436\u0435 \u0432\u0438\u0434\u043D\u044B \u0431\u0443\u0434\u0443\u0449\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.","100 \u043C\xB2","\u043F\u043E \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u043A\u043E\u043D\u0442\u0443\u0440\u0443"],[.1,"\u0421\u0432\u0430\u0438 \u0443\u0445\u043E\u0434\u044F\u0442 \u0432 \u0433\u0440\u0443\u043D\u0442","\u041D\u0430 \u043E\u043F\u043E\u0440\u044B \u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0442\u0441\u044F \u043E\u0433\u043E\u043B\u043E\u0432\u043A\u0438. \u0421\u0432\u0435\u0440\u0445\u0443 \u043B\u043E\u0436\u0438\u0442\u0441\u044F \u043E\u0431\u0432\u044F\u0437\u043A\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442 \u0438\u0445 \u0432 \u043E\u0434\u043D\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435.","24 \u0441\u0432\u0430\u0438","\u0432 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u042D1"],[.28,"\u041F\u043E\u043B \u043D\u0430\u0434 \u0437\u0435\u043C\u043B\u0451\u0439","\u0422\u0440\u0438 \u0440\u044F\u0434\u0430 \u0443\u0442\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0445 \u043F\u0430\u043D\u0435\u043B\u0435\u0439 \u043B\u043E\u0436\u0430\u0442\u0441\u044F \u043D\u0430 \u0431\u0430\u043B\u043A\u0438. \u0412 \u0434\u0432\u0443\u0445 \u0434\u0435\u0442\u0430\u043B\u044F\u0445 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u044B \u0434\u043B\u044F \u0442\u0440\u0443\u0431.","30 \u043F\u0430\u043D\u0435\u043B\u0435\u0439","\u0442\u043E\u043B\u0449\u0438\u043D\u0430 224 \u043C\u043C"],[.435,"\u0421\u0442\u0435\u043D\u044B \u0432\u0441\u0442\u0430\u044E\u0442 \u043D\u0430 \u043C\u0435\u0441\u0442\u043E","\u041D\u0430\u0447\u0438\u043D\u0430\u0435\u043C \u0441 \u0443\u0433\u043B\u0430. \u0412 \u0441\u0442\u0435\u043D\u0430\u0445 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u043E\u0451\u043C\u044B \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u043D\u043E\u0439 \u0434\u0432\u0435\u0440\u0438, \u043E\u043A\u043E\u043D \u0438 \u0432\u044B\u0445\u043E\u0434\u0430 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443.","33 \u0434\u0435\u0442\u0430\u043B\u0438","\u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0445 \u0441\u0442\u0435\u043D"],[.693,"\u0414\u043E\u043C \u043F\u043E\u0434 \u043A\u0440\u044B\u0448\u0435\u0439","\u0424\u0435\u0440\u043C\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u043B\u0451\u0442. \u041D\u0430 \u0441\u043A\u0430\u0442\u0430\u0445 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u043C\u0435\u043C\u0431\u0440\u0430\u043D\u0430, \u0440\u0435\u0439\u043A\u0438 \u0438 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043B\u0438\u0441\u0442\u044B.","26\xB0","\u0443\u043A\u043B\u043E\u043D \u0441\u043A\u0430\u0442\u043E\u0432"],[.925,"\u0414\u043E\u043C \u0432 \u0441\u0430\u0434\u0443","\u0414\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u0430\u044F \u043E\u0431\u0448\u0438\u0432\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0430\u043D\u0435\u043B\u0438. \u0423 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043D\u0430\u0441\u0442\u0438\u043B. \u0422\u0435\u043F\u0435\u0440\u044C \u0437\u0430\u0433\u043B\u044F\u043D\u0435\u043C \u043F\u043E\u0434 \u043E\u0442\u0434\u0435\u043B\u043A\u0443.","12,5 \xD7 8 \u043C","\u0440\u0430\u0437\u043C\u0435\u0440\u044B \u0434\u043E\u043C\u0430"]],z_=[[0,"\u0418\u0437 \u0447\u0435\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043D\u0430 \u041201","\u041C\u0435\u0436\u0434\u0443 \u0434\u0432\u0443\u043C\u044F \u043B\u0438\u0441\u0442\u0430\u043C\u0438 \u041E\u0421\u041F \u043B\u0435\u0436\u0438\u0442 \u0443\u0442\u0435\u043F\u043B\u0438\u0442\u0435\u043B\u044C. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430 \u0442\u043E\u0440\u0435\u0446, \u043F\u043E\u043A\u0430 \u0441\u043B\u043E\u0438 \u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F.","12 + 150 + 12","\u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u0441\u043B\u043E\u0451\u0432, \u043C\u043C"],[.365,"\u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u043A\u0440\u043E\u043C\u043A\u0438","\u0424\u0440\u0435\u0437\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0442\u043E\u0440\u0446\u0430. \u041D\u0430 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u0438 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0435\u0451 \u043D\u043E\u043C\u0435\u0440 \u0432 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0435.","967 \xD7 2 800","\u0440\u0430\u0437\u043C\u0435\u0440\u044B \u041201, \u043C\u043C"],[.61,"\u041F\u0435\u0440\u0432\u0430\u044F \u043D\u0430 \u0432\u043E\u0441\u0442\u043E\u043A\u0435","\u041F\u0430\u043D\u0435\u043B\u044C \u041201 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u043E \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u044B. \u0412 \u043C\u043E\u0434\u0435\u043B\u0438 \u043E\u043D\u0430 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0430 \u0446\u0432\u0435\u0442\u043E\u043C.","\u041201","\u043E\u0434\u043D\u0430 \u0438\u0437 33 \u0434\u0435\u0442\u0430\u043B\u0435\u0439"]],k_=["\u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0439\u0442\u0435 \u043A\u0440\u0443\u0433 \u043F\u043E \u0434\u043E\u043C\u0443. \u041F\u043E\u0434 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u0441\u0442\u0435\u043D\u044B \u0438 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0435 \u0441\u0435\u0442\u0438.","\u041F\u0435\u0440\u0435\u0434\u0432\u0438\u0433\u0430\u0439\u0442\u0435 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u0434\u043E\u043C. \u0421\u043C\u0435\u043D\u0438\u0442\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043D\u044F\u0442\u044C \u043A\u0440\u044B\u0448\u0443 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u0430\u0441\u0430\u0434.","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435, \u0447\u0442\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u0446\u0432\u0435\u0442\u0435. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0447\u0430\u0441\u0442\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u0430\u043D\u0443\u0442 \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u043C\u0438."],La=(i,t,e="")=>'<div class="t-buttons '+e+'">'+i.map((n,s)=>'<button aria-pressed="'+(s===t)+'">'+n+"</button>").join("")+"</div>";function of(i,t){let e=i.querySelector("input"),n=i.querySelector("b");e.oninput=()=>{n.textContent=t(+e.value)}}window.borTour=()=>{rf();let i=U=>document.querySelector("#build "+U),t=document.querySelector("#build"),e=i(".t-pin"),n=i(".t-stage"),s=i(".t-tools"),r=i(".t-nav"),o=i(".t-dots"),a=i(".t-transport input"),c=i(".t-play"),l=matchMedia("(prefers-reduced-motion: reduce)"),h={chapter:-1,turn:0,tilt:0,focus:-1,spread:null,mode:0,layer:-1,axis:0,cut:null,radius:.26,lens:null,reduced:l.matches},f,p=0,m="",g=0,_=!1,d=0,u,S=!1,M=0,x=document.querySelector(".project-link").getAttribute("href").replace("/terrace","/living"),E=()=>{!g&&S&&(g=requestAnimationFrame(F))},w=(U,$)=>{h[U]=$,m="",E()};function b(){_=!1,c.setAttribute("aria-label","\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0431\u043E\u0440\u043A\u0443"),c.querySelector("path").setAttribute("d","M7 4L20 12 7 20Z")}function C(U){if(p=Math.min(1,Math.max(0,U)),!h.reduced){let $=t.getBoundingClientRect().top+scrollY+(t.offsetHeight-e.offsetHeight)*p;scrollTo({top:$,behavior:"instant"})}E()}function y(U){b(),C(U)}r.innerHTML=_c.map((U,$)=>"<button><b>0"+($+1)+"</b>"+U+"</button>").join(""),Array.from(r.children).forEach((U,$)=>U.onclick=()=>{h.spread=null,h.focus=-1,h.turn=h.tilt=0,h.mode=0,h.lens=null,h.cut=null,m="",y(N_[$])}),a.oninput=()=>y(+a.value/1e3),c.onclick=()=>{if(_)return b();p>.997&&C(0),_=!0,d=performance.now(),c.setAttribute("aria-label","\u041F\u0430\u0443\u0437\u0430"),c.querySelector("path").setAttribute("d","M6 4H10V20H6ZM14 4H18V20H14Z"),E()};function v(){if(_||h.reduced||f===!1)return;let U=-t.getBoundingClientRect().top/(t.offsetHeight-e.offsetHeight);p=Math.min(1,Math.max(0,U)),E()}function A(U,$,j=0){s.querySelectorAll(U+" button").forEach((gt,Dt)=>gt.onclick=()=>{b(),w($,Dt+j)})}function P(U){b(),w("focus",U===h.focus?-1:U)}function N(){let{chapter:U,t:$,mode:j,focus:gt}=h,Dt=(U===0?B_:z_).filter(X=>$>=X[0]).at(-1),St=[U,U===0||U===2?Dt[0]:U===1?gt:U===3?[j,h.layer,h.axis]:$>.57].join();if(St===m)return;m=St,i(".t-number").textContent="0"+(U+1)+" / 05   \xB7   "+_c[U],Array.from(r.children).forEach((X,ct)=>X.setAttribute("aria-pressed",String(ct===U)));let kt,k,D="",O="";(U===0||U===2)&&([,kt,k]=Dt,O='<div class="t-stat">'+Dt[3]+"<span>"+Dt[4]+"</span></div>",D=U===0?"\u042D\u0441\u043A\u0438\u0437 \u042D1 \u043D\u0430 \u0441\u0432\u0430\u044F\u0445. \u0412 \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u0441\u043C\u0435\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0430 \u043F\u043B\u0438\u0442\u0430.":"\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0439 \u043F\u043E\u043A\u0430\u0437 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0434\u0435\u0442\u0430\u043B\u0438."),U===1&&(kt=gt<0?"\u0414\u043E\u043C \u043F\u043E \u0441\u043B\u043E\u044F\u043C":Ps[gt][0],k=gt<0?"\u041F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0441\u0442\u044C \u0434\u043E\u043C\u0430. \u041F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u043C\u0435\u043D\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043B\u043E\u044F\u043C\u0438.":O_[gt],O=Gi("\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043B\u043E\u044F\u043C\u0438",0,100,Math.round((h.spread??re($,0,.52))*100)," %")+La(["\u0412\u0441\u0435",...Ps.map(X=>X[0])],gt+1,"t-sub")),U===3&&(kt=["\u0417\u0430 \u043E\u0431\u0448\u0438\u0432\u043A\u043E\u0439","\u0414\u043E\u043C \u0432 \u0440\u0430\u0437\u0440\u0435\u0437\u0435","\u0427\u0442\u043E \u0432\u043D\u0443\u0442\u0440\u0438"][j],k=k_[j],O=La(["\u041B\u0443\u043F\u0430","\u0420\u0430\u0437\u0440\u0435\u0437","\u0421\u043B\u043E\u0438"],j,"t-mode"),j===0&&(O+=Gi("\u0420\u0430\u0437\u043C\u0435\u0440 \u043B\u0443\u043F\u044B",14,45,Math.round(h.radius*100)," %")),j===1&&(O+=La(["\u041F\u043E\u043F\u0435\u0440\u0451\u043A","\u041F\u043E \u0432\u044B\u0441\u043E\u0442\u0435","\u0412\u0434\u043E\u043B\u044C"],h.axis,"t-sub")+Gi("\u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435",0,100,Math.round((h.cut??.1+.8*$)*100)," %")),j===2&&(O+=La(["\u0412\u0441\u0435 \u0441\u0435\u0442\u0438",...F_],h.layer+1,"t-sub")),D="\u0422\u0440\u0430\u0441\u0441\u044B \u043F\u043E \u0441\u0445\u0435\u043C\u0430\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430. \u0412\u044B\u0441\u043E\u0442\u044B \u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u043E."),U===4&&(kt=$>.57?"\u041D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \u0433\u043B\u0430\u0437":"\u041E\u0442 \u043B\u0438\u043D\u0438\u0439 \u043A \u043E\u0431\u044A\u0451\u043C\u0443",k=$>.57?"\u041A\u0430\u043C\u0435\u0440\u0430 \u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u0443\u044E. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u0443\u044E \u0434\u0432\u0435\u0440\u044C \u0432 \u0441\u0430\u0434.":"\u0418\u0437 \u0441\u0442\u0435\u043D \u043D\u0430 \u0447\u0435\u0440\u0442\u0435\u0436\u0435 \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u044E\u0442 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0438. \u041D\u0430 \u043F\u043B\u0430\u043D\u0435 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u043C\u0435\u0431\u0435\u043B\u044C \u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0430.",O='<a class="pill" href="'+x+'">\u0412\u043E\u0439\u0442\u0438 \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u0443\u044E \u2197</a>'),i("h2").textContent=kt,i(".t-copy p").textContent=k,i(".t-copy small").textContent=D,s.innerHTML=O,U===1&&(of(s,X=>(b(),h.spread=X/100,E(),X+" %")),A(".t-sub","focus",-1)),U===3&&(A(".t-mode","mode"),A(".t-sub",j===1?"axis":"layer",j===1?0:-1),j!==2&&of(s,X=>(b(),h[j?"cut":"radius"]=X/100,E(),X+" %"))),n.style.cursor=U===3&&j===0?"crosshair":U===4?"default":"grab"}function z(U){if(U.length!==o.children.length){o.replaceChildren();for(let $ of U){let j=document.createElement("button");j.textContent=$.name,h.chapter===1?j.onclick=()=>P($.i):(j.disabled=!0,j.style.pointerEvents="none"),o.append(j)}}if(h.chapter===1&&U.length){let $=Math.min(32,(n.clientHeight-34)/(U.length-1));for(let j=U.length-2;j>=0;j--)U[j].y=Math.max(U[j].y,U[j+1].y+$);U[0].y=Math.min(n.clientHeight-18,U[0].y);for(let j=1;j<U.length;j++)U[j].y=Math.min(U[j].y,U[j-1].y-$)}U.forEach(($,j)=>{let gt=o.children[j],Dt=gt.offsetWidth/2+2;gt.style.left=Math.max(Dt,Math.min(n.clientWidth-Dt,$.x))+"px",gt.style.top=Math.max(16,Math.min(n.clientHeight-16,$.y))+"px",gt.setAttribute("aria-pressed",String(h.chapter===1&&h.focus===j))})}function F(U){if(g=0,!S||f===!1)return;_&&(C(p+Math.max(0,Math.min(U-d,90))/46e3),d=U,p>=1&&b());let $=Pa.slice(1).findIndex(St=>p<St),j=$<0?4:$;j!==h.chapter&&(Object.assign(h,{chapter:j,turn:0,tilt:0,focus:-1,spread:null,lens:null,cut:null}),o.replaceChildren()),h.t=(p-Pa[j])/(Pa[j+1]-Pa[j]),N();let gt=null;if(j===1&&h.spread===null&&(gt=re(h.t,0,.52)),j===3&&h.mode===1&&h.cut===null&&(gt=.1+.8*h.t),gt!=null){let St=Math.round(gt*100);s.querySelector("input").value=St,s.querySelector("b").textContent=St+" %"}if(a.value=Math.round(p*1e3),a.style.setProperty("--progress",p*100+"%"),a.setAttribute("aria-valuetext",_c[j]+" \xB7 "+Math.round(h.t*100)+" %"),i(".t-note").textContent=j===4?"":j===3&&h.mode===0?"\u041B\u0443\u043F\u0430 \xB7 \u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E \u0434\u043E\u043C\u0443":"\u0422\u044F\u043D\u0438\u0442\u0435 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430",!f)try{f=ef(n),i(".t-wait").remove()}catch(St){console.warn(St),f=!1,b(),t.classList.add("t-unavailable"),i(".t-wait").textContent="\u0414\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u0420\u0430\u0441\u0447\u0451\u0442\u044B \u0438 \u0447\u0435\u0440\u0442\u0435\u0436\u0438 \u043D\u0438\u0436\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0431\u0435\u0437 3D.";return}let Dt=f.draw(h,U);Dt&&z(Dt),clearTimeout(M),j===3&&!h.reduced&&!_&&!document.hidden&&(h.mode!==2||h.layer<0||h.layer>=3&&h.layer<=7)&&(M=setTimeout(E,65))}function H(U){let $=n.getBoundingClientRect();return[(U.clientX-$.left)/$.width,(U.clientY-$.top)/$.height]}n.onpointerdown=U=>{U.target.closest("button")||h.chapter===4||(b(),n.setPointerCapture(U.pointerId),u={x:U.clientX,y:U.clientY,turn:h.turn,tilt:h.tilt},h.chapter===3&&h.mode===0&&(h.lens=H(U),E()))},n.onpointermove=U=>{if(h.chapter===3&&h.mode===0){h.lens=H(U),E();return}u&&(h.turn=u.turn+(U.clientX-u.x)*.009,h.tilt=Math.max(-.24,Math.min(.55,u.tilt+(U.clientY-u.y)*.006)),E())},n.onpointerup=U=>{u&&f&&h.chapter===1&&Math.hypot(U.clientX-u.x,U.clientY-u.y)<5&&P(f.pick(...H(U)))},n.onlostpointercapture=()=>u=null,addEventListener("scroll",v,{passive:!0});for(let U of["touchstart","wheel"])addEventListener(U,$=>{_&&!c.contains($.target)&&b()},{passive:!0});addEventListener("keydown",U=>{_&&!c.contains(U.target)&&["PageDown","PageUp","Home","End","ArrowDown","ArrowUp"," "].includes(U.key)&&b()});let J=()=>{h.reduced=l.matches,i(".t-hint").textContent=h.reduced?"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0433\u043B\u0430\u0432\u0443":"\u041F\u0440\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0432\u043D\u0438\u0437 \u2193",v(),E()};l.addEventListener("change",J),new ResizeObserver(J).observe(n),new IntersectionObserver(([U])=>{S=U.isIntersecting,S?J():(clearTimeout(M),b())}).observe(e),document.addEventListener("visibilitychange",()=>{document.hidden?b():E()}),J()};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
