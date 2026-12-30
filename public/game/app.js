const ws={};let ys=null;class mi{constructor(e,t){this.g=e,this.s=t}get v(){return this.g()}set v(e){this.s(e)}}const N=(u,e)=>new mi(u,e),Be=u=>u==null?null:u.$c?u.$c():u,bs=(u,e)=>u==null?null:e(u),F=(u,e)=>(e(u),u),xs=u=>{throw u},gi=u=>Object.assign(Object.create(Object.getPrototypeOf(u)),u),h0=(u,e)=>{const t=new Array(u);for(let a=0;a<u;a++)t[a]=e();return t},ks=(u,e,t)=>h0(u,()=>h0(e,t)),St=(u,e)=>{const t=u.get(e);if(t===void 0)throw new Error("키 없음: "+e);return t},se=(u,e,t)=>(u.set(e,t),t),Ms=(u,e,t)=>{const a=u.get(e);return u.set(e,a+t),a},G0=(u,e,t)=>{const a=u.get(e);return a===void 0?(t.v=typeof t.v=="number"?0:null,!1):(t.v=a,!0)},zs=(u,e)=>u.has(e)?!1:(u.add(e),!0),vi=(u,e)=>{for(const t of e)u.push(t)},Tt=(u,e)=>{const t=u.indexOf(e);return t<0?!1:(u.splice(t,1),!0)},wi=(u,e)=>{let t=0;for(let a=u.length-1;a>=0;a--)e(u[a])&&(u.splice(a,1),t++);return t},Ge=(u,e)=>u<e?-1:u>e?1:0,Bs=u=>u.sort(Ge),Ss=(u,e,t)=>u.slice(e,e+t),qe=u=>{const e=[];for(let t=0;t<(u??"").length;t++)e.push(u.charCodeAt(t));return e},yi=(u,e,t)=>{for(let a=0;a<u.length;a++)e[t+a]=u[a]},X0=(u,e)=>u?(...t)=>(u(...t),e(...t)):e,Ct=u=>{const e=u.next();return u.Current=e.value,!e.done},Ts=u=>String(parseFloat(Math.fround(u).toPrecision(7))),Cs=u=>u==null?"":u.ToString?u.ToString():String(u),Pt=u=>{const e=Math.round(u);return Math.abs(u%1)===.5&&e%2!==0?e-1:e},Ps=(u,e)=>{const t=10**e;return Pt(u*t)/t},k0=(u,e)=>{let t;if(t=/^N(\d)$/.exec(e))return Number(u).toLocaleString("en-US",{minimumFractionDigits:+t[1],maximumFractionDigits:+t[1]});if(t=/^F(\d)$/.exec(e))return Number(u).toFixed(+t[1]);if(t=/^(0+)(?:\.(0*)(#*))?$/.exec(e)){let a=Math.abs(u).toFixed((t[2]||"").length+(t[3]||"").length);t[3]&&(a=a.replace(new RegExp("0{0,"+t[3].length+"}$"),"").replace(/\.$/,""));let[o,i]=a.split(".");return o=o.padStart(t[1].length,"0"),(u<0&&+a!=0?"-":"")+o+(i?"."+i:"")}return console.warn("서식",e),String(u)},Rs=(u,e,t)=>{let a=[u];for(const o of e){const i=typeof o=="number"?String.fromCharCode(o):o;a=a.flatMap(n=>n.split(i))}return t?a.filter(o=>o!==""):a},Rt=(u,e)=>{let t=u.length;for(;t>0&&e.includes(u[t-1]);)t--;return u.slice(0,t)},bi=(u,e)=>{u=Rt(u,e);let t=0;for(;t<u.length&&e.includes(u[t]);)t++;return u.slice(t)},xi=u=>u>=48&&u<=57,As=u=>/\p{L}/u.test(String.fromCharCode(u)),Is=u=>/\s/.test(String.fromCharCode(u)),Ls=u=>String.fromCharCode(u).toLowerCase().charCodeAt(0),ki=(u,e)=>{const t=/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?\s*$/i.test(u??"")?parseFloat(u):NaN;return e.v=Number.isNaN(t)?0:t,!Number.isNaN(t)},Mi=(u,e)=>{const t=/^\s*[-+]?\d+\s*$/.test(u??"");return e.v=t?parseInt(u,10):0,t};class zi{constructor(e){this.s=typeof e=="string"?e:""}Append(e){return this.s+=e,this}ToString(){return this.s}$get(e){return this.s.charCodeAt(e)}get length(){return this.s.length}}class Se{constructor(e){this.a=(e===void 0?Math.random()*4294967296:e*2654435761+1)>>>0}NextDouble(){let e=this.a=this.a+1831565813|0;return e=Math.imul(e^e>>>15,1|e),e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}Next(e,t){return e===void 0?Math.floor(this.NextDouble()*2147483647):(t===void 0&&(t=e,e=0),e+Math.floor(this.NextDouble()*(t-e)))}}const At=u=>{if(!u){const e=[];return{Success:!1,Value:"",Index:0,Length:0,Groups:new Proxy(e,{get:()=>({Success:!1,Value:""})})}}return{Success:!0,Value:u[0],Index:u.index,Length:u[0].length,Groups:[...u].map(e=>({Success:e!==void 0,Value:e??""}))}};class E0{constructor(e,t){let a="u";t&1&&(a+="i"),this.p=e,this.r=new RegExp(e,a),this.g=new RegExp(e,a+"g")}Match(e){return At(this.r.exec(e??""))}Matches(e){return[...(e??"").matchAll(this.g)].map(At)}IsMatch(e){return this.r.test(e??"")}Replace(e,t){return e.replace(this.g,t)}static Replace(e,t,a){return e.replace(new RegExp(t,"gu"),a)}static Match(e,t){return new E0(t,0).Match(e)}static IsMatch(e,t){return new RegExp(t,"u").test(e)}static Matches(e,t){return new E0(t,0).Matches(e)}}class Bi{static[Symbol.hasInstance](e){return e!=null&&typeof e.next=="function"}}const Si=()=>({ToString:()=>[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,"0")).join("")}),Ti=()=>({ToString:u=>{const e=new Date,t=a=>String(a).padStart(2,"0");return u.replace("yyyy",e.getFullYear()).replace("MM",t(e.getMonth()+1)).replace("dd",t(e.getDate())).replace("HH",t(e.getHours())).replace("mm",t(e.getMinutes()))}});class Ci{constructor(e){const t=new URL(e);this.origin=t.origin,this.href=t.href}}const Pi={GetBytes:u=>new TextEncoder().encode(u)},O=u=>u!=null&&!u.dead,Ye=(u,e)=>{const t=O(u),a=O(e);return!t&&!a||t&&a&&u===e},Ri=(u,e)=>u!=null&&u instanceof e,Ai=(u,e)=>Ri(u,e)?u:null;class c{constructor(e=0,t=0){this.x=e,this.y=t}$c(){return new c(this.x,this.y)}static get zero(){return new c(0,0)}static get one(){return new c(1,1)}static get up(){return new c(0,1)}static get right(){return new c(1,0)}get sqrMagnitude(){return this.x*this.x+this.y*this.y}get magnitude(){return Math.hypot(this.x,this.y)}get normalized(){const e=this.magnitude;return e>1e-5?new c(this.x/e,this.y/e):new c}static op_Addition(e,t){return new c(e.x+t.x,e.y+t.y)}static op_Subtraction(e,t){return new c(e.x-t.x,e.y-t.y)}static op_UnaryNegation(e){return new c(-e.x,-e.y)}static op_Multiply(e,t){return new c(e.x*t,e.y*t)}static op_MultiplyL(e,t){return new c(t.x*e,t.y*e)}static op_Division(e,t){return new c(e.x/t,e.y/t)}static op_Equality(e,t){const a=e.x-t.x,o=e.y-t.y;return a*a+o*o<1e-11}static op_Inequality(e,t){return!c.op_Equality(e,t)}static Dot(e,t){return e.x*t.x+e.y*t.y}static Lerp(e,t,a){return a=a<0?0:a>1?1:a,new c(e.x+(t.x-e.x)*a,e.y+(t.y-e.y)*a)}static ClampMagnitude(e,t){const a=e.magnitude;return a>t?new c(e.x*t/a,e.y*t/a):e.$c()}}class s{constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}$c(){return new s(this.x,this.y,this.z)}$get(e){return e===0?this.x:e===1?this.y:this.z}$set(e,t){return e===0?this.x=t:e===1?this.y=t:this.z=t,t}static get zero(){return new s(0,0,0)}static get one(){return new s(1,1,1)}static get up(){return new s(0,1,0)}static get down(){return new s(0,-1,0)}static get right(){return new s(1,0,0)}static get left(){return new s(-1,0,0)}static get forward(){return new s(0,0,1)}static get back(){return new s(0,0,-1)}get sqrMagnitude(){return this.x*this.x+this.y*this.y+this.z*this.z}get magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}get normalized(){const e=this.magnitude;return e>1e-5?new s(this.x/e,this.y/e,this.z/e):new s(0,0,0)}static op_Addition(e,t){return new s(e.x+t.x,e.y+t.y,e.z+t.z)}static op_Subtraction(e,t){return new s(e.x-t.x,e.y-t.y,e.z-t.z)}static op_UnaryNegation(e){return new s(-e.x,-e.y,-e.z)}static op_Multiply(e,t){return new s(e.x*t,e.y*t,e.z*t)}static op_MultiplyL(e,t){return new s(t.x*e,t.y*e,t.z*e)}static op_Implicit_Vector3(e){return new s(e.x,e.y,0)}static Dot(e,t){return e.x*t.x+e.y*t.y+e.z*t.z}static Cross(e,t){return new s(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x)}static Scale(e,t){return new s(e.x*t.x,e.y*t.y,e.z*t.z)}static Lerp(e,t,a){return a=a<0?0:a>1?1:a,new s(e.x+(t.x-e.x)*a,e.y+(t.y-e.y)*a,e.z+(t.z-e.z)*a)}static Distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)}}c.op_Implicit_Vector3=s.op_Implicit_Vector3;class j{constructor(e=0,t=0,a=0,o=0){this.x=e,this.y=t,this.z=a,this.w=o}$c(){return new j(this.x,this.y,this.z,this.w)}static get zero(){return new j(0,0,0,0)}}const d0=u=>u<0?0:u>1?1:u;class x{constructor(e=0,t=0,a=0,o=0){this.r=e,this.g=t,this.b=a,this.a=o}$c(){return new x(this.r,this.g,this.b,this.a)}static get white(){return new x(1,1,1,1)}static get black(){return new x(0,0,0,1)}static Lerp(e,t,a){return a=d0(a),new x(e.r+(t.r-e.r)*a,e.g+(t.g-e.g)*a,e.b+(t.b-e.b)*a,e.a+(t.a-e.a)*a)}static op_Multiply(e,t){return new x(e.r*t,e.g*t,e.b*t,e.a*t)}static op_MultiplyC(e,t){return new x(e.r*t.r,e.g*t.g,e.b*t.b,e.a*t.a)}}class te{constructor(e=0,t=0,a=0,o=0){this.r=e,this.g=t,this.b=a,this.a=o}$c(){return new te(this.r,this.g,this.b,this.a)}static op_Implicit_Color32(e){return new te(d0(e.r)*255+.5|0,d0(e.g)*255+.5|0,d0(e.b)*255+.5|0,d0(e.a)*255+.5|0)}static op_Implicit_Color(e){return new x(e.r/255,e.g/255,e.b/255,e.a/255)}}const y0=Math.PI/180;class M{constructor(e=0,t=0,a=0,o=0){this.x=e,this.y=t,this.z=a,this.w=o}$c(){return new M(this.x,this.y,this.z,this.w)}static get identity(){return new M(0,0,0,1)}static AngleAxis(e,t){t=t.normalized;const a=Math.sin(e*y0/2);return new M(t.x*a,t.y*a,t.z*a,Math.cos(e*y0/2))}static Euler(e,t,a){const o=Math.cos(e*y0/2),i=Math.sin(e*y0/2),n=Math.cos(t*y0/2),h=Math.sin(t*y0/2),r=Math.cos(a*y0/2),l=Math.sin(a*y0/2),p=M.op_Multiply;return p(p(new M(0,h,0,n),new M(i,0,0,o)),new M(0,0,l,r))}static op_Multiply(e,t){return new M(e.w*t.x+e.x*t.w+e.y*t.z-e.z*t.y,e.w*t.y+e.y*t.w+e.z*t.x-e.x*t.z,e.w*t.z+e.z*t.w+e.x*t.y-e.y*t.x,e.w*t.w-e.x*t.x-e.y*t.y-e.z*t.z)}static op_MultiplyV(e,t){const a=e.x,o=e.y,i=e.z,n=e.w,h=2*(o*t.z-i*t.y),r=2*(i*t.x-a*t.z),l=2*(a*t.y-o*t.x);return new s(t.x+h*n+o*l-i*r,t.y+r*n+i*h-a*l,t.z+l*n+a*r-o*h)}static#e(e,t,a,o){const i=Math.sqrt(e*e+t*t+a*a+o*o);return new M(e/i,t/i,a/i,o/i)}static Inverse(e){return new M(-e.x,-e.y,-e.z,e.w)}static FromToRotation(e,t){e=e.normalized,t=t.normalized;const a=s.Dot(e,t);if(a>.99999)return M.identity;if(a<-.99999)return M.AngleAxis(180,Math.abs(e.x)<.9?s.Cross(e,s.right):s.Cross(e,s.up));const o=s.Cross(e,t);return M.#e(o.x,o.y,o.z,1+a)}static LookRotation(e,t){e=e.normalized;const a=s.Cross(t,e).normalized;t=s.Cross(e,a);const o=a.x,i=t.x,n=e.x,h=a.y,r=t.y,l=e.y,p=a.z,f=t.z,v=e.z,w=o+r+v;let g,m,k,B,S;return w>0?(S=Math.sqrt(w+1)*2,B=.25*S,g=(f-l)/S,m=(n-p)/S,k=(h-i)/S):o>r&&o>v?(S=Math.sqrt(1+o-r-v)*2,B=(f-l)/S,g=.25*S,m=(i+h)/S,k=(n+p)/S):r>v?(S=Math.sqrt(1+r-o-v)*2,B=(n-p)/S,g=(i+h)/S,m=.25*S,k=(l+f)/S):(S=Math.sqrt(1+v-o-r)*2,B=(h-i)/S,g=(n+p)/S,m=(l+f)/S,k=.25*S),new M(g,m,k,B)}static Slerp(e,t,a){a=d0(a);const o=e.x*t.x+e.y*t.y+e.z*t.z+e.w*t.w<0?-1:1;return M.#e(e.x+(t.x*o-e.x)*a,e.y+(t.y*o-e.y)*a,e.z+(t.z*o-e.z)*a,e.w+(t.w*o-e.w)*a)}get eulerAngles(){const e=M.op_MultiplyV,t=e(this,s.forward),a=e(this,s.up),o=e(this,s.right);return new s(Math.asin(Math.max(-1,Math.min(1,-t.y)))/y0,Math.atan2(t.x,t.z)/y0,Math.atan2(o.y,a.y)/y0)}}const b={PI:Math.PI,Clamp:(u,e,t)=>u<e?e:u>t?t:u,Clamp01:d0,Lerp:(u,e,t)=>u+(e-u)*d0(t),InverseLerp:(u,e,t)=>u===e?0:d0((t-u)/(e-u)),SmoothStep(u,e,t){return t=d0(t),t=t*t*(3-2*t),e*t+u*(1-t)},Sign:u=>u>=0?1:-1,Repeat(u,e){const t=u-Math.floor(u/e)*e;return t<0?0:t>e?e:t},MoveTowards:(u,e,t)=>Math.abs(e-u)<=t?e:u+(e>=u?t:-t),PingPong(u,e){return u=b.Repeat(u,e*2),e-Math.abs(u-e)},DeltaAngle(u,e){const t=b.Repeat(e-u,360);return t>180?t-360:t},Log:(u,e)=>e===void 0?Math.log(u):Math.log(u)/Math.log(e),RoundToInt:Pt,PerlinNoise:(u,e)=>.5+.25*Math.sin(u*1.7+e*2.3)+.25*Math.sin(u*3.1-e*1.3+1)};class V0{constructor(e){this.m=e||[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}$c(){return new V0(this.m.slice())}static get identity(){return new V0}get m11(){return this.m[5]}set m11(e){this.m[5]=e}static op_Multiply(e,t){const a=e.m,o=t.m,i=new Array(16);for(let n=0;n<4;n++)for(let h=0;h<4;h++)i[n*4+h]=a[h]*o[n*4]+a[4+h]*o[n*4+1]+a[8+h]*o[n*4+2]+a[12+h]*o[n*4+3];return new V0(i)}}class ee{constructor(e=0,t=0,a=0,o=0){this.x=e,this.y=t,this.width=a,this.height=o}$c(){return new ee(this.x,this.y,this.width,this.height)}get yMin(){return this.y}get yMax(){return this.y+this.height}}class Q0{constructor(e,t){this.center=e,this.size=t}$c(){return this}}const ne=new Set;let ae=[],Ii=0;const P={deltaTime:0,unscaledDeltaTime:0,time:0,unscaledTime:0,timeScale:1,frameCount:0},q={width:1080,height:1920,safe:[0,0,0,0],sleepTimeout:0,get safeArea(){const[u,e,t,a]=this.safe;return new ee(a,t,this.width-a-e,this.height-u-t)}},Es={NeverSleep:-1},Ze={antiAliasing:4,vSyncCount:0},J0={targetFrameRate:60,streamingAssetsPath:"",persistentDataPath:"/save",absoluteURL:"",RequestUserAuthorization:()=>null,HasUserAuthorization:()=>!0},Te={Log:console.log,LogWarning:u=>console.warn(u),LogError:u=>console.error(u)};class K{constructor(){this.name="",this.dead=!1,this.id=++Ii}static Destroy(e){e==null||e.dead||(e instanceof b0?Lt(e):(e.dead=!0,e.$free?.()))}static DontDestroyOnLoad(){}static FindObjectsByType(){return[]}}class Ce extends K{constructor(){super(),this.gameObject=null}get transform(){return this.gameObject.transform}GetComponent(e){return this.gameObject.GetComponent(e)}GetComponentInChildren(e){return this.gameObject.GetComponentInChildren(e)}}class L0 extends Ce{constructor(){super(),this.enabled=!0}}class Xe{constructor(){this.done=!1}}class c0 extends L0{StartCoroutine(e){const t={st:[e],stop:!1,done:!1,owner:this};return It(t),t.done||ae.push(t),t}StopCoroutine(e){e&&(e.stop=!0)}}function It(u){for(;!u.stop&&u.st.length;){if(u.wait){if(!u.wait.done)return;u.wait=null}const e=u.st.at(-1);if(!Ct(e)){u.st.pop();continue}const t=e.Current;if(t!=null&&typeof t.next=="function"){u.st.push(t);continue}t instanceof Xe&&(u.wait=t);return}u.done=!0}function Lt(u){for(const e of u.transform.kids.slice())Lt(e.gameObject);for(const e of u.comps.slice()){e.OnDisable?.(),e.OnDestroy?.();for(const t of ae)t.owner===e&&(t.stop=!0);e.dead=!0}u.dead=!0,u.transform.SetParent(null,!1),ne.delete(u)}class b0 extends K{constructor(e,t){super(),this.name=e,this.layer=0,this.comps=[],this.activeSelf=!0;const a=t&&t.includes(N0)?new N0:new Et;a.gameObject=this,this.tr=a,this.comps.push(a),ne.add(this)}get transform(){return this.tr}AddComponent(e){if((e===_t||e.prototype instanceof ge)&&!(this.tr instanceof N0)){const a=this.tr,o=new N0;o.gameObject=this,this.comps[0]=o,o.SetParent(a.parent,!1),a.SetParent(null,!1),this.tr=o}const t=new e;return t.gameObject=this,this.comps.push(t),t.Awake?.(),t}GetComponent(e){for(const t of this.comps)if(t instanceof e&&!t.dead)return t;return null}GetComponentInChildren(e){const t=this.GetComponent(e);if(t)return t;for(const a of this.tr.kids){const o=a.gameObject.GetComponentInChildren(e);if(o)return o}return null}SetActive(e){if(this.activeSelf===e)return;this.activeSelf=e;const t=a=>{for(const o of a.comps.slice())e?o.OnEnable?.():o.OnDisable?.();for(const o of a.transform.kids)o.gameObject.activeSelf&&t(o.gameObject)};if(t(this),!e){for(const a of ae)for(let o=a.owner.gameObject?.transform;o;o=o.parent)if(o.gameObject===this){a.stop=!0;break}}}get activeInHierarchy(){for(let e=this.tr;e;e=e.parent)if(!e.gameObject.activeSelf)return!1;return!0}}const P0=M.op_MultiplyV,Qe=M.op_Multiply;class Et extends Ce{constructor(){super(),this._p=null,this.kids=[],this.localPosition=new s,this.localRotation=M.identity,this.localScale=s.one}get parent(){return this._p}get childCount(){return this.kids.length}GetChild(e){return this.kids[e]}SetParent(e){if(this._p){const t=this._p.kids;t.splice(t.indexOf(this),1)}this._p=e,e&&e.kids.push(this)}SetAsFirstSibling(){const e=this._p;e&&(e.kids.splice(e.kids.indexOf(this),1),e.kids.unshift(this))}SetAsLastSibling(){const e=this._p;e&&(e.kids.splice(e.kids.indexOf(this),1),e.kids.push(this))}get position(){const e=this._p;return e?s.op_Addition(e.position,P0(e.rotation,s.Scale(e.localScale,this.localPosition))):this.localPosition.$c()}set position(e){const t=this._p;if(!t){this.localPosition=e;return}const a=P0(M.Inverse(t.rotation),s.op_Subtraction(e,t.position)),o=t.localScale;this.localPosition=new s(a.x/o.x,a.y/o.y,a.z/o.z)}get rotation(){return this._p?Qe(this._p.rotation,this.localRotation):this.localRotation.$c()}set rotation(e){this.localRotation=this._p?Qe(M.Inverse(this._p.rotation),e):e}get eulerAngles(){return this.rotation.eulerAngles}get localEulerAngles(){return this.localRotation.eulerAngles}set localEulerAngles(e){this.localRotation=M.Euler(e.x,e.y,e.z)}get right(){return P0(this.rotation,s.right)}get up(){return P0(this.rotation,s.up)}get forward(){return P0(this.rotation,s.forward)}TransformPoint(e){return s.op_Addition(this.position,P0(this.rotation,s.Scale(this.localScale,e)))}InverseTransformDirection(e){return P0(M.Inverse(this.rotation),e)}Rotate(e,t,a){this.localRotation=Qe(this.localRotation,M.Euler(e,t,a))}}class N0 extends Et{constructor(){super(),this.anchorMin=new c(.5,.5),this.anchorMax=new c(.5,.5),this.pivot=new c(.5,.5),this.anchoredPosition=new c,this.sizeDelta=new c(100,100)}get rect(){const e=1080*q.height/q.width;if(!(this._p instanceof N0))return new ee(-540,-e/2,1080,e);const t=this._p.rect,a=t.width*(this.anchorMax.x-this.anchorMin.x)+this.sizeDelta.x,o=t.height*(this.anchorMax.y-this.anchorMin.y)+this.sizeDelta.y;return new ee(-a*this.pivot.x,-o*this.pivot.y,a,o)}get offsetMin(){const e=this.sizeDelta,t=this.anchoredPosition;return new c(t.x-e.x*this.pivot.x,t.y-e.y*this.pivot.y)}set offsetMin(e){this.#e(e,this.offsetMax)}get offsetMax(){const e=this.sizeDelta,t=this.anchoredPosition;return new c(t.x+e.x*(1-this.pivot.x),t.y+e.y*(1-this.pivot.y))}set offsetMax(e){this.#e(this.offsetMin,e)}#e(e,t){this.sizeDelta=new c(t.x-e.x,t.y-e.y),this.anchoredPosition=new c(e.x+this.sizeDelta.x*this.pivot.x,e.y+this.sizeDelta.y*this.pivot.y)}}const oe={G:new Map,Load(u,e){const t=e.split("/").pop();let a=this.G.get(e);return a||(u===r0?a=Ee[t]?new r0(t):null:u===Je?a=t in Xt?Object.assign(new Je,{text:Xt[t]}):null:u===Pe?a=Object.assign(new Pe,{name:t}):u===nt&&(a=new nt(t)),a?(this.G.set(e,a),a):(console.warn("리소스 없음",e),null))}};class Je extends K{}class Pe extends K{}const R0={get value(){return Math.random()},Range:(u,e)=>u+(e-u)*Math.random(),RangeI:(u,e)=>e<=u?u:u+Math.floor(Math.random()*(e-u))};let Ds=null;function Dt(u){const e=P;e.unscaledDeltaTime=u,e.deltaTime=u*e.timeScale,e.time+=e.deltaTime,e.unscaledTime+=u,e.frameCount++;const t=[];for(const a of ne)if(!(a.comps.length<2||!a.activeInHierarchy))for(const o of a.comps)(o.Update||o.LateUpdate)&&t.push(o);for(const a of t)a.Update&&!a.dead&&a.enabled&&a.Update();for(const a of ae.slice())It(a);ae=ae.filter(a=>!a.done&&!a.stop);for(const a of t)a.LateUpdate&&!a.dead&&a.enabled&&a.LateUpdate()}const Ke={GetString:(u,e)=>{try{return localStorage.getItem("bsea."+u)??e}catch{return e}},SetString:(u,e)=>{try{localStorage.setItem("bsea."+u,e)}catch(t){console.warn("저장 실패",t.message)}},Save(){}},Re={m:new Map,db:null,async open(){try{const u=await new Promise((e,t)=>{const a=indexedDB.open("bsea",1);a.onupgradeneeded=()=>a.result.createObjectStore("f"),a.onsuccess=()=>e(a.result),a.onerror=()=>t(a.error),setTimeout(()=>t(new Error("시간 초과")),3e3)});this.db=u,await new Promise((e,t)=>{const a=u.transaction("f").objectStore("f").openCursor();a.onsuccess=()=>{const o=a.result;o?(this.m.set(o.key,o.value),o.continue()):e()},a.onerror=()=>t(a.error)})}catch(u){console.warn("사진 저장소를 쓸 수 없음:",u?.message)}},Exists(u){return this.m.has(u)},ReadAllBytes(u){return this.m.get(u)},WriteAllBytes(u,e){this.m.set(u,e);try{this.db?.transaction("f","readwrite").objectStore("f").put(e,u)}catch{}},Delete(u){this.m.delete(u);try{this.db?.transaction("f","readwrite").objectStore("f").delete(u)}catch{}}},et=(u,e)=>{if(e===void 0)return;if(u==="s")return e==null?"":String(e);if(u==="n")return Number(e)||0;if(u==="b")return!!e;if(Array.isArray(u))return e==null?null:e.map(o=>et(u[0],o));if(e==null)return null;const t=u(),a=new t;for(const o in t.$meta){const i=et(t.$meta[o],e[o]);i!==void 0&&(a[o]=i)}return a},tt=(u,e)=>{if(Array.isArray(u))return e==null?[]:e.map(t=>tt(u[0],t));if(typeof u=="function"){if(e==null)return null;const t=u(),a={};for(const o in t.$meta)a[o]=tt(t.$meta[o],e[o]);return a}return e??(u==="s"?"":e)},ue={FromJson:(u,e)=>et(()=>u,JSON.parse(e)),ToJson:u=>JSON.stringify(tt(()=>u.constructor,u))};class Li{constructor(e){this.b=e}}class Ht{constructor(){this.text="",this.data=null}}class Ei extends Ht{}const Hs={InProgress:0,Success:1,ConnectionError:2};class j0{constructor(e,t="GET"){this.u=e,this.method=t,this.timeout=20,this.result=0,this.responseCode=0,this.h={},this.downloadHandler=new Ht,this.uploadHandler=null}static Get(e){return new j0(e)}static EscapeURL(e){return encodeURIComponent(e)}SetRequestHeader(e,t){e!=="User-Agent"&&(this.h[e]=t)}Dispose(){}SendWebRequest(){const e=new Xe;return(async()=>{try{const t=await fetch(this.u,{method:this.method,headers:this.h,body:this.uploadHandler?this.uploadHandler.b:void 0,signal:AbortSignal.timeout(Math.max(1,this.timeout)*1e3)});this.responseCode=t.status;const a=new Uint8Array(await t.arrayBuffer());this.downloadHandler.data=a,(t.headers.get("content-type")||"").startsWith("image/")||(this.downloadHandler.text=new TextDecoder().decode(a)),this.result=t.ok?1:2}catch{this.result=2}e.done=!0})(),e}}const Wt={BSeaPrompt:(u,e)=>prompt(u,e)??e,BSeaVibrate:u=>{try{navigator.vibrate?.(u)}catch{}}};let _0=null,he=null;const it=class extends L0{static set volume(u){st=u,he&&(he.gain.value=u)}static get volume(){return st}};let st=1;function Nt(){if(!_0){const u=window.AudioContext||window.webkitAudioContext;if(!u)return;_0=new u({latencyHint:"interactive"}),he=_0.createGain(),he.gain.value=st;const e=_0.createDynamicsCompressor();e.threshold.value=-9,e.ratio.value=6,he.connect(e),e.connect(_0.destination);for(const t of jt)t.load()}_0.state!=="running"&&_0.resume().catch(()=>{})}const jt=new Set,Ws=new Set(["sea_theme","fight","erratic","erratic_calm"]);class nt extends K{constructor(e){super(),this.name=e,this.buf=null,this.wait=[],jt.add(this),_0&&this.load()}load(){this.p||(this.p=fetch("/game/audio/"+this.name+".mp3").then(e=>e.arrayBuffer()).then(e=>_0.decodeAudioData(e)).then(e=>{this.buf=e;for(const t of this.wait)t();this.wait=[]}).catch(e=>{console.warn("소리",this.name,e.message),this.p=null}))}}class Di extends L0{constructor(){super(),this.loop=!1,this.playOnAwake=!1,this.spatialBlend=0,this._v=1,this._p=1,this._c=null,this.n=null,this.g=null,this.on=!1}get clip(){return this._c}set clip(e){e!==this._c&&this.Stop(),this._c=e}get volume(){return this._v}set volume(e){this._v=e,this.g&&this.g.gain.setTargetAtTime(e,_0.currentTime,.015)}get pitch(){return this._p}set pitch(e){this._p=e,this.n&&(this.n.playbackRate.value=e)}Stop(){if(this.on=!1,this.n){try{this.n.stop()}catch{}this.n.disconnect(),this.g.disconnect(),this.n=this.g=null}}Play(){this.Stop();const e=this._c;if(!e)return;this.on=!0;const t=performance.now();if(!e.buf){if(!this.loop&&_0===null)return;e.wait.push(()=>{this.on&&this._c===e&&!this.n&&(this.loop||performance.now()-t<250)&&this.#e(e)});return}this.#e(e)}#e(e){if(!_0)return;const t=_0.createBufferSource(),a=_0.createGain();t.buffer=e.buf,t.playbackRate.value=this._p,a.gain.value=this._v,this.loop&&(t.loop=!0,t.loopStart=.1,t.loopEnd=.1+$i[e.name]),t.connect(a),a.connect(he),t.start(0,this.loop?.1:0),this.n=t,this.g=a,t.onended=()=>{this.n===t&&(this.n=this.g=null,this.on=!1)}}$free(){this.Stop()}}let y=null,Ot=null,Ns=null,Ae=null,fe=null,js=1;const Os={Clamp:0,Repeat:1},$s={Point:0,Bilinear:1,Trilinear:2},Vs={RGBA32:0,RGB24:1},Us={DefaultHDR:0},Fs={UInt16:0,UInt32:1},Gs={FullRect:0},qs={SolidColor:0};class at extends K{constructor(){super(),this.width=1,this.height=1,this.wrapMode=0,this.filterMode=1,this.anisoLevel=1,this.t=null}}class de extends at{constructor(e,t){super(),this.width=e,this.height=t,this.src=null,this.up=!1}SetPixels32(e){const t=new ImageData(this.width,this.height);for(let o=0,i=e.length;o<i;o++){const n=this.height-1-(o/this.width|0),h=(n*this.width+o%this.width)*4,r=e[o];t.data[h]=r.r,t.data[h+1]=r.g,t.data[h+2]=r.b,t.data[h+3]=r.a}const a=document.createElement("canvas");a.width=this.width,a.height=this.height,a.getContext("2d").putImageData(t,0,0),this.src=a,this.up=!0}Apply(){}LoadImage(e){if(!e||e.length<10)return!1;for(let t=2;t<e.length-9;){if(e[t]!==255){t++;continue}const a=e[t+1];if(a>=192&&a<=207&&a!==196&&a!==200&&a!==204){this.height=e[t+5]<<8|e[t+6],this.width=e[t+7]<<8|e[t+8];break}t+=2+(e[t+2]<<8|e[t+3])}return createImageBitmap(new Blob([e],{type:"image/jpeg"})).then(t=>{if(this.dead){t.close?.();return}const a=document.createElement("canvas");a.width=t.width,a.height=t.height,a.getContext("2d").drawImage(t,0,0),t.close?.(),this.src=a,this.up=!0}).catch(t=>console.warn("그림",t.message)),!0}EncodeToJPG(e){const t=atob(this.src.toDataURL("image/jpeg",e/100).split(",")[1]),a=new Uint8Array(t.length);for(let o=0;o<a.length;o++)a[o]=t.charCodeAt(o);return a}$gl(){if(this.up&&this.src){this.up=!1,this.t??=y.createTexture(),y.bindTexture(y.TEXTURE_2D,this.t),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,!0),y.texImage2D(y.TEXTURE_2D,0,y.SRGB8_ALPHA8,y.RGBA,y.UNSIGNED_BYTE,this.src),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,!1),y.generateMipmap(y.TEXTURE_2D),y.texParameteri(y.TEXTURE_2D,y.TEXTURE_MIN_FILTER,y.LINEAR_MIPMAP_LINEAR),y.texParameteri(y.TEXTURE_2D,y.TEXTURE_MAG_FILTER,y.LINEAR);for(const e of[y.TEXTURE_WRAP_S,y.TEXTURE_WRAP_T])y.texParameteri(y.TEXTURE_2D,e,y.CLAMP_TO_EDGE);fe&&y.texParameterf(y.TEXTURE_2D,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,$t))}return this.t}$free(){this.t&&y.deleteTexture(this.t),this.t=null,this.src?.close?.()}}let $t=1;class z0 extends at{constructor(e,t,a,o){super(),this.width=e,this.height=t,this.depth=a,this.fb=null,this.isScreen=!1}$make(){if(!this.fb){this.t=y.createTexture(),y.bindTexture(y.TEXTURE_2D,this.t),y.texStorage2D(y.TEXTURE_2D,1,Ae,this.width,this.height);for(const[e,t]of[[y.TEXTURE_MIN_FILTER,y.LINEAR],[y.TEXTURE_MAG_FILTER,y.LINEAR],[y.TEXTURE_WRAP_S,y.CLAMP_TO_EDGE],[y.TEXTURE_WRAP_T,y.CLAMP_TO_EDGE]])y.texParameteri(y.TEXTURE_2D,e,t);this.fb=y.createFramebuffer(),y.bindFramebuffer(y.FRAMEBUFFER,this.fb),y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,this.t,0),this.depth&&(this.db=y.createRenderbuffer(),y.bindRenderbuffer(y.RENDERBUFFER,this.db),y.renderbufferStorage(y.RENDERBUFFER,y.DEPTH_COMPONENT24,this.width,this.height),y.framebufferRenderbuffer(y.FRAMEBUFFER,y.DEPTH_ATTACHMENT,y.RENDERBUFFER,this.db))}}$gl(){return this.$make(),this.t}Release(){this.fb&&(y.deleteFramebuffer(this.fb),y.deleteTexture(this.t),this.db&&y.deleteRenderbuffer(this.db),this.fb=this.t=this.db=null)}$free(){this.Release()}static GetTemporary(e,t){const a=e+"x"+t,o=me.get(a);if(o&&o.length){const n=o.pop();return n.used=P.frameCount,n}const i=new z0(e,t,0,0);return i.key=a,i.used=P.frameCount,i}static ReleaseTemporary(e){let t=me.get(e.key);t||me.set(e.key,t=[]),t.push(e)}}const me=new Map;class $e extends K{static Create(e,t,a,o,i,n,h){const r=new $e;return r.texture=e,r.border=h||new j,r}}class r0 extends K{constructor(e){super(),this.name=e}static SetGlobalVector(e,t){Ie.set(e,t)}static SetGlobalVectorArray(e,t){const a=Ie.get(e)||new Float32Array(t.length*4);for(let o=0;o<t.length;o++){const i=t[o];a[o*4]=i.x,a[o*4+1]=i.y,a[o*4+2]=i.z,a[o*4+3]=i.w}Ie.set(e,a)}static SetGlobalTexture(e,t){Vt.set(e,t)}}const Ie=new Map,Vt=new Map;class A0 extends K{constructor(e){if(super(),!e)throw new Error("셰이더 없음");this.shader=e,this.vec=new Map,this.tex=new Map}SetVector(e,t){this.vec.set(e,t)}SetColor(e,t){this.vec.set(e,new j(t.r,t.g,t.b,t.a))}SetFloat(e,t){this.vec.set(e,t)}SetTexture(e,t){this.tex.set(e,t)}}const Ut={invertCulling:!1},ot={vertex:0,normal:1,color:2,uv0:3,uv1:4,uv2:5};class K0 extends K{constructor(){super(),this.b={},this.n=0,this.va=null,this.dyn=!1,this.dirty=new Set,this.indexFormat=0,this.bounds=null}MarkDynamic(){this.dyn=!0}Clear(){this.b={},this.n=0,this.idx=null,this.dirty.clear(),this.reset=!0}#e(e,t,a,o){let i=this.b[e];(!i||i.length!==a.length*t)&&(i=this.b[e]=new Float32Array(a.length*t)),o(i,a),this.dirty.add(e)}#t(e,t){this.#e(e,3,t,(a,o)=>{for(let i=0,n=0;i<o.length;i++){const h=o[i];a[n++]=h.x,a[n++]=h.y,a[n++]=h.z}})}#i(e){this.#e("color",4,e,(t,a)=>{for(let o=0,i=0;o<a.length;o++){const n=a[o];t[i++]=n.r,t[i++]=n.g,t[i++]=n.b,t[i++]=n.a}})}SetVertices(e){this.#t("vertex",e)}SetNormals(e){this.#t("normal",e)}SetColors(e){this.#i(e)}SetUVs(e,t){this.#e("uv"+e,4,t,(a,o)=>{for(let i=0,n=0;i<o.length;i++){const h=o[i];a[n++]=h.x,a[n++]=h.y,a[n++]=h.z||0,a[n++]=h.w||0}})}SetTriangles(e){this.idx=e.length&&this.b.vertex.length/3>65535?Uint32Array.from(e):Uint16Array.from(e),this.n=e.length,this.dirty.add("idx")}set vertices(e){this.SetVertices(e)}set normals(e){this.SetNormals(e)}set colors(e){this.SetColors(e)}set triangles(e){this.SetTriangles(e)}$bind(){if(this.va||(this.va=y.createVertexArray(),this.vb={}),y.bindVertexArray(this.va),this.reset){this.reset=!1;for(const e in ot)this.b[e]||y.disableVertexAttribArray(ot[e])}if(this.dirty.size){for(const e of this.dirty){const t=e==="idx",a=t?y.ELEMENT_ARRAY_BUFFER:y.ARRAY_BUFFER,o=t?this.idx:this.b[e];let i=this.vb[e];if(i||(i=this.vb[e]={b:y.createBuffer(),n:0}),y.bindBuffer(a,i.b),i.n===o.byteLength&&this.dyn?y.bufferSubData(a,0,o):(y.bufferData(a,o,this.dyn?y.DYNAMIC_DRAW:y.STATIC_DRAW),i.n=o.byteLength),!t){const n=ot[e];y.enableVertexAttribArray(n),y.vertexAttribPointer(n,n<2?3:4,y.FLOAT,!1,0,0)}}this.dirty.clear(),this.dyn||(this.keep=null)}}$free(){if(this.va){y.deleteVertexArray(this.va);for(const e in this.vb)y.deleteBuffer(this.vb[e].b);this.va=null}this.b={},this.idx=null,this.n=0}}class D0 extends Ce{constructor(){super(),this.sharedMesh=null}}class H0 extends Ce{constructor(){super(),this.sharedMaterial=null}}const ht=new Map;let rt=null,Ys=0;class Hi{constructor(e){const t=(o,i)=>{const n=y.createShader(o);return y.shaderSource(n,i),y.compileShader(n),n};this.src=e,this.vs=t(y.VERTEX_SHADER,e.vs),this.fs=t(y.FRAGMENT_SHADER,e.fs);const a=this.p=y.createProgram();y.attachShader(a,this.vs),y.attachShader(a,this.fs);for(const[o,i]of Object.entries(e.at))y.bindAttribLocation(a,i,o);y.linkProgram(a),this.ok=!1}ready(){if(this.ok)return this;const e=this.p;if(!y.getProgramParameter(e,y.LINK_STATUS)){const t=y.getShaderInfoLog(this.vs)+y.getShaderInfoLog(this.fs)+y.getProgramInfoLog(e);throw new Error("셰이더 오류 "+t)}return this.ub=this.src.ub.map((t,a)=>{const o=y.getUniformBlockIndex(e,t.name);o!==y.INVALID_INDEX&&y.uniformBlockBinding(e,o,a);const i=y.createBuffer();return y.bindBuffer(y.UNIFORM_BUFFER,i),y.bufferData(y.UNIFORM_BUFFER,t.size,y.DYNAMIC_DRAW),{b:i,i:a,on:o!==y.INVALID_INDEX,d:new Float32Array(t.size/4),m:Object.entries(t.m).map(([n,[h,r]])=>({n,o:h/4,t:r}))}}),y.useProgram(e),this.tx=[],Object.entries(this.src.tx).forEach(([t,a],o)=>{const i=y.getUniformLocation(e,a);i&&(y.uniform1i(i,o),this.tx.push([t,o]))}),this.ok=!0,this}use(e,t,a){this.ready(),y.useProgram(this.p);for(const o of this.ub){if(!o.on)continue;const i=o.d;for(const{n,o:h,t:r}of o.m){let l=e[n];l===void 0&&(l=a?.[n]),l===void 0&&(l=t?.get(n)),l===void 0&&(l=Ie.get(n)),l===void 0&&(l=ji[n]),l!==void 0&&(typeof l=="number"?i[h]=l:l.length!==void 0?i.set(l,h):r===1?i[h]=l.x:(i[h]=l.x,i[h+1]=l.y,i[h+2]=l.z,r===4&&(i[h+3]=l.w)))}y.bindBufferBase(y.UNIFORM_BUFFER,o.i,o.b),y.bufferData(y.UNIFORM_BUFFER,i,y.DYNAMIC_DRAW)}}bindTex(e,t){for(const[a,o]of this.tx){const i=e?.get(a)??Vt.get(a);y.activeTexture(y.TEXTURE0+o);let n=i&&!i.dead&&i!==t?i.$gl():null;y.bindTexture(y.TEXTURE_2D,n||rt)}y.activeTexture(y.TEXTURE0+15)}}const lt=(u,e=0)=>{const t=u+e;let a=ht.get(t);return a||ht.set(t,a=new Hi(Ee[u][e])),a},Wi={Sky:0,Fish:1,Pillar:1,Stream:1.5,Sea:2,Line:3,Particle:4},Ni={Fish:1,Pillar:1,Sea:1,Stream:1},ji={_Err:[0,0,0,0],_Iris:[1,.7,.1,1],_Foil:.1,_Color:[1,1,1,1],_Tint:[1,1,1,1],_Glow:[1,1,1,1],_Bend:[0,0,0,1],_Skin:0,_Zone:[-.5,.3,0,0],_BErr:[0,0,0,0],_BRest:[0,0,0,0],_BMir:[0,0,0,0]};class Ft extends L0{constructor(){super(),this.fieldOfView=60,this.nearClipPlane=.05,this.farClipPlane=1e3,this.cullingMask=-1,this.targetTexture=null,this._w=null,this._j=null}get worldToCameraMatrix(){if(this._w)return this._w;const e=this.transform,t=e.position,a=e.right,o=e.up,i=e.forward,n=s.Dot;return new V0([a.x,o.x,-i.x,0,a.y,o.y,-i.y,0,a.z,o.z,-i.z,0,-n(a,t),-n(o,t),n(i,t),1])}set worldToCameraMatrix(e){this._w=e}get projectionMatrix(){if(this._j)return this._j;const e=1/Math.tan(this.fieldOfView*y0/2),t=this.nearClipPlane,a=this.farClipPlane;return new V0([e*q.height/q.width,0,0,0,0,e,0,0,0,0,(a+t)/(t-a),-1,0,0,2*a*t/(t-a),0])}set projectionMatrix(e){this._j=e}WorldToScreenPoint(e){const t=P0(M.Inverse(this.transform.rotation),s.op_Subtraction(e,this.transform.position)),a=1/Math.tan(this.fieldOfView*y0/2),o=q.width,i=q.height;return new s((t.x*a/t.z*i/o*.5+.5)*o,(t.y*a/t.z*.5+.5)*i,t.z)}WorldToViewportPoint(e){const t=this.WorldToScreenPoint(e);return new s(t.x/q.width,t.y/q.height,t.z)}Render(){const e=this.targetTexture;e.$make(),y.bindFramebuffer(y.FRAMEBUFFER,e.fb),y.viewport(0,0,e.width,e.height),Gt(this,e)}}function Gt(u,e){y.colorMask(!0,!0,!0,!0),y.depthMask(!0),y.clearColor(0,0,0,1),y.clear(y.COLOR_BUFFER_BIT|y.DEPTH_BUFFER_BIT);const t=V0.op_Multiply(u.projectionMatrix,u.worldToCameraMatrix).m,a=u.transform.position,o=[];for(const i of ne){const n=i.GetComponent(H0);if(!n||!(u.cullingMask&1<<i.layer)||!i.activeInHierarchy)continue;const h=i.GetComponent(D0);!h?.sharedMesh||!h.sharedMesh.n||o.push([Wi[n.sharedMaterial.shader.name],i,n.sharedMaterial,h.sharedMesh])}o.sort((i,n)=>i[0]-n[0]),y.disable(y.CULL_FACE),y.depthFunc(y.LEQUAL);for(const[,i,n,h]of o){const r=n.shader.name,l=i.transform,p=l.position,f=l.rotation,v=l.localScale,w=P0(f,s.right),g=P0(f,s.up),m=P0(f,s.forward),k=[w.x*v.x,w.y*v.x,w.z*v.x,0,g.x*v.y,g.y*v.y,g.z*v.y,0,m.x*v.z,m.y*v.z,m.z*v.z,0,p.x,p.y,p.z,1],B=lt(r);B.use({UNITY_MATRIX_VP:t,unity_ObjectToWorld:k,_WorldSpaceCameraPos:a,_ScreenParams:[q.width,q.height,1,1]},n.vec),B.bindTex(n.tex,e),r==="Sky"?y.disable(y.DEPTH_TEST):y.enable(y.DEPTH_TEST),y.depthMask(!!Ni[r]),r==="Sea"||r==="Line"?(y.enable(y.BLEND),y.blendFuncSeparate(y.SRC_ALPHA,y.ONE_MINUS_SRC_ALPHA,y.ONE,y.ONE)):r==="Particle"?(y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE_MINUS_SRC_ALPHA)):y.disable(y.BLEND),h.$bind();for(let S=1;S<6;S++)S===2?y.vertexAttrib4f(2,1,1,1,1):y.vertexAttrib4f(S,0,S===1?1:0,0,0);y.drawElements(y.TRIANGLES,h.n,h.idx instanceof Uint32Array?y.UNSIGNED_INT:y.UNSIGNED_SHORT,0)}y.bindVertexArray(null),y.depthMask(!0)}let ct=null;const qt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],q0={Blit(u,e,t,a){if(!t)return;const o=lt("Post",a);o.use({UNITY_MATRIX_VP:qt,unity_ObjectToWorld:qt,_MainTex_TexelSize:[1/u.width,1/u.height,u.width,u.height],_ScreenParams:[u.width,u.height,1,1]},t.vec);const i=new Map(t.tex);i.set("_MainTex",u),o.bindTex(i,e),e.isScreen?y.bindFramebuffer(y.FRAMEBUFFER,null):(e.$make(),y.bindFramebuffer(y.FRAMEBUFFER,e.fb)),y.viewport(0,0,e.width,e.height),y.disable(y.DEPTH_TEST),a===2?(y.enable(y.BLEND),y.blendFunc(y.ONE,y.ONE)):y.disable(y.BLEND),y.bindVertexArray(ct),y.drawArrays(y.TRIANGLES,0,3),y.bindVertexArray(null)}};let m0=null;const Le=new z0(1,1,0,0);Le.isScreen=!0;function Yt(u,e){const t=Ze.antiAliasing,a=t>=4?1:t>=2?.85:.7,o=Math.max(64,Math.round(q.width*a)),i=Math.max(64,Math.round(q.height*a)),n=Math.min(t,Zt);if(!m0||m0.W!==o||m0.H!==i||m0.n!==n){m0&&(y.deleteFramebuffer(m0.fb),y.deleteRenderbuffer(m0.c),y.deleteRenderbuffer(m0.d),m0.rt.Release());for(const p of me.values())for(const f of p)f.Release();me.clear();const h=y.createRenderbuffer(),r=y.createRenderbuffer(),l=y.createFramebuffer();y.bindRenderbuffer(y.RENDERBUFFER,h),y.renderbufferStorageMultisample(y.RENDERBUFFER,n,Ae,o,i),y.bindRenderbuffer(y.RENDERBUFFER,r),y.renderbufferStorageMultisample(y.RENDERBUFFER,n,y.DEPTH_COMPONENT24,o,i),y.bindFramebuffer(y.FRAMEBUFFER,l),y.framebufferRenderbuffer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.RENDERBUFFER,h),y.framebufferRenderbuffer(y.FRAMEBUFFER,y.DEPTH_ATTACHMENT,y.RENDERBUFFER,r),m0={W:o,H:i,n,fb:l,c:h,d:r,rt:new z0(o,i,0,0)}}y.bindFramebuffer(y.FRAMEBUFFER,m0.fb),y.viewport(0,0,o,i),Gt(u,null),m0.rt.$make(),y.bindFramebuffer(y.READ_FRAMEBUFFER,m0.fb),y.bindFramebuffer(y.DRAW_FRAMEBUFFER,m0.rt.fb),y.blitFramebuffer(0,0,o,i,0,0,o,i,y.COLOR_BUFFER_BIT,y.NEAREST),y.invalidateFramebuffer(y.READ_FRAMEBUFFER,[y.COLOR_ATTACHMENT0,y.DEPTH_ATTACHMENT]),Le.width=q.width,Le.height=q.height,e.OnRenderImage(m0.rt,Le)}let Zt=4;function Oi(u){if(Ot=u,y=u.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!y)return!1;const e=y.getExtension("EXT_color_buffer_float"),t=y.getExtension("EXT_color_buffer_half_float");y.getExtension("OES_texture_float_linear"),fe=y.getExtension("EXT_texture_filter_anisotropic"),fe&&($t=y.getParameter(fe.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),Ae=e||t?y.RGBA16F:y.RGBA8;const a=y.getInternalformatParameter(y.RENDERBUFFER,Ae,y.SAMPLES);Zt=a&&a.length?a[0]:0,rt=y.createTexture(),y.bindTexture(y.TEXTURE_2D,rt),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,1,1,0,y.RGBA,y.UNSIGNED_BYTE,new Uint8Array([216,216,216,255])),y.texParameteri(y.TEXTURE_2D,y.TEXTURE_MIN_FILTER,y.NEAREST),ct=y.createVertexArray(),y.bindVertexArray(ct);const o=y.createBuffer();y.bindBuffer(y.ARRAY_BUFFER,o),y.bufferData(y.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,0,0,3,-1,0,1,2,0,-1,3,0,1,0,2]),y.STATIC_DRAW),y.enableVertexAttribArray(0),y.vertexAttribPointer(0,4,y.FLOAT,!1,24,0),y.enableVertexAttribArray(3),y.vertexAttribPointer(3,2,y.FLOAT,!1,24,16),y.bindVertexArray(null);for(const i in Ee)Ee[i].forEach((n,h)=>lt(i,h));return!0}const Ee={Fish:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _Swim;
    vec4 _Bend;
    vec4 _Fx;
    vec4 _Zone;
    vec4 _Glow;
    vec4 _Tint;
    vec4 _Err;
    vec4 _Iris;
    float _Skin;
    float _Foil;
} _59;

in vec4 i_vertex;
in vec3 i_normal;
in vec4 i_color;
in vec4 i_uv0;
in vec4 i_uv1;
in vec4 i_uv2;
out vec4 v_0;
out vec4 v_1;
out vec3 v_2;
out vec4 v_3;
out vec3 v_4;
out vec3 v_5;
out vec3 v_6;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    vec3 _480 = i_vertex.xyz;
    _480.y = i_vertex.y - ((i_uv1.w * _59._Bend.z) * 0.1599999964237213134765625);
    _480.z = i_vertex.z - (((i_uv1.w * i_uv1.w) * _59._Bend.z) * 0.0500000007450580596923828125);
    float _512 = i_uv1.z * _59._Bend.w;
    vec3 _535 = _480 + (((i_normal * sin(((((_59._BWave.y * _59._Swim.y) * 0.85000002384185791015625) - (_512 * 1.2999999523162841796875)) + (i_vertex.z * 7.0)) + _59._Swim.z)) * _512) * 0.02999999932944774627685546875);
    float _716 = clamp(((_59._Zone.y + 0.119999997317790985107421875) - i_vertex.z) / ((_59._Zone.y + 0.119999997317790985107421875) - _59._Zone.x), 0.0, 1.0);
    float _750 = (sin(((_59._BWave.y * _59._Swim.y) + _59._Swim.z) - (((1.0 - i_vertex.z) * 5.19999980926513671875) * _59._Swim.w)) * (_59._Swim.x * (0.100000001490116119384765625 + ((_716 * _716) * 1.35000002384185791015625)))) + (((_59._Bend.x * _716) * _716) * 0.449999988079071044921875);
    float _767 = clamp(((_59._Zone.y + 0.119999997317790985107421875) - (i_vertex.z + 0.0199999995529651641845703125)) / ((_59._Zone.y + 0.119999997317790985107421875) - _59._Zone.x), 0.0, 1.0);
    float _548 = _535.x + _750;
    vec3 _930 = _535;
    _930.x = _548;
    float _573 = clamp((_59._Zone.y - i_vertex.z) / (_59._Zone.y - _59._Zone.x), 0.0, 1.0);
    float _583 = _535.y + (((_59._Bend.y * _573) * _573) * 0.3499999940395355224609375);
    _930.y = _583;
    vec3 _946;
    if (_59._Err.x > 0.00999999977648258209228515625)
    {
        float _592 = floor(_59._BWave.y * 9.0);
        float _596 = floor((i_vertex.z + 0.5) * 22.0);
        float _615 = step(0.86000001430511474609375, fract(sin(dot(vec2(_596, _592) + vec2(_59._Err.z), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)) * step(0.449999988079071044921875, fract(sin((floor(_59._BWave.y * 2.2999999523162841796875) + _59._Err.z) * 12.98980045318603515625) * 43758.546875));
        vec3 _940 = _930;
        _940.y = _583 + ((((fract(sin(dot(vec2(_596 + 3.0, _592), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 0.14000000059604644775390625) * _59._Err.x) * _615);
        _940.x = _548 + ((((fract(sin(dot(vec2(_596 + 7.0, _592), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 0.14000000059604644775390625) * _59._Err.x) * _615);
        _946 = _940;
    }
    else
    {
        _946 = _930;
    }
    vec4 _660 = vec4(_946, 1.0) * spvWorkaroundRowMajor(_59.unity_ObjectToWorld);
    gl_Position = vec4(_660.xyz, 1.0) * spvWorkaroundRowMajor(_59.UNITY_MATRIX_VP);
    v_0 = i_color;
    v_1 = i_uv0;
    v_2 = i_uv1.xyz;
    v_3 = i_uv2;
    v_4 = _660.xyz;
    v_5 = normalize(normalize(vec3(i_normal.xy, i_normal.z - (i_normal.x * ((((sin(((_59._BWave.y * _59._Swim.y) + _59._Swim.z) - (((0.980000019073486328125 - i_vertex.z) * 5.19999980926513671875) * _59._Swim.w)) * (_59._Swim.x * (0.100000001490116119384765625 + ((_767 * _767) * 1.35000002384185791015625)))) + (((_59._Bend.x * _767) * _767) * 0.449999988079071044921875)) - _750) * 50.0)))) * mat3(spvWorkaroundRowMajor(_59.unity_ObjectToWorld)[0].xyz, spvWorkaroundRowMajor(_59.unity_ObjectToWorld)[1].xyz, spvWorkaroundRowMajor(_59.unity_ObjectToWorld)[2].xyz));
    v_6 = i_vertex.xyz;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

vec4 _5728;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _Swim;
    highp vec4 _Bend;
    highp vec4 _Fx;
    highp vec4 _Zone;
    highp vec4 _Glow;
    highp vec4 _Tint;
    highp vec4 _Err;
    highp vec4 _Iris;
    highp float _Skin;
    highp float _Foil;
} _264;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;
uniform highp sampler2D SPIRV_Cross_Combined_PhotoTexs_PhotoTex;

in highp vec4 v_0;
in highp vec4 v_1;
in highp vec3 v_2;
in highp vec4 v_3;
in highp vec3 v_4;
in highp vec3 v_5;
in highp vec3 v_6;
layout(location = 0) out highp vec4 _entryPointOutput;
highp float gNeutral;

void main()
{
    gNeutral = 0.0;
    if (_264._BMir.x > 0.5)
    {
        if (((v_4.y - _264._BWave.z) - 0.0199999995529651641845703125) < 0.0)
        {
            discard;
        }
    }
    highp vec3 _2421 = normalize(_264._WorldSpaceCameraPos - v_4);
    highp vec3 _2424 = normalize(v_5);
    highp vec3 _5635;
    if (dot(_2424, _2421) < (-0.119999997317790985107421875))
    {
        _5635 = -_2424;
    }
    else
    {
        _5635 = _2424;
    }
    highp vec3 _3399 = v_0.xyz * ((v_0.xyz * ((v_0.xyz * 0.305306017398834228515625) + vec3(0.6821711063385009765625))) + vec3(0.01252287812530994415283203125));
    highp vec3 _5638;
    if (v_1.z > 0.5)
    {
        highp vec4 _2460 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_1.xy);
        highp vec4 _5636;
        if (_264._Err.x > 0.00999999977648258209228515625)
        {
            highp float _2468 = floor(v_1.y * 18.0);
            highp float _2472 = floor(_264._BWave.y * 6.0);
            highp float _2492 = (((fract(sin(dot(vec2(_2468, _2472) + vec2(_264._Err.z), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 0.1599999964237213134765625) * _264._Err.x) * step(0.660000026226043701171875, fract(sin(dot(vec2(_2468 + 5.0, _2472), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
            highp float _2495 = 0.01200000010430812835693359375 * _264._Err.x;
            highp vec4 _2507 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_1.xy + vec2(_2492 + _2495, 0.0));
            highp float _2508 = _2507.x;
            highp vec4 _5463;
            _5463.x = _2508;
            highp vec4 _2519 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_1.xy + vec2(_2492, 0.0));
            highp float _2520 = _2519.y;
            _5463.y = _2520;
            highp vec4 _2533 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_1.xy + vec2(_2492 - _2495, 0.0));
            highp float _2534 = _2533.z;
            _5463.z = _2534;
            highp float _3420 = cos(_264._Err.y);
            highp vec3 _3455 = max(vec3(0.0), ((_5463.xyz * _3420) + (vec3(_2534 - _2520, _2508 - _2534, _2520 - _2508) * (sin(_264._Err.y) * 0.57735002040863037109375))) + vec3((dot(_5463.xyz, vec3(1.0)) * 0.3333333432674407958984375) * (1.0 - _3420)));
            highp vec4 _5475;
            _5475.x = _3455.x;
            _5475.y = _3455.y;
            _5475.z = _3455.z;
            _5636 = _5475;
        }
        else
        {
            _5636 = _2460;
        }
        highp vec2 _2557 = abs(v_1.xy - vec2(0.5));
        _5638 = mix(_3399 * _5636.xyz, texture(SPIRV_Cross_Combined_PhotoTexs_PhotoTex, vec2(v_1.x, (v_1.y - 0.14000000059604644775390625) * 1.388888835906982421875)).xyz, vec3((_264._Skin * smoothstep(0.4699999988079071044921875, 0.439999997615814208984375, _2557.x)) * smoothstep(0.36000001430511474609375, 0.3300000131130218505859375, _2557.y)));
    }
    else
    {
        _5638 = _3399;
    }
    highp vec3 _5645;
    highp vec3 _5647;
    highp float _5649;
    highp float _5651;
    highp float _5694;
    if ((v_3.z > 1.5) && (v_3.z < 2.5))
    {
        highp float _2595 = fract(v_3.x);
        highp float _2600 = smoothstep(0.0, 0.1599999964237213134765625, _2595) * smoothstep(1.0, 0.839999973773956298828125, _2595);
        if (((1.0 - v_3.y) - ((0.085000000894069671630859375 * (1.0 - sin(_2595 * 3.141590118408203125))) * step(0.4000000059604644775390625, v_3.y))) < 0.0)
        {
            discard;
        }
        highp vec2 _2647 = vec2(v_3.x * 3.0, v_3.y * 16.0);
        highp vec2 _3465 = floor(_2647);
        highp vec2 _3467 = fract(_2647);
        highp vec2 _3475 = (_3467 * _3467) * (vec2(3.0) - (_3467 * 2.0));
        _5694 = 0.75 * v_3.w;
        _5651 = v_2.x;
        _5649 = mix(0.449999988079071044921875, 0.7200000286102294921875, _2600);
        _5647 = ((_5638 * mix(0.519999980926513671875, 1.08000004291534423828125, _2600)) * ((smoothstep(0.949999988079071044921875, 0.4000000059604644775390625, abs(v_3.y - 0.7200000286102294921875) * 6.0) * 0.2100000083446502685546875) + 0.900000035762786865234375)) * (1.0 - (smoothstep(0.4199999868869781494140625, 0.5, mix(mix(fract(sin(dot(_3465, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3465 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3475.x), mix(fract(sin(dot(_3465 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3465 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3475.x), _3475.y)) * 0.1599999964237213134765625));
        _5645 = normalize(_5635 + (normalize(cross(_5635, vec3(0.00999999977648258209228515625, 1.0, 0.0199999995529651641845703125))) * ((_2595 - 0.5) * 0.319999992847442626953125)));
    }
    else
    {
        highp vec3 _5646;
        highp vec3 _5648;
        highp float _5650;
        highp float _5652;
        if ((v_3.z > 0.25) && (v_3.z < 1.5))
        {
            highp vec2 _2671 = v_3.xy;
            highp float _2674 = floor(v_3.x);
            highp float _2680 = v_3.y + fract(_2674 * 0.5);
            _2671.y = _2680;
            highp vec2 _2685 = fract(_2671) - vec2(0.5);
            highp float _2693 = length(vec2((_2685.x * 0.89999997615814208984375) + 0.20000000298023223876953125, _2685.y));
            highp float _2704 = v_3.z * clamp(1.60000002384185791015625 - (fwidth(v_3.x) * 2.2000000476837158203125), 0.0, 1.0);
            highp float _3530 = fract(sin(dot(vec2(_2674, floor(_2680)), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
            highp vec3 _2726 = _5638 * mix(1.0, (0.560000002384185791015625 + (0.5 * smoothstep(0.62000000476837158203125, 0.4000000059604644775390625, _2693))) * (0.87999999523162841796875 + (0.23999999463558197021484375 * _3530)), _2704);
            highp vec3 _2734 = _2726 + (((_2726 * (smoothstep(0.4000000059604644775390625, 0.540000021457672119140625, _2693) * smoothstep(0.660000026226043701171875, 0.560000002384185791015625, _2693))) * 0.89999997615814208984375) * _2704);
            highp vec3 _2749 = normalize(_5635 + ((vec3(0.0, _2685.y, -_2685.x) * (0.550000011920928955078125 + (0.3499999940395355224609375 * _3530))) * _2704));
            _5652 = max(v_2.x, 0.180000007152557373046875 * _2704);
            _5650 = mix(v_2.y, v_2.y * 0.920000016689300537109375, _2704);
            _5648 = mix(_2734, _2734 * (vec3(0.699999988079071044921875) + ((vec3(0.5) + (cos(((vec3(dot(_2749, _2421) * 1.10000002384185791015625) + vec3(0.0, 0.3300000131130218505859375, 0.670000016689300537109375)) + vec3(_2674 * 0.02999999932944774627685546875)) * 6.283100128173828125) * 0.5)) * 0.800000011920928955078125)), vec3(0.4199999868869781494140625 * _2704));
            _5646 = _2749;
        }
        else
        {
            _5652 = v_2.x;
            _5650 = v_2.y;
            _5648 = _5638;
            _5646 = _5635;
        }
        _5694 = 0.0;
        _5651 = _5652;
        _5649 = _5650;
        _5647 = _5648;
        _5645 = _5646;
    }
    highp float _2790 = 0.3499999940395355224609375 + (0.64999997615814208984375 * _264._Fx.z);
    bool _2796 = v_3.z > 2.5;
    highp float _5661;
    highp vec3 _5666;
    highp float _5678;
    highp vec3 _5688;
    highp vec3 _5702;
    highp float _5710;
    if (_2796)
    {
        highp float _2802 = length(v_3.xy);
        highp float _2807 = atan(v_3.y, v_3.x);
        highp vec3 _3542 = _264._Iris.xyz * ((_264._Iris.xyz * ((_264._Iris.xyz * 0.305306017398834228515625) + vec3(0.6821711063385009765625))) + vec3(0.01252287812530994415283203125));
        highp vec2 _2816 = vec2(_2807 * 9.0, _2802 * 5.0);
        highp vec2 _3552 = floor(_2816);
        highp vec2 _3554 = fract(_2816);
        highp vec2 _3562 = (_3554 * _3554) * (vec2(3.0) - (_3554 * 2.0));
        highp vec2 _2823 = vec2(_2807 * 23.0, _2802 * 9.0);
        highp vec2 _3620 = floor(_2823);
        highp vec2 _3622 = fract(_2823);
        highp vec2 _3630 = (_3622 * _3622) * (vec2(3.0) - (_3622 * 2.0));
        highp float _2829 = max(fwidth(_2802), 0.0040000001899898052215576171875);
        highp float _2845 = smoothstep(0.800000011920928955078125 + _2829, 0.800000011920928955078125 - _2829, _2802) * step(0.0, v_3.w - 0.5);
        highp vec3 _2862 = mix((_3542 * (0.3499999940395355224609375 + (1.14999997615814208984375 * ((mix(mix(fract(sin(dot(_3552, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3552 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3562.x), mix(fract(sin(dot(_3552 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3552 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3562.x), _3562.y) * 0.60000002384185791015625) + (mix(mix(fract(sin(dot(_3620, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3620 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3630.x), mix(fract(sin(dot(_3620 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3620 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3630.x), _3630.y) * 0.4000000059604644775390625))))) * (0.550000011920928955078125 + (0.89999997615814208984375 * smoothstep(0.300000011920928955078125, 0.62000000476837158203125, _2802))), _3542 * 0.0500000007450580596923828125, vec3(smoothstep(0.660000026226043701171875, 0.790000021457672119140625, _2802)));
        _5710 = v_1.w + ((_2845 * smoothstep(0.4199999868869781494140625, 0.5, _2802)) * 0.100000001490116119384765625);
        _5702 = _5645;
        _5688 = _5645;
        _5678 = 1.0;
        _5666 = mix(mix(vec3(0.86000001430511474609375, 0.86000001430511474609375, 0.800000011920928955078125) * (0.75 + (0.25 * smoothstep(1.0, 0.75, _2802))), _2862, vec3(_2845)), vec3(0.0040000001899898052215576171875, 0.0040000001899898052215576171875, 0.006000000052154064178466796875), vec3(smoothstep(0.4000000059604644775390625 + _2829, 0.4000000059604644775390625 - _2829, _2802) * step(0.0, v_3.w - 0.5)));
        _5661 = 0.89999997615814208984375;
    }
    else
    {
        highp float _5662;
        highp vec3 _5667;
        highp float _5679;
        highp vec3 _5689;
        highp vec3 _5703;
        if ((_264._BMir.z > 0.5) && (_264._BMir.x < 0.5))
        {
            highp vec3 _2902 = normalize(cross(_5645, vec3(0.00999999977648258209228515625, 1.0, 0.0199999995529651641845703125)));
            highp vec3 _2905 = cross(_5645, _2902);
            highp vec3 _2908 = v_6 * 1.0;
            highp vec2 _2914 = _2908.zy;
            highp vec2 _2920 = _2908.zx;
            highp vec2 _2922 = _2908.xy;
            bvec2 _2923 = bvec2(abs(_5645.y) > 0.60000002384185791015625);
            highp vec2 _2924 = vec2(_2923.x ? _2920.x : _2922.x, _2923.y ? _2920.y : _2922.y);
            bvec2 _2925 = bvec2(abs(_5645.x) > 0.550000011920928955078125);
            highp vec2 _2926 = vec2(_2925.x ? _2914.x : _2924.x, _2925.y ? _2914.y : _2924.y);
            highp vec2 _2928 = _2926 * 26.0;
            highp vec2 _3688 = floor(_2928);
            highp vec2 _3690 = fract(_2928);
            highp vec2 _3698 = (_3690 * _3690) * (vec2(3.0) - (_3690 * 2.0));
            highp vec2 _2931 = _2926 * 90.0;
            highp vec2 _3756 = floor(_2931);
            highp vec2 _3758 = fract(_2931);
            highp vec2 _3766 = (_3758 * _3758) * (vec2(3.0) - (_3758 * 2.0));
            highp vec3 _2940 = _5647 * ((0.89999997615814208984375 + (0.12999999523162841796875 * mix(mix(fract(sin(dot(_3688, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3688 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3698.x), mix(fract(sin(dot(_3688 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3688 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3698.x), _3698.y))) + (0.070000000298023223876953125 * mix(mix(fract(sin(dot(_3756, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3756 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3766.x), mix(fract(sin(dot(_3756 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3756 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3766.x), _3766.y)));
            highp vec2 _2945 = (_2926 * 14.0) + vec2(7.0);
            highp vec2 _3824 = floor(_2945);
            highp vec2 _3826 = fract(_2945);
            highp vec2 _3834 = (_3826 * _3826) * (vec2(3.0) - (_3826 * 2.0));
            highp float _2950 = clamp(_5649 - (0.100000001490116119384765625 * smoothstep(0.550000011920928955078125, 0.85000002384185791015625, mix(mix(fract(sin(dot(_3824, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3824 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3834.x), mix(fract(sin(dot(_3824 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3824 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3834.x), _3834.y))), 0.0, 1.0);
            highp vec3 _5653;
            highp float _5664;
            highp vec3 _5691;
            if (_5651 > 0.699999988079071044921875)
            {
                highp vec2 _2960 = vec2(_2926.x * 14.0, _2926.y * 420.0);
                highp vec2 _3892 = floor(_2960);
                highp vec2 _3894 = fract(_2960);
                highp vec2 _3902 = (_3894 * _3894) * (vec2(3.0) - (_3894 * 2.0));
                highp float _3922 = mix(mix(fract(sin(dot(_3892, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3892 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3902.x), mix(fract(sin(dot(_3892 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3892 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3902.x), _3902.y);
                _5691 = normalize(_5645 + ((_2905 * (_3922 - 0.5)) * 0.14000000059604644775390625));
                _5664 = _2950 - (0.0599999986588954925537109375 * _3922);
                _5653 = _5645;
            }
            else
            {
                highp vec3 _5654;
                highp vec3 _5692;
                if (v_1.z > 0.5)
                {
                    highp vec2 _2982 = (_2926 * 17.0) + vec2(3.0);
                    highp vec2 _3960 = floor(_2982);
                    highp vec2 _3962 = fract(_2982);
                    highp vec2 _3970 = (_3962 * _3962) * (vec2(3.0) - (_3962 * 2.0));
                    highp float _3990 = mix(mix(fract(sin(dot(_3960, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3960 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3970.x), mix(fract(sin(dot(_3960 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3960 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3970.x), _3970.y);
                    highp vec2 _2988 = (_2926 * 17.0) + vec2(3.11999988555908203125, 3.0);
                    highp vec2 _4028 = floor(_2988);
                    highp vec2 _4030 = fract(_2988);
                    highp vec2 _4038 = (_4030 * _4030) * (vec2(3.0) - (_4030 * 2.0));
                    highp float _4058 = mix(mix(fract(sin(dot(_4028, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_4028 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _4038.x), mix(fract(sin(dot(_4028 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_4028 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _4038.x), _4038.y);
                    highp vec2 _2994 = (_2926 * 17.0) + vec2(3.0, 3.11999988555908203125);
                    highp vec2 _4096 = floor(_2994);
                    highp vec2 _4098 = fract(_2994);
                    highp vec2 _4106 = (_4098 * _4098) * (vec2(3.0) - (_4098 * 2.0));
                    highp float _4126 = mix(mix(fract(sin(dot(_4096, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_4096 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _4106.x), mix(fract(sin(dot(_4096 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_4096 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _4106.x), _4106.y);
                    _5692 = normalize(_5645 + ((((_2902 * (_3990 - _4058)) + (_2905 * (_3990 - _4126))) * 0.550000011920928955078125) * _264._Foil));
                    _5654 = normalize(_5645 + ((((_2902 * (_3990 - _4058)) + (_2905 * (_3990 - _4126))) * 0.89999997615814208984375) * _264._Foil));
                }
                else
                {
                    _5692 = _5645;
                    _5654 = _5645;
                }
                _5691 = _5692;
                _5664 = _2950;
                _5653 = _5654;
            }
            highp vec2 _3035 = _2926 * 58.0;
            highp vec2 _3037 = floor(_3035);
            highp vec2 _3057 = (fract(_3035) - vec2(0.5)) - ((vec2(fract(sin(dot(_3037, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3037 + vec2(9.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)) - vec2(0.5)) * 0.449999988079071044921875);
            highp float _3060 = 0.100000001490116119384765625 + (0.2199999988079071044921875 * fract(sin(dot(_3037 + vec2(3.099999904632568359375), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
            bool _3084 = (clamp(1.0 - (length(_3057) / _3060), 0.0, 1.0) * (step(1.0 - (0.4199999868869781494140625 * _264._Fx.z), fract(sin(dot(_3037 + vec2(17.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)) * step(v_3.z, 1.5))) > 0.0;
            highp vec3 _5668;
            highp vec3 _5704;
            if (_3084)
            {
                _5704 = normalize(_5653 + ((((_2902 * _3057.x) + (_2905 * _3057.y)) / vec3(_3060)) * 1.10000002384185791015625));
                _5668 = _2940 * (0.800000011920928955078125 + (0.550000011920928955078125 * clamp(0.5 - (_3057.y / _3060), 0.0, 1.0)));
            }
            else
            {
                _5704 = _5653;
                _5668 = _2940;
            }
            _5703 = _5704;
            _5689 = _5691;
            _5679 = _3084 ? 1.35000002384185791015625 : _2790;
            _5667 = _5668;
            _5662 = _5664;
        }
        else
        {
            _5703 = _5645;
            _5689 = _5645;
            _5679 = _2790;
            _5667 = _5647;
            _5662 = _5649;
        }
        _5710 = v_1.w;
        _5702 = _5703;
        _5688 = _5689;
        _5678 = _5679;
        _5666 = _5667;
        _5661 = _5662;
    }
    highp float _5727 = _2796 ? 0.0 : _5651;
    highp vec3 _3125 = _5666 * _264._Tint.xyz;
    highp float _3128 = (0.62000000476837158203125 + (0.37999999523162841796875 * clamp((_5635.y * 0.5) + 0.64999997615814208984375, 0.0, 1.0))) * v_0.w;
    gNeutral = 0.800000011920928955078125;
    highp vec3 _4405 = mix(_264._BSunCol.xyz, vec3(max(dot(_264._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp vec3 _4421 = mix(_264._BSkyTop.xyz, vec3(max(dot(_264._BSkyTop.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.3400000035762786865234375 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp float _4243 = max(0.04500000178813934326171875, 1.0 - clamp(_5661 + (_264._Fx.z * 0.100000001490116119384765625), 0.0, 1.0));
    highp float _4246 = _4243 * _4243;
    highp vec3 _4253 = normalize(_264._BSunDir.xyz + _2421);
    highp float _4256 = dot(_5688, _264._BSunDir.xyz);
    highp float _4258 = clamp(_4256, 0.0, 1.0);
    highp float _4262 = clamp(dot(_5688, _2421), 0.0199999995529651641845703125, 1.0);
    highp float _4266 = clamp(dot(_5688, _4253), 0.0, 1.0);
    highp vec3 _4274 = mix(vec3(0.039999999105930328369140625), _3125, vec3(_5727));
    highp vec3 _4288 = _3125 * (1.0 - _5727);
    highp float _4460 = _4246 * _4246;
    highp float _4467 = ((_4266 * _4266) * (_4460 - 1.0)) + 1.0;
    highp float _4479 = _4246 * 0.5;
    highp vec3 _4338 = reflect(-_2421, _5688);
    highp float _4573 = _4338.y;
    highp vec3 _4586 = mix(_264._BSkyHor.xyz, _264._BSkyTop.xyz, vec3(pow(clamp(_4573, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _4598 = mix(_264._BSkyHor.xyz, _264._BSkyBot.xyz, vec3(pow(clamp(-_4573, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _4599 = bvec3(_4573 > 0.0);
    highp float _4606 = clamp(dot(_4338, _264._BSunDir.xyz), 0.0, 1.0);
    highp float _4511 = 0.039999999105930328369140625 + (_4243 * 0.89999997615814208984375);
    highp float _4517 = atan(_4338.x, _4338.z) * 7.0;
    highp float _4533 = fract(_4517);
    highp float _4539 = 0.2199999988079071044921875 + (0.5 * fract(sin(floor(_4517) * 12.98980045318603515625) * 43758.546875));
    highp vec3 _4566 = (vec3(_4599.x ? _4586.x : _4598.x, _4599.y ? _4586.y : _4598.y, _4599.z ? _4586.z : _4598.z) + (_264._BSunCol.xyz * ((pow(_4606, 6.0) * 0.100000001490116119384765625) + (pow(_4606, 60.0) * 0.3499999940395355224609375)))) + (((_264._BSkyTop.xyz * 0.800000011920928955078125) + vec3(1.14999997615814208984375)) * (((smoothstep(0.100000001490116119384765625 - (_4511 * 0.3499999940395355224609375), 0.2800000011920928955078125, _4338.y) * (1.0 - smoothstep(0.62000000476837158203125, 0.800000011920928955078125 + (_4511 * 0.3499999940395355224609375), _4338.y))) * (smoothstep(0.0, _4511, _4533) * (1.0 - smoothstep(_4539, _4539 + _4511, _4533)))) * (1.0 - (_4243 * 0.75))));
    highp vec4 _4655 = (vec4(-1.0, -0.0274999998509883880615234375, -0.572000026702880859375, 0.02199999988079071044921875) * _4243) + vec4(1.0, 0.0425000004470348358154296875, 1.03999996185302734375, -0.039999999105930328369140625);
    highp vec2 _4675 = (vec2(-1.03999996185302734375, 1.03999996185302734375) * ((min(_4655.x * _4655.x, exp2((-9.27999973297119140625) * _4262)) * _4655.x) + _4655.y)) + _4655.zw;
    highp vec3 _4351 = (((_4288 * (((_4405 * clamp((_4256 * 0.75) + 0.25, 0.0, 1.0)) * 0.949999988079071044921875) + mix(mix(_264._BSkyBot.xyz, vec3(max(dot(_264._BSkyBot.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.12999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 1.35000002384185791015625, (_4421 * 0.550000011920928955078125) + (mix(_264._BSkyHor.xyz, vec3(max(dot(_264._BSkyHor.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.87999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 0.75), vec3((_5688.y * 0.5) + 0.5)))) * _3128) + ((((_4405 * _4258) * min((_4460 / max(9.9999997473787516355514526367188e-06, (3.141590118408203125 * _4467) * _4467)) * (0.25 / max(9.9999997473787516355514526367188e-05, ((max(_4258, 0.0500000007450580596923828125) * (1.0 - _4479)) + _4479) * ((_4262 * (1.0 - _4479)) + _4479))), 24.0)) * (_4274 + ((vec3(1.0) - _4274) * pow(clamp(1.0 - clamp(dot(_2421, _4253), 0.0, 1.0), 0.0, 1.0), 5.0)))) * 0.89999997615814208984375)) + ((mix(_4566, vec3(max(dot(_4566, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.0)), vec3(gNeutral)) * ((_4274 * _4675.x) + vec3(_4675.y))) * mix(0.3499999940395355224609375, 1.0, _3128));
    highp vec3 _4703 = normalize(_264._BSunDir.xyz + _2421);
    highp vec3 _4721 = reflect(-_2421, _5702);
    highp float _4911 = _4721.y;
    highp vec3 _4924 = mix(_264._BSkyHor.xyz, _264._BSkyTop.xyz, vec3(pow(clamp(_4911, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _4936 = mix(_264._BSkyHor.xyz, _264._BSkyBot.xyz, vec3(pow(clamp(-_4911, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _4937 = bvec3(_4911 > 0.0);
    highp float _4944 = clamp(dot(_4721, _264._BSunDir.xyz), 0.0, 1.0);
    highp float _4855 = atan(_4721.x, _4721.z) * 7.0;
    highp float _4871 = fract(_4855);
    highp float _4876 = 0.5 * fract(sin(floor(_4855) * 12.98980045318603515625) * 43758.546875);
    highp vec3 _4904 = (vec3(_4937.x ? _4924.x : _4936.x, _4937.y ? _4924.y : _4936.y, _4937.z ? _4924.z : _4936.z) + (_264._BSunCol.xyz * ((pow(_4944, 6.0) * 0.100000001490116119384765625) + (pow(_4944, 60.0) * 0.3499999940395355224609375)))) + (((_264._BSkyTop.xyz * 0.800000011920928955078125) + vec3(1.14999997615814208984375)) * (((smoothstep(0.0702500045299530029296875, 0.2800000011920928955078125, _4721.y) * (1.0 - smoothstep(0.62000000476837158203125, 0.829750001430511474609375, _4721.y))) * (smoothstep(0.0, 0.08499999344348907470703125, _4871) * (1.0 - smoothstep(0.2199999988079071044921875 + _4876, _4876 + 0.305000007152557373046875, _4871)))) * 0.96249997615814208984375));
    highp vec3 _5705;
    if ((_4721.y < 0.0500000007450580596923828125) && (_264._BWave.w < 0.5))
    {
        highp float _4804 = ((_4721.xz / vec2(max(0.07999999821186065673828125, 0.0500000007450580596923828125 - _4721.y))).x * 3.0) + (_264._BWave.y * 0.699999988079071044921875);
        int _5013 = int(clamp(floor(_4804 - (95.0 * floor(_4804 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _5015 = _5013 / 4;
        int _5022 = _5013 - (_5015 * 4);
        highp float _5039 = (_5022 == 0) ? _264._BBits[_5015].x : ((_5022 == 1) ? _264._BBits[_5015].y : ((_5022 == 2) ? _264._BBits[_5015].z : _264._BBits[_5015].w));
        highp float _4980 = _4804 + ((fract(_4804) > 0.5) ? 1.0 : (-1.0));
        int _5056 = int(clamp(floor(_4980 - (95.0 * floor(_4980 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _5058 = _5056 / 4;
        int _5065 = _5056 - (_5058 * 4);
        _5705 = mix(_4904, mix((_264._BFogCol.xyz * 0.75) + vec3(0.0599999986588954925537109375), _264._BDeepCol.xyz * 0.5, vec3(mix(mix(_5039, (_5065 == 0) ? _264._BBits[_5058].x : ((_5065 == 1) ? _264._BBits[_5058].y : ((_5065 == 2) ? _264._BBits[_5058].z : _264._BBits[_5058].w)), 0.5), _5039, smoothstep(0.0, 0.300000011920928955078125, min(fract(_4804), 1.0 - fract(_4804)))))), vec3(smoothstep(0.0500000007450580596923828125, -0.119999997317790985107421875, _4721.y) * 0.97500002384185791015625));
    }
    else
    {
        _5705 = _4904;
    }
    highp vec3 _3167 = (((_4351 + (((_4288 * _4405) * _5694) * ((pow(clamp(dot(-_2421, _264._BSunDir.xyz), 0.0, 1.0), 3.0) * 1.60000002384185791015625) + (clamp(-_4256, 0.0, 1.0) * 0.550000011920928955078125)))) + ((((_4421 * 0.550000011920928955078125) + (_264._BNeon.xyz * 0.180000007152557373046875)) * pow(clamp(1.0 - _4262, 0.0, 1.0), 3.5)) * _3128)) + (((((mix(_5705, vec3(max(dot(_5705, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.0)), vec3(gNeutral)) * (0.039999999105930328369140625 + (0.959999978542327880859375 * pow(1.0 - clamp(dot(_5702, _2421), 0.0199999995529651641845703125, 1.0), 5.0)))) * 1.14999997615814208984375) * v_0.w) + ((mix(_264._BSunCol.xyz, vec3(max(dot(_264._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * min((pow(clamp(dot(_5702, _4703), 0.0, 1.0), 900.0) * 9.0) + (pow(clamp(dot(_5702, _4703), 0.0, 1.0), 90.0) * 0.300000011920928955078125), 12.0)) * clamp(dot(_5702, _264._BSunDir.xyz) * 4.0, 0.0, 1.0))) * (_5678 * mix(1.0, 0.449999988079071044921875, step(1.5, v_3.z) * step(v_3.z, 2.5))))) + (((_3125 * (1.0 - (_5727 * 0.60000002384185791015625))) * (0.180000007152557373046875 + (0.300000011920928955078125 * clamp(dot(_5688, _2421), 0.0, 1.0)))) * v_0.w);
    highp vec3 _3198 = (_3167 + ((((((_3125 * mix(_264._BSunCol.xyz, vec3(max(dot(_264._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral))) * vec3(1.0, 0.3499999940395355224609375, 0.2199999988079071044921875)) * 0.100000001490116119384765625) * step(0.25, v_3.z)) * step(v_3.z, 1.5)) * pow(clamp(1.0 - dot(_5688, _2421), 0.0, 1.0), 2.0))) + ((_3125 * _5710) * 1.60000002384185791015625);
    highp vec3 _5719;
    if (_264._BFog.z > 0.0)
    {
        highp float _5716;
        highp vec2 _5725;
        _5725 = ((v_4.xz * 0.3499999940395355224609375) + vec2(v_4.y * 0.100000001490116119384765625)) * 0.89999997615814208984375;
        _5716 = 0.0;
        for (int _5715 = 0; _5715 < 3; )
        {
            highp float _5128 = _5725.y;
            highp float _5135 = _5725.x;
            highp vec2 _5144 = _5725 + (vec2(sin((_5128 * 1.7000000476837158203125) + (_264._BWave.y * 0.89999997615814208984375)), cos((_5135 * 1.5) - (_264._BWave.y * 0.699999988079071044921875))) * 0.550000011920928955078125);
            _5725 = _5144;
            _5716 += (abs(sin((_5144.x * 1.2999999523162841796875) + _5144.y)) * 0.5);
            _5715++;
            continue;
        }
        _5719 = _3198 + ((((_3125 * pow(clamp(1.25 - (_5716 * 0.85000002384185791015625), 0.0, 1.0), 4.0)) * clamp(_5688.y, 0.0, 1.0)) * _264._BFog.z) * _264._BSunCol.xyz);
    }
    else
    {
        _5719 = _3198;
    }
    highp vec3 _5722;
    if (_264._Err.x > 0.00999999977648258209228515625)
    {
        highp float _3245 = v_6.z + 0.5;
        int _5181 = int(clamp(floor((_3245 * 190.0) - (95.0 * floor(_3245 * 2.0))), 0.0, 94.0));
        int _5183 = _5181 / 4;
        int _5190 = _5181 - (_5183 * 4);
        _5722 = mix((_5719 + ((((_264._Glow.xyz * ((_5190 == 0) ? _264._BBits[_5183].x : ((_5190 == 1) ? _264._BBits[_5183].y : ((_5190 == 2) ? _264._BBits[_5183].z : _264._BBits[_5183].w)))) * smoothstep(0.800000011920928955078125, 1.0, fract((v_6.z * 0.800000011920928955078125) - (_264._BWave.y * 0.449999988079071044921875)))) * 1.7000000476837158203125) * _264._Err.x)) + (((_264._Glow.xyz * pow(1.0 - clamp(dot(_5688, _2421), 0.0, 1.0), 3.0)) * 0.89999997615814208984375) * _264._Err.x), mix(vec3(0.00999999977648258209228515625, 0.0, 0.0199999995529651641845703125), vec3(1.2999999523162841796875, 0.02999999932944774627685546875, 1.0), vec3(fract((floor(v_6.z * 104.0) + floor(v_6.y * 104.0)) * 0.5) * 2.0)), vec3(step(1.0 - (0.04500000178813934326171875 * _264._Err.x), fract(sin(dot((floor(v_6.zy * 26.0) + vec2(floor(_264._BWave.y * 4.0) * 0.61000001430511474609375)) + vec2(_264._Err.z), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875))));
    }
    else
    {
        _5722 = _5719;
    }
    highp vec3 _5723;
    if (_264._Fx.y > 0.0)
    {
        highp float _3333 = ((v_6.z + 0.5) * 95.0) + (_264._BWave.y * 3.0);
        int _5262 = int(clamp(floor(_3333 - (95.0 * floor(_3333 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _5264 = _5262 / 4;
        int _5271 = _5262 - (_5264 * 4);
        highp float _5288 = (_5271 == 0) ? _264._BBits[_5264].x : ((_5271 == 1) ? _264._BBits[_5264].y : ((_5271 == 2) ? _264._BBits[_5264].z : _264._BBits[_5264].w));
        highp float _5229 = _3333 + ((fract(_3333) > 0.5) ? 1.0 : (-1.0));
        int _5305 = int(clamp(floor(_5229 - (95.0 * floor(_5229 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _5307 = _5305 / 4;
        int _5314 = _5305 - (_5307 * 4);
        if (((fract(sin(dot(floor(v_6.zy * 90.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - ((_264._Fx.y - 1.0) * 4.0)) - 9.9999997473787516355514526367188e-05) < 0.0)
        {
            discard;
        }
        _5723 = mix(_5722, (_264._Glow.xyz * (0.25 + (1.39999997615814208984375 * mix(mix(_5288, (_5314 == 0) ? _264._BBits[_5307].x : ((_5314 == 1) ? _264._BBits[_5307].y : ((_5314 == 2) ? _264._BBits[_5307].z : _264._BBits[_5307].w)), 0.5), _5288, smoothstep(0.0, 0.100000001490116119384765625, min(fract(_3333), 1.0 - fract(_3333))))))) * (0.3499999940395355224609375 + pow(1.0 - clamp(dot(_5688, _2421), 0.0, 1.0), 2.0)), vec3(_264._Fx.y));
    }
    else
    {
        _5723 = _5722;
    }
    highp vec3 _3377 = mix(_5723, vec3(1.60000002384185791015625), vec3(clamp(_264._Fx.x, 0.0, 1.0) * 0.75));
    highp vec3 _5724;
    if (_264._BWave.w < 0.5)
    {
        _5724 = mix(_3377, _264._BDeepCol.xyz, vec3(1.0 - exp((-max(0.0, _264._BWave.z - v_4.y)) * _264._BFog.y)));
    }
    else
    {
        _5724 = _3377;
    }
    _entryPointOutput = vec4(mix(_5724, _264._BFogCol.xyz, vec3(clamp(1.0 - exp((-distance(_264._WorldSpaceCameraPos, v_4)) * _264._BFog.x), 0.0, 1.0))), 1.0);
}

`,ub:[{name:"_GlobalV",size:912,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_Swim:[768,4],_Bend:[784,4],_Fx:[800,4],_Zone:[816,4],_Glow:[832,4],_Tint:[848,4],_Err:[864,4],_Iris:[880,4],_Skin:[896,1],_Foil:[900,1]}},{name:"_GlobalF",size:912,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_Swim:[768,4],_Bend:[784,4],_Fx:[800,4],_Zone:[816,4],_Glow:[832,4],_Tint:[848,4],_Err:[864,4],_Iris:[880,4],_Skin:[896,1],_Foil:[900,1]}}],tx:{_PhotoTex:"SPIRV_Cross_Combined_PhotoTexs_PhotoTex",_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex"},at:{i_vertex:0,i_normal:1,i_color:2,i_uv0:3,i_uv1:4,i_uv2:5}}],Sky:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
} _35;

in vec4 i_vertex;
out vec3 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = vec4((i_vertex.xyz * 700.0) + _35._WorldSpaceCameraPos, 1.0) * spvWorkaroundRowMajor(_35.UNITY_MATRIX_VP);
    v_0 = i_vertex.xyz;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
} _128;

in highp vec3 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec4 _2253;
    do
    {
        highp vec3 _1012 = normalize(v_0);
        if ((_128._BMir.x > 0.5) && (_1012.y < (-0.0500000007450580596923828125)))
        {
            _2253 = vec4(_128._BFogCol.xyz * 0.4000000059604644775390625, 1.0);
            break;
        }
        highp float _1448 = _1012.y;
        highp vec3 _1461 = mix(_128._BSkyHor.xyz, _128._BSkyTop.xyz, vec3(pow(clamp(_1448, 0.0, 1.0), 0.550000011920928955078125)));
        highp vec3 _1473 = mix(_128._BSkyHor.xyz, _128._BSkyBot.xyz, vec3(pow(clamp(-_1448, 0.0, 1.0), 0.449999988079071044921875)));
        bvec3 _1474 = bvec3(_1448 > 0.0);
        highp float _1481 = clamp(dot(_1012, _128._BSunDir.xyz), 0.0, 1.0);
        if (_128._BWave.w > 0.5)
        {
            highp float _1073 = (((_1012.xz / vec2(max(0.1500000059604644775390625, _1012.y + 0.3499999940395355224609375))).x * 26.0) + 40.0) + (_128._BWave.y * 0.4000000059604644775390625);
            int _1543 = int(clamp(floor(_1073 - (95.0 * floor(_1073 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _1545 = _1543 / 4;
            int _1552 = _1543 - (_1545 * 4);
            highp float _1569 = (_1552 == 0) ? _128._BBits[_1545].x : ((_1552 == 1) ? _128._BBits[_1545].y : ((_1552 == 2) ? _128._BBits[_1545].z : _128._BBits[_1545].w));
            highp float _1510 = _1073 + ((fract(_1073) > 0.5) ? 1.0 : (-1.0));
            int _1586 = int(clamp(floor(_1510 - (95.0 * floor(_1510 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _1588 = _1586 / 4;
            int _1595 = _1586 - (_1588 * 4);
            _2253 = vec4(((_128._BFogCol.xyz * mix(0.1599999964237213134765625, 1.0, pow(clamp(_1012.y + 1.0, 0.0, 1.0), 3.0))) * (1.0 + (0.60000002384185791015625 * clamp(_1012.y, 0.0, 1.0)))) + ((_128._BSunCol.xyz * (mix(mix(_1569, (_1595 == 0) ? _128._BBits[_1588].x : ((_1595 == 1) ? _128._BBits[_1588].y : ((_1595 == 2) ? _128._BBits[_1588].z : _128._BBits[_1588].w)), 0.5), _1569, smoothstep(0.0, 0.449999988079071044921875, min(fract(_1073), 1.0 - fract(_1073)))) * smoothstep(0.0, 0.89999997615814208984375, _1012.y))) * 0.300000011920928955078125), 1.0);
            break;
        }
        highp float _1097 = dot(_1012, _128._BSunDir.xyz);
        highp vec3 _1106 = (vec3(_1474.x ? _1461.x : _1473.x, _1474.y ? _1461.y : _1473.y, _1474.z ? _1461.z : _1473.z) + (_128._BSunCol.xyz * ((pow(_1481, 6.0) * 0.100000001490116119384765625) + (pow(_1481, 60.0) * 0.3499999940395355224609375)))) + ((_128._BSunCol.xyz * smoothstep(0.99849998950958251953125, 0.99919998645782470703125, _1097)) * 5.0);
        highp float _1109 = max(_1012.y, 0.0);
        highp vec3 _2246;
        if (_1012.y > 0.014999999664723873138427734375)
        {
            highp vec2 _1125 = ((_1012.xz / vec2(_1012.y + 0.119999997317790985107421875)) * 1.14999997615814208984375) + vec2(_128._BWave.y * 0.006000000052154064178466796875);
            highp vec2 _1129 = (_1125 * 1.2999999523162841796875) + vec2(4.0);
            highp vec2 _1622 = floor(_1129);
            highp vec2 _1624 = fract(_1129);
            highp vec2 _1632 = (_1624 * _1624) * (vec2(3.0) - (_1624 * 2.0));
            highp vec2 _1134 = (_1125 * 1.2999999523162841796875) - vec2(8.0);
            highp vec2 _1690 = floor(_1134);
            highp vec2 _1692 = fract(_1134);
            highp vec2 _1700 = (_1692 * _1692) * (vec2(3.0) - (_1692 * 2.0));
            highp vec2 _1138 = vec2(mix(mix(fract(sin(dot(_1622, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1622 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1632.x), mix(fract(sin(dot(_1622 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1622 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1632.x), _1632.y), mix(mix(fract(sin(dot(_1690, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1690 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1700.x), mix(fract(sin(dot(_1690 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1690 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1700.x), _1700.y)) - vec2(0.5);
            highp float _2241;
            highp vec2 _2252;
            _2252 = _1125 + (_1138 * 0.89999997615814208984375);
            _2241 = 0.0;
            int _2240 = 0;
            highp float _2251 = 0.5;
            for (; _2240 < 4; )
            {
                highp vec2 _1799 = floor(_2252);
                highp vec2 _1801 = fract(_2252);
                highp vec2 _1809 = (_1801 * _1801) * (vec2(3.0) - (_1801 * 2.0));
                highp float _1763 = _2251 * mix(mix(fract(sin(dot(_1799, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1799 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1809.x), mix(fract(sin(dot(_1799 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1799 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1809.x), _1809.y);
                _2252 = vec2((_2252.x * 1.62000000476837158203125) - (_2252.y * 1.21000003814697265625), (_2252.x * 1.21000003814697265625) + (_2252.y * 1.62000000476837158203125)) + vec2(3.7000000476837158203125);
                _2251 *= 0.5;
                _2241 += _1763;
                _2240++;
                continue;
            }
            highp float _2243;
            highp vec2 _2250;
            _2250 = (_1125 + (_1138 * 0.89999997615814208984375)) + (_128._BSunDir.xz * 0.1599999964237213134765625);
            _2243 = 0.0;
            int _2242 = 0;
            highp float _2249 = 0.5;
            for (; _2242 < 4; )
            {
                highp vec2 _1908 = floor(_2250);
                highp vec2 _1910 = fract(_2250);
                highp vec2 _1918 = (_1910 * _1910) * (vec2(3.0) - (_1910 * 2.0));
                highp float _1872 = _2249 * mix(mix(fract(sin(dot(_1908, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1908 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1918.x), mix(fract(sin(dot(_1908 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_1908 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _1918.x), _1918.y);
                _2250 = vec2((_2250.x * 1.62000000476837158203125) - (_2250.y * 1.21000003814697265625), (_2250.x * 1.21000003814697265625) + (_2250.y * 1.62000000476837158203125)) + vec2(3.7000000476837158203125);
                _2249 *= 0.5;
                _2243 += _1872;
                _2242++;
                continue;
            }
            highp float _1156 = smoothstep(0.014999999664723873138427734375, 0.20000000298023223876953125, _1012.y);
            highp float _1160 = smoothstep(0.439999997615814208984375, 0.680000007152557373046875, _2241) * _1156;
            highp vec3 _1219 = mix(_1106, mix(mix(_128._BSkyHor.xyz * 0.62000000476837158203125, (_128._BSkyTop.xyz * 0.89999997615814208984375) + (_128._BSkyHor.xyz * 0.25), vec3(0.4000000059604644775390625)), (_128._BSunCol.xyz * 0.699999988079071044921875) + (_128._BSkyHor.xyz * 0.449999988079071044921875), vec3(clamp(((_2241 - _2243) * 5.0) + 0.449999988079071044921875, 0.0, 1.0))), vec3(_1160 * 0.89999997615814208984375)) + ((((_128._BSunCol.xyz * ((_1160 * (1.0 - _1160)) * 4.0)) * pow(clamp(_1097, 0.0, 1.0), 5.0)) * 0.89999997615814208984375) * _1156);
            highp float _1226 = 1.0 - clamp(dot(_128._BSkyTop.xyz, vec3(1.0, 2.0, 1.0)) * 3.5, 0.0, 1.0);
            highp vec3 _2247;
            if (_1226 > 0.00999999977648258209228515625)
            {
                highp vec2 _1237 = (_1012.xz / vec2(_1012.y + 0.300000011920928955078125)) * 60.0;
                highp float _1973 = fract(sin(dot(floor(_1237), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
                _2247 = _1219 + vec3((((((step(0.98500001430511474609375, _1973) * smoothstep(0.3499999940395355224609375, 0.0, length(fract(_1237) - vec2(0.5)))) * (0.60000002384185791015625 + (0.4000000059604644775390625 * sin((_128._BWave.y * 3.0) + (_1973 * 900.0))))) * _1226) * (1.0 - _1160)) * 1.60000002384185791015625) * _1156);
            }
            else
            {
                _2247 = _1219;
            }
            _2246 = _2247;
        }
        else
        {
            _2246 = _1106;
        }
        highp float _1283 = (atan(_1012.x, _1012.z) * 60.4789276123046875) + (_128._BWave.y * 0.100000001490116119384765625);
        highp float _1285 = floor(_1283);
        int _1990 = int(clamp(floor(_1283 - (95.0 * floor(_1283 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _1992 = _1990 / 4;
        int _1999 = _1990 - (_1992 * 4);
        highp float _1301 = (0.0350000001490116119384765625 + (0.12999999523162841796875 * fract(sin(_1285 * 17.7960262298583984375) * 43758.546875))) * (0.75 + (0.25 * sin((_128._BWave.y * 0.699999988079071044921875) + (_1285 * 1.89999997615814208984375))));
        highp float _1310 = (((_1999 == 0) ? _128._BBits[_1992].x : ((_1999 == 1) ? _128._BBits[_1992].y : ((_1999 == 2) ? _128._BBits[_1992].z : _128._BBits[_1992].w))) * smoothstep(0.0, 0.119999997317790985107421875, fract(_1283))) * smoothstep(1.0, 0.87999999523162841796875, fract(_1283));
        highp vec3 _1349 = mix(_2246, (_128._BNeon.xyz * 0.949999988079071044921875) + vec3(0.100000001490116119384765625), vec3((_1310 * (smoothstep(_1301, _1301 * 0.25, _1109) * step(-0.0199999995529651641845703125, _1012.y))) * 0.60000002384185791015625)) + (((_128._BNeon.xyz * _1310) * smoothstep(_1301 * 0.100000001490116119384765625, 0.0, abs(_1109 - (_1301 * 0.920000016689300537109375)))) * 0.699999988079071044921875);
        highp vec3 _2248;
        if (_128._BErr.x > 0.00999999977648258209228515625)
        {
            highp float _1357 = floor(_1012.y * 26.0);
            highp float _1360 = floor(_128._BWave.y * 7.0);
            highp float _1383 = (atan(_1012.x, _1012.z) * 27.0) + (fract(sin((_1357 + _1360) * 12.98980045318603515625) * 43758.546875) * 95.0);
            int _2054 = int(clamp(floor(_1383 - (95.0 * floor(_1383 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _2056 = _2054 / 4;
            int _2063 = _2054 - (_2056 * 4);
            highp vec2 _1409 = vec2(atan(_1012.x, _1012.z), _1012.y) * 10.0;
            highp vec2 _2098 = floor(_1409 * vec2(1.25));
            highp float _2116 = step(1.0 - (0.0900000035762786865234375 * _128._BErr.x), fract(sin(dot(_2098 + vec2(floor(floor(_128._BWave.y * 5.0) * (0.20000000298023223876953125 + (0.800000011920928955078125 * fract(sin(dot(_2098, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)))) * 0.37000000476837158203125), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
            highp vec2 _2122 = floor((_1409 * vec2(1.25)) * 4.0);
            _2248 = mix(mix(_1349, mix(_128._BNeon.xyz * 0.89999997615814208984375, vec3(0.0, 0.0, 0.0199999995529651641845703125), vec3((_2063 == 0) ? _128._BBits[_2056].x : ((_2063 == 1) ? _128._BBits[_2056].y : ((_2063 == 2) ? _128._BBits[_2056].z : _128._BBits[_2056].w)))), vec3((step(1.0 - (0.2199999988079071044921875 * _128._BErr.x), fract(sin(dot(vec2(_1357, _1360), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)) * 0.75) * step(0.0, _1012.y))), vec4(mix(vec3(0.00999999977648258209228515625, 0.0, 0.01600000075995922088623046875), vec3(1.25, 0.0199999995529651641845703125, 0.949999988079071044921875), vec3(fract((_2122.x + _2122.y) * 0.5) * 2.0)), _2116).xyz, vec3(_2116 * step(0.0500000007450580596923828125, _1012.y))) * (1.0 - ((0.25 * _128._BErr.x) * step(0.5, fract(_1012.y * 90.0))));
        }
        else
        {
            _2248 = _1349;
        }
        _2253 = vec4(_2248, 1.0);
        break;
    } while(false);
    _entryPointOutput = _2253;
}

`,ub:[{name:"_GlobalV",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}},{name:"_GlobalF",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}}],tx:{},at:{i_vertex:0}}],Sea:[{vs:`#version 300 es

const vec4 _118[4] = vec4[](vec4(0.939999997615814208984375, 0.3400000035762786865234375, 0.085000000894069671630859375, 0.949999988079071044921875), vec4(-0.550000011920928955078125, 0.829999983310699462890625, 0.14000000059604644775390625, 0.550000011920928955078125), vec4(0.20000000298023223876953125, -0.980000019073486328125, 0.2599999904632568359375, 0.2599999904632568359375), vec4(-0.87999999523162841796875, -0.4699999988079071044921875, 0.430000007152557373046875, 0.14000000059604644775390625));

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _BRip[8];
    vec4 _BLine;
} _69;

in vec4 i_vertex;
out vec3 v_0;
out vec3 v_1;
out vec2 v_2;
out float v_3;
out vec4 v_4;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    vec4 _472 = vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_69.unity_ObjectToWorld);
    vec2 _473 = _472.xz;
    vec3 _844;
    vec3 _845;
    vec3 _846;
    _846 = vec3(0.0);
    _845 = vec3(1.0, 0.0, 0.0);
    _844 = vec3(0.0, 0.0, 1.0);
    for (int _843 = 0; _843 < 4; )
    {
        float _614 = _118[_843].w * _69._BWave.x;
        float _627 = (_118[_843].z * dot(_118[_843].xy, _473)) - ((sqrt(9.80000019073486328125 * _118[_843].z) * _69._BWave.y) * 0.800000011920928955078125);
        float _629 = sin(_627);
        float _631 = cos(_627);
        _846 += vec3(((_118[_843].x * 0.550000011920928955078125) * _614) * _631, _614 * _629, ((_118[_843].y * 0.550000011920928955078125) * _614) * _631);
        _845 += vec3((((((-_118[_843].x) * _118[_843].x) * _118[_843].z) * 0.550000011920928955078125) * _614) * _629, ((_118[_843].x * _118[_843].z) * _614) * _631, (((((-_118[_843].x) * _118[_843].y) * _118[_843].z) * 0.550000011920928955078125) * _614) * _629);
        _844 += vec3((((((-_118[_843].x) * _118[_843].y) * _118[_843].z) * 0.550000011920928955078125) * _614) * _629, ((_118[_843].y * _118[_843].z) * _614) * _631, (((((-_118[_843].y) * _118[_843].y) * _118[_843].z) * 0.550000011920928955078125) * _614) * _629);
        _843++;
        continue;
    }
    float _481 = 1.0 - clamp(length(_473) * 0.00238095247186720371246337890625, 0.0, 1.0);
    vec3 _484 = _846 * _481;
    float _848;
    _848 = 0.0;
    for (int _847 = 0; _847 < 8; )
    {
        float _495 = distance(_473, _69._BRip[_847].xy);
        _848 += (((_69._BRip[_847].w * sin((_495 - (_69._BRip[_847].z * 4.19999980926513671875)) * 3.2000000476837158203125)) * exp(abs(_495 - (_69._BRip[_847].z * 4.19999980926513671875)) * (-0.89999997615814208984375))) * exp(_69._BRip[_847].z * (-1.2999999523162841796875)));
        _847++;
        continue;
    }
    float _533 = _472.x + _484.x;
    float _541 = (_69._BWave.z + _484.y) + (_848 * 0.3499999940395355224609375);
    float _546 = _472.z + _484.z;
    vec4 _568 = vec4(_533, _541, _546, 1.0) * spvWorkaroundRowMajor(_69.UNITY_MATRIX_VP);
    vec4 _745 = _568 * 0.5;
    gl_Position = _568;
    v_0 = vec3(_533, _541, _546);
    v_1 = normalize(mix(vec3(0.0, 1.0, 0.0), normalize(cross(_844, _845)), vec3(_481)));
    v_2 = _473;
    v_3 = _484.y;
    v_4 = vec4(_745.xy + vec2(_745.w), _568.zw);
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _BRip[8];
    highp vec4 _BLine;
} _160;

uniform highp sampler2D SPIRV_Cross_Combined_BMirTexs_BMirTex;

in highp vec3 v_0;
in highp vec3 v_1;
in highp vec2 v_2;
in highp float v_3;
in highp vec4 v_4;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec3 _2204 = normalize(_160._WorldSpaceCameraPos - v_0);
    highp float _2209 = distance(_160._WorldSpaceCameraPos, v_0);
    highp float _2216 = 1.0 + (_2209 * 0.04500000178813934326171875);
    highp float _2217 = 1.0 / _2216;
    highp vec2 _2225 = (v_2 * 0.75) + vec2(_160._BWave.y * 0.3499999940395355224609375, _160._BWave.y * 0.2199999988079071044921875);
    highp vec2 _2234 = (v_2 * 1.89999997615814208984375) - vec2(_160._BWave.y * 0.4199999868869781494140625, _160._BWave.y * (-0.310000002384185791015625));
    highp vec2 _2953 = floor(_2225);
    highp vec2 _2955 = fract(_2225);
    highp vec2 _2963 = (_2955 * _2955) * (vec2(3.0) - (_2955 * 2.0));
    highp vec2 _3021 = floor(_2234);
    highp vec2 _3023 = fract(_2234);
    highp vec2 _3031 = (_3023 * _3023) * (vec2(3.0) - (_3023 * 2.0));
    highp float _2240 = mix(mix(fract(sin(dot(_2953, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_2953 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _2963.x), mix(fract(sin(dot(_2953 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_2953 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _2963.x), _2963.y) + (mix(mix(fract(sin(dot(_3021, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3021 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3031.x), mix(fract(sin(dot(_3021 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3021 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3031.x), _3031.y) * 0.5);
    highp vec2 _2242 = _2225 + vec2(0.119999997317790985107421875, 0.0);
    highp vec2 _3089 = floor(_2242);
    highp vec2 _3091 = fract(_2242);
    highp vec2 _3099 = (_3091 * _3091) * (vec2(3.0) - (_3091 * 2.0));
    highp vec2 _2245 = _2234 + vec2(0.300000011920928955078125, 0.0);
    highp vec2 _3157 = floor(_2245);
    highp vec2 _3159 = fract(_2245);
    highp vec2 _3167 = (_3159 * _3159) * (vec2(3.0) - (_3159 * 2.0));
    highp vec2 _2250 = _2225 + vec2(0.0, 0.119999997317790985107421875);
    highp vec2 _3225 = floor(_2250);
    highp vec2 _3227 = fract(_2250);
    highp vec2 _3235 = (_3227 * _3227) * (vec2(3.0) - (_3227 * 2.0));
    highp vec2 _2253 = _2234 + vec2(0.0, 0.300000011920928955078125);
    highp vec2 _3293 = floor(_2253);
    highp vec2 _3295 = fract(_2253);
    highp vec2 _3303 = (_3295 * _3295) * (vec2(3.0) - (_3295 * 2.0));
    highp vec3 _2266 = vec3(_2240 - (mix(mix(fract(sin(dot(_3089, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3089 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3099.x), mix(fract(sin(dot(_3089 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3089 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3099.x), _3099.y) + (mix(mix(fract(sin(dot(_3157, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3157 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3167.x), mix(fract(sin(dot(_3157 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3157 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3167.x), _3167.y) * 0.5)), 0.0, _2240 - (mix(mix(fract(sin(dot(_3225, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3225 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3235.x), mix(fract(sin(dot(_3225 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3225 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3235.x), _3235.y) + (mix(mix(fract(sin(dot(_3293, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3293 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3303.x), mix(fract(sin(dot(_3293 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3293 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3303.x), _3303.y) * 0.5))) * 1.89999997615814208984375;
    highp vec3 _6374;
    highp float _6533;
    _6533 = 0.0;
    _6374 = normalize(v_1 + (_2266 * _2217));
    for (int _6373 = 0; _6373 < 8; )
    {
        highp vec2 _2281 = v_2 - _160._BRip[_6373].xy;
        highp float _2283 = length(_2281);
        highp float _2303 = (_160._BRip[_6373].w * exp(abs(_2283 - (_160._BRip[_6373].z * 4.19999980926513671875)) * (-1.39999997615814208984375))) * exp(_160._BRip[_6373].z * (-1.10000002384185791015625));
        _6533 += _2303;
        _6374 = normalize(_6374 + ((((vec3(_2281.x, 0.0, _2281.y) / vec3(max(_2283, 0.300000011920928955078125))) * cos((_2283 - (_160._BRip[_6373].z * 4.19999980926513671875)) * 5.0)) * _2303) * 0.60000002384185791015625));
        _6373++;
        continue;
    }
    bool _2335 = _2204.y < 0.0;
    highp vec3 _6375;
    if (_2335)
    {
        _6375 = -_6374;
    }
    else
    {
        _6375 = _6374;
    }
    highp float _6376;
    if (_160._BRest.w > 0.5)
    {
        _6376 = _160._BErr.x * smoothstep(_160._BRest.z - 3.0, _160._BRest.z + 1.0, distance(v_0.xz, _160._BRest.xy));
    }
    else
    {
        _6376 = _160._BErr.x;
    }
    highp vec2 _2368 = v_2 + (_6375.xz * 0.550000011920928955078125);
    highp vec2 _6378;
    if (_6376 > 0.00999999977648258209228515625)
    {
        highp float _2375 = floor(v_2.y * 0.800000011920928955078125);
        highp vec2 _6130 = _2368;
        _6130.x = _2368.x + ((((fract(sin(dot(vec2(_2375, floor(_160._BWave.y * 6.0)), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 7.0) * _6376) * step(0.7200000286102294921875, fract(sin(dot(vec2(_2375, floor(_160._BWave.y * 3.0) + 9.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)));
        _6378 = _6130;
    }
    else
    {
        _6378 = _2368;
    }
    highp vec2 _3563 = _6378 * 0.034000001847743988037109375;
    highp vec2 _3571 = _3563 + vec2(_160._BWave.y * 0.0500000007450580596923828125, _160._BWave.y * (-0.03599999845027923583984375));
    highp vec2 _3630 = floor(_3571);
    highp vec2 _3632 = fract(_3571);
    highp vec2 _3640 = (_3632 * _3632) * (vec2(3.0) - (_3632 * 2.0));
    highp float _3660 = mix(mix(fract(sin(dot(_3630, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3630 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3640.x), mix(fract(sin(dot(_3630 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3630 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3640.x), _3640.y);
    highp vec2 _3582 = (_3563 * 1.12999999523162841796875) + vec2(5.19999980926513671875 - (_160._BWave.y * 0.041000001132488250732421875), 1.7000000476837158203125 + (_160._BWave.y * 0.046999998390674591064453125));
    highp vec2 _3698 = floor(_3582);
    highp vec2 _3700 = fract(_3582);
    highp vec2 _3708 = (_3700 * _3700) * (vec2(3.0) - (_3700 * 2.0));
    highp float _3728 = mix(mix(fract(sin(dot(_3698, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3698 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3708.x), mix(fract(sin(dot(_3698 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3698 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3708.x), _3708.y);
    highp vec2 _3593 = ((_3563 * 2.7000000476837158203125) + (vec2(_3660, _3728) * 2.400000095367431640625)) + vec2(_160._BWave.y * 0.070000000298023223876953125);
    highp vec2 _3766 = floor(_3593);
    highp vec2 _3768 = fract(_3593);
    highp vec2 _3776 = (_3768 * _3768) * (vec2(3.0) - (_3768 * 2.0));
    highp float _3472 = (((((_6378.x * 0.62000000476837158203125) + (sin((_6378.y * 0.0500000007450580596923828125) + (_160._BWave.y * 0.12999999523162841796875)) * 4.5)) + ((_3660 - 0.5) * 34.0)) + ((_3728 - 0.5) * 15.0)) + ((mix(mix(fract(sin(dot(_3766, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3766 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3776.x), mix(fract(sin(dot(_3766 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3766 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3776.x), _3776.y) - 0.5) * 9.0)) * 2.349999904632568359375;
    highp float _3473 = _3472 + 47.5;
    highp float _3475 = fwidth(_3473);
    highp float _3476 = clamp(_3475, 0.0199999995529651641845703125, 1.0);
    highp float _3478 = floor(_3473);
    highp float _3496 = ((_6378.y * 0.085000000894069671630859375) - ((_160._BWave.y * (0.3499999940395355224609375 + (1.5 * fract(sin(((_3478 * 0.730000019073486328125) + 2.0) * 12.98980045318603515625) * 43758.546875)))) * 0.550000011920928955078125)) + (fract(sin(_3478 * 12.98980045318603515625) * 43758.546875) * 9.0);
    int _3886 = int(clamp(floor(_3473 - (95.0 * floor(_3473 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _3888 = _3886 / 4;
    int _3895 = _3886 - (_3888 * 4);
    highp float _3912 = (_3895 == 0) ? _160._BBits[_3888].x : ((_3895 == 1) ? _160._BBits[_3888].y : ((_3895 == 2) ? _160._BBits[_3888].z : _160._BBits[_3888].w));
    highp float _3853 = _3473 + ((fract(_3473) > 0.5) ? 1.0 : (-1.0));
    int _3929 = int(clamp(floor(_3853 - (95.0 * floor(_3853 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _3931 = _3929 / 4;
    int _3938 = _3929 - (_3931 * 4);
    highp float _3504 = (_3472 + 47.40000152587890625) - _3476;
    int _4003 = int(clamp(floor(_3504 - (95.0 * floor(_3504 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _4005 = _4003 / 4;
    int _4012 = _4003 - (_4005 * 4);
    highp float _4029 = (_4012 == 0) ? _160._BBits[_4005].x : ((_4012 == 1) ? _160._BBits[_4005].y : ((_4012 == 2) ? _160._BBits[_4005].z : _160._BBits[_4005].w));
    highp float _3970 = _3504 + ((fract(_3504) > 0.5) ? 1.0 : (-1.0));
    int _4046 = int(clamp(floor(_3970 - (95.0 * floor(_3970 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _4048 = _4046 / 4;
    int _4055 = _4046 - (_4048 * 4);
    highp float _3986 = mix(mix(_4029, (_4055 == 0) ? _160._BBits[_4048].x : ((_4055 == 1) ? _160._BBits[_4048].y : ((_4055 == 2) ? _160._BBits[_4048].z : _160._BBits[_4048].w)), 0.5), _4029, smoothstep(0.0, max(_3476, 0.001000000047497451305389404296875), min(fract(_3504), 1.0 - fract(_3504))));
    highp float _3510 = (_3472 + 47.59999847412109375) + _3476;
    int _4120 = int(clamp(floor(_3510 - (95.0 * floor(_3510 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _4122 = _4120 / 4;
    int _4129 = _4120 - (_4122 * 4);
    highp float _4146 = (_4129 == 0) ? _160._BBits[_4122].x : ((_4129 == 1) ? _160._BBits[_4122].y : ((_4129 == 2) ? _160._BBits[_4122].z : _160._BBits[_4122].w));
    highp float _4087 = _3510 + ((fract(_3510) > 0.5) ? 1.0 : (-1.0));
    int _4163 = int(clamp(floor(_4087 - (95.0 * floor(_4087 * 0.01052631624042987823486328125))), 0.0, 94.0));
    int _4165 = _4163 / 4;
    int _4172 = _4163 - (_4165 * 4);
    highp float _4103 = mix(mix(_4146, (_4172 == 0) ? _160._BBits[_4165].x : ((_4172 == 1) ? _160._BBits[_4165].y : ((_4172 == 2) ? _160._BBits[_4165].z : _160._BBits[_4165].w)), 0.5), _4146, smoothstep(0.0, max(_3476, 0.001000000047497451305389404296875), min(fract(_3510), 1.0 - fract(_3510))));
    highp float _3528 = smoothstep(0.0199999995529651641845703125, 0.0500000007450580596923828125 + (_3476 * 0.0500000007450580596923828125), abs(fract(_3496) - 0.5) - (0.0599999986588954925537109375 * step(0.300000011920928955078125, fract(sin(dot(vec2(_3478, floor(_3496)), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875))));
    highp float _3532 = clamp(1.14999997615814208984375 - (_3476 * 1.60000002384185791015625), 0.0, 1.0);
    highp float _3537 = mix(0.4199999868869781494140625, mix(mix(_3912, (_3938 == 0) ? _160._BBits[_3931].x : ((_3938 == 1) ? _160._BBits[_3931].y : ((_3938 == 2) ? _160._BBits[_3931].z : _160._BBits[_3931].w)), 0.5), _3912, smoothstep(0.0, max(_3476 * 1.2000000476837158203125, 0.001000000047497451305389404296875), min(fract(_3473), 1.0 - fract(_3473)))) * _3528, _3532);
    highp vec3 _6380;
    if (!_2335)
    {
        _6380 = normalize(_6375 + ((vec3(((_4103 - _3986) * _3528) * _3532, 0.0, 0.0) * 0.4000000059604644775390625) * _2217));
    }
    else
    {
        _6380 = _6375;
    }
    highp float _2424 = mix(_3537, 0.449999988079071044921875, smoothstep(90.0, 320.0, _2209));
    highp float _2434 = 0.0199999995529651641845703125 + (0.980000019073486328125 * pow(clamp(1.0 - clamp(dot(_6380, _2204), 0.0, 1.0), 0.0, 1.0), 5.0));
    highp vec3 _2438 = reflect(-_2204, _6380);
    highp float _2441 = abs(_2438.y);
    highp vec3 _6174 = _2438;
    _6174.y = _2441;
    highp vec3 _6486;
    if (_160._BMir.y > 0.5)
    {
        _6486 = texture(SPIRV_Cross_Combined_BMirTexs_BMirTex, clamp((v_4.xy / vec2(v_4.w)) + ((_6380.xz * vec2(0.0900000035762786865234375, 0.12999999523162841796875)) * mix(1.0, 0.3499999940395355224609375, clamp(_2209 * 0.01666666753590106964111328125, 0.0, 1.0))), vec2(0.00200000009499490261077880859375), vec2(0.99800002574920654296875))).xyz;
    }
    else
    {
        highp vec3 _4216 = mix(_160._BSkyHor.xyz, _160._BSkyTop.xyz, vec3(pow(clamp(_2441, 0.0, 1.0), 0.550000011920928955078125)));
        highp vec3 _4228 = mix(_160._BSkyHor.xyz, _160._BSkyBot.xyz, vec3(pow(clamp(-_2441, 0.0, 1.0), 0.449999988079071044921875)));
        bvec3 _4229 = bvec3(_2441 > 0.0);
        highp float _4236 = clamp(dot(_6174, _160._BSunDir.xyz), 0.0, 1.0);
        _6486 = vec3(_4229.x ? _4216.x : _4228.x, _4229.y ? _4216.y : _4228.y, _4229.z ? _4216.z : _4228.z) + (_160._BSunCol.xyz * ((pow(_4236, 6.0) * 0.100000001490116119384765625) + (pow(_4236, 60.0) * 0.3499999940395355224609375)));
    }
    highp float _2495 = clamp(((v_3 / max(0.0500000007450580596923828125, _160._BWave.x)) * 0.3499999940395355224609375) + 0.3499999940395355224609375, 0.0, 1.0);
    highp vec2 _2560 = fwidth(v_2);
    highp vec2 _2561 = abs(_2560);
    highp float _2566 = smoothstep(130.0, 60.0, _2209) * (_2335 ? 0.0 : 1.0);
    highp vec2 _2571 = v_2 + (_6380.xz * 0.3499999940395355224609375);
    highp vec3 _6403;
    highp vec3 _6414;
    if (_2566 > 0.0)
    {
        highp vec3 _6393;
        do
        {
            highp vec2 _4314 = vec2((_2571.x * 0.819999992847442626953125) - (_2571.y * 0.572000026702880859375), (_2571.x * 0.572000026702880859375) + (_2571.y * 0.819999992847442626953125)) * vec2(0.13333334028720855712890625);
            highp float _4317 = floor(_4314.y);
            highp float _4345 = _4314.x + (((_160._BWave.y * ((fract(sin(((_4317 * 1.7000000476837158203125) + 1.0) * 12.98980045318603515625) * 43758.546875) > 0.5) ? 1.0 : (-1.0))) * (0.0500000007450580596923828125 + (0.0900000035762786865234375 * fract(sin(((_4317 * 2.2999999523162841796875) + 3.0) * 12.98980045318603515625) * 43758.546875)))) + (fract(sin((_4317 + 1.0) * 12.98980045318603515625) * 43758.546875) * 7.0));
            highp vec2 _6186 = _4314;
            _6186.x = _4345;
            highp vec2 _4351 = vec2(floor(_4345), _4317);
            highp float _4620 = fract(sin(dot(_4351 + vec2(11.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
            if (_4620 > 0.62000000476837158203125)
            {
                _6393 = vec3(0.0);
                break;
            }
            highp vec2 _4367 = (fract(_6186) - vec2(0.5)) * 7.5;
            highp float _4627 = fract(sin(dot((_4351 * 1.2999999523162841796875) + vec2(5.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
            highp float _4382 = (_4627 * 6.28299999237060546875) + ((_160._BWave.y * (_4620 - 0.310000002384185791015625)) * 0.89999997615814208984375);
            highp float _4384 = cos(_4382);
            highp float _4386 = sin(_4382);
            highp float _4395 = (_4367.x * _4384) - (_4367.y * _4386);
            highp float _4419 = ((_4367.x * _4386) + (_4367.y * _4384)) + (sin(((_4395 * 1.7000000476837158203125) + (_160._BWave.y * 1.60000002384185791015625)) + (_4620 * 40.0)) * 0.1599999964237213134765625);
            highp float _4434 = _4395 + (sin(((_4419 * 2.099999904632568359375) - (_160._BWave.y * 1.2000000476837158203125)) + (_4627 * 30.0)) * 0.119999997317790985107421875);
            highp vec2 _4445 = (vec2(0.36000001430511474609375, 0.17000000178813934326171875 + (0.0599999986588954925537109375 * _4627)) * 7.5) * (0.699999988079071044921875 + (0.4199999868869781494140625 * _4627));
            highp vec2 _4449 = abs(vec2(_4434, _4419)) - _4445;
            highp float _4454 = max(_4449.x, _4449.y);
            highp float _4459 = max(_2561.x, _2561.y);
            highp float _4472 = 56.0 / _4445.x;
            highp float _4477 = (_4434 * _4472) + 47.5;
            highp float _4481 = clamp(_4459 * _4472, 0.0199999995529651641845703125, 1.0);
            highp float _4488 = smoothstep(0.449999988079071044921875, 0.949999988079071044921875, _4481);
            highp float _4490 = clamp(_4477, 0.5, 94.5);
            int _4675 = int(clamp(floor(_4490 - (95.0 * floor(_4490 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _4677 = _4675 / 4;
            int _4684 = _4675 - (_4677 * 4);
            highp float _4701 = (_4684 == 0) ? _160._BBits[_4677].x : ((_4684 == 1) ? _160._BBits[_4677].y : ((_4684 == 2) ? _160._BBits[_4677].z : _160._BBits[_4677].w));
            highp float _4642 = _4490 + ((fract(_4490) > 0.5) ? 1.0 : (-1.0));
            int _4718 = int(clamp(floor(_4642 - (95.0 * floor(_4642 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _4720 = _4718 / 4;
            int _4727 = _4718 - (_4720 * 4);
            highp float _4498 = (clamp(_4477, 0.5, 94.5) * 0.2700000107288360595703125) + (_4620 * 40.0);
            int _4792 = int(clamp(floor(_4498 - (95.0 * floor(_4498 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _4794 = _4792 / 4;
            int _4801 = _4792 - (_4794 * 4);
            highp float _4818 = (_4801 == 0) ? _160._BBits[_4794].x : ((_4801 == 1) ? _160._BBits[_4794].y : ((_4801 == 2) ? _160._BBits[_4794].z : _160._BBits[_4794].w));
            highp float _4759 = _4498 + ((fract(_4498) > 0.5) ? 1.0 : (-1.0));
            int _4835 = int(clamp(floor(_4759 - (95.0 * floor(_4759 * 0.01052631624042987823486328125))), 0.0, 94.0));
            int _4837 = _4835 / 4;
            int _4844 = _4835 - (_4837 * 4);
            highp float _4523 = ((mix(mix(mix(_4701, (_4727 == 0) ? _160._BBits[_4720].x : ((_4727 == 1) ? _160._BBits[_4720].y : ((_4727 == 2) ? _160._BBits[_4720].z : _160._BBits[_4720].w)), 0.5), _4701, smoothstep(0.0, max(_4481, 0.001000000047497451305389404296875), min(fract(_4490), 1.0 - fract(_4490)))), mix(mix(_4818, (_4844 == 0) ? _160._BBits[_4837].x : ((_4844 == 1) ? _160._BBits[_4837].y : ((_4844 == 2) ? _160._BBits[_4837].z : _160._BBits[_4837].w)), 0.5), _4818, smoothstep(0.0, max(clamp((_4459 * _4472) * 0.2700000107288360595703125, 0.0199999995529651641845703125, 1.0), 0.001000000047497451305389404296875), min(fract(_4498), 1.0 - fract(_4498)))), _4488) * (step(0.0, _4477) * step(_4477, 95.0))) * step(_4445.y * (-0.519999980926513671875), _4419)) * step(_4419, _4445.y * 0.839999973773956298828125);
            highp float _4532 = (((_4434 / _4445.x) * 0.5) + 0.4239999949932098388671875) * 15.2671756744384765625;
            highp float _4542 = (_4419 + (_4445.y * 0.920000016689300537109375)) / (_4445.y * 0.319999992847442626953125);
            highp float _4546 = floor(_4532);
            highp float _4563 = (fract(_4532) - 0.1599999964237213134765625) * 1.470588207244873046875;
            highp float _6392;
            do
            {
                if ((((_4563 < 0.0) || (_4563 > 1.0)) || (_4542 < 0.0)) || (_4542 > 1.0))
                {
                    _6392 = 0.0;
                    break;
                }
                int _4902 = int(floor(fract(sin(dot(vec2(_4546, _4620 * 91.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) * 10.0) + 0.5);
                bool _4906 = _4563 < 0.17000000178813934326171875;
                bool _4911 = _4563 > 0.829999983310699462890625;
                bool _4932 = _4542 > 0.5;
                _6392 = ((_4906 && (!_4932)) && ((((_4902 == 0) || (_4902 == 2)) || (_4902 == 6)) || (_4902 == 8))) ? 1.0 : ((((((_4906 && _4932) && (_4902 != 1)) && (_4902 != 2)) && (_4902 != 3)) && (_4902 != 7)) ? 1.0 : (((_4911 && (!_4932)) && (_4902 != 2)) ? 1.0 : ((((_4911 && _4932) && (_4902 != 5)) && (_4902 != 6)) ? 1.0 : (((((abs(_4542 - 0.5) < 0.0527000017464160919189453125) && (_4902 != 0)) && (_4902 != 1)) && (_4902 != 7)) ? 1.0 : (((((_4542 < 0.105400003492832183837890625) && (_4902 != 1)) && (_4902 != 4)) && (_4902 != 7)) ? 1.0 : float(((_4542 > 0.894599974155426025390625) && (_4902 != 1)) && (_4902 != 4)))))));
                break;
            } while(false);
            _6393 = vec3(mix(0.4000000059604644775390625, max(_4523, (((_4546 >= 0.0) && (_4546 < 13.0)) ? _6392 : 0.0) * (1.0 - _4488)), clamp(1.2999999523162841796875 - ((_4459 * _4472) * 0.3240000307559967041015625), 0.0, 1.0)), 1.0 - smoothstep(_4459 * (-0.5), (_4459 * 0.5) + 0.014999999664723873138427734375, _4454), 1.0 - smoothstep(0.0, 0.3400000035762786865234375, abs(_4454 - 0.0500000007450580596923828125)));
            break;
        } while(false);
        highp vec3 _6415;
        if (_6393.y < 0.9900000095367431640625)
        {
            highp vec3 _6402;
            do
            {
                highp vec2 _5087 = vec2((_2571.x * (-0.3400000035762786865234375)) - (_2571.y * 0.939999997615814208984375), (_2571.x * 0.939999997615814208984375) + (_2571.y * (-0.3400000035762786865234375))) * vec2(0.19230769574642181396484375);
                highp float _5090 = floor(_5087.y);
                highp float _5118 = _5087.x + (((_160._BWave.y * ((fract(sin(((_5090 * 1.7000000476837158203125) + 2.0) * 12.98980045318603515625) * 43758.546875) > 0.5) ? 1.0 : (-1.0))) * (0.0500000007450580596923828125 + (0.0900000035762786865234375 * fract(sin(((_5090 * 2.2999999523162841796875) + 6.0) * 12.98980045318603515625) * 43758.546875)))) + (fract(sin((_5090 + 2.0) * 12.98980045318603515625) * 43758.546875) * 7.0));
                highp vec2 _6252 = _5087;
                _6252.x = _5118;
                highp vec2 _5124 = vec2(floor(_5118), _5090);
                highp float _5393 = fract(sin(dot(_5124 + vec2(22.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
                if (_5393 > 0.62000000476837158203125)
                {
                    _6402 = vec3(0.0);
                    break;
                }
                highp vec2 _5140 = (fract(_6252) - vec2(0.5)) * 5.19999980926513671875;
                highp float _5400 = fract(sin(dot((_5124 * 1.2999999523162841796875) + vec2(10.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
                highp float _5155 = (_5400 * 6.28299999237060546875) + ((_160._BWave.y * (_5393 - 0.310000002384185791015625)) * 0.89999997615814208984375);
                highp float _5157 = cos(_5155);
                highp float _5159 = sin(_5155);
                highp float _5168 = (_5140.x * _5157) - (_5140.y * _5159);
                highp float _5192 = ((_5140.x * _5159) + (_5140.y * _5157)) + (sin(((_5168 * 1.7000000476837158203125) + (_160._BWave.y * 1.60000002384185791015625)) + (_5393 * 40.0)) * 0.1599999964237213134765625);
                highp float _5207 = _5168 + (sin(((_5192 * 2.099999904632568359375) - (_160._BWave.y * 1.2000000476837158203125)) + (_5400 * 30.0)) * 0.119999997317790985107421875);
                highp vec2 _5218 = (vec2(0.36000001430511474609375, 0.17000000178813934326171875 + (0.0599999986588954925537109375 * _5400)) * 5.19999980926513671875) * (0.699999988079071044921875 + (0.4199999868869781494140625 * _5400));
                highp vec2 _5222 = abs(vec2(_5207, _5192)) - _5218;
                highp float _5227 = max(_5222.x, _5222.y);
                highp float _5232 = max(_2561.x, _2561.y);
                highp float _5245 = 56.0 / _5218.x;
                highp float _5250 = (_5207 * _5245) + 47.5;
                highp float _5254 = clamp(_5232 * _5245, 0.0199999995529651641845703125, 1.0);
                highp float _5261 = smoothstep(0.449999988079071044921875, 0.949999988079071044921875, _5254);
                highp float _5263 = clamp(_5250, 0.5, 94.5);
                int _5448 = int(clamp(floor(_5263 - (95.0 * floor(_5263 * 0.01052631624042987823486328125))), 0.0, 94.0));
                int _5450 = _5448 / 4;
                int _5457 = _5448 - (_5450 * 4);
                highp float _5474 = (_5457 == 0) ? _160._BBits[_5450].x : ((_5457 == 1) ? _160._BBits[_5450].y : ((_5457 == 2) ? _160._BBits[_5450].z : _160._BBits[_5450].w));
                highp float _5415 = _5263 + ((fract(_5263) > 0.5) ? 1.0 : (-1.0));
                int _5491 = int(clamp(floor(_5415 - (95.0 * floor(_5415 * 0.01052631624042987823486328125))), 0.0, 94.0));
                int _5493 = _5491 / 4;
                int _5500 = _5491 - (_5493 * 4);
                highp float _5271 = (clamp(_5250, 0.5, 94.5) * 0.2700000107288360595703125) + (_5393 * 40.0);
                int _5565 = int(clamp(floor(_5271 - (95.0 * floor(_5271 * 0.01052631624042987823486328125))), 0.0, 94.0));
                int _5567 = _5565 / 4;
                int _5574 = _5565 - (_5567 * 4);
                highp float _5591 = (_5574 == 0) ? _160._BBits[_5567].x : ((_5574 == 1) ? _160._BBits[_5567].y : ((_5574 == 2) ? _160._BBits[_5567].z : _160._BBits[_5567].w));
                highp float _5532 = _5271 + ((fract(_5271) > 0.5) ? 1.0 : (-1.0));
                int _5608 = int(clamp(floor(_5532 - (95.0 * floor(_5532 * 0.01052631624042987823486328125))), 0.0, 94.0));
                int _5610 = _5608 / 4;
                int _5617 = _5608 - (_5610 * 4);
                highp float _5296 = ((mix(mix(mix(_5474, (_5500 == 0) ? _160._BBits[_5493].x : ((_5500 == 1) ? _160._BBits[_5493].y : ((_5500 == 2) ? _160._BBits[_5493].z : _160._BBits[_5493].w)), 0.5), _5474, smoothstep(0.0, max(_5254, 0.001000000047497451305389404296875), min(fract(_5263), 1.0 - fract(_5263)))), mix(mix(_5591, (_5617 == 0) ? _160._BBits[_5610].x : ((_5617 == 1) ? _160._BBits[_5610].y : ((_5617 == 2) ? _160._BBits[_5610].z : _160._BBits[_5610].w)), 0.5), _5591, smoothstep(0.0, max(clamp((_5232 * _5245) * 0.2700000107288360595703125, 0.0199999995529651641845703125, 1.0), 0.001000000047497451305389404296875), min(fract(_5271), 1.0 - fract(_5271)))), _5261) * (step(0.0, _5250) * step(_5250, 95.0))) * step(_5218.y * (-0.519999980926513671875), _5192)) * step(_5192, _5218.y * 0.839999973773956298828125);
                highp float _5305 = (((_5207 / _5218.x) * 0.5) + 0.4239999949932098388671875) * 15.2671756744384765625;
                highp float _5315 = (_5192 + (_5218.y * 0.920000016689300537109375)) / (_5218.y * 0.319999992847442626953125);
                highp float _5319 = floor(_5305);
                highp float _5336 = (fract(_5305) - 0.1599999964237213134765625) * 1.470588207244873046875;
                highp float _6401;
                do
                {
                    if ((((_5336 < 0.0) || (_5336 > 1.0)) || (_5315 < 0.0)) || (_5315 > 1.0))
                    {
                        _6401 = 0.0;
                        break;
                    }
                    int _5675 = int(floor(fract(sin(dot(vec2(_5319, _5393 * 91.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) * 10.0) + 0.5);
                    bool _5679 = _5336 < 0.17000000178813934326171875;
                    bool _5684 = _5336 > 0.829999983310699462890625;
                    bool _5705 = _5315 > 0.5;
                    _6401 = ((_5679 && (!_5705)) && ((((_5675 == 0) || (_5675 == 2)) || (_5675 == 6)) || (_5675 == 8))) ? 1.0 : ((((((_5679 && _5705) && (_5675 != 1)) && (_5675 != 2)) && (_5675 != 3)) && (_5675 != 7)) ? 1.0 : (((_5684 && (!_5705)) && (_5675 != 2)) ? 1.0 : ((((_5684 && _5705) && (_5675 != 5)) && (_5675 != 6)) ? 1.0 : (((((abs(_5315 - 0.5) < 0.0527000017464160919189453125) && (_5675 != 0)) && (_5675 != 1)) && (_5675 != 7)) ? 1.0 : (((((_5315 < 0.105400003492832183837890625) && (_5675 != 1)) && (_5675 != 4)) && (_5675 != 7)) ? 1.0 : float(((_5315 > 0.894599974155426025390625) && (_5675 != 1)) && (_5675 != 4)))))));
                    break;
                } while(false);
                _6402 = vec3(mix(0.4000000059604644775390625, max(_5296, (((_5319 >= 0.0) && (_5319 < 13.0)) ? _6401 : 0.0) * (1.0 - _5261)), clamp(1.2999999523162841796875 - ((_5232 * _5245) * 0.3240000307559967041015625), 0.0, 1.0)), 1.0 - smoothstep(_5232 * (-0.5), (_5232 * 0.5) + 0.014999999664723873138427734375, _5227), 1.0 - smoothstep(0.0, 0.3400000035762786865234375, abs(_5227 - 0.0500000007450580596923828125)));
                break;
            } while(false);
            _6415 = _6402;
        }
        else
        {
            _6415 = vec3(0.0);
        }
        _6414 = _6415;
        _6403 = _6393;
    }
    else
    {
        _6414 = vec3(0.0);
        _6403 = vec3(0.0);
    }
    bvec3 _2594 = bvec3(_6403.y > 0.00999999977648258209228515625);
    highp vec3 _2595 = vec3(_2594.x ? _6403.x : _6414.x, _2594.y ? _6403.y : _6414.y, _2594.z ? _6403.z : _6414.z);
    highp float _2602 = max(_6403.y, _6414.y) * _2566;
    highp vec3 _2636 = mix((mix(((mix(_160._BDeepCol.xyz, (_160._BFogCol.xyz * 0.449999988079071044921875) + (_160._BNeon.xyz * 0.0500000007450580596923828125), vec3(_2495 * 0.85000002384185791015625)) * 0.949999988079071044921875) + (_160._BSkyHor.xyz * 0.4199999868869781494140625)) + (_160._BSunCol.xyz * 0.070000000298023223876953125), _160._BDeepCol.xyz * 0.04500000178813934326171875, vec3(_2424)) + (((_160._BNeon.xyz * ((abs(_4103 - _3986) * _3528) * _3532)) * (0.300000011920928955078125 + (0.449999988079071044921875 / _2216))) * (0.64999997615814208984375 + (0.3499999940395355224609375 * sin((_6378.y * 0.3499999940395355224609375) - (_160._BWave.y * 2.2000000476837158203125)))))) + (((_160._BNeon.xyz * smoothstep(0.98500001430511474609375, 1.0, fract((_6378.y * 0.0199999995529651641845703125) - (_160._BWave.y * 0.054999999701976776123046875)))) * 0.5) * _2217), mix((((_160._BSunCol.xyz * 0.4199999868869781494140625) * clamp((dot(_6380, _160._BSunDir.xyz) * 0.60000002384185791015625) + 0.5, 0.0, 1.0)) + (_160._BSkyHor.xyz * 0.3400000035762786865234375)) + vec3(_6376 * 0.4199999868869781494140625), _160._BDeepCol.xyz * 0.02999999932944774627685546875, vec3(_2595.x)), vec3(_2602 * 0.939999997615814208984375));
    highp float _2641 = mix(_2424, _2595.x, _2602);
    highp vec3 _2721 = normalize(_2204 + _160._BSunDir.xyz);
    highp float _2734 = (pow(clamp(dot(_6380, _2721), 0.0, 1.0), 420.0) * 7.0) + (pow(clamp(dot(_6380, _2721), 0.0, 1.0), 60.0) * 0.3499999940395355224609375);
    highp vec2 _2750 = ((v_2 * 1.7000000476837158203125) + _6380.xz) + vec2(_160._BWave.y * 0.1500000059604644775390625);
    highp vec2 _5806 = floor(_2750);
    highp vec2 _5808 = fract(_2750);
    highp vec2 _5816 = (_5808 * _5808) * (vec2(3.0) - (_5808 * 2.0));
    highp vec2 _2760 = (v_2 * 4.30000019073486328125) - vec2(_160._BWave.y * 0.20000000298023223876953125);
    highp vec2 _5874 = floor(_2760);
    highp vec2 _5876 = fract(_2760);
    highp vec2 _5884 = (_5876 * _5876) * (vec2(3.0) - (_5876 * 2.0));
    highp float _2777 = ((pow(clamp(1.0 - (abs(mix(mix(fract(sin(dot(_5806, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_5806 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _5816.x), mix(fract(sin(dot(_5806 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_5806 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _5816.x), _5816.y) - 0.5) * 2.0), 0.0, 1.0), 3.0) * 0.62000000476837158203125) + (pow(clamp(1.0 - (abs(mix(mix(fract(sin(dot(_5874, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_5874 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _5884.x), mix(fract(sin(dot(_5874 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_5874 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _5884.x), _5884.y) - 0.5) * 2.0), 0.0, 1.0), 3.0) * 0.37999999523162841796875)) * 0.7200000286102294921875;
    highp vec2 _2792 = v_2 - _160._BLine.xy;
    highp float _2815 = clamp((((smoothstep(0.62000000476837158203125, 1.25, v_3 / max(0.0500000007450580596923828125, _160._BWave.x)) * smoothstep(0.20000000298023223876953125, 0.4600000083446502685546875, _2777)) * 0.449999988079071044921875) + ((_160._BLine.z * exp(dot(_2792, _2792) * (-0.3499999940395355224609375))) * smoothstep(0.100000001490116119384765625, 0.4000000059604644775390625, _2777))) + (smoothstep(0.119999997317790985107421875, 0.5, _6533) * smoothstep(0.07999999821186065673828125, 0.3499999940395355224609375, _2777)), 0.0, 1.0);
    highp vec3 _2829 = mix(mix((_2636 + ((((_160._BNeon.xyz * max(_6403.z, _6414.z)) * (1.0 - _2602)) * _2566) * 0.3499999940395355224609375)) + ((((_160._BSunCol.xyz * _160._BFogCol.xyz) * ((pow(clamp(dot(_2204, -normalize(_160._BSunDir.xyz + (_6380 * 0.449999988079071044921875))), 0.0, 1.0), 3.0) * 1.2000000476837158203125) + (pow(clamp((dot(_2204, -_160._BSunDir.xyz) * 0.5) + 0.5, 0.0, 1.0), 3.0) * 0.3499999940395355224609375))) * _2495) * (1.0 - (0.699999988079071044921875 * _2641))), _6486, vec3(clamp((((_2434 * 0.800000011920928955078125) * (1.0 - (0.300000011920928955078125 * _2641))) + 0.02999999932944774627685546875) + (_2641 * 0.039999999105930328369140625), 0.0, 1.0))) + (_160._BSunCol.xyz * _2734), (_160._BSunCol.xyz * 0.550000011920928955078125) + (_160._BSkyHor.xyz * 0.4000000059604644775390625), vec3(_2815 * 0.89999997615814208984375));
    highp vec3 _6553;
    if (_2335)
    {
        _6553 = ((_160._BFogCol.xyz * 1.25) + ((_160._BSunCol.xyz * _3537) * 0.3499999940395355224609375)) + vec3(_2734 * 0.20000000298023223876953125);
    }
    else
    {
        _6553 = _2829;
    }
    highp float _6572 = _2335 ? 0.550000011920928955078125 : clamp(((((0.5 + (_2434 * 0.5)) + _2815) + (_2209 * 0.01200000010430812835693359375)) + (abs(_2641 - 0.449999988079071044921875) * 0.85000002384185791015625)) + _2602, 0.0, 1.0);
    highp vec3 _6556;
    highp float _6557;
    if (_6376 > 0.00999999977648258209228515625)
    {
        highp vec2 _5950 = floor(v_2 * vec2(0.454545438289642333984375));
        highp float _5968 = step(1.0 - (0.12999999523162841796875 * _160._BErr.x), fract(sin(dot(_5950 + vec2(floor(floor(_160._BWave.y * 5.0) * (0.20000000298023223876953125 + (0.800000011920928955078125 * fract(sin(dot(_5950, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)))) * 0.37000000476837158203125), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
        highp vec2 _5974 = floor((v_2 * vec2(0.454545438289642333984375)) * 4.0);
        highp float _2872 = _5968 * _6376;
        _6557 = max(_6572, _2872 * 0.949999988079071044921875);
        _6556 = mix(_6553, vec4(mix(vec3(0.00999999977648258209228515625, 0.0, 0.01600000075995922088623046875), vec3(1.25, 0.0199999995529651641845703125, 0.949999988079071044921875), vec3(fract((_5974.x + _5974.y) * 0.5) * 2.0)), _5968).xyz * (0.699999988079071044921875 + (0.5 * _2434)), vec3(_2872 * smoothstep(150.0, 30.0, _2209)));
    }
    else
    {
        _6557 = _6572;
        _6556 = _6553;
    }
    highp float _6022 = _160._BRest.w * exp(abs(distance(v_0.xz, _160._BRest.xy) - _160._BRest.z) * (-0.550000011920928955078125));
    highp vec3 _2930 = normalize(vec3(-_2204.x, 0.0199999995529651641845703125, -_2204.z));
    highp float _6029 = _2930.y;
    highp vec3 _6042 = mix(_160._BSkyHor.xyz, _160._BSkyTop.xyz, vec3(pow(clamp(_6029, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _6054 = mix(_160._BSkyHor.xyz, _160._BSkyBot.xyz, vec3(pow(clamp(-_6029, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _6055 = bvec3(_6029 > 0.0);
    highp float _6062 = clamp(dot(_2930, _160._BSunDir.xyz), 0.0, 1.0);
    highp vec3 _6075 = vec3(_6055.x ? _6042.x : _6054.x, _6055.y ? _6042.y : _6054.y, _6055.z ? _6042.z : _6054.z) + (_160._BSunCol.xyz * ((pow(_6062, 6.0) * 0.100000001490116119384765625) + (pow(_6062, 60.0) * 0.3499999940395355224609375)));
    bvec3 _2932 = bvec3(_2335);
    highp vec3 _2937 = mix(_6556 + (((_160._BNeon.xyz * 1.60000002384185791015625) + vec3(0.60000002384185791015625)) * _6022), vec3(_2932.x ? _160._BFogCol.xyz.x : _6075.x, _2932.y ? _160._BFogCol.xyz.y : _6075.y, _2932.z ? _160._BFogCol.xyz.z : _6075.z), vec3(clamp(1.0 - exp((-_2209) * _160._BFog.x), 0.0, 1.0)));
    _entryPointOutput = vec4(_2937, clamp(_6557 + _6022, 0.0, 1.0));
}

`,ub:[{name:"_GlobalV",size:912,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_BRip:[768,4],_BLine:[896,4]}},{name:"_GlobalF",size:912,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_BRip:[768,4],_BLine:[896,4]}}],tx:{_BMirTex:"SPIRV_Cross_Combined_BMirTexs_BMirTex"},at:{i_vertex:0}}],Pillar:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
} _41;

in vec4 i_vertex;
in vec3 i_normal;
in vec4 i_color;
in vec2 i_uv;
out vec3 v_0;
out vec3 v_1;
out vec4 v_2;
out vec2 v_3;
out float v_4;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    float _303 = (0.819999992847442626953125 + (0.180000007152557373046875 * sin((_41._BWave.y * (0.25 + (i_color.y * 0.3499999940395355224609375))) + (i_color.y * 40.0)))) + ((_41._BFog.w * 0.25) * sin((_41._BWave.y * 5.0) + (i_color.y * 60.0)));
    vec3 _306 = i_vertex.xyz;
    vec3 _519;
    float _520;
    if (_41._BErr.x > 0.00999999977648258209228515625)
    {
        float _317 = floor((_41._BWave.y * 6.0) + (i_color.y * 9.0));
        vec2 _341 = i_vertex.xz * (1.0 + ((((fract(sin((_317 + (i_color.y * 77.0)) * 12.98980045318603515625) * 43758.546875) - 0.5) * 0.2199999988079071044921875) * _41._BErr.x) * step(0.60000002384185791015625, fract(sin(((_317 * 1.7000000476837158203125) + (i_color.y * 13.0)) * 12.98980045318603515625) * 43758.546875))));
        vec3 _508 = _306;
        _508.x = _341.x;
        _508.z = _341.y;
        _520 = _303 + (((fract(sin(((_317 * 0.310000002384185791015625) + (i_color.y * 50.0)) * 12.98980045318603515625) * 43758.546875) - 0.5) * 0.89999997615814208984375) * _41._BErr.x);
        _519 = _508;
    }
    else
    {
        _520 = _303;
        _519 = _306;
    }
    vec4 _379 = vec4(_519.x, (_519.y < 0.0) ? _519.y : (_519.y * _520), _519.z, 1.0) * spvWorkaroundRowMajor(_41.unity_ObjectToWorld);
    gl_Position = vec4(_379.xyz, 1.0) * spvWorkaroundRowMajor(_41.UNITY_MATRIX_VP);
    v_0 = _379.xyz;
    v_1 = i_normal;
    v_2 = i_color;
    v_3 = i_uv;
    v_4 = i_vertex.y / max(1.0, i_color.z * 60.0);
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
} _114;

in highp vec3 v_0;
in highp vec3 v_1;
in highp vec4 v_2;
in highp vec2 v_3;
in highp float v_4;
layout(location = 0) out highp vec4 _entryPointOutput;
highp float gNeutral;

void main()
{
    gNeutral = 0.0;
    highp vec3 _1197 = normalize(_114._WorldSpaceCameraPos - v_0);
    highp vec3 _1200 = normalize(v_1);
    highp float _1205 = step(0.5, v_2.x);
    bvec3 _1208 = bvec3(_1205 > 0.5);
    if (_114._BMir.x > 0.5)
    {
        if ((v_0.y - _114._BWave.z) < 0.0)
        {
            discard;
        }
    }
    highp float _1237 = v_0.y * 0.550000011920928955078125;
    highp vec2 _1238 = vec2(dot(v_0.xz, vec2(_1200.z, -_1200.x)) * 0.550000011920928955078125, _1237);
    highp vec2 _1240 = fract(_1238);
    highp float _1265 = clamp(1.39999997615814208984375 - (fwidth(_1237) * 3.0), 0.0, 1.0) * step(0.0199999995529651641845703125, 1.0 - abs(_1200.y));
    highp float _1485 = fract(sin(dot(floor(_1238) + vec2(v_2.y * 31.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875);
    highp float _1319 = (0.4000000059604644775390625 + (0.4000000059604644775390625 * clamp(v_4 * 1.60000002384185791015625, 0.0, 1.0))) * ((_1205 > 0.5) ? 0.3499999940395355224609375 : 0.89999997615814208984375);
    highp vec3 _1708 = mix(_114._BSunCol.xyz, vec3(max(dot(_114._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp vec3 _1724 = mix(_114._BSkyTop.xyz, vec3(max(dot(_114._BSkyTop.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.3400000035762786865234375 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp float _1546 = max(0.04500000178813934326171875, 1.0 - ((_1205 > 0.5) ? 0.86000001430511474609375 : 0.60000002384185791015625));
    highp float _1549 = _1546 * _1546;
    highp vec3 _1556 = normalize(_114._BSunDir.xyz + _1197);
    highp float _1559 = dot(_1200, _114._BSunDir.xyz);
    highp float _1561 = clamp(_1559, 0.0, 1.0);
    highp float _1565 = clamp(dot(_1200, _1197), 0.0199999995529651641845703125, 1.0);
    highp float _1569 = clamp(dot(_1200, _1556), 0.0, 1.0);
    highp vec3 _1618 = ((((vec3(_1208.x ? vec3(0.01200000010430812835693359375, 0.01400000043213367462158203125, 0.02199999988079071044921875).x : vec3(0.800000011920928955078125, 0.839999973773956298828125, 0.89999997615814208984375).x, _1208.y ? vec3(0.01200000010430812835693359375, 0.01400000043213367462158203125, 0.02199999988079071044921875).y : vec3(0.800000011920928955078125, 0.839999973773956298828125, 0.89999997615814208984375).y, _1208.z ? vec3(0.01200000010430812835693359375, 0.01400000043213367462158203125, 0.02199999988079071044921875).z : vec3(0.800000011920928955078125, 0.839999973773956298828125, 0.89999997615814208984375).z) * mix(1.0, 0.449999988079071044921875 + (0.550000011920928955078125 * smoothstep(0.0199999995529651641845703125, 0.070000000298023223876953125, min(min(_1240.x, 1.0 - _1240.x), min(_1240.y, 1.0 - _1240.y)))), _1265)) * (0.819999992847442626953125 + (0.300000011920928955078125 * _1485))) * 1.0) * (((_1708 * clamp((_1559 * 0.75) + 0.25, 0.0, 1.0)) * 0.949999988079071044921875) + mix(mix(_114._BSkyBot.xyz, vec3(max(dot(_114._BSkyBot.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.12999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 1.35000002384185791015625, (_1724 * 0.550000011920928955078125) + (mix(_114._BSkyHor.xyz, vec3(max(dot(_114._BSkyHor.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.87999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 0.75), vec3((_1200.y * 0.5) + 0.5)))) * _1319;
    highp float _1763 = _1549 * _1549;
    highp float _1770 = ((_1569 * _1569) * (_1763 - 1.0)) + 1.0;
    highp float _1782 = _1549 * 0.5;
    highp vec3 _1641 = reflect(-_1197, _1200);
    highp float _1876 = _1641.y;
    highp vec3 _1889 = mix(_114._BSkyHor.xyz, _114._BSkyTop.xyz, vec3(pow(clamp(_1876, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _1901 = mix(_114._BSkyHor.xyz, _114._BSkyBot.xyz, vec3(pow(clamp(-_1876, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _1902 = bvec3(_1876 > 0.0);
    highp float _1909 = clamp(dot(_1641, _114._BSunDir.xyz), 0.0, 1.0);
    highp float _1814 = 0.039999999105930328369140625 + (_1546 * 0.89999997615814208984375);
    highp float _1820 = atan(_1641.x, _1641.z) * 7.0;
    highp float _1836 = fract(_1820);
    highp float _1842 = 0.2199999988079071044921875 + (0.5 * fract(sin(floor(_1820) * 12.98980045318603515625) * 43758.546875));
    highp vec3 _1869 = (vec3(_1902.x ? _1889.x : _1901.x, _1902.y ? _1889.y : _1901.y, _1902.z ? _1889.z : _1901.z) + (_114._BSunCol.xyz * ((pow(_1909, 6.0) * 0.100000001490116119384765625) + (pow(_1909, 60.0) * 0.3499999940395355224609375)))) + (((_114._BSkyTop.xyz * 0.800000011920928955078125) + vec3(1.14999997615814208984375)) * (((smoothstep(0.100000001490116119384765625 - (_1814 * 0.3499999940395355224609375), 0.2800000011920928955078125, _1641.y) * (1.0 - smoothstep(0.62000000476837158203125, 0.800000011920928955078125 + (_1814 * 0.3499999940395355224609375), _1641.y))) * (smoothstep(0.0, _1814, _1836) * (1.0 - smoothstep(_1842, _1842 + _1814, _1836)))) * (1.0 - (_1546 * 0.75))));
    highp vec4 _1958 = (vec4(-1.0, -0.0274999998509883880615234375, -0.572000026702880859375, 0.02199999988079071044921875) * _1546) + vec4(1.0, 0.0425000004470348358154296875, 1.03999996185302734375, -0.039999999105930328369140625);
    highp vec2 _1978 = (vec2(-1.03999996185302734375, 1.03999996185302734375) * ((min(_1958.x * _1958.x, exp2((-9.27999973297119140625) * _1565)) * _1958.x) + _1958.y)) + _1958.zw;
    highp vec3 _1352 = (((_1618 + ((((_1708 * _1561) * min((_1763 / max(9.9999997473787516355514526367188e-06, (3.141590118408203125 * _1770) * _1770)) * (0.25 / max(9.9999997473787516355514526367188e-05, ((max(_1561, 0.0500000007450580596923828125) * (1.0 - _1782)) + _1782) * ((_1565 * (1.0 - _1782)) + _1782))), 24.0)) * (vec3(0.039999999105930328369140625) + (vec3(0.959999978542327880859375) * pow(clamp(1.0 - clamp(dot(_1197, _1556), 0.0, 1.0), 0.0, 1.0), 5.0)))) * 0.89999997615814208984375)) + ((mix(_1869, vec3(max(dot(_1869, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.0)), vec3(gNeutral)) * ((vec3(0.039999999105930328369140625) * _1978.x) + vec3(_1978.y))) * mix(0.3499999940395355224609375, 1.0, _1319))) + ((((_1724 * 0.550000011920928955078125) + (_114._BNeon.xyz * 0.180000007152557373046875)) * pow(clamp(1.0 - _1565, 0.0, 1.0), 3.5)) * _1319)) + (((_114._BNeon.xyz * smoothstep(0.04500000178813934326171875, 0.0, min(v_3.y, 1.0 - v_3.y))) * (0.3499999940395355224609375 + (0.3499999940395355224609375 * sin((_114._BWave.y * 1.5) + (v_2.y * 30.0))))) * (1.0 + (_114._BFog.w * 1.5)));
    highp vec3 _1413 = ((_1352 + (((mix(_114._BNeon.xyz, _114._BSunCol.xyz, vec3(0.449999988079071044921875)) * (((((step(0.86000001430511474609375, _1485) * step(0.180000007152557373046875, _1240.x)) * step(_1240.x, 0.819999992847442626953125)) * step(0.300000011920928955078125, _1240.y)) * step(_1240.y, 0.62000000476837158203125)) * _1265)) * (0.550000011920928955078125 + (0.449999988079071044921875 * sin((_114._BWave.y * (0.60000002384185791015625 + (_1485 * 3.0))) + (_1485 * 60.0))))) * 1.25)) + ((((_114._BNeon.xyz * smoothstep(0.939999997615814208984375, 1.0, fract(((v_0.y * 0.04500000178813934326171875) - (_114._BWave.y * 0.2199999988079071044921875)) + (v_2.y * 7.0)))) * step(0.550000011920928955078125, v_2.y)) * 1.7999999523162841796875) * _1205)) + ((_114._BNeon.xyz * smoothstep(0.964999973773956298828125, 1.0, v_4)) * 0.800000011920928955078125);
    highp float _2242;
    if (_114._BRest.w > 0.5)
    {
        _2242 = _114._BErr.x * smoothstep(_114._BRest.z - 3.0, _114._BRest.z + 1.0, distance(v_0.xz, _114._BRest.xy));
    }
    else
    {
        _2242 = _114._BErr.x;
    }
    highp vec3 _2244;
    if (_2242 > 0.00999999977648258209228515625)
    {
        highp vec2 _1432 = vec2(dot(v_0.xz, vec2(_1200.z, -_1200.x)), v_0.y);
        highp vec2 _2030 = floor(_1432 * vec2(0.25));
        highp float _2048 = step(1.0 - (0.1599999964237213134765625 * _114._BErr.x), fract(sin(dot(_2030 + vec2(floor(floor(_114._BWave.y * 5.0) * (0.20000000298023223876953125 + (0.800000011920928955078125 * fract(sin(dot(_2030, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)))) * 0.37000000476837158203125), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
        highp vec2 _2054 = floor((_1432 * vec2(0.25)) * 4.0);
        _2244 = mix(_1413, vec4(mix(vec3(0.00999999977648258209228515625, 0.0, 0.01600000075995922088623046875), vec3(1.25, 0.0199999995529651641845703125, 0.949999988079071044921875), vec3(fract((_2054.x + _2054.y) * 0.5) * 2.0)), _2048).xyz, vec3(_2048 * _2242));
    }
    else
    {
        _2244 = _1413;
    }
    highp vec3 _1452 = _2244 + (_114._BNeon.xyz * (_114._BRest.w * exp(abs(distance(v_0.xz, _114._BRest.xy) - _114._BRest.z) * (-0.550000011920928955078125))));
    highp vec3 _1469 = mix(_1452, (_1452 * 0.449999988079071044921875) + (_114._BFogCol.xyz * 0.119999997317790985107421875), vec3(smoothstep(2.400000095367431640625, 0.0, v_0.y - _114._BWave.z)));
    highp vec3 _2245;
    if (_114._BWave.w < 0.5)
    {
        _2245 = mix(_1469, _114._BDeepCol.xyz, vec3(1.0 - exp((-max(0.0, _114._BWave.z - v_0.y)) * _114._BFog.y)));
    }
    else
    {
        _2245 = _1469;
    }
    _entryPointOutput = vec4(mix(_2245, _114._BFogCol.xyz, vec3(clamp(1.0 - exp((-distance(_114._WorldSpaceCameraPos, v_0)) * _114._BFog.x), 0.0, 1.0))), 1.0);
}

`,ub:[{name:"_GlobalV",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}},{name:"_GlobalF",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}}],tx:{},at:{i_vertex:0,i_normal:1,i_color:2,i_uv:3}}],Particle:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
} _39;

in vec4 i_vertex;
in vec4 i_color;
in vec4 i_uv;
out vec4 v_0;
out vec4 v_1;
out vec3 v_2;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    vec4 _109 = vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_39.unity_ObjectToWorld);
    gl_Position = vec4(_109.xyz, 1.0) * spvWorkaroundRowMajor(_39.UNITY_MATRIX_VP);
    v_0 = i_color;
    v_1 = i_uv;
    v_2 = _109.xyz;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
} _149;

in highp vec4 v_0;
in highp vec4 v_1;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec2 _428 = v_1.xy * 2.0;
    highp vec2 _430 = _428 - vec2(1.0);
    highp float _432 = length(_430);
    highp float _838;
    highp vec3 _844;
    highp float _850;
    if (v_1.z < 0.5)
    {
        highp float _454 = pow(1.0 - sqrt(clamp(1.0 - (_432 * _432), 0.0, 1.0)), 2.0);
        _850 = 0.0;
        _844 = ((mix((_149._BSkyHor.xyz * 0.699999988079071044921875) + (_149._BFogCol.xyz * 0.300000011920928955078125), _149._BSkyTop.xyz + vec3(0.1500000059604644775390625), vec3(clamp((_430.y * 0.5) + 0.5, 0.0, 1.0))) * (0.699999988079071044921875 + (0.800000011920928955078125 * _454))) + ((_149._BSunCol.xyz * smoothstep(0.2599999904632568359375, 0.0, length(_428 - vec2(0.680000007152557373046875, 1.39999997615814208984375)))) * 3.0)) + ((_149._BSunCol.xyz * smoothstep(0.550000011920928955078125, 0.0, length(_428 - vec2(1.2999999523162841796875, 0.58000004291534423828125)))) * 0.5);
        _838 = clamp((smoothstep(1.0, 0.819999992847442626953125, _432) * (0.300000011920928955078125 + (0.699999988079071044921875 * _454))) + smoothstep(0.2599999904632568359375, 0.0, length(_428 - vec2(0.680000007152557373046875, 1.39999997615814208984375))), 0.0, 1.0);
    }
    else
    {
        highp float _839;
        highp vec3 _845;
        highp float _851;
        if (v_1.z < 1.5)
        {
            _851 = 1.0;
            _845 = v_0.xyz * 1.7999999523162841796875;
            _839 = pow(clamp(1.0 - _432, 0.0, 1.0), 2.0);
        }
        else
        {
            highp float _840;
            highp vec3 _846;
            highp float _852;
            if (v_1.z < 2.5)
            {
                _852 = 0.0;
                _846 = v_0.xyz;
                _840 = (((smoothstep(1.0, 0.89999997615814208984375, _432) * smoothstep(0.62000000476837158203125, 0.949999988079071044921875, _432)) * 0.89999997615814208984375) + (smoothstep(0.23999999463558197021484375, 0.0, length(_428 - vec2(0.62000000476837158203125, 1.41999995708465576171875))) * 0.800000011920928955078125)) + (0.0599999986588954925537109375 * step(_432, 1.0));
            }
            else
            {
                highp float _841;
                highp vec3 _847;
                highp float _853;
                if (v_1.z < 3.5)
                {
                    _853 = 0.0;
                    _847 = v_0.xyz;
                    _841 = step(abs(_430.x), 0.939999997615814208984375) * step(abs(_430.y), 0.939999997615814208984375);
                }
                else
                {
                    highp float _842;
                    highp vec3 _848;
                    highp float _854;
                    if (v_1.z < 4.5)
                    {
                        highp vec2 _566 = (_430 * 2.400000095367431640625) + vec2(v_1.w * 40.0);
                        highp vec2 _664 = floor(_566);
                        highp vec2 _666 = fract(_566);
                        highp vec2 _674 = (_666 * _666) * (vec2(3.0) - (_666 * 2.0));
                        highp vec2 _575 = (_430 * 5.0) + vec2(v_1.w * 90.0);
                        highp vec2 _732 = floor(_575);
                        highp vec2 _734 = fract(_575);
                        highp vec2 _742 = (_734 * _734) * (vec2(3.0) - (_734 * 2.0));
                        _854 = 0.0;
                        _848 = v_0.xyz;
                        _842 = smoothstep(1.0, 0.1500000059604644775390625, _432 + (((mix(mix(fract(sin(dot(_664, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_664 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _674.x), mix(fract(sin(dot(_664 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_664 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _674.x), _674.y) * 0.60000002384185791015625) + (mix(mix(fract(sin(dot(_732, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_732 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _742.x), mix(fract(sin(dot(_732 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_732 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _742.x), _742.y) * 0.4000000059604644775390625)) * 0.550000011920928955078125)) * 0.75;
                    }
                    else
                    {
                        bool _587 = v_1.z < 5.5;
                        highp float _843;
                        highp vec3 _849;
                        if (_587)
                        {
                            _849 = v_0.xyz * 1.5;
                            _843 = smoothstep(1.0, 0.939999997615814208984375, _432) * smoothstep(0.699999988079071044921875, 0.87999999523162841796875, _432);
                        }
                        else
                        {
                            _849 = v_0.xyz * 2.2000000476837158203125;
                            _843 = clamp((pow(clamp(1.0 - abs(_430.x), 0.0, 1.0), 8.0) * pow(clamp(1.0 - abs(_430.y), 0.0, 1.0), 0.699999988079071044921875)) + (pow(clamp(1.0 - abs(_430.y), 0.0, 1.0), 8.0) * pow(clamp(1.0 - abs(_430.x), 0.0, 1.0), 0.699999988079071044921875)), 0.0, 1.0);
                        }
                        _854 = _587 ? 0.5 : 1.0;
                        _848 = _849;
                        _842 = _843;
                    }
                    _853 = _854;
                    _847 = _848;
                    _841 = _842;
                }
                _852 = _853;
                _846 = _847;
                _840 = _841;
            }
            _851 = _852;
            _845 = _846;
            _839 = _840;
        }
        _850 = _851;
        _844 = _845;
        _838 = _839;
    }
    highp float _637 = _838 * v_0.w;
    if ((_637 - 0.0040000001899898052215576171875) < 0.0)
    {
        discard;
    }
    _entryPointOutput = vec4(_844 * _637, _637 * (1.0 - _850));
}

`,ub:[{name:"_GlobalV",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}},{name:"_GlobalF",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}}],tx:{},at:{i_vertex:0,i_color:2,i_uv:3}}],Line:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _Color;
} _37;

in vec4 i_vertex;
in vec4 i_color;
in vec2 i_uv;
out vec4 v_0;
out vec2 v_1;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_color;
    v_1 = i_uv;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _Color;
} _40;

in highp vec4 v_0;
in highp vec2 v_1;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    _entryPointOutput = vec4(_40._Color.xyz * v_0.xyz, ((smoothstep(0.0, 0.3499999940395355224609375, v_1.y) * smoothstep(1.0, 0.64999997615814208984375, v_1.y)) * _40._Color.w) * v_0.w);
}

`,ub:[{name:"_GlobalV",size:784,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_Color:[768,4]}},{name:"_GlobalF",size:784,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_Color:[768,4]}}],tx:{},at:{i_vertex:0,i_color:2,i_uv:3}}],Stream:[{vs:`#version 300 es

const vec4 _122[4] = vec4[](vec4(0.939999997615814208984375, 0.3400000035762786865234375, 0.085000000894069671630859375, 0.949999988079071044921875), vec4(-0.550000011920928955078125, 0.829999983310699462890625, 0.14000000059604644775390625, 0.550000011920928955078125), vec4(0.20000000298023223876953125, -0.980000019073486328125, 0.2599999904632568359375, 0.2599999904632568359375), vec4(-0.87999999523162841796875, -0.4699999988079071044921875, 0.430000007152557373046875, 0.14000000059604644775390625));

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
} _71;

in vec4 i_vertex;
in vec4 i_color;
in vec4 i_uv;
out vec3 v_0;
out vec3 v_1;
out vec4 v_2;
out vec3 v_3;
out vec2 v_4;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    float _1057 = (i_color.z * 6.283199787139892578125) + (sin((_71._BWave.y * 0.070000000298023223876953125) + (i_color.z * 20.0)) * 0.5);
    float _1059 = sin(_1057);
    float _1061 = cos(_1057);
    vec2 _1062 = vec2(_1059, _1061);
    vec2 _1104 = (fract((((i_uv.xy + ((_1062 * _71._BWave.y) * (0.89999997615814208984375 + (1.7000000476837158203125 * fract(i_color.z * 3.099999904632568359375))))) + (vec2(sin((_71._BWave.y * 0.10999999940395355224609375) + (i_color.z * 31.0)), cos((_71._BWave.y * 0.0900000035762786865234375) + (i_color.z * 17.0))) * 6.0)) * vec2(0.006666666828095912933349609375)) + vec2(0.5)) * 150.0) - vec2(75.0);
    float _1106 = _1104.y;
    vec2 _2385 = _1104;
    _2385.y = _1106 + 42.0;
    float _1138 = ((i_vertex.z - 0.5) * (9.0 + (13.0 * fract(i_color.z * 7.30000019073486328125)))) + (((((i_color.y - 0.5) * 5.0) + ((sin((_71._BWave.y * (0.5 + (i_color.y * 1.10000002384185791015625))) + (i_color.y * 40.0)) * 2.2000000476837158203125) * (1.0 + _71._BFog.w))) * i_uv.z) * 1.7000000476837158203125);
    vec2 _1175 = (_2385 + (_1062 * _1138)) + (vec2(_1061, -_1059) * ((i_vertex.x * i_uv.z) + ((sin(((_1138 * 0.23000000417232513427734375) + (_71._BWave.y * 0.89999997615814208984375)) + (i_color.z * 9.0)) * 1.60000002384185791015625) + (sin((((_1138 * 0.5099999904632568359375) - (_71._BWave.y * 1.2999999523162841796875)) + (i_color.z * 4.0)) + (i_vertex.x * 0.0500000007450580596923828125)) * 0.550000011920928955078125))));
    vec3 _2494;
    _2494 = vec3(0.0);
    for (int _2493 = 0; _2493 < 4; )
    {
        float _1311 = _122[_2493].w * _71._BWave.x;
        float _1324 = (_122[_2493].z * dot(_122[_2493].xy, _1175)) - ((sqrt(9.80000019073486328125 * _122[_2493].z) * _71._BWave.y) * 0.800000011920928955078125);
        float _1328 = cos(_1324);
        _2494 += vec3(((_122[_2493].x * 0.550000011920928955078125) * _1311) * _1328, _1311 * sin(_1324), ((_122[_2493].y * 0.550000011920928955078125) * _1311) * _1328);
        _2493++;
        continue;
    }
    float _1190 = sin((((_1138 * 0.2700000107288360595703125) - (_71._BWave.y * 1.0499999523162841796875)) + (i_color.z * 12.0)) + (i_vertex.x * 0.0350000001490116119384765625));
    vec3 _1271 = vec3(_1175.x + _2494.x, (_71._BWave.z + _2494.y) + (mix(-0.89999997615814208984375, ((-0.300000011920928955078125) + (((max(0.0, _1190) * max(0.0, _1190)) * (1.10000002384185791015625 + (1.60000002384185791015625 * fract(i_color.z * 5.69999980926513671875)))) * (1.0 + (0.800000011920928955078125 * _71._BFog.w)))) + (i_color.y * 0.1599999964237213134765625), (smoothstep(4.0, 15.0, length(_1175 - vec2(0.0, 1.0))) * smoothstep(5.0, 17.0, length(_1175 - _71._WorldSpaceCameraPos.xz))) * smoothstep(2.0, 7.0, abs(_1175.x) + (max(0.0, _1175.y - 34.0) * 0.4000000059604644775390625))) - (max(0.0, max(abs(_1104.x) - 60.0, abs(_1106) - 60.0)) * 0.3499999940395355224609375)), _1175.y + _2494.z);
    float _1478 = (i_color.z * 6.283199787139892578125) + (sin((_71._BWave.y * 0.070000000298023223876953125) + (i_color.z * 20.0)) * 0.5);
    float _1480 = sin(_1478);
    float _1482 = cos(_1478);
    vec2 _1483 = vec2(_1480, _1482);
    vec2 _1525 = (fract((((i_uv.xy + ((_1483 * _71._BWave.y) * (0.89999997615814208984375 + (1.7000000476837158203125 * fract(i_color.z * 3.099999904632568359375))))) + (vec2(sin((_71._BWave.y * 0.10999999940395355224609375) + (i_color.z * 31.0)), cos((_71._BWave.y * 0.0900000035762786865234375) + (i_color.z * 17.0))) * 6.0)) * vec2(0.006666666828095912933349609375)) + vec2(0.5)) * 150.0) - vec2(75.0);
    float _1527 = _1525.y;
    vec2 _2417 = _1525;
    _2417.y = _1527 + 42.0;
    float _1559 = ((i_vertex.z + (-0.4799999892711639404296875)) * (9.0 + (13.0 * fract(i_color.z * 7.30000019073486328125)))) + (((((i_color.y - 0.5) * 5.0) + ((sin((_71._BWave.y * (0.5 + (i_color.y * 1.10000002384185791015625))) + (i_color.y * 40.0)) * 2.2000000476837158203125) * (1.0 + _71._BFog.w))) * i_uv.z) * 1.7000000476837158203125);
    vec2 _1596 = (_2417 + (_1483 * _1559)) + (vec2(_1482, -_1480) * ((i_vertex.x * i_uv.z) + ((sin(((_1559 * 0.23000000417232513427734375) + (_71._BWave.y * 0.89999997615814208984375)) + (i_color.z * 9.0)) * 1.60000002384185791015625) + (sin((((_1559 * 0.5099999904632568359375) - (_71._BWave.y * 1.2999999523162841796875)) + (i_color.z * 4.0)) + (i_vertex.x * 0.0500000007450580596923828125)) * 0.550000011920928955078125))));
    vec3 _2496;
    _2496 = vec3(0.0);
    for (int _2495 = 0; _2495 < 4; )
    {
        float _1732 = _122[_2495].w * _71._BWave.x;
        float _1745 = (_122[_2495].z * dot(_122[_2495].xy, _1596)) - ((sqrt(9.80000019073486328125 * _122[_2495].z) * _71._BWave.y) * 0.800000011920928955078125);
        float _1749 = cos(_1745);
        _2496 += vec3(((_122[_2495].x * 0.550000011920928955078125) * _1732) * _1749, _1732 * sin(_1745), ((_122[_2495].y * 0.550000011920928955078125) * _1732) * _1749);
        _2495++;
        continue;
    }
    float _1611 = sin((((_1559 * 0.2700000107288360595703125) - (_71._BWave.y * 1.0499999523162841796875)) + (i_color.z * 12.0)) + (i_vertex.x * 0.0350000001490116119384765625));
    float _882 = i_vertex.x + 0.300000011920928955078125;
    float _1899 = (i_color.z * 6.283199787139892578125) + (sin((_71._BWave.y * 0.070000000298023223876953125) + (i_color.z * 20.0)) * 0.5);
    float _1901 = sin(_1899);
    float _1903 = cos(_1899);
    vec2 _1904 = vec2(_1901, _1903);
    vec2 _1946 = (fract((((i_uv.xy + ((_1904 * _71._BWave.y) * (0.89999997615814208984375 + (1.7000000476837158203125 * fract(i_color.z * 3.099999904632568359375))))) + (vec2(sin((_71._BWave.y * 0.10999999940395355224609375) + (i_color.z * 31.0)), cos((_71._BWave.y * 0.0900000035762786865234375) + (i_color.z * 17.0))) * 6.0)) * vec2(0.006666666828095912933349609375)) + vec2(0.5)) * 150.0) - vec2(75.0);
    float _1948 = _1946.y;
    vec2 _2449 = _1946;
    _2449.y = _1948 + 42.0;
    float _1980 = ((i_vertex.z - 0.5) * (9.0 + (13.0 * fract(i_color.z * 7.30000019073486328125)))) + (((((i_color.y - 0.5) * 5.0) + ((sin((_71._BWave.y * (0.5 + (i_color.y * 1.10000002384185791015625))) + (i_color.y * 40.0)) * 2.2000000476837158203125) * (1.0 + _71._BFog.w))) * i_uv.z) * 1.7000000476837158203125);
    vec2 _2017 = (_2449 + (_1904 * _1980)) + (vec2(_1903, -_1901) * ((_882 * i_uv.z) + ((sin(((_1980 * 0.23000000417232513427734375) + (_71._BWave.y * 0.89999997615814208984375)) + (i_color.z * 9.0)) * 1.60000002384185791015625) + (sin((((_1980 * 0.5099999904632568359375) - (_71._BWave.y * 1.2999999523162841796875)) + (i_color.z * 4.0)) + (_882 * 0.0500000007450580596923828125)) * 0.550000011920928955078125))));
    vec3 _2498;
    _2498 = vec3(0.0);
    for (int _2497 = 0; _2497 < 4; )
    {
        float _2153 = _122[_2497].w * _71._BWave.x;
        float _2166 = (_122[_2497].z * dot(_122[_2497].xy, _2017)) - ((sqrt(9.80000019073486328125 * _122[_2497].z) * _71._BWave.y) * 0.800000011920928955078125);
        float _2170 = cos(_2166);
        _2498 += vec3(((_122[_2497].x * 0.550000011920928955078125) * _2153) * _2170, _2153 * sin(_2166), ((_122[_2497].y * 0.550000011920928955078125) * _2153) * _2170);
        _2497++;
        continue;
    }
    float _2032 = sin((((_1980 * 0.2700000107288360595703125) - (_71._BWave.y * 1.0499999523162841796875)) + (i_color.z * 12.0)) + (_882 * 0.0350000001490116119384765625));
    vec3 _893 = normalize(vec3(_1596.x + _2496.x, (_71._BWave.z + _2496.y) + (mix(-0.89999997615814208984375, ((-0.300000011920928955078125) + (((max(0.0, _1611) * max(0.0, _1611)) * (1.10000002384185791015625 + (1.60000002384185791015625 * fract(i_color.z * 5.69999980926513671875)))) * (1.0 + (0.800000011920928955078125 * _71._BFog.w)))) + (i_color.y * 0.1599999964237213134765625), (smoothstep(4.0, 15.0, length(_1596 - vec2(0.0, 1.0))) * smoothstep(5.0, 17.0, length(_1596 - _71._WorldSpaceCameraPos.xz))) * smoothstep(2.0, 7.0, abs(_1596.x) + (max(0.0, _1596.y - 34.0) * 0.4000000059604644775390625))) - (max(0.0, max(abs(_1525.x) - 60.0, abs(_1527) - 60.0)) * 0.3499999940395355224609375)), _1596.y + _2496.z) - _1271);
    vec3 _897 = normalize(vec3(_2017.x + _2498.x, (_71._BWave.z + _2498.y) + (mix(-0.89999997615814208984375, ((-0.300000011920928955078125) + (((max(0.0, _2032) * max(0.0, _2032)) * (1.10000002384185791015625 + (1.60000002384185791015625 * fract(i_color.z * 5.69999980926513671875)))) * (1.0 + (0.800000011920928955078125 * _71._BFog.w)))) + (i_color.y * 0.1599999964237213134765625), (smoothstep(4.0, 15.0, length(_2017 - vec2(0.0, 1.0))) * smoothstep(5.0, 17.0, length(_2017 - _71._WorldSpaceCameraPos.xz))) * smoothstep(2.0, 7.0, abs(_2017.x) + (max(0.0, _2017.y - 34.0) * 0.4000000059604644775390625))) - (max(0.0, max(abs(_1946.x) - 60.0, abs(_1948) - 60.0)) * 0.3499999940395355224609375)), _2017.y + _2498.z) - _1271);
    vec3 _901 = normalize(cross(_893, _897));
    vec3 _2503;
    if (_901.y < 0.0)
    {
        _2503 = -_901;
    }
    else
    {
        _2503 = _901;
    }
    vec3 _2504;
    if (_71._BErr.x > 0.00999999977648258209228515625)
    {
        float _916 = floor(_71._BWave.y * 7.0);
        _2504 = _1271 + ((((vec3(fract(sin((_916 + (i_color.y * 9.0)) * 12.98980045318603515625) * 43758.546875), fract(sin((_916 + (i_color.y * 23.0)) * 12.98980045318603515625) * 43758.546875) + 0.300000011920928955078125, fract(sin((_916 + (i_color.y * 41.0)) * 12.98980045318603515625) * 43758.546875)) - vec3(0.5)) * 1.5) * _71._BErr.x) * step(0.7799999713897705078125, fract(sin(dot(vec2(floor(i_vertex.z * 7.0) + (i_color.y * 60.0), _916), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)));
    }
    else
    {
        _2504 = _1271;
    }
    vec3 _2505;
    vec3 _2506;
    if (i_vertex.y < 0.5)
    {
        _2506 = normalize((_897 * i_uv.w) + (_2503 * 0.1500000059604644775390625));
        _2505 = _2504 - (_2503 * (0.1599999964237213134765625 + (i_uv.z * 0.550000011920928955078125)));
    }
    else
    {
        _2506 = normalize(_2503 + ((_897 * i_uv.w) * 0.449999988079071044921875));
        _2505 = _2504;
    }
    gl_Position = vec4(_2505, 1.0) * spvWorkaroundRowMajor(_71.UNITY_MATRIX_VP);
    v_0 = _2505;
    v_1 = _2506;
    v_2 = i_color;
    v_3 = vec3(i_uv.w, i_vertex.zy);
    v_4 = vec2(i_vertex.zx);
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

const vec4 _1220[4] = vec4[](vec4(0.939999997615814208984375, 0.3400000035762786865234375, 0.085000000894069671630859375, 0.949999988079071044921875), vec4(-0.550000011920928955078125, 0.829999983310699462890625, 0.14000000059604644775390625, 0.550000011920928955078125), vec4(0.20000000298023223876953125, -0.980000019073486328125, 0.2599999904632568359375, 0.2599999904632568359375), vec4(-0.87999999523162841796875, -0.4699999988079071044921875, 0.430000007152557373046875, 0.14000000059604644775390625));
float _3816;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
} _193;

in highp vec3 v_0;
in highp vec3 v_1;
in highp vec4 v_2;
in highp vec3 v_3;
in highp vec2 v_4;
layout(location = 0) out highp vec4 _entryPointOutput;
highp float gNeutral;

void main()
{
    gNeutral = 0.0;
    if (_193._BMir.x > 0.5)
    {
        if (((v_0.y - _193._BWave.z) + 0.1500000059604644775390625) < 0.0)
        {
            discard;
        }
    }
    highp vec3 _1849 = normalize(_193._WorldSpaceCameraPos - v_0);
    highp vec3 _1852 = normalize(v_1);
    highp vec3 _3793;
    if (dot(_1852, _1849) < (-0.100000001490116119384765625))
    {
        _3793 = -_1852;
    }
    else
    {
        _3793 = _1852;
    }
    highp float _1867 = v_2.w * 11.0;
    highp vec3 _3780;
    _3780 = vec3(0.0);
    for (int _3779 = 0; _3779 < 4; )
    {
        _3780 += vec3(_3816, (_1220[_3779].w * _193._BWave.x) * sin((_1220[_3779].z * dot(_1220[_3779].xy, v_0.xz)) - ((sqrt(9.80000019073486328125 * _1220[_3779].z) * _193._BWave.y) * 0.800000011920928955078125)), _3816);
        _3779++;
        continue;
    }
    highp float _1881 = v_0.y - (_193._BWave.z + _3780.y);
    bool _1883 = (_1867 - 1.0) > (-0.5);
    if (_1883)
    {
        highp float _1898 = ((v_3.x * 0.5) + 0.36000001430511474609375) * 1.388888835906982421875;
        highp float _1902 = (v_3.y - 1.019999980926513671875) * 10.0;
        highp float _3788;
        do
        {
            if ((((_1898 < 0.0) || (_1898 > 1.0)) || (_1902 < 0.0)) || (_1902 > 1.0))
            {
                _3788 = 0.0;
                break;
            }
            int _2290 = int(floor(_1867 + (-0.5)) + 0.5);
            bool _2294 = _1898 < 0.17000000178813934326171875;
            bool _2299 = _1898 > 0.829999983310699462890625;
            bool _2320 = _1902 > 0.5;
            _3788 = ((_2294 && (!_2320)) && ((((_2290 == 0) || (_2290 == 2)) || (_2290 == 6)) || (_2290 == 8))) ? 1.0 : ((((((_2294 && _2320) && (_2290 != 1)) && (_2290 != 2)) && (_2290 != 3)) && (_2290 != 7)) ? 1.0 : (((_2299 && (!_2320)) && (_2290 != 2)) ? 1.0 : ((((_2299 && _2320) && (_2290 != 5)) && (_2290 != 6)) ? 1.0 : (((((abs(_1902 - 0.5) < 0.0527000017464160919189453125) && (_2290 != 0)) && (_2290 != 1)) && (_2290 != 7)) ? 1.0 : (((((_1902 < 0.105400003492832183837890625) && (_2290 != 1)) && (_2290 != 4)) && (_2290 != 7)) ? 1.0 : float(((_1902 > 0.894599974155426025390625) && (_2290 != 1)) && (_2290 != 4)))))));
            break;
        } while(false);
        if ((_3788 - 0.5) < 0.0)
        {
            discard;
        }
    }
    highp float _3815 = _1883 ? 1.0 : v_2.x;
    highp vec2 _1917 = vec2(v_4.x * 40.0, v_2.y * 90.0);
    highp vec2 _2421 = floor(_1917);
    highp vec2 _2423 = fract(_1917);
    highp vec2 _2431 = (_2423 * _2423) * (vec2(3.0) - (_2423 * 2.0));
    highp vec3 _1934 = mix(vec3(0.62000000476837158203125, 0.680000007152557373046875, 0.7200000286102294921875), (_193._BFogCol.xyz * 0.699999988079071044921875) + vec3(0.100000001490116119384765625), vec3(0.2199999988079071044921875)) * (0.800000011920928955078125 + (0.20000000298023223876953125 * (0.5 + (0.5 * mix(mix(fract(sin(dot(_2421, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_2421 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _2431.x), mix(fract(sin(dot(_2421 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_2421 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _2431.x), _2431.y)))));
    bvec3 _1935 = bvec3(_3815 > 0.5);
    highp vec3 _1936 = vec3(_1935.x ? vec3(0.00999999977648258209228515625, 0.01200000010430812835693359375, 0.0199999995529651641845703125).x : _1934.x, _1935.y ? vec3(0.00999999977648258209228515625, 0.01200000010430812835693359375, 0.0199999995529651641845703125).y : _1934.y, _1935.z ? vec3(0.00999999977648258209228515625, 0.01200000010430812835693359375, 0.0199999995529651641845703125).z : _1934.z);
    gNeutral = 0.25;
    highp float _1939 = (_3815 > 0.5) ? 0.25 : 0.0;
    highp float _1946 = 0.60000002384185791015625 + (0.4000000059604644775390625 * v_3.z);
    highp vec3 _2702 = mix(_193._BSunCol.xyz, vec3(max(dot(_193._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp vec3 _2718 = mix(_193._BSkyTop.xyz, vec3(max(dot(_193._BSkyTop.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.3400000035762786865234375 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral));
    highp float _2540 = max(0.04500000178813934326171875, 1.0 - ((_3815 > 0.5) ? 0.89999997615814208984375 : 0.579999983310699462890625));
    highp float _2543 = _2540 * _2540;
    highp vec3 _2550 = normalize(_193._BSunDir.xyz + _1849);
    highp float _2553 = dot(_3793, _193._BSunDir.xyz);
    highp float _2555 = clamp(_2553, 0.0, 1.0);
    highp float _2559 = clamp(dot(_3793, _1849), 0.0199999995529651641845703125, 1.0);
    highp float _2563 = clamp(dot(_3793, _2550), 0.0, 1.0);
    highp vec3 _2571 = mix(vec3(0.039999999105930328369140625), _1936, vec3(_1939));
    highp vec3 _2585 = _1936 * (1.0 - _1939);
    highp float _2757 = _2543 * _2543;
    highp float _2764 = ((_2563 * _2563) * (_2757 - 1.0)) + 1.0;
    highp float _2776 = _2543 * 0.5;
    highp vec3 _2635 = reflect(-_1849, _3793);
    highp float _2870 = _2635.y;
    highp vec3 _2883 = mix(_193._BSkyHor.xyz, _193._BSkyTop.xyz, vec3(pow(clamp(_2870, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _2895 = mix(_193._BSkyHor.xyz, _193._BSkyBot.xyz, vec3(pow(clamp(-_2870, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _2896 = bvec3(_2870 > 0.0);
    highp float _2903 = clamp(dot(_2635, _193._BSunDir.xyz), 0.0, 1.0);
    highp float _2808 = 0.039999999105930328369140625 + (_2540 * 0.89999997615814208984375);
    highp float _2814 = atan(_2635.x, _2635.z) * 7.0;
    highp float _2830 = fract(_2814);
    highp float _2836 = 0.2199999988079071044921875 + (0.5 * fract(sin(floor(_2814) * 12.98980045318603515625) * 43758.546875));
    highp vec3 _2863 = (vec3(_2896.x ? _2883.x : _2895.x, _2896.y ? _2883.y : _2895.y, _2896.z ? _2883.z : _2895.z) + (_193._BSunCol.xyz * ((pow(_2903, 6.0) * 0.100000001490116119384765625) + (pow(_2903, 60.0) * 0.3499999940395355224609375)))) + (((_193._BSkyTop.xyz * 0.800000011920928955078125) + vec3(1.14999997615814208984375)) * (((smoothstep(0.100000001490116119384765625 - (_2808 * 0.3499999940395355224609375), 0.2800000011920928955078125, _2635.y) * (1.0 - smoothstep(0.62000000476837158203125, 0.800000011920928955078125 + (_2808 * 0.3499999940395355224609375), _2635.y))) * (smoothstep(0.0, _2808, _2830) * (1.0 - smoothstep(_2836, _2836 + _2808, _2830)))) * (1.0 - (_2540 * 0.75))));
    highp vec4 _2952 = (vec4(-1.0, -0.0274999998509883880615234375, -0.572000026702880859375, 0.02199999988079071044921875) * _2540) + vec4(1.0, 0.0425000004470348358154296875, 1.03999996185302734375, -0.039999999105930328369140625);
    highp vec2 _2972 = (vec2(-1.03999996185302734375, 1.03999996185302734375) * ((min(_2952.x * _2952.x, exp2((-9.27999973297119140625) * _2559)) * _2952.x) + _2952.y)) + _2952.zw;
    highp vec3 _2648 = (((_2585 * (((_2702 * clamp((_2553 * 0.75) + 0.25, 0.0, 1.0)) * 0.949999988079071044921875) + mix(mix(_193._BSkyBot.xyz, vec3(max(dot(_193._BSkyBot.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.12999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 1.35000002384185791015625, (_2718 * 0.550000011920928955078125) + (mix(_193._BSkyHor.xyz, vec3(max(dot(_193._BSkyHor.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.87999999523162841796875 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * 0.75), vec3((_3793.y * 0.5) + 0.5)))) * _1946) + ((((_2702 * _2555) * min((_2757 / max(9.9999997473787516355514526367188e-06, (3.141590118408203125 * _2764) * _2764)) * (0.25 / max(9.9999997473787516355514526367188e-05, ((max(_2555, 0.0500000007450580596923828125) * (1.0 - _2776)) + _2776) * ((_2559 * (1.0 - _2776)) + _2776))), 24.0)) * (_2571 + ((vec3(1.0) - _2571) * pow(clamp(1.0 - clamp(dot(_1849, _2550), 0.0, 1.0), 0.0, 1.0), 5.0)))) * 0.89999997615814208984375)) + ((mix(_2863, vec3(max(dot(_2863, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.0)), vec3(gNeutral)) * ((_2571 * _2972.x) + vec3(_2972.y))) * mix(0.3499999940395355224609375, 1.0, _1946));
    highp vec3 _3000 = normalize(_193._BSunDir.xyz + _1849);
    highp vec3 _3018 = reflect(-_1849, _3793);
    highp float _3208 = _3018.y;
    highp vec3 _3221 = mix(_193._BSkyHor.xyz, _193._BSkyTop.xyz, vec3(pow(clamp(_3208, 0.0, 1.0), 0.550000011920928955078125)));
    highp vec3 _3233 = mix(_193._BSkyHor.xyz, _193._BSkyBot.xyz, vec3(pow(clamp(-_3208, 0.0, 1.0), 0.449999988079071044921875)));
    bvec3 _3234 = bvec3(_3208 > 0.0);
    highp float _3241 = clamp(dot(_3018, _193._BSunDir.xyz), 0.0, 1.0);
    highp float _3152 = atan(_3018.x, _3018.z) * 7.0;
    highp float _3168 = fract(_3152);
    highp float _3173 = 0.5 * fract(sin(floor(_3152) * 12.98980045318603515625) * 43758.546875);
    highp vec3 _3201 = (vec3(_3234.x ? _3221.x : _3233.x, _3234.y ? _3221.y : _3233.y, _3234.z ? _3221.z : _3233.z) + (_193._BSunCol.xyz * ((pow(_3241, 6.0) * 0.100000001490116119384765625) + (pow(_3241, 60.0) * 0.3499999940395355224609375)))) + (((_193._BSkyTop.xyz * 0.800000011920928955078125) + vec3(1.14999997615814208984375)) * (((smoothstep(0.0702500045299530029296875, 0.2800000011920928955078125, _3018.y) * (1.0 - smoothstep(0.62000000476837158203125, 0.829750001430511474609375, _3018.y))) * (smoothstep(0.0, 0.08499999344348907470703125, _3168) * (1.0 - smoothstep(0.2199999988079071044921875 + _3173, _3173 + 0.305000007152557373046875, _3168)))) * 0.96249997615814208984375));
    highp vec3 _3802;
    if ((_3018.y < 0.0500000007450580596923828125) && (_193._BWave.w < 0.5))
    {
        highp float _3101 = ((_3018.xz / vec2(max(0.07999999821186065673828125, 0.0500000007450580596923828125 - _3018.y))).x * 3.0) + (_193._BWave.y * 0.699999988079071044921875);
        int _3310 = int(clamp(floor(_3101 - (95.0 * floor(_3101 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _3312 = _3310 / 4;
        int _3319 = _3310 - (_3312 * 4);
        highp float _3336 = (_3319 == 0) ? _193._BBits[_3312].x : ((_3319 == 1) ? _193._BBits[_3312].y : ((_3319 == 2) ? _193._BBits[_3312].z : _193._BBits[_3312].w));
        highp float _3277 = _3101 + ((fract(_3101) > 0.5) ? 1.0 : (-1.0));
        int _3353 = int(clamp(floor(_3277 - (95.0 * floor(_3277 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _3355 = _3353 / 4;
        int _3362 = _3353 - (_3355 * 4);
        _3802 = mix(_3201, mix((_193._BFogCol.xyz * 0.75) + vec3(0.0599999986588954925537109375), _193._BDeepCol.xyz * 0.5, vec3(mix(mix(_3336, (_3362 == 0) ? _193._BBits[_3355].x : ((_3362 == 1) ? _193._BBits[_3355].y : ((_3362 == 2) ? _193._BBits[_3355].z : _193._BBits[_3355].w)), 0.5), _3336, smoothstep(0.0, 0.300000011920928955078125, min(fract(_3101), 1.0 - fract(_3101)))))), vec3(smoothstep(0.0500000007450580596923828125, -0.119999997317790985107421875, _3018.y) * 0.97500002384185791015625));
    }
    else
    {
        _3802 = _3201;
    }
    highp vec3 _1991 = (((_2648 + (((_2585 * _2702) * ((_3815 > 0.5) ? 0.0 : 0.3499999940395355224609375)) * ((pow(clamp(dot(-_1849, _193._BSunDir.xyz), 0.0, 1.0), 3.0) * 1.60000002384185791015625) + (clamp(-_2553, 0.0, 1.0) * 0.550000011920928955078125)))) + ((((_2718 * 0.550000011920928955078125) + (_193._BNeon.xyz * 0.180000007152557373046875)) * pow(clamp(1.0 - _2559, 0.0, 1.0), 3.5)) * _1946)) + (((((mix(_3802, vec3(max(dot(_3802, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 0.0)), vec3(gNeutral)) * (0.039999999105930328369140625 + (0.959999978542327880859375 * pow(1.0 - clamp(dot(_3793, _1849), 0.0199999995529651641845703125, 1.0), 5.0)))) * 1.14999997615814208984375) * 1.0) + ((mix(_193._BSunCol.xyz, vec3(max(dot(_193._BSunCol.xyz, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375)), 1.4500000476837158203125 * step(0.00999999977648258209228515625, gNeutral))), vec3(gNeutral)) * min((pow(clamp(dot(_3793, _3000), 0.0, 1.0), 900.0) * 9.0) + (pow(clamp(dot(_3793, _3000), 0.0, 1.0), 90.0) * 0.300000011920928955078125), 12.0)) * clamp(dot(_3793, _193._BSunDir.xyz) * 4.0, 0.0, 1.0))) * ((_3815 > 0.5) ? 0.550000011920928955078125 : 0.300000011920928955078125))) + ((((_193._BNeon.xyz * (smoothstep(0.7200000286102294921875, 1.0, abs(v_3.x)) * v_3.z)) * _3815) * (0.4000000059604644775390625 + (sin((_193._BWave.y * 2.0) + (v_2.y * 30.0)) * 0.2249999940395355224609375))) * (1.0 + _193._BFog.w));
    highp vec3 _2018 = _1991 + ((_193._BNeon.xyz * smoothstep(0.930000007152557373046875, 1.0, fract(((v_4.x * 0.699999988079071044921875) - (_193._BWave.y * (0.3499999940395355224609375 + (0.5 * v_2.y)))) + (v_2.y * 5.0)))) * (0.4000000059604644775390625 + (1.7000000476837158203125 * _3815)));
    highp float _3804;
    if (_193._BRest.w > 0.5)
    {
        _3804 = _193._BErr.x * smoothstep(_193._BRest.z - 3.0, _193._BRest.z + 1.0, distance(v_0.xz, _193._BRest.xy));
    }
    else
    {
        _3804 = _193._BErr.x;
    }
    highp vec3 _3806;
    if (_3804 > 0.00999999977648258209228515625)
    {
        highp vec2 _2031 = vec2(v_4.x * 14.0, v_2.y * 60.0);
        highp vec2 _3439 = floor(_2031 * vec2(0.833333313465118408203125));
        highp float _3457 = step(1.0 - (0.20000000298023223876953125 * _193._BErr.x), fract(sin(dot(_3439 + vec2(floor(floor(_193._BWave.y * 5.0) * (0.20000000298023223876953125 + (0.800000011920928955078125 * fract(sin(dot(_3439, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)))) * 0.37000000476837158203125), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875));
        highp vec2 _3463 = floor((_2031 * vec2(0.833333313465118408203125)) * 4.0);
        _3806 = mix(_2018, vec4(mix(vec3(0.00999999977648258209228515625, 0.0, 0.01600000075995922088623046875), vec3(1.25, 0.0199999995529651641845703125, 0.949999988079071044921875), vec3(fract((_3463.x + _3463.y) * 0.5) * 2.0)), _3457).xyz, vec3(_3457 * _3804));
    }
    else
    {
        _3806 = _2018;
    }
    highp vec2 _2064 = (v_0.xz * 5.0) + vec2(_193._BWave.y);
    highp vec2 _3521 = floor(_2064);
    highp vec2 _3523 = fract(_2064);
    highp vec2 _3531 = (_3523 * _3523) * (vec2(3.0) - (_3523 * 2.0));
    highp vec3 _2081 = mix(_3806 + ((_193._BNeon.xyz * (_193._BRest.w * exp(abs(distance(v_0.xz, _193._BRest.xy) - _193._BRest.z) * (-0.550000011920928955078125)))) * 2.0), (_193._BSunCol.xyz * 0.5) + (_193._BSkyHor.xyz * 0.449999988079071044921875), vec3(((smoothstep(0.23999999463558197021484375, 0.0, _1881) * smoothstep(-0.25, 0.0500000007450580596923828125, _1881)) * smoothstep(0.25, 0.60000002384185791015625, mix(mix(fract(sin(dot(_3521, vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3521 + vec2(1.0, 0.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3531.x), mix(fract(sin(dot(_3521 + vec2(0.0, 1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), fract(sin(dot(_3521 + vec2(1.0), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875), _3531.x), _3531.y))) * 0.85000002384185791015625));
    highp vec3 _3807;
    if (_193._BWave.w < 0.5)
    {
        _3807 = mix(_2081, _193._BDeepCol.xyz, vec3(1.0 - exp((-max(0.0, _193._BWave.z - v_0.y)) * _193._BFog.y)));
    }
    else
    {
        _3807 = _2081;
    }
    _entryPointOutput = vec4(mix(_3807, _193._BFogCol.xyz, vec3(clamp(1.0 - exp((-distance(_193._WorldSpaceCameraPos, v_0)) * _193._BFog.x), 0.0, 1.0))), 1.0);
}

`,ub:[{name:"_GlobalV",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}},{name:"_GlobalF",size:768,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4]}}],tx:{},at:{i_vertex:0,i_color:2,i_uv:3}}],Post:[{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _MainTex_TexelSize;
    vec4 _PP;
    vec4 _PP2;
    vec4 _PP3;
    vec4 _PSun;
} _37;

in vec4 i_vertex;
in vec2 i_texcoord;
out vec2 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_texcoord;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _MainTex_TexelSize;
    highp vec4 _PP;
    highp vec4 _PP2;
    highp vec4 _PP3;
    highp vec4 _PSun;
} _55;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;

in highp vec2 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec2 _202 = _55._MainTex_TexelSize.xy * 1.0;
    highp vec3 _226 = (((min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_202 * vec2(-1.0))).xyz, vec3(30.0)) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_202 * vec2(1.0, -1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_202 * vec2(-1.0, 1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + _202).xyz, vec3(30.0))) * 0.25;
    highp float _177 = max(_226.x, max(_226.y, _226.z));
    _entryPointOutput = vec4(_226 * clamp(((_177 - 0.949999988079071044921875) / max(_177, 0.001000000047497451305389404296875)) * 1.39999997615814208984375, 0.0, 1.0), 1.0);
}

`,ub:[{name:"_GlobalV",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}},{name:"_GlobalF",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}}],tx:{_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex"},at:{i_vertex:0,i_texcoord:3}},{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _MainTex_TexelSize;
    vec4 _PP;
    vec4 _PP2;
    vec4 _PP3;
    vec4 _PSun;
} _37;

in vec4 i_vertex;
in vec2 i_texcoord;
out vec2 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_texcoord;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _MainTex_TexelSize;
    highp vec4 _PP;
    highp vec4 _PP2;
    highp vec4 _PP3;
    highp vec4 _PSun;
} _55;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;

in highp vec2 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec2 _158 = _55._MainTex_TexelSize.xy * 1.0;
    _entryPointOutput = vec4((((min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_158 * vec2(-1.0))).xyz, vec3(30.0)) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_158 * vec2(1.0, -1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_158 * vec2(-1.0, 1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + _158).xyz, vec3(30.0))) * 0.25, 1.0);
}

`,ub:[{name:"_GlobalV",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}},{name:"_GlobalF",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}}],tx:{_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex"},at:{i_vertex:0,i_texcoord:3}},{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _MainTex_TexelSize;
    vec4 _PP;
    vec4 _PP2;
    vec4 _PP3;
    vec4 _PSun;
} _37;

in vec4 i_vertex;
in vec2 i_texcoord;
out vec2 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_texcoord;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _MainTex_TexelSize;
    highp vec4 _PP;
    highp vec4 _PP2;
    highp vec4 _PP3;
    highp vec4 _PSun;
} _55;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;

in highp vec2 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec2 _162 = _55._MainTex_TexelSize.xy * 0.75;
    _entryPointOutput = vec4(((((min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_162 * vec2(-1.0))).xyz, vec3(30.0)) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_162 * vec2(1.0, -1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + (_162 * vec2(-1.0, 1.0))).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, v_0 + _162).xyz, vec3(30.0))) * 0.25) * 0.7200000286102294921875, 1.0);
}

`,ub:[{name:"_GlobalV",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}},{name:"_GlobalF",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}}],tx:{_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex"},at:{i_vertex:0,i_texcoord:3}},{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _MainTex_TexelSize;
    vec4 _PP;
    vec4 _PP2;
    vec4 _PP3;
    vec4 _PSun;
} _37;

in vec4 i_vertex;
in vec2 i_texcoord;
out vec2 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_texcoord;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _MainTex_TexelSize;
    highp vec4 _PP;
    highp vec4 _PP2;
    highp vec4 _PP3;
    highp vec4 _PSun;
} _93;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;
uniform highp sampler2D SPIRV_Cross_Combined_BlurTexs_BlurTex;
uniform highp sampler2D SPIRV_Cross_Combined_BloomTexs_BloomTex;
uniform highp sampler2D SPIRV_Cross_Combined_RayTexs_RayTex;

in highp vec2 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main0()
{
    highp vec2 _757 = v_0;
    highp float _815 = (_93._BErr.x * 0.550000011920928955078125) + _93._BErr.y;
    highp vec2 _1515;
    if (_815 > 0.00999999977648258209228515625)
    {
        highp float _822 = floor(_93._BWave.y * 11.0);
        highp vec2 _825 = floor(_757 * vec2(5.0, 24.0));
        highp vec2 _1483 = _757;
        _1483.x = (_757.x + (((((fract(sin(dot(_825 + vec2(_822), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 0.1599999964237213134765625) * _815) * step(0.699999988079071044921875 - (_93._BErr.y * 0.5), fract(sin(floor(_93._BWave.y * 2.099999904632568359375) * 16.8867397308349609375) * 43758.546875))) * step(0.89999997615814208984375 - (0.4000000059604644775390625 * _93._BErr.y), fract(sin(dot((_825 * 1.7000000476837158203125) + vec2(_822), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875)))) + (((fract(sin((floor(_757.y * 140.0) + _822) * 12.98980045318603515625) * 43758.546875) - 0.5) * 0.006000000052154064178466796875) * _815);
        _1515 = _1483;
    }
    else
    {
        _1515 = _757;
    }
    highp vec2 _882 = _1515 - vec2(0.5);
    highp float _885 = dot(_882, _882);
    highp float _893 = ((_93._PP2.y + (_815 * 1.60000002384185791015625)) * _885) * 0.0500000007450580596923828125;
    highp vec4 _1261 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 + (_882 * _893));
    highp vec4 _1270 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515);
    highp vec4 _1279 = texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 - (_882 * _893));
    highp vec3 _911 = vec3(min(_1261.xyz, vec3(30.0)).x, min(_1270.xyz, vec3(30.0)).y, min(_1279.xyz, vec3(30.0)).z);
    highp vec3 _1517;
    if (_93._BMir.z > 0.5)
    {
        highp float _922 = abs(_93._MainTex_TexelSize.y);
        _1517 = max(vec3(0.0), _911 + clamp((_911 - ((((min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 + vec2(_93._MainTex_TexelSize.x, 0.0)).xyz, vec3(30.0)) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 - vec2(_93._MainTex_TexelSize.x, 0.0)).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 + vec2(0.0, _922)).xyz, vec3(30.0))) + min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, _1515 - vec2(0.0, _922)).xyz, vec3(30.0))) * 0.25)) * 0.550000011920928955078125, vec3(-0.25), vec3(0.25)));
    }
    else
    {
        _1517 = _911;
    }
    highp vec3 _1518;
    if (_93._PP3.w > 0.001000000047497451305389404296875)
    {
        _1518 = mix(_1517, texture(SPIRV_Cross_Combined_BlurTexs_BlurTex, _1515).xyz, vec3(smoothstep(_93._PP3.z, _93._PP3.z * 2.2999999523162841796875, length(((_1515 - _93._PP3.xy) * vec2(_93._PP2.z, 1.0)) * vec2(1.0, 1.5499999523162841796875))) * _93._PP3.w));
    }
    else
    {
        _1518 = _1517;
    }
    highp vec4 _1001 = texture(SPIRV_Cross_Combined_BloomTexs_BloomTex, _1515);
    highp vec4 _1012 = texture(SPIRV_Cross_Combined_RayTexs_RayTex, _1515);
    highp vec3 _1025 = (_1518 + (_1001.xyz * _93._PP.x)) + ((_1012.xyz * _93._PSun.z) * ((_93._BSunCol.xyz * 0.60000002384185791015625) + vec3(0.20000000298023223876953125)));
    highp vec2 _1030 = _882 * vec2(_93._PP2.z, 1.0);
    highp float _1035 = atan(_1030.y, _1030.x);
    highp float _1037 = length(_1030);
    highp vec3 _1519;
    if (_93._PP.z > 0.001000000047497451305389404296875)
    {
        _1519 = _1025 + vec3(((step(0.800000011920928955078125, fract(sin((floor(_1035 * 38.0) + (floor(_93._BWave.y * 24.0) * 7.0)) * 12.98980045318603515625) * 43758.546875)) * smoothstep(0.2599999904632568359375, 0.85000002384185791015625, _1037)) * _93._PP.z) * 0.89999997615814208984375);
    }
    else
    {
        _1519 = _1025;
    }
    highp vec3 _1520;
    if (_93._PP2.x > 0.001000000047497451305389404296875)
    {
        highp float _1077 = (0.319999992847442626953125 / max(_1037, 0.0199999995529651641845703125)) + (_93._BWave.y * 2.599999904632568359375);
        highp float _1088 = (((_1035 * 0.159155070781707763671875) + 0.5) * 190.0) + (sin(_1077 * 0.60000002384185791015625) * 1.5);
        int _1372 = int(clamp(floor(_1088 - (95.0 * floor(_1088 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _1374 = _1372 / 4;
        int _1381 = _1372 - (_1374 * 4);
        highp float _1398 = (_1381 == 0) ? _93._BBits[_1374].x : ((_1381 == 1) ? _93._BBits[_1374].y : ((_1381 == 2) ? _93._BBits[_1374].z : _93._BBits[_1374].w));
        highp float _1339 = _1088 + ((fract(_1088) > 0.5) ? 1.0 : (-1.0));
        int _1415 = int(clamp(floor(_1339 - (95.0 * floor(_1339 * 0.01052631624042987823486328125))), 0.0, 94.0));
        int _1417 = _1415 / 4;
        int _1424 = _1415 - (_1417 * 4);
        highp float _1355 = mix(mix(_1398, (_1424 == 0) ? _93._BBits[_1417].x : ((_1424 == 1) ? _93._BBits[_1417].y : ((_1424 == 2) ? _93._BBits[_1417].z : _93._BBits[_1417].w)), 0.5), _1398, smoothstep(0.0, 0.119999997317790985107421875, min(fract(_1088), 1.0 - fract(_1088))));
        _1520 = mix(_1519, ((mix(vec3(0.920000016689300537109375, 0.9700000286102294921875, 1.0), vec3(0.00999999977648258209228515625, 0.01200000010430812835693359375, 0.02999999932944774627685546875), vec3(_1355)) * (0.3499999940395355224609375 + (0.75 * smoothstep(0.0, 0.5, _1037)))) + (((_93._BNeon.xyz * smoothstep(0.86000001430511474609375, 1.0, fract(_1077 * 0.60000002384185791015625))) * 1.2999999523162841796875) * (0.300000011920928955078125 + _1355))) + (((_93._BNeon.xyz * 1.60000002384185791015625) + vec3(1.0)) * smoothstep(0.300000011920928955078125, 0.0, _1037)), vec3(clamp(((_93._PP2.x * 1.7000000476837158203125) - _1037) * 6.0, 0.0, 1.0))) + (((_93._BNeon.xyz * smoothstep(0.119999997317790985107421875, 0.0, abs((_93._PP2.x * 1.7000000476837158203125) - _1037))) * step(_93._PP2.x, 0.980000019073486328125)) * 2.0);
    }
    else
    {
        _1520 = _1519;
    }
    highp vec3 _1154 = _1520 * 0.7200000286102294921875;
    highp vec3 _1461 = clamp((_1154 * ((_1154 * 2.5099999904632568359375) + vec3(0.02999999932944774627685546875))) / ((_1154 * ((_1154 * 2.4300000667572021484375) + vec3(0.589999973773956298828125))) + vec3(0.14000000059604644775390625)), vec3(0.0), vec3(1.0));
    highp vec3 _1165 = clamp(mix(vec3(dot(_1461, vec3(0.300000011920928955078125, 0.589999973773956298828125, 0.10999999940395355224609375))), _1461, vec3(1.34000003337860107421875)), vec3(0.0), vec3(1.0));
    highp vec3 _1221 = ((mix(mix(_1165, (_1165 * _1165) * (vec3(3.0) - (_1165 * 2.0)), vec3(0.300000011920928955078125)) * (1.0 - (_93._PP.y * smoothstep(0.100000001490116119384765625, 0.62000000476837158203125, _885 * 1.5))), vec3(1.0), vec3(clamp(_93._PP.w, 0.0, 1.0))) * (1.0 - _93._PP2.w)) * (1.0 - ((0.100000001490116119384765625 * clamp(_815, 0.0, 1.0)) * step(0.5, fract(_1515.y * 210.0))))) + vec3((fract(sin(dot((_1515 * 917.0) + vec2(fract(_93._BWave.y)), vec2(127.09999847412109375, 311.70001220703125))) * 43758.546875) - 0.5) * 0.0039215688593685626983642578125);
    _entryPointOutput = vec4(_1221, 1.0);
}


void main(){main0();_entryPointOutput=vec4(pow(clamp(_entryPointOutput.rgb,0.0,1.0),vec3(1.0/2.2)),1.0);}
`,ub:[{name:"_GlobalV",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}},{name:"_GlobalF",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}}],tx:{_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex",_BloomTex:"SPIRV_Cross_Combined_BloomTexs_BloomTex",_RayTex:"SPIRV_Cross_Combined_RayTexs_RayTex",_BlurTex:"SPIRV_Cross_Combined_BlurTexs_BlurTex"},at:{i_vertex:0,i_texcoord:3}},{vs:`#version 300 es

layout(std140) uniform _GlobalV
{
    layout(row_major) mat4 unity_ObjectToWorld;
    layout(row_major) mat4 UNITY_MATRIX_VP;
    vec3 _WorldSpaceCameraPos;
    vec4 _ScreenParams;
    vec4 _Time;
    vec4 _BSunDir;
    vec4 _BSunCol;
    vec4 _BSkyTop;
    vec4 _BSkyHor;
    vec4 _BSkyBot;
    vec4 _BFogCol;
    vec4 _BDeepCol;
    vec4 _BNeon;
    vec4 _BWave;
    vec4 _BFog;
    vec4 _BErr;
    vec4 _BMir;
    vec4 _BRest;
    vec4 _BBits[24];
    vec4 _MainTex_TexelSize;
    vec4 _PP;
    vec4 _PP2;
    vec4 _PP3;
    vec4 _PSun;
} _37;

in vec4 i_vertex;
in vec2 i_texcoord;
out vec2 v_0;

highp mat4 spvWorkaroundRowMajor(highp mat4 wrap) { return wrap; }
highp mat4 spvWorkaroundRowMajorMP(highp mat4 wrap) { return wrap; }

void main()
{
    gl_Position = (vec4(i_vertex.xyz, 1.0) * spvWorkaroundRowMajor(_37.unity_ObjectToWorld)) * spvWorkaroundRowMajor(_37.UNITY_MATRIX_VP);
    v_0 = i_texcoord;
}

`,fs:`#version 300 es
precision highp float;
precision highp int;

layout(std140) uniform _GlobalF
{
    layout(row_major) highp mat4 unity_ObjectToWorld;
    layout(row_major) highp mat4 UNITY_MATRIX_VP;
    highp vec3 _WorldSpaceCameraPos;
    highp vec4 _ScreenParams;
    highp vec4 _Time;
    highp vec4 _BSunDir;
    highp vec4 _BSunCol;
    highp vec4 _BSkyTop;
    highp vec4 _BSkyHor;
    highp vec4 _BSkyBot;
    highp vec4 _BFogCol;
    highp vec4 _BDeepCol;
    highp vec4 _BNeon;
    highp vec4 _BWave;
    highp vec4 _BFog;
    highp vec4 _BErr;
    highp vec4 _BMir;
    highp vec4 _BRest;
    highp vec4 _BBits[24];
    highp vec4 _MainTex_TexelSize;
    highp vec4 _PP;
    highp vec4 _PP2;
    highp vec4 _PP3;
    highp vec4 _PSun;
} _49;

uniform highp sampler2D SPIRV_Cross_Combined_MainTexs_MainTex;

in highp vec2 v_0;
layout(location = 0) out highp vec4 _entryPointOutput;

void main()
{
    highp vec2 _172 = ((_49._PSun.xy - v_0) * vec2(0.071428574621677398681640625)) * 0.89999997615814208984375;
    highp float _243;
    highp vec2 _244;
    _244 = v_0;
    _243 = 0.0;
    int _242 = 0;
    highp float _245 = 1.0;
    for (; _242 < 14; )
    {
        highp vec2 _183 = clamp(_244, vec2(0.0), vec2(1.0));
        highp float _190 = clamp(dot(min(texture(SPIRV_Cross_Combined_MainTexs_MainTex, _183).xyz, vec3(30.0)), vec3(0.300000011920928955078125, 0.60000002384185791015625, 0.100000001490116119384765625)) - 0.85000002384185791015625, 0.0, 1.0) * _245;
        _245 *= 0.89999997615814208984375;
        _244 += _172;
        _243 += _190;
        _242++;
        continue;
    }
    highp float _213 = (_243 * 0.13333334028720855712890625) * smoothstep(1.2999999523162841796875, 0.100000001490116119384765625, length((v_0 - _49._PSun.xy) * vec2(0.60000002384185791015625, 1.0)));
    _entryPointOutput = vec4(_213, _213, _213, 1.0);
}

`,ub:[{name:"_GlobalV",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}},{name:"_GlobalF",size:848,m:{unity_ObjectToWorld:[0,16],UNITY_MATRIX_VP:[64,16],_WorldSpaceCameraPos:[128,3],_ScreenParams:[144,4],_Time:[160,4],_BSunDir:[176,4],_BSunCol:[192,4],_BSkyTop:[208,4],_BSkyHor:[224,4],_BSkyBot:[240,4],_BFogCol:[256,4],_BDeepCol:[272,4],_BNeon:[288,4],_BWave:[304,4],_BFog:[320,4],_BErr:[336,4],_BMir:[352,4],_BRest:[368,4],_BBits:[384,4],_MainTex_TexelSize:[768,4],_PP:[784,4],_PP2:[800,4],_PP3:[816,4],_PSun:[832,4]}}],tx:{_MainTex:"SPIRV_Cross_Combined_MainTexs_MainTex"},at:{i_vertex:0,i_texcoord:3}}]},$i={erratic:31.304344,erratic_calm:22.857156,fight:33.882344,reel:2.5,sea:12,sea_theme:36.923063,tension:2},Xt={species:`// 이름|상품|모양|길이,높이,폭(cm)|어종|색1,색2,색3|부속|희귀도|이모지|키워드
#음료
콜라톡참치|콜라|can|12.2,6.6,6.6|tuna|c81420,7a0c14,f4f0ea|pulltab,bubbles|2|🥤|콜라,코카콜라,펩시,cola,coke,pepsi
제로흑돔|제로콜라|can|12.2,6.6,6.6|grouper|15161a,2a2c34,e02030|pulltab,bubbles|2|🖤|제로+콜라,콜라+제로,콜라+라이트,cola+zero,coke+zero,diet+cola
사이다날치|사이다|can|12.2,6.6,6.6|flying|12a05a,c8f0dc,f8e040|pulltab,bubbles|1|🍋|사이다,칠성사이다,스프라이트,sprite,lemon-lime,lemonade soda,탄산음료
탄산기포복|탄산수|pet|22,6.5,6.5|puffer|38b8e0,d8f4fc,1878c0|bubbles|1|🫧|탄산수,트레비,씨그램,페리에,sparkling water,seltzer,carbonated water,perrier
오렌지톡천사돔|오렌지탄산|can|12.2,6.6,6.6|discus|ff7a10,ffb040,2050c0|pulltab,bubbles|2|🍊|환타,오렌지+탄산,orange soda,fanta,미린다
포도탄산전갱이|포도탄산|can|12.2,6.6,6.6|tuna|6a2aa8,b080e0,3ac060|pulltab,bubbles|2|🍇|포도+탄산,웰치스,grape soda,welch
우유소다백어|우유탄산|can|13.2,5.8,5.8|carp|58b0f0,f4faff,f070a0|pulltab,bubbles|2|☁️|밀키스,암바사,milk soda
보리톡메기|보리탄산|can|13.2,5.8,5.8|cat|8a5a20,d8b060,f0e0b0|pulltab,bubbles|2|🌾|맥콜,보리탄산
번개에너지상어|에너지드링크|can|13.5,5.3,5.3|shark|1a1c20,2adc60,2adc60|pulltab,bolt|4|⚡|에너지드링크,핫식스,레드불,몬스터에너지,energy drink,red bull,monster energy
이온돌고등어|이온음료|pet|21,6.6,6.6|tuna|1868d0,e8f4ff,40c0f0|drops|2|💧|이온음료,포카리스웨트,게토레이,파워에이드,토레타,isotonic,sports drink,gatorade,powerade,pocari
생수투명치|생수|pet|21.5,6.3,6.3|salmon|60b8f0,e4f6ff,2888d8|drops|1|💦|생수,삼다수,아이시스,백산수,먹는샘물,mineral water,spring water,drinking water,evian,water,먹는물
대왕생수고래|2L 생수|pet|31,9.5,9.5|whale|3a90e0,dcf0ff,1858b0|drops|2|🌊|생수+2l,삼다수+2l,생수+2000ml,생수+6입
보리차가물치|보리차|pet|22,6.6,6.6|gar|b8782c,f0d8a8,6a4014|leaf|1|🍵|보리차,하늘보리,barley tea
옥수수수염메기|옥수수수염차|pet|22,6.6,6.6|cat|e8b820,fff0b0,58902c|noodles|2|🌽|옥수수수염차,옥수수차,corn silk tea
녹차연어|녹차음료|pet|22,6.6,6.6|salmon|3a8a3c,d0eab8,206028|leaf|1|🍃|녹차,그린티,green tea,말차음료,액상차,침출차
헛개장어|헛개차|pet|22,6.6,6.6|eel|7a5a30,d8c8a0,3a6a30|leaf|2|🌿|헛개차,헛개수,컨디션,여명,숙취해소
홍차우럭|홍차|pet|20,6.8,6.8|grouper|b0481c,f8d8a0,f0c020|leaf|2|🫖|홍차,아이스티,실론티,데자와,밀크티,black tea,iced tea,ice tea,milk tea
캔커피볼락|캔커피|can|10.4,5.3,5.3|grouper|5a3418,d8b888,e8c050|pulltab,beans|1|☕|캔커피,레쓰비,티오피,조지아커피,칸타타,coffee drink,canned coffee,커피음료,액상커피
컵커피구피|컵커피|cup|11.5,7.2,7.2|gold|8a5a34,f0e0c8,c03028|straw,beans|1|🧋|컵커피,카페라떼,스타벅스,바리스타룰스,마이카페라떼,latte,cappuccino
콜드브루청새치|콜드브루|glass|19,6,6|marlin|241810,8a6a48,d8b070|beans,ice|3|🧊|콜드브루,더치커피,cold brew
스틱커피실치|스틱커피|stick|16,1.8,1.2|eel|e8c038,7a4a20,c02828|beans|1|🤎|커피믹스,스틱커피,맥심,카누,모카골드,instant coffee,coffee mix
원두향유고래|원두커피|pouch|24,14,8|whale|3a2416,c89058,e0b870|beans,valve|3|🫘|원두,원두커피,홀빈,coffee beans,ground coffee,볶은커피
오렌지주스돔|오렌지주스|gable|23,9,9|grouper|ff8a14,fff0d0,48a838|straw,slice|1|🍊|오렌지주스,오렌지+100,델몬트,선키스트,orange juice
사과주스금붕어|사과주스|pet|18,6,6|gold|d83028,f8e8b0,58a030|leaf,slice|1|🍎|사과주스,사과+주스,apple juice
포도주스청어|포도주스|glass|22,7,7|salmon|50207c,d0b0f0,58a040|leaf|2|🍇|포도주스,포도+주스,grape juice
토마토주스쏨뱅이|토마토주스|can|10.4,5.3,5.3|lion|d82c20,f8c8a0,389038|pulltab,leaf|2|🍅|토마토주스,tomato juice
망고열대어|망고주스|can|13.2,5.8,5.8|discus|ffa818,fff0a8,e84818|pulltab,leaf|2|🥭|망고주스,망고+음료,망고넥타,mango juice,mango nectar
매실자리돔|매실음료|pet|18,6,6|discus|88b030,e8f0b8,507818|leaf|1|🟢|매실,초록매실,매실청
식혜송사리|식혜|can|10.4,5.3,5.3|carp|f0dca8,fff8e4,c89040|pulltab,rice|1|🍚|식혜,비락식혜,sikhye
수정과곰치|수정과|can|10.4,5.3,5.3|eel|6a2410,d89050,f0c878|pulltab|2|🟤|수정과,대추차,쌍화탕
알로에해마고기|알로에음료|pet|18,6.5,6.5|gar|50b848,e4f8d0,207838|leaf,drops|1|🪴|알로에,aloe
코코넛복어|코코넛워터|box|12,9,5|puffer|2898b8,f8f4e8,7a5030|straw|2|🥥|코코넛워터,코코넛음료,coconut water,코코넛밀크,coconut milk
두유우파|두유|box|11.5,4.6,3.8|carp|d8b880,fdf6e8,68a040|straw|1|🫛|두유,베지밀,삼육두유,soy milk,soymilk,soya
아몬드쥐치|아몬드음료|box|11.5,4.6,3.8|discus|c89868,fff4e4,6a4020|straw|2|🌰|아몬드브리즈,아몬드음료,귀리음료,오트밀크,almond milk,oat milk
맥주범고래|맥주|can|16.8,6.6,6.6|whale|e0a820,fff8e8,1c4a9c|pulltab,foam|3|🍺|맥주,카스,테라,하이트,클라우드,beer,lager,ale,heineken
흑맥주대구|흑맥주|can|16.8,6.6,6.6|cat|1c1410,c8a878,e0b850|pulltab,foam|3|🍻|흑맥주,기네스,stout,guinness
소주은갈치|소주|glass|21.5,6.5,6.5|oar|38a058,dcf4e4,b0e8c8||3|🍶|소주,참이슬,처음처럼,진로,새로,soju
막걸리방어|막걸리|pet|25,8,8|tuna|f4ecd8,fffaf0,48a068|foam|3|🥛|막걸리,생막걸리,탁주,makgeolli
와인황새치|와인|glass|30,7.6,7.6|marlin|5a1028,281018,d8b050|cork|4|🍷|와인,포도주,레드와인,화이트와인,wine,cabernet,merlot,chardonnay
위스키실러캔스|위스키|glass|27,9,9|coel|b86818,3a2010,e8c060|cork|5|🥃|위스키,보드카,브랜디,whisky,whiskey,bourbon,vodka,brandy
샴페인돛새치|스파클링와인|glass|31,8.5,8.5|marlin|1c4a30,e8d080,f0e0a0|cork,bubbles|4|🍾|샴페인,스파클링와인,모스카토,champagne,prosecco,sparkling wine
비타민음료쏠배|비타민음료|glass|11,4.2,4.2|lion|f0c010,804010,e83020|cap|2|💊|비타500,박카스,비타민음료,vitamin drink,비타민워터,혼합음료
#라면·면
불꽃라면잉어|봉지라면|bag|17,12,4|carp|d8201c,f8d048,181818|noodles,chili|2|🍜|라면,신라면,열라면,진라면,안성탕면,삼양라면,ramen,instant noodles,ramyun,noodle soup,유탕면
짜장흑상어|짜장라면|bag|17,12,4|shark|3a2014,e8d0a0,58a038|noodles,egg|3|🫓|짜장라면,짜파게티,짜장,짜왕,진짜장,jajang,black bean noodle
핵매운쏠배감펭|매운볶음면|bag|17,12,4|lion|141214,e83018,ff7a18|noodles,flame|4|🔥|불닭볶음면,볶음면,핵불닭,매운+볶음면,buldak,hot chicken,spicy noodle
비빔면돔|비빔면|bag|17,12,4|discus|28a8b8,e83828,f8f0d8|noodles,chili|2|🥢|비빔면,팔도비빔면,배홍동,쫄면,비빔국수
해물우동가오리|해물우동라면|bag|17,12,4|ray|e87818,f8e8c0,206850|noodles,kelp|3|🍲|너구리,해물라면,우동라면,오징어짬뽕,seafood noodle
짬뽕문절|짬뽕라면|bag|17,12,4|grouper|c02810,f8b070,2a2a30|noodles,chili|2|🌶️|짬뽕,진짬뽕,참깨라면,champon
컵라면풍선복|컵라면|cup|11,9.5,9.5|puffer|e02820,fff4e0,f8c828|noodles,chopsticks,lidpeel|2|🍜|컵라면,컵누들,큰사발,사발면,cup noodle,cup ramen,왕뚜껑,육개장사발면,용기면,라면+컵,신라면컵,면+컵
왕사발면거북복|왕사발면|bowl|15,8.5,15|puffer|f05020,f8f0dc,306a38|noodles,chopsticks,lidpeel|3|🥣|큰사발면,사발면+큰,big bowl noodle
쌀국수실장어|쌀국수|bowl|15,8.5,15|eel|e8dcc0,68a848,d83828|noodles,leaf|2|🍜|쌀국수,베트남쌀국수,rice noodle,pho
우동통통장어|생우동|pouch|20,14,4|eel|f4ead0,a86c30,c83828|noodles|2|🍥|우동,생우동,udon,가쓰오우동
메밀소바학꽁치|메밀소바|pouch|22,12,3|gar|6a5a4c,c8b8a0,309050|noodles|2|🥢|소바,메밀국수,냉모밀,막국수,soba,buckwheat noodle
냉면빙어|냉면|pouch|22,14,4|salmon|78b8d8,f0f8fc,e04040|noodles,ice,egg|2|🧊|냉면,물냉면,동치미냉면,naengmyeon,cold noodle
소면실고기|소면|stick|24,5,5|eel|fff6e0,d8c090,d83030|noodles|1|🍝|소면,국수,중면,칼국수,wheat noodle,somyeon
스파게티바늘치|스파게티면|stick|27,5,5|gar|e8c050,fff0b8,2050a0|noodles|2|🍝|스파게티,파스타,링귀네,페투치네,spaghetti,pasta,linguine
마카로니소라치|마카로니|bag|20,13,5|carp|f0b830,fff0c8,d04020|macaroni|2|🧀|마카로니,펜네,푸실리,macaroni,penne,fusilli
당면투명장어|당면|bag|30,9,4|eel|b8b8b0,f0f0ec,683028|noodles|1|🫙|당면,잡채,glass noodle,vermicelli
떡볶이홍민어|떡볶이|cup|10,9,9|carp|e03818,fff0e4,f8b020|ricecake,lidpeel|2|🍢|떡볶이,컵떡볶이,요뽀끼,tteokbokki,topokki
#과자
새우스낵진새우치|새우스낵|bag|28,19,7|carp|e04028,f8d0a0,f8f0e0|crackers,shrimp|2|🍤|새우깡,새우스낵,새우칩,shrimp chips,prawn cracker,shrimp cracker,새우+스낵
감자칩광어|감자칩|bag|28,19,7|floun|f8c818,fff0b0,c03020|chips|1|🥔|감자칩,포테토칩,포카칩,수미칩,칩포테토,potato chips,potato crisps,lay's,crisps,감자+스낵
통감자칩갈치|통감자칩|roll|23,7.5,7.5|barra|d82828,f8e0a0,f8c820|chips,lid|2|🥔|프링글스,통감자칩,예감,pringles,stacked chips
양파링도넛복|양파스낵|bag|28,19,7|puffer|f0b048,a85a20,7a9a30|rings|1|🧅|양파링,어니언링,onion ring
고래과자새끼고래|해물모양과자|box|15,11,5|whale|3088d0,f8dca8,f86050|crackers|2|🐳|고래밥,해물과자,fish cracker,goldfish crackers
오징어스낵꼴뚜치|오징어스낵|bag|26,18,6|barra|b05030,f0d0a0,e8e0d0|crackers|2|🦑|오징어땅콩,오징어집,오징어칩,squid snack
고깔콘뿔상어|꼬깔콘|bag|28,19,7|shark|f0a820,fff0c0,c83018|cones|2|🎉|꼬깔콘,콘스낵,bugles,corn snack
옥수수콘칩우럭|콘칩|bag|28,19,7|grouper|e8b020,f8e8a8,308840|chips|1|🌽|콘칩,콘칲,나초,도리토스,corn chips,tortilla chips,nacho,doritos
바나나스낵초승치|바나나맛스낵|bag|28,19,7|sunfish|f8d828,fff8c8,8a5a20|crackers|2|🍌|바나나킥,바나나+스낵
치즈볼금눈복|치즈볼|bag|26,18,8|puffer|f89818,ffe098,d83818|balls|1|🧀|치즈볼,치토스,cheetos,cheese puffs,cheese ball
팝콘구름복|팝콘|bag|26,18,10|puffer|e82c30,fffaf0,f8d050|popcorn|2|🍿|팝콘,popcorn
건빵장갑어|건빵|bag|22,14,5|coel|a07840,e8c888,506030|crackers|1|🪖|건빵,hardtack
뻥튀기만월개복치|뻥튀기|disc|24,24,2|sunfish|f4e8cc,d8c090,c87838|rice|2|🌕|뻥튀기,쌀과자,쌀튀밥,라이스칩,rice cracker,rice cake snack
센베전병넙치|센베|disc|12,12,2|floun|c88838,f0d8a0,1c3020|sesame|2|🍘|센베,전병,김+전병,senbei
초코파이둥근돔|초코파이|box|22,14,6|discus|c02020,5a3018,f8f0e0|drip,marshmallow|2|🍫|초코파이,몽쉘,오예스,초코케이크,choco pie
크래커방패치|크래커|box|20,10,5|discus|e8c070,fff0cc,2858b0|crackers|1|🫓|크래커,에이스,참크래커,제크,비스킷,cracker,ritz,saltine,과자류,과자
샌드쿠키얼룩말돔|크림샌드쿠키|box|20,8,5|discus|1a1a24,f4f4f8,2860c0|cookies|2|⚫|오레오,샌드쿠키,크림샌드,쿠키샌드,sandwich cookie,oreo
버터쿠키금정어|버터쿠키|box|18,18,7|carp|2050a0,f0c878,d8a030|cookies|2|🍪|쿠키,버터쿠키,버터링,칙촉,cookies,butter cookies,shortbread
초코칩곰보쿠키복|초코칩쿠키|box|20,10,5|puffer|c89050,5a3018,e84030|cookies,chocochip|2|🍪|초코칩,초코칩쿠키,촉촉한초코칩,chocolate chip
웨하스층층어|웨하스|box|18,7,5|gar|f0a8b0,f8e0b0,c84060|layers|1|🧇|웨하스,웨이퍼,wafer
막대과자빼빼실치|초코막대과자|box|15,8,2|gar|c82020,5a3018,f8e0b0|sticks|2|🥢|빼빼로,막대과자,포키,pocky,pepero,chocolate stick
프레첼매듭장어|프레첼|bag|22,15,6|eel|8a4a18,f0d8b0,f8f8f0|pretzel|2|🥨|프레첼,프레즐,pretzel
동글초코공복|초코볼과자|box|16,11,4|puffer|b02828,7a4420,f8e0b0|balls|1|⚾|홈런볼,초코볼과자
땅콩강정메기|땅콩강정스낵|bag|26,17,6|cat|b87028,f0c878,b02820|nuts|1|🥜|맛동산,땅콩강정,약과,유과,한과
별사탕건어|별모양과자|bag|22,15,6|flying|f8b830,fff0c0,4060c8|stars|2|⭐|별뽀빠이,뽀빠이,별과자,라면땅
김과자망토가오리|김스낵|box|20,14,4|manta|16301c,3a6038,e8c040|seaweed|2|🌿|김스낵,김부각,seaweed snack,laver snack
견과류도토리치|믹스넛|pouch|16,11,4|carp|a06830,f0d8b0,508038|nuts|2|🌰|견과류,믹스넛,하루견과,아몬드,호두,캐슈넛,mixed nuts,almonds,walnuts,cashew,견과류가공품,땅콩 또는 견과류가공품
땅콩표주박치|땅콩|bag|20,13,5|gold|d8a058,f8e8c0,b83020|nuts|1|🥜|땅콩,볶음땅콩,peanuts
육포칼상어|육포|pouch|18,13,2|shark|6a1c14,b04828,181410|jerky|3|🥩|육포,비프저키,jerky,건포류,황태포,쥐포,노가리
시리얼바은어|시리얼바|box|15,13,4|salmon|c88838,f8e8c0,50a040|oats|1|🌾|시리얼바,에너지바,프로틴바,닥터유,granola bar,protein bar,energy bar
젤리곰쏘가리|젤리|bag|17,12,3|grouper|e83868,ffd848,38b058|gummies|2|🐻|젤리,구미,하리보,마이구미,왕꿈틀이,gummy,gummies,haribo,jelly candy,gummy candy,gummi candies,젤리류
#초콜릿·사탕
판초콜릿가자미|판초콜릿|slab|16,1,7.5|floun|5a2c14,8a5028,e8b838|chocoblocks|2|🍫|초콜릿,판초콜릿,가나초콜릿,밀크초콜릿,허쉬,chocolate bar,milk chocolate,chocolate,hershey,초콜릿류,초콜릿가공품
다크초코심해아귀|다크초콜릿|slab|16,1,7.5|angler|24100a,5a2c18,c8a040|chocoblocks|3|🌑|다크초콜릿,카카오+%,드림카카오,dark chocolate
화이트초코흰돌치|화이트초콜릿|slab|16,1,7.5|ray|fff4dc,e8d0a0,e0a830|chocoblocks|3|🤍|화이트초콜릿,white chocolate
초코바창꼬치|초코바|bag|12,3.5,2.5|barra|6a2c14,c03028,f0d8a0|nuts|2|🍫|초코바,스니커즈,자유시간,핫브레이크,트윅스,snickers,chocolate bar nougat,twix,mars bar
알초코무지개치|알초콜릿|bag|18,12,3|discus|5a2a14,f04040,40a0f0|candies|2|🌈|엠앤엠즈,알초콜릿,m&m,스키틀즈,skittles,candy coated
물방울초코복|방울초콜릿|bag|18,12,4|puffer|b8bcc8,7a4a28,d8d8e8|kisses|2|💧|키세스,kisses,방울초콜릿
금박초코비늘돔|헤이즐넛초콜릿|box|15,7.5,5|coel|d8a838,6a3818,b02020|goldballs|4|🟡|페레로로쉐,헤이즐넛초콜릿,ferrero,truffle,트러플초콜릿
막대사탕해마치|막대사탕|ball|4,3.2,3.2|gold|f03878,fff0f4,40b0e8|lolly|1|🍭|막대사탕,츄파춥스,롤리팝,lollipop,chupa chups
박하사탕은어|박하사탕|bag|18,12,4|salmon|58c8c0,f4fffc,2080a0|candies|1|🍬|박하사탕,민트캔디,목캔디,mint candy,peppermint
홍삼캔디붉바리|홍삼캔디|bag|20,14,5|grouper|981818,e0a050,d8b048|candies|1|🍬|홍삼캔디,인삼캔디,ginseng candy
과일사탕쏨팽이|과일사탕|bag|18,12,4|lion|f84870,f8d840,48c060|candies|1|🍬|사탕,캔디,자두맛캔디,알사탕,청포도사탕,hard candy,candy,candies,캔디류
카라멜사각쥐치|카라멜|box|8,6,2|discus|c87828,f8d8a0,683010|candies|1|🟧|카라멜,캬라멜,밀크카라멜,마이쮸,새콤달콤,츄잉캔디,caramel,chewy candy,toffee
껌딱지빨판어|껌|box|7.3,2,1.2|flying|38b060,f0fcf0,2058b0|sticks|1|🫰|껌,자일리톨,풍선껌,롯데껌,chewing gum,gum,bubble gum,xylitol
마시멜로솜복어|마시멜로|bag|22,15,7|puffer|f8b8d0,fffafc,88c8f0|marshmallow|1|☁️|마시멜로,마시멜로우,marshmallow
솜사탕해파리치|솜사탕|cup|16,13,13|gold|f8a0d0,c8e0ff,f060a0|fluff|2|🩷|솜사탕,cotton candy
양갱곰치|양갱|box|10,3.5,2|eel|3a1a18,8a4a38,d8a840||1|🟫|양갱,연양갱,red bean jelly,yokan
#아이스크림
콘아이스황새|콘아이스크림|cone|19,6.5,6.5|marlin|d8a058,fff4e0,6a3418|creamswirl,nuts|2|🍦|콘아이스크림,월드콘,부라보콘,구구콘,ice cream cone,cornetto
하드바살치|막대아이스크림|box|15,6,2.5|salmon|50a8e8,f0f8ff,f05080|popstick,ice|1|🍡|아이스바,하드,스크류바,죠스바,돼지바,popsicle,ice pop,ice cream bar,빙과,빙과류
메론바풀잉어|메론맛아이스바|box|15,6,2.5|carp|88c848,f4f8d0,389030|popstick|1|🍈|메로나,메론+바,melon bar
컵아이스펭귄복|컵아이스크림|cup|8,9,9|puffer|f0d8a8,7a2838,c02840|creamswirl,spoon|3|🍨|아이스크림,컵아이스크림,투게더,하겐다즈,배스킨라빈스,ice cream,haagen,gelato,아이스크림류
빙수설인어|팥빙수|cup|9,11,11|angler|f4faff,8a2828,f8c0d0|ice,cherry|3|🍧|팥빙수,빙수,shaved ice
붕어빵아이스|붕어모양아이스|bag|15,9,3.5|carp|d89848,f8e8c8,8a3820|creamswirl|3|🐟|붕어싸만코,붕어빵,taiyaki
찰떡아이스모찌복|찰떡아이스|box|11,6,3.5|puffer|f8ece4,e8c8d0,b84858|marshmallow|2|🍡|찰떡아이스,모찌아이스,mochi ice cream
쮸쮸바갈치|튜브아이스|tube|20,4,3|oar|e8385c,ffd0d8,38a8e0|ice|1|🧃|쮸쮸바,폴라포,탱크보이,빠삐코,설레임,ice slush
아이스샌드가자미|샌드아이스크림|slab|11,3,7|floun|4a2a1c,fff4e0,c89858|layers|2|🥪|아이스크림샌드,빵또아,ice cream sandwich
얼음빙산고래|각얼음|bag|32,24,14|whale|a0d8f8,f0fbff,3888d0|ice|3|🧊|얼음,각얼음,돌얼음,ice cubes,ice bag
#유제품
흰우유벨루가|흰우유|gable|20,7,7|whale|f8fcff,d0e4f8,2068c8|cowspots|1|🥛|우유,흰우유,멸균우유,milk,whole milk,semi-skimmed milk,시유
초코우유흑고래|초코우유|gable|11,6,6|whale|7a4424,f0dcc0,381c10|straw,drip|2|🍫|초코우유,초코+우유,초콜릿우유,쿠키앤초코,chocolate milk,chocolate+milk,가공유,가공유류
딸기우유분홍돔|딸기우유|gable|11,6,6|discus|f8a0b8,fff0f4,d83850|straw,berry|2|🍓|딸기우유,딸기+우유,strawberry milk,strawberry+milk
바나나우유단지복|바나나우유|jar|9.5,7,7|puffer|f8e070,fff8d8,48a048|straw|2|🍌|바나나우유,바나나맛우유,바나나+우유,banana milk,banana+milk
커피우유삼각치|커피우유|tri|12,10,7|discus|b88858,f8ecd8,583018|straw|2|🔺|커피우유,삼각커피,coffee milk
떠먹요거뭉치|떠먹는요거트|cup|7,7,7|gold|f8f4fc,f0a0c0,5878d0|lidpeel,berry,spoon|1|🍶|요거트,요플레,요구르트+떠먹,비요뜨,그릭요거트,yogurt,yoghurt,greek yogurt
요구르트꼬마치|마시는요구르트|glass|8,3.6,3.6|carp|f0c8a0,fff4e8,d83830|straw|1|🧃|야쿠르트,요구르트,불가리스,윌,yakult,probiotic drink,kefir,발효유,발효유류
슬라이스치즈넙치|슬라이스치즈|slab|9,1.5,9|floun|f8c830,fff0a0,2868c0|holes|1|🧀|슬라이스치즈,체다치즈,cheddar slices,cheese slices,cheddar
모짜렐라늘어난장어|모짜렐라|pouch|20,14,4|eel|fff8e8,f0d8a0,d83820|noodles|2|🧀|모짜렐라,피자치즈,mozzarella,shredded cheese
스트링치즈실뱀치|스트링치즈|stick|14,2.4,2|eel|fff4d8,f0d080,e85030|noodles|1|🧀|스트링치즈,string cheese
브리구멍달치즈복|치즈|disc|11,11,3.5|sunfish|f8d058,fff4d0,b83828|holes|3|🌕|치즈,까망베르,브리치즈,에멘탈,고다,크림치즈,cheese,brie,camembert,gouda,parmesan
버터황금방어|버터|box|11,6,4|tuna|f8d848,fff8d8,2858a0||2|🧈|버터,마가린,가염버터,butter,margarine
생크림구름고래|생크림|gable|16,7,7|whale|fffaf4,f8d8e0,c84060|creamswirl|2|🍥|생크림,휘핑크림,whipping cream,heavy cream
연유단물치|연유|tube|15,5,3|salmon|fff0d0,e84838,3858b8|drops|1|🐄|연유,가당연유,condensed milk
#빵·디저트
식빵네모돔|식빵|loaf|28,12,12|grouper|d89848,fff0d0,8a4a18|slices|1|🍞|식빵,토스트빵,통밀빵,호밀빵,bread,toast bread,sliced bread,sandwich bread
크루아상소용돌이장어|크루아상|caps|15,7,7|eel|d08830,f8dca0,8a4814|layers|2|🥐|크루아상,크로와상,croissant
단팥빵둥글치|단팥빵|disc|11,9,6|puffer|a86020,f0c078,3a1810|sesame|1|🥯|단팥빵,소보로,보름달빵,삼립빵,크림빵,red bean bun,bun,sweet bread,빵류
도넛구멍복|도넛|ring|10,10,4|puffer|f880a8,e8b060,fff080|sprinkles|2|🍩|도넛,도너츠,donut,doughnut
케이크잔치어|케이크|cup|12,16,16|discus|fff4ec,f0506c,f8d048|candle,berry,creamswirl|3|🎂|케이크,생크림케이크,치즈케이크,cake,birthday cake,cheesecake
롤케이크달팽이장어|롤케이크|roll|18,9,9|eel|e8b870,fff4e0,8a4820|creamswirl|2|🍥|롤케이크,카스테라,roll cake,castella
머핀버섯치|머핀|cup|8,8,8|puffer|a86830,5a3014,e83858|chocochip|1|🧁|머핀,컵케이크,muffin,cupcake
마카롱알록조개치|마카롱|disc|5,5,3|discus|f0a0c8,a0d8c0,fff0f4|layers|2|🩷|마카롱,macaron
푸딩탱글문어치|푸딩|cup|7,7,7|gold|f8d060,7a3c14,fff4d0|drip,lidpeel|2|🍮|푸딩,커스터드,pudding,custard,flan
핫도그닥스장어|핫도그|caps|17,5,5|eel|d88838,a83020,f8c820|popstick,drip|2|🌭|핫도그,콘도그,hot dog bun,corn dog
호떡불가오리|호떡|disc|11,11,2|ray|c87c30,f0d090,5a2c10|nuts|1|🥞|호떡,팬케이크,핫케이크,호떡믹스,pancake
만쥬병아리복|만쥬|box|18,12,4|puffer|f0c868,fff0c8,d88030|cookies|1|🐥|만쥬,호두과자,계란과자
샌드위치삼각상어|샌드위치|tri|17,10,7|shark|f8e8c8,58a838,e83828|slices,ham|2|🥪|샌드위치,sandwich
햄버거뚱보복|햄버거|disc|12,10,11|puffer|d08838,68a838,8a3818|sesame,ham|3|🍔|햄버거,버거,치즈버거,hamburger,burger
피자부채가오리|피자|disc|30,30,4|ray|e84828,f8d060,488838|pepperoni|3|🍕|피자,냉동피자,pizza
떡인절미갯장어|떡|box|18,11,4|eel|f0d8a0,fffaf0,88b058|ricecake|1|🍡|떡,인절미,가래떡,송편,찹쌀떡,떡국떡,rice cake,떡류
#즉석·냉동·통조림
참치캔참다랑어|참치캔|can|8.5,5,8.5|tuna|2858b0,f0d8c0,f0b020|pulltab|3|🐟|참치,참치캔,동원참치,살코기참치,tuna,canned tuna
캔햄분홍대구|캔햄|box|9,8,5|grouper|1c4898,f0a0a0,f8d030|pulltab,ham|2|🥩|스팸,캔햄,런천미트,리챔,spam,luncheon meat
고등어캔등푸른치|고등어통조림|can|11,7.4,7.4|tuna|2c4a70,c8d8e8,e84828|pulltab|2|🐟|고등어통조림,고등어,mackerel
꽁치캔학꽁치|꽁치통조림|can|11,7.4,7.4|gar|506888,d8e4f0,f07028|pulltab|2|🐟|꽁치통조림,꽁치,정어리,sardines,saury,anchovy
골뱅이소라곰치|골뱅이통조림|can|11,7.4,7.4|eel|b87838,f0d8b0,b02820|pulltab,spiral|3|🐚|골뱅이,번데기,whelk
옥수수캔노란복|옥수수통조림|can|11,7.4,7.4|puffer|f0c020,3a9040,fff0a0|pulltab,corn|1|🌽|옥수수통조림,스위트콘,sweet corn,corn
콩통조림알배기|콩통조림|can|11,7.4,7.4|carp|b83828,f0d0a0,508838|pulltab,beans|1|🫘|베이크드빈,콩통조림,강낭콩,병아리콩,baked beans,kidney beans,chickpeas,beans
복숭아캔홍조돔|복숭아통조림|can|11.5,8,8|discus|f8a058,fff0d8,e85068|pulltab,slice|2|🍑|복숭아통조림,황도,백도,후르츠칵테일,peaches in syrup,fruit cocktail
파인애플가시복|파인애플통조림|can|11.5,8,8|puffer|f0c028,58a030,b87820|pulltab,spikes,leafcrown|2|🍍|파인애플,pineapple
수프깡통메기|수프|can|10.5,6.8,6.8|cat|c82828,fff4e8,d8a840|pulltab,spoon|1|🥫|수프,스프,크림수프,캠벨,soup,campbell
즉석밥쌀복어|즉석밥|bowl|14,4.5,12|puffer|f0f4f8,d83830,d8c8b0|rice,lidpeel|1|🍚|햇반,즉석밥,오뚜기밥,컵반,instant rice,cooked rice
삼각김밥가마우럭|삼각김밥|tri|10,9,4|grouper|182c1c,f8f8f4,e84030|rice,seaweed|2|🍙|삼각김밥,주먹밥,onigiri
김밥줄무늬장어|김밥|roll|20,5,5|eel|16281a,f8f4ec,f0a020|rice,sesame|2|🍣|김밥,꼬마김밥,초밥,gimbap,kimbap,sushi
도시락보물상자게르치|도시락|box|24,17,5|coel|282828,d8b050,d83828|rice,ham|3|🍱|도시락,편의점도시락,lunch box meal,bento,즉석섭취식품
카레황금메기|카레|box|17,13,2.5|cat|f0a010,fff0c0,b83018|steam,carrot|1|🍛|카레,3분카레,카레가루,커리,curry
짜장소스먹장어|3분짜장|box|17,13,2.5|eel|301c14,e8c890,d84020|steam|1|🟤|3분짜장,짜장소스,춘장,짜장분말
미역국해초고기|즉석국|pouch|20,14,4|lion|285838,c8e0b8,e84830|seaweed,steam|1|🥘|미역국,육개장,사골곰탕,곰탕,북엇국,즉석국,된장국,갈비탕,broth,seaweed soup,즉석조리식품
죽흰수염메기|죽|bowl|12,7,12|cat|f8ecd0,b87838,488848|spoon,lidpeel|1|🥣|죽,전복죽,호박죽,본죽,porridge
만두주름복|만두|bag|30,22,7|puffer|f4e8d0,d83828,388848|dumplings|2|🥟|만두,비비고왕교자,교자,군만두,물만두,dumplings,gyoza,mandu,만두류
돈까스갑옷치|돈까스|bag|28,20,5|coel|d08830,f8e0b0,b83020|crumbs|2|🍖|돈까스,돈가스,치킨까스,냉동돈까스,cutlet,schnitzel
치킨너겟병아리상어|치킨너겟|bag|26,20,7|shark|e0a040,fff0c8,d82820|crumbs|2|🍗|치킨너겟,너겟,치킨,닭강정,핫윙,chicken nuggets,fried chicken,nuggets
소시지비엔나장어|소시지|pouch|18,13,4|eel|c04830,f8c8a8,f8d030|sausages|1|🌭|소시지,비엔나,프랑크,천하장사,맥스봉,sausage,frankfurter
베이컨줄무늬개구리치|베이컨|pouch|20,13,1.5|eel|d85848,ffe4d8,8a2820|stripes|2|🥓|베이컨,bacon
어묵꼬치치|어묵|pouch|22,14,3|barra|e8c890,b87838,d84828|sticks|1|🍢|어묵,오뎅,맛살,크래미,게맛살,fish cake,surimi,crab stick
냉동새우왕새우치|냉동새우|bag|24,17,5|mahi|f09078,ffe8dc,3080c0|shrimp,ice|2|🦐|냉동새우,새우살,칵테일새우,shrimp,prawns
감자튀김부채치|냉동감자튀김|bag|30,22,8|flying|d82820,f8d050,fff0b0|fries|2|🍟|감자튀김,냉동감자,프렌치프라이,french fries,frozen fries
피클초록가물치|피클|jar|13,8,8|gar|5a9038,d8e8a0,b0c8a0|bubbles|1|🥒|피클,오이피클,pickles,gherkins,절임식품,단무지
올리브옹치|올리브|jar|13,7,7|carp|708030,384018,c83028|bubbles|2|🫒|올리브,olives
#양념·소스
간장먹물오징어치|간장|pet|28,9,9|grouper|2c1410,8a3c1c,d83028|drops|1|🍶|간장,진간장,국간장,양조간장,soy sauce,shoyu
고추장불도깨비치|고추장|box|14,11,11|lion|c01c14,f8b0a0,181414|chili,flame|3|🌶️|고추장,초고추장,gochujang,chili paste
된장누렁쏘가리|된장|box|14,11,11|grouper|a87030,f0d8a8,508038|beans|2|🫘|된장,쌈장,청국장,미소된장,doenjang,miso,soybean paste
케첩홍다랑어|케첩|pet|20,8,5.5|tuna|d81c1c,f8d8d0,38a040|cap,drip|2|🍅|케첩,토마토케찹,케찹,ketchup
마요네즈백련어|마요네즈|tube|20,7.5,5.5|salmon|fff4d0,f8e080,d83028|cap|1|🥚|마요네즈,마요,mayonnaise,mayo
머스타드황줄깜정이|머스타드|pet|18,6.5,5|discus|f0b810,fff4b0,8a5a10|cap|1|🌭|머스타드,겨자,허니머스타드,mustard
핫소스독침쥐치|핫소스|glass|14,3.8,3.8|lion|d02c18,f8e8d8,28783c|flame|3|🔥|핫소스,타바스코,스리라차,칠리소스,hot sauce,tabasco,sriracha,chili sauce
식초새콤숭어|식초|pet|25,7.5,7.5|salmon|d8c060,fff8dc,60a040|slice|1|🍏|식초,사과식초,홍초,vinegar
참기름황금뱀장어|참기름|glass|20,6,6|eel|9a5014,f0c868,d83828|sesame|2|🫙|참기름,들기름,sesame oil
식용유기름상어|식용유|pet|27,9,9|shark|f0c838,fff8d0,308840|drops|2|🌻|식용유,콩기름,카놀라유,포도씨유,해바라기유,cooking oil,vegetable oil,canola oil,sunflower oil,식용유지,혼합식용유
올리브유녹금치|올리브유|glass|28,7,7|arow|607828,d8d088,303818|leaf,drops|3|🫒|올리브유,올리브오일,olive oil
굴소스조개치|굴소스|glass|19,6.5,6.5|coel|4a2418,e8b878,d8a030|shell|2|🦪|굴소스,액젓,까나리액젓,멸치액젓,oyster sauce,fish sauce
돈까스소스멧돼지치|스테이크소스|glass|19,6.5,6.5|cat|501c10,e0a868,c83020|drip|1|🍖|돈까스소스,스테이크소스,바베큐소스,불고기양념,갈비양념,steak sauce,bbq sauce,barbecue sauce,marinade,소스류
드레싱샐러드놀래미|샐러드드레싱|glass|20,6,6|mahi|a0c848,fff8e0,e88830|leaf|1|🥗|드레싱,오리엔탈드레싱,발사믹,salad dressing,dressing
파스타소스토마치|파스타소스|jar|17,8.5,8.5|grouper|c82818,f8c890,388838|leaf|2|🍝|파스타소스,스파게티소스,토마토소스,크림소스,pasta sauce,tomato sauce,marinara
소금결정치|소금|bag|22,14,5|discus|60a8d8,ffffff,2060a0|crystals|1|🧂|소금,천일염,맛소금,꽃소금,salt,sea salt,식염
설탕달콤백어|설탕|bag|26,16,8|carp|f0f4fc,f8a0c0,3078d0|crystals|1|🍚|설탕,백설탕,흑설탕,올리고당,sugar,brown sugar
후추점박이복|후추|can|9,5,5|puffer|3a3430,c8b8a0,d83828|holes|1|⚫|후추,순후추,pepper,black pepper
고춧가루붉은쏨뱅이|고춧가루|pouch|22,15,5|lion|c82010,f8a080,3a7828|chili|2|🌶️|고춧가루,태양초,chili powder,red pepper powder
조미료감칠돔|조미료|pouch|17,12,4|discus|c83020,f8e8c8,e8b030|crystals|1|🧂|다시다,미원,조미료,치킨스톡,연두,seasoning,stock cube,bouillon,복합조미식품
꿀단지황금벌복|꿀|jar|13,8,8|puffer|e89c10,fff0b0,3a2410|drip,bee|3|🍯|꿀,벌꿀,아카시아꿀,메이플시럽,시럽,honey,maple syrup,syrup
딸기잼루비치|잼|jar|11,7.5,7.5|gold|c81838,f8d0d8,388838|berry|1|🍓|잼,딸기잼,블루베리잼,마멀레이드,jam,marmalade,strawberry jam,잼류
땅콩버터뻑뻑복|땅콩버터|jar|11,8,8|puffer|b87830,f8dca8,d82828|nuts|2|🥜|땅콩버터,피넛버터,peanut butter
초코스프레드진흙메기|초코스프레드|jar|12,8,8|cat|5a2814,f8f0e8,d82020|drip|2|🍫|누텔라,초코스프레드,악마의잼,nutella,hazelnut spread,chocolate spread
와사비눈물치|와사비|tube|13,4,3|flying|78b838,f0f8d8,206828||2|🟩|와사비,생와사비,연겨자,wasabi,horseradish
#곡물·신선
쌀가마고래상어|쌀|bag|60,40,14|whale|f4ead0,d8a840,488838|rice|3|🌾|쌀,백미,현미,쌀+20kg,쌀+10kg,rice,white rice
잡곡알록치|잡곡|pouch|24,15,7|carp|a87848,e8d0a8,683848|beans|1|🌾|잡곡,혼합곡,귀리,보리쌀,퀴노아,렌틸콩,oats,oatmeal,quinoa,lentils
밀가루분칠복|밀가루|bag|24,15,8|puffer|fcfaf4,e0c890,3868b0|crystals|1|🌾|밀가루,부침가루,튀김가루,빵가루,flour
시리얼호랑이돔|시리얼|box|30,20,7|lion|2060c0,f8c030,e83020|cereal|2|🥣|시리얼,콘푸로스트,첵스,그래놀라,후레이크,cereal,corn flakes,granola,muesli,시리얼류
달걀판알부자치|계란|box|30,7,15|puffer|d8a878,f8ead8,f0c030|eggs|2|🥚|계란,달걀,특란,유정란,eggs,egg
두부네모광어|두부|box|11,5,9|floun|fcf8ec,e8dcc0,48a058||1|⬜|두부,순두부,연두부,tofu
콩나물실타래치|콩나물|bag|24,16,6|eel|f8ecb0,fffce8,d8b830|noodles|1|🌱|콩나물,숙주나물,bean sprouts
김치발그레쏘가리|김치|pouch|24,17,8|grouper|d83820,f8d0a0,68a040|leaf,chili|3|🥬|김치,포기김치,깍두기,총각김치,볶음김치,kimchi
구운김망토치|조미김|box|20,8,5|manta|14281a,3c6c40,e8b830|seaweed|1|🟩|김,조미김,구운김,도시락김,돌김,laver,seaweed,nori,김자반
사과붉은볼락|사과|ball|9,8.5,8.5|puffer|d82420,f8d880,489030|stem,leaf|1|🍎|사과,부사,홍로,apple
바나나초승달치|바나나|banana|20,4.5,4|sunfish|f8d828,fff0a0,6a5018|stem|1|🍌|바나나,banana
귤감귤복|감귤|ball|7,6,7|puffer|f88818,f8c060,489030|stem,leaf|1|🍊|감귤,귤,오렌지,한라봉,orange,mandarin,clementine
수박줄무늬대왕복|수박|ball|28,26,26|puffer|2c7a34,143c1c,e83840|stem|3|🍉|수박,watermelon
딸기씨앗돔|딸기|egg|5,4,4|discus|e02838,f8d870,48a038|leafcrown,seeds|1|🍓|딸기,strawberries,strawberry
포도송이알치|포도|box|18,11,10|carp|5a2890,a878d8,50983c|grapes,stem|2|🍇|포도,샤인머스캣,거봉,grapes
고기마블링상어|소고기|box|22,3.5,16|shark|c02830,f8e0dc,7a1018|stripes|3|🥩|소고기,한우,삼겹살,돼지고기,닭가슴살,불고기,beef,pork,chicken breast,steak
버섯갓머리복|버섯|bag|18,13,6|puffer|d8c0a0,fff8ec,8a6038|mushroom|1|🍄|버섯,새송이,팽이버섯,표고버섯,mushrooms,mushroom
고구마자주장어|고구마|caps|18,7,7|eel|a03858,f0c060,5a1c30|leaf|1|🍠|고구마,감자,sweet potato,potatoes
당근주홍창치|당근|cone|20,4.5,4.5|marlin|f07818,f8b060,489038|leafcrown|1|🥕|당근,오이,carrot,cucumber
#건강·의약
비타민알약복|비타민|jar|11,6,6|puffer|f0a818,fff4d8,e84820|pills,cap|2|💊|비타민,멀티비타민,비타민c,비타민d,종합비타민,오메가3,vitamin,vitamins,supplement,omega-3,multivitamin,건강기능식품,영양제
유산균꼬물치|유산균|box|14,10,6|gold|58b8e0,f0faff,f08098|pills|2|🦠|유산균,프로바이오틱스,락토핏,probiotics,lactobacillus
홍삼스틱붉은갯장어|홍삼|box|22,16,7|coel|a01818,d8b050,3a1410|roots|4|🌿|홍삼,홍삼정,인삼,정관장,red ginseng,ginseng
프로틴근육참치|프로틴 파우더|jar|26,18,18|tuna|181a20,e83028,d8d8e0|scoop|4|💪|프로틴,단백질보충제,웨이,헬스보충제,protein powder,whey protein
감기약콜록치|감기약|box|11,6,2|carp|e84858,f4f4f8,3888d0|pills|1|🤧|감기약,판콜,판피린,해열제,타이레놀,진통제,cold medicine,acetaminophen,ibuprofen,pain relief
소화제까스복|소화제|glass|9,3.8,3.8|puffer|3a8a40,e8d8a8,c83020|bubbles|1|🫃|소화제,활명수,베아제,훼스탈,위장약,antacid
밴드반창고넙치|반창고|box|10,7,3|floun|f0c8a0,fff0e0,e84848|bandage|1|🩹|반창고,밴드,대일밴드,bandage,band-aid,adhesive bandages
파스후끈가오리|파스|bag|14,10,1|ray|f8f0e0,e84030,38a068|bandage|1|🔥|파스,신신파스,케토톱,쿨파스,pain patch
마스크하얀만타|마스크|box|19,9,11|manta|f0f6fc,90c8f0,4878b0|earloop|1|😷|마스크,kf94,덴탈마스크,face mask,surgical mask
손소독제투명젤리치|손소독제|pump|17,6,6|gold|a8e0f0,f0fcff,3088c8|pump,bubbles|1|🧴|손소독제,손세정제,hand sanitizer,sanitizer
체온계바늘고기|체온계|stick|13,2.2,1.4|gar|f4f8fc,48b8d0,e84848|screen|2|🌡️|체온계,혈압계,thermometer,blood pressure monitor
#욕실·위생
칫솔솔등치|칫솔|stick|19,1.6,1.4|gar|38a0e8,f4faff,f05080|bristles|1|🪥|칫솔,전동칫솔,toothbrush
치약민트고등어|치약|tube|18,5,4|tuna|f0f8fc,28a8c0,e83038|cap,pastewave|1|🦷|치약,페리오,2080,죽염치약,toothpaste
가글푸른물결치|가글|pet|21,8,6|discus|20b8c8,d8fcff,1868a0|cap,drops|1|💙|가글,리스테린,구강청결제,mouthwash,listerine
샴푸거품돌고래치|샴푸|pump|24,8.5,6|whale|5838a0,e8d8f8,f0b8d0|pump,bubbles|2|🧴|샴푸,shampoo
린스비단잉어|린스|pump|24,8.5,6|carp|f0a0b8,fff4f0,b05078|pump|1|🎀|린스,컨디셔너,트리트먼트,헤어팩,conditioner,hair treatment,hair mask
바디워시향기돔|바디워시|pump|25,9,6|discus|48b8a0,e8fcf4,f8d870|pump,bubbles|1|🛁|바디워시,바디클렌저,샤워젤,body wash,shower gel
비누미끌복|비누|loaf|9,3.5,6|puffer|f0d0e0,fffafc,b888d0|bubbles|1|🧼|비누,세숫비누,soap,bar soap
폼클렌징구름송어|폼클렌징|tube|17,5.5,4|salmon|a0d8e8,ffffff,58a8c8|cap,foam|1|🫧|폼클렌징,클렌징폼,세안제,클렌징,face wash,cleanser,facial cleanser
화장지두루마리복|두루마리 휴지|roll|11,11,11|puffer|fcfaf8,e8e0e8,88a8e0|paperflap|1|🧻|화장지,두루마리,휴지,크리넥스,toilet paper,bath tissue,toilet tissue
화장지대가족고래|화장지 30롤|bag|65,45,33|whale|f8f8fc,b8d0f0,5878d0|rolls|3|🧻|화장지+30롤,화장지+24롤,두루마리+30,toilet paper 24
키친타월수건치|키친타월|roll|23,11,11|cat|f4f8f0,88c060,e8a030|paperflap|1|🧻|키친타월,키친타올,paper towel,paper towels
갑티슈나풀만타|갑티슈|box|23,9,12|manta|f0c8d8,fffafc,b87898|tissue|1|🤧|티슈,갑티슈,미용티슈,facial tissue,tissue,kleenex
물티슈촉촉가오리|물티슈|slab|20,6,10|ray|a8e0f0,f8fdff,48a8d0|lidflap,tissue|1|💧|물티슈,아기물티슈,wet wipes,baby wipes,wipes
면도기칼날상어|면도기|stick|14,2.5,4|hammer|1a2430,40a0e0,c8d0d8|razor|3|🪒|면도기,질레트,면도날,razor,shaver blades,gillette
면봉솜방망이치|면봉|roll|8,8,8|puffer|f8fafc,80c0e8,f0a0b8|swabs|1|🩵|면봉,화장솜,cotton swabs,q-tips,cotton pads
생리대날개치|생리대|bag|20,17,7|flying|f8b8d0,fff8fb,b868b8|wingsoft|1|🌸|생리대,팬티라이너,탐폰,sanitary pads,pads,tampons
기저귀뽀송복|기저귀|bag|42,30,20|puffer|a8d8f8,fffefa,f8d050|ribbon|2|👶|기저귀,하기스,팸퍼스,팬티기저귀,diapers,nappies,pampers
수건보들가오리|수건|slab|40,4,30|manta|78b8b0,f0faf8,3a7870|fringe|1|🧺|수건,타월,목욕수건,towel,bath towel
샤워볼망사복|샤워볼|ball|12,12,12|puffer|f078b0,ffd8ec,a040a0|fluff|1|🫧|샤워볼,때밀이,이태리타월,shower puff,loofah
헤어드라이어돌풍치|헤어드라이어|appl|24,20,9|archer|d83878,2a2a34,e8e8f0|nozzle,vent,cable|3|💨|헤어드라이어,드라이기,고데기,hair dryer,hair straightener,blow dryer
빗참빗돔|빗|stick|22,5,2|lion|7a4824,d8a868,3a2010|bristles|1|🪮|헤어브러쉬,빗,hair brush,comb
#화장품
립스틱주홍창치|립스틱|stick|8,2,2|marlin|181818,d01838,d8b050|lipstick|3|💄|립스틱,립밤,틴트,립글로스,lipstick,lip balm,lip gloss,lip tint,chapstick
쿠션팩트반짝복|쿠션 팩트|disc|8.5,8.5,2.8|discus|f0c8b8,fff4f0,d8a070|mirror|3|🪞|쿠션,팩트,파우더팩트,파운데이션,비비크림,cushion,foundation,compact powder,bb cream
마스카라속눈썹치|마스카라|stick|13,1.9,1.9|gar|141418,c83878,d8b050|lashes|2|👁️|마스카라,아이라이너,mascara,eyeliner
아이섀도무지개나비치|아이섀도|slab|13,1.5,8|discus|c878a8,f0b888,7858b8|palette|3|🎨|아이섀도,아이섀도우,블러셔,eyeshadow,eye shadow,blush
매니큐어빤짝망둥어|매니큐어|glass|7.5,3,3|carp|e02860,f8c0d8,181818|cap,glitter|2|💅|매니큐어,네일,nail polish
향수보석천사돔|향수|perfume|10,6,3.5|discus|c8a0e0,f8f0ff,d8b050|gem,atomizer|4|🌸|향수,오드퍼퓸,오드뚜왈렛,perfume,eau de parfum,eau de toilette,cologne,fragrance
스킨토너물빛은어|스킨 토너|glass|16,4.8,4.8|salmon|90d0e0,f4fdff,3890b0|cap,drops|1|💧|스킨,토너,화장수,toner
로션보들송어|로션|pump|18,6,6|salmon|f8f0e8,f0c8c0,b88878|pump|1|🧴|로션,에센스,세럼,앰플,바디로션,lotion,serum,essence,body lotion,ampoule
수분크림탱탱복|수분크림|jar|5.5,7,7|puffer|58b8e8,f0fbff,b8c8d8|creamswirl|2|🫙|수분크림,크림,아이크림,영양크림,moisturizer,face cream,eye cream,cream
선크림태양쥐치|선크림|tube|14,5,3|sunfish|f8a820,fff8e0,3088d0|cap,sunrays|2|☀️|선크림,썬크림,선블록,자외선차단제,sunscreen,sunblock,spf
마스크팩하얀가면치|마스크팩|pouch|16,12,.6|ray|d8f0e8,f8fffc,48b090|drops|1|🧖|마스크팩,시트마스크,sheet mask,facial mask
핸드크림복숭아장어|핸드크림|tube|13,4,3|eel|f8b8a0,fff4ec,d86878|cap|1|🤲|핸드크림,풋크림,hand cream
염색약팔색조놀래미|염색약|box|17,8,6|mahi|7838a0,f0a030,28b0a0|stripes|2|🌈|염색약,헤어컬러,hair dye,hair color
헤어왁스곤두선쏠배|헤어왁스|jar|4.5,8,8|lion|1c1c24,b8b8c8,e85820|spikes|2|💈|헤어왁스,왁스,포마드,헤어젤,hair wax,pomade,hair gel
데오드란트쿨가물치|데오드란트|spray|15,5,5|barra|38a0c8,e8f8ff,1c3860|cap,puffcloud|1|❄️|데오드란트,데오도란트,deodorant,antiperspirant
#세제·청소
세탁세제거품고래|액체 세탁세제|jug|32,22,11|whale|2068d0,f8d838,e84030|handle,bubbles|3|🧺|세탁세제,액체세제,피죤,퍼실,laundry detergent,detergent,tide
가루세제눈꽃치|가루세제|box|28,20,10|puffer|2880e0,ffffff,f85038|crystals,handle|2|❄️|가루세제,분말세제,washing powder
섬유유연제꽃잉어|섬유유연제|jug|30,20,10|carp|f098c0,fff0f8,8858b0|handle,flower|2|🌷|섬유유연제,다우니,fabric softener
주방세제뽀드득치|주방세제|pump|25,9,6|discus|48b838,f8f8d0,f0c020|pump,bubbles|1|🍽️|주방세제,퐁퐁,트리오,자연퐁,dish soap,dishwashing liquid
락스백골상어|락스|jug|28,13,10|shark|f4f8fc,2878d0,e83028|handle|3|☠️|락스,유한락스,표백제,과탄산소다,bleach
욕실세정제총잡이치|욕실 세정제|spray|26,11,7|archer|f0582c,fff4e8,2878c8|trigger,foam|2|🔫|욕실세정제,곰팡이제거제,유리세정제,bathroom cleaner,glass cleaner,cleaner spray
방향제꽃향기천사치|방향제|jar|14,8,8|discus|b088d8,f8f0ff,58b078|flower|1|🌼|방향제,디퓨저,탈취제,페브리즈,air freshener,diffuser,febreze
살충제독안개복|살충제|spray|24,6.5,6.5|puffer|d82820,f8e028,181818|cap,puffcloud|3|🦟|살충제,에프킬라,모기약,모기향,insecticide,bug spray,insect repellent
수세미까칠성게복|수세미|loaf|11,3.5,7|puffer|f8d020,3a9048,f07828|bristles|1|🧽|수세미,스펀지,scouring pad,sponge,scrubber
고무장갑분홍손치|고무장갑|bag|34,20,3|flying|f06088,ffd0dc,c03060|fingers|2|🧤|고무장갑,니트릴장갑,위생장갑,rubber gloves,gloves disposable
쓰레기봉투검은만타|쓰레기봉투|roll|24,7,7|manta|24282c,687078,e8c030|tie|1|🗑️|쓰레기봉투,종량제봉투,비닐봉투,trash bags,garbage bags
빗자루꼬리긴갈치|빗자루|stick|90,6,8|oar|38a868,f0e0a0,d83838|broom|2|🧹|빗자루,밀대,대걸레,broom,mop
호일은빛갈치|알루미늄 호일|roll|31,5.5,5.5|oar|c8d0d8,f0f4f8,2868b8|sheet|2|✨|호일,쿠킹호일,알루미늄호일,aluminum foil,aluminium foil
랩투명은어|주방 랩|roll|31,5.5,5.5|salmon|b8e0f0,f4fcff,e84048|sheet|1|💠|랩,크린랩,위생랩,cling film,plastic wrap,food wrap
지퍼백물고기백|지퍼백|box|20,14,6|flying|3078d8,d8ecff,f0a020|zipper|1|🛍️|지퍼백,지퍼락,위생백,ziploc,zipper bags,freezer bags
#문구
연필뾰족동갈치|연필|hex|17.5,.8,.8|gar|f0b820,f8d8a8,e87080|pencil|1|✏️|연필,색연필,pencil,pencils,colored pencils
볼펜딸깍학꽁치|볼펜|stick|14.5,1.2,1.2|gar|f4f4f0,1c2028,2858c8|pentip,clip|1|🖊️|볼펜,모나미,젤펜,펜,ballpoint pen,gel pen,pen,pens
샤프심창꼬치|샤프|stick|14.5,1.1,1.1|marlin|2c60b8,c8d0d8,181818|pentip,clip|2|✒️|샤프,샤프심,만년필,mechanical pencil,fountain pen
형광펜네온테트라|형광펜|stick|13,2,1.5|barra|e8f820,30f8a0,f850b0|markertip,clip|2|🖍️|형광펜,하이라이터,highlighter
매직먹보문어치|유성매직|stick|14,1.8,1.8|cat|181818,e8e8e8,d82828|markertip|1|🖊️|매직,네임펜,보드마카,마커,marker,permanent marker,sharpie
크레파스무지개송어|크레파스|box|22,12,2.5|salmon|e83838,f8d028,3878e8|crayons|2|🖍️|크레파스,크레용,색종이,crayons
지우개말랑복|지우개|loaf|5.5,1.3,2.3|puffer|f8f8f8,3068c8,e84848||1|🤍|지우개,eraser
수정테이프하얀달팽치|수정테이프|disc|8,4,1.4|gold|68b8e8,ffffff,f07898|roller|1|📼|수정테이프,수정액,화이트,correction tape
공책줄무늬가오리|공책|slab|26,1,18|ray|3878c8,f8f8f0,e83838|pages,spiralbind|1|📓|공책,노트,스프링노트,연습장,notebook,notepad,옥스포드노트,무지노트,줄노트
다이어리열쇠만타|다이어리|slab|19,2.5,14|manta|883848,f0d8b0,d8b048|pages,strapband|3|📔|다이어리,플래너,diary,planner
포스트잇팔랑나비치|점착메모지|slab|7.6,1.5,7.6|ray|f8e858,f8a0c0,80d8f0|pages|1|🗒️|포스트잇,점착메모지,메모지,sticky notes,post-it
복사용지하얀대왕가오리|복사용지|slab|30,5,21|manta|ffffff,d0e0f0,3068c0|pages|2|📄|복사용지,a4용지,a4,copy paper,printer paper
풀끈적미꾸라지|딱풀|stick|10,2.8,2.8|eel|f0c818,e84028,f8f8f8|cap|1|🧴|딱풀,물풀,본드,순간접착제,glue stick,glue,super glue
가위집게상어|가위|slab|21,1.2,7.5|sawfish|e83838,c8d0d8,383840|scissors|3|✂️|가위,scissors
커터칼날치|커터칼|stick|15,2.2,1.2|flying|f0c020,c0c8d0,282830|blade|3|🔪|커터칼,커터,칼날,utility knife,cutter,box cutter
스테이플러악어치|스테이플러|slab|13,5,3|arow|2858a8,c8d0d8,181818|stapler|2|📎|스테이플러,호치키스,클립,펀치,stapler,staples
자눈금실갈치|자|slab|31,.4,3.5|oar|b8e0f0,f8f8f8,e84040|ruler|1|📏|30cm자,각도기,ruler,플라스틱자,눈금자,줄자 30cm
테이프돌돌복|투명테이프|ring|9,9,4.8|discus|f0d890,fff8d8,3888d0|sheet|1|🧻|테이프,스카치테이프,박스테이프,청테이프,tape,scotch tape,duct tape
물감팔레트놀래미|물감|tube|10,3,2|mahi|3050d0,f0c020,e03048|palette,cap|2|🎨|물감,아크릴물감,수채화,paint set,watercolor,acrylic paint
계산기숫자돔|계산기|slab|15,2,10|discus|30343c,a8c890,e87828|keys,screen|2|🧮|계산기,calculator
필통지퍼장어|필통|caps|21,6,6|eel|6048b0,d8d0f0,f8c838|zipper|1|👝|필통,파우치,pencil case,pouch
#책·미디어
만화책팔락만타|만화책|slab|18,1.6,12|manta|f84838,f8f0d8,2838a0|pages|2|💥|만화,코믹스,만화책,manga,comic,graphic novel
소설책고래|책|slab|21,2.2,14.5|whale|385878,f4ecd8,c8983c|pages|3|📖|책,소설,도서,에세이,시집,novel,book,paperback
문제집골치아픈혹돔|문제집|slab|27,2,20|grouper|e87820,f8f8f0,2858b0|pages|2|📚|문제집,참고서,수능,자습서,교과서,토익,workbook,textbook,study guide
그림책별빛가오리|그림책|slab|25,1,25|ray|f8c040,fff8e8,58a8d8|pages,stars|2|🌟|그림책,동화책,어린이책,picture book,children's book
잡지반들반들광어|잡지|slab|28,.8,21|floun|d83060,f8f0f0,181820|pages|1|📰|잡지,매거진,magazine
사전철갑상어|사전|slab|22,6,15|coel|7a1c24,f4e8c8,d8b048|pages|3|📕|사전,백과사전,성경,dictionary,encyclopedia,bible
음반빛나는개복치|음악 CD|disc|14,14,1|sunfish|c0c8d8,f0a8f0,60d8f0|cdhole,rainbow|3|💿|음반,cd,앨범,dvd,블루레이,audio cd,blu-ray,vinyl,soundtrack
게임팩픽셀돔|게임 타이틀|box|17,10.5,1.2|discus|e82028,f8f8f8,181820|pixels|4|🎮|게임타이틀,닌텐도게임,스위치게임,플스게임,video game,nintendo switch game,ps5 game,xbox game
#전자기기
스마트폰유리가오리|스마트폰|slab|16,.8,7.6|ray|14161c,4080f8,b8c0d0|lens,screen|4|📱|스마트폰,휴대폰,갤럭시,아이폰,smartphone,iphone,galaxy,cell phone,mobile phone
폰케이스갑옷복|폰케이스|slab|16.5,1.2,8|coel|48c0b0,f8d8e0,8858c8|lens,ring|1|📱|폰케이스,휴대폰케이스,강화유리,보호필름,phone case,screen protector
태블릿대왕가오리|태블릿|slab|25,.7,17|ray|c0c8d0,282c34,f088c0|lens,screen|4|📲|태블릿,아이패드,갤럭시탭,전자책리더,tablet,ipad,kindle,e-reader
노트북접이식만타|노트북|slab|34,1.9,23|manta|a8b0b8,1c1e24,58a8f8|keys,screen|5|💻|노트북,랩탑,맥북,그램,laptop,notebook computer,macbook,chromebook
모니터눈부신돔|모니터|screen|61,37,6|discus|14161c,58c8f8,8858f0|stand|4|🖥️|모니터,게이밍모니터,computer monitor,monitor
키보드딸깍가오리|키보드|slab|44,3.5,14|ray|24262e,58f0c0,f850a0|keys,cable|3|⌨️|키보드,기계식키보드,keyboard
마우스꼬리긴쥐치|마우스|mouse|12,4,6.5|ray|1c1e24,38c8f8,e8e8f0|wheelclick,cable|2|🖱️|마우스,무선마우스,게이밍마우스,mouse,wireless mouse,gaming mouse
이어폰콩나물실치|무선이어폰|box|6,5,2.2|gold|f8f8fc,d0d8e0,58a0f0|earbuds|3|🎧|이어폰,무선이어폰,에어팟,버즈,earbuds,earphones,airpods
헤드폰쌍둥이귀상어|헤드폰|disc|20,18,8|hammer|20222a,e8a040,888c98|headband|4|🎧|헤드폰,헤드셋,headphones,headset
스피커쿵쿵복|블루투스 스피커|roll|18,7,7|puffer|1c3048,f05838,38c8d8|speaker|3|🔊|스피커,블루투스스피커,사운드바,speaker,bluetooth speaker,soundbar
충전기번개뱀장어|충전기|box|5,4.5,2.8|eel|f4f6f8,38c860,2878e8|plug,bolt|2|🔌|충전기,고속충전기,어댑터,charger,power adapter,wall charger
케이블얽힌장어|충전케이블|stick|20,2,2|eel|f0f0f4,404450,38b8f0|cable|1|🔗|케이블,충전케이블,usb케이블,hdmi,cable,usb cable,lightning cable
보조배터리전기메기|보조배터리|slab|15,2.6,7|cat|282c38,58f880,e8e8f0|leds,bolt|3|🔋|보조배터리,파워뱅크,power bank,portable charger
건전지찌릿치|건전지|roll|5,1.45,1.45|barra|181818,d89038,e8c840|battery,bolt|1|🔋|건전지,배터리,aa,에너자이저,듀라셀,battery,batteries,alkaline battery
유에스비꼬마송사리|USB 메모리|slab|5.5,.8,1.8|flying|2848a8,c0c8d0,38d8a0|usbplug|2|💾|usb,usb메모리,sd카드,메모리카드,usb flash drive,flash drive,memory card,sd card
외장하드묵직넙치|외장하드|slab|11,1.3,8|floun|303440,58a8f0,c0c8d0|leds|3|💽|외장하드,ssd,하드디스크,hard drive,ssd drive,external hard drive
카메라외눈아귀|카메라|appl|13,9.5,7|angler|1a1a1e,c8c8d0,e83830|biglens,strap|5|📷|카메라,미러리스,dslr,digital camera,camera,action camera
손목시계톱니돔|손목시계|ring|10,10,4|discus|c0c8d0,1c2438,d8b048|dial,strapband|4|⌚|손목시계,시계,스마트워치,wristwatch,watch,smartwatch
게임기조이스틱상어|휴대용 게임기|slab|24,1.6,10|shark|28c0d8,f04858,1c1e26|joystick,screen|5|🎮|게임기,닌텐도스위치,플레이스테이션,엑스박스,game console,nintendo switch,playstation console,xbox console
게임패드박쥐가오리|게임패드|slab|15,6,10|manta|24262e,e8e8f0,5078f8|joystick,buttons|3|🕹️|게임패드,컨트롤러,듀얼센스,game controller,gamepad,controller
리모컨단추갈치|리모컨|slab|18,2,4.5|oar|24262c,e83838,b8b8c0|buttons|1|📺|리모컨,remote control
공유기안테나메기|와이파이 공유기|slab|22,4,15|cat|1c2028,48c0f0,e8e8f0|antennas,leds|3|📶|공유기,와이파이,router,wifi router,modem
웹캠부리부리복|웹캠|ball|9,6,6|angler|24262c,48a0f0,c0c0c8|biglens,cable|2|📹|웹캠,cctv,홈캠,webcam,security camera
블랙박스감시우럭|블랙박스|appl|11,6,4|grouper|1a1c22,e84040,888c98|biglens|2|🚘|블랙박스,dash cam,dashcam
드론날개만타|드론|appl|24,8,24|manta|e0e4e8,383c48,f07828|rotors,lens|5|🚁|드론,쿼드콥터,drone,quadcopter
프린터종이뱉는혹돔|프린터|appl|42,18,33|grouper|e8eaee,30343c,38a8e8|papertray,buttons|3|🖨️|프린터,복합기,토너카트리지,잉크카트리지,printer,ink cartridge,toner cartridge
멀티탭문어발메기|멀티탭|slab|35,4,6|cat|f4f4f0,e84838,a0a8b0|sockets,cable|2|🔌|멀티탭,콘센트,power strip,extension cord,surge protector
#가전
텔레비전만월고래|텔레비전|screen|123,71,8|sunfish|101218,40a0f8,e838a0|stand,antennas|5|📺|텔레비전,티비,tv,스마트tv,led tv,television,smart tv
냉장고빙하고래|냉장고|appl|180,90,75|whale|d8e0e8,a0c8e8,3878b0|doors,ice|5|🧊|냉장고,김치냉장고,양문형냉장고,refrigerator,fridge,freezer
세탁기소용돌이고래|세탁기|appl|85,85,65|whale|f0f2f6,80b0d8,3060a0|drumdoor,buttons|5|🌀|세탁기,드럼세탁기,건조기,washing machine,dryer machine,washer
에어컨눈보라가오리|에어컨|appl|90,30,22|manta|f4f8fc,a0e0f8,3890d8|vent,ice|5|❄️|에어컨,벽걸이에어컨,air conditioner
선풍기날개복치|선풍기|disc|45,45,20|sunfish|e8f0f8,48b8d8,2868a8|fanblades|4|🌀|선풍기,서큘레이터,써큘레이터,fan,electric fan
가습기안개은어|가습기|pot|28,20,20|salmon|e0f0f8,ffffff,78b8e0|puffcloud,buttons|3|🌫️|가습기,제습기,humidifier,dehumidifier
공기청정기맑은고래|공기청정기|appl|60,36,25|whale|f0f4f4,b8d8c8,58a888|vent,buttons|4|🍃|공기청정기,air purifier
청소기빨판상어|진공청소기|roll|110,25,22|shark|b82840,3a3c48,c0c8d0|nozzle,vent|4|🧹|청소기,무선청소기,진공청소기,vacuum cleaner,vacuum
로봇청소기순찰가오리|로봇청소기|disc3|35,9,35|ray|24282e,e0e4e8,38d8a0|bristles,leds|4|🤖|로봇청소기,robot vacuum
전자레인지땡돔|전자레인지|appl|48,28,36|discus|303438,c0c8d0,f0a030|ovendoor,keys|4|📡|전자레인지,오븐,microwave,microwave oven,oven
전기밥솥김뿜복|전기밥솥|pot|36,26,27|puffer|c83040,f0e8e0,303038|steam,handle,buttons|4|🍚|밥솥,전기밥솥,압력밥솥,쿠쿠,rice cooker
에어프라이어먹보복|에어프라이어|egg|36,32,28|puffer|1c1e24,d88838,e84828|handle,buttons|3|🍟|에어프라이어,air fryer
토스터튀는날치|토스터|loaf|28,19,16|flying|c0c8d0,d89848,e84838|toast,knobs|3|🍞|토스터,토스트기,toaster
믹서기회오리상어|믹서기|pot|38,16,16|shark|d8e8f0,282c34,e83848|blades,knobs|4|🌪️|믹서기,블렌더,핸드블렌더,주서기,blender,juicer,mixer
커피머신에스프레소메기|커피머신|appl|38,32,25|cat|1c1c20,c0c0c8,b87840|knobs,steam,spout|4|☕|커피머신,캡슐커피머신,네스프레소,coffee machine,espresso machine,coffee maker
전기포트주전자복|전기포트|pot|24,18,16|puffer|d0d4d8,282c30,38a0f0|spout,handle,steam|2|🫖|전기포트,커피포트,주전자,electric kettle,kettle,teapot
다리미뾰족삼치|다리미|iron|28,13,11|tuna|2878c8,e8ecf0,f0b030|handle,steam|3|👔|다리미,스팀다리미,iron,steam iron,garment steamer
전기장판뜨끈넙치|전기장판|slab|180,4,100|floun|a84838,f0d8c0,683020|coils,cable|4|🔥|전기장판,전기요,온수매트,heating pad,electric blanket
스탠드초롱아귀|LED 스탠드|bulb|40,16,16|angler|f0f0f0,f8d860,383c48|lamp|3|💡|스탠드,led스탠드,무드등,desk lamp,lamp,night light
전구초롱아귀|전구|bulb|11,6,6|angler|fff0b0,c0c8d0,f8c830|glowbulb|2|💡|전구,led전구,형광등,light bulb,bulb
#주방용품
프라이팬가자미|프라이팬|disc3|46,5,28|floun|1c1c20,c83828,d8d8d8|panhandle,egg|3|🍳|프라이팬,후라이팬,웍,frying pan,skillet,wok
냄비보글복|냄비|pot|26,14,24|puffer|d8dce0,e84830,282828|handles,lid,steam|3|🍲|냄비,뚝배기,찜기,pot,saucepan,cookware,stockpot
식칼은빛청새치|식칼|knife|32,5,2|marlin|c8d0d8,6a3a1c,282c34|blade|4|🔪|식칼,부엌칼,과도,kitchen knife,chef knife,knife
도마나이테넙치|도마|slab|38,2,26|floun|c88848,e8c088,7a4820|woodgrain|1|🪵|도마,cutting board,chopping board
숟가락젓가락쌍치|수저세트|spoon|22,1.2,4|gar|d0d4d8,f0f0f0,b88838|chopsticks|2|🥄|수저,숟가락,젓가락,포크,나이프세트,spoon,chopsticks,cutlery,fork
머그컵손잡이복|머그컵|cup|10,9,9|puffer|3868b0,f8f4ec,e87848|mughandle,steam|1|☕|머그컵,머그,찻잔,mug,coffee mug,tea cup
텀블러보온상어|텀블러|roll|22,7.5,7.5|shark|2c4858,c8d0d8,e87848|lid,straw|2|🥤|텀블러,보온병,물병,tumbler,thermos,water bottle,vacuum flask
유리컵수정치|유리컵|cup|13,7,7|salmon|b8e0f0,f4fcff,68b0d8|ice|1|🥛|유리컵,와인잔,맥주잔,drinking glass,wine glass,glassware
접시달무늬개복치|접시|disc|25,25,2.5|sunfish|f8f8fc,4878c0,d8b050|rimline|1|🍽️|접시,그릇,대접,공기,plate,bowl,dinnerware
반찬통사각사각돔|밀폐용기|box|20,8,14|discus|c0e8f0,48a8d0,f0f8fc|lidflap|1|🥡|밀폐용기,반찬통,락앤락,도시락통,food container,food storage container,lunch box
국자뜰채치|국자|spoon|30,3,9|oar|383c44,c0c8d0,e84830|spoon|1|🥄|국자,뒤집개,주걱,집게,ladle,spatula,tongs
병따개톱니상어|병따개|slab|12,1,4|shark|b8c0c8,c83028,383c44|opener|2|🍾|병따개,오프너,깡통따개,bottle opener,can opener,corkscrew
앞치마나풀만타|앞치마|slab|70,1,60|manta|387858,f0e8d0,d85838|strap|1|👩‍🍳|앞치마,오븐장갑,행주,apron,oven mitt
가스레인지불꽃돔|가스버너|appl|34,11,28|lion|303438,f07828,3888f8|flame,knobs|4|🔥|가스레인지,가스버너,부탄가스,인덕션,휴대용버너,gas stove,portable stove,induction
#생활·인테리어
우산접이식오징어치|우산|umb|88,8,8|marlin|2848a0,f0c838,181c28|umbhandle|2|☂️|우산,양산,장우산,umbrella,parasol
양초불꽃망둥어|양초|roll|9,7,7|carp|f8f0e0,f0a040,c86878|candle|2|🕯️|양초,향초,캔들,candle,scented candle
라이터불씨치|라이터|slab|8,2.5,1.4|flying|e83828,c0c8d0,f8a020|flame|2|🔥|라이터,성냥,lighter,matches
베개폭신복|베개|pillow|60,40,15|puffer|f8f8fc,b0c0e8,7888d0|tassels|2|😴|베개,쿠션커버,방석,pillow,cushion pillow
이불포근대왕가오리|이불|slab|200,10,150|manta|c0d0f0,fff8f0,8090d0|quilt|4|🛏️|이불,담요,침구,블랭킷,blanket,duvet,comforter,bed sheet
옷걸이갈고리치|옷걸이|slab|42,1.2,22|flying|e8c8a0,888c98,c87838|hanger|1|👔|옷걸이,행거,hanger,clothes hanger
탁상시계째깍복|탁상시계|disc|16,16,6|puffer|e83848,f8f8f0,d8b048|dial,bells|2|⏰|탁상시계,알람시계,벽시계,alarm clock,wall clock,clock
거울비치는은돔|거울|disc|28,28,2|discus|c8e0f0,f8fcff,d8b050|mirror,rimline|3|🪞|거울,손거울,mirror
액자풍경돔|액자|slab|30,3,24|discus|a87038,f8f4e8,4888c0|framepic|2|🖼️|액자,포스터,퍼즐액자,picture frame,photo frame,poster
화분새싹거북치|화분|pot|22,18,18|coel|c06838,58a848,8a4020|sprout|2|🪴|화분,다육이,씨앗,배양토,plant pot,planter,seeds,potting soil
꽃다발나풀비단잉어|조화|cone|40,18,18|carp|f05888,f8d8e8,48a050|flower,ribbon|2|💐|조화,꽃다발,드라이플라워,artificial flowers,bouquet
자물쇠철갑복|자물쇠|loaf|7,5,2.5|puffer|d8a838,888c98,404048|shackle|3|🔒|자물쇠,도어락,열쇠고리,padlock,lock,keychain
의자네발농어|의자|chair|95,85,60|grouper|3a3c48,c87838,d8d8d8|legs|4|🪑|의자,사무용의자,게이밍의자,chair,office chair,stool
책상나무늘보고래|책상|appl|140,74,60|whale|b87840,e8c898,683c18|legs,woodgrain|5|🪵|책상,테이블,식탁,desk,table,dining table
소파푹신대왕고래|소파|loaf|200,85,90|whale|6a7890,c8d0d8,384050|cushions,legs|5|🛋️|소파,쇼파,리클라이너,sofa,couch,recliner
침대매트리스흰고래|매트리스|slab|200,25,150|whale|f4f0ec,98b0d0,5870a0|quilt|5|🛏️|매트리스,침대,토퍼,mattress,bed
책장칸칸이대왕돔|책장|appl|180,80,30|coel|a06830,f0d8b0,583010|shelves|5|📚|책장,선반,서랍장,수납장,옷장,bookshelf,bookcase,cabinet,drawer,wardrobe,shelf
수납함상자거북복|수납박스|box|40,28,30|puffer|d8c8a8,8a7050,f0f0e8|lid,handles|2|📦|수납함,리빙박스,수납박스,바구니,storage box,storage bin,basket
러그털북숭이넙치|러그|slab|200,3,140|floun|b06050,f0d8c0,704038|fringe|4|🧶|러그,카펫,매트,rug,carpet,mat
#패션
운동화질주상어|운동화|shoe|29,12,10|shark|f0f0f4,e83030,1c2030|laces|4|👟|운동화,스니커즈신발,런닝화,나이키,아디다스,sneakers,running shoes,shoes
구두광택흑돔|구두|shoe|30,11,10|grouper|24140c,8a5028,c89858|laces|4|👞|구두,로퍼,부츠,dress shoes,loafers,boots
슬리퍼납작서대|슬리퍼|slab|27,4,10|floun|3878c0,f0f0f0,1c2c48|sandalstrap|1|🩴|슬리퍼,샌들,크록스,실내화,slippers,sandals,flip flops,clogs
양말쌍둥이장어|양말|sock|24,9,3|eel|e85050,f8f4e8,3858a0|stripes|1|🧦|양말,스타킹,덧신,socks,stockings,tights
티셔츠소매가오리|티셔츠|slab|68,2,50|manta|f8f8f8,3868d0,e84848|sleeves|2|👕|티셔츠,반팔,셔츠,맨투맨,t-shirt,tshirt,shirt,sweatshirt
청바지두다리장어|청바지|slab|100,3,40|eel|3858a0,a0b8e0,c88838|pantlegs,buttons2|3|👖|청바지,바지,슬랙스,레깅스,jeans,pants,trousers,leggings
패딩부푼복어|패딩|puffy|75,55,20|puffer|1c2838,e87838,c0c8d8|quilt,zipper|4|🧥|패딩,점퍼,자켓,코트,후드집업,jacket,coat,padded jacket,hoodie
모자챙넓은귀상어|모자|cap|27,14,18|hammer|1c3868,e83838,f0f0f0|visor|2|🧢|모자,볼캡,비니,cap,hat,baseball cap,beanie
장갑손가락치|장갑|slab|24,3,13|flying|c83838,f8e8d8,482020|fingers|1|🧤|장갑,목장갑,스마트폰장갑,gloves,mittens
목도리뜨개장어|목도리|slab|90,2.5,14|oar|c84858,f0e0d0,783040|fringe|2|🧣|목도리,스카프,머플러,scarf,muffler
안경동그란눈치|안경|slab|14,4.5,5|gold|282830,a0c8e8,c89838|glasses|3|👓|안경,선글라스,돋보기,sunglasses,eyeglasses,reading glasses
가방등짐거북치|백팩|bagpack|45,30,16|coel|384858,e89838,181c24|strap,zipper,pocket|3|🎒|백팩,가방,책가방,크로스백,backpack,bag,school bag
핸드백우아한돔|핸드백|bagpack|28,21,12|discus|a04038,d8b050,501c18|hangle,clasp|4|👜|핸드백,토트백,숄더백,에코백,handbag,tote bag,purse
지갑납작농어|지갑|slab|11,2.2,9|floun|5a3018,c89058,d8b050|coins|3|👛|지갑,카드지갑,wallet
벨트버클뱀장어|벨트|slab|100,1,3.8|eel|2c1c14,c8a048,888c98|buckle|2|🪢|벨트,허리띠,넥타이,belt,necktie
캐리어여행고래|캐리어|appl|70,46,28|whale|28a0a8,f0f0f0,1c4850|telehandle,wheels,ribs|4|🧳|캐리어,여행가방,suitcase,luggage,carry-on
속옷고무줄치|속옷|slab|28,2,32|ray|e8e0f0,888cb0,585c80|stripes|1|🩲|속옷,팬티,런닝,브라,underwear,boxer,briefs,bra
귀걸이보석나비치|액세서리|box|6,6,4|discus|e8c0d0,60d8f0,d8b050|gem|4|💎|귀걸이,목걸이,반지,팔찌,earrings,necklace,ring,bracelet,jewelry
머리끈고리복|머리끈|ring|6,6,1|gold|e84878,f8d850,48b8d8|ribbon|1|🎀|머리끈,헤어핀,헤어밴드,hair tie,hair clip,scrunchie
#완구·취미
블록조각끼움돔|조립블록|box|32,20,8|grouper|e82828,f8d020,2868d8|studs|4|🧱|레고,블록,브릭,lego,building blocks,bricks
로봇합체철갑상어|로봇 장난감|appl|30,24,14|coel|2858c0,e83830,f0c828|robot,horns|5|🤖|로봇,건담,프라모델,피규어,또봇,gundam,action figure,figure,robot toy,model kit
인형솜뭉치곰복|봉제인형|egg|28,24,20|puffer|c89058,f8e8d0,c83848|bearears,ribbon|3|🧸|인형,봉제인형,곰인형,plush,stuffed animal,teddy bear,doll
미니카질주참치|미니카|car|7.5,2.6,3.2|tuna|e82020,f8f8f8,1c1c20|wheels,windshield|3|🏎️|미니카,자동차장난감,핫휠,토미카,rc카,hot wheels,toy car,tomica,rc car
퍼즐조각난쥐치|직소퍼즐|box|30,21,5|discus|4898d8,f8c848,e85850|puzzle|2|🧩|퍼즐,직소퍼즐,puzzle,jigsaw
보드게임주사위복|보드게임|box|27,27,6|puffer|28703c,f8f0e0,e83030|dice|3|🎲|보드게임,주사위,할리갈리,루미큐브,board game,dice game
카드팩번쩍천사치|트레이딩 카드|pouch|12,6.6,1|discus|4838c0,f8d840,f03878|cards,glitter|4|🃏|카드팩,포켓몬카드,유희왕,트럼프카드,trading card,pokemon tcg,playing cards,booster pack
슬라임꾸물메기|슬라임|jar|6,8,8|cat|68e060,d0f8b8,a050d8|drip,glitter|2|🟢|슬라임,점토,클레이,slime,play-doh,modeling clay
비눗방울거품복|비눗방울|pet|14,5,5|puffer|f070c0,c0f0f8,f8e050|bubbles,ringwand|1|🫧|비눗방울,버블건,bubble wand,bubbles toy
요요빙글치|요요|disc|6,6,4|sunfish|f0c020,e83038,2858d0|cableline|2|🪀|요요,팽이,베이블레이드,yo-yo,spinning top,beyblade
풍선빵빵복|풍선|ball|12,13,12|puffer|f03050,ffc0cc,f8d840|ribbon|1|🎈|풍선,파티용품,balloon,balloons
물총직사상어|물총|slab|32,17,6|archer|28c850,f87020,3070e0|waterjet|3|🔫|물총,water gun,squirt gun
기타줄울림가오리|기타|guitar|100,12,38|ray|c87028,3a1c0c,f0d8a8|strings|5|🎸|기타,우쿨렐레,통기타,guitar,ukulele
피리바람실고기|리코더|stick|33,3,3|gar|f4ead0,7a4820,c89848|fluteholes|2|🪈|리코더,단소,하모니카,플루트,recorder,flute,harmonica
건반피아노얼룩돔|전자키보드 피아노|slab|95,8,28|discus|14141a,f8f8f8,d83040|pianokeys|5|🎹|피아노,전자피아노,멜로디언,digital piano,piano,melodica
#스포츠·레저
축구공점박이복|축구공|ball|22,22,22|puffer|f8f8f8,181818,38a848|hexspots|3|⚽|축구공,풋살공,soccer ball,football
농구공통통복|농구공|ball|24,24,24|puffer|e07020,1c1008,f0b070|seams|3|🏀|농구공,basketball
야구공실밥복|야구공|ball|7.3,7.3,7.3|puffer|f8f4e8,d82828,2050a0|stitches|2|⚾|야구공,글러브,baseball,baseball glove
테니스공솜털복|테니스공|ball|6.7,6.7,6.7|puffer|d0f030,ffffff,38a048|seams|1|🎾|테니스공,테니스,tennis ball
골프공곰보치|골프공|ball|4.3,4.3,4.3|carp|ffffff,d0d8e0,38a848|holes|2|⛳|골프공,골프티,golf ball,golf balls
셔틀콕깃털날치|셔틀콕|cone|8.5,6.5,6.5|flying|f8f8fc,d83838,48a048|feathers|2|🏸|셔틀콕,배드민턴,shuttlecock,badminton
라켓그물넙치|라켓|racket|68,3,25|floun|2858c0,f0f0f0,e8c028|strings|3|🎾|라켓,배드민턴라켓,racket,racquet
야구배트방망이꼬치|야구배트|bat|84,7,7|barra|c89050,6a3818,d83028|tapegrip|3|🏏|야구배트,배트,baseball bat,bat
아령강철우럭|덤벨|dumbbell|30,13,13|grouper|303438,c0c8d0,e84030|plates|4|🏋️|덤벨,아령,케틀벨,바벨,dumbbell,kettlebell,barbell
요가매트말린장어|요가매트|roll|61,12,12|eel|9858b8,e8d0f0,58b8a8|sheet|2|🧘|요가매트,폼롤러,yoga mat,foam roller
줄넘기채찍장어|줄넘기|stick|16,3,3|eel|f03858,f8f8f8,2870d0|cable|1|🪢|줄넘기,악력기,jump rope,skipping rope
수경물안경돔|수영용품|slab|17,5,7|discus|2080e0,c0f0ff,f0c020|glasses|2|🥽|수경,수영모,물안경,수영복,swimming goggles,goggles,swimwear
헬멧돔머리복|헬멧|ball|30,22,22|puffer|f0c820,282c34,e84030|visor,vent|3|⛑️|헬멧,안전모,helmet
킥보드바퀴상어|킥보드|board|85,18,14|shark|28c0a0,24282c,f0f0f0|wheels,tbar|4|🛴|킥보드,스케이트보드,롱보드,scooter,skateboard,longboard
자전거두바퀴대왕치|자전거|bicycle|165,100,45|marlin|d82838,24282c,e8e8f0|bikewheels|5|🚲|자전거,로드바이크,bicycle,bike
텐트삼각대왕가오리|텐트|tent|210,120,130|manta|e88028,f8e8c8,386848|ropes|5|⛺|텐트,타프,그늘막,tent,tarp
침낭번데기장어|침낭|caps|75,25,25|eel|386858,e8a038,1c3028|quilt,zipper|3|🏕️|침낭,sleeping bag
랜턴심해등불아귀|캠핑랜턴|bulb|24,13,13|angler|385838,f8e090,282c28|glowbulb,hangle|3|🏮|랜턴,손전등,flashlight,lantern,torch,headlamp
낚싯대동족상잔치|낚시용품|stick|60,3,3|marlin|24303c,e83838,c0c8d0|fishhook|5|🎣|낚싯대,낚시,루어,낚싯줄,미끼,fishing rod,fishing lure,fishing
#공구·자동차
망치진짜귀상어|망치|stick|32,4,3|hammer|b87838,484c54,e83028|hammerhead|4|🔨|망치,hammer
톱날진짜톱상어|톱|slab|45,1.5,11|sawfish|e87828,c8d0d8,282c30|sawblade|4|🪚|톱,쇠톱,hand saw,saw
드라이버회전창치|드라이버|stick|22,3.2,3.2|marlin|e8b020,282c30,c0c8d0|screwtip|2|🪛|드라이버,드라이버세트,육각렌치,screwdriver,hex key
렌치집게입상어|렌치|slab|25,2,6|shark|a8b0b8,d83028,484c54|wrench|3|🔧|렌치,스패너,펜치,플라이어,wrench,spanner,pliers
전동드릴관통새치|전동드릴|drill|26,20,7|marlin|18a090,282c30,f0b020|drillbit|5|🔩|전동드릴,드릴,임팩트드라이버,drill,impact driver,cordless drill
나사못뾰족망둥어|나사못|box|10,6,4|lion|98a0a8,d8b048,404448|screws|1|🔩|나사,못,볼트,피스,screws,nails,bolts
줄자돌돌말이복|줄자|disc|8,7.5,3.5|puffer|f0c818,1c1c20,e84030|ruler|2|📐|줄자,수평계,tape measure,measuring tape
페인트통알록돔|페인트|can|19,17,17|grouper|e8ecf0,e84060,38a0e8|drip,hangle|3|🪣|페인트,락카,스프레이페인트,paint,spray paint,wood stain
사다리척추갈치|사다리|ladder|170,12,45|oar|d0d4d8,f0a020,484c54|rungs|4|🪜|사다리,ladder,step ladder
공구함강철거북복|공구함|appl|45,22,22|puffer|d83028,24282c,c0c8d0|hangle,clasp|4|🧰|공구함,공구세트,toolbox,tool set,tool kit
타이어검은고리복|타이어|ring|63,63,20|puffer|1c1c20,b8c0c8,e84030|treads|5|🛞|타이어,tire,tyre
엔진오일검은황금장어|엔진오일|jug|30,20,10|eel|202428,d8a030,e83028|handle,drops|3|🛢️|엔진오일,윤활유,wd-40,부동액,motor oil,engine oil,lubricant
워셔액파란물대포치|워셔액|jug|28,20,12|archer|2888e8,c8f0ff,f0f0f0|handle,waterjet|2|🚗|워셔액,유리막코팅제,카샴푸,washer fluid,car wash,car wax
차량방향제솔향치|차량용품|tri|11,7,2|discus|38a050,f8f0c8,c82828|hangstring|1|🌲|차량용방향제,차량용거치대,차량용품,car air freshener,car phone mount,car accessory
#반려동물
강아지사료왈왈상어|강아지 사료|bag|45,30,12|shark|c87830,f8e8c8,d83028|kibble,dogears|3|🐶|강아지사료,개사료,애견사료,dog food,dry dog food,puppy food
개껌뼈다귀치|개껌|bone|15,5,3.5|barra|f0e0c0,c89858,e84848||1|🦴|개껌,강아지간식,애견간식,dog treats,dog chew
고양이사료야옹메기|고양이 사료|bag|38,25,10|cat|7848a0,f8d8a0,f088a0|kibble,catears|3|🐱|고양이사료,캣푸드,cat food,dry cat food,kitten food
츄르날름갈치|고양이 간식|pouch|12,1.8,1|oar|f88830,fff0d8,d83848|catears|2|😺|츄르,고양이간식,cat treats,churu
고양이모래사막가자미|고양이 모래|bag|40,28,14|floun|d8c8a0,f8f0e0,58a8a0|crystals|2|🏜️|고양이모래,두부모래,벤토나이트,cat litter
배변패드하얀넙치|배변패드|bag|33,24,14|floun|a8c8f0,f8fcff,5080c0|pages|1|🐾|배변패드,강아지패드,puppy pads,pet pads
물고기밥동료애구피|물고기 사료|can|9,6,6|gold|f07020,f8e040,2870c8|flakes|3|🐠|물고기밥,어항사료,열대어사료,fish food,tropical flakes
#유아·기타
분유아기고래|분유|can|17,13,13|whale|f0d890,fffaf0,68b0e0|scoop,lid|3|🍼|분유,조제분유,이유식,infant formula,baby formula,baby food,영유아식,조제유류
젖병꼬마벨루가|젖병|pet|17,6.5,6.5|whale|f8f0e8,b0e0f0,f8b0b8|nipple|2|🍼|젖병,쪽쪽이,공갈젖꼭지,baby bottle,pacifier
딸랑이방울고기|딸랑이|dumbbell|14,6,6|gold|f8c848,78d0c0,f07890|bells|1|🪇|딸랑이,아기장난감,치발기,rattle,teether,baby toy
복권행운금붕어|복권|slab|15,.2,8|gold|e8c030,d82020,28a058|coins,glitter|4|🍀|복권,로또,즉석복권,lottery
기프트카드황금만타|기프트카드|slab|8.5,.2,5.4|manta|d8a828,281c40,f8f0c0|gem|4|💳|기프트카드,상품권,문화상품권,gift card
미스터리바코드심해치|정체불명 상품|box|20,14,8|coel|f4f4f4,101014,30e8f0|barcodefin|4|❓|unknown-item
`,server:""},Zs={UpperLeft:0,UpperCenter:1,UpperRight:2,MiddleLeft:3,MiddleCenter:4,MiddleRight:5},Xs={Wrap:0,Overflow:1},Qs={Truncate:0,Overflow:1},Js={ScreenSpaceOverlay:0},Ks={None:0},en={WebCam:0};class _t extends L0{}class Vi extends L0{}const tn={ScaleWithScreenSize:0};class Ui extends L0{}class Qt extends L0{constructor(){super(),this.alpha=1,this.blocksRaycasts=!0}}class we extends c0{Awake(){we.current=this}}we.current=null;class Fi extends c0{}class ge extends L0{constructor(){super(),this.color=x.white,this.raycastTarget=!0}get rectTransform(){return this.transform}}class M0 extends ge{constructor(){super(),this.sprite=null,this.type=0}}const sn={Simple:0,Sliced:1};class re extends ge{constructor(){super(),this.texture=null}}class le extends ge{constructor(){super(),this.text="",this.font=null,this.fontSize=14,this.resizeTextForBestFit=!1,this.resizeTextMinSize=10,this.resizeTextMaxSize=40,this.alignment=4,this.horizontalOverflow=0,this.verticalOverflow=0,this.supportRichText=!1}}class Jt extends L0{constructor(){super(),this.effectColor=x.black,this.effectDistance=new c(1,-1)}}class Kt extends c0{constructor(){super(),this.targetGraphic=null}}const nn={None:0};class ei{constructor(){this.l=[]}AddListener(e){this.l.push(e)}Invoke(...e){for(const t of this.l.slice())t(...e)}}class De extends Kt{constructor(){super(),this.onClick=new ei}}const an={Standard:0,IntegerNumber:1},on={SingleLine:0};class He extends Kt{constructor(){super(),this.text="",this.textComponent=null,this.placeholder=null,this.contentType=0,this.characterLimit=0,this.onEndEdit=new ei,this.el=null}Update(){this.textComponent&&(this.textComponent.text=this.el?"":this.text),this.placeholder&&(this.placeholder.enabled=!this.text&&!this.el),this.el&&this.place()}place(){const[e,t,a,o,i,n]=dt(this.transform),h=this.transform.rect,r=Gi(),l=ft(),p=h.width*r,f=h.height*r;Object.assign(this.el.style,{left:l.left+i*r-p/2+"px",top:l.top+l.height-n*r-f/2+"px",width:p+"px",height:f+"px",fontSize:Math.max(16,44*r)+"px",padding:"0 "+30*r+"px"})}open(){if(this.el)return;const e=this.el=document.createElement("input");e.className="uiin",e.value=this.text,e.autocomplete="off",e.enterKeyHint="done",this.characterLimit&&(e.maxLength=this.characterLimit),this.contentType===1&&(e.inputMode="numeric",e.pattern="[0-9]*"),e.oninput=()=>{let a=e.value;this.contentType===1&&(a=a.replace(/\D/g,"")),this.characterLimit&&a.length>this.characterLimit&&(a=a.slice(0,this.characterLimit)),a!==e.value&&(e.value=a),this.text=a};const t=()=>{this.el&&(this.el=null,e.remove(),this.dead||this.onEndEdit.Invoke(this.text))};e.onblur=t,e.onkeydown=a=>{a.key==="Enter"&&!a.isComposing&&e.blur()},document.body.appendChild(e),this.place(),e.focus()}OnDisable(){this.el?.blur()}OnDestroy(){this.el?.blur()}}class pt{constructor(e){this.position=e}}let ve=null,W0=null,ut="";const ft=()=>Ot.getBoundingClientRect(),Gi=()=>ft().width/1080;function dt(u){const e=u._p;if(!(e instanceof N0))return[1,0,0,1,540,540*q.height/q.width];const t=dt(e);return ti(u,t,e.rect)}function ti(u,e,t){const a=(g,m,k)=>g+(m-g)*k,o=t.x+t.width*a(u.anchorMin.x,u.anchorMax.x,u.pivot.x)+u.anchoredPosition.x,i=t.y+t.height*a(u.anchorMin.y,u.anchorMax.y,u.pivot.y)+u.anchoredPosition.y,n=u.localRotation,h=2*Math.atan2(n.z,n.w),r=Math.cos(h),l=Math.sin(h),p=r*u.localScale.x,f=l*u.localScale.x,v=-l*u.localScale.y,w=r*u.localScale.y;return[e[0]*p+e[2]*f,e[1]*p+e[3]*f,e[0]*v+e[2]*w,e[1]*v+e[3]*w,e[0]*o+e[2]*i+e[4],e[1]*o+e[3]*i+e[5]]}function qi(u,e){const t=e.width*(u.anchorMax.x-u.anchorMin.x)+u.sizeDelta.x,a=e.height*(u.anchorMax.y-u.anchorMin.y)+u.sizeDelta.y;return{x:-t*u.pivot.x,y:-a*u.pivot.y,width:t,height:a}}function ii(u){let e=null;for(const o of ne)if(o.GetComponent(_t)){e=o.transform;break}if(!e)return;const t=1080*q.height/q.width,a=(o,i,n,h,r)=>{const l=o.gameObject;if(l.activeSelf){for(const p of l.comps)p instanceof Qt&&(h*=p.alpha,r=r&&p.blocksRaycasts);for(const p of l.comps)p instanceof ge&&p.enabled&&!p.dead&&u(p,i,n,h,r);for(const p of o.kids)p instanceof N0&&a(p,ti(p,i,n),qi(p,n),h,r)}};a(e,[1,0,0,1,540,t/2],{x:-540,y:-t/2,width:1080,height:t},1,!0)}const I0=(u,e)=>`rgba(${Math.round(d0(u.r)*255)},${Math.round(d0(u.g)*255)},${Math.round(d0(u.b)*255)},${+d0(e).toFixed(3)})`,Yi={"BlackHanSans-Regular":"BSeaT,sans-serif","Pretendard-Bold":"BSeaB,system-ui,sans-serif"},We=new Map;function Zi(u,e,t){const a=Yi[u.font.name],o=u.text+"|"+u.fontSize+"|"+(e|0)+"|"+(t|0)+"|"+a+"|"+u.resizeTextForBestFit+u.horizontalOverflow;let i=We.get(o);if(i)return i;const n=l=>{ve.font=l+"px "+a;const p=[];for(const f of u.text.split(`
`)){if(u.horizontalOverflow===1){p.push(f);continue}let v="";for(const w of f.split(" ")){const g=v?v+" "+w:w;!v||ve.measureText(g).width<=e+1?v=g:(p.push(v),v=w)}p.push(v)}return p};let h=u.fontSize,r=n(h);if(u.resizeTextForBestFit)for(;h>Math.max(18,u.fontSize>>1)&&(r.length*h*1.17>t||Math.max(...r.map(l=>ve.measureText(l).width))>e+1);)h-=2,r=n(h);return i={z:h,L:r,font:h+"px "+a},We.size>600&&We.clear(),We.set(o,i),i}const Ne=new Map;function si(){const u=W0.width/1080,e=[];let t=W0.width+"x"+W0.height,a=!1;if(ii((n,h,r,l)=>{const p=n.color.a*l;if(p<.002)return;if(n instanceof le){if(!n.text)return;const v=n.gameObject.GetComponent(Jt);e.push([n,h,r,p,v]),t+=`t${n.text}${n.fontSize}`}else{const v=n instanceof re?n.texture:n.sprite;n instanceof re&&!v&&n.color.r+n.color.g+n.color.b,e.push([n,h,r,p]),t+="i"+(v?v.id:0),v?.live&&(a=!0)}const f=n.color;t+=`${f.r.toFixed(2)}${f.g.toFixed(2)}${f.b.toFixed(2)}${p.toFixed(2)}${h[0].toFixed(3)}${h[1].toFixed(3)}${h[3].toFixed(3)},${h[4].toFixed(1)},${h[5].toFixed(1)}${r.width.toFixed(1)}${r.height.toFixed(1)}`}),!a&&t===ut)return;ut=t;const o=ve,i=W0.height;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,W0.width,i),o.textBaseline="middle",o.lineJoin="round";for(const[n,h,r,l,p]of e){o.setTransform(h[0]*u,-h[1]*u,-h[2]*u,h[3]*u,h[4]*u,i-h[5]*u);const f=r.x,v=r.width,w=r.height,g=-r.y-w;if(n instanceof le){const L=Zi(n,v,w),H=L.z*1.17,W=n.alignment%3===0,$=n.alignment%3===2;o.font=L.font,o.textAlign=W?"left":$?"right":"center";const Z=W?f:$?f+v:f+v/2;let t0=g+w/2-(L.L.length-1)*H/2+L.z*.04;for(const n0 of L.L)p&&(o.strokeStyle=I0(p.effectColor,p.effectColor.a*l),o.lineWidth=Math.abs(p.effectDistance.x)*2.6,o.strokeText(n0,Z,t0)),o.fillStyle=I0(n.color,l),o.fillText(n0,Z,t0),t0+=H;continue}if(n instanceof re){const L=n.texture;if(o.globalAlpha=l,L?.src)try{o.drawImage(L.src,f,g,v,w)}catch{}else o.fillStyle=I0(n.color,1),o.fillRect(f,g,v,w);o.globalAlpha=1;continue}const m=n.sprite;if(!m){o.fillStyle=I0(n.color,l),o.fillRect(f,g,v,w);continue}const k=Ne.get(m);if(!k){o.globalAlpha=l,o.imageSmoothingEnabled=m.texture.filterMode!==0,o.drawImage(m.texture.src,f,g,v,w),o.imageSmoothingEnabled=!0,o.globalAlpha=1;continue}o.fillStyle=I0(n.color,l),o.beginPath();const B=Math.min(v,w)/2,S=f+v/2,R=g+w/2;if(k==="round"||k==="pill"){if(v<=0||w<=0)continue;o.roundRect(f,g,v,w,k==="pill"?B:Math.min(B,33))}else if(k==="circle")o.arc(S,R,B,0,7);else if(k==="ring"){o.strokeStyle=o.fillStyle,o.lineWidth=v*.07,o.arc(S,R,Math.max(0,v*.46),0,7),o.stroke();continue}else if(k==="tri")o.moveTo(f+v*.16,g+w*.14),o.lineTo(f+v*.88,R),o.lineTo(f+v*.16,g+w*.86);else if(k==="soft"){const L=o.createRadialGradient(S,R,0,S,R,B);L.addColorStop(0,I0(n.color,l)),L.addColorStop(.5,I0(n.color,l*.5)),L.addColorStop(1,I0(n.color,0)),o.fillStyle=L,o.rect(f,g,v,w)}else if(k==="fade"){const L=o.createLinearGradient(0,g+w,0,g);L.addColorStop(0,I0(n.color,l)),L.addColorStop(.5,I0(n.color,l*.4)),L.addColorStop(1,I0(n.color,0)),o.fillStyle=L,o.rect(f,g,v,w)}o.fill()}}const je=new Map;function mt(u){const e=ft();return new c((u.clientX-e.left)/e.width*q.width,(1-(u.clientY-e.top)/e.height)*q.height)}function ni(u){const e=u.x*1080/q.width,t=u.y*1080/q.width;let a=null;return ii((o,i,n,h,r)=>{if(!o.raycastTarget||!r)return;const l=i[0]*i[3]-i[1]*i[2];if(!l)return;const p=e-i[4],f=t-i[5],v=(i[3]*p-i[2]*f)/l,w=(-i[1]*p+i[0]*f)/l;v>=n.x&&v<=n.x+n.width&&w>=n.y&&w<=n.y+n.height&&(a=o)}),a?.gameObject??null}const Oe=(u,e)=>{for(let t=u?.transform;t;t=t.parent)if(t.gameObject.comps.some(a=>!a.dead&&e(a)))return t.gameObject;return null},gt=(u,e,t)=>{if(u&&!u.dead)for(const a of u.comps.slice())a[e]&&!a.dead&&a[e](t)},vt=u=>u instanceof De||u instanceof He;function Xi(u){u.addEventListener("pointerdown",t=>{t.preventDefault(),Nt(),document.activeElement?.blur?.();const a=mt(t),o=ni(a),i={down:Oe(o,n=>n.OnPointerDown||vt(n)),drag:Oe(o,n=>n.OnDrag),click:Oe(o,vt)};je.set(t.pointerId,i);try{u.setPointerCapture(t.pointerId)}catch{}gt(i.down,"OnPointerDown",new pt(a))}),u.addEventListener("pointermove",t=>{const a=je.get(t.pointerId);a&&gt(a.drag,"OnDrag",new pt(mt(t)))});const e=t=>{const a=je.get(t.pointerId);if(!a)return;je.delete(t.pointerId);const o=mt(t);if(gt(a.down,"OnPointerUp",new pt(o)),t.type==="pointerup"&&a.click&&!a.click.dead&&Oe(ni(o),vt)===a.click){const i=a.click.GetComponent(De),n=a.click.GetComponent(He);i&&i.onClick.Invoke(),n&&n.open()}};u.addEventListener("pointerup",e),u.addEventListener("pointercancel",e),addEventListener("touchend",Nt,{passive:!0})}class Qi extends at{constructor(e){super(),this.src=e,this.live=!0,this.width=e.videoWidth,this.height=e.videoHeight}}let Ji=null;const ai=()=>Ji??=import("/game/scan.js").then(u=>u.default);class wt extends c0{constructor(){super(),this.view=null,this.Found=null,this.Error=null,this.v=null,this.s=null,this.busy=!1,this.nextT=0,this.last=null,this.same=0,this.tok=0}get Ready(){return!!this.v&&this.v.videoWidth>100}*Open(e){this.Close();const t=++this.tok;if(this.Found=null,this.Error=null,this.scan=e,this.last=null,this.same=0,e&&ai().catch(()=>{t===this.tok&&(this.Error="인식 부품을 받지 못했어요. 새로고침해 주세요.")}),!navigator.mediaDevices?.getUserMedia){this.Error="이 브라우저에서는 카메라를 못 써요. 숫자를 입력해 주세요.";return}const a=new Xe;let o=null,i=null;if(navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}}).then(l=>{o=l},l=>{i=l}).finally(()=>{t!==this.tok&&o?.getTracks().forEach(l=>l.stop()),a.done=!0}),yield a,t!==this.tok)return;if(i||!o){this.Error=i?.name==="NotAllowedError"?"카메라 권한이 필요해요. 주소창 옆 설정에서 허용해 주세요.":i?.name==="NotReadableError"?"다른 앱이 카메라를 쓰고 있어요.":"카메라가 없어요. 숫자를 직접 입력해 주세요.";return}this.s=o;const n=this.v=document.createElement("video");n.playsInline=!0,n.muted=!0,n.autoplay=!0,n.srcObject=o,n.play().catch(()=>{});const h=o.getVideoTracks()[0];try{h.getCapabilities?.()?.focusMode?.includes("continuous")&&h.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{})}catch{}let r=0;for(;t===this.tok&&n.videoWidth<100&&r<8;)r+=P.unscaledDeltaTime,yield null;if(t===this.tok){if(n.videoWidth<100){this.Error="카메라를 열 수 없어요. 새로고침해 주세요.",this.Close();return}this.view&&(this.view.texture=new Qi(n),this.view.color=x.white)}}Close(){this.tok++,this.s&&this.s.getTracks().forEach(e=>e.stop()),this.v&&(this.v.srcObject=null),this.s=this.v=null,this.view&&!this.view.dead&&(this.view.texture=null,this.view.color=x.black)}Again(){this.Found=null,this.last=null,this.same=0,this.nextT=performance.now()+800}Update(){if(!this.Ready||!this.view||this.view.dead)return;const e=this.view.rectTransform,t=e.parent.rect,a=this.v.videoWidth,o=this.v.videoHeight,i=Math.max(t.width/a,t.height/o);if(e.sizeDelta=new c(a*i,o*i),!this.scan||this.Found||this.busy||performance.now()<this.nextT)return;this.busy=!0,this.nextT=performance.now()+110;const n=this.tok,h=Math.min(a,t.width/i),r=Math.min(o,t.height/i*.62),l=Math.min(1,1100/Math.max(h,r)),p=this.cv??=document.createElement("canvas");p.width=h*l|0,p.height=r*l|0;const f=p.getContext("2d",{willReadFrequently:!0});f.drawImage(this.v,(a-h)/2,(o-r)/2,h,r,0,0,p.width,p.height);let v;try{v=f.getImageData(0,0,p.width,p.height)}catch{this.busy=!1;return}ai().then(w=>w(v)).then(w=>{n!==this.tok||!w||e0.Valid(w)&&(w=e0.Normalize(w),w===this.last?this.same++:(this.last=w,this.same=1),this.same>=(w.length===8?4:2)&&(this.Found=w))}).catch(w=>console.warn("인식",w.message)).finally(()=>{this.busy=!1})}Capture(e,t=768){if(!this.Ready)return null;const a=this.v.videoWidth,o=this.v.videoHeight,i=this.view.rectTransform.parent.rect,n=Math.max(i.width/a,i.height/o);let h=i.width/n*.84,r=h/e;const l=i.height/n*.56;r>l&&(r=l,h=r*e);const p=e>=1?t:Math.round(t*e),f=Math.round(p/e),v=new de(p,f),w=document.createElement("canvas");return w.width=p,w.height=f,w.getContext("2d").drawImage(this.v,(a-h)/2,(o-r)/2,h,r,0,0,p,f),v.src=w,v.up=!0,v}OnDestroy(){this.Close()}}const Ki={Rest:0,Run:1,Jump:2,Dive:3,Thrash:4,Skill:5,$n:{0:"Rest",1:"Run",2:"Jump",3:"Dive",4:"Thrash",5:"Skill"}},hn={Blind:0,Shock:1,Freeze:2,Burst:3,Tangle:4,Reverse:5,$n:{0:"Blind",1:"Shock",2:"Freeze",3:"Burst",4:"Tangle",5:"Reverse"}},rn={Drop:0,Spark:1,Bubble:2,Bar:3,Mist:4,Shock:5,Star:6,$n:{0:"Drop",1:"Spark",2:"Bubble",3:"Bar",4:"Mist",5:"Shock",6:"Star"}};class T extends c0{constructor(){super(),this.resolver=null,this.fishing=null,this.hud=null,this.rod=null,this.safe=null,this.screen=null,this.canvas=null,this.feed=null,this.mirror=null,this.next="home",this.cur=null,this.curPhoto=null,this.show=null,this.showYaw=0,this.showSpin=0,this.showPitch=0,this.tier=0,this.slow=.016666668,this.slowT=0,this.go=!1,this.curLen=0,this.curPerfect=!1,this.showBase=new s}get Now(){return this.next}static Boot(){if(O(T.I))return;let e=new b0("BarcodeSea",[]);K.DontDestroyOnLoad(e),e.AddComponent(T)}Awake(){T.I=this,J0.targetFrameRate=60,q.sleepTimeout=-1,I.Load(),T.All=O0.Parse(oe.Load(Je,"BSea/species").text),this.resolver=new U0().$k0(T.All),this.StartCoroutine(s0.Wake());for(const i of K.FindObjectsByType(0))i.gameObject.SetActive(!1);let e=new b0("Camera",[]);e.transform.SetParent(this.transform,!1);let t=e.AddComponent(Ft);t.clearFlags=0,t.backgroundColor=x.black,t.nearClipPlane=.05,t.farClipPlane=1400,t.allowHDR=!0,t.allowMSAA=!0,e.AddComponent(it),e.AddComponent(U);let a=e.AddComponent(Y);a.cam=t,this.Child("Sound").AddComponent(A),this.Child("World").AddComponent(E),this.Child("Fx").AddComponent(G).Init(e.transform);let o=this.Child("Rod");this.rod=o.AddComponent(ce),this.rod.Init(e.transform),this.mirror=this.Child("Mirror").AddComponent(gs),this.canvas=_.Boot(),this.canvas.transform.SetParent(this.transform,!1),this.safe=_.Full(this.canvas.transform,"Safe"),this.hud=this.Child("HudLogic").AddComponent(V),this.hud.Build(this.safe),this.fishing=this.Child("Fishing").AddComponent(x0),this.fishing.Init(this.hud,this.rod),this.Quality(),a.Snap(),this.StartCoroutine(this.Main())}Child(e){let t=new b0(e,[]);return t.transform.SetParent(this.transform,!1),t}Quality(){let e=I.D.lowSpec||this.tier>=2;Ze.antiAliasing=e?0:this.tier>=1?2:4,Ze.vSyncCount=0,U.I.levels=e?3:this.tier>=1?5:6,E.I.SetQuality(!e)}Watch(){let e=P.unscaledDeltaTime;e>.25||(this.slow=b.Lerp(this.slow,e,.03),this.slowT+=e,!(this.slowT<3)&&(this.slowT=0,this.slow>.025&&this.tier<2&&!I.D.lowSpec&&(this.tier++,this.slow=.016666668,this.Quality())))}LateUpdate(){this.Watch(),Y.I.Tick(),this.mirror.Render(Y.I.cam);let e=q.safeArea;q.width>0&&(this.safe.anchorMin=new c(0,e.yMin/q.height),this.safe.anchorMax=new c(1,e.yMax/q.height),this.safe.offsetMin=(this.safe.offsetMax=c.zero).$c())}*Main(){for(;;){switch(this.next){case"scan":yield this.Scan();break;case"confirm":yield this.Confirm();break;case"pick":yield this.Pick();break;case"photo":yield this.Photo();break;case"fish":yield this.Fishing();break;case"result":yield this.Result();break;case"tank":yield this.Tank();break;case"gear":yield this.Gear();break;case"rank":yield this.Ranking();break;case"set":yield this.Settings();break;default:yield this.Home();break}this.Clear()}}Open(e){this.Clear(),this.screen=_.Full(this.safe,e),this.screen.SetAsFirstSibling()}Clear(){O(this.screen)&&K.Destroy(this.screen.gameObject),this.screen=null}DropShow(){O(this.show)&&K.Destroy(this.show.gameObject),this.show=null}Go(e){this.next=e,this.go=!0}*Stay(e){for(this.go=!1;!this.go;)e?.(),yield null}Real(e){let t=this.resolver.ByName(e.species);return t==null?null:u0.Make(t,e.code,e.unique)}Coins(e){let t=_.Img(e,_.Pill,new x(.04,.06,.1,.78),new c(1,1),new c(-170,-80),new c(280,84),!1);_.Img(t.transform,_.Circle,_.Yel,new c(0,.5),new c(46,0),new c(54,54),!1),_.Txt(t.transform,"|||",26,_.Ink,new c(0,.5),new c(46,2),new c(50,40),!1,4),_.Txt(t.transform,k0(I.D.coins,"N0"),42,x.white,T.Mid,new c(30,0),new c(190,60),!1,4)}Back(e){_.Btn(this.screen,"‹",new x(.04,.06,.1,.78),x.white,new c(0,1),new c(84,-84),new c(104,104),(()=>this.Go(e)),76,!1)}Header(e){let t=_.Txt(this.screen,e,64,x.white,T.Top,new c(0,-84),new c(700,100),!0,4);_.Outline(t,_.Ink,3)}static get Cam(){return Y.I}*Home(){this.Open("Home"),this.DropShow(),E.I.SetUnder(!1),E.I.Err>0&&!E.I.Restoring&&(E.I.SetErr(0,!1),E.I.SetPalette(Q.For("음료"),!1)),U.I.focus.w=0,E.I.Amp=.5,U.I.vignette=.5,A.Music("sea_theme"),this.Coins(this.screen);let e=_.Img(this.screen,_.Fade,new x(.01,.02,.06,.85),T.Bot,new c(0,330),new c(1080,1260),!1),t=_.Rect(this.screen,"Logo",T.Top,new c(0,-420),new c(900,420));t.localEulerAngles=new s(0,0,3),_.Img(t,_.Round,new x(0,0,0,.3),T.Mid,new c(10,-16),new c(880,400),!1),_.Img(t,_.Round,x.white,T.Mid,c.zero,new c(880,400),!1),_.Img(t,_.Barcode("8801230468905",_.Ink,x.white),x.white,T.Mid,new c(0,62),new c(810,220),!1),_.Img(t,null,x.white,T.Mid,new c(0,52),new c(640,158),!1),_.Txt(t,"바코드 씨",158,_.Ink,T.Mid,new c(0,58),new c(640,180),!0,4),_.Txt(t,"8 801230 468905",40,_.Ink,T.Mid,new c(0,-84),new c(800,50),!1,4),_.Txt(t,"찍어라, 뛰어들어라, 낚아올려라",38,_.Hot,T.Mid,new c(0,-144),new c(800,50),!1,4),_.Btn(this.screen,"바코드 스캔",_.Hot,x.white,T.Bot,new c(0,500),new c(880,210),(()=>this.Go("scan")),96,!0),_.Btn(this.screen,"수족관 "+I.D.fish.length,x.white,_.Ink,T.Bot,new c(-301,290),new c(278,150),(()=>this.Go("tank")),48,!0),_.Btn(this.screen,"장비",_.Yel,_.Ink,T.Bot,new c(0,290),new c(278,150),(()=>this.Go("gear")),52,!0),_.Btn(this.screen,"랭킹",_.Cyan,_.Ink,T.Bot,new c(301,290),new c(278,150),(()=>this.Go("rank")),52,!0),_.Btn(this.screen,"설정",new x(.04,.06,.1,.78),x.white,new c(0,1),new c(120,-80),new c(170,84),(()=>this.Go("set")),40,!0),I.D.best>0&&_.Txt(this.screen,"최대어 "+_.Len(I.D.best)+"  ·  "+I.D.caught+"마리 낚음",36,x.white,T.Bot,new c(0,172),new c(1e3,50),!1,4);let a=0,o=2.2,i=null,n=0,h=s.zero;T.Cam.sharp=1.6,T.Cam.fov=60,yield this.Stay(()=>{if(a+=P.deltaTime,T.Cam.pos=new s(Math.sin(a*.11)*2.2,3.1+Math.sin(a*.23)*.3,-1.6),T.Cam.look=new s(Math.sin(a*.11)*-2,2,20),o-=P.deltaTime,o<=0&&!O(i)){let r=null;I.D.fish.length>0&&(r=this.Real(I.D.fish[R0.RangeI(0,I.D.fish.length)])),i=ye.Create(r??T.All[R0.RangeI(0,T.All.length-1)],3.4,null),n=0,h=new s(R0.Range(-3,3),0,13),i.Bite(.8),G.I.Splash(h,1.7,60),A.Play("splash",.4,1)}if(O(i)){n+=P.deltaTime/1.7;let r=18.4*n*(1-n)-.7;i.transform.position=s.op_Addition(h,new s(b.Lerp(-2.6,2.6,n),r,0)),i.transform.rotation=M.LookRotation(new s(1,1.5*(1-2*n),-.35).normalized,s.up),i.bend.x=Math.sin(n*12)*.5,n>=1&&(G.I.Splash(s.op_Addition(h,s.op_Multiply(s.right,2.6)),1.9,70),A.Play("splash",.4,.9),K.Destroy(i.gameObject),i=null,o=R0.Range(3,6))}}),O(i)&&K.Destroy(i.gameObject)}*Scan(){this.Open("Scan"),O(this.feed)||(this.feed=this.Child("Feed").AddComponent(wt));let e=_.Full(this.screen,"bg"),t=e.gameObject.AddComponent(M0);t.color=x.black,e.offsetMin=new c(0,-400),e.offsetMax=new c(0,400);let a=_.Rect(e,"cam",T.Mid,c.zero,new c(1080,1920));this.feed.view=a.gameObject.AddComponent(re),this.feed.view.color=x.black,this.feed.view.raycastTarget=!1;let o=new x(0,0,0,.55);_.Img(this.screen,null,o,T.Mid,new c(0,780),new c(1080,1e3),!1),_.Img(this.screen,null,o,T.Mid,new c(0,-760),new c(1080,1e3),!1);for(let k=0;k<4;k++){let B=k%2*2-1,S=(k/2|0)*2-1;_.Img(this.screen,null,_.Cyan,T.Mid,new c(B*440,10+S*262),new c(120,12),!1),_.Img(this.screen,null,_.Cyan,T.Mid,new c(B*494,10+S*210),new c(12,116),!1)}let i=_.Img(this.screen,null,_.Hot,T.Mid,c.zero,new c(960,6),!1),n=_.Img(this.screen,null,_.A(_.Hot,.18),T.Mid,c.zero,new c(960,70),!1);this.Header("바코드 스캔");let h=_.Txt(this.screen,"바코드를 상자 안에 맞춰 주세요",46,x.white,T.Mid,new c(0,360),new c(980,80),!0,4),r="",l=_.Input(this.screen,"숫자 직접 입력 (13자리)",T.Bot,new c(-130,360),new c(700,120),1);l.characterLimit=13;let p=null,f=!1;_.Btn(this.screen,"확인",_.Cyan,_.Ink,T.Bot,new c(390,360),new c(240,120),()=>{r=l.text.trim(),e0.Valid(r)?(p=e0.Normalize(r),f=!0):(h.text="바코드 숫자를 다시 확인해 주세요",A.Play("fail",.6,1))},48,!0),_.Txt(this.screen,"물고기 한 마리에 새 바코드 하나",38,_.Yel,T.Bot,new c(0,210),new c(940,60),!1,4),this.Back("home"),this.StartCoroutine(this.feed.Open(!0));let v=0;this.go=!1;let w=!1;for(;!this.go;){v+=P.unscaledDeltaTime;let k=10+Math.sin(v*3.2)*230;if(i.rectTransform.anchoredPosition=new c(0,k),n.rectTransform.anchoredPosition=new c(0,k),this.feed.Error!=null&&!w&&(w=!0,h.text=this.feed.Error),p==null&&this.feed.Found!=null&&(p=this.feed.Found,f=!1),p!=null&&!I.Used(p))break;p!=null&&(h.text="이미 낚은 바코드예요. 새 바코드를 찾아 주세요!",A.Play("fail",.7,1),a0.Buzz(40,180),p=null,this.feed.Again()),yield null}if(this.go||p==null){this.feed.Close();return}A.Play("scan",1,1),a0.Buzz(60,255),U.I.Kick(.3,2),i.color=_.Green.$c(),h.text="삑! 상품을 찾는 중…";let g=_.Img(this.screen,_.Round,x.white,T.Mid,new c(0,10),new c(820,380),!1);_.Img(g.transform,_.Barcode(p,_.Ink,x.white),x.white,T.Mid,new c(0,34),new c(740,230),!1),_.Txt(g.transform,p,54,_.Ink,T.Mid,new c(0,-130),new c(740,70),!1,4);let m=null;yield this.resolver.Resolve(p,(k=>m=k)),this.feed.Close(),m.typed=f,m.err=g0.Check(p),this.cur=m,this.next=m.sp!=null&&m.sure?"confirm":"pick"}*Confirm(){this.Open("Confirm"),E.I.SetPalette(Q.For(this.cur.sp.category),!1),E.I.SetCode(this.cur.code),T.Cam.pos=new s(0,4.5,-2),T.Cam.look=new s(0,1.4,30),T.Cam.sharp=1.5,O(this.curPhoto)||(this.curPhoto=I.Photo(this.cur.code)),this.Header("이 상품이 맞나요?"),this.Back("scan");let t=_.Img(this.screen,_.Round,x.white,T.Mid,new c(0,210),new c(940,860),!1).transform;_.Img(t,_.Barcode(this.cur.code,_.Ink,x.white),x.white,T.Top,new c(0,-150),new c(820,210),!1),_.Txt(t,this.cur.code,44,_.Ink,T.Top,new c(0,-286),new c(800,60),!1,4),_.Txt(t,this.cur.name?this.cur.name:this.cur.sp.product,66,_.Ink,T.Mid,new c(0,40),new c(840,170),!0,4);let a=_.Img(t,_.Pill,_.RarityCol[1],T.Mid,new c(0,-94),new c(640,72),!1);if(a.color=_.C(15265269,1),_.Txt(a.transform,(this.cur.sp.category??"")+" · "+(this.cur.sp.product??""),38,_.Ink,T.Mid,c.zero,new c(600,60),!1,4),this.cur.err.grade>0){let o=_.Txt(this.screen,"번호에서 이상한 신호가 잡힌다…",46,_.C(16730840,1),T.Mid,new c(0,690),new c(980,70),!0,4);_.Outline(o,_.Ink,3),E.I.Burst=.5,A.Play("glitch",.6,1)}if(_.Txt(t,e0.Region(this.cur.code)+((this.cur.source.length>0&&this.cur.source!=="기록"?"  ·  상품 정보: "+(this.cur.source??""):"")??""),30,_.Mute,T.Bot,new c(0,46),new c(860,44),!1,4),O(this.curPhoto)){let o=_.Rect(t,"ph",T.Mid,new c(0,-230),T.Fit(this.curPhoto,420,190));o.gameObject.AddComponent(re).texture=this.curPhoto}else _.Txt(t,`상품 앞면을 찍으면
그 모습 그대로 물고기 몸에 입혀져요`,36,_.Hot,T.Mid,new c(0,-230),new c(840,110),!1,4);_.Btn(this.screen,O(this.curPhoto)?"앞면 다시 찍기":"앞면 찍어서 입히기",_.Yel,_.Ink,T.Bot,new c(-236,440),new c(448,130),(()=>this.Go("photo")),42,!0),_.Btn(this.screen,"다른 상품이에요",x.white,_.Ink,T.Bot,new c(236,440),new c(448,130),()=>{this.cur.name=this.cur.category=this.cur.quantity=this.cur.dimension="",this.Go("pick")},42,!0),_.Btn(this.screen,"바코드 씨로 입수!",_.Hot,x.white,T.Bot,new c(0,236),new c(920,200),()=>{U0.Remember(this.cur,!1),this.Go("fish")},84,!0),this.StartCoroutine(p0.Get(this.cur.sp,o=>{})),yield this.Stay(null),this.next==="scan"&&(this.curPhoto=null)}static Fit(e,t,a){let o=e.width/e.height;return o>t/a?new c(t,t/o):new c(a*o,a)}*Pick(){this.Open("Pick");let e=_.Full(this.screen,"bg");e.gameObject.AddComponent(M0).color=_.A(_.Navy,.96),e.offsetMin=new c(0,-400),e.offsetMax=new c(0,400),this.Header("무슨 상품인가요?"),this.Back("scan"),_.Txt(this.screen,"한 번만 알려 주면 이 바코드는 늘 이 물고기예요",36,_.Mute,T.Top,new c(0,-164),new c(980,50),!1,4);let t=_.Input(this.screen,"상품 이름 (예: 초코우유)",T.Top,new c(0,-272),new c(960,130),0);this.cur.name&&(t.text=this.cur.name);let a=_.Rect(this.screen,"list",T.Top,new c(0,-960),new c(1e3,1160)),o=0,i=null,n=[];for(const v of T.All)n.includes(v.category)||n.push(v.category);let h=null,r=-1,l="-",p=14,f=!1;for(this.go=!1,_.Btn(this.screen,"이전",_.C(2766160,1),x.white,T.Bot,new c(-370,120),new c(260,110),(()=>o=Math.max(0,o-1)),42,!0),_.Btn(this.screen,"분류로 찾기",_.C(2766160,1),x.white,T.Bot,new c(0,120),new c(420,110),()=>{t.text="",i=null,o=0},42,!0),_.Btn(this.screen,"다음",_.C(2766160,1),x.white,T.Bot,new c(370,120),new c(260,110),()=>{f&&o++},42,!0);!this.go;){if(h!==t.text&&(t.text.length>0&&(i=null),o=0),h!==t.text||r!==o||l!==(i??"")){h=t.text,r=o,l=i??"";for(let m=a.childCount-1;m>=0;m--)K.Destroy(a.GetChild(m).gameObject);let v=[],w=h.trim().length===0&&i==null;if(h.trim().length>0){for(const k of this.resolver.classifier.Rank(h,this.cur.category,60))v.push(k.sp);let m=h.replaceAll(" ","");for(const k of T.All)!v.includes(k)&&k.product.replaceAll(" ","").includes(m)&&v.push(k);if(v.length>0){let k=v[0].category;for(const B of T.All)B.category===k&&!v.includes(B)&&v.push(B)}}else if(!w)for(const m of T.All)m.category===i&&v.push(m);let g=w?n.length:v.length;o*14>=g&&(o=0,r=0),f=(o+1)*14<g;for(let m=0;m<14&&o*14+m<g;m++){let k=o*14+m,B=new c(m%2===0?-252:252,-78-(m/2|0)*160);if(w){let S=n[k];_.Btn(a,S,x.white,_.Ink,T.Top,B,new c(484,140),()=>{i=S,o=0},44,!0)}else{let S=v[k],R=k===0&&h.length>0;_.Btn(a,S.product,R?_.Yel.$c():x.white,_.Ink,T.Top,B,new c(484,140),()=>{this.cur.name||(this.cur.name=h.trim().length>0?h.trim():S.product),this.resolver.Finish(this.cur,S,!0,"직접 선택"),U0.Remember(this.cur,!0),this.Go("confirm")},44,!0)}}g===0&&_.Txt(a,`비슷한 상품이 없어요.
더 짧게 적거나 분류로 찾아 보세요.`,44,x.white,T.Top,new c(0,-240),new c(900,160),!1,4)}yield null}}*Photo(){this.Open("Photo"),O(this.feed)||(this.feed=this.Child("Feed").AddComponent(wt));let e=_.Full(this.screen,"bg");e.gameObject.AddComponent(M0).color=x.black,e.offsetMin=new c(0,-400),e.offsetMax=new c(0,400);let t=_.Rect(e,"cam",T.Mid,c.zero,new c(1080,1920));this.feed.view=t.gameObject.AddComponent(re),this.feed.view.raycastTarget=!1,this.feed.view.color=x.black;let a=b.Clamp(d.Build(this.cur.sp).labelAspect*.94/.72,.35,3.2),o=907.19995,i=o/a;i>1075&&(i=1075,o=i*a);for(let r=0;r<4;r++){let l=r<2,p=r%2*2-1;_.Img(this.screen,null,_.Yel,T.Mid,l?new c(0,p*i*.5):new c(p*o*.5,0),l?new c(o+10,10):new c(10,i),!1)}this.Header("상품 앞면 촬영"),this.Back("confirm");let n=_.Txt(this.screen,"네모 안에 상품 앞면이 가득 차게 맞춰 주세요",42,x.white,T.Bot,new c(0,440),new c(1e3,70),!1,4),h=!1;for(_.Btn(this.screen,"찰칵!",_.Hot,x.white,T.Bot,new c(0,260),new c(520,190),(()=>h=!0),90,!0),this.StartCoroutine(this.feed.Open(!1)),this.go=!1;!this.go;){if(this.feed.Error!=null&&(n.text=this.feed.Error),h){h=!1;let r=this.feed.Capture(a,768);if(O(r)){try{Re.WriteAllBytes(I.PhotoPath(this.cur.code),r.EncodeToJPG(88))}catch(l){Te.LogWarning(l.message)}O(this.curPhoto)&&K.Destroy(this.curPhoto),this.curPhoto=r,A.Play("shutter",1,1),a0.Buzz(40,180),U.I.Kick(.8,0),this.Go("confirm")}}yield null}this.feed.Close()}*Fishing(){A.Play("dive_in",1,1),A.Music(null);let e=0;for(;e<1;)e+=P.unscaledDeltaTime/.8,U.I.warp=b.SmoothStep(0,1,e),T.Cam.fov=b.Lerp(60,95,e),yield null;for(this.Clear(),E.I.SetUnder(!1),E.I.SetPalette(Q.For(this.cur.sp.category),!0),E.I.SetCode(this.cur.code),U.I.vignette=.55,T.Cam.pos=new s(0,2.55,-.9),T.Cam.look=new s(0,.4,16),T.Cam.fov=62,T.Cam.Snap(),e=0;e<.7;)e+=P.unscaledDeltaTime,yield null;let t=u0.Make(this.cur.sp,this.cur.code,this.cur.err.grade),a=Q.For(this.cur.sp.category);this.fishing.Normal=a.$c();let o=b.Lerp(.9,1.12,e0.Rnd(this.cur.code,1))*b.Lerp(.94,1.08,R0.value);this.curLen=Y0.FishLength(this.cur.cm)*o*(this.cur.err.grade>0?1.15+.15*this.cur.err.grade:1),E.I.SetErr(0,!0),E.I.Amp=.48;let i=!1,n=!1;for(U.I.Kick(.9,3),U.I.warp=0,this.cur.err.grade>0&&(yield this.Erupt(a)),this.StartCoroutine(this.fishing.Run(t,this.curLen,this.curPhoto,(h,r)=>{i=h,this.curPerfect=r,n=!0})),this.Open("FishUi"),_.Btn(this.screen,"나가기",new x(.04,.06,.1,.7),x.white,new c(0,1),new c(120,-78),new c(190,84),(()=>this.fishing.Quit=!0),38,!0),this.screen.SetAsLastSibling(),I.D.casts++;!n;)this.screen.gameObject.SetActive(this.fishing.Phase!=="finale"),yield null;this.next=i?"result":"home",i||(this.curPhoto=null)}*Erupt(e){e=e.$c(),A.Music(null);let t=0;for(;t<1.1;)t+=P.deltaTime,yield null;this.Open("Erupt");let a=_.Txt(this.screen,"",60,_.C(16730840,1),T.Mid,new c(0,300),new c(1e3,120),!0,4);_.Outline(a,_.Ink,4);let o=["번호 읽는 중…","ERROR","번호 읽는 중…","ERROR 0x"+this.cur.code.substr(0,4),"ERROR ERROR ERROR"],i=[.7,.14,.4,.16,.3];for(let l=0;l<o.length;l++)for(a.text=o[l],l%2===1||l===4?(E.I.Burst=.55+l*.1,E.I.SetErr(.4,!0),A.Play("glitch",.8,.8+l*.12),a0.Buzz(40,220),T.Cam.Shake(.35)):E.I.SetErr(0,!0),t=0;t<i[l];)t+=P.deltaTime,yield null;this.Clear(),E.I.SetPalette(E.Erratic(this.cur.err.grade),!1),E.I.SetErr(.7+.15*this.cur.err.grade,!0),E.I.Burst=1,E.I.Amp=1.1,A.Play("erupt",1,1),A.Music("erratic_calm"),a0.Buzz(400,255),T.Cam.Shake(1),U.I.Kick(1,5);for(let l=0;l<5;l++)G.I.Bars(new s((l-2)*4,.5,13+l%2*5),E.I.pal.neon,1.6,34);this.Open("Erupt2");let n=_.Txt(this.screen,"에러틱 바코드 씨",120,x.white,T.Mid,new c(0,330),new c(1040,170),!0,4);_.Outline(n,_.C(13635738,1),7);let h=_.Txt(this.screen,this.cur.err.reason,50,_.Yel,T.Mid,new c(0,220),new c(1e3,80),!0,4);_.Outline(h,_.Ink,4);let r=_.Txt(this.screen,"유니크 물고기를 잡아야 바다가 돌아온다",40,x.white,T.Mid,new c(0,150),new c(1e3,60),!1,4);for(_.Outline(r,_.Ink,3),t=0;t<2.5;){t+=P.deltaTime;let l=1+.04*Math.sin(t*31)*Math.max(0,1-t);n.transform.localScale=new s(l,l,1),yield null}this.Clear()}*Result(){this.show=this.fishing.Take(),this.show.gameObject.SetActive(!0),this.show.Bite(.2),this.show.flap=1,this.show.bend=c.zero;let e=this.show.sp,t=e.unique>0,a=this.curLen,o=Y0.WeightKg(a)*b.Lerp(.85,1.2,R0.value),i=a>I.D.best,n=I.Price(e.rarity,a,this.curPerfect,e.unique);I.D.best=Math.max(I.D.best,a),I.D.caught++,I.Use(this.cur.code);let h=F(new ri,m=>{m.code=this.cur.code,m.species=this.cur.sp.name,m.unique=e.unique,m.price=n,m.typed=this.cur.typed,m.name=this.cur.name,m.length=a,m.weight=o,m.perfect=this.curPerfect,m.date=Ti().ToString("yyyy.MM.dd")});I.D.fish.push(h),I.Write();let r=(t?_.C(16730840,1):_.RarityCol[e.rarity].$c()).$c();this.Open("Result"),A.Play("fanfare",1,1),A.Music("sea_theme"),E.I.Amp=.42,U.I.focus=new j(.5,.56,.27,.95),this.ShowAt(new s(0,2.4+a*.42,9+a*1.2),a,.15),T.Cam.Snap(),G.I.Bars(this.show.transform.position,r,1+a*.5,60),_.Img(this.screen,_.Fade,new x(.01,.02,.06,.92),T.Bot,new c(0,370),new c(1080,1340),!1),this.Coins(this.screen);let l=_.Txt(this.screen,t?"◆ "+(u0.GradeName[e.unique]??"")+" ◆":_.Stars(e.rarity)+"  "+(_.RarityName[e.rarity]??""),58,r,T.Top,new c(0,-200),new c(900,80),!1,4);_.Outline(l,_.Ink,3);let p=_.Txt(this.screen,e.name,128,x.white,T.Top,new c(0,-306),new c(1020,160),!0,4);if(_.Outline(p,_.Ink,5),i){let m=_.Img(this.screen,_.Pill,_.Hot,T.Top,new c(0,-416),new c(320,70),!1);_.Txt(m.transform,"최대어 신기록!",38,x.white,T.Mid,c.zero,new c(300,60),!0,4)}if(t){let m=_.Txt(this.screen,"바코드 씨가 원래대로 돌아왔다",40,x.white,T.Top,new c(0,i?-490:-416),new c(1e3,60),!1,4);_.Outline(m,_.Ink,3)}let f=_.Img(this.screen,_.Round,x.white,T.Bot,new c(0,640),new c(980,400),!1);_.Img(f.transform,_.Barcode(this.cur.code,_.Ink,x.white),x.white,new c(0,.5),new c(190,26),new c(300,210),!1),_.Txt(f.transform,this.cur.code,28,_.Ink,new c(0,.5),new c(190,-108),new c(320,40),!1,4),_.Txt(f.transform,this.cur.name?this.cur.name:e.product,44,_.Ink,T.Mid,new c(166,124),new c(560,100),!0,3);let v=_.Txt(f.transform,"",92,_.Hot,T.Mid,new c(166,24),new c(560,110),!0,3),w=_.Txt(f.transform,"",52,_.Ink,T.Mid,new c(166,-62),new c(560,70),!0,3);_.Txt(f.transform,"실물 "+k0(Math.max(this.cur.cm.x,Math.max(this.cur.cm.y,this.cur.cm.z)),"0.#")+"cm  ·  값 "+k0(n,"N0")+((this.curPerfect?"  ·  퍼펙트":"")??""),34,_.Mute,T.Mid,new c(166,-136),new c(560,50),!1,3),_.Btn(this.screen,"수족관에 담기",_.Cyan,_.Ink,T.Bot,new c(-236,340),new c(456,150),(()=>this.Go("tank")),54,!0),_.Btn(this.screen,"판매  +"+k0(n,"N0"),_.Yel,_.Ink,T.Bot,new c(236,340),new c(456,150),()=>{this.Sell(h),this.Go("home")},52,!0),this.RankButton(this.screen,h,e,new c(0,176),new c(928,124)),this.DragPad(this.screen);let g=0;yield this.Stay(()=>{g+=P.unscaledDeltaTime;let m=1-Math.pow(1-b.Clamp01(g/1.1),3);v.text=_.Len(a*m),w.text=_.Kg(o*m),this.Spin(a),P.frameCount%9===0&&G.I.Emit(0,s.op_Addition(this.show.transform.position,s.op_Multiply(new s(R0.Range(-.3,.3),-.15,R0.Range(-.3,.3)),a)),s.zero,new x(.85,.97,1,.9),1.2,.03*(1+a*.2),0,-6,0,0)}),this.DropShow(),U.I.focus.w=0,this.curPhoto=null}Sell(e){if(Tt(I.D.fish,e)){if(e.price<=0){let t=this.resolver.ByName(e.species);e.price=I.Price(t==null?1:e.unique>0?5:t.rarity,e.length,e.perfect,e.unique)}I.D.coins+=e.price,I.Write(),A.Play("coin",1,1)}}RankButton(e,t,a,o,i){o=o.$c(),i=i.$c();let n=null,h=null,r=!1,l=t.ranked?"랭킹 등록 완료 · 다시 보내기":t.typed?"카메라로 찍은 물고기만 랭킹 등록 가능":"랭킹에 등록하기";n=_.Btn(e,l,t.typed?_.C(5595514,1):_.Navy.$c(),x.white,T.Bot,o,i,()=>{r||t.typed||(r=!0,this.StartCoroutine(this.Enlist(t,a,p=>{O(h)&&(h.text=p)},(()=>r=!1))))},46,!0),h=n.GetComponentInChildren(le)}*Enlist(e,t,a,o){if(I.D.nick.length<2&&(yield this.AskNick(),I.D.nick.length<2)){o();return}a("등록 중… (서버가 잠들어 있으면 1분쯤 걸려요)");let i=null;yield s0.Register(e,e.name?e.name:t.product,t.name,(n=>i=n)),i.ok?(e.ranked=!0,I.Write(),a("랭킹 "+i.rank+"위! (전체 "+i.total+"마리)"),A.Play(i.rank<=3?"fanfare":"good",1,1),a0.Buzz(80,255)):(a(i.error?i.error:"등록하지 못했어요"),A.Play("fail",.6,1)),o()}*AskNick(){let e=_.Full(this.safe,"Nick"),t=e.gameObject.AddComponent(M0);t.color=_.A(_.Navy,.92);let a=_.Img(e,_.Round,x.white,T.Mid,new c(0,160),new c(920,560),!1);_.Txt(a.transform,"랭킹에 쓸 이름",64,_.Ink,T.Top,new c(0,-90),new c(840,90),!0,4),_.Txt(a.transform,"2~10자. 본명이나 연락처는 쓰지 마세요.",34,_.C(5595514,1),T.Top,new c(0,-164),new c(840,50),!1,4);let o=_.Input(a.transform,"이름",T.Mid,new c(0,10),new c(800,130),0);o.characterLimit=10,o.text=I.D.nick,o.GetComponent(M0).color=_.C(15659768,1);let i=0;for(_.Btn(a.transform,"취소",_.C(14541804,1),_.Ink,T.Bot,new c(-212,100),new c(390,130),(()=>i=1),48,!0),_.Btn(a.transform,"확인",_.Hot,x.white,T.Bot,new c(212,100),new c(390,130),(()=>i=2),48,!0);i!==1;){if(i===2){let n=o.text.trim();if(n.length>=2){I.D.nick=n,I.Write();break}i=0,A.Play("fail",.5,1)}yield null}K.Destroy(e.gameObject)}*Ranking(){let e="size",t="all";for(;;){this.Open("Rank"),this.Shade_(),this.Header("랭킹"),this.Back("home");let a=!1;this.go=!1;let o=[["size","최대어"],["unique","유니크"],["weight","무게"]];for(let p=0;p<3;p++){let f=o[p][0],v=f===e;_.Btn(this.screen,o[p][1],v?_.Hot.$c():_.C(2766160,1),x.white,T.Top,new c((p-1)*326,-218),new c(310,108),()=>{f!==e&&(e=f,a=this.go=!0)},46,!0)}_.Btn(this.screen,t==="all"?"전체 기간":"이번 주",_.C(2766160,1),_.Yel,new c(1,1),new c(-150,-84),new c(250,92),()=>{t=t==="all"?"week":"all",a=this.go=!0},38,!0);let i=_.Txt(this.screen,s0.Online?`불러오는 중…
서버가 잠들어 있으면 1분쯤 걸려요`:`아직 서버 주소가 없어요.
설정에서 Render 주소를 넣어 주세요.`,44,_.Mute,T.Mid,c.zero,new c(960,160),!1,4),n=null,h=!1,r=e,l=t;for(s0.Online&&this.StartCoroutine(s0.Ranking(r,l,p=>{n=p,h=!0}));!this.go&&!h;)yield null;if(h&&!this.go){if(i.text=n==null||n.rows==null?"서버에 연결하지 못했어요":n.rows.length===0?`아직 등록된 물고기가 없어요.
첫 주인공이 되어 보세요!`:"",n!=null&&n.rows!=null){let p=this.safe.rect.height-330-210,f=b.Clamp(p/10,118,152);for(let v=0;v<n.rows.length&&v<10;v++)this.Row(n.rows[v],T.Top,-330-f*.5-v*f,f-12);n.me!=null&&n.me.rank>10&&this.Row(n.me,T.Bot,110,140)}for(;!this.go;)yield null}if(!a)break}}Row(e,t,a,o){let n=_.Img(this.screen,_.Round,e.mine?_.C(16774064,1):x.white,t,new c(0,a),new c(1020,o),!1).transform,h=(e.rank===1?_.C(14721024,1):(e.rank===2?_.C(8161952,1):(e.rank===3?_.C(12087354,1):_.Ink.$c()).$c()).$c()).$c(),r=new c(0,.5),l=new c(1,.5);_.Txt(n,String(e.rank),62,h,r,new c(74,0),new c(120,90),!0,4),_.Txt(n,e.nick,44,_.Ink,r,new c(366,o*.19),new c(440,60),!0,3),_.Txt(n,((e.unique>0?"◆ ":"")??"")+(e.fish??"")+((e.manual?" (직접 고름)":"")??""),32,e.unique>0?_.C(13635738,1):_.C(5595514,1),r,new c(406,-o*.21),new c(520,48),!1,3),_.Txt(n,_.Len(e.length),56,_.Hot,l,new c(-172,o*.16),new c(310,70),!0,5),_.Txt(n,_.Kg(e.weight),32,_.C(5595514,1),l,new c(-172,-o*.23),new c(310,48),!1,5)}DragPad(e){let t=_.Full(e,"drag");t.SetAsFirstSibling(),t.gameObject.AddComponent(M0).color=new x(0,0,0,0);let a=t.gameObject.AddComponent(F0),o=c.zero;a.down=X0(a.down,(i=>(o=c.zero).$c())),a.drag=X0(a.drag,i=>{this.showSpin=(i.x-o.x)*-.42,this.showYaw+=this.showSpin,this.showPitch=b.Clamp(this.showPitch-(i.y-o.y)*.12,-30,45),o=i.$c()})}ShowAt(e,t,a){this.showBase=e.$c(),this.showYaw=72,this.showSpin=0,this.showPitch=this.show.sp.Flat?28:6;let o=t*1.62/Math.tan(.36651915)*.62/Math.max(.45,Math.min(1,q.width/Math.max(1,q.height)*1.5))+.6;T.Cam.pos=s.op_Addition(e,new s(0,t*.1,-o)),T.Cam.look=s.op_Subtraction(e,s.op_Multiply(s.op_Multiply(s.up,t),.2)),T.Cam.fov=42,T.Cam.sharp=5,this.Spin(t)}Spin(e){this.showSpin=b.Lerp(this.showSpin,0,P.unscaledDeltaTime*3),this.showYaw+=P.unscaledDeltaTime*9+this.showSpin*.15,this.show.transform.position=s.op_Addition(this.showBase,s.op_Multiply(s.op_Multiply(s.op_Multiply(s.up,Math.sin(P.unscaledTime*1.3)),.03),e)),this.show.transform.rotation=M.op_Multiply(M.Euler(-this.showPitch,0,0),M.Euler(0,this.showYaw+0,0))}*Tank(){this.Open("Tank"),this.DropShow(),E.I.SetPalette(Q.For("음료"),!0),E.I.SetUnder(!0),U.I.vignette=.7,A.Music("sea_theme"),this.Header("수족관"),this.Back("home"),T.Cam.pos=new s(0,0,-11),T.Cam.look=s.zero,T.Cam.fov=58,T.Cam.Snap(),T.Cam.sharp=3;let e=7,t=Math.max(0,(I.D.fish.length-1)/7|0),a=-1,o=[],i=[],n=null,h=null,r=0;if(this.go=!1,I.D.fish.length===0){let k=_.Txt(this.screen,`아직 텅 비었어요.
주변의 바코드를 찍어 첫 물고기를 낚아 보세요!`,52,x.white,T.Mid,new c(0,80),new c(960,200),!0,4);_.Outline(k,_.Ink,3),_.Btn(this.screen,"바코드 스캔",_.Hot,x.white,T.Bot,new c(0,300),new c(760,180),(()=>this.Go("scan")),76,!0)}let l=_.Full(this.screen,"tap");l.SetAsFirstSibling(),l.gameObject.AddComponent(M0).color=new x(0,0,0,0);let p=l.gameObject.AddComponent(F0),f=null,v=0;p.up=X0(p.up,k=>{k.magnitude<40?f=p.now:!O(n)&&Math.abs(k.x)>160&&(v=k.x<0?1:-1)});let w=c.zero;p.down=X0(p.down,(k=>(w=c.zero).$c())),p.drag=X0(p.drag,k=>{O(n)&&(this.showYaw-=(k.x-w.x)*.42,this.showPitch=b.Clamp(this.showPitch-(k.y-w.y)*.12,-30,45)),w=k.$c()});let g=null;I.D.fish.length>7&&(_.Btn(this.screen,"‹",new x(.04,.06,.1,.78),x.white,T.Bot,new c(-360,130),new c(150,120),(()=>v=-1),70,!1),_.Btn(this.screen,"›",new x(.04,.06,.1,.78),x.white,T.Bot,new c(360,130),new c(150,120),(()=>v=1),70,!1)),I.D.fish.length>0&&(g=_.Txt(this.screen,"",40,x.white,T.Bot,new c(0,130),new c(560,60),!1,4));let m=()=>{U.I.focus.w=0,O(h)&&K.Destroy(h.gameObject),h=null,n=null,T.Cam.pos=new s(0,0,-11),T.Cam.look=s.zero,T.Cam.fov=58};for(;!this.go;){r+=P.deltaTime;let k=Math.max(1,(I.D.fish.length+7-1)/7|0);if(v!==0&&(t=(t+v+k)%k,v=0,m(),A.Play("click",.5,1)),t=b.Clamp(t,0,k-1),a!==t){a=t;for(const B of o)K.Destroy(B.gameObject);o.length=0,i.length=0;for(let B=t*7;B<Math.min(I.D.fish.length,(t+1)*7);B++){let S=I.D.fish[B],R=this.Real(S);R!=null&&(o.push(ye.Create(R,1.45*Math.pow(S.length,.26),I.Photo(S.code))),i.push(S),yield null)}O(g)&&(g.text=t+1+" / "+k+"   ·   "+I.D.fish.length+"마리")}for(let B=0;B<o.length;B++){let S=o[B];if(Ye(S,n)){this.showYaw+=P.deltaTime*9,S.transform.position=s.Lerp(S.transform.position,new s(0,.55,-2),P.deltaTime*4),S.transform.rotation=M.Slerp(S.transform.rotation,M.op_Multiply(M.Euler(-this.showPitch,0,0),M.Euler(0,this.showYaw,0)),P.deltaTime*6);continue}let R=.22/Math.sqrt(S.length),L=r*R*(B%2===0?1:-1)+B*2.4,H=B%3*2.2+(O(n)?5:0),W=(B-(o.length-1)*.5)*1.05+Math.sin(r*.5+B*2)*.25,$=new s(Math.sin(L)*(Math.max(.5,2.7-S.length*.62)+H*.22),W,H+Math.cos(L)*1.3),Z=s.op_Subtraction($,S.transform.position);Z.sqrMagnitude>2e-5&&(S.transform.rotation=M.Slerp(S.transform.rotation,M.LookRotation(Z.normalized,s.up),P.deltaTime*2.6)),S.transform.position=s.Lerp(S.transform.position,$.$c(),1-Math.exp(-P.deltaTime*2)),P.frameCount%90===B*11&&G.I.Bubbles(S.MouthPos,.5,3)}if(f!=null){if(O(n))m();else{let B=q.width/1080,S=210,R=-1;for(let L=0;L<o.length;L++){let H=T.Cam.cam.WorldToScreenPoint(o[L].transform.position),W=c.op_Subtraction(c.op_Division(new c(H.x,H.y),B),f).magnitude;W<S&&(S=W,R=L)}if(R>=0){n=o[R];let L=i[R];A.Play("click",1,1),this.showYaw=72,this.showPitch=n.sp.Flat?28:6,T.Cam.pos=new s(0,.5,-2-n.length*3.1),T.Cam.look=new s(0,.15,-2),T.Cam.fov=44,h=_.Rect(this.screen,"Info",T.Bot,new c(0,470),new c(980,560)),_.Img(h,_.Round,x.white,T.Mid,c.zero,new c(980,540),!0),_.Txt(h,n.sp.name,78,L.unique>0?_.C(13635738,1):_.Ink.$c(),T.Top,new c(0,-78),new c(900,110),!0,4),_.Txt(h,L.name?L.name:n.sp.product,42,_.C(5595514,1),T.Top,new c(0,-160),new c(900,60),!1,4),_.Txt(h,_.Len(L.length)+"   "+_.Kg(L.weight),72,_.Hot,T.Top,new c(0,-244),new c(900,90),!0,4),_.Txt(h,((L.unique>0?"◆ "+(u0.GradeName[L.unique]??""):_.Stars(n.sp.rarity))??"")+"  ·  "+(L.date??"")+((L.perfect?"  ·  퍼펙트":"")??""),34,_.Mute,T.Top,new c(0,-316),new c(900,50),!1,4),L.price<=0&&(L.price=I.Price(n.sp.rarity,L.length,L.perfect,L.unique)),U.I.focus=new j(.5,.56,.3,.8);let H=!1,W=null;W=_.Btn(h,"판매 +"+k0(L.price,"N0"),_.Yel,_.Ink,T.Bot,new c(-236,92),new c(440,124),()=>{if(!H){H=!0,W.GetComponentInChildren(le).text="정말 팔까요?";return}G.I.Bubbles(n.transform.position,2,40),this.Sell(L),m(),a=-1,I.D.fish.length===0&&this.Go("tank")},44,!0),this.RankButton(h,L,n.sp,new c(236,92),new c(440,124))}}f=null}P.frameCount%20===0&&G.I.Bubbles(new s(R0.Range(-4,4),-6,R0.Range(0,6)),.6,2),yield null}U.I.focus.w=0;for(const k of o)K.Destroy(k.gameObject);E.I.SetUnder(!1),G.I.Clear()}Shade_(){let e=_.Full(this.screen,"bg");e.gameObject.AddComponent(M0).color=_.A(_.Navy,.9),e.offsetMin=new c(0,-400),e.offsetMax=new c(0,400)}*Gear(){for(;;){this.Open("Gear"),this.Shade_(),this.Header("낚시 장비"),this.Back("home"),this.Coins(this.screen);let e=!1;this.go=!1;let t=["낚싯대","릴","낚싯줄"],a=["물고기 체력을 더 빨리 깎아요","더 빠르게 감아요","더 센 힘을 버텨요 · 대형어 필수"],o=[I.D.rod,I.D.reel,I.D.line],i=[_.Hot.$c(),_.Cyan.$c(),_.Yel.$c()];for(let n=0;n<3;n++){let h=n,r=_.Img(this.screen,_.Round,x.white,T.Top,new c(0,-400-n*400),new c(980,360),!1);_.Txt(r.transform,(t[n]??"")+"  Lv."+o[n],70,_.Ink,T.Mid,new c(-150,100),new c(620,90),!0,3),_.Txt(r.transform,a[n],38,_.C(5595514,1),T.Mid,new c(-150,24),new c(620,60),!1,3);for(let v=0;v<10;v++)_.Img(r.transform,null,v<o[n]?i[n].$c():_.C(14541804,1),T.Mid,new c(-436+v*58,-84),new c(v%3===0?46:32,88),!1);let l=I.UpgradeCost(o[n]),p=o[n]>=10,f=I.D.coins>=l&&!p;_.Btn(r.transform,p?"최고":`강화
`+l,f?i[n].$c():_.C(13160668,1),f&&n!==0?_.Ink.$c():x.white,new c(1,.5),new c(-150,0),new c(230,260),()=>{if(!f){A.Play("fail",.5,1);return}I.D.coins-=l,h===0?I.D.rod++:h===1?I.D.reel++:I.D.line++,I.Write(),A.Play("good",1,1),e=!0,this.go=!0},52,!0)}for(_.Txt(this.screen,"물고기를 팔면 '코드'를 얻어요",36,_.Mute,T.Bot,new c(0,160),new c(1e3,50),!1,4);!this.go;)yield null;if(!e)break}}*Nick(e){yield this.AskNick(),e()}*Settings(){for(;;){this.Open("Settings"),this.Shade_(),this.Header("설정"),this.Back("home");let e=!1;this.go=!1;let t=()=>{I.Write(),e=!0,this.go=!0};_.Btn(this.screen,"소리: "+((I.D.mute?"꺼짐":"켜짐")??""),x.white,_.Ink,T.Top,new c(0,-330),new c(940,140),()=>{I.D.mute=!I.D.mute,it.volume=I.D.mute?0:1,t()},52,!0),_.Btn(this.screen,"그래픽: "+((I.D.lowSpec?"가볍게":"최고")??""),x.white,_.Ink,T.Top,new c(0,-500),new c(940,140),()=>{I.D.lowSpec=!I.D.lowSpec,this.tier=0,this.Quality(),t()},52,!0),_.Btn(this.screen,"랭킹 이름: "+((I.D.nick.length>0?I.D.nick:"없음")??""),x.white,_.Ink,T.Top,new c(0,-670),new c(940,140),(()=>this.StartCoroutine(this.Nick(t))),52,!0);let a=null,o=null;for(_.Txt(this.screen,`상품 정보: Open Food Facts (ODbL), UPCitemdb, Google Books, 식품안전나라
바코드 인식: ZXing-C++ (Apache-2.0), zxing-wasm (MIT)
글꼴: Black Han Sans, Pretendard (OFL) · 그림: Fluent Emoji (MIT)`,28,_.Mute,T.Bot,new c(0,190),new c(1e3,160),!1,4);!this.go;)yield null;if(O(a)&&(I.D.kfdaKey=a.text.trim(),I.D.server=o.text.trim()),I.Write(),!e)break}}}class oi{constructor(){this.rank=0,this.unique=0,this.stars=0,this.id=null,this.nick=null,this.fish=null,this.product=null,this.date=null,this.length=0,this.weight=0,this.mine=!1,this.manual=!1}static $meta={rank:"n",unique:"n",stars:"n",id:"s",nick:"s",fish:"s",product:"s",date:"s",length:"n",weight:"n",mine:"b",manual:"b"}}class es{constructor(){this.rows=null,this.me=null,this.total=0}static $meta={rows:[()=>oi],me:()=>oi,total:"n"}}class yt{constructor(){this.ok=!1,this.rank=0,this.total=0,this.error=null}static $meta={ok:"b",rank:"n",total:"n",error:"s"}}class ts{constructor(){this.found=!1,this.name=null,this.category=null,this.quantity=null,this.dimension=null,this.source=null}static $meta={found:"b",name:"s",category:"s",quantity:"s",dimension:"s",source:"s"}}class is{constructor(){this.player=null,this.nick=null,this.code=null,this.species=null,this.product=null,this.fish=null,this.length=0,this.weight=0,this.perfect=!1,this.manual=!1,this.unique=0}static $meta={player:"s",nick:"s",code:"s",species:"s",product:"s",fish:"s",length:"n",weight:"n",perfect:"b",manual:"b",unique:"n"}}class s0{constructor(){}static get Base(){try{return new Ci(J0.absoluteURL).origin}catch{return""}}static get Online(){return s0.Base.length>8}static*Send(e,t,a){e.timeout=t,yield e.SendWebRequest(),a(e.result===1||e.responseCode>=400n&&e.responseCode<500n?e.downloadHandler.text:null)}static Parse(e,t){try{return t?ue.FromJson(e,t):null}catch{return null}}static*Wake(){s0.Online&&(yield s0.Send(j0.Get((s0.Base??"")+"/api/health"),90,e=>{}))}static*Product(e,t){let a=null;s0.Online&&(yield s0.Send(j0.Get((s0.Base??"")+"/api/product/"+(e??"")),14,(o=>a=o))),t(s0.Parse(ts,a))}static*Ranking(e,t,a){let o=null;s0.Online&&(yield s0.Send(j0.Get((s0.Base??"")+"/api/rank?kind="+(e??"")+"&period="+(t??"")+"&player="+(I.D.player??"")),75,(i=>o=i))),a(s0.Parse(es,o))}static*Register(e,t,a,o){if(!s0.Online){o(F(new yt,l=>{l.error="서버 주소가 아직 없어요. 설정에서 넣어 주세요."}));return}let i=null,n=I.Product(e.code),h=Pi.GetBytes(ue.ToJson(F(new is,l=>{l.player=I.D.player,l.nick=I.D.nick,l.code=e.code,l.species=e.species,l.product=t,l.fish=a,l.length=e.length,l.weight=e.weight,l.perfect=e.perfect,l.manual=n!=null&&n.byUser,l.unique=e.unique}))),r=new j0((s0.Base??"")+"/api/rank","POST");r.uploadHandler=new Li(h),r.downloadHandler=new Ei,r.SetRequestHeader("Content-Type","application/json"),yield s0.Send(r,75,(l=>i=l)),o(s0.Parse(yt,i)??F(new yt,l=>{l.error="서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요."}))}}class ss{constructor(){}static Prompt(e,t){return Wt.BSeaPrompt(e,t)}static Vibrate(e){Wt.BSeaVibrate(e)}}class hi{constructor(){this.code=null,this.name=null,this.category=null,this.species=null,this.x=0,this.y=0,this.z=0,this.byUser=!1,this.typed=!1,this.source=null}static $meta={code:"s",name:"s",category:"s",species:"s",x:"n",y:"n",z:"n",byUser:"b",typed:"b",source:"s"}}class ri{constructor(){this.code=null,this.species=null,this.name=null,this.date=null,this.length=0,this.weight=0,this.perfect=!1,this.typed=!1,this.ranked=!1,this.unique=0,this.price=0}static $meta={code:"s",species:"s",name:"s",date:"s",length:"n",weight:"n",perfect:"b",typed:"b",ranked:"b",unique:"n",price:"n"}}class li{constructor(){this.nick="",this.player="",this.server="",this.coins=120,this.rod=1,this.reel=1,this.line=1,this.casts=0,this.caught=0,this.best=0,this.lowSpec=!1,this.mute=!1,this.tutorial=!1,this.kfdaKey="",this.products=[],this.fish=[],this.used=[]}static $meta={nick:"s",player:"s",server:"s",coins:"n",rod:"n",reel:"n",line:"n",casts:"n",caught:"n",best:"n",lowSpec:"b",mute:"b",tutorial:"b",kfdaKey:"s",products:[()=>hi],fish:[()=>ri],used:["s"]}}class I{constructor(){}static get PathOf(){return J0.persistentDataPath+"/barcode_sea.json"}static Load(){try{let e=Ke.GetString("barcode_sea","");if(e.length>0){let t=ue.FromJson(li,e);t!=null&&(I.D=t)}}catch(e){Te.LogWarning(e.message)}if(I.D.used==null&&(I.D.used=[]),I.D.fish!=null)for(const e of I.D.fish)I.D.used.includes(e.code)||I.D.used.push(e.code);I.D.player||(I.D.player=Si().ToString("N")),I.D.products==null&&(I.D.products=[]),I.D.fish==null&&(I.D.fish=[])}static Write(){Ke.SetString("barcode_sea",ue.ToJson(I.D)),Ke.Save()}static Product(e){return I.D.products.find((t=>t.code===e))??null}static SetProduct(e){wi(I.D.products,(t=>t.code===e.code)),I.D.products.push(e),I.Write()}static PhotoPath(e){return J0.persistentDataPath+"/"+("photo_"+(e??"")+".jpg")}static Photo(e){try{let t=I.PhotoPath(e);if(!Re.Exists(t))return null;let a=new de(2,2,1,!0);if(a.LoadImage(Re.ReadAllBytes(t),!1))return a.wrapMode=0,a}catch{}return null}static Used(e){return I.D.used.includes(e)}static Use(e){I.D.used.includes(e)||I.D.used.push(e)}static Price(e,t,a,o){return b.RoundToInt((26+Math.imul(20*e,e))*(1+t*.28)*(a?1.2:1)*(o>0?1.5+o:1))}static UpgradeCost(e){return 60+Math.imul(e,e)*45}}class A extends c0{constructor(){super(),this.one=null,this.bgmA=null,this.bgmB=null,this.reel=null,this.tense=null,this.sea=null,this.at=0,this.clips=new Map,this.cur=null,this.vA=0,this.vB=0}Awake(){A.I=this,this.one=new Array(10).fill(null);for(let e=0;e<this.one.length;e++)this.one[e]=this.Src(!1);this.bgmA=this.Src(!0),this.bgmB=this.Src(!0),this.reel=this.Src(!0),this.tense=this.Src(!0),this.sea=this.Src(!0),this.Loop(this.reel,"reel"),this.Loop(this.tense,"tension"),this.Loop(this.sea,"sea"),this.sea.volume=.35,it.volume=I.D.mute?0:1}Src(e){let t=this.gameObject.AddComponent(Di);return t.playOnAwake=!1,t.loop=e,t.spatialBlend=0,t}Clip(e){let t=null;return G0(this.clips,e,N(()=>t,a=>{t=a}))||(t=oe.Load(nt,"BSea/Audio/"+(e??"")),se(this.clips,e,t)),t}Loop(e,t){e.clip=this.Clip(t),e.volume=0,O(e.clip)&&e.Play()}static Play(e,t,a){if(!O(A.I))return;let o=A.I.Clip(e);if(!O(o))return;let i=A.I.one[A.I.at++%A.I.one.length];i.clip=o,i.volume=t,i.pitch=a,i.Play()}static Music(e){if(!O(A.I)||A.I.cur===e)return;A.I.cur=e;let t=A.I.bgmA;A.I.bgmA=A.I.bgmB,A.I.bgmB=t;let a=A.I.vA;A.I.vA=A.I.vB,A.I.vB=a,A.I.bgmA.clip=e==null?null:A.I.Clip(e),A.I.vA=0,O(A.I.bgmA.clip)&&A.I.bgmA.Play()}static Reel(e){O(A.I)&&(A.I.reel.volume=b.MoveTowards(A.I.reel.volume,e>0?.55:0,P.unscaledDeltaTime*6),A.I.reel.pitch=.7+e*.8)}static Tension(e){O(A.I)&&(A.I.tense.volume=b.Clamp01((e-.6)*1.6)*.6,A.I.tense.pitch=.8+e*.6)}Update(){let e=P.unscaledDeltaTime;this.vA=b.MoveTowards(this.vA,.62,e*.8),this.vB=b.MoveTowards(this.vB,0,e*.8),this.bgmA.volume=this.vA,this.bgmB.volume=this.vB,this.bgmA.pitch=O(E.I)&&(this.cur==="fight"||this.cur==="erratic")?1+E.I.Rage*.06:1}}class a0{constructor(){}static Buzz(e,t){ss.Vibrate(e)}}class i0{constructor(){this.list=null,this.keys=[]}$k0(e){this.list=e;for(const t of e)for(let a=-1;a<t.keywords.length;a++){let i=(a<0?t.product:t.keywords[a]).trim().toLowerCase();if(i.length===0)continue;let n=i.split("+");for(let h=0;h<n.length;h++)n[h]=i0.IsAscii(n[h])?E0.Replace(n[h],"[^a-z0-9%&]+"," ").trim():n[h].replaceAll(" ","");this.keys.push(new Ve(n,t.index,a<0&&!i0.IsAscii(n[0])?.8:0))}return this}Rank(e,t,a){let o=new Array(this.list.length).fill(0);this.Accumulate(e,1,o),this.Accumulate(t,.55,o);let i=[];for(let n=0;n<o.length;n++)o[n]>0&&i.push(new Ue(this.list[n],o[n]));return i.sort(((n,h)=>h.score!==n.score?Ge(h.score,n.score):Ge(n.sp.index,h.sp.index))),i.length>a&&i.splice(a,i.length-a),i}Accumulate(e,t,a){if(!e)return;let o=e.toLowerCase().normalize("NFC");o=E0.Replace(o,"[\\(\\[\\{][^\\)\\]\\}]*[\\)\\]\\}]"," ");let i=" "+E0.Replace(o,"[^a-z0-9%&]+"," ").trim()+" ",n=o.split(new RegExp("[^0-9a-z가-힣%&]+","u")),h=n.join(""),r=new Map,l=new Map;for(const p of this.keys){let f=p.bonus,v=!0,w=p.all.length>1,g=-1;for(const k of p.all){let B=i0.Match(k,i,h,n,w);if(B<=0){v=!1;break}if(f+=B,w&&!i0.IsAscii(k)){let S=h.lastIndexOf(k);if(S<g){v=!1;break}g=S}}if(!v)continue;w&&(f+=1.2);let m=0;G0(r,p.sp,N(()=>m,k=>{m=k}))?f>m?(se(l,p.sp,i0.Get(l,p.sp)+m*.12),se(r,p.sp,f)):se(l,p.sp,i0.Get(l,p.sp)+f*.12):se(r,p.sp,f)}for(const p of r)a[p[0]]+=(p[1]+Math.min(1.5,i0.Get(l,p[0])))*t}static Get(e,t){let a=0;return G0(e,t,N(()=>a,o=>{a=o}))?a:0}static Match(e,t,a,o,i){if(e.length===0)return 0;if(i0.IsAscii(e)){let p=t.lastIndexOf(" "+(e??"")+" "),f=e.length;if(p<0&&(p=t.lastIndexOf(" "+(e??"")+"s ")),p<0)return 0;let v=t.slice(p+1+f).trimStart();if(!i&&(v.startsWith("flavo")||v.startsWith("scent")||v.startsWith("free ")))return .4;let w=(p+f)/Math.max(1,t.length-2),g=1;for(const m of qe(e))m===32&&g++;return 1.6+Math.min(f,14)*.22+(g-1)*1.3+w*.9}if(e.length===1){for(const p of o){let f=Rt(p,"0123456789gkml");if(f.endsWith(e))return f.length===1?3.4:3}return 0}let n=a.lastIndexOf(e);if(n<0)return 0;let h=n+e.length,r=h/a.length;if(!i&&h<a.length&&(a.charCodeAt(h)===47579||a.charCodeAt(h)===54693))return .5;let l=i?.95:.3;for(const p of o)if(!(p.length<e.length)){if(p===e){l=1.18;break}p.endsWith(e)?l=Math.max(l,1):p.startsWith(e)&&(l=Math.max(l,xi(p.charCodeAt(e.length))?1:e.length>=3?.9:.55))}return l<.5&&!i0.InOneToken(e,o)&&(l=.92),(e.length*1.55+r*1.5)*l}static InOneToken(e,t){for(const a of t)if(a.indexOf(e,4)>=0)return!0;return!1}static IsAscii(e){for(const t of qe(e))if(t>127)return!1;return!0}static RealSize(e,t,a,o){let i=e.cm.$c(),n=(a??""??"")+" "+(t??""??""),h=i0.Dim3.Match(o??"");if(h.Success){let v=2.54,w=h.Groups[4].Value.toLowerCase();w==="cm"?v=1:w==="mm"&&(v=.1);let g=i0.F(h.Groups[1].Value)*v,m=i0.F(h.Groups[2].Value)*v,k=i0.F(h.Groups[3].Value)*v,B=new s(g,m,k),S=Y0.Effective(B)/Y0.Effective(i);if(g>0&&m>0&&k>0&&S>.25&&S<4)return s.op_Multiply(i,S)}let r=1,l=i.x*i.y*i.z*.65,p=e.category==="곡물·신선"||e.category==="양념·소스"||e.category==="유제품"||e.category==="세제·청소"||e.category==="반려동물"||e.category==="유아·기타"||e.category==="욕실·위생";for(const v of i0.Qty.Matches(n)){let w=i0.F(v.Groups[1].Value.replaceAll(",",".")),g=v.Groups[2].Value.toLowerCase();if(!(w<=0)){if(g==="인치"||g==="inch"||g==='"')if(e.shape==="screen"||e.product==="노트북"||e.product==="태블릿")r=b.Clamp(w*2.54*.872/i.x,.3,2);else continue;else{let m=g==="ml"||g==="㎖"||g==="l"||g==="ℓ"||g==="리터"||g==="cl",k=w*(g==="l"||g==="ℓ"||g==="리터"||g==="kg"||g==="㎏"?1e3:g==="cl"?10:1);if(!m&&!p)continue;r=b.Clamp(Math.pow(k/l,.33333334),.5,2.2)}break}}let f=i0.Pack.Match(n);if(f.Success){let v=i0.F(f.Groups[1].Success?f.Groups[1].Value:f.Groups[2].Value);v>=2&&v<=200&&!e.product.includes("롤")&&(r*=Math.min(1.7,Math.pow(v,.2)))}return s.op_Multiply(i,r)}static F(e){let t=0;return ki(e,N(()=>t,a=>{t=a}))?t:0}}class Ve{constructor(e,t,a){this.all=e,this.sp=t,this.bonus=a}static $z(){return new Ve(null,0,0)}$c(){return new Ve(this.all,this.sp,this.bonus)}}class Ue{constructor(e,t){this.sp=e,this.score=t}static $z(){return new Ue(null,0)}$c(){return new Ue(this.sp,this.score)}}class e0{constructor(){}static Valid(e){if(!e||!(e.length===8||e.length===12||e.length===13))return!1;let t=0;for(let a=0;a<e.length;a++){if(e.charCodeAt(a)<48||e.charCodeAt(a)>57)return!1;let o=(e.length-1-a)%2===0?1:3;t+=Math.imul(e.charCodeAt(a)-48,o)}return t%10===0}static Normalize(e){return e!=null&&e.length===12?"0"+(e??""):e}static IsBook(e){return e!=null&&e.length===13&&(e.startsWith("978")||e.startsWith("979"))}static IsMagazine(e){return e!=null&&e.length===13&&e.startsWith("977")}static IsStoreInternal(e){return e!=null&&e.length===13&&e.charCodeAt(0)===50}static Modules(e){let t=new Array(96).fill(0),a=e??"";if(a.length!==13){let n=e0.Hash(a),h="";for(let r=0;r<13;r++)h=h+String.fromCharCode(48+Number(n%10n)),n=BigInt.asUintN(64,n/10n+7919n);a=h}let o=new zi("101"),i=e0.Parity[a.charCodeAt(0)-48];for(let n=1;n<13;n++){let h=e0.L[a.charCodeAt(n)-48];n===7&&o.Append("01010");for(let r=0;r<7;r++){let l=0;n<7&&i.charCodeAt(n-1)===76?l=h.charCodeAt(r):n<7?l=h.charCodeAt(6-r)===49?48:49:l=h.charCodeAt(r)===49?48:49,o.Append(String.fromCharCode(l))}}o.Append("101");for(let n=0;n<95;n++)t[n]=o.$get(n)-48;return t}static Hash(e){let t=1469598103934665603n;for(const a of qe(e??""))t=BigInt.asUintN(64,t^BigInt(a)),t=BigInt.asUintN(64,t*1099511628211n);return t}static Rnd(e,t){let a=e0.Hash((e??"")+"#"+t);return a=BigInt.asUintN(64,a^a>>BigInt(33)),a=BigInt.asUintN(64,a*18397679294719823053n),a=BigInt.asUintN(64,a^a>>BigInt(33)),Number(Number(a&16777215n))/16777215}static Region(e){if(e==null||e.length!==13)return"미상의 바다";let t=0;return Mi(e.substr(0,3),N(()=>t,a=>{t=a}))?e0.IsBook(e)?"활자 해역":t===880?"한국 해역":t>=450&&t<=459||t>=490&&t<=499?"일본 해역":t>=690&&t<=699?"중국 해역":t<=139?"북미 해역":t>=300&&t<=379?"프랑스 해역":t>=400&&t<=440?"독일 해역":t>=500&&t<=509?"영국 해역":t>=800&&t<=839?"이탈리아 해역":t>=840&&t<=849?"스페인 해역":t===471?"대만 해역":t===893?"베트남 해역":t===885?"태국 해역":t>=930&&t<=939?"호주 해역":t>=200&&t<=299?"매장 내해":"원양 해역":"미상의 바다"}}class be{constructor(e,t){this.grade=e,this.reason=t}static $z(){return new be(0,null)}$c(){return new be(this.grade,this.reason)}}class g0{constructor(){}static Check(e){let t=new be(0,"");if(!e)return t.$c();let a=e.length===13&&e.charCodeAt(0)===48?e.slice(1):e,o=a.length,i=0,n=0,h=1,r=1,l=1,p=1,f=1,v=0,w=0;for(let m=0;m<o;m++){if(v|=1<<a.charCodeAt(m)-48,m===0)continue;let k=a.charCodeAt(m)-a.charCodeAt(m-1);h=k===0?h+1:1,l=k===1?l+1:1,p=k===-1?p+1:1,r=Math.max(r,h),f=Math.max(f,Math.max(l,p))}for(let m=0;m<10;m++)(v>>m&1)!==0&&w++;if(g0.Mirror(a,0,o))g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),3,"완전 거울수");else{let m=!1;for(let k=0;k+7<=o&&!m;k++)m=g0.Mirror(a,k,7);m&&g0.Add(N(()=>t,k=>{t=k}),N(()=>i,k=>{i=k}),N(()=>n,k=>{n=k}),2,"거울수")}r>=5?g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),3,"같은 숫자 "+r+"연속"):r===4&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),2,"같은 숫자 4연속"),f>=5?g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),2,"계단수 "+f+"칸"):f===4&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),1,"계단수 4칸");let g=!1;for(let m=0;m+6<=o&&!g;m++)g=a.charCodeAt(m)===a.charCodeAt(m+3)&&a.charCodeAt(m+1)===a.charCodeAt(m+4)&&a.charCodeAt(m+2)===a.charCodeAt(m+5)&&r<4;return g&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),2,"반복수"),w<=4&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),2,"숫자 "+w+"종류뿐"),a.includes("777")&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),1,"행운의 777"),a.charCodeAt(0)===a.charCodeAt(o-1)&&g0.Add(N(()=>t,m=>{t=m}),N(()=>i,m=>{i=m}),N(()=>n,m=>{n=m}),1,"처음과 끝이 같은 "+String.fromCharCode(a.charCodeAt(0))),t.grade=n===0?0:Math.min(3,i+(n>1?1:0)),t.$c()}static Mirror(e,t,a){for(let o=0;o<(a/2|0);o++)if(e.charCodeAt(t+o)!==e.charCodeAt(t+a-1-o))return!1;return!0}static Add(e,t,a,o,i){a.v++,o>t.v&&(t.v=o),e.v.reason=e.v.reason+(((e.v.reason.length>0?" + ":"")??"")+(i??""))}}class u0{constructor(){}static Make(e,t,a){if(a<=0)return e;let o=e.Clone();o.unique=Math.min(3,a),o.name=(u0.Prefix[o.unique]??"")+(e.name??""),o.rarity=5,o.seed=e0.Rnd(t,21);let i=e.Flat?u0.WildFlat:u0.Wild,n=Math.trunc(e0.Rnd(t,22)*i.length)%i.length;i[n]===e.kind&&(n=(n+1)%i.length),o.kind=i[n],o.hue=b.Lerp(1.5,4.8,e0.Rnd(t,23));let h=u0.Hex(u0.Neon[Math.trunc(e0.Rnd(t,24)*4)%4]);o.c1=x.Lerp(u0.Hue(e.c1,o.hue),h.$c(),.14),o.c2=x.Lerp(u0.Hue(e.c2,o.hue),new x(.05,.02,.1,1),.35),o.c3=h.$c();let r=o.unique===1?1:o.unique===2?3:4,l=["barcodefin","glitchcube","erreyes","errhalo"];o.parts=new Array(e.parts.length+r).fill(null),yi(e.parts,o.parts,0);for(let p=0;p<r;p++)o.parts[e.parts.length+p]=l[p];return o}static Hex(e){return new x((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1)}static Hue(e,t){let a=Math.cos(t),o=Math.sin(t)*.57735,i=(e.r+e.g+e.b)/3*(1-a);return new x(b.Clamp01(e.r*a+(e.b-e.g)*o+i),b.Clamp01(e.g*a+(e.r-e.b)*o+i),b.Clamp01(e.b*a+(e.g-e.r)*o+i),1)}}class O0{constructor(){this.index=0,this.name=null,this.product=null,this.category=null,this.shape=null,this.kind=null,this.emoji=null,this.cm=new s,this.c1=new x,this.c2=new x,this.c3=new x,this.parts=null,this.keywords=null,this.rarity=0,this.unique=0,this.hue=0,this.seed=0}Clone(){return gi(this)}get LabelFile(){return"labels/f"+k0(this.index,"000")+".jpg"}get EffectiveCm(){return Y0.Effective(this.cm)}get BaseLength(){return Y0.FishLength(this.cm)}get Flat(){return this.cm.z>this.cm.y*1.7}static Parse(e){let t=[],a="기타";for(const o of e.split(`
`)){let i=bi(o,"\r \uFEFF");if(i.length===0||i.startsWith("//"))continue;if(i.charCodeAt(0)===35){a=i.slice(1);continue}let n=i.split("|");if(n.length!==10)continue;let h=n[3].split(","),r=n[5].split(",");t.push(F(new O0,l=>{l.index=t.length,l.category=a,l.name=n[0],l.product=n[1],l.shape=n[2],l.cm=new s(O0.F(h[0]),O0.F(h[1]),O0.F(h[2])),l.kind=n[4],l.c1=O0.Hex(r[0]),l.c2=O0.Hex(r[1]),l.c3=O0.Hex(r[2]),l.parts=n[6].length===0?new Array(0).fill(null):n[6].split(","),l.rarity=parseInt(n[7],10),l.emoji=n[8],l.keywords=n[9].split(",")}))}return t}static F(e){return parseFloat(e)}static Hex(e){let t=parseInt(e,16);return new x((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,1)}}class Y0{constructor(){}static Effective(e){let t=Math.max(e.x,Math.max(e.y,e.z)),a=Math.pow(Math.max(.05,e.x*e.y*e.z),.33333334);return .5*t+.8*a}static FishLength(e){return .3*Math.pow(Y0.Effective(e)/6,1.12)}static WeightKg(e){return 11.5*e*e*e}}class p0{constructor(){}static Url(e){let t=(J0.streamingAssetsPath??"")+"/"+(e??"");return t.includes("://")?t:"file://"+(t??"")}static*Get(e,t){let a=null;if(G0(p0.map,e.index,N(()=>a,i=>{a=i}))&&O(a)){Tt(p0.order,e.index),p0.order.push(e.index),t(a);return}let o=null;for(let i=0;i<3&&o==null;i++){let n=j0.Get(p0.Url(e.LabelFile));n.timeout=20,yield n.SendWebRequest(),n.result===1&&(o=n.downloadHandler.data)}if(o==null){Te.LogWarning("포장 그림을 불러오지 못했습니다: "+(e.LabelFile??"")),t(null);return}if(G0(p0.map,e.index,N(()=>a,i=>{a=i}))&&O(a)){t(a);return}for(a=new de(2,2,1,!0),a.LoadImage(o,!0),a.wrapMode=0,a.filterMode=2,a.anisoLevel=8,se(p0.map,e.index,a),p0.order.push(e.index);p0.order.length>18;){let i=p0.order[0];p0.order.splice(0,1);let n=null;G0(p0.map,i,N(()=>n,h=>{n=h}))&&(p0.map.delete(i),O(n)&&K.Destroy(n))}t(a)}}class ye extends c0{constructor(){super(),this.sp=null,this.length=1,this.swim=new j(.04,5,0,1),this.fx=new j(0,0,.6,0),this.bend=new c,this.jaw=0,this.flap=1,this.halfHeight=0,this.halfWidth=0,this.kdAmp=1,this.mat=null,this.mesh=null,this.jawTo=0,this.photo=null}static Create(e,t,a){let i=new b0(e.name,[]).AddComponent(ye);return i.Setup(e,t,a),i}Setup(e,t,a){this.sp=e,this.length=t,this.photo=a;let o=d.Build(e);this.mesh=o.md.ToMesh(e.name),this.mat=new A0(E.Sh("Fish")),this.halfHeight=o.hh,this.halfWidth=o.hw,E.I.StartCoroutine(p0.Get(e,n=>{O(this.mat)&&O(n)&&this.mat.SetTexture("_MainTex",n)})),O(a)&&(this.mat.SetTexture("_PhotoTex",a),this.mat.SetFloat("_Skin",1)),this.mat.SetVector("_Zone",new j(o.zTail,o.zHead,0,0));let i=o.kd;this.kdAmp=i.waveAmp,this.swim=new j(.03*i.waveAmp,5/Math.sqrt(Math.max(.3,t)),0,i.waveFreq),this.mat.SetColor("_Glow",e.c3.$c()),this.mat.SetColor("_Iris",o.Iris),this.mat.SetFloat("_Foil",o.Foil),this.mat.SetVector("_Err",new j(e.unique>0?.45+.25*e.unique:0,e.hue,e.seed*50,0)),this.gameObject.AddComponent(D0).sharedMesh=this.mesh,this.gameObject.AddComponent(H0).sharedMaterial=this.mat,this.transform.localScale=new s(t,t,t),this.Push()}Bite(e){this.jawTo=e}Update(){this.jaw=b.Lerp(this.jaw,this.jawTo,1-Math.exp(-P.deltaTime*14)),this.fx.x=Math.max(0,this.fx.x-P.deltaTime*4),this.Push()}Push(){this.mat.SetVector("_Swim",this.swim.$c()),this.mat.SetVector("_Bend",new j(this.bend.x,this.bend.y,this.jaw+.12*Math.max(0,Math.sin(P.time*2.1)),this.flap)),this.mat.SetVector("_Fx",this.fx.$c())}get MouthPos(){return this.transform.TransformPoint(new s(0,0,.5))}OnDestroy(){O(this.mesh)&&K.Destroy(this.mesh),O(this.mat)&&K.Destroy(this.mat)}}class d{constructor(){this.md=new D,this.sp=null,this.kd=null,this.zTail=0,this.zProd=0,this.zHead=0,this.zMouth=0,this.zTip=0,this.hh=0,this.hw=0,this.unit=0,this.zL0=0,this.zL1=0,this.labelAspect=0,this.flat=!1,this.tipPos=new s,this.eyePos=new s,this.eyeR=0,this.mouthY=0,this.su=0,this.sl=0,this.shp=null,this.arc=null,this.mSkinTop=C.$z(),this.mSkinBot=C.$z(),this.mFin=C.$z(),this.mFinTip=C.$z(),this.mLabel=C.$z(),this.ks=null}static Build(e){let t=new d;return t.sp=e,t.Run(),t}static Slopes(e){let t=e.length;for(let a=0;a<4;a++){let o=(n=>a===0?e[n].h:a===1?e[n].w:a===2?e[n].n:e[n].cy),i=new Array(t-1).fill(0);for(let n=0;n<t-1;n++)i[n]=(o(n+1)-o(n))/Math.max(1e-5,e[n+1].z-e[n].z);for(let n=0;n<t;n++){let h=0;if(n===0)h=i[0];else if(n===t-1)h=i[t-2];else if(i[n-1]*i[n]<=0)h=0;else{let r=e[n].z-e[n-1].z,l=e[n+1].z-e[n].z,p=2*l+r,f=l+2*r;h=(p+f)/(p/i[n-1]+f/i[n])}a===0?e[n].mh=h:a===1?e[n].mw=h:a===2?e[n].mn=h:e[n].mc=h}}}static Her(e,t,a,o,i,n){let h=n*n,r=h*n;return(2*r-3*h+1)*e+(r-2*h+n)*i*a+(-2*r+3*h)*t+(r-h)*i*o}Sec(e,t,a,o,i){let n=0,h=this.ks.length-1;for(e=b.Clamp(e,this.ks[0].z,this.ks[h].z);h-n>1;){let v=(n+h)/2|0;this.ks[v].z<=e?n=v:h=v}let r=this.ks[n].$c(),l=this.ks[h].$c(),p=Math.max(1e-5,l.z-r.z),f=(e-r.z)/p;t.v=Math.max(1e-4,d.Her(r.h,l.h,r.mh,l.mh,p,f)),a.v=Math.max(1e-4,d.Her(r.w,l.w,r.mw,l.mw,p,f)),o.v=Math.max(1.6,d.Her(r.n,l.n,r.mn,l.mn,p,f)),i.v=d.Her(r.cy,l.cy,r.mc,l.mc,p,f)}static SP(e,t){return e<0?-Math.pow(-e,t):Math.pow(e,t)}P(e,t){let a=0,o=0,i=0,n=0;this.Sec(e,N(()=>a,f=>{a=f}),N(()=>o,f=>{o=f}),N(()=>i,f=>{i=f}),N(()=>n,f=>{n=f}));let h=Math.cos(t),r=Math.sin(t),l=1,p=b.Clamp01((e-this.zProd)/.05)*b.Clamp01((this.zHead-e)/.05);if(p>0)if(this.shp==="bag"||this.shp==="pouch"){let f=Math.max(1-(e-this.zProd)/(.32*this.unit),.35*(1-(this.zHead-e)/(.25*this.unit)));f>0&&(l+=p*f*.035*(Math.sin(t*9+e*11)+.6*Math.sin(t*17-e*23+1.3)))}else this.shp==="puffy"||this.shp==="caps"&&this.sp.kind==="eel"&&this.Has("quilt")?l-=p*.12*Math.pow(Math.abs(Math.cos((e-this.zProd)/(this.zHead-this.zProd)*3.1415927*6)),4):this.shp==="umb"?l-=p*.16*Math.pow(Math.abs(Math.cos(t*4)),3):this.shp==="pillow"?l+=p*.02*Math.sin(t*6+e*14):this.shp==="ball"&&this.Has("holes")?l-=.012*Math.max(0,Math.sin(t*14)*Math.sin(e*60/this.unit)):this.shp==="ring"&&this.Has("treads")?l-=p*.05*(b.Repeat(Math.atan2(r*a,e-(this.zProd+this.zHead)*.5)*7,1)>.7?1:0):this.shp==="guitar"||this.shp==="racket"||this.shp;return new s(d.SP(h,2/i)*o*l,n+d.SP(r,2/i)*a*l,e)}N(e,t){let a=.01,o=s.op_Subtraction(this.P(e,t+.01),this.P(e,t-.01)),i=s.op_Subtraction(this.P(e+.004,t),this.P(e-.004,t)),n=D.Unit(s.Cross(o.$c(),i.$c())),h=s.op_Subtraction(this.P(e,t),new s(0,this.CenterY(e),e));return(s.Dot(n.$c(),h.$c())<0?s.op_UnaryNegation(n):n.$c()).$c()}CenterY(e){let t=0,a=0,o=0,i=0;return this.Sec(e,N(()=>t,n=>{t=n}),N(()=>a,n=>{a=n}),N(()=>o,n=>{o=n}),N(()=>i,n=>{i=n})),i}HalfH(e){let t=0,a=0,o=0,i=0;return this.Sec(e,N(()=>t,n=>{t=n}),N(()=>a,n=>{a=n}),N(()=>o,n=>{o=n}),N(()=>i,n=>{i=n})),t}HalfW(e){let t=0,a=0,o=0,i=0;return this.Sec(e,N(()=>t,n=>{t=n}),N(()=>a,n=>{a=n}),N(()=>o,n=>{o=n}),N(()=>i,n=>{i=n})),a}Z(e){return b.Lerp(this.zProd,this.zHead,e)}Has(e){return this.sp.parts.indexOf(e)>=0}Zone(e){switch(e){case 97:return C.$z().$k0(this.sp.c1,0,.62,0);case 98:return C.$z().$k0(this.sp.c2,0,.55,0);case 99:return C.$z().$k0(this.sp.c3,.05,.66,0);case 109:return C.Hex(14673130,1,.82,0);case 100:return C.Hex(15253346,1,.86,0);case 107:return C.Hex(1513758,.1,.62,0);case 103:return C.$z().$k0(x.Lerp(this.sp.c1.$c(),this.sp.c2.$c(),.35),.15,.96,.04);case 119:return C.Hex(16184558,0,.5,0);case 102:return C.$z().$k0(x.Lerp(this.sp.c1.$c(),new x(.85,.87,.9,1),.55),.85,.7,0)}return this.mSkinTop.$c()}LabelMat(){let e=0,t=.5;switch(this.shp){case"can":case"spray":e=.55,t=.74;break;case"bag":case"pouch":case"tube":e=.22,t=.72;break;case"pet":case"glass":case"jar":case"pump":case"jug":case"perfume":case"bulb":t=.74;break;case"screen":t=.92;break;case"slab":t=this.sp.category==="전자기기"?.88:this.sp.category==="패션"?.15:.5;break;case"appl":case"car":case"iron":case"drill":t=.8,e=.1;break;case"puffy":case"pillow":case"sock":case"cap":case"chair":case"tent":t=.18;break;case"loaf":case"egg":t=.3;break;case"knife":case"spoon":t=.7;break}return C.$z().$k0(x.white,e,t,0)}Run(){this.kd=X.Get(this.sp.kind),this.shp=this.sp.shape,this.flat=this.sp.Flat;let e=b.Clamp(this.sp.cm.y/this.sp.cm.x,this.flat?.085:.16,.92),t=b.Clamp(this.sp.cm.z/this.sp.cm.x,.12,this.flat?.85:.8);!this.flat&&e>.7&&(e=.7+(e-.7)*.55),this.hh=e*.5,this.hw=t*.5,this.mSkinTop=C.$z().$k0(d.Dark(this.sp.c1),.04,.74,0),this.mSkinBot=C.$z().$k0(x.Lerp(this.sp.c2.$c(),x.white,.25),.02,.7,0),this.mFin=C.$z().$k0(this.sp.c3,.02,.62,0),this.mFinTip=C.$z().$k0(x.Lerp(this.sp.c3.$c(),this.sp.c1.$c(),.45),.02,.62,.05),this.mLabel=this.LabelMat();let a=S0.Get(this.shp),o=a[0].$c(),i=a[a.length-1].$c(),n=o.h<.45&&o.w<.5,h=o.w<.12,r=b.Clamp(e*.8,.16,.4)*this.kd.tailLen,l=b.Clamp(Math.max(e,t*.75)*.8,.17,.46)*this.kd.head;n&&(r*=.55),h&&(r*=.22),this.kd.stretch>1&&(r+=(this.kd.stretch-1)*(h?.75:.62)),this.kd.mouth==="snout"&&(l*=1.9),this.kd.mouth==="long"&&(l*=1.35);let p=r+1+l;this.unit=1/p,this.hh*=this.unit,this.hw*=this.unit,r*=this.unit,l*=this.unit,this.zTail=-.5,this.zProd=this.zTail+r,this.zHead=this.zProd+this.unit,this.zTip=this.zHead+l;let f=[],v=h?.84:n?o.h*.85:b.Lerp(.3,.2,this.hh*3),w=h?.045:n?o.w*.6:.13,g=o.cy*this.hh;if(this.kd.stretch>1){let R=h?.62:Math.max(.55,o.h*.8),L=Math.min(.5,R*this.hh/this.hw*.55),H=h?this.zProd-.02:this.zProd-.06;f.push(new B0(this.zTail,.07*this.hh,.05*this.hw,2,0,115,0,0,0,0)),f.push(new B0(b.Lerp(this.zTail,this.zProd,.35),.34*this.hh,.55*L*this.hw,2,g*.2,115,0,0,0,0)),f.push(new B0(b.Lerp(this.zTail,this.zProd,.72),R*.86*this.hh,L*this.hw,2,g*.6,115,0,0,0,0)),h&&f.push(new B0(H,.8*this.hh,.09*this.hw,2,g,115,0,0,0,0))}else f.push(new B0(this.zTail,v*this.hh,w*this.hw,2,g*.7,115,0,0,0,0)),h||(f.push(new B0(this.zTail+r*.3,b.Lerp(v,o.h,.22)*this.hh,b.Lerp(w,o.w,.2)*this.hw,2.05,g*.8,115,0,0,0,0)),f.push(new B0(this.zTail+r*.78,b.Lerp(v,o.h,.86)*this.hh,b.Lerp(w,o.w,.84)*this.hw,b.Lerp(2.1,o.n,.35),g,115,0,0,0,0)));this.zL0=9,this.zL1=-9;let m=115;for(const R of a){let L=this.zProd+R.s*this.unit;f.push(new B0(L,R.h*this.hh,R.w*this.hw,R.n,R.cy*this.hh,R.zone,0,0,0,0)),R.zone===76?(this.zL0=Math.min(this.zL0,L),this.zL1=Math.max(this.zL1,L)):m===76&&(this.zL1=Math.max(this.zL1,L)),m=R.zone}let k=this.kd.mouth==="snout"?[.12,.92,.3,.62,.55,.34,.85,.22,.96,.15,1,.02]:this.kd.mouth==="long"?[.22,.94,.5,.7,.75,.48,.92,.3,.985,.16,1,.02]:this.kd.mouth==="pucker"||this.kd.mouth==="beak"?[.28,.92,.55,.72,.75,.52,.92,.38,.985,.22,1,.02]:[.25,.97,.52,.85,.74,.68,.9,.46,.98,.22,1,.02];this.mouthY=this.hh*i.h*(this.kd.mouth==="low"?-.38:this.kd.mouth==="under"?.1:this.kd.mouth==="wide"?-.12:-.06);for(let R=0;R<k.length;R+=2){let L=k[R],H=k[R+1],W=this.flat?b.Lerp(1,H,.9)*b.Lerp(1,.72,L):H,$=H;this.flat&&($=Math.min(1.6,H*b.Lerp(1,1.7,Math.sin(L*3.1415927)))),f.push(new B0(this.zHead+l*L,i.h*$*this.hh,i.w*W*this.hw,b.Lerp(i.n,2.1,Math.min(1,L*1.8)),b.Lerp(i.cy*this.hh,this.mouthY,L*L),115,0,0,0,0))}this.ks=f.slice(),d.Slopes(this.ks),this.zMouth=this.zHead+l*(this.kd.mouth==="pucker"||this.kd.mouth==="beak"?.7:this.kd.mouth==="snout"?.28:this.kd.mouth==="long"?.3:this.kd.mouth==="wide"?.34:.42);let B=this.zTip-this.zMouth,S=this.HalfH(this.zMouth)/Math.max(.01,B);this.su=this.kd.open*.34*Math.min(1.2,S*1.1),this.sl=this.kd.open*.8*Math.min(1.2,S*1.1),this.ArcTable(),this.Body(),this.Mouth(),this.Eyes(),this.Gills(),this.Fins(),this.Extras(),this.Parts(),this.md.BakeOcclusion(18,72)}static Dark(e){let t=e.r*.3+e.g*.59+e.b*.11;return(t>.82?new x(e.r*.8,e.g*.86,e.b*.93,1):(t<.1?x.Lerp(e.$c(),new x(.22,.24,.3,1),.5):e.$c()).$c()).$c()}ArcTable(){let e=96;this.arc=new Array(97).fill(0);let t=(this.zL0+this.zL1)*.5,a=this.flat?0:-1.5707964,o=this.P(t,a);for(let n=1;n<=96;n++){let h=this.P(t,a+3.1415927*n/96);this.arc[n]=this.arc[n-1]+s.op_Subtraction(h,o).magnitude,o=h.$c()}let i=this.arc[96];for(let n=0;n<=96;n++)this.arc[n]/=i;this.labelAspect=this.flat?i/(this.zL1-this.zL0):(this.zL1-this.zL0)/i}Arc(e){let t=b.Clamp01(e)*(this.arc.length-1),a=Math.min(this.arc.length-2,Math.trunc(t));return b.Lerp(this.arc[a],this.arc[a+1],t-a)}Skin(e,t){let a=Math.sin(t);a=b.SmoothStep(0,1,b.InverseLerp(-.55,.25,a));let o=C.Lerp(this.mSkinBot,this.mSkinTop,a),i=.5+.5*Math.sin(e*70)*Math.sin(t*3+e*18);return o.Tint(1-.14*i*a)}Body(){let e=34;for(let t=0;t<2;t++){let a=(this.flat?0:-1.5707964)+t*3.1415927;for(let o=0;o<this.ks.length-1;o++){let i=this.ks[o].z,n=this.ks[o+1].z;if(i>=this.zMouth-1e-5)break;n>this.zMouth&&(n=this.zMouth);let h=n-i;if(h<1e-6)continue;let r=this.ks[o].zone,l=b.Clamp(Math.ceil(h/.016),1,52);h<.006&&(l=1);let p=(r===115?this.mSkinTop.$c():(r===76?this.mLabel.$c():this.Zone(r)).$c()).$c(),f=t;this.md.Grid(34,l,((v,w)=>this.P(b.Lerp(i,n,w),a+v*3.1415927)),((v,w)=>(r===115?this.Skin(b.Lerp(i,n,w),a+v*3.1415927):p.$c()).$c()),r!==76?null:(v,w)=>{let g=b.Clamp01((b.Lerp(i,n,w)-this.zL0)/(this.zL1-this.zL0)),m=this.Arc(v);return this.flat?new s(f===0?1-m:m,g,1):f===0?new s(g,m,1):new s(1-g,1-m,1)},r!==115?null:((v,w)=>new j(b.Lerp(i,n,w)*34,(v+f)*3.1415927*34*Math.min(.3,this.HalfH(b.Lerp(i,n,w))+this.HalfW(b.Lerp(i,n,w)))*.55,1,1)),!1,null)}}}LipAngle(e){let t=-1.5707964,a=1.5707964,o=b.Lerp(this.mouthY,this.CenterY(e),b.Clamp01((e-this.zMouth)/(this.zTip-this.zMouth)));for(let i=0;i<18;i++){let n=(t+a)*.5;this.P(e,n).y<o?t=n:a=n}return b.Clamp((t+a)*.5,-1.35,1.35)}Jaw(e,t,a){let o=(e-this.zMouth)/(this.zTip-this.zMouth),i=this.P(e,t);return a?i.y+=this.su*(e-this.zMouth):(i.y-=this.sl*(e-this.zMouth),i.z=this.zMouth+(e-this.zMouth)*.93,i.x*=1-.06*o),i.$c()}PatchJaw(e){for(let t=e;t<this.md.v.length;t++){let a=this.md.uv1[t].$c();a.w=b.Clamp01((this.md.v[t].z-this.zMouth)/(this.zTip-this.zMouth)),this.md.uv1[t]=a.$c()}}Mouth(){let e=C.Hex(8000548,0,.75,0),t=C.Hex(1836040,0,.3,0),a=C.Hex(14702186,0,.8,0),o=C.Lerp(C.$z().$k0(x.Lerp(this.sp.c3.$c(),this.sp.c1.$c(),.35),0,.78,0),this.mSkinTop,.25),i=C.Hex(16776170,0,.85,0),n=12,h=0;for(let r=0;r<2;r++){let l=r===0;h=this.md.v.length;let p=(f=>b.Lerp(this.zMouth,this.zTip,1-(1-f)*(1-f)*.35-(1-f)*.65));if(this.md.Grid(26,12,(f,v)=>{let w=p(v),g=this.LipAngle(w);return this.Jaw(w,l?b.Lerp(g,3.1415927-g,f):b.Lerp(3.1415927-g,6.2831855+g,f),l)},(f,v)=>{let w=p(v),g=this.LipAngle(w);return this.Skin(w,l?b.Lerp(g,3.1415927-g,f):b.Lerp(3.1415927-g,6.2831855+g,f))},null,((f,v)=>new j(p(v)*34,f*7,.5,1)),!1,null),this.md.Grid(8,8,(f,v)=>{let w=p(v),g=this.LipAngle(w),m=this.Jaw(w,g,l),k=this.Jaw(w,3.1415927-g,l),B=s.Lerp(m.$c(),k.$c(),f);return B.y+=(l?1:-1)*this.HalfH(w)*.22*Math.sin(f*3.1415927)*(1-v),B.$c()},((f,v)=>C.Lerp(t,e,v*1.4)),null,null,!1,null),this.kd.mouth!=="beak"){let f=Math.min(this.HalfH(this.zMouth),.12)*(this.kd.mouth==="pucker"?.17:.085),v=D.Curve(33,w=>{let g=Math.abs(w*2-1),m=p(1-g),k=this.LipAngle(m);return this.Jaw(m,w<.5?k:3.1415927-k,l)});this.md.Tube_0(v,(w=>f*(.55+.45*Math.sin(w*3.1415927))),(w=>o.$c()),7,!0)}else{let f=this.HalfW(b.Lerp(this.zMouth,this.zTip,.5))*.62,v=this.Jaw(b.Lerp(this.zMouth,this.zTip,.72),this.LipAngle(b.Lerp(this.zMouth,this.zTip,.72)),l).y,w=b.Lerp(this.zMouth,this.zTip,.74);for(let g=-1;g<=1;g+=2)this.md.Box(z.$z().$k0(new s(g*f*.42,v+(l?-.1:.1)*f,w),M.identity,new s(f*.78,f*.55,f*.42)),i,.3)}if(this.kd.teeth>0){let f=b.RoundToInt(this.kd.mouth==="snout"?26:this.kd.mouth==="long"?18:14),v=Math.min(this.zTip-this.zMouth,this.HalfH(this.zMouth)*1.6)*.2*this.kd.teeth;for(let w=0;w<f;w++){let g=(w+(l?.5:1))/(f+.5),m=Math.abs(g*2-1);if(m>.86)continue;let k=p(1-m*.96-.03),B=this.LipAngle(k),S=this.Jaw(k,g<.5?B:3.1415927-B,l);S.x*=.9;let R=v*(1.05-.5*m)*(w%3===0?1.15:.85);this.md.Cone(z.$z().$k0(S,M.op_Multiply(M.Euler(l?180:0,0,0),M.Euler(l?10:-10,0,0)),new s(R*.42,R,R*.42)),i,6)}}if(!l){let f=b.Lerp(this.zMouth,this.zTip,.35),v=this.HalfW(f),w=this.Jaw(f,this.LipAngle(f),!1);w.x=0,this.md.Sphere_0(z.$z().$k0(s.op_Addition(w,s.op_Multiply(s.op_Multiply(s.up,this.HalfH(f)),.02)),M.identity,new s(v*.9,this.HalfH(f)*.28,(this.zTip-this.zMouth)*.8)),a,10),this.PatchJaw(h)}}this.tipPos=new s(0,this.mouthY+this.su*(this.zTip-this.zMouth)*.5,this.zTip)}Eyes(){let e=this.kd.extras.includes("hammer"),t=this.zTip-this.zHead,a=this.zHead+t*(this.kd.mouth==="snout"?.16:.27),o=Math.sqrt(this.HalfH(a)*Math.min(this.HalfW(a),this.HalfH(a)*2.2));this.eyeR=b.Clamp(o*.36,.012,.062)*this.kd.eye;let i=this.flat?1.012291:(this.kd.mouth==="low"?16:30)*.017453292;for(let n=0;n<2;n++){let h=n===0?i:3.1415927-i,r=this.P(a,h),l=this.N(a,h);e&&(r=this.HammerEnd(n===0?1:-1),l=new s(n===0?1:-1,.1,.3).normalized),this.Eye(s.op_Addition(r,s.op_Multiply(s.op_Multiply(l,this.eyeR),.1)),s.op_Addition(l,new s(0,this.flat?0:.02,.4)).normalized,this.eyeR),n===0&&(this.eyePos=r.$c())}}Eye(e,t,a){e=e.$c(),t=t.$c();let o=M.FromToRotation(s.up,t.$c()),i=d.Vivid(this.sp.c3,this.sp.c1),n=C.Hex(16514036,0,.95,0),h=C.Hex(329226,0,.98,0),r=C.$z().$k0(x.op_Multiply(i,.35),0,.95,0),l=C.$z().$k0(i,0,.95,.25),p=C.$z().$k0(x.Lerp(i.$c(),x.white,.35),0,.95,.4),f=[-90,-60,-30,0,20,32,34.5,44,54,64,66,74,82,90],v=new Array(f.length*2).fill(0);for(let H=0;H<f.length;H++)v[H*2]=Math.cos(f[H]*.017453292),v[H*2+1]=Math.sin(f[H]*.017453292);let w=this.md.v.length;this.md.Lathe_1(z.$z().$k1(e,o,a),(H=>(H<5?n.$c():(H===5?r.$c():(H===6?r.$c():(H===7?l.$c():(H===8?p.$c():(H===9?r.$c():h.$c()).$c()).$c()).$c()).$c()).$c()).$c()),22,v);{let H=M.Inverse(o.$c());for(let W=w;W<this.md.v.length;W++){let $=s.op_Multiply(M.op_MultiplyV(H,s.op_Subtraction(this.md.v[W],e)),1/a);this.md.uv2[W]=new j($.x,$.z,3,$.y>0?1:0)}}let g=s.Cross(s.up,t.$c()).normalized,m=s.Cross(t.$c(),g.$c()).normalized;this.md.Sphere_0(z.$z().$k0(s.op_Addition(e,s.op_Multiply(s.op_Multiply(s.op_Addition(s.op_Addition(s.op_Multiply(t,.9),s.op_Multiply(m,.36)),s.op_Multiply(g,.2)).normalized,a),.97)),o,s.op_Multiply(new s(.36,.12,.36),a)),C.$z().$k0(x.white,0,1,1.2),10),this.md.Sphere_0(z.$z().$k0(s.op_Addition(e,s.op_Multiply(s.op_Multiply(s.op_Subtraction(s.op_Subtraction(s.op_Multiply(t,.92),s.op_Multiply(m,.28)),s.op_Multiply(g,.22)).normalized,a),.97)),o,s.op_Multiply(new s(.17,.08,.17),a)),C.$z().$k0(x.white,0,1,.8),8);let k=this.mSkinTop.Tint(.8);this.md.Torus(z.$z().$k1(e,o,a),k,1.02,.15,22,7);let B=s.op_Subtraction(s.forward,s.op_Multiply(t,s.Dot(s.forward,t.$c())));B=(B.sqrMagnitude<.01?g.$c():B.normalized).$c();let S=this.sp.kind==="puffer"||this.sp.kind==="gold"||this.sp.kind==="whale"?.15:.62,R=s.op_Addition(m,s.op_Multiply(B,S)).normalized,L=[];for(let H=0;H<=6;H++){let W=b.Lerp(24,90,H/6)*.017453292;L.push(Math.cos(W)*1.09),L.push(Math.sin(W)*1.09)}this.md.Lathe_1(z.$z().$k1(e,M.FromToRotation(s.up,R.$c()),a),(H=>k.$c()),18,L.slice())}get Iris(){return d.Vivid(this.sp.c3,this.sp.c1)}get Foil(){return this.shp==="bag"||this.shp==="pouch"?1.1:this.shp==="tube"||this.shp==="puffy"||this.shp==="pillow"?.7:this.shp==="box"||this.shp==="gable"?.22:.1}static Vivid(e,t){let a=Math.max(e.r,Math.max(e.g,e.b))-Math.min(e.r,Math.min(e.g,e.b)),o=Math.max(t.r,Math.max(t.g,t.b))-Math.min(t.r,Math.min(t.g,t.b)),i=(a>.25?e.$c():(o>.25?t.$c():new x(1,.72,.12,1)).$c()).$c(),n=Math.max(i.r,Math.max(i.g,i.b));return new x(i.r/n,i.g/n,i.b/n,1)}Gills(){let e=this.zTip-this.zHead,t=this.mSkinTop.Tint(.62),a=this.zHead+e*.1;for(let o=0;o<2;o++){let i=o,n=this.kd.extras.includes("gills")?4:1;for(let h=0;h<n;h++){let r=h*e*.1,l=Math.min(this.hh,.1)*(n>1?.022:.034),p=D.Curve(14,f=>{let v=b.Lerp(-58,n>1?20:48,f)*.017453292;i===1&&(v=3.1415927-v);let w=a+r-Math.sin(f*3.1415927)*e*.07;return s.op_Addition(this.P(w,v),s.op_Multiply(s.op_Multiply(this.N(w,v),l),.2))});this.md.Tube_0(p,(f=>l*(.3+.7*Math.sin(f*3.1415927))),(f=>t.$c()),6,!0)}}}Fin(e,t,a,o,i,n,h,r,l,p,f){a=a.$c();let v=Be(r??this.mFin),w=Be(l??this.mFinTip),g=this.md.v.length;this.md.Grid(n,h,((m,k)=>s.op_Addition(s.op_Addition(e(m),s.op_Multiply(t(m),k)),s.op_Multiply(a,k*k))),((m,k)=>C.Lerp(v,w,k*k)),null,((m,k)=>new j(m*o,k,2,f)),!1,((m,k)=>k*i));for(let m=g;m<this.md.n.length;m++){let k=this.md.n[m].$c();(p?k.y<0:k.x<0)&&(this.md.n[m]=s.op_UnaryNegation(k))}}TopRoot(e,t,a){let o=a*.017453292;return i=>{let n=b.Lerp(e,t,i),h=this.P(n,o);return s.Lerp(h.$c(),new s(0,this.CenterY(n),n),.04)}}Fins(){this.Tail(),this.Dorsal();let e=this.zTip-this.zHead,t=(.1+.55*Math.max(this.hh,this.flat?this.hw*.6:this.hh))*this.kd.pect*.62,a=this.kd.extras.includes("wings"),o=this.kd.extras.includes("wingpect"),i=this.kd.extras.includes("fanpect");for(let n=0;n<2;n++){let h=n===0?1:-1,r=n;if(a){let m=(this.flat?this.hw*.75:.02)+.115*this.kd.pect,k=this.kd.pect>2.6,B=this.flat?0:-.4886922;n===1&&(B=3.1415927-B),this.Fin(S=>{let R=b.Lerp(this.Z(1),this.Z(.06),S),L=this.P(R,B);return L.x*=.96,L.$c()},S=>{let R=k?Math.pow(Math.max(0,Math.sin(3.1415927*Math.pow(S,.72))),1.25)*(1.15-.35*S):Math.pow(Math.max(0,Math.sin(3.1415927*Math.pow(S,.85))),.75);return new s(h*m*R,m*.1*R,(k?-.55:-.18)*m*R)},new s(0,m*.16,-m*(k?.25:.05)),13,1.5,26,12,C.$z().$k0(x.Lerp(this.sp.c1.$c(),this.sp.c3.$c(),.25),.03,.7,0),this.mFin,!0,.4);continue}let l=this.zHead-.012,p=(this.flat?-8:-22)*.017453292;n===1&&(p=3.1415927-p);let f=t*(o?.3:.42);if(i){for(let m=0;m<7;m++){let k=m/6,B=b.Lerp(62,-48,k)*.017453292,S=this.P(l-k*f*.5,p),R=s.op_Multiply(s.op_Multiply(new s(h*.62,Math.sin(B),-.35-.45*Math.cos(B)).normalized,t),1.5),L=s.op_Multiply(s.op_Multiply(new s(0,-R.z,R.y).normalized,t),.1);this.Fin((H=>s.op_Addition(S,s.op_Multiply(s.op_Multiply(L,H-.5),.5))),(H=>s.op_Addition(s.op_Multiply(R,1-.15*Math.abs(H-.5)),s.op_Multiply(s.op_Multiply(L,H-.5),1.6))),new s(0,0,-t*.2),3,.8,5,9,null,null,!1,1)}continue}this.Fin(m=>{let k=l-m*f;return this.P(k,p)},(m=>s.op_Multiply(new s(h*t*(o?.92:.62)*(1-.55*m),(o?.22:-.4)*t*(1-.4*m),-t*(o?.28:.62)*(.75+.45*m)),o?1.15-.3*m:1)),new s(-h*t*.06,o?t*.1:-t*.06,-t*.22),o?11:9,1,16,9,null,null,o,1);let v=this.Z(.52),w=t*.55/Math.max(1,this.kd.pect*.7),g=(this.flat?-30:-68)*.017453292;n===1&&(g=3.1415927-g),this.sp.kind!=="whale"&&this.sp.kind!=="eel"&&this.sp.kind!=="puffer"&&this.sp.kind!=="oar"&&this.Fin((m=>this.P(v-m*w*.6,g)),(m=>new s(h*w*.3,-w*.8*(1-.5*m),-w*.6)),new s(0,0,-w*.15),6,.7,10,6,null,null,!1,1)}}Dorsal(){let e=(.055+.34*this.hh)*1.15,t=this.Z(.92),a=this.Z(.12),o=this.Z(1)-this.Z(0),i=new s(0,0,-1),n=this.kd.dorsal;this.flat&&n!=="none"&&(e*=1.25);let h=((f,v,w,g,m,k)=>this.Fin(this.TopRoot(this.Z(f),this.Z(v),90),(B=>new s(0,w*m(B),-w*g*m(B))),s.op_Multiply(s.op_Multiply(i,w),.18),k,.55,28,8,null,null,!1,1)),r=((f,v,w,g,m,k)=>this.Fin(this.TopRoot(this.Z(f),this.Z(v),-90),(B=>new s(0,-w*m(B),-w*g*m(B))),s.op_Multiply(s.op_Multiply(i,w),.18),k,.55,18,7,null,null,!1,1)),l=(f=>Math.pow(Math.max(0,1-f),.55)*b.SmoothStep(0,1,f*9)*.92+.1*Math.sin(f*3.1415927)),p=(f=>b.SmoothStep(0,1,f*7)*(1-.55*f)*b.SmoothStep(0,1,(1-f)*8));switch(n){case"tri":h(.66,.4,e*1.25,.75,l,8),r(.22,.04,e*.8,.8,l,6);break;case"big":h(.7,.36,e*1.9,.72,(g=>Math.pow(Math.max(0,1-g),.75)*b.SmoothStep(0,1,g*11)*1.1),7),h(.1,0,e*.55,.7,l,4);break;case"small":h(.28,.12,e*.8,.7,l,6),this.sp.kind==="puffer"&&r(.24,.1,e*.6,.7,l,5);break;case"long":h(.8,.1,e*1.05,.35,p,16),r(.24,.04,e*.8,.6,l,6);break;case"spiny":h(.84,.34,e*1,.3,(g=>p(g)*(.72+.28*Math.abs(Math.cos(g*3.1415927*7)))),14),h(.32,.06,e*.95,.45,p,9),r(.26,.04,e*.85,.6,p,8),this.Spines(.84,.36,8,e*1.12,.3);break;case"spines":this.Spines(.92,.26,12,e*2.1,.35),h(.9,.28,e*.75,.35,p,12),h(.24,.02,e*1,.55,p,8),r(.24,.02,e*.9,.6,p,8);break;case"twin":h(.76,.54,e*1.15,.55,l,7),h(.3,.1,e*1.05,.6,l,7),r(.28,.08,e,.6,l,7);break;case"rear":h(.32,.02,e*1.15,.6,p,10),r(.34,.02,e*1.05,.6,p,11);break;case"sail":h(.9,.16,e*2.35,.3,(g=>b.SmoothStep(0,1,g*8)*(1-.62*Math.pow(g,.8))*(.93+.07*Math.cos(g*44))),18),r(.22,.05,e*.9,.8,l,6);break;case"tower":h(.3,.02,e*2.5,.42,(g=>Math.pow(Math.max(0,Math.sin(3.1415927*b.Clamp01(.18+.8*g))),.7)),9),r(.3,.02,e*2.4,.42,(g=>Math.pow(Math.max(0,Math.sin(3.1415927*b.Clamp01(.18+.8*g))),.7)),9);break;case"tower2":h(.72,.06,e*1.75,.85,(g=>b.SmoothStep(0,1,g*3)*(.45+.75*g)*b.SmoothStep(0,1,(1-g)*5)),15),r(.58,.04,e*1.7,.85,(g=>b.SmoothStep(0,1,g*3)*(.45+.75*g)*b.SmoothStep(0,1,(1-g)*5)),13);break;case"mohawk":h(1,.04,e*1.55,.32,(g=>b.SmoothStep(0,1,g*6)*(1-.68*g)),24),r(.4,.04,e*.8,.5,p,12);break;case"crest":case"ribbon":let f=e*(n==="crest"?1:.85),v=this.Z(.7),w=this.zTail+.01;for(let g=0;g<2;g++){let m=g===0?1:-1,k=g===0?v:this.Z(.05);this.Fin(this.TopRoot(k,w,90*m),(B=>new s(0,m*f*b.SmoothStep(0,1,B*10)*(.95-.25*B)*(.9+.1*Math.sin(B*46)),-f*.35)),s.op_Multiply(s.op_Multiply(i,f),.2),34,.8,54,6,null,null,!1,1)}if(n==="crest")for(let g=0;g<5;g++){let m=b.Lerp(this.zHead+(this.zTip-this.zHead)*.3,this.Z(.86),g/4),k=this.P(m,1.5707964),B=e*(4.2-g*.55),S=C.Hex(15743048,0,.6,.15),R=this.md.v.length;this.md.Tube_1(D.Curve(12,(L=>s.op_Addition(k,new s(0,B*(L-.3*L*L),-B*.85*L*L)))),.006,.0025,S,5,!0),this.Flap(R,k,B,1),this.md.Sphere_0(z.$z().$k0(s.op_Addition(k,new s(0,B*.7,-B*.85)),M.identity,new s(.012,.03,.03)),S,8)}break}}Flap(e,t,a,o){for(let i=e;i<this.md.v.length;i++){let n=this.md.uv1[i].$c();n.z=b.Clamp01(s.op_Subtraction(this.md.v[i],t).magnitude/a)*o,this.md.uv1[i]=n.$c()}}Spines(e,t,a,o,i){let n=C.Lerp(this.mFin,C.Hex(16774880,0,.55,0),.55);for(let h=0;h<a;h++){let r=h/(a-1),l=this.Z(b.Lerp(e,t,r)),p=o*(.62+.5*Math.sin(3.1415927*Math.min(1,r*.8+.15))),f=this.P(l,1.5707964);this.md.Tube_1(D.Curve(6,(v=>s.op_Addition(f,new s(0,p*v-.01,-p*i*(v*.6+v*v*.6))))),.0075,.0012,n,6,!0)}}Tail(){let e=0,t=0,a=0,o=0;this.Sec(this.zTail+.005,N(()=>e,g=>{e=g}),N(()=>t,g=>{t=g}),N(()=>a,g=>{a=g}),N(()=>o,g=>{o=g}));let i=(.115+.62*this.hh)*this.kd.tailSize,n=52;this.flat&&(i=Math.max(i,.115+this.hw*.28));let h=null,r=0,l=15,p=this.kd.tail;switch(p){case"crescent":n=74,h=(g=>.3+.8*Math.pow(Math.abs(g),2.1));break;case"shark":n=58,h=(g=>(.4+.78*Math.pow(Math.abs(g),1.5))*(g>0?1.22:.74));break;case"lowfork":n=56,h=(g=>(.42+.72*Math.pow(Math.abs(g),1.4))*(g<0?1.28:.82));break;case"round":n=54,h=(g=>.84*(1-.16*g*g));break;case"square":n=44,h=(g=>.74/Math.cos(g*44*.017453292));break;case"veil":n=62,h=(g=>1.05+.22*Math.sin(g*5+1)+.22*Math.abs(g)),r=-.35,l=20;break;case"clavus":n=40,h=(g=>.3+.07*Math.abs(Math.sin(g*11)));break;case"trilobe":n=66,h=(g=>.66+.42*Math.exp(-Math.pow(g/.14,2))-.1*g*g);break;case"eel":n=30,h=(g=>.42*Math.sqrt(Math.max(0,1-g*g*.85)));break;default:n=54,h=(g=>.52+.62*Math.pow(Math.abs(g),1.35));break}let f=new s(0,o,this.zTail+.012);if(p==="whip"){let g=.42+this.hw*.3,m=this.md.v.length;this.md.Tube_0(D.Curve(26,(B=>s.op_Addition(f,new s(0,Math.sin(B*4.5)*.03,-g*B)))),(B=>b.Lerp(Math.max(.016,e*.6),.0035,Math.pow(B,.6))),(B=>C.Lerp(this.mSkinTop,this.mFin,B)),9,!0),this.Flap(m,f,g,.9);let k=s.op_Addition(f,new s(0,Math.sin(4.5)*.03,-g));m=this.md.v.length;for(let B=-1;B<=1;B+=2){let S=B;this.Fin((R=>s.op_Addition(k,new s(0,S*.003,.05-R*.06))),(R=>new s(0,S*.045*Math.sin(3.1415927*(R*.9+.08)),-.05)),s.zero,6,.9,10,5,null,null,!1,1)}this.Flap(m,f,g,.9);return}if(p==="fluke"){this.Fin((g=>s.op_Addition(f,new s((g*2-1)*Math.max(t,.018),0,0))),g=>{let m=g*2-1,k=m*72*.017453292,B=i*(.36+.82*Math.pow(Math.abs(m),1.7)-.1*Math.exp(-m*m*60));return new s(Math.sin(k)*B,0,-Math.cos(k)*B)},new s(0,0,-i*.12),9,1.1,32,10,this.mSkinTop,this.mFin,!0,.3);return}let v=Math.max(e*.92,.012),w=p==="veil"?2:1;for(let g=0;g<w;g++){let m=w===1?0:g===0?.34:-.34;this.Fin((k=>s.op_Addition(f,new s(0,(k*2-1)*v,0))),k=>{let B=k*2-1,S=B*n*.017453292,R=i*h(B);return new s(-Math.cos(S)*R*m,Math.sin(S)*R,-Math.cos(S)*R)},new s(0,i*r,-i*.08),l,1,34,11,null,null,!1,1)}}HammerEnd(e){let t=this.zHead+(this.zTip-this.zHead)*.62;return new s(e*(this.hw*1.5+.075),this.CenterY(t)+this.HalfH(t)*.3,t)}Extras(){let e=this.zTip-this.zHead,t=this.mSkinTop.Tint(.55),a=C.Hex(16051416,0,.7,0);for(const o of this.kd.extras.split(","))switch(o){case"finlets":for(let i=-1;i<=1;i+=2)for(let n=0;n<6;n++){let h=b.Lerp(this.Z(.14),this.zTail+.025,n/5),r=.03*(1-n*.08),l=i;(this.shp==="bag"||this.shp==="gable"||this.shp==="tube")&&(r*=.5);let p=this.P(h,i*3.1415927/2);this.Fin((f=>s.op_Addition(p,new s(0,0,-f*r))),(f=>new s(0,l*r*(1-f*.7),-r*.9)),s.zero,2,.5,4,3,C.Hex(16306224,0,.6,.1),C.Hex(15769632,0,.6,.1),!1,1)}break;case"hammer":{let i=this.HammerEnd(1),n=this.HammerEnd(-1),h=this.HalfH(i.z)*.3+.012;this.md.Grid(30,18,(r,l)=>{let p=r*2-1,f=l*3.1415927*2,v=Math.pow(Math.max(0,1-Math.pow(Math.abs(p),5)),.5);return new s(i.x*1.04*p,i.y+Math.sin(f)*h*v*.85,i.z-Math.abs(p)*.018+Math.cos(f)*(.03+e*.16)*v)},((r,l)=>this.Skin(i.z,l*3.1415927*2)),null,null,!1,null);break}case"bill":{let i=.2+e*.55,n=new s(0,this.mouthY+this.su*(this.zTip-this.zMouth)+this.HalfH(this.zTip-e*.1)*.35,this.zTip-e*.16);this.md.Tube_0(D.Curve(14,(h=>s.op_Addition(n,new s(0,i*.05*h,i*h)))),(h=>b.Lerp(this.HalfH(this.zTip-e*.14)*.42,.0022,Math.pow(h,.72))),(h=>C.Lerp(this.mSkinTop,C.$z().$k0(x.Lerp(this.sp.c3.$c(),x.white,.3),.5,.85,0),b.Clamp01(h*2.2))),12,!0);break}case"saw":{let i=.26,n=Math.max(.018,this.hw*.22),h=new s(0,this.mouthY+this.su*(this.zTip-this.zMouth)+.006,this.zTip-e*.12),r=C.Hex(13620958,1,.84,0);this.md.Box(z.$z().$k0(s.op_Addition(h,new s(0,0,i*.5)),M.identity,new s(n,n*.22,i)),r,.3);for(let l=0;l<11;l++)for(let p=-1;p<=1;p+=2)this.md.Cone(z.$z().$k0(s.op_Addition(h,new s(p*n*.46,0,i*(.06+l*.088))),M.Euler(0,0,-p*90),new s(n*.34,n*.75,n*.34)),a,5);break}case"lure":{let i=this.zHead+e*.12,n=e*1.25+this.hh*.5,h=this.P(i,1.5707964),r=this.md.v.length,l=D.Curve(18,(f=>s.op_Addition(h,new s(0,n*(1.05*f-.62*f*f),n*(.15*f+.85*f*f)))));this.md.Tube_1(l,.01,.0045,t,7,!0);let p=l[17].$c();this.md.Sphere_0(z.$z().$k1(p,M.identity,.055),C.$z().$k0(x.Lerp(d.Vivid(this.sp.c3,this.sp.c1),x.white,.45),0,.9,2.6),14),this.md.Torus(z.$z().$k1(s.op_Addition(p,s.op_Multiply(s.up,.02)),M.identity,.055),this.mFin,.36,.09,14,6),this.Flap(r,h,n*1.2,.5);break}case"whisk2":case"whisk4":{let i=o==="whisk4"?2:1;for(let n=-1;n<=1;n+=2)for(let h=0;h<i;h++){let r=this.zMouth+(this.zTip-this.zMouth)*.35,l=(i===2?e*1.25+.05:e*.5)*(h===0?1:.6),p=n,f=this.md.v.length,v=this.Jaw(r,n>0?this.LipAngle(r):3.1415927-this.LipAngle(r),h===0),w=h;this.md.Tube_0(D.Curve(16,(g=>s.op_Addition(v,new s(p*l*(.75*g-.25*g*g),(w===0?.28:-.35)*l*Math.sin(g*2.6),l*(.35*g-.75*g*g))))),(g=>b.Lerp(.0075,.0015,g)*(i===2?1.2:1)),(g=>C.Lerp(this.mSkinTop,this.mFin,g)),7,!0),this.Flap(f,v,l,.7)}break}case"spikes":for(let i=0;i<26;i++){let n=d.Rnd(i,1),h=b.Lerp(this.Z(.08),this.zHead+e*.1,n),r=(i%2===0?90:-90)+(d.Rnd(i,2)-.5)*74;this.flat&&i%2===0&&(r=d.Rnd(i,3)>.5?8:172);let l=this.P(h,r*.017453292),p=this.N(h,r*.017453292),f=.03+.02*d.Rnd(i,4);this.md.Cone(z.$z().$k0(s.op_Subtraction(l,s.op_Multiply(p,.004)),M.FromToRotation(s.up,s.op_Addition(p,s.op_Multiply(s.back,.35)).normalized),new s(f*.5,f,f*.5)),C.Lerp(this.mFin,a,.5),7)}break;case"blush":for(let i=0;i<2;i++){let n=this.zHead+e*.46,h=(i===0?-14:194)*.017453292;this.md.Sphere_0(z.$z().$k0(this.P(n,h),M.FromToRotation(s.up,this.N(n,h)),s.op_Multiply(new s(.05,.01,.036),b.Clamp(this.hh*7,.6,1.5))),C.Hex(16744338,0,.5,.05),12)}break;case"lobes":for(let i=-1;i<=1;i+=2){let n=i,h=this.zMouth,r=e*.9+.03,l=this.P(h,i>0?.1:3.0415928);this.Fin((p=>s.op_Addition(l,new s(0,(p-.5)*.035,0))),(p=>new s(n*r*.12,-r*.15,r)),new s(-n*r*.3,-r*.1,0),4,.5,8,8,this.mSkinTop,this.mFin,!1,1)}break;case"grooves":for(let i=0;i<9;i++){let n=b.Lerp(208,332,i/8)*.017453292;this.md.Tube_1(D.Curve(12,h=>{let r=b.Lerp(this.zHead+.004,this.zMouth+(this.zTip-this.zMouth)*.1,h);return this.P(r,n)}),.0035,.0025,this.mSkinBot.Tint(.62),5,!1)}break;case"plates":for(let i=0;i<9;i++){let n=b.Lerp(this.Z(.05),this.zHead+e*.2,i/8);for(let h=0;h<2;h++){let r=(h===0?66:114)*.017453292;this.md.Extrude(z.$z().$k1(s.op_Addition(this.P(n,r),s.op_Multiply(this.N(n,r),.003)),M.LookRotation(this.N(n,r),s.forward),.026),C.Lerp(this.mFin,C.$z().$k0(this.sp.c1,.4,.75,0),.4),.3,D.StarPoly(3,.62,.5))}}break;case"horns2":for(let i=-1;i<=1;i+=2){let n=i,h=this.P(this.zHead+e*.27,(i>0?58:122)*.017453292);this.md.Tube_1(D.Curve(7,(r=>s.op_Addition(h,new s(n*.015*r,.07*r,-.03*r*r+.01*r)))),.008,.002,this.mFin,6,!0)}break;case"streamers":for(let i=-1;i<=1;i+=2){let n=i,h=this.P(this.Z(.9),(i>0?-60:240)*.017453292),r=this.md.v.length,l=.26;this.md.Tube_1(D.Curve(14,(p=>s.op_Addition(h,new s(n*.04*p,-l*.45*p,-l*p*p)))),.005,.002,C.Hex(15743048,0,.6,.1),5,!0),this.Flap(r,h,l,1),this.md.Sphere_0(z.$z().$k0(s.op_Addition(h,new s(n*.04,-l*.45,-l)),M.identity,new s(.01,.022,.03)),C.Hex(15743048,0,.55,0),8)}break;case"adipose":{let i=.028+this.hh*.08,n=this.Z(.06),h=this.P(n,1.5707964);this.Fin((r=>s.op_Addition(h,new s(0,-.002,-r*i*.7))),(r=>new s(0,i*(1-r*.5),-i*.9)),s.zero,3,.4,6,4,null,null,!1,1);break}case"barbel":for(let i=-1;i<=1;i+=2){let n=i,h=this.Jaw(b.Lerp(this.zMouth,this.zTip,.8),i>0?-1:4.141593,!1);this.md.Tube_1(D.Curve(8,(r=>s.op_Addition(h,new s(n*.012*r,-.012*r,.06*r)))),.005,.0015,this.mFin,6,!0)}break;case"bump":this.md.Sphere_0(z.$z().$k0(s.op_Addition(this.P(this.zHead+e*.22,1.5707964),new s(0,-this.HalfH(this.zHead)*.3,0)),M.Euler(18,0,0),new s(this.HalfW(this.zHead)*1.5,this.HalfH(this.zHead)*1.05,e*1)),this.mSkinTop,20);break;case"fringefin":for(let i=0;i<2;i++){let n=this.flat?i*3.1415927:(i===0?1:-1)*3.1415927/2,h=this.flat?new s(i===0?1:-1,0,0):new s(0,i===0?1:-1,0),r=.045+(this.flat?this.hw:this.hh)*.22;this.Fin((l=>this.P(b.Lerp(this.Z(1),this.Z(0),l),n)),(l=>s.op_Multiply(s.op_Multiply(s.op_Addition(h,s.op_Multiply(s.back,.45)),r),Math.pow(Math.max(0,Math.sin(3.1415927*(l*.94+.03))),.5))),s.op_Multiply(s.op_Multiply(s.back,r),.2),26,.9,44,5,null,null,this.flat,1)}break}}static Rnd(e,t){let a=Math.sin(e*127.1+t*311.7+13.7)*43758.547;return a-Math.floor(a)}static H(e,t,a,o){return C.Hex(e,t,a,o)}Top(e){return this.P(this.Z(e),1.5707964)}Face(e,t,a,o){let i=0,n=0,h=0,r=0;this.Sec(this.Z(e),N(()=>i,p=>{i=p}),N(()=>n,p=>{n=p}),N(()=>h,p=>{h=p}),N(()=>r,p=>{r=p}));let l=d.SP(t,h*.5);if(this.flat){let p=Math.acos(b.Clamp(l,-1,1)),f=this.P(this.Z(e),p),v=this.N(this.Z(e),p);a(z.$z().$k1(f,M.LookRotation(s.op_Subtraction(s.forward,s.op_Multiply(v,s.Dot(v.$c(),s.forward))),v.$c()),1));return}for(let p=0;p<(o?2:1);p++){let f=Math.asin(b.Clamp(l,-1,1));p===1&&(f=3.1415927-f);let v=this.P(this.Z(e),f),w=this.N(this.Z(e),f);a(z.$z().$k1(v,M.LookRotation(s.op_Subtraction(s.forward,s.op_Multiply(w,s.Dot(w.$c(),s.forward))),w.$c()),1))}}get FaceH(){return this.flat?this.hw:this.hh}Crest(e,t,a,o,i,n){let h=b.Clamp(Math.max(this.hh,this.hw*.6)*a,.018,.075);for(let r=0;r<t;r++){let l=b.Lerp(o,i,t===1?.5:r/(t-1))+(d.Rnd(r,7)-.5)*.05,p=this.flat?.55:.42,f=1.5707964+(d.Rnd(r,8)-.5)*2*p*(r%3===0?.3:1),v=this.P(this.Z(l),f),w=this.N(this.Z(l),f),g=h*(.78+.5*d.Rnd(r,9));this.Item(e,z.$z().$k1(s.op_Addition(v,s.op_Multiply(s.op_Multiply(w,g),.5-n)),M.op_Multiply(M.FromToRotation(s.up,s.op_Addition(w,s.op_Multiply(s.back,.25)).normalized),M.Euler((d.Rnd(r,10)-.5)*40,d.Rnd(r,11)*360,(d.Rnd(r,12)-.5)*40)),g),r)}}Item(e,t,a){t=t.$c();let o=(n=>new s(n,n,n)),i=d.H(d.Rainbow[a*3%7],0,.8,0);switch(e){case"crackers":this.md.Box(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(1.1,.22,1.1))),d.H(15250524,0,.3,0),.12);break;case"cookies":case"chocochip":this.md.Cyl(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(1.15,.34,1.15))),e==="chocochip"?d.H(4858900,0,.55,0):this.sp.c1.r<.2?d.H(2759704,0,.35,0):d.H(13670992,0,.3,0),16,.12);for(let n=0;n<5;n++)this.md.Sphere_0(t.At_0(new s(Math.cos(n*2.4)*.34,.17,Math.sin(n*2.4)*.34),d.Q0,.16),d.H(3808272,0,.7,0),6);break;case"chips":this.md.Grid(12,10,(n,h)=>{let r=h*.7,l=n*3.1415927*2,p=r*Math.cos(l)*1.15,f=r*Math.sin(l);return t.Pt(new s(p,(p*p-f*f)*.75,f))},((n,h)=>C.Lerp(d.H(16769146,0,.5,0),d.H(14192688,0,.5,0),h*h)),null,null,!1,null);break;case"rings":case"cereal":this.md.Torus(z.$z().$k0(t.p,M.op_Multiply(t.r,M.Euler(70,0,0)),t.s),e==="cereal"?i.$c():d.H(15775824,0,.3,0),.42,.17,16,8);break;case"cones":this.md.Lathe_0(t,d.H(15773760,0,.35,0),10,[.02,1.1,.22,.5,.5,-.3,.42,-.3,.05,.8]);break;case"balls":case"corn":this.md.Sphere_0(t,e==="corn"?d.H(16765992,0,.75,0):d.H(15768106,0,.3,0),12);break;case"goldballs":this.md.Sphere_0(t,d.H(15777866,.9,.74,0),12),this.md.Lathe_0(t.At_1(new s(0,-.42,0),1),d.H(6961176,0,.55,0),12,[.3,-.05,.62,.22]);break;case"popcorn":for(let n=0;n<5;n++)this.md.Sphere_0(t.At_0(s.op_Multiply(new s(Math.cos(n*1.7),.5*Math.sin(n*2.9),Math.sin(n*1.7)),.33),d.Q0,.62),n===0?d.H(16306272,0,.55,0):d.H(16776174,0,.35,0),8);break;case"pretzel":this.md.Tube_1(D.Curve(40,n=>{let h=n*3.1415927*2;return t.Pt(s.op_Multiply(new s(Math.sin(h)+1.6*Math.sin(2*h),Math.cos(3*h)*.35,Math.cos(h)-1.6*Math.cos(2*h)),.28))}),t.s.x*.13,t.s.x*.13,d.H(10114080,0,.65,0),7,!0);break;case"nuts":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.62,.5,1))),a%2===0?d.H(12089400,0,.4,0):d.H(14726264,0,.4,0),9);break;case"beans":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.62,.5,.95))),this.sp.category==="음료"?d.H(4859922,0,.72,0):d.H(13128762,0,.7,0),10),this.md.Tube_1(D.Curve(8,(n=>t.Pt(new s(.06*Math.sin(n*6.28),.24,(n-.5)*.8)))),t.s.x*.035,t.s.x*.035,d.H(2101258,0,.55,0),5,!0);break;case"candies":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.op_Multiply(t.s,.72)),i,12);for(let n=-1;n<=1;n+=2)this.md.Lathe_0(z.$z().$k0(t.Pt(new s(n*.32,0,0)),M.op_Multiply(t.r,M.Euler(0,0,-n*90)),t.s),C.Lerp(i,d.White,.4),9,[.05,0,.32,.42,.26,.4,.03,.05]);break;case"gummies":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.7,.95,.55))),d.Glow(i,.12),10),this.md.Sphere_0(t.At_0(new s(0,.55,0),d.Q0,.55),d.Glow(i,.12),10);for(let n=-1;n<=1;n+=2)this.md.Sphere_0(t.At_0(new s(n*.2,.78,0),d.Q0,.22),d.Glow(i,.12),6);break;case"kisses":this.md.Lathe_0(t,d.H(14212326,1,.78,0),14,[0,-.4,.46,-.38,.52,-.22,.42,.02,.2,.3,.06,.55,0,.74]);break;case"marshmallow":this.md.Cyl(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.85,.75,.85))),a%2===0?d.White.$c():d.H(16758992,0,.4,0),14,.16);break;case"macaroni":this.md.Tube_1(D.Curve(9,(n=>t.Pt(new s(Math.cos(n*3)*.45,Math.sin(n*3)*.45,0)))),t.s.x*.2,t.s.x*.2,d.H(16762940,0,.6,0),8,!0);break;case"ricecake":this.md.Cyl(z.$z().$k0(t.p,M.op_Multiply(t.r,M.Euler(80,0,0)),s.Scale(t.s.$c(),new s(.45,1.25,.45))),this.sp.product.includes("떡볶이")?d.H(15223332,0,.85,0):d.White.$c(),12,.14);break;case"pills":{let n=M.op_Multiply(t.r,M.Euler(75,0,0));this.md.Lathe_1(z.$z().$k0(t.p,n,t.s),(h=>(h<5?C.$z().$k0(this.sp.c3,0,.9,0):d.White.$c()).$c()),12,[0,-.62,.16,-.58,.26,-.48,.3,-.34,.3,0,.3,.34,.26,.48,.16,.58,0,.62]);break}case"dumplings":this.md.Grid(16,8,(n,h)=>{let r=3.1415927*n,l=Math.sin(r);return t.Pt(new s((n-.5)*1.5,l*(.62*h)+(h>.8?.1*l+.03*Math.sin(n*50):0),l*.42*Math.sin(3.1415927*Math.min(1,h*1.2))))},((n,h)=>d.H(16773332,0,.55,0)),null,null,!1,null),this.md.Grid(16,8,(n,h)=>{let r=3.1415927*n,l=Math.sin(r);return t.Pt(new s((n-.5)*1.5,l*(.62*h),-l*.42*Math.sin(3.1415927*Math.min(1,h*1.2))))},((n,h)=>d.H(16773332,0,.55,0)),null,null,!1,null);break;case"sausages":this.md.Tube_0(D.Curve(9,(n=>t.Pt(new s((n-.5)*1.3,.22*Math.sin(n*3.14),0)))),(n=>t.s.x*.24*(.6+.4*Math.sin(n*3.14))),(n=>d.H(13126192,0,.8,0)),9,!0);break;case"fries":this.md.Box(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.28,2.1,.28))),d.H(16766040,0,.45,0),.12);break;case"crayons":this.md.Lathe_0(t,i,9,[.2,-.8,.2,.6,.16,.62,.06,1,0,1]);break;case"shrimp":this.md.Tube_0(D.Curve(14,(n=>t.Pt(new s(Math.cos(n*4)*.5,Math.sin(n*4)*.5,0)))),(n=>t.s.x*b.Lerp(.24,.06,n)),(n=>b.Repeat(n*6,1)>.5?d.H(16752776,0,.8,0):d.H(16770264,0,.8,0)),8,!0);break;case"crumbs":case"oats":case"sesame":case"seeds":case"rice":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.op_Multiply(s.Scale(t.s.$c(),new s(.34,.3,.62)),e==="crumbs"?1.1:.8)),e==="rice"?d.H(16777215,0,.75,0):e==="crumbs"?d.H(15247432,0,.3,0):e==="seeds"?d.H(16769136,0,.55,0):d.H(16048304,0,.6,0),7);break;case"eggs":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.85,1.1,.85))),a%2===0?d.H(15251592,0,.5,0):d.H(16773856,0,.5,0),14);break;case"grapes":this.md.Sphere_0(t,d.Glow(d.H(a%3===0?8010936:6038678,0,.88,0),.04),12);break;case"berry":this.md.Lathe_0(t,d.H(15213632,0,.82,0),12,[0,.62,.2,.5,.42,.18,.46,-.12,.3,-.34,0,-.38]);for(let n=0;n<5;n++)this.md.Cone(t.At_0(new s(0,-.34,0),M.Euler(0,n*72,118),.4),d.H(3844168,0,.55,0),5);break;case"kibble":this.md.Cyl(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(.8,.42,.8))),d.H(a%2===0?11034672:13140032,0,.3,0),10,.15);break;case"coins":this.md.Cyl(z.$z().$k0(t.p,M.op_Multiply(t.r,M.Euler(70,0,0)),s.Scale(t.s.$c(),new s(1.1,.16,1.1))),d.Gold,20,.05);break;case"screws":this.md.Lathe_0(t,d.Steel,8,[0,-1,.13,-.8,.18,-.7,.13,-.6,.18,-.5,.13,-.4,.18,-.3,.13,-.2,.18,-.1,.13,0,.15,.3,.42,.4,.36,.56,0,.6]);break;case"dice":this.md.Box(z.$z().$k0(t.p,t.r,t.s),a%2===0?d.White.$c():d.H(14692400,0,.8,0),.2);for(let n=0;n<5;n++)this.md.Sphere_0(t.At_0(new s((n*2%5-2)*.14,.5,(n*3%5-2)*.14),d.Q0,new s(.16,.16,.16).x),a%2===0?d.Black.$c():d.White.$c(),6);break;case"cards":this.md.Box(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(1,1.4,.06))),a%2===0?C.$z().$k0(this.sp.c1,.3,.9,0):C.$z().$k0(this.sp.c2,.6,.9,0),.3);break;case"swabs":this.md.Tube_1([t.Pt(new s(0,-.8,0)),t.Pt(new s(0,.7,0))],t.s.x*.06,t.s.x*.06,C.$z().$k0(this.sp.c2,0,.55,0),6,!0),this.md.Sphere_0(z.$z().$k0(t.Pt(new s(0,.85,0)),t.r,s.Scale(t.s.$c(),new s(.3,.5,.3))),d.White,8);break;case"rolls":this.md.Lathe_1(z.$z().$k0(t.p,M.op_Multiply(t.r,M.Euler(80,0,0)),t.s),(n=>(n===3?d.H(13148272,0,.55,0):d.White.$c()).$c()),18,[.2,-.5,.62,-.5,.66,-.44,.66,.44,.62,.5,.2,.5,.2,-.5]);break;case"stars":this.md.Extrude(z.$z().$k0(t.p,t.r,t.s),d.Glow(d.H(16764992,.3,.8,0),.35),.3,D.StarPoly(5,.72,.34));break;case"crystals":case"ice":case"glitter":e==="ice"?this.md.Box(z.$z().$k0(t.p,t.r,t.s),d.H(13955839,.1,.97,.18),.22):this.md.Lathe_0(z.$z().$k0(t.p,t.r,t.s),e==="glitter"?C.$z().$k0(i.c,.7,.95,.5):d.H(16777215,.1,.95,.15),6,[0,-.7,.38,-.15,.38,.15,0,.85]);break;case"jerky":case"seaweed":case"flakes":case"ham":case"kelp":{let n=e==="jerky"?8004632:e==="ham"?16095898:e==="flakes"?d.Rainbow[a%7]:e==="kelp"?2906672:1849892;this.md.Grid(7,9,((h,r)=>t.Pt(new s((h-.5)*.95+.1*Math.sin(r*5),(r-.3)*1.5,.16*Math.sin(r*6+h*3)))),((h,r)=>d.H(n,0,.7,0)),null,null,!1,null);break}case"sprinkles":this.md.Tube_1([t.Pt(new s(-.4,0,0)),t.Pt(new s(.4,0,0))],t.s.x*.16,t.s.x*.16,i,6,!0);break;case"pepperoni":this.md.Cyl(z.$z().$k0(t.p,t.r,s.Scale(t.s.$c(),new s(1.15,.2,1.15))),d.H(13119516,0,.8,0),16,.06);break;case"tissue":this.md.Grid(12,12,((n,h)=>t.Pt(new s((n-.5)*1.5*(.35+h*.8),h*1.7,.28*Math.sin(n*9+h*3)*h))),((n,h)=>d.White.$c()),null,null,!1,null);break;case"carrot":case"chili":this.md.Tube_0(D.Curve(12,(n=>t.Pt(new s(.35*Math.sin(n*2.4),-.2+n*1.7,0)))),(n=>t.s.x*b.Lerp(.3,.03,n*n)),(n=>e==="chili"?d.H(15211540,0,.92,0):d.H(15759900,0,.6,0)),9,!0),this.md.Cone(t.At_0(new s(0,-.12,0),M.Euler(180,0,0),.5),d.H(3840576,0,.55,0),7);break;case"leaf":this.md.Grid(8,10,(n,h)=>{let r=.42*Math.pow(Math.max(0,Math.sin(3.1415927*Math.pow(b.Clamp(h,.001,.999),.75))),.9),l=n*2-1;return t.Pt(new s(l*r,h*1.5-.15,.14*Math.abs(l)-.35*h*h))},((n,h)=>C.Lerp(d.H(2918968,0,.7,0),d.H(9097292,0,.7,0),Math.abs(n*2-1)<.12?1:h*.4)),null,null,!1,null);break;case"flower":for(let n=0;n<6;n++)this.md.Sphere_0(z.$z().$k0(t.Pt(M.op_MultiplyV(M.Euler(0,n*60,0),new s(0,.15,.42))),M.op_Multiply(M.op_Multiply(t.r,M.Euler(0,n*60,0)),M.Euler(-20,0,0)),s.Scale(t.s.$c(),new s(.42,.14,.6))),C.Lerp(i,d.White,.25),8);this.md.Sphere_0(t.At_0(new s(0,.2,0),d.Q0,.36),d.H(16764976,0,.55,0),8);break;case"slice":{let n=this.sp.name.includes("사과")||this.sp.name.includes("식초")?d.H(16314560,0,.55,0):d.H(this.sp.name.includes("복숭아")?16752720:16751132,0,.85,.06),h=M.op_Multiply(t.r,M.Euler(90,0,0));this.md.Cyl(z.$z().$k0(s.op_Addition(t.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(t.r,s.up),t.s.y),.4)),h,s.Scale(t.s.$c(),new s(1.6,.16,1.6))),n,22,.04),this.md.Torus(z.$z().$k0(s.op_Addition(t.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(t.r,s.up),t.s.y),.4)),h,t.s),C.Lerp(n,d.H(14703120,0,.55,0),.4),.8,.09,22,6);for(let r=0;r<8;r++)for(let l=-1;l<=1;l+=2)this.md.Box(z.$z().$k0(s.op_Addition(s.op_Addition(t.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(t.r,s.up),t.s.y),.4)),M.op_MultiplyV(M.op_Multiply(h,M.Euler(0,r*45,0)),new s(t.s.x*.38,l*t.s.x*.085,0))),M.op_Multiply(h,M.Euler(0,r*45,0)),s.op_MultiplyL(t.s.x,new s(.62,.015,.05))),d.White,.12);break}case"mushroom":this.md.Lathe_1(t,(n=>n<2?d.H(16773852,0,.55,0):d.H(12614216,0,.6,0)),14,[.2,-.4,.22,.3,.7,.28,.68,.5,.45,.78,0,.9]);break;case"bubbles":this.md.Sphere_0(t,d.H(15268863,.05,1,.1),10);break;case"foam":case"puffcloud":case"fluff":case"steam":this.md.Sphere_0(z.$z().$k0(t.p,t.r,s.op_Multiply(t.s,1.25)),e==="fluff"?C.Lerp(C.$z().$k0(this.sp.c1,0,.2,0),d.White,d.Rnd(a,3)*.5):d.H(16777215,0,.25,.1),9);break;case"drops":this.md.Lathe_0(t,d.H(10150143,.05,1,.12),12,[0,-.45,.32,-.32,.42,-.06,.3,.24,.1,.55,0,.8]);break;case"spikes":this.md.Cone(t.At_0(new s(0,-.3,0),d.Q0,1.2),C.$z().$k0(this.sp.c2,0,.5,0),6);break;default:this.md.Sphere_0(t,C.$z().$k0(this.sp.c3,0,.55,0),8);break}}static Glow(e,t){return e=e.$c(),e.emis=t,e.$c()}Parts(){for(const e of this.sp.parts)this.Part(e);if(this.shp==="chair"){let e=this.Top(.12);this.md.Box(z.$z().$k0(new s(0,this.hh*.38,this.Z(.1)),M.Euler(-10,0,0),new s(this.hw*1.9,this.hh*1.9,.055)),C.$z().$k0(this.sp.c1,0,.3,0),.3)}if(this.shp==="shoe"){for(let e=0;e<2;e++)this.md.Grid(44,6,(t,a)=>{let o=t*3.1415927*2,i=b.Lerp(this.Z(-.02),this.Z(1.02),.5+.5*Math.cos(o));return new s(Math.sin(o)*this.hw*1.1,-this.hh*(1.04-.2*a),i)},((t,a)=>d.White.$c()),null,null,!1,null);this.md.Grid(24,4,((e,t)=>new s((t*2-1)*this.hw*1.05*Math.sqrt(Math.max(0,1-Math.pow(e*2-1,4))),-this.hh*1.04,b.Lerp(this.Z(-.02),this.Z(1.02),e))),((e,t)=>d.H(3159100,0,.55,0)),null,null,!1,null)}}Part(e){let t=b.Clamp(this.hh,.05,.3),a=this.FaceH,o=this.zHead-this.zProd;switch(e){case"crackers":case"cookies":case"chips":case"cones":case"candies":case"dumplings":case"cereal":case"rings":this.Crest(e,7,.42,.1,.92,.15);break;case"balls":case"goldballs":case"popcorn":case"marshmallow":case"kisses":case"gummies":case"macaroni":case"ricecake":case"sausages":case"eggs":case"pretzel":this.Crest(e,e==="eggs"?9:8,.4,.1,.92,.15);break;case"nuts":case"beans":case"corn":case"pills":case"kibble":case"chocochip":this.Crest(e,11,.27,.1,.92,.15);break;case"grapes":this.Crest(e,22,.34,.02,.98,.3);break;case"crumbs":case"oats":case"rice":case"crystals":this.Crest(e,20,.17,.1,.92,.15);break;case"sesame":case"seeds":case"sprinkles":case"glitter":this.Crest(e,24,.13,.02,1,.15);break;case"fries":this.Crest(e,11,.24,.08,.6,.1);break;case"crayons":this.Crest(e,8,.3,.1,.8,.15);break;case"swabs":case"screws":case"coins":case"cards":case"dice":this.Crest(e,e==="dice"||e==="cards"?5:8,e==="dice"||e==="cards"?.42:.32,.1,.92,.15);break;case"shrimp":case"stars":case"berry":case"ice":this.Crest(e,6,.4,.1,.92,.15);break;case"jerky":case"seaweed":case"flakes":case"ham":case"kelp":this.Crest(e,6,.42,.15,.9,.1);break;case"rolls":this.Crest(e,6,.42,.1,.9,.15);break;case"pepperoni":for(let i=0;i<9;i++){let n=i;this.Face(.12+.76*d.Rnd(i,5),(d.Rnd(i,6)*2-1)*.7,(h=>this.Item("pepperoni",z.$z().$k1(h.p,h.r,a*.3),n)),!0)}break;case"tissue":this.Crest(e,2,.55,.4,.6,.3);break;case"chili":this.Crest(e,3,.4,.3,.9,.1);break;case"carrot":this.Crest(e,3,.34,.3,.8,.1);break;case"mushroom":this.Crest(e,5,.45,.1,.92,.15);break;case"slice":this.Item("slice",z.$z().$k1(this.Top(.7),M.Euler(-12,78,0),t*.55),0);break;case"flower":this.Crest(e,5,.48,.1,.95,0);break;case"bubbles":this.Crest(e,10,.17,.1,1,-.6);break;case"foam":this.Crest(e,16,.3,.55,1.05,.3);break;case"puffcloud":case"steam":this.Crest(e,9,.26,.6,.95,.1);break;case"fluff":this.Crest(e,34,.42,0,1,.4);break;case"drops":this.Crest(e,6,.2,.1,.95,.1);break;case"leaf":this.Crest(e,3,.5,.7,.92,.42);break;case"leafcrown":for(let i=0;i<9;i++)this.Item("leaf",z.$z().$k1(s.op_Addition(s.op_Multiply(this.P(this.Z(.06),1.5707964),.3),new s(0,this.CenterY(this.Z(0))*.7,this.Z(.02)*.7)),M.Euler(-70+i%3*22,i*40,0),t*.85),i);break;case"stem":this.md.Tube_1(D.Curve(8,(i=>s.op_Addition(this.Top(.5),new s(0,t*(.42*i-.05),-t*.22*i*i)))),t*.055,t*.075,d.H(5914656,0,.3,0),7,!0);break;case"spikes":this.Crest(e,22,.22,0,1,.15);break;case"pulltab":{let i=this.P(this.zHead+(this.zTip-this.zHead)*.1,1.5707964),n=M.Euler(-28,0,0),h=t*.34;this.md.Grid(28,8,(r,l)=>{let p=r*6.2832,f=l*6.2832,v=.11;return z.$z().$k1(s.op_Addition(i,new s(0,h*.22,h*.35)),n,h).Pt(new s(Math.cos(p)*(.42+v*Math.cos(f)),v*.7*Math.sin(f),Math.sin(p)*(.62+v*Math.cos(f))))},((r,l)=>d.Steel.$c()),null,null,!1,null),this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,h*.16,-h*.22)),n,s.op_Multiply(new s(.62,.1,.55),h)),d.Steel,.3),this.md.Cyl(z.$z().$k0(s.op_Addition(i,new s(0,h*.1,-h*.1)),n,s.op_Multiply(new s(.3,.28,.3),h)),d.Steel,12,.08);break}case"straw":{let i=s.op_Subtraction(this.Top(.74),s.op_Multiply(s.op_Multiply(s.up,t),.1)),n=t*1.35;this.md.Tube_0([i.$c(),s.op_Addition(i,new s(0,n*.62,-n*.1)),s.op_Addition(i,new s(0,n*.7,-n*.08)),s.op_Addition(i,new s(0,n*.78,n*.02)),s.op_Addition(i,new s(0,n*.98,n*.42))],(h=>t*.062),(h=>(b.Repeat(h*9,1)>.5?d.White.$c():C.$z().$k0(this.sp.c3,0,.75,0)).$c()),10,!0);break}case"cork":this.md.Cyl(z.$z().$k0(new s(0,this.CenterY(this.Z(.02)),this.Z(0)),M.Euler(90,0,0),new s(this.hh*.75,o*.1,this.hh*.75)),d.H(13672552,0,.2,0),14,.08);break;case"cap":for(let i=0;i<18;i++){let n=i*3.1415927/9;this.md.Tube_1([this.P(this.Z(.005),n),this.P(this.Z(.045),n),this.P(this.Z(.085),n)],.0035,.0035,C.$z().$k0(x.Lerp(this.sp.c3.$c(),x.black,.15),0,.6,0),4,!1)}break;case"lid":this.md.Cyl(z.$z().$k0(new s(0,this.CenterY(this.Z(.04)),this.Z(.03)),M.Euler(90,0,0),new s(this.hw*2.08,o*.07,this.hh*2.08)),C.$z().$k0(this.sp.c3,.1,.7,0),28,.15);break;case"lidpeel":{let i=this.Z(.96),n=this.P(i,1.5707964),h=this.hw*.95,r=t*.95;this.md.Grid(12,14,((l,p)=>s.op_Addition(n,new s((l*2-1)*h*Math.sqrt(Math.max(0,1-Math.pow(p,3)*.95)),r*Math.sin(p*2)*.95-.004,-r*(1-Math.cos(p*2))*.75))),((l,p)=>C.$z().$k0(x.Lerp(this.sp.c1.$c(),x.white,.35),.65,.8,0)),null,null,!1,null);break}case"pump":{let i=new s(0,this.CenterY(this.Z(0)),this.Z(0));this.md.Cyl(z.$z().$k0(i,M.Euler(90,0,0),new s(this.hh*.36,o*.1,this.hh*.36)),d.White,14,.08);let n=new s(0,i.y+this.hh*.1,this.Z(.02));this.md.Tube_1(D.Curve(8,(h=>s.op_Addition(n,new s(0,this.hh*(.15+.85*h),-o*.02+o*.03*h)))),this.hh*.13,this.hh*.09,d.White,10,!0);break}case"trigger":{let i=this.Top(.06);this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,this.hh*.25,o*.06)),M.Euler(-14,0,0),new s(this.hw*.7,this.hh*.42,o*.3)),C.$z().$k0(this.sp.c3,0,.6,0),.3),this.md.Tube_1(D.Curve(8,(n=>s.op_Addition(i,new s(0,this.hh*(.18+.5*n),o*(.22+.08*Math.sin(n*3)))))),.01,.007,C.$z().$k0(this.sp.c1,0,.6,0),8,!0);break}case"handle":{let i=this.Top(.18),n=this.Top(.66);this.md.Tube_0(D.Curve(16,(h=>s.op_Addition(s.Lerp(i.$c(),n.$c(),h),new s(0,t*.62*Math.pow(Math.max(0,Math.sin(h*3.1415927)),.55)-.006,0)))),(h=>t*.13),(h=>C.$z().$k0(x.Lerp(this.sp.c1.$c(),this.sp.c3.$c(),.25),0,.6,0)),10,!0);break}case"handles":for(let i=-1;i<=1;i+=2){let n=i;this.md.Tube_0(D.Curve(14,(h=>new s(n*(this.hw*.96+this.hw*.3*Math.pow(Math.max(0,Math.sin(h*3.1415927)),.5)),this.CenterY(this.Z(.6))+this.hh*.35,this.Z(.42+.3*h)))),(h=>t*.085),(h=>d.Black.$c()),9,!0)}break;case"mughandle":{let i=this.Z(.25),n=this.Z(.75);this.md.Tube_0(D.Curve(18,(h=>new s(0,this.HalfH(b.Lerp(i,n,h))+t*.85*Math.pow(Math.max(0,Math.sin(h*3.1415927)),.6)-.008,b.Lerp(i,n,h)))),(h=>t*.13),(h=>C.$z().$k0(this.sp.c1,0,.85,0)),11,!0);break}case"panhandle":{let i=new s(0,0,this.Z(.02));this.md.Tube_1(D.Curve(8,(n=>s.op_Addition(i,new s(0,this.hh*.5*n,-o*.12+o*.1*n)))),this.hh*.5,this.hh*.6,d.Black,9,!0);break}case"spout":{let i=this.Top(.86);this.md.Tube_1(D.Curve(10,(n=>s.op_Addition(i,new s(0,t*.55*n-.01,t*(.1*n+.35*n*n))))),t*.2,t*.1,d.Steel,12,!0);break}case"hangle":{let i=this.Top(.26),n=this.Top(.74);this.md.Tube_0(D.Curve(20,(h=>s.op_Addition(s.Lerp(i.$c(),n.$c(),h),new s(0,t*1.05*Math.sin(h*3.1415927)-.006,0)))),(h=>t*.07),(h=>(this.sp.category==="패션"?C.$z().$k0(x.Lerp(this.sp.c1.$c(),x.black,.25),0,.5,0):d.Steel.$c()).$c()),9,!0);break}case"nipple":this.md.Lathe_0(z.$z().$k1(new s(0,this.CenterY(this.Z(.02)),this.Z(.02)),M.Euler(-90,0,0),this.hh),d.H(15777936,0,.85,0),14,[.3,0,.32,.1,.16,.28,.12,.4,0,.46]);break;case"valve":this.Face(.86,.55,(i=>this.md.Cyl(z.$z().$k0(i.p,i.r,s.op_MultiplyL(a,new s(.2,.06,.2))),d.White,14,.08)),!0);break;case"noodles":{let i=this.sp.product.includes("짜장")||this.sp.product.includes("소바")?d.H(9067060,0,.8,0):this.sp.product.includes("치즈")||this.sp.product.includes("모짜")?d.H(16773304,0,.7,0):d.H(16768106,0,.8,0);for(let n=0;n<12;n++){let h=.2+.66*d.Rnd(n,21),r=1.5707964+(d.Rnd(n,22)-.5)*1.5,l=t*(1.25+.8*d.Rnd(n,23)),p=n*1.7,f=s.op_Subtraction(this.P(this.Z(h),r),s.op_Multiply(s.up,.006)),v=Math.cos(r),w=this.md.v.length;this.md.Tube_1(D.Curve(22,(g=>s.op_Addition(f,new s(v*l*.35*g+.012*Math.sin(g*15+p),l*(.62*Math.sin(g*2.5)),-l*1.05*g+.012*Math.cos(g*13+p))))),t*.05,t*.034,i,7,!0),this.Flap(w,f,l*1.3,.9)}break}case"chopsticks":for(let i=0;i<2;i++){let n=this.Top(.55+i*.07);this.md.Tube_1([s.op_Subtraction(n,s.op_Multiply(s.up,.02)),s.op_Addition(n,new s((i-.5)*t*.35,t*1.7,-t*.55))],t*.045,t*.07,d.Wood.$c(),7,!0)}break;case"egg":this.Face(.8,0,i=>{},!0);{let i=this.Top(.62);this.md.Sphere_0(z.$z().$k0(i,M.Euler(-12,0,0),new s(t*.95,t*.34,t*1.05)),d.White,16),this.md.Sphere_0(z.$z().$k0(s.op_Addition(i,new s(0,t*.13,0)),d.Q0,new s(t*.48,t*.32,t*.48)),d.H(16756764,0,.92,.08),14);break}case"spoon":{let i=this.Top(.6);this.md.Tube_1([i.$c(),s.op_Addition(i,new s(0,t*.9,-t*.5))],t*.05,t*.045,d.Steel,7,!0),this.md.Sphere_0(z.$z().$k0(s.op_Addition(i,new s(0,t*1.1,-t*.62)),M.Euler(-30,0,0),new s(t*.34,t*.5,t*.1)),d.Steel,12);break}case"scoop":{let i=this.Top(.6);this.md.Tube_1([i.$c(),s.op_Addition(i,new s(0,t*.6,-t*.3))],t*.07,t*.06,d.White,8,!0),this.md.Lathe_0(z.$z().$k1(s.op_Addition(i,new s(0,t*.62,-t*.3)),M.Euler(-30,0,0),t*.5),d.White,14,[.28,0,.4,.6,.36,.6,.24,.06,0,.06]);break}case"popstick":this.md.Box(z.$z().$k0(new s(0,this.CenterY(this.Z(0)),this.zTail+(this.zProd-this.zTail)*.45),d.Q0,new s(this.hw*.42,this.hh*.5,(this.zProd-this.zTail)*1.05)),d.Wood,.3);break;case"lolly":this.md.Tube_1([this.P(this.Z(.1),-1.5707964),s.op_Addition(this.P(this.Z(.1),-1.5707964),new s(0,-this.hh*1.2,-o*.5))],.013,.013,d.White,9,!0),this.md.Torus(z.$z().$k1(new s(0,0,this.Z(.5)),d.Q0,this.hh),C.$z().$k0(this.sp.c3,0,.8,0),1,.05,28,6);break;case"drip":for(let i=0;i<11;i++){let n=.06+.9*i/10;for(let h=0;h<2;h++){let r=.3+.5*d.Rnd(i*2+h,31);this.md.Tube_0(D.Curve(8,l=>{let p=b.Lerp(90,90-62*r-12,l)*.017453292;return h===1&&(p=3.1415927-p),s.op_Addition(this.P(this.Z(n),p),s.op_Multiply(this.N(this.Z(n),p),.002))}),(l=>o*.036*(l>.8?1.22:1)),(l=>this.DripMat()),8,!0)}}this.md.Grid(20,10,(i,n)=>{let h=b.Lerp(50,130,n)*.017453292,r=this.Z(b.Lerp(.02,1,i));return s.op_Addition(this.P(r,h),s.op_Multiply(this.N(r,h),.01))},((i,n)=>this.DripMat()),null,null,!1,null);break;case"creamswirl":for(let i=0;i<4;i++){let n=this.Top(.22+i*.2),h=t*(.36+.05*i);this.md.Lathe_0(z.$z().$k1(s.op_Subtraction(n,s.op_Multiply(s.op_Multiply(s.up,h),.15)),M.Euler(-10,i*40,0),h),d.H(i%2===1&&this.sp.c2.r>.5&&this.sp.c2.g<.5?16761040:16775404,0,.5,0),16,[.95,0,1,.2,.82,.36,.86,.5,.62,.68,.64,.82,.38,1.02,.36,1.12,.1,1.38,0,1.45])}break;case"cherry":{let i=s.op_Addition(this.Top(.5),s.op_Multiply(s.op_Multiply(s.up,t),.3));this.md.Sphere_0(z.$z().$k1(i,d.Q0,t*.42),d.H(14686256,0,.95,0),14),this.md.Tube_1(D.Curve(7,(n=>s.op_Addition(i,new s(0,t*(.2+.5*n),-t*.3*n*n)))),.004,.004,d.H(4223024,0,.55,0),5,!0);break}case"candle":for(let i=0;i<(this.shp==="roll"?1:3);i++){let n=this.Top(this.shp==="roll"?.5:.25+i*.25),h=t*.8;this.shp!=="roll"?this.md.Cyl(z.$z().$k0(s.op_Addition(n,s.op_Multiply(s.op_Multiply(s.up,h),.45)),d.Q0,new s(t*.15,h,t*.15)),C.$z().$k0(i%2===0?this.sp.c2.$c():this.sp.c3.$c(),0,.55,0),10,.08):h=t*.15,this.Flame(s.op_Addition(n,s.op_Multiply(s.up,h)),t*.42)}break;case"flame":for(let i=0;i<6;i++)this.Flame(s.op_Subtraction(this.Top(.12+i*.16),s.op_Multiply(s.up,.01)),t*(.55+.4*d.Rnd(i,41)));break;case"bee":for(let i=0;i<2;i++){let n=s.op_Addition(this.Top(.35+i*.4),s.op_Multiply(s.op_Multiply(s.up,t),.55));this.md.Lathe_1(z.$z().$k1(n,M.Euler(90,0,0),t*.32),(h=>(h%2===0?d.H(16762908,0,.6,0):d.Black.$c()).$c()),10,[0,-.8,.3,-.6,.45,-.3,.5,0,.45,.3,.32,.55,0,.75]);for(let h=-1;h<=1;h+=2)this.md.Sphere_0(z.$z().$k0(s.op_Addition(n,new s(h*t*.17,t*.17,-t*.03)),M.Euler(0,0,h*35),new s(t*.1,t*.34,t*.2)),d.H(15268095,0,.95,.15),7)}break;case"bolt":for(let i=0;i<3;i++){let n=t*(.62-i*.1);this.md.Extrude(z.$z().$k1(s.op_Addition(this.Top(.74-i*.24),s.op_Multiply(s.op_Multiply(s.up,n),.55)),M.Euler(0,90,14),n),d.Glow(d.H(16771130,.2,.9,0),1.1),.22,[new c(.08,.9),new c(-.42,-.05),new c(-.06,-.05),new c(-.16,-.8),new c(.42,.22),new c(.06,.22),new c(.36,.9)])}break;case"sticks":for(let i=0;i<7;i++){let n=this.Top(.12+i*.12),h=s.op_Addition(n,new s((d.Rnd(i,51)-.5)*t*.5,t*(1+.4*d.Rnd(i,52)),-t*.55));this.md.Tube_1([s.op_Subtraction(n,s.op_Multiply(s.up,.01)),s.Lerp(n.$c(),h.$c(),.3),h.$c()],t*.055,t*.055,this.sp.name.includes("빼빼")?d.H(15251560,0,.55,0):C.$z().$k0(this.sp.c2,0,.5,0),8,!0),this.sp.name.includes("빼빼")&&this.md.Tube_1([s.Lerp(n.$c(),h.$c(),.3),h.$c()],t*.085,t*.085,d.H(4858900,0,.85,0),8,!0)}break;case"bristles":if(this.shp==="stick")for(let i=0;i<9;i++)for(let n=-1;n<=1;n++){let h=this.P(this.Z(.62+i*.042),1.5707964-n*.45);this.md.Tube_1([h.$c(),s.op_Addition(h,new s(n*.004,t*.72,0))],o*.017,o*.015,i%3===1?C.$z().$k0(this.sp.c1,0,.55,0):d.White.$c(),6,!0)}else for(let i=0;i<60;i++){let n=d.Rnd(i,53)*3.1415927*2,h=this.Z(d.Rnd(i,54)),r=this.P(h,n),l=this.N(h,n);this.md.Tube_1([r.$c(),s.op_Addition(s.op_Addition(r,s.op_Multiply(l,.035)),s.op_Multiply(s.up,.008))],.0035,.002,i%2===0?C.$z().$k0(this.sp.c2,0,.55,0):C.$z().$k0(this.sp.c1,0,.55,0),4,!0)}break;case"lashes":for(let i=0;i<13;i++)for(let n=-1;n<=1;n++){let h=this.P(this.Z(.35+i*.045),1.5707964-n*.7);this.md.Tube_1(D.Curve(5,(r=>s.op_Addition(h,new s(n*.02*r,t*.62*r,-t*.35*r*r)))),.0035,.001,d.Black,4,!0)}break;case"sunrays":for(let i=0;i<9;i++){let n=.08+i*.105,h=this.Top(n);this.md.Cone(z.$z().$k0(s.op_Subtraction(h,s.op_Multiply(s.up,.008)),M.Euler((i-4)*-10,0,0),new s(t*.2,t*.85,t*.2)),d.Glow(d.H(16758812,0,.7,0),.5),7)}break;case"gem":for(let i=0;i<3;i++){let n=this.Top(.24+i*.27),h=t*(i===1?.62:.42);this.md.Lathe_0(z.$z().$k1(s.op_Addition(n,s.op_Multiply(s.op_Multiply(s.up,h),.35)),M.Euler(0,20,0),h),d.H(i===1?16734874:5822719,.25,1,.35),8,[0,-.7,.55,.05,.55,.12,.34,.36,0,.36]),this.md.Torus(z.$z().$k1(s.op_Addition(n,s.op_Multiply(s.op_Multiply(s.up,h),.25)),d.Q0,h),d.Gold,.5,.06,16,6)}break;case"ribbon":{let i=s.op_Addition(this.Top(.8),s.op_Multiply(s.op_Multiply(s.up,t),.12)),n=C.$z().$k0(this.sp.c3,0,.6,0);for(let h=-1;h<=1;h+=2){let r=h;this.md.Grid(12,8,(l,p)=>{let f=l*6.2832;return s.op_Addition(i,new s(r*t*(.42-.42*Math.cos(f))*.85,t*.3*Math.sin(f)+t*.08,(p-.5)*t*.34))},((l,p)=>n.$c()),null,null,!1,null),this.md.Grid(4,8,((l,p)=>s.op_Addition(i,new s(r*t*(.12+.4*p),-t*.02+t*.1*Math.sin(p*3),-t*(.6*p)+(l-.5)*t*.24))),((l,p)=>n.$c()),null,null,!1,null)}this.md.Sphere_0(z.$z().$k1(s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,t),.08)),d.Q0,t*.28),n,10);break}case"tie":{let i=this.Top(.12);for(let n=-1;n<=1;n+=2)this.md.Lathe_0(z.$z().$k1(i,M.Euler(-20,0,-n*40),t*.5),C.$z().$k0(this.sp.c1,0,.8,0),9,[.1,0,.5,.8,.3,1,.02,.7]);break}case"catears":case"dogears":case"bearears":for(let i=-1;i<=1;i+=2){let n=this.zHead+(this.zTip-this.zHead)*.02,h=this.P(n,(i>0?62:118)*.017453292);e==="bearears"?(this.md.Sphere_0(z.$z().$k0(s.op_Addition(h,new s(i*.01,.02,0)),d.Q0,new s(.085,.085,.035)),this.mSkinTop,14),this.md.Sphere_0(z.$z().$k0(s.op_Addition(h,new s(i*.01,.02,.013)),d.Q0,new s(.05,.05,.02)),this.mSkinBot,10)):e==="catears"?(this.md.Extrude(z.$z().$k1(s.op_Addition(h,new s(0,t*.2,0)),M.Euler(-10,i*18,-i*14),t*.52),this.mSkinTop,.28,[new c(0,.95),new c(-.6,-.45),new c(.6,-.45)]),this.md.Extrude(z.$z().$k1(s.op_Addition(h,new s(0,t*.19,t*.055)),M.Euler(-10,i*18,-i*14),t*.34),d.H(16752820,0,.55,0),.3,[new c(0,.9),new c(-.55,-.45),new c(.55,-.45)])):this.md.Sphere_0(z.$z().$k0(s.op_Addition(h,new s(i*t*.22,-t*.1,0)),M.Euler(0,0,i*28),new s(t*.2,t*.72,t*.42)),this.mSkinTop.Tint(.6),14)}break;case"horns":for(let i=-1;i<=1;i+=2){let n=this.P(this.zHead+(this.zTip-this.zHead)*.1,1.5707964);this.md.Extrude(z.$z().$k1(s.op_Addition(n,new s(i*t*.32,t*.3,0)),M.Euler(0,0,-i*42),t*.6),d.Gold,.12,[new c(0,.9),new c(-.12,-.6),new c(.12,-.6)])}break;case"robot":this.Face(.7,.55,i=>{this.md.Box(z.$z().$k0(i.p,i.r,s.op_MultiplyL(a,new s(.45,.16,.32))),C.$z().$k0(this.sp.c2,.4,.8,0),.3),this.md.Cyl(z.$z().$k0(s.op_Addition(i.p,M.op_MultiplyV(i.r,new s(0,a*.1,0))),i.r,s.op_MultiplyL(a,new s(.18,.1,.18))),d.Glow(d.H(5828863,0,.55,0),1.2),12,.08)},!0);for(let i=-1;i<=1;i+=2)this.md.Tube_1([this.P(this.Z(.35),i>0?.5:2.64),s.op_Addition(this.P(this.Z(.35),i>0?.5:2.64),new s(i*.05,t*.3,.02)),s.op_Addition(this.P(this.Z(.6),i>0?.5:2.64),new s(i*.06,t*.34,.06))],t*.12,t*.15,C.$z().$k0(this.sp.c1,.5,.8,0),10,!0);break;case"lens":case"biglens":if(e==="biglens"){let i=new s(0,this.CenterY(this.Z(.5)),this.Z(.5));this.Face(.5,0,(n=>this.Lens(n,a*.72)),!0)}else this.Face(.8,this.flat?.55:.3,i=>{for(let n=0;n<2;n++)this.Lens(z.$z().$k1(s.op_Addition(i.p,M.op_MultiplyV(i.r,new s(0,0,-n*a*.34))),i.r,1),a*.17)},!0);break;case"antennas":for(let i=-1;i<=1;i+=2){let n=this.P(this.Z(.22),1.5707964-i*.4);this.md.Tube_1([n.$c(),s.op_Addition(n,new s(i*t*.6,t*2.1,-t*.3))],t*.055,t*.04,d.Black,8,!0),this.md.Sphere_0(z.$z().$k1(s.op_Addition(n,new s(i*t*.6,t*2.1,-t*.3)),d.Q0,t*.16),d.Glow(C.$z().$k0(this.sp.c2,0,.55,0),.8),10)}break;case"cable":case"cableline":{let i=new s(0,this.CenterY(this.zTail),this.zTail+.02),n=.34,h=this.md.v.length,r=(e==="cable"?d.Black.$c():d.White.$c()).$c();this.sp.shape==="stick"&&(r=C.$z().$k0(this.sp.c1,0,.6,0));let l=D.Curve(34,(p=>s.op_Addition(i,new s(Math.sin(p*11)*.045*p,Math.cos(p*9)*.055*p+.03*p,-n*p))));if(this.md.Tube_1(l,.0085,.0085,r,7,!0),e==="cable"){let p=l[33].$c();this.md.Box(z.$z().$k0(s.op_Subtraction(p,s.op_Multiply(s.forward,.02)),d.Q0,new s(.032,.02,.045)),r,.25),this.md.Box(z.$z().$k0(s.op_Subtraction(p,s.op_Multiply(s.forward,.052)),d.Q0,new s(.022,.009,.024)),d.Steel,.2)}this.Flap(h,i,n*1.2,1);break}case"plug":{let i=this.zTip-(this.zTip-this.zHead)*.25;for(let n=-1;n<=1;n+=2)this.md.Tube_1([new s(n*this.hw*.28,this.HalfH(i)+this.mouthY,i),new s(n*this.hw*.28,this.HalfH(i)+this.mouthY+t*.1,i+t*.75)],t*.085,t*.075,d.Steel,10,!0);break}case"usbplug":this.md.Box(z.$z().$k0(new s(0,this.mouthY+this.HalfH(this.zMouth)*.9,this.zTip-.02),M.Euler(-8,0,0),new s(this.hw*.9,this.hh*.55,.1)),d.Steel,.15);break;case"battery":this.md.Cyl(z.$z().$k0(new s(0,this.CenterY(this.Z(0)),this.Z(-.02)),M.Euler(90,0,0),new s(this.hh*.9,o*.06,this.hh*.9)),d.Steel,18,.08);break;case"leds":for(let i=0;i<4;i++){let n=i;this.Face(.3+i*.1,-.55,(h=>this.md.Sphere_0(z.$z().$k0(h.p,h.r,s.op_MultiplyL(a,new s(.1,.06,.1))),d.Glow(d.H(n===3?16756768:4259728,0,.55,0),1.5),9)),!0)}break;case"buttons":for(let i=0;i<4;i++){let n=i;this.Face(.2+i*.085,-.45,(h=>this.md.Cyl(z.$z().$k0(h.p,h.r,s.op_MultiplyL(a,new s(.17,.1,.17))),C.$z().$k0(n%2===0?this.sp.c3.$c():this.sp.c2.$c(),.1,.75,0),14,.08)),!0)}break;case"knobs":for(let i=0;i<3;i++)this.Face(.16+i*.14,-.6,n=>{this.md.Cyl(z.$z().$k0(n.p,n.r,s.op_MultiplyL(a,new s(.24,.22,.24))),d.Black,16,.08),this.md.Box(z.$z().$k0(s.op_Addition(n.p,M.op_MultiplyV(n.r,new s(0,a*.11,a*.05))),n.r,s.op_MultiplyL(a,new s(.035,.05,.14))),C.$z().$k0(this.sp.c3,0,.55,0),.12)},!0);break;case"joystick":for(let i=0;i<2;i++){let n=i;this.Face(.5,i===0?.74:-.74,h=>{this.md.Cyl(z.$z().$k0(h.p,h.r,s.op_MultiplyL(a,new s(.17,.22,.17))),d.Black,14,.08),this.md.Lathe_0(z.$z().$k1(s.op_Addition(h.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(h.r,s.up),a),.1)),h.r,a*.26),C.$z().$k0(x.Lerp((n===0?this.sp.c1.$c():this.sp.c3.$c()).$c(),x.black,.3),0,.6,0),16,[.3,0,.5,.12,.5,.22,.3,.28,0,.22])},!0)}break;case"wheelclick":{let i=this.Top(.78);this.md.Cyl(z.$z().$k0(i,M.Euler(0,0,90),new s(this.hh*.5,this.hw*.28,this.hh*.5)),d.Glow(C.$z().$k0(this.sp.c2,0,.55,0),.6),16,.08);break}case"headband":{let i=this.Top(.3),n=this.Top(.7);this.md.Tube_0(D.Curve(26,h=>{let r=3.1415927*h;return new s(Math.cos(r)*this.hw*1.25,this.CenterY(this.Z(.5))+this.hh*.2+Math.sin(r)*this.hh*1.45,this.Z(.5))}),(h=>t*.13),(h=>C.$z().$k0(this.sp.c1,.1,.6,0)),10,!0);for(let h=-1;h<=1;h+=2)this.md.Torus(z.$z().$k1(new s(h*this.hw*1.02,this.CenterY(this.Z(.5)),this.Z(.5)),M.Euler(0,0,90),this.hh*.62),d.Black,.8,.24,26,10);break}case"earbuds":for(let i=-1;i<=1;i+=2){let n=s.op_Addition(this.P(this.Z(.72),1.5707964),new s(i*this.hw*.4,0,0));this.md.Tube_1([n.$c(),s.op_Addition(n,s.op_Multiply(s.op_Multiply(s.up,t),.8))],t*.09,t*.1,d.White,9,!0),this.md.Sphere_0(z.$z().$k1(s.op_Addition(n,new s(i*t*.08,t*.9,0)),d.Q0,t*.4),d.White,13),this.md.Sphere_0(z.$z().$k1(s.op_Addition(n,new s(i*t*.25,t*.92,0)),d.Q0,t*.22),d.Black,9)}break;case"speaker":this.Face(.5,0,i=>{this.md.Torus(z.$z().$k1(i.p,i.r,a*.8),d.Steel,.6,.07,26,7),this.md.Lathe_0(z.$z().$k1(s.op_Subtraction(i.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(i.r,s.up),a),.05)),i.r,a*.8),d.Black,22,[.56,.06,.24,-.02,.2,.06,0,.12])},!0);break;case"stand":{let i=this.P(this.Z(.5),-1.5707964);this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,-this.hh*.16,0)),d.Q0,new s(this.hw*.8,this.hh*.4,o*.1)),d.Steel,.2),this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,-this.hh*.36,0)),d.Q0,new s(this.hw*3.2,this.hh*.05,o*.42)),d.Steel,.3);break}case"fanblades":this.Face(.5,0,i=>{for(let n=0;n<5;n++){let h=M.op_Multiply(i.r,M.Euler(0,n*72,0));this.md.Grid(8,8,((r,l)=>s.op_Addition(i.p,M.op_MultiplyV(h,new s((r-.5)*a*.42*(.5+l),a*(.1+.1*(r-.5)),a*(.12+.66*l))))),((r,l)=>C.$z().$k0(x.Lerp(this.sp.c2.$c(),x.white,.2),0,.9,.05)),null,null,!1,null)}this.md.Sphere_0(z.$z().$k1(s.op_Addition(i.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(i.r,s.up),a),.12)),i.r,a*.3),C.$z().$k0(this.sp.c3,.2,.8,0),14);for(let n=0;n<3;n++)this.md.Torus(z.$z().$k1(s.op_Addition(i.p,s.op_Multiply(s.op_Multiply(M.op_MultiplyV(i.r,s.up),a),.2)),i.r,a),d.Steel,.28+n*.28,.012,36,5)},!0);break;case"rotors":for(let i=0;i<4;i++){let n=i%2===0?1:-1,h=i<2?.82:.16,r=new s(n*(this.hw+.1),this.hh*.7,this.Z(h));this.md.Tube_1([this.P(this.Z(h),n>0?.4:2.74),r.$c()],.016,.012,d.Black,8,!0),this.md.Cyl(z.$z().$k0(r,d.Q0,new s(.034,.045,.034)),C.$z().$k0(this.sp.c3,.2,.7,0),14,.08),this.md.Torus(z.$z().$k1(s.op_Addition(r,s.op_Multiply(s.up,.02)),d.Q0,.085),C.$z().$k0(this.sp.c1,.1,.6,0),1,.05,28,6);for(let l=0;l<2;l++)this.md.Box(z.$z().$k0(s.op_Addition(r,s.op_Multiply(s.up,.028)),M.Euler(0,45+90*i,0),new s(.15,.004,.018)),d.Black,.12)}break;case"papertray":{let i=this.Top(.45);this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,this.hh*.5,-o*.08)),M.Euler(-24,0,0),new s(this.hw*1.3,this.hh*1.1,.006)),d.White,.3);break}case"nozzle":this.md.Lathe_0(z.$z().$k1(new s(0,this.CenterY(this.Z(.02)),this.Z(.02)),M.Euler(-90,0,0),this.hh),d.Black,18,[.55,0,.6,.2,.75,.5,.7,.5,.5,.1]);break;case"vent":break;case"drumdoor":this.Face(.5,0,i=>{this.md.Torus(z.$z().$k1(i.p,i.r,a*.72),d.Steel,.82,.1,34,9),this.md.Lathe_0(z.$z().$k1(i.p,i.r,a*.72),d.H(1587804,.1,.98,.05),28,[.78,0,.5,.1,0,.14])},!0);break;case"coils":break;case"toast":for(let i=0;i<2;i++)this.md.Box(z.$z().$k0(s.op_Addition(this.Top(.34+i*.32),s.op_Multiply(s.op_Multiply(s.up,this.hh),.25)),d.Q0,new s(this.hw*1.3,this.hh*.95,o*.1)),d.H(14194760,0,.25,0),.35);break;case"blades":{for(let i=0;i<4;i++)this.md.Extrude(z.$z().$k1(s.op_Addition(this.Top(.75),s.op_Multiply(s.op_Multiply(s.up,t),.15)),M.op_Multiply(M.Euler(0,i*90,0),M.Euler(70,0,0)),t*.55),d.Steel,.06,[new c(0,.95),new c(-.18,0),new c(.18,0)]);break}case"lamp":case"glowbulb":this.Glower();break;case"legs":for(let i=0;i<4;i++){let n=i%2===0?1:-1,h=new s(n*this.hw*.82,this.CenterY(this.Z(.5))-this.HalfH(this.Z(.5))*.9,this.Z(i<2?.88:.12));this.md.Tube_1([h.$c(),s.op_Addition(h,new s(n*this.hw*.12,-this.hh*.85,(i<2?1:-1)*o*.02))],t*.12,t*.07,this.sp.shape==="chair"?d.Steel.$c():C.$z().$k0(this.sp.c3,0,.4,0),9,!0)}break;case"wheels":for(let i=0;i<4;i++){let n=i%2===0?1:-1,h=this.shp==="car"?this.hh*.42:this.hh*.22,r=new s(n*this.hw*(this.shp==="car"?1:.8),this.CenterY(this.Z(.5))-this.HalfH(this.Z(i<2?.8:.2))*(this.shp==="car"?.35:1.05)-(this.shp==="car"?this.hh*.45:0),this.Z(i<2?.8:.2)),l=M.Euler(0,0,90);this.md.Torus(z.$z().$k1(r,l,h),d.H(1842210,0,.3,0),.7,.3,24,9),this.md.Cyl(z.$z().$k0(r,l,new s(h*1,h*.46,h*1)),d.Steel,18,.08)}break;case"bikewheels":for(let i=0;i<2;i++){let n=new s(0,-this.hh*.72,this.Z(i===0?.84:.1)),h=this.hh*.92,r=M.Euler(0,0,90);this.md.Torus(z.$z().$k1(n,r,h),d.Black,.95,.06,40,8),this.md.Torus(z.$z().$k1(n,r,h),d.Steel,.87,.025,40,6);for(let l=0;l<14;l++){let p=l*3.1415927/7;this.md.Tube_1([n.$c(),s.op_Addition(n,s.op_Multiply(s.op_Multiply(new s(0,Math.sin(p),Math.cos(p)),h),.88))],.0022,.0022,d.Steel,4,!1)}this.md.Tube_1([n.$c(),this.P(this.Z(i===0?.8:.16),-1.5707964)],.014,.014,C.$z().$k0(this.sp.c1,.3,.85,0),8,!0)}this.md.Tube_1([this.P(this.Z(.12),1.5707964),s.op_Addition(this.P(this.Z(.12),1.5707964),new s(0,this.hh*.5,0))],.01,.01,d.Steel,8,!0),this.md.Sphere_0(z.$z().$k0(s.op_Addition(this.P(this.Z(.12),1.5707964),new s(0,this.hh*.55,.01)),d.Q0,new s(.05,.025,.1)),d.Black,12),this.Part("tbar");break;case"tbar":{let i=this.P(this.Z(.93),1.5707964),n=t*(this.shp==="board"?2:.9);this.md.Tube_1([i.$c(),s.op_Addition(i,new s(0,n,-n*.18))],.012,.012,d.Steel,9,!0);let h=s.op_Addition(i,new s(0,n,-n*.18));this.md.Tube_1([s.op_Subtraction(h,s.op_Multiply(s.right,.085)),s.op_Addition(h,s.op_Multiply(s.right,.085))],.01,.01,d.Black,9,!0);break}case"windshield":break;case"telehandle":{let i=this.Top(.5);for(let n=-1;n<=1;n+=2)this.md.Tube_1([s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.op_Multiply(s.forward,n),o),.14)),s.op_Addition(i,new s(0,this.hh*.85,n*o*.14))],.01,.01,d.Steel,8,!0);this.md.Tube_1([s.op_Addition(i,new s(0,this.hh*.85,-o*.17)),s.op_Addition(i,new s(0,this.hh*.85,o*.17))],.02,.02,d.Black,10,!0);break}case"blade":{let i=.24+o*.1;if(this.shp==="knife")break;let n=this.Top(.55);this.md.Extrude(z.$z().$k1(s.op_Addition(n,new s(0,t*.55,0)),M.Euler(0,90,0),t),d.Steel,.05,[new c(-1.7,-.6),new c(1.6,-.6),new c(1.1,.6),new c(.4,.75),new c(-.9,.55)]);break}case"razor":{let i=this.HammerEnd(0);i.x=0;let n=this.hw*1.3+.07;for(let h=0;h<4;h++)this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,.018,.03-h*.015)),M.Euler(-24,0,0),new s(n*1.9,.003,.011)),d.Steel,.2);break}case"scissors":{let i=new s(0,this.mouthY,this.zTip-.03);for(let n=-1;n<=1;n+=2)this.md.Torus(z.$z().$k1(new s(n*this.hw*.55,0,this.zTail+.015),d.Q0,this.hw*.55),C.$z().$k0(this.sp.c1,0,.7,0),.75,.2,26,9);break}case"sawblade":{for(let i=0;i<17;i++){let n=.03+i*.057;for(let h=0;h<2;h++){let r=this.flat?h*3.1415927:(h===0?1:-1)*3.1415927/2,l=this.P(this.Z(n),r),p=this.flat?new s(h===0?1:-1,0,0):new s(0,h===0?1:-1,0);this.md.Cone(z.$z().$k0(s.op_Subtraction(l,s.op_Multiply(p,.004)),M.FromToRotation(s.up,s.op_Addition(p,s.op_Multiply(s.back,.3))),new s(o*.055,a*.28,this.hh*.5)),d.Steel,4)}}break}case"hammerhead":{let i=this.HammerEnd(0);i.x=0;let n=this.hw*1.5+.07;this.md.Cyl(z.$z().$k0(s.op_Addition(i,new s(n*.72,0,0)),M.Euler(0,0,90),new s(.085,n*.55,.085)),d.H(5922920,1,.7,0),18,.1),this.md.Box(z.$z().$k0(s.op_Addition(i,new s(-n*.72,0,0)),M.Euler(0,0,14),new s(n*.6,.03,.062)),d.H(5922920,1,.7,0),.25);break}case"screwtip":case"drillbit":{let i=new s(0,this.mouthY+this.su*(this.zTip-this.zMouth)+.004,this.zTip-.02),n=.24,h=.017;this.md.Tube_1([i.$c(),s.op_Addition(i,s.op_Multiply(s.forward,n))],h*.8,h*.5,d.Steel,10,!0),this.md.Tube_1(D.Curve(60,(r=>s.op_Addition(i,new s(Math.cos(r*40)*h*(1-r*.45),Math.sin(r*40)*h*(1-r*.45),n*r)))),.0055,.003,d.Steel,5,!0);break}case"wrench":{let i=new s(0,this.CenterY(this.zTail),this.zTail-.01);this.md.Tube_1(D.Curve(18,n=>{let h=b.Lerp(50,310,n)*.017453292;return s.op_Addition(i,new s(Math.sin(h)*a*.75,0,-a*.7+Math.cos(h)*-a*.75))}),a*.22,a*.22,d.Steel,10,!0);break}case"opener":{let i=new s(0,this.CenterY(this.zTail),this.zTail);this.md.Torus(z.$z().$k1(s.op_Addition(i,new s(0,0,-a*.5)),d.Q0,a),d.Steel,.55,.16,26,9);break}case"pencil":{let i=new s(0,this.mouthY+this.HalfH(this.zMouth)*.5,this.zTip-.02);this.md.Lathe_1(z.$z().$k1(i,M.Euler(90,0,0),1),(n=>n<2?d.H(15253648,0,.3,0):d.H(2631728,.3,.6,0)),12,[.03,0,.022,.06,.009,.13,.0012,.175]),this.md.Cyl(z.$z().$k0(new s(0,this.CenterY(this.zProd),this.Z(.02)),M.Euler(90,0,0),new s(this.hh*1.95,.035,this.hh*1.95)),d.H(15764120,0,.3,0),16,.2);break}case"pentip":case"markertip":{let i=new s(0,this.mouthY+this.HalfH(this.zMouth)*.45,this.zTip-.03),n=e==="markertip";this.md.Lathe_1(z.$z().$k1(i,M.Euler(90,0,0),1),(h=>(h<1?C.$z().$k0(this.sp.c1,0,.7,0):(h<2?d.Steel.$c():d.Glow(C.$z().$k0(n?this.sp.c1.$c():this.sp.c3.$c(),0,.55,0),n?.25:0)).$c()).$c()),12,[.03,0,.016,.07,n?.012:.006,.1,n?.01:.0025,.145,0,n?.155:.15]);break}case"clip":{let i=this.Top(.02),n=this.Top(.36);this.md.Box(z.$z().$k0(s.op_Addition(s.op_Multiply(s.op_Addition(i,n),.5),s.op_Multiply(s.op_Multiply(s.up,this.hh),.22)),d.Q0,new s(this.hw*.5,this.hh*.1,o*.34)),d.Steel,.3),this.md.Box(z.$z().$k0(s.op_Addition(s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,this.hh),.1)),s.op_Multiply(s.forward,.01)),d.Q0,new s(this.hw*.5,this.hh*.3,.016)),d.Steel,.3);break}case"lipstick":{let i=new s(0,this.mouthY+this.HalfH(this.zMouth)*.6,this.zTip-.05);this.md.Lathe_1(z.$z().$k1(i,M.Euler(90,0,0),1),(n=>(n<1?d.Gold.$c():C.$z().$k0(this.sp.c2,0,.75,0)).$c()),18,[this.hh*.55,0,this.hh*.55,.05,this.hh*.42,.05,this.hh*.42,.15,this.hh*.3,.19,0,.205]);break}case"atomizer":{let i=this.Top(.12);this.md.Cyl(z.$z().$k0(s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,this.hh),.1)),d.Q0,new s(this.hw*.5,this.hh*.3,this.hw*.5)),d.Gold,16,.08);break}case"pastewave":{let i=this.Top(.96);this.md.Tube_0(D.Curve(24,(n=>s.op_Addition(i,new s(Math.sin(n*14)*this.hw*.16,this.hh*.16,-o*.62*n)))),(n=>this.hh*.24*(1-.5*n)),(n=>(b.Repeat(n*6,1)<.5?d.H(4247784,0,.9,0):d.White.$c()).$c()),10,!0);break}case"paperflap":case"sheet":{let i=this.P(this.Z(.12),-1.5707964),h=(e==="paperflap"?d.White.$c():this.shp==="ring"?C.$z().$k0(this.sp.c1,0,.95,0):C.$z().$k0(this.sp.c1,this.sp.product.includes("호일")?1:0,.8,0)).$c(),r=this.md.v.length;this.md.Grid(18,12,((l,p)=>new s(Math.sin(p*5+l*2)*.02*p,i.y-this.hh*.95*p+.01,this.Z(.08)+o*.84*l-p*p*.06)),((l,p)=>h.$c()),null,null,!1,null),this.Flap(r,i,this.hh*3,.8);break}case"lidflap":{let i=this.Top(.5);this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,this.hh*.1,0)),d.Q0,new s(this.hw*1.15,this.hh*.18,o*.5)),C.$z().$k0(this.sp.c3,0,.8,0),.3);break}case"earloop":for(let i=-1;i<=1;i+=2){let n=i;this.md.Tube_1(D.Curve(20,(h=>new s(n*(this.hw*.9+.11*Math.sin(h*3.1415927)),0,this.Z(.12+.76*h)))),.006,.006,d.White,6,!0)}break;case"bandage":{let i=this.Top(.55);for(let n=0;n<2;n++)this.md.Grid(12,6,(h,r)=>{let l=b.Lerp(40,140,h)*.017453292,p=this.Z(.55+(r-.5)*.14+(n===0?1:-1)*(h-.5)*.3);return s.op_Addition(this.P(p,l),s.op_Multiply(this.N(p,l),.006))},((h,r)=>(Math.abs(h-.5)<.17?d.White.$c():d.H(15777936,0,.4,0)).$c()),null,null,!1,null);break}case"fingers":for(let i=0;i<5;i++){let n=.16+i*.16,h=this.Top(n),r=t*(i===4?.75:1.15-.12*Math.abs(i-2));this.md.Tube_0(D.Curve(8,(l=>s.op_Addition(h,new s(0,r*l-.012,-r*.28*l)))),(l=>o*.052*(1-.25*l)),(l=>C.$z().$k0(this.sp.c1,0,.7,0)),10,!0)}break;case"broom":for(let i=0;i<36;i++){let n=(i/35-.5)*1.5,h=new s(0,this.CenterY(this.zTail),this.zTail+.03),r=this.md.v.length;this.md.Tube_1(D.Curve(5,(l=>s.op_Addition(h,new s((d.Rnd(i,61)-.5)*.05*l,Math.sin(n)*.16*l,-Math.cos(n)*.17*l)))),.0055,.003,C.$z().$k0(x.Lerp(this.sp.c1.$c(),this.sp.c2.$c(),d.Rnd(i,62)),0,.4,0),4,!0),this.Flap(r,h,.2,.8)}break;case"umbhandle":{let i=new s(0,this.CenterY(this.zTail),this.zTail+.02);this.md.Tube_1(D.Curve(20,(n=>n<.55?s.op_Addition(i,new s(0,0,-.13*n/.55)):s.op_Addition(i,new s(0,-.032+.032*Math.cos((n-.55)/.45*3.1415927),-.13-.032*Math.sin((n-.55)/.45*3.1415927))))),.01,.012,d.Wood,9,!0);break}case"tassels":for(let i=0;i<4;i++){let n=this.P(this.Z(i<2?.02:.97),(i%2===0?1:-1)*3.1415927/2),h=i%2===0?1:-1;this.md.Lathe_0(z.$z().$k1(n,M.op_Multiply(M.Euler(i<2?-140:140,0,0),M.Euler(h>0?180:0,0,0)),t*.35),C.$z().$k0(this.sp.c3,0,.3,0),9,[0,-.1,.26,.1,.16,.26,.4,.9,0,.85])}break;case"fringe":for(let i=0;i<24;i++){let n=i/23*2-1,h=this.flat?new s(n*this.hw*.95,this.CenterY(this.Z(0)),this.Z(.01)):new s(0,n*this.hh*.95,this.Z(.01));this.md.Tube_1([h.$c(),s.op_Addition(h,new s(0,0,-.055))],.0045,.0025,C.$z().$k0(this.sp.c2,0,.3,0),4,!0)}break;case"hanger":{let i=this.Top(.5);this.md.Tube_1(D.Curve(20,(n=>s.op_Addition(i,new s(0,t*.3*Math.min(1,n*3)+t*.7*Math.max(0,Math.sin((n-.2)*3.6)),t*.5*Math.sin(n*5)*n)))),.01,.008,d.Steel,8,!0);break}case"bells":{for(let i=-1;i<=1;i+=2){let n=this.P(this.Z(.5+i*.2),1.5707964);this.md.Lathe_0(z.$z().$k1(s.op_Addition(n,s.op_Multiply(s.op_Multiply(s.up,t),.06)),M.Euler(i*24,0,0),t*.42),d.Gold,18,[.72,0,.7,.2,.5,.52,.2,.66,0,.7])}break}case"sprout":{let i=this.Top(.55);this.md.Tube_1(D.Curve(7,(n=>s.op_Addition(i,new s(0,t*.75*n,0)))),.012,.008,d.H(4889144,0,.55,0),7,!0);for(let n=-1;n<=1;n+=2)this.Item("leaf",z.$z().$k1(s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,t),.72)),M.op_Multiply(M.Euler(0,n*90,0),M.Euler(48,0,0)),t*.62),0);for(let n=0;n<6;n++)this.Item("leaf",z.$z().$k1(this.Top(.15+n*.14),M.Euler(20*(n%2===0?1:-1),n*70,0),t*.42),n);break}case"shackle":{let i=this.Top(.28),n=this.Top(.72);this.md.Tube_0(D.Curve(20,(h=>new s(0,i.y+this.hh*1.1*Math.pow(Math.max(0,Math.sin(h*3.1415927)),.35)-.01,b.Lerp(i.z,n.z,.5-.5*Math.cos(h*3.1415927))))),(h=>t*.15),(h=>d.Steel.$c()),12,!0);break}case"cushions":for(let i=0;i<3;i++)this.md.Box(z.$z().$k0(new s(0,this.CenterY(this.Z(.5))+this.hh*.92,this.Z(.18+i*.32)),M.Euler(-14,0,0),new s(this.hw*1.7,this.hh*.75,o*.24)),C.$z().$k0(i===1?this.sp.c2.$c():this.sp.c1.$c(),0,.2,0),.5);break;case"laces":for(let i=0;i<5;i++){let n=.46+i*.085;this.md.Tube_1(D.Curve(9,h=>{let r=b.Lerp(48,132,h)*.017453292,l=this.Z(n+(h-.5)*.05);return s.op_Addition(this.P(l,r),s.op_Multiply(this.N(l,r),.006))}),.0065,.0065,this.sp.c1.r>.6?C.$z().$k0(this.sp.c2,0,.55,0):d.White.$c(),6,!0)}{let i=this.Top(.46);for(let n=-1;n<=1;n+=2)this.md.Torus(z.$z().$k0(s.op_Addition(i,new s(n*.028,.016,0)),M.Euler(0,0,n*30),new s(.028,.01,.016)),this.sp.c1.r>.6?C.$z().$k0(this.sp.c2,0,.55,0):d.White.$c(),.8,.22,14,6)}break;case"sandalstrap":for(let i=0;i<2;i++)this.md.Grid(16,5,(n,h)=>{let r=b.Lerp(0,180,n)*.017453292,l=this.Z(.62-i*.22+(h-.5)*.13);return new s(Math.cos(r)*this.hw*1.03,this.CenterY(l)+this.hh*(.4+1.9*Math.sin(r)),l)},((n,h)=>C.$z().$k0(this.sp.c1,0,.5,0)),null,null,!1,null);break;case"sleeves":for(let i=-1;i<=1;i+=2){let n=i;this.md.Grid(12,10,(h,r)=>{let l=h*6.2832,p=b.Lerp(1,1.15,r);return new s(n*(this.hw*.85+.11*r),Math.sin(l)*this.hh*1*p,this.Z(.8)-r*.05+Math.cos(l)*o*.13*p)},((h,r)=>C.$z().$k0(r>.85?this.sp.c2.$c():this.sp.c1.$c(),0,.15,0)),null,null,!1,null)}break;case"pantlegs":for(let i=-1;i<=1;i+=2){let n=new s(i*this.hw*.5,0,this.Z(.05)),h=this.md.v.length,r=i;this.md.Tube_0(D.Curve(12,(l=>s.op_Addition(n,new s(r*this.hw*.18*l,0,-.24*l)))),(l=>this.hw*(.42-.06*l)),(l=>C.$z().$k0(l>.92?this.sp.c2.$c():this.sp.c1.$c(),0,.2,0)),12,!0),this.Flap(h,n,.3,.7)}break;case"buttons2":for(let i=0;i<3;i++)this.Face(.9-i*.08,0,(n=>this.md.Cyl(z.$z().$k0(n.p,n.r,new s(.018,.008,.018)),d.Gold,12,.08)),!0);break;case"zipper":{this.md.Tube_1(D.Curve(30,n=>{let h=this.Z(.04+.92*n);return s.op_Addition(this.P(h,1.5707964),s.op_Multiply(s.up,.003))}),.0075,.0075,d.Gold,6,!0);for(let n=0;n<24;n++)this.md.Box(z.$z().$k0(s.op_Addition(this.Top(.05+n*.038),s.op_Multiply(s.up,.007)),d.Q0,new s(.022,.006,o*.018)),d.Gold,.12);let i=this.Top(.86);this.md.Box(z.$z().$k0(s.op_Addition(i,new s(0,.022,.01)),M.Euler(-50,0,0),new s(.016,.006,.045)),d.Steel,.3);break}case"visor":{let i=this.zHead+(this.zTip-this.zHead)*.05,n=new s(0,this.CenterY(this.Z(1))+this.HalfH(this.Z(1))*.92,i),h=this.HalfW(this.Z(.95))*1.12,r=(this.zTip-this.zHead)*.95;this.md.Grid(20,8,(l,p)=>{let f=b.Lerp(-90,90,l)*.017453292;return s.op_Addition(n,new s(Math.sin(f)*h*b.Lerp(.9,1,p),.01+t*.06*p-t*.28*Math.pow(Math.abs(Math.sin(f)),2),Math.cos(f)*r*p))},((l,p)=>C.$z().$k0(this.sp.c2,0,.4,0)),null,null,!1,null);break}case"glasses":{let i=this.eyeR*1.5;for(let n=-1;n<=1;n+=2){let h=this.eyePos.$c();h.x*=n;let r=this.N(this.eyePos.z,n>0?1.012291:2.1293018),l=M.FromToRotation(s.up,s.op_Addition(r,s.op_Multiply(s.forward,.4)).normalized);this.md.Torus(z.$z().$k1(s.op_Addition(h,s.op_Multiply(s.op_Multiply(r,this.eyeR),.75)),l,i),d.Black,1,.15,24,8)}this.md.Tube_1([new s(-this.eyePos.x*.6,this.eyePos.y+this.eyeR*.9,this.eyePos.z+i*.5),new s(this.eyePos.x*.6,this.eyePos.y+this.eyeR*.9,this.eyePos.z+i*.5)],.007,.007,d.Black,7,!0);break}case"strap":for(let i=-1;i<=1;i+=2){let n=i;this.md.Tube_1(D.Curve(18,(h=>new s(n*this.hw*.55,this.CenterY(this.Z(.5))+this.HalfH(this.Z(.5))*.9+t*.75*Math.sin(h*3.1415927)*(this.shp==="bagpack"?.8:.6),this.Z(.16+.7*h)))),.0125,.0125,C.$z().$k0(this.sp.c3,0,.35,0),8,!0)}break;case"strapband":this.Face(.5,0,i=>{},!0),this.md.Grid(30,4,(i,n)=>{let h=i*6.2832,r=this.Z(.72+(n-.5)*.1);return s.op_Addition(this.P(r,h),s.op_Multiply(this.N(r,h),.006))},((i,n)=>C.$z().$k0(this.sp.c3,.1,.5,0)),null,null,!1,null);break;case"clasp":this.Face(.5,.55,(i=>this.md.Box(z.$z().$k0(i.p,i.r,s.op_MultiplyL(a,new s(.3,.14,.26))),d.Gold,.3)),!0);break;case"buckle":{let i=this.Z(.97),n=new s(0,this.CenterY(i)+this.HalfH(i)*1.2,i);for(let h=0;h<2;h++)this.md.Tube_1([s.op_Addition(n,new s(-this.hw*1.1,0,(h-.5)*this.hw*1.5)),s.op_Addition(n,new s(this.hw*1.1,0,(h-.5)*this.hw*1.5))],.011,.011,d.Gold,8,!0),this.md.Tube_1([s.op_Addition(n,new s((h*2-1)*this.hw*1.1,0,-.5*this.hw*1.5)),s.op_Addition(n,new s((h*2-1)*this.hw*1.1,0,.5*this.hw*1.5))],.011,.011,d.Gold,8,!0);break}case"pocket":this.Face(.42,-.38,(i=>this.md.Box(z.$z().$k0(i.p,i.r,new s(a*.85,a*.16,o*.46)),C.$z().$k0(x.Lerp(this.sp.c1.$c(),this.sp.c2.$c(),.3),0,.3,0),.3)),!0);break;case"studs":for(let i=0;i<8;i++)for(let n=-1;n<=1;n+=2)this.md.Cyl(z.$z().$k0(s.op_Addition(this.Top(.08+i*.12),new s(n*this.hw*.48,o*.022,0)),d.Q0,new s(o*.075,o*.055,o*.075)),C.$z().$k0(this.sp.c1,0,.85,0),16,.12);break;case"hexspots":case"seams":case"stitches":break;case"feathers":for(let i=0;i<16;i++){let n=i*3.1415927/8;this.md.Grid(4,8,(h,r)=>{let l=this.hh*(1+.3*r),p=this.Z(.34)-o*.34*r,f=n+(h-.5)*.34;return new s(Math.cos(f)*l*.75*this.hw/this.hh,Math.sin(f)*l*.75,p)},((h,r)=>d.White.$c()),null,null,!1,null)}break;case"strings":if(this.shp==="racket")break;for(let i=0;i<6;i++){let n=(i-2.5)*this.hw*.09;this.md.Tube_1(D.Curve(12,h=>{let r=b.Lerp(this.Z(.03),this.Z(.9),h);return new s(n,this.CenterY(r)+this.HalfH(r)+.014,r)}),.0022,.0022,d.Steel,5,!0)}this.md.Torus(z.$z().$k1(new s(0,this.CenterY(this.Z(.72))+this.HalfH(this.Z(.72))+.001,this.Z(.7)),d.Q0,this.hw*.34),C.$z().$k0(this.sp.c3,0,.55,0),.95,.08,28,6),this.md.Box(z.$z().$k0(new s(0,this.HalfH(this.Z(.88))+.006,this.Z(.88)),d.Q0,new s(this.hw*.8,.014,.02)),d.Black,.2);break;case"fluteholes":for(let i=0;i<7;i++)this.md.Cyl(z.$z().$k0(this.Top(.18+i*.1),d.Q0,new s(.026,.008,.026)),d.H(2759184,0,.55,0),12,.08);break;case"plates":for(let i=0;i<2;i++)for(let n=0;n<2;n++)this.md.Cyl(z.$z().$k0(new s(0,0,this.Z(i===0?.1+n*.09:.8+n*.09)),M.Euler(90,0,0),new s(this.hw*(2.45-n*.3),o*.06,this.hh*(2.45-n*.3))),d.H(3817030,.6,.6,0),30,.1);break;case"ropes":for(let i=0;i<4;i++){let n=i%2===0?1:-1,h=this.P(this.Z(i<2?.7:.3),n>0?.9:2.24);this.md.Tube_1([h.$c(),s.op_Addition(h,new s(n*.12,-this.hh*.8,0))],.004,.004,d.White,5,!0)}break;case"fishhook":{let i=new s(0,this.mouthY+this.HalfH(this.zMouth),this.zTip-.02);this.md.Tube_1(D.Curve(22,(n=>n<.4?s.op_Addition(i,new s(0,0,.16*n/.4)):s.op_Addition(i,new s(0,-.045+.045*Math.cos((n-.4)/.6*4.2),.16+.045*Math.sin((n-.4)/.6*4.2))))),.0075,.004,d.Steel,8,!0);break}case"rungs":for(let i=0;i<9;i++)this.Face(.08+i*.105,0,(n=>this.md.Tube_1([s.op_Subtraction(n.p,s.op_Multiply(M.op_MultiplyV(n.r,s.right),a)),s.op_Addition(n.p,s.op_Multiply(M.op_MultiplyV(n.r,s.right),a))],.012,.012,d.Steel,8,!0)),!0);break;case"treads":{this.md.Torus(z.$z().$k1(new s(0,0,this.Z(.5)),M.Euler(0,0,90),this.hh*.58),d.Steel,.85,.07,30,7);break}case"waterjet":{let i=s.op_Addition(this.tipPos,new s(0,0,-.01));this.md.Tube_1(D.Curve(16,(n=>s.op_Addition(i,new s(0,.12*n-.16*n*n,.24*n)))),.012,.005,d.H(10545407,0,1,.4),9,!0);for(let n=0;n<4;n++)this.md.Sphere_0(z.$z().$k1(s.op_Addition(i,new s((d.Rnd(n,71)-.5)*.04,-.03+.02*n,.24+n*.025)),d.Q0,.018),d.H(10545407,0,1,.4),8);break}case"ringwand":{let i=this.Top(.4);this.md.Tube_1([i.$c(),s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,t),.7))],.009,.009,C.$z().$k0(this.sp.c1,0,.55,0),8,!0),this.md.Torus(z.$z().$k1(s.op_Addition(i,s.op_Multiply(s.op_Multiply(s.up,t),1)),M.Euler(0,0,90),t*.32),C.$z().$k0(this.sp.c1,0,.55,0),1,.14,22,7);break}case"hangstring":{let i=this.Top(.5);this.md.Tube_1(D.Curve(18,(n=>s.op_Addition(i,new s(0,t*.7*Math.sin(n*3.1415927),t*.25*Math.sin(n*6.28))))),.005,.005,d.White,6,!0);break}case"roots":for(let i=0;i<9;i++){let n=this.P(this.Z(.1+.8*d.Rnd(i,81)),(d.Rnd(i,82)>.5?1:-1)*3.1415927/2),h=b.Sign(n.y-this.CenterY(n.z)),r=i;this.md.Tube_1(D.Curve(12,(l=>s.op_Addition(n,new s(.03*Math.sin(l*6+r),h*t*.8*l,-t*.9*l*l)))),t*.07,t*.012,d.H(14198888,0,.35,0),7,!0)}break;case"spiral":{let i=this.Top(.4);this.md.Tube_0(D.Curve(60,n=>{let h=n*19,r=t*.55*(1-n);return s.op_Addition(i,new s(Math.cos(h)*r*.8,t*1*n,Math.sin(h)*r))}),(n=>t*.17*(1-n*.85)),(n=>C.Lerp(d.H(15251576,0,.8,0),d.H(9064488,0,.8,0),.5+.5*Math.sin(n*60))),9,!0);break}case"shell":this.Face(.72,.3,(i=>this.md.Grid(16,8,(n,h)=>{let r=b.Lerp(-70,70,n)*.017453292;return s.op_Addition(i.p,M.op_MultiplyV(i.r,s.op_Multiply(s.op_Multiply(new s(Math.sin(r)*h,.16*Math.sin(h*3.1)+.02*Math.cos(n*50)*h,-Math.cos(r)*h+.4),a),.7)))},((n,h)=>C.Lerp(d.H(15259848,.2,.9,0),d.H(9074832,.2,.9,0),h)),null,null,!1,null)),!0);break;case"ring":this.Face(.45,0,(i=>this.md.Torus(z.$z().$k1(s.op_Addition(i.p,M.op_MultiplyV(i.r,new s(0,a*.12,0))),M.op_Multiply(i.r,M.Euler(35,0,0)),a*.34),d.Gold,1,.16,24,8)),!0);break;case"wingsoft":for(let i=-1;i<=1;i+=2){let n=i;this.md.Grid(12,8,((h,r)=>new s(n*(this.hw*.8+.12*Math.sin(r*1.57)),-.02+.03*r,this.Z(.35+.3*h)+.02*Math.sin(h*3.14)*r)),((h,r)=>d.White.$c()),null,null,!1,null)}break;case"cdhole":this.Face(.5,0,i=>{this.md.Cyl(z.$z().$k0(i.p,i.r,s.op_MultiplyL(a,new s(.3,.02,.3))),d.Black,20,.08),this.md.Torus(z.$z().$k1(i.p,i.r,a*.2),d.H(15791352,.6,.95,0),.95,.08,26,6)},!0);break;case"stapler":this.md.Box(z.$z().$k0(new s(0,this.CenterY(this.Z(.5))+this.hh*1.5,this.Z(.48)),M.Euler(-7,0,0),new s(this.hw*1.7,this.hh*.8,o*.92)),d.Steel,.3);break;case"roller":this.Face(.5,0,i=>{this.md.Torus(z.$z().$k1(i.p,i.r,a*.5),d.White,.8,.14,24,7),this.md.Cyl(z.$z().$k0(i.p,i.r,s.op_MultiplyL(a,new s(.3,.12,.3))),C.$z().$k0(this.sp.c3,0,.55,0),14,.08)},!0);break;case"glitchcube":for(let i=0;i<26;i++){let n=d.Rnd(i,101),h=d.Rnd(i,102)*3.1415927*2,r=b.Lerp(this.zTail-.06,this.Z(.55),n*n),l=this.P(Math.max(this.zTail,r),h);l.z=r;let p=this.N(b.Clamp(r,this.zTail+.01,this.zHead),h),f=b.Lerp(.05,.012,n)*(.4+d.Rnd(i,103));this.md.Box(z.$z().$k0(s.op_Addition(l,s.op_Multiply(p,f*.6+.05*d.Rnd(i,104)*(1-n))),M.identity,new s(f,f,f)),i%3===0?d.Black.$c():d.Glow(d.H(i%3===1?16722644:2290431,0,.55,0),1.3),.06)}break;case"erreyes":for(let i=0;i<3;i++){let n=.84-i*.25,h=(this.flat?40:50)*.017453292;for(let r=0;r<2;r++){let l=r===0?h:3.1415927-h;this.Eye(this.P(this.Z(n),l),s.op_Addition(this.N(this.Z(n),l),s.op_Multiply(s.forward,.25)).normalized,this.eyeR*(.62-i*.12))}}break;case"errhalo":for(let i=0;i<30;i++){let n=i*3.1415927*2/30,h=Math.max(this.hh,this.hw)*1.55+.035;if(d.Rnd(i,111)<.22)continue;let r=new s(Math.cos(n)*h,this.CenterY(this.Z(.5))+Math.sin(n)*h,this.Z(.42)+.02*Math.sin(n*3));this.md.Box(z.$z().$k0(r,M.Euler(0,0,n*57.295776),new s(.02+.03*d.Rnd(i,112),h*.13*(.35+d.Rnd(i,113)),.03)),i%2===0?d.Glow(C.$z().$k0(this.sp.c3,0,.55,0),1.8):d.Glow(d.White,.5),.1)}break;case"barcodefin":for(let i=0;i<22;i++){let n=.06+i*.042;if(d.Rnd(i,91)<.25)continue;let h=t*(1.2+.9*d.Rnd(i,92));this.md.Box(z.$z().$k0(s.op_Addition(this.Top(n),s.op_Multiply(s.op_Multiply(s.up,h),.42)),M.Euler(-16,0,0),new s(.012,h,o*(.01+.02*d.Rnd(i,93)))),i%3===0?d.Glow(d.H(3207423,0,.55,0),1.6):d.Black.$c(),.15)}break}}DripMat(){return this.sp.category==="완구·취미"?C.$z().$k0(this.sp.c1,0,.97,.15):this.sp.name.includes("꿀")?d.H(15769616,.05,.97,.12):this.sp.name.includes("케첩")||this.sp.name.includes("핫도그")?d.H(14162452,0,.95,0):this.sp.name.includes("페인트")?C.$z().$k0(this.sp.c2,0,.92,0):this.sp.name.includes("푸딩")?d.H(9061396,0,.95,0):d.H(4858386,0,.9,0)}Flame(e,t){this.md.Lathe_0(z.$z().$k1(e,M.Euler(-12,0,0),t),d.Glow(d.H(16738836,0,.55,0),1.5),10,[0,-.05,.26,.12,.32,.3,.2,.62,.06,.92,0,1.05]),this.md.Lathe_0(z.$z().$k1(s.op_Addition(e,new s(0,t*.02,t*.06)),M.Euler(-12,0,0),t*.72),d.Glow(d.H(16769098,0,.55,0),2.2),9,[0,0,.24,.16,.28,.32,.12,.66,0,.95])}Lens(e,t){e=e.$c(),this.md.Lathe_1(z.$z().$k1(e.p,e.r,t),(a=>(a<3?d.Black.$c():(a<4?d.Steel.$c():d.H(1321034,.3,1,.06)).$c()).$c()),26,[1,-.1,1,.42,.92,.5,.86,.5,.74,.4,.5,.5,.22,.56,0,.58]),this.md.Sphere_0(z.$z().$k0(s.op_Addition(e.p,M.op_MultiplyV(e.r,new s(t*.28,t*.56,t*.28))),e.r,s.op_MultiplyL(t,new s(.24,.06,.24))),d.Glow(d.White,.7),8)}Glower(){let e=d.Glow(d.H(16767072,0,.95,0),1.7);for(let t=0;t<3;t++)this.md.Torus(z.$z().$k0(new s(0,this.CenterY(this.Z(.5)),this.Z(.3+t*.24)),M.Euler(90,0,0),new s(this.HalfW(this.Z(.3+t*.24)),1,this.HalfH(this.Z(.3+t*.24)))),e,1,.012,34,5)}}class B0{constructor(e,t,a,o,i,n,h,r,l,p){this.z=e,this.h=t,this.w=a,this.n=o,this.cy=i,this.zone=n,this.mh=h,this.mw=r,this.mn=l,this.mc=p}static $z(){return new B0(0,0,0,0,0,0,0,0,0,0)}$c(){return new B0(this.z,this.h,this.w,this.n,this.cy,this.zone,this.mh,this.mw,this.mn,this.mc)}}class D{constructor(){this.v=[],this.n=[],this.c=[],this.uv0=[],this.uv1=[],this.uv2=[],this.t=[],this.jaw=0,this.flap=0}ToMesh(e){let t=F(new K0,a=>{a.name=e,a.indexFormat=this.v.length>65e3?1:0});return t.SetVertices(this.v),t.SetNormals(this.n),t.SetColors(this.c),t.SetUVs(0,this.uv0),t.SetUVs(1,this.uv1),t.SetUVs(2,this.uv2),t.SetTriangles(this.t,0),t.bounds=new Q0(s.zero,new s(3,3,3)),t}Add_0(e,t,a,o,i){return this.v.push(e.$c()),this.n.push(t.$c()),this.c.push(a.c.$c()),this.uv0.push(new j(o.x,o.y,o.z,a.emis)),this.uv1.push(new j(a.metal,a.smooth,this.flap,this.jaw)),this.uv2.push(i.$c()),this.v.length-1}Add_1(e,t,a){return this.Add_0(e,t,a,s.zero,new j(0,0,0,1))}static Unit(e){let t=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z);return t>1e-15?s.op_Multiply(e,1/t):s.up}Grid(e,t,a,o,i,n,h,r){let l=this.v.length,p=this.flap;for(let f=0;f<=t;f++)for(let v=0;v<=e;v++){let w=v/e,g=f/t,m=a(w,g),k=.004,B=Math.max(0,w-.004),S=Math.min(1,w+.004),R=Math.max(0,g-.004),L=Math.min(1,g+.004),H=s.op_Subtraction(a(S,g),a(B,g)),W=s.op_Subtraction(a(w,L),a(w,R)),$=s.Cross(W.$c(),H.$c());if($.sqrMagnitude<1e-16){let Z=g<.5?g+.03:g-.03,t0=w<.5?w+.03:w-.03;H=s.op_Subtraction(a(Math.min(1,t0+.004),Z),a(Math.max(0,t0-.004),Z)),W=s.op_Subtraction(a(t0,Math.min(1,Z+.004)),a(t0,Math.max(0,Z-.004))),$=s.Cross(W.$c(),H.$c())}$=s.op_Multiply(D.Unit($),h?-1:1),r!=null&&(this.flap=r(w,g)),this.Add_0(m,$,o(w,g),i==null?s.zero:i(w,g),n==null?new j(0,0,0,1):n(w,g))}this.flap=p;for(let f=0;f<t;f++)for(let v=0;v<e;v++){let w=l+Math.imul(f,e+1)+v,g=w+e+1;h?(this.t.push(w),this.t.push(w+1),this.t.push(g),this.t.push(w+1),this.t.push(g+1),this.t.push(g)):(this.t.push(w),this.t.push(g),this.t.push(w+1),this.t.push(w+1),this.t.push(g),this.t.push(g+1))}}Lathe_0(e,t,a,o){e=e.$c(),t=t.$c(),this.Lathe_1(e,(i=>t.$c()),a,o)}Lathe_1(e,t,a,o){let i=o.length/2|0;for(let n=0;n<i-1;n++){let h=new c(o[n*2],o[n*2+1]),r=new c(o[n*2+2],o[n*2+3]),l=D.SegN(h,r),p=l.$c(),f=l.$c();if(c.op_Equality(l,c.zero))continue;if(n>0){let g=D.SegN(new c(o[n*2-2],o[n*2-1]),h);c.Dot(g.$c(),l.$c())>.7&&(p=c.op_Addition(g,l).normalized)}if(n<i-2){let g=D.SegN(r,new c(o[n*2+4],o[n*2+5]));c.Dot(g.$c(),l.$c())>.7&&(f=c.op_Addition(g,l).normalized)}let v=t(n),w=this.v.length;for(let g=0;g<=a;g++){let m=g*3.1415927*2/a,k=Math.cos(m),B=Math.sin(m);this.Add_1(e.Pt(new s(h.x*k,h.y,h.x*B)),e.Nm(new s(p.x*k,p.y,p.x*B)),v),this.Add_1(e.Pt(new s(r.x*k,r.y,r.x*B)),e.Nm(new s(f.x*k,f.y,f.x*B)),v)}for(let g=0;g<a;g++){let m=w+g*2;this.t.push(m),this.t.push(m+1),this.t.push(m+2),this.t.push(m+2),this.t.push(m+1),this.t.push(m+3)}}}static SegN(e,t){let a=c.op_Subtraction(t,e);return a.sqrMagnitude<1e-12?c.zero:c.op_Multiply(new c(a.y,-a.x),1/Math.sqrt(a.x*a.x+a.y*a.y))}Cyl(e,t,a,o){this.Lathe_0(e,t,a,[0,-.5,.5-o,-.5,.5,-.5+o,.5,.5-o,.5-o,.5,0,.5])}Cone(e,t,a){this.Lathe_0(e,t,a,[0,0,.5,0,.02,1,0,1])}Sphere_0(e,t,a){e=e.$c(),t=t.$c(),this.Sphere_1(e,(o=>t.$c()),a,(a/2|0)+1)}Sphere_1(e,t,a,o){e=e.$c();let i=new Array((o+1)*2).fill(0);for(let n=0;n<=o;n++){let h=-1.5707964+3.1415927*n/o;i[n*2]=Math.cos(h)*.5,i[n*2+1]=Math.sin(h)*.5}this.Lathe_1(e,(n=>t((n+.5)/o)),a,i)}Torus(e,t,a,o,i,n){e=e.$c(),t=t.$c(),this.Grid(i,n,(h,r)=>{let l=h*3.1415927*2,p=r*3.1415927*2;return e.Pt(new s((a+o*Math.cos(p))*Math.cos(l),o*Math.sin(p),(a+o*Math.cos(p))*Math.sin(l)))},((h,r)=>t.$c()),null,null,!1,null)}Box(e,t,a){let o=e.s.$c(),i=z.$z().$k1(e.p,e.r,1),n=a*Math.min(o.x,Math.min(o.y,o.z)),h=s.op_Multiply(o,.5),r=s.op_Subtraction(h,new s(n,n,n));for(let l=0;l<6;l++){let p=l/2|0,f=l%2===0?1:-1,v=(p+1)%3,w=(p+2)%3,g=this.v.length;for(let m=0;m<4;m++)for(let k=0;k<4;k++){let B=s.zero;B.$set(p,f*h.$get(p)),B.$set(v,k===0?-h.$get(v):k===1?-r.$get(v):k===2?r.$get(v):h.$get(v)),B.$set(w,m===0?-h.$get(w):m===1?-r.$get(w):m===2?r.$get(w):h.$get(w));let S=new s(b.Clamp(B.x,-r.x,r.x),b.Clamp(B.y,-r.y,r.y),b.Clamp(B.z,-r.z,r.z)),R=D.Unit(s.op_Subtraction(B,S));this.Add_1(i.Pt(s.op_Addition(S,s.op_Multiply(R,n))),M.op_MultiplyV(i.r,R),t)}for(let m=0;m<3;m++)for(let k=0;k<3;k++){let B=g+m*4+k,S=B+4;f>0?(this.t.push(B),this.t.push(B+1),this.t.push(S),this.t.push(B+1),this.t.push(S+1),this.t.push(S)):(this.t.push(B),this.t.push(S),this.t.push(B+1),this.t.push(B+1),this.t.push(S),this.t.push(S+1))}}}Tube_0(e,t,a,o,i){let n=e.length;if(n<2)return;let h=D.Unit(s.op_Subtraction(e[1],e[0])),r=Math.abs(h.y)>.9?s.right:s.up,l=s.Cross(r.$c(),h.$c()).normalized,p=this.v.length;for(let f=0;f<n;f++){let v=D.Unit(s.op_Subtraction(e[Math.min(n-1,f+1)],e[Math.max(0,f-1)]));l=s.op_Subtraction(l,s.op_Multiply(v,s.Dot(l.$c(),v.$c()))).normalized;let w=s.Cross(v.$c(),l.$c()),g=f/(n-1),m=t(g),k=a(g);for(let B=0;B<=o;B++){let S=B*3.1415927*2/o,R=s.op_Addition(s.op_Multiply(l,Math.cos(S)),s.op_Multiply(w,Math.sin(S)));this.Add_1(s.op_Addition(e[f],s.op_Multiply(R,m)),R,k)}}for(let f=0;f<n-1;f++)for(let v=0;v<o;v++){let w=p+Math.imul(f,o+1)+v,g=w+o+1;this.t.push(w),this.t.push(w+1),this.t.push(g),this.t.push(w+1),this.t.push(g+1),this.t.push(g)}if(i)for(let f=0;f<2;f++){let v=f===0?0:n-1,w=D.Unit(f===0?s.op_Subtraction(e[0],e[1]):s.op_Subtraction(e[n-1],e[n-2])),g=t(f);if(g<1e-4)continue;let m=this.Add_1(s.op_Addition(e[v],s.op_Multiply(s.op_Multiply(w,g),.5)),w,a(f)),k=p+Math.imul(v,o+1);for(let B=0;B<o;B++)f===0?(this.t.push(m),this.t.push(k+B+1),this.t.push(k+B)):(this.t.push(m),this.t.push(k+B),this.t.push(k+B+1))}}Tube_1(e,t,a,o,i,n){o=o.$c(),this.Tube_0(e,(h=>b.Lerp(t,a,h)),(h=>o.$c()),i,n)}static Curve(e,t){let a=h0(e,()=>new s);for(let o=0;o<e;o++)a[o]=t(o/(e-1));return a}BakeOcclusion(e,t){let a=this.v.length;if(a===0)return;let o=new Array(a).fill(0),i=new Array(a).fill(0),n=new Array(a).fill(0),h=new Array(a).fill(0),r=new Array(Math.imul(t,t)).fill(0),l=this.v[0].$c(),p=this.v[0].$c();for(let m=1;m<a;m++){let k=this.v[m].$c();l=new s(Math.min(l.x,k.x),Math.min(l.y,k.y),Math.min(l.z,k.z)),p=new s(Math.max(p.x,k.x),Math.max(p.y,k.y),Math.max(p.z,k.z))}let f=s.op_Multiply(s.op_Addition(l,p),.5),v=s.op_Subtraction(p,l).magnitude*.5+.01,w=(t-3)/(2*v),g=2.6/w;for(let m=0;m<e;m++){let k=1-1.72*(m+.5)/e,B=Math.sqrt(Math.max(0,1-k*k)),S=m*2.39996,R=new s(Math.cos(S)*B,k,Math.sin(S)*B),L=D.Unit(s.Cross(Math.abs(k)>.9?s.right:s.up,R.$c())),H=s.Cross(R.$c(),L.$c());for(let W=0;W<r.length;W++)r[W]=-9;for(let W=0;W<a;W++){let $=s.op_Subtraction(this.v[W],f),Z=Math.trunc(s.Dot($.$c(),L.$c())*w+t*.5),t0=Math.trunc(s.Dot($.$c(),H.$c())*w+t*.5),n0=Math.imul(t0,t)+Z,Z0=s.Dot($.$c(),R.$c());n[W]=n0,h[W]=Z0,Z0>r[n0]&&(r[n0]=Z0)}for(let W=0;W<this.t.length;W+=3){let $=this.t[W],Z=this.t[W+1],t0=this.t[W+2],n0=(n[$]%t+n[Z]%t+n[t0]%t)/3|0,Z0=((n[$]/t|0)+(n[Z]/t|0)+(n[t0]/t|0))/3|0,_e=Math.imul(Z0,t)+n0,J=(h[$]+h[Z]+h[t0])*.33333334;J>r[_e]&&(r[_e]=J)}for(let W=0;W<a;W++){let $=s.Dot(this.n[W].$c(),R.$c());if(this.uv2[W].z>1.5&&($=Math.abs($)),$+=.15,$<=0)continue;let Z=n[W],t0=0,n0=h[W]+g;r[Z]<=n0&&(t0+=2),r[Z-1]<=n0&&t0++,r[Z+1]<=n0&&t0++,r[Z-t]<=n0&&t0++,r[Z+t]<=n0&&t0++,i[W]+=$,o[W]+=$*t0*.16666667}}for(let m=0;m<a;m++){let k=i[m]>0?o[m]/i[m]:1,B=this.c[m].$c();B.a=b.Lerp(.3,1,b.Clamp01(k*1.36)),this.c[m]=B.$c()}}Extrude(e,t,a,o){for(let i=0;i<2;i++){let n=i===0?a*.5:-a*.5,h=e.Nm(new s(0,0,i===0?1:-1)),r=this.Add_1(e.Pt(new s(0,0,n*1.25)),h,t),l=this.v.length;for(const p of o)this.Add_1(e.Pt(new s(p.x,p.y,n)),h,t);for(let p=0;p<o.length;p++){let f=(p+1)%o.length;i===1?(this.t.push(r),this.t.push(l+f),this.t.push(l+p)):(this.t.push(r),this.t.push(l+p),this.t.push(l+f))}}for(let i=0;i<o.length;i++){let n=o[i].$c(),h=o[(i+1)%o.length].$c(),r=c.op_Subtraction(h,n).normalized,l=e.Nm(new s(r.y,-r.x,0)),p=this.Add_1(e.Pt(new s(n.x,n.y,a*.5)),l,t);this.Add_1(e.Pt(new s(h.x,h.y,a*.5)),l,t),this.Add_1(e.Pt(new s(n.x,n.y,-a*.5)),l,t),this.Add_1(e.Pt(new s(h.x,h.y,-a*.5)),l,t),this.t.push(p),this.t.push(p+2),this.t.push(p+1),this.t.push(p+1),this.t.push(p+2),this.t.push(p+3)}}static StarPoly(e,t,a){let o=h0(e*2,()=>new c);for(let i=0;i<e*2;i++){let n=1.5707964+i*3.1415927/e,h=i%2===0?t:a;o[i]=new c(Math.cos(n)*h,Math.sin(n)*h)}return o}}class C{constructor(e,t,a,o){this.c=e,this.metal=t,this.smooth=a,this.emis=o}static $z(){return new C(new x,0,0,0)}$c(){return new C(this.c.$c(),this.metal,this.smooth,this.emis)}$k0(e,t,a,o){return this.c=e.$c(),this.metal=t,this.smooth=a,this.emis=o,this}Tint(e){return C.$z().$k0(new x(this.c.r*e,this.c.g*e,this.c.b*e,this.c.a),this.metal,this.smooth,this.emis)}static Lerp(e,t,a){return C.$z().$k0(x.Lerp(e.c.$c(),t.c.$c(),a),b.Lerp(e.metal,t.metal,a),b.Lerp(e.smooth,t.smooth,a),b.Lerp(e.emis,t.emis,a))}static Hex(e,t,a,o){return C.$z().$k0(new x((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,1),t,a,o)}}class z{constructor(e,t,a){this.p=e,this.r=t,this.s=a}static $z(){return new z(new s,new M,new s)}$c(){return new z(this.p.$c(),this.r.$c(),this.s.$c())}$k0(e,t,a){return this.p=e.$c(),this.r=t.$c(),this.s=a.$c(),this}$k1(e,t,a){return this.p=e.$c(),this.r=t.$c(),this.s=new s(a,a,a),this}Pt(e){return s.op_Addition(this.p,M.op_MultiplyV(this.r,s.Scale(e.$c(),this.s.$c())))}Nm(e){return D.Unit(M.op_MultiplyV(this.r,new s(e.x/Math.max(1e-5,this.s.x),e.y/Math.max(1e-5,this.s.y),e.z/Math.max(1e-5,this.s.z))))}At_0(e,t,a){return z.$z().$k0(this.Pt(e),M.op_Multiply(this.r,t),s.op_Multiply(this.s,a))}At_1(e,t){return z.$z().$k0(this.Pt(e),this.r,s.op_Multiply(this.s,t))}}class S0{constructor(){}static Get(e){let t=[];if(e==="bowl"&&(e="cup"),S0.Round.has(e)){let o=16,i=.13,n=.87;for(let h=0;h<=16;h++){let r=b.Lerp(.13,.87,h/16),l=-Math.cos(3.1415927*r),p=Math.sqrt(1-l*l),f=(l+Math.cos(.40840703))/(2*Math.cos(.40840703)),v=new xe(f,0,0,0,0,h===16?115:76);e==="ball"?(v.h=v.w=p,v.n=2):e==="disc3"?(v.h=.55+.45*p,v.w=p,v.n=5):e==="ring"?(v.h=p,v.w=.55+.45*p,v.n=2.6):(v.h=p,v.w=.62+.38*p,v.n=4),t.push(v.$c())}return t}let a=null;G0(S0.T,e,N(()=>a,o=>{a=o}))||(a=St(S0.T,"box"));for(const o of a.split(" ")){let i=o.split(":");t.push(new xe(S0.P(i[0]),S0.P(i[1]),S0.P(i[2]),S0.P(i[3]),i.length>5?S0.P(i[5]):0,i[4].charCodeAt(0)))}return t}static P(e){return parseFloat(e)}}class xe{constructor(e,t,a,o,i,n){this.s=e,this.h=t,this.w=a,this.n=o,this.cy=i,this.zone=n}static $z(){return new xe(0,0,0,0,0,0)}$c(){return new xe(this.s,this.h,this.w,this.n,this.cy,this.zone)}}class X{constructor(){this.tail="fork",this.dorsal="tri",this.extras="",this.mouth="mid",this.tailSize=1,this.tailLen=1,this.pect=1,this.eye=1,this.head=1,this.open=.35,this.waveAmp=1,this.waveFreq=1,this.stretch=1,this.slim=1,this.teeth=0}static Get(e){X.map==null&&(X.map=X.Build());let t=null;return G0(X.map,e,N(()=>t,a=>{t=a}))?t:St(X.map,"carp")}static Build(){return new Map([["tuna",F(new X,e=>{e.tail="crescent",e.tailSize=1.15,e.dorsal="tri",e.pect=1,e.open=.34,e.teeth=.4,e.extras="finlets"})],["shark",F(new X,e=>{e.tail="shark",e.tailSize=1.25,e.dorsal="big",e.pect=1.45,e.eye=.8,e.open=.62,e.teeth=1,e.mouth="low",e.extras="gills"})],["hammer",F(new X,e=>{e.tail="shark",e.tailSize=1.25,e.dorsal="big",e.pect=1.4,e.eye=.9,e.open=.5,e.teeth=.9,e.mouth="low",e.extras="gills,hammer"})],["sawfish",F(new X,e=>{e.tail="shark",e.tailSize=1.1,e.dorsal="big",e.pect=1.6,e.eye=.8,e.open=.35,e.teeth=.4,e.mouth="low",e.extras="gills,saw"})],["eel",F(new X,e=>{e.tail="eel",e.dorsal="ribbon",e.pect=.7,e.eye=.95,e.open=.5,e.teeth=.7,e.stretch=1.9,e.waveAmp=1.5,e.waveFreq=1.9})],["ray",F(new X,e=>{e.tail="whip",e.dorsal="none",e.pect=2.3,e.eye=.95,e.open=.3,e.extras="wings",e.waveAmp=.3})],["manta",F(new X,e=>{e.tail="whip",e.dorsal="small",e.pect=3,e.eye=.9,e.open=.42,e.extras="wings,lobes",e.waveAmp=.3})],["puffer",F(new X,e=>{e.tail="round",e.tailSize=.8,e.dorsal="small",e.pect=.9,e.eye=1.35,e.open=.3,e.mouth="beak",e.extras="spikes,blush",e.waveAmp=.6})],["angler",F(new X,e=>{e.tail="round",e.tailSize=.9,e.dorsal="small",e.pect=.8,e.eye=.8,e.open=.85,e.teeth=1.6,e.mouth="under",e.extras="lure"})],["carp",F(new X,e=>{e.tail="fork",e.dorsal="long",e.pect=1,e.eye=1.05,e.open=.3,e.mouth="pucker",e.extras="whisk2"})],["cat",F(new X,e=>{e.tail="fork",e.tailSize=.95,e.dorsal="tri",e.pect=1,e.eye=.85,e.open=.42,e.mouth="wide",e.extras="whisk4"})],["marlin",F(new X,e=>{e.tail="crescent",e.tailSize=1.35,e.dorsal="sail",e.pect=1.1,e.eye=1,e.open=.3,e.extras="bill"})],["sunfish",F(new X,e=>{e.tail="clavus",e.tailSize=1,e.dorsal="tower",e.pect=.7,e.eye=1.1,e.open=.3,e.mouth="beak",e.waveAmp=.35})],["whale",F(new X,e=>{e.tail="fluke",e.tailSize=1.35,e.dorsal="small",e.pect=1.6,e.eye=.6,e.open=.34,e.mouth="wide",e.extras="grooves",e.waveAmp=.7,e.waveFreq=.7})],["flying",F(new X,e=>{e.tail="lowfork",e.tailSize=1.1,e.dorsal="tri",e.pect=3.1,e.eye=1.2,e.open=.3,e.extras="wingpect"})],["gold",F(new X,e=>{e.tail="veil",e.tailSize=1.5,e.dorsal="long",e.pect=1.1,e.eye=1.5,e.open=.28,e.mouth="pucker"})],["barra",F(new X,e=>{e.tail="fork",e.tailSize=1.1,e.dorsal="twin",e.pect=.8,e.eye=1.05,e.open=.6,e.teeth=1.2,e.mouth="long"})],["coel",F(new X,e=>{e.tail="trilobe",e.tailSize=1.15,e.dorsal="twin",e.pect=1.35,e.eye=.95,e.open=.45,e.teeth=.7,e.extras="plates"})],["lion",F(new X,e=>{e.tail="round",e.tailSize=1.1,e.dorsal="spines",e.pect=1.9,e.eye=1.05,e.open=.45,e.teeth=.4,e.extras="fanpect,horns2"})],["grouper",F(new X,e=>{e.tail="square",e.tailSize=1,e.dorsal="spiny",e.pect=1.1,e.eye=1,e.open=.6,e.teeth=.5,e.mouth="under"})],["floun",F(new X,e=>{e.tail="round",e.tailSize=.8,e.dorsal="none",e.pect=.8,e.eye=1.15,e.open=.35,e.teeth=.3,e.extras="fringefin",e.waveAmp=.5})],["discus",F(new X,e=>{e.tail="fork",e.tailSize=.95,e.dorsal="tower2",e.pect=.8,e.eye=1.15,e.open=.3,e.mouth="pucker"})],["oar",F(new X,e=>{e.tail="eel",e.dorsal="crest",e.pect=.5,e.eye=1.15,e.open=.42,e.stretch=2.3,e.slim=.8,e.waveAmp=1.4,e.waveFreq=2.4,e.extras="streamers"})],["arow",F(new X,e=>{e.tail="round",e.tailSize=1,e.dorsal="rear",e.pect=1.4,e.eye=1.1,e.open=.5,e.teeth=.4,e.mouth="under",e.extras="barbel"})],["gar",F(new X,e=>{e.tail="fork",e.tailSize=1,e.dorsal="rear",e.pect=.8,e.eye=1.05,e.open=.35,e.teeth=.8,e.mouth="snout"})],["mahi",F(new X,e=>{e.tail="crescent",e.tailSize=1.25,e.dorsal="mohawk",e.pect=1,e.eye=.95,e.open=.42,e.teeth=.3,e.extras="bump"})],["salmon",F(new X,e=>{e.tail="fork",e.tailSize=1.05,e.dorsal="tri",e.pect=.9,e.eye=1,e.open=.42,e.teeth=.5,e.extras="adipose"})],["archer",F(new X,e=>{e.tail="square",e.tailSize=.95,e.dorsal="rear",e.pect=.9,e.eye=1.2,e.open=.3,e.mouth="under"})]])}}class x0 extends c0{constructor(){super(),this.hud=null,this.rod=null,this.Quit=!1,this.fish=null,this.lure=null,this.lureBob=0,this.lureIn=!1,this.sp=null,this.len=0,this.pow=0,this.lineP=0,this.reelP=0,this.rodP=0,this.rnd=new Se,this.stam=0,this.dist=0,this.lat=0,this.latV=0,this.depth=0,this.tens=0,this.over=0,this.slack=0,this.maxDist=0,this.reelMul=0,this.force=0,this.shake=0,this.rage=!1,this.tapped=!1,this.reverse=!1,this.air=!1,this.want=new c,this.stick=new c,this.move=0,this.airY=0,this.yaw=0,this.autoRod=null,this.autoReel=null,this.autoTap=!1,this.Phase="",this.Normal=Q.$z(),this.airV=0,this.fishAmp=1,this.wasKick=!1,this.Busy=!1}get Tension(){return this.tens}get Stamina(){return this.stam}get Distance(){return this.dist}get Want(){return this.want.$c()}get MoveName(){return Ki.$n[this.move]}get Fish(){return this.fish}Init(e,t){this.hud=e,this.rod=t;let a=new b0("Lure",[]),o=new A0(E.Sh("Fish"));o.SetVector("_Swim",j.zero),o.SetVector("_Fx",new j(0,0,.8,0)),a.AddComponent(D0).sharedMesh=$0.Lure().ToMesh("Lure"),a.AddComponent(H0).sharedMaterial=o,a.transform.localScale=new s(1.5,1.5,1.5),this.lure=a.transform,a.SetActive(!1),this.rod.gameObject.SetActive(!1),this.hud.tap.down=X0(this.hud.tap.down,(i=>this.tapped=!0)),this.hud.reel.down=X0(this.hud.reel.down,(i=>this.tapped=!0))}get Calm(){return this.sp!=null&&this.sp.unique>0?"erratic_calm":"sea_theme"}get Storm(){return this.sp.unique>0?.22+.1*this.sp.unique:0}R(e,t){return e+(t-e)*this.rnd.NextDouble()}Tap(){let e=this.tapped||this.autoTap;return this.tapped=!1,this.autoTap=!1,e}get ReelHeld(){return this.autoReel??this.hud.reel.held}*Run(e,t,a,o){this.Busy=!0,this.Quit=!1,this.sp=e,this.len=t,this.pow=b.Clamp(.62+.3*b.Log(1+this.len,2)+.09*(e.rarity-1)+.06*e.unique,.75,2.7),this.lineP=1+.13*(I.D.line-1),this.reelP=1+.1*(I.D.reel-1),this.rodP=1+.12*(I.D.rod-1),O(this.fish)&&K.Destroy(this.fish.gameObject),this.fish=ye.Create(e,this.len,a),this.fish.gameObject.SetActive(!1),this.hud.Hide(),this.hud.Show(!0),this.rod.gameObject.SetActive(!0);let i=!1,n=!1;for(;!this.Quit&&!n;){let h=0;if(yield this.Cast((p=>h=p)),this.Quit)break;let r=0;if(yield this.Bait(h,(p=>r=p)),this.Quit)break;if(r===0){yield this.ReelBack();continue}i=r===2;let l=!1;if(yield this.Fight(h,i,(p=>l=p)),this.Quit)break;if(!l){yield this.ReelBack();continue}n=!0}this.hud.Hide(),this.lure.gameObject.SetActive(!1),this.rod.lineOn=!1,this.rod.gameObject.SetActive(!1),A.Reel(0),A.Tension(0),P.timeScale=1,E.I.Rage=0,E.I.Amp=.48,E.I.wake=0,U.I.speed=0,!n&&O(this.fish)&&(K.Destroy(this.fish.gameObject),this.fish=null),this.Busy=!1,this.Phase="",o(n,i)}*Cast(e){this.Phase="cast",A.Music(this.Calm),Y.I.sharp=4,x0.View(new s(0,2.55,-.9),new s(0,.4,16),62),this.rod.lineOn=!1,this.rod.bend=.05,this.rod.tension=0,this.rod.aim=c.zero,this.fish.gameObject.SetActive(!0),this.fish.transform.position=new s(0,-3.2-this.len*.2,26),this.hud.Cast(!0,"화면을 꾹 눌러 힘을 모으고, 놓아서 던지기"),this.hud.Power(0),this.tapped=!1;let t=new s,a=0,o=0,i=!1;for(;;){if(this.Quit)return;this.Shadow();let w=this.hud.tap.held||this.autoTap;if(w&&!i&&(a=0,A.Play("charge",.6,1)),w&&(a+=P.deltaTime*.85,o=b.Clamp((this.hud.tap.now.x-this.hud.tap.start.x)/320,-1,1),this.hud.Power(b.PingPong(a,1)),this.rod.aim=new c(o*.5,1+b.PingPong(a,1)*.5)),i=w,!w&&a>.12)break;w||(a=0),this.autoTap&&a>.88&&(this.autoTap=!1),yield null}this.autoTap=!1;let n=b.PingPong(a,1),h=n>.84&&n<.94,r=b.Lerp(15,30,n)+(h?4:0);this.hud.Cast(!1,""),h&&this.hud.Big("나이스 캐스팅!","",_.Yel,.8),this.rod.aim=new c(o*.4,-.55),A.Play("cast",1,1),a0.Buzz(25,180),yield x0.Wait(.1),this.lure.gameObject.SetActive(!0),this.lureIn=!1;let l=this.rod.Tip.$c(),p=new s(o*r*.22,0,r);this.rod.lineOn=!0;let f=0,v=.55+r*.018;for(;f<1;)f+=P.deltaTime/v,t=s.op_Addition(s.Lerp(l.$c(),p.$c(),f),s.op_Multiply(s.up,4*(3+r*.1)*f*(1-f))),this.lure.position=t.$c(),this.lure.Rotate(420*P.deltaTime,0,0),this.rod.target=t.$c(),Y.I.look=s.Lerp(new s(0,.4,16),p.$c(),f),yield null;this.lureIn=!0,this.lure.rotation=M.identity,this.lure.position=p.$c(),G.I.Splash(p,.7,26),G.I.Bars(p,E.I.pal.neon,.45,12),A.Play("plop",1,1),a0.Buzz(20,180),this.rod.aim=c.zero,e(r)}Shadow(){let e=P.time*.35,t=new s(Math.sin(e)*6,-2.6-this.len*.22,24+Math.cos(e)*5);this.Face(t,3),this.fish.transform.position=t.$c()}Face(e,t){let a=s.op_Subtraction(e,this.fish.transform.position);a.sqrMagnitude<1e-6||(this.fish.transform.rotation=M.Slerp(this.fish.transform.rotation,M.LookRotation(a.normalized,s.up),1-Math.exp(-P.deltaTime*t)))}*Bait(e,t){this.Phase="wait";let a=this.lure.position;a.y=0,x0.View(new s(a.x*.12,2.35,.2),new s(a.x*.7,.1,e*.85),50);let o=this.rnd.Next(0,3),i=2,n=this.R(0,6.28),h=5+this.len*.7;this.hud.Big("","",null,0),this.tapped=!1;let r=0,l=this.R(2,3.6);for(;r<l;){if(this.Quit)return;r+=P.deltaTime,n+=P.deltaTime*(1.1/Math.sqrt(Math.max(.5,this.len)));let p=b.Lerp(h,2+this.len*.45,r/l),f=s.op_Addition(a,new s(Math.cos(n)*p,-1-this.len*.12,Math.sin(n)*p));this.Face(f,5),this.fish.transform.position=s.Lerp(this.fish.transform.position,f.$c(),1-Math.exp(-P.deltaTime*2.2)),this.Tap()&&r>.4&&(this.hud.Big("","아직이야… 찌가 쑥 들어갈 때!",null,.8),l+=.6),yield null}for(;i-- >0;){for(let v=0;v<o;v++){this.lureBob=.1,G.I.Splash(a,.18,5),A.Play("nibble",.7,this.R(.9,1.2)),a0.Buzz(15,80);let w=this.R(.45,1);for(;w>0;){if(this.Quit)return;w-=P.deltaTime,this.Approach(a),this.Tap()&&(this.hud.Big("너무 빨라!","놀라서 물러났다",_.Mute,1),A.Play("fail",.5,1),this.SpookBack(a),yield x0.Wait(1.2),o=Math.min(3,o+1)),yield null}}this.Phase="bite",this.tapped=!1,this.fish.Bite(1),this.lureBob=.75,G.I.Splash(a,.9,34),G.I.Burst(s.op_Addition(a,s.op_Multiply(s.up,.4)),_.Yel,.6,18),A.Play("bite",1,1),a0.Buzz(90,255),Y.I.Shake(.45),U.I.Kick(.1,1.2),this.hud.Big("지금!!","화면을 쳐서 챔질",_.Hot,.8);let p=Math.max(.5,.95-this.sp.rarity*.07),f=0;for(;f<p;){if(this.Quit)return;if(f+=P.deltaTime,this.fish.transform.position=s.Lerp(this.fish.transform.position,s.op_Addition(a,new s(0,-.6,.3)),P.deltaTime*8),this.Tap()){this.fish.Bite(.5);let v=f<.3;A.Play("hook",1,1),v?(this.hud.Big("퍼펙트 챔질!!","물고기 체력 -15%",_.Yel,1.1),U.I.Kick(.35,2),G.I.Bars(s.op_Addition(a,s.op_Multiply(s.up,.5)),_.Yel,.8,26)):this.hud.Big("걸었다!","",x.white,.9),a0.Buzz(60,255),t(v?2:1);return}yield null}this.fish.Bite(0),this.lureBob=0,this.Phase="wait",i>0&&(this.hud.Big("놓쳤다…","한 번 더 물러 온다!",_.Mute,1),A.Play("fail",.6,1),this.SpookBack(a),o=this.rnd.Next(1,3),yield x0.Wait(1.6),this.tapped=!1)}this.hud.Big("미끼만 먹고 갔다","다시 던져 보자",_.Mute,1.3),A.Play("fail",1,1),yield x0.Wait(1.1),t(0)}Approach(e){let t=s.op_Addition(e,new s(Math.sin(P.time*3)*.25,-.75-this.len*.1,.4+this.len*.35));this.Face(s.op_Addition(e,s.op_Multiply(s.down,.7)),4),this.fish.transform.position=s.Lerp(this.fish.transform.position,t.$c(),1-Math.exp(-P.deltaTime*3))}SpookBack(e){this.fish.transform.position=s.op_Addition(this.fish.transform.position,new s(this.R(-1,1)*3,-1,3+this.len*.4))}*ReelBack(){this.Phase="back",this.hud.Fight(!1),this.hud.Mash(!1,"",0),this.fish.gameObject.SetActive(!1),this.fish.Bite(0),this.lureIn=!1,A.Music(this.Calm),E.I.Rage=0,E.I.wake=0,U.I.speed=0,this.hud.Danger(0),this.hud.Blind(0,x.white),P.timeScale=1,A.Tension(0);let e=0,t=this.lure.position;for(this.rod.spin=1;e<1;)e+=P.deltaTime*1.7,this.lure.position=s.Lerp(t.$c(),this.rod.Tip.$c(),e),this.rod.target=this.lure.position,A.Reel(1),yield null;this.rod.spin=0,A.Reel(0),this.rod.lineOn=!1,this.lure.gameObject.SetActive(!1)}*Fight(e,t,a){this.Phase="fight",A.Music(this.sp.unique>0?"erratic":"fight"),E.I.Amp=.7+this.Storm,this.stam=t?.85:1,this.dist=Math.max(e,16+this.len*1.6),this.maxDist=this.dist+45,this.lat=this.lure.position.x/Math.max(1,this.dist),this.latV=0,this.depth=.8,this.tens=.45,this.over=this.slack=0,this.reelMul=1,this.rage=this.reverse=this.air=!1,this.shake=0,this.airY=0,this.hud.Fight(!0),this.lureIn=!1,this.lure.gameObject.SetActive(!1),this.fish.flap=1.5;let o=new ns().$k0(this.Brain()),i=!1,n="";for(yield null;!this.Quit;){let h=P.deltaTime;if(h<=0){yield null;continue}o.Step(),this.stick=Be(this.autoRod??c.ClampMagnitude(c.op_Division(this.hud.pad.held?c.op_Subtraction(this.hud.pad.now,this.hud.pad.start):c.zero,130),1));let r=(this.reverse?c.op_UnaryNegation(this.stick):this.stick.$c()).$c(),l=this.ReelHeld&&!this.air,p=this.want.sqrMagnitude>.01?b.Clamp(c.Dot(r.$c(),this.want.$c())*1.25,-1,1):0,f=b.Clamp(this.pow/this.lineP,.55,1.95),v=this.force*(.55+.45*this.stam)*f*(this.rage?1.12:1),w=.13+v*(.62-.29*Math.max(0,p)+.34*Math.max(0,-p))+(l?.16+v*.4:0)+this.shake;this.tens=b.Lerp(this.tens,w,1-Math.exp(-h*(w>this.tens?3:3.4)))+this.R(-.012,.012)*(1+this.force),this.tens=b.Clamp(this.tens,0,1.15),this.shake=b.MoveTowards(this.shake,0,h*.55);let g=this.tens<.28?.12:this.tens<.8?b.Lerp(.55,1.05,(this.tens-.28)/.52):1.4;this.stam-=.023*g*this.rodP/Math.pow(this.pow,.55)*(1+.5*Math.max(0,p))*h,this.tens<.15&&(this.stam+=.012*h),this.stam=b.Clamp(this.stam,0,1);let m=this.move===0||this.air?0:this.force*(3.4+2.4*this.stam)*(.72+.28*this.pow)*(1-.55*Math.max(0,p))*(l?.45:1),k=l?6*this.reelP*this.reelMul/(.55+.5*this.pow)*(this.move===0?1:.3)*(1.25-.5*this.stam):0;this.dist+=(m-k)*h;let B=7.5+this.len*.6;this.dist<B&&(this.dist=B);let S=-this.want.x*.42;Math.abs(this.want.x)<.1&&(S=this.lat*.6),this.latV=b.Lerp(this.latV,(S-this.lat)*(1.1+this.force),1-Math.exp(-h*2.5)),this.lat=b.Clamp(this.lat+this.latV*h,-.55,.55);let R=this.move===3?3.2+this.len*.3:.35+this.len*.05;this.depth=b.Lerp(this.depth,R,1-Math.exp(-h*1.6)),this.Place(h),this.tens>.965?this.over+=h*(1+(this.tens-.965)*4):this.over=Math.max(0,this.over-h*1.6);let L=.7+.05*I.D.line;if(this.slack=this.tens<.07&&!this.air?this.slack+h:0,this.hud.Danger(b.Clamp01(this.over/L)*.34+(this.tens>.88?.08*(1+Math.sin(P.unscaledTime*28)):0)),this.tens>.9&&P.frameCount%7===0&&a0.Buzz(12,120),this.over>L){n="줄이 끊어졌다!";break}if(this.slack>3.2){n="바늘이 빠졌다!";break}if(this.dist>this.maxDist){n="줄이 다 풀렸다!";break}if(!this.rage&&this.stam<.36&&(this.rage=!0,A.Play("roar",1,b.Clamp(1.3-this.len*.06,.6,1.3)),this.hud.Big("폭주!!",(this.sp.name??"")+"이(가) 날뛴다",_.Hot,1.3),Y.I.Shake(.7),U.I.Kick(.25,2.5),a0.Buzz(120,255)),E.I.Rage=b.MoveTowards(E.I.Rage,this.rage?1:0,h*.8),E.I.Amp=.62+this.Storm+(this.rage?.35:0)+this.force*.1,U.I.speed=b.Lerp(U.I.speed,b.Clamp01(this.force-.55)*.35+(this.tens>.85?.12:0),h*5),this.dist<=B+1.5&&this.stam<=.1&&!this.air&&this.move!==5){let $=!1;if(this.hud.Fight(!1),yield this.Land((Z=>$=Z)),$){i=!0;break}if(this.Quit)break;this.Phase="fight",this.hud.Fight(!0),this.stam=.26,this.dist+=13,this.hud.Big("다시 도망친다!","",_.Hot,1)}this.rod.aim=this.stick.$c(),this.rod.bend=b.Clamp01(this.tens*.95),this.rod.tension=this.tens,this.rod.spin=l?k*.35+.3:m>1?-m*.25:0,A.Reel(l?.6+k*.08:m>1.5?1.5:0),A.Tension(this.tens),this.hud.Status(this.stam,this.dist,this.maxDist,this.tens,this.stick);let H=this.move===4;this.hud.ReelLook(H?"놓아!":l?"감는 중":"감기",H?_.C(5923960,1):(l?_.C(13637685,1):_.Hot.$c()).$c(),l?1:0);let W=this.fish.transform.position;Y.I.sharp=3.2,x0.View(new s(this.lat*1.6,2.45+(this.air?.4:0),-.6-this.tens*.25),new s(W.x*.8,Math.max(this.air?W.y*.7:.2,.2),Math.max(7,this.dist)),b.Lerp(60,44,b.InverseLerp(8,45,this.dist))-(this.rage?3:0)),yield null}if(P.timeScale=1,this.air=!1,this.reverse=!1,this.want=c.zero,this.force=0,this.hud.Fight(!1),this.hud.Blind(0,x.white),this.hud.Danger(0),U.I.speed=0,E.I.Rage=0,A.Tension(0),A.Reel(0),E.I.wake=0,this.Quit){a(!1);return}if(!i){A.Music(this.Calm),A.Play(n.includes("끊")?"snap":"fail",1,1),a0.Buzz(150,255),Y.I.Shake(.5),this.rod.bend=0,this.rod.tension=0,this.rod.lineOn=!1,this.hud.Big(n,n.includes("끊")?"빨간 구간에서는 감기를 놓아 보자":n.includes("바늘")?"느슨해지지 않게 감아 주자":"대를 반대쪽으로 당겨 막아 보자",_.Hot,2);let h=0;for(;h<1.8;)h+=P.deltaTime,this.fish.transform.position=s.op_Addition(this.fish.transform.position,s.op_Multiply(new s(0,-1.2,6),P.deltaTime)),yield null;this.lure.position=this.rod.Tip.$c(),a(!1);return}a(!0)}Place(e){let t=new s(this.lat*this.dist,0,this.dist),a=E.I.Height(t.x,t.z);t.y=this.air?this.airY+a:a-this.depth-this.fish.halfHeight*this.len*.55;let o=this.fish.transform.position;s.op_Subtraction(o,t).sqrMagnitude>900&&(o=s.op_Subtraction(t,s.op_Multiply(s.forward,.01)));let i=s.op_Subtraction(t,o);this.fish.transform.position=s.Lerp(o.$c(),t.$c(),1-Math.exp(-e*9));let n=-this.want.x,h=this.move===0?new s(-this.lat*.6,0,-1):new s(n*1.5,this.move===3?-.7:0,.55);this.air&&(h=new s(Math.sin(this.yaw),b.Clamp(this.airV*.16,-1.2,1.2),Math.cos(this.yaw)*.4)),this.fish.transform.rotation=M.Slerp(this.fish.transform.rotation,M.LookRotation(h.normalized,s.up),1-Math.exp(-e*(this.air?9:4))),this.fish.swim.y=(4.5+this.force*7+(this.rage?3:0))/Math.sqrt(Math.max(.6,this.len)),this.fish.swim.x=.03*this.fishAmp+.022*this.force,this.fish.bend.x=b.Lerp(this.fish.bend.x,this.air?Math.sin(P.time*13)*.9:-this.latV*.4,e*8);let r=this.fish.MouthPos;this.rod.target=r.$c(),E.I.lineAt=new s(r.x,0,r.z),E.I.wake=this.air?0:b.Clamp01(.35+this.force)*(this.depth<1.8?1:.35),!this.air&&this.move!==0&&P.frameCount%3===0&&G.I.Spray(new s(r.x,a+.05,r.z),new s(n*1.5,.8,1),.6+Math.min(1.6,this.len*.22)),!this.air&&P.frameCount%26===0&&E.I.Ripple(r,.35+this.force*.5)}*Brain(){this.fishAmp=this.fish.kdAmp,this.move=1;let e=this.rnd.Next(2)===0?-1:1;this.hud.Big("파이팅!!","",_.Yel,.9),yield this.RunOut(e,1,2.2);let t=0,a=1;for(;;){yield this.RestTurn(t>0&&this.R(0,1)<.72),t++;let o=this.R(0,1),i=o<.4?1:o<.58?2:o<.72?3:o<.84?4:5;t===2&&(i=2),t===4&&(i=5),i===a&&i!==1&&(i=1),a=i;let n=this.rage?2:1;for(let h=0;h<n;h++)switch(h===1&&(i=this.R(0,1)<.5?1:3),i){case 1:e=-e,this.R(0,1)<.3&&(e=-e),yield this.RunOut(e,this.R(.8,1.05),this.R(1.6,2.8));break;case 3:yield this.DiveMove();break;case 2:yield this.JumpMove();break;case 4:yield this.ThrashMove();break;case 5:yield this.SkillMove();break}}}*RunOut(e,t,a){this.move=1,this.want=new c(-e,0),this.hud.Arrow(this.want),A.Play("run",.8,this.R(.9,1.1)),Y.I.Shake(.22);let o=this.R(.5,1.2);for(;a>0;){a-=P.deltaTime,o-=P.deltaTime;let i=o<0&&o>-.45;o<-.45&&(o=this.R(.6,1.4)),i&&!this.wasKick&&(A.Play("run",.5,1.35),Y.I.Shake(.2),a0.Buzz(20,160)),this.wasKick=i,this.force=b.MoveTowards(this.force,i?t+.3:t,P.deltaTime*(i?5:2.6)),yield null}this.hud.Arrow(c.zero),this.want=c.zero}*DiveMove(){this.move=3,this.want=new c(0,1),this.hud.Arrow(this.want),this.hud.Big("","깊이 파고든다! 대를 세워!",x.white,1),A.Play("dive",.9,1);let e=this.R(1.6,2.5);for(;e>0;)e-=P.deltaTime,this.force=b.MoveTowards(this.force,.92,P.deltaTime*2.4),P.frameCount%5===0&&G.I.Bubbles(new s(this.lat*this.dist,.05,this.dist),.4+this.len*.08,2),yield null;this.hud.Arrow(c.zero),this.want=c.zero}*JumpMove(){this.move=2,this.want=c.zero,this.force=.35,this.hud.Arrow(new c(0,-1)),this.hud.Big("바늘털이!","뛰어오르면 대를 숙여!",_.Cyan,1.1),A.Play("warn",.8,1),yield x0.Wait(.55);let e=new s(this.lat*this.dist,0,this.dist),t=b.Clamp(.8+this.len*.35,.8,4);G.I.Splash(e,t,60),A.Play("splash",1,b.Clamp(1.2-this.len*.05,.6,1.2)),Y.I.Shake(.3+Math.min(.5,this.len*.06)),this.air=!0,this.yaw=(this.rnd.Next(2)*2-1)*1.35,this.airY=-this.len*.1,this.airV=Math.sqrt(15*(1.4+this.len*.42));let a=0,o=0;for(this.fish.Bite(1),P.timeScale=.62;this.airY>-this.len*.1||this.airV>0;){let i=P.deltaTime;this.airV-=7.5*i,this.airY+=this.airV*i,o+=i,(this.reverse?c.op_UnaryNegation(this.stick):this.stick.$c()).y<-.4&&(a+=i),P.frameCount%2===0&&G.I.Emit(0,s.op_Addition(this.fish.transform.position,s.op_Multiply(new s(this.R(-.4,.4),this.R(-.3,.3),this.R(-.4,.4)),this.len)),new s(this.R(-1,1),this.R(-.5,1),this.R(-1,1)),new x(.8,.95,1,.8),.8,this.R(.02,.05)*(1+this.len*.15),0,-9.8,0,0),yield null}P.timeScale=1,this.air=!1,this.airY=0,this.fish.Bite(.3),this.hud.Arrow(c.zero),e=new s(this.lat*this.dist,0,this.dist),G.I.Splash(e,t*1.25,80),A.Play("splash",1,b.Clamp(1-this.len*.04,.5,1)),Y.I.Shake(.4+Math.min(.5,this.len*.07)),a0.Buzz(60,220),a>o*.42?(this.stam=Math.max(0,this.stam-.09),this.hud.Big("받아냈다!","체력 -9%",_.Green,.9),A.Play("good",1,1),this.fish.fx.x=1):(this.shake=.42,this.hud.Big("줄이 튄다!","",_.Hot,.8))}*ThrashMove(){this.move=4,this.want=c.zero,this.hud.Big("몸부림!","감기를 놓아!!",_.Yel,1.1),A.Play("warn",.9,1.2),yield x0.Wait(.45);let e=this.R(1.3,2),t=0;for(;e>0;){let a=P.deltaTime;e-=a,this.force=.55+.35*Math.abs(Math.sin(P.time*17)),this.fish.bend.x=Math.sin(P.time*24)*1.2,this.ReelHeld?(this.shake=Math.min(.7,this.shake+a*1.5),t+=a):this.stam=Math.max(0,this.stam-.035*a),P.frameCount%6===0&&(G.I.Splash(new s(this.lat*this.dist,0,this.dist),.5+Math.min(1.4,this.len*.18),8),Y.I.Shake(.12)),yield null}t<.15&&(this.hud.Big("침착했다!","",_.Green,.6),A.Play("good",.7,1),this.stam=Math.max(0,this.stam-.04))}*RestTurn(e){this.move=0,this.want=c.zero,this.hud.Arrow(c.zero);let t=this.rage?this.R(1.5,2.1):this.R(2.1,3.2),a=this.R(.35,.7),o=!e;for(;t>0;){if(t-=P.deltaTime,a-=P.deltaTime,this.force=b.MoveTowards(this.force,.2,P.deltaTime*1.8),!o&&a<=0){o=!0,this.hud.Strike(!0),A.Play("ring",.7,1);let i=1;this.tapped=!1;let n=!1;for(;i>-.06;){if(i-=P.deltaTime*(this.rage?1.15:.95),t-=P.deltaTime,this.hud.strikeR=Math.max(0,i),this.force=b.MoveTowards(this.force,.2,P.deltaTime*1.8),this.Tap()){n=i<.24;let h=i<.11&&n;if(n){this.stam=Math.max(0,this.stam-(h?.13:.085)*Math.min(1.5,this.rodP)),this.dist=Math.max(7.5,this.dist-(h?6:3.5)),this.shake=.16,this.hud.Big(h?"퍼펙트 강타!!":"강타!","",h?_.Yel.$c():x.white,.8),A.Play("slam",1,1),Y.I.Shake(.6),U.I.Kick(h?.35:.18,2.4),a0.Buzz(70,255),this.fish.fx.x=1;let r=new s(this.lat*this.dist,.4,this.dist);G.I.Burst(r,_.Yel,1.1+this.len*.12,36),G.I.Bars(r,E.I.pal.neon,1+this.len*.1,26)}else this.hud.Big("헛쳤다","",_.Mute,.5),A.Play("fail",.4,1);break}yield null}this.hud.Strike(!1)}yield null}}PickSkill(e,t){let a=(o=>this.sp.parts.indexOf(o)>=0);if(a("noodles"))e.v="면발 휘감기",t.v=4;else if(a("bolt")||a("leds")||a("cable")||a("plug")||this.sp.category==="가전"||this.sp.category==="전자기기")e.v="고압 방전",t.v=1;else if(a("flame")||a("chili")||a("candle"))e.v="화끈한 불길",t.v=3;else if(a("ice")||this.sp.category==="아이스크림")e.v="급속 냉각",t.v=2;else if(a("bubbles")||a("foam"))e.v=this.sp.category==="음료"?"탄산 폭발":"거품 장막",t.v=0;else if(a("drip")||a("creamswirl"))e.v="끈적한 코팅",t.v=2;else switch(this.sp.category){case"과자":case"빵·디저트":case"곡물·신선":e.v="부스러기 연막",t.v=0;break;case"책·미디어":case"문구":e.v="페이지 폭풍",t.v=0;break;case"패션":case"생활·인테리어":e.v="통째로 휘감기",t.v=4;break;case"공구·자동차":case"주방용품":case"스포츠·레저":e.v="강철 돌진",t.v=3;break;default:e.v="바코드 교란",t.v=5;break}}*SkillMove(){let e=null,t=0;this.PickSkill(N(()=>e,i=>{e=i}),N(()=>t,i=>{t=i})),this.sp.unique>0&&this.R(0,1)<.55&&(e=this.sp.unique>=3?"널 포인터":this.sp.unique===2?"글리치 폭주":"좌표 오류",t=5),this.move=5,this.want=c.zero,this.force=.3,this.hud.Skill("필살기 · "+(e??"")),A.Play("skill",1,1),Y.I.Shake(.4),U.I.Kick(.2,2.5),this.fish.fx.x=1;let a=new s(this.lat*this.dist,.5,this.dist);G.I.Burst(a,this.sp.c1,1.2+this.len*.1,36),yield x0.Wait(.75);let o=0;switch(t){case 0:{let i=x.Lerp(this.sp.c1.$c(),x.white,.72);for(this.want=new c(this.rnd.Next(2)*2-1,0),this.move=1;o<2.8;){if(o+=P.deltaTime,this.hud.Blind(.86*Math.min(1,o*5)*b.Clamp01((2.8-o)*1.4),i),this.force=b.MoveTowards(this.force,.85,P.deltaTime*3),P.frameCount%2===0){let n=Y.I.transform;G.I.Emit(2,s.op_Addition(s.op_Addition(s.op_Addition(n.position,s.op_Multiply(n.forward,1.2)),s.op_Multiply(n.right,this.R(-.6,.6))),s.op_Multiply(n.up,this.R(-1,.8))),s.op_Multiply(n.up,this.R(.3,1)),x.white,.9,this.R(.03,.13),0,0,0,0)}o>.5&&this.hud.Arrow(this.want),yield null}this.hud.Blind(0,i);break}case 1:{this.hud.Big("감전!","감기에서 손 떼!!",_.Yel,1.2);let i=0;for(;o<1.9;){if(o+=P.deltaTime,P.frameCount%3===0){let n=this.R(0,1);G.I.Emit(1,s.Lerp(this.rod.Tip.$c(),this.fish.MouthPos,n),new s(this.R(-3,3),this.R(-1,4),this.R(-3,3)),new x(.5,.9,1,1),.3,.12,0,0,2,0)}o>.55&&this.ReelHeld&&(i+=P.deltaTime,this.shake=Math.min(.75,this.shake+P.deltaTime*2.2),U.I.Kick(.12,3)),yield null}i<.1&&(this.stam=Math.max(0,this.stam-.06),this.hud.Big("흘려보냈다!","체력 -6%",_.Green,.8),A.Play("good",1,1));break}case 2:{for(this.hud.Big("","릴이 굳었다! 버텨!",_.Cyan,1.2),this.reelMul=.35,this.want=new c(this.rnd.Next(2)*2-1,0),this.move=1,this.hud.Arrow(this.want);o<3;)o+=P.deltaTime,this.hud.Blind(.2*b.Clamp01((3-o)*2),new x(.7,.92,1,1)),this.force=b.MoveTowards(this.force,.75,P.deltaTime*2),yield null;this.reelMul=1,this.hud.Blind(0,x.white);break}case 3:{for(this.move=1,this.want=new c(this.rnd.Next(2)*2-1,0),this.hud.Arrow(this.want),A.Play("run",1,.7);o<1.7;)o+=P.deltaTime,this.force=1.28,P.frameCount%4===0&&G.I.Burst(new s(this.lat*this.dist,.3,this.dist),_.C(16742942,1),.5,6),yield null;break}case 4:{let i=0;for(this.tapped=!1,this.hud.Mash(!0,"연타로 풀어라!",0);o<4&&i<1;)o+=P.deltaTime,this.force=.62,i=Math.max(0,i-P.deltaTime*.12),this.Tap()&&(i+=.105,a0.Buzz(12,120),A.Play("tap",.6,.9+i*.5)),this.hud.Mash(!0,"연타로 풀어라!",i),yield null;this.hud.Mash(!1,"",0),i>=1?(this.stam=Math.max(0,this.stam-.07),this.hud.Big("풀어냈다!","체력 -7%",_.Green,.8),A.Play("good",1,1)):this.shake=.5;break}case 5:{for(this.hud.Big("","대의 방향이 뒤집혔다!",_.C(13660415,1),1.4),this.reverse=!0,E.I.Burst=Math.max(E.I.Burst,.45),this.want=new c(this.rnd.Next(2)*2-1,0),this.move=1;o<3;)o+=P.deltaTime,this.force=b.MoveTowards(this.force,.72,P.deltaTime*2),this.hud.Blind(.16,new x(.6,.2,1,1)),this.hud.Arrow(c.op_UnaryNegation(this.want)),yield null;this.reverse=!1,this.hud.Blind(0,x.white);break}}this.want=c.zero,this.hud.Arrow(c.zero)}*Land(e){this.Phase="land",this.hud.Big("","",null,0),this.hud.SkillOff(),this.want=c.zero,this.force=0,this.hud.Strike(!1),this.hud.Arrow(c.zero),this.hud.Blind(0,x.white),A.Play("warn",1,.8),this.tapped=!1;let t=.3,a=0,o=new s(this.lat*this.dist,-.3-this.fish.halfHeight*this.len*.4,this.dist);for(Y.I.sharp=5;t<1;){if(this.Quit){e(!1);return}if(a+=P.deltaTime,t-=P.deltaTime*(.2+.07*this.pow),this.Tap()&&(t+=.125/Math.pow(this.pow,.3),a0.Buzz(18,200),A.Play("tap",.8,.8+t*.8),Y.I.Shake(.16),G.I.Splash(new s(o.x,0,o.z),.7+this.len*.1,8)),t=Math.max(0,t),this.hud.Mash(!0,"낚아올려!!!",t),this.hud.Danger(.05),this.rod.bend=.85+.15*Math.sin(a*40),this.rod.tension=.85,this.rod.aim=new c(0,.2+t),this.rod.target=this.fish.MouthPos,U.I.speed=.25+t*.5,this.fish.transform.position=s.Lerp(this.fish.transform.position,s.op_Addition(o,s.op_Multiply(s.op_Multiply(s.up,t),.5+this.len*.15)),P.deltaTime*8),this.fish.transform.rotation=M.Slerp(this.fish.transform.rotation,M.LookRotation(new s(-this.lat,.25+t*.8,-1).normalized,s.up),P.deltaTime*6),this.fish.bend.x=Math.sin(a*22)*.8,x0.View(new s(0,2.3,-1.2),new s(o.x,.4+t,o.z),58-t*14),a>6.5){this.hud.Mash(!1,"",0),U.I.speed=0,e(!1);return}yield null}this.hud.Mash(!1,"",0),yield this.Finale(o),e(!0)}*Finale(e){e=e.$c(),this.Phase="finale",this.fish.fx.x=0,E.I.Amp=.3,A.Play("finish",1,1),A.Music(null),a0.Buzz(300,255),U.I.Kick(1,4),Y.I.Shake(.8);let t=b.Clamp(1+this.len*.3,1,4.5),a=new s(e.x*.3,0,Math.max(6+this.len*.8,e.z));G.I.Splash(a,t*.9,110),G.I.Bars(s.op_Addition(a,s.up),E.I.pal.neon,t,50),A.Play("splash",1,.7),this.hud.Show(!1),this.rod.gameObject.SetActive(!1);let o=1.1+this.len*1.75,i=1.8+this.len*.62,n=s.op_Addition(a,new s(-o*.95,1+this.len*.12,-o*.72));Y.I.pos=n.$c(),Y.I.look=s.op_Addition(a,s.op_Multiply(s.op_Multiply(s.up,i),.6)),Y.I.fov=58,Y.I.Snap(),Y.I.sharp=6;let h=0;this.fish.gameObject.SetActive(!0),this.fish.Bite(1),this.fish.fx.z=1;let r=1.5,l=!1;for(U.I.focus=new j(.5,.5,.3,.85);h<1.5;){let p=h/1.5;!l&&this.sp.unique>0&&p>.46&&(l=!0,E.I.Restore(a,this.Normal),A.Play("restore",1,1),a0.Buzz(200,255)),P.timeScale=p>.3&&p<.62?.13:1,h+=P.deltaTime;let f=4*i*p*(1-p)-this.len*.2;this.fish.transform.position=s.op_Addition(a,new s(b.Lerp(.6,-.4,p)*this.len*.4,f,b.Lerp(.5,-.3,p)));let v=b.Lerp(-62,50,p);if(this.fish.transform.rotation=M.Euler(v,-58+p*22,Math.sin(p*7)*16),this.fish.bend.x=Math.sin(p*9)*1.1,Y.I.look=s.op_Addition(a,s.op_Multiply(s.up,Math.max(.5,f*.92))),Y.I.fov=b.Lerp(58,43,Math.sin(p*3.1415927)),U.I.speed=.22,P.frameCount%2===0)for(let w=0;w<3;w++)G.I.Emit(0,s.op_Addition(this.fish.transform.position,s.op_Multiply(new s(this.R(-.5,.5),this.R(-.3,.3),this.R(-.5,.5)),this.len)),new s(this.R(-1.5,1.5),this.R(-1,2),this.R(-1.5,1.5)),new x(.85,.97,1,.95),this.R(.5,1.1),this.R(.01,.03)*(1+this.len*.35),0,-9.8,0,0);yield null}P.timeScale=1,U.I.speed=0,U.I.Kick(1,3)}static View(e,t,a){Y.I.pos=e.$c(),Y.I.look=t.$c(),Y.I.fov=a}static*Wait(e){for(;e>0;)e-=P.deltaTime,yield null}Update(){if(!this.Busy||!O(this.rod)||!this.rod.gameObject.activeSelf)return;if(this.lure.gameObject.activeSelf&&this.lureIn){this.lureBob=b.MoveTowards(this.lureBob,0,P.deltaTime*.8);let t=this.lure.position;t.y=E.I.Height(t.x,t.z)+.04-this.lureBob,this.lure.position=t.$c();let a=E.I.Normal(t.x,t.z);this.lure.rotation=M.FromToRotation(s.up,a.$c()),this.rod.target=s.op_Addition(t,s.op_Multiply(s.up,.3))}let e=Y.I.transform;this.rod.Tick(s.op_Addition(e.position,M.op_MultiplyV(M.Euler(0,e.eulerAngles.y,0),new s(b.Clamp(.3*q.width/Math.max(1,q.height),.12,.36)*1.45+.03,-.42,1.02))),e.rotation)}Take(){let e=this.fish;return this.fish=null,e}}class ns{constructor(){this.st=[]}$k0(e){return this.st.push(e),this}Step(){for(;this.st.length>0;){let e=this.st.at(-1);if(!Ct(e)){this.st.pop();continue}let t=Ai(e.Current,Bi);if(t==null)return;this.st.push(t)}}}class V extends c0{constructor(){super(),this.pad=null,this.reel=null,this.tap=null,this.root=null,this.castUi=null,this.fightUi=null,this.padKnob=null,this.needle=null,this.strike=null,this.mash=null,this.arrow=null,this.tensionFill=null,this.dist=null,this.big=null,this.sub=null,this.skill=null,this.mashTxt=null,this.castHint=null,this.reelTxt=null,this.stamFill=null,this.stamLag=null,this.tensBar=null,this.distDot=null,this.mashFill=null,this.reelImg=null,this.strikeRing=null,this.castFill=null,this.red=null,this.blind=null,this.ticks=null,this.bigT=0,this.lag=1,this.bigG=null,this.skillG=null,this.strikeR=0,this.skT=0}Build(e){this.root=_.Full(e,"Hud"),this.red=_.Img(this.root,_.Soft,new x(1,0,.1,0),V.Mid,c.zero,new c(100,100),!1),V.Stretch(this.red.rectTransform),this.red.sprite=null,this.blind=_.Img(this.root,null,new x(1,1,1,0),V.Mid,c.zero,c.zero,!1),V.Stretch(this.blind.rectTransform);let t=_.Full(this.root,"tap"),a=t.gameObject.AddComponent(M0);a.color=new x(0,0,0,0),this.tap=t.gameObject.AddComponent(F0),this.castUi=_.Full(this.root,"Cast");let o=_.Img(this.castUi,_.Pill,new x(.04,.06,.1,.72),V.Bot,new c(0,330),new c(760,74),!1);this.castFill=_.Img(o.transform,_.Pill,_.Cyan,new c(0,.5),new c(10,0),new c(60,54),!1),this.castFill.rectTransform.pivot=new c(0,.5),_.Img(o.transform,null,_.Yel,new c(0,.5),new c(660,0),new c(8,74),!1),this.castHint=_.Txt(this.castUi,"",50,x.white,V.Bot,new c(0,220),new c(980,90),!0,4),_.Outline(this.castHint,_.Ink,3),this.fightUi=_.Full(this.root,"Fight");let i=_.Img(this.fightUi,_.Pill,new x(.04,.06,.1,.78),V.Top,new c(0,-262),new c(900,54),!1);this.stamLag=V.Bar(i.transform,x.white,880),this.stamFill=V.Bar(i.transform,_.Hot,880),_.Txt(i.transform,"물고기 체력",28,x.white,V.Mid,c.zero,new c(800,50),!1,4),this.dist=_.Txt(this.fightUi,"",118,x.white,V.Top,new c(0,-372),new c(700,130),!0,4),_.Outline(this.dist,_.Ink,4);let n=_.Img(this.fightUi,_.Pill,new x(1,1,1,.25),new c(1,.5),new c(-46,130),new c(12,700),!1);this.distDot=_.Img(n.transform,_.Circle,_.Yel,V.Bot,c.zero,new c(46,46),!1);let h=_.Rect(this.fightUi,"Tension",V.Bot,new c(0,664),new c(960,110));_.Img(h,_.Round,new x(.04,.06,.1,.8),V.Mid,c.zero,new c(980,128),!1),this.ticks=new Array(42).fill(null);for(let m=0;m<42;m++){let k=8+7*e0.Rnd("tension",m);this.ticks[m]=_.Img(h,null,x.white,V.Mid,new c((m-20.5)*22.2,4),new c(k,84),!1)}_.Txt(h,"느슨",24,_.Mute,V.Mid,new c(-440,-88),new c(120,40),!1,4),_.Txt(h,"좋음",24,_.Green,V.Mid,new c(70,-88),new c(120,40),!1,4),_.Txt(h,"끊어짐!",24,_.Hot,V.Mid,new c(426,-88),new c(120,40),!1,4),this.needle=_.Img(h,_.Tri,_.Yel,V.Mid,new c(0,78),new c(50,50),!1).rectTransform,this.needle.localEulerAngles=new s(0,0,-90);let r=_.Rect(this.fightUi,"Pad",new c(0,0),new c(290,300),new c(580,640)),l=r.gameObject.AddComponent(M0);l.color=new x(0,0,0,0),this.pad=r.gameObject.AddComponent(F0),_.Img(r,_.Circle,new x(.04,.06,.1,.55),V.Mid,c.zero,new c(400,400),!1),_.Img(r,_.Ring,new x(1,1,1,.8),V.Mid,c.zero,new c(430,430),!1),this.padKnob=_.Img(r,_.Circle,x.white,V.Mid,c.zero,new c(150,150),!1).rectTransform,_.Txt(this.padKnob,"대",54,_.Ink,V.Mid,new c(0,2),new c(120,100),!0,4);let p=_.Rect(this.fightUi,"Reel",new c(1,0),new c(-240,300),new c(480,560)),f=p.gameObject.AddComponent(M0);f.color=new x(0,0,0,0),this.reel=p.gameObject.AddComponent(F0),_.Img(p,_.Circle,new x(0,0,0,.35),V.Mid,new c(0,-14),new c(390,390),!1),this.reelImg=_.Img(p,_.Circle,_.Hot,V.Mid,c.zero,new c(380,380),!1),_.Img(p,_.Ring,x.white,V.Mid,c.zero,new c(350,350),!1),this.reelTxt=_.Txt(p,"감기",100,x.white,V.Mid,new c(0,4),new c(320,140),!0,4),this.arrow=_.Rect(this.fightUi,"Arrow",V.Mid,new c(0,40),new c(300,300));for(let m=0;m<3;m++)_.Img(this.arrow,_.Tri,_.A(_.Yel,1-m*.28),V.Mid,new c(110-m*110,0),new c(170,170),!1);this.strike=_.Rect(this.fightUi,"Strike",V.Mid,new c(0,40),new c(560,560)),_.Img(this.strike,_.Circle,new x(1,.2,.3,.55),V.Mid,c.zero,new c(250,250),!1),_.Img(this.strike,_.Ring,x.white,V.Mid,c.zero,new c(300,300),!1),this.strikeRing=_.Img(this.strike,_.Ring,_.Yel,V.Mid,c.zero,new c(900,900),!1),_.Txt(this.strike,"강타!",92,x.white,V.Mid,c.zero,new c(300,120),!0,4),this.mash=_.Rect(this.root,"Mash",V.Mid,new c(0,-90),new c(900,240)),this.mashTxt=_.Txt(this.mash,"",96,_.Yel,V.Mid,new c(0,96),new c(1e3,150),!0,4),_.Outline(this.mashTxt,_.Ink,5);let v=_.Img(this.mash,_.Pill,new x(.04,.06,.1,.85),V.Mid,new c(0,-40),new c(860,96),!1);this.mashFill=V.Bar(v.transform,_.Yel,836),this.mashFill.rectTransform.sizeDelta=new c(836,72);let w=_.Rect(this.root,"Big",V.Mid,new c(0,330),new c(1060,260));this.bigG=_.Group(w),this.bigG.blocksRaycasts=!1,this.big=_.Txt(w,"",128,x.white,V.Mid,new c(0,30),new c(1060,190),!0,4),_.Outline(this.big,_.Ink,6),this.sub=_.Txt(w,"",46,x.white,V.Mid,new c(0,-84),new c(1e3,80),!1,4),_.Outline(this.sub,_.Ink,3);let g=_.Rect(this.root,"Skill",V.Top,new c(0,-500),new c(1080,104));this.skillG=_.Group(g),this.skillG.blocksRaycasts=!1,_.Img(g,null,_.A(_.Hot,.92),V.Mid,c.zero,new c(1200,92),!1),this.skill=_.Txt(g,"",54,x.white,V.Mid,c.zero,new c(1e3,90),!0,4),this.Hide()}static Stretch(e){e.anchorMin=c.zero,e.anchorMax=c.one,e.offsetMin=(e.offsetMax=c.zero).$c()}static Bar(e,t,a){let o=_.Img(e,_.Pill,t,new c(0,.5),new c(10,0),new c(a,34),!1);return o.rectTransform.pivot=new c(0,.5),o}static Fill(e,t,a){let o=e.rectTransform.sizeDelta.$c();o.x=Math.max(o.y,a*b.Clamp01(t)),e.rectTransform.sizeDelta=o.$c(),e.enabled=t>.004}Hide(){this.Show(!1),this.castUi.gameObject.SetActive(!1),this.fightUi.gameObject.SetActive(!1),this.mash.gameObject.SetActive(!1),this.bigG.alpha=0,this.skillG.alpha=0,this.Blind(0,x.white),this.Danger(0)}Show(e){this.root.gameObject.SetActive(e)}Cast(e,t){this.castUi.gameObject.SetActive(e),this.castHint.text=t}Power(e){V.Fill(this.castFill,e,740),this.castFill.color=(e>.84&&e<.94?_.Yel.$c():_.Cyan.$c()).$c()}Fight(e){this.fightUi.gameObject.SetActive(e),e&&(this.lag=1,this.Strike(!1),this.Arrow(c.zero))}Big(e,t,a,o){this.big.text=e,this.sub.text=t,this.big.color=Be(a??x.white),this.bigT=o,this.bigG.alpha=1,this.bigG.transform.localScale=new s(1.35,1.35,1)}Skill(e){this.skill.text=e,this.skillG.alpha=1,this.skT=1.9}SkillOff(){this.skT=0,this.skillG.alpha=0}Mash(e,t,a){if(this.mash.gameObject.SetActive(e),!e)return;this.mashTxt.text=t,V.Fill(this.mashFill,a,836);let o=1+.05*Math.sin(P.unscaledTime*30);this.mashTxt.transform.localScale=new s(o,o,1)}Strike(e){this.strike.gameObject.SetActive(e)}Arrow(e){let t=e.sqrMagnitude>.01;if(this.arrow.gameObject.SetActive(t),!t)return;this.arrow.localEulerAngles=new s(0,0,Math.atan2(e.y,e.x)*57.295776);let a=1+.13*Math.sin(P.unscaledTime*14);this.arrow.localScale=new s(a,a,1)}Blind(e,t){t=t.$c(),t.a=e,this.blind.color=t.$c(),this.blind.enabled=e>.003}Danger(e){this.red.color=new x(1,.02,.08,e),this.red.enabled=e>.003}ReelLook(e,t,a){this.reelTxt.text=e,this.reelImg.color=t.$c();let o=1-.06*a;this.reelImg.transform.localScale=new s(o,o,1)}Status(e,t,a,o,i){this.lag=b.MoveTowards(this.lag,e,P.deltaTime*.25),V.Fill(this.stamFill,e,880),V.Fill(this.stamLag,Math.max(this.lag,e),880),this.stamFill.color=(e<.35?_.Yel.$c():_.Hot.$c()).$c(),this.dist.text=k0(t,"0.0")+"m",this.distDot.rectTransform.anchoredPosition=new c(0,700*b.Clamp01(t/a)),this.padKnob.anchoredPosition=c.op_Multiply(i,130);for(let n=0;n<this.ticks.length;n++){let h=n/(this.ticks.length-1),r=(h<.3?_.C(8359075,1):(h<.78?_.Green.$c():(h<.9?_.Yel.$c():_.Hot.$c()).$c()).$c()).$c(),l=h<=o;r.a=l?1:.2,this.ticks[n].color=r.$c();let p=l?84+(o>.8?14*Math.sin(P.unscaledTime*46+n):0):60,f=this.ticks[n].rectTransform.sizeDelta.$c();f.y=p,this.ticks[n].rectTransform.sizeDelta=f.$c()}this.needle.anchoredPosition=new c(b.Lerp(-455,455,b.Clamp01(o)),80)}Update(){let e=P.unscaledDeltaTime;this.bigT-=e,this.bigT<0&&(this.bigG.alpha=b.MoveTowards(this.bigG.alpha,0,e*5));let t=this.bigG.transform,a=b.Lerp(t.localScale.x,1,1-Math.exp(-e*16));t.localScale=new s(a,a,1),this.skT-=e,this.skT<0&&(this.skillG.alpha=b.MoveTowards(this.skillG.alpha,0,e*5)),this.strike.gameObject.activeSelf&&(this.strikeRing.rectTransform.sizeDelta=c.op_Multiply(new c(1,1),b.Lerp(300,1e3,this.strikeR)),this.strikeRing.color=(this.strikeR<.16?_.Green.$c():_.Yel.$c()).$c())}}class ce extends c0{constructor(){super(),this.rodMesh=null,this.lineMesh=null,this.v=h0(270,()=>new s),this.nn=h0(270,()=>new s),this.lv=h0(62,()=>new s),this.lc=h0(62,()=>new x),this.lineMat=null,this.handle=null,this.reel=null,this.line=null,this.aim=new c,this.bend=0,this.spin=0,this.tension=0,this.target=new s,this.lineOn=!1,this.aimNow=new c,this.bendNow=0,this.vel=0,this.reelAng=0,this.cam=null,this.Tip=new s}Init(e){this.cam=e,this.gameObject.layer=4;let t=E.Sh("Fish"),a=new A0(t);a.SetVector("_Swim",j.zero),a.SetVector("_Fx",new j(0,0,.5,0)),this.rodMesh=F(new K0,w=>{w.name="Rod"}),this.rodMesh.MarkDynamic();let o=h0(this.v.length,()=>new x),i=h0(this.v.length,()=>new j),n=h0(this.v.length,()=>new j),h=h0(this.v.length,()=>new j),r=[];for(let w=0;w<=26;w++)for(let g=0;g<=9;g++){let m=w*10+g,k=w/26,B=w%5===0&&w>1,S=w>3&&w<9&&w%2===0;if(o[m]=B?new x(1,.82,.2,1):S?new x(.95,.96,.98,1):x.Lerp(new x(.05,.06,.09,1),new x(1,.16,.28,1),b.SmoothStep(0,1,k*1.5-.4)),n[m]=new j(B?.9:.25,.88,0,0),i[m]=new j(0,0,0,k>.96?2:0),w<26&&g<9){let R=m+9+1;r.push(m),r.push(m+1),r.push(R),r.push(m+1),r.push(R+1),r.push(R)}}this.Shape(),this.rodMesh.vertices=this.v,this.rodMesh.normals=this.nn,this.rodMesh.colors=o,this.rodMesh.SetUVs(0,i),this.rodMesh.SetUVs(1,n),this.rodMesh.SetUVs(2,h),this.rodMesh.triangles=r.slice(),this.rodMesh.bounds=new Q0(s.zero,new s(50,50,50)),this.gameObject.AddComponent(D0).sharedMesh=this.rodMesh,this.gameObject.AddComponent(H0).sharedMaterial=a;let l=0,p=$0.Reel(N(()=>l,w=>{l=w}));this.reel=ce.Part("Reel",ce.Sub(p,0,l),a,this.transform),this.handle=ce.Part("Handle",ce.Sub(p,l,p.v.length),a,this.reel),this.handle.localPosition=new s(0,-.13,.03),this.line=new b0("Line",[]),this.line.layer=4,this.lineMesh=F(new K0,w=>{w.name="Line"}),this.lineMesh.MarkDynamic(),this.lineMat=new A0(E.Sh("Line"));let f=[],v=[];for(let w=0;w<=30;w++)if(v.push(new c(w/30,0)),v.push(new c(w/30,1)),w<30){let g=w*2;f.push(g),f.push(g+1),f.push(g+2),f.push(g+2),f.push(g+1),f.push(g+3)}this.lineMesh.vertices=this.lv,this.lineMesh.colors=this.lc,this.lineMesh.SetUVs(0,v),this.lineMesh.triangles=f.slice(),this.lineMesh.bounds=new Q0(s.zero,new s(2e3,2e3,2e3)),this.line.AddComponent(D0).sharedMesh=this.lineMesh,this.line.AddComponent(H0).sharedMaterial=this.lineMat}static Sub(e,t,a){let o=new D;for(let i=t;i<a;i++)o.v.push(e.v[i].$c()),o.n.push(e.n[i].$c()),o.c.push(e.c[i].$c()),o.uv0.push(e.uv0[i].$c()),o.uv1.push(e.uv1[i].$c()),o.uv2.push(e.uv2[i].$c());for(let i=0;i<e.t.length;i+=3)if(e.t[i]>=t&&e.t[i]<a)for(let n=0;n<3;n++)o.t.push(e.t[i+n]-t);return o.ToMesh("Reel")}static Part(e,t,a,o){let i=new b0(e,[]);return i.layer=4,i.transform.SetParent(o,!1),i.AddComponent(D0).sharedMesh=t,i.AddComponent(H0).sharedMaterial=a,i.transform}Shape(){let e=this.lineOn?this.transform.InverseTransformDirection(s.op_Subtraction(this.target,this.transform.position).normalized):new s(0,-.15,.9),t=s.op_Subtraction(e,s.op_Multiply(s.forward,e.z)),a=2.55,o=s.zero,i=s.forward;for(let n=0;n<=26;n++){let h=n/26,r=b.Lerp(.0165,.0035,Math.pow(h,.8))*(n%5===0&&n>1?1.35:1);i=s.op_Addition(s.op_Addition(s.op_Addition(s.forward,s.op_Multiply(t,this.bendNow*1.9*h*h)),s.op_Multiply(s.down,.035*h*h)),s.op_Multiply(s.back,this.bendNow*.35*h*h*h)).normalized;let l=s.Cross(s.up,i.$c()).normalized,p=s.Cross(i.$c(),l.$c());for(let f=0;f<=9;f++){let v=f*3.1415927*2/9,w=s.op_Addition(s.op_Multiply(l,Math.cos(v)),s.op_Multiply(p,Math.sin(v))),g=n*10+f;this.v[g]=s.op_Addition(o,s.op_Multiply(w,r)),this.nn[g]=w.$c()}n<26&&(o=s.op_Addition(o,s.op_Multiply(i,a/26)))}this.Tip=this.transform.TransformPoint(o.$c())}Tick(e,t){let a=P.deltaTime;this.aimNow=c.Lerp(this.aimNow.$c(),this.aim.$c(),1-Math.exp(-a*9));let o=(b.Clamp01(this.bend)-this.bendNow)*190-this.vel*15;this.vel+=o*a,this.bendNow=b.Clamp(this.bendNow+this.vel*a,-.35,1.2),this.transform.position=e.$c(),this.transform.rotation=M.op_Multiply(M.Euler(0,t.eulerAngles.y,0),M.Euler(-23-this.aimNow.y*20,-4+this.aimNow.x*26,0)),this.reelAng+=this.spin*a*900,this.handle.localRotation=M.Euler(this.reelAng,0,0),this.Shape(),this.rodMesh.vertices=this.v,this.rodMesh.normals=this.nn,this.Line()}Line(){if(this.line.SetActive(this.lineOn),!this.lineOn)return;let e=this.Tip.$c(),t=this.target.$c(),a=s.op_Subtraction(t,e).magnitude,o=Math.min(3.2,a*.1)*(1-b.Clamp01(this.tension*1.7)),i=Math.max(0,this.tension-.55)*.1,n=x.Lerp(new x(.92,1,1,.85),new x(1,.12,.16,1),b.Clamp01((this.tension-.55)*2.3));for(let h=0;h<=30;h++){let r=h/30,l=s.Lerp(e.$c(),t.$c(),r);l.y-=o*4*r*(1-r),l=s.op_Addition(l,s.op_Multiply(s.op_Multiply(s.op_Multiply(s.op_Multiply(s.op_Multiply(s.op_Multiply(this.cam.right,Math.sin(P.time*95+r*21)),i),4),r),1-r),.5));let p=s.op_Subtraction(t,e),f=s.op_Multiply(s.Cross(p.$c(),s.op_Subtraction(this.cam.position,l)).normalized,.0045+s.op_Subtraction(l,this.cam.position).magnitude*95e-5);this.lv[h*2]=s.op_Subtraction(l,f),this.lv[h*2+1]=s.op_Addition(l,f),this.lc[h*2]=(this.lc[h*2+1]=n.$c()).$c()}this.lineMesh.vertices=this.lv,this.lineMesh.colors=this.lc}OnEnable(){O(this.line)&&this.line.SetActive(this.lineOn)}OnDisable(){O(this.line)&&this.line.SetActive(!1)}}class as{constructor(){this.code=null,this.name="",this.category="",this.quantity="",this.dimension="",this.source="",this.sp=null,this.cm=new s,this.sure=!1,this.typed=!1,this.err=be.$z()}}class U0{constructor(){this.all=null,this.classifier=null}$k0(e){return this.all=e,this.classifier=new i0().$k0(e),this}ByName(e){return this.all.find((t=>t.name===e))??null}ByProduct(e){return this.all.find((t=>t.product===e))??null}*Resolve(e,t){let a=F(new as,n=>{n.code=e}),o=I.Product(e);if(o!=null){let n=this.ByName(o.species);if(n!=null){a.sp=n,a.name=o.name,a.category=o.category,a.cm=new s(o.x,o.y,o.z),a.source="기록",a.sure=!0,t(a);return}}let i=null;if(e0.IsStoreInternal(e)||(yield s0.Product(e,(n=>i=n))),i!=null&&i.found){if(a.name=i.name,a.category=i.category,a.quantity=i.quantity,a.dimension=i.dimension,e0.IsBook(e)){let n=null;for(const h of this.classifier.Rank(a.name,a.category,12))if(h.sp.category==="책·미디어"){n=h.sp;break}this.Finish(a,n??this.ByProduct("책"),!0,i.source)}else this.Match(a,i.source);if(a.sure){t(a);return}}if(e0.IsMagazine(e)){a.name="잡지",this.Finish(a,this.ByProduct("잡지"),!0,"ISSN"),t(a);return}if(e0.IsBook(e)){this.Finish(a,this.ByProduct("책"),!0,"ISBN"),t(a);return}t(a)}*Get(e,t){{let a=j0.Get(e);a.timeout=7,a.SetRequestHeader("User-Agent","BarcodeSea/1.0 (Unity mobile game)"),a.SetRequestHeader("Accept","application/json"),yield a.SendWebRequest(),a.result===1&&t(a.downloadHandler.text)}}static Parse(e,t){try{return ue.FromJson(e,t)}catch{return null}}*Kfda(e){let t=null;if(yield this.Get("http://openapi.foodsafetykorea.go.kr/api/"+j0.EscapeURL(I.D.kfdaKey.trim())+"/I2570/json/1/1/BRCD_NO="+(e.code??""),(i=>t=i)),t==null)return;let a=U0.Parse(us,t);if(a==null||a.I2570==null||a.I2570.row==null||a.I2570.row.length===0)return;let o=a.I2570.row[0];e.name=o.PRDT_NM,e.category=(o.PRDLST_NM??"")+" "+(o.HRNK_PRDLST_NM??""),this.Match(e,"식품안전나라")}*Off(e){let t=null;if(yield this.Get("https://world.openfoodfacts.org/api/v2/product/"+(e.code??"")+"?product_type=all&fields=product_name,product_name_ko,generic_name,brands,quantity,categories,categories_tags",(h=>t=h)),t==null)return;let a=U0.Parse(os,t);if(a==null||a.product==null)return;let o=a.product,i=o.product_name_ko?o.product_name_ko:o.product_name;if(!i&&!o.categories)return;e.name=i||o.generic_name,e.quantity=o.quantity;let n="";if(o.categories_tags!=null)for(let h=Math.max(0,o.categories_tags.length-3);h<o.categories_tags.length;h++)n=n+(" "+E0.Replace(o.categories_tags[h],"^[a-z]{2}:","").replaceAll("-"," "));e.category=n.length>0?n:o.categories,this.Match(e,"Open Food Facts")}*Upc(e){let t=null;if(yield this.Get("https://api.upcitemdb.com/prod/trial/lookup?upc="+(e.code??""),(i=>t=i)),t==null)return;let a=U0.Parse(rs,t);if(a==null||a.items==null||a.items.length===0)return;let o=a.items[0];e.name=o.title,e.category=U0.Last(o.category),e.dimension=o.dimension,e.quantity=o.size,this.Match(e,"UPCitemdb")}*Book(e){let t=null;yield this.Get("https://www.googleapis.com/books/v1/volumes?q=isbn:"+(e.code??""),(n=>t=n)),e.name="책";let a="",o=t==null?null:U0.Parse(cs,t);if(o!=null&&o.items!=null&&o.items.length>0&&o.items[0].volumeInfo!=null){let n=o.items[0].volumeInfo;e.name=n.title,n.categories!=null&&(a=n.categories.join(" "))}let i=null;for(const n of this.classifier.Rank(e.name,a,12))if(n.sp.category==="책·미디어"){i=n.sp;break}this.Finish(e,i??this.ByProduct("책"),!0,"ISBN")}static Last(e){if(!e)return"";let t=e.split(">");return t.length>=2?(t[t.length-2]??"")+" "+(t[t.length-1]??""):e}Match(e,t){let a=this.classifier.Rank(e.name,e.category,1);a.length>0?this.Finish(e,a[0].sp,a[0].score>=3,t):e.source=t}Finish(e,t,a,o){e.sp=t,e.sure=a&&t!=null,e.source=o,t!=null&&(e.cm=i0.RealSize(t,e.name,e.quantity,e.dimension))}static Remember(e,t){I.SetProduct(F(new hi,a=>{a.code=e.code,a.name=e.name,a.category=e.category,a.species=e.sp.name,a.x=e.cm.x,a.y=e.cm.y,a.z=e.cm.z,a.byUser=t,a.typed=e.typed,a.source=e.source}))}}class os{constructor(){this.product=null}static $meta={product:()=>hs}}class hs{constructor(){this.product_name=null,this.product_name_ko=null,this.generic_name=null,this.brands=null,this.quantity=null,this.categories=null,this.categories_tags=null}static $meta={product_name:"s",product_name_ko:"s",generic_name:"s",brands:"s",quantity:"s",categories:"s",categories_tags:["s"]}}class rs{constructor(){this.items=null}static $meta={items:[()=>ls]}}class ls{constructor(){this.title=null,this.category=null,this.dimension=null,this.size=null}static $meta={title:"s",category:"s",dimension:"s",size:"s"}}class cs{constructor(){this.items=null}static $meta={items:[()=>_s]}}class _s{constructor(){this.volumeInfo=null}static $meta={volumeInfo:()=>ps}}class ps{constructor(){this.title=null,this.categories=null}static $meta={title:"s",categories:["s"]}}class us{constructor(){this.I2570=null}static $meta={I2570:()=>fs}}class fs{constructor(){this.row=null}static $meta={row:[()=>ds]}}class ds{constructor(){this.PRDT_NM=null,this.PRDLST_NM=null,this.HRNK_PRDLST_NM=null,this.HTRK_PRDLST_NM=null}static $meta={PRDT_NM:"s",PRDLST_NM:"s",HRNK_PRDLST_NM:"s",HTRK_PRDLST_NM:"s"}}class F0 extends c0{constructor(){super(),this.down=null,this.drag=null,this.up=null,this.held=!1,this.start=new c,this.now=new c}static get K(){return 1080/Math.max(1,q.width)}OnPointerDown(e){this.held=!0,this.start=(this.now=c.op_Multiply(e.position,F0.K)).$c(),this.down!=null&&this.down(this.now)}OnDrag(e){this.now=c.op_Multiply(e.position,F0.K),this.drag!=null&&this.drag(c.op_Subtraction(this.now,this.start))}OnPointerUp(e){this.now=c.op_Multiply(e.position,F0.K),this.held=!1,this.up!=null&&this.up(c.op_Subtraction(this.now,this.start))}OnDisable(){this.held=!1}}class ms extends c0{constructor(){super(),this.s=1,this.to=1}OnPointerDown(e){this.to=.93}OnPointerUp(e){this.to=1}OnDisable(){this.to=this.s=1,this.transform.localScale=s.one}Update(){Math.abs(this.s-this.to)<.001||(this.s=b.Lerp(this.s,this.to,1-Math.exp(-P.unscaledDeltaTime*28)),this.transform.localScale=new s(this.s,this.s,1))}}class _{constructor(){}static C(e,t){return new x((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t)}static A(e,t){return e=e.$c(),e.a=t,e.$c()}static Boot(){if(_.Title=oe.Load(Pe,"BSea/Fonts/BlackHanSans-Regular"),_.Body=oe.Load(Pe,"BSea/Fonts/Pretendard-Bold"),!O(we.current)){let o=new b0("EventSystem",[]);o.AddComponent(we),o.AddComponent(Fi)}let e=new b0("Canvas",[]),t=e.AddComponent(_t);t.renderMode=0;let a=e.AddComponent(Vi);return a.uiScaleMode=0,a.referenceResolution=new c(1080,1920),a.matchWidthOrHeight=0,e.AddComponent(Ui),_.round=_.Shape(96,34,((o,i)=>_.Box(o,i,.5,.34))),_.pill=_.Shape(128,63,((o,i)=>_.Box(o,i,.5,.5))),_.circle=_.Shape(128,0,((o,i)=>.5-Math.sqrt(o*o+i*i))),_.ring=_.Shape(256,0,((o,i)=>.035-Math.abs(Math.sqrt(o*o+i*i)-.46))),_.tri=_.Shape(96,0,((o,i)=>Math.min(o+.34,.5*(.38-o)-Math.abs(i))*.9)),_.soft=_.Tex(64,64,((o,i)=>new x(1,1,1,b.SmoothStep(0,1,1-2*Math.sqrt(o*o+i*i)))),0),_.grad=_.Tex(4,64,((o,i)=>new x(1,1,1,Math.pow(b.Clamp01(.5-i),1.3))),0),t}static Box(e,t,a,o){let i=Math.max(0,Math.abs(e)-a+o),n=Math.max(0,Math.abs(t)-a+o);return o-Math.sqrt(i*i+n*n)}static Shape(e,t,a){return _.Tex(e,e,((o,i)=>new x(1,1,1,b.Clamp01(a(o,i)*e))),t)}static Tex(e,t,a,o){let i=new de(e,t,0,!1),n=h0(Math.imul(e,t),()=>new te);for(let h=0;h<t;h++)for(let r=0;r<e;r++)n[Math.imul(h,e)+r]=te.op_Implicit_Color32(a((r+.5)/e-.5,(h+.5)/t-.5));return i.SetPixels32(n),i.wrapMode=0,i.Apply(),$e.Create(i,new ee(0,0,e,t),new c(.5,.5),100,0,0,new j(o,o,o,o))}static get Round(){return _.round}static get Pill(){return _.pill}static get Circle(){return _.circle}static get Ring(){return _.ring}static get Soft(){return _.soft}static get Tri(){return _.tri}static get Fade(){return _.grad}static Barcode(e,t,a){let o=e0.Modules(e),i=6,n=618,h=new de(n,4,0,!1),r=h0(n*4,()=>new te);for(let l=0;l<r.length;l++){let p=(l%n/6|0)-4;r[l]=te.op_Implicit_Color32(p>=0&&p<95&&o[p]>.5?t.$c():a.$c())}return h.SetPixels32(r),h.filterMode=0,h.wrapMode=0,h.Apply(),$e.Create(h,new ee(0,0,n,4),new c(.5,.5),100,0,0,new j)}static Rect(e,t,a,o,i){let h=new b0(t,[N0]).transform;return h.SetParent(e,!1),h.anchorMin=(h.anchorMax=a.$c()).$c(),h.pivot=new c(.5,.5),h.anchoredPosition=o.$c(),h.sizeDelta=i.$c(),h}static Full(e,t){let a=_.Rect(e,t,new c(.5,.5),c.zero,c.zero);return a.anchorMin=c.zero,a.anchorMax=c.one,a.offsetMin=(a.offsetMax=c.zero).$c(),a}static Img(e,t,a,o,i,n,h){let l=_.Rect(e,"img",o,i,n).gameObject.AddComponent(M0);return l.sprite=t,l.color=a.$c(),l.raycastTarget=h,(Ye(t,_.round)||Ye(t,_.pill))&&(l.type=1),l}static Txt(e,t,a,o,i,n,h,r,l){let f=_.Rect(e,"txt",i,n,h).gameObject.AddComponent(le);return f.font=r?_.Title:_.Body,f.text=r?t.replaceAll("·","/"):t,f.fontSize=a,f.color=o.$c(),f.alignment=l,f.raycastTarget=!1,f.horizontalOverflow=0,f.verticalOverflow=1,f.resizeTextForBestFit=!0,f.resizeTextMaxSize=a,f.resizeTextMinSize=Math.max(18,a/2|0),f}static Outline(e,t,a){let o=e.gameObject.AddComponent(Jt);o.effectColor=t.$c(),o.effectDistance=new c(a,-a)}static Btn(e,t,a,o,i,n,h,r,l,p){a=a.$c(),o=o.$c(),i=i.$c(),n=n.$c(),h=h.$c();let f=_.Img(e,_.round,new x(0,0,0,.28),i,c.op_Addition(n,new c(0,-8)),h,!1),v=_.Img(e,_.round,a,i,n,h,!0),w=v.gameObject.AddComponent(De);return w.transition=0,v.gameObject.AddComponent(ms),w.onClick.AddListener(()=>{A.Play("click",.7,1),a0.Buzz(12,90),r()}),_.Txt(v.transform,t,l,o,new c(.5,.5),new c(0,2),new c(h.x-36,h.y-12),p,4),w}static Group(e){return e.gameObject.AddComponent(Qt)}static Input(e,t,a,o,i,n){let h=_.Img(e,_.round,x.white,a,o,i,!0),r=h.gameObject.AddComponent(He),l=_.Txt(h.transform,"",44,_.Ink,new c(.5,.5),c.zero,new c(i.x-60,i.y-20),!1,3),p=_.Txt(h.transform,t,40,_.Mute,new c(.5,.5),c.zero,new c(i.x-60,i.y-20),!1,3);return l.resizeTextForBestFit=!1,l.supportRichText=!1,l.horizontalOverflow=1,r.targetGraphic=h,r.textComponent=l,r.placeholder=p,r.contentType=n,r.lineType=0,r}static Stars(e){return"★".repeat(b.Clamp(e,1,5))}static Len(e){return e<1?k0(e*100,"0.0")+"cm":k0(e,"0.00")+"m"}static Kg(e){return e<1?k0(e*1e3,"0")+"g":e<1e3?k0(e,"0.0")+"kg":k0(e/1e3,"0.00")+"t"}}class G extends c0{constructor(){super(),this.ps=h0(900,()=>ke.$z()),this.count=0,this.mesh=null,this.cam=null,this.vb=h0(3600,()=>new s),this.cb=h0(3600,()=>new x),this.ub=h0(3600,()=>new j),this.rnd=new Se(3)}Init(e){G.I=this,this.cam=e,this.gameObject.layer=4,this.mesh=F(new K0,a=>{a.name="Fx"}),this.mesh.MarkDynamic();let t=new Array(5400).fill(0);for(let a=0;a<900;a++){let o=a*6,i=a*4;t[o]=i,t[o+1]=i+1,t[o+2]=i+2,t[o+3]=i+2,t[o+4]=i+1,t[o+5]=i+3}this.mesh.vertices=this.vb,this.mesh.colors=this.cb,this.mesh.SetUVs(0,this.ub),this.mesh.triangles=t,this.mesh.bounds=new Q0(s.zero,new s(5e3,5e3,5e3)),this.gameObject.AddComponent(D0).sharedMesh=this.mesh,this.gameObject.AddComponent(H0).sharedMaterial=new A0(E.Sh("Particle"))}R(e,t){return e+(t-e)*this.rnd.NextDouble()}Dir(){let e=this.R(-1,1),t=this.R(0,6.2832),a=Math.sqrt(1-e*e);return new s(a*Math.cos(t),e,a*Math.sin(t))}Emit(e,t,a,o,i,n,h,r,l,p){this.count>=900||(this.ps[this.count++]=new ke(t.$c(),a.$c(),o.$c(),i,i,n,h,r,l,this.R(0,6.28),p,this.R(0,1),e))}Clear(){this.count=0}Splash(e,t,a){for(let o=0;o<a;o++){let i=this.R(0,6.2832),n=this.R(1.5,6)*Math.sqrt(t);this.Emit(0,s.op_Addition(e,s.op_Multiply(s.op_Multiply(new s(Math.cos(i),0,Math.sin(i)),this.R(0,.4)),t)),new s(Math.cos(i)*this.R(.4,2.2)*t,n,Math.sin(i)*this.R(.4,2.2)*t),G.Water,this.R(.5,1.2)*Math.sqrt(t),this.R(.018,.065)*t,0,-9.8,0,0)}for(let o=0;o<(a/4|0);o++){let i=this.Dir();this.Emit(4,s.op_Addition(e,s.op_Multiply(s.op_Multiply(i,.4),t)),s.op_Multiply(new s(i.x*1.4,this.R(.4,1.8),i.z*1.4),Math.sqrt(t)),new x(.95,.99,1,.38),this.R(.4,.8),this.R(.25,.55)*t,.8*t,-1.5,1.2,this.R(-1,1))}O(E.I)&&E.I.Ripple(e,b.Clamp(t,.3,2.2))}Spray(e,t,a){for(let o=0;o<3;o++){let i=s.op_Multiply(this.Dir(),.8);this.Emit(0,e,s.op_Multiply(s.op_Addition(s.op_Addition(t,i),s.op_Multiply(s.up,this.R(1,3))),a),G.Water,this.R(.3,.7),this.R(.02,.07)*a,0,-9.8,0,0)}this.Emit(4,e,s.op_Multiply(new s(this.R(-.5,.5),this.R(.5,1.2),this.R(-.5,.5)),a),G.Foam,this.R(.3,.6),.3*a,1*a,-1,1,1)}Burst(e,t,a,o){for(let i=0;i<o;i++){let n=this.Dir();this.Emit(1,e,s.op_Multiply(s.op_Multiply(n,this.R(2,9)),a),t,this.R(.25,.7),this.R(.05,.16)*a,0,-2,2.5,0)}this.Emit(5,e,s.zero,t,.45,.4*a,7*a,0,0,0),this.Emit(6,e,s.zero,x.Lerp(t.$c(),x.white,.5),.35,1.6*a,3*a,0,0,0)}Bars(e,t,a,o){for(let i=0;i<o;i++){let n=this.Dir();n.y=Math.abs(n.y),this.Emit(3,s.op_Addition(e,s.op_Multiply(s.op_Multiply(n,.3),a)),s.op_Multiply(s.op_Multiply(n,this.R(2,7)),a),i%3===0?t.$c():i%3===1?new x(.03,.03,.05,1):new x(.95,.97,1,1),this.R(.6,1.3),this.R(.05,.13)*a,0,-7,.6,this.R(-9,9))}}Bubbles(e,t,a){for(let o=0;o<a;o++){let i=this.Dir();this.Emit(2,s.op_Addition(e,s.op_Multiply(i,t)),new s(i.x*.3,this.R(.5,1.6),i.z*.3),new x(.8,.95,1,.8),this.R(.8,2),this.R(.03,.12)*t,.02,.4,.5,0)}}LateUpdate(){let e=P.deltaTime,t=this.cam.right,a=this.cam.up,o=0;for(let i=0;i<this.count;i++){let n=this.ps[i].$c();if(n.life-=e,n.life<=0){this.ps[i--]=this.ps[--this.count].$c();continue}n.v.y+=n.grav*e,n.v=s.op_Multiply(n.v,Math.exp(-n.drag*e)),n.p=s.op_Addition(n.p,s.op_Multiply(n.v,e)),n.size+=n.grow*e,n.rot+=n.spin*e,this.ps[i]=n.$c();let h=n.life/n.max,r=n.c.$c();r.a*=b.Clamp01((s.op_Subtraction(n.p,this.cam.position).magnitude-.35)/(n.size*11+.4)),r.a*=n.k===0||n.k===3?Math.min(1,h*4):h;let l=Math.cos(n.rot),p=Math.sin(n.rot),f=n.size,v=n.size,w=s.op_Addition(s.op_Multiply(t,l),s.op_Multiply(a,p)),g=s.op_Subtraction(s.op_Multiply(a,l),s.op_Multiply(t,p));if(n.k===3)f*=.28,v*=1.9;else if(n.k===0||n.k===1){let B=n.v.magnitude;if(B>.5){let S=s.op_Multiply(n.v,1/B);S=s.op_Addition(s.op_Multiply(t,s.Dot(S.$c(),t.$c())),s.op_Multiply(a,s.Dot(S.$c(),a.$c())));let R=S.magnitude;R>.15&&(g=s.op_Multiply(S,1/R),w=s.op_Subtraction(s.op_Multiply(t,s.Dot(g.$c(),a.$c())),s.op_Multiply(a,s.Dot(g.$c(),t.$c()))),v*=1+Math.min(n.k===1?5:2.2,B*.28*R))}}else(n.k===5||n.k===2)&&(w=t.$c(),g=a.$c());let m=o*4;w=s.op_Multiply(w,f),g=s.op_Multiply(g,v),this.vb[m]=s.op_Subtraction(s.op_Subtraction(n.p,w),g),this.vb[m+1]=s.op_Addition(s.op_Subtraction(n.p,w),g),this.vb[m+2]=s.op_Subtraction(s.op_Addition(n.p,w),g),this.vb[m+3]=s.op_Addition(s.op_Addition(n.p,w),g);let k=n.k+.01;for(let B=0;B<4;B++)this.cb[m+B]=r.$c(),this.ub[m+B]=new j(B/2|0,B%2,k,n.seed);o++}for(let i=o*4;i<3600&&(this.vb[i].x!==0||this.vb[i].y!==0||this.vb[i].z!==0);i++)this.vb[i]=s.zero;this.mesh.vertices=this.vb,this.mesh.colors=this.cb,this.mesh.SetUVs(0,this.ub)}}class ke{constructor(e,t,a,o,i,n,h,r,l,p,f,v,w){this.p=e,this.v=t,this.c=a,this.life=o,this.max=i,this.size=n,this.grow=h,this.grav=r,this.drag=l,this.rot=p,this.spin=f,this.seed=v,this.k=w}static $z(){return new ke(new s,new s,new x,0,0,0,0,0,0,0,0,0,0)}$c(){return new ke(this.p.$c(),this.v.$c(),this.c.$c(),this.life,this.max,this.size,this.grow,this.grav,this.drag,this.rot,this.spin,this.seed,this.k)}}class U extends c0{constructor(){super(),this.bloom=.85,this.vignette=.55,this.speed=0,this.flash=0,this.warp=0,this.aberration=.4,this.black=0,this.focus=new j(.5,.5,.4,0),this.levels=5,this.mat=null}Awake(){U.I=this,this.mat=new A0(oe.Load(r0,"BSea/Shaders/Post"))}Update(){let e=P.unscaledDeltaTime;this.flash=Math.max(0,this.flash-e*3.2),this.aberration=b.Lerp(this.aberration,.35,1-Math.exp(-e*4))}Kick(e,t){this.flash=Math.max(this.flash,e),this.aberration=Math.max(this.aberration,t)}OnRenderImage(e,t){if(!O(this.mat)){q0.Blit(e,t);return}let a=new Array(8).fill(null),o=e.width/2|0,i=e.height/2|0,n=b.Clamp(this.levels,2,7),h=e;for(let S=0;S<n;S++)a[S]=z0.GetTemporary(Math.max(2,o),Math.max(2,i),0,0),a[S].filterMode=1,q0.Blit(h,a[S],this.mat,S===0?0:1),h=a[S],o=o/2|0,i=i/2|0;for(let S=n-2;S>=0;S--)q0.Blit(a[S+1],a[S],this.mat,2);let r=E.I,l=O(r)&&r.Quality>.5,p=null,f=null,v=null,w=null,g=0,m=s.zero,k=e.width,B=e.height;if(this.focus.w>.001&&(p=U.Tmp(k/2|0,B/2|0),f=U.Tmp(k/4|0,B/4|0),v=U.Tmp(k/5|0,B/5|0),q0.Blit(e,p,this.mat,1),q0.Blit(p,f,this.mat,1),q0.Blit(f,v,this.mat,1),this.mat.SetTexture("_BlurTex",v)),l){let S=Y.I.cam,R=(r.Under?new s(.12,1,.5).normalized:r.pal.dir.$c()).$c(),L=s.Dot(S.transform.forward,R.$c());L>.12&&(m=S.WorldToViewportPoint(s.op_Addition(S.transform.position,s.op_Multiply(R,200))),g=b.Clamp01((L-.12)*2.2)*(r.Under?.55:.42),this.mat.SetVector("_PSun",new j(m.x,m.y,g,0)),w=U.Tmp(k/4|0,B/4|0),q0.Blit(e,w,this.mat,4),this.mat.SetTexture("_RayTex",w))}this.mat.SetVector("_PSun",new j(m.x,m.y,g,0)),this.mat.SetVector("_PP3",this.focus.$c()),this.mat.SetTexture("_BloomTex",a[0]),this.mat.SetVector("_PP",new j(this.bloom*.34,this.vignette,this.speed,this.flash)),this.mat.SetVector("_PP2",new j(this.warp,this.aberration,e.width/e.height,this.black)),q0.Blit(e,t,this.mat,3);for(let S=0;S<n;S++)z0.ReleaseTemporary(a[S]);O(p)&&(z0.ReleaseTemporary(p),z0.ReleaseTemporary(f),z0.ReleaseTemporary(v)),O(w)&&z0.ReleaseTemporary(w)}static Tmp(e,t){let a=z0.GetTemporary(Math.max(2,e),Math.max(2,t),0,0);return a.filterMode=1,a}}class gs extends c0{constructor(){super(),this.cam=null,this.rt=null}Render(e){let t=E.I;if(!O(t)||t.Under||t.Quality<.5){r0.SetGlobalVector("_BMir",j.zero);return}O(this.cam)||(this.cam=this.gameObject.AddComponent(Ft),this.cam.enabled=!1,this.cam.clearFlags=0,this.cam.backgroundColor=x.black,this.cam.allowHDR=!0,this.cam.allowMSAA=!1,this.cam.cullingMask=-17);let a=Math.max(64,q.width*2/5|0),o=Math.max(64,q.height*2/5|0);(!O(this.rt)||this.rt.width!==a||this.rt.height!==o)&&(O(this.rt)&&(this.rt.Release(),K.Destroy(this.rt)),this.rt=F(new z0(a,o,16,0),r=>{r.filterMode=1,r.wrapMode=0}),this.cam.targetTexture=this.rt,r0.SetGlobalTexture("_BMirTex",this.rt));let i=V0.identity;i.m11=-1;let n=e.transform.position,h=e.transform.forward;this.cam.nearClipPlane=e.nearClipPlane,this.cam.farClipPlane=e.farClipPlane,this.cam.fieldOfView=e.fieldOfView,this.transform.position=new s(n.x,-n.y,n.z),this.transform.rotation=M.LookRotation(new s(h.x,-h.y,h.z),s.up),this.cam.worldToCameraMatrix=V0.op_Multiply(e.worldToCameraMatrix,i),this.cam.projectionMatrix=e.projectionMatrix.$c(),r0.SetGlobalVector("_BMir",new j(1,0,0,0)),Ut.invertCulling=!0;try{this.cam.Render()}finally{Ut.invertCulling=!1,r0.SetGlobalVector("_BMir",new j(0,1,1,0))}}OnDestroy(){O(this.rt)&&this.rt.Release()}}class Y extends c0{constructor(){super(),this.cam=null,this.pos=new s(0,2.5,-.9),this.look=new s(0,.6,14),this.fov=62,this.sharp=4,this.trauma=0,this.seed=0,this.p=new s,this.l=new s,this.f=62}Awake(){Y.I=this,this.p=this.pos.$c(),this.l=this.look.$c()}Snap(){this.p=this.pos.$c(),this.l=this.look.$c(),this.f=this.fov,this.Apply(0)}Shake(e){this.trauma=Math.min(1,this.trauma+e)}Tick(){let e=P.unscaledDeltaTime,t=1-Math.exp(-e*this.sharp);this.p=s.Lerp(this.p.$c(),this.pos.$c(),t),this.l=s.Lerp(this.l.$c(),this.look.$c(),t),this.f=b.Lerp(this.f,this.fov,t),this.trauma=Math.max(0,this.trauma-e*1.5),this.seed+=e*26,this.Apply(this.trauma*this.trauma)}Apply(e){let t=this.p.$c();O(E.I)&&!E.I.Under&&(t.y=Math.max(t.y,E.I.Height(t.x,t.z)+.55)),this.transform.position=s.op_Addition(t,s.op_Multiply(s.op_Multiply(new s(b.PerlinNoise(this.seed,0)-.5,b.PerlinNoise(0,this.seed)-.5,0),e),.9));let a=s.op_Subtraction(this.l,this.transform.position);a.sqrMagnitude>.001&&(this.transform.rotation=M.op_Multiply(M.LookRotation(a.$c(),s.up),M.Euler((b.PerlinNoise(this.seed,9)-.5)*e*5,(b.PerlinNoise(9,this.seed)-.5)*e*5,(b.PerlinNoise(this.seed,this.seed)-.5)*e*9))),this.cam.fieldOfView=this.f}}class Q{constructor(e,t,a,o,i,n,h,r){this.sun=e,this.top=t,this.hor=a,this.bot=o,this.fog=i,this.deep=n,this.neon=h,this.dir=r}static $z(){return new Q(new x,new x,new x,new x,new x,new x,new x,new s)}$c(){return new Q(this.sun.$c(),this.top.$c(),this.hor.$c(),this.bot.$c(),this.fog.$c(),this.deep.$c(),this.neon.$c(),this.dir.$c())}static C(e,t){return new x(Math.pow((e>>16&255)/255,2.2)*t,Math.pow((e>>8&255)/255,2.2)*t,Math.pow((e&255)/255,2.2)*t,1)}static Raw(e,t,a,o,i,n,h,r,l,p){return Q.P(e,t,a,o,i,n,h,r,l,p)}static P(e,t,a,o,i,n,h,r,l,p){let f=l*.017453292,v=p*.017453292;return new Q(Q.C(e,t),Q.C(a,1),Q.C(o,1),Q.C(i,1),Q.C(n,1),Q.C(h,1),Q.C(r,1.1),new s(Math.sin(f)*Math.cos(v),Math.sin(v),Math.cos(f)*Math.cos(v)))}static For(e){switch(e){case"음료":case"유제품":case"아이스크림":case"욕실·위생":return Q.P(16773328,2,1337052,8835834,539240,4175086,143466,1108223,32,42);case"라면·면":case"즉석·냉동·통조림":case"양념·소스":return Q.P(16754784,2.5,3679900,16744010,3281468,15753276,3148348,16756764,18,13);case"과자":case"초콜릿·사탕":case"빵·디저트":case"유아·기타":return Q.P(16768192,2,4874986,16751819,2892912,14187224,1839714,16730304,-28,30);case"전자기기":case"가전":case"책·미디어":return Q.P(10273023,1.35,791120,4470976,395306,2369696,263462,2158847,-14,26);case"화장품":case"패션":case"건강·의약":case"세제·청소":return Q.P(16773348,1.9,2918104,14205172,1588336,10266864,1056620,11555071,40,36);case"공구·자동차":case"스포츠·레저":case"완구·취미":return Q.P(16773320,2.1,810192,7657708,407112,2931912,15442,10551080,26,48);default:return Q.P(16772296,2,1863880,9494740,539212,4506808,146512,2686896,24,38)}}}class E extends c0{constructor(){super(),this.Amp=.32,this.Rage=0,this.Clock=0,this.Err=0,this.Burst=0,this.Under=!1,this.pal=Q.$z(),this.deck=null,this.sky=null,this.sea=null,this.pillars=null,this.streams=null,this.skyMat=null,this.seaMat=null,this.pilMat=null,this.pilMesh=null,this.strMesh=null,this.code="8801234567893",this.Sheets=24,this.Quality=1,this.restR=-1,this.restAt=new s,this.ampNow=.32,this.errNow=0,this.from=Q.$z(),this.to=Q.$z(),this.blend=1,this.rip=h0(8,()=>new j),this.ripAt=0,this.bits=h0(24,()=>new j),this.lineAt=new s,this.wake=0}static Sh(e){let t=oe.Load(r0,"BSea/Shaders/"+(e??""));return O(t)||Te.LogError("셰이더를 찾을 수 없습니다: "+(e??"")),t}Awake(){E.I=this;for(let i=0;i<8;i++)this.rip[i]=new j(0,0,99,0);let e=[],t=[];$0.Cube(e,t),this.skyMat=new A0(E.Sh("Sky")),this.sky=this.Make("Sky",E.Simple(e,t,5e3),this.skyMat),e=[],t=[],$0.Sea(e,t,112,92,640),this.seaMat=new A0(E.Sh("Sea")),this.sea=this.Make("Sea",E.Simple(e,t,5e3),this.seaMat),this.pilMat=new A0(E.Sh("Pillar")),this.pilMesh=F(new K0,i=>{i.name="Pillars"}),this.pillars=this.Make("Pillars",this.pilMesh,this.pilMat),this.strMesh=F(new K0,i=>{i.name="Streams",i.indexFormat=1}),this.streams=this.Make("Streams",this.strMesh,new A0(E.Sh("Stream"))),this.sea.layer=4;let a=new b0("Deck",[]);a.layer=4,a.transform.SetParent(this.transform,!1);let o=new A0(E.Sh("Fish"));o.SetVector("_Swim",j.zero),o.SetVector("_Fx",j.zero),a.AddComponent(D0).sharedMesh=$0.Deck().ToMesh("Deck"),a.AddComponent(H0).sharedMaterial=o,this.deck=a.transform,this.pal=(this.from=(this.to=Q.For("음료")).$c()).$c(),this.SetCode("8801234567893"),this.Push()}static Simple(e,t,a){let o=new K0;return o.SetVertices(e),o.SetTriangles(t,0),o.bounds=new Q0(s.zero,new s(a,a,a)),o}Make(e,t,a){let o=new b0(e,[]);return o.transform.SetParent(this.transform,!1),o.AddComponent(D0).sharedMesh=t,o.AddComponent(H0).sharedMaterial=a,o}static Erratic(e){return(e>=3?Q.Raw(16730716,1.05,263174,7211030,197381,3409166,131588,16719928,-8,24):e===2?Q.Raw(8188096,.95,267306,689256,267292,420442,69144,16722128,14,24):Q.Raw(16746204,1.05,1574464,12065400,1705e3,10097784,1049124,6487848,-12,20)).$c()}SetErr(e,t){this.Err=e,t&&(this.errNow=e)}SetCode(e){this.code=e;let t=e0.Modules(this.code);for(let r=0;r<24;r++)this.bits[r]=new j(t[r*4],t[r*4+1],t[r*4+2],t[r*4+3]);r0.SetGlobalVectorArray("_BBits",this.bits);let a=[],o=[],i=[],n=[],h=[];$0.Pillars(t,a,o,i,n,h),this.pilMesh.Clear(),this.pilMesh.SetVertices(a),this.pilMesh.SetNormals(o),this.pilMesh.SetColors(i),this.pilMesh.SetUVs(0,n),this.pilMesh.SetTriangles(h,0),this.pilMesh.bounds=new Q0(s.zero,new s(900,900,900)),this.BuildStreams(t)}BuildStreams(e){let t=[],a=[],o=[],i=[];$0.Streams(e,this.code,this.Sheets,t,a,o,i),this.strMesh.Clear(),this.strMesh.SetVertices(t),this.strMesh.SetColors(a),this.strMesh.SetUVs(0,o),this.strMesh.SetTriangles(i,0),this.strMesh.bounds=new Q0(s.zero,new s(900,900,900))}SetQuality(e){this.Quality=e?1:0;let t=e?24:8;t!==this.Sheets&&(this.Sheets=t,this.BuildStreams(e0.Modules(this.code)))}Restore(e,t){this.Err<=0||(this.restAt=e.$c(),this.restR=0,this.Burst=1,this.SetPalette(t,!1))}get Restoring(){return this.restR>=0}SetPalette(e,t){this.from=this.pal.$c(),this.to=e.$c(),this.blend=t?1:0,t&&(this.pal=e.$c())}SetUnder(e){this.Under=e,this.deck.gameObject.SetActive(!e),this.pillars.SetActive(!e),this.streams.SetActive(!e),this.Push()}Ripple(e,t){this.rip[this.ripAt]=new j(e.x,e.z,0,t),this.ripAt=(this.ripAt+1)%8}Update(){this.Clock+=P.deltaTime,this.ampNow=b.Lerp(this.ampNow,this.Amp,1-Math.exp(-P.deltaTime*.9)),this.blend<1&&(this.blend=Math.min(1,this.blend+P.deltaTime*.8),this.pal=E.Mix(this.from,this.to,this.blend)),this.restR>=0&&(this.restR+=P.unscaledDeltaTime*(14+this.restR*1.5),this.restR>320&&(this.restR=-1,this.Err=this.errNow=0)),this.errNow=b.MoveTowards(this.errNow,this.Err,P.deltaTime*1.1),this.Burst=b.MoveTowards(this.Burst,0,P.unscaledDeltaTime*1.3);for(let a=0;a<8;a++)this.rip[a].z+=P.deltaTime;let e=new s(0,this.Height(0,.8)*.35,0);this.deck.localPosition=e.$c();let t=this.Normal(0,.5);this.deck.localRotation=M.Euler(t.z*10,0,-t.x*10),this.Push()}static Mix(e,t,a){return new Q(x.Lerp(e.sun.$c(),t.sun.$c(),a),x.Lerp(e.top.$c(),t.top.$c(),a),x.Lerp(e.hor.$c(),t.hor.$c(),a),x.Lerp(e.bot.$c(),t.bot.$c(),a),x.Lerp(e.fog.$c(),t.fog.$c(),a),x.Lerp(e.deep.$c(),t.deep.$c(),a),x.Lerp(e.neon.$c(),t.neon.$c(),a),s.Lerp(e.dir.$c(),t.dir.$c(),a).normalized)}Push(){r0.SetGlobalVector("_BSunDir",new j(this.pal.dir.x,this.pal.dir.y,this.pal.dir.z,0)),E.G("_BSunCol",this.pal.sun),E.G("_BSkyTop",this.pal.top),E.G("_BSkyHor",this.pal.hor),E.G("_BSkyBot",this.pal.bot),E.G("_BFogCol",this.pal.fog),E.G("_BDeepCol",this.pal.deep);let e=x.Lerp(this.pal.neon.$c(),new x(1.2,.05,.1,1),this.Rage*.75);E.G("_BNeon",e),r0.SetGlobalVector("_BWave",new j(this.ampNow,this.Clock,this.Under?14:0,this.Under?1:0)),r0.SetGlobalVector("_BFog",new j(this.Under?.01:.0021,.2,this.Under?.55:0,this.Rage)),r0.SetGlobalVectorArray("_BRip",this.rip),r0.SetGlobalVector("_BRest",new j(this.restAt.x,this.restAt.z,this.restR,this.restR>=0&&!this.Under?1:0)),r0.SetGlobalVector("_BMir",new j(0,this.Quality>.5&&!this.Under?1:0,this.Quality,0)),r0.SetGlobalVector("_BErr",new j(this.Under?0:this.errNow,this.Burst,0,0)),r0.SetGlobalVector("_BLine",new j(this.lineAt.x,this.lineAt.z,this.wake,0))}static G(e,t){r0.SetGlobalVector(e,new j(t.r,t.g,t.b,1))}Height(e,t){let a=0;for(let o=0;o<4;o++){let i=E.W[o].$c();a+=i.w*this.ampNow*Math.sin(i.z*(i.x*e+i.y*t)-Math.sqrt(9.8*i.z)*this.Clock*.8)}return a}Normal(e,t){let a=.4,o=this.Height(e,t);return new s(o-this.Height(e+.4,t),.4,o-this.Height(e,t+.4)).normalized}}class $0{constructor(){}static Sea(e,t,a,o,i){e.push(s.zero);for(let n=1;n<=o;n++){let h=n/o,r=.25+38*h+(i-38)*Math.pow(h,5);for(let l=0;l<a;l++){let p=(l+n%2*.5)*3.1415927*2/a;e.push(new s(Math.sin(p)*r,0,Math.cos(p)*r))}}for(let n=0;n<a;n++)t.push(0),t.push(1+n),t.push(1+(n+1)%a);for(let n=1;n<o;n++)for(let h=0;h<a;h++){let r=1+Math.imul(n-1,a)+h,l=1+Math.imul(n-1,a)+(h+1)%a,p=1+Math.imul(n,a)+h,f=1+Math.imul(n,a)+(h+1)%a;n%2===1?(t.push(r),t.push(p),t.push(f),t.push(r),t.push(f),t.push(l)):(t.push(r),t.push(p),t.push(l),t.push(l),t.push(p),t.push(f))}}static Cube(e,t){for(let a=0;a<8;a++)e.push(new s((a&1)*2-1,(a>>1&1)*2-1,(a>>2&1)*2-1));vi(t,[0,2,1,1,2,3,4,5,6,5,7,6,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,2,4,6,1,3,5,3,7,5])}static Streams(e,t,a,o,i,n,h){let r=new Se(41),l=13,p=t.length===13?t:t.padStart(13,"0");for(let f=0;f<a;f++){let v=(f+r.NextDouble())/a,w=(r.NextDouble()-.5)*150,g=((f+.5)/a-.5)*150,m=b.Lerp(.075,.2,Math.pow(r.NextDouble(),1.4)),k=0;for(;k<95;){let B=k;for(;B<95&&e[B]===e[k];)B++;let S=k-47.5+.04,R=B-47.5-.04,L=new x(e[k],r.NextDouble(),v,0),H=o.length;for(let W=0;W<=13;W++){let $=W/13;o.push(new s(S,0,$)),o.push(new s(S,1,$)),o.push(new s(R,1,$)),o.push(new s(R,0,$));for(let Z=0;Z<4;Z++)i.push(L.$c()),n.push(new j(w,g,m,Z<2?-1:1))}for(let W=0;W<13;W++)for(let $=0;$<3;$++){let Z=H+W*4+$;h.push(Z),h.push(Z+4),h.push(Z+1),h.push(Z+1),h.push(Z+4),h.push(Z+5)}for(let W=0;W<2;W++){let $=H+W*13*4;h.push($),h.push($+1),h.push($+2),h.push($),h.push($+2),h.push($+3)}k=B}for(let B=0;B<13;B++){let S=B===0?-52:B<7?-44+(B-1)*7:6+(B-7)*7,R=o.length,L=new x(1,.5,v,(p.charCodeAt(B)-48+1)/11);for(let H=0;H<4;H++)o.push(new s(S+(H%2*2-1)*3.2,1,1.02+(H/2|0)*.1)),i.push(L.$c()),n.push(new j(w,g,m,H%2*2-1));h.push(R),h.push(R+2),h.push(R+1),h.push(R+1),h.push(R+2),h.push(R+3)}}}static Pillars(e,t,a,o,i,n){let h=new Se(77);for(let r=0;r<3;r++){let l=0,p=74+r*62;for(;l<95;){let f=l;for(;f<95&&e[f]===e[l];)f++;let v=f-l,w=l/95*3.1415927*2+r*1.1,g=w+v/95*3.1415927,m=p*v/95*3.1415927*2*.4;if(!(Math.abs(b.DeltaAngle(g*57.295776,0))<15+r*3)&&h.NextDouble()<.74){let B=b.Lerp(7,34,h.NextDouble())*(1+r*.55),S=p+h.NextDouble()*26,R=2.2+h.NextDouble()*4;$0.Prism(new s(Math.sin(g)*S,0,Math.cos(g)*S),g*57.295776,m,B,R,new x(e[l],h.NextDouble(),B/60,1),t,a,o,i,n)}l=f}}}static Prism(e,t,a,o,i,n,h,r,l,p,f){let v=M.Euler(0,t,0),w=[s.right,s.forward,s.op_Multiply(s.right,-1),s.op_Multiply(s.forward,-1)];for(let m=0;m<4;m++){let k=w[m].$c(),B=w[(m+1)%4].$c(),S=m%2===0?a:i,R=m%2===0?i:a,L=h.length;for(let H=0;H<4;H++){let W=H%2*2-1,$=H<2?-6:o;h.push(s.op_Addition(e,M.op_MultiplyV(v,s.op_Addition(s.op_Addition(s.op_Multiply(k,S),s.op_Multiply(B,W*R)),s.op_Multiply(s.up,$))))),r.push(M.op_MultiplyV(v,k)),l.push(n.$c()),p.push(new c(0,H%2))}f.push(L),f.push(L+1),f.push(L+2),f.push(L+1),f.push(L+3),f.push(L+2)}let g=h.length;for(let m=0;m<4;m++)h.push(s.op_Addition(e,M.op_MultiplyV(v,new s((m%2*2-1)*a,o,((m/2|0)*2-1)*i)))),r.push(s.up),l.push(n.$c()),p.push(new c(0,m%2));f.push(g),f.push(g+2),f.push(g+1),f.push(g+1),f.push(g+2),f.push(g+3)}static Deck(){let e=new D,t=C.Hex(15922681,.1,.82,0),a=C.Hex(1316639,.2,.6,0),o=C.$z().$k0(new x(1,.16,.26,1),0,.7,1.6),i=C.$z().$k0(new x(.1,.9,1,1),0,.8,1.7),n=C.Hex(2567224,0,.3,0),h=C.Hex(13949664,1,.84,0);e.Grid(40,10,(l,p)=>{let f=l*2-1,v=2.7-2.9*Math.pow(Math.abs(f),2.6),w=b.Lerp(-.55,.62,p);return new s(f*(1.55+.22*p),w,v+.35*p*(1-Math.abs(f)))},((l,p)=>(p<.45?a.$c():t.$c()).$c()),null,null,!1,null),e.Grid(40,14,(l,p)=>{let f=l*2-1,v=2.7-2.9*Math.pow(Math.abs(f),2.6)+.35*(1-Math.abs(f));return new s(f*1.7,.58,b.Lerp(v-.08,-3,p))},((l,p)=>(p>.06&&p<.95&&Math.abs(l-.5)<.44?(b.Repeat(l*24,1)<.42?n.$c():a.$c()).$c():t.$c()).$c()),null,null,!1,null);let r=D.Curve(41,l=>{let p=l*2-1;return new s(p*1.74,.64,2.7-2.9*Math.pow(Math.abs(p),2.6)+.33*(1-Math.abs(p)))});e.Tube_1(r,.055,.055,t,9,!0),e.Tube_1(D.Curve(41,l=>{let p=r[Math.min(40,Math.trunc(l*40+.5))].$c();return new s(p.x*1.012,p.y-.1,p.z+.02)}),.016,.016,i,6,!0);for(let l=-1;l<=1;l+=2)e.Tube_1([new s(l*1.25,.6,1.25),new s(l*1.3,1.06,1.1),new s(l*1.5,1.1,.1),new s(l*1.52,1.08,-2)],.03,.03,h,9,!0),e.Sphere_0(z.$z().$k1(new s(l*1.25,.72,1.32),M.identity,.13),l<0?o.$c():i.$c(),12);return e.Box(z.$z().$k0(new s(0,.66,2.8),M.Euler(-18,0,0),new s(.34,.12,.26)),a,.3),e.Box(z.$z().$k0(new s(0,.72,2.7),M.Euler(-18,0,0),new s(.26,.025,.05)),o,.2),e}static Reel(e){let t=new D,a=C.Hex(1447967,.3,.72,0),o=C.Hex(16723530,.35,.85,0),i=C.Hex(14541802,1,.88,0),n=C.Hex(13212258,0,.25,0),h=C.$z().$k0(new x(.1,.9,1,1),0,.8,1.4);t.Lathe_1(z.$z().$k1(new s(0,0,-.42),M.Euler(90,0,0),1),(r=>(r===0||r>7?a.$c():(r===3||r===6?i.$c():n.$c()).$c()).$c()),16,[0,0,.03,.01,.032,.1,.024,.16,.024,.2,.021,.42,.024,.44,.024,.5,.021,.54,.021,.74,.012,.82]),t.Tube_1([new s(0,-.02,.04),new s(0,-.085,.03)],.012,.016,a,9,!0),t.Cyl(z.$z().$k0(new s(0,-.13,.03),M.Euler(0,0,90),new s(.12,.085,.12)),o,24,.08),t.Torus(z.$z().$k1(new s(.045,-.13,.03),M.Euler(0,0,90),.055),h,1,.07,26,6),e.v=t.v.length,t.Tube_1([new s(-.05,0,0),new s(-.085,0,0)],.012,.012,i,9,!0),t.Box(z.$z().$k0(new s(-.09,0,0),M.identity,new s(.012,.15,.026)),i,.3);for(let r=-1;r<=1;r+=2)t.Lathe_0(z.$z().$k1(new s(-.095,r*.068,0),M.Euler(0,0,90),1),a,12,[0,0,.012,.004,.02,.03,.018,.055,0,.062]);return t}static Lure(){let e=new D,t=C.Hex(16579836,0,.85,0),a=C.Hex(1053208,0,.85,0),o=C.$z().$k0(new x(1,.12,.22,1),0,.85,.8),i=C.Hex(13949664,1,.85,0);return e.Lathe_1(z.$z().$k1(s.zero,M.identity,1),(n=>(n<4?t.$c():(n<5?a.$c():(n<7?o.$c():(n<8?a.$c():o.$c()).$c()).$c()).$c()).$c()),18,[0,-.16,.05,-.12,.085,-.05,.095,0,.093,.03,.088,.055,.07,.1,.045,.135,.02,.16,.012,.3]),e.Sphere_0(z.$z().$k1(new s(0,.31,0),M.identity,.035),C.$z().$k0(new x(.1,.95,1,1),0,1,3),10),e.Tube_1(D.Curve(10,(n=>new s(.03*Math.sin(n*4.6),-.16-.1*n,.03-.03*Math.cos(n*4.6)))),.006,.003,i,6,!0),e}}T.I=null,T.All=null,T.Mid=new c(.5,.5),T.Top=new c(.5,1),T.Bot=new c(.5,0),I.D=new li,A.I=null,i0.Dim3=new E0('(\\d+(?:\\.\\d+)?)\\s*(?:cm|mm|in|inches|")?\\s*[x×*]\\s*(\\d+(?:\\.\\d+)?)\\s*(?:cm|mm|in|inches|")?\\s*[x×*]\\s*(\\d+(?:\\.\\d+)?)\\s*(cm|mm|inches|in|")?',1),i0.Qty=new E0('(\\d+(?:[\\.,]\\d+)?)\\s*(ml|㎖|cl|l|ℓ|리터|kg|㎏|g|그램|인치|inch|")(?![a-z])',1),i0.Pack=new E0("(?:x|×|\\*)\\s*(\\d{1,3})(?!\\d)|(\\d{1,3})\\s*(?:입|개입|롤|캔|병|팩|묶음|pack|count|ct)",1),e0.L=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],e0.Parity=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"],u0.Prefix=["","에러 ","글리치 ","널(NULL) "],u0.GradeName=["","유니크 · 에러","유니크 · 글리치","유니크 · 널"],u0.Wild=["angler","lion","coel","marlin","hammer","oar","shark","mahi","gold","sawfish"],u0.WildFlat=["manta","lion","angler","hammer","marlin","coel"],u0.Neon=[5046058,16722644,2290431,16771102],p0.map=new Map,p0.order=[],d.Q0=M.identity,d.Steel=d.H(13949664,1,.84,0),d.Gold=d.H(15777872,1,.86,0),d.Black=d.H(1579295,.1,.6,0),d.White=d.H(16447730,0,.55,0),d.Wood=d.H(13145176,0,.35,0),d.Rainbow=[15875150,16752670,16769082,3982938,3841266,10115824,16743104],S0.T=new Map([["can","0:.88:.88:2:m .015:.96:.96:2:m .035:.96:.96:2:m .05:.90:.90:2:m .075:1:1:2:L .92:1:1:2:L .945:.90:.90:2:m .96:.97:.97:2:m .985:.97:.97:2:m 1:.88:.88:2:s"],["pet","0:.30:.30:2:c .085:.31:.31:2:c .09:.36:.36:2:c .10:.36:.36:2:g .11:.25:.25:2:g .14:.27:.27:2:g .24:.72:.72:2:g .32:.96:.96:2:g .345:.94:.94:2:g .35:1:1:2:L .75:1:1:2:L .755:.94:.94:2:g .80:.89:.89:2:g .84:.97:.97:2:g .88:.89:.89:2:g .93:.98:.98:2:g 1:.92:.92:2.2:s"],["glass","0:.27:.27:2:c .11:.28:.28:2:c .115:.22:.22:2:g .29:.25:.25:2:g .39:.62:.62:2:g .46:.97:.97:2:g .49:1:1:2:L .90:1:1:2:L .91:.98:.98:2:g 1:.94:.94:2:s"],["jar","0:.86:.86:2:c .02:.94:.94:2:c .17:.95:.95:2:c .18:.80:.80:2:g .21:.82:.82:2:g .27:1:1:2.3:g .29:1.01:1.01:2.3:L .88:1.01:1.01:2.3:L .89:1:1:2.3:g 1:.93:.93:2.2:s"],["box","0:.94:.94:8:L .02:1:1:12:L .98:1:1:12:L 1:.95:.95:8:s"],["appl","0:.95:.95:9:a .02:1:1:12:a .05:1:1:12:L .95:1:1:12:L .98:1:1:12:a 1:.96:.96:8:s"],["screen","0:.96:.55:9:k .02:1:.8:12:k .035:1:1:12:L .965:1:1:12:L .98:1:.8:12:k 1:.95:.7:7:s"],["bag","0:.93:.05:2.4:f .055:.92:.05:2.4:f .07:.91:.08:2.3:L .20:.96:.70:2.7:L .5:1:1:3:L .8:.97:.86:2.7:L 1:.88:.70:2.4:s"],["pouch","0:.98:.05:3:L .05:.98:.06:3:L .25:1:.62:3:L .6:1:1:3.2:L .85:.97:.9:2.8:L 1:.90:.76:2.5:s"],["cup","0:.68:.68:2:w .03:.72:.72:2:L .88:.96:.96:2:L .89:.97:.97:2:w .915:1.06:1.06:2:w .945:1.06:1.06:2:w .96:.98:.98:2:w 1:.90:.90:2:s"],["gable","0:1:.06:8:a .05:1:.07:8:a .07:.98:.09:7:a .23:1:.96:10:a .25:1:1:12:L .98:1:1:12:L 1:.95:.95:7:s"],["tube","0:1.02:.05:4:f .055:1.02:.05:4:f .07:1.01:.07:3:L .5:.96:.62:2.4:L .88:.84:.90:2:L .90:.80:.86:2:c .97:.78:.82:2:c 1:.72:.76:2:s"],["stick","0:.86:.86:2.3:c .10:.98:.98:2.3:c .11:.92:.92:2.3:m .125:.92:.92:2.3:m .13:1:1:2.3:L .90:1:1:2.3:L .905:.94:.94:2.3:m .92:.94:.94:2.3:m 1:.96:.96:2.2:s"],["hex","0:.9:.9:2:c .09:.95:.95:2:c .10:.99:.99:2:m .15:.99:.99:2:m .16:1:1:3.4:L .95:1:1:3.4:L 1:.92:.92:2.4:s"],["roll","0:.93:.93:2:w .012:1:1:2:L .985:1:1:2:L 1:.95:.95:2:s"],["loaf","0:.82:.84:3.4:L .08:.98:.98:4:L .5:1:1:4.4:L .92:.98:.98:4:L 1:.88:.88:3:s"],["caps","0:.45:.5:2:L .12:.80:.82:2.1:L .4:1:1:2.2:L .8:.97:.97:2.2:L 1:.82:.84:2.1:s"],["egg","0:.42:.42:2:L .15:.80:.80:2:L .45:1:1:2:L .8:.93:.93:2:L 1:.76:.76:2:s"],["tri","0:.16:.92:4:L:-.80 .06:.28:1:6:L:-.70 .48:.97:1:7:L:-.03 .52:.98:1:7:L:-.02 .92:.42:1:6:L:-.56 1:.36:.86:4:s:-.55"],["cone","0:.10:.10:2:L .03:.16:.16:2:L .74:.88:.88:2:L .76:.98:.98:2:w .83:1:1:2:w .85:.92:.92:2:b 1:.86:.86:2:s"],["umb","0:.12:.12:2:k .05:.18:.18:2:L .55:.80:.80:3:L .78:1:1:3:L .92:.86:.86:3:L 1:.72:.72:2.2:s"],["bulb","0:.36:.36:2:m .04:.44:.44:2:m .07:.38:.38:2:m .10:.44:.44:2:m .13:.38:.38:2:m .16:.44:.44:2:m .20:.40:.40:2:w .30:.52:.52:2:g .6:.98:.98:2:L .85:.98:.98:2:g 1:.84:.84:2:s"],["pot","0:.90:.90:2.4:a .03:1:1:2.4:a .06:1:1:2.4:L .88:1:1:2.4:L .90:1.05:1.05:2.4:m .945:1.05:1.05:2.4:m .96:.98:.98:2.4:a 1:.92:.92:2.2:s"],["jug","0:.20:.36:2:c .08:.21:.38:2:c .085:.17:.30:2:a .12:.24:.42:2.2:a .24:.66:.86:3:a .34:.98:1:4.5:a .36:1:1:5:L .92:1:1:5:L .94:.98:.98:4.5:a 1:.94:.94:3:s"],["pump","0:.16:.24:2:b .05:.17:.25:2:b .055:.32:.46:2:b .13:.32:.46:2:b .135:.22:.32:2:a .20:.40:.56:2.4:a .30:.94:.96:3:a .34:1:1:3.4:L .92:1:1:3.4:L .94:.98:.98:3.2:a 1:.93:.93:2.6:s"],["spray","0:.34:.34:2:c .15:.40:.40:2:c .155:.52:.52:2:m .19:.90:.90:2:m .205:1.02:1.02:2:m .22:1.02:1.02:2:m .23:1:1:2:L .94:1:1:2:L .95:1.02:1.02:2:m .975:1.02:1.02:2:m 1:.93:.93:2:s"],["perfume","0:.40:.44:6:d .17:.42:.46:6:d .175:.18:.26:2:d .22:.18:.26:2:d .23:.90:.92:7:g .27:1:1:9:g .29:1:1:9:L .93:1:1:9:L .95:1:1:9:g 1:.94:.94:5:s"],["slab","0:.88:.94:7:L .02:1:1:9:L .98:1:1:9:L 1:.92:.94:6:s"],["mouse","0:.40:.72:2.4:L:-.5 .2:.86:.94:2.4:L:-.12 .5:1:1:2.5:L .8:.72:.92:2.5:L:-.25 1:.50:.80:2.3:s:-.45"],["shoe","0:.86:.72:3:L:.06 .12:1:.86:3:L .32:.98:.88:3:L .55:.70:.94:3:L:-.28 .85:.50:1:3:L:-.48 1:.44:.90:2.6:s:-.52"],["spoon","0:.55:.26:3:m .4:.45:.20:3:L .60:.45:.22:3:L .72:.75:.75:2.4:m .86:1:1:2.4:m 1:.9:.86:2.3:s"],["banana","0:.22:.24:2:k:.95 .06:.30:.32:2.4:L:.85 .3:.80:.84:2.8:L:.25 .6:1:1:3:L:-.05 .9:.86:.86:2.8:L:.18 1:.72:.74:2.3:s:.30"],["iron","0:.92:.86:3:a:.04 .1:1:.98:4:a .3:.98:1:4:L .65:.66:.86:3:L:-.30 .9:.42:.56:2.6:a:-.52 1:.36:.46:2.3:s:-.56"],["knife","0:.86:1.2:2.6:b:-.05 .05:.92:1.25:2.8:L .36:.9:1.2:2.8:L .38:1:1.3:3:m .42:1:1.3:3:m .43:1.16:.42:2:m .80:1.16:.42:2:m 1:1:.6:2:s"],["pillow","0:.92:.14:3:a .08:.97:.42:2.8:L .5:1:1:2.8:L .9:.97:.6:2.8:L 1:.86:.50:2.6:s"],["chair","0:.40:1:7:a:-.30 .05:.44:1:9:L:-.26 .90:.44:1:9:L:-.26 1:.42:.92:5:s:-.26"],["sock","0:.50:.92:2.4:b:.30 .06:.52:.96:2.6:b:.30 .10:.50:.92:2.6:L:.28 .55:.52:.92:2.6:L:.10 .72:.92:1:2.4:b:-.08 .84:.78:1:2.4:L:-.24 1:.62:.92:2.2:s:-.36"],["puffy","0:.80:.70:3:a .06:.92:.86:3.2:L .5:1:1:3.4:L .94:.94:.90:3.2:L .95:.86:.86:3:c .985:.86:.86:3:c 1:.80:.80:2.4:s"],["cap","0:.42:.60:2.2:L:-.40 .15:.80:.90:2.2:L:-.12 .45:1:1:2.2:L .75:.90:.94:2.2:L:-.08 .80:.70:.88:2.2:L:-.26 1:.62:.78:2.2:s:-.32"],["car","0:.52:.90:5:L:-.35 .05:.60:1:6:L:-.30 .20:.66:1:6:L:-.24 .30:.96:.88:4:L:0 .56:.98:.88:4:L:0 .70:.62:1:6:L:-.30 .95:.52:1:5:L:-.38 1:.48:.94:4:s:-.40"],["guitar","0:.34:.13:4:k .10:.36:.18:4:k .12:.30:.12:4:k .42:.34:.14:4:k .44:.9:.54:5:L .55:1:.86:5:L .68:1:.62:5:L .85:1:1:5:L .97:1:.88:5:L 1:.94:.80:4:s"],["racket","0:.55:.13:3:c .32:.55:.12:3:c .33:.40:.08:3:a .44:.44:.10:3:a .55:.8:.60:4:L .75:1:1:4:L .94:.9:.76:4:L 1:.84:.62:3:s"],["bat","0:.58:.58:2:c .02:.42:.42:2:c .3:.44:.44:2:c .31:.46:.46:2:L .7:.88:.88:2:L .95:1:1:2:L 1:.94:.94:2:s"],["board","0:.40:.60:5:c .06:.46:.90:7:L .2:.5:1:7:L .8:.5:1:7:L .94:.46:.92:7:L 1:.42:.8:4:s"],["bicycle","0:.20:.20:2:k .1:.24:.24:2:L .5:.34:.40:2.4:L .9:.40:.46:2.4:L 1:.38:.44:2.2:s"],["tent","0:.30:1:3:L:-.66 .45:.94:1:3:L:-.06 .55:.96:1:3:L:-.04 .92:.46:.9:3:L:-.50 1:.40:.72:2.4:s:-.5"],["drill","0:.54:.8:3:k:.30 .05:.60:.9:3:L:.28 .62:.62:1:2.6:L:.28 .64:.55:.88:2:k:.28 .86:.44:.70:2:k:.26 .87:.36:.58:2:m:.26 1:.42:.66:2:s:.15"],["ladder","0:.7:.9:8:a .03:.8:1:9:L .97:.8:1:9:L 1:.7:.86:4:s"],["bone","0:.72:.9:2:L .07:1:1:2.2:L .20:.62:.78:2.2:L .8:.62:.78:2.2:L .93:1:1:2.2:L 1:.84:.88:2.1:s"],["dumbbell","0:.94:.94:3:k .015:1:1:3:k .27:1:1:3:k .28:.34:.34:2:m .40:.40:.40:2:L .62:.40:.40:2:L .72:.34:.34:2:m .73:1:1:3:L .98:1:1:3:L 1:.92:.92:2.4:s"],["bagpack","0:.62:.86:3.4:L:-.30 .06:.80:.96:4:L:-.16 .3:1:1:5:L .85:1:1:5:L .96:.96:.95:4:L 1:.88:.88:3:s"]]),S0.Round=new Set(["disc","ball","ring","disc3"]),X.map=null,V.Mid=new c(.5,.5),V.Top=new c(.5,1),V.Bot=new c(.5,0),_.Ink=_.C(724762,1),_.Paper=_.C(16251388,1),_.Cyan=_.C(1695221,1),_.Hot=_.C(16724304,1),_.Yel=_.C(16769354,1),_.Mute=_.C(10135226,1),_.Navy=_.C(1317678,1),_.Green=_.C(3727498,1),_.Title=null,_.Body=null,_.round=null,_.pill=null,_.circle=null,_.ring=null,_.soft=null,_.tri=null,_.grad=null,_.RarityName=["","흔함","제법","희귀","영웅","전설"],_.RarityCol=[x.white,_.C(12109012,1),_.C(4970636,1),_.C(4172287,1),_.C(12608255,1),_.C(16756768,1)],G.I=null,G.Water=new x(.75,.93,1,.9),G.Foam=new x(.95,.99,1,.8),U.I=null,Y.I=null,E.I=null,E.W=[new j(.94,.34,.085,.95),new j(-.55,.83,.14,.55),new j(.2,-.98,.26,.26),new j(-.88,-.47,.43,.14)],D.prototype.BakeOcclusion=function(u=18,e=72){const t=this.v,a=this.n,o=this.t,i=t.length;if(!i)return;const n=new Float32Array(i*3),h=new Float32Array(i*3),r=new Uint8Array(i),l=Uint32Array.from(o),p=new Float32Array(i),f=new Float32Array(i),v=new Int32Array(i),w=new Int32Array(i),g=new Float32Array(i),m=new Float32Array(e*e);let k=1e9,B=1e9,S=1e9,R=-1e9,L=-1e9,H=-1e9;for(let J=0;J<i;J++){const l0=t[J],ie=a[J];k=Math.min(k,l0.x),B=Math.min(B,l0.y),S=Math.min(S,l0.z),R=Math.max(R,l0.x),L=Math.max(L,l0.y),H=Math.max(H,l0.z),h[J*3]=ie.x,h[J*3+1]=ie.y,h[J*3+2]=ie.z,r[J]=this.uv2[J].z>1.5?1:0}const W=(k+R)/2,$=(B+L)/2,Z=(S+H)/2,t0=Math.hypot(R-k,L-B,H-S)*.5+.01,n0=(e-3)/(2*t0),Z0=2.6/n0,_e=e*.5;for(let J=0;J<i;J++){const l0=t[J];n[J*3]=l0.x-W,n[J*3+1]=l0.y-$,n[J*3+2]=l0.z-Z}for(let J=0;J<u;J++){const l0=1-1.72*(J+.5)/u,ie=Math.sqrt(Math.max(0,1-l0*l0)),bt=J*2.39996,pe=new s(Math.cos(bt)*ie,l0,Math.sin(bt)*ie),Me=D.Unit(s.Cross(Math.abs(l0)>.9?s.right:s.up,pe)),Fe=s.Cross(pe,Me),xt=pe.x,kt=pe.y,Mt=pe.z,ci=Me.x*n0,_i=Me.y*n0,pi=Me.z*n0,ui=Fe.x*n0,fi=Fe.y*n0,di=Fe.z*n0;m.fill(-9);for(let o0=0,T0=0;o0<i;o0++,T0+=3){const f0=n[T0],v0=n[T0+1],w0=n[T0+2],C0=v[o0]=f0*ci+v0*_i+w0*pi+_e|0,ze=w[o0]=f0*ui+v0*fi+w0*di+_e|0,zt=g[o0]=f0*xt+v0*kt+w0*Mt,Bt=ze*e+C0;zt>m[Bt]&&(m[Bt]=zt)}for(let o0=0,T0=l.length;o0<T0;o0+=3){const f0=l[o0],v0=l[o0+1],w0=l[o0+2],C0=((w[f0]+w[v0]+w[w0])/3|0)*e+((v[f0]+v[v0]+v[w0])/3|0),ze=(g[f0]+g[v0]+g[w0])/3;ze>m[C0]&&(m[C0]=ze)}for(let o0=0,T0=0;o0<i;o0++,T0+=3){let f0=h[T0]*xt+h[T0+1]*kt+h[T0+2]*Mt;if(r[o0]&&f0<0&&(f0=-f0),f0+=.15,f0<=0)continue;const v0=w[o0]*e+v[o0],w0=g[o0]+Z0;let C0=0;m[v0]<=w0&&(C0+=2),m[v0-1]<=w0&&C0++,m[v0+1]<=w0&&C0++,m[v0-e]<=w0&&C0++,m[v0+e]<=w0&&C0++,f[o0]+=f0,p[o0]+=f0*C0/6}}for(let J=0;J<i;J++){const l0=f[J]>0?p[J]/f[J]:1;this.c[J].a=.3+.7*d0(l0*1.36)}};async function vs(u){if(W0=u.ui,ve=W0.getContext("2d"),!Oi(u.canvas))throw new Error("webgl2");J0.streamingAssetsPath=location.origin+"/StreamingAssets",J0.absoluteURL=location.origin+"/";const e=[document.fonts.load("40px BSeaT","바코드 씨"),document.fonts.load("40px BSeaB","바코드"),Re.open()];let t=0;for(const p of e)Promise.resolve(p).finally(()=>u.progress(.55+.15*++t/3));await Promise.allSettled(e);const a=[...ht.values()];for(let p=0;p<a.length;p++)a[p].ready(),u.progress(.7+.25*(p+1)/a.length),await new Promise(f=>setTimeout(f,0));const o=()=>{const p=u.box.getBoundingClientRect(),f=Math.min(2,window.devicePixelRatio||1),v=Math.max(2,Math.round(p.width*f)),w=Math.max(2,Math.round(p.height*f));if(u.canvas.width!==v||u.canvas.height!==w){for(const k of[u.canvas,W0])k.width=v,k.height=w;ut=""}q.width=v,q.height=w;const g=getComputedStyle(u.box),m=k=>(parseFloat(g.getPropertyValue(k))||0)*f;q.safe=[m("padding-top")+f*4,m("padding-right"),m("padding-bottom")+f*4,m("padding-left")]};o(),Xi(W0),T.Boot(),Ne.clear();for(const p of["round","pill","circle","ring","tri","soft"])Ne.set(_[p],p);Ne.set(_.grad,"fade");let i=performance.now(),n=!1;u.canvas.addEventListener("webglcontextlost",p=>{p.preventDefault(),n=!0,u.fail("화면이 멈췄어요. 새로고침하면 이어서 할 수 있어요.")});const h=()=>U.I;function r(p){if(n||(requestAnimationFrame(r),document.hidden))return;let f=(p-i)/1e3;if(!(f<.004)){i=p,f=Math.min(f,.1),o();try{Dt(f),Yt(Y.I.cam,h()),si()}catch(v){console.error(v),++l>30&&(n=!0,u.fail("오류가 났어요: "+v.message))}}}let l=0;document.addEventListener("visibilitychange",()=>{i=performance.now(),_0&&(document.hidden?_0.suspend():_0.resume())}),!u.manual&&(requestAnimationFrame(p=>{i=p,requestAnimationFrame(r)}),u.progress(1))}location.hostname==="localhost"&&new URLSearchParams(location.search).has("test")&&Object.assign(window,{$T:{Game:T,Save:I,F:()=>T.I.fishing,G:()=>T.I,all:ne,Text:le,Button:De,Input:He,tick:Dt,render(){Yt(Y.I.cam,U.I),si()},mtx:dt,Screen:q,Time:P,Rare:g0,Info:e0,Rnd:R0,feed:wt,V2:c,Fb:d}});export{vs as start};
