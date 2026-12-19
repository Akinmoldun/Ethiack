import{u as Vs}from"./ejPZM6Zk.js";import{H as Gs,i as ks,G as Ws,bp as Xs,a as qs,b as Ys,c as Zs,E as $a,bq as Ks,M as Jt,g as Oe}from"./UwGxvy1U.js";const za="170",$s=0,ja=1,js=2,os=1,Js=2,an=3,Tn=0,At=1,on=2,yn=0,ri=1,Ja=2,Qa=3,eo=4,Qs=5,Nn=100,el=101,tl=102,nl=103,il=104,rl=200,al=201,ol=202,sl=203,$r=204,jr=205,ll=206,cl=207,ul=208,fl=209,dl=210,hl=211,pl=212,ml=213,vl=214,Jr=0,Qr=1,ea=2,si=3,ta=4,na=5,ia=6,ra=7,ss=0,gl=1,_l=2,bn=0,xl=1,Sl=2,Ml=3,El=4,yl=5,bl=6,Tl=7,ls=300,li=301,ci=302,aa=303,oa=304,dr=306,sa=1e3,kt=1001,la=1002,Wt=1003,Al=1004,Oi=1005,gt=1006,xr=1007,Fn=1008,un=1009,cs=1010,us=1011,Ci=1012,Ha=1013,Bn=1014,sn=1015,Ri=1016,Va=1017,Ga=1018,ui=1020,fs=35902,ds=1021,hs=1022,It=1023,ps=1024,ms=1025,ai=1026,fi=1027,vs=1028,ka=1029,gs=1030,Wa=1031,Xa=1033,ar=33776,or=33777,sr=33778,lr=33779,ca=35840,ua=35841,fa=35842,da=35843,ha=36196,pa=37492,ma=37496,va=37808,ga=37809,_a=37810,xa=37811,Sa=37812,Ma=37813,Ea=37814,ya=37815,ba=37816,Ta=37817,Aa=37818,Ca=37819,wa=37820,Ra=37821,cr=36492,Pa=36494,Da=36495,_s=36283,La=36284,Ua=36285,Ia=36286,Cl=3200,wl=3201,Rl=0,Pl=1,En="",Ut="srgb",hi="srgb-linear",hr="linear",at="srgb",Gn=7680,to=519,Dl=512,Ll=513,Ul=514,xs=515,Il=516,Nl=517,Fl=518,Ol=519,no=35044,io="300 es",ln=2e3,fr=2001;class pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sr=Math.PI/180,Na=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[n&255]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function Mr(i,e,t){return(1-t)*i+t*e}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,r,a,s,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],m=n[5],g=n[8],S=r[0],p=r[3],u=r[6],C=r[1],b=r[4],E=r[7],B=r[2],R=r[5],w=r[8];return a[0]=s*S+o*C+l*B,a[3]=s*p+o*b+l*R,a[6]=s*u+o*E+l*w,a[1]=c*S+f*C+d*B,a[4]=c*p+f*b+d*R,a[7]=c*u+f*E+d*w,a[2]=h*S+m*C+g*B,a[5]=h*p+m*b+g*R,a[8]=h*u+m*E+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*s*f-t*o*c-n*a*f+n*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*s-o*c,h=o*l-f*a,m=c*a-s*l,g=t*d+n*h+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=d*S,e[1]=(r*c-f*n)*S,e[2]=(o*n-r*s)*S,e[3]=h*S,e[4]=(f*t-r*l)*S,e[5]=(r*a-o*t)*S,e[6]=m*S,e[7]=(n*l-c*t)*S,e[8]=(s*t-n*a)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Er.makeScale(e,t)),this}rotate(e){return this.premultiply(Er.makeRotation(-e)),this}translate(e,t){return this.premultiply(Er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new Ge;function Ss(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zl(){const i=wi("canvas");return i.style.display="block",i}const ro={};function Ti(i){i in ro||(ro[i]=!0)}function Hl(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Vl(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gl(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=cn(i.r),i.g=cn(i.g),i.b=cn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ao=[.64,.33,.3,.6,.15,.06],oo=[.2126,.7152,.0722],so=[.3127,.329],lo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),co=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[hi]:{primaries:ao,whitePoint:so,transfer:hr,toXYZ:lo,fromXYZ:co,luminanceCoefficients:oo,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:ao,whitePoint:so,transfer:at,toXYZ:lo,fromXYZ:co,luminanceCoefficients:oo,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});let kn;class kl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kn===void 0&&(kn=wi("canvas")),kn.width=e.width,kn.height=e.height;const n=kn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kn}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=cn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cn(t[n]/255)*255):t[n]=cn(t[n]);return{data:t,width:e.width,height:e.height}}else return e}}let Wl=0;class Ms{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wl++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(yr(r[s].image)):a.push(yr(r[s]))}else a=yr(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}let Xl=0;class _t extends pi{constructor(e=_t.DEFAULT_IMAGE,t=_t.DEFAULT_MAPPING,n=kt,r=kt,a=gt,s=Fn,o=It,l=un,c=_t.DEFAULT_ANISOTROPY,f=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xl++}),this.uuid=Pi(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ls)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sa:e.x=e.x-Math.floor(e.x);break;case kt:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sa:e.y=e.y-Math.floor(e.y);break;case kt:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=ls;_t.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,r=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const l=e.elements,c=l[0],f=l[4],d=l[8],h=l[1],m=l[5],g=l[9],S=l[2],p=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,E=(m+1)/2,B=(u+1)/2,R=(f+h)/4,w=(d+S)/4,H=(g+p)/4;return b>E&&b>B?b<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(b),r=R/n,a=w/n):E>B?E<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(E),n=R/r,a=H/r):B<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),n=w/a,r=H/a),this.set(n,r,a,t),this}let C=Math.sqrt((p-g)*(p-g)+(d-S)*(d-S)+(h-f)*(h-f));return Math.abs(C)<.001&&(C=1),this.x=(p-g)/C,this.y=(d-S)/C,this.z=(h-f)/C,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ql extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new _t(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ms(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Es extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yl extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=kt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],f=n[r+2],d=n[r+3];const h=a[s+0],m=a[s+1],g=a[s+2],S=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=g,e[t+3]=S;return}if(d!==S||l!==h||c!==m||f!==g){let p=1-o;const u=l*h+c*m+f*g+d*S,C=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){const B=Math.sqrt(b),R=Math.atan2(B,u*C);p=Math.sin(p*R)/B,o=Math.sin(o*R)/B}const E=o*C;if(l=l*p+h*E,c=c*p+m*E,f=f*p+g*E,d=d*p+S*E,p===1-o){const B=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=B,c*=B,f*=B,d*=B}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],d=a[s],h=a[s+1],m=a[s+2],g=a[s+3];return e[t]=o*g+f*d+l*m-c*h,e[t+1]=l*g+f*h+c*d-o*m,e[t+2]=c*g+f*m+o*h-l*d,e[t+3]=f*g-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),d=o(a/2),h=l(n/2),m=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=h*f*d+c*m*g,this._y=c*m*d-h*f*g,this._z=c*f*g+h*m*d,this._w=c*f*d-h*m*g;break;case"YXZ":this._x=h*f*d+c*m*g,this._y=c*m*d-h*f*g,this._z=c*f*g-h*m*d,this._w=c*f*d+h*m*g;break;case"ZXY":this._x=h*f*d-c*m*g,this._y=c*m*d+h*f*g,this._z=c*f*g+h*m*d,this._w=c*f*d-h*m*g;break;case"ZYX":this._x=h*f*d-c*m*g,this._y=c*m*d+h*f*g,this._z=c*f*g-h*m*d,this._w=c*f*d+h*m*g;break;case"YZX":this._x=h*f*d+c*m*g,this._y=c*m*d+h*f*g,this._z=c*f*g-h*m*d,this._w=c*f*d-h*m*g;break;case"XZY":this._x=h*f*d-c*m*g,this._y=c*m*d-h*f*g,this._z=c*f*g+h*m*d,this._w=c*f*d+h*m*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],h=n+o+d;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(f-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+s*o+r*c-a*l,this._y=r*f+s*l+a*o-n*c,this._z=a*f+s*c+n*l-r*o,this._w=s*f-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=s*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),f=2*(o*t-a*r),d=2*(a*n-s*t);return this.x=t+l*c+s*d-o*f,this.y=n+l*f+o*c-a*d,this.z=r+l*d+a*f-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const br=new W,uo=new Di;class Li{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Bt):Bt.fromBufferAttribute(a,s),Bt.applyMatrix4(e.matrixWorld),this.expandByPoint(Bt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bi.copy(n.boundingBox)),Bi.applyMatrix4(e.matrixWorld),this.union(Bi)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bt),Bt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Si),zi.subVectors(this.max,Si),Wn.subVectors(e.a,Si),Xn.subVectors(e.b,Si),qn.subVectors(e.c,Si),vn.subVectors(Xn,Wn),gn.subVectors(qn,Xn),Cn.subVectors(Wn,qn);let t=[0,-vn.z,vn.y,0,-gn.z,gn.y,0,-Cn.z,Cn.y,vn.z,0,-vn.x,gn.z,0,-gn.x,Cn.z,0,-Cn.x,-vn.y,vn.x,0,-gn.y,gn.x,0,-Cn.y,Cn.x,0];return!Tr(t,Wn,Xn,qn,zi)||(t=[1,0,0,0,1,0,0,0,1],!Tr(t,Wn,Xn,qn,zi))?!1:(Hi.crossVectors(vn,gn),t=[Hi.x,Hi.y,Hi.z],Tr(t,Wn,Xn,qn,zi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qt=[new W,new W,new W,new W,new W,new W,new W,new W],Bt=new W,Bi=new Li,Wn=new W,Xn=new W,qn=new W,vn=new W,gn=new W,Cn=new W,Si=new W,zi=new W,Hi=new W,wn=new W;function Tr(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){wn.fromArray(i,a);const o=r.x*Math.abs(wn.x)+r.y*Math.abs(wn.y)+r.z*Math.abs(wn.z),l=e.dot(wn),c=t.dot(wn),f=n.dot(wn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Zl=new Li,Mi=new W,Ar=new W;class qa{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zl.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mi.subVectors(e,this.center);const t=Mi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Mi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mi.copy(e.center).add(Ar)),this.expandByPoint(Mi.copy(e.center).sub(Ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const en=new W,Cr=new W,Vi=new W,_n=new W,wr=new W,Gi=new W,Rr=new W;class Kl{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cr.copy(e).add(t).multiplyScalar(.5),Vi.copy(t).sub(e).normalize(),_n.copy(this.origin).sub(Cr);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Vi),o=_n.dot(this.direction),l=-_n.dot(Vi),c=_n.lengthSq(),f=Math.abs(1-s*s);let d,h,m,g;if(f>0)if(d=s*l-o,h=s*o-l,g=a*f,d>=0)if(h>=-g)if(h<=g){const S=1/f;d*=S,h*=S,m=d*(d+s*h+2*o)+h*(s*d+h+2*l)+c}else h=a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-s*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-a,-l),a),m=h*(h+2*l)+c):(d=Math.max(0,-(s*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+h*(h+2*l)+c);else h=s>0?-a:a,d=Math.max(0,-(s*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Cr).addScaledVector(Vi,h),m}intersectSphere(e,t){en.subVectors(e.center,this.origin);const n=en.dot(this.direction),r=en.dot(en)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(a=(e.min.y-h.y)*f,s=(e.max.y-h.y)*f):(a=(e.max.y-h.y)*f,s=(e.min.y-h.y)*f),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,n,r,a){wr.subVectors(t,e),Gi.subVectors(n,e),Rr.crossVectors(wr,Gi);let s=this.direction.dot(Rr),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;_n.subVectors(this.origin,e);const l=o*this.direction.dot(Gi.crossVectors(_n,Gi));if(l<0)return null;const c=o*this.direction.dot(wr.cross(_n));if(c<0||l+c>s)return null;const f=-o*_n.dot(Rr);return f<0?null:this.at(f/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,r,a,s,o,l,c,f,d,h,m,g,S,p){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,f,d,h,m,g,S,p)}set(e,t,n,r,a,s,o,l,c,f,d,h,m,g,S,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=r,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=h,u[3]=m,u[7]=g,u[11]=S,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Yn.setFromMatrixColumn(e,0).length(),a=1/Yn.setFromMatrixColumn(e,1).length(),s=1/Yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const h=s*f,m=s*d,g=o*f,S=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=g+m*c,t[10]=s*l}else if(e.order==="YXZ"){const h=l*f,m=l*d,g=c*f,S=c*d;t[0]=h+S*o,t[4]=g*o-m,t[8]=s*c,t[1]=s*d,t[5]=s*f,t[9]=-o,t[2]=m*o-g,t[6]=S+h*o,t[10]=s*l}else if(e.order==="ZXY"){const h=l*f,m=l*d,g=c*f,S=c*d;t[0]=h-S*o,t[4]=-s*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=s*f,t[9]=S-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const h=s*f,m=s*d,g=o*f,S=o*d;t[0]=l*f,t[4]=g*c-m,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const h=s*l,m=s*c,g=o*l,S=o*c;t[0]=l*f,t[4]=S-h*d,t[8]=g*d+m,t[1]=d,t[5]=s*f,t[9]=-o*f,t[2]=-c*f,t[6]=m*d+g,t[10]=h-S*d}else if(e.order==="XZY"){const h=s*l,m=s*c,g=o*l,S=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=h*d+S,t[5]=s*f,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*f,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($l,e,jl)}lookAt(e,t,n){const r=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),xn.crossVectors(n,wt),xn.lengthSq()===0&&(Math.abs(n.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),xn.crossVectors(n,wt)),xn.normalize(),ki.crossVectors(wt,xn),r[0]=xn.x,r[4]=ki.x,r[8]=wt.x,r[1]=xn.y,r[5]=ki.y,r[9]=wt.y,r[2]=xn.z,r[6]=ki.z,r[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],m=n[13],g=n[2],S=n[6],p=n[10],u=n[14],C=n[3],b=n[7],E=n[11],B=n[15],R=r[0],w=r[4],H=r[8],M=r[12],x=r[1],P=r[5],ee=r[9],N=r[13],$=r[2],re=r[6],j=r[10],le=r[14],X=r[3],he=r[7],_e=r[11],Ee=r[15];return a[0]=s*R+o*x+l*$+c*X,a[4]=s*w+o*P+l*re+c*he,a[8]=s*H+o*ee+l*j+c*_e,a[12]=s*M+o*N+l*le+c*Ee,a[1]=f*R+d*x+h*$+m*X,a[5]=f*w+d*P+h*re+m*he,a[9]=f*H+d*ee+h*j+m*_e,a[13]=f*M+d*N+h*le+m*Ee,a[2]=g*R+S*x+p*$+u*X,a[6]=g*w+S*P+p*re+u*he,a[10]=g*H+S*ee+p*j+u*_e,a[14]=g*M+S*N+p*le+u*Ee,a[3]=C*R+b*x+E*$+B*X,a[7]=C*w+b*P+E*re+B*he,a[11]=C*H+b*ee+E*j+B*_e,a[15]=C*M+b*N+E*le+B*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],h=e[10],m=e[14],g=e[3],S=e[7],p=e[11],u=e[15];return g*(+a*l*d-r*c*d-a*o*h+n*c*h+r*o*m-n*l*m)+S*(+t*l*m-t*c*h+a*s*h-r*s*m+r*c*f-a*l*f)+p*(+t*c*d-t*o*m-a*s*d+n*s*m+a*o*f-n*c*f)+u*(-r*o*f-t*l*d+t*o*h+r*s*d-n*s*h+n*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],h=e[10],m=e[11],g=e[12],S=e[13],p=e[14],u=e[15],C=d*p*c-S*h*c+S*l*m-o*p*m-d*l*u+o*h*u,b=g*h*c-f*p*c-g*l*m+s*p*m+f*l*u-s*h*u,E=f*S*c-g*d*c+g*o*m-s*S*m-f*o*u+s*d*u,B=g*d*l-f*S*l-g*o*h+s*S*h+f*o*p-s*d*p,R=t*C+n*b+r*E+a*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return e[0]=C*w,e[1]=(S*h*a-d*p*a-S*r*m+n*p*m+d*r*u-n*h*u)*w,e[2]=(o*p*a-S*l*a+S*r*c-n*p*c-o*r*u+n*l*u)*w,e[3]=(d*l*a-o*h*a-d*r*c+n*h*c+o*r*m-n*l*m)*w,e[4]=b*w,e[5]=(f*p*a-g*h*a+g*r*m-t*p*m-f*r*u+t*h*u)*w,e[6]=(g*l*a-s*p*a-g*r*c+t*p*c+s*r*u-t*l*u)*w,e[7]=(s*h*a-f*l*a+f*r*c-t*h*c-s*r*m+t*l*m)*w,e[8]=E*w,e[9]=(g*d*a-f*S*a-g*n*m+t*S*m+f*n*u-t*d*u)*w,e[10]=(s*S*a-g*o*a+g*n*c-t*S*c-s*n*u+t*o*u)*w,e[11]=(f*o*a-s*d*a-f*n*c+t*d*c+s*n*m-t*o*m)*w,e[12]=B*w,e[13]=(f*S*r-g*d*r+g*n*h-t*S*h-f*n*p+t*d*p)*w,e[14]=(g*o*r-s*S*r-g*n*l+t*S*l+s*n*p-t*o*p)*w,e[15]=(s*d*r-f*o*r+f*n*l-t*d*l-s*n*h+t*o*h)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,f=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*s,0,c*l-r*o,f*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,f=s+s,d=o+o,h=a*c,m=a*f,g=a*d,S=s*f,p=s*d,u=o*d,C=l*c,b=l*f,E=l*d,B=n.x,R=n.y,w=n.z;return r[0]=(1-(S+u))*B,r[1]=(m+E)*B,r[2]=(g-b)*B,r[3]=0,r[4]=(m-E)*R,r[5]=(1-(h+u))*R,r[6]=(p+C)*R,r[7]=0,r[8]=(g+b)*w,r[9]=(p-C)*w,r[10]=(1-(h+S))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let a=Yn.set(r[0],r[1],r[2]).length();const s=Yn.set(r[4],r[5],r[6]).length(),o=Yn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],zt.copy(this);const c=1/a,f=1/s,d=1/o;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=f,zt.elements[5]*=f,zt.elements[6]*=f,zt.elements[8]*=d,zt.elements[9]*=d,zt.elements[10]*=d,t.setFromRotationMatrix(zt),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=ln){const l=this.elements,c=2*a/(t-e),f=2*a/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let m,g;if(o===ln)m=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===fr)m=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=ln){const l=this.elements,c=1/(t-e),f=1/(n-r),d=1/(s-a),h=(t+e)*c,m=(n+r)*f;let g,S;if(o===ln)g=(s+a)*d,S=-2*d;else if(o===fr)g=a*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=S,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yn=new W,zt=new ft,$l=new W(0,0,0),jl=new W(1,1,1),xn=new W,ki=new W,wt=new W,fo=new ft,ho=new Di;class fn{constructor(e=0,t=0,n=0,r=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],f=r[9],d=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,m),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class ys{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jl=0;const po=new W,Zn=new Di,tn=new ft,Wi=new W,Ei=new W,Ql=new W,ec=new Di,mo=new W(1,0,0),vo=new W(0,1,0),go=new W(0,0,1),_o={type:"added"},tc={type:"removed"},Kn={type:"childadded",child:null},Pr={type:"childremoved",child:null};class Pt extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new W,t=new fn,n=new Di,r=new W(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ge}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.premultiply(Zn),this}rotateX(e){return this.rotateOnAxis(mo,e)}rotateY(e){return this.rotateOnAxis(vo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mo,e)}translateY(e){return this.translateOnAxis(vo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wi.copy(e):Wi.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Ei,Wi,this.up):tn.lookAt(Wi,Ei,this.up),this.quaternion.setFromRotationMatrix(tn),r&&(tn.extractRotation(r.matrixWorld),Zn.setFromRotationMatrix(tn),this.quaternion.premultiply(Zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_o),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tc),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_o),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,e,Ql),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,ec,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),f=s(e.images),d=s(e.shapes),h=s(e.skeletons),m=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Pt.DEFAULT_UP=new W(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ht=new W,nn=new W,Dr=new W,rn=new W,$n=new W,jn=new W,xo=new W,Lr=new W,Ur=new W,Ir=new W,Nr=new ct,Fr=new ct,Or=new ct;class Gt{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ht.subVectors(e,t),r.cross(Ht);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Ht.subVectors(r,t),nn.subVectors(n,t),Dr.subVectors(e,t);const s=Ht.dot(Ht),o=Ht.dot(nn),l=Ht.dot(Dr),c=nn.dot(nn),f=nn.dot(Dr),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;const h=1/d,m=(c*l-o*f)*h,g=(s*f-o*l)*h;return a.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,rn.x),l.addScaledVector(s,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Nr.setScalar(0),Fr.setScalar(0),Or.setScalar(0),Nr.fromBufferAttribute(e,t),Fr.fromBufferAttribute(e,n),Or.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Nr,a.x),s.addScaledVector(Fr,a.y),s.addScaledVector(Or,a.z),s}static isFrontFacing(e,t,n,r){return Ht.subVectors(n,t),nn.subVectors(e,t),Ht.cross(nn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ht.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Ht.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return Gt.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return Gt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;$n.subVectors(r,n),jn.subVectors(a,n),Lr.subVectors(e,n);const l=$n.dot(Lr),c=jn.dot(Lr);if(l<=0&&c<=0)return t.copy(n);Ur.subVectors(e,r);const f=$n.dot(Ur),d=jn.dot(Ur);if(f>=0&&d<=f)return t.copy(r);const h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return s=l/(l-f),t.copy(n).addScaledVector($n,s);Ir.subVectors(e,a);const m=$n.dot(Ir),g=jn.dot(Ir);if(g>=0&&m<=g)return t.copy(a);const S=m*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(jn,o);const p=f*g-m*d;if(p<=0&&d-f>=0&&m-g>=0)return xo.subVectors(a,r),o=(d-f)/(d-f+(m-g)),t.copy(r).addScaledVector(xo,o);const u=1/(p+S+h);return s=S*u,o=h*u,t.copy(n).addScaledVector($n,s).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Br(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Bl(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Br(s,a,e+1/3),this.g=Br(s,a,e),this.b=Br(s,a,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=Ut){function n(a){a!==void 0&&parseFloat(a)<1}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=bs[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ke.fromWorkingColorSpace(vt.copy(this),e),Math.round(Tt(vt.r*255,0,255))*65536+Math.round(Tt(vt.g*255,0,255))*256+Math.round(Tt(vt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(vt.copy(this),t);const n=vt.r,r=vt.g,a=vt.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let l,c;const f=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=f<=.5?d/(s+o):d/(2-s-o),s){case n:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-n)/d+2;break;case a:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(vt.copy(this),t),e.r=vt.r,e.g=vt.g,e.b=vt.b,e}getStyle(e=Ut){Ke.fromWorkingColorSpace(vt.copy(this),e);const t=vt.r,n=vt.g,r=vt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Xi);const n=Mr(Sn.h,Xi.h,t),r=Mr(Sn.s,Xi.s,t),a=Mr(Sn.l,Xi.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vt=new et;et.NAMES=bs;let nc=0;class pr extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=Pi(),this.name="",this.blending=ri,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$r,this.blendDst=jr,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=to,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0)continue;const r=this[t];r!==void 0&&(r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n)}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$r&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Nn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==to&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){}}class Ts extends pr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ss,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new W,qi=new Pe;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=no,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qi.fromBufferAttribute(this,t),qi.applyMatrix3(e),this.setXY(t,qi.x,qi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),a=bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==no&&(e.usage=this.usage),e}}class As extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cs extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class On extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ic=0;const Lt=new ft,zr=new Pt,Jn=new W,Rt=new Li,yi=new Li,pt=new W;class zn extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ss(e)?Cs:As)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Lt.makeRotationFromQuaternion(e),this.applyMatrix4(Lt),this}rotateX(e){return Lt.makeRotationX(e),this.applyMatrix4(Lt),this}rotateY(e){return Lt.makeRotationY(e),this.applyMatrix4(Lt),this}rotateZ(e){return Lt.makeRotationZ(e),this.applyMatrix4(Lt),this}translate(e,t,n){return Lt.makeTranslation(e,t,n),this.applyMatrix4(Lt),this}scale(e,t,n){return Lt.makeScale(e,t,n),this.applyMatrix4(Lt),this}lookAt(e){return zr.lookAt(e),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new On(n,3))}else{for(let n=0,r=t.count;n<r;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count,t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];Rt.setFromBufferAttribute(a),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];yi.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Rt.min,yi.min),Rt.expandByPoint(pt),pt.addVectors(Rt.max,yi.max),Rt.expandByPoint(pt)):(Rt.expandByPoint(yi.min),Rt.expandByPoint(yi.max))}Rt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)pt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(pt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)pt.fromBufferAttribute(o,c),l&&(Jn.fromBufferAttribute(e,c),pt.add(Jn)),r=Math.max(r,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;const n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<n.count;H++)o[H]=new W,l[H]=new W;const c=new W,f=new W,d=new W,h=new Pe,m=new Pe,g=new Pe,S=new W,p=new W;function u(H,M,x){c.fromBufferAttribute(n,H),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),h.fromBufferAttribute(a,H),m.fromBufferAttribute(a,M),g.fromBufferAttribute(a,x),f.sub(c),d.sub(c),m.sub(h),g.sub(h);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(S.copy(f).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(P),o[H].add(S),o[M].add(S),o[x].add(S),l[H].add(p),l[M].add(p),l[x].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let H=0,M=C.length;H<M;++H){const x=C[H],P=x.start,ee=x.count;for(let N=P,$=P+ee;N<$;N+=3)u(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new W,E=new W,B=new W,R=new W;function w(H){B.fromBufferAttribute(r,H),R.copy(B);const M=o[H];b.copy(M),b.sub(B.multiplyScalar(B.dot(M))).normalize(),E.crossVectors(R,M);const P=E.dot(l[H])<0?-1:1;s.setXYZW(H,b.x,b.y,b.z,P)}for(let H=0,M=C.length;H<M;++H){const x=C[H],P=x.start,ee=x.count;for(let N=P,$=P+ee;N<$;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const r=new W,a=new W,s=new W,o=new W,l=new W,c=new W,f=new W,d=new W;if(e)for(let h=0,m=e.count;h<m;h+=3){const g=e.getX(h+0),S=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,p),f.subVectors(s,a),d.subVectors(r,a),f.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(f),l.add(f),c.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),f.subVectors(s,a),d.subVectors(r,a),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f);let m=0,g=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*f;for(let u=0;u<f;u++)h[g++]=c[m++]}return new Zt(h,f,d)}if(this.index===null)return this;const t=new zn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,d=c.length;f<d;f++){const h=c[f],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){const m=c[d];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const a=e.morphAttributes;for(const c in a){const f=[],d=a[c];for(let h=0,m=d.length;h<m;h++)f.push(d[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,f=s.length;c<f;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new ft,Rn=new Kl,Yi=new qa,Mo=new W,Zi=new W,Ki=new W,$i=new W,Hr=new W,ji=new W,Eo=new W,Ji=new W;class Nt extends Pt{constructor(e=new zn,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){ji.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=o[l],d=a[l];f!==0&&(Hr.fromBufferAttribute(d,e),s?ji.addScaledVector(Hr,f):ji.addScaledVector(Hr.sub(t),f))}t.add(ji)}return t}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yi.copy(n.boundingSphere),Yi.applyMatrix4(a),Rn.copy(e.ray).recast(e.near),!(Yi.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(Yi,Mo)===null||Rn.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(So.copy(a).invert(),Rn.copy(e.ray).applyMatrix4(So),!(n.boundingBox!==null&&Rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rn)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,h=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,S=h.length;g<S;g++){const p=h[g],u=s[p.materialIndex],C=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=C,B=b;E<B;E+=3){const R=o.getX(E),w=o.getX(E+1),H=o.getX(E+2);r=Qi(this,u,e,n,c,f,d,R,w,H),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let p=g,u=S;p<u;p+=3){const C=o.getX(p),b=o.getX(p+1),E=o.getX(p+2);r=Qi(this,s,e,n,c,f,d,C,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,S=h.length;g<S;g++){const p=h[g],u=s[p.materialIndex],C=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=C,B=b;E<B;E+=3){const R=E,w=E+1,H=E+2;r=Qi(this,u,e,n,c,f,d,R,w,H),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=g,u=S;p<u;p+=3){const C=p,b=p+1,E=p+2;r=Qi(this,s,e,n,c,f,d,C,b,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function rc(i,e,t,n,r,a,s,o){let l;if(e.side===At?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===Tn,o),l===null)return null;Ji.copy(o),Ji.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ji);return c<t.near||c>t.far?null:{distance:c,point:Ji.clone(),object:i}}function Qi(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Zi),i.getVertexPosition(l,Ki),i.getVertexPosition(c,$i);const f=rc(i,e,t,n,Zi,Ki,$i,Eo);if(f){const d=new W;Gt.getBarycoord(Eo,Zi,Ki,$i,d),r&&(f.uv=Gt.getInterpolatedAttribute(r,o,l,c,d,new Pe)),a&&(f.uv1=Gt.getInterpolatedAttribute(a,o,l,c,d,new Pe)),s&&(f.normal=Gt.getInterpolatedAttribute(s,o,l,c,d,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};Gt.getNormal(Zi,Ki,$i,h.normal),f.face=h,f.barycoord=d}return f}class Ui extends zn{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],f=[],d=[];let h=0,m=0;g("z","y","x",-1,-1,n,t,e,s,a,0),g("z","y","x",1,-1,n,t,-e,s,a,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new On(c,3)),this.setAttribute("normal",new On(f,3)),this.setAttribute("uv",new On(d,2));function g(S,p,u,C,b,E,B,R,w,H,M){const x=E/w,P=B/H,ee=E/2,N=B/2,$=R/2,re=w+1,j=H+1;let le=0,X=0;const he=new W;for(let _e=0;_e<j;_e++){const Ee=_e*P-N;for(let Be=0;Be<re;Be++){const $e=Be*x-ee;he[S]=$e*C,he[p]=Ee*b,he[u]=$,c.push(he.x,he.y,he.z),he[S]=0,he[p]=0,he[u]=R>0?1:-1,f.push(he.x,he.y,he.z),d.push(Be/w),d.push(1-_e/H),le+=1}}for(let _e=0;_e<H;_e++)for(let Ee=0;Ee<w;Ee++){const Be=h+Ee+re*_e,$e=h+Ee+re*(_e+1),J=h+(Ee+1)+re*(_e+1),fe=h+(Ee+1)+re*_e;l.push(Be,$e,fe),l.push($e,J,fe),X+=6}o.addGroup(m,X,M),m+=X,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function di(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?e[t][n]=null:e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function St(i){const e={};for(let t=0;t<i.length;t++){const n=di(i[t]);for(const r in n)e[r]=n[r]}return e}function ac(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ws(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const oc={clone:di,merge:St};var sc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends pr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sc,this.fragmentShader=lc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=di(e.uniforms),this.uniformsGroups=ac(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Rs extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mn=new W,yo=new Pe,bo=new Pe;class Vt extends Rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mn.x,Mn.y).multiplyScalar(-e/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mn.x,Mn.y).multiplyScalar(-e/Mn.z)}getViewSize(e,t){return this.getViewBounds(e,yo,bo),t.subVectors(bo,yo)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qn=-90,ei=1;class cc extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vt(Qn,ei,e,t);r.layers=this.layers,this.add(r);const a=new Vt(Qn,ei,e,t);a.layers=this.layers,this.add(a);const s=new Vt(Qn,ei,e,t);s.layers=this.layers,this.add(s);const o=new Vt(Qn,ei,e,t);o.layers=this.layers,this.add(o);const l=new Vt(Qn,ei,e,t);l.layers=this.layers,this.add(l);const c=new Vt(Qn,ei,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,h,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ps extends _t{constructor(e,t,n,r,a,s,o,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:li,super(e,t,n,r,a,s,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uc extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ps(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),a=new Xt({name:"CubemapFromEquirect",uniforms:di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:yn});a.uniforms.tEquirect.value=t;const s=new Nt(r,a),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=gt),new cc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const Vr=new W,fc=new W,dc=new Ge;class Un{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Vr.subVectors(n,t).cross(fc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Vr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dc.getNormalMatrix(e),r=this.coplanarPoint(Vr).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pn=new qa,er=new W;class Ds{constructor(e=new Un,t=new Un,n=new Un,r=new Un,a=new Un,s=new Un){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln){const n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],f=r[5],d=r[6],h=r[7],m=r[8],g=r[9],S=r[10],p=r[11],u=r[12],C=r[13],b=r[14],E=r[15];if(n[0].setComponents(l-a,h-c,p-m,E-u).normalize(),n[1].setComponents(l+a,h+c,p+m,E+u).normalize(),n[2].setComponents(l+s,h+f,p+g,E+C).normalize(),n[3].setComponents(l-s,h-f,p-g,E-C).normalize(),n[4].setComponents(l-o,h-d,p-S,E-b).normalize(),t===ln)n[5].setComponents(l+o,h+d,p+S,E+b).normalize();else if(t===fr)n[5].setComponents(o,d,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(e){return Pn.center.set(0,0,0),Pn.radius=.7071067811865476,Pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(er.x=r.normal.x>0?e.max.x:e.min.x,er.y=r.normal.y>0?e.max.y:e.min.y,er.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ls(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function hc(i){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){const g=d[h],S=d[m];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,d[h]=S)}d.length=h+1;for(let m=0,g=d.length;m<g;m++){const S=d[m];i.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}class mi extends zn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,d=e/o,h=t/l,m=[],g=[],S=[],p=[];for(let u=0;u<f;u++){const C=u*h-s;for(let b=0;b<c;b++){const E=b*d-a;g.push(E,-C,0),S.push(0,0,1),p.push(b/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let C=0;C<o;C++){const b=C+c*u,E=C+c*(u+1),B=C+1+c*(u+1),R=C+1+c*u;m.push(b,E,R),m.push(E,B,R)}this.setIndex(m),this.setAttribute("position",new On(g,3)),this.setAttribute("normal",new On(S,3)),this.setAttribute("uv",new On(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.widthSegments,e.heightSegments)}}var pc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mc=`#ifdef USE_ALPHAHASH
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
#endif`,vc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_c=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sc=`#ifdef USE_AOMAP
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
#endif`,Mc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ec=`#ifdef USE_BATCHING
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
#endif`,yc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cc=`#ifdef USE_IRIDESCENCE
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
#endif`,wc=`#ifdef USE_BUMPMAP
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
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ic=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oc=`#define PI 3.141592653589793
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
} // validated`,Bc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zc=`vec3 transformedNormal = objectNormal;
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
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tu=`#ifdef USE_GRADIENTMAP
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
}`,nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,au=`uniform bool receiveShadow;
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
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,su=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fu=`PhysicalMaterial material;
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
#endif`,du=`struct PhysicalMaterial {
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
}`,hu=`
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
#endif`,pu=`#if defined( RE_IndirectDiffuse )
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
#endif`,mu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_u=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Su=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,bu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Au=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`#ifdef USE_MORPHTARGETS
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
#endif`,Pu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Du=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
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
#endif`,Ou=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ku=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ju=`float getShadowMask() {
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
}`,Qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Ef=`#define DISTANCE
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
}`,yf=`#define DISTANCE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Pf=`#define LAMBERT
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
}`,Df=`#define LAMBERT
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
}`,Lf=`#define MATCAP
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
}`,Uf=`#define MATCAP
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
}`,If=`#define NORMAL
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
}`,Nf=`#define NORMAL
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
}`,Ff=`#define PHONG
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
}`,Of=`#define PHONG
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,Hf=`#define TOON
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
}`,Vf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 color;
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
}`,qf=`uniform float rotation;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:pc,alphahash_pars_fragment:mc,alphamap_fragment:vc,alphamap_pars_fragment:gc,alphatest_fragment:_c,alphatest_pars_fragment:xc,aomap_fragment:Sc,aomap_pars_fragment:Mc,batching_pars_vertex:Ec,batching_vertex:yc,begin_vertex:bc,beginnormal_vertex:Tc,bsdfs:Ac,iridescence_fragment:Cc,bumpmap_pars_fragment:wc,clipping_planes_fragment:Rc,clipping_planes_pars_fragment:Pc,clipping_planes_pars_vertex:Dc,clipping_planes_vertex:Lc,color_fragment:Uc,color_pars_fragment:Ic,color_pars_vertex:Nc,color_vertex:Fc,common:Oc,cube_uv_reflection_fragment:Bc,defaultnormal_vertex:zc,displacementmap_pars_vertex:Hc,displacementmap_vertex:Vc,emissivemap_fragment:Gc,emissivemap_pars_fragment:kc,colorspace_fragment:Wc,colorspace_pars_fragment:Xc,envmap_fragment:qc,envmap_common_pars_fragment:Yc,envmap_pars_fragment:Zc,envmap_pars_vertex:Kc,envmap_physical_pars_fragment:ou,envmap_vertex:$c,fog_vertex:jc,fog_pars_vertex:Jc,fog_fragment:Qc,fog_pars_fragment:eu,gradientmap_pars_fragment:tu,lightmap_pars_fragment:nu,lights_lambert_fragment:iu,lights_lambert_pars_fragment:ru,lights_pars_begin:au,lights_toon_fragment:su,lights_toon_pars_fragment:lu,lights_phong_fragment:cu,lights_phong_pars_fragment:uu,lights_physical_fragment:fu,lights_physical_pars_fragment:du,lights_fragment_begin:hu,lights_fragment_maps:pu,lights_fragment_end:mu,logdepthbuf_fragment:vu,logdepthbuf_pars_fragment:gu,logdepthbuf_pars_vertex:_u,logdepthbuf_vertex:xu,map_fragment:Su,map_pars_fragment:Mu,map_particle_fragment:Eu,map_particle_pars_fragment:yu,metalnessmap_fragment:bu,metalnessmap_pars_fragment:Tu,morphinstance_vertex:Au,morphcolor_vertex:Cu,morphnormal_vertex:wu,morphtarget_pars_vertex:Ru,morphtarget_vertex:Pu,normal_fragment_begin:Du,normal_fragment_maps:Lu,normal_pars_fragment:Uu,normal_pars_vertex:Iu,normal_vertex:Nu,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:Ou,clearcoat_normal_fragment_maps:Bu,clearcoat_pars_fragment:zu,iridescence_pars_fragment:Hu,opaque_fragment:Vu,packing:Gu,premultiplied_alpha_fragment:ku,project_vertex:Wu,dithering_fragment:Xu,dithering_pars_fragment:qu,roughnessmap_fragment:Yu,roughnessmap_pars_fragment:Zu,shadowmap_pars_fragment:Ku,shadowmap_pars_vertex:$u,shadowmap_vertex:ju,shadowmask_pars_fragment:Ju,skinbase_vertex:Qu,skinning_pars_vertex:ef,skinning_vertex:tf,skinnormal_vertex:nf,specularmap_fragment:rf,specularmap_pars_fragment:af,tonemapping_fragment:of,tonemapping_pars_fragment:sf,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:uf,uv_pars_vertex:ff,uv_vertex:df,worldpos_vertex:hf,background_vert:pf,background_frag:mf,backgroundCube_vert:vf,backgroundCube_frag:gf,cube_vert:_f,cube_frag:xf,depth_vert:Sf,depth_frag:Mf,distanceRGBA_vert:Ef,distanceRGBA_frag:yf,equirect_vert:bf,equirect_frag:Tf,linedashed_vert:Af,linedashed_frag:Cf,meshbasic_vert:wf,meshbasic_frag:Rf,meshlambert_vert:Pf,meshlambert_frag:Df,meshmatcap_vert:Lf,meshmatcap_frag:Uf,meshnormal_vert:If,meshnormal_frag:Nf,meshphong_vert:Ff,meshphong_frag:Of,meshphysical_vert:Bf,meshphysical_frag:zf,meshtoon_vert:Hf,meshtoon_frag:Vf,points_vert:Gf,points_frag:kf,shadow_vert:Wf,shadow_frag:Xf,sprite_vert:qf,sprite_frag:Yf},pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Yt={basic:{uniforms:St([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:St([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:St([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:St([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:St([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new et(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:St([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:St([pe.points,pe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:St([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:St([pe.common,pe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:St([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:St([pe.sprite,pe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:St([pe.common,pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:St([pe.lights,pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Yt.physical={uniforms:St([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const tr={r:0,b:0,g:0},Dn=new fn,Zf=new ft;function Kf(i,e,t,n,r,a,s){const o=new et(0);let l=a===!0?0:1,c,f,d=null,h=0,m=null;function g(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?t:e).get(b)),b}function S(C){let b=!1;const E=g(C);E===null?u(o,l):E&&E.isColor&&(u(E,1),b=!0);const B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,s):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(C,b){const E=g(b);E&&(E.isCubeTexture||E.mapping===dr)?(f===void 0&&(f=new Nt(new Ui(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:di(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(B,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Dn.copy(b.backgroundRotation),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(Dn)),f.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,(d!==E||h!==E.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,d=E,h=E.version,m=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Nt(new mi(2,2),new Xt({name:"BackgroundMaterial",uniforms:di(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,h=E.version,m=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function u(C,b){C.getRGB(tr,ws(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,b,s)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),l=b,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,u(o,l)},render:S,addToRenderList:p}}function $f(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function o(x,P,ee,N,$){let re=!1;const j=d(N,ee,P);a!==j&&(a=j,c(a.object)),re=m(x,N,ee,$),re&&g(x,N,ee,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(re||s)&&(s=!1,E(x,P,ee,N),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function f(x){return i.deleteVertexArray(x)}function d(x,P,ee){const N=ee.wireframe===!0;let $=n[x.id];$===void 0&&($={},n[x.id]=$);let re=$[P.id];re===void 0&&(re={},$[P.id]=re);let j=re[N];return j===void 0&&(j=h(l()),re[N]=j),j}function h(x){const P=[],ee=[],N=[];for(let $=0;$<t;$++)P[$]=0,ee[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:ee,attributeDivisors:N,object:x,attributes:{},index:null}}function m(x,P,ee,N){const $=a.attributes,re=P.attributes;let j=0;const le=ee.getAttributes();for(const X in le)if(le[X].location>=0){const _e=$[X];let Ee=re[X];if(Ee===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(Ee=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(Ee=x.instanceColor)),_e===void 0||_e.attribute!==Ee||Ee&&_e.data!==Ee.data)return!0;j++}return a.attributesNum!==j||a.index!==N}function g(x,P,ee,N){const $={},re=P.attributes;let j=0;const le=ee.getAttributes();for(const X in le)if(le[X].location>=0){let _e=re[X];_e===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor));const Ee={};Ee.attribute=_e,_e&&_e.data&&(Ee.data=_e.data),$[X]=Ee,j++}a.attributes=$,a.attributesNum=j,a.index=N}function S(){const x=a.newAttributes;for(let P=0,ee=x.length;P<ee;P++)x[P]=0}function p(x){u(x,0)}function u(x,P){const ee=a.newAttributes,N=a.enabledAttributes,$=a.attributeDivisors;ee[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),$[x]!==P&&(i.vertexAttribDivisor(x,P),$[x]=P)}function C(){const x=a.newAttributes,P=a.enabledAttributes;for(let ee=0,N=P.length;ee<N;ee++)P[ee]!==x[ee]&&(i.disableVertexAttribArray(ee),P[ee]=0)}function b(x,P,ee,N,$,re,j){j===!0?i.vertexAttribIPointer(x,P,ee,$,re):i.vertexAttribPointer(x,P,ee,N,$,re)}function E(x,P,ee,N){S();const $=N.attributes,re=ee.getAttributes(),j=P.defaultAttributeValues;for(const le in re){const X=re[le];if(X.location>=0){let he=$[le];if(he===void 0&&(le==="instanceMatrix"&&x.instanceMatrix&&(he=x.instanceMatrix),le==="instanceColor"&&x.instanceColor&&(he=x.instanceColor)),he!==void 0){const _e=he.normalized,Ee=he.itemSize,Be=e.get(he);if(Be===void 0)continue;const $e=Be.buffer,J=Be.type,fe=Be.bytesPerElement,Te=J===i.INT||J===i.UNSIGNED_INT||he.gpuType===Ha;if(he.isInterleavedBufferAttribute){const me=he.data,we=me.stride,Fe=he.offset;if(me.isInstancedInterleavedBuffer){for(let ke=0;ke<X.locationSize;ke++)u(X.location+ke,me.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<X.locationSize;ke++)p(X.location+ke);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let ke=0;ke<X.locationSize;ke++)b(X.location+ke,Ee/X.locationSize,J,_e,we*fe,(Fe+Ee/X.locationSize*ke)*fe,Te)}else{if(he.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)u(X.location+me,he.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let me=0;me<X.locationSize;me++)p(X.location+me);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let me=0;me<X.locationSize;me++)b(X.location+me,Ee/X.locationSize,J,_e,Ee*fe,Ee/X.locationSize*me*fe,Te)}}else if(j!==void 0){const _e=j[le];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(X.location,_e);break;case 3:i.vertexAttrib3fv(X.location,_e);break;case 4:i.vertexAttrib4fv(X.location,_e);break;default:i.vertexAttrib1fv(X.location,_e)}}}}C()}function B(){H();for(const x in n){const P=n[x];for(const ee in P){const N=P[ee];for(const $ in N)f(N[$].object),delete N[$];delete P[ee]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const ee in P){const N=P[ee];for(const $ in N)f(N[$].object),delete N[$];delete P[ee]}delete n[x.id]}function w(x){for(const P in n){const ee=n[P];if(ee[x.id]===void 0)continue;const N=ee[x.id];for(const $ in N)f(N[$].object),delete N[$];delete ee[x.id]}}function H(){M(),s=!0,a!==r&&(a=r,c(a.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:H,resetDefaultState:M,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:p,disableUnusedAttributes:C}}function jf(i,e,t){let n;function r(c){n=c}function a(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function s(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let m=0;for(let g=0;g<d;g++)m+=f[g];t.update(m,n,1)}function l(c,f,d,h){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)s(c[g],f[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,d);let g=0;for(let S=0;S<d;S++)g+=f[S]*h[S];t.update(g,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jf(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(w){return!(w!==It&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const H=w===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==sn&&!H)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(c=f);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:E,vertexTextures:B,maxSamples:R}}function Qf(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Un,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const m=d.length!==0||h||n!==0||r;return r=h,n=d.length,m},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,m){const g=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!r||g===null||g.length===0||a&&!p)a?f(null):c();else{const C=a?0:n,b=C*4;let E=u.clippingState||null;l.value=E,E=f(g,h,b,m);for(let B=0;B!==b;++B)E[B]=t[B];u.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,h,m,g){const S=d!==null?d.length:0;let p=null;if(S!==0){if(p=l.value,g!==!0||p===null){const u=m+S*4,C=h.matrixWorldInverse;o.getNormalMatrix(C),(p===null||p.length<u)&&(p=new Float32Array(u));for(let b=0,E=m;b!==S;++b,E+=4)s.copy(d[b]).applyMatrix4(C,o),s.normal.toArray(p,E),p[E+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}function ed(i){let e=new WeakMap;function t(s,o){return o===aa?s.mapping=li:o===oa&&(s.mapping=ci),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===aa||o===oa)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new uc(l.height);return c.fromEquirectangularTexture(i,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Us extends Rs{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ni=4,To=[.125,.215,.35,.446,.526,.582],ii=20,Gr=new Us,Ao=new et;let kr=null,Wr=0,Xr=0,qr=!1;const In=(1+Math.sqrt(5))/2,ti=1/In,Co=[new W(-In,ti,0),new W(In,ti,0),new W(-ti,0,In),new W(ti,0,In),new W(0,In,-ti),new W(0,In,ti),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class wo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){kr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Do(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kr,Wr,Xr),this._renderer.xr.enabled=qr,e.scissorTest=!1,nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===li||e.mapping===ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Ri,format:It,colorSpace:hi,depthBuffer:!1},r=Ro(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ro(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=td(a)),this._blurMaterial=nd(a,e,t)}return r}_compileMaterial(e){const t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,Gr)}_sceneToCubeUV(e,t,n,r){const o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Ao),f.toneMapping=bn,f.autoClear=!1;const m=new Ts({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new Nt(new Ui,m);let S=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,S=!0):(m.color.copy(Ao),S=!0);for(let u=0;u<6;u++){const C=u%3;C===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):C===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const b=this._cubeSize;nr(r,C*b,u>2?b:0,b,b),f.setRenderTarget(r),S&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===li||e.mapping===ci;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Do()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Po());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new Nt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;nr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Gr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Co[(r-a-1)%Co.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){const l=this._renderer,c=this._blurMaterial,f=3,d=new Nt(this._lodPlanes[r],c),h=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ii-1),S=a/g,p=isFinite(a)?1+Math.floor(f*S):ii;p>ii;const u=[];let C=0;for(let w=0;w<ii;++w){const H=w/S,M=Math.exp(-H*H/2);u.push(M),w===0?C+=M:w<p&&(C+=2*M)}for(let w=0;w<u.length;w++)u[w]=u[w]/C;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=u,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;const E=this._sizeLods[r],B=3*E*(r>b-ni?r-b+ni:0),R=4*(this._cubeSize-E);nr(t,B,R,3*E,2*E),l.setRenderTarget(t),l.render(d,Gr)}}function td(i){const e=[],t=[],n=[];let r=i;const a=i-ni+1+To.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let l=1/o;s>i-ni?l=To[s-i+ni-1]:s===0&&(l=0),n.push(l);const c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],m=6,g=6,S=3,p=2,u=1,C=new Float32Array(S*g*m),b=new Float32Array(p*g*m),E=new Float32Array(u*g*m);for(let R=0;R<m;R++){const w=R%3*2/3-1,H=R>2?0:-1,M=[w,H,0,w+2/3,H,0,w+2/3,H+1,0,w,H,0,w+2/3,H+1,0,w,H+1,0];C.set(M,S*g*R),b.set(h,p*g*R);const x=[R,R,R,R,R,R];E.set(x,u*g*R)}const B=new zn;B.setAttribute("position",new Zt(C,S)),B.setAttribute("uv",new Zt(b,p)),B.setAttribute("faceIndex",new Zt(E,u)),e.push(B),r>ni&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ro(i,e,t){const n=new An(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nd(i,e,t){const n=new Float32Array(ii),r=new W(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Po(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Do(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function id(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===aa||l===oa,f=l===li||l===ci;if(c||f){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new wo(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||f&&m&&r(m)?(t===null&&(t=new wo(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function rd(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ti("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ad(i,e,t,n){const r={},a=new WeakMap;function s(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const S=h.morphAttributes[g];for(let p=0,u=S.length;p<u;p++)e.remove(S[p])}h.removeEventListener("dispose",s),delete r[h.id];const m=a.get(h);m&&(e.remove(m),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const g in h)e.update(h[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const S=m[g];for(let p=0,u=S.length;p<u;p++)e.update(S[p],i.ARRAY_BUFFER)}}function c(d){const h=[],m=d.index,g=d.attributes.position;let S=0;if(m!==null){const C=m.array;S=m.version;for(let b=0,E=C.length;b<E;b+=3){const B=C[b+0],R=C[b+1],w=C[b+2];h.push(B,R,R,w,w,B)}}else if(g!==void 0){const C=g.array;S=g.version;for(let b=0,E=C.length/3-1;b<E;b+=3){const B=b+0,R=b+1,w=b+2;h.push(B,R,R,w,w,B)}}else return;const p=new(Ss(h)?Cs:As)(h,1);p.version=S;const u=a.get(d);u&&e.remove(u),a.set(d,p)}function f(d){const h=a.get(d);if(h){const m=d.index;m!==null&&h.version<m.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function od(i,e,t){let n;function r(h){n=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function l(h,m){i.drawElements(n,m,a,h*s),t.update(m,n,1)}function c(h,m,g){g!==0&&(i.drawElementsInstanced(n,m,a,h*s,g),t.update(m,n,g))}function f(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,h,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];t.update(p,n,1)}function d(h,m,g,S){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h.length;u++)c(h[u]/s,m[u],S[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,a,h,0,S,0,g);let u=0;for(let C=0;C<g;C++)u+=m[C]*S[C];t.update(u,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function sd(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ld(i,e,t){const n=new WeakMap,r=new ct;function a(s,o,l){const c=s.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),g===!0&&(b=2),S===!0&&(b=3);let E=o.attributes.position.count*b,B=1;E>e.maxTextureSize&&(B=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const R=new Float32Array(E*B*4*d),w=new Es(R,E,B,d);w.type=sn,w.needsUpdate=!0;const H=b*4;for(let x=0;x<d;x++){const P=p[x],ee=u[x],N=C[x],$=E*B*4*x;for(let re=0;re<P.count;re++){const j=re*H;m===!0&&(r.fromBufferAttribute(P,re),R[$+j+0]=r.x,R[$+j+1]=r.y,R[$+j+2]=r.z,R[$+j+3]=0),g===!0&&(r.fromBufferAttribute(ee,re),R[$+j+4]=r.x,R[$+j+5]=r.y,R[$+j+6]=r.z,R[$+j+7]=0),S===!0&&(r.fromBufferAttribute(N,re),R[$+j+8]=r.x,R[$+j+9]=r.y,R[$+j+10]=r.z,R[$+j+11]=N.itemSize===4?r.w:1)}}h={count:d,texture:w,size:new Pe(E,B)},n.set(o,h),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function cd(i,e,t,n){let r=new WeakMap;function a(l){const c=n.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function s(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}class Is extends _t{constructor(e,t,n,r,a,s,o,l,c,f=ai){if(f!==ai&&f!==fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===ai&&(n=Bn),n===void 0&&f===fi&&(n=ui),super(null,r,a,s,o,l,f,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ns=new _t,Lo=new Is(1,1),Fs=new Es,Os=new Yl,Bs=new Ps,Uo=[],Io=[],No=new Float32Array(16),Fo=new Float32Array(9),Oo=new Float32Array(4);function vi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Uo[r];if(a===void 0&&(a=new Float32Array(r),Uo[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mr(i,e){let t=Io[e];t===void 0&&(t=new Int32Array(e),Io[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ud(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),ht(t,e)}}function dd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),ht(t,e)}}function hd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),ht(t,e)}}function pd(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;Oo.set(n),i.uniformMatrix2fv(this.addr,!1,Oo),ht(t,n)}}function md(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;Fo.set(n),i.uniformMatrix3fv(this.addr,!1,Fo),ht(t,n)}}function vd(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),ht(t,n)}}function gd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _d(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),ht(t,e)}}function xd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),ht(t,e)}}function Sd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),ht(t,e)}}function Md(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ed(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),ht(t,e)}}function yd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),ht(t,e)}}function bd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),ht(t,e)}}function Td(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(Lo.compareFunction=xs,a=Lo):a=Ns,t.setTexture2D(e||a,r)}function Ad(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Os,r)}function Cd(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Bs,r)}function wd(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Fs,r)}function Rd(i){switch(i){case 5126:return ud;case 35664:return fd;case 35665:return dd;case 35666:return hd;case 35674:return pd;case 35675:return md;case 35676:return vd;case 5124:case 35670:return gd;case 35667:case 35671:return _d;case 35668:case 35672:return xd;case 35669:case 35673:return Sd;case 5125:return Md;case 36294:return Ed;case 36295:return yd;case 36296:return bd;case 35678:case 36198:case 36298:case 36306:case 35682:return Td;case 35679:case 36299:case 36307:return Ad;case 35680:case 36300:case 36308:case 36293:return Cd;case 36289:case 36303:case 36311:case 36292:return wd}}function Pd(i,e){i.uniform1fv(this.addr,e)}function Dd(i,e){const t=vi(e,this.size,2);i.uniform2fv(this.addr,t)}function Ld(i,e){const t=vi(e,this.size,3);i.uniform3fv(this.addr,t)}function Ud(i,e){const t=vi(e,this.size,4);i.uniform4fv(this.addr,t)}function Id(i,e){const t=vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nd(i,e){const t=vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fd(i,e){const t=vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Od(i,e){i.uniform1iv(this.addr,e)}function Bd(i,e){i.uniform2iv(this.addr,e)}function zd(i,e){i.uniform3iv(this.addr,e)}function Hd(i,e){i.uniform4iv(this.addr,e)}function Vd(i,e){i.uniform1uiv(this.addr,e)}function Gd(i,e){i.uniform2uiv(this.addr,e)}function kd(i,e){i.uniform3uiv(this.addr,e)}function Wd(i,e){i.uniform4uiv(this.addr,e)}function Xd(i,e,t){const n=this.cache,r=e.length,a=mr(t,r);dt(n,a)||(i.uniform1iv(this.addr,a),ht(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Ns,a[s])}function qd(i,e,t){const n=this.cache,r=e.length,a=mr(t,r);dt(n,a)||(i.uniform1iv(this.addr,a),ht(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Os,a[s])}function Yd(i,e,t){const n=this.cache,r=e.length,a=mr(t,r);dt(n,a)||(i.uniform1iv(this.addr,a),ht(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Bs,a[s])}function Zd(i,e,t){const n=this.cache,r=e.length,a=mr(t,r);dt(n,a)||(i.uniform1iv(this.addr,a),ht(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Fs,a[s])}function Kd(i){switch(i){case 5126:return Pd;case 35664:return Dd;case 35665:return Ld;case 35666:return Ud;case 35674:return Id;case 35675:return Nd;case 35676:return Fd;case 5124:case 35670:return Od;case 35667:case 35671:return Bd;case 35668:case 35672:return zd;case 35669:case 35673:return Hd;case 5125:return Vd;case 36294:return Gd;case 36295:return kd;case 36296:return Wd;case 35678:case 36198:case 36298:case 36306:case 35682:return Xd;case 35679:case 36299:case 36307:return qd;case 35680:case 36300:case 36308:case 36293:return Yd;case 36289:case 36303:case 36311:case 36292:return Zd}}class $d{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rd(t.type)}}class jd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kd(t.type)}}class Jd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function Bo(i,e){i.seq.push(e),i.map[e.id]=e}function Qd(i,e,t){const n=i.name,r=n.length;for(Yr.lastIndex=0;;){const a=Yr.exec(n),s=Yr.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Bo(t,c===void 0?new $d(o,i,e):new jd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Jd(o),Bo(t,d)),t=d}}}class ur{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Qd(a,s,this)}}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function zo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const eh=37297;let th=0;function nh(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const Ho=new Ge;function ih(i){Ke._getMatrix(Ho,Ke.workingColorSpace,i);const e=`mat3( ${Ho.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return[e,"LinearTransferOETF"]}}function Vo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nh(i.getShaderSource(e),s)}else return r}function rh(i,e){const t=ih(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ah(i,e){let t;switch(e){case xl:t="Linear";break;case Sl:t="Reinhard";break;case Ml:t="Cineon";break;case El:t="ACESFilmic";break;case bl:t="AgX";break;case Tl:t="Neutral";break;case yl:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ir=new W;function oh(){Ke.getLuminanceCoefficients(ir);const i=ir.x.toFixed(4),e=ir.y.toFixed(4),t=ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sh(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ai).join(`
`)}function lh(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ch(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Ai(i){return i!==""}function Go(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ko(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(uh,dh)}const fh=new Map;function dh(i,e){let t=We[e];if(t===void 0){const n=fh.get(e);if(n!==void 0)t=We[n];else throw new Error("Can not resolve #include <"+e+">")}return Fa(t)}const hh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wo(i){return i.replace(hh,ph)}function ph(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xo(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function mh(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===os?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Js?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===an&&(e="SHADOWMAP_TYPE_VSM"),e}function vh(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case li:case ci:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gh(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ci&&(e="ENVMAP_MODE_REFRACTION"),e}function _h(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ss:e="ENVMAP_BLENDING_MULTIPLY";break;case gl:e="ENVMAP_BLENDING_MIX";break;case _l:e="ENVMAP_BLENDING_ADD";break}return e}function xh(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sh(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=mh(t),c=vh(t),f=gh(t),d=_h(t),h=xh(t),m=sh(t),g=lh(a),S=r.createProgram();let p,u,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ai).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ai).join(`
`),u.length>0&&(u+=`
`)):(p=[Xo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ai).join(`
`),u=[Xo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?We.tonemapping_pars_fragment:"",t.toneMapping!==bn?ah("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,rh("linearToOutputTexel",t.outputColorSpace),oh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ai).join(`
`)),s=Fa(s),s=Go(s,t),s=ko(s,t),o=Fa(o),o=Go(o,t),o=ko(o,t),s=Wo(s),o=Wo(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===io?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const b=C+p+s,E=C+u+o,B=zo(r,r.VERTEX_SHADER,b),R=zo(r,r.FRAGMENT_SHADER,E);r.attachShader(S,B),r.attachShader(S,R),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function w(P){if(i.debug.checkShaderErrors){const ee=r.getProgramInfoLog(S).trim(),N=r.getShaderInfoLog(B).trim(),$=r.getShaderInfoLog(R).trim();let re=!0,j=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,B,R);else{const le=Vo(r,B,"vertex"),X=Vo(r,R,"fragment")}else ee!==""||(N===""||$==="")&&(j=!1);j&&(P.diagnostics={runnable:re,programLog:ee,vertexShader:{log:N,prefix:p},fragmentShader:{log:$,prefix:u}})}r.deleteShader(B),r.deleteShader(R),H=new ur(r,S),M=ch(r,S)}let H;this.getUniforms=function(){return H===void 0&&w(this),H};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(S,eh)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=th++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=R,this}let Mh=0;class Eh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}}class yh{constructor(e){this.id=Mh++,this.code=e,this.usedTimes=0}}function bh(i,e,t,n,r,a,s){const o=new ys,l=new Eh,c=new Set,f=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,x,P,ee,N){const $=ee.fog,re=N.geometry,j=M.isMeshStandardMaterial?ee.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||j),X=le&&le.mapping===dr?le.image.height:null,he=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),M.precision);const _e=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ee=_e!==void 0?_e.length:0;let Be=0;re.morphAttributes.position!==void 0&&(Be=1),re.morphAttributes.normal!==void 0&&(Be=2),re.morphAttributes.color!==void 0&&(Be=3);let $e,J,fe,Te;if(he){const be=Yt[he];$e=be.vertexShader,J=be.fragmentShader}else $e=M.vertexShader,J=M.fragmentShader,l.update(M),fe=l.getVertexShaderID(M),Te=l.getFragmentShaderID(M);const me=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,ke=N.isBatchedMesh===!0,tt=!!M.map,Ae=!!M.matcap,je=!!le,U=!!M.aoMap,Mt=!!M.lightMap,Ve=!!M.bumpMap,qe=!!M.normalMap,De=!!M.displacementMap,nt=!!M.emissiveMap,Le=!!M.metalnessMap,y=!!M.roughnessMap,v=M.anisotropy>0,V=M.clearcoat>0,ne=M.dispersion>0,ae=M.iridescence>0,Q=M.sheen>0,Ce=M.transmission>0,ge=v&&!!M.anisotropyMap,Me=V&&!!M.clearcoatMap,Ze=V&&!!M.clearcoatNormalMap,ce=V&&!!M.clearcoatRoughnessMap,ye=ae&&!!M.iridescenceMap,Ie=ae&&!!M.iridescenceThicknessMap,Ne=Q&&!!M.sheenColorMap,Se=Q&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,ze=!!M.specularColorMap,it=!!M.specularIntensityMap,I=Ce&&!!M.transmissionMap,ve=Ce&&!!M.thicknessMap,K=!!M.gradientMap,T=!!M.alphaMap,O=M.alphaTest>0,F=!!M.alphaHash,A=!!M.extensions;let oe=bn;M.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=i.toneMapping);const se={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:J,defines:M.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:ke,batchingColor:ke&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:hi,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Ae,envMap:je,envMapMode:je&&le.mapping,envMapCubeUVHeight:X,aoMap:U,lightMap:Mt,bumpMap:Ve,normalMap:qe,displacementMap:h&&De,emissiveMap:nt,normalMapObjectSpace:qe&&M.normalMapType===Pl,normalMapTangentSpace:qe&&M.normalMapType===Rl,metalnessMap:Le,roughnessMap:y,anisotropy:v,anisotropyMap:ge,clearcoat:V,clearcoatMap:Me,clearcoatNormalMap:Ze,clearcoatRoughnessMap:ce,dispersion:ne,iridescence:ae,iridescenceMap:ye,iridescenceThicknessMap:Ie,sheen:Q,sheenColorMap:Ne,sheenRoughnessMap:Se,specularMap:Ye,specularColorMap:ze,specularIntensityMap:it,transmission:Ce,transmissionMap:I,thicknessMap:ve,gradientMap:K,opaque:M.transparent===!1&&M.blending===ri&&M.alphaToCoverage===!1,alphaMap:T,alphaTest:O,alphaHash:F,combine:M.combine,mapUv:tt&&S(M.map.channel),aoMapUv:U&&S(M.aoMap.channel),lightMapUv:Mt&&S(M.lightMap.channel),bumpMapUv:Ve&&S(M.bumpMap.channel),normalMapUv:qe&&S(M.normalMap.channel),displacementMapUv:De&&S(M.displacementMap.channel),emissiveMapUv:nt&&S(M.emissiveMap.channel),metalnessMapUv:Le&&S(M.metalnessMap.channel),roughnessMapUv:y&&S(M.roughnessMap.channel),anisotropyMapUv:ge&&S(M.anisotropyMap.channel),clearcoatMapUv:Me&&S(M.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&S(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&S(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&S(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&S(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&S(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&S(M.sheenRoughnessMap.channel),specularMapUv:Ye&&S(M.specularMap.channel),specularColorMapUv:ze&&S(M.specularColorMap.channel),specularIntensityMapUv:it&&S(M.specularIntensityMap.channel),transmissionMapUv:I&&S(M.transmissionMap.channel),thicknessMapUv:ve&&S(M.thicknessMap.channel),alphaMapUv:T&&S(M.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(qe||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!re.attributes.uv&&(tt||T),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:N.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Be,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===at,decodeVideoTextureEmissive:nt&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===At,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:A&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A&&M.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function u(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(C(x,M),b(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function C(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function E(M){const x=g[M.type];let P;if(x){const ee=Yt[x];P=oc.clone(ee.uniforms)}else P=M.uniforms;return P}function B(M,x){let P;for(let ee=0,N=f.length;ee<N;ee++){const $=f[ee];if($.cacheKey===x){P=$,++P.usedTimes;break}}return P===void 0&&(P=new Sh(i,x,M,a),f.push(P)),P}function R(M){if(--M.usedTimes===0){const x=f.indexOf(M);f[x]=f[f.length-1],f.pop(),M.destroy()}}function w(M){l.remove(M)}function H(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:E,acquireProgram:B,releaseProgram:R,releaseShaderCache:w,programs:f,dispose:H}}function Th(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yo(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(d,h,m,g,S,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:h,material:m,groupOrder:g,renderOrder:d.renderOrder,z:S,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=h,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=S,u.group=p),e++,u}function o(d,h,m,g,S,p){const u=s(d,h,m,g,S,p);m.transmission>0?n.push(u):m.transparent===!0?r.push(u):t.push(u)}function l(d,h,m,g,S,p){const u=s(d,h,m,g,S,p);m.transmission>0?n.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function c(d,h){t.length>1&&t.sort(d||Ah),n.length>1&&n.sort(h||qo),r.length>1&&r.sort(h||qo)}function f(){for(let d=e,h=i.length;d<h;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:o,unshift:l,finish:f,sort:c}}function Ch(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new Yo,i.set(n,[s])):r>=a.length?(s=new Yo,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function wh(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new et};break;case"SpotLight":t={position:new W,direction:new W,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Rh(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ph=0;function Dh(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lh(i){const e=new wh,t=Rh(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const r=new W,a=new ft,s=new ft;function o(c){let f=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,S=0,p=0,u=0,C=0,b=0,E=0,B=0,R=0,w=0;c.sort(Dh);for(let M=0,x=c.length;M<x;M++){const P=c[M],ee=P.color,N=P.intensity,$=P.distance,re=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=ee.r*N,d+=ee.g*N,h+=ee.b*N;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],N);w++}else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const le=P.shadow,X=t.get(P);X.shadowIntensity=le.intensity,X.shadowBias=le.bias,X.shadowNormalBias=le.normalBias,X.shadowRadius=le.radius,X.shadowMapSize=le.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=j,m++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(ee).multiplyScalar(N),j.distance=$,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[S]=j;const le=P.shadow;if(P.map&&(n.spotLightMap[B]=P.map,B++,le.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[S]=le.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=le.intensity,X.shadowBias=le.bias,X.shadowNormalBias=le.normalBias,X.shadowRadius=le.radius,X.shadowMapSize=le.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=re,E++}S++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(ee).multiplyScalar(N),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=j,p++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){const le=P.shadow,X=t.get(P);X.shadowIntensity=le.intensity,X.shadowBias=le.bias,X.shadowNormalBias=le.normalBias,X.shadowRadius=le.radius,X.shadowMapSize=le.mapSize,X.shadowCameraNear=le.camera.near,X.shadowCameraFar=le.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=j,g++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(N),j.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[u]=j,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;const H=n.hash;(H.directionalLength!==m||H.pointLength!==g||H.spotLength!==S||H.rectAreaLength!==p||H.hemiLength!==u||H.numDirectionalShadows!==C||H.numPointShadows!==b||H.numSpotShadows!==E||H.numSpotMaps!==B||H.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=S,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=E+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,H.directionalLength=m,H.pointLength=g,H.spotLength=S,H.rectAreaLength=p,H.hemiLength=u,H.numDirectionalShadows=C,H.numPointShadows=b,H.numSpotShadows=E,H.numSpotMaps=B,H.numLightProbes=w,n.version=Ph++)}function l(c,f){let d=0,h=0,m=0,g=0,S=0;const p=f.matrixWorldInverse;for(let u=0,C=c.length;u<C;u++){const b=c[u];if(b.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(b.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),s.identity(),a.copy(b.matrixWorld),a.premultiply(p),s.extractRotation(a),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),h++}else if(b.isHemisphereLight){const E=n.hemi[S];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),S++}}}return{setup:o,setupView:l,state:n}}function Zo(i){const e=new Lh(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function a(f){t.push(f)}function s(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Uh(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Zo(i),e.set(r,[o])):a>=s.length?(o=new Zo(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Ih extends pr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nh extends pr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oh=`uniform sampler2D shadow_pass;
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
}`;function Bh(i,e,t){let n=new Ds;const r=new Pe,a=new Pe,s=new ct,o=new Ih({depthPacking:wl}),l=new Nh,c={},f=t.maxTextureSize,d={[Tn]:At,[At]:Tn,[on]:on},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Fh,fragmentShader:Oh}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const g=new zn;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Nt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let u=this.type;this.render=function(R,w,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(yn),ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const N=u!==an&&this.type===an,$=u===an&&this.type!==an;for(let re=0,j=R.length;re<j;re++){const le=R[re],X=le.shadow;if(X===void 0||X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const he=X.getFrameExtents();if(r.multiply(he),a.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/he.x),r.x=a.x*he.x,X.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/he.y),r.y=a.y*he.y,X.mapSize.y=a.y)),X.map===null||N===!0||$===!0){const Ee=this.type!==an?{minFilter:Wt,magFilter:Wt}:{};X.map!==null&&X.map.dispose(),X.map=new An(r.x,r.y,Ee),X.map.texture.name=le.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const _e=X.getViewportCount();for(let Ee=0;Ee<_e;Ee++){const Be=X.getViewport(Ee);s.set(a.x*Be.x,a.y*Be.y,a.x*Be.z,a.y*Be.w),ee.viewport(s),X.updateMatrices(le,Ee),n=X.getFrustum(),E(w,H,X.camera,le,this.type)}X.isPointLightShadow!==!0&&this.type===an&&C(X,H),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,x,P)};function C(R,w){const H=e.update(S);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new An(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,H,h,S,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,H,m,S,null)}function b(R,w,H,M){let x=null;const P=H.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)x=P;else if(x=H.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const ee=x.uuid,N=w.uuid;let $=c[ee];$===void 0&&($={},c[ee]=$);let re=$[N];re===void 0&&(re=x.clone(),$[N]=re,w.addEventListener("dispose",B)),x=re}if(x.visible=w.visible,x.wireframe=w.wireframe,M===an?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:d[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,H.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const ee=i.properties.get(x);ee.light=H}return x}function E(R,w,H,M,x){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===an)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld);const N=e.update(R),$=R.material;if(Array.isArray($)){const re=N.groups;for(let j=0,le=re.length;j<le;j++){const X=re[j],he=$[X.materialIndex];if(he&&he.visible){const _e=b(R,he,M,x);R.onBeforeShadow(i,R,w,H,N,_e,X),i.renderBufferDirect(H,null,N,_e,R,X),R.onAfterShadow(i,R,w,H,N,_e,X)}}}else if($.visible){const re=b(R,$,M,x);R.onBeforeShadow(i,R,w,H,N,re,null),i.renderBufferDirect(H,null,N,re,R,null),R.onAfterShadow(i,R,w,H,N,re,null)}}const ee=R.children;for(let N=0,$=ee.length;N<$;N++)E(ee[N],w,H,M,x)}function B(R){R.target.removeEventListener("dispose",B);for(const H in c){const M=c[H],x=R.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const zh={[Jr]:Qr,[ea]:ia,[ta]:ra,[si]:na,[Qr]:Jr,[ia]:ea,[ra]:ta,[na]:si};function Hh(i,e){function t(){let I=!1;const ve=new ct;let K=null;const T=new ct(0,0,0,0);return{setMask:function(O){K!==O&&!I&&(i.colorMask(O,O,O,O),K=O)},setLocked:function(O){I=O},setClear:function(O,F,A,oe,se){se===!0&&(O*=oe,F*=oe,A*=oe),ve.set(O,F,A,oe),T.equals(ve)===!1&&(i.clearColor(O,F,A,oe),T.copy(ve))},reset:function(){I=!1,K=null,T.set(-1,0,0,0)}}}function n(){let I=!1,ve=!1,K=null,T=null,O=null;return{setReversed:function(F){if(ve!==F){const A=e.get("EXT_clip_control");ve?A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT):A.clipControlEXT(A.LOWER_LEFT_EXT,A.NEGATIVE_ONE_TO_ONE_EXT);const oe=O;O=null,this.setClear(oe)}ve=F},getReversed:function(){return ve},setTest:function(F){F?me(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(F){K!==F&&!I&&(i.depthMask(F),K=F)},setFunc:function(F){if(ve&&(F=zh[F]),T!==F){switch(F){case Jr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case ia:i.depthFunc(i.GREATER);break;case ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=F}},setLocked:function(F){I=F},setClear:function(F){O!==F&&(ve&&(F=1-F),i.clearDepth(F),O=F)},reset:function(){I=!1,K=null,T=null,O=null,ve=!1}}}function r(){let I=!1,ve=null,K=null,T=null,O=null,F=null,A=null,oe=null,se=null;return{setTest:function(be){I||(be?me(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(be){ve!==be&&!I&&(i.stencilMask(be),ve=be)},setFunc:function(be,Ue,ot){(K!==be||T!==Ue||O!==ot)&&(i.stencilFunc(be,Ue,ot),K=be,T=Ue,O=ot)},setOp:function(be,Ue,ot){(F!==be||A!==Ue||oe!==ot)&&(i.stencilOp(be,Ue,ot),F=be,A=Ue,oe=ot)},setLocked:function(be){I=be},setClear:function(be){se!==be&&(i.clearStencil(be),se=be)},reset:function(){I=!1,ve=null,K=null,T=null,O=null,F=null,A=null,oe=null,se=null}}}const a=new t,s=new n,o=new r,l=new WeakMap,c=new WeakMap;let f={},d={},h=new WeakMap,m=[],g=null,S=!1,p=null,u=null,C=null,b=null,E=null,B=null,R=null,w=new et(0,0,0),H=0,M=!1,x=null,P=null,ee=null,N=null,$=null;const re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,le=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=le>=1):X.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=le>=2);let he=null,_e={};const Ee=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),$e=new ct().fromArray(Ee),J=new ct().fromArray(Be);function fe(I,ve,K,T){const O=new Uint8Array(4),F=i.createTexture();i.bindTexture(I,F),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let A=0;A<K;A++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(ve+A,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return F}const Te={};Te[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),me(i.DEPTH_TEST),s.setFunc(si),Ve(!1),qe(ja),me(i.CULL_FACE),U(yn);function me(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function we(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Fe(I,ve){return d[I]!==ve?(i.bindFramebuffer(I,ve),d[I]=ve,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ve),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ke(I,ve){let K=m,T=!1;if(I){K=h.get(ve),K===void 0&&(K=[],h.set(ve,K));const O=I.textures;if(K.length!==O.length||K[0]!==i.COLOR_ATTACHMENT0){for(let F=0,A=O.length;F<A;F++)K[F]=i.COLOR_ATTACHMENT0+F;K.length=O.length,T=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,T=!0);T&&i.drawBuffers(K)}function tt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Ae={[Nn]:i.FUNC_ADD,[el]:i.FUNC_SUBTRACT,[tl]:i.FUNC_REVERSE_SUBTRACT};Ae[nl]=i.MIN,Ae[il]=i.MAX;const je={[rl]:i.ZERO,[al]:i.ONE,[ol]:i.SRC_COLOR,[$r]:i.SRC_ALPHA,[dl]:i.SRC_ALPHA_SATURATE,[ul]:i.DST_COLOR,[ll]:i.DST_ALPHA,[sl]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[fl]:i.ONE_MINUS_DST_COLOR,[cl]:i.ONE_MINUS_DST_ALPHA,[hl]:i.CONSTANT_COLOR,[pl]:i.ONE_MINUS_CONSTANT_COLOR,[ml]:i.CONSTANT_ALPHA,[vl]:i.ONE_MINUS_CONSTANT_ALPHA};function U(I,ve,K,T,O,F,A,oe,se,be){if(I===yn){S===!0&&(we(i.BLEND),S=!1);return}if(S===!1&&(me(i.BLEND),S=!0),I!==Qs){if(I!==p||be!==M){if((u!==Nn||E!==Nn)&&(i.blendEquation(i.FUNC_ADD),u=Nn,E=Nn),be)switch(I){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(I){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}C=null,b=null,B=null,R=null,w.set(0,0,0),H=0,p=I,M=be}return}O=O||ve,F=F||K,A=A||T,(ve!==u||O!==E)&&(i.blendEquationSeparate(Ae[ve],Ae[O]),u=ve,E=O),(K!==C||T!==b||F!==B||A!==R)&&(i.blendFuncSeparate(je[K],je[T],je[F],je[A]),C=K,b=T,B=F,R=A),(oe.equals(w)===!1||se!==H)&&(i.blendColor(oe.r,oe.g,oe.b,se),w.copy(oe),H=se),p=I,M=!1}function Mt(I,ve){I.side===on?we(i.CULL_FACE):me(i.CULL_FACE);let K=I.side===At;ve&&(K=!K),Ve(K),I.blending===ri&&I.transparent===!1?U(yn):U(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),a.setMask(I.colorWrite);const T=I.stencilWrite;o.setTest(T),T&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function qe(I){I!==$s?(me(i.CULL_FACE),I!==P&&(I===ja?i.cullFace(i.BACK):I===js?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),P=I}function De(I){I!==ee&&(j&&i.lineWidth(I),ee=I)}function nt(I,ve,K){I?(me(i.POLYGON_OFFSET_FILL),(N!==ve||$!==K)&&(i.polygonOffset(ve,K),N=ve,$=K)):we(i.POLYGON_OFFSET_FILL)}function Le(I){I?me(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function y(I){I===void 0&&(I=i.TEXTURE0+re-1),he!==I&&(i.activeTexture(I),he=I)}function v(I,ve,K){K===void 0&&(he===null?K=i.TEXTURE0+re-1:K=he);let T=_e[K];T===void 0&&(T={type:void 0,texture:void 0},_e[K]=T),(T.type!==I||T.texture!==ve)&&(he!==K&&(i.activeTexture(K),he=K),i.bindTexture(I,ve||Te[I]),T.type=I,T.texture=ve)}function V(){const I=_e[he];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch{}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch{}}function ye(){try{i.texImage2D.apply(i,arguments)}catch{}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch{}}function Ne(I){$e.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$e.copy(I))}function Se(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function Ye(I,ve){let K=c.get(ve);K===void 0&&(K=new WeakMap,c.set(ve,K));let T=K.get(I);T===void 0&&(T=i.getUniformBlockIndex(ve,I.name),K.set(I,T))}function ze(I,ve){const T=c.get(ve).get(I);l.get(ve)!==T&&(i.uniformBlockBinding(ve,T,I.__bindingPointIndex),l.set(ve,T))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},he=null,_e={},d={},h=new WeakMap,m=[],g=null,S=!1,p=null,u=null,C=null,b=null,E=null,B=null,R=null,w=new et(0,0,0),H=0,M=!1,x=null,P=null,ee=null,N=null,$=null,$e.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:me,disable:we,bindFramebuffer:Fe,drawBuffers:ke,useProgram:tt,setBlending:U,setMaterial:Mt,setFlipSided:Ve,setCullFace:qe,setLineWidth:De,setPolygonOffset:nt,setScissorTest:Le,activeTexture:y,bindTexture:v,unbindTexture:V,compressedTexImage2D:ne,compressedTexImage3D:ae,texImage2D:ye,texImage3D:Ie,updateUBOMapping:Ye,uniformBlockBinding:ze,texStorage2D:Ze,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:Ce,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:Ne,viewport:Se,reset:it}}function Ko(i,e,t,n){const r=Vh(n);switch(t){case ds:return i*e;case ps:return i*e;case ms:return i*e*2;case vs:return i*e/r.components*r.byteLength;case ka:return i*e/r.components*r.byteLength;case gs:return i*e*2/r.components*r.byteLength;case Wa:return i*e*2/r.components*r.byteLength;case hs:return i*e*3/r.components*r.byteLength;case It:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case ar:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:case da:return Math.max(i,16)*Math.max(e,8)/4;case ca:case fa:return Math.max(i,8)*Math.max(e,8)/2;case ha:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cr:case Pa:case Da:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _s:case La:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ua:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vh(i){switch(i){case un:case cs:return{byteLength:1,components:1};case Ci:case us:case Ri:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Bn:case Ha:case sn:return{byteLength:4,components:1};case fs:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gh(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,f=new WeakMap;let d;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return m?new OffscreenCanvas(y,v):wi("canvas")}function S(y,v,V){let ne=1;const ae=Le(y);if((ae.width>V||ae.height>V)&&(ne=V/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const Q=Math.floor(ne*ae.width),Ce=Math.floor(ne*ae.height);d===void 0&&(d=g(Q,Ce));const ge=v?g(Q,Ce):d;return ge.width=Q,ge.height=Ce,ge.getContext("2d").drawImage(y,0,0,Q,Ce),ge}else return"data"in y,y;return y}function p(y){return y.generateMipmaps}function u(y){i.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,v,V,ne,ae=!1){if(y!==null&&i[y]!==void 0)return i[y];let Q=v;if(v===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),v===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),v===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),v===i.RGBA){const Ce=ae?hr:Ke.getTransfer(ne);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ce===at?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function E(y,v){let V;return y?v===null||v===Bn||v===ui?V=i.DEPTH24_STENCIL8:v===sn?V=i.DEPTH32F_STENCIL8:v===Ci&&(V=i.DEPTH24_STENCIL8):v===null||v===Bn||v===ui?V=i.DEPTH_COMPONENT24:v===sn?V=i.DEPTH_COMPONENT32F:v===Ci&&(V=i.DEPTH_COMPONENT16),V}function B(y,v){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==Wt&&y.minFilter!==gt?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function R(y){const v=y.target;v.removeEventListener("dispose",R),H(v),v.isVideoTexture&&f.delete(v)}function w(y){const v=y.target;v.removeEventListener("dispose",w),x(v)}function H(y){const v=n.get(y);if(v.__webglInit===void 0)return;const V=y.source,ne=h.get(V);if(ne){const ae=ne[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(y),Object.keys(ne).length===0&&h.delete(V)}n.remove(y)}function M(y){const v=n.get(y);i.deleteTexture(v.__webglTexture);const V=y.source,ne=h.get(V);delete ne[v.__cacheKey],s.memory.textures--}function x(y){const v=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(v.__webglFramebuffer[ne]))for(let ae=0;ae<v.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[ne]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ne])}else{if(Array.isArray(v.__webglFramebuffer))for(let ne=0;ne<v.__webglFramebuffer.length;ne++)i.deleteFramebuffer(v.__webglFramebuffer[ne]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ne=0;ne<v.__webglColorRenderbuffer.length;ne++)v.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ne]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=y.textures;for(let ne=0,ae=V.length;ne<ae;ne++){const Q=n.get(V[ne]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),s.memory.textures--),n.remove(V[ne])}n.remove(y)}let P=0;function ee(){P=0}function N(){const y=P;return y>=r.maxTextures,P+=1,y}function $(y){const v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function re(y,v){const V=n.get(y);if(y.isVideoTexture&&De(y),y.isRenderTargetTexture===!1&&y.version>0&&V.__version!==y.version){const ne=y.image;if(ne!==null){if(ne.complete!==!1){J(V,y,v);return}}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function j(y,v){const V=n.get(y);if(y.version>0&&V.__version!==y.version){J(V,y,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function le(y,v){const V=n.get(y);if(y.version>0&&V.__version!==y.version){J(V,y,v);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function X(y,v){const V=n.get(y);if(y.version>0&&V.__version!==y.version){fe(V,y,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}const he={[sa]:i.REPEAT,[kt]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},_e={[Wt]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[Oi]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Ee={[Dl]:i.NEVER,[Ol]:i.ALWAYS,[Ll]:i.LESS,[xs]:i.LEQUAL,[Ul]:i.EQUAL,[Fl]:i.GEQUAL,[Il]:i.GREATER,[Nl]:i.NOTEQUAL};function Be(y,v){if(v.type===sn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===gt||v.magFilter===xr||v.magFilter===Oi||v.magFilter===Fn||v.minFilter===gt||v.minFilter===xr||v.minFilter===Oi||v.minFilter),i.texParameteri(y,i.TEXTURE_WRAP_S,he[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,he[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,he[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,_e[v.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Wt||v.minFilter!==Oi&&v.minFilter!==Fn||v.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $e(y,v){let V=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",R));const ne=v.source;let ae=h.get(ne);ae===void 0&&(ae={},h.set(ne,ae));const Q=$(v);if(Q!==y.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,V=!0),ae[Q].usedTimes++;const Ce=ae[y.__cacheKey];Ce!==void 0&&(ae[y.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(v)),y.__cacheKey=Q,y.__webglTexture=ae[Q].texture}return V}function J(y,v,V){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);const ae=$e(y,v),Q=v.source;t.bindTexture(ne,y.__webglTexture,i.TEXTURE0+V);const Ce=n.get(Q);if(Q.version!==Ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);const ge=Ke.getPrimaries(Ke.workingColorSpace),Me=v.colorSpace===En?null:Ke.getPrimaries(v.colorSpace),Ze=v.colorSpace===En||ge===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ce=S(v.image,!1,r.maxTextureSize);ce=nt(v,ce);const ye=a.convert(v.format,v.colorSpace),Ie=a.convert(v.type);let Ne=b(v.internalFormat,ye,Ie,v.colorSpace,v.isVideoTexture);Be(ne,v);let Se;const Ye=v.mipmaps,ze=v.isVideoTexture!==!0,it=Ce.__version===void 0||ae===!0,I=Q.dataReady,ve=B(v,ce);if(v.isDepthTexture)Ne=E(v.format===fi,v.type),it&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Ne,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,ye,Ie,null));else if(v.isDataTexture)if(Ye.length>0){ze&&it&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,Ye[0].width,Ye[0].height);for(let K=0,T=Ye.length;K<T;K++)Se=Ye[K],ze?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,ye,Ie,Se.data):t.texImage2D(i.TEXTURE_2D,K,Ne,Se.width,Se.height,0,ye,Ie,Se.data);v.generateMipmaps=!1}else ze?(it&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,ce.width,ce.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,ye,Ie,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,ce.width,ce.height,0,ye,Ie,ce.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ze&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ne,Ye[0].width,Ye[0].height,ce.depth);for(let K=0,T=Ye.length;K<T;K++)if(Se=Ye[K],v.format!==It){if(ye!==null)if(ze){if(I)if(v.layerUpdates.size>0){const O=Ko(Se.width,Se.height,v.format,v.type);for(const F of v.layerUpdates){const A=Se.data.subarray(F*O/Se.data.BYTES_PER_ELEMENT,(F+1)*O/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,F,Se.width,Se.height,1,ye,A)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Se.width,Se.height,ce.depth,ye,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ne,Se.width,Se.height,ce.depth,0,Se.data,0,0)}else ze?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Se.width,Se.height,ce.depth,ye,Ie,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Ne,Se.width,Se.height,ce.depth,0,ye,Ie,Se.data)}else{ze&&it&&t.texStorage2D(i.TEXTURE_2D,ve,Ne,Ye[0].width,Ye[0].height);for(let K=0,T=Ye.length;K<T;K++)Se=Ye[K],v.format!==It?ye!==null&&(ze?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,ye,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Ne,Se.width,Se.height,0,Se.data)):ze?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,ye,Ie,Se.data):t.texImage2D(i.TEXTURE_2D,K,Ne,Se.width,Se.height,0,ye,Ie,Se.data)}else if(v.isDataArrayTexture)if(ze){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ne,ce.width,ce.height,ce.depth),I)if(v.layerUpdates.size>0){const K=Ko(ce.width,ce.height,v.format,v.type);for(const T of v.layerUpdates){const O=ce.data.subarray(T*K/ce.data.BYTES_PER_ELEMENT,(T+1)*K/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,T,ce.width,ce.height,1,ye,Ie,O)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ie,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ce.width,ce.height,ce.depth,0,ye,Ie,ce.data);else if(v.isData3DTexture)ze?(it&&t.texStorage3D(i.TEXTURE_3D,ve,Ne,ce.width,ce.height,ce.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ye,Ie,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ce.width,ce.height,ce.depth,0,ye,Ie,ce.data);else if(v.isFramebufferTexture){if(it)if(ze)t.texStorage2D(i.TEXTURE_2D,ve,Ne,ce.width,ce.height);else{let K=ce.width,T=ce.height;for(let O=0;O<ve;O++)t.texImage2D(i.TEXTURE_2D,O,Ne,K,T,0,ye,Ie,null),K>>=1,T>>=1}}else if(Ye.length>0){if(ze&&it){const K=Le(Ye[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ne,K.width,K.height)}for(let K=0,T=Ye.length;K<T;K++)Se=Ye[K],ze?I&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ye,Ie,Se):t.texImage2D(i.TEXTURE_2D,K,Ne,ye,Ie,Se);v.generateMipmaps=!1}else if(ze){if(it){const K=Le(ce);t.texStorage2D(i.TEXTURE_2D,ve,Ne,K.width,K.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ie,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ne,ye,Ie,ce);p(v)&&u(ne),Ce.__version=Q.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function fe(y,v,V){if(v.image.length!==6)return;const ne=$e(y,v),ae=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+V);const Q=n.get(ae);if(ae.version!==Q.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);const Ce=Ke.getPrimaries(Ke.workingColorSpace),ge=v.colorSpace===En?null:Ke.getPrimaries(v.colorSpace),Me=v.colorSpace===En||Ce===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ze=v.isCompressedTexture||v.image[0].isCompressedTexture,ce=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let T=0;T<6;T++)!Ze&&!ce?ye[T]=S(v.image[T],!0,r.maxCubemapSize):ye[T]=ce?v.image[T].image:v.image[T],ye[T]=nt(v,ye[T]);const Ie=ye[0],Ne=a.convert(v.format,v.colorSpace),Se=a.convert(v.type),Ye=b(v.internalFormat,Ne,Se,v.colorSpace),ze=v.isVideoTexture!==!0,it=Q.__version===void 0||ne===!0,I=ae.dataReady;let ve=B(v,Ie);Be(i.TEXTURE_CUBE_MAP,v);let K;if(Ze){ze&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ye,Ie.width,Ie.height);for(let T=0;T<6;T++){K=ye[T].mipmaps;for(let O=0;O<K.length;O++){const F=K[O];v.format!==It?Ne!==null&&(ze?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,0,0,F.width,F.height,Ne,F.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,Ye,F.width,F.height,0,F.data)):ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,0,0,F.width,F.height,Ne,Se,F.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,Ye,F.width,F.height,0,Ne,Se,F.data)}}}else{if(K=v.mipmaps,ze&&it){K.length>0&&ve++;const T=Le(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ye,T.width,T.height)}for(let T=0;T<6;T++)if(ce){ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,ye[T].width,ye[T].height,Ne,Se,ye[T].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,Ye,ye[T].width,ye[T].height,0,Ne,Se,ye[T].data);for(let O=0;O<K.length;O++){const A=K[O].image[T].image;ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,0,0,A.width,A.height,Ne,Se,A.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,Ye,A.width,A.height,0,Ne,Se,A.data)}}else{ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,Ne,Se,ye[T]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,Ye,Ne,Se,ye[T]);for(let O=0;O<K.length;O++){const F=K[O];ze?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,0,0,Ne,Se,F.image[T]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,Ye,Ne,Se,F.image[T])}}}p(v)&&u(i.TEXTURE_CUBE_MAP),Q.__version=ae.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Te(y,v,V,ne,ae,Q){const Ce=a.convert(V.format,V.colorSpace),ge=a.convert(V.type),Me=b(V.internalFormat,Ce,ge,V.colorSpace),Ze=n.get(v),ce=n.get(V);if(ce.__renderTarget=v,!Ze.__hasExternalTextures){const ye=Math.max(1,v.width>>Q),Ie=Math.max(1,v.height>>Q);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Me,ye,Ie,v.depth,0,Ce,ge,null):t.texImage2D(ae,Q,Me,ye,Ie,0,Ce,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ae,ce.__webglTexture,0,Ve(v)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ae,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(y,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){const ne=v.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,Q=E(v.stencilBuffer,ae),Ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=Ve(v);qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Q,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,y)}else{const ne=v.textures;for(let ae=0;ae<ne.length;ae++){const Q=ne[ae],Ce=a.convert(Q.format,Q.colorSpace),ge=a.convert(Q.type),Me=b(Q.internalFormat,Ce,ge,Q.colorSpace),Ze=Ve(v);V&&qe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Me,v.width,v.height):qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Me,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Me,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(v.depthTexture);ne.__renderTarget=v,(!ne.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),re(v.depthTexture,0);const ae=ne.__webglTexture,Q=Ve(v);if(v.depthTexture.format===ai)qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(v.depthTexture.format===fi)qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Fe(y){const v=n.get(y),V=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){const ne=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){const ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=ne}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");we(v.__webglFramebuffer,y)}else if(V){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),me(v.__webglDepthbuffer[ne],y,!1);else{const ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),me(v.__webglDepthbuffer,y,!1);else{const ne=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(y,v,V){const ne=n.get(y);v!==void 0&&Te(ne.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Fe(y)}function tt(y){const v=y.texture,V=n.get(y),ne=n.get(v);y.addEventListener("dispose",w);const ae=y.textures,Q=y.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,s.memory.textures++),Q){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Me=0;Me<v.mipmaps.length;Me++)V.__webglFramebuffer[ge][Me]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<v.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ge=0,Me=ae.length;ge<Me;ge++){const Ze=n.get(ae[ge]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),s.memory.textures++)}if(y.samples>0&&qe(y)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<ae.length;ge++){const Me=ae[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);const Ze=a.convert(Me.format,Me.colorSpace),ce=a.convert(Me.type),ye=b(Me.internalFormat,Ze,ce,Me.colorSpace,y.isXRRenderTarget===!0),Ie=Ve(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ye,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),me(V.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Be(i.TEXTURE_CUBE_MAP,v);for(let ge=0;ge<6;ge++)if(v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Te(V.__webglFramebuffer[ge][Me],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else Te(V.__webglFramebuffer[ge],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);p(v)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,Me=ae.length;ge<Me;ge++){const Ze=ae[ge],ce=n.get(Ze);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),Be(i.TEXTURE_2D,Ze),Te(V.__webglFramebuffer,y,Ze,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),p(Ze)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ge=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ne.__webglTexture),Be(ge,v),v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)Te(V.__webglFramebuffer[Me],y,v,i.COLOR_ATTACHMENT0,ge,Me);else Te(V.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,ge,0);p(v)&&u(ge),t.unbindTexture()}y.depthBuffer&&Fe(y)}function Ae(y){const v=y.textures;for(let V=0,ne=v.length;V<ne;V++){const ae=v[V];if(p(ae)){const Q=C(y),Ce=n.get(ae).__webglTexture;t.bindTexture(Q,Ce),u(Q),t.unbindTexture()}}}const je=[],U=[];function Mt(y){if(y.samples>0){if(qe(y)===!1){const v=y.textures,V=y.width,ne=y.height;let ae=i.COLOR_BUFFER_BIT;const Q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(y),ge=v.length>1;if(ge)for(let Me=0;Me<v.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<v.length;Me++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);const Ze=n.get(v[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ae,i.NEAREST),l===!0&&(je.length=0,U.length=0,je.push(i.COLOR_ATTACHMENT0+Me),y.depthBuffer&&y.resolveDepthBuffer===!1&&(je.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<v.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);const Ze=n.get(v[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ve(y){return Math.min(r.maxSamples,y.samples)}function qe(y){const v=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function De(y){const v=s.render.frame;f.get(y)!==v&&(f.set(y,v),y.update())}function nt(y,v){const V=y.colorSpace,ne=y.format,ae=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||V!==hi&&V!==En&&Ke.getTransfer(V),v}function Le(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=ee,this.setTexture2D=re,this.setTexture2DArray=j,this.setTexture3D=le,this.setTextureCube=X,this.rebindTextures=ke,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=qe}function kh(i,e){function t(n,r=En){let a;const s=Ke.getTransfer(r);if(n===un)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fs)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cs)return i.BYTE;if(n===us)return i.SHORT;if(n===Ci)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===ds)return i.ALPHA;if(n===hs)return i.RGB;if(n===It)return i.RGBA;if(n===ps)return i.LUMINANCE;if(n===ms)return i.LUMINANCE_ALPHA;if(n===ai)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===vs)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===ar||n===or||n===sr||n===lr)if(s===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ar)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ar)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ua||n===fa||n===da)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ca)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===pa||n===ma)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ha||n===pa)return s===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ma)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===ga||n===_a||n===xa||n===Sa||n===Ma||n===Ea||n===ya||n===ba||n===Ta||n===Aa||n===Ca||n===wa||n===Ra)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===va)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return s===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cr||n===Pa||n===Da)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===cr)return s===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_s||n===La||n===Ua||n===Ia)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===cr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===La)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ui?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Wh extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rr extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xh={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const S of e.hand.values()){const p=t.getJointPose(S,n),u=this._getHandJoint(c,S);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&h>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const qh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yh=`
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

}`;class Zh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new _t,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xt({vertexShader:qh,fragmentShader:Yh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kh extends pi{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,m=null,g=null;const S=new Zh,p=t.getContextAttributes();let u=null,C=null;const b=[],E=[],B=new Pe;let R=null;const w=new Vt;w.viewport=new ct;const H=new Vt;H.viewport=new ct;const M=[w,H],x=new Wh;let P=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=b[J];return fe===void 0&&(fe=new Zr,b[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=b[J];return fe===void 0&&(fe=new Zr,b[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=b[J];return fe===void 0&&(fe=new Zr,b[J]=fe),fe.getHandSpace()};function N(J){const fe=E.indexOf(J.inputSource);if(fe===-1)return;const Te=b[fe];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||s),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",re);for(let J=0;J<b.length;J++){const fe=E[J];fe!==null&&(E[J]=null,b[J].disconnect(fe))}P=null,ee=null,S.reset(),e.setRenderTarget(u),m=null,h=null,d=null,r=null,C=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting},this.setReferenceSpaceType=function(J){o=J,n.isPresenting},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",$),r.addEventListener("inputsourceschange",re),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(B),r.renderState.layers===void 0){const fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new An(m.framebufferWidth,m.framebufferHeight,{format:It,type:un,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let fe=null,Te=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=p.stencil?fi:ai,Te=p.stencil?ui:Bn);const we={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(we),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),C=new An(h.textureWidth,h.textureHeight,{format:It,type:un,depthTexture:new Is(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function re(J){for(let fe=0;fe<J.removed.length;fe++){const Te=J.removed[fe],me=E.indexOf(Te);me>=0&&(E[me]=null,b[me].disconnect(Te))}for(let fe=0;fe<J.added.length;fe++){const Te=J.added[fe];let me=E.indexOf(Te);if(me===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=E.length){E.push(Te),me=Fe;break}else if(E[Fe]===null){E[Fe]=Te,me=Fe;break}if(me===-1)break}const we=b[me];we&&we.connect(Te)}}const j=new W,le=new W;function X(J,fe,Te){j.setFromMatrixPosition(fe.matrixWorld),le.setFromMatrixPosition(Te.matrixWorld);const me=j.distanceTo(le),we=fe.projectionMatrix.elements,Fe=Te.projectionMatrix.elements,ke=we[14]/(we[10]-1),tt=we[14]/(we[10]+1),Ae=(we[9]+1)/we[5],je=(we[9]-1)/we[5],U=(we[8]-1)/we[0],Mt=(Fe[8]+1)/Fe[0],Ve=ke*U,qe=ke*Mt,De=me/(-U+Mt),nt=De*-U;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(nt),J.translateZ(De),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Le=ke+De,y=tt+De,v=Ve-nt,V=qe+(me-nt),ne=Ae*tt/y*Le,ae=je*tt/y*Le;J.projectionMatrix.makePerspective(v,V,ne,ae,Le,y),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function he(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let fe=J.near,Te=J.far;S.texture!==null&&(S.depthNear>0&&(fe=S.depthNear),S.depthFar>0&&(Te=S.depthFar)),x.near=H.near=w.near=fe,x.far=H.far=w.far=Te,(P!==x.near||ee!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,ee=x.far),w.layers.mask=J.layers.mask|2,H.layers.mask=J.layers.mask|4,x.layers.mask=w.layers.mask|H.layers.mask;const me=J.parent,we=x.cameras;he(x,me);for(let Fe=0;Fe<we.length;Fe++)he(we[Fe],me);we.length===2?X(x,w,H):x.projectionMatrix.copy(w.projectionMatrix),_e(J,x,me)};function _e(J,fe,Te){Te===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Na*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(x)};let Ee=null;function Be(J,fe){if(f=fe.getViewerPose(c||s),g=fe,f!==null){const Te=f.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let me=!1;Te.length!==x.cameras.length&&(x.cameras.length=0,me=!0);for(let Fe=0;Fe<Te.length;Fe++){const ke=Te[Fe];let tt=null;if(m!==null)tt=m.getViewport(ke);else{const je=d.getViewSubImage(h,ke);tt=je.viewport,Fe===0&&(e.setRenderTargetTextures(C,je.colorTexture,h.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(C))}let Ae=M[Fe];Ae===void 0&&(Ae=new Vt,Ae.layers.enable(Fe),Ae.viewport=new ct,M[Fe]=Ae),Ae.matrix.fromArray(ke.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ke.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(tt.x,tt.y,tt.width,tt.height),Fe===0&&(x.matrix.copy(Ae.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),me===!0&&x.cameras.push(Ae)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){const Fe=d.getDepthInformation(Te[0]);Fe&&Fe.isValid&&Fe.texture&&S.init(e,Fe,r.renderState)}}for(let Te=0;Te<b.length;Te++){const me=E[Te],we=b[Te];me!==null&&we!==void 0&&we.update(me,fe,c||s)}Ee&&Ee(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}const $e=new Ls;$e.setAnimationLoop(Be),this.setAnimationLoop=function(J){Ee=J},this.dispose=function(){}}}const Ln=new fn,$h=new ft;function jh(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,ws(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,C,b,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(p,u):u.isMeshToonMaterial?(a(p,u),d(p,u)):u.isMeshPhongMaterial?(a(p,u),f(p,u)):u.isMeshStandardMaterial?(a(p,u),h(p,u),u.isMeshPhysicalMaterial&&m(p,u,E)):u.isMeshMatcapMaterial?(a(p,u),g(p,u)):u.isMeshDepthMaterial?a(p,u):u.isMeshDistanceMaterial?(a(p,u),S(p,u)):u.isMeshNormalMaterial?a(p,u):u.isLineBasicMaterial?(s(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,C,b):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===At&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===At&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const C=e.get(u),b=C.envMap,E=C.envMapRotation;b&&(p.envMap.value=b,Ln.copy(E),Ln.x*=-1,Ln.y*=-1,Ln.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ln.y*=-1,Ln.z*=-1),p.envMapRotation.value.setFromMatrix4($h.makeRotationFromEuler(Ln)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function s(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,C,b){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*C,p.scale.value=b*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function h(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,C){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===At&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function S(p,u){const C=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Jh(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,b){const E=b.program;n.uniformBlockBinding(C,E)}function c(C,b){let E=r[C.id];E===void 0&&(g(C),E=f(C),r[C.id]=E,C.addEventListener("dispose",p));const B=b.program;n.updateUBOMapping(C,B);const R=e.render.frame;a[C.id]!==R&&(h(C),a[C.id]=R)}function f(C){const b=d();C.__bindingPointIndex=b;const E=i.createBuffer(),B=C.__size,R=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,B,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function d(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return 0}function h(C){const b=r[C.id],E=C.uniforms,B=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,w=E.length;R<w;R++){const H=Array.isArray(E[R])?E[R]:[E[R]];for(let M=0,x=H.length;M<x;M++){const P=H[M];if(m(P,R,M,B)===!0){const ee=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let $=0;for(let re=0;re<N.length;re++){const j=N[re],le=S(j);typeof j=="number"||typeof j=="boolean"?(P.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,ee+$,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=0,P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=0,P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=0):(j.toArray(P.__data,$),$+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ee,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,b,E,B){const R=C.value,w=b+"_"+E;if(B[w]===void 0)return typeof R=="number"||typeof R=="boolean"?B[w]=R:B[w]=R.clone(),!0;{const H=B[w];if(typeof R=="number"||typeof R=="boolean"){if(H!==R)return B[w]=R,!0}else if(H.equals(R)===!1)return H.copy(R),!0}return!1}function g(C){const b=C.uniforms;let E=0;const B=16;for(let w=0,H=b.length;w<H;w++){const M=Array.isArray(b[w])?b[w]:[b[w]];for(let x=0,P=M.length;x<P;x++){const ee=M[x],N=Array.isArray(ee.value)?ee.value:[ee.value];for(let $=0,re=N.length;$<re;$++){const j=N[$],le=S(j),X=E%B,he=X%le.boundary,_e=X+he;E+=he,_e!==0&&B-_e<le.storage&&(E+=B-_e),ee.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),ee.__offset=E,E+=le.storage}}}const R=E%B;return R>0&&(E+=B-R),C.__size=E,C.__cache={},this}function S(C){const b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture,b}function p(C){const b=C.target;b.removeEventListener("dispose",p);const E=s.indexOf(b.__bindingPointIndex);s.splice(E,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete a[b.id]}function u(){for(const C in r)i.deleteBuffer(r[C]);s=[],r={},a={}}return{bind:l,update:c,dispose:u}}class Qh{constructor(e={}){const{canvas:t=zl(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;const g=new Uint32Array(4),S=new Int32Array(4);let p=null,u=null;const C=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=bn,this.toneMappingExposure=1;const E=this;let B=!1,R=0,w=0,H=null,M=-1,x=null;const P=new ct,ee=new ct;let N=null;const $=new et(0);let re=0,j=t.width,le=t.height,X=1,he=null,_e=null;const Ee=new ct(0,0,j,le),Be=new ct(0,0,j,le);let $e=!1;const J=new Ds;let fe=!1,Te=!1;const me=new ft,we=new ft,Fe=new W,ke=new ct,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function je(){return H===null?X:1}let U=n;function Mt(_,D){return t.getContext(_,D)}try{const _={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${za}`),t.addEventListener("webglcontextlost",T,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",F,!1),U===null){const D="webgl2";if(U=Mt(D,_),U===null)throw Mt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw _}let Ve,qe,De,nt,Le,y,v,V,ne,ae,Q,Ce,ge,Me,Ze,ce,ye,Ie,Ne,Se,Ye,ze,it,I;function ve(){Ve=new rd(U),Ve.init(),ze=new kh(U,Ve),qe=new Jf(U,Ve,e,ze),De=new Hh(U,Ve),qe.reverseDepthBuffer&&h&&De.buffers.depth.setReversed(!0),nt=new sd(U),Le=new Th,y=new Gh(U,Ve,De,Le,qe,ze,nt),v=new ed(E),V=new id(E),ne=new hc(U),it=new $f(U,ne),ae=new ad(U,ne,nt,it),Q=new cd(U,ae,ne,nt),Ne=new ld(U,qe,y),ce=new Qf(Le),Ce=new bh(E,v,V,Ve,qe,it,ce),ge=new jh(E,Le),Me=new Ch,Ze=new Uh(Ve),Ie=new Kf(E,v,V,De,Q,m,l),ye=new Bh(E,Q,qe),I=new Jh(U,nt,qe,De),Se=new jf(U,Ve,nt),Ye=new od(U,Ve,nt),nt.programs=Ce.programs,E.capabilities=qe,E.extensions=Ve,E.properties=Le,E.renderLists=Me,E.shadowMap=ye,E.state=De,E.info=nt}ve();const K=new Kh(E,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const _=Ve.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Ve.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(_){_!==void 0&&(X=_,this.setSize(j,le,!1))},this.getSize=function(_){return _.set(j,le)},this.setSize=function(_,D,G=!0){K.isPresenting||(j=_,le=D,t.width=Math.floor(_*X),t.height=Math.floor(D*X),G===!0&&(t.style.width=_+"px",t.style.height=D+"px"),this.setViewport(0,0,_,D))},this.getDrawingBufferSize=function(_){return _.set(j*X,le*X).floor()},this.setDrawingBufferSize=function(_,D,G){j=_,le=D,X=G,t.width=Math.floor(_*G),t.height=Math.floor(D*G),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(P)},this.getViewport=function(_){return _.copy(Ee)},this.setViewport=function(_,D,G,k){_.isVector4?Ee.set(_.x,_.y,_.z,_.w):Ee.set(_,D,G,k),De.viewport(P.copy(Ee).multiplyScalar(X).round())},this.getScissor=function(_){return _.copy(Be)},this.setScissor=function(_,D,G,k){_.isVector4?Be.set(_.x,_.y,_.z,_.w):Be.set(_,D,G,k),De.scissor(ee.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(_){De.setScissorTest($e=_)},this.setOpaqueSort=function(_){he=_},this.setTransparentSort=function(_){_e=_},this.getClearColor=function(_){return _.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(_=!0,D=!0,G=!0){let k=0;if(_){let L=!1;if(H!==null){const ue=H.texture.format;L=ue===Xa||ue===Wa||ue===ka}if(L){const ue=H.texture.type,Z=ue===un||ue===Bn||ue===Ci||ue===ui||ue===Va||ue===Ga,Y=Ie.getClearColor(),q=Ie.getClearAlpha(),ie=Y.r,xe=Y.g,de=Y.b;Z?(g[0]=ie,g[1]=xe,g[2]=de,g[3]=q,U.clearBufferuiv(U.COLOR,0,g)):(S[0]=ie,S[1]=xe,S[2]=de,S[3]=q,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT),G&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",T,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",F,!1),Me.dispose(),Ze.dispose(),Le.dispose(),v.dispose(),V.dispose(),Q.dispose(),it.dispose(),I.dispose(),Ce.dispose(),K.dispose(),K.removeEventListener("sessionstart",Et),K.removeEventListener("sessionend",dn),xt.stop()};function T(_){_.preventDefault(),B=!0}function O(){B=!1;const _=nt.autoReset,D=ye.enabled,G=ye.autoUpdate,k=ye.needsUpdate,L=ye.type;ve(),nt.autoReset=_,ye.enabled=D,ye.autoUpdate=G,ye.needsUpdate=k,ye.type=L}function F(_){}function A(_){const D=_.target;D.removeEventListener("dispose",A),oe(D)}function oe(_){se(_),Le.remove(_)}function se(_){const D=Le.get(_).programs;D!==void 0&&(D.forEach(function(G){Ce.releaseProgram(G)}),_.isShaderMaterial&&Ce.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,G,k,L,ue){D===null&&(D=tt);const Z=L.isMesh&&L.matrixWorld.determinant()<0,Y=vr(_,D,G,k,L);De.setMaterial(k,Z);let q=G.index,ie=1;if(k.wireframe===!0){if(q=ae.getWireframeAttribute(G),q===void 0)return;ie=2}const xe=G.drawRange,de=G.attributes.position;let Xe=xe.start*ie,rt=(xe.start+xe.count)*ie;ue!==null&&(Xe=Math.max(Xe,ue.start*ie),rt=Math.min(rt,(ue.start+ue.count)*ie)),q!==null?(Xe=Math.max(Xe,0),rt=Math.min(rt,q.count)):de!=null&&(Xe=Math.max(Xe,0),rt=Math.min(rt,de.count));const st=rt-Xe;if(st<0||st===1/0)return;it.setup(L,k,Y,G,q);let yt,Je=Se;if(q!==null&&(yt=ne.get(q),Je=Ye,Je.setIndex(yt)),L.isMesh)k.wireframe===!0?(De.setLineWidth(k.wireframeLinewidth*je()),Je.setMode(U.LINES)):Je.setMode(U.TRIANGLES);else if(L.isLine){let Re=k.linewidth;Re===void 0&&(Re=1),De.setLineWidth(Re*je()),L.isLineSegments?Je.setMode(U.LINES):L.isLineLoop?Je.setMode(U.LINE_LOOP):Je.setMode(U.LINE_STRIP)}else L.isPoints?Je.setMode(U.POINTS):L.isSprite&&Je.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Je.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Je.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Re=L._multiDrawStarts,jt=L._multiDrawCounts,Qe=L._multiDrawCount,Ot=q?ne.get(q).bytesPerElement:1,Vn=Le.get(k).currentProgram.getUniforms();for(let Ct=0;Ct<Qe;Ct++)Vn.setValue(U,"_gl_DrawID",Ct),Je.render(Re[Ct]/Ot,jt[Ct])}else if(L.isInstancedMesh)Je.renderInstances(Xe,st,L.count);else if(G.isInstancedBufferGeometry){const Re=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,jt=Math.min(G.instanceCount,Re);Je.renderInstances(Xe,st,jt)}else Je.render(Xe,st)};function be(_,D,G){_.transparent===!0&&_.side===on&&_.forceSinglePass===!1?(_.side=At,_.needsUpdate=!0,Hn(_,D,G),_.side=Tn,_.needsUpdate=!0,Hn(_,D,G),_.side=on):Hn(_,D,G)}this.compile=function(_,D,G=null){G===null&&(G=_),u=Ze.get(G),u.init(D),b.push(u),G.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),_!==G&&_.traverseVisible(function(L){L.isLight&&L.layers.test(D.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();const k=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const ue=L.material;if(ue)if(Array.isArray(ue))for(let Z=0;Z<ue.length;Z++){const Y=ue[Z];be(Y,G,L),k.add(Y)}else be(ue,G,L),k.add(ue)}),b.pop(),u=null,k},this.compileAsync=function(_,D,G=null){const k=this.compile(_,D,G);return new Promise(L=>{function ue(){if(k.forEach(function(Z){Le.get(Z).currentProgram.isReady()&&k.delete(Z)}),k.size===0){L(_);return}setTimeout(ue,10)}Ve.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ue=null;function ot(_){Ue&&Ue(_)}function Et(){xt.stop()}function dn(){xt.start()}const xt=new Ls;xt.setAnimationLoop(ot),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(_){Ue=_,K.setAnimationLoop(_),_===null?xt.stop():xt.start()},K.addEventListener("sessionstart",Et),K.addEventListener("sessionend",dn),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0||B===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(D),D=K.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,D,H),u=Ze.get(_,b.length),u.init(D),b.push(u),we.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),J.setFromProjectionMatrix(we),Te=this.localClippingEnabled,fe=ce.init(this.clippingPlanes,Te),p=Me.get(_,C.length),p.init(),C.push(p),K.enabled===!0&&K.isPresenting===!0){const ue=E.xr.getDepthSensingMesh();ue!==null&&Ft(ue,D,-1/0,E.sortObjects)}Ft(_,D,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(he,_e),Ae=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ae&&Ie.addToRenderList(p,_),this.info.render.frame++,fe===!0&&ce.beginShadows();const G=u.state.shadowsArray;ye.render(G,_,D),fe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=p.opaque,L=p.transmissive;if(u.setupLights(),D.isArrayCamera){const ue=D.cameras;if(L.length>0)for(let Z=0,Y=ue.length;Z<Y;Z++){const q=ue[Z];hn(k,L,_,q)}Ae&&Ie.render(_);for(let Z=0,Y=ue.length;Z<Y;Z++){const q=ue[Z];Kt(p,_,q,q.viewport)}}else L.length>0&&hn(k,L,_,D),Ae&&Ie.render(_),Kt(p,_,D);H!==null&&(y.updateMultisampleRenderTarget(H),y.updateRenderTargetMipmap(H)),_.isScene===!0&&_.onAfterRender(E,_,D),it.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(u=b[b.length-1],fe===!0&&ce.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,C.pop(),C.length>0?p=C[C.length-1]:p=null};function Ft(_,D,G,k){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||J.intersectsSprite(_)){k&&ke.setFromMatrixPosition(_.matrixWorld).applyMatrix4(we);const Z=Q.update(_),Y=_.material;Y.visible&&p.push(_,Z,Y,G,ke.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||J.intersectsObject(_))){const Z=Q.update(_),Y=_.material;if(k&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ke.copy(_.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),ke.copy(Z.boundingSphere.center)),ke.applyMatrix4(_.matrixWorld).applyMatrix4(we)),Array.isArray(Y)){const q=Z.groups;for(let ie=0,xe=q.length;ie<xe;ie++){const de=q[ie],Xe=Y[de.materialIndex];Xe&&Xe.visible&&p.push(_,Z,Xe,G,ke.z,de)}}else Y.visible&&p.push(_,Z,Y,G,ke.z,null)}}const ue=_.children;for(let Z=0,Y=ue.length;Z<Y;Z++)Ft(ue[Z],D,G,k)}function Kt(_,D,G,k){const L=_.opaque,ue=_.transmissive,Z=_.transparent;u.setupLightsView(G),fe===!0&&ce.setGlobalState(E.clippingPlanes,G),k&&De.viewport(P.copy(k)),L.length>0&&$t(L,D,G),ue.length>0&&$t(ue,D,G),Z.length>0&&$t(Z,D,G),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function hn(_,D,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new An(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Ri:un,minFilter:Fn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const ue=u.state.transmissionRenderTarget[k.id],Z=k.viewport||P;ue.setSize(Z.z,Z.w);const Y=E.getRenderTarget();E.setRenderTarget(ue),E.getClearColor($),re=E.getClearAlpha(),re<1&&E.setClearColor(16777215,.5),E.clear(),Ae&&Ie.render(G);const q=E.toneMapping;E.toneMapping=bn;const ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),fe===!0&&ce.setGlobalState(E.clippingPlanes,k),$t(_,G,k),y.updateMultisampleRenderTarget(ue),y.updateRenderTargetMipmap(ue),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let de=0,Xe=D.length;de<Xe;de++){const rt=D[de],st=rt.object,yt=rt.geometry,Je=rt.material,Re=rt.group;if(Je.side===on&&st.layers.test(k.layers)){const jt=Je.side;Je.side=At,Je.needsUpdate=!0,Ii(st,G,k,yt,Je,Re),Je.side=jt,Je.needsUpdate=!0,xe=!0}}xe===!0&&(y.updateMultisampleRenderTarget(ue),y.updateRenderTargetMipmap(ue))}E.setRenderTarget(Y),E.setClearColor($,re),ie!==void 0&&(k.viewport=ie),E.toneMapping=q}function $t(_,D,G){const k=D.isScene===!0?D.overrideMaterial:null;for(let L=0,ue=_.length;L<ue;L++){const Z=_[L],Y=Z.object,q=Z.geometry,ie=k===null?Z.material:k,xe=Z.group;Y.layers.test(G.layers)&&Ii(Y,D,G,q,ie,xe)}}function Ii(_,D,G,k,L,ue){_.onBeforeRender(E,D,G,k,L,ue),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(E,D,G,k,_,ue),L.transparent===!0&&L.side===on&&L.forceSinglePass===!1?(L.side=At,L.needsUpdate=!0,E.renderBufferDirect(G,D,k,L,_,ue),L.side=Tn,L.needsUpdate=!0,E.renderBufferDirect(G,D,k,L,_,ue),L.side=on):E.renderBufferDirect(G,D,k,L,_,ue),_.onAfterRender(E,D,G,k,L,ue)}function Hn(_,D,G){D.isScene!==!0&&(D=tt);const k=Le.get(_),L=u.state.lights,ue=u.state.shadowsArray,Z=L.state.version,Y=Ce.getParameters(_,L.state,ue,D,G),q=Ce.getProgramCacheKey(Y);let ie=k.programs;k.environment=_.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(_.isMeshStandardMaterial?V:v).get(_.envMap||k.environment),k.envMapRotation=k.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,ie===void 0&&(_.addEventListener("dispose",A),ie=new Map,k.programs=ie);let xe=ie.get(q);if(xe!==void 0){if(k.currentProgram===xe&&k.lightsStateVersion===Z)return Fi(_,Y),xe}else Y.uniforms=Ce.getUniforms(_),_.onBeforeCompile(Y,E),xe=Ce.acquireProgram(Y,q),ie.set(q,xe),k.uniforms=Y.uniforms;const de=k.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(de.clippingPlanes=ce.uniform),Fi(_,Y),k.needsLights=_r(_),k.lightsStateVersion=Z,k.needsLights&&(de.ambientLightColor.value=L.state.ambient,de.lightProbe.value=L.state.probe,de.directionalLights.value=L.state.directional,de.directionalLightShadows.value=L.state.directionalShadow,de.spotLights.value=L.state.spot,de.spotLightShadows.value=L.state.spotShadow,de.rectAreaLights.value=L.state.rectArea,de.ltc_1.value=L.state.rectAreaLTC1,de.ltc_2.value=L.state.rectAreaLTC2,de.pointLights.value=L.state.point,de.pointLightShadows.value=L.state.pointShadow,de.hemisphereLights.value=L.state.hemi,de.directionalShadowMap.value=L.state.directionalShadowMap,de.directionalShadowMatrix.value=L.state.directionalShadowMatrix,de.spotShadowMap.value=L.state.spotShadowMap,de.spotLightMatrix.value=L.state.spotLightMatrix,de.spotLightMap.value=L.state.spotLightMap,de.pointShadowMap.value=L.state.pointShadowMap,de.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=xe,k.uniformsList=null,xe}function Ni(_){if(_.uniformsList===null){const D=_.currentProgram.getUniforms();_.uniformsList=ur.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Fi(_,D){const G=Le.get(_);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function vr(_,D,G,k,L){D.isScene!==!0&&(D=tt),y.resetTextureUnits();const ue=D.fog,Z=k.isMeshStandardMaterial?D.environment:null,Y=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:hi,q=(k.isMeshStandardMaterial?V:v).get(k.envMap||Z),ie=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,xe=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),de=!!G.morphAttributes.position,Xe=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color;let st=bn;k.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(st=E.toneMapping);const yt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=yt!==void 0?yt.length:0,Re=Le.get(k),jt=u.state.lights;if(fe===!0&&(Te===!0||_!==x)){const Dt=_===x&&k.id===M;ce.setState(k,_,Dt)}let Qe=!1;k.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==jt.state.version||Re.outputColorSpace!==Y||L.isBatchedMesh&&Re.batching===!1||!L.isBatchedMesh&&Re.batching===!0||L.isBatchedMesh&&Re.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Re.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Re.instancing===!1||!L.isInstancedMesh&&Re.instancing===!0||L.isSkinnedMesh&&Re.skinning===!1||!L.isSkinnedMesh&&Re.skinning===!0||L.isInstancedMesh&&Re.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Re.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Re.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Re.instancingMorph===!1&&L.morphTexture!==null||Re.envMap!==q||k.fog===!0&&Re.fog!==ue||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ce.numPlanes||Re.numIntersection!==ce.numIntersection)||Re.vertexAlphas!==ie||Re.vertexTangents!==xe||Re.morphTargets!==de||Re.morphNormals!==Xe||Re.morphColors!==rt||Re.toneMapping!==st||Re.morphTargetsCount!==Je)&&(Qe=!0):(Qe=!0,Re.__version=k.version);let Ot=Re.currentProgram;Qe===!0&&(Ot=Hn(k,D,L));let Vn=!1,Ct=!1,gi=!1;const lt=Ot.getUniforms(),qt=Re.uniforms;if(De.useProgram(Ot.program)&&(Vn=!0,Ct=!0,gi=!0),k.id!==M&&(M=k.id,Ct=!0),Vn||x!==_){De.buffers.depth.getReversed()?(me.copy(_.projectionMatrix),Vl(me),Gl(me),lt.setValue(U,"projectionMatrix",me)):lt.setValue(U,"projectionMatrix",_.projectionMatrix),lt.setValue(U,"viewMatrix",_.matrixWorldInverse);const pn=lt.map.cameraPosition;pn!==void 0&&pn.setValue(U,Fe.setFromMatrixPosition(_.matrixWorld)),qe.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&lt.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),x!==_&&(x=_,Ct=!0,gi=!0)}if(L.isSkinnedMesh){lt.setOptional(U,L,"bindMatrix"),lt.setOptional(U,L,"bindMatrixInverse");const Dt=L.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),lt.setValue(U,"boneTexture",Dt.boneTexture,y))}L.isBatchedMesh&&(lt.setOptional(U,L,"batchingTexture"),lt.setValue(U,"batchingTexture",L._matricesTexture,y),lt.setOptional(U,L,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",L._indirectTexture,y),lt.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",L._colorsTexture,y));const _i=G.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Ne.update(L,G,Ot),(Ct||Re.receiveShadow!==L.receiveShadow)&&(Re.receiveShadow=L.receiveShadow,lt.setValue(U,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(qt.envMap.value=q,qt.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(qt.envMapIntensity.value=D.environmentIntensity),Ct&&(lt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Re.needsLights&&gr(qt,gi),ue&&k.fog===!0&&ge.refreshFogUniforms(qt,ue),ge.refreshMaterialUniforms(qt,k,X,le,u.state.transmissionRenderTarget[_.id]),ur.upload(U,Ni(Re),qt,y)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ur.upload(U,Ni(Re),qt,y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&lt.setValue(U,"center",L.center),lt.setValue(U,"modelViewMatrix",L.modelViewMatrix),lt.setValue(U,"normalMatrix",L.normalMatrix),lt.setValue(U,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Dt=k.uniformsGroups;for(let pn=0,mn=Dt.length;pn<mn;pn++){const Ka=Dt[pn];I.update(Ka,Ot),I.bind(Ka,Ot)}}return Ot}function gr(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function _r(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(_,D,G){Le.get(_.texture).__webglTexture=D,Le.get(_.depthTexture).__webglTexture=G;const k=Le.get(_);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=G===void 0,k.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,D){const G=Le.get(_);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,G=0){H=_,R=D,w=G;let k=!0,L=null,ue=!1,Z=!1;if(_){const q=Le.get(_);if(q.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(q.__webglFramebuffer===void 0)y.setupRenderTarget(_);else if(q.__hasExternalTextures)y.rebindTextures(_,Le.get(_.texture).__webglTexture,Le.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const de=_.depthTexture;if(q.__boundDepthTexture!==de){if(de!==null&&Le.has(de)&&(_.width!==de.image.width||_.height!==de.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(_)}}const ie=_.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Z=!0);const xe=Le.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(xe[D])?L=xe[D][G]:L=xe[D],ue=!0):_.samples>0&&y.useMultisampledRTT(_)===!1?L=Le.get(_).__webglMultisampledFramebuffer:Array.isArray(xe)?L=xe[G]:L=xe,P.copy(_.viewport),ee.copy(_.scissor),N=_.scissorTest}else P.copy(Ee).multiplyScalar(X).floor(),ee.copy(Be).multiplyScalar(X).floor(),N=$e;if(De.bindFramebuffer(U.FRAMEBUFFER,L)&&k&&De.drawBuffers(_,L),De.viewport(P),De.scissor(ee),De.setScissorTest(N),ue){const q=Le.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,q.__webglTexture,G)}else if(Z){const q=Le.get(_.texture),ie=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.__webglTexture,G||0,ie)}M=-1},this.readRenderTargetPixels=function(_,D,G,k,L,ue,Z){if(!(_&&_.isWebGLRenderTarget))return;let Y=Le.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Z!==void 0&&(Y=Y[Z]),Y){De.bindFramebuffer(U.FRAMEBUFFER,Y);try{const q=_.texture,ie=q.format,xe=q.type;if(!qe.textureFormatReadable(ie)||!qe.textureTypeReadable(xe))return;D>=0&&D<=_.width-k&&G>=0&&G<=_.height-L&&U.readPixels(D,G,k,L,ze.convert(ie),ze.convert(xe),ue)}finally{const q=H!==null?Le.get(H).__webglFramebuffer:null;De.bindFramebuffer(U.FRAMEBUFFER,q)}}},this.readRenderTargetPixelsAsync=async function(_,D,G,k,L,ue,Z){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Y=Le.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Z!==void 0&&(Y=Y[Z]),Y){const q=_.texture,ie=q.format,xe=q.type;if(!qe.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=_.width-k&&G>=0&&G<=_.height-L){De.bindFramebuffer(U.FRAMEBUFFER,Y);const de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),U.readPixels(D,G,k,L,ze.convert(ie),ze.convert(xe),0);const Xe=H!==null?Le.get(H).__webglFramebuffer:null;De.bindFramebuffer(U.FRAMEBUFFER,Xe);const rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Hl(U,rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.deleteBuffer(de),U.deleteSync(rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,D=null,G=0){_.isTexture!==!0&&(Ti("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,_=arguments[1]);const k=Math.pow(2,-G),L=Math.floor(_.image.width*k),ue=Math.floor(_.image.height*k),Z=D!==null?D.x:0,Y=D!==null?D.y:0;y.setTexture2D(_,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,Z,Y,L,ue),De.unbindTexture()},this.copyTextureToTexture=function(_,D,G=null,k=null,L=0){_.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,_=arguments[1],D=arguments[2],L=arguments[3]||0,G=null);let ue,Z,Y,q,ie,xe,de,Xe,rt;const st=_.isCompressedTexture?_.mipmaps[L]:_.image;G!==null?(ue=G.max.x-G.min.x,Z=G.max.y-G.min.y,Y=G.isBox3?G.max.z-G.min.z:1,q=G.min.x,ie=G.min.y,xe=G.isBox3?G.min.z:0):(ue=st.width,Z=st.height,Y=st.depth||1,q=0,ie=0,xe=0),k!==null?(de=k.x,Xe=k.y,rt=k.z):(de=0,Xe=0,rt=0);const yt=ze.convert(D.format),Je=ze.convert(D.type);let Re;D.isData3DTexture?(y.setTexture3D(D,0),Re=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(y.setTexture2DArray(D,0),Re=U.TEXTURE_2D_ARRAY):(y.setTexture2D(D,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const jt=U.getParameter(U.UNPACK_ROW_LENGTH),Qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ot=U.getParameter(U.UNPACK_SKIP_PIXELS),Vn=U.getParameter(U.UNPACK_SKIP_ROWS),Ct=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,st.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,q),U.pixelStorei(U.UNPACK_SKIP_ROWS,ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);const gi=_.isDataArrayTexture||_.isData3DTexture,lt=D.isDataArrayTexture||D.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){const qt=Le.get(_),_i=Le.get(D),Dt=Le.get(qt.__renderTarget),pn=Le.get(_i.__renderTarget);De.bindFramebuffer(U.READ_FRAMEBUFFER,Dt.__webglFramebuffer),De.bindFramebuffer(U.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let mn=0;mn<Y;mn++)gi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(_).__webglTexture,L,xe+mn),_.isDepthTexture?(lt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,L,rt+mn),U.blitFramebuffer(q,ie,ue,Z,de,Xe,ue,Z,U.DEPTH_BUFFER_BIT,U.NEAREST)):lt?U.copyTexSubImage3D(Re,L,de,Xe,rt+mn,q,ie,ue,Z):U.copyTexSubImage2D(Re,L,de,Xe,rt+mn,q,ie,ue,Z);De.bindFramebuffer(U.READ_FRAMEBUFFER,null),De.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else lt?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(Re,L,de,Xe,rt,ue,Z,Y,yt,Je,st.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,L,de,Xe,rt,ue,Z,Y,yt,st.data):U.texSubImage3D(Re,L,de,Xe,rt,ue,Z,Y,yt,Je,st):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,de,Xe,ue,Z,yt,Je,st.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,de,Xe,st.width,st.height,yt,st.data):U.texSubImage2D(U.TEXTURE_2D,L,de,Xe,ue,Z,yt,Je,st);U.pixelStorei(U.UNPACK_ROW_LENGTH,jt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct),L===0&&D.generateMipmaps&&U.generateMipmap(Re),De.unbindTexture()},this.copyTextureToTexture3D=function(_,D,G=null,k=null,L=0){return _.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,k=arguments[1]||null,_=arguments[2],D=arguments[3],L=arguments[4]||0),Ti('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,D,G,k,L)},this.initRenderTarget=function(_){Le.get(_).__webglFramebuffer===void 0&&y.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?y.setTextureCube(_,0):_.isData3DTexture?y.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?y.setTexture2DArray(_,0):y.setTexture2D(_,0),De.unbindTexture()},this.resetState=function(){R=0,w=0,H=null,De.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class zs extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ep extends _t{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const $o={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class tp{constructor(e,t,n){const r=this;let a=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,a===!1&&r.onStart!==void 0&&r.onStart(f,s,o),a=!0},this.itemEnd=function(f){s++,r.onProgress!==void 0&&r.onProgress(f,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){const d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){const m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(f))return g}return null}}}const np=new tp;class Za{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Za.DEFAULT_MATERIAL_NAME="__DEFAULT";class ip extends Za{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=$o.get(e);if(s!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0),s;const o=wi("img");function l(){f(),$o.add(e,this),t&&t(this),a.manager.itemEnd(e)}function c(d){f(),r&&r(d),a.manager.itemError(e),a.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(e),o.src=e,o}}class rp extends Za{constructor(e){super(e)}load(e,t,n,r){const a=new _t,s=new ip(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__=za));var Oa=`varying vec2 vUv;

void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}`,Ba=`precision lowp float;

varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 resolution;
uniform float time;
uniform vec2 iMouse;

uniform float uRadius;
uniform float uFalloff;
uniform float uUseWhite;
uniform float uMouseOpacity;
uniform vec2 mouseSecondOffset;

uniform bool mouseFollowerEnabled;
uniform bool mosaicEnabled;
uniform bool thermalEnabled;
uniform bool gradientEnabled;
uniform bool crtEnabled;

uniform float mosaicRes;
uniform float mosaicBlend;

uniform vec3 color1, color2, color3, color4, color5, color6, color7;
uniform vec3 color1b, color2b, color3b, color4b, color5b, color6b, color7b;
uniform vec3 color1c, color2c, color3c, color4c, color5c, color6c, color7c;
uniform float blend1, blend2;

uniform vec3 gradientColor;
uniform float gradientFalloff;

uniform float scanlineSize;
uniform float crtScanlineIntensity;
uniform float backlight;

const float highFreqWobbleFreq = 50.0;
const float highFreqWobbleAmp = 0.05;
const float highFreqWobbleSpeed = 3.0;

const float mediumFreqWobbleFreq = 8.0;
const float mediumFreqWobbleAmp = 0.5;
const float mediumFreqWobbleSpeed = 1.5;

const float originalDistortionAmount = 0.025;
const float wobbleDistortionAmount = 0.004;

const vec3 grayscale_weights = vec3(0.299, 0.587, 0.114);

vec2 invResolution;
float aspectRatio;
vec2 mouseNormalized;

vec3 getMosaicColor(float brightness) {
    vec3 color0 = vec3(0.1);
    vec3 color1 = vec3(0.2);
    vec3 color2 = vec3(0.4);
    vec3 color3 = vec3(0.6);
    vec3 color4 = vec3(0.8);
    vec3 color5 = vec3(1.0);

    float t0 = step(0.1, brightness);
    float t1 = step(0.25, brightness);
    float t2 = step(0.45, brightness);
    float t3 = step(0.65, brightness);
    float t4 = step(0.85, brightness);

    vec3 result = mix(color0, color1, t0);
    result = mix(result, color2, t1);
    result = mix(result, color3, t2);
    result = mix(result, color4, t3);
    result = mix(result, color5, t4);

    return result;
}

vec3 thermalVision(float heat, vec3 c1, vec3 c2, vec3 c3, vec3 c4, vec3 c5, vec3 c6, vec3 c7) {
    heat = clamp(heat, 0.0, 1.0);

    if(mosaicBlend >= 0.99) {
        vec3 color = c1;
        color = mix(color, c2, step(0.15, heat));
        color = mix(color, c3, step(0.3, heat));
        color = mix(color, c4, step(0.5, heat));
        color = mix(color, c5, step(0.7, heat));
        color = mix(color, c6, step(0.875, heat));
        color = mix(color, c7, step(0.975, heat));
        return color;
    } else {
        vec3 color = c1;
        color = mix(color, c2, smoothstep(0.1, 0.2, heat));
        color = mix(color, c3, smoothstep(0.2, 0.4, heat));
        color = mix(color, c4, smoothstep(0.4, 0.6, heat));
        color = mix(color, c5, smoothstep(0.6, 0.8, heat));
        color = mix(color, c6, smoothstep(0.8, 0.95, heat));
        color = mix(color, c7, smoothstep(0.95, 1.0, heat));
        return color;
    }
}

void precompute() {
    invResolution = 1.0 / resolution;
    aspectRatio = resolution.x * invResolution.y;
    mouseNormalized = (iMouse - 0.5) * vec2(aspectRatio, 1.0);
}

vec4 applyMouseFollower(vec2 uv, vec4 baseColor) {
    vec2 centered = (uv - 0.5) * vec2(aspectRatio, 1.0);
    vec2 diff = centered - mouseNormalized;
    float dist = length(diff);

    float falloffRange = uRadius + uFalloff;

    if(dist > falloffRange) {
        vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
        float dist2 = length(diff2);

        if(dist2 > falloffRange) return baseColor;

        float mask2 = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5);
        vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), mask2);
        return vec4(targetColor, max(baseColor.a, mask2));
    }

    float mask = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist)) * uMouseOpacity;

    vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
    float dist2 = length(diff2);
    float mask2 = (dist2 <= falloffRange) ? (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5) : 0.0;

    float combinedMask = clamp(mask + mask2, 0.0, 1.0);

    vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), combinedMask);
    return vec4(targetColor, max(baseColor.a, combinedMask));
}

vec4 applyMosaic(vec2 uv, vec4 baseColor) {
    if(mosaicRes <= 0.0 || mosaicBlend <= 0.001)
        return baseColor;

    vec2 gridScale = vec2(mosaicRes * aspectRatio, mosaicRes);
    vec2 sampleUv = (floor(uv * gridScale) + 0.5) / gridScale;

    vec4 sampleColor = texture2D(tDiffuse, sampleUv);

    sampleColor = mouseFollowerEnabled ? applyMouseFollower(sampleUv, sampleColor) : sampleColor;

    float brightness = dot(sampleColor.rgb, grayscale_weights);
    vec3 mosaicColor = getMosaicColor(brightness);

    return mix(baseColor, vec4(mosaicColor, baseColor.a), mosaicBlend);
}

vec4 applyThermal(vec2 uv, vec4 baseColor) {
    float heat = dot(baseColor.rgb, grayscale_weights);

    vec3 thermalBase = thermalVision(heat, color1, color2, color3, color4, color5, color6, color7);
    if(blend1 > 0.001)
        thermalBase = mix(thermalBase, thermalVision(heat, color1b, color2b, color3b, color4b, color5b, color6b, color7b), blend1);
    if(blend2 > 0.001)
        thermalBase = mix(thermalBase, thermalVision(heat, color1c, color2c, color3c, color4c, color5c, color6c, color7c), blend2);

    return vec4(thermalBase, baseColor.a);
}

vec4 applyGradient(vec2 uv, vec4 baseColor) {
    if(gradientFalloff <= 0.001)
        return baseColor;
    float gradientMask = smoothstep(max(0.0, 1.0 - gradientFalloff), 1.0, 1.0 - uv.y);
    return vec4(mix(baseColor.rgb, gradientColor, gradientMask), baseColor.a);
}

vec4 applyAllEffects(vec2 uv, vec4 baseColor) {
    vec4 color = baseColor;

    if(mouseFollowerEnabled && mosaicBlend < 0.99) color = applyMouseFollower(uv, color);
    if(mosaicEnabled) color = applyMosaic(uv, color);
    if(thermalEnabled) color = applyThermal(uv, color);
    if(gradientEnabled)color = applyGradient(uv, color);

    return color;
}

vec2 crtScanDistort(vec2 uv) {
    float scan1 = clamp(cos(uv.y * 2.0 + time), 0.0, 1.0);
    float scan2 = clamp(cos(uv.y * 2.0 + time + 4.0) * 10.0, 0.0, 1.0);
    float amount = scan1 * scan2;
    float highFreqWobble = sin(uv.y * highFreqWobbleFreq + time * highFreqWobbleSpeed) * highFreqWobbleAmp;
    float mediumFreqWobble = sin(uv.y * mediumFreqWobbleFreq + time * mediumFreqWobbleSpeed) * mediumFreqWobbleAmp;

    uv.x -= originalDistortionAmount * amount;
    uv.x -= wobbleDistortionAmount * (highFreqWobble + mediumFreqWobble);

    return uv;
}

vec2 getEffectsUV(vec2 uv) {
    return crtEnabled ? crtScanDistort(uv) : uv;
}

vec4 applyEffectsPipeline(vec2 uv, vec4 baseColor) {
    precompute();
    vec4 finalColor = applyAllEffects(uv, baseColor);

    if(crtEnabled) {
        float px = uv.x * resolution.x;

        float scanlineEffect = sin(px / scanlineSize - time * 5.0) * crtScanlineIntensity;
        scanlineEffect = scanlineEffect * 0.5 + 0.5;
        finalColor.rgb = mix(finalColor.rgb, vec3(scanlineEffect), 0.1);
        finalColor.rgb *= backlight;
    }

    return finalColor;
}

void main() {
    vec2 uv = getEffectsUV(vUv);
    gl_FragColor = applyEffectsPipeline(uv, texture2D(tDiffuse, uv));
}`;const z=new W(0,0,0),Kr=7;function He(i,e,t){const n=Math.round(i[0]+(e[0]-i[0])*t/(Kr-1)),r=Math.round(i[1]+(e[1]-i[1])*t/(Kr-1)),a=Math.round(i[2]+(e[2]-i[2])*t/(Kr-1));return[n,r,a]}function te(i,e,t){if(typeof i=="string"){const n=new et(i);return new W(n.r,n.g,n.b)}else{if(typeof i=="number")return new W(i/255,e/255,t/255);throw new Error("Invalid arguments passed to colorToVector3()")}}const Hs={hackian:{mouseFollowerEnabled:!1,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!0,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.05},uFalloff:{value:.07},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:20},mosaicBlend:{value:1},color1:{value:te(...He([94,255,136],[255,255,255],0))},color2:{value:te(...He([94,255,136],[255,255,255],1))},color3:{value:te(...He([94,255,136],[255,255,255],2))},color4:{value:te(...He([94,255,136],[255,255,255],3))},color5:{value:te(...He([94,255,136],[255,255,255],4))},color6:{value:te(...He([94,255,136],[255,255,255],5))},color7:{value:te(...He([94,255,136],[255,255,255],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:te(94,255,136)},gradientFalloff:{value:.75},scanlineSize:{value:.4},crtScanlineIntensity:{value:1},backlight:{value:1}},infoHubHeader:{mouseFollowerEnabled:!1,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!0,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.1},uFalloff:{value:.12},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:16},mosaicBlend:{value:1},color1:{value:te(...He([6,18,23],[31,116,71],0))},color2:{value:te(...He([6,18,23],[31,116,71],1))},color3:{value:te(...He([6,18,23],[31,116,71],2))},color4:{value:te(...He([6,18,23],[31,116,71],3))},color5:{value:te(...He([6,18,23],[31,116,71],4))},color6:{value:te(...He([6,18,23],[31,116,71],5))},color7:{value:te(...He([6,18,23],[31,116,71],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:1}},values:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.07},uFalloff:{value:.04},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:20},mosaicBlend:{value:1},color1:{value:te(...He([94,255,136],[255,255,255],0))},color2:{value:te(...He([94,255,136],[255,255,255],1))},color3:{value:te(...He([94,255,136],[255,255,255],2))},color4:{value:te(...He([94,255,136],[255,255,255],3))},color5:{value:te(...He([94,255,136],[255,255,255],4))},color6:{value:te(...He([94,255,136],[255,255,255],5))},color7:{value:te(...He([94,255,136],[255,255,255],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:.75},scanlineSize:{value:.4},crtScanlineIntensity:{value:1},backlight:{value:1}},darkBackground:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.06},uFalloff:{value:.05},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:20},mosaicBlend:{value:1},color1:{value:te(...He([6,18,23],[81,219,119],0))},color2:{value:te(...He([6,18,23],[81,219,119],1))},color3:{value:te(...He([6,18,23],[81,219,119],2))},color4:{value:te(...He([6,18,23],[81,219,119],3))},color5:{value:te(...He([6,18,23],[81,219,119],4))},color6:{value:te(...He([6,18,23],[81,219,119],5))},color7:{value:te(...He([6,18,23],[81,219,119],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1},backlight:{value:.75}},articleCard:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:0},uRadius:{value:.5},uFalloff:{value:.9},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:5},mosaicBlend:{value:1},color1:{value:te(...He([17,37,41],[94,255,136],0))},color2:{value:te(...He([17,37,41],[94,255,136],1))},color3:{value:te(...He([17,37,41],[94,255,136],2))},color4:{value:te(...He([17,37,41],[94,255,136],3))},color5:{value:te(...He([17,37,41],[94,255,136],4))},color6:{value:te(...He([17,37,41],[94,255,136],5))},color7:{value:te(...He([17,37,41],[94,255,136],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1},backlight:{value:.85}},articleCardLight:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:.5},uRadius:{value:.5},uFalloff:{value:.9},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:5},mosaicBlend:{value:1},color1:{value:te(...He([205,228,231],[163,192,200],0))},color2:{value:te(...He([205,228,231],[163,192,200],1))},color3:{value:te(...He([205,228,231],[163,192,200],2))},color4:{value:te(...He([205,228,231],[163,192,200],3))},color5:{value:te(...He([205,228,231],[163,192,200],4))},color6:{value:te(...He([205,228,231],[163,192,200],5))},color7:{value:te(...He([205,228,231],[163,192,200],6))},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:0},backlight:{value:1}},preFooter:{},preFooterBars2:{},footer:{},error:{},spiral:{mouseFollowerEnabled:!1,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!0,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.1},uFalloff:{value:.12},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:36},mosaicBlend:{value:1},color1:{value:te("#0D191C")},color2:{value:te("#19243C")},color3:{value:te("#2d2c4a")},color4:{value:te("#226468")},color5:{value:te("#67426a")},color6:{value:te("#957098")},color7:{value:te("#628f88")},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.6}},spiralTriggered:{mouseFollowerEnabled:!1,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!0,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.1},uFalloff:{value:.12},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:20},mosaicBlend:{value:1},color1:{value:te("#0D191C")},color2:{value:te("#19243C")},color3:{value:te("#2d2c4a")},color4:{value:te("#226468")},color5:{value:te("#67426a")},color6:{value:te("#957098")},color7:{value:te("#628f88")},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.5}},see:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.1},uFalloff:{value:.2},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:16},mosaicBlend:{value:1},color1:{value:te(34,12,27)},color2:{value:te(56,17,40)},color3:{value:te(79,22,53)},color4:{value:te(156,43,35)},color5:{value:te(146,170,183)},color6:{value:te(195,195,148)},color7:{value:te(189,196,191)},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.7}},test:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.1},uFalloff:{value:.2},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:16},mosaicBlend:{value:1},color1:{value:te(16,10,22)},color2:{value:te(28,17,38)},color3:{value:te(47,29,64)},color4:{value:te(205,140,219)},color5:{value:te(250,228,255)},color6:{value:te(255,142,0)},color7:{value:te(255,22,0)},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.7}},act:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.08},uFalloff:{value:.18},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:16},mosaicBlend:{value:1},color1:{value:te(9,33,38)},color2:{value:te(31,74,83)},color3:{value:te(94,255,241)},color4:{value:te(94,255,186)},color5:{value:te(94,255,179)},color6:{value:te(94,255,136)},color7:{value:te(255,255,255)},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.7}},bars:{},waveBars:{},keyFeatures:{mouseFollowerEnabled:!1,mosaicEnabled:!1,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:1},uRadius:{value:.05},uFalloff:{value:.07},uUseWhite:{value:0},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:20},mosaicBlend:{value:1},color1:{value:z},color2:{value:z},color3:{value:z},color4:{value:z},color5:{value:z},color6:{value:z},color7:{value:te(94,255,136)},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:te(94,255,136)},gradientFalloff:{value:.75},scanlineSize:{value:.4},crtScanlineIntensity:{value:1},backlight:{value:1}},bitmap:{mouseFollowerEnabled:!0,mosaicEnabled:!0,thermalEnabled:!0,gradientEnabled:!1,crtEnabled:!0,uMouseOpacity:{value:.5},uRadius:{value:.05},uFalloff:{value:.1},uUseWhite:{value:1},mouseSecondOffset:{value:new Pe(0,0)},mosaicRes:{value:48},mosaicBlend:{value:.25},color1:{value:te(6,18,23)},color2:{value:te(27,47,51)},color3:{value:te(58,96,99)},color4:{value:te(152,254,184)},color5:{value:te(250,228,255)},color6:{value:te(94,255,136)},color7:{value:te(94,255,136)},color1b:{value:z},color2b:{value:z},color3b:{value:z},color4b:{value:z},color5b:{value:z},color6b:{value:z},color7b:{value:z},color1c:{value:z},color2c:{value:z},color3c:{value:z},color4c:{value:z},color5c:{value:z},color6c:{value:z},color7c:{value:z},blend1:{value:0},blend2:{value:0},gradientColor:{value:z},gradientFalloff:{value:0},scanlineSize:{value:.4},crtScanlineIntensity:{value:1.5},backlight:{value:.55}},useCaseCta:{},solutionCta:{},solution:{},scan:{},featuredCards:{}};function jo(i){const e=i.lastIndexOf("void main()");return e===-1?i:i.slice(0,e)}function ap(i){const e=jo(i),t=/uniform\s+float\s+time;/.test(e);let n=jo(Ba).replace(/precision\s+\w+\s+float;\s*/g,"").replace(/varying\s+vec2\s+vUv;\s*/g,"").replace(/texture2D\(tDiffuse,\s*([^)]+)\)/g,"getInputColor($1)").replace(/uniform\s+sampler2D\s+tDiffuse;\s*/g,"");return t&&(n=n.replace(/uniform\s+float\s+time;\s*/g,"")),`${e}
${n}
void main() {
    vec2 uv = getEffectsUV(vUv);
    gl_FragColor = applyEffectsPipeline(uv, getInputColor(uv));
}
`}function op(i){return!!(i&&(i.mouseFollowerEnabled||i.mosaicEnabled||i.thermalEnabled||i.gradientEnabled||i.crtEnabled))}function sp(i){const e={resolution:{value:new Pe(1,1)},iMouse:{value:new Pe(0,0)}};return Object.keys(i).forEach(t=>{const n=i[t];typeof n=="boolean"?e[t]={value:n}:n&&typeof n=="object"&&"value"in n&&(n.value instanceof W?e[t]={value:n.value.clone()}:e[t]={value:n.value})}),e}class lp{constructor(){this.parameters=Hs,this.followSpeed=.08,this.globalMousePosition=new Pe(window.innerWidth/2,-window.innerHeight/2),this.sceneElements=new Map,this.scenes=null,this.effectMaterials=new Map,this.renderTargets=new Map,this.sceneMaterials=new Map,this.fullscreenQuad=new Nt(new mi(2,2)),this.effectScene=new zs,this.effectScene.add(this.fullscreenQuad)}registerSceneElement(e,t){this.sceneElements.set(e,{shaderType:t,targetPosition:new Pe(.5,.5),smoothPosition:new Pe(.5,.5)})}unregisterScene(e,t){t&&this.sceneElements.delete(t);const n=this.renderTargets.get(e);n&&(n.dispose(),this.renderTargets.delete(e));const r=this.sceneMaterials.get(e);r&&(r.uniforms&&Object.values(r.uniforms).forEach(a=>{a.value&&a.value.dispose&&a.value.dispose()}),r.dispose(),this.sceneMaterials.delete(e))}setScenes(e){this.scenes=e,e&&e.forEach(t=>{const n=t.userData.element,r=n.dataset.shader;this.registerSceneElement(n,r),this.createSceneRenderTarget(t),this.createSceneMaterial(t,r)})}createSceneRenderTarget(e){const t=new An(1,1,{minFilter:gt,magFilter:gt,format:It});this.renderTargets.set(e,t)}createSceneMaterial(e,t){const n=this.parameters[t];if(!n)return;const r=new Xt({uniforms:this.configToUniforms(n),vertexShader:Oa,fragmentShader:Ba});this.sceneMaterials.set(e,r)}updateSceneMousePositions(e=null){this.sceneElements&&this.sceneElements.forEach((t,n)=>{const r=e?e(n):n.getBoundingClientRect();if(!r)return;const a=this.globalMousePosition.x-r.left,s=this.globalMousePosition.y-r.top,o=a/r.width,l=s/r.height;t.targetPosition.set(o,l)})}configToUniforms(e){const t={tDiffuse:{value:null},resolution:{value:new Pe(1,1)},time:{value:0},iMouse:{value:new Pe(0,0)}};return Object.keys(e).forEach(n=>{const r=e[n];typeof r=="boolean"?t[n]={value:r}:r&&typeof r=="object"&&"value"in r&&(r.value instanceof W?t[n]={value:r.value.clone()}:t[n]={value:r.value})}),t}initializeEffectsForShaderTypes(e){e.forEach(t=>{if(t==="footer"||t==="preFooter"||t==="preFooterBars2")return;const n=this.parameters[t];if(!n)return;const r=new Xt({uniforms:this.configToUniforms(n),vertexShader:Oa,fragmentShader:Ba});this.effectMaterials.set(t,r)})}releaseSceneTarget(e){const t=this.renderTargets.get(e);t&&(t.width>1||t.height>1)&&t.setSize(1,1)}updateSceneResolution(e,t,n){const r=this.renderTargets.get(e),a=this.sceneMaterials.get(e);r&&(r.width!==t||r.height!==n)&&r.setSize(t,n),a&&a.uniforms.resolution&&a.uniforms.resolution.value.set(t,n)}updateEffectsUniforms(e,t,n,r,a,s){e.resolution&&e.resolution.value.set(n,r);const o=this.sceneElements.get(t);o&&(o.targetPosition!=o.smoothPosition&&o.smoothPosition.lerp(o.targetPosition,this.followSpeed),e.iMouse&&e.iMouse.value.set(o.smoothPosition.x,1-o.smoothPosition.y),e.mouseFollowerEnabled&&e.mouseSecondOffset&&s!=0&&(e.mouseSecondOffset.value=s))}processEffects(e,t,n,r,a,s,o){const l=e.children[0];if(l?.material?.userData?.isFused){this.updateEffectsUniforms(l.material.uniforms,e.userData.element,r,a,s,o),t.setRenderTarget(null),t.render(e,n);return}const c=e.userData.element.dataset.shader,f=this.parameters[c],d=f&&(f.mouseFollowerEnabled||f.mosaicEnabled||f.thermalEnabled||f.gradientEnabled||f.crtEnabled),h=this.sceneMaterials.get(e),m=this.renderTargets.get(e);if(!d||!h||!m){t.setRenderTarget(null),t.render(e,n);return}(m.width!==r||m.height!==a)&&m.setSize(r,a),h.uniforms.time.value=s,this.updateEffectsUniforms(h.uniforms,e.userData.element,r,a,s,o),t.setRenderTarget(m),t.render(e,n),h.uniforms.tDiffuse.value=m.texture,this.fullscreenQuad.material=h,t.setRenderTarget(null),t.render(this.effectScene,n)}dispose(){this.renderTargets.forEach(e=>e.dispose()),this.sceneMaterials.forEach(e=>{e.uniforms&&Object.values(e.uniforms).forEach(t=>{t.value&&t.value.dispose&&t.value.dispose()}),e.dispose()}),this.effectMaterials.forEach(e=>{e.uniforms&&Object.values(e.uniforms).forEach(t=>{t.value&&t.value.dispose&&t.value.dispose()}),e.dispose()}),this.fullscreenQuad&&(this.fullscreenQuad.geometry&&this.fullscreenQuad.geometry.dispose(),this.fullscreenQuad.material&&this.fullscreenQuad.material.dispose(),this.fullscreenQuad=null),this.renderTargets.clear(),this.sceneMaterials.clear(),this.effectMaterials.clear(),this.sceneElements.clear()}}var Jo=`precision mediump float;

varying vec2 vUv;
uniform vec3 color;

vec4 getInputColor(vec2 uv) {
    return vec4(color, 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,Qo=`precision mediump float;

varying vec2 vUv;
uniform float time;
uniform float uSeed;
uniform float uAspect;
uniform float uOpacity;

const float hashMultiplier = 43758.5453123;

const float actStainScale = 250.0;
const float actStainContrast = 2.0;
const float actStainSpeed = 0.1;
const float actStainOpacity = 0.5;

vec2 adjustedUv;

float hashSingle(float n) {
    return fract(sin(n) * hashMultiplier);
}

float fastNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float y57 = i.y * 57.0;
    float base = i.x + y57;

    float a = hashSingle(base);
    float b = hashSingle(base + 1.0);
    float c = hashSingle(base + 57.0);
    float d = hashSingle(base + 58.0);

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void precompute(vec2 uv) {
    adjustedUv = (uv * 2.0 - 1.0);
    adjustedUv.x *= uAspect;
}

float actStainNoise() {
    vec2 p = adjustedUv * actStainScale + time * actStainSpeed * vec2(1.0, 0.7) + uSeed;
    float n = fastNoise(p) * 0.5 + fastNoise(p * 2.0) * 0.25;
    return pow(n, actStainContrast) * actStainOpacity;
}

vec4 getInputColor(vec2 uv) {
    precompute(uv);

    float stains = actStainNoise();

    return vec4(vec3(stains * uOpacity), 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,cp=`precision mediump float;

varying vec2 vUv;
uniform float time;
uniform float uAspect;
uniform float uScale;
uniform float uSeed;

#define PI 3.14159265359
#define EXP 2.71828182846

float w1 = 3.0;
float w2 = 1.0;
float w3 = 20.0;
float A = 1.0;

float horizontal(in vec2 xy, float t) {
    float v = cos(w1 * xy.x + A * t);
    return v;
}

float diagonal(in vec2 xy, float t) {
    float v = cos(w2 * (xy.x * cos(t) + 5.0 * xy.y * sin(t)) + A * t);
    return v;
}

float radial(in vec2 xy, float t) {
    float x = 0.3 * xy.x - 0.5 + cos(t + uSeed * 0.1);
    float y = 0.3 * xy.y - 0.5 + sin(t * 0.5 + uSeed * 0.1);
    float v = sin(w3 * sqrt(x * x + y * y + 1.0) + A * t);
    return v;
}

float map(float a, float b, float c, float d, float x) {
    return ((x - a) * (d - c) / (b - a)) + c;
}

vec4 getInputColor(vec2 uv) {
    vec2 xy = uv;
    xy.x *= uAspect;

    vec2 center = vec2(uAspect * 0.5, 0.5);
    xy = (xy - center) * uScale + center;

    float t = time * 0.12;

    float v = horizontal(xy, t);
    v += diagonal(xy, t);
    v += radial(xy, t);
    v /= 3.0;

    float gray = map(-1.0, 1.0, 0.0, 1.0, sin(PI * v));

    gray = clamp(gray, 0.0, 1.0);

    return vec4(vec3(gray), 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,up=`precision highp float;

varying vec2 vUv;

uniform float uBarsLerpBottom;
uniform float uBarsLerpTop;
uniform float uColorLerp;
uniform float uSeed;
uniform float nBars;
uniform vec3 uBaseColor;
uniform vec3 uTopColor;
uniform vec3 uBgColor;

float hash(float n) {
    return fract(sin(n) * 43758.5453123);
}

void main() {
    vec2 uv = vUv;

    float barWidth = 1.0 / nBars;
    float barIndex = floor(uv.x / barWidth);

    
    float initialHeightBottom = -0.5 * hash(barIndex + uSeed * 100.0);
    float heightBottom = mix(initialHeightBottom, 1.0, uBarsLerpBottom);

    
    float initialHeightTop = -0.5 * hash(barIndex + uSeed * 100.0 + 1000.0);
    float heightTop = mix(initialHeightTop, 1.0, uBarsLerpTop);

    
    vec3 interpolatedTopColor = mix(uTopColor, uBaseColor, uColorLerp);

    
    float barProgressBottom = clamp(uv.y / heightBottom, 0.0, 1.0);
    vec3 barColorBottom = mix(uBaseColor, interpolatedTopColor, barProgressBottom);
    float alphaBottom = (1.0 - barProgressBottom) * step(uv.y, heightBottom);

    
    float distanceFromTop = 1.0 - uv.y;
    float barProgressTop = clamp(distanceFromTop / heightTop, 0.0, 1.0);
    vec3 barColorTop = mix(uBaseColor, interpolatedTopColor, barProgressTop);
    float alphaTop = (1.0 - barProgressTop) * step(distanceFromTop, heightTop);

    
    float totalAlpha = clamp(alphaBottom + alphaTop, 0.0, 1.0);

    
    vec3 combinedBarColor = mix(barColorBottom, barColorTop, alphaTop / max(totalAlpha, 0.001));

    
    vec3 finalColor = mix(uBgColor, combinedBarColor, totalAlpha);

    gl_FragColor = vec4(finalColor, 1.0);
}`,fp=`precision highp float;

varying vec2 vUv;

uniform float uCols;
uniform float uRows;
uniform float uBarGap;
uniform float uWidthLerpBottom;
uniform float uWidthLerpTop;
uniform float uWaveFrequencyBottom;
uniform float uWaveHeightBottom;
uniform float uWaveFrequencyTop;
uniform float uWaveHeightTop;
uniform float uWidthSpeed;
uniform vec3 uBarColor;
uniform vec3 uBgColor;

void main() {
    vec2 uv = vUv;

    float colUnit = 1.0 / uCols;
    float colIndex = floor(uv.x / colUnit);
    float colLocalX = fract(uv.x / colUnit) - 0.5;
    float colT = (colIndex + 0.5) / uCols;

    float rowUnit = 1.0 / uRows;
    float rowIndex = floor(uv.y / rowUnit);
    float rowLocalY = fract(uv.y / rowUnit) - 0.5;
    float rowT = (rowIndex + 0.5) / uRows;

    
    
    
    
    float thresholdBottom = rowT + (0.5 + 0.5 * sin(colT * uWaveFrequencyBottom)) * uWaveHeightBottom;
    float widthBottom = clamp((uWidthLerpBottom - thresholdBottom) * uWidthSpeed, 0.0, 1.0);

    
    
    float rowTFromTop = 1.0 - rowT;
    float thresholdTop = rowTFromTop + (0.5 + 0.5 * sin(colT * uWaveFrequencyTop)) * uWaveHeightTop;
    float widthTop = clamp((uWidthLerpTop - thresholdTop) * uWidthSpeed, 0.0, 1.0);

    float wave = max(widthBottom, widthTop);

    float halfWidth = wave * (1.0 - uBarGap) * 0.5;
    float halfHeight = (1.0 - uBarGap) * 0.5;

    float edgeX = colUnit * 0.15;
    float edgeY = rowUnit * 0.15;
    float distX = abs(colLocalX) - halfWidth;
    float distY = abs(rowLocalY) - halfHeight;
    float shape = (1.0 - smoothstep(0.0, edgeX, distX)) * (1.0 - smoothstep(0.0, edgeY, distY)) * wave;

    vec3 finalColor = mix(uBgColor, uBarColor, shape);

    gl_FragColor = vec4(finalColor, 1.0);
}`,es=`precision mediump float;

varying vec2 vUv;

uniform float time;
uniform float uAspect;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform vec3 wallColor;
uniform vec3 lineColor;

const float speed = 0.05;
const float rectCount = 10.0;
const float maxRectSize = 0.52;
const float rectThickness = 0.0015;
const float rayThickness = 0.0008;

const float centralRectSize = 0.02;
const float centralRectOutline = 0.0008;

vec2 getAspectUv(vec2 uv, float aspect) {
    return (uv - 0.5) * vec2(aspect, 1.0);
}

float rectOutline(vec2 p, float size, float thickness, float aspect) {
    vec2 d = abs(p) - vec2(size * aspect, size);
    float edgeDist = max(d.x, d.y);
    return step(abs(edgeDist), thickness) * step(edgeDist, 0.0);
}

float multiRays(vec2 p, float thickness, float aspect) {
    p = abs(p);

    float res = step(p.y, thickness);
    res = max(res, step(p.x, thickness));
    
    vec2 vCorner = normalize(vec2(aspect, 1.0));
    vec2 nCorner = vec2(vCorner.y, -vCorner.x);
    res = max(res, step(abs(dot(p, nCorner)), thickness));
    
    vec2 vSide = normalize(vec2(aspect, 0.5));
    vec2 nSide = vec2(vSide.y, -vSide.x);
    res = max(res, step(abs(dot(p, nSide)), thickness));
    
    vec2 vTop = normalize(vec2(aspect * 0.5, 1.0));
    vec2 nTop = vec2(vTop.y, -vTop.x);
    res = max(res, step(abs(dot(p, nTop)), thickness));

    return res;
}

void main() {
    float t = time * speed;
    vec2 centerOffset = uMouse * uMouseInfluence * 0.5;
    vec2 baseUv = getAspectUv(vUv + centerOffset, uAspect);

    vec3 col = wallColor;

    float outlineIntensity = 0.0;
    float invRectCount = 1.0 / rectCount;

    for(float i = rectCount - 1.0; i >= 0.0; i--) {
        float idx = i * invRectCount;
        float progress = fract(idx + t);

        if(progress < 0.2)
            continue;

        float p2 = progress * progress;
        float size = p2 * p2 * maxRectSize;

        outlineIntensity = max(outlineIntensity, rectOutline(baseUv, size, rectThickness, uAspect));

        if(outlineIntensity > 0.5)
            break;
    }

    col = mix(col, lineColor, outlineIntensity);

    float rays = multiRays(baseUv, rayThickness, uAspect);
    col = mix(col, lineColor, rays);

    vec2 d = abs(baseUv) - vec2(centralRectSize * uAspect, centralRectSize);
    float centralDist = max(d.x, d.y);
    float centralFill = step(centralDist, 0.0);
    float centralOutline = step(abs(centralDist), centralRectOutline);

    col = mix(col, wallColor, centralFill);
    col = mix(col, lineColor, centralOutline);

    gl_FragColor = vec4(col, 1.0);
}`,dp=`precision mediump float;

varying vec2 vUv;

uniform float time;
uniform float uAspect;
const float uZoom = 0.5;
uniform float uTriggerTime;
const float uVelocity = 0.5;

#define PI 3.14159265359

vec2 rotate2D(vec2 _st, float _angle) {
    _st = mat2(cos(_angle), -sin(_angle),
               sin(_angle), cos(_angle)) * _st;
    return _st;
}

vec4 getInputColor(vec2 uv) {
    
    vec2 p = (2.0 * uv - 1.0) * vec2(uAspect, 1.0);
    p *= uZoom;
    p.x -= 0.35;
    p.y -= 0.25;

    
    float intensity = 0.0;

    float r = length(p);
    float w = 0.3;

    p = rotate2D(p, (r * PI * 6.0 - time * 2.0 * uVelocity));

    
    float spiralShape = smoothstep(-w, 0.0, p.x) * smoothstep(w, 0.0, p.x);
    float brightness = abs(1.0 / (sin(pow(r, 2.0) * 2.0 - time * 1.3 * uVelocity) * 6.0)) * 0.4;

    
    float baseBrightness = 0.15;  
    float pattern = spiralShape * (baseBrightness + brightness * 2.5);

    intensity = pattern;

    
    vec3 color = vec3(intensity);

    return vec4(color, 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,hp=`precision mediump float;

varying vec2 vUv;

uniform float time;
uniform float uAspect;
uniform float uZoom;
uniform float uTriggerTime;
const float uVelocity = 0.7;

#define PI 3.14159265359

vec2 rotate2D(vec2 _st, float _angle) {
    _st = mat2(cos(_angle), -sin(_angle),
               sin(_angle), cos(_angle)) * _st;
    return _st;
}

vec4 getInputColor(vec2 uv) {
    
    vec2 p = (2.0 * uv - 1.0) * vec2(uAspect, 1.0);
    p *= uZoom;
    p.x -= 0.1;
    p.y -= 0.15;

    
    float intensity = 0.0;

    float r = length(p);
    float w = 0.3;

    
    float pulseTime = max(0.0, time - uTriggerTime);
    float pulseDuration = 2.0; 
    float pulsePhase = clamp(pulseTime / pulseDuration, 0.0, 1.0);

    
    float pulseWave = sin(pulsePhase * PI);

    p = rotate2D(p, (r * PI * 6.0 - time * 2.0 * uVelocity));

    
    float spiralShape = smoothstep(-w, 0.0, p.x) * smoothstep(w, 0.0, p.x);
    float brightness = abs(1.0 / (sin(pow(r, 2.0) * 2.0 - pulseTime * 1.3 * uVelocity) * 6.0)) * 0.4 * pulseWave;

    
    float baseBrightness = 0.15;  
    float pattern = spiralShape * (baseBrightness + brightness * 2.5);

    intensity = pattern;

    
    vec3 color = vec3(intensity);

    return vec4(color, 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,pp=`precision lowp float;

varying vec2 vUv;
uniform float time;
uniform float uSeed;
uniform float uAspect;

const float timeScale = 0.05;

const float actBlinkInterval = 3.0;
const float actBlobSizeMin = 0.08;
const float actBlobSizeMax = 0.18;
const float actFadeInDuration = 0.2;
const float actFadeOutDuration = 0.7;
const float actVisibleDuration = 1.0;
const float actBlobTurbulence = 0.8;
const float actStainScale = 200.0;
const float actStainContrast = 2.0;
const float actStainSpeed = 0.1;
const float actStainOpacity = 0.3;
const float actInvBlinkInterval = 0.333333;
const float actTotalCycleDuration = 1.9;
const float actInvFadeIn = 5.0;
const float actInvFadeOut = 1.428571;
const float actFadeInPlusVisible = 1.2;

vec2 adjustedUv;
float scaledTime;

float hashSingle(float n) {
    n = fract(n * .1031);
    n *= n + 33.33;
    n *= n + n;
    return fract(n);
}

float fastSmoothstep(float edge0, float edge1, float x) {
    float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
}

float fastNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float y57 = i.y * 57.0;
    float base = i.x + y57;

    float a = hashSingle(base);
    float b = hashSingle(base + 1.0);
    float c = hashSingle(base + 57.0);
    float d = hashSingle(base + 58.0);

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void precompute(vec2 uv) {
    adjustedUv = (uv * 2.0 - 1.0);
    adjustedUv.x *= uAspect;
    scaledTime = time * timeScale;
}

float actFastTurbulence(vec2 p, float seed) {
    
    return abs(fastNoise(p + seed)) * 0.83 + abs(fastNoise(p * 2.0 + seed)) * 0.17; 
}

float actFastBlob(vec2 center, float size, float seed) {
    vec2 p = (adjustedUv - center) * (3.0 / size);
    float shape = actFastTurbulence(p, seed) * 0.7 + actFastTurbulence(p * 1.7 + 10.0, seed + 100.0) * 0.3;
    float dist = length(adjustedUv - center);
    float threshold = size * (0.8 + (shape - 0.5) * actBlobTurbulence);
    return fastSmoothstep(threshold + 0.1, threshold - 0.1, dist);
}

float actStainNoise() {
    vec2 p = adjustedUv * actStainScale + time * actStainSpeed * vec2(1.0, 0.7) + uSeed;
    
    float n = fastNoise(p);
    return pow(n, actStainContrast) * actStainOpacity;
}

float actVisibility(float phase) {
    if(phase >= actTotalCycleDuration)
        return 0.0;
    if(phase < actFadeInDuration)
        return fastSmoothstep(0.0, 1.0, phase * actInvFadeIn);
    if(phase < actFadeInPlusVisible)
        return 1.0;
    return 1.0 - fastSmoothstep(0.0, 1.0, (phase - actFadeInPlusVisible) * actInvFadeOut);
}

vec2 actBlobPosition(float cycle, float blobIndex) {
    vec2 seeds = vec2(cycle * 123.456 + blobIndex * 17.0, cycle * 789.012 + blobIndex * 23.0);
    vec2 randPos = vec2(hashSingle(seeds.x), hashSingle(seeds.y));

    float angleOffset = blobIndex * 2.094;
    float radius = 0.3 + hashSingle(cycle + blobIndex) * 0.4;
    float angle = hashSingle(cycle * 5.0) * 6.283 + angleOffset;

    vec2 basePos = randPos * 1.4 - 0.7;
    vec2 offset = vec2(cos(angle), sin(angle)) * radius;
    vec2 normalizedPos = basePos + offset;

    float aspectMargin = 0.65;
    vec2 clampMin = vec2(-aspectMargin * uAspect, -aspectMargin);
    vec2 clampMax = vec2(aspectMargin * uAspect, aspectMargin);

    normalizedPos.x *= uAspect;
    return clamp(normalizedPos, clampMin, clampMax);
}

float getActShader() {
    float stains = actStainNoise();
    float maxBlobs = 0.0;

    float aspectScale = sqrt(uAspect);

    for(int i = 0; i < 3; i++) {
        float t = time + float(i);
        float cycle = floor(t * actInvBlinkInterval);
        float phase = mod(t, actBlinkInterval);
        float vis = actVisibility(phase);

        if(vis > 0.01) {
            float baseSize = mix(actBlobSizeMin, actBlobSizeMax, hashSingle(cycle * (88.0 - float(i) * 11.0) + float(i + 1)));
            float size = baseSize * aspectScale;
            vec2 pos = actBlobPosition(cycle, float(i));
            float seed = hashSingle(cycle * (99.0 - float(i) * 11.0) + float(i + 1)) * 1000.0;
            maxBlobs = max(maxBlobs, actFastBlob(pos, size, seed) * vis);
        }
    }

    return max(stains, maxBlobs);
}

vec4 getInputColor(vec2 uv) {
    precompute(uv);
    float result = getActShader();
    return vec4(vec3(result), 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,mp=`precision lowp float;

varying vec2 vUv;
uniform float time;
uniform float uSeed;
uniform float uAspect;

const float timeScale = 0.05;

const float seeScale = 0.6;
const float seeAmplitude = 3.0;
const int seeOctaves = 1;
const float seeLacunarity = 0.5;
const float seeGain = 0.25;
const float seeRidgeSharpness = 0.0;
const float seeBias = 0.0;
const float seeTravelSpeed = 0.1;
const float seeTravelAmount = 0.1;
const float seeDirectionChangeSpeed = 0.1;
const float seeDirectionChangeAmount = 0.75;
const float seePathComplexity = 0.25;

vec2 adjustedUv;
float scaledTime;

vec2 hash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
    p3 += dot(p3, p3.yzx+33.33);
    return fract((p3.xx+p3.yz)*p3.zy);
}

float perlin(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    vec2 a = hash2(i) * 2.0 - 1.0;
    vec2 b = hash2(i + vec2(1.0, 0.0)) * 2.0 - 1.0;
    vec2 c = hash2(i + vec2(0.0, 1.0)) * 2.0 - 1.0;
    vec2 d = hash2(i + vec2(1.0, 1.0)) * 2.0 - 1.0;

    return mix(mix(dot(a, f), dot(b, f - vec2(1.0, 0.0)), u.x), mix(dot(c, f - vec2(0.0, 1.0)), dot(d, f - vec2(1.0, 1.0)), u.x), u.y);
}

float ridgeNoise(vec2 p) {
    float n = abs(perlin(p));
    return pow(1.0 - n, seeRidgeSharpness + 1.0);
}

float fractalNoise(vec2 p) {
    
    float noise = (seeRidgeSharpness > 0.001) ? ridgeNoise(p) : perlin(p);
    return noise;
}

vec2 getComprehensiveTravelOffset(float t, float seed) {
    float speedTime = t * seeTravelSpeed;
    float directionTime = t * seeDirectionChangeSpeed;

    vec2 primaryPath = vec2(cos(speedTime + seed), sin(speedTime * 0.7 + seed + 1.0)) * seeTravelAmount;

    vec2 directionMod = vec2(cos(directionTime + seed + 10.0), sin(directionTime * 1.3 + seed + 11.0)) * seeDirectionChangeAmount;

    vec2 complexityMod = vec2(0.0);
    if(seePathComplexity > 0.001) {
        complexityMod = vec2(cos(directionTime * 2.1 + seed + 20.0) * 0.3, sin(directionTime * 1.7 + seed + 21.0) * 0.4) * seePathComplexity * seeDirectionChangeAmount;

        
        complexityMod += vec2(cos(directionTime * 0.8 + seed + 30.0) * 0.2, sin(directionTime * 1.1 + seed + 31.0) * 0.25) * seePathComplexity * seeDirectionChangeAmount;
    }

    
    return primaryPath + directionMod + complexityMod;
}

void precompute(vec2 uv) {
    adjustedUv = (uv * 2.0 - 1.0);
    adjustedUv.x *= uAspect;
    scaledTime = time * timeScale;
}

float getSeeShader() {
    vec2 p = adjustedUv * seeScale;

    
    vec2 travelOffset = getComprehensiveTravelOffset(time, uSeed);
    p += travelOffset;

    float noise = fractalNoise(p + uSeed);

    noise += seeBias;

    return noise * seeAmplitude;
}

vec4 getInputColor(vec2 uv) {
    precompute(uv);
    float result = getSeeShader();
    return vec4(vec3(result), 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,vp=`precision lowp float;

varying vec2 vUv;
uniform float time;
uniform float uSeed;
uniform float uAspect;
uniform float testBlobHOffset;

const float timeScale = 0.05;

const float testMinScale = 0.5;
const float testMaxScale = 3.5;
const float testPauseDuration = 2.5;
const float testCycleDuration = 7.0;
const float testAmplitude = 1.1;
const float testNoiseScale = 2.0;
const float testNoiseDetail1 = 0.5;
const float testNoiseDetail2 = 0.5;
const float testNoiseContrib1 = 0.6;
const float testNoiseContrib2 = 0.3;
const float testOrganicMax = 0.1;
const float testOrganicMin = 1.0;
const float testOrganicSpeed = 0.5;
const float testBlobSizeMin = 0.4;
const float testBlobSizeMax = 0.4;
const float testBlobTurbulence = 1.1;
const float testBlobFadeSpeed = 2.5;
const float testBlobWidthPercent = 0.18;

vec2 adjustedUv;
float scaledTime;

float hashSingle(float n) {
    n = fract(n * .1031);
    n *= n + 33.33;
    n *= n + n;
    return fract(n);
}

vec2 hash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
    p3 += dot(p3, p3.yzx+33.33);
    return fract((p3.xx+p3.yz)*p3.zy);
}

float fastSmoothstep(float edge0, float edge1, float x) {
    float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
}

float fastNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float y57 = i.y * 57.0;
    float base = i.x + y57;

    float a = hashSingle(base);
    float b = hashSingle(base + 1.0);
    float c = hashSingle(base + 57.0);
    float d = hashSingle(base + 58.0);

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float perlin(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    vec2 a = hash2(i) * 2.0 - 1.0;
    vec2 b = hash2(i + vec2(1.0, 0.0)) * 2.0 - 1.0;
    vec2 c = hash2(i + vec2(0.0, 1.0)) * 2.0 - 1.0;
    vec2 d = hash2(i + vec2(1.0, 1.0)) * 2.0 - 1.0;

    return mix(mix(dot(a, f), dot(b, f - vec2(1.0, 0.0)), u.x), mix(dot(c, f - vec2(0.0, 1.0)), dot(d, f - vec2(1.0, 1.0)), u.x), u.y);
}

float cubicEaseInOut(float x) {
    return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(2.0 - 2.0 * x, 3.0) * 0.5;
}

void precompute(vec2 uv) {
    adjustedUv = (uv * 2.0 - 1.0);
    adjustedUv.x *= uAspect;
    scaledTime = time * timeScale;
}

float testZoomProgress(float t) {
    float fullDuration = testCycleDuration + 5.0;
    float timeInCycle = mod(t, fullDuration);
    float phaseDuration = testCycleDuration * 0.5;

    if(timeInCycle < testPauseDuration)
        return 0.0;

    timeInCycle -= testPauseDuration;
    if(timeInCycle < phaseDuration)
        return timeInCycle / phaseDuration;

    timeInCycle -= phaseDuration;
    if(timeInCycle < testPauseDuration)
        return 1.0;

    return 1.0 - (timeInCycle - testPauseDuration) / phaseDuration;
}

vec2 testGetOffsetForCycle(float cycleIndex, float seed) {
    return (hash2(vec2(cycleIndex, seed)) - 0.5) * 10.0;
}

vec2 testGetSmoothOffset(float time, float seed) {
    float fullDuration = testCycleDuration + 5.0;
    float cycleTime = mod(time, fullDuration);
    float cycleIndex = floor(time / fullDuration);

    vec2 currentOffset = testGetOffsetForCycle(cycleIndex, seed);
    vec2 nextOffset = testGetOffsetForCycle(cycleIndex + 1.0, seed);

    float transitionStart = testCycleDuration * 0.5 + testPauseDuration;
    float blend = smoothstep(transitionStart, transitionStart + testPauseDuration, cycleTime);

    return mix(currentOffset, nextOffset, blend);
}

float testTurbulence(vec2 p, float seed) {
    
    float sum = abs(perlin(p + seed));
    sum += abs(perlin(p * 2.0 + seed + 123.456)) * 0.5;
    return sum * 0.666; 
}

float testOrganicBlob(vec2 center, float size, float seed, float visibility) {
    vec2 offsetCenter = center + vec2(testBlobHOffset * uAspect, 0.0);

    float windowWidth = 2.0 * uAspect;
    float scaledSize = windowWidth * testBlobWidthPercent;

    vec2 p = (adjustedUv - offsetCenter) * (3.0 / scaledSize);
    float t1 = testTurbulence(p, seed);
    float t2 = testTurbulence(p * 1.7 + 10.0, seed + 100.0);
    float shape = t1 * 0.7 + t2 * 0.3;
    float dist = length(adjustedUv - offsetCenter);
    float threshold = scaledSize * (0.8 + (shape - 0.5) * testBlobTurbulence);
    return fastSmoothstep(threshold + 0.1, threshold - 0.1, dist) * visibility;
}

float getTestShader() {
    float progress = cubicEaseInOut(testZoomProgress(time));
    float currentScale = mix(testMinScale, testMaxScale, progress);
    float organicAmount = mix(testOrganicMax, testOrganicMin, progress);

    vec2 cycleOffset = testGetSmoothOffset(time, uSeed);

    float baseTime = time * testOrganicSpeed;
    
    vec2 dynamicOffset = vec2(fastNoise(vec2(baseTime * 1.2, uSeed + 100.0)), fastNoise(vec2(baseTime * 0.8, uSeed + 200.0))) * organicAmount;

    vec2 p = (adjustedUv + dynamicOffset) * currentScale + cycleOffset;

    vec2 noiseBase = p * testNoiseScale;
    
    float n = perlin(noiseBase * testNoiseDetail1) * testNoiseContrib1 +
        perlin(noiseBase * testNoiseDetail2) * testNoiseContrib2;

    float blobSize = mix(testBlobSizeMax, testBlobSizeMin, progress);
    float blobVisibility = (1.0 - fastSmoothstep(-0.2, 0.2, progress)) * testBlobFadeSpeed;

    float fullDuration = testCycleDuration + 5.0;
    float timeInCycle = mod(time, fullDuration);
    float cycleIndex = floor(time / fullDuration);

    float blobSeedIndex = cycleIndex;
    if(timeInCycle > testPauseDuration + testCycleDuration * 0.5 + testPauseDuration) {
        blobSeedIndex += 1.0;
    }

    float blobSeed = uSeed * 100.0 + blobSeedIndex * 123.456;

    float blob = testOrganicBlob(dynamicOffset, blobSize, blobSeed, blobVisibility);

    return max(n * testAmplitude, blob);
}

vec4 getInputColor(vec2 uv) {
    precompute(uv);
    float result = getTestShader();
    return vec4(vec3(result), 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,ts=`varying vec2 vUv;

uniform float uBarsLerp;
uniform float uPosLerp;
uniform float uColorLerp;
uniform float uSeed;
uniform float uWaveFrequency;
uniform float uWaveAmplitude;
uniform float uWavePhase;
uniform float nBars;
uniform float uBarGap;
uniform float uXMargin;
uniform vec3 uBaseColor;
uniform vec3 uMidColor;
uniform vec3 uEdgeColor;
uniform vec3 uBgColor;
uniform bool uRandomPosition;
uniform float uOffset;
uniform float uBrightness;

float hash(float n) {
    return fract(sin(n) * 43758.5453123);
}

void main() {
    vec2 uv = vUv;

    
    
    
    float horizontalOffset = uOffset * 0.5;
    float offsetX = uv.x - horizontalOffset;

    
    

    
    
    
    float contentWidth = 1.0 + abs(horizontalOffset); 
    float normalizedOffsetX = offsetX / contentWidth + 0.5; 

    
    float uvX = (normalizedOffsetX - uXMargin) / (1.0 - 2.0 * uXMargin);

    
    
    
    
    float totalGaps = (nBars - 1.0) * uBarGap;
    float barWidth = 1.0 / (nBars + totalGaps);
    float gapWidth = barWidth * uBarGap;

    
    float unitWidth = barWidth + gapWidth;

    
    
    float extendedBars = nBars * contentWidth; 
    float extendedTotalGaps = (extendedBars - 1.0) * uBarGap;
    float extendedBarWidth = 1.0 / (extendedBars + extendedTotalGaps);
    float extendedGapWidth = extendedBarWidth * uBarGap;
    float extendedUnitWidth = extendedBarWidth + extendedGapWidth;

    
    float barIndex = floor(uvX / extendedUnitWidth);

    
    float posInUnit = uvX - barIndex * extendedUnitWidth;

    
    
    
    float inBar = step(posInUnit, extendedBarWidth);

    
    
    float patternBarIndex = mod(barIndex, nBars); 

    
    
    
    float barHeight = uBarsLerp * 0.5;

    
    
    float originalCenterY = 0.5;

    
    float finalCenterY;
    if(uRandomPosition) {
        
        
        float randomY = hash(patternBarIndex + uSeed * 200.0);
        finalCenterY = randomY;
    } else {
        
        
        
        
        
        
        float normalizedPos = barIndex / (nBars - 1.0);
        
        float waveOffset = sin(normalizedPos * 3.14159265359 * uWaveFrequency + uWavePhase) * uWaveAmplitude;
        finalCenterY = 0.5 + waveOffset;
    }

    
    float centerY = mix(originalCenterY, finalCenterY, uPosLerp);
    float halfHeight = barHeight;

    
    float barStart = centerY - halfHeight;
    float barEnd = centerY + halfHeight;

    
    float inBarVertical = step(barStart, uv.y) * step(uv.y, barEnd);

    
    float distFromCenter = abs(uv.y - centerY);

    
    float barProgress = clamp(distFromCenter / halfHeight, 0.0, 1.0);

    
    
    
    
    vec3 barColor;
    if(barProgress < 0.5) {
        
        float t = barProgress * 2.0; 
        barColor = mix(uBaseColor, uMidColor, t);
    } else {
        
        float t = (barProgress - 0.5) * 2.0; 
        barColor = mix(uMidColor, uEdgeColor, t);
    }

    
    barColor = mix(barColor, uBaseColor, uColorLerp);

    
    float alpha = (1.0 - barProgress) * inBarVertical;

    
    
    alpha *= inBar * step(0.0, uv.x) * step(uv.x, 1.0);
    alpha *= uBrightness;

    
    vec3 finalColor = mix(uBgColor, barColor, alpha);

    gl_FragColor = vec4(finalColor, 1.0);
}`,gp=`precision mediump float;

varying vec2 vUv;
uniform float time;
uniform float uAspect;
uniform vec3 uBgColor;
uniform vec3 uLineColor;
uniform float uScanPos;       
uniform float uScanHeight;    
uniform float uScanWidth;     
uniform float uScanBlur;      
uniform float uNoiseSize;     
uniform float uBgNoiseSize;   
uniform float uNoiseSpeed;    
uniform float uNoiseOpacity;  
uniform float uBgNoiseOpacity; 
uniform float uScanOpacity;    
uniform bool uPulse;           

const float PULSE_SPEED = 2.0;  
const float PULSE_MIN = 0.5;    

const float HEIGHT_MOD_INFLUENCE = 0.05; 
const float HEIGHT_MOD_SPEED = 3.0;      

const float OPACITY_MOD_INFLUENCE = 0.07; 
const float OPACITY_MOD_SPEED = 15.0;      

float hash(float n) {
    return fract(sin(n) * 43758.5453123);
}

float noise(vec2 p) {
    float t = mod(floor(time * uNoiseSpeed), 97.0);
    vec2 q = floor(p * uNoiseSize) + t * vec2(73.9, 119.3);
    return hash(dot(q, vec2(127.1, 311.7)));
}

float bgNoise(vec2 p) {
    float sizeSeed = mod(floor(uBgNoiseSize), 97.0);
    float t = mod(floor(time * uNoiseSpeed) + sizeSeed * 13.0, 97.0);
    vec2 q = round(p * uBgNoiseSize) + t * vec2(73.9, 119.3);
    return hash(dot(q, vec2(127.1, 311.7)));
}

void main() {
    vec2 uv = vUv;

    float flippedY = 1.0 - uv.y; 

    
    float heightMod = 1.0 + HEIGHT_MOD_INFLUENCE * sin(time * HEIGHT_MOD_SPEED) * sin(time * HEIGHT_MOD_SPEED * 0.41 + 1.4);
    float halfH = uScanHeight * heightMod * 0.5;
    float distY = abs(flippedY - uScanPos);
    float blurH = max(uScanBlur * halfH, 0.0001);
    float scanY = 1.0 - smoothstep(halfH - blurH, halfH, distY);

    
    float halfW = uScanWidth * 0.5;
    float distX = abs(uv.x - 0.5);
    float blurW = max(uScanBlur * halfW, 0.0001);
    float scanX = 1.0 - smoothstep(halfW - blurW, halfW, distX);

    float scanLine = scanY * scanX;

    float opacityNoise = hash(mod(floor(time * OPACITY_MOD_SPEED), 997.0) * 0.1731);
    float opacityMod = 1.0 + OPACITY_MOD_INFLUENCE * (opacityNoise * 2.0 - 1.0);
    float pulse = uPulse ? PULSE_MIN + (1.0 - PULSE_MIN) * abs(sin(time * PULSE_SPEED)) : opacityMod;

    vec3 color = uBgColor;

    if (scanLine > 0.001) {
        color += uScanOpacity * scanLine * mix(0.5, noise(uv), uNoiseOpacity) * uLineColor * pulse;
    }

    if (uBgNoiseOpacity > 0.001) {
        color += uScanOpacity * uBgNoiseOpacity * (bgNoise(uv) - 0.5) * uBgColor;
    }

    gl_FragColor = vec4(color, 1.0);
}`,_p=`precision mediump float;

uniform float time;
uniform float uAspect;
uniform vec2 uMouse;

uniform sampler2D uImageTexture;
uniform float uImageAspect;

varying vec2 vUv;

vec3 sampleImage(vec2 uv) {
    return texture2D(uImageTexture, uv).rgb;
}

vec4 getInputColor(vec2 uv) {
    
    float scale;
    if (uImageAspect > uAspect) {
        scale = uAspect / uImageAspect;
        uv.x = uv.x * scale + (1.0 - scale) * 0.5;
    } else {
        scale = uImageAspect / uAspect;
        uv.y = uv.y * scale + (1.0 - scale) * 0.5;
    }

    vec3 color;

    color = sampleImage(uv);

    
    
    if (length(color) < 0.01) {
        float grid = step(0.95, max(
            sin(uv.x * 40.0 * uAspect),
            sin(uv.y * 40.0)
        ));
        color = vec3(0.1 + grid * 0.1);
    }

    return vec4(color, 1.0);
}

void main() {
    gl_FragColor = getInputColor(vUv);
}`,xp=`precision mediump float;

uniform float time;
uniform float uAspect;
uniform vec2 uMouse;

uniform sampler2D uTexturePrev;
uniform sampler2D uTextureNext;
uniform float uPrevAspect;
uniform float uNextAspect;

uniform float uProgress;
uniform float uCols;

varying vec2 vUv;

vec2 coverUv(vec2 uv, float imageAspect) {
    float scale;
    if(imageAspect > uAspect) {
        scale = uAspect / imageAspect;
        uv.x = uv.x * scale + (1.0 - scale) * 0.5;
    } else {
        scale = imageAspect / uAspect;
        uv.y = uv.y * scale + (1.0 - scale) * 0.5;
    }
    return uv;
}

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec4 getInputColor(vec2 vUv) {
    vec2 gridSize = vec2(uCols, floor(uCols / uAspect));
    vec2 cell = floor(vUv * gridSize);

    
    
    
    float curveStrength = (1.0 - uProgress) * (1.0 - uProgress);
    float curveOffset = abs(vUv.y - 0.5) * abs(vUv.y - 0.5) * 4.0 * curveStrength;

    
    
    
    float jitter = 0.2;
    float cellRandom = hash(cell);
    float baseProgress = (cell.x + 1.0) / gridSize.x * (1.0 - jitter);
    float cellProgress = min(baseProgress + cellRandom * jitter + curveOffset, 0.999);
    float revealed = step(cellProgress, uProgress);

    vec2 prevUv = coverUv(vUv, uPrevAspect);
    vec2 nextUv = coverUv(vUv, uNextAspect);

    vec3 prevColor = texture2D(uTexturePrev, prevUv).rgb;
    vec3 nextColor = texture2D(uTextureNext, nextUv).rgb;

    vec3 color = mix(prevColor, nextColor, revealed);

    return vec4(color, 1.0);
}

void main() {
    vec4 color = getInputColor(vUv);

    
    
    if(color.r < 0.003 && color.g < 0.003 && color.b < 0.003)
        discard;

    gl_FragColor = color;
}`;const Sp={hidden:""},ns=.02,Mp=1e3/30,Ep=250,is=1.5,rs=.3,yp=30*.4,as=.5,bi=.2,Ap={__name:"CrtCanvasEngine",props:{wrapper:{type:Object,default:null}},setup(i){const t=Ks(i,"wrapper"),n=Gs(),r=ks("pageContext"),a=Ws(),s=Vs();let o,l,c,f,d=[],h={},m=new Map,g=null,S=Date.now(),p=0,u={x:0,y:0},C={x:0,y:0},b=!1;const E=new Pe;let B=[],R=!1,w=0,H=0,M=0,x=0,P=0,ee=!0,N=null,$=null,re=null,j=null,le=!0,X=[],he=[],_e=!1,Ee=null,Be=!1,$e=!1,J=null;const fe=new rp,Te=new Map;Xs.create("featuredCardsReveal","M0,0 C0.6,0 0,1 1,1 ");function me(T,O){const F=Te.get(T);if(F){O(F.texture,F.aspect);return}fe.load(T,A=>{A.minFilter=gt,A.magFilter=gt,A.wrapS=kt,A.wrapT=kt;const oe=A.image.width/A.image.height;Te.set(T,{texture:A,aspect:oe}),O(A,oe)})}let we=0,Fe=0,ke=0,tt=0;function Ae(T){return h[T]||[]}function je(T){return d.find(O=>O.userData.element.id===T)}function U(){if(a.touch){if(!d)return;d.forEach(Ue=>{Ue.effects.uniforms.mouseFollowerEnabled&&(Ue.effects.uniforms.mouseFollowerEnabled.value=!1)}),Ae("test").forEach(Ue=>{Ue.input.uniforms.testBlobHOffset&&(Ue.input.uniforms.testBlobHOffset.value=0)}),[...Ae("footer"),...Ae("error")].forEach(Ue=>{Ue.input.uniforms.uMouseInfluence&&(Ue.input.uniforms.uMouseInfluence.value=0)})}else Ae("test").forEach(Ue=>{Ue.input.uniforms.testBlobHOffset&&(Ue.input.uniforms.testBlobHOffset.value=.25)}),[...Ae("footer"),...Ae("error")].forEach(Ue=>{Ue.input.uniforms.uMouseInfluence&&(Ue.input.uniforms.uMouseInfluence.value=.05)});const T=(se,be)=>{se&&(a.width<Jt.xxsmall?se.value=be.xxsmall:a.width<Jt.xsmall?se.value=be.xsmall:a.width<Jt.small?se.value=be.small:a.width<Jt.medium?se.value=be.medium:se.value=be.desktop)},O={xxsmall:36,xsmall:36,small:32,medium:24,desktop:16};["see","test","act"].forEach(se=>{Ae(se).forEach(be=>{T(be.effects.uniforms.mosaicRes,O)})});const F={xxsmall:8,xsmall:12,small:16,medium:20,desktop:24},A=(se,be)=>{T(se.input.uniforms.nBars,F)};Ae("preFooter").forEach(se=>A(se));const oe={xxsmall:36,xsmall:36,small:36,medium:20,desktop:20};Ae("featuredCards").forEach(se=>T(se.input.uniforms.uCols,oe)),Mt()}function Mt(){const T=(oe,se)=>{oe&&(a.width<Jt.xxsmall?oe.value=se.xxsmall:a.width<Jt.xsmall?oe.value=se.xsmall:a.width<Jt.small?oe.value=se.small:a.width<Jt.medium?oe.value=se.medium:oe.value=se.desktop)},O={xxsmall:24,xsmall:24,small:32,medium:48,desktop:64},F={solutionCta:{xxsmall:-1.5,xsmall:-1.5,small:3.5,medium:3.5,desktop:3.5},useCaseCta:{xxsmall:-2,xsmall:-2,small:-5,medium:-5,desktop:-5}},A={solutionCta:{xxsmall:12,xsmall:12,small:12,medium:12,desktop:16},useCaseCta:{xxsmall:4,xsmall:4,small:4,medium:4,desktop:4}};["solutionCta","useCaseCta"].forEach(oe=>{Ae(oe).forEach(se=>{T(se.input.uniforms.nBars,O),T(se.input.uniforms.uBarGap,A[oe]),T(se.input.uniforms.uWaveFrequency,F[oe])})})}function Ve(){Ee&&(cancelAnimationFrame(Ee),Ee=null)}function qe(){N&&(N.pause(),N.src="",N=null),$&&($.dispose(),$=null),Ve(),X.forEach(T=>T.bitmap.close()),X=[],_e=!1,he=[],re=null,j=null}function De(T){j.drawImage(T,0,0,re.width,re.height)}function nt(){if(!he.length)return;Ve(),J=null;let T=he.length-1,O=-1,F=0;const A=1e3/yp,oe=se=>{se-F>=A&&(De(he[T].bitmap),le=!0,T+=O,T>=he.length?(T=he.length-2,O=-1):T<0&&(T=1,O=1),F=se),Ee=requestAnimationFrame(oe)};Ee=requestAnimationFrame(oe)}function Le(){if(!N||!("requestVideoFrameCallback"in HTMLVideoElement.prototype))return;_e=!1,X=[];const T=N.videoWidth,O=N.videoHeight,F=Math.round(T*as),A=Math.round(O*as),oe=new OffscreenCanvas(T,O),se=oe.getContext("2d"),be=new OffscreenCanvas(F,A),Ue=be.getContext("2d");let ot=0;const Et=(dn,xt)=>{if(N){if(j.drawImage(N,0,0),le=!0,!_e){const Ft=N.duration;Number.isFinite(Ft)&&xt.mediaTime>=Ft-rs?(se.drawImage(N,0,0),X.push({bitmap:oe.transferToImageBitmap(),time:xt.mediaTime,loop:!0})):ot++%2===0&&(Ue.drawImage(N,0,0,F,A),X.push({bitmap:be.transferToImageBitmap(),time:xt.mediaTime,loop:!1}))}N.requestVideoFrameCallback(Et)}};N.requestVideoFrameCallback(Et)}function y(){if(!_e&&X.length){_e=!0;let T=X.findIndex(O=>O.loop);T<0&&(T=Math.max(0,X.length-Math.floor(rs*30))),he=X.slice(T)}nt()}function v(){const T=()=>{K()};B.push(n.on("CrtCanvas-kill",T));const O=()=>{d.length!==0&&(R=!0,w=p)};B.push(n.on("CrtCanvas-update",O));const F=({bottom:Z,top:Y,color:q})=>{if(d.length===0)return;Ae("preFooter").forEach(xe=>{xe.input.uniforms.uBarsLerpBottom&&(xe.input.uniforms.uBarsLerpBottom.value=Z),xe.input.uniforms.uBarsLerpTop&&(xe.input.uniforms.uBarsLerpTop.value=Y),xe.input.uniforms.uColorLerp&&(xe.input.uniforms.uColorLerp.value=q)})};B.push(n.on("CrtCanvas-preFooter",F));const A=({bottom:Z,top:Y,freqBottom:q,freqTop:ie})=>{if(d.length===0)return;Ae("preFooterBars2").forEach(de=>{de.input.uniforms.uWidthLerpBottom&&(de.input.uniforms.uWidthLerpBottom.value=Z),de.input.uniforms.uWidthLerpTop&&(de.input.uniforms.uWidthLerpTop.value=Y),q!==void 0&&de.input.uniforms.uWaveFrequencyBottom&&(de.input.uniforms.uWaveFrequencyBottom.value=q),ie!==void 0&&de.input.uniforms.uWaveFrequencyTop&&(de.input.uniforms.uWaveFrequencyTop.value=ie)})};B.push(n.on("CrtCanvas-preFooterBars2",A));const oe=({progress:Z})=>{d.length!==0&&Ae("useCaseCta").forEach(Y=>{Y.input.uniforms.uWavePhase&&(Y.input.uniforms.uWavePhase.value=Z*14-7)})};B.push(n.on("CrtCanvas-useCaseCta",oe));const se=({progress:Z,phase:Y})=>{d.length!==0&&Ae("solutionCta").forEach(q=>{Y===1?(q.input.uniforms.uRandomPosition&&(q.input.uniforms.uRandomPosition.value=!0),q.input.uniforms.uBarsLerp&&(q.input.uniforms.uBarsLerp.value=Z*Z/2),q.input.uniforms.uPosLerp&&(q.input.uniforms.uPosLerp.value=.9-Z*.9),q.input.uniforms.uBarGap&&(q.input.uniforms.uBarGap.value=20-Z*16),q.input.uniforms.uBrightness&&(q.input.uniforms.uBrightness.value=.25+Z*.75)):Y===2&&(q.input.uniforms.uRandomPosition&&(q.input.uniforms.uRandomPosition.value=!1),q.input.uniforms.uPosLerp&&(q.input.uniforms.uPosLerp.value=-Z/4),q.input.uniforms.uBarGap&&(q.input.uniforms.uBarGap.value=4+Z*12),q.input.uniforms.uBrightness&&(q.input.uniforms.uBrightness.value=1-Z))})};B.push(n.on("CrtCanvas-solutionCta",se));const be=Z=>{if(d.length===0)return;Ae("scan").forEach(q=>{q.input.uniforms.uScanPos&&(q.input.uniforms.uScanPos.value=.25+Z/2)})};B.push(n.on("CrtCanvas-scan",be));const Ue=Z=>{if(d.length===0)return;const Y=Ae("scan");if(!Y.length)return;const q=a.width<Jt.small;Z===1?Y.forEach(ie=>{Oe.to(ie.input.uniforms.uScanWidth,{value:q?1:.7,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanHeight,{value:.25,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanOpacity,{value:1,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uNoiseOpacity,{value:1,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uBgNoiseOpacity,{value:1,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uLineColor.value,{x:.9,y:0,z:0,duration:.7,ease:"power1.inOut"}),ie.input.uniforms.uPulse.value=!0,q&&(ie.input.uniforms.uBgNoiseSize.value=200)}):Z===2?Y.forEach(ie=>{Oe.to(ie.input.uniforms.uScanWidth,{value:q?1.2:.9,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanHeight,{value:.1,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanOpacity,{value:1,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uNoiseOpacity,{value:.25,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uBgNoiseOpacity,{value:0,duration:1.2,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uLineColor.value,{...te(200,255,217),duration:.7,ease:"power1.inOut"}),ie.input.uniforms.uPulse.value=!1}):Z===0?Y.forEach(ie=>{Oe.to(ie.input.uniforms.uScanWidth,{value:q?1.2:.9,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanHeight,{value:.1,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanOpacity,{value:1,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uNoiseOpacity,{value:.25,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uBgNoiseOpacity,{value:0,duration:.7,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uLineColor.value,{...te(200,255,217),duration:.7,ease:"power1.inOut"}),ie.input.uniforms.uPulse.value=!1}):Z===3&&Y.forEach(ie=>{Oe.to(ie.input.uniforms.uScanHeight,{value:0,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uScanOpacity,{value:0,duration:.4,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uNoiseOpacity,{value:0,duration:.8,ease:"power2.inOut"}),Oe.to(ie.input.uniforms.uBgNoiseOpacity,{value:0,duration:.5,ease:"power2.inOut"}),ie.input.uniforms.uPulse.value=!1})};B.push(n.on("CrtCanvas-issueStep",Ue));const ot=()=>{Ae("scan").forEach(Y=>{Oe.to(Y.input.uniforms.uScanHeight,{value:0,duration:.4,ease:"power2.inOut"}),Oe.to(Y.input.uniforms.uScanOpacity,{value:0,duration:.4,ease:"power2.inOut"}),Oe.to(Y.input.uniforms.uNoiseOpacity,{value:0,duration:.7,ease:"power2.inOut"}),Oe.to(Y.input.uniforms.uBgNoiseOpacity,{value:0,duration:.7,ease:"power2.inOut"}),Y.input.uniforms.uPulse.value=!1})};B.push(n.on("CrtCanvas-issueLeaveUp",ot));const Et=Z=>{if(d.length===0)return;Ae("scan").forEach(q=>{q.input.uniforms.uBgNoiseSize&&(q.input.uniforms.uBgNoiseSize.value=450*(1-Z)+250*Z)})};B.push(n.on("CrtCanvas-issueNoiseSize",Et));const dn=Z=>{qe(),N=document.createElement("video"),Object.assign(N,{src:Z,crossOrigin:"anonymous",muted:!0,playsInline:!0,preload:"auto"}),N.addEventListener("loadedmetadata",()=>{const{videoWidth:Y,videoHeight:q}=N;re=document.createElement("canvas"),re.width=Y,re.height=q,j=re.getContext("2d"),$=new ep(re),$.minFilter=gt,$.magFilter=gt,$.wrapS=kt,$.wrapT=kt;const ie=Y/q;Ae("bitmap").forEach(de=>{de.input?.uniforms?.uImageTexture&&(de.input.uniforms.uImageTexture.value=$),de.input?.uniforms?.uImageAspect&&(de.input.uniforms.uImageAspect.value=ie)});const xe=()=>{N.pause(),j&&N&&j.drawImage(N,0,0),le=!0,Le(),n.emit("CrtCanvas-bitmapVideoReady")};N.readyState>=2?xe():N.addEventListener("loadeddata",xe,{once:!0}),N.play().catch(()=>{})},{once:!0})};B.push(n.on("CrtCanvas-setBitmapVideoTexture",dn));const xt=Z=>{const{id:Y,url:q}=Z;let ie=je(Y);ie||(Ce("featuredCards"),ie=je(Y)),ie&&me(q,(xe,de)=>{ie.input.uniforms.uTexturePrev.value=xe,ie.input.uniforms.uTextureNext.value=xe,ie.input.uniforms.uPrevAspect.value=de,ie.input.uniforms.uNextAspect.value=de,ie.input.uniforms.uProgress.value=1})};B.push(n.on("CrtCanvas-FeaturedCardsInit",xt));const Ft=({id:Z,url:Y,duration:q=.8})=>{const ie=je(Z);ie&&me(Y,(xe,de)=>{ie.input.uniforms.uTexturePrev.value=ie.input.uniforms.uTextureNext.value,ie.input.uniforms.uPrevAspect.value=ie.input.uniforms.uNextAspect.value,ie.input.uniforms.uTextureNext.value=xe,ie.input.uniforms.uNextAspect.value=de,Oe.killTweensOf(ie.input.uniforms.uProgress),Oe.fromTo(ie.input.uniforms.uProgress,{value:0},{value:1,duration:q,ease:"featuredCardsReveal"})})};B.push(n.on("CrtCanvas-FeaturedCardsReveal",Ft));const Kt=Z=>{let Y=Z;const q=()=>{if(Y<0){Ee=null,J=null,n.emit("CrtCanvas-bitmapRewindComplete");return}const ie=X[Math.floor(Y)];De(ie.bitmap),le=!0,Y-=ie.loop?is:is/2,J=Y,Ee=requestAnimationFrame(q)};Ee=requestAnimationFrame(q)},hn=()=>{X.length&&(N&&!N.paused&&N.pause(),Ve(),Kt(X.length-1))};B.push(n.on("CrtCanvas-bitmapRewind",hn));const $t=()=>{Ve(),J=null,N&&(N.addEventListener("ended",y,{once:!0}),N.play())};B.push(n.on("CrtCanvas-bitmapStartForward",$t));const Ii=Z=>{Z&&he.length&&!Ee?nt():Z||Ve()};B.push(n.on("CrtCanvas-bitmapSetLoop",Ii));const Hn=Z=>{Z?(Be=!!N&&!N.paused,Be&&N.pause(),$e=!!Ee,$e&&Ve()):(Be&&N&&N.play(),Be=!1,$e&&(J!==null?Kt(J):he.length&&nt()),$e=!1)};B.push(n.on("CrtCanvas-bitmapSetPaused",Hn));const Ni=Z=>{Ae("bitmap").forEach(Y=>{Y.effects?.uniforms?.mosaicBlend&&(Y.effects.uniforms.mosaicBlend.value=Z)})};B.push(n.on("CrtCanvas-bitmapMosaicBlend",Ni));const Fi=Z=>{Ae("bitmap").forEach(Y=>{const q=Y.effects?.uniforms;if(!q)return;[{u:q.color6,r:255,g:142,b:0},{u:q.color7,r:255,g:22,b:0}].forEach(({u:xe,r:de,g:Xe,b:rt})=>{xe&&(Z?Oe.to(xe.value,{x:de/255,y:Xe/255,z:rt/255,duration:7,ease:"power2.out"}):Oe.to(xe.value,{x:94/255,y:255/255,z:136/255,duration:.3,ease:"power2.out"}))})})};B.push(n.on("CrtCanvas-bitmapColorShift",Fi));const vr=Z=>{Ae("bitmap").forEach(Y=>{const q=Y.effects?.uniforms;q&&(Z?(q.backlight&&(Oe.killTweensOf(q.backlight),Oe.to(q.backlight,{value:.35,duration:.4,ease:"power2.out"})),q.uRadius&&(Oe.killTweensOf(q.uRadius),Oe.to(q.uRadius,{value:.1,duration:.4,ease:"power2.out"}))):(q.backlight&&(Oe.killTweensOf(q.backlight),Oe.to(q.backlight,{value:.55,duration:.5,ease:"power2.inOut"})),q.uRadius&&(Oe.killTweensOf(q.uRadius),Oe.to(q.uRadius,{value:.05,duration:.5,ease:"power2.inOut"}))))})};B.push(n.on("CrtCanvas-bitmapTagHover",vr));const gr=()=>{d.length!==0&&(ge("articleCard"),n.emit("CrtCanvas-update",0),R=!0,w=p)};B.push(n.on("CrtCanvas-resetArticleCard",gr));const _r=Z=>{if(d.length===0)return;const Y=je(Z);Y&&Y.input?.uniforms?.uOpacity&&Y.effects?.uniforms?.uMouseOpacity&&(Oe.to(Y.input.uniforms.uOpacity,{value:1,duration:.7,overwrite:!0}),Oe.to(Y.effects.uniforms.uMouseOpacity,{value:1,duration:.8,overwrite:!0}))};B.push(n.on("CrtCanvas-ArticleCardMouseEnter",_r));const _=Z=>{if(d.length===0)return;const Y=je(Z);Y&&Y.input?.uniforms?.uOpacity&&Y.effects?.uniforms?.uMouseOpacity&&(Oe.to(Y.input.uniforms.uOpacity,{value:0,duration:5,overwrite:!0}),Oe.to(Y.effects.uniforms.uMouseOpacity,{value:0,duration:.25,overwrite:!0}))};B.push(n.on("CrtCanvas-ArticleCardMouseLeave",_));const D=Z=>{if(d.length===0)return;const Y=je(Z);Y&&Y.effects?.uniforms?.uRadius&&Oe.to(Y.effects.uniforms.uRadius,{value:2.5,duration:2,overwrite:!0,ease:"expo.out"})};B.push(n.on("CrtCanvas-ArticleCardMouseClick",D));const G=Z=>{if(d.length===0)return;const Y=je(Z);Y&&(Y.input.uniforms.uTriggerTime.value=0,Y.input?.uniforms?.uZoom&&Oe.fromTo(Y.input.uniforms.uZoom,{value:.1},{value:.3,duration:5,ease:"expo.out",overwrite:!0}),Y.input?.uniforms?.uTriggerTime&&setTimeout(()=>{Y.input.uniforms.uTriggerTime.value=p},100))};B.push(n.on("CrtCanvas-SolutionCardMouseEnter",G));const k=(Z,Y)=>{if(Z.effects?.uniforms){const q=new et(Y.r/255,Y.g/255,Y.b/255),ie={h:0,s:0,l:0};q.getHSL(ie);const xe=(de,Xe)=>{Z.effects.uniforms[de]&&(Z.effects.uniforms[de].value=te(Xe.r*255,Xe.g*255,Xe.b*255))};xe("color1",q.clone().multiplyScalar(.1)),xe("color2",q.clone().multiplyScalar(.25)),xe("color3",q.clone().multiplyScalar(.4)),xe("color4",q.clone().multiplyScalar(.55)),xe("color5",q.clone().multiplyScalar(.7)),xe("color6",q.clone().multiplyScalar(.85)),xe("color7",q.clone().multiplyScalar(1))}},L=Z=>{if(d.length===0)return;const Y=d.find(q=>q.userData.element.dataset.shader==="spiral");Y&&k(Y,Z)};B.push(n.on("CrtCanvas-HeaderSetColors",L));const ue=(Z,Y)=>{if(d.length===0)return;const q=je(Z);q&&k(q,Y)};B.push(n.on("CrtCanvas-SolutionCardSetColors",ue))}function V(T){const O=T.userData.shaderType==="featuredCards"?["uTexturePrev","uTextureNext"]:[];T.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&(F.material.uniforms&&Object.entries(F.material.uniforms).forEach(([A,oe])=>{O.includes(A)||oe.value&&oe.value.dispose&&oe.value.dispose()}),F.material.dispose())}),T.clear()}function ne(T){const O=Ae(T);O.length!==0&&(O.forEach(F=>{const A=F.userData.element;A&&(m.delete(A),g&&g.unregisterScene(F,A)),V(F);const oe=d.indexOf(F);oe>-1&&d.splice(oe,1)}),h[T]=[])}function ae(T,O,F){const A=new zs;A.userData.element=T,A.userData.shaderType=O,A.userData.measureElement=Me(T),A.userData.isStickyMeasure=A.userData.measureElement!==T;const oe=ze(O,T),se=new Nt(F,oe);return A.add(se),d.push(A),m.set(T,A),h[O]||(h[O]=[]),h[O].push(A),A}function Q(T,O,F){const A=T.children[0];if(A.material.userData.isFused){g&&g.registerSceneElement(T.userData.element,O),T.input={uniforms:A.material.uniforms,mesh:A},T.effects=T.input;return}if(!g)return;const oe=T.userData.element;g.registerSceneElement(oe,O),g.createSceneRenderTarget(T),g.createSceneMaterial(T,O);const se=g.sceneMaterials.get(T);if(se){const be=new Nt(F,se);be.visible=!1,T.add(be),T.input={uniforms:A.material.uniforms,mesh:A},T.effects={uniforms:se.uniforms,mesh:be}}}function Ce(T){const O=document.querySelectorAll(`[data-shader="${T}"]`);O.length!==0&&(g&&!g.effectMaterials.has(T)&&g.initializeEffectsForShaderTypes([T]),O.forEach(F=>{if(m.has(F))return;const A=ae(F,T,f);Q(A,T,f)}),Ne())}function ge(T){ne(T),$a(()=>{Ce(T)})}function Me(T){let O=T?.parentElement;for(;O;){if(window.getComputedStyle(O).position==="sticky")return O;O=O.parentElement}return T}function Ze(T,O){if(!O)return null;const F=window.scrollY,A=window.scrollX,oe=O.getBoundingClientRect();return T.userData.cachedRect={pageTop:oe.top+F,pageLeft:oe.left+A,left:oe.left,top:oe.top,bottom:oe.bottom,right:oe.right,width:oe.width,height:oe.height},T.userData.isStickyMeasure&&ce(T,O,oe,F),oe}function ce(T,O,F,A){const oe=O.parentElement;if(!oe){T.userData.stickyBounds=null;return}const se=oe.getBoundingClientRect(),be=parseFloat(window.getComputedStyle(O).top)||0;T.userData.stickyBounds={containerPageTop:se.top+A,containerHeight:se.height,stickyTop:be,height:F.height}}function ye(T,O){const F=T.userData.stickyBounds,A=T.userData.cachedRect;if(!F||!A)return!1;const oe=O+F.stickyTop,se=F.containerPageTop,be=F.containerPageTop+F.containerHeight-F.height,Ue=Math.min(Math.max(oe,se),be),ot=Ue-O,Et=ot-A.top;return A.top=ot,A.bottom=ot+F.height,A.pageTop=Ue,Et!==0}function Ie(T,O){const F=T-H,A=O-M;F===0&&A===0||d.forEach(oe=>{if(oe.userData.isStickyMeasure){ye(oe,O)||Ze(oe,oe.userData.measureElement);return}const se=oe.userData.cachedRect;se&&(se.left-=F,se.right-=F,se.top-=A,se.bottom-=A)})}function Ne(T=!0){if(!t.value||!o)return;const O=window.scrollY,F=window.scrollX;ke=t.value.getBoundingClientRect().top+O+o.offsetTop,d.forEach(oe=>{const se=oe.userData.measureElement||oe.userData.element,be=Ze(oe,se);if(be&&T){const Ue=be.width||1,ot=be.height||1;oe.input?.uniforms?.uAspect&&(oe.input.uniforms.uAspect.value=Ue/ot)}}),H=F,M=O}function Se(){if(!o||!l)return;Fe=document.documentElement.clientWidth,we=window.innerHeight;const T=we*(1+bi*2);o.style.width=`${Fe}px`,o.style.height=`${T}px`,l.setSize(Fe,T,!1),Ne(),R=!0,w=p,tt=bi*we,d.forEach(O=>{if(O.userData.element){const A=O.userData.cachedRect;if(!A)return;const oe=A.width||1,se=A.height||1;O.input.uniforms.uAspect.value=oe/se,O.effects.uniforms.resolution.value.set(oe,se),O.input.uniforms.uResolution&&O.input.uniforms.uResolution.value.set(oe,se),g.updateSceneResolution(O,oe,se)}}),g.updateSceneMousePositions(O=>m.get(O)?.userData.cachedRect),U()}function Ye(T){b||(b=!0,P=performance.now(),requestAnimationFrame(()=>{b=!1,g&&(g.globalMousePosition.set(T.clientX,T.clientY),g.updateSceneMousePositions(O=>m.get(O)?.userData.cachedRect),u.x=T.clientX/window.innerWidth*2-1,u.y=-(T.clientY/window.innerHeight)*2+1)}))}function ze(T,O){let F;const A={time:{value:0},uAspect:{value:1},uMouse:{value:new Pe(0,0)}},oe=O?O.getBoundingClientRect():{width:1,height:1},se=oe.width||1,be=oe.height||1;switch(T){case"hackian":case"values":case"keyFeatures":F=Jo,A.color={value:te(255,255,255)};break;case"articleCard":F=Qo,A.uSeed={value:Math.random()*1e3},A.uOpacity={value:0};break;case"articleCardLight":F=Qo,A.uSeed={value:Math.random()*1e3},A.uOpacity={value:0};break;case"darkBackground":F=Jo,A.uResolution={value:new Pe(se,be)},A.color={value:te(6,18,23)};break;case"infoHubHeader":F=cp,A.uSeed={value:Math.random()*1e3},A.uScale={value:.5};break;case"preFooter":A.uBarsLerpBottom={value:0},A.uBarsLerpTop={value:0},A.uColorLerp={value:0},A.nBars={value:25},A.uSeed={value:Math.random()*1e3},A.uBaseColor={value:te(94,255,136)},A.uTopColor={value:te(94,225,255)},A.uBgColor={value:te(5,12,13)},F=up;break;case"preFooterBars2":A.uCols={value:30},A.uRows={value:12},A.uBarGap={value:0},A.uWidthLerpBottom={value:0},A.uWidthLerpTop={value:0},A.uWaveFrequencyBottom={value:6},A.uWaveHeightBottom={value:.12},A.uWaveFrequencyTop={value:4},A.uWaveHeightTop={value:.18},A.uWidthSpeed={value:5},A.uBarColor={value:te(94,255,136)},A.uBgColor={value:te(5,12,13)},F=fp;break;case"footer":A.uSeed={value:Math.random()*1e3},A.wallColor={value:te(94,255,136)},A.lineColor={value:te(54,194,113)},A.uMouseInfluence={value:.05},F=es;break;case"error":A.uSeed={value:Math.random()*1e3},A.wallColor={value:te(6,18,23)},A.lineColor={value:te(21,77,50)},A.uMouseInfluence={value:.05},F=es;break;case"see":F=mp,A.uSeed={value:Math.random()*1e3},A.uResolution={value:new Pe(se,be)};break;case"test":F=vp,A.uSeed={value:Math.random()*1e3},A.uResolution={value:new Pe(se,be)},A.testBlobHOffset={value:.25};break;case"act":F=pp,A.uSeed={value:Math.random()*1e3},A.uResolution={value:new Pe(se,be)};break;case"spiral":F=dp,A.uZoom={value:.25};break;case"spiralTriggered":F=hp,A.uZoom={value:.25},A.uTriggerTime={value:-999};break;case"solutionCta":F=ts,A.uBarsLerp={value:0},A.uPosLerp={value:.5},A.uRandomPosition={value:1},A.uSeed={value:Math.random()*1e3},A.uWaveFrequency={value:-5},A.uWaveAmplitude={value:1},A.uWavePhase={value:0},A.nBars={value:64},A.uBarGap={value:16},A.uXMargin={value:0},A.uOffset={value:0},A.uBaseColor={value:te(255,255,255)},A.uMidColor={value:te(94,255,136)},A.uEdgeColor={value:te(51,128,204)},A.uBgColor={value:te(11,25,27)},A.uBrightness={value:1};break;case"useCaseCta":F=ts,A.uBarsLerp={value:.4},A.uPosLerp={value:.6},A.uRandomPosition={value:0},A.uSeed={value:Math.random()*1e3},A.uWaveFrequency={value:-3},A.uWaveAmplitude={value:.1},A.uWavePhase={value:-1},A.nBars={value:64},A.uBarGap={value:4},A.uXMargin={value:0},A.uOffset={value:0},A.uBaseColor={value:te(14,31,34)},A.uMidColor={value:te(94,225,255)},A.uEdgeColor={value:te(94,255,136)},A.uBgColor={value:te(231,246,243)},A.uBrightness={value:1};break;case"scan":F=gp,A.uBgColor={value:te(6,18,23)},A.uLineColor={value:te(200,255,217)},A.uScanPos={value:.25},A.uScanHeight={value:0},A.uScanWidth={value:.9},A.uScanBlur={value:1.4},A.uNoiseSize={value:4096},A.uBgNoiseSize={value:1028},A.uNoiseSpeed={value:60},A.uNoiseOpacity={value:.25},A.uBgNoiseOpacity={value:0},A.uScanOpacity={value:0},A.uPulse={value:!1};break;case"bitmap":F=_p,A.uImageTexture={value:null},A.uImageAspect={value:1};break;case"featuredCards":F=xp,A.uTexturePrev={value:null},A.uTextureNext={value:null},A.uPrevAspect={value:1},A.uNextAspect={value:1},A.uProgress={value:1},A.uCols={value:20};break}const Ue=Hs[T],ot=F&&op(Ue);ot&&(F=ap(F),Object.assign(A,sp(Ue)));const Et=new Xt({vertexShader:Oa,fragmentShader:F,uniforms:A});return Et.userData.isFused=ot,Et}function it(T,O){const F=T.userData.cachedRect;if(!T.userData.element||!F)return!1;const A=F.pageTop-O-we*bi;return!(A+F.height<-tt||A>we+tt)}function I(){if(!l)return;const T=performance.now(),O=window.scrollY,F=window.scrollX,A=O!==M||F!==H;if(A&&(P=T),!A&&T-P>Ep&&T-x<Mp-2)return;if(x=T,p=(Date.now()-S)/1e3,o.style.transform=`translateY(${O}px)`,(O!==M||F!==H)&&(Ie(F,O),H=F,M=O,g.updateSceneMousePositions(se=>m.get(se)?.userData.cachedRect)),R&&(Ne(),w===0?w=p:p-w>1&&(R=!1,w=0)),!d.some(se=>it(se,O))){ee&&(l.setScissorTest(!1),l.clear(),ee=!1);return}ee=!0,l.setScissorTest(!1),l.clear(),l.setScissorTest(!0);let oe=0;if(!a.touch){const se=[...Ae("footer"),...Ae("error")];se.length>0&&se.some(ot=>ot.userData.cachedRect?.top<window.innerHeight)&&(C.x+=(u.x-C.x)*ns,C.y+=(u.y-C.y)*ns);const be=Math.sin(p*1.1)*.5+Math.sin(p*2.3+1.7)*.25,Ue=Math.sin(p*1.3)*.5+Math.sin(p*2.1+2.3)*.25;oe=E.set(be,Ue).multiplyScalar(.02)}$&&le&&($.needsUpdate=!0,le=!1),d.forEach(function(se){if(!se.userData.element)return;const Ue=se.userData.cachedRect;if(!Ue)return;const ot=Ue.pageTop-O;(ot+Ue.height<-we*1.5||ot>we*2.5)&&g.releaseSceneTarget(se);const Et=o.clientHeight,dn=Ue.pageLeft,xt=Ue.pageTop-(ke+O),Ft=Et-(xt+Ue.height),Kt=Ue.width,hn=Ue.height,$t=Ue.pageTop-O-we*bi;$t+Ue.height<-tt||$t>we+tt||(l.setViewport(dn,Ft,Kt,hn),l.setScissor(dn,Ft,Kt,hn),se.input.uniforms.time.value=p,se.input.uniforms.uMouse.value.set(C.x,C.y),g.processEffects(se,l,c,Kt,hn,p,oe))})}const ve=async()=>{if(s.setCrtShader(!0),g=new lp,o=t.value?.querySelector("#webgl-canvas"),!o)return;o.style.top=`-${bi*100}vh`,f=new mi(2,2),c=new Us(-1,1,1,-1,1,10),c.position.z=1,l=new Qh({canvas:o,antialias:!0}),l.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.debug.checkShaderErrors=!1,l.setAnimationLoop(I),l.setClearAlpha(0);const T=document.querySelectorAll("[data-shader]");if(T.length===0)return;const O=Array.from(T).map(A=>A.dataset.shader),F=[...new Set(O)];g.initializeEffectsForShaderTypes(F),F.forEach(A=>{Ce(A)}),Se(),v(),await $a(),U(),n.emit("CrtCanvas-ready"),window.addEventListener("mousemove",Ye,{passive:!0}),window.addEventListener("resize",Se,{passive:!0}),o.classList.add("is-loaded")},K=()=>{B.forEach(T=>T()),B=[],qe(),l&&l.setAnimationLoop(null),window.removeEventListener("mousemove",Ye),window.removeEventListener("resize",Se),l&&(l.dispose(),l.forceContextLoss(),l.domElement=null,l=null),g&&(g.dispose(),g=null),d.forEach(T=>V(T)),d=[],h={},m.clear(),Te.forEach(({texture:T})=>T.dispose()),Te.clear(),f&&(f.dispose(),f=null),cancelAnimationFrame(Ee)};return qs(()=>{r.$page.loader.ready.then(()=>ve()),r.$page.loader.hydrationReady.then(()=>n.emit("CrtCanvas-update"))}),(T,O)=>(Ys(),Zs("i",Sp))}};export{Ap as default};
//# sourceMappingURL=D5H4FP33.js.map
