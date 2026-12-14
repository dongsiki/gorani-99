(()=>{var Gn=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var Hh=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function zh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function kh(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lc(){let s=ds("canvas");return s.style.display="block",s}function fs(...s){let e="THREE."+s.shift();Gi?Gi("log",e,...s):console.log(e,...s)}function Dc(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=Dc(s);let e="THREE."+s.shift();if(Gi)Gi("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=Dc(s);let e="THREE."+s.shift();if(Gi)Gi("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ls(...s){let e=s.join(" ");e in Cl||(Cl[e]=!0,Ue(...s))}function Nc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _i(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ke(s,e,t){return Math.max(e,Math.min(t,s))}function Gh(s,e){return(s%e+e)%e}function eo(s,e,t){return(1-t)*s+t*e}function Fc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ha(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(s,e){if(e.constructor===Float32Array)return s;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Oc(s,e){if(e.constructor===Float32Array)return s;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function Vh(){let s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?us:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hs]:{primaries:e,whitePoint:n,transfer:us,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}function Ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ir.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}function ao(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function mo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){oi.fromArray(s,r);let l=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),o=e.dot(oi),c=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}function kl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=_i()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function sr(s,e,t,n,i,r){Ui.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(as.x=r*Ui.x-i*Ui.y,as.y=i*Ui.x+r*Ui.y):as.copy(Ui),s.copy(e),s.x+=as.x,s.y+=as.y,s.applyMatrix4(zc)}function ru(s,e,t,n,i,r,a,l){let o;if(e.side===Vt?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,e.side===ei,l),o===null)return null;dr.copy(l),dr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dr);return c<t.near||c>t.far?null:{distance:c,point:dr.clone(),object:s}}function fr(s,e,t,n,i,r,a,l,o,c){s.getVertexPosition(l,lr),s.getVertexPosition(o,cr),s.getVertexPosition(c,hr);let h=ru(s,e,t,n,lr,cr,hr,ql);if(h){let u=new L;Pn.getBarycoord(ql,lr,cr,hr,u),i&&(h.uv=Pn.getInterpolatedAttribute(i,l,o,c,u,new ze)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,l,o,c,u,new ze)),a&&(h.normal=Pn.getInterpolatedAttribute(a,l,o,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new L,materialIndex:0};Pn.getNormal(lr,cr,hr,d.normal),h.face=d,h.barycoord=u}return h}function yi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Zl(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Zl(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ut(s){let e={};for(let t=0;t<s.length;t++){let n=yi(s[t]);for(let i in n)e[i]=n[i]}return e}function Zl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ou(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function nl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}function Fi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function mr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Gc(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function hu(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function uu(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let l=Gc(r,e,t,n,i)-s;if(Math.abs(l)<1e-10)break;let o=hu(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}function $l(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Jl(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function rl(s,e,t,n){let i=vu(n);switch(t){case Zo:return s*e;case Jo:return s*e/i.components*i.byteLength;case ra:return s*e/i.components*i.byteLength;case ti:return s*e*2/i.components*i.byteLength;case aa:return s*e*2/i.components*i.byteLength;case $o:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case oa:return s*e*4/i.components*i.byteLength;case Fs:case Bs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Os:case Hs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ca:case ua:return Math.max(s,16)*Math.max(e,8)/4;case la:case ha:return Math.max(s,8)*Math.max(e,8)/2;case da:case fa:case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pa:case zs:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case La:case Da:case Na:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ua:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ks:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vu(s){switch(s){case $t:case Wo:return{byteLength:1,components:1};case Ji:case Xo:case fn:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case un:case na:case dn:return{byteLength:4,components:1};case qo:case Yo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var tc,Io,nc,Ds,Qr,Yi,ei,Vt,Nt,pi,Zi,Po,Lo,Do,ic,mi,sc,rc,ac,oc,lc,cc,hc,uc,No,Uo,dc,fc,pc,mc,gc,xc,_c,yc,vc,vr,Mr,Sr,zi,Er,Tr,br,wr,Fo,Mc,Sc,Mn,Bo,Oo,Ho,Ns,zo,ko,Go,Vo,gi,$i,jr,ea,hi,gn,Ar,At,Ec,Us,zt,ta,Bn,$t,Wo,Xo,Ji,na,un,dn,fn,ia,sa,xi,qo,Yo,Zo,$o,pn,Dn,On,Jo,ra,ti,aa,oa,Fs,Bs,Os,Hs,la,ca,ha,ua,da,fa,pa,ma,ga,zs,xa,_a,ya,va,Ma,Sa,Ea,Ta,ba,wa,Aa,Ra,Ca,Ia,Pa,La,Da,Na,Ua,Fa,ks,Ba,cs,Rr,_r,Eo,To,bo,wo,Tc,Oa,bc,Hn,wt,hs,us,it,yr,wc,Ac,Rc,Cc,Ko,Ic,Pc,Qo,jo,el,tl,nn,ki,Cl,Gi,Uc,xn,Lt,ja,Cr,ze,_n,L,to,Il,Ge,no,Pl,Ll,Je,Si,Ir,Wh,Vi,Xh,so,kt,pt,Pr,Qt,ps,Lr,ft,Ei,rn,qh,Yh,Vn,$s,Jt,Dl,Nl,hn,ms,Zh,Ul,Ti,wn,Js,ts,$h,Jh,Fl,Bl,Ol,Hl,Kh,bi,ro,Ct,Xe,Qh,Wi,Hc,Wn,Ks,ke,Dt,gs,xs,an,An,oo,Rn,wi,Ai,zl,lo,co,ho,uo,fo,po,Pn,Zn,Cn,on,Qs,Ri,Ci,Ii,Xn,qn,ai,ns,js,er,oi,Mt,tr,jh,cn,_s,ys,lt,eu,is,go,Xi,tu,tn,xo,Pi,Kt,ss,bt,Yt,Dr,Ot,vs,_o,nu,iu,ln,su,Nn,yn,Li,rs,Di,Ni,Ui,as,zc,nr,os,ir,Gl,yo,Vl,Un,In,vo,rr,ar,Nr,Zt,Wl,li,or,Xl,lr,cr,hr,Mo,ur,ql,dr,X,Ur,ci,au,pr,$n,Yl,Fr,Ms,Jn,Fn,Ss,Es,xe,Qe,Gt,Ts,bs,ws,ui,di,ut,fi,kc,lu,cu,vn,Br,ae,Or,Hr,Kn,zr,kr,Gr,Vr,jt,Qn,Wr,Xr,qr,As,jn,Yr,Zr,Vc,$r,Rs,Cs,So,Kl,Ql,Jr,gr,xr,mn,Is,Yn,jl,ec,Ht,Ps,Ao,Ls,Bi,Oi,qi,Kr,il,du,sl,fu,pu,mu,gu,xu,_u,yu,Ro,dt,u0,Co,al=Gn(()=>{tc=0,Io=1,nc=2,Ds=1,Qr=2,Yi=3,ei=0,Vt=1,Nt=2,pi=0,Zi=1,Po=2,Lo=3,Do=4,ic=5,mi=100,sc=101,rc=102,ac=103,oc=104,lc=200,cc=201,hc=202,uc=203,No=204,Uo=205,dc=206,fc=207,pc=208,mc=209,gc=210,xc=211,_c=212,yc=213,vc=214,vr=0,Mr=1,Sr=2,zi=3,Er=4,Tr=5,br=6,wr=7,Fo=0,Mc=1,Sc=2,Mn=0,Bo=1,Oo=2,Ho=3,Ns=4,zo=5,ko=6,Go=7,Vo=300,gi=301,$i=302,jr=303,ea=304,hi=1e3,gn=1001,Ar=1002,At=1003,Ec=1004,Us=1005,zt=1006,ta=1007,Bn=1008,$t=1009,Wo=1010,Xo=1011,Ji=1012,na=1013,un=1014,dn=1015,fn=1016,ia=1017,sa=1018,xi=1020,qo=35902,Yo=35899,Zo=1021,$o=1022,pn=1023,Dn=1026,On=1027,Jo=1028,ra=1029,ti=1030,aa=1031,oa=1033,Fs=33776,Bs=33777,Os=33778,Hs=33779,la=35840,ca=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37488,ga=37489,zs=37490,xa=37491,_a=37808,ya=37809,va=37810,Ma=37811,Sa=37812,Ea=37813,Ta=37814,ba=37815,wa=37816,Aa=37817,Ra=37818,Ca=37819,Ia=37820,Pa=37821,La=36492,Da=36494,Na=36495,Ua=36283,Fa=36284,ks=36285,Ba=36286,cs=2300,Rr=2301,_r=2302,Eo=2303,To=2400,bo=2401,wo=2402,Tc=3200,Oa=0,bc=1,Hn="",wt="srgb",hs="srgb-linear",us="linear",it="srgb",yr=7680,wc=519,Ac=512,Rc=513,Cc=514,Ko=515,Ic=516,Pc=517,Qo=518,jo=519,el=35044,tl="300 es",nn=2e3,ki=2001;Cl={},Gi=null;Uc={[vr]:vr,[Sr]:br,[Er]:Er,[zi]:Tr,[Mr]:Mr,[br]:Sr,[wr]:wr,[Tr]:zi},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ja=Math.PI/180,Cr=180/Math.PI;ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],g=r[a+1],y=r[a+2],T=r[a+3];if(u!==T||o!==d||c!==g||h!==y){let m=o*d+c*g+h*y+u*T;m<0&&(d=-d,g=-g,y=-y,T=-T,m=-m);let f=1-l;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);f=Math.sin(f*M)/w,l=Math.sin(l*M)/w,o=o*f+d*l,c=c*f+g*l,h=h*f+y*l,u=u*f+T*l}else{o=o*f+d*l,c=c*f+g*l,h=h*f+y*l,u=u*f+T*l;let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],g=r[a+2],y=r[a+3];return e[t]=l*y+h*u+o*g-c*d,e[t+1]=o*y+h*d+c*u-l*g,e[t+2]=c*y+h*g+l*d-o*u,e[t+3]=h*y-l*u-o*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),u=l(r/2),d=o(n/2),g=o(i/2),y=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*g*y,this._y=c*g*u-d*h*y,this._z=c*h*y+d*g*u,this._w=c*h*u-d*g*y;break;case"YXZ":this._x=d*h*u+c*g*y,this._y=c*g*u-d*h*y,this._z=c*h*y-d*g*u,this._w=c*h*u+d*g*y;break;case"ZXY":this._x=d*h*u-c*g*y,this._y=c*g*u+d*h*y,this._z=c*h*y+d*g*u,this._w=c*h*u-d*g*y;break;case"ZYX":this._x=d*h*u-c*g*y,this._y=c*g*u+d*h*y,this._z=c*h*y-d*g*u,this._w=c*h*u+d*g*y;break;case"YZX":this._x=d*h*u+c*g*y,this._y=c*g*u+d*h*y,this._z=c*h*y-d*g*u,this._w=c*h*u-d*g*y;break;case"XZY":this._x=d*h*u-c*g*y,this._y=c*g*u-d*h*y,this._z=c*h*y+d*g*u,this._w=c*h*u+d*g*y;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-o)*g,this._y=(r-c)*g,this._z=(a-i)*g}else if(n>l&&n>u){let g=2*Math.sqrt(1+n-l-u);this._w=(h-o)/g,this._x=.25*g,this._y=(i+a)/g,this._z=(r+c)/g}else if(l>u){let g=2*Math.sqrt(1+l-n-u);this._w=(r-c)/g,this._x=(i+a)/g,this._y=.25*g,this._z=(o+h)/g}else{let g=2*Math.sqrt(1+u-n-l);this._w=(a-i)/g,this._x=(r+c)/g,this._y=(o+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*i-l*n),h=2*(l*t-r*i),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=i+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new L,Il=new _n,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c)}set(e,t,n,i,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],g=n[5],y=n[8],T=i[0],m=i[3],f=i[6],M=i[1],w=i[4],E=i[7],R=i[2],b=i[5],x=i[8];return r[0]=a*T+l*M+o*R,r[3]=a*m+l*w+o*b,r[6]=a*f+l*E+o*x,r[1]=c*T+h*M+u*R,r[4]=c*m+h*w+u*b,r[7]=c*f+h*E+u*x,r[2]=d*T+g*M+y*R,r[5]=d*m+g*w+y*b,r[8]=d*f+g*E+y*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*r,g=c*r-a*o,y=t*u+n*d+i*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return e[0]=u*T,e[1]=(i*c-h*n)*T,e[2]=(l*n-i*a)*T,e[3]=d*T,e[4]=(h*t-i*o)*T,e[5]=(i*r-l*t)*T,e[6]=g*T,e[7]=(n*o-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-i*c,i*o,-i*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},no=new Ge,Pl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je=Vh();Ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Si===void 0&&(Si=ds("canvas")),Si.width=e.width,Si.height=e.height;let i=Si.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wh=0,Vi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(io(i[a].image)):r.push(io(i[a]))}else r=io(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Xh=0,so=new L,kt=class s extends xn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=gn,i=gn,r=zt,a=Bn,l=pn,o=$t,c=s.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=_i(),this.name="",this.source=new Vi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Vo;kt.DEFAULT_ANISOTROPY=1;pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],g=o[5],y=o[9],T=o[2],m=o[6],f=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-T)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+T)<.1&&Math.abs(y+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,E=(g+1)/2,R=(f+1)/2,b=(h+d)/4,x=(u+T)/4,v=(y+m)/4;return w>E&&w>R?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=x/n):E>R?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=b/i,r=v/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=x/r,i=v/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-y)*(m-y)+(u-T)*(u-T)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(u-T)/M,this.z=(d-h)/M,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pr=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lr=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ft=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,l,o,c,h,u,d,g,y,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,l,o,c,h,u,d,g,y,T,m)}set(e,t,n,i,r,a,l,o,c,h,u,d,g,y,T,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=l,f[13]=o,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=g,f[7]=y,f[11]=T,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*u,y=l*h,T=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=g+y*c,t[5]=d-T*c,t[9]=-l*o,t[2]=T-d*c,t[6]=y+g*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,g=o*u,y=c*h,T=c*u;t[0]=d+T*l,t[4]=y*l-g,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=g*l-y,t[6]=T+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,g=o*u,y=c*h,T=c*u;t[0]=d-T*l,t[4]=-a*u,t[8]=y+g*l,t[1]=g+y*l,t[5]=a*h,t[9]=T-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,g=a*u,y=l*h,T=l*u;t[0]=o*h,t[4]=y*c-g,t[8]=d*c+T,t[1]=o*u,t[5]=T*c+d,t[9]=g*c-y,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,g=a*c,y=l*o,T=l*c;t[0]=o*h,t[4]=T-d*u,t[8]=y*u+g,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=g*u+y,t[10]=d-T*u}else if(e.order==="XZY"){let d=a*o,g=a*c,y=l*o,T=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+T,t[5]=a*h,t[9]=g*u-y,t[2]=y*u-g,t[6]=l*h,t[10]=T*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qh,e,Yh)}lookAt(e,t,n){let i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Vn.crossVectors(n,Jt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Vn.crossVectors(n,Jt)),Vn.normalize(),$s.crossVectors(Jt,Vn),i[0]=Vn.x,i[4]=$s.x,i[8]=Jt.x,i[1]=Vn.y,i[5]=$s.y,i[9]=Jt.y,i[2]=Vn.z,i[6]=$s.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],g=n[13],y=n[2],T=n[6],m=n[10],f=n[14],M=n[3],w=n[7],E=n[11],R=n[15],b=i[0],x=i[4],v=i[8],D=i[12],C=i[1],U=i[5],B=i[9],J=i[13],P=i[2],q=i[6],j=i[10],Z=i[14],re=i[3],Q=i[7],ne=i[11],se=i[15];return r[0]=a*b+l*C+o*P+c*re,r[4]=a*x+l*U+o*q+c*Q,r[8]=a*v+l*B+o*j+c*ne,r[12]=a*D+l*J+o*Z+c*se,r[1]=h*b+u*C+d*P+g*re,r[5]=h*x+u*U+d*q+g*Q,r[9]=h*v+u*B+d*j+g*ne,r[13]=h*D+u*J+d*Z+g*se,r[2]=y*b+T*C+m*P+f*re,r[6]=y*x+T*U+m*q+f*Q,r[10]=y*v+T*B+m*j+f*ne,r[14]=y*D+T*J+m*Z+f*se,r[3]=M*b+w*C+E*P+R*re,r[7]=M*x+w*U+E*q+R*Q,r[11]=M*v+w*B+E*j+R*ne,r[15]=M*D+w*J+E*Z+R*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],g=e[14],y=e[3],T=e[7],m=e[11],f=e[15],M=o*g-c*d,w=l*g-c*u,E=l*d-o*u,R=a*g-c*h,b=a*d-o*h,x=a*u-l*h;return t*(T*M-m*w+f*E)-n*(y*M-m*R+f*b)+i*(y*w-T*R+f*x)-r*(y*E-T*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],g=e[11],y=e[12],T=e[13],m=e[14],f=e[15],M=t*l-n*a,w=t*o-i*a,E=t*c-r*a,R=n*o-i*l,b=n*c-r*l,x=i*c-r*o,v=h*T-u*y,D=h*m-d*y,C=h*f-g*y,U=u*m-d*T,B=u*f-g*T,J=d*f-g*m,P=M*J-w*B+E*U+R*C-b*D+x*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/P;return e[0]=(l*J-o*B+c*U)*q,e[1]=(i*B-n*J-r*U)*q,e[2]=(T*x-m*b+f*R)*q,e[3]=(d*b-u*x-g*R)*q,e[4]=(o*C-a*J-c*D)*q,e[5]=(t*J-i*C+r*D)*q,e[6]=(m*E-y*x-f*w)*q,e[7]=(h*x-d*E+g*w)*q,e[8]=(a*B-l*C+c*v)*q,e[9]=(n*C-t*B-r*v)*q,e[10]=(y*b-T*E+f*M)*q,e[11]=(u*E-h*b-g*M)*q,e[12]=(l*D-a*U-o*v)*q,e[13]=(t*U-n*D+i*v)*q,e[14]=(T*w-y*R-m*M)*q,e[15]=(h*R-u*w+d*M)*q,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,d=r*c,g=r*h,y=r*u,T=a*h,m=a*u,f=l*u,M=o*c,w=o*h,E=o*u,R=n.x,b=n.y,x=n.z;return i[0]=(1-(T+f))*R,i[1]=(g+E)*R,i[2]=(y-w)*R,i[3]=0,i[4]=(g-E)*b,i[5]=(1-(d+f))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(y+w)*x,i[9]=(m-M)*x,i[10]=(1-(d+T))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ei.set(i[0],i[1],i[2]).length(),l=Ei.set(i[4],i[5],i[6]).length(),o=Ei.set(i[8],i[9],i[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/l,u=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,i,r,a,l=nn,o=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),g=(n+i)/(n-i),y,T;if(o)y=r/(a-r),T=a*r/(a-r);else if(l===nn)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===ki)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,l=nn,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),g=-(n+i)/(n-i),y,T;if(o)y=1/(a-r),T=a/(a-r);else if(l===nn)y=-2/(a-r),T=-(a+r)/(a-r);else if(l===ki)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ei=new L,rn=new ft,qh=new L(0,0,0),Yh=new L(1,1,1),Vn=new L,$s=new L,Jt=new L,Dl=new ft,Nl=new _n,hn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],u=i[2],d=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zh=0,Ul=new L,Ti=new _n,wn=new ft,Js=new L,ts=new L,$h=new L,Jh=new _n,Fl=new L(1,0,0),Bl=new L(0,1,0),Ol=new L(0,0,1),Hl={type:"added"},Kh={type:"removed"},bi={type:"childadded",child:null},ro={type:"childremoved",child:null},Ct=class s extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new hn,n=new _n,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ge}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ts,Js,this.up):wn.lookAt(Js,ts,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(wn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),bi.child=e,this.dispatchEvent(bi),bi.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,$h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));i.material=l}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),g=a(e.animations),y=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new L(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xe=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qh={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let m=t.getJointPose(T,n),f=this._getHandJoint(c,T);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,y=.005;c.inputState.pinching&&d>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qh)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=Gh(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ao(a,r,e+1/3),this.g=ao(a,r,e),this.b=ao(a,r,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Je.workingToColorSpace(Dt.copy(this),e),Math.round(Ke(Dt.r*255,0,255))*65536+Math.round(Ke(Dt.g*255,0,255))*256+Math.round(Ke(Dt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-n)/u+2;break;case r:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=wt){Je.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Ks);let n=eo(Wn.h,Ks.h,t),i=eo(Wn.s,Ks.s,t),r=eo(Wn.l,Ks.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new ke;ke.NAMES=Hc;gs=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},an=new L,An=new L,oo=new L,Rn=new L,wi=new L,Ai=new L,zl=new L,lo=new L,co=new L,ho=new L,uo=new pt,fo=new pt,po=new pt,Pn=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),An.subVectors(n,t),oo.subVectors(e,t);let a=an.dot(an),l=an.dot(An),o=an.dot(oo),c=An.dot(An),h=An.dot(oo),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*o-l*h)*d,y=(a*h-l*o)*d;return r.set(1-g-y,y,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,r,a,l,o){return this.getBarycoord(e,t,n,i,Rn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Rn.x),o.addScaledVector(a,Rn.y),o.addScaledVector(l,Rn.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,n),po.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(uo,r.x),a.addScaledVector(fo,r.y),a.addScaledVector(po,r.z),a}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),An.subVectors(e,t),an.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),An.subVectors(this.a,this.b),an.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,l;wi.subVectors(i,n),Ai.subVectors(r,n),lo.subVectors(e,n);let o=wi.dot(lo),c=Ai.dot(lo);if(o<=0&&c<=0)return t.copy(n);co.subVectors(e,i);let h=wi.dot(co),u=Ai.dot(co);if(h>=0&&u<=h)return t.copy(i);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(wi,a);ho.subVectors(e,r);let g=wi.dot(ho),y=Ai.dot(ho);if(y>=0&&g<=y)return t.copy(r);let T=g*c-o*y;if(T<=0&&c>=0&&y<=0)return l=c/(c-y),t.copy(n).addScaledVector(Ai,l);let m=h*y-g*u;if(m<=0&&u-h>=0&&g-y>=0)return zl.subVectors(r,i),l=(u-h)/(u-h+(g-y)),t.copy(i).addScaledVector(zl,l);let f=1/(m+T+d);return a=T*f,l=d*f,t.copy(n).addScaledVector(wi,a).addScaledVector(Ai,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ns),js.subVectors(this.max,ns),Ri.subVectors(e.a,ns),Ci.subVectors(e.b,ns),Ii.subVectors(e.c,ns),Xn.subVectors(Ci,Ri),qn.subVectors(Ii,Ci),ai.subVectors(Ri,Ii);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ai.z,ai.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ai.z,0,-ai.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ai.y,ai.x,0];return!mo(t,Ri,Ci,Ii,js)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,Ri,Ci,Ii,js))?!1:(er.crossVectors(Xn,qn),t=[er.x,er.y,er.z],mo(t,Ri,Ci,Ii,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cn=[new L,new L,new L,new L,new L,new L,new L,new L],on=new L,Qs=new Zn,Ri=new L,Ci=new L,Ii=new L,Xn=new L,qn=new L,ai=new L,ns=new L,js=new L,er=new L,oi=new L;Mt=new L,tr=new ze,jh=0,cn=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?Ha(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.array)}},_s=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ys=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lt=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},eu=new Zn,is=new L,go=new L,Xi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;is.subVectors(e,this.center);let t=is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(is.copy(e.center).add(go)),this.expandByPoint(is.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tu=0,tn=new ft,xo=new Ct,Pi=new L,Kt=new Zn,ss=new Zn,bt=new L,Yt=class s extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zh(e)?ys:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ss.setFromBufferAttribute(l),this.morphTargetsRelative?(bt.addVectors(Kt.min,ss.min),Kt.expandByPoint(bt),bt.addVectors(Kt.max,ss.max),Kt.expandByPoint(bt)):(Kt.expandByPoint(ss.min),Kt.expandByPoint(ss.max))}Kt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(bt));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)bt.fromBufferAttribute(l,c),o&&(Pi.fromBufferAttribute(e,c),bt.add(Pi)),i=Math.max(i,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new L,o[D]=new L;let h=new L,u=new L,d=new L,g=new ze,y=new ze,T=new ze,m=new L,f=new L;function M(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,U),g.fromBufferAttribute(r,D),y.fromBufferAttribute(r,C),T.fromBufferAttribute(r,U),u.sub(h),d.sub(h),y.sub(g),T.sub(g);let B=1/(y.x*T.y-T.x*y.y);isFinite(B)&&(m.copy(u).multiplyScalar(T.y).addScaledVector(d,-y.y).multiplyScalar(B),f.copy(d).multiplyScalar(y.x).addScaledVector(u,-T.x).multiplyScalar(B),l[D].add(m),l[C].add(m),l[U].add(m),o[D].add(f),o[C].add(f),o[U].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],B=U.start,J=U.count;for(let P=B,q=B+J;P<q;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let E=new L,R=new L,b=new L,x=new L;function v(D){b.fromBufferAttribute(i,D),x.copy(b);let C=l[D];E.copy(C),E.sub(b.multiplyScalar(b.dot(C))).normalize(),R.crossVectors(x,C);let B=R.dot(o[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,B)}for(let D=0,C=n.count;D<C;++D)c[D]&&v(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,l=new L,o=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,g=e.count;d<g;d+=3){let y=e.getX(d+0),T=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,y),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),l.fromBufferAttribute(n,y),o.fromBufferAttribute(n,T),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(T,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),g=0,y=0;for(let T=0,m=o.length;T<m;T++){l.isInterleavedBufferAttribute?g=o[T]*l.data.stride+l.offset:g=o[T]*h;for(let f=0;f<h;f++)d[y++]=c[g++]}return new cn(d,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=e(d,n);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Ot=new L,vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ha(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.data.array)}},_o=new L,nu=new L,iu=new Ge,ln=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_o.subVectors(n,t).cross(nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_o),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||iu.getNormalMatrix(e),i=this.coplanarPoint(_o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},su=0,Nn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Zi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Uo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yn=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rs=new L,Di=new L,Ni=new L,Ui=new ze,as=new ze,zc=new ft,nr=new L,os=new L,ir=new L,Gl=new ze,yo=new ze,Vl=new ze,Un=class extends Ct{constructor(e=new yn){if(super(),this.isSprite=!0,this.type="Sprite",Li===void 0){Li=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);Li.setIndex([0,1,2,0,2,3]),Li.setAttribute("position",new vs(n,3,0,!1)),Li.setAttribute("uv",new vs(n,2,3,!1))}this.geometry=Li,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),zc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ni.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;sr(nr.set(-.5,-.5,0),Ni,a,Di,i,r),sr(os.set(.5,-.5,0),Ni,a,Di,i,r),sr(ir.set(.5,.5,0),Ni,a,Di,i,r),Gl.set(0,0),yo.set(1,0),Vl.set(1,1);let l=e.ray.intersectTriangle(nr,os,ir,!1,rs);if(l===null&&(sr(os.set(-.5,.5,0),Ni,a,Di,i,r),yo.set(0,1),l=e.ray.intersectTriangle(nr,ir,os,!1,rs),l===null))return;let o=e.ray.origin.distanceTo(rs);o<e.near||o>e.far||t.push({distance:o,point:rs.clone(),uv:Pn.getInterpolation(rs,nr,os,ir,Gl,yo,Vl,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};In=new L,vo=new L,rr=new L,ar=new L,Nr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vo.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rr),l=ar.dot(this.direction),o=-ar.dot(rr),c=ar.lengthSq(),h=Math.abs(1-a*a),u,d,g,y;if(h>0)if(u=a*o-l,d=a*l-o,y=r*h,u>=0)if(d>=-y)if(d<=y){let T=1/h;u*=T,d*=T,g=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),g=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),g=-u*u+d*(d+2*o)+c;else d<=-y?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),g=-u*u+d*(d+2*o)+c):d<=y?(u=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),g=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),g=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vo).addScaledVector(rr,d),g}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,g=e.z-a.z,y=t.x-a.x,T=t.y-a.y,m=t.z-a.z,f=n.x-a.x,M=n.y-a.y,w=n.z-a.z,E=Math.abs(o),R=Math.abs(c),b=Math.abs(h),x,v,D,C,U,B,J,P,q,j,Z,re;if(E>=R&&E>=b?(D=o,B=u,q=y,re=f,o>=0?(x=c,v=h,C=d,U=g,J=T,P=m,j=M,Z=w):(x=h,v=c,C=g,U=d,J=m,P=T,j=w,Z=M)):R>=b?(D=c,B=d,q=T,re=M,c>=0?(x=h,v=o,C=g,U=u,J=m,P=y,j=w,Z=f):(x=o,v=h,C=u,U=g,J=y,P=m,j=f,Z=w)):(D=h,B=g,q=m,re=w,h>=0?(x=o,v=c,C=u,U=d,J=y,P=T,j=f,Z=M):(x=c,v=o,C=d,U=u,J=T,P=y,j=M,Z=f)),D===0)return null;let Q=x/D,ne=v/D,se=1/D,Ee=C-Q*B,De=U-ne*B,ee=J-Q*q,de=P-ne*q,Se=j-Q*re,Pe=Z-ne*re,_e=Se*de-Pe*ee,Ne=Ee*Pe-De*Se,je=ee*De-de*Ee;if(i){if(_e<0||Ne<0||je<0)return null}else if((_e<0||Ne<0||je<0)&&(_e>0||Ne>0||je>0))return null;let ve=_e+Ne+je;if(ve===0)return null;let Ce=se*(_e*B+Ne*q+je*re);return(ve>0?Ce<0:Ce>0)?null:this.at(Ce/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wl=new ft,li=new Nr,or=new Xi,Xl=new L,lr=new L,cr=new L,hr=new L,Mo=new L,ur=new L,ql=new L,dr=new L,X=class extends Ct{constructor(e=new Yt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let l=this.morphTargetInfluences;if(r&&l){ur.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(Mo.fromBufferAttribute(u,e),a?ur.addScaledVector(Mo,h):ur.addScaledVector(Mo.sub(t),h))}t.add(ur)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(or.containsPoint(li.origin)===!1&&(li.intersectSphere(or,Xl)===null||li.origin.distanceToSquared(Xl)>(e.far-e.near)**2))&&(Wl.copy(r).invert(),li.copy(e.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=d.length;y<T;y++){let m=d[y],f=a[m.materialIndex],M=Math.max(m.start,g.start),w=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let E=M,R=w;E<R;E+=3){let b=l.getX(E),x=l.getX(E+1),v=l.getX(E+2);i=fr(this,f,e,n,c,h,u,b,x,v),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let y=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let m=y,f=T;m<f;m+=3){let M=l.getX(m),w=l.getX(m+1),E=l.getX(m+2);i=fr(this,a,e,n,c,h,u,M,w,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let y=0,T=d.length;y<T;y++){let m=d[y],f=a[m.materialIndex],M=Math.max(m.start,g.start),w=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let E=M,R=w;E<R;E+=3){let b=E,x=E+1,v=E+2;i=fr(this,f,e,n,c,h,u,b,x,v),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let y=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let m=y,f=T;m<f;m+=3){let M=m,w=m+1,E=m+2;i=fr(this,a,e,n,c,h,u,M,w,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};Ur=class extends kt{constructor(e=null,t=1,n=1,i,r,a,l,o,c=At,h=At,u,d){super(null,a,l,o,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=new Xi,au=new ze(.5,.5),pr=new L,$n=class{constructor(e=new ln,t=new ln,n=new ln,i=new ln,r=new ln,a=new ln){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let i=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],g=r[7],y=r[8],T=r[9],m=r[10],f=r[11],M=r[12],w=r[13],E=r[14],R=r[15];if(i[0].setComponents(c-a,g-h,f-y,R-M).normalize(),i[1].setComponents(c+a,g+h,f+y,R+M).normalize(),i[2].setComponents(c+l,g+u,f+T,R+w).normalize(),i[3].setComponents(c-l,g-u,f-T,R-w).normalize(),n)i[4].setComponents(o,d,m,E).normalize(),i[5].setComponents(c-o,g-d,f-m,R-E).normalize();else if(i[4].setComponents(c-o,g-d,f-m,R-E).normalize(),t===nn)i[5].setComponents(c+o,g+d,f+m,R+E).normalize();else if(t===ki)i[5].setComponents(o,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=au.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(pr.x=i.normal.x>0?e.max.x:e.min.x,pr.y=i.normal.y>0?e.max.y:e.min.y,pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yl=new ft,Fr=class s{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new $n),n[i].setFromProjectionMatrix(Yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new $n),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},Ms=class extends kt{constructor(e=[],t=gi,n,i,r,a,l,o,c,h){super(e,t,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jn=class extends kt{constructor(e,t,n,i,r,a,l,o,c){super(e,t,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class extends kt{constructor(e,t,n=un,i,r,a,l=At,o=At,c,h=Dn,u=1){if(h!==Dn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ss=class extends Fn{constructor(e,t=un,n=gi,i,r,a=At,l=At,o,c=Dn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Es=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xe=class s extends Yt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,g=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,i,a,2),y("x","z","y",1,-1,e,n,-t,i,a,3),y("x","y","z",1,-1,e,t,n,i,r,4),y("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function y(T,m,f,M,w,E,R,b,x,v,D){let C=E/x,U=R/v,B=E/2,J=R/2,P=b/2,q=x+1,j=v+1,Z=0,re=0,Q=new L;for(let ne=0;ne<j;ne++){let se=ne*U-J;for(let Ee=0;Ee<q;Ee++){let De=Ee*C-B;Q[T]=De*M,Q[m]=se*w,Q[f]=P,c.push(Q.x,Q.y,Q.z),Q[T]=0,Q[m]=0,Q[f]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ee/x),u.push(1-ne/v),Z+=1}}for(let ne=0;ne<v;ne++)for(let se=0;se<x;se++){let Ee=d+se+q*ne,De=d+se+q*(ne+1),ee=d+(se+1)+q*(ne+1),de=d+(se+1)+q*ne;o.push(Ee,De,de),o.push(De,ee,de),re+=6}l.addGroup(g,re,D),g+=re,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qe=class s extends Yt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],g=[],y=0,T=[],m=n/2,f=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(g,2));function M(){let E=new L,R=new L,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let D=[],C=v/r,U=C*(t-e)+e;for(let B=0;B<=i;B++){let J=B/i,P=J*o+l,q=Math.sin(P),j=Math.cos(P);R.x=U*q,R.y=-C*n+m,R.z=U*j,u.push(R.x,R.y,R.z),E.set(q,x,j).normalize(),d.push(E.x,E.y,E.z),g.push(J,1-C),D.push(y++)}T.push(D)}for(let v=0;v<i;v++)for(let D=0;D<r;D++){let C=T[D][v],U=T[D+1][v],B=T[D+1][v+1],J=T[D][v+1];(e>0||D!==0)&&(h.push(C,U,J),b+=3),(t>0||D!==r-1)&&(h.push(U,B,J),b+=3)}c.addGroup(f,b,0),f+=b}function w(E){let R=y,b=new ze,x=new L,v=0,D=E===!0?e:t,C=E===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*C,0),d.push(0,C,0),g.push(.5,.5),y++;let U=y;for(let B=0;B<=i;B++){let P=B/i*o+l,q=Math.cos(P),j=Math.sin(P);x.x=D*j,x.y=m*C,x.z=D*q,u.push(x.x,x.y,x.z),d.push(0,C,0),b.x=q*.5+.5,b.y=j*.5*C+.5,g.push(b.x,b.y),y++}for(let B=0;B<i;B++){let J=R+B,P=U+B;E===!0?h.push(P,P+1,J):h.push(P+1,P,J),v+=3}c.addGroup(f,v,E===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gt=class s extends Qe{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,i,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class s extends Yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];l(i),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let w=new L,E=new L,R=new L;for(let b=0;b<t.length;b+=3)g(t[b+0],w),g(t[b+1],E),g(t[b+2],R),o(w,E,R,M)}function o(M,w,E,R){let b=R+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let D=M.clone().lerp(E,v/b),C=w.clone().lerp(E,v/b),U=b-v;for(let B=0;B<=U;B++)B===0&&v===b?x[v][B]=D:x[v][B]=D.clone().lerp(C,B/U)}for(let v=0;v<b;v++)for(let D=0;D<2*(b-v)-1;D++){let C=Math.floor(D/2);D%2===0?(d(x[v][C+1]),d(x[v+1][C]),d(x[v][C])):(d(x[v][C+1]),d(x[v+1][C+1]),d(x[v+1][C]))}}function c(M){let w=new L;for(let E=0;E<r.length;E+=3)w.x=r[E+0],w.y=r[E+1],w.z=r[E+2],w.normalize().multiplyScalar(M),r[E+0]=w.x,r[E+1]=w.y,r[E+2]=w.z}function h(){let M=new L;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let E=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;a.push(E,1-R)}y(),u()}function u(){for(let M=0;M<a.length;M+=6){let w=a[M+0],E=a[M+2],R=a[M+4],b=Math.max(w,E,R),x=Math.min(w,E,R);b>.9&&x<.1&&(w<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function g(M,w){let E=M*3;w.x=e[E+0],w.y=e[E+1],w.z=e[E+2]}function y(){let M=new L,w=new L,E=new L,R=new L,b=new ze,x=new ze,v=new ze;for(let D=0,C=0;D<r.length;D+=9,C+=6){M.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),E.set(r[D+6],r[D+7],r[D+8]),b.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),R.copy(M).add(w).add(E).divideScalar(3);let U=m(R);T(b,C+0,M,U),T(x,C+2,w,U),T(v,C+4,E,U)}}function T(M,w,E,R){R<0&&M.x===1&&(a[w]=M.x-1),E.x===0&&E.z===0&&(a[w]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},bs=class s extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ws=class s extends Ts{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ui=class s extends Yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,u=e/l,d=t/o,g=[],y=[],T=[],m=[];for(let f=0;f<h;f++){let M=f*d-a;for(let w=0;w<c;w++){let E=w*u-r;y.push(E,-M,0),T.push(0,0,1),m.push(w/l),m.push(1-f/o)}}for(let f=0;f<o;f++)for(let M=0;M<l;M++){let w=M+c*f,E=M+c*(f+1),R=M+1+c*(f+1),b=M+1+c*f;g.push(w,E,b),g.push(E,R,b)}this.setIndex(g),this.setAttribute("position",new lt(y,3)),this.setAttribute("normal",new lt(T,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},di=class s extends Yt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let l=[],o=[],c=[],h=[],u=e,d=(t-e)/i,g=new L,y=new ze;for(let T=0;T<=i;T++){for(let m=0;m<=n;m++){let f=r+m/n*a;g.x=u*Math.cos(f),g.y=u*Math.sin(f),o.push(g.x,g.y,g.z),c.push(0,0,1),y.x=(g.x/t+1)/2,y.y=(g.y/t+1)/2,h.push(y.x,y.y)}u+=d}for(let T=0;T<i;T++){let m=T*(n+1);for(let f=0;f<n;f++){let M=f+m,w=M,E=M+n+1,R=M+n+2,b=M+1;l.push(w,E,b),l.push(E,R,b)}}this.setIndex(l),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ut=class s extends Yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new L,d=new L,g=[],y=[],T=[],m=[];for(let f=0;f<=n;f++){let M=[],w=f/n,E=a+w*l,R=e*Math.cos(E),b=Math.sqrt(e*e-R*R),x=0;f===0&&a===0?x=.5/t:f===n&&o===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let D=v/t,C=i+D*r;u.x=-b*Math.cos(C),u.y=R,u.z=b*Math.sin(C),y.push(u.x,u.y,u.z),d.copy(u).normalize(),T.push(d.x,d.y,d.z),m.push(D+x,1-w),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let w=h[f][M+1],E=h[f][M],R=h[f+1][M],b=h[f+1][M+1];(f!==0||a>0)&&g.push(w,E,b),(f!==n-1||o<Math.PI)&&g.push(E,R,b)}this.setIndex(g),this.setAttribute("position",new lt(y,3)),this.setAttribute("normal",new lt(T,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fi=class s extends Yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],u=[],d=new L,g=new L,y=new L;for(let T=0;T<=n;T++){let m=a+T/n*l;for(let f=0;f<=i;f++){let M=f/i*r;g.x=(e+t*Math.cos(m))*Math.cos(M),g.y=(e+t*Math.cos(m))*Math.sin(M),g.z=t*Math.sin(m),c.push(g.x,g.y,g.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),y.subVectors(g,d).normalize(),h.push(y.x,y.y,y.z),u.push(f/i),u.push(T/n)}}for(let T=1;T<=n;T++)for(let m=1;m<=i;m++){let f=(i+1)*T+m-1,M=(i+1)*(T-1)+m-1,w=(i+1)*(T-1)+m,E=(i+1)*T+m;o.push(f,M,E),o.push(M,w,E)}this.setIndex(o),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};kc={clone:yi,merge:Ut},lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yi(e.uniforms),this.uniformsGroups=ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Br=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Or=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hr=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Kn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zr=class extends Kn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:To,endingEnd:To}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case bo:r=e,l=2*t-n;break;case wo:r=i.length-2,l=t+i[r]-i[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case bo:a=e,o=2*n-t;break;case wo:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(n-t)/(i-t),T=y*y,m=T*y,f=-d*m+2*d*T-d*y,M=(1+d)*m+(-1.5-2*d)*T+(-.5+d)*y+1,w=(-1-g)*m+(1.5+g)*T+.5*y,E=g*m-g*T;for(let R=0;R!==l;++R)r[R]=f*a[h+R]+M*a[c+R]+w*a[o+R]+E*a[u+R];return r}},kr=class extends Kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},Gr=class extends Kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vr=class extends Kn{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let y=(n-t)/(i-t),T=1-y;for(let m=0;m!==l;++m)r[m]=a[c+m]*T+a[o+m]*y;return r}let d=l*2,g=e-1;for(let y=0;y!==l;++y){let T=a[c+y],m=a[o+y],f=g*d+y*2,M=u[f],w=u[f+1],E=e*d+y*2,R=h[E],b=h[E+1],x=uu(n,t,M,R,i);r[y]=Gc(x,T,w,b,m)}return r}};jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),mr(e.settings)&&(n.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case _r:t=this.InterpolantFactoryMethodSmooth;break;case Eo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return _r;case this.InterpolantFactoryMethodBezier:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;mr(this.settings)&&($l(this.settings.inTangents,e),$l(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;mr(this.settings)&&(Jl(this.settings.inTangents,e),Jl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Oe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(i!==void 0&&kh(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_r,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(i)o=!0;else{let u=l*n,d=u-n,g=u+n;for(let y=0;y!==n;++y){let T=t[u+y];if(T!==t[d+y]||T!==t[g+y]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,mr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=Rr;Qn=class extends jt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=cs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;Wr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Wr.prototype.ValueTypeName="color";Xr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="number";qr=class extends Kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(i-t),c=e*l;for(let h=c+l;c!==h;c+=4)_n.slerpFlat(r,0,a,c-l,a,c,o);return r}},As=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qr(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;jn=class extends jt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=cs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;Yr=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Yr.prototype.ValueTypeName="vector";Zr=class{constructor(e,t,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],y=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vc=new Zr,$r=class{constructor(e){this.manager=e!==void 0?e:Vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";Rs=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cs=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},So=new ft,Kl=new L,Ql=new L,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kl),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){So.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(So,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ki||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gr=new L,xr=new _n,mn=new L,Is=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gr,xr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gr,xr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,xr,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new L,jl=new ze,ec=new ze,Ht=class extends Is{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,jl,ec),t.subVectors(ec,jl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=class extends Is{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,l=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ao=class extends Jr{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ao}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bi=-90,Oi=1,qi=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht(Bi,Oi,e,t);i.layers=this.layers,this.add(i);let r=new Ht(Bi,Oi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Bi,Oi,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Bi,Oi,e,t);l.layers=this.layers,this.add(l);let o=new Ht(Bi,Oi,e,t);o.layers=this.layers,this.add(o);let c=new Ht(Bi,Oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,g),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Kr=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},il="\\[\\]\\.:\\/",du=new RegExp("["+il+"]","g"),sl="[^"+il+"]",fu="[^"+il.replace("\\.","")+"]",pu=/((?:WC+[\/:])*)/.source.replace("WC",sl),mu=/(WCOD+)?/.source.replace("WCOD",fu),gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),xu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),_u=new RegExp("^"+pu+mu+gu+xu+"$"),yu=["material","materials","bones","map"],Ro=class{constructor(e,t,n){let i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(du,"")}static parseTrackName(e){let t=_u.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Ro;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];u0=new Float32Array(1),Co=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function uh(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Su(s){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(o,d),s.bufferData(o,c,h),l.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=s.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){let h=o.array,u=o.updateRanges;if(s.bindBuffer(c,l),u.length===0)s.bufferSubData(c,0,h);else{u.sort((g,y)=>g.start-y.start);let d=0;for(let g=1;g<u.length;g++){let y=u[d],T=u[g];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++d,u[d]=T)}u.length=d+1;for(let g=0,y=u.length;g<y;g++){let T=u[g];s.bufferSubData(c,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(s.deleteBuffer(o.buffer),e.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:i,remove:r,update:a}}function sp(s,e,t,n,i,r){let a=new ke(0),l=i===!0?0:1,o,c,h=null,u=0,d=null;function g(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let E=M.backgroundBlurriness>0;w=e.get(w,E)}return w}function y(M){let w=!1,E=g(M);E===null?m(a,l):E&&E.isColor&&(m(E,1),w=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function T(M,w){let E=g(w);E&&E.isCubeTexture?(c===void 0&&(c=new X(new xe(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:yi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dh),c.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,(h!==E||u!==E.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(o===void 0&&(o=new X(new ui(2,2),new vn({name:"BackgroundMaterial",uniforms:yi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=E,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=Je.getTransfer(E.colorSpace)!==it,E.matrixAutoUpdate===!0&&E.updateMatrix(),o.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==s.toneMapping)&&(o.material.needsUpdate=!0,h=E,u=E.version,d=s.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function m(M,w){M.getRGB(za,nl(s)),t.buffers.color.setClear(za.r,za.g,za.b,w,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),l=w,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:y,addToRenderList:T,dispose:f}}function rp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function l(U,B,J,P,q){let j=!1,Z=u(U,P,J,B);r!==Z&&(r=Z,c(r.object)),j=g(U,P,J,q),j&&y(U,P,J,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(U,B,J,P),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function o(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,B,J,P){let q=P.wireframe===!0,j=n[B.id];j===void 0&&(j={},n[B.id]=j);let Z=U.isInstancedMesh===!0?U.id:0,re=j[Z];re===void 0&&(re={},j[Z]=re);let Q=re[J.id];Q===void 0&&(Q={},re[J.id]=Q);let ne=Q[q];return ne===void 0&&(ne=d(o()),Q[q]=ne),ne}function d(U){let B=[],J=[],P=[];for(let q=0;q<t;q++)B[q]=0,J[q]=0,P[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:J,attributeDivisors:P,object:U,attributes:{},index:null}}function g(U,B,J,P){let q=r.attributes,j=B.attributes,Z=0,re=J.getAttributes();for(let Q in re)if(re[Q].location>=0){let se=q[Q],Ee=j[Q];if(Ee===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function y(U,B,J,P){let q={},j=B.attributes,Z=0,re=J.getAttributes();for(let Q in re)if(re[Q].location>=0){let se=j[Q];se===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),q[Q]=Ee,Z++}r.attributes=q,r.attributesNum=Z,r.index=P}function T(){let U=r.newAttributes;for(let B=0,J=U.length;B<J;B++)U[B]=0}function m(U){f(U,0)}function f(U,B){let J=r.newAttributes,P=r.enabledAttributes,q=r.attributeDivisors;J[U]=1,P[U]===0&&(s.enableVertexAttribArray(U),P[U]=1),q[U]!==B&&(s.vertexAttribDivisor(U,B),q[U]=B)}function M(){let U=r.newAttributes,B=r.enabledAttributes;for(let J=0,P=B.length;J<P;J++)B[J]!==U[J]&&(s.disableVertexAttribArray(J),B[J]=0)}function w(U,B,J,P,q,j,Z){Z===!0?s.vertexAttribIPointer(U,B,J,q,j):s.vertexAttribPointer(U,B,J,P,q,j)}function E(U,B,J,P){T();let q=P.attributes,j=J.getAttributes(),Z=B.defaultAttributeValues;for(let re in j){let Q=j[re];if(Q.location>=0){let ne=q[re];if(ne===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,De=e.get(ne);if(De===void 0)continue;let ee=De.buffer,de=De.type,Se=De.bytesPerElement,Pe=de===s.INT||de===s.UNSIGNED_INT||ne.gpuType===na;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Ne=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,je=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ve=0;ve<Q.locationSize;ve++)f(Q.location+ve,_e.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ve=0;ve<Q.locationSize;ve++)m(Q.location+ve);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ve=0;ve<Q.locationSize;ve++)w(Q.location+ve,Ee/Q.locationSize,de,se,Ne*Se,(je+Ee/Q.locationSize*ve)*Se,Pe)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<Q.locationSize;_e++)f(Q.location+_e,ne.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<Q.locationSize;_e++)m(Q.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let _e=0;_e<Q.locationSize;_e++)w(Q.location+_e,Ee/Q.locationSize,de,se,Ee*Se,Ee/Q.locationSize*_e*Se,Pe)}}else if(Z!==void 0){let se=Z[re];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(Q.location,se);break;case 3:s.vertexAttrib3fv(Q.location,se);break;case 4:s.vertexAttrib4fv(Q.location,se);break;default:s.vertexAttrib1fv(Q.location,se)}}}}M()}function R(){D();for(let U in n){let B=n[U];for(let J in B){let P=B[J];for(let q in P){let j=P[q];for(let Z in j)h(j[Z].object),delete j[Z];delete P[q]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let J in B){let P=B[J];for(let q in P){let j=P[q];for(let Z in j)h(j[Z].object),delete j[Z];delete P[q]}}delete n[U.id]}function x(U){for(let B in n){let J=n[B];for(let P in J){let q=J[P];if(q[U.id]===void 0)continue;let j=q[U.id];for(let Z in j)h(j[Z].object),delete j[Z];delete q[U.id]}}}function v(U){for(let B in n){let J=n[B],P=U.isInstancedMesh===!0?U.id:0,q=J[P];if(q!==void 0){for(let j in q){let Z=q[j];for(let re in Z)h(Z[re].object),delete Z[re];delete q[j]}delete J[P],Object.keys(J).length===0&&delete n[B]}}}function D(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:D,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:m,disableUnusedAttributes:M}}function ap(s,e,t){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function op(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==pn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let v=x===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==$t&&x!==dn&&!v&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:E,maxSamples:R,samples:b}}function lp(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ln,l=new Ge,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||n!==0||i;return i=d,n=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,g){let y=u.clippingPlanes,T=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||y===null||y.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,E=f.clippingState||null;o.value=E,E=h(y,d,w,g);for(let R=0;R!==w;++R)E[R]=t[R];f.clippingState=E,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,g,y){let T=u!==null?u.length:0,m=null;if(T!==0){if(m=o.value,y!==!0||m===null){let f=g+T*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,E=g;w!==T;++w,E+=4)a.copy(u[w]).applyMatrix4(M,l),a.normal.toArray(m,E),m[E+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,m}}function Xc(s,e,t){return new Ws(s,{minFilter:Bn,generateMipmaps:e,type:fn,colorSpace:hs,depthBuffer:t})}function Xs(s,e,t){return new vn({name:s,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Vt,blending:pi,depthTest:!1,depthWrite:!1})}function pp(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`)}function mp(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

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
	`)}function gp(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hp}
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
	`)}function qc(){return Xs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yc(){return Xs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xp(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===jr||g===ea)if(e.has(d)){let y=e.get(d).texture;return l(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let T=new Ws(y.height);return T.fromEquirectangularTexture(s,d),e.set(d,T),d.addEventListener("dispose",c),l(T.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,y=g===jr||g===ea,T=g===gi||g===$i;if(y||T){let m=t.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Ga(s)),m=y?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return y&&M&&M.height>0||T&&M&&o(M)?(n===null&&(n=new Ga(s)),m=y?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,g){return g===jr?d.mapping=gi:g===ea&&(d.mapping=$i),d}function o(d){let g=0,y=6;for(let T=0;T<y;T++)d[T]!==void 0&&g++;return g===y}function c(d){let g=d.target;g.removeEventListener("dispose",c);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function _p(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ls("WebGLRenderer: "+n+" extension not supported."),i}}}function yp(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(y=>delete i[y]);function l(y){o(y.target)}function o(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",l),delete i[y.id],a.unregister(y);let T=r.get(y);T&&(e.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,T){return i[T.id]!==void 0||(T.addEventListener("dispose",l),i[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function h(y){let T=y.attributes;for(let m in T)e.update(T[m],s.ARRAY_BUFFER)}function u(y){let T=y.index,m=y.attributes.position,f=0;if(m===void 0)return;let M=T!==null?T.array.length:m.array.length/3-1,w=m.count>=65535?ys:_s,E=new w(Math.ceil(M/3)*6,1),R=E.array;if(T!==null){let x=T.array;f=T.version;for(let v=0,D=0;v<M;v+=3){let C=x[v+0],U=x[v+1],B=x[v+2];R[D++]=C,R[D++]=U,R[D++]=U,R[D++]=B,R[D++]=B,R[D++]=C}}else{f=m.version;for(let x=0,v=0;x<M;x+=3){let D=x+0,C=x+1,U=x+2;R[v++]=D,R[v++]=C,R[v++]=C,R[v++]=U,R[v++]=U,R[v++]=D}}E.version=f;let b=r.get(y);b&&e.remove(b),r.set(y,E)}function d(y){let T=r.get(y);if(T){let m=y.index;m!==null&&T.version<m.version&&u(y)}else u(y);return r.get(y)}function g(){for(let y in i){let T=i[y].deref();T!==void 0&&o(T)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function vp(s,e,t){let n;function i(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let T=0;for(let m=0;m<g;m++)T+=d[m];t.update(T,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Mp(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=l*(r/3);break;case s.LINES:t.lines+=l*(r/2);break;case s.LINE_STRIP:t.lines+=l*(r-1);break;case s.LINE_LOOP:t.lines+=l*r;break;case s.POINTS:t.points+=l*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sp(s,e,t){let n=new WeakMap,i=new pt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],w=0;g===!0&&(w=1),y===!0&&(w=2),T===!0&&(w=3);let E=l.attributes.position.count*w,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*R*4*u),x=new ps(b,E,R,u);x.type=dn,x.needsUpdate=!0;let v=w*4;for(let C=0;C<u;C++){let U=m[C],B=f[C],J=M[C],P=E*R*4*C;for(let q=0;q<U.count;q++){let j=q*v;g===!0&&(i.fromBufferAttribute(U,q),b[P+j+0]=i.x,b[P+j+1]=i.y,b[P+j+2]=i.z,b[P+j+3]=0),y===!0&&(i.fromBufferAttribute(B,q),b[P+j+4]=i.x,b[P+j+5]=i.y,b[P+j+6]=i.z,b[P+j+7]=0),T===!0&&(i.fromBufferAttribute(J,q),b[P+j+8]=i.x,b[P+j+9]=i.y,b[P+j+10]=i.z,b[P+j+11]=J.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new ze(E,R)},n.set(l,d),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let T=0;T<c.length;T++)g+=c[T];let y=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(s,"morphTargetBaseInfluence",y),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ep(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}function bp(s,e,t,n,i,r){let a=new Qt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Yt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new Br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new X(h,u),g=new Ps(-1,1,1,-1,0,1),y=null,T=null,m=!1,f,M=null,w=[],E=!1;this.setSize=function(R,b){a.setSize(R,b),l!==null&&l.setSize(R,b),o!==null&&o.setSize(R,b);for(let x=0;x<w.length;x++){let v=w[x];v.setSize&&v.setSize(R,b)}},this.setEffects=function(R){w=R,E=w.length>0&&w[0].isRenderPass===!0;let b=a.width,x=a.height;w.length>0&&l===null&&(l=new Qt(b,x,{type:fn,depthBuffer:!1,stencilBuffer:!1}),o=new Qt(b,x,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let v=i===!0&&w.some(D=>D.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Fn(b,x),r===!0&&(c.format=On,c.type=xi)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let D=0;D<w.length;D++){let C=w[D];C.setSize&&C.setSize(b,x),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(R,b){if(m||R.toneMapping===Mn&&w.length===0)return!1;if(M=b,b!==null){let x=b.width,v=b.height;(a.width!==x||a.height!==v)&&this.setSize(x,v)}return E===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=Mn,!0},this.hasRenderPass=function(){return E},this.end=function(R,b){R.toneMapping=f,m=!0;let x=a,v=l;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(R,v,x,b),C.needsSwap!==!1&&(x=v,v=v===l?o:l))}if(y!==R.outputColorSpace||T!==R.toneMapping){y=R.outputColorSpace,T=R.toneMapping,u.defines={},Je.getTransfer(y)===it&&(u.defines.SRGB_TRANSFER="");let D=Tp[T];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(M),R.render(d,g),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}function Qi(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Zc[i];if(r===void 0&&(r=new Float32Array(i),Zc[i]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,s[a].toArray(r,l)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wa(s,e){let t=$c[e];t===void 0&&(t=new Int32Array(e),$c[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function wp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ap(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function Rp(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function Cp(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function Ip(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Qc.set(n),s.uniformMatrix2fv(this.addr,!1,Qc),Et(t,n)}}function Pp(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Kc.set(n),s.uniformMatrix3fv(this.addr,!1,Kc),Et(t,n)}}function Lp(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Jc.set(n),s.uniformMatrix4fv(this.addr,!1,Jc),Et(t,n)}}function Dp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Np(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function Up(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function Fp(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function Bp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Op(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function Hp(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function zp(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function Xa(s){return s.version===0&&(s.compareFunction=jo,s.needsUpdate=!0),s}function kp(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xa(gh):r=mh,t.setTexture2D(e||r,i)}function Gp(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yh,i)}function Vp(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xa(xh):r=vh,t.setTextureCube(e||r,i)}function Wp(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_h,i)}function Xp(s){switch(s){case 5126:return wp;case 35664:return Ap;case 35665:return Rp;case 35666:return Cp;case 35674:return Ip;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Np;case 35668:case 35672:return Up;case 35669:case 35673:return Fp;case 5125:return Bp;case 36294:return Op;case 36295:return Hp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(s,e){s.uniform1fv(this.addr,e)}function Yp(s,e){let t=Qi(e,this.size,2);s.uniform2fv(this.addr,t)}function Zp(s,e){let t=Qi(e,this.size,3);s.uniform3fv(this.addr,t)}function $p(s,e){let t=Qi(e,this.size,4);s.uniform4fv(this.addr,t)}function Jp(s,e){let t=Qi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Kp(s,e){let t=Qi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qp(s,e){let t=Qi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jp(s,e){s.uniform1iv(this.addr,e)}function em(s,e){s.uniform2iv(this.addr,e)}function tm(s,e){s.uniform3iv(this.addr,e)}function nm(s,e){s.uniform4iv(this.addr,e)}function im(s,e){s.uniform1uiv(this.addr,e)}function sm(s,e){s.uniform2uiv(this.addr,e)}function rm(s,e){s.uniform3uiv(this.addr,e)}function am(s,e){s.uniform4uiv(this.addr,e)}function om(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Xa(gh):a=mh;for(let l=0;l!==i;++l)t.setTexture2D(e[l]||a,r[l])}function lm(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||yh,r[a])}function cm(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xa(xh):a=vh;for(let l=0;l!==i;++l)t.setTextureCube(e[l]||a,r[l])}function hm(s,e,t){let n=this.cache,i=e.length,r=Wa(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||_h,r[a])}function um(s){switch(s){case 5126:return qp;case 35664:return Yp;case 35665:return Zp;case 35666:return $p;case 35674:return Jp;case 35675:return Kp;case 35676:return Qp;case 5124:case 35670:return jp;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function jc(s,e){s.seq.push(e),s.map[e.id]=e}function dm(s,e,t){let n=s.name,i=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),a=ol.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){jc(t,c===void 0?new cl(l,s,e):new hl(l,s,e));break}else{let u=t.map[l];u===void 0&&(u=new ul(l),jc(t,u)),t=u}}}function eh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function mm(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}function gm(s){Je._getMatrix(th,Je.workingColorSpace,s);let e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case us:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function nh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mm(s.getShaderSource(e),l)}else return r}function xm(s,e){let t=gm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ym(s,e){let t=_m[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vm(){Je.getLuminanceCoefficients(ka);let s=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function Sm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Em(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:l}}return t}function Vs(s){return s!==""}function ih(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function dl(s){return s.replace(Tm,bm)}function bm(s,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dl(t)}function rh(s){return s.replace(wm,Am)}function Am(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ah(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cm(s){return Rm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Pm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Im[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Dm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Lm[s.combine]||"ENVMAP_BLENDING_NONE"}function Nm(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Cm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pm(t),u=Dm(t),d=Mm(t),g=Sm(r),y=i.createProgram(),T,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),m.length>0&&(m+=`
`)):(T=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),m=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Mn?ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),a=dl(a),a=ih(a,t),a=sh(a,t),l=dl(l),l=ih(l,t),l=sh(l,t),a=rh(a),l=rh(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,T=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",t.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=f+T+a,w=f+m+l,E=eh(i,i.VERTEX_SHADER,M),R=eh(i,i.FRAGMENT_SHADER,w);i.attachShader(y,E),i.attachShader(y,R),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function b(C){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(y)||"",B=i.getShaderInfoLog(E)||"",J=i.getShaderInfoLog(R)||"",P=U.trim(),q=B.trim(),j=J.trim(),Z=!0,re=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,E,R);else{let Q=nh(i,E,"vertex"),ne=nh(i,R,"fragment");Oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Q+`
`+ne)}else P!==""?Ue("WebGLProgram: Program Info Log:",P):(q===""||j==="")&&(re=!1);re&&(C.diagnostics={runnable:Z,programLog:P,vertexShader:{log:q,prefix:T},fragmentShader:{log:j,prefix:m}})}i.deleteShader(E),i.deleteShader(R),x=new Ki(i,y),v=Em(i,y)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(y,fm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=R,this}function Fm(s){return s===ti||s===zs||s===ks}function Bm(s,e,t,n,i,r){let a=new ms,l=new fl,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return o.add(x),x===0?"uv":`uv${x}`}function y(x,v,D,C,U,B){let J=C.fog,P=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||q,j),re=d[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let De,ee,de,Se;if(re){let pe=En[re];De=pe.vertexShader,ee=pe.fragmentShader}else{De=x.vertexShader,ee=x.fragmentShader;let pe=l.getVertexShaderStage(x),Ye=l.getFragmentShaderStage(x);l.update(x,pe,Ye),de=pe.id,Se=Ye.id}let Pe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,je=U.isBatchedMesh===!0,ve=!!x.map,Ce=!!x.matcap,He=!!Z,Ie=He&&Z.isPMREMTexture===!0,tt=!!x.aoMap,st=!!x.lightMap,gt=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,en=!!x.displacementMap,yt=!!x.emissiveMap,Wt=!!x.metalnessMap,Xt=!!x.roughnessMap,Ft=x.anisotropy>0,F=x.clearcoat>0,qt=x.diffuseRoughness>0,ct=x.dispersion>0,at=x.retroreflectivity>0,ge=x.iridescence>0,xt=x.sheen>0,Le=x.transmission>0,Fe=Ft&&!!x.anisotropyMap,_=F&&!!x.clearcoatMap,p=F&&!!x.clearcoatNormalMap,I=F&&!!x.clearcoatRoughnessMap,W=qt&&!!x.diffuseRoughnessMap,z=ge&&!!x.iridescenceMap,K=ge&&!!x.iridescenceThicknessMap,te=xt&&!!x.sheenColorMap,H=xt&&!!x.sheenRoughnessMap,O=!!x.specularMap,ie=!!x.specularColorMap,A=!!x.specularIntensityMap,k=Le&&!!x.transmissionMap,Y=Le&&!!x.thicknessMap,he=!!x.gradientMap,oe=!!x.alphaMap,ue=x.alphaTest>0,Te=!!x.alphaHash,Ve=!!x.extensions,le=Mn;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=s.toneMapping);let ce=Ie?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Be={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:ee,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:je,batchingColor:je&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:Ce,envMap:He,envMapMode:He&&Z.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?ce.length-1:null,envMapSize:Ie?ce[0].width:null,aoMap:tt,lightMap:st,bumpMap:gt,normalMap:rt,displacementMap:en,emissiveMap:yt,normalMapObjectSpace:rt&&x.normalMapType===bc,normalMapTangentSpace:rt&&x.normalMapType===Oa,packedNormalMap:rt&&x.normalMapType===Oa&&Fm(x.normalMap.format),metalnessMap:Wt,roughnessMap:Xt,anisotropy:Ft,anisotropyMap:Fe,clearcoat:F,clearcoatMap:_,clearcoatNormalMap:p,clearcoatRoughnessMap:I,diffuseRoughness:qt,diffuseRoughnessMap:W,dispersion:ct,retroreflection:at,iridescence:ge,iridescenceMap:z,iridescenceThicknessMap:K,sheen:xt,sheenColorMap:te,sheenRoughnessMap:H,specularMap:O,specularColorMap:ie,specularIntensityMap:A,transmission:Le,transmissionMap:k,thicknessMap:Y,gradientMap:he,opaque:x.transparent===!1&&x.blending===Zi&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Te,combine:x.combine,mapUv:ve&&g(x.map.channel),aoMapUv:tt&&g(x.aoMap.channel),lightMapUv:st&&g(x.lightMap.channel),bumpMapUv:gt&&g(x.bumpMap.channel),normalMapUv:rt&&g(x.normalMap.channel),displacementMapUv:en&&g(x.displacementMap.channel),emissiveMapUv:yt&&g(x.emissiveMap.channel),metalnessMapUv:Wt&&g(x.metalnessMap.channel),roughnessMapUv:Xt&&g(x.roughnessMap.channel),anisotropyMapUv:Fe&&g(x.anisotropyMap.channel),clearcoatMapUv:_&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:p&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:H&&g(x.sheenRoughnessMap.channel),specularMapUv:O&&g(x.specularMap.channel),specularColorMapUv:ie&&g(x.specularColorMap.channel),specularIntensityMapUv:A&&g(x.specularIntensityMap.channel),transmissionMapUv:k&&g(x.transmissionMap.channel),thicknessMapUv:Y&&g(x.thicknessMap.channel),alphaMapUv:oe&&g(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(rt||Ft),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(ve||oe),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&Je.getTransfer(x.map.colorSpace)===it,decodeVideoTextureEmissive:yt&&x.emissiveMap.isVideoTexture===!0&&Je.getTransfer(x.emissiveMap.colorSpace)===it,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===Vt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=o.has(1),Be.vertexUv2s=o.has(2),Be.vertexUv3s=o.has(3),o.clear(),Be}function T(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)v.push(D),v.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(v,x),f(v,x),v.push(s.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function f(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let v=d[x.type],D;if(v){let C=En[v];D=kc.clone(C.uniforms)}else D=x.uniforms;return D}function w(x,v){let D=h.get(v);return D!==void 0?++D.usedTimes:(D=new Nm(s,v,x,i),c.push(D),h.set(v,D)),D}function E(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function b(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:b}}function Om(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Hm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function lh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,y,T,m,f){let M=s[e];return M===void 0?(M={id:d.id,object:d,geometry:g,material:y,materialVariant:a(d),groupOrder:T,renderOrder:d.renderOrder,z:m,group:f},s[e]=M):(M.id=d.id,M.object=d,M.geometry=g,M.material=y,M.materialVariant=a(d),M.groupOrder=T,M.renderOrder=d.renderOrder,M.z=m,M.group=f),e++,M}function o(d,g,y,T,m,f,M){M.reversedDepth===!0&&(m=-m);let w=l(d,g,y,T,m,f);y.transmission>0?n.push(w):y.transparent===!0?i.push(w):t.push(w)}function c(d,g,y,T,m,f){let M=l(d,g,y,T,m,f);y.transmission>0?n.unshift(M):y.transparent===!0?i.unshift(M):t.unshift(M)}function h(d,g){t.length>1&&t.sort(d||Hm),n.length>1&&n.sort(g||oh),i.length>1&&i.sort(g||oh)}function u(){for(let d=e,g=s.length;d<g;d++){let y=s[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:h}}function zm(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new lh,s.set(n,[a])):i>=r.length?(a=new lh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function km(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ke};break;case"SpotLight":t={position:new L,direction:new L,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Gm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function Wm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xm(s){let e=new km,t=Gm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new ft,a=new ft;function l(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let g=0,y=0,T=0,m=0,f=0,M=0,w=0,E=0,R=0,b=0,x=0,v=0,D=0,C=0;c.sort(Wm);for(let B=0,J=c.length;B<J;B++){let P=c[B],q=P.color,j=P.intensity,Z=P.distance,re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ti?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=q.r*j,u+=q.g*j,d+=q.b*j;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(P.sh.coefficients[Q],j);C++}else if(P.isSunLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[y]=se,n.sunShadowMap[y]=re;let Ee=ne.getViewportCount();for(let De=0;De<Ee;De++)n.sunShadowMatrix[T+De]=ne.getMatrix(De),n.sunShadowCascade[T+De]=ne._cascadeData[De];T+=Ee,y++}n.sun[g]=Q,g++}else if(P.isDirectionalLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=P.shadow.matrix,R++}n.directional[m]=Q,m++}else if(P.isSpotLight){let Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(q).multiplyScalar(j),Q.distance=Z,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[M]=Q;let ne=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,ne.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[M]=ne.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[M]=se,n.spotShadowMap[M]=re,x++}M++}else if(P.isRectAreaLight){let Q=e.get(P);Q.color.copy(q).multiplyScalar(j),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=Q,w++}else if(P.isPointLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[f]=se,n.pointShadowMap[f]=re,n.pointShadowMatrix[f]=P.shadow.matrix,b++}n.point[f]=Q,f++}else if(P.isHemisphereLight){let Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(j),Q.groundColor.copy(P.groundColor).multiplyScalar(j),n.hemi[E]=Q,E++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==g||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==M||U.rectAreaLength!==w||U.hemiLength!==E||U.numSunShadows!==y||U.numDirectionalShadows!==R||U.numPointShadows!==b||U.numSpotShadows!==x||U.numSpotMaps!==v||U.numLightProbes!==C)&&(n.sun.length=g,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=f,n.hemi.length=E,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-D,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,U.sunLength=g,U.directionalLength=m,U.pointLength=f,U.spotLength=M,U.rectAreaLength=w,U.hemiLength=E,U.numSunShadows=y,U.numDirectionalShadows=R,U.numPointShadows=b,U.numSpotShadows=x,U.numSpotMaps=v,U.numLightProbes=C,n.version=Vm++)}function o(c,h){let u=0,d=0,g=0,y=0,T=0,m=0,f=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let E=c[M];if(E.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),u++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(f),d++}else if(E.isSpotLight){let R=n.spot[y];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(f),y++}else if(E.isRectAreaLight){let R=n.rectArea[T];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(E.isPointLight){let R=n.point[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),g++}else if(E.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:l,setupView:o,state:n}}function ch(s){let e=new Xm(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function qm(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),l;return a===void 0?(l=new ch(s),e.set(i,[l])):r>=a.length?(l=new ch(s),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}function Km(s,e,t){let n=new $n,i=new ze,r=new ze,a=new pt,l=new Or,o=new Hr,c={},h=t.maxTextureSize,u={[ei]:Vt,[Vt]:ei,[Nt]:Nt},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Ym,fragmentShader:Zm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new Yt;y.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new X(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let f=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Qr&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),B=s.state;B.setBlending(pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=f!==this.type;J&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(q=>q.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,q=b.length;P<q;P++){let j=b[P],Z=j.shadow;if(Z===void 0){Ue("WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let re=Z.getFrameExtents();i.multiply(re),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,Z.mapSize.y=r.y));let Q=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||J===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Yi){if(j.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Qt(i.x,i.y,{format:ti,type:fn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),Z.map.texture.name=j.name+".shadowMap",Z.map.depthTexture=new Fn(i.x,i.y,dn),Z.map.depthTexture.name=j.name+".shadowMapDepth",Z.map.depthTexture.format=Dn,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=At,Z.map.depthTexture.magFilter=At}else j.isPointLight?(Z.map=new Ws(i.x),Z.map.depthTexture=new Ss(i.x,un)):(Z.map=new Qt(i.x,i.y),Z.map.depthTexture=new Fn(i.x,i.y,un)),Z.map.depthTexture.name=j.name+".shadowMap",Z.map.depthTexture.format=Dn,this.type===Ds?(Z.map.depthTexture.compareFunction=Q?Qo:Ko,Z.map.depthTexture.minFilter=zt,Z.map.depthTexture.magFilter=zt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=At,Z.map.depthTexture.magFilter=At);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let ne=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();j.isPointLight!==!0&&Z.updateMatrices(j,v);let se=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:v.layers;for(let Ee=0;Ee<ne;Ee++){let De=Z.getCamera(Ee);if(j.isPointLight){let ee=Z.camera,de=Z.matrix,Se=j.distance||ee.far;Se!==ee.far&&(ee.far=Se,ee.updateProjectionMatrix()),Gs.setFromMatrixPosition(j.matrixWorld),ee.position.copy(Gs),ll.copy(ee.position),ll.add($m[Ee]),ee.up.copy(Jm[Ee]),ee.lookAt(ll),ee.updateMatrixWorld(),de.makeTranslation(-Gs.x,-Gs.y,-Gs.z),hh.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(hh,ee.coordinateSystem,ee.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(Z.map),s.clear());let ee=Z.getViewport(Ee);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),B.viewport(a)}n=Z.getFrustum(Ee),E(x,v,De,j,se,this.type)}Z.isPointLightShadow!==!0&&this.type===Yi&&M(Z,v),Z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(D,C,U)};function M(b,x){let v=e.update(T);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qt(i.x,i.y,{format:ti,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,v,d,T,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,v,g,T,null)}function w(b,x,v,D){let C=null,U=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=v.isPointLight===!0?o:l,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,J=x.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let q=P[J];q===void 0&&(q=C.clone(),P[J]=q,x.addEventListener("dispose",R)),C=q}if(C.visible=x.visible,C.wireframe=x.wireframe,D===Yi?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=s.properties.get(C);B.light=v}return C}function E(b,x,v,D,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Yi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let P=e.update(b),q=b.material;if(Array.isArray(q)){let j=P.groups;for(let Z=0,re=j.length;Z<re;Z++){let Q=j[Z],ne=q[Q.materialIndex];if(ne&&ne.visible){let se=w(b,ne,D,U);b.onBeforeShadow(s,b,x,v,P,se,Q),s.renderBufferDirect(v,null,P,se,b,Q),b.onAfterShadow(s,b,x,v,P,se,Q)}}}else if(q.visible){let j=w(b,q,D,U);b.onBeforeShadow(s,b,x,v,P,j,null),s.renderBufferDirect(v,null,P,j,b,null),b.onAfterShadow(s,b,x,v,P,j,null)}}let J=b.children;for(let P=0,q=J.length;P<q;P++)E(J[P],x,v,D,C,U)}function R(b){b.target.removeEventListener("dispose",R);for(let v in c){let D=c[v],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Qm(s,e){function t(){let A=!1,k=new pt,Y=null,he=new pt(0,0,0,0);return{setMask:function(oe){Y!==oe&&!A&&(s.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){A=oe},setClear:function(oe,ue,Te,Ve,le){le===!0&&(oe*=Ve,ue*=Ve,Te*=Ve),k.set(oe,ue,Te,Ve),he.equals(k)===!1&&(s.clearColor(oe,ue,Te,Ve),he.copy(k))},reset:function(){A=!1,Y=null,he.set(-1,0,0,0)}}}function n(){let A=!1,k=!1,Y=null,he=null,oe=null;return{setReversed:function(ue){if(k!==ue){let Te=e.get("EXT_clip_control");ue?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),k=ue;let Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return k},setTest:function(ue){ue?_e(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!A&&(s.depthMask(ue),Y=ue)},setFunc:function(ue){if(k&&(ue=Uc[ue]),he!==ue){switch(ue){case vr:s.depthFunc(s.NEVER);break;case Mr:s.depthFunc(s.ALWAYS);break;case Sr:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case Er:s.depthFunc(s.EQUAL);break;case Tr:s.depthFunc(s.GEQUAL);break;case br:s.depthFunc(s.GREATER);break;case wr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=ue}},setLocked:function(ue){A=ue},setClear:function(ue){oe!==ue&&(oe=ue,k&&(ue=1-ue),s.clearDepth(ue))},reset:function(){A=!1,Y=null,he=null,oe=null,k=!1}}}function i(){let A=!1,k=null,Y=null,he=null,oe=null,ue=null,Te=null,Ve=null,le=null;return{setTest:function(ce){A||(ce?_e(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(ce){k!==ce&&!A&&(s.stencilMask(ce),k=ce)},setFunc:function(ce,Be,pe){(Y!==ce||he!==Be||oe!==pe)&&(s.stencilFunc(ce,Be,pe),Y=ce,he=Be,oe=pe)},setOp:function(ce,Be,pe){(ue!==ce||Te!==Be||Ve!==pe)&&(s.stencilOp(ce,Be,pe),ue=ce,Te=Be,Ve=pe)},setLocked:function(ce){A=ce},setClear:function(ce){le!==ce&&(s.clearStencil(ce),le=ce)},reset:function(){A=!1,k=null,Y=null,he=null,oe=null,ue=null,Te=null,Ve=null,le=null}}}let r=new t,a=new n,l=new i,o={},c=new WeakMap,h={},u={},d={},g=new WeakMap,y=[],T=null,m=!1,f=null,M=null,w=null,E=null,R=null,b=null,x=null,v=new ke(0,0,0),D=0,C=!1,U=null,B=null,J=null,P=null,q=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=re>=2);let ne=null,se={},Ee=s.getParameter(s.SCISSOR_BOX),De=s.getParameter(s.VIEWPORT),ee=new pt().fromArray(Ee),de=new pt().fromArray(De);function Se(A,k,Y,he){let oe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(A,ue),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<Y;Te++)A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY?s.texImage3D(k,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,oe):s.texImage2D(k+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,oe);return ue}let Pe={};Pe[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),_e(s.DEPTH_TEST),a.setFunc(zi),gt(!1),rt(Io),_e(s.CULL_FACE),tt(pi);function _e(A){h[A]!==!0&&(s.enable(A),h[A]=!0)}function Ne(A){h[A]!==!1&&(s.disable(A),h[A]=!1)}function je(A,k){return d[A]!==k?(s.bindFramebuffer(A,k),d[A]=k,A===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=k),A===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=k),!0):!1}function ve(A,k){let Y=y,he=!1;if(A){Y=g.get(k),Y===void 0&&(Y=[],g.set(k,Y));let oe=A.textures;if(Y.length!==oe.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Te=oe.length;ue<Te;ue++)Y[ue]=s.COLOR_ATTACHMENT0+ue;Y.length=oe.length,he=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,he=!0);he&&s.drawBuffers(Y)}function Ce(A){return T!==A?(s.useProgram(A),T=A,!0):!1}let He={[mi]:s.FUNC_ADD,[sc]:s.FUNC_SUBTRACT,[rc]:s.FUNC_REVERSE_SUBTRACT};He[ac]=s.MIN,He[oc]=s.MAX;let Ie={[lc]:s.ZERO,[cc]:s.ONE,[hc]:s.SRC_COLOR,[No]:s.SRC_ALPHA,[gc]:s.SRC_ALPHA_SATURATE,[pc]:s.DST_COLOR,[dc]:s.DST_ALPHA,[uc]:s.ONE_MINUS_SRC_COLOR,[Uo]:s.ONE_MINUS_SRC_ALPHA,[mc]:s.ONE_MINUS_DST_COLOR,[fc]:s.ONE_MINUS_DST_ALPHA,[xc]:s.CONSTANT_COLOR,[_c]:s.ONE_MINUS_CONSTANT_COLOR,[yc]:s.CONSTANT_ALPHA,[vc]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(A,k,Y,he,oe,ue,Te,Ve,le,ce){if(A===pi){m===!0&&(Ne(s.BLEND),m=!1);return}if(m===!1&&(_e(s.BLEND),m=!0),A!==ic){if(A!==f||ce!==C){if((M!==mi||R!==mi)&&(s.blendEquation(s.FUNC_ADD),M=mi,R=mi),ce)switch(A){case Zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFunc(s.ONE,s.ONE);break;case Lo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Do:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",A);break}else switch(A){case Zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Po:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lo:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",A);break}w=null,E=null,b=null,x=null,v.set(0,0,0),D=0,f=A,C=ce}return}oe=oe||k,ue=ue||Y,Te=Te||he,(k!==M||oe!==R)&&(s.blendEquationSeparate(He[k],He[oe]),M=k,R=oe),(Y!==w||he!==E||ue!==b||Te!==x)&&(s.blendFuncSeparate(Ie[Y],Ie[he],Ie[ue],Ie[Te]),w=Y,E=he,b=ue,x=Te),(Ve.equals(v)===!1||le!==D)&&(s.blendColor(Ve.r,Ve.g,Ve.b,le),v.copy(Ve),D=le),f=A,C=!1}function st(A,k){A.side===Nt?Ne(s.CULL_FACE):_e(s.CULL_FACE);let Y=A.side===Vt;k&&(Y=!Y),gt(Y),A.blending===Zi&&A.transparent===!1?tt(pi):tt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let he=A.stencilWrite;l.setTest(he),he&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),yt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(A){U!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),U=A)}function rt(A){A!==tc?(_e(s.CULL_FACE),A!==B&&(A===Io?s.cullFace(s.BACK):A===nc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),B=A}function en(A){A!==J&&(Z&&s.lineWidth(A),J=A)}function yt(A,k,Y){A?(_e(s.POLYGON_OFFSET_FILL),(P!==k||q!==Y)&&(P=k,q=Y,a.getReversed()&&(k=-k,Y=-Y),s.polygonOffset(k,Y))):Ne(s.POLYGON_OFFSET_FILL)}function Wt(A){A?_e(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function Xt(A){A===void 0&&(A=s.TEXTURE0+j-1),ne!==A&&(s.activeTexture(A),ne=A)}function Ft(A,k,Y){Y===void 0&&(ne===null?Y=s.TEXTURE0+j-1:Y=ne);let he=se[Y];he===void 0&&(he={type:void 0,texture:void 0},se[Y]=he),(he.type!==A||he.texture!==k)&&(ne!==Y&&(s.activeTexture(Y),ne=Y),s.bindTexture(A,k||Pe[A]),he.type=A,he.texture=k)}function F(){let A=se[ne];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function qt(){try{s.compressedTexImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function at(){try{s.texSubImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function ge(){try{s.texSubImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function xt(){try{s.compressedTexSubImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function Fe(){try{s.texStorage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function _(){try{s.texStorage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function p(){try{s.texImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function I(){try{s.texImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function W(A){return u[A]!==void 0?u[A]:s.getParameter(A)}function z(A,k){u[A]!==k&&(s.pixelStorei(A,k),u[A]=k)}function K(A){ee.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),ee.copy(A))}function te(A){de.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),de.copy(A))}function H(A,k){let Y=c.get(k);Y===void 0&&(Y=new WeakMap,c.set(k,Y));let he=Y.get(A);he===void 0&&(he=s.getUniformBlockIndex(k,A.name),s.uniformBlockBinding(k,he,he),Y.set(A,he))}function O(A,k,Y){let oe=c.get(k).get(A);o[oe]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,oe,Y),o[oe]=Y)}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,se={},d={},o={},g=new WeakMap,y=[],T=null,m=!1,f=null,M=null,w=null,E=null,R=null,b=null,x=null,v=new ke(0,0,0),D=0,C=!1,U=null,B=null,J=null,P=null,q=null,ee.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:_e,disable:Ne,bindFramebuffer:je,drawBuffers:ve,useProgram:Ce,setBlending:tt,setMaterial:st,setFlipSided:gt,setCullFace:rt,setLineWidth:en,setPolygonOffset:yt,setScissorTest:Wt,activeTexture:Xt,bindTexture:Ft,unbindTexture:F,compressedTexImage2D:qt,compressedTexImage3D:ct,texImage2D:p,texImage3D:I,pixelStorei:z,getParameter:W,updateUBOMapping:H,uniformBlockBinding:O,texStorage2D:Fe,texStorage3D:_,texSubImage2D:at,texSubImage3D:ge,compressedTexSubImage2D:xt,compressedTexSubImage3D:Le,scissor:K,viewport:te,reset:ie}}function jm(s,e,t,n,i,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,u=new Set,d,g=new WeakMap,y=new Set,T=new FinalizationRegistry(_=>y.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(_,p){return m?new OffscreenCanvas(_,p):ds("canvas")}function M(_,p,I){let W=1,z=Fe(_);if((z.width>I||z.height>I)&&(W=I/Math.max(z.width,z.height)),W<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let K=Math.floor(W*z.width),te=Math.floor(W*z.height);d===void 0&&(d=f(K,te));let H=p?f(K,te):d;return H.width=K,H.height=te,H.getContext("2d").drawImage(_,0,0,K,te),Ue("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+te+")."),H}else return"data"in _&&Ue("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),_;return _}function w(_){return _.generateMipmaps}function E(_){s.generateMipmap(_)}function R(_){return _.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?s.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(_,p,I,W,z,K=!1){if(_!==null){if(s[_]!==void 0)return s[_];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let te;W&&(te=e.get("EXT_texture_norm16"),te||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=p;if(p===s.RED&&(I===s.FLOAT&&(H=s.R32F),I===s.HALF_FLOAT&&(H=s.R16F),I===s.UNSIGNED_BYTE&&(H=s.R8),I===s.UNSIGNED_SHORT&&te&&(H=te.R16_EXT),I===s.SHORT&&te&&(H=te.R16_SNORM_EXT)),p===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&(H=s.R8UI),I===s.UNSIGNED_SHORT&&(H=s.R16UI),I===s.UNSIGNED_INT&&(H=s.R32UI),I===s.BYTE&&(H=s.R8I),I===s.SHORT&&(H=s.R16I),I===s.INT&&(H=s.R32I)),p===s.RG&&(I===s.FLOAT&&(H=s.RG32F),I===s.HALF_FLOAT&&(H=s.RG16F),I===s.UNSIGNED_BYTE&&(H=s.RG8),I===s.UNSIGNED_SHORT&&te&&(H=te.RG16_EXT),I===s.SHORT&&te&&(H=te.RG16_SNORM_EXT)),p===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&(H=s.RG8UI),I===s.UNSIGNED_SHORT&&(H=s.RG16UI),I===s.UNSIGNED_INT&&(H=s.RG32UI),I===s.BYTE&&(H=s.RG8I),I===s.SHORT&&(H=s.RG16I),I===s.INT&&(H=s.RG32I)),p===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&(H=s.RGB8UI),I===s.UNSIGNED_SHORT&&(H=s.RGB16UI),I===s.UNSIGNED_INT&&(H=s.RGB32UI),I===s.BYTE&&(H=s.RGB8I),I===s.SHORT&&(H=s.RGB16I),I===s.INT&&(H=s.RGB32I)),p===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),I===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),I===s.UNSIGNED_INT&&(H=s.RGBA32UI),I===s.BYTE&&(H=s.RGBA8I),I===s.SHORT&&(H=s.RGBA16I),I===s.INT&&(H=s.RGBA32I)),p===s.RGB&&(I===s.UNSIGNED_SHORT&&te&&(H=te.RGB16_EXT),I===s.SHORT&&te&&(H=te.RGB16_SNORM_EXT),I===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),I===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),p===s.RGBA){let O=K?us:Je.getTransfer(z);I===s.FLOAT&&(H=s.RGBA32F),I===s.HALF_FLOAT&&(H=s.RGBA16F),I===s.UNSIGNED_BYTE&&(H=O===it?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT&&te&&(H=te.RGBA16_EXT),I===s.SHORT&&te&&(H=te.RGBA16_SNORM_EXT),I===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(_,p){let I;return _?p===null||p===un||p===xi?I=s.DEPTH24_STENCIL8:p===dn?I=s.DEPTH32F_STENCIL8:p===Ji&&(I=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===un||p===xi?I=s.DEPTH_COMPONENT24:p===dn?I=s.DEPTH_COMPONENT32F:p===Ji&&(I=s.DEPTH_COMPONENT16),I}function v(_,p){return w(_)===!0||_.isFramebufferTexture&&_.minFilter!==At&&_.minFilter!==zt?Math.log2(Math.max(p.width,p.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?p.mipmaps.length:1}function D(_){let p=new WeakRef(_);n.get(_).__ref=p,y.add(p),T.register(_,p,p)}function C(_){let p=n.get(_).__ref;p!==void 0&&(y.delete(p),T.unregister(p))}function U(_){J(_.target)}function B(_){P(_.target)}function J(_){_.removeEventListener("dispose",U),C(_),j(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function P(_){_.removeEventListener("dispose",B),C(_),re(_)}function q(){for(let _ of y){let p=_.deref();p!==void 0&&(p.isRenderTarget===!0?P(p):J(p))}y.clear(),u.clear()}function j(_){let p=n.get(_);if(p.__webglInit===void 0)return;let I=_.source,W=g.get(I);if(W){let z=W[p.__cacheKey];z.usedTimes--,z.usedTimes===0&&Z(_),Object.keys(W).length===0&&g.delete(I)}n.remove(_)}function Z(_){let p=n.get(_);s.deleteTexture(p.__webglTexture);let I=_.source,W=g.get(I);delete W[p.__cacheKey],a.memory.textures--}function re(_){let p=n.get(_);p.__depthDisposeCallback&&p.__depthDisposeCallback();let I=_.depthTexture;if(I&&I.renderTarget===_&&J(I),_.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(p.__webglFramebuffer[z]))for(let K=0;K<p.__webglFramebuffer[z].length;K++)s.deleteFramebuffer(p.__webglFramebuffer[z][K]);else s.deleteFramebuffer(p.__webglFramebuffer[z]);p.__webglDepthbuffer&&s.deleteRenderbuffer(p.__webglDepthbuffer[z])}else{if(Array.isArray(p.__webglFramebuffer))for(let z=0;z<p.__webglFramebuffer.length;z++)s.deleteFramebuffer(p.__webglFramebuffer[z]);else s.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&s.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&s.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let z=0;z<p.__webglColorRenderbuffer.length;z++)p.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(p.__webglColorRenderbuffer[z]);p.__webglDepthRenderbuffer&&s.deleteRenderbuffer(p.__webglDepthRenderbuffer)}let W=_.textures;for(let z=0,K=W.length;z<K;z++){let te=n.get(W[z]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(W[z])}n.remove(_)}let Q=0;function ne(){Q=0}function se(){return Q}function Ee(_){Q=_}function De(){let _=Q;return _>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+i.maxTextures),Q+=1,_}function ee(_){let p=[];return p.push(_.wrapS),p.push(_.wrapT),p.push(_.wrapR||0),p.push(_.magFilter),p.push(_.minFilter),p.push(_.anisotropy),p.push(_.internalFormat),p.push(_.format),p.push(_.type),p.push(_.generateMipmaps),p.push(_.mipmapsAutoUpdate),p.push(_.premultiplyAlpha),p.push(_.flipY),p.push(_.unpackAlignment),p.push(_.colorSpace),p.join()}function de(_,p){let I=n.get(_);if(_.isVideoTexture&&xt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&I.__version!==_.version){let W=_.image;if(W===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{st(I,_,p);return}}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+p)}function Se(_,p){let I=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){st(I,_,p);return}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+p)}function Pe(_,p){let I=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){st(I,_,p);return}t.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+p)}function _e(_,p){let I=n.get(_);if(_.version>0&&I.__version!==_.version){gt(I,_,p);return}t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+p)}let Ne={[hi]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},je={[At]:s.NEAREST,[Ec]:s.NEAREST_MIPMAP_NEAREST,[Us]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[ta]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},ve={[Ac]:s.NEVER,[jo]:s.ALWAYS,[Rc]:s.LESS,[Ko]:s.LEQUAL,[Cc]:s.EQUAL,[Qo]:s.GEQUAL,[Ic]:s.GREATER,[Pc]:s.NOTEQUAL};function Ce(_,p){if(p.type===dn&&e.has("OES_texture_float_linear")===!1&&(p.magFilter===zt||p.magFilter===ta||p.magFilter===Us||p.magFilter===Bn||p.minFilter===zt||p.minFilter===ta||p.minFilter===Us||p.minFilter===Bn)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(_,s.TEXTURE_WRAP_S,Ne[p.wrapS]),s.texParameteri(_,s.TEXTURE_WRAP_T,Ne[p.wrapT]),(_===s.TEXTURE_3D||_===s.TEXTURE_2D_ARRAY)&&s.texParameteri(_,s.TEXTURE_WRAP_R,Ne[p.wrapR]),s.texParameteri(_,s.TEXTURE_MAG_FILTER,je[p.magFilter]),s.texParameteri(_,s.TEXTURE_MIN_FILTER,je[p.minFilter]),p.compareFunction&&(s.texParameteri(_,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(_,s.TEXTURE_COMPARE_FUNC,ve[p.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===At||p.minFilter!==Us&&p.minFilter!==Bn||p.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||n.get(p).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");s.texParameterf(_,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,i.getMaxAnisotropy())),n.get(p).__currentAnisotropy=p.anisotropy}}}function He(_,p){let I=!1;_.__webglInit===void 0&&(_.__webglInit=!0,p.addEventListener("dispose",U),D(p));let W=p.source,z=g.get(W);z===void 0&&(z={},g.set(W,z));let K=ee(p);if(K!==_.__cacheKey){z[K]===void 0&&(z[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,I=!0),z[K].usedTimes++;let te=z[_.__cacheKey];te!==void 0&&(z[_.__cacheKey].usedTimes--,te.usedTimes===0&&Z(p)),_.__cacheKey=K,_.__webglTexture=z[K].texture}return I}function Ie(_,p,I){return Math.floor(Math.floor(_/I)/p)}function tt(_,p,I,W){let K=_.updateRanges;if(K.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,p.width,p.height,I,W,p.data);else{K.sort((A,k)=>A.start-k.start);let te=0;for(let A=1;A<K.length;A++){let k=K[te],Y=K[A],he=k.start+k.count,oe=Ie(Y.start,p.width,4),ue=Ie(k.start,p.width,4);Y.start<=he+1&&oe===ue&&Ie(Y.start+Y.count-1,p.width,4)===oe?k.count=Math.max(k.count,Y.start+Y.count-k.start):(++te,K[te]=Y)}K.length=te+1;let H=t.getParameter(s.UNPACK_ROW_LENGTH),O=t.getParameter(s.UNPACK_SKIP_PIXELS),ie=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,p.width);for(let A=0,k=K.length;A<k;A++){let Y=K[A],he=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ue=he%p.width,Te=Math.floor(he/p.width),Ve=oe,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(s.TEXTURE_2D,0,ue,Te,Ve,le,I,W,p.data)}_.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,H),t.pixelStorei(s.UNPACK_SKIP_PIXELS,O),t.pixelStorei(s.UNPACK_SKIP_ROWS,ie)}}function st(_,p,I){let W=s.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),p.isData3DTexture&&(W=s.TEXTURE_3D);let z=He(_,p),K=p.source;t.bindTexture(W,_.__webglTexture,s.TEXTURE0+I);let te=n.get(K);if(K.version!==te.__version||z===!0){if(t.activeTexture(s.TEXTURE0+I),(typeof ImageBitmap<"u"&&p.image instanceof ImageBitmap)===!1){let le=Je.getPrimaries(Je.workingColorSpace),ce=p.colorSpace===Hn?null:Je.getPrimaries(p.colorSpace),Be=p.colorSpace===Hn||le===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,p.unpackAlignment);let O=M(p.image,!1,i.maxTextureSize);O=Le(p,O);let ie=r.convert(p.format,p.colorSpace),A=r.convert(p.type),k=b(p.internalFormat,ie,A,p.normalized,p.colorSpace,p.isVideoTexture);Ce(W,p);let Y,he=p.mipmaps,oe=p.isVideoTexture!==!0,ue=te.__version===void 0||z===!0,Te=K.dataReady,Ve=v(p,O);if(p.isDepthTexture)k=x(p.format===On,p.type),ue&&(oe?t.texStorage2D(s.TEXTURE_2D,1,k,O.width,O.height):t.texImage2D(s.TEXTURE_2D,0,k,O.width,O.height,0,ie,A,null));else if(p.isDataTexture)if(he.length>0){oe&&ue&&t.texStorage2D(s.TEXTURE_2D,Ve,k,he[0].width,he[0].height);for(let le=0,ce=he.length;le<ce;le++)Y=he[le],oe?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ie,A,Y.data):t.texImage2D(s.TEXTURE_2D,le,k,Y.width,Y.height,0,ie,A,Y.data);p.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(s.TEXTURE_2D,Ve,k,O.width,O.height),Te&&tt(p,O,ie,A)):t.texImage2D(s.TEXTURE_2D,0,k,O.width,O.height,0,ie,A,O.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,k,he[0].width,he[0].height,O.depth);for(let le=0,ce=he.length;le<ce;le++)if(Y=he[le],p.format!==pn)if(ie!==null)if(oe){if(Te)if(p.layerUpdates.size>0){let Be=rl(Y.width,Y.height,p.format,p.type);for(let pe of p.layerUpdates){let Ye=Y.data.subarray(pe*Be/Y.data.BYTES_PER_ELEMENT,(pe+1)*Be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,pe,Y.width,Y.height,1,ie,Ye)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,O.depth,ie,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,k,Y.width,Y.height,O.depth,0,Y.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Te&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,O.depth,ie,A,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,k,Y.width,Y.height,O.depth,0,ie,A,Y.data);p.layerUpdates.size>0&&p.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(s.TEXTURE_2D,Ve,k,he[0].width,he[0].height);for(let le=0,ce=he.length;le<ce;le++)Y=he[le],p.format!==pn?ie!==null?oe?Te&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ie,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,le,k,Y.width,Y.height,0,Y.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Y.width,Y.height,ie,A,Y.data):t.texImage2D(s.TEXTURE_2D,le,k,Y.width,Y.height,0,ie,A,Y.data)}else if(p.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,k,O.width,O.height,O.depth),Te)if(p.layerUpdates.size>0){let le=rl(O.width,O.height,p.format,p.type);for(let ce of p.layerUpdates){let Be=O.data.subarray(ce*le/O.data.BYTES_PER_ELEMENT,(ce+1)*le/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,O.width,O.height,1,ie,A,Be)}p.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ie,A,O.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,O.width,O.height,O.depth,0,ie,A,O.data);else if(p.isData3DTexture)oe?(ue&&t.texStorage3D(s.TEXTURE_3D,Ve,k,O.width,O.height,O.depth),Te&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ie,A,O.data)):t.texImage3D(s.TEXTURE_3D,0,k,O.width,O.height,O.depth,0,ie,A,O.data);else if(p.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(s.TEXTURE_2D,Ve,k,O.width,O.height);else{let le=O.width,ce=O.height;for(let Be=0;Be<Ve;Be++)t.texImage2D(s.TEXTURE_2D,Be,k,le,ce,0,ie,A,null),le>>=1,ce>>=1}}else if(p.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),O.parentNode!==le){le.appendChild(O),u.add(p),le.onpaint=ce=>{let Be=ce.changedElements;for(let pe of u)Be.includes(pe.image)&&(pe.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,O);else{let Be=s.RGBA,pe=s.RGBA,Ye=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,pe,Ye,O)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&ue){let le=Fe(he[0]);t.texStorage2D(s.TEXTURE_2D,Ve,k,le.width,le.height)}for(let le=0,ce=he.length;le<ce;le++)Y=he[le],oe?Te&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,ie,A,Y):t.texImage2D(s.TEXTURE_2D,le,k,ie,A,Y);p.generateMipmaps=!1}else if(oe){if(ue){let le=Fe(O);t.texStorage2D(s.TEXTURE_2D,Ve,k,le.width,le.height)}Te&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie,A,O)}else t.texImage2D(s.TEXTURE_2D,0,k,ie,A,O);w(p)&&p.mipmapsAutoUpdate===!0&&E(W),te.__version=K.version,p.onUpdate&&p.onUpdate(p)}_.__version=p.version}function gt(_,p,I){if(p.image.length!==6)return;let W=He(_,p),z=p.source;t.bindTexture(s.TEXTURE_CUBE_MAP,_.__webglTexture,s.TEXTURE0+I);let K=n.get(z);if(z.version!==K.__version||W===!0){t.activeTexture(s.TEXTURE0+I);let te=Je.getPrimaries(Je.workingColorSpace),H=p.colorSpace===Hn?null:Je.getPrimaries(p.colorSpace),O=p.colorSpace===Hn||te===H?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,p.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ie=p.isCompressedTexture||p.image[0].isCompressedTexture,A=p.image[0]&&p.image[0].isDataTexture,k=[];for(let pe=0;pe<6;pe++)!ie&&!A?k[pe]=M(p.image[pe],!0,i.maxCubemapSize):k[pe]=A?p.image[pe].image:p.image[pe],k[pe]=Le(p,k[pe]);let Y=k[0],he=r.convert(p.format,p.colorSpace),oe=r.convert(p.type),ue=b(p.internalFormat,he,oe,p.normalized,p.colorSpace),Te=p.isVideoTexture!==!0,Ve=K.__version===void 0||W===!0,le=z.dataReady,ce=v(p,Y);Ce(s.TEXTURE_CUBE_MAP,p);let Be;if(p.isDepthTexture){if(ue=x(p.format===On,p.type),Ve)if(Te)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let pe=0;pe<6;pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,Y.width,Y.height,0,he,oe,null)}else if(ie){Te&&Ve&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ue,Y.width,Y.height);for(let pe=0;pe<6;pe++){Be=k[pe].mipmaps;for(let Ye=0;Ye<Be.length;Ye++){let _t=Be[Ye];p.format!==pn?he!==null?Te?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye,0,0,_t.width,_t.height,he,_t.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye,ue,_t.width,_t.height,0,_t.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye,0,0,_t.width,_t.height,he,oe,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye,ue,_t.width,_t.height,0,he,oe,_t.data)}}}else{if(Be=p.mipmaps,Te&&Ve){Be.length>0&&ce++;let pe=Fe(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ue,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(A){Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,k[pe].width,k[pe].height,he,oe,k[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,k[pe].width,k[pe].height,0,he,oe,k[pe].data);for(let Ye=0;Ye<Be.length;Ye++){let zn=Be[Ye].image[pe].image;Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye+1,0,0,zn.width,zn.height,he,oe,zn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye+1,ue,zn.width,zn.height,0,he,oe,zn.data)}}else{Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,he,oe,k[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,he,oe,k[pe]);for(let Ye=0;Ye<Be.length;Ye++){let _t=Be[Ye];Te?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye+1,0,0,he,oe,_t.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ye+1,ue,he,oe,_t.image[pe])}}}w(p)&&p.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),K.__version=z.version,p.onUpdate&&p.onUpdate(p)}_.__version=p.version}function rt(_,p,I,W,z,K){let te=r.convert(I.format,I.colorSpace),H=r.convert(I.type),O=b(I.internalFormat,te,H,I.normalized,I.colorSpace),ie=n.get(p),A=n.get(I);if(A.__renderTarget=p,!ie.__hasExternalTextures){let k=Math.max(1,p.width>>K),Y=Math.max(1,p.height>>K);z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?t.texImage3D(z,K,O,k,Y,p.depth,0,te,H,null):t.texImage2D(z,K,O,k,Y,0,te,H,null)}t.bindFramebuffer(s.FRAMEBUFFER,_),ge(p)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,z,A.__webglTexture,0,at(p)):(z===s.TEXTURE_2D||z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,z,A.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function en(_,p,I){if(s.bindRenderbuffer(s.RENDERBUFFER,_),p.depthBuffer){let W=p.depthTexture,z=W&&W.isDepthTexture?W.type:null,K=x(p.stencilBuffer,z),te=p.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(p)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(p),K,p.width,p.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(p),K,p.width,p.height):s.renderbufferStorage(s.RENDERBUFFER,K,p.width,p.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,_)}else{let W=p.textures;for(let z=0;z<W.length;z++){let K=W[z],te=r.convert(K.format,K.colorSpace),H=r.convert(K.type),O=b(K.internalFormat,te,H,K.normalized,K.colorSpace);ge(p)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at(p),O,p.width,p.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,at(p),O,p.width,p.height):s.renderbufferStorage(s.RENDERBUFFER,O,p.width,p.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(_,p,I){let W=p.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,_),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(p.depthTexture);z.__renderTarget=p;let K=W?p.depthTexture.image[0]:p.depthTexture.image;(!z.__webglTexture||K.width!==p.width||K.height!==p.height)&&(K.width=p.width,K.height=p.height,p.depthTexture.needsUpdate=!0),W?_e(p.depthTexture,0):de(p.depthTexture,0);let te=z.__webglTexture,H=at(p),O=W?s.TEXTURE_CUBE_MAP_POSITIVE_X+I:s.TEXTURE_2D,ie=p.depthTexture.format===On?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(p.depthTexture.format===Dn)ge(p)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,O,te,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,ie,O,te,0);else if(p.depthTexture.format===On)ge(p)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,O,te,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,ie,O,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(_){let p=n.get(_),I=_.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==_.depthTexture){let W=_.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),W){let z=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,W.removeEventListener("dispose",z)};W.addEventListener("dispose",z),p.__depthDisposeCallback=z}p.__boundDepthTexture=W}if(_.depthTexture&&!p.__autoAllocateDepthBuffer)if(I)for(let W=0;W<6;W++)yt(p.__webglFramebuffer[W],_,W);else _.texture.mipmaps.length>0?yt(p.__webglFramebuffer[0],_,0):yt(p.__webglFramebuffer,_,0);else if(I){p.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,p.__webglFramebuffer[W]),p.__webglDepthbuffer[W]===void 0)p.__webglDepthbuffer[W]=s.createRenderbuffer(),en(p.__webglDepthbuffer[W],_,!1);else{let z=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=p.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,K)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,p.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=s.createRenderbuffer(),en(p.__webglDepthbuffer,_,!1);else{let z=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=p.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(_,p,I){let W=n.get(_);p!==void 0&&rt(W.__webglFramebuffer,_,_.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&Wt(_)}function Ft(_){let p=_.texture,I=n.get(_),W=n.get(p);_.addEventListener("dispose",B),D(_);let z=_.textures,K=_.isWebGLCubeRenderTarget===!0,te=z.length>1;if(te||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=p.version,a.memory.textures++),K){I.__webglFramebuffer=[];for(let H=0;H<6;H++)if(p.mipmaps.length>0){I.__webglFramebuffer[H]=[];for(let O=0;O<p.mipmaps.length;O++)I.__webglFramebuffer[H][O]=s.createFramebuffer()}else I.__webglFramebuffer[H]=s.createFramebuffer()}else{if(p.mipmaps.length>0){I.__webglFramebuffer=[];for(let H=0;H<p.mipmaps.length;H++)I.__webglFramebuffer[H]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(te)for(let H=0,O=z.length;H<O;H++){let ie=n.get(z[H]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),a.memory.textures++)}if(_.samples>0&&ge(_)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let H=0;H<z.length;H++){let O=z[H];I.__webglColorRenderbuffer[H]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[H]);let ie=r.convert(O.format,O.colorSpace),A=r.convert(O.type),k=b(O.internalFormat,ie,A,O.normalized,O.colorSpace,_.isXRRenderTarget===!0),Y=at(_);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,k,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,I.__webglColorRenderbuffer[H])}s.bindRenderbuffer(s.RENDERBUFFER,null),_.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),en(I.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,p);for(let H=0;H<6;H++)if(p.mipmaps.length>0)for(let O=0;O<p.mipmaps.length;O++)rt(I.__webglFramebuffer[H][O],_,p,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+H,O);else rt(I.__webglFramebuffer[H],_,p,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);w(p)?E(s.TEXTURE_CUBE_MAP):p.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}else if(te){for(let H=0,O=z.length;H<O;H++){let ie=z[H],A=n.get(ie),k=s.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(k=_.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,A.__webglTexture),Ce(k,ie),rt(I.__webglFramebuffer,_,ie,s.COLOR_ATTACHMENT0+H,k,0),w(ie)&&E(k)}t.unbindTexture()}else{let H=s.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(H=_.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(H,W.__webglTexture),Ce(H,p),p.mipmaps.length>0)for(let O=0;O<p.mipmaps.length;O++)rt(I.__webglFramebuffer[O],_,p,s.COLOR_ATTACHMENT0,H,O);else rt(I.__webglFramebuffer,_,p,s.COLOR_ATTACHMENT0,H,0);w(p)?E(H):p.mipmaps.length>0&&s.texParameteri(H,s.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Wt(_)}function F(_){let p=_.textures;for(let I=0,W=p.length;I<W;I++){let z=p[I];if(w(z)&&z.mipmapsAutoUpdate===!0){let K=R(_),te=n.get(z).__webglTexture;t.bindTexture(K,te),E(K),t.unbindTexture()}}}let qt=[];function ct(_){if(_.samples>0){if(ge(_)===!1){let p=_.textures,I=_.width,W=_.height,z=s.COLOR_BUFFER_BIT,K=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=n.get(_),H=p.length>1;if(H)for(let ie=0;ie<p.length;ie++)t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ie=0;ie<p.length;ie++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(z|=s.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(z|=s.STENCIL_BUFFER_BIT)),H){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let A=n.get(p[ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,A,0)}s.blitFramebuffer(0,0,I,W,0,0,I,W,z,s.NEAREST),o===!0&&(qt.length=0,qt.push(s.COLOR_ATTACHMENT0+ie),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&qt.push(K),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),H)for(let ie=0;ie<p.length;ie++){t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,te.__webglColorRenderbuffer[ie]);let A=n.get(p[ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.TEXTURE_2D,A,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&o){let p=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[p])}}}function at(_){return Math.min(i.maxSamples,_.samples)}function ge(_){let p=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function xt(_){let p=a.render.frame;h.get(_)!==p&&(h.set(_,p),_.update())}function Le(_,p){let I=_.colorSpace,W=_.format,z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||I!==hs&&I!==Hn&&(Je.getTransfer(I)===it?(W!==pn||z!==$t)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",I)),p}function Fe(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=de,this.setTexture2DArray=Se,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=Xt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ge,this.dispose=q}function e0(s,e){function t(n,i=Hn){let r,a=Je.getTransfer(i);if(n===$t)return s.UNSIGNED_BYTE;if(n===ia)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qo)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yo)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wo)return s.BYTE;if(n===Xo)return s.SHORT;if(n===Ji)return s.UNSIGNED_SHORT;if(n===na)return s.INT;if(n===un)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===fn)return s.HALF_FLOAT;if(n===Zo)return s.ALPHA;if(n===$o)return s.RGB;if(n===pn)return s.RGBA;if(n===Dn)return s.DEPTH_COMPONENT;if(n===On)return s.DEPTH_STENCIL;if(n===Jo)return s.RED;if(n===ra)return s.RED_INTEGER;if(n===ti)return s.RG;if(n===aa)return s.RG_INTEGER;if(n===oa)return s.RGBA_INTEGER;if(n===Fs||n===Bs||n===Os||n===Hs)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ca||n===ha||n===ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===zs||n===xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===fa)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ma)return r.COMPRESSED_R11_EAC;if(n===ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zs)return r.COMPRESSED_RG11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_a||n===ya||n===va||n===Ma||n===Sa||n===Ea||n===Ta||n===ba||n===wa||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===Da||n===Na)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===La)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ua||n===Fa||n===ks||n===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function s0(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,nl(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,w,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&g(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),y(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),T(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?o(m,f,M,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Vt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Vt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),w=M.envMap,E=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(i0.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mh),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function o(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,M){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,f){f.matcap&&(m.matcap.value=f.matcap)}function T(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r0(s,e,t,n){let i={},r={};function a(M,w){let E=w.program;n.uniformBlockBinding(M,E,i[M.id])}function l(M,w){let E=i[M.id];E===void 0&&(y(M),E=o(M),i[M.id]=E,M.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(M,R);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function o(M){let w=s.createBuffer(),E=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,E,R),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(M){let w=i[M.id],E=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,x=E.length;b<x;b++){let v=E[b];if(Array.isArray(v))for(let D=0,C=v.length;D<C;D++)h(v[D],b,D,R);else h(v,b,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,w,E,R){if(d(M,w,E,R)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let D=0;D<x.length;D++){let C=x[D],U=T(C,!0);u(C,M.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,M.__data)}}function u(M,w,E){typeof M=="number"||typeof M=="boolean"?w[E]=M:M.isMatrix3?(w[E]=M.elements[0],w[E+1]=M.elements[1],w[E+2]=M.elements[2],w[E+3]=0,w[E+4]=M.elements[3],w[E+5]=M.elements[4],w[E+6]=M.elements[5],w[E+7]=0,w[E+8]=M.elements[6],w[E+9]=M.elements[7],w[E+10]=M.elements[8],w[E+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-E),E):M.toArray(w,E)}function d(M,w,E,R){let b=M.value,x=w+"_"+E;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let v=R[x],D=!1;for(let C=0;C<b.length;C++)g(b[C],v,C)===!0&&(D=!0);return D}return g(b,R,x)}function g(M,w,E){if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{let R=w[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function y(M){let w=M.uniforms,E=0,R=16;for(let x=0,v=w.length;x<v;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,U=D.length;C<U;C++){let B=D[C],J=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(w[x])||Array.isArray(B.value),q=E;for(let Z=0,re=J.length;Z<re;Z++){let Q=J[Z],ne=T(Q,P),se=E%R,Ee=se%ne.boundary,De=se+Ee;E+=Ee,De!==0&&R-De<ne.storage&&(E+=R-De),Z===0&&(q=E),E+=ne.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((E-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let b=E%R;return b>0&&(E+=R-b),M.__size=E,M.__cache={},this}function T(M,w){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(M){let w=M.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function f(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:l,dispose:f}}function o0(){return Sn===null&&(Sn=new Ur(a0,16,16,ti,fn),Sn.name="DFG_LUT",Sn.minFilter=zt,Sn.magFilter=zt,Sn.wrapS=gn,Sn.wrapT=gn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var Eu,Tu,bu,wu,Au,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Bu,Ou,Hu,zu,ku,Gu,Vu,Wu,Xu,qu,Yu,Zu,$u,Ju,Ku,Qu,ju,ed,td,nd,id,sd,rd,ad,od,ld,cd,hd,ud,dd,fd,pd,md,gd,xd,_d,yd,vd,Md,Sd,Ed,Td,bd,wd,Ad,Rd,Cd,Id,Pd,Ld,Dd,Nd,Ud,Fd,Bd,Od,Hd,zd,kd,Gd,Vd,Wd,Xd,qd,Yd,Zd,$d,Jd,Kd,Qd,jd,ef,tf,nf,sf,rf,af,of,lf,cf,hf,uf,df,ff,pf,mf,gf,xf,_f,yf,vf,Mf,Sf,Ef,Tf,bf,wf,Af,Rf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Bf,Of,Hf,zf,kf,Gf,Vf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,Qf,jf,ep,tp,np,qe,ye,En,za,ip,dh,Ws,Wc,cp,hp,fh,ph,up,dp,fp,Ga,Tp,mh,gh,xh,_h,yh,vh,Zc,$c,Jc,Kc,Qc,cl,hl,ul,ol,Ki,fm,pm,th,_m,ka,Tm,wm,Rm,Im,Lm,Um,fl,pl,Vm,Ym,Zm,$m,Jm,hh,Gs,ll,t0,n0,ml,gl,i0,Mh,a0,Sn,Va,vi=Gn(()=>{al();al();Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pu=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cd=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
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
#endif`,vd=`uniform sampler2D dfgLUT;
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
}`,Md=`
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Td=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ld=`#if defined( USE_POINTS_UV )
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
#endif`,Dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ud=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform float backgroundBlurriness;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`#include <common>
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
}`,If=`#if DEPTH_PACKING == 3200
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
}`,Pf=`#define DISTANCE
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
}`,Lf=`#define DISTANCE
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`uniform float scale;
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,Of=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,zf=`#define LAMBERT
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
}`,kf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Vf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define PHONG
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
}`,qf=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,Zf=`#define STANDARD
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
}`,$f=`#define TOON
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
}`,Jf=`#define TOON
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
}`,Kf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,tp=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:bu,alphamap_pars_fragment:wu,alphatest_fragment:Au,alphatest_pars_fragment:Ru,aomap_fragment:Cu,aomap_pars_fragment:Iu,batching_pars_vertex:Pu,batching_vertex:Lu,begin_vertex:Du,beginnormal_vertex:Nu,bsdfs:Uu,iridescence_fragment:Fu,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Ou,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:ku,color_fragment:Gu,color_pars_fragment:Vu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Zu,displacementmap_vertex:$u,emissivemap_fragment:Ju,emissivemap_pars_fragment:Ku,colorspace_fragment:Qu,colorspace_pars_fragment:ju,envmap_fragment:ed,envmap_common_pars_fragment:td,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:ad,fog_fragment:od,fog_pars_fragment:ld,gradientmap_pars_fragment:cd,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:dd,lights_pars_begin:fd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:xd,lights_phong_pars_fragment:_d,lights_physical_fragment:yd,lights_physical_pars_fragment:vd,lights_fragment_begin:Md,lights_fragment_maps:Sd,lights_fragment_end:Ed,lightprobes_pars_fragment:Td,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Ad,logdepthbuf_vertex:Rd,map_fragment:Cd,map_pars_fragment:Id,map_particle_fragment:Pd,map_particle_pars_fragment:Ld,metalnessmap_fragment:Dd,metalnessmap_pars_fragment:Nd,morphinstance_vertex:Ud,morphcolor_vertex:Fd,morphnormal_vertex:Bd,morphtarget_pars_vertex:Od,morphtarget_vertex:Hd,normal_fragment_begin:zd,normal_fragment_maps:kd,normal_pars_fragment:Gd,normal_pars_vertex:Vd,normal_vertex:Wd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:$d,opaque_fragment:Jd,packing:Kd,premultiplied_alpha_fragment:Qd,project_vertex:jd,dithering_fragment:ef,dithering_pars_fragment:tf,roughnessmap_fragment:nf,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:af,shadowmap_vertex:of,shadowmask_pars_fragment:lf,skinbase_vertex:cf,skinning_pars_vertex:hf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:ff,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:xf,transmission_pars_fragment:_f,uv_pars_fragment:yf,uv_pars_vertex:vf,uv_vertex:Mf,worldpos_vertex:Sf,background_vert:Ef,background_frag:Tf,backgroundCube_vert:bf,backgroundCube_frag:wf,cube_vert:Af,cube_frag:Rf,depth_vert:Cf,depth_frag:If,distance_vert:Pf,distance_frag:Lf,equirect_vert:Df,equirect_frag:Nf,linedashed_vert:Uf,linedashed_frag:Ff,meshbasic_vert:Bf,meshbasic_frag:Of,meshlambert_vert:Hf,meshlambert_frag:zf,meshmatcap_vert:kf,meshmatcap_frag:Gf,meshnormal_vert:Vf,meshnormal_frag:Wf,meshphong_vert:Xf,meshphong_frag:qf,meshphysical_vert:Yf,meshphysical_frag:Zf,meshtoon_vert:$f,meshtoon_frag:Jf,points_vert:Kf,points_frag:Qf,shadow_vert:jf,shadow_frag:ep,sprite_vert:tp,sprite_frag:np},ye={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},En={basic:{uniforms:Ut([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ut([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ut([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ut([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ut([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ut([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ut([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ut([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ut([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ut([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ut([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Ut([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Ut([ye.lights,ye.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};En.physical={uniforms:Ut([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};za={r:0,b:0,g:0},ip=new ft,dh=new Ge;dh.set(-1,0,0,0,1,0,0,0,1);Ws=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ms(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xe(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:pi});r.uniforms.tEquirect.value=t;let a=new X(i,r),l=t.minFilter;return t.minFilter===Bn&&(t.minFilter=zt),new qi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Wc=256,cp=3,hp=20,fh=256,ph=16,up=3,dp=new L,fp=new ke,Ga=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qi(1,10,null),this._boxMesh=new X(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:l=dp}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,y=o.autoClearStencil,T=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,T===null&&(e.background=o.getClearColor(fp));let m=new qi(n,i,h);return m.position.copy(l),m.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=y,e.background=T,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wc,Fc(e))}_fromTexture(e,t){e.mapping===gi||e.mapping===$i?this._setSize(e.image.length===0?Wc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xc(e,!1,!1),n=Math.log2(e)-cp;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gi||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pp(),this._integrationMaterial=mp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ph);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-up)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(fh*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gp());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};Tp={[Bo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Ns]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};mh=new kt,gh=new Fn(1,1),xh=new Ss(1),_h=new ps,yh=new Lr,vh=new Ms,Zc=[],$c=[],Jc=new Float32Array(16),Kc=new Float32Array(9),Qc=new Float32Array(4);cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xp(t.type)}},hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=um(t.type)}},ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(e,t[l.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;Ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);dm(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};fm=37297,pm=0;th=new Ge;_m={[Bo]:"Linear",[Oo]:"Reinhard",[Ho]:"Cineon",[Ns]:"ACESFilmic",[ko]:"AgX",[Go]:"Neutral",[zo]:"Custom"};ka=new L;Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Rm={[Ds]:"SHADOWMAP_TYPE_PCF",[Yi]:"SHADOWMAP_TYPE_VSM"};Im={[$i]:"ENVMAP_MODE_REFRACTION"};Lm={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[Mc]:"ENVMAP_BLENDING_MIX",[Sc]:"ENVMAP_BLENDING_ADD"};Um=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pl(e),t.set(e,n)),n}},pl=class{constructor(e){this.id=Um++,this.code=e,this.usedTimes=0}};Vm=0;Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zm=`uniform sampler2D shadow_pass;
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
}`,$m=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Jm=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hh=new ft,Gs=new L,ll=new L;t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends xn{constructor(e,t){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,g=null,y=null,T=typeof XRWebGLBinding<"u",m=new ml,f={},M=t.getContextAttributes(),w=null,E=null,R=[],b=[],x=new ze,v=null,D=null,C=new Ht;C.viewport=new pt;let U=new Ht;U.viewport=new pt;let B=[C,U],J=new Kr,P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=R[ee];return de===void 0&&(de=new Wi,R[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=R[ee];return de===void 0&&(de=new Wi,R[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=R[ee];return de===void 0&&(de=new Wi,R[ee]=de),de.getHandSpace()};function j(ee){let de=b.indexOf(ee.inputSource);if(de===-1)return;let Se=R[de];Se!==void 0&&(Se.update(ee.inputSource,ee.frame,c||a),Se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",re);for(let ee=0;ee<R.length;ee++){let de=b[ee];de!==null&&(b[ee]=null,R[ee].disconnect(de))}P=null,q=null,m.reset();for(let ee in f)delete f[ee];if(e.setRenderTarget(w),g=null,d=null,u=null,i=null,E=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),D!==null){let ee=D.camera;ee.fov=D.fov,ee.zoom=D.zoom,ee.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u===null&&T&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return y},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Pe=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=M.stencil?On:Dn,Pe=M.stencil?xi:un);let Ne={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ne),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Qt(d.textureWidth,d.textureHeight,{format:pn,type:$t,depthTexture:new Fn(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Qt(g.framebufferWidth,g.framebufferHeight,{format:pn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),De.setContext(i),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ee){for(let de=0;de<ee.removed.length;de++){let Se=ee.removed[de],Pe=b.indexOf(Se);Pe>=0&&(b[Pe]=null,R[Pe].disconnect(Se))}for(let de=0;de<ee.added.length;de++){let Se=ee.added[de],Pe=b.indexOf(Se);if(Pe===-1){for(let Ne=0;Ne<R.length;Ne++)if(Ne>=b.length){b.push(Se),Pe=Ne;break}else if(b[Ne]===null){b[Ne]=Se,Pe=Ne;break}if(Pe===-1)break}let _e=R[Pe];_e&&_e.connect(Se)}}function Q(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let de=ee.near,Se=ee.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),J.near=U.near=C.near=de,J.far=U.far=C.far=Se,(P!==J.near||q!==J.far)&&(i.updateRenderState({depthNear:J.near,depthFar:J.far}),P=J.near,q=J.far),J.layers.mask=ee.layers.mask|6,C.layers.mask=J.layers.mask&-5,U.layers.mask=J.layers.mask&-3;let Pe=ee.parent,_e=J.cameras;Q(J,Pe);for(let Ne=0;Ne<_e.length;Ne++)Q(_e[Ne],Pe);J.projectionMatrix.copy(C.projectionMatrix),J.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&ee.isPerspectiveCamera&&(D={camera:ee,fov:ee.fov,zoom:ee.zoom}),ne(ee,J,Pe)};function ne(ee,de,Se){Se===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(Se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Cr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(ee){o=ee,d!==null&&(d.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(ee){return f[ee]};let se=null;function Ee(ee,de){if(h=de.getViewerPose(c||a),y=de,h!==null){let Se=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Pe=!1;Se.length!==J.cameras.length&&(J.cameras.length=0,Pe=!0);for(let ve=0;ve<Se.length;ve++){let Ce=Se[ve],He=null;if(g!==null)He=g.getViewport(Ce);else{let tt=u.getViewSubImage(d,Ce);He=tt.viewport,ve===0&&(e.setRenderTargetTextures(E,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(E))}let Ie=B[ve];Ie===void 0&&(Ie=new Ht,Ie.layers.enable(ve),Ie.viewport=new pt,B[ve]=Ie),Ie.matrix.fromArray(Ce.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ce.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(He.x,He.y,He.width,He.height),ve===0&&(J.matrix.copy(Ie.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Pe===!0&&J.cameras.push(Ie)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&T){u=n.getBinding();let ve=u.getDepthInformation(Se[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,i.renderState)}if(_e&&_e.includes("camera-access")&&T){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<Se.length;ve++){let Ce=Se[ve].camera;if(Ce){let He=f[Ce];He||(He=new Es,f[Ce]=He);let Ie=u.getCameraImage(Ce);He.sourceTexture=Ie}}}}for(let Se=0;Se<R.length;Se++){let Pe=b[Se],_e=R[Se];Pe!==null&&_e!==void 0&&_e.update(Pe,de,c||a)}se&&se(ee,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),y=null}let De=new uh;De.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){se=ee},this.dispose=function(){}}},i0=new ft,Mh=new Ge;Mh.set(-1,0,0,0,1,0,0,0,1);a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;Va=class{constructor(e={}){let{canvas:t=Lc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:g=$t}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=g,m=new Set([oa,aa,ra]),f=new Set([$t,un,Ji,xi,ia,sa]),M=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},R=null,b=null,x=[],v=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,B=null,J=null,P=null,q=null;this._outputColorSpace=wt;let j=0,Z=0,re=null,Q=-1,ne=null,se=new pt,Ee=new pt,De=null,ee=new ke(0),de=0,Se=t.width,Pe=t.height,_e=1,Ne=null,je=null,ve=new pt(0,0,Se,Pe),Ce=new pt(0,0,Se,Pe),He=!1,Ie=new $n,tt=new Fr,st=!1,gt=!1,rt=new ft,en=new L,yt=new pt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Ft(){return re===null?_e:1}let F=n;function qt(S,N){return t.getContext(S,N)}let ct,at,ge,xt,Le,Fe,_,p,I,W,z,K,te,H,O,ie,A,k,Y,he,oe,ue,Te;try{let S={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){let N="webgl2";if(F=qt(N,S),F===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Oe("WebGLRenderer: "+S.message),S}function Ve(){ct=new _p(F),ct.init(),oe=new e0(F,ct),at=new op(F,ct,e,oe),ge=new Qm(F,ct),at.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),J=F.createFramebuffer(),P=F.createFramebuffer(),q=F.createFramebuffer(),xt=new Mp(F),Le=new Om,Fe=new jm(F,ct,ge,Le,at,oe,xt),_=new xp(C),p=new Su(F),ue=new rp(F,p),I=new yp(F,p,xt,ue),W=new Ep(F,I,p,ue,xt),k=new Sp(F,at,Fe),O=new lp(Le),z=new Bm(C,_,ct,at,ue,O),K=new s0(C,Le),te=new zm,H=new qm(ct),A=new sp(C,_,ge,W,y,o),ie=new Km(C,W,at),Te=new r0(F,xt,at,ge),Y=new ap(F,ct,xt),he=new vp(F,ct,xt),xt.programs=z.programs,C.capabilities=at,C.extensions=ct,C.properties=Le,C.renderLists=te,C.shadowMap=ie,C.state=ge,C.info=xt}T!==$t&&(D=new bp(T,t.width,t.height,l,i,r));let le=new gl(C,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(S){S!==void 0&&(_e=S,this.setSize(Se,Pe,!1))},this.getSize=function(S){return S.set(Se,Pe)},this.setSize=function(S,N,$=!0){if(le.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=S,Pe=N,t.width=Math.floor(S*_e),t.height=Math.floor(N*_e),$===!0&&(t.style.width=S+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Se*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(S,N,$){Se=S,Pe=N,_e=$,t.width=Math.floor(S*$),t.height=Math.floor(N*$),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(T===$t){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,N,$,G){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,N,$,G),ge.viewport(se.copy(ve).multiplyScalar(Ft()).round())},this.getScissor=function(S){return S.copy(Ce)},this.setScissor=function(S,N,$,G){S.isVector4?Ce.set(S.x,S.y,S.z,S.w):Ce.set(S,N,$,G),ge.scissor(Ee.copy(Ce).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(S){ge.setScissorTest(He=S)},this.setOpaqueSort=function(S){Ne=S},this.setTransparentSort=function(S){je=S},this.getClearColor=function(S){return S.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,$=!0){let G=0;if(S){let V=!1;if(re!==null){let me=re.texture.format;V=m.has(me)}if(V){let me=re.texture.type,be=f.has(me),fe=A.getClearColor(),Me=A.getClearAlpha(),Re=fe.r,We=fe.g,Ze=fe.b;be?(M[0]=Re,M[1]=We,M[2]=Ze,M[3]=Me,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=Re,w[1]=We,w[2]=Ze,w[3]=Me,F.clearBufferiv(F.COLOR,0,w))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),A.dispose(),te.dispose(),H.dispose(),Fe.dispose(),Le.dispose(),_.dispose(),W.dispose(),I.dispose(),ue.dispose(),Te.dispose(),z.dispose(),le.dispose(),le.removeEventListener("sessionstart",yl),le.removeEventListener("sessionend",vl),ii.stop()};function ce(S){S.preventDefault(),fs("WebGLRenderer: Context Lost."),U=!0}function Be(){fs("WebGLRenderer: Context Restored."),U=!1;let S=xt.autoReset,N=ie.enabled,$=ie.autoUpdate,G=ie.needsUpdate,V=ie.type;Ve(),xt.autoReset=S,ie.enabled=N,ie.autoUpdate=$,ie.needsUpdate=G,ie.type=V}function pe(S){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ye(S){let N=S.target;N.removeEventListener("dispose",Ye),_t(N)}function _t(S){zn(S),Le.remove(S)}function zn(S){let N=Le.get(S).programs;N!==void 0&&(N.forEach(function($){z.releaseProgram($)}),S.isShaderMaterial&&z.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,$,G,V,me){N===null&&(N=Wt);let be=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=Fh(S,N,$,G,V);ge.setMaterial(G,be);let Me=$.index,Re=1;if(G.wireframe===!0){if(Me=I.getWireframeAttribute($),Me===void 0)return;Re=2}let We=$.drawRange,Ze=$.attributes.position,we=We.start*Re,$e=(We.start+We.count)*Re;me!==null&&(we=Math.max(we,me.start*Re),$e=Math.min($e,(me.start+me.count)*Re)),Me!==null?(we=Math.max(we,0),$e=Math.min($e,Me.count)):Ze!=null&&(we=Math.max(we,0),$e=Math.min($e,Ze.count));let vt=$e-we;if(vt<0||vt===1/0)return;ue.setup(V,G,fe,$,Me);let ht,ot=Y;if(Me!==null&&(ht=p.get(Me),ot=he,ot.setIndex(ht)),V.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Ft()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(V.isLine){let It=G.linewidth;It===void 0&&(It=1),ge.setLineWidth(It*Ft()),V.isLineSegments?ot.setMode(F.LINES):V.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else V.isPoints?ot.setMode(F.POINTS):V.isSprite&&ot.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let It=V._multiDrawStarts,Ae=V._multiDrawCounts,Bt=V._multiDrawCount,nt=Me?p.get(Me).bytesPerElement:1,si=Le.get(G).currentProgram.getUniforms();for(let Pt=0;Pt<Bt;Pt++)si.setValue(F,"_gl_DrawID",Pt),ot.render(It[Pt]/nt,Ae[Pt])}else if(V.isInstancedMesh)ot.renderInstances(we,vt,V.count);else if($.isInstancedBufferGeometry){let It=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,It);ot.renderInstances(we,vt,Ae)}else ot.render(we,vt)};function _l(S,N,$,G){B!==null&&S.isNodeMaterial&&B.setObject(G,S),st===!0&&O.setState(S,$,!1),S.transparent===!0&&S.side===Nt&&S.forceSinglePass===!1?(S.side=Vt,S.needsUpdate=!0,es(S,N,G),S.side=ei,S.needsUpdate=!0,es(S,N,G),S.side=Nt):es(S,N,G)}this.compile=function(S,N,$=null){$===null&&($=S),B!==null&&B.renderStart(S,N,$),b=H.get($),b.init(N),v.push(b),$.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==$&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),gt=this.localClippingEnabled,st=O.init(this.clippingPlanes,gt),st===!0&&O.setGlobalState(this.clippingPlanes,N),B!==null&&ie.render(b.state.shadowsArray,$,N);let G=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let me=V.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){let fe=me[be];_l(fe,$,N,V),G.add(fe)}else _l(me,$,N,V),G.add(me)}),b=v.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(S,N,$=null){let G=this.compile(S,N,$);return new Promise(V=>{function me(){if(G.forEach(function(be){let Me=Le.get(be).currentProgram;(Me===void 0||Me.isReady())&&G.delete(be)}),G.size===0){V(S);return}setTimeout(me,10)}ct.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ka=null;function Nh(S){Ka&&Ka(S)}function yl(){ii.stop()}function vl(){ii.start()}let ii=new uh;ii.setAnimationLoop(Nh),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){Ka=S,le.setAnimationLoop(S),S===null?ii.stop():ii.start()},le.addEventListener("sessionstart",yl),le.addEventListener("sessionend",vl),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(S,N);let $=le.enabled===!0&&le.isPresenting===!0,G=D!==null&&(re===null||$)&&D.begin(C,re);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,re),b=H.get(S,v.length),b.init(N),b.state.textureUnits=Fe.getTextureUnits(),v.push(b),rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?tt.setFromArrayCamera(N):Ie.setFromProjectionMatrix(rt,nn,N.reversedDepth),gt=this.localClippingEnabled,st=O.init(this.clippingPlanes,gt),R=te.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let be=C.xr.getDepthSensingMesh();be!==null&&Qa(be,N,-1/0,C.sortObjects)}Qa(S,N,0,C.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(Ne,je),Xt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Xt&&A.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),st===!0&&O.beginShadows();let V=b.state.shadowsArray;if(ie.render(V,S,N),st===!0&&O.endShadows(),(G&&D.hasRenderPass())===!1){let be=R.opaque,fe=R.transmissive;if(b.setupLights(),N.isArrayCamera){let Me=N.cameras;if(fe.length>0)for(let Re=0,We=Me.length;Re<We;Re++){let Ze=Me[Re];Sl(be,fe,S,Ze)}Xt&&A.render(S);for(let Re=0,We=Me.length;Re<We;Re++){let Ze=Me[Re];Ml(R,S,Ze,Ze.viewport)}}else fe.length>0&&Sl(be,fe,S,N),Xt&&A.render(S),Ml(R,S,N)}re!==null&&Z===0&&(Fe.updateMultisampleRenderTarget(re),Fe.updateRenderTargetMipmap(re)),G&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),ue.resetDefaultState(),Q=-1,ne=null,v.pop(),v.length>0?(b=v[v.length-1],Fe.setTextureUnits(b.state.textureUnits),st===!0&&O.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function Qa(S,N,$,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let be=N.isArrayCamera?tt:Ie;if(!S.frustumCulled||S.intersectsFrustum(be)){G&&yt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(rt);let fe=W.update(S),Me=S.material;Me.visible&&R.push(S,fe,Me,$,yt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let be=N.isArrayCamera?tt:Ie;if(!S.frustumCulled||S.intersectsFrustum(be)){let fe=W.update(S),Me=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),yt.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),yt.copy(fe.boundingSphere.center)),yt.applyMatrix4(S.matrixWorld).applyMatrix4(rt)),Array.isArray(Me)){let Re=fe.groups;for(let We=0,Ze=Re.length;We<Ze;We++){let we=Re[We],$e=Me[we.materialIndex];$e&&$e.visible&&R.push(S,fe,$e,$,yt.z,we,N)}}else Me.visible&&R.push(S,fe,Me,$,yt.z,null,N)}}}let me=S.children;for(let be=0,fe=me.length;be<fe;be++)Qa(me[be],N,$,G)}function Ml(S,N,$,G){let{opaque:V,transmissive:me,transparent:be}=S;b.setupLightsView($),st===!0&&O.setGlobalState(C.clippingPlanes,$),G&&ge.viewport(se.copy(G)),V.length>0&&Ys(V,N,$),me.length>0&&Ys(me,N,$),be.length>0&&Ys(be,N,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Sl(S,N,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let we=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Qt(1,1,{generateMipmaps:!0,type:we?fn:$t,minFilter:Bn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let me=b.state.transmissionRenderTarget[G.id],be=G.viewport||se;me.setSize(be.z*C.transmissionResolutionScale,be.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(ee),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Xt&&A.render($);let We=C.toneMapping;C.toneMapping=Mn;let Ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),st===!0&&O.setGlobalState(C.clippingPlanes,G),Ys(S,$,G),Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let $e=0,vt=N.length;$e<vt;$e++){let ht=N[$e],{object:ot,geometry:It,material:Ae,group:Bt}=ht;if(Ae.side===Nt&&ot.layers.test(G.layers)){let nt=Ae.side;Ae.side=Vt,Ae.needsUpdate=!0,El(ot,$,G,It,Ae,Bt),Ae.side=nt,Ae.needsUpdate=!0,we=!0}}we===!0&&(Fe.updateMultisampleRenderTarget(me),Fe.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,Me,Re),C.setClearColor(ee,de),Ze!==void 0&&(G.viewport=Ze),C.toneMapping=We}function Ys(S,N,$){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,me=S.length;V<me;V++){let be=S[V],{object:fe,geometry:Me,group:Re}=be,We=be.material;We.allowOverride===!0&&G!==null&&(We=G),fe.layers.test($.layers)&&El(fe,N,$,Me,We,Re)}}function El(S,N,$,G,V,me){B!==null&&V.isNodeMaterial&&B.setObject(S,V),S.onBeforeRender(C,N,$,G,V,me),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,N,$,G,S,me),V.transparent===!0&&V.side===Nt&&V.forceSinglePass===!1?(V.side=Vt,V.needsUpdate=!0,C.renderBufferDirect($,N,G,V,S,me),V.side=ei,V.needsUpdate=!0,C.renderBufferDirect($,N,G,V,S,me),V.side=Nt):C.renderBufferDirect($,N,G,V,S,me),S.onAfterRender(C,N,$,G,V,me)}function Tl(S){let N=0;for(let $ of S)$.texture!==null&&N++;return N}function es(S,N,$){N.isScene!==!0&&(N=Wt);let G=Le.get(S),V=b.state.lights,me=b.state.shadowsArray,be=V.state.version,fe=z.getParameters(S,V.state,me,N,$,b.state.lightProbeGridArray),Me=z.getProgramCacheKey(fe),Re=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=_.get(S.envMap||G.environment,We),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",Ye),Re=new Map,G.programs=Re,G.programVariants=new Map);let Ze=Re.get(Me);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===be)return wl(S,fe),Ze}else fe.uniforms=z.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,$,fe),S.onBeforeCompile(fe,C),Ze=z.acquireProgram(fe,Me),Re.set(Me,Ze),G.uniforms=fe.uniforms;let we=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(we.clippingPlanes=O.uniform),wl(S,fe),G.needsLights=Oh(S),G.lightsStateVersion=be,G.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Tl(b.state.lightProbeGridArray),G.currentProgram=Ze,G.uniformsList=null,Ze}function Uh(S,N,$,G,V){let me=Le.get(S),be=me.currentProgram.id+","+G+","+V,fe=me.programVariants.get(be);return fe===void 0?(fe=es(S,N,$),me.programVariants.set(be,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=V),fe}function bl(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ki.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function wl(S,N){let $=Le.get(S);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Fh(S,N,$,G,V){N.isScene!==!0&&(N=Wt),Fe.resetTextureUnits();let me=N.fog,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,fe=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Je.workingColorSpace,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Re=_.get(G.envMap||be,Me),We=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ze=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!$.morphAttributes.position,$e=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color,ht=Mn;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ht=C.toneMapping);let ot=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,It=ot!==void 0?ot.length:0,Ae=Le.get(G),Bt=b.state.lights;if(st===!0&&(gt===!0||S!==ne)){let mt=S===ne&&G.id===Q;O.setState(G,S,mt)}let nt=!1,si=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Bt.state.version||V.isBatchedMesh&&Ae.batching===!1||!V.isBatchedMesh&&Ae.batching===!0||V.isBatchedMesh&&Ae.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ae.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ae.instancing===!1||!V.isInstancedMesh&&Ae.instancing===!0||V.isSkinnedMesh&&Ae.skinning===!1||!V.isSkinnedMesh&&Ae.skinning===!0||V.isInstancedMesh&&Ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ae.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ae.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ae.instancingMorph===!1&&V.morphTexture!==null||Ae.envMap!==Re||G.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==O.numPlanes||Ae.numIntersection!==O.numIntersection)||Ae.vertexAlphas!==We||Ae.vertexTangents!==Ze||Ae.morphTargets!==we||Ae.morphNormals!==$e||Ae.morphColors!==vt||Ae.morphTargetsCount!==It||Ae.numLightProbeGrids!==Tl(b.state.lightProbeGridArray)?nt=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==ht)&&(si=!0):(nt=!0,Ae.__version=G.version);let Pt=Ae.currentProgram;(nt===!0||si===!0)&&(Pt=si===!0?Uh(G,N,V,fe,ht):es(G,N,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Pt,Ae));let Zs=!1,kn=!1,ri=!1,et=Pt.getUniforms(),Rt=Ae.uniforms;if(ge.useProgram(Pt.program)&&(Zs=!0,kn=!0,ri=!0),G.id!==Q&&(Q=G.id,kn=!0),Zs||ne!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",S.projectionMatrix),et.setValue(F,"viewMatrix",S.matrixWorldInverse);let Tt=et.map.cameraPosition;Tt!==void 0&&Tt.setValue(F,en.setFromMatrixPosition(S.matrixWorld)),at.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&et.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),ne!==S&&(ne=S,kn=!0,ri=!0)}if(Ae.needsLights&&(Bt.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",Bt.state.sunShadowMap,Fe),Bt.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",Bt.state.directionalShadowMap,Fe),Bt.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",Bt.state.spotShadowMap,Fe),Bt.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",Bt.state.pointShadowMap,Fe)),V.isSkinnedMesh){et.setOptional(F,V,"bindMatrix"),et.setOptional(F,V,"bindMatrixInverse");let mt=V.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),et.setValue(F,"boneTexture",mt.boneTexture,Fe))}V.isBatchedMesh&&(et.setOptional(F,V,"batchingTexture"),et.setValue(F,"batchingTexture",V._matricesTexture,Fe),et.setOptional(F,V,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",V._indirectTexture,Fe),et.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",V._colorsTexture,Fe));let sn=$.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&k.update(V,$,Pt),(kn||Ae.receiveShadow!==V.receiveShadow)&&(Ae.receiveShadow=V.receiveShadow,et.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Rt.envMapIntensity.value=N.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=o0()),kn){if(et.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Bh(Rt,ri),me&&G.fog===!0&&K.refreshFogUniforms(Rt,me),K.refreshMaterialUniforms(Rt,G,_e,Pe,b.state.transmissionRenderTarget[S.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let mt=E,Tt=0;for(let bn of b.state.lightProbeGridArray)bn.texture!==null&&(mt.textures[Tt]=bn.texture,mt.min[Tt]=bn.boundingBox.min,mt.max[Tt]=bn.boundingBox.max,mt.resolution[Tt]=bn.resolution,Tt++);for(let bn in mt)mt[bn].length=Tt;Rt.probesSH.value=mt.textures,Rt.probesMin.value=mt.min,Rt.probesMax.value=mt.max,Rt.probesResolution.value=mt.resolution}Ki.upload(F,bl(Ae),Rt,Fe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ki.upload(F,bl(Ae),Rt,Fe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&et.setValue(F,"center",V.center),et.setValue(F,"modelViewMatrix",V.modelViewMatrix),et.setValue(F,"normalMatrix",V.normalMatrix),et.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let mt=G.uniformsGroups;for(let Tt=0,bn=mt.length;Tt<bn;Tt++){let Rl=mt[Tt];Te.update(Rl,Pt),Te.bind(Rl,Pt)}}return Pt}function Bh(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Oh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(S,N,$){let G=Le.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Le.get(S.texture).__webglTexture=N,Le.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let $=Le.get(S);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,$=0){re=S,j=N,Z=$;let G=null,V=!1,me=!1;if(S){let fe=Le.get(S);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(S.viewport),Ee.copy(S.scissor),De=S.scissorTest,ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(De),Q=-1;return}else if(fe.__webglFramebuffer===void 0)Fe.setupRenderTarget(S);else if(fe.__hasExternalTextures)Fe.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(fe.__boundDepthTexture!==We){if(We!==null&&Le.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Re=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Re[N])?G=Re[N][$]:G=Re[N],V=!0):S.samples>0&&Fe.useMultisampledRTT(S)===!1?G=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(Re)?G=Re[$]:G=Re,se.copy(S.viewport),Ee.copy(S.scissor),De=S.scissorTest}else se.copy(ve).multiplyScalar(_e).floor(),Ee.copy(Ce).multiplyScalar(_e).floor(),De=He;if($!==0&&(G=J),ge.bindFramebuffer(F.FRAMEBUFFER,G)&&ge.drawBuffers(S,G),ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(De),V){let fe=Le.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,$)}else if(me){let fe=N;for(let Me=0;Me<S.textures.length;Me++){let Re=Le.get(S.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Re.__webglTexture,$,fe)}}else if(S!==null&&$!==0){let fe=Le.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,$)}Q=-1};function Al(S){let N=Le.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=at.textureFormatReadable(S.format),N.__typeReadable=at.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,$,G,V,me,be,fe=0){if(!(S&&S.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me){ge.bindFramebuffer(F.FRAMEBUFFER,Me);try{let Re=S.textures[fe],We=Re.format,Ze=Re.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let we=Al(Re);if(we.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&$>=0&&$<=S.height-V&&F.readPixels(N,$,G,V,oe.convert(We),oe.convert(Ze),me)}finally{let Re=re!==null?Le.get(re).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,N,$,G,V,me,be,fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me)if(N>=0&&N<=S.width-G&&$>=0&&$<=S.height-V){ge.bindFramebuffer(F.FRAMEBUFFER,Me);let Re=S.textures[fe],We=Re.format,Ze=Re.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let we=Al(Re);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(N,$,G,V,oe.convert(We),oe.convert(Ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let vt=re!==null?Le.get(re).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,vt);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nc(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer($e),F.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,$=0){let G=Math.pow(2,-$),V=Math.floor(S.image.width*G),me=Math.floor(S.image.height*G),be=N!==null?N.x:0,fe=N!==null?N.y:0;Fe.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,be,fe,V,me),ge.unbindTexture()},this.copyTextureToTexture=function(S,N,$=null,G=null,V=0,me=0){let be,fe,Me,Re,We,Ze,we,$e,vt,ht=S.isCompressedTexture?S.mipmaps[me]:S.image;if($!==null)be=$.max.x-$.min.x,fe=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Re=$.min.x,We=$.min.y,Ze=$.isBox3?$.min.z:0;else{let et=Math.pow(2,-V);be=Math.floor(ht.width*et),fe=Math.floor(ht.height*et),S.isDataArrayTexture?Me=ht.depth:S.isData3DTexture?Me=Math.floor(ht.depth*et):Me=1,Re=0,We=0,Ze=0}G!==null?(we=G.x,$e=G.y,vt=G.z):(we=0,$e=0,vt=0);let ot=oe.convert(N.format),It=oe.convert(N.type),Ae;N.isData3DTexture?(Fe.setTexture3D(N,0),Ae=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Fe.setTexture2DArray(N,0),Ae=F.TEXTURE_2D_ARRAY):(Fe.setTexture2D(N,0),Ae=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Bt=ge.getParameter(F.UNPACK_ROW_LENGTH),nt=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),si=ge.getParameter(F.UNPACK_SKIP_PIXELS),Pt=ge.getParameter(F.UNPACK_SKIP_ROWS),Zs=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),ge.pixelStorei(F.UNPACK_SKIP_ROWS,We),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);let kn=S.isDataArrayTexture||S.isData3DTexture,ri=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let et=Le.get(S),Rt=Le.get(N),sn=Le.get(et.__renderTarget),mt=Le.get(Rt.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Tt=0;Tt<Me;Tt++)kn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,V,Ze+Tt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,me,vt+Tt)),F.blitFramebuffer(Re,We,Re+be,We+fe,we,$e,we+be,$e+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Le.has(S)){let et=Le.get(S),Rt=Le.get(N);ge.bindFramebuffer(F.READ_FRAMEBUFFER,P),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let sn=0;sn<Me;sn++)kn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,V,Ze+sn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,V),ri?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,me,vt+sn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,me),V!==0?F.blitFramebuffer(Re,We,Re+be,We+fe,we,$e,we+be,$e+fe,F.COLOR_BUFFER_BIT,F.NEAREST):ri?F.copyTexSubImage3D(Ae,me,we,$e,vt+sn,Re,We,be,fe):F.copyTexSubImage2D(Ae,me,we,$e,Re,We,be,fe);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ri?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Ae,me,we,$e,vt,be,fe,Me,ot,It,ht.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,me,we,$e,vt,be,fe,Me,ot,ht.data):F.texSubImage3D(Ae,me,we,$e,vt,be,fe,Me,ot,It,ht):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,we,$e,be,fe,ot,It,ht.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,we,$e,ht.width,ht.height,ot,ht.data):F.texSubImage2D(F.TEXTURE_2D,me,we,$e,be,fe,ot,It,ht);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Bt),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,si),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Pt),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,Zs),me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),ge.unbindTexture()},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&Fe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Fe.setTextureCube(S,0):S.isData3DTexture?Fe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Fe.setTexture2DArray(S,0):Fe.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){j=0,Z=0,re=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}});var qa,Sh=Gn(()=>{qa=class{constructor(){this.ctx=null,this.master=null,this.filter=null,this.muted=!1,this.slowMo=!1,this.bgmTimer=null,this.bgmStep=0,this.bgmMode="normal",this.noiseBuffer=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.filter=this.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=18e3,this.master=this.ctx.createGain(),this.master.gain.value=.42,this.filter.connect(this.master),this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate;this.noiseBuffer=this.ctx.createBuffer(1,t*2,t);let n=this.noiseBuffer.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;this.startBGM()}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.04)}setSlowMo(e){this.slowMo=e,this.filter&&this.ctx&&this.filter.frequency.setTargetAtTime(e?850:18e3,this.ctx.currentTime,.08)}setBgmMode(e){this.bgmMode=e}startBGM(){this.bgmTimer&&clearInterval(this.bgmTimer);let e=()=>{if(!this.ctx||this.ctx.state!=="running"||this.muted)return;let t=this.ctx.currentTime,n=this.bgmStep++;if(this.bgmMode==="eclipse"){if(n%8===0){let o=[55,51.91,49,46.25],c=o[n/8%o.length];[c,c*1.5,c*2.378].forEach((h,u)=>{let d=this.ctx.createOscillator(),g=this.ctx.createGain();d.type=u===0?"sawtooth":"triangle",d.frequency.setValueAtTime(h,t),g.gain.setValueAtTime(.001,t),g.gain.linearRampToValueAtTime(u===0?.09:.045,t+.4),g.gain.exponentialRampToValueAtTime(.001,t+2.3),d.connect(g),g.connect(this.filter),d.start(t),d.stop(t+2.35)})}return}let i=this.bgmMode==="chaos"?[130.81,155.56,174.61,185,196,233.08,174.61,146.83]:[110,110,130.81,146.83,164.81,146.83,130.81,98],r=this.bgmMode==="chaos"?[523.25,622.25,783.99,698.46,880,587.33,932.33,523.25]:[440,0,523.25,587.33,659.25,0,587.33,392],a=this.slowMo?.55:1;if(n%2===0){let o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=this.bgmMode==="chaos"?"sawtooth":"triangle",o.frequency.setValueAtTime(i[n/2%i.length]*a,t),c.gain.setValueAtTime(.085,t),c.gain.exponentialRampToValueAtTime(.001,t+.18),o.connect(c),c.connect(this.filter),o.start(t),o.stop(t+.19)}let l=r[n%r.length];if(l>0){let o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(l*a,t),o.frequency.exponentialRampToValueAtTime(l*a*1.015,t+.08),c.gain.setValueAtTime(.055,t),c.gain.exponentialRampToValueAtTime(.001,t+.13),o.connect(c),c.connect(this.filter),o.start(t),o.stop(t+.14)}};this.bgmTimer=setInterval(e,220)}playScreech(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=e?290:720,i=this.slowMo?.55:1,r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(n*.68*i,t),r.frequency.exponentialRampToValueAtTime(n*1.65*i,t+.09),r.frequency.setValueAtTime(n*1.52*i,t+.28),r.frequency.exponentialRampToValueAtTime(n*.55*i,t+.62),a.type="square",a.frequency.setValueAtTime(e?22:44,t),l.gain.setValueAtTime(n*.22,t),a.connect(l),l.connect(r.frequency),o.type="bandpass",o.frequency.setValueAtTime(n*1.9*i,t),o.Q.value=3.2,c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.45,t+.03),c.gain.setValueAtTime(.42,t+.34),c.gain.exponentialRampToValueAtTime(.001,t+.68),r.connect(o),o.connect(c),c.connect(this.filter),r.start(t),a.start(t),r.stop(t+.7),a.stop(t+.7);let h=this.ctx.createOscillator(),u=this.ctx.createGain();h.type="sine",h.frequency.setValueAtTime(140*i,t),h.frequency.exponentialRampToValueAtTime(34*i,t+.35),u.gain.setValueAtTime(.42,t),u.gain.exponentialRampToValueAtTime(.001,t+.38),h.connect(u),u.connect(this.filter),h.start(t),h.stop(t+.4)}playHeadbutt(e=1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.slowMo?.6:1,i=this.ctx.createOscillator(),r=this.ctx.createGain();if(i.type="triangle",i.frequency.setValueAtTime(185*n,t),i.frequency.exponentialRampToValueAtTime(38*n,t+.16),r.gain.setValueAtTime(Math.min(.55,.35*e),t),r.gain.exponentialRampToValueAtTime(.001,t+.18),i.connect(r),r.connect(this.filter),i.start(t),i.stop(t+.2),this.noiseBuffer){let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;let l=this.ctx.createGain(),o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1100*n,l.gain.setValueAtTime(.28*Math.min(1.3,e),t),l.gain.exponentialRampToValueAtTime(.001,t+.11),a.connect(o),o.connect(l),l.connect(this.filter),a.start(t),a.stop(t+.12)}}playExplosion(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=e?1.35:.72,i=this.slowMo?.55:1;if(this.noiseBuffer){let l=this.ctx.createBufferSource();l.buffer=this.noiseBuffer;let o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime((e?1600:1200)*i,t),o.frequency.exponentialRampToValueAtTime(95,t+n);let c=this.ctx.createGain();c.gain.setValueAtTime(e?.68:.45,t),c.gain.exponentialRampToValueAtTime(.001,t+n),l.connect(o),o.connect(c),c.connect(this.filter),l.start(t),l.stop(t+n+.05)}let r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime((e?115:150)*i,t),r.frequency.exponentialRampToValueAtTime(24,t+n*.7),a.gain.setValueAtTime(e?.58:.36,t),a.gain.exponentialRampToValueAtTime(.001,t+n*.75),r.connect(a),a.connect(this.filter),r.start(t),r.stop(t+n*.8)}playTongue(e=!0){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",e?(n.frequency.setValueAtTime(240,t),n.frequency.exponentialRampToValueAtTime(680,t+.08),n.frequency.exponentialRampToValueAtTime(420,t+.14)):(n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(170,t+.11)),i.gain.setValueAtTime(.24,t),i.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(i),i.connect(this.filter),n.start(t),n.stop(t+.16)}playBounce(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(840,e+.24),n.gain.setValueAtTime(.32,e),n.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(n),n.connect(this.filter),t.start(e),t.stop(e+.3)}playScream(e=.5){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=(380+e*340)*(this.slowMo?.58:1),i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(n,t),i.frequency.linearRampToValueAtTime(n*1.48,t+.09),i.frequency.exponentialRampToValueAtTime(n*.62,t+.36),r.gain.setValueAtTime(.18,t),r.gain.exponentialRampToValueAtTime(.001,t+.38),i.connect(r),r.connect(this.filter),i.start(t),i.stop(t+.4)}playHorn(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[330,415].forEach(t=>{let n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(t*(this.slowMo?.6:1),e),i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(i),i.connect(this.filter),n.start(e),n.stop(e+.3)})}playAnomalyAlarm(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[0,.19,.38].forEach((t,n)=>{let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(310+n*110,e+t),i.frequency.exponentialRampToValueAtTime(590+n*140,e+t+.15),r.gain.setValueAtTime(.22,e+t),r.gain.exponentialRampToValueAtTime(.001,e+t+.18),i.connect(r),r.connect(this.filter),i.start(e+t),i.stop(e+t+.19)})}playLoreChime(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((t,n)=>{let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t,e+n*.08),r.gain.setValueAtTime(.18,e+n*.08),r.gain.exponentialRampToValueAtTime(.001,e+n*.08+.45),i.connect(r),r.connect(this.filter),i.start(e+n*.08),i.stop(e+n*.08+.48)})}playEclipseOrgan(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[55,82.41,110,130.81,164.81,220].forEach((t,n)=>{let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type=n%2===0?"sawtooth":"triangle",i.frequency.setValueAtTime(t,e),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.14/(1+n*.2),e+.35),r.gain.exponentialRampToValueAtTime(.001,e+2.8),i.connect(r),r.connect(this.filter),i.start(e),i.stop(e+2.9)})}playPigeon(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.slowMo?.6:1,i=e?4:2;for(let r=0;r<i;r++){let a=t+r*.085,l=this.ctx.createOscillator(),o=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime((480+r*45)*n,a),l.frequency.exponentialRampToValueAtTime((310+r*25)*n,a+.075),o.gain.setValueAtTime(.22,a),o.gain.exponentialRampToValueAtTime(.001,a+.08),l.connect(o),o.connect(this.filter),l.start(a),l.stop(a+.09)}}playSquelch(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.slowMo?.6:1,i=this.ctx.createOscillator(),r=this.ctx.createBiquadFilter(),a=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime((e?160:280)*n,t),i.frequency.exponentialRampToValueAtTime((e?780:620)*n,t+.07),i.frequency.exponentialRampToValueAtTime(140*n,t+.19),r.type="bandpass",r.frequency.setValueAtTime(900*n,t),r.Q.value=4,a.gain.setValueAtTime(.32,t),a.gain.exponentialRampToValueAtTime(.001,t+.21),i.connect(r),r.connect(a),a.connect(this.filter),i.start(t),i.stop(t+.22)}playBoarRoar(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime,t=this.slowMo?.55:1,n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),r=this.ctx.createGain(),a=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(125*t,e),n.frequency.exponentialRampToValueAtTime(68*t,e+.36),i.type="square",i.frequency.value=32,r.gain.value=28,i.connect(r),r.connect(n.frequency),a.gain.setValueAtTime(.36,e),a.gain.exponentialRampToValueAtTime(.001,e+.39),n.connect(a),a.connect(this.filter),n.start(e),i.start(e),n.stop(e+.4),i.stop(e+.4)}playMorph(){if(!this.ctx||this.muted)return;let e=this.ctx.currentTime;[330,495,660,880].forEach((t,n)=>{let i=e+n*.035,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,i),a.gain.setValueAtTime(.18,i),a.gain.exponentialRampToValueAtTime(.001,i+.14),r.connect(a),a.connect(this.filter),r.start(i),r.stop(i+.15)})}playAnimalBark(e=!1){if(!this.ctx||this.muted)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type=e?"triangle":"sawtooth",e?(n.frequency.setValueAtTime(640,t),n.frequency.linearRampToValueAtTime(920,t+.1),n.frequency.exponentialRampToValueAtTime(510,t+.28)):(n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(160,t+.14)),i.gain.setValueAtTime(.2,t),i.gain.exponentialRampToValueAtTime(.001,t+(e?.3:.16)),n.connect(i),i.connect(this.filter),n.start(t),n.stop(t+(e?.31:.17))}}});var Ya,Eh=Gn(()=>{vi();Ya=class{constructor(e){this.scene=e,this.staticBoxes=[],this.bodies=[],this.particles=[],this.shockwaves=[],this.gravityScale=1,this.bounceBoost=1,this.worldHalf=92}addStaticBox(e,t,n,i,r,a,l="solid",o=null){let c={minX:e-i*.5,maxX:e+i*.5,minY:t-r*.5,maxY:t+r*.5,minZ:n-a*.5,maxZ:n+a*.5,cx:e,cy:t,cz:n,sx:i,sy:r,sz:a,tag:l,onStep:o};return this.staticBoxes.push(c),c}addBody(e){let t={id:Math.random().toString(36).slice(2,9),mesh:e.mesh,pos:e.pos?e.pos.clone():e.mesh.position.clone(),vel:new L,angVel:new L,radius:e.radius??.9,mass:e.mass??1,restitution:e.restitution??.42,friction:e.friction??.92,kind:e.kind??"prop",label:e.label??"\uBB3C\uCCB4",exploded:!1,sacrificed:!1,onGround:!1,awake:e.awake??!1,hitCooldown:0,userData:e.userData??{}};return t.mesh.position.copy(t.pos),this.bodies.push(t),t}removeBody(e){let t=this.bodies.indexOf(e);t!==-1&&this.bodies.splice(t,1),e.mesh&&e.mesh.parent&&e.mesh.parent.remove(e.mesh)}spawnBurst(e,t=16742178,n=18,i=14,r=.35,a=.85){let l=new xe(r,r,r);for(let o=0;o<n;o++){let c=new Zt({color:t,transparent:!0,opacity:.95}),h=new X(l,c);h.position.copy(e);let u=new L((Math.random()-.5)*2,Math.random()*1.4+.35,(Math.random()-.5)*2).normalize().multiplyScalar(i*(.45+Math.random()*.85));this.scene.add(h),this.particles.push({mesh:h,vel:u,life:a,maxLife:a,rot:new L(Math.random()*9,Math.random()*9,Math.random()*9)})}}spawnShockwave(e,t=3801052,n=15,i=.52){let r=new di(.4,.9,28),a=new Zt({color:t,side:Nt,transparent:!0,opacity:.9}),l=new X(r,a);l.rotation.x=-Math.PI/2,l.position.set(e.x,Math.max(.18,e.y+.3),e.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:0,duration:i,maxRadius:n})}resolveSphereStatic(e,t,n,i,r=!1){let a=!1,l=null;e.y-n<0&&(e.y=n,t.y<-2.2?t.y=-t.y*i:t.y=0,a=!0);let o=this.worldHalf-n;e.x<-o&&(e.x=-o,t.x=Math.abs(t.x)*.6),e.x>o&&(e.x=o,t.x=-Math.abs(t.x)*.6),e.z<-o&&(e.z=-o,t.z=Math.abs(t.z)*.6),e.z>o&&(e.z=o,t.z=-Math.abs(t.z)*.6);for(let c=0;c<this.staticBoxes.length;c++){let h=this.staticBoxes[c],u=Math.max(h.minX,Math.min(e.x,h.maxX)),d=Math.max(h.minY,Math.min(e.y,h.maxY)),g=Math.max(h.minZ,Math.min(e.z,h.maxZ)),y=e.x-u,T=e.y-d,m=e.z-g,f=y*y+T*T+m*m;if(f<n*n)if(f>1e-6){let M=Math.sqrt(f),w=y/M,E=T/M,R=m/M,b=n-M;e.x+=w*b,e.y+=E*b,e.z+=R*b;let x=t.x*w+t.y*E+t.z*R;if(x<0){let v=E>.6&&r?0:i;t.x-=(1+v)*x*w,t.y-=(1+v)*x*E,t.z-=(1+v)*x*R}E>.55&&(a=!0,l=h)}else e.y=h.maxY+n,t.y<0&&(t.y=0),a=!0,l=h}return{grounded:a,steppedBox:l}}impulseArea(e,t,n,i=10,r=null){let a=t*t,l=[];for(let o=0;o<this.bodies.length;o++){let c=this.bodies[o],h=c.pos.x-e.x,u=c.pos.y-e.y,d=c.pos.z-e.z,g=h*h+u*u+d*d;if(g<a){let y=Math.max(.5,Math.sqrt(g)),T=1-y/t,m=n*(.45+T*.9)/Math.sqrt(c.mass);c.vel.x+=h/y*m,c.vel.y+=Math.max(i*(.4+T*.8),u/y*m*.5+i*.5),c.vel.z+=d/y*m,c.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),c.awake=!0,l.push(c),r&&r(c,T)}}return l}step(e,t={}){let n=-26.5*this.gravityScale,i=Math.pow(.992,e*60);for(let l=0;l<this.bodies.length;l++){let o=this.bodies[l];if(o.hitCooldown>0&&(o.hitCooldown-=e),o.userData.customTick&&o.userData.customTick(o,e,this),o.awake||this.gravityScale<=.1||o.pos.y>o.radius+.08||o.vel.lengthSq()>.02){o.vel.y+=n*e,this.gravityScale<0&&(o.angVel.x+=(Math.random()-.5)*.4*e,o.angVel.z+=(Math.random()-.5)*.4*e),o.pos.addScaledVector(o.vel,e),o.vel.multiplyScalar(i);let c=Math.min(1.18,o.restitution*this.bounceBoost),h=this.resolveSphereStatic(o.pos,o.vel,o.radius,c,!1);if(o.onGround=h.grounded,h.steppedBox&&h.steppedBox.tag==="trampoline"&&(o.vel.y=Math.max(o.vel.y,34),o.angVel.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),t.onTrampoline&&t.onTrampoline(o)),o.onGround&&this.gravityScale>0){let u=Math.pow(o.friction,e*60);o.vel.x*=u,o.vel.z*=u,o.angVel.multiplyScalar(Math.pow(.86,e*60))}o.mesh.position.copy(o.pos),(o.kind!=="npc"||o.userData.ragdollTimer>0||!o.onGround)&&(o.mesh.rotation.x+=o.angVel.x*e,o.mesh.rotation.y+=o.angVel.y*e,o.mesh.rotation.z+=o.angVel.z*e)}}let r=this.bodies.length,a=[];for(let l=0;l<r;l++){let o=this.bodies[l];if(!(!o||o.vel.lengthSq()<1&&!o.awake))for(let h=l+1;h<r;h++){let u=this.bodies[h];if(!u)continue;let d=o.radius+u.radius,g=u.pos.x-o.pos.x,y=u.pos.y-o.pos.y,T=u.pos.z-o.pos.z,m=g*g+y*y+T*T;if(m<d*d&&m>1e-5){let f=Math.sqrt(m),M=g/f,w=y/f,E=T/f,R=(d-f)*.5,b=1/o.mass,x=1/u.mass,v=b+x;o.pos.x-=M*R*(b/v),o.pos.y-=w*R*(b/v),o.pos.z-=E*R*(b/v),u.pos.x+=M*R*(x/v),u.pos.y+=w*R*(x/v),u.pos.z+=E*R*(x/v);let D=u.vel.x-o.vel.x,C=u.vel.y-o.vel.y,U=u.vel.z-o.vel.z,B=D*M+C*w+U*E;if(B<0){let P=-(1+Math.min(1.15,Math.max(o.restitution,u.restitution)*this.bounceBoost))*B/v;o.vel.x-=P*b*M,o.vel.y-=P*b*w,o.vel.z-=P*b*E,u.vel.x+=P*x*M,u.vel.y+=P*x*w,u.vel.z+=P*x*E,o.awake=!0,u.awake=!0,Math.abs(B)>8.5&&t.onDynamicImpact&&a.push([o,u,Math.abs(B)])}}}}if(a.length&&t.onDynamicImpact)for(let[l,o,c]of a)this.bodies.includes(l)&&this.bodies.includes(o)&&t.onDynamicImpact(l,o,c);for(let l=this.particles.length-1;l>=0;l--){let o=this.particles[l];if(o.life-=e,o.life<=0){this.scene.remove(o.mesh),o.mesh.material.dispose(),this.particles.splice(l,1);continue}o.vel.y+=-19*e,o.mesh.position.addScaledVector(o.vel,e),o.mesh.rotation.x+=o.rot.x*e,o.mesh.rotation.y+=o.rot.y*e,o.mesh.material.opacity=Math.max(0,o.life/o.maxLife);let c=Math.max(.05,o.life/o.maxLife);o.mesh.scale.setScalar(c)}for(let l=this.shockwaves.length-1;l>=0;l--){let o=this.shockwaves[l];o.age+=e;let c=o.age/o.duration;if(c>=1){this.scene.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose(),this.shockwaves.splice(l,1);continue}let h=1+c*o.maxRadius;o.mesh.scale.setScalar(h),o.mesh.material.opacity=(1-c)*.85}}}});function qs(s,e,t,n,i="#ffea00",r=512,a=192){let l=document.createElement("canvas");l.width=r,l.height=a;let o=l.getContext("2d");o.fillStyle=t,o.fillRect(0,0,r,a),o.fillStyle="rgba(0,0,0,0.14)";for(let h=0;h<a;h+=6)o.fillRect(0,h,r,2);o.strokeStyle=i,o.lineWidth=10,o.strokeRect(8,8,r-16,a-16),o.textAlign="center",o.textBaseline="middle",o.fillStyle=n,o.font=`900 ${e?58:66}px "Malgun Gothic", "Pretendard", sans-serif`,o.fillText(s,r/2,e?a*.4:a*.52,r-38),e&&(o.fillStyle=i,o.font='700 28px "Malgun Gothic", "Pretendard", monospace',o.fillText(e,r/2,a*.76,r-38));let c=new Jn(l);return c.colorSpace=wt,c.anisotropy=4,c}function Th(){let s=document.createElement("canvas");s.width=1024,s.height=1024;let e=s.getContext("2d");e.fillStyle="#4e7f4a",e.fillRect(0,0,1024,1024);for(let o=0;o<2400;o++){let c=Math.random()*1024,h=Math.random()*1024;e.fillStyle=Math.random()>.5?"rgba(92,150,76,0.22)":"rgba(42,74,40,0.18)",e.fillRect(c,h,8+Math.random()*16,8+Math.random()*16)}let t=1024*.39,n=1024*.22;e.fillStyle="#c8c3b6",e.fillRect(t,t,n,n),e.strokeStyle="rgba(70,68,62,0.25)",e.lineWidth=2;for(let o=0;o<=10;o++){let c=t+n*o/10;e.beginPath(),e.moveTo(c,t),e.lineTo(c,t+n),e.stroke(),e.beginPath(),e.moveTo(t,c),e.lineTo(t+n,c),e.stroke()}let i=1024*.205,r=1024*.795,a=54;e.strokeStyle="#2d3138",e.lineWidth=a,e.strokeRect(i+a/2,i+a/2,r-i-a,r-i-a),e.strokeStyle="#f5c542",e.lineWidth=4,e.setLineDash([18,16]),e.strokeRect(i+a/2,i+a/2,r-i-a,r-i-a),e.setLineDash([]),e.fillStyle="#e7e7e2";for(let o=-3;o<=3;o++)e.fillRect(512+o*10-3,i+8,6,a-16),e.fillRect(512+o*10-3,r-a+8,6,a-16);let l=new Jn(s);return l.colorSpace=wt,l.anisotropy=8,l}function bh(s="#d8d2c5",e="#283645",t="#ffd573"){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,256,256),i.strokeStyle="rgba(0,0,0,0.08)",i.lineWidth=2;for(let a=0;a<256;a+=32)i.beginPath(),i.moveTo(0,a),i.lineTo(256,a),i.stroke();for(let a=0;a<4;a++)for(let l=0;l<4;l++){let o=(a*7+l*13)%5===0;i.fillStyle=o?t:e,i.fillRect(l*64+12,a*64+12,40,38),i.strokeStyle="#1b2028",i.lineWidth=3,i.strokeRect(l*64+12,a*64+12,40,38)}let r=new Jn(n);return r.colorSpace=wt,r.wrapS=hi,r.wrapT=hi,r}function Mi(s,e="#ffffff",t="#11131a"){let n=document.createElement("canvas");n.width=512,n.height=128;let i=n.getContext("2d");i.clearRect(0,0,512,128),i.fillStyle=e,i.strokeStyle="#11131a",i.lineWidth=6;let r=24;i.beginPath(),i.moveTo(16+r,14),i.lineTo(496-r,14),i.quadraticCurveTo(496,14,496,14+r),i.lineTo(496,94-r),i.quadraticCurveTo(496,94,496-r,94),i.lineTo(276,94),i.lineTo(256,118),i.lineTo(236,94),i.lineTo(16+r,94),i.quadraticCurveTo(16,94,16,94-r),i.lineTo(16,14+r),i.quadraticCurveTo(16,14,16+r,14),i.closePath(),i.fill(),i.stroke(),i.fillStyle=t,i.font='800 34px "Malgun Gothic", "Pretendard", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(s,256,54,456);let a=new Jn(n);return a.colorSpace=wt,a}var wh=Gn(()=>{vi()});function Ch(s,e,t){let n={redButtonPos:new L(0,1.3,-9.5),redButtonCap:null,altarCenter:new L(0,.2,50),altarRing:null,altarBeam:null,skyIslandCenter:new L(34,48,22),fountainCenter:new L(0,0,2.5),npcs:[],wildAnimals:[],trucks:[],loreCubes:[],trampolines:[],gasCanopyBody:null,cauldronBody:null,ufoGroup:null,ufoBeam:null,lizardEyesGroup:null,clouds:[],waterDrops:[]},i=Th(),r=new X(new ui(190,190),new ae({map:i,roughness:.92}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,s.add(r);let a=new ae({color:3892036,roughness:.95,flatShading:!0});for(let _=0;_<20;_++){let p=_/20*Math.PI*2,I=104+_%3*14,W=16+_*7%24,z=new X(new Gt(18+_%4*5,W,7),a);z.position.set(Math.cos(p)*I,W*.45,Math.sin(p)*I),s.add(z)}let l=new ae({color:16777215,roughness:.95,flatShading:!0});for(let _=0;_<18;_++){let p=new Xe;for(let I=0;I<3;I++){let W=new X(new bs(3.2+Math.random()*2.4,0),l);W.position.set((I-1)*3.4,Math.random()*1.1,(Math.random()-.5)*1.8),W.scale.y=.58,p.add(W)}p.position.set((Math.random()-.5)*180,46+Math.random()*26,(Math.random()-.5)*180),s.add(p),n.clouds.push({mesh:p,speed:.7+Math.random()*1.1})}function o(_,p,I,W,z,K,te=null,H="#273647"){let O=bh(K,H),ie=new ae({map:O,roughness:.8}),A=new X(new xe(I,W,z),ie);A.position.set(_,W*.5,p),A.castShadow=!0,A.receiveShadow=!0,s.add(A),e.addStaticBox(_,W*.5,p,I,W,z,"building");let k=new X(new xe(I+.5,.55,z+.5),new ae({color:3488581,roughness:.7}));if(k.position.set(_,W+.25,p),k.castShadow=!0,k.receiveShadow=!0,s.add(k),te){let Y=qs(te.title,te.sub,te.bg,te.fg,te.accent),he=new ae({map:Y,emissiveMap:Y,emissive:new ke(16777215),emissiveIntensity:.42,roughness:.35}),oe=Math.min(I+1.2,10.5),ue=3.2,Te=new X(new xe(oe,ue,.45),he),Ve=te.faceZ??p+z*.5+.3;Te.position.set(_,W-.9,Ve),te.rotY&&(Te.rotation.y=te.rotY),s.add(Te)}return A}let c=new X(new Qe(4.4,4.9,1.1,14),new ae({color:14867920,roughness:.45}));c.position.set(0,.55,2.5),c.castShadow=!0,c.receiveShadow=!0,s.add(c),e.addStaticBox(0,.55,2.5,8.2,1.1,8.2,"fountain");let h=new X(new Qe(3.85,3.85,.15,14),new ae({color:2282478,emissive:561586,emissiveIntensity:.35,roughness:.12,metalness:.2}));h.position.set(0,1.08,2.5),s.add(h);let u=new X(new Qe(.65,1.15,3.6,10),new ae({color:15854817,roughness:.4}));u.position.set(0,2.4,2.5),u.castShadow=!0,s.add(u);let d=new X(new Qe(1.9,.7,.7,12),new ae({color:15854817,roughness:.4}));d.position.set(0,3.9,2.5),s.add(d);let g=new Zt({color:8246268}),y=new ut(.14,6,6);for(let _=0;_<24;_++){let p=new X(y,g);s.add(p),n.waterDrops.push({mesh:p,phase:_/24*Math.PI*2,ang:_*2.39996%(Math.PI*2)})}let T=new X(new xe(2.8,1.1,2.8),new ae({color:2303792,roughness:.65}));T.position.set(0,.55,-9.5),T.castShadow=!0,s.add(T),e.addStaticBox(0,.55,-9.5,2.8,1.1,2.8,"button_pedestal");let m=new X(new Qe(1.05,1.15,.52,18),new ae({color:16719406,emissive:16711714,emissiveIntensity:.75,roughness:.25}));m.position.set(0,1.32,-9.5),s.add(m),n.redButtonCap=m;let f=qs("\uC808\uB300 \uB204\uB974\uC9C0 \uB9C8\uC2DC\uC624","WARNING // RANDOM ANOMALY","#18181b","#ff3b3b","#ffea00",512,160),M=new X(new xe(3.8,1.15,.16),new ae({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.35}));M.position.set(0,2.55,-10.8),s.add(M),o(-24,-22,13,6.2,9.5,"#e8eef5",{title:"GS-999 \uD3B8\uC758\uC810",sub:"24H \uAC10\uC790\uD280\uAE40 \xB7 \uACE0\uB77C\uB2C8 \uCD9C\uC785\uAE08\uC9C0",bg:"#0066cc",fg:"#ffffff",accent:"#00f0ff",faceZ:-22+4.95});for(let _=0;_<3;_++){let p=-29+_*5.2,I=-13.5,W=new Xe,z=new X(new Qe(1.05,1.05,.12,10),new ae({color:16317180}));z.position.y=.55;let K=new X(new Qe(.1,.14,1.1,8),new ae({color:9741240})),te=new X(new Qe(.06,.06,2.2,6),new ae({color:14870768}));te.position.y=1.6;let H=new X(new Gt(1.75,.75,8),new ae({color:_%2===0?959977:15680580,flatShading:!0}));H.position.y=2.6,W.add(z,K,te,H),W.traverse(O=>{O.isMesh&&(O.castShadow=!0)}),s.add(W),e.addBody({mesh:W,pos:new L(p,1.1,I),radius:1.05,mass:.75,kind:"prop",label:"\uD3B8\uC758\uC810 \uD30C\uB77C\uC194"})}let w=[14753096,165063,1483594];for(let _=0;_<3;_++){let p=new Xe,I=new X(new xe(1.35,2.35,1.05),new ae({color:w[_],roughness:.4}));I.castShadow=!0;let W=new X(new xe(1,1.25,.12),new ae({color:12513892,emissive:6660877,emissiveIntensity:.55}));W.position.set(0,.35,.52);let z=new X(new xe(.24,.85,.24),new ae({color:1120295})),K=z.clone();z.position.set(-.36,-1.45,0),K.position.set(.36,-1.45,0),z.visible=!1,K.visible=!1,p.add(I,W,z,K),s.add(p);let te=e.addBody({mesh:p,pos:new L(-15.5+_*2.1,1.2,-16.8),radius:1.15,mass:1.8,kind:"vending",label:"\uC790\uC544\uB97C \uAC00\uC9C4 \uC790\uD310\uAE30",userData:{legL:z,legR:K,runaway:!1,runTimer:0,ducksSpawned:!1,customTick(H,O){if(!H.userData.runaway)return;H.userData.runTimer+=O;let ie=H.userData.runTimer*18;H.userData.legL.rotation.x=Math.sin(ie)*.85,H.userData.legR.rotation.x=-Math.sin(ie)*.85;let A=Math.sin(H.userData.runTimer*1.4+_*2)*Math.PI;H.vel.x+=Math.cos(A)*28*O,H.vel.z+=Math.sin(A)*28*O,H.onGround&&Math.random()<.04&&(H.vel.y=8.5),H.mesh.rotation.set(0,Math.atan2(H.vel.x,H.vel.z),Math.sin(ie)*.14)}}})}o(24,-22,13,6.4,9.5,"#f6e7cb",{title:"\uC2EC\uC601 \uBD84\uC2DD",sub:"\uAC10\uC790\uD280\uAE40 \uB2E4 \uB0B4 \uAC70\uC57C \xB7 \uB5A1\uBCF6\uC774 \uD3ED\uACA9",bg:"#b91c1c",fg:"#fef08a",accent:"#ffffff",faceZ:-22+4.95});let E=new X(new xe(3.2,2.6,2.2),new ae({color:14427686,roughness:.5}));E.position.set(24,7.9,-22),s.add(E);let R=new ae({color:16436245,emissive:13273604,emissiveIntensity:.25,roughness:.5});for(let _=-2;_<=2;_++){let p=new X(new xe(.42,3.6+Math.abs(_)*.2,.42),R);p.position.set(24+_*.56,9.9,-22+_%2*.2),p.rotation.z=_*.09,s.add(p)}let b=new Xe,x=new X(new Qe(1.45,1.15,1.35,12),new ae({color:2042167,metalness:.7,roughness:.35})),v=new X(new Qe(1.32,1.32,.16,12),new ae({color:16720384,emissive:14427686,emissiveIntensity:.7}));v.position.y=.62,b.add(x,v),b.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),s.add(b),n.cauldronBody=e.addBody({mesh:b,pos:new L(22,.9,-13.5),radius:1.35,mass:2.2,kind:"cauldron",label:"\uC804\uC124\uC758 \uB5A1\uBCF6\uC774 \uAC00\uB9C8\uC1A5"}),o(-38,28,10,5.2,7.5,"#f1f5f9",{title:"\uC808\uB300 \uD3ED\uBC1C \uAE08\uC9C0 \uC8FC\uC720\uC18C",sub:"LPG \uAC00\uC2A4\uD1B5 \uAC74\uB4DC\uB9AC\uBA74 \uB3D9\uB124 \uB0A0\uC544\uAC10",bg:"#facc15",fg:"#111827",accent:"#ef4444",faceZ:28-3.95,rotY:Math.PI});let D=new ae({color:15680580,roughness:.4});[[-33,18],[-23,18]].forEach(([_,p])=>{let I=new X(new Qe(.45,.45,5.6,8),D);I.position.set(_,2.8,p),I.castShadow=!0,s.add(I),e.addStaticBox(_,2.8,p,1,5.6,1,"pillar")});let C=new Xe,U=new X(new xe(15,1.1,8.5),new ae({color:14427686,roughness:.35})),B=new X(new xe(15.2,.35,8.7),new ae({color:16436245,emissive:16436245,emissiveIntensity:.35}));B.position.y=-.2,C.add(U,B),C.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),s.add(C),n.gasCanopyBody=e.addBody({mesh:C,pos:new L(-28,6.1,18),radius:3.4,mass:6.5,kind:"canopy",label:"\uC8FC\uC720\uC18C \uC9C0\uBD95 \uCE90\uB178\uD53C",awake:!1}),n.gasCanopyBody.userData.pinned=!0,n.gasCanopyBody.userData.customTick=_=>{_.userData.pinned&&(_.pos.set(-28,6.1,18),_.vel.set(0,0,0),_.angVel.set(0,0,0),_.mesh.position.copy(_.pos))},[[-31,18],[-29,18],[-27,18],[-25,18],[-30,15.5],[-26,15.5],[14,14],[-14,14]].forEach(([_,p],I)=>{let W=new Xe,z=new X(new Qe(.45,.45,1.35,10),new ae({color:14753096,emissive:8917815,emissiveIntensity:.3,roughness:.35,metalness:.4})),K=new X(new fi(.24,.06,6,12),new ae({color:16436245}));K.rotation.x=Math.PI/2,K.position.y=.72,W.add(z,K),W.traverse(te=>{te.isMesh&&(te.castShadow=!0)}),s.add(W),e.addBody({mesh:W,pos:new L(_,.75,p),radius:.68,mass:.85,kind:"explosive",label:`\uD3ED\uBC1C LPG \uAC00\uC2A4\uD1B5 #${I+1}`})}),[[32,20],[-14,-4],[14,34]].forEach(([_,p])=>{let I=new X(new Qe(3.2,3.5,.55,16),new ae({color:1976635,metalness:.5,roughness:.5}));I.position.set(_,.28,p),s.add(I);let W=new X(new Qe(2.75,2.75,.16,16),new ae({color:62932,emissive:51623,emissiveIntensity:.7,roughness:.2}));W.position.set(_,.62,p),s.add(W),e.addStaticBox(_,.42,p,5.6,.85,5.6,"trampoline"),n.trampolines.push(new L(_,.6,p))});let q=new ae({color:16096779,roughness:.45,metalness:.3}),j=new X(new xe(2.2,26,2.2),q);j.position.set(38,13,30),j.castShadow=!0,s.add(j),e.addStaticBox(38,13,30,2.2,26,2.2,"crane");let Z=new X(new xe(22,1.8,2.2),q);Z.position.set(32,26.5,30),Z.castShadow=!0,s.add(Z),e.addStaticBox(32,26.5,30,22,1.8,2.2,"crane_boom");let re=new Xe;re.position.copy(n.skyIslandCenter);let Q=new X(new Qe(11.5,8.2,3.2,14),new ae({color:15130576,roughness:.55}));Q.position.y=-1.6;let ne=new X(new Gt(8,9.5,10),new ae({color:3359061,roughness:.7,flatShading:!0}));ne.rotation.x=Math.PI,ne.position.y=-7.8,re.add(Q,ne);for(let _=0;_<6;_++){let p=_/6*Math.PI*2,I=new X(new ut(2.1,10,10),new ae({color:16708551,roughness:.65}));I.scale.set(.75,1.65,.75),I.position.set(Math.cos(p)*11.2,6.2,Math.sin(p)*11.2),re.add(I)}let se=qs("\uBE44\uBC00 \uD558\uB298\uC12C // MINI-AIRHAVEN","\uC5EC\uAE38 \uC5B4\uB5BB\uAC8C \uC62C\uB77C\uC654\uB0D0??","#0f172a","#fde047","#38bdf8"),Ee=new X(new xe(8.5,2.4,.3),new ae({map:se,emissiveMap:se,emissive:16777215,emissiveIntensity:.5}));Ee.position.set(0,4.2,-5.5),re.add(Ee),s.add(re),e.addStaticBox(n.skyIslandCenter.x,n.skyIslandCenter.y-1.6,n.skyIslandCenter.z,21,3.2,21,"sky_island");let De=new X(new di(4.2,5.2,28),new ae({color:16719426,emissive:16711731,emissiveIntensity:1.2,side:Nt}));De.rotation.x=-Math.PI/2,De.position.set(0,.08,50),s.add(De),n.altarRing=De;for(let _=0;_<6;_++){let p=_/6*Math.PI*2,I=new X(new xe(1.1,4.2+_%2*1.4,1.1),new ae({color:1973028,roughness:.85}));I.position.set(Math.cos(p)*6.5,2.1,50+Math.sin(p)*6.5),I.rotation.z=(Math.random()-.5)*.14,I.castShadow=!0,s.add(I),e.addStaticBox(I.position.x,2.1,I.position.z,1.1,4.2,1.1,"monolith")}let ee=qs("\uACE0\uB300 \uC81C\uB2E8 // \uC81C\uBB3C 3\uAC1C \uBC14\uCE58\uAE30","\uC6B0\uD074\uB9AD \uD600\uB85C \uC544\uBB34\uAC70\uB098 \uB04C\uC5B4\uC640\uB77C","#18090e","#ff3355","#fbbf24"),de=new X(new xe(6.4,1.9,.25),new ae({map:ee,emissiveMap:ee,emissive:16777215,emissiveIntensity:.65}));de.position.set(0,4.8,56.5),de.rotation.y=Math.PI,s.add(de);let Se=new X(new Qe(1.8,2.8,90,14,1,!0),new Zt({color:16716100,transparent:!0,opacity:.35,side:Nt}));Se.position.set(0,45,50),Se.visible=!1,s.add(Se),n.altarBeam=Se,o(-38,-2,10,12,12,"#d6cfc2",{title:"\uC815\uC0C1\uC801\uC778 \uC6D0\uB8F8\uBE4C\uB77C",sub:"\uBCF4\uC99D\uAE08 500 / \uACE0\uB77C\uB2C8 \uC0AC\uC808",bg:"#1e293b",fg:"#f8fafc",accent:"#38bdf8",faceZ:-2+6.2}),o(38,-4,11,14,11,"#c9d6df",{title:"\uB3D9\uB124 \uC624\uB77D\uC2E4 // 99",sub:"\uD50C\uB798\uC2DC365 \uBA85\uC608\uC758 \uC804\uB2F9",bg:"#3b0764",fg:"#f0abfc",accent:"#22d3ee",faceZ:-4+5.7});let Pe=new ae({color:12748619,roughness:.85}),_e=new ae({color:16347926,emissive:10105874,emissiveIntensity:.2});for(let _=0;_<3;_++)for(let p=0;p<3-_;p++){let I=new X(new xe(1.25,1.25,1.25),Pe);I.castShadow=!0,s.add(I),e.addBody({mesh:I,pos:new L(-8.5+p*1.35+_*.67,.7+_*1.26,-11.5),radius:.72,mass:.55,kind:"prop",label:"\uD0DD\uBC30 \uC0C1\uC790"})}for(let _=0;_<10;_++){let p=new X(new Gt(.42,1.1,8),_e);p.castShadow=!0,s.add(p),e.addBody({mesh:p,pos:new L(-18+_*4,.6,12+_%2*3),radius:.48,mass:.35,kind:"prop",label:"\uB77C\uBC14\uCF58"})}for(let _=0;_<4;_++){let p=_/4*Math.PI*2+Math.PI/4,I=new Xe,W=new X(new xe(2.6,.25,.9),new ae({color:9132587})),z=new X(new xe(2.6,.75,.2),new ae({color:7357727}));z.position.set(0,.45,-.38),I.add(W,z),I.traverse(K=>{K.isMesh&&(K.castShadow=!0)}),s.add(I),e.addBody({mesh:I,pos:new L(Math.cos(p)*10.5,.65,2.5+Math.sin(p)*10.5),radius:.95,mass:1.1,kind:"prop",label:"\uACF5\uC6D0 \uBCA4\uCE58"})}function Ne(_){let p=new Xe;if(_){let W=new X(new xe(2.6,2.6,7.2),new ae({color:1920728,roughness:.4}));W.position.y=.6;let z=new X(new xe(2.65,.55,7.25),new ae({color:16317180}));z.position.y=.1;let K=new X(new xe(2.68,.9,6.4),new ae({color:988970,roughness:.15}));K.position.y=1.05,p.add(W,z,K)}else{let W=new X(new xe(2.1,1.85,2),new ae({color:2450411,roughness:.4}));W.position.set(0,.35,1.4);let z=new X(new xe(2.2,.95,3.2),new ae({color:1920728,roughness:.5}));z.position.set(0,-.05,-1.1);let K=new X(new xe(1.7,1,2.4),new ae({color:15381256,roughness:.8}));K.position.set(0,.85,-1.1);let te=new X(new xe(1.9,.78,.2),new ae({color:12248829,roughness:.15}));te.position.set(0,.65,2.38),p.add(W,z,K,te)}let I=new ae({color:1120295,roughness:.9});return[[-1.1,-.65,1.6],[1.1,-.65,1.6],[-1.1,-.65,-1.6],[1.1,-.65,-1.6]].forEach(([W,z,K])=>{let te=new X(new Qe(.48,.48,.36,10),I);te.rotation.z=Math.PI/2,te.position.set(W,z,K),p.add(te)}),p.traverse(W=>{W.isMesh&&(W.castShadow=!0)}),p}let je=46,ve=[new L(-je,1.35,-je),new L(je,1.35,-je),new L(je,1.35,je),new L(-je,1.35,je)];for(let _=0;_<4;_++){let p=_===3,I=Ne(p),W=ve[_%4].clone();s.add(I);let z=e.addBody({mesh:I,pos:W,radius:p?2.2:1.75,mass:p?5.5:3.4,kind:"truck",label:p?"\uD3ED\uC8FC \uC2DC\uB0B4\uBC84\uC2A4 999\uBC88":"1\uD1A4 \uD30C\uB780 \uD3EC\uD130 \uD2B8\uB7ED",awake:!0,userData:{wpIdx:(_+1)%4,speed:p?15.5:19.5,flippedTimer:0,customTick(K,te){if(K.userData.flippedTimer>0){K.userData.flippedTimer-=te;return}if(!K.onGround||e.gravityScale<.3)return;let H=ve[K.userData.wpIdx],O=H.x-K.pos.x,ie=H.z-K.pos.z,A=Math.hypot(O,ie);if(A<4.5){K.userData.wpIdx=(K.userData.wpIdx+1)%4;return}let k=K.userData.speed*(t.speedScale?t.speedScale():1);K.vel.x+=(O/A*k-K.vel.x)*Math.min(1,te*4.5),K.vel.z+=(ie/A*k-K.vel.z)*Math.min(1,te*4.5),K.mesh.rotation.set(0,Math.atan2(O,ie),0)}}});n.trucks.push(z)}let Ce=[15680580,3900150,1096065,16096779,9133302,15485081,1357990,16347926,3359061];for(let _=0;_<22;_++){let p=new Xe,I=new ae({color:Ce[_%Ce.length],roughness:.7}),W=new ae({color:1976635,roughness:.85}),z=new ae({color:16108455,roughness:.6}),K=new X(new xe(.68,.85,.42),I);K.position.y=.2;let te=new X(new xe(.48,.48,.48),z);te.position.y=.92;let H=new X(new xe(.52,.22,.52),new ae({color:_%5===0?9741240:1120295}));H.position.y=1.15;let O=new X(new xe(.24,.75,.24),W),ie=O.clone();O.position.set(-.18,-.58,0),ie.position.set(.18,-.58,0);let A=new X(new xe(.2,.72,.2),I),k=A.clone();A.position.set(-.46,.18,0),k.position.set(.46,.18,0);let Y=Ah[_%Ah.length],he=new yn({map:Mi(Y),transparent:!0}),oe=new Un(he);oe.scale.set(3.4,.85,1),oe.position.set(0,2.05,0),p.add(K,te,H,O,ie,A,k,oe),p.traverse(ce=>{ce.isMesh&&(ce.castShadow=!0)}),s.add(p);let ue=_/22*Math.PI*2,Te=12+_%4*7.5,Ve=new L(Math.cos(ue)*Te,1,Math.sin(ue)*Te),le=e.addBody({mesh:p,pos:Ve,radius:.92,mass:.75,restitution:.55,kind:"npc",label:["\uB3D9\uB124 \uC544\uC800\uC528","\uB300\uD559\uC0DD","\uBC30\uB2EC \uAE30\uC0AC\uB2D8","\uC218\uC0C1\uD55C \uC5F0\uAD6C\uC6D0","\uCDA4\uCD94\uB294 \uC2DC\uBBFC"][_%5],awake:!0,userData:{legL:O,legR:ie,armL:A,armR:k,sprite:oe,dir:Math.random()*Math.PI*2,turnTimer:1+Math.random()*3,ragdollTimer:0,giantMode:!1,panic:!1,setSpeech(ce,Be="#ffffff",pe="#11131a"){oe.material.map&&oe.material.map.dispose(),oe.material.map=Mi(ce,Be,pe),oe.material.needsUpdate=!0},triggerPanic(ce){ce.userData.ragdollTimer=2.6,ce.userData.panic||(ce.userData.panic=!0,ce.userData.setSpeech(Rh[Math.floor(Math.random()*Rh.length)],"#fef08a","#b91c1c"))},customTick(ce,Be){if(ce.userData.ragdollTimer>0){ce.userData.ragdollTimer-=Be;return}if(!ce.onGround||e.gravityScale<.25)return;ce.userData.turnTimer-=Be,ce.userData.turnTimer<=0&&(ce.userData.dir+=(Math.random()-.5)*2.4,ce.userData.turnTimer=1.4+Math.random()*2.6);let pe=(ce.userData.panic?7.8:3.2)*(t.speedScale?t.speedScale():1);if(ce.userData.giantMode&&t.playerPos){let _t=t.playerPos();ce.userData.dir=Math.atan2(_t.z-ce.pos.z,_t.x-ce.pos.x),pe=9.5}ce.vel.x+=(Math.cos(ce.userData.dir)*pe-ce.vel.x)*Math.min(1,Be*5),ce.vel.z+=(Math.sin(ce.userData.dir)*pe-ce.vel.z)*Math.min(1,Be*5),ce.mesh.rotation.set(0,-ce.userData.dir+Math.PI*.5,0);let Ye=performance.now()*(ce.userData.panic?.018:.009)+_;ce.userData.legL.rotation.x=Math.sin(Ye)*.7,ce.userData.legR.rotation.x=-Math.sin(Ye)*.7,ce.userData.armL.rotation.x=ce.userData.panic?-2.7+Math.sin(Ye)*.4:-Math.sin(Ye)*.5,ce.userData.armR.rotation.x=ce.userData.panic?-2.7-Math.sin(Ye)*.4:Math.sin(Ye)*.5}}});n.npcs.push(le)}[{pos:[-24,8.2,-22],title:"\uAE30\uC5B5 \uC870\uAC01 #01 [GS-999 \uC625\uC0C1]",text:"\uC774 \uB3D9\uB124 \uC2DC\uBBFC\uB4E4\uC740 \uB9E4\uC77C \uAC19\uC740 \uC810\uC2EC\uC744 \uACE0\uBBFC\uD55C\uB2E4. \uC544\uBB34\uB3C4 \uB3C4\uC2DC \uBC16 \uB3C4\uB85C \uB05D\uC744 \uBCF8 \uC801\uC774 \uC5C6\uB2E4."},{pos:[-38,7.6,28],title:"\uAE30\uC5B5 \uC870\uAC01 #02 [\uC8FC\uC720\uC18C \uC625\uC0C1]",text:'\uC5F0\uAD6C \uAE30\uB85D: "\uD53C\uD5D8\uCCB4 \uACE0\uB77C\uB2C8-99\uAC00 \uCD08\uC74C\uD30C\uB85C \uBB3C\uB9AC\uC5D4\uC9C4 \uACBD\uACC4\uB97C \uCC22\uAE30 \uC2DC\uC791\uD588\uB2E4. \uACA9\uB9AC \uC2E4\uD328."'},{pos:[38,29,30],title:"\uAE30\uC5B5 \uC870\uAC01 #03 [\uACF5\uC0AC\uC7A5 \uD06C\uB808\uC778 \uAF2D\uB300\uAE30]",text:"\uD558\uB298 \uC704\uC758 \uAD6C\uB984\uC740 24\uC2DC\uAC04\uB9C8\uB2E4 \uAC19\uC740 \uC88C\uD45C\uB85C \uCD08\uAE30\uD654\uB41C\uB2E4. \uC9C4\uC9DC \uD558\uB298\uC740 \uC800 \uB108\uBA38\uC5D0 \uC788\uB2E4."},{pos:[0,2.2,54],title:"\uAE30\uC5B5 \uC870\uAC01 #04 [\uACE0\uB300 \uC81C\uB2E8\uC758 \uADF8\uB9BC\uC790]",text:"\uC81C\uB2E8\uC740 \uB9C8\uBC95\uC774 \uC544\uB2C8\uB2E4. \uC2DC\uBBAC\uB808\uC774\uC158 \uAD00\uB9AC\uC790 \uAD8C\uD55C(ROOT)\uC744 \uD0C8\uCDE8\uD558\uB294 \uBB3C\uB9AC \uC624\uBC84\uB77C\uC774\uB4DC \uB2E8\uB9D0\uAE30\uB2E4."},{pos:[34,50.5,22],title:"\uAE30\uC5B5 \uC870\uAC01 #05 [\uBE44\uBC00 \uD558\uB298\uC12C \uC5D0\uC5B4\uD5E4\uC774\uBE10]",text:"\uCD95\uD558\uD569\uB2C8\uB2E4. \uBAA8\uB4E0 \uC870\uAC01\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4. \uB2F9\uC2E0\uC740 \uBC84\uADF8\uAC00 \uC544\uB2C8\uB77C \uC774 \uC138\uACC4\uC5D0\uC11C \uC720\uC77C\uD558\uAC8C \uAE68\uC5B4\uC788\uB294 \uC874\uC7AC\uC785\uB2C8\uB2E4."}].forEach((_,p)=>{let I=new Xe,W=new X(new ws(.95,0),new ae({color:440020,emissive:2282478,emissiveIntensity:1.4,roughness:.15,metalness:.8})),z=new X(new xe(1.7,1.7,1.7),new Zt({color:16007006,wireframe:!0}));I.add(W,z),I.position.set(_.pos[0],_.pos[1],_.pos[2]),s.add(I),n.loreCubes.push({mesh:I,pos:I.position,collected:!1,index:p,title:_.title,text:_.text})});let Ie=new Xe,tt=new X(new Qe(3.2,8.5,2.2,18),new ae({color:9741240,metalness:.85,roughness:.2})),st=new X(new ut(3.5,14,10),new ae({color:3718648,emissive:165063,emissiveIntensity:.9,roughness:.1}));st.position.y=1.2;let gt=new X(new Qe(2.8,10.5,36,16,1,!0),new Zt({color:4906624,transparent:!0,opacity:.28,side:Nt}));gt.position.y=-18,Ie.add(tt,st,gt),Ie.position.set(0,35,0),Ie.visible=!1,s.add(Ie),n.ufoGroup=Ie,n.ufoBeam=gt;let rt=new Xe;[-18,18].forEach(_=>{let p=new X(new ut(9.5,16,12),new Zt({color:16436245}));p.scale.set(1.25,.72,.5),p.position.set(_,0,0);let I=new X(new xe(2.4,11.5,5.2),new Zt({color:592139}));I.position.set(_,0,3.8),rt.add(p,I)}),rt.position.set(0,48,-95),rt.visible=!1,s.add(rt),n.lizardEyesGroup=rt;let en=new ae({color:9741240,roughness:.72}),yt=new ae({color:3359061,roughness:.7}),Wt=new ae({color:1096065,metalness:.45,roughness:.35}),Xt=new ae({color:16096779,roughness:.4}),Ft=["\uAD6C\uAD6C\uAD6C \uBE44\uCF1C","\uB0A0\uAE30 \uADC0\uCC2E\uB2E4","\uACFC\uC790 \uB0B4\uB194","\uCC28\uB3C4 \uB0B4 \uB545\uC784","\uAD6C\uAD6C\uAD6C\uAD6C\uAD6C"];for(let _=0;_<8;_++){let p=new Xe,I=new X(new ut(.42,10,8),en);I.scale.set(.95,.85,1.25),I.castShadow=!0;let W=new X(new Qe(.18,.24,.24,8),Wt);W.position.set(0,.32,.26);let z=new X(new ut(.2,8,8),yt);z.position.set(0,.5,.32);let K=new X(new Gt(.06,.2,5),Xt);K.rotation.x=Math.PI/2,K.position.set(0,.48,.54);let te=new yn({map:Mi(Ft[_%Ft.length],"#e0f2fe","#0369a1"),transparent:!0}),H=new Un(te);H.scale.set(2.4,.62,1),H.position.set(0,1.22,0),p.add(I,W,z,K,H),s.add(p);let O=_/8*Math.PI*2+.3,ie=7.5+_%3*8,A=e.addBody({mesh:p,pos:new L(Math.cos(O)*ie,.65,Math.sin(O)*ie),radius:.55,mass:.38,restitution:.65,kind:"animal_pigeon",label:"\uAE38\uB9C9 \uB2ED\uB458\uAE30",awake:!0,userData:{dir:Math.random()*Math.PI*2,turnTimer:1+Math.random()*2,customTick(k,Y){if(!k.onGround||e.gravityScale<.25)return;k.userData.turnTimer-=Y,k.userData.turnTimer<=0&&(k.userData.dir+=(Math.random()-.5)*2.2,k.userData.turnTimer=1.1+Math.random()*2.4),t.playerPos&&k.pos.distanceTo(t.playerPos())<4.5&&Math.random()<.04&&(k.vel.y=11.5,k.vel.x+=(Math.random()-.5)*10,k.vel.z+=(Math.random()-.5)*10,e.spawnBurst(k.pos,14870768,4,6,.16,.45));let he=2.6;k.vel.x+=(Math.cos(k.userData.dir)*he-k.vel.x)*Math.min(1,Y*4),k.vel.z+=(Math.sin(k.userData.dir)*he-k.vel.z)*Math.min(1,Y*4),k.mesh.rotation.set(0,-k.userData.dir+Math.PI*.5,0)}}});n.wildAnimals.push(A)}let F=new ae({color:3878703,roughness:.9}),qt=new ae({color:1579035,roughness:.95}),ct=new ae({color:16777215,roughness:.3});for(let _=0;_<2;_++){let p=new Xe,I=new X(new xe(1.1,.92,1.7),F);I.castShadow=!0;let W=new X(new xe(.84,.68,.75),F);W.position.set(0,.06,.95);let z=new X(new xe(.24,.32,1.5),qt);z.position.set(0,.56,.05),[-.26,.26].forEach(O=>{let ie=new X(new Gt(.08,.52,6),ct);ie.position.set(O,.06,1.38),ie.rotation.x=.6,p.add(ie)});let K=new yn({map:Mi(_===0?"\uC18D\uBCF4: \uBA67\uB3FC\uC9C0 \uCD9C\uBAB0!!":"\uBE44\uCF1C\uB77C \uAFC0\uAFC0!!","#fee2e2","#b91c1c"),transparent:!0}),te=new Un(K);te.scale.set(3.2,.78,1),te.position.set(0,1.65,0),p.add(I,W,z,te),s.add(p);let H=e.addBody({mesh:p,pos:new L(_===0?-36:36,1.1,_===0?-4:18),radius:1.15,mass:2.8,restitution:.5,kind:"animal_boar",label:"\uAC11\uD22D\uD280 \uB3C4\uC2EC \uBA67\uB3FC\uC9C0",awake:!0,userData:{dir:_===0?.2:Math.PI-.3,chargeTimer:2.5+_*2,charging:!1,customTick(O,ie){if(!O.onGround||e.gravityScale<.25)return;if(O.userData.chargeTimer-=ie,O.userData.chargeTimer<=0&&(O.userData.charging=!O.userData.charging,O.userData.chargeTimer=O.userData.charging?3.2:2.8,O.userData.charging)){let k=(Math.random()-.5)*32,Y=(Math.random()-.5)*32;O.userData.dir=Math.atan2(Y-O.pos.z,k-O.pos.x)}let A=O.userData.charging?20.5:4.2;O.vel.x+=(Math.cos(O.userData.dir)*A-O.vel.x)*Math.min(1,ie*4.5),O.vel.z+=(Math.sin(O.userData.dir)*A-O.vel.z)*Math.min(1,ie*4.5),O.mesh.rotation.set(0,-O.userData.dir+Math.PI*.5,0)}}});n.wildAnimals.push(H)}let at=new ae({color:16708551,roughness:.78}),ge=new ae({color:14251782,roughness:.8}),xt=new ae({color:15680580,roughness:.5});for(let _=0;_<3;_++){let p=new Xe,I=new X(new xe(.58,.52,1.05),at);I.castShadow=!0;let W=new X(new xe(.48,.44,.52),at);W.position.set(0,.34,.58);let z=new X(new xe(.52,.12,.18),xt);z.position.set(0,.16,.45);let K=new X(new xe(.14,.36,.14),at);K.position.set(0,.35,-.58),K.rotation.x=-.55,[-.2,.2].forEach(A=>{let k=new X(new xe(.14,.24,.16),ge);k.position.set(A,.62,.48),p.add(k)});let te=new yn({map:Mi(["\uBA4D! \uC0B0\uCC45 \uAC00\uC790!","\uB545 \uD30C\uC11C \uC720\uBB3C \uBC1C\uACAC!","\uC2DC\uACE0\uB974\uC790\uBE0C\uC885\uC774\uB2E4\uBA4D"][_],"#fef9c3","#854d0e"),transparent:!0}),H=new Un(te);H.scale.set(2.9,.72,1),H.position.set(0,1.48,0),p.add(I,W,z,K,H),s.add(p);let O=[[-16,.8,12],[18,.8,-16],[10,.8,28]][_],ie=e.addBody({mesh:p,pos:new L(O[0],O[1],O[2]),radius:.72,mass:.7,restitution:.55,kind:"animal_dog",label:"\uC2DC\uACE0\uB974\uC790\uBE0C\uC885 \uBC31\uAD6C",awake:!0,userData:{dTail:K,dir:Math.random()*Math.PI*2,turnTimer:1.5+_,digTimer:6+_*3,customTick(A,k){if(A.userData.dTail.rotation.z=Math.sin(performance.now()*.028)*.65,!A.onGround||e.gravityScale<.25)return;A.userData.turnTimer-=k,A.userData.turnTimer<=0&&(A.userData.dir+=(Math.random()-.5)*2.5,A.userData.turnTimer=1.4+Math.random()*2.2),A.userData.digTimer-=k,A.userData.digTimer<=0&&(A.userData.digTimer=11+Math.random()*8,e.spawnBurst(A.pos,9584654,8,9,.22,.65),t.onDogDig&&t.onDogDig(A.pos));let Y=6.2;A.vel.x+=(Math.cos(A.userData.dir)*Y-A.vel.x)*Math.min(1,k*5),A.vel.z+=(Math.sin(A.userData.dir)*Y-A.vel.z)*Math.min(1,k*5),A.mesh.rotation.set(0,-A.userData.dir+Math.PI*.5,0)}}});n.wildAnimals.push(ie)}let Le=new ae({color:16096779,roughness:.72}),Fe=new ae({color:11817737,roughness:.8});for(let _=0;_<3;_++){let p=new Xe,I=new X(new xe(.62,.48,.86),Le);I.castShadow=!0;let W=new X(new xe(.46,.42,.44),Le);W.position.set(0,.28,.44);let z=new X(new xe(.64,.14,.22),Fe);z.position.set(0,.22,-.05),[-.16,.16].forEach(ie=>{let A=new X(new Gt(.1,.22,4),Fe);A.position.set(ie,.56,.42),p.add(A)});let K=new yn({map:Mi(["\uC2DD\uBE75 \uAD7D\uB294 \uC911...","\uAC74\uB4E4\uBA74 \uB0E5\uB0E5\uD380\uCE58\uB2E4\uB0E5","\uB3D9\uB124 \uB300\uC7A5 \uCE58\uC988\uB0E5"][_],"#ffedd5","#9a3412"),transparent:!0}),te=new Un(K);te.scale.set(2.9,.72,1),te.position.set(0,1.35,0),p.add(I,W,z,te),s.add(p);let H=[[-19,.7,-14],[12,.7,-8],[-6,.7,16]][_],O=e.addBody({mesh:p,pos:new L(H[0],H[1],H[2]),radius:.65,mass:.85,restitution:.6,kind:"animal_cat",label:"\uB3D9\uB124 \uB300\uC7A5 \uCE58\uC988\uAE38\uB0E5\uC774",awake:!0,userData:{punchCooldown:0,customTick(ie,A){ie.userData.punchCooldown>0&&(ie.userData.punchCooldown-=A)}}});n.wildAnimals.push(O)}return n}var Ah,Rh,Ih=Gn(()=>{vi();wh();Ah=["\uC624\uB298 \uC810\uC2EC \uBB50 \uBA39\uC9C0...","\uC800\uAC70 \uACE0\uB77C\uB2C8 \uC544\uB0D0?!","\uC6D4\uC138 \uB610 \uC62C\uB790\uB124","\uC5EC\uAE34 \uD3C9\uD654\uB85C\uC6B4 \uB3D9\uB124\uC57C","\uAC10\uC790\uD280\uAE40 \uBA39\uACE0 \uC2F6\uB2E4","\uAD50\uC218\uB2D8 \uC0B4\uB824\uC8FC\uC138\uC694","\uBC30\uB2EC \uC65C \uC548 \uC624\uC9C0","\uD558\uB298 \uC880 \uC774\uC0C1\uD55C\uB370?","\uC9D1\uC5D0 \uAC00\uACE0 \uC2F6\uB2E4","\uCEE4\uD53C 3\uC794\uC9F8..."],Rh=["\uC73C\uC544\uC544\uC544\uC545!!","\uACE0\uB77C\uB2C8\uAC00 \uBBF8\uCCE4\uC5B4!!","\uB0B4 \uAC10\uC790\uD280\uAE40!!","\uC5B4\uBA38\uB2C8!!","\uBB3C\uB9AC\uC5D4\uC9C4 \uACE0\uC7A5\uB0AC\uB2E4!!","\uD1F4\uADFC\uD560\uB798!!","\uC0B4\uB824\uC918\uC5B4\uC5B4!!","119 \uBD88\uB7EC!!","\uC774\uAC74 \uAFC8\uC774\uC57C!!"]});var ni,l0,Za,Ph=Gn(()=>{vi();ni={gorani:{id:"gorani",key:"1",name:"\uACE0\uB77C\uB2C8",title:"K-\uACE0\uB77C\uB2C8 (\uBCF8\uCCB4)",tagline:"\uCD08\uC74C\uD30C \uC808\uADDC + \uD0C4\uC131 \uD600 \uB09A\uC544\uCC44\uAE30 + \uBC15\uCE58\uAE30",leftLabel:"\uBC15\uCE58\uAE30 \uB3CC\uC9C4",rightLabel:"\uD551\uD06C \uD600 \uC7A1\uAE30/\uB358\uC9C0\uAE30",qLabel:"\uB060\uC57C\uC544\uC545! \uCD08\uC74C\uD30C",accent:"#f59e0b",speed:20,jump:14.5},pigeon:{id:"pigeon",key:"2",name:"\uB2ED\uB458\uAE30",title:"\uD64D\uB300 \uC0B4\uCC10 \uB2ED\uB458\uAE30",tagline:"Space \uC5B5\uC9C0\uBE44\uD589 + \uACE0\uC555 \uC751\uAC00 \uD3ED\uACA9 + \uBE44\uB458\uAE30 \uB5BC \uC18C\uD658",leftLabel:"\uACE0\uC555 \uC751\uAC00 \uD3ED\uACA9",rightLabel:"\uBE44\uB458\uAE30 \uB5BC \uC18C\uD658",qLabel:"\uAD6C\uAD6C\uAD6C \uC735\uB2E8\uD3ED\uACA9",accent:"#38bdf8",speed:18.5,jump:15.5},octopus:{id:"octopus",key:"3",name:"\uC0B0\uB099\uC9C0",title:"\uC218\uC0B0\uC2DC\uC7A5 \uD0C8\uCD9C \uC0B0\uB099\uC9C0",tagline:"\uCD09\uC218 5\uAC1C \uB3D9\uC2DC \uD761\uCC29 + \uBA39\uBB3C \uD3ED\uBC1C + \uAC74\uBB3C \uBCBD\uD0C0\uAE30",leftLabel:"\uBA39\uBB3C \uCDA9\uACA9\uD30C",rightLabel:"\uCD09\uC218 5\uC911 \uD761\uCC29/\uC0B0\uD0C4",qLabel:"\uD68C\uC624\uB9AC \uBE68\uD310 \uC2A4\uD540",accent:"#fb7185",speed:21.5,jump:15},boar:{id:"boar",key:"4",name:"\uB3C4\uC2EC \uBA67\uB3FC\uC9C0",title:"200kg \uB3C4\uC2EC \uC57C\uC0DD \uBA67\uB3FC\uC9C0",tagline:"\uBB34\uBE0C\uB808\uC774\uD06C \uAD00\uD1B5 \uB3CC\uC9C4 + \uC5C4\uB2C8 \uAF2C\uCE58 + \uC9C0\uC9C4 \uC2A4\uD1B0\uD504",leftLabel:"\uBB34\uBE0C\uB808\uC774\uD06C \uBD88\uB3C4\uC800 \uB3CC\uC9C4",rightLabel:"\uC5C4\uB2C8 \uAF2C\uCE58 \uAF42\uAE30/\uC0AC\uCD9C",qLabel:"\uAFC0\uAFC0 \uC9C0\uC9C4 \uC2A4\uD1B0\uD504",accent:"#ef4444",speed:24.5,jump:13}},l0=["gorani","pigeon","octopus","boar"],Za=class{constructor(e,t,n){this.scene=e,this.physics=t,this.audio=n,this.pos=new L(0,1.3,-5.2),this.vel=new L,this.yaw=Math.PI,this.camYaw=0,this.camPitch=.24,this.radius=.85,this.onGround=!1,this.touchingWall=!1,this.jumpsLeft=2,this.ragdoll=!1,this.ragdollRot=new hn,this.ragdollAng=new L,this.animal="gorani",this.actionCooldown=0,this.actionTimer=0,this.specialCooldown=0,this.specialTimer=0,this.boarChargeTimer=0,this.gaitPhase=0,this.morphFlash=0,this.mutationIndex=0,this.awakened=!1,this.scaleTarget=1,this.scaleCurrent=1,this.grabbedBodies=[],this.buildMeshes(),this.setAnimal("gorani",!0)}buildMeshes(){this.root=new Xe,this.models={};let e=new Xe,t=new ae({color:11961938,roughness:.82}),n=new ae({color:15125680,roughness:.85}),i=new ae({color:1841431,roughness:.7}),r=new ae({color:16777215,roughness:.2}),a=new ae({color:592139,roughness:.2}),l=new X(new xe(.86,.78,1.52),t);l.position.set(0,.25,0),l.castShadow=!0;let o=new X(new xe(.74,.22,1.36),n);o.position.set(0,-.14,0),e.add(l,o),this.headPivot=new Xe,this.headPivot.position.set(0,.55,.65);let c=new X(new xe(.46,.65,.46),t);c.position.set(0,.22,.08),c.rotation.x=.22;let h=new X(new xe(.56,.5,.88),t);h.position.set(0,.56,.34),h.castShadow=!0;let u=new X(new xe(.32,.22,.22),a);u.position.set(0,.52,.78);let d=new X(new Gt(.055,.36,6),r),g=d.clone();d.rotation.x=Math.PI,g.rotation.x=Math.PI,d.position.set(-.14,.24,.66),g.position.set(.14,.24,.66),this.eyeMat=new ae({color:16777215,roughness:.2}),this.eyeL=new X(new ut(.14,10,10),this.eyeMat),this.eyeR=new X(new ut(.14,10,10),this.eyeMat),this.eyeL.position.set(-.24,.66,.45),this.eyeR.position.set(.24,.66,.45);let y=new X(new ut(.072,8,8),a),T=y.clone();y.position.set(-.26,.66,.56),T.position.set(.26,.66,.56);let m=new X(new xe(.16,.48,.26),t),f=m.clone();m.position.set(-.26,.94,.08),m.rotation.z=.38,f.position.set(.26,.94,.08),f.rotation.z=-.38,this.headPivot.add(c,h,u,d,g,this.eyeL,this.eyeR,y,T,m,f),e.add(this.headPivot),this.goraniLegs=[],[[-.28,-.1,.52],[.28,-.1,.52],[-.28,-.1,-.52],[.28,-.1,-.52]].forEach(([ve,Ce,He])=>{let Ie=new Xe;Ie.position.set(ve,Ce,He);let tt=new X(new xe(.2,.66,.2),t);tt.position.y=-.33,tt.castShadow=!0;let st=new X(new xe(.22,.14,.24),i);st.position.y=-.68,Ie.add(tt,st),e.add(Ie),this.goraniLegs.push(Ie)}),this.goraniTail=new X(new xe(.2,.22,.34),n),this.goraniTail.position.set(0,.48,-.82),e.add(this.goraniTail),this.models.gorani=e,this.root.add(e);let M=new Xe,w=new ae({color:9741240,roughness:.72}),E=new ae({color:3359061,roughness:.7}),R=new ae({color:1096065,emissive:8141549,emissiveIntensity:.25,metalness:.55,roughness:.3}),b=new ae({color:15680580,roughness:.6}),x=new ae({color:16096779,roughness:.4}),v=new X(new ut(.78,14,12),w);v.scale.set(.95,.88,1.25),v.position.set(0,.28,-.05),v.castShadow=!0;let D=new X(new Qe(.36,.48,.42,10),R);D.position.set(0,.85,.52);let C=new X(new ut(.36,12,10),E);C.position.set(0,1.18,.64);let U=new X(new Gt(.11,.34,6),x);U.rotation.x=Math.PI/2,U.position.set(0,1.14,1.04),[-.24,.24].forEach(ve=>{let Ce=new X(new ut(.1,8,8),x);Ce.position.set(ve,1.24,.78);let He=new X(new ut(.05,6,6),a);He.position.set(ve*1.12,1.24,.85),M.add(Ce,He)}),this.pigeonWingL=new Xe,this.pigeonWingL.position.set(-.68,.44,0);let B=new X(new xe(1.15,.14,.78),E);B.position.set(-.48,0,-.05),B.castShadow=!0,this.pigeonWingL.add(B),this.pigeonWingR=new Xe,this.pigeonWingR.position.set(.68,.44,0);let J=new X(new xe(1.15,.14,.78),E);J.position.set(.48,0,-.05),J.castShadow=!0,this.pigeonWingR.add(J);let P=new X(new xe(.62,.12,.65),E);P.position.set(0,.2,-1.05),P.rotation.x=-.25,this.pigeonLegs=[],[-.24,.24].forEach(ve=>{let Ce=new Xe;Ce.position.set(ve,-.32,.05);let He=new X(new Qe(.05,.05,.48,6),b);He.position.y=-.22;let Ie=new X(new xe(.22,.08,.34),b);Ie.position.set(0,-.45,.08),Ce.add(He,Ie),M.add(Ce),this.pigeonLegs.push(Ce)}),M.add(v,D,C,U,this.pigeonWingL,this.pigeonWingR,P),M.visible=!1,this.models.pigeon=M,this.root.add(M);let q=new Xe,j=new ae({color:16007006,roughness:.22,metalness:.12}),Z=new ae({color:16698835,roughness:.35}),re=new X(new ut(.68,14,12),j);re.scale.set(.95,1.28,1.05),re.position.set(0,.72,-.08),re.castShadow=!0;let Q=new X(new xe(.84,.32,.65),j);Q.position.set(0,.2,.2),[-.26,.26].forEach(ve=>{let Ce=new X(new ut(.16,10,10),r);Ce.position.set(ve,.42,.56);let He=new X(new xe(.14,.06,.08),a);He.position.set(ve,.42,.71),q.add(Ce,He)}),this.octTentacles=[];for(let ve=0;ve<6;ve++){let Ce=ve/6*Math.PI*2,He=new Xe;He.position.set(Math.sin(Ce)*.42,-.15,Math.cos(Ce)*.42),He.rotation.y=Ce;let Ie=new X(new Qe(.14,.09,.85,7),j);Ie.rotation.x=Math.PI*.42,Ie.position.set(0,-.12,.36);let tt=new X(new Qe(.09,.04,.75,6),j);tt.rotation.x=Math.PI*.35,tt.position.set(0,-.32,.92);let st=new X(new ut(.06,6,6),Z);st.position.set(0,-.22,.52);let gt=st.clone();gt.position.set(0,-.36,.86),He.add(Ie,tt,st,gt),q.add(He),this.octTentacles.push(He)}q.add(re,Q),q.visible=!1,this.models.octopus=q,this.root.add(q);let ne=new Xe,se=new ae({color:3878703,roughness:.9}),Ee=new ae({color:1841431,roughness:.95}),De=new ae({color:14261122,roughness:.65}),ee=new ae({color:16707722,emissive:15680580,emissiveIntensity:.9}),de=new X(new xe(1.24,1.05,1.92),se);de.position.set(0,.34,0),de.castShadow=!0;let Se=new X(new xe(.28,.36,1.75),Ee);Se.position.set(0,.96,.05);let Pe=new X(new xe(.96,.78,.86),se);Pe.position.set(0,.36,1.08),Pe.castShadow=!0;let _e=new X(new Qe(.28,.34,.34,10),De);_e.rotation.x=Math.PI/2,_e.position.set(0,.24,1.62),[-.32,.32].forEach(ve=>{let Ce=new X(new Gt(.09,.65,6),r);Ce.position.set(ve,.36,1.56),Ce.rotation.z=ve<0?.45:-.45,Ce.rotation.x=.55,ne.add(Ce)}),[-.36,.36].forEach(ve=>{let Ce=new X(new ut(.11,8,8),ee);Ce.position.set(ve,.58,1.38),ne.add(Ce)}),this.boarLegs=[],[[-.42,-.18,.64],[.42,-.18,.64],[-.42,-.18,-.64],[.42,-.18,-.64]].forEach(([ve,Ce,He])=>{let Ie=new Xe;Ie.position.set(ve,Ce,He);let tt=new X(new xe(.32,.62,.32),Ee);tt.position.y=-.3,tt.castShadow=!0,Ie.add(tt),ne.add(Ie),this.boarLegs.push(Ie)}),ne.add(de,Se,Pe,_e),ne.visible=!1,this.models.boar=ne,this.root.add(ne),this.crown=new X(new fi(.38,.08,6,12),new ae({color:16436245,emissive:16724838,emissiveIntensity:1.4,metalness:.8})),this.crown.rotation.x=Math.PI/2,this.crown.position.set(0,1.65,.3),this.crown.visible=!1,this.root.add(this.crown),this.jetpack=new Xe;let Ne=new X(new Qe(.18,.22,.72,8),new ae({color:15680580,metalness:.6})),je=Ne.clone();Ne.position.set(-.28,.78,-.35),je.position.set(.28,.78,-.35),Ne.rotation.x=-.3,je.rotation.x=-.3,this.jetpack.add(Ne,je),this.jetpack.visible=!1,this.root.add(this.jetpack),this.scene.add(this.root)}setAnimal(e,t=!1){if(!ni[e])return ni[this.animal];this.animal!==e&&this.releaseAllGrabs(!1),this.animal=e;for(let n of l0)this.models[n].visible=n===e;return this.morphFlash=.35,t||(this.audio.playMorph(),this.physics.spawnBurst(this.pos,new ke(ni[e].accent).getHex(),18,12,.28,.55),this.physics.spawnShockwave(this.pos,new ke(ni[e].accent).getHex(),8,.35)),ni[e]}getMeta(){return ni[this.animal]}getMouthWorldPos(){let e=this.animal==="boar"?1.65:this.animal==="octopus"?.6:1.25,t=this.animal==="pigeon"?1.05:this.animal==="octopus"?.15:.85,n=new L(0,t*this.scaleCurrent,e*this.scaleCurrent);return n.applyAxisAngle(new L(0,1,0),this.yaw),this.pos.clone().add(n)}cycleMutation(){let e=this.awakened?4:3;return this.mutationIndex=(this.mutationIndex+1)%(e+1),this.applyMutationVisuals(),[`\uAE30\uBCF8 ${this.getMeta().name}`,`\uAC70\uB300 \uCE74\uC774\uC8FC ${this.getMeta().name} (3.1x)`,`\uCD08\uC18C\uD615 \uAC1C\uBBF8 ${this.getMeta().name} (0.4x)`,`\uB5A1\uBCF6\uC774 \uC81C\uD2B8\uD329 ${this.getMeta().name} (Space \uBE44\uD589!)`,`\uAC01\uC131 \uD0B9-${this.getMeta().name} (\uAD00\uB9AC\uC790 \uC624\uBC84\uB77C\uC774\uB4DC)`][this.mutationIndex]}activateAwakened(){this.awakened=!0,this.mutationIndex=4,this.applyMutationVisuals()}applyMutationVisuals(){let e=[1,3.1,.42,1.05,2.35];this.scaleTarget=e[this.mutationIndex],this.jetpack.visible=this.mutationIndex===3,this.crown.visible=this.mutationIndex===4||this.awakened;let t=this.mutationIndex===4;this.eyeMat.emissive=new ke(t?16711765:0),this.eyeMat.emissiveIntensity=t?2.2:0}toggleRagdoll(){return this.ragdoll=!this.ragdoll,this.ragdoll?(this.vel.y+=8.5,this.vel.x+=Math.sin(this.yaw)*9,this.vel.z+=Math.cos(this.yaw)*9,this.ragdollAng.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)):(this.vel.y=Math.max(this.vel.y,7.5),this.ragdollRot.set(0,0,0)),this.ragdoll}createTetherMesh(e){let t=new X(new Qe(.085,.085,1,8),new ae({color:e,emissive:e,emissiveIntensity:.3,roughness:.3}));return this.scene.add(t),t}releaseAllGrabs(e=!0){let t=[],n=new L(Math.sin(this.yaw),.52,Math.cos(this.yaw)).normalize();for(let i of this.grabbedBodies){if(e&&i.body){let r=new L((Math.random()-.5)*.35,.15,(Math.random()-.5)*.35);i.body.vel.addScaledVector(n.clone().add(r).normalize(),this.animal==="octopus"?30:27),i.body.awake=!0}i.mesh&&i.mesh.parent&&(i.mesh.parent.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose()),i.body&&t.push(i.body)}return this.grabbedBodies=[],t}useGrappleOrSecondary(e=null){if(this.animal==="pigeon")return this.audio.playPigeon(!0),e&&e(),{action:"swarm"};if(this.animal==="octopus"){let r=this.getMouthWorldPos(),a=5;if(this.grabbedBodies.length>=a){let u=this.releaseAllGrabs(!0);return this.audio.playSquelch(!0),{action:"release_multi",bodies:u}}let l=new Set(this.grabbedBodies.map(u=>u.body)),o=[],c=16.5*this.scaleCurrent;for(let u of this.physics.bodies){if(u.userData.pinned||l.has(u))continue;let d=r.distanceTo(u.pos);d<c&&o.push({b:u,d})}o.sort((u,d)=>u.d-d.d);let h=o.slice(0,a-this.grabbedBodies.length);if(h.length===0&&this.grabbedBodies.length>0){let u=this.releaseAllGrabs(!0);return this.audio.playSquelch(!0),{action:"release_multi",bodies:u}}if(h.length>0){for(let u of h)u.b.awake=!0,u.b.kind==="npc"&&u.b.userData.triggerPanic&&u.b.userData.triggerPanic(u.b),u.b.kind==="truck"&&(u.b.userData.flippedTimer=4.5),this.grabbedBodies.push({body:u.b,restLen:Math.max(2.2,Math.min(4.8,u.d*.55)),mesh:this.createTetherMesh(16478597)});return this.audio.playSquelch(!1),{action:"grab_multi",bodies:h.map(u=>u.b),total:this.grabbedBodies.length}}return{action:"miss"}}if(this.grabbedBodies.length>0){let r=this.releaseAllGrabs(!0);return this.audio.playTongue(!1),{action:"release",body:r[0]}}let t=this.getMouthWorldPos(),n=null,i=(this.animal==="boar"?11:15)*this.scaleCurrent;for(let r of this.physics.bodies){if(r.userData.pinned)continue;let a=t.distanceTo(r.pos);a<i&&(i=a,n=r)}if(n){n.awake=!0,n.kind==="npc"&&n.userData.triggerPanic&&n.userData.triggerPanic(n),n.kind==="truck"&&(n.userData.flippedTimer=4);let r=this.animal==="boar"?16707722:16735390;return this.grabbedBodies.push({body:n,restLen:this.animal==="boar"?1.8:Math.max(2.4,Math.min(5,i*.55)),mesh:this.createTetherMesh(r)}),this.audio.playTongue(!0),{action:"grab",body:n}}return{action:"miss"}}update(e,t,n=1,i=null){this.actionCooldown>0&&(this.actionCooldown-=e),this.actionTimer>0&&(this.actionTimer-=e),this.specialCooldown>0&&(this.specialCooldown-=e),this.specialTimer>0&&(this.specialTimer-=e),this.boarChargeTimer>0&&(this.boarChargeTimer-=e),this.morphFlash>0&&(this.morphFlash-=e),this.scaleCurrent+=(this.scaleTarget-this.scaleCurrent)*Math.min(1,e*8);let r=this.animal==="boar"?1.08:this.animal==="pigeon"?.72:.85;this.radius=r*this.scaleCurrent;let a=this.morphFlash>0?1+Math.sin(this.morphFlash/.35*Math.PI)*.25:1;this.root.scale.setScalar(this.scaleCurrent*a);let l=-Math.sin(this.camYaw),o=-Math.cos(this.camYaw),c=Math.cos(this.camYaw),h=-Math.sin(this.camYaw),u=0,d=0;t.w&&(u+=l,d+=o),t.s&&(u-=l,d-=o),t.d&&(u+=c,d+=h),t.a&&(u-=c,d-=h);let g=Math.hypot(u,d),y=this.getMeta(),T=this.mutationIndex===1||this.mutationIndex===4?1.28:1,m=this.boarChargeTimer>0?1.85:1,f=y.speed*T*m*n;if(!this.ragdoll&&g>.01){u/=g,d/=g;let v=Math.atan2(u,d)-this.yaw;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;this.yaw+=v*Math.min(1,e*(this.boarChargeTimer>0?5.5:14));let D=this.onGround?13:5.4;this.vel.x+=(u*f-this.vel.x)*Math.min(1,e*D),this.vel.z+=(d*f-this.vel.z)*Math.min(1,e*D)}else if(!this.ragdoll&&this.boarChargeTimer>0)this.vel.x=Math.sin(this.yaw)*f,this.vel.z=Math.cos(this.yaw)*f;else if(!this.ragdoll&&this.onGround){let x=Math.pow(.82,e*60);this.vel.x*=x,this.vel.z*=x}!this.ragdoll&&t.space&&(this.mutationIndex===3?(this.vel.y=Math.min(25,this.vel.y+46*e),Math.random()<.65&&this.physics.spawnBurst(this.pos.clone().add(new L(0,-.2,0)),Math.random()>.5?16729344:16436245,2,6,.24,.35)):this.animal==="pigeon"&&(this.vel.y=Math.min(15.5,this.vel.y+34*e),Math.random()<.25&&this.physics.spawnBurst(this.pos.clone(),14870768,1,4.5,.16,.45))),this.animal==="octopus"&&this.touchingWall&&!this.ragdoll&&(t.w||t.space)&&(this.vel.y=Math.max(this.vel.y,13.5),this.jumpsLeft=2);let M=this.pos.x,w=this.pos.z;this.vel.y+=-26.5*this.physics.gravityScale*e,this.pos.addScaledVector(this.vel,e);let E=this.physics.resolveSphereStatic(this.pos,this.vel,this.radius,this.ragdoll?.65:0,!0);this.onGround=E.grounded;let R=Math.hypot(this.pos.x-(M+this.vel.x*e),this.pos.z-(w+this.vel.z*e));this.touchingWall=!this.onGround&&R>.015,this.onGround&&(this.jumpsLeft=2),E.steppedBox&&E.steppedBox.tag==="trampoline"&&(this.vel.y=44,this.jumpsLeft=2,this.audio.playBounce(),i&&i());let b=this.getMouthWorldPos();for(let x=this.grabbedBodies.length-1;x>=0;x--){let v=this.grabbedBodies[x],D=v.body;if(!D||!D.mesh.parent){v.mesh&&v.mesh.parent&&v.mesh.parent.remove(v.mesh),this.grabbedBodies.splice(x,1);continue}let C=b.clone().sub(D.pos),U=C.length();if(U>.01){let J=Math.max(0,U-v.restLen),P=C.clone().normalize().multiplyScalar(J*20.5/Math.max(.5,Math.sqrt(D.mass)));D.vel.addScaledVector(P,e*10),D.vel.y+=Math.min(13,J*1.5)*e*8,D.awake=!0}let B=b.clone().add(D.pos).multiplyScalar(.5);v.mesh.position.copy(B),v.mesh.scale.set(this.scaleCurrent,Math.max(.1,U),this.scaleCurrent),v.mesh.quaternion.setFromUnitVectors(new L(0,1,0),D.pos.clone().sub(b).normalize())}if(this.root.position.copy(this.pos),this.ragdoll)this.ragdollRot.x+=this.ragdollAng.x*e,this.ragdollRot.y+=this.ragdollAng.y*e,this.ragdollRot.z+=this.ragdollAng.z*e,this.onGround&&this.ragdollAng.multiplyScalar(Math.pow(.88,e*60)),this.root.rotation.copy(this.ragdollRot);else{let x=Math.hypot(this.vel.x,this.vel.z);this.gaitPhase+=e*(4.5+x*.95);let v=Math.min(1,x/12),D=performance.now()*.015;if(this.root.rotation.set(this.actionTimer>0?.35:-this.vel.y*.012,this.yaw,Math.sin(this.gaitPhase)*.07*v),this.animal==="gorani"){this.goraniLegs[0].rotation.x=Math.sin(this.gaitPhase)*.95*v,this.goraniLegs[1].rotation.x=-Math.sin(this.gaitPhase)*.95*v,this.goraniLegs[2].rotation.x=-Math.sin(this.gaitPhase)*.95*v,this.goraniLegs[3].rotation.x=Math.sin(this.gaitPhase)*.95*v;let C=this.specialTimer>0?1.75:1;this.eyeL.scale.setScalar(C),this.eyeR.scale.setScalar(C),this.headPivot.rotation.x=this.actionTimer>0?.65:this.specialTimer>0?-.45:Math.sin(this.gaitPhase*2)*.06*v,this.goraniTail.rotation.y=Math.sin(D)*.55}else if(this.animal==="pigeon"){let C=!this.onGround||t.space?24:5,U=!this.onGround||t.space?.85:.12,B=Math.sin(performance.now()*.001*C)*U;this.pigeonWingL.rotation.z=B,this.pigeonWingR.rotation.z=-B,this.pigeonLegs[0].rotation.x=Math.sin(this.gaitPhase*1.4)*.75*v,this.pigeonLegs[1].rotation.x=-Math.sin(this.gaitPhase*1.4)*.75*v}else this.animal==="octopus"?(this.octTentacles.forEach((C,U)=>{C.rotation.x=Math.sin(D*1.1+U*1.05)*(.35+v*.45),C.rotation.z=Math.cos(D*.9+U)*.28}),this.specialTimer>0&&(this.root.rotation.y+=e*16)):this.animal==="boar"&&(this.boarLegs[0].rotation.x=Math.sin(this.gaitPhase*1.2)*.9*v,this.boarLegs[1].rotation.x=-Math.sin(this.gaitPhase*1.2)*.9*v,this.boarLegs[2].rotation.x=-Math.sin(this.gaitPhase*1.2)*.9*v,this.boarLegs[3].rotation.x=Math.sin(this.gaitPhase*1.2)*.9*v,this.boarChargeTimer>0&&(this.root.rotation.x=.25))}}}});var $a,Ja,Lh=Gn(()=>{vi();$a=[{id:"zerog",name:"\uBB34\uC911\uB825 \uB300\uCC38\uC0AC",sub:"GRAVITY = -0.08 // \uB3D9\uB124 \uC804\uCCB4 \uC6B0\uC8FC \uC720\uC601!",duration:15,accent:"#a855f7"},{id:"fries",name:"\uAC10\uC790\uD280\uAE40 \uBA54\uD14C\uC624 \uD3ED\uACA9",sub:"\uAC10\uC790\uD280\uAE40 \uB2E4 \uB0B4 \uAC70\uC57C!! \uD558\uB298\uC5D0\uC11C \uD669\uAE08 \uAC10\uD280 32\uAC1C \uB099\uD558!",duration:14,accent:"#facc15"},{id:"trucks",name:"1\uD1A4 \uD3EC\uD130 \uD2B8\uB7ED \uC6B0\uBC15",sub:"\uC77C\uAE30\uC608\uBCF4: \uD30C\uB780 \uD3EC\uD130 \uD2B8\uB7ED\uC774 \uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4!",duration:14,accent:"#38bdf8"},{id:"ufo",name:"\uC678\uACC4\uC778 UFO \uB0A9\uCE58 \uBE54",sub:"\uCD08\uB85D \uBE54 \uC544\uB798 \uC788\uC73C\uBA74 \uC2DC\uBBFC\uB3C4 \uD2B8\uB7ED\uB3C4 \uACE0\uB77C\uB2C8\uB3C4 \uB0A9\uCE58\uB428!",duration:16,accent:"#4ade80"},{id:"giants",name:"\uC9C4\uACA9\uC758 \uAC70\uB300 \uC2DC\uBBFC",sub:"\uB3D9\uB124 \uC544\uC800\uC528\uB4E4\uC774 3.5\uBC30 \uCEE4\uC838\uC11C \uB2F9\uC2E0\uC744 \uCAD3\uC544\uC635\uB2C8\uB2E4!",duration:15,accent:"#fb923c"},{id:"lizard",name:"\uC9C0\uD3C9\uC120\uC758 \uAC70\uB300 \uB3C4\uB9C8\uBC40 \uC2E0",sub:"\uC9C0\uD3C9\uC120 \uB108\uBA38\uC758 \uAC70\uB300\uD55C \uB450 \uB208\uC774 \uB2F9\uC2E0\uB9CC \uB178\uB824\uBD05\uB2C8\uB2E4...",duration:15,accent:"#eab308"},{id:"matrix",name:"\uC2DC\uBBAC\uB808\uC774\uC158 ASCII \uBD95\uAD34",sub:"ERROR: GORANI_99 OUT OF BOUNDS // \uD604\uC2E4 \uD14D\uC2A4\uCC98 \uBD95\uAD34!",duration:14,accent:"#00ff9c"},{id:"pinball",name:"\uCD08\uD0C4\uC131 \uD540\uBCFC \uC6D4\uB4DC",sub:"\uBC18\uBC1C \uACC4\uC218 260% \uD3ED\uC8FC \u2014 \uC0B4\uC9DD \uB2FF\uC544\uB3C4 \uB3D9\uB124 \uB05D\uAE4C\uC9C0 \uD295\uAE40!",duration:15,accent:"#f43f5e"}],Ja=class{constructor(e,t,n,i,r){this.scene=e,this.physics=t,this.world=n,this.audio=i,this.cb=r,this.active=null,this.timer=0,this.subTimer=0,this.lastIndex=-1,this.autoCountdown=42,this.anomalyCount=0,this.sacrificeCount=0,this.eclipseActive=!1,this.explosionsTriggered=0,this.canopyLaunched=!1,this.poopProjectiles=[],this.spawnedTempBodies=[],this.pendingTimers=[]}triggerRandom(e=null){this.clearActive();let t;if(e)t=$a.findIndex(i=>i.id===e),t===-1&&(t=0);else do t=Math.floor(Math.random()*$a.length);while(t===this.lastIndex&&$a.length>1);this.lastIndex=t;let n=$a[t];if(this.active=n,this.timer=n.duration,this.subTimer=0,this.autoCountdown=46,this.anomalyCount++,this.audio.playAnomalyAlarm(),this.audio.setBgmMode(this.eclipseActive?"eclipse":"chaos"),this.cb.setBanner(`[\uC774\uC0C1\uD604\uC0C1 \uBC1C\uB3D9] ${n.name}`,n.sub,n.accent),this.cb.addShake(.65),this.cb.addScore(400,`\uC774\uC0C1\uD604\uC0C1: ${n.name}`),this.anomalyCount===1&&this.cb.unlockAchievement("red_button","\uC808\uB300 \uB204\uB974\uC9C0 \uB9D0\uB7AC\uC796\uC544","\uCCAB \uBC88\uC9F8 \uC608\uCE21\uBD88\uAC00 \uC774\uC0C1\uD604\uC0C1 \uBC1C\uB3D9"),n.id==="zerog"){this.physics.gravityScale=-.075;for(let i of this.physics.bodies)i.userData.pinned||(i.awake=!0,i.vel.y+=2.2+Math.random()*4.5);this.cb.setVisualTheme("zerog")}else if(n.id==="fries"){this.cb.setVisualTheme("fries");for(let i=0;i<14;i++)this.spawnGiantFry();this.world.npcs.forEach(i=>{Math.random()<.5&&i.userData.setSpeech&&i.userData.setSpeech("\uB0B4 \uAC10\uC790\uD280\uAE40!!","#fef08a","#b91c1c")})}else if(n.id==="trucks"){this.cb.setVisualTheme("normal");for(let i=0;i<4;i++)this.spawnSkyPorter();this.audio.playHorn()}else if(n.id==="ufo")this.world.ufoGroup.visible=!0,this.cb.setVisualTheme("ufo");else if(n.id==="giants")this.cb.setVisualTheme("giants"),this.world.npcs.forEach((i,r)=>{r%2===0&&(i.userData.giantMode=!0,i.mesh.scale.setScalar(3.3),i.radius=2.6,i.mass=4.2,i.userData.setSpeech&&i.userData.setSpeech("\uACE0\uB77C\uB2C8 \uC7A1\uC544\uB77C!!","#fee2e2","#991b1b"))});else if(n.id==="lizard")this.world.lizardEyesGroup.visible=!0,this.cb.setVisualTheme("lizard");else if(n.id==="matrix")this.cb.setVisualTheme("matrix");else if(n.id==="pinball"){this.physics.bounceBoost=2.55,this.cb.setVisualTheme("pinball");for(let i of this.physics.bodies)!i.userData.pinned&&Math.random()<.45&&(i.awake=!0,i.vel.y+=8+Math.random()*8)}return n}clearActive(){if(!this.active)return;let e=this.active.id;this.physics.gravityScale=1,this.physics.bounceBoost=1,e==="ufo"&&(this.world.ufoGroup.visible=!1),e==="lizard"&&(this.world.lizardEyesGroup.visible=!1),e==="giants"&&this.world.npcs.forEach(t=>{t.userData.giantMode&&(t.userData.giantMode=!1,t.mesh.scale.setScalar(1),t.radius=.92,t.mass=.75)}),this.active=null,this.cb.setVisualTheme(this.eclipseActive?"eclipse":"normal"),this.audio.setBgmMode(this.eclipseActive?"eclipse":"normal"),this.cb.setBanner("","","#38bdf8")}trimTempBodies(e=48){for(;this.spawnedTempBodies.length>e;){let t=this.spawnedTempBodies.shift();this.physics.removeBody(t)}}spawnGiantFry(e=null){let t=new ae({color:16436245,emissive:13273604,emissiveIntensity:.28,roughness:.45}),n=new X(new xe(.55,3.1,.55),t);n.castShadow=!0,this.scene.add(n);let i=e?e.clone().add(new L((Math.random()-.5)*2,1.5,(Math.random()-.5)*2)):new L((Math.random()-.5)*74,34+Math.random()*26,(Math.random()-.5)*74),r=this.physics.addBody({mesh:n,pos:i,radius:.95,mass:.65,restitution:.62,kind:"fry",label:"\uAC70\uB300 \uD669\uAE08 \uAC10\uC790\uD280\uAE40",awake:!0});return r.angVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),e&&r.vel.set((Math.random()-.5)*14,14+Math.random()*8,(Math.random()-.5)*14),this.spawnedTempBodies.push(r),this.trimTempBodies(),r}spawnRubberDuck(e){let t=new Xe,n=new ae({color:16638023,roughness:.35}),i=new ae({color:16347926,roughness:.4}),r=new X(new ut(.42,10,8),n);r.scale.set(1,.82,1.25);let a=new X(new ut(.28,10,8),n);a.position.set(0,.42,.25);let l=new X(new xe(.22,.1,.24),i);l.position.set(0,.38,.54),t.add(r,a,l),this.scene.add(t);let o=this.physics.addBody({mesh:t,pos:e.clone().add(new L((Math.random()-.5)*1.4,1.2,(Math.random()-.5)*1.4)),radius:.52,mass:.35,restitution:.82,kind:"duck",label:"\uC790\uD310\uAE30 \uD0C8\uCD9C \uB7EC\uBC84\uB355",awake:!0});return o.vel.set((Math.random()-.5)*18,12+Math.random()*11,(Math.random()-.5)*18),o.angVel.set(Math.random()*10,Math.random()*10,Math.random()*10),this.spawnedTempBodies.push(o),this.trimTempBodies(),o}spawnSkyPorter(){let e=new Xe,t=new ae({color:1920728,roughness:.42,metalness:.2}),n=new ae({color:3900150,roughness:.5}),i=new ae({color:988970,roughness:.7}),r=new X(new xe(1.9,1.75,1.75),t);r.position.set(0,.5,1.25);let a=new X(new xe(2,.75,2.8),n);a.position.set(0,.1,-1.05);let l=new X(new xe(1.65,.72,.12),new ae({color:9684477,roughness:.1}));l.position.set(0,.85,2.12),e.add(r,a,l),[[-.9,-.5,1.2],[.9,-.5,1.2],[-.9,-.5,-1.3],[.9,-.5,-1.3]].forEach(([c,h,u])=>{let d=new X(new Qe(.44,.44,.32,10),i);d.rotation.z=Math.PI/2,d.position.set(c,h,u),e.add(d)}),e.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),this.scene.add(e);let o=this.physics.addBody({mesh:e,pos:new L((Math.random()-.5)*62,42+Math.random()*20,(Math.random()-.5)*62),radius:1.8,mass:3.4,restitution:.55,kind:"truck",label:"\uD558\uB298\uC5D0\uC11C \uB5A8\uC5B4\uC9C4 1\uD1A4 \uD3EC\uD130",awake:!0});return o.angVel.set((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),this.spawnedTempBodies.push(o),this.trimTempBodies(),o}spawnPoopBomb(e,t){let n=new X(new ut(.28,8,8),new ae({color:16317180,emissive:14870768,emissiveIntensity:.4,roughness:.2}));n.position.copy(e),this.scene.add(n);let i=t.clone().multiplyScalar(32);i.y=Math.min(i.y,-2.5)+3.5,this.poopProjectiles.push({mesh:n,pos:e.clone(),vel:i,life:2.6})}summonPigeonSwarm(e){for(let t=0;t<6;t++){let n=t/6*Math.PI*2,i=e.clone().add(new L(Math.cos(n)*9,14+t*1.5,Math.sin(n)*9));this.spawnPoopBomb(i,new L((Math.random()-.5)*.25,-1,(Math.random()-.5)*.25).normalize())}this.physics.impulseArea(e,15,22,12,t=>this.onBodyBlasted(t)),this.physics.spawnBurst(e.clone().add(new L(0,3,0)),16317180,26,16,.35,.9),this.physics.spawnShockwave(e,3718648,16,.5),this.cb.addScore(320,"\uAD6C\uAD6C\uAD6C \uBE44\uB458\uAE30 \uB5BC \uC735\uB2E8\uD3ED\uACA9!!"),this.cb.addShake(.45)}spawnDugItem(e){Math.random()<.55?this.spawnRubberDuck(e):this.spawnGiantFry(e)}triggerExplosive(e){if(e.exploded)return;e.exploded=!0,this.explosionsTriggered++;let t=e.pos.clone();this.audio.playExplosion(!0),this.cb.addShake(.95),this.cb.triggerHitstop(.045),this.physics.spawnBurst(t,16733440,32,24,.55,1.15),this.physics.spawnBurst(t,16436245,20,18,.42,.95),this.physics.spawnShockwave(t,16729344,22,.65),this.physics.impulseArea(t,22,34,18,n=>{this.onBodyBlasted(n),n.kind==="explosive"&&!n.exploded&&n!==e&&this.pendingTimers.push({t:.17,fn:()=>this.triggerExplosive(n)}),n.kind==="canopy"&&n.userData.pinned&&(n.userData.pinned=!1,n.awake=!0,n.vel.set((Math.random()-.5)*14,34,(Math.random()-.5)*14),n.angVel.set(4.5,3.2,-5),this.canopyLaunched||(this.canopyLaunched=!0,this.cb.addScore(1e3,"\uC8FC\uC720\uC18C \uC9C0\uBD95 \uC6B0\uC8FC\uB85C \uC0AC\uCD9C!!"),this.cb.unlockAchievement("gas_roof","\uC808\uB300 \uD3ED\uBC1C \uAE08\uC9C0\uB77C \uD588\uC796\uC544\uC694","\uC8FC\uC720\uC18C \uC5F0\uC1C4 \uD3ED\uBC1C\uB85C \uC9C0\uBD95 \uCE90\uB178\uD53C \uBC1C\uC0AC")))}),this.cb.addScore(450,`${e.label} \uB300\uD3ED\uBC1C!!`),this.physics.removeBody(e)}triggerVending(e){if(!(e.userData.ducksSpawned||e.userData.runaway))if(Math.random()<.5){e.userData.ducksSpawned=!0;for(let t=0;t<14;t++)this.spawnRubberDuck(e.pos);this.audio.playBounce(),this.cb.addScore(420,"\uC790\uD310\uAE30 \uB7EC\uBC84\uB355 \uB300\uBC29\uCD9C!!"),this.cb.unlockAchievement("vending_chaos","\uC790\uD310\uAE30 \uC790\uC544 \uAC01\uC131","\uC790\uD310\uAE30\uC5D0\uC11C \uB7EC\uBC84\uB355 \uBD84\uC218 \uD639\uC740 \uB3C4\uC8FC \uBC1C\uB3D9")}else e.userData.runaway=!0,e.userData.legL.visible=!0,e.userData.legR.visible=!0,e.awake=!0,this.audio.playScream(.8),this.cb.addScore(380,"\uC790\uD310\uAE30\uC5D0 \uB2E4\uB9AC\uAC00 \uB3CB\uC544 \uB3C4\uC8FC \uC911!!"),this.cb.unlockAchievement("vending_chaos","\uC790\uD310\uAE30 \uC790\uC544 \uAC01\uC131","\uC790\uD310\uAE30\uC5D0\uC11C \uB7EC\uBC84\uB355 \uBD84\uC218 \uD639\uC740 \uB3C4\uC8FC \uBC1C\uB3D9")}triggerCauldron(e){if(!e.userData.erupted){e.userData.erupted=!0;for(let t=0;t<12;t++)this.spawnGiantFry(e.pos);this.physics.spawnBurst(e.pos,16720384,30,20,.45,1),this.physics.spawnShockwave(e.pos,15680580,18,.55),this.audio.playExplosion(!1),this.cb.addScore(650,"\uC2EC\uC601 \uBD84\uC2DD \uB5A1\uBCF6\uC774 \uAC00\uB9C8\uC1A5 \uB300\uD3ED\uBC1C!!"),this.cb.unlockAchievement("simyeong","\uB0B4\uAC00 \uACE0\uC790\uB77C\uB2C8... \uC544\uB2C8 \uACE0\uB77C\uB2C8!","\uC2EC\uC601 \uBD84\uC2DD \uB5A1\uBCF6\uC774 \uAC00\uB9C8\uC1A5 \uB4A4\uC9D1\uAE30")}}onBodyBlasted(e){e.kind==="npc"&&e.userData.triggerPanic?e.userData.triggerPanic(e):e.kind==="truck"?e.userData.flippedTimer=4.5:e.kind==="vending"?this.triggerVending(e):e.kind==="cauldron"?this.triggerCauldron(e):e.kind==="animal_cat"&&e.userData.punchCooldown<=0&&(e.userData.punchCooldown=4,this.audio.playAnimalBark(!0),this.physics.spawnShockwave(e.pos,16096779,14,.45),this.physics.impulseArea(e.pos,14,28,14),this.cb.addScore(350,"\uCE58\uC988\uAE38\uB0E5\uC774 \uB0E5\uB0E5\uD380\uCE58 \uBC18\uACA9!!"),this.cb.unlockAchievement("cat_punch","\uAE38\uB0E5\uC774\uB294 \uAC74\uB4DC\uB294 \uAC8C \uC544\uB2C8\uB2E4","\uB3D9\uB124 \uB300\uC7A5 \uCE58\uC988\uAE38\uB0E5\uC774\uC5D0\uAC8C \uB0E5\uB0E5\uD380\uCE58 \uC720\uBC1C"))}checkAltarSacrifices(e){if(this.eclipseActive)return;let t=this.world.altarCenter;for(let n of this.physics.bodies){if(n.sacrificed||n.userData.pinned)continue;if(Math.hypot(n.pos.x-t.x,n.pos.z-t.z)<4.8&&n.pos.y<3.6&&(n.sacrificed=!0,this.sacrificeCount++,this.physics.spawnBurst(n.pos,16711748,24,16,.4,1),this.physics.spawnShockwave(t,16711748,16,.55),this.audio.playLoreChime(),this.cb.addScore(600,`\uC81C\uBB3C \uBD09\uD5CC (${this.sacrificeCount}/3): ${n.label}`),this.physics.removeBody(n),this.sacrificeCount>=3)){this.activateEclipse(e);break}}}activateEclipse(e){this.eclipseActive=!0,e.activateAwakened(),this.audio.playEclipseOrgan(),this.audio.setBgmMode("eclipse"),this.cb.setVisualTheme("eclipse"),this.cb.addShake(1.2),this.cb.addScore(2500,"\uC77C\uC2DD \uAC01\uC131 // ROOT \uAD00\uB9AC\uC790 \uAD8C\uD55C \uD0C8\uCDE8!!"),this.cb.setBanner("\uBD89\uC740 \uC77C\uC2DD \uAC01\uC131 \u2014 \uD0B9-\uACE0\uB77C\uB2C8 \uAC15\uB9BC","\uC2DC\uBBAC\uB808\uC774\uC158 \uAD00\uB9AC\uC790 \uAD8C\uD55C \uD574\uAE08! M\uD0A4\uB85C \uC5B8\uC81C\uB4E0 \uAC01\uC131 \uBAA8\uB4DC \uC804\uD658 \uAC00\uB2A5","#ff1e56"),this.cb.unlockAchievement("eclipse_king","\uC2DC\uBBAC\uB808\uC774\uC158 \uD30C\uAD34\uC790","\uACE0\uB300 \uC81C\uB2E8\uC5D0 \uC81C\uBB3C 3\uAC1C \uBD09\uD5CC\uD558\uC5EC \uBD89\uC740 \uC77C\uC2DD \uAC01\uC131")}update(e,t){for(let n=this.pendingTimers.length-1;n>=0;n--)if(this.pendingTimers[n].t-=e,this.pendingTimers[n].t<=0){let i=this.pendingTimers[n].fn;this.pendingTimers.splice(n,1),i()}for(let n=this.poopProjectiles.length-1;n>=0;n--){let i=this.poopProjectiles[n];i.life-=e,i.vel.y-=24*e,i.pos.addScaledVector(i.vel,e),i.mesh.position.copy(i.pos);let r=i.pos.y<=.25||i.life<=0;if(!r){for(let a of this.physics.bodies)if(a.pos.distanceTo(i.pos)<a.radius+.55){r=!0,a.awake=!0,a.vel.y+=14,a.vel.x+=(Math.random()-.5)*18,a.vel.z+=(Math.random()-.5)*18,a.angVel.set(9,9,9),a.kind==="npc"&&a.userData.setSpeech&&(a.userData.triggerPanic(a),a.userData.setSpeech("\uC73C\uC545 \uBE44\uB458\uAE30 \uB625!!","#f8fafc","#1e293b")),a.kind==="truck"?(a.userData.flippedTimer=5,this.audio.playHorn(),this.cb.addScore(400,"\uACE0\uC555 \uC751\uAC00 \uC9C1\uACA9 -> \uCC28\uB7C9 \uAE09\uBC1C\uC9C4!!")):a.kind==="explosive"?this.triggerExplosive(a):(this.onBodyBlasted(a),this.cb.addScore(180,`${a.label} \uC751\uAC00 \uBA85\uC911!`));break}}r&&(this.physics.spawnBurst(i.pos,16317180,10,9,.22,.55),this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.poopProjectiles.splice(n,1))}if(this.active){this.timer-=e,this.subTimer+=e;let n=this.active.id;if(n==="fries"&&this.subTimer>.65)this.subTimer=0,this.spawnGiantFry();else if(n==="trucks"&&this.subTimer>2.4)this.subTimer=0,this.spawnSkyPorter(),this.audio.playHorn();else if(n==="ufo"){let i=performance.now()*75e-5,r=Math.cos(i)*26,a=Math.sin(i*1.3)*26;this.world.ufoGroup.position.set(r,34,a),this.world.ufoGroup.rotation.y+=e*2.2;for(let o of this.physics.bodies){if(o.userData.pinned)continue;Math.hypot(o.pos.x-r,o.pos.z-a)<11.5&&(o.awake=!0,o.vel.y+=38*e,o.vel.x+=(r-o.pos.x)*2.5*e,o.vel.z+=(a-o.pos.z)*2.5*e,o.angVel.y=6)}Math.hypot(t.pos.x-r,t.pos.z-a)<11.5&&(t.vel.y+=34*e)}else n==="lizard"&&this.world.lizardEyesGroup.lookAt(t.pos.x,Math.max(4,t.pos.y),t.pos.z);this.timer<=0&&this.clearActive()}else this.autoCountdown-=e,this.autoCountdown<=0&&this.triggerRandom();this.checkAltarSacrifices(t)}}});var c0=Hh(()=>{vi();Sh();Eh();Ih();Ph();Lh();var Dh=["\uAC15\uB0A8 \uD55C\uBCF5\uD310 \uC815\uCCB4\uBD88\uBA85 \uACE0\uB77C\uB2C8-99 \uCD9C\uD604... \uBB3C\uB9AC\uBC95\uCE59 \uBD95\uAD34 \uC911",'\uD64D\uB300 \uB2ED\uB458\uAE30, "\uB0A0\uAE30 \uADC0\uCC2E\uC544\uC11C \uCC28\uB3C4 \uAC78\uC5B4\uB2E4\uB2CC\uB2E4" \uACF5\uC2DD \uC785\uC7A5 \uBC1C\uD45C',"\uC218\uC0B0\uC2DC\uC7A5 \uD0C8\uCD9C \uC0B0\uB099\uC9C0, \uD589\uC778\uACFC 1\uD1A4 \uD3EC\uD130\uB97C \uB3D9\uC2DC\uC5D0 \uB09A\uC544\uCC44\uACE0 \uB3C4\uC8FC","\uC18D\uBCF4: GS-999 \uD3B8\uC758\uC810 \uC790\uD310\uAE30 3\uB300 \uC911 \uC77C\uBD80\uAC00 \uB2E4\uB9AC\uAC00 \uB3CB\uC544 \uD0C8\uCD9C","\uC2EC\uC601 \uBD84\uC2DD \uC55E \uAC70\uB300 \uB5A1\uBCF6\uC774 \uAC00\uB9C8\uC1A5 \uC811\uADFC \uC8FC\uC758... \uAC10\uC790\uD280\uAE40 \uC8FC\uC758\uBCF4","\uB3D9\uB124 \uB300\uC7A5 \uCE58\uC988\uAE38\uB0E5\uC774 \uAC74\uB4DC\uB9B0 \uCC28\uB7C9, \uB0E5\uB0E5\uD380\uCE58 \uD55C \uBC29\uC5D0 \uC804\uBCF5","\uB0A8\uCABD \uBD89\uC740 \uC81C\uB2E8\uC5D0 \uBB3C\uCCB4 3\uAC1C\uB97C \uB123\uC9C0 \uB9C8\uC2DC\uC624 \u2014 \uC2DC\uBBAC\uB808\uC774\uC158 \uAD00\uB9AC\uC790 \uACBD\uACE0","\uACF5\uC0AC\uC7A5 \uD06C\uB808\uC778 \uC704 \uD2B8\uB7A8\uD384\uB9B0 \uB108\uBA38 \uD558\uB298\uC5D0 \uC758\uBB38\uC758 \uACF5\uC911\uC12C \uAD00\uCE21"],Tn={normal:{bg:8176890,fog:10278140,fogFar:170,sun:16774102,sunInt:1.55,hemiSky:9688575,hemiGnd:4938819,hemiInt:.72},zerog:{bg:1970232,fog:3020628,fogFar:165,sun:14202110,sunInt:1.25,hemiSky:11032055,hemiGnd:1973067,hemiInt:.85},fries:{bg:16096779,fog:16639626,fogFar:160,sun:16776171,sunInt:1.75,hemiSky:16707722,hemiGnd:7877903,hemiInt:.8},ufo:{bg:729632,fog:1260595,fogFar:155,sun:8843180,sunInt:1.15,hemiSky:3462041,hemiGnd:413243,hemiInt:.78},giants:{bg:8138002,fog:12730636,fogFar:155,sun:16701354,sunInt:1.45,hemiSky:16486972,hemiGnd:4396039,hemiInt:.75},lizard:{bg:1512479,fog:2827030,fogFar:175,sun:16707722,sunInt:1.2,hemiSky:16436245,hemiGnd:1841431,hemiInt:.7},matrix:{bg:200972,fog:336920,fogFar:160,sun:65436,sunInt:1.35,hemiSky:65436,hemiGnd:142370,hemiInt:.85},pinball:{bg:2822208,fog:4988309,fogFar:165,sun:16020150,sunInt:1.5,hemiSky:3718648,hemiGnd:8591427,hemiInt:.8},eclipse:{bg:2492436,fog:5377574,fogFar:175,sun:16734842,sunInt:2,hemiSky:16478597,hemiGnd:3871266,hemiInt:1.15}},xl=class{constructor(){this.canvas=document.getElementById("game-canvas"),this.renderer=new Va({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Qr,this.renderer.toneMapping=Ns,this.renderer.toneMappingExposure=1.08,this.scene=new xs,this.scene.background=new ke(Tn.normal.bg),this.scene.fog=new gs(Tn.normal.fog,42,Tn.normal.fogFar),this.camera=new Ht(64,window.innerWidth/window.innerHeight,.2,340),this.hemiLight=new Cs(Tn.normal.hemiSky,Tn.normal.hemiGnd,Tn.normal.hemiInt),this.scene.add(this.hemiLight),this.sunLight=new Ls(Tn.normal.sun,Tn.normal.sunInt),this.sunLight.position.set(42,68,28),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=5,this.sunLight.shadow.camera.far=210;let e=76;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.audio=new qa,this.physics=new Ya(this.scene),this.slowMo=!1,this.score=0,this.combo=0,this.comboTimer=0,this.hitstopTimer=0,this.shakeAmp=0,this.camDist=11.5,this.redButtonCooldown=0,this.started=!1,this.newsIndex=0,this.newsTimer=7,this.achievements=new Map,this.collectedLore=[],this.usedAnimals=new Set(["gorani"]),this.input={w:!1,a:!1,s:!1,d:!1,space:!1,shift:!1,left:!1,right:!1,up:!1,down:!1},this.dragging=!1,this.lastMouse={x:0,y:0},this.world=Ch(this.scene,this.physics,{playerPos:()=>this.player.pos,speedScale:()=>this.slowMo?.35:1,onDogDig:t=>{this.anomalies&&this.anomalies.spawnDugItem(t)}}),this.player=new Za(this.scene,this.physics,this.audio),this.anomalies=new Ja(this.scene,this.physics,this.world,this.audio,{addScore:(t,n,i)=>this.addScore(t,n,i),toast:(t,n,i)=>this.showToast(t,n,i),setBanner:(t,n,i)=>this.setAnomalyBanner(t,n,i),unlockAchievement:(t,n,i)=>this.unlockAchievement(t,n,i),addShake:t=>this.addShake(t),triggerHitstop:t=>{this.hitstopTimer=Math.max(this.hitstopTimer,t)},setVisualTheme:t=>this.applyTheme(t)}),this.bindUI(),this.bindInputs(),this.updateAnimalUI(),this.populateMatrixRain(),new URLSearchParams(window.location.search).get("qa")==="1"&&this.startGame(!0),window.__QA_API__={setAnimal:t=>this.switchAnimal(t),triggerAnomaly:t=>this.anomalies.triggerRandom(t),clearAnomaly:()=>this.anomalies.clearActive(),activateEclipse:()=>this.anomalies.activateEclipse(this.player),setCamera:(t,n,i)=>{this.player.camYaw=t,this.player.camPitch=n,i&&(this.camDist=i)},teleport:(t,n,i)=>{this.player.pos.set(t,n,i),this.player.vel.set(0,0,0)},performSpecial:()=>this.performSpecial(),performPrimary:()=>this.performPrimary(),stats:()=>({animal:this.player.animal,score:this.score,bodies:this.physics.bodies.length,wildAnimals:this.world.wildAnimals.length,npcs:this.world.npcs.length,anomaly:this.anomalies.active?this.anomalies.active.id:null,eclipse:this.anomalies.eclipseActive})},this.lastTime=performance.now(),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}populateMatrixRain(){let e=document.getElementById("matrix-overlay");if(!e)return;let t=[],n="01GORANI_99ERROR//ROOT_BREACH#$@*+=[]{}";for(let i=0;i<24;i++){let r="";for(let a=0;a<92;a++)r+=Math.random()<.14?n[Math.floor(Math.random()*n.length)]:" ";t.push(r)}e.textContent=`[SYS_BREACH] SIM_ID: K_TOWN_099 // ENTITY: GORANI_99 // REALITY_INTEGRITY: 12.4%
`+t.join(`
`)}applyTheme(e){let t=Tn[e]||Tn.normal;this.scene.background.setHex(t.bg),this.scene.fog.color.setHex(t.fog),this.scene.fog.far=t.fogFar,this.sunLight.color.setHex(t.sun),this.sunLight.intensity=t.sunInt,this.hemiLight.color.setHex(t.hemiSky),this.hemiLight.groundColor.setHex(t.hemiGnd),this.hemiLight.intensity=t.hemiInt;let n=document.getElementById("matrix-overlay");n&&n.classList.toggle("active",e==="matrix")}bindUI(){this.ui={score:document.getElementById("score-value"),combo:document.getElementById("combo-badge"),loreCount:document.getElementById("lore-count"),achCount:document.getElementById("ach-count"),sacCount:document.getElementById("sac-count"),newsText:document.getElementById("news-text"),banner:document.getElementById("anomaly-banner"),bannerTitle:document.getElementById("anomaly-title"),bannerSub:document.getElementById("anomaly-sub"),toastStack:document.getElementById("toast-stack"),popups:document.getElementById("floating-popups"),abilityBar:document.getElementById("ability-bar"),startModal:document.getElementById("start-modal"),loreModal:document.getElementById("lore-modal"),loreList:document.getElementById("lore-list"),achList:document.getElementById("ach-list"),muteBtn:document.getElementById("btn-mute")},document.getElementById("btn-start").addEventListener("click",()=>this.startGame(!1)),document.getElementById("btn-chaos").addEventListener("click",()=>{this.audio.init(),this.anomalies.triggerRandom()}),document.getElementById("btn-mutate").addEventListener("click",()=>{this.audio.init();let e=this.player.cycleMutation();this.showToast("\uB3CC\uC5F0\uBCC0\uC774 \uC804\uD658",e)}),document.getElementById("btn-lore").addEventListener("click",()=>this.openLoreModal()),document.getElementById("btn-close-lore").addEventListener("click",()=>this.ui.loreModal.classList.add("hidden")),this.ui.muteBtn.addEventListener("click",()=>{this.audio.init(),this.audio.setMuted(!this.audio.muted),this.ui.muteBtn.textContent=this.audio.muted?"\uC18C\uB9AC: OFF":"\uC18C\uB9AC: ON"}),document.querySelectorAll(".animal-slot").forEach(e=>{e.addEventListener("click",()=>{this.audio.init(),this.switchAnimal(e.dataset.animal)})})}startGame(e=!1){this.started=!0,this.ui.startModal.classList.add("hidden"),e||(this.audio.init(),this.showToast("\uC774\uC0C1\uD55C \uB3D9\uB124\uC5D0 \uC624\uC2E0 \uAC78 \uD658\uC601\uD569\uB2C8\uB2E4",'\uC55E\uC5D0 \uC788\uB294 "\uC808\uB300 \uB204\uB974\uC9C0 \uB9C8\uC2DC\uC624" \uBE68\uAC04 \uBC84\uD2BC\uBD80\uD130 \uBC15\uC544\uBCF4\uC138\uC694!'))}switchAnimal(e){if(!ni[e])return;let t=this.player.setAnimal(e);this.usedAnimals.add(e),this.updateAnimalUI(),this.showToast(`[${t.key}] ${t.title}`,t.tagline),this.usedAnimals.size>=4&&this.unlockAchievement("all_animals","K-\uC57C\uC0DD\uB3D9\uBB3C \uB300\uD1B5\uD569","\uACE0\uB77C\uB2C8\xB7\uB2ED\uB458\uAE30\xB7\uC0B0\uB099\uC9C0\xB7\uBA67\uB3FC\uC9C0 4\uC885 \uBCC0\uC2E0 \uC804\uBD80 \uCCB4\uD5D8")}updateAnimalUI(){let e=this.player.getMeta();document.querySelectorAll(".animal-slot").forEach(t=>{t.classList.toggle("active",t.dataset.animal===this.player.animal)}),this.ui.abilityBar.innerHTML=`<span><b>\uC88C\uD074\uB9AD</b> ${e.leftLabel}</span><span><b>\uC6B0\uD074\uB9AD/E</b> ${e.rightLabel}</span><span><b>Q</b> ${e.qLabel}</span>`}bindInputs(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),this.canvas.addEventListener("mousedown",e=>{if(this.started){if(this.audio.init(),document.pointerLockElement!==this.canvas){this.dragging=!0,this.lastMouse={x:e.clientX,y:e.clientY},e.button===0?(this.canvas.requestPointerLock?.(),this.performPrimary()):e.button===2&&this.performSecondary();return}e.button===0?this.performPrimary():e.button===2&&this.performSecondary()}}),window.addEventListener("mouseup",()=>{this.dragging=!1}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{if(!this.started)return;let t=0,n=0;if(document.pointerLockElement===this.canvas)t=e.movementX,n=e.movementY;else if(this.dragging)t=e.clientX-this.lastMouse.x,n=e.clientY-this.lastMouse.y,this.lastMouse={x:e.clientX,y:e.clientY};else return;let i=.0042;this.player.camYaw-=t*i,this.player.camPitch=Math.max(-.22,Math.min(1.12,this.player.camPitch+n*i))}),window.addEventListener("wheel",e=>{this.camDist=Math.max(5.5,Math.min(26,this.camDist+e.deltaY*.01))},{passive:!0}),window.addEventListener("keydown",e=>{if(!this.started&&(e.code==="Enter"||e.code==="Space")){this.startGame(!1);return}if(this.started&&(this.audio.init(),e.code==="KeyW"&&(this.input.w=!0),e.code==="KeyS"&&(this.input.s=!0),e.code==="KeyA"&&(this.input.a=!0),e.code==="KeyD"&&(this.input.d=!0),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&(this.input.shift=!0),e.code==="ArrowLeft"&&(this.input.left=!0),e.code==="ArrowRight"&&(this.input.right=!0),e.code==="ArrowUp"&&(this.input.up=!0),e.code==="ArrowDown"&&(this.input.down=!0),e.code==="Space"&&(e.preventDefault(),!this.input.space&&!this.player.ragdoll&&this.player.jumpsLeft>0&&(this.player.vel.y=this.player.getMeta().jump*(this.player.mutationIndex===1?1.25:1),this.player.jumpsLeft--,this.audio.playBounce()),this.input.space=!0),!e.repeat)){if(e.code==="Digit1"&&this.switchAnimal("gorani"),e.code==="Digit2"&&this.switchAnimal("pigeon"),e.code==="Digit3"&&this.switchAnimal("octopus"),e.code==="Digit4"&&this.switchAnimal("boar"),e.code==="KeyE"&&this.performSecondary(),e.code==="KeyQ"&&this.performSpecial(),e.code==="KeyR"){let t=this.player.toggleRagdoll();this.addScore(t?50:0,t?"\uC778\uC0DD \uD3EC\uAE30 \uB798\uADF8\uB3CC!":"")}if(e.code==="KeyF"&&(this.slowMo=!this.slowMo,this.audio.setSlowMo(this.slowMo),this.showToast("\uC2AC\uB85C\uC6B0 \uBAA8\uC158",this.slowMo?"\uC2DC\uB124\uB9C8\uD2F1 \uCE74\uC624\uC2A4 0.35x ON":"\uC815\uC0C1 \uC18D\uB3C4 \uBCF5\uADC0")),e.code==="KeyM"){let t=this.player.cycleMutation();this.showToast("\uB3CC\uC5F0\uBCC0\uC774 \uC804\uD658",t)}e.code==="KeyX"&&this.anomalies.triggerRandom(),e.code==="Tab"&&(e.preventDefault(),this.ui.loreModal.classList.contains("hidden")?this.openLoreModal():this.ui.loreModal.classList.add("hidden"))}}),window.addEventListener("keyup",e=>{e.code==="KeyW"&&(this.input.w=!1),e.code==="KeyS"&&(this.input.s=!1),e.code==="KeyA"&&(this.input.a=!1),e.code==="KeyD"&&(this.input.d=!1),e.code==="Space"&&(this.input.space=!1),(e.code==="ShiftLeft"||e.code==="ShiftRight")&&(this.input.shift=!1),e.code==="ArrowLeft"&&(this.input.left=!1),e.code==="ArrowRight"&&(this.input.right=!1),e.code==="ArrowUp"&&(this.input.up=!1),e.code==="ArrowDown"&&(this.input.down=!1)})}performPrimary(){if(this.player.actionCooldown>0)return;let e=this.player,t=new L(Math.sin(e.yaw),0,Math.cos(e.yaw));if(e.animal==="pigeon"){e.actionCooldown=.24,e.actionTimer=.16;let r=new L(-Math.sin(e.camYaw)*Math.cos(e.camPitch),-Math.sin(e.camPitch)-.15,-Math.cos(e.camYaw)*Math.cos(e.camPitch)).normalize();this.anomalies.spawnPoopBomb(e.pos.clone().add(new L(0,.2,0)),r),this.audio.playPigeon(!1);return}if(e.animal==="octopus"){e.actionCooldown=.42,e.actionTimer=.26,this.audio.playSquelch(!0),this.physics.spawnBurst(e.pos,592139,26,15,.34,.75),this.physics.spawnShockwave(e.pos,1976635,14*e.scaleCurrent,.42);let r=this.physics.impulseArea(e.pos,13*e.scaleCurrent,22*e.scaleCurrent,11,a=>this.handleHitBody(a));r.length>0&&(this.addShake(.35),this.addScore(r.length*110,`\uBA39\uBB3C \uD3ED\uBC1C x${r.length}!`));return}if(e.animal==="boar"){e.actionCooldown=.6,e.actionTimer=.45,e.boarChargeTimer=1.05,e.vel.x=t.x*36*e.scaleCurrent,e.vel.z=t.z*36*e.scaleCurrent,this.audio.playBoarRoar(),this.physics.spawnBurst(e.pos,16347926,14,12,.3,.45),this.addShake(.38);return}e.actionCooldown=.36,e.actionTimer=.26,e.vel.x+=t.x*16,e.vel.z+=t.z*16,e.vel.y=Math.max(e.vel.y,4.5),this.audio.playHeadbutt(e.scaleCurrent);let n=e.pos.clone().addScaledVector(t,2.2*e.scaleCurrent),i=this.physics.impulseArea(n,4.8*e.scaleCurrent,26*e.scaleCurrent,12,r=>this.handleHitBody(r));i.length>0&&(this.addShake(.45),this.hitstopTimer=Math.max(this.hitstopTimer,.032),this.physics.spawnBurst(n,16436245,14,14,.26,.48),this.addScore(i.length*130,`\uACE0\uB77C\uB2C8 \uBC15\uCE58\uAE30!! (${i[0].label})`,n)),this.checkRedButtonHit(n)}performSecondary(){let e=this.player.useGrappleOrSecondary(()=>{let t=this.player.pos.clone().add(new L(Math.sin(this.player.yaw)*8,0,Math.cos(this.player.yaw)*8));this.anomalies.summonPigeonSwarm(t)});e.action==="grab"?this.addScore(90,`${e.body.label} \uB09A\uC544\uCC54!`,e.body.pos):e.action==="release"?this.addScore(150,`${e.body.label} \uC9D1\uC5B4\uB358\uC9D0!`,e.body.pos):e.action==="grab_multi"?(this.addScore(e.bodies.length*110,`\uCD09\uC218 ${e.total}\uC911 \uD761\uCC29!!`),e.total>=4&&this.unlockAchievement("octo_grab","\uBB38\uC5B4\uBC1C\uC2DD \uACBD\uC601","\uC0B0\uB099\uC9C0 \uCD09\uC218\uB85C 4\uAC1C \uC774\uC0C1 \uB3D9\uC2DC \uD761\uCC29")):e.action==="release_multi"&&(this.addScore(e.bodies.length*160,`\uC0B0\uB099\uC9C0 ${e.bodies.length}\uC5F0\uBC1C \uCD09\uC218 \uC0B0\uD0C4!!`),this.addShake(.45))}performSpecial(){if(this.player.specialCooldown>0)return;let e=this.player;if(e.animal==="pigeon"){e.specialCooldown=1.4,e.specialTimer=.55,this.audio.playPigeon(!0);for(let i=0;i<8;i++){let r=i/8*Math.PI*2;this.anomalies.spawnPoopBomb(e.pos.clone().add(new L(0,1,0)),new L(Math.cos(r)*.65,-.3,Math.sin(r)*.65).normalize())}this.addScore(220,"360\uB3C4 \uACE0\uC555 \uC751\uAC00 \uD3ED\uACA9!!");return}if(e.animal==="octopus"){e.specialCooldown=1.3,e.specialTimer=.7,this.audio.playSquelch(!0),this.physics.spawnShockwave(e.pos,16478597,19*e.scaleCurrent,.55);let i=this.physics.impulseArea(e.pos,18*e.scaleCurrent,28*e.scaleCurrent,15,r=>this.handleHitBody(r));this.addShake(.55),this.addScore(260+i.length*90,"\uC0B0\uB099\uC9C0 \uD68C\uC624\uB9AC \uBE68\uD310 \uC2A4\uD540!!");return}if(e.animal==="boar"){e.specialCooldown=1.4,e.specialTimer=.6,this.audio.playBoarRoar(),this.audio.playExplosion(!1),this.physics.spawnShockwave(e.pos,15680580,24*e.scaleCurrent,.6),this.physics.spawnBurst(e.pos,9584654,28,18,.36,.75);let i=this.physics.impulseArea(e.pos,23*e.scaleCurrent,32*e.scaleCurrent,19,r=>this.handleHitBody(r));this.addShake(.85),this.hitstopTimer=Math.max(this.hitstopTimer,.04),this.addScore(340+i.length*110,"\uAFC0\uAFC0 \uC9C0\uC9C4 \uC2A4\uD1B0\uD504 \uCF85!!");return}e.specialCooldown=1.15,e.specialTimer=.68;let t=e.scaleCurrent>1.6;this.audio.playScreech(t),this.physics.spawnShockwave(e.pos,t?16711765:2282478,(t?28:19)*Math.max(1,e.scaleCurrent*.8),.55),this.physics.spawnBurst(e.getMouthWorldPos(),2282478,16,15,.25,.5);let n=this.physics.impulseArea(e.pos,20*Math.max(1,e.scaleCurrent*.85),29*e.scaleCurrent,15,i=>this.handleHitBody(i));this.addShake(t?.85:.5),this.addScore(200+n.length*100,"\uB060\uC57C\uC544\uC544\uC545!! \uCD08\uC74C\uD30C \uC808\uADDC",e.pos),this.checkRedButtonHit(e.pos,10)}handleHitBody(e){if(e.kind==="explosive"){this.anomalies.triggerExplosive(e);return}this.anomalies.onBodyBlasted(e),e.kind==="npc"?this.audio.playScream(Math.random()):e.kind==="truck"?this.audio.playHorn():e.kind==="animal_boar"?(this.audio.playBoarRoar(),this.unlockAchievement("boar_clash","\uB3C4\uC2EC \uCD5C\uAC15\uC790 \uACB0\uC815\uC804","\uAC11\uD22D\uD280 \uC57C\uC0DD \uBA67\uB3FC\uC9C0\uC640 \uC815\uBA74 \uCDA9\uB3CC!")):e.kind==="animal_dog"&&this.audio.playAnimalBark(!1)}checkRedButtonHit(e,t=4.6){this.redButtonCooldown>0||e.distanceTo(this.world.redButtonPos)<t&&(this.redButtonCooldown=2.8,this.world.redButtonCap.position.y=1.08,setTimeout(()=>{this.world.redButtonCap.position.y=1.32},280),this.anomalies.triggerRandom())}addShake(e){this.shakeAmp=Math.min(1.3,this.shakeAmp+e)}addScore(e,t="",n=null){if(!e)return;this.combo++,this.comboTimer=4;let i=Math.min(8,1+Math.floor(this.combo/4)),r=e*i;this.score+=r,this.ui.score.textContent=this.score.toLocaleString("ko-KR"),this.ui.combo.textContent=`x${i} (${this.combo} COMBO)`,this.ui.combo.classList.add("visible"),t&&this.spawnFloatingPopup(`+${r} ${t}`,n||this.player.pos),this.score>=1e4&&this.unlockAchievement("chaos_10k","\uBB3C\uB9AC\uC5D4\uC9C4 \uD30C\uAD34\uC790","\uCE74\uC624\uC2A4 \uC810\uC218 10,000\uC810 \uB3CC\uD30C!")}spawnFloatingPopup(e,t){let n=t.clone();if(n.y+=1.8,n.project(this.camera),n.z>1)return;let i=Math.max(190,Math.min(window.innerWidth-190,(n.x*.5+.5)*window.innerWidth)),r=Math.max(100,Math.min(window.innerHeight-130,(-n.y*.5+.5)*window.innerHeight)),a=document.createElement("div");a.className="float-pop",a.style.left=`${i}px`,a.style.top=`${r}px`,a.textContent=e,this.ui.popups.appendChild(a),setTimeout(()=>a.remove(),1060)}setAnomalyBanner(e,t,n){if(!e){this.ui.banner.classList.remove("active");return}this.ui.bannerTitle.textContent=e,this.ui.bannerSub.textContent=t,this.ui.banner.style.borderColor=n||"#f59e0b",this.ui.banner.classList.add("active")}showToast(e,t,n=!1){let i=document.createElement("div");for(i.className=`toast-item${n?" ach":""}`,i.innerHTML=`<div class="toast-title">${e}</div><div>${t}</div>`,this.ui.toastStack.appendChild(i);this.ui.toastStack.children.length>4;)this.ui.toastStack.firstChild.remove();setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.3s",setTimeout(()=>i.remove(),320)},4200)}unlockAchievement(e,t,n){this.achievements.has(e)||(this.achievements.set(e,{title:t,desc:n}),this.ui.achCount.textContent=`${this.achievements.size}/8`,this.showToast(`\uC5C5\uC801 \uB2EC\uC131: ${t}`,n,!0))}openLoreModal(){if(document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.ui.loreList.innerHTML="",this.world.loreCubes.forEach(e=>{let t=document.createElement("div");t.className=`lore-entry${e.collected?"":" locked"}`,t.innerHTML=e.collected?`<strong>${e.title}</strong>${e.text}`:`<strong>??? [\uBBF8\uBC1C\uACAC \uAE30\uC5B5 \uC870\uAC01 #0${e.index+1}]</strong>\uB3C4\uC2DC \uC5B4\uB518\uAC00\uC758 \uC625\uC0C1, \uD06C\uB808\uC778, \uC81C\uB2E8, \uD639\uC740 \uD558\uB298\uC12C\uC5D0 \uB5A0 \uC788\uB294 \uAE00\uB9AC\uCE58 \uD050\uBE0C\uB97C \uCC3E\uC73C\uC138\uC694.`,this.ui.loreList.appendChild(t)}),this.ui.achList.innerHTML="",this.achievements.size===0)this.ui.achList.innerHTML='<div class="lore-entry locked">\uC544\uC9C1 \uB2EC\uC131\uD55C \uC5C5\uC801\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uBE68\uAC04 \uBC84\uD2BC\uBD80\uD130 \uB4E4\uC774\uBC1B\uC73C\uC138\uC694!</div>';else for(let e of this.achievements.values()){let t=document.createElement("div");t.className="lore-entry",t.innerHTML=`<strong>[\uB2EC\uC131] ${e.title}</strong>${e.desc}`,this.ui.achList.appendChild(t)}this.ui.loreModal.classList.remove("hidden")}updateWorldAmbient(e,t){for(let a of this.world.clouds)a.mesh.position.x+=a.speed*e,a.mesh.position.x>105&&(a.mesh.position.x=-105);let n=this.world.fountainCenter;for(let a of this.world.waterDrops){let l=(t*.0014+a.phase)%1,o=l*3.1,c=4.1+Math.sin(l*Math.PI)*2.1-l*3;a.mesh.position.set(n.x+Math.cos(a.ang)*o,Math.max(1.1,c),n.z+Math.sin(a.ang)*o)}if(this.world.altarRing){this.world.altarRing.rotation.z+=e*(this.anomalies.eclipseActive?2.4:.7);let a=1+Math.sin(t*.005)*.06;this.world.altarRing.scale.setScalar(a)}for(let a of this.world.loreCubes)a.collected||(a.mesh.rotation.y+=e*1.8,a.mesh.rotation.x+=e*1.1,a.pos.distanceTo(this.player.pos)<2.6*this.player.scaleCurrent&&(a.collected=!0,a.mesh.visible=!1,this.collectedLore.push(a),this.audio.playLoreChime(),this.ui.loreCount.textContent=`${this.collectedLore.length}/5`,this.addScore(800,`${a.title} \uD68D\uB4DD!`),this.showToast(a.title,a.text,!0),this.collectedLore.length===5&&this.unlockAchievement("true_ending","\uAE68\uC5B4\uC788\uB294 \uD53C\uD5D8\uCCB4 \uACE0\uB77C\uB2C8-99","\uC228\uACA8\uC9C4 \uAE00\uB9AC\uCE58 \uAE30\uC5B5 \uC870\uAC01 5\uAC1C\uB97C \uBAA8\uB450 \uC218\uC9D1")));this.player.pos.y>46&&this.player.pos.distanceTo(this.world.skyIslandCenter)<16&&this.unlockAchievement("sky_island","\uBBF8\uB2C8 \uC5D0\uC5B4\uD5E4\uC774\uBE10 \uC815\uBCF5","\uD558\uB298 \uC704 \uBE44\uBC00 \uACF5\uC911 \uAE30\uACC4\uC12C\uC5D0 \uCC29\uB959 \uC131\uACF5!");let i=this.player,r=Math.hypot(i.vel.x,i.vel.z);for(let a of this.physics.bodies){if(a.userData.pinned||a.hitCooldown>0)continue;if(i.pos.distanceTo(a.pos)<i.radius+a.radius){a.hitCooldown=.25;let o=a.pos.clone().sub(i.pos).normalize(),c=i.animal==="boar"&&(i.boarChargeTimer>0||r>16),h=(c?34:Math.max(10,r*1.15))*i.scaleCurrent;a.vel.x+=o.x*h/Math.sqrt(a.mass),a.vel.z+=o.z*h/Math.sqrt(a.mass),a.vel.y+=c?15:7.5,a.angVel.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),a.awake=!0,(c||r>12||i.scaleCurrent>1.8)&&(this.handleHitBody(a),c?(this.addShake(.32),this.addScore(160,`\uBA67\uB3FC\uC9C0 \uBD88\uB3C4\uC800 \uAD00\uD1B5! (${a.label})`,a.pos)):this.addScore(65,`${a.label} \uB4E4\uC774\uBC1B\uC74C`,a.pos))}}this.checkRedButtonHit(i.pos,2.3*i.scaleCurrent)}updateCamera(e){let t=this.player;this.input.left&&(t.camYaw+=2.3*e),this.input.right&&(t.camYaw-=2.3*e),this.input.up&&(t.camPitch=Math.max(-.22,t.camPitch-1.5*e)),this.input.down&&(t.camPitch=Math.min(1.12,t.camPitch+1.5*e));let n=this.camDist*(.75+t.scaleCurrent*.45),i=t.pos.clone().add(new L(0,1.35*t.scaleCurrent,0)),r=new L(Math.sin(t.camYaw)*Math.cos(t.camPitch)*n,Math.sin(t.camPitch)*n+1.4,Math.cos(t.camYaw)*Math.cos(t.camPitch)*n),a=i.clone().add(r);a.y<.85&&(a.y=.85),this.shakeAmp>.005&&(a.x+=(Math.random()-.5)*this.shakeAmp*1.4,a.y+=(Math.random()-.5)*this.shakeAmp*1.4,a.z+=(Math.random()-.5)*this.shakeAmp*1.4,this.shakeAmp*=Math.pow(.84,e*60)),this.camera.position.lerp(a,Math.min(1,e*14)),this.camera.lookAt(i);let l=Math.hypot(t.vel.x,t.vel.z),o=64+Math.min(18,Math.max(0,l-14)*.75);Math.abs(this.camera.fov-o)>.1&&(this.camera.fov+=(o-this.camera.fov)*Math.min(1,e*8),this.camera.updateProjectionMatrix())}loop(e){requestAnimationFrame(this.loop);let t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.hitstopTimer>0){this.hitstopTimer-=t,this.renderer.render(this.scene,this.camera);return}let n=t*(this.slowMo?.35:1);if(this.redButtonCooldown>0&&(this.redButtonCooldown-=t),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=0,this.ui.combo.classList.remove("visible"))),this.newsTimer-=t,this.newsTimer<=0&&(this.newsTimer=7.5,this.newsIndex=(this.newsIndex+1)%Dh.length,this.ui.newsText.textContent=Dh[this.newsIndex]),this.ui.sacCount.textContent=this.anomalies.eclipseActive?"\uAC01\uC131 \uC644\uB8CC!":`${this.anomalies.sacrificeCount}/3`,this.started){let i=this.input.shift?1.42:1;this.player.update(n,this.input,i,()=>{this.addScore(180,"\uD2B8\uB7A8\uD384\uB9B0 \uCD08\uACE0\uACF5 \uC810\uD504!!",this.player.pos)}),this.physics.step(n,{onTrampoline:r=>{this.audio.playBounce(),this.addScore(120,`${r.label} \uD558\uB298\uB85C \uBC1C\uC0AC!`,r.pos)},onDynamicImpact:(r,a)=>{r.kind==="explosive"&&this.anomalies.triggerExplosive(r),a.kind==="explosive"&&this.anomalies.triggerExplosive(a),r.kind==="vending"&&this.anomalies.triggerVending(r),a.kind==="vending"&&this.anomalies.triggerVending(a),r.kind==="cauldron"&&this.anomalies.triggerCauldron(r),a.kind==="cauldron"&&this.anomalies.triggerCauldron(a)}}),this.anomalies.update(n,this.player),this.updateWorldAmbient(n,e)}else{let i=e*25e-5;this.camera.position.set(Math.sin(i)*26,13.5,Math.cos(i)*26),this.camera.lookAt(0,2.5,-2),this.physics.step(n*.5)}this.started&&this.updateCamera(t),this.renderer.render(this.scene,this.camera)}};window.addEventListener("DOMContentLoaded",()=>{new xl})});c0();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
