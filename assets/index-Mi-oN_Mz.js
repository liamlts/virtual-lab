(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l,u,d=Symbol.for(`pv`),f={},p=[],m=/^m(i|n|o|s|text|space)$/,h=Array.isArray,g=p.slice,_=Object.assign;function v(e){e&&e.parentNode&&e.remove()}function y(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?g.call(arguments,2):n),b(e,o,r,i,null)}function b(n,r,i,a,o){var s={type:n,props:r,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:d,__v:o||++t,__i:-1,__u:0};return!o&&e.vnode&&e.vnode(s),s}function x(e){return e.children}function S(e,t){this.props=e,this.context=t,this.__g=0}function C(e,t){if(t==null)return e.__&&C(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:C(e)}function w(t){var n,r=t.__v,i=r.__e,a=[],o=[],s=t.__P;s&&((n=_({constructor:d},r)).__v=r.__v+1,e.vnode&&e.vnode(n),A(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i||C(r),32&r.__u,o),n.__v=r.__v,n.__.__k[n.__i]=n,ce(a,n,o),r.__=r.__e=null,n.__e!=i&&T(n))}function T(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),T(e)}function E(t){(8&t.__g||(t.__g|=8,r.push(t),a++))&&i==e.debounceRendering||((i=e.debounceRendering)||queueMicrotask)(D)}function D(){try{for(var e,t=1;r.length;)r.length>t&&r.sort(o),e=r.shift(),t=r.length,8&e.__g&&w(e)}finally{(a=r.length)&&(i||queueMicrotask)(D)}}function ee(e,t,n,r,i,a,o,s,c,l,u){var d,m,h,g,_,v,y=r.__k||p,b=t.length;for(c=te(n,t,y,c,b),d=0;d<b;d++)(h=n.__k[d])!=null&&(m=~h.__i&&y[h.__i]||f,h.__i=d,v=A(e,h,m,i,a,o,s,c,l,u),g=h.__e,(m.ref!=h.ref||8&m.__u)&&(m.ref&&ue(m.ref,null,h,m),h.ref&&u.push(h.ref,h.__c||g,h)),_||=g,4&h.__u?(c=ne(h,c,e,!m.__v),m.__e&&(m.__e=null)):typeof h.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),h.__u&=-21);return n.__e=_,c}function te(e,t,n,r,i){var a,o,s,c,l,u,f,p,m,g=n.length,_=g,v=0,y=0,S=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=S[a]=b(null,o):h(o)?o=S[a]=b(x,{children:o}):o.constructor===d&&o.__b?o=S[a]=b(o.type,o.props,o.key,o.ref,o.__v):S[a]=o,c=a+v,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=re(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?v--:l==c+1?v++:l!=c&&(l>c?v--:v++,y=1)):(~l||(i>g?v--:i<g&&v++),typeof o.type!=`function`&&(o.__u|=4))):S[a]=null;if(y){for(u=[],f=[],a=0;a<i;a++)if((o=S[a])&&16&o.__u){for(v=0,p=u.length;v<p;)u[m=v+p>>1]<o.__i?v=m+1:p=m;u[v]=o.__i,f[a]=v+1}for(v=u.length;a--;)f[a]&&(f[a]==v?v--:S[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=C(s)),de(s,s));return r}function ne(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=ne(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=C(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function O(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(h(e)?e.some(function(e){O(e,t)}):t.push(e)),t}function re(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function ie(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function k(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||ie(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||ie(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),typeof r!=`function`&&(r=null),(e.__e||={})[t]=n,n&&r||(o=u[t]||(u[t]=ae(t)),(e.__a||={})[t]=l,a=t!=(t=t.replace(c,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function ae(t){return function(n){var r=this.__e;if(r){if(r=r[t],n[s]==null)n[s]=l++;else if(n[s]<this.__a[t])return;return r(e.event?e.event(n):n)}}}function A(t,n,r,i,a,o,s,c,l,u){var f,m,g,y,b,w,T,E,D,te,ne,O,re,ie,k,ae,A,ce,ue=n.type;if(n.constructor!==d)return null;128&r.__u&&(l=32&r.__u,f=r.__c.__z)&&(n.__u|=l,m=o=[],f.nodeType==8?c=oe(f,o):o.push(f),c=o[0]||c),(f=e.__b)&&f(n);n:if(typeof ue==`function`){g=s.length;try{if(E=n.props,D=(f=ue.prototype)&&f.render,te=(f=ue.contextType)&&i[f.__c],ne=f?te?te.props.value:f.__:i,(y=r.__c)?(n.__c=y,2&y.__g&&(y.__g|=1)):(D?n.__c=y=new ue(E,ne):(n.__c=y=new S(E,ne),y.constructor=ue,y.render=fe),te&&te.sub(y),y.state||(y.state={}),y.__n=i,y.__g|=8,y.__h=[],y.__k=[]),D&&(y.__s||(y.__s=y.state),ue.getDerivedStateFromProps&&(y.__s==y.state&&(y.__s=_({},y.__s)),_(y.__s,ue.getDerivedStateFromProps(E,y.__s)))),b=y.props,w=y.state,y.__v=n,r.__c){if(E!==b&&D&&!ue.getDerivedStateFromProps&&y.componentWillReceiveProps&&y.componentWillReceiveProps(E,ne),n.__v==r.__v&&!(8&y.__g)||!(4&y.__g)&&y.shouldComponentUpdate&&!1===y.shouldComponentUpdate(E,y.__s,ne)){n.__v!=r.__v&&(y.props=E,y.state=y.__s,y.__g&=-9),n.__e=r.__e,n.__k=r.__k,n.__k.some(function(e){e&&(e.__=n)}),p.push.apply(y.__h,y.__k),y.__k=[],y.__h.length&&s.push(y),c=C(r);break n}y.componentWillUpdate&&y.componentWillUpdate(E,y.__s,ne),D&&y.componentDidUpdate&&y.__h.push(function(){y.componentDidUpdate(b,w,T)})}else D&&!ue.getDerivedStateFromProps&&y.componentWillMount&&y.componentWillMount(),D&&y.componentDidMount&&y.__h.push(y.componentDidMount);y.context=ne,y.props=E,y.__P=t,y.__g&=-5,O=e.__r,re=D?25:0;do y.__g&=-9,O&&O(n),f=y.render(y.props,y.state=y.__s,y.context);while(8&y.__g&&++re<25);D&&(p.push.apply(y.__h,y.__k),y.__k=[]),y.state=y.__s,y.getChildContext&&(i=_({},i,y.getChildContext())),D&&r.__c&&y.getSnapshotBeforeUpdate&&(T=y.getSnapshotBeforeUpdate(b,w)),ie=f&&f.type===x&&f.key==null?f.props.children:f,E.__P&&(f=c,a=(t=E.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=t&&(r.__k.some(function(e){e&&de(e,e)}),r.__k=null),c=r.__k?C(r,0):null),c=ee(t,h(ie)?ie:[ie],n,r,i,a,o,s,c,l,u),E.__P&&(n.__e=null,c=f),n.__u&=-161,m&&m.some(v),y.__h.length&&s.push(y),1&y.__g&&(y.__g&=-4)}catch(t){if(s.length=g,n.__v=null,l||o){if(t&&t.then){if(n.__u|=128|l,o){for(~(A=o.indexOf(c||void 0))||(A=o.length);(ce=o[A-1])&&ce.nodeType==8;)A--;for(;A<o.length;A++)if(ce=o[A]){if(o[A]=null,k){if(ce==ae)break}else{if(ce.nodeType!=8)break;ce.data.startsWith(`$s`)&&(ae=oe(k=ce))}}}if(!k){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;k=c}(f=oe(k=n.__c.__z||(n.__c.__z=k)))?(n.__e=k,c=f):n.__e=c,c&&=c.nextSibling}else o&&o.some(v)}else n.__e=r.__e;n.__k||=r.__k||[],t&&t.then||se(n),e.__e(t,n,r)}}else c=n.__e=le(r.__e,n,r,i,a,o,s,l,u,t);return(f=e.diffed)&&f(n),c}function oe(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function se(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(se))}function ce(t,n,r){for(var i=0;i<r.length;)ue(r[i++],r[i++],r[i++]);e.__c&&e.__c(n,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(e){e.call(n)})}catch(t){e.__e(t,n.__v)}})}function le(t,n,r,i,a,o,s,c,l,u){var d,p,_,y,b,x,S,w,T=r.props||f,E=n.props,D=n.type;if(D==`svg`?a=`http://www.w3.org/2000/svg`:D==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(d=0;d<o.length;d++)if((b=o[d])&&(D?b.localName==D:b.nodeType==3)){t=b,o[d]=null;break}}if(!t){if(w=u.ownerDocument||document,!D)return w.createTextNode(E);t=w.createElementNS(a,D,E.is?E:u),c&&=(e.__m&&e.__m(n,o),!1),o=null}if(D){if(u=D==`template`&&t.content||t,o=D==`textarea`&&E.defaultValue!=null?null:o&&g.call(u.childNodes),!c&&o)for(T={},d=0;d<t.attributes.length;d++)T[(b=t.attributes[d]).name]=b.value;for(d in T)b=T[d],d==`dangerouslySetInnerHTML`?_=b:d==`children`||d in E||d==`value`&&`defaultValue`in E||d==`checked`&&`defaultChecked`in E||k(t,d,null,b,a);for(d in E)b=E[d],d==`children`?y=b:d==`dangerouslySetInnerHTML`?p=b:d==`value`?x=b:d==`checked`?S=b:c&&typeof b!=`function`||T[d]===b||k(t,d,b,T[d],a);p?(c||_&&(p.__html==_.__html||p.__html==t.innerHTML)||(t.innerHTML=p.__html),n.__k=[]):(_&&(t.textContent=``),(D==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&m.test(D))&&(a=`http://www.w3.org/1999/xhtml`),ee(u,h(y)?y:[y],n,r,i,a,o,s,o?o[0]:r.__k&&C(r,0),c,l),o&&o.some(v)),c&&D!=`textarea`||(d=`value`,D==`progress`&&x==null?t.removeAttribute(d):x==null||x===t[d]&&(D!=`progress`||x)||k(t,d,x,T[d],a),d=`checked`,S!=null&&S!=t[d]&&k(t,d,S,T[d],a))}else T===E||c&&t.data==E||(t.data=E);return t}function ue(t,n,r,i){try{typeof t==`function`?n?n.__x=t(n)||1:(i&&=i.__c||i.__e)&&(n=i.__x)&&(i.__x=null,typeof n==`function`?n():t(null)):t.current=n}catch(t){e.__e(t,r)}}function de(t,n,r){var i,a,o,s;if(e.unmount&&e.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||ue(i,null,n,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(t){e.__e(t,n)}i.__P=i.__n=null}if(i=t.__k)for(s=0;s<i.length;s++)i[s]&&de(i[s],n,typeof t.type!=`function`||r&&!t.props.__P);!r&&(i=t.__c)&&(i=i.__z)&&(a=oe(i,o=[]))&&(i==t.__e&&o.some(v),v(a),v(i)),r||v(t.__e),t.__e=t.__c=t.__=null}function fe(e,t,n){return this.constructor(e,n)}function pe(t,n){var r,i,a,o;e.__&&e.__(t,n),n.nodeType==9&&(n=n.documentElement),i=(r=t&&32&t.__u)?null:n.__k,n.__k=b(x,{children:[t]}),a=[],o=[],A(n,n.__k,i||f,f,n.namespaceURI,i?null:n.firstChild?g.call(n.childNodes):null,a,i?i.__e:n.firstChild,r,o),ce(a,n.__k,o),n.__k.props.children=null}e={__e:function(e,t,n,r){for(var i,o,s;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((s=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),s=1),s&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw a=0,e}},t=0,n=function(e){return e!=null&&e.constructor===d},S.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=_({},this.state)),typeof e==`function`&&(e=e(_({},n),this.props)),e&&(_(n,e),this.__v&&(t&&this.__k.push(t),E(this)))},S.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),E(this))},S.prototype.render=x,r=[],a=0,o=function(e,t){return e.__v.__b-t.__v.__b},s=Symbol(),c=/(PointerCapture)$|Capture$/i,l=0,u={};var me={p:1e-12,n:1e-9,u:1e-6,µ:1e-6,m:.001,k:1e3,M:1e6,meg:1e6,G:1e9},he={Ω:[`Ω`,`ohm`,`ohms`],F:[`F`],H:[`H`],V:[`V`],A:[`A`],W:[`W`],Hz:[`Hz`],s:[`s`],K:[`K`],"%":[`%`],Vpp:[`Vpp`]},ge={Ω:`a resistance`,F:`a capacitance`,H:`an inductance`,V:`a voltage`,A:`a current`,W:`a power`,Hz:`a frequency`,s:`a time`,K:`a temperature`,"%":`a percentage`,Vpp:`a peak-to-peak voltage`,"":`a plain number`},_e={Ω:`ohms, like 4.7k`,F:`farads, like 100n`,H:`henries, like 10m`,V:`volts, like 5V`,A:`amps, like 0.5A`,W:`watts, like 0.5W`,Hz:`hertz, like 1kHz`,s:`seconds, like 1ms`,K:`kelvin, like 3950K`,"%":`a percentage, like 5%`,Vpp:`volts peak to peak, like 2Vpp`,"":`a plain number, like 0.5`},ve={Ω:`10M or 4.7k`,F:`100n or 10u`,H:`10m`,V:`5V`,A:`0.5A`,W:`0.5W`,Hz:`1kHz`,s:`1ms`,K:`3950K`,"%":`5%`,Vpp:`2Vpp`,"":`0.5`},ye=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(.*)$/,be=e=>{for(let[t,n]of Object.entries(he))if(n.some(t=>t.length>1?t.toLowerCase()===e.toLowerCase():t===e))return t;return null};function xe(e){if(e===``)return{scale:1,unit:``};let t=be(e);if(t)return{scale:1,unit:t};let n=/^meg/i.exec(e)?`meg`:e[0],r=me[n];if(r===void 0)return null;let i=e.slice(n.length);if(i===``)return{scale:r,unit:``};let a=be(i);return a?{scale:r,unit:a}:null}function Se(e,t){let n=e.replace(/Ω/g,`Ω`).replace(/μ/g,`µ`),r=ye.exec(n),i=r?xe(r[2]):null,a=i!==null&&i.unit===`%`&&i.scale!==1;if(r&&i&&!a&&(i.unit===``||i.unit===t)){let e=Math.round(Math.log10(i.scale))+(i.unit===`%`?-2:0),[t,n=`0`]=r[1].split(/[eE]/),a=Number(`${t}e${Number(n)+e}`);if(Number.isFinite(a))return{value:a}}if(r&&t!==`K`&&r[2].startsWith(`K`)){let e=`${r[1]}k${r[2].slice(1)}`;if(`value`in Se(e,t))return{why:`has a capital K, which is kelvin. Write kilo as a small k: ${e}.`}}return r&&i&&!a&&i.unit!==``&&i.unit!==t?{why:`is ${ge[i.unit]}; this takes ${_e[t]}.`}:{why:`is not a value. Write it like ${ve[t]}.`}}var Ce=[[`G`,1e9],[`M`,1e6],[`k`,1e3],[``,1],[`m`,.001],[`u`,1e-6],[`n`,1e-9],[`p`,1e-12]],we=e=>String(Number(e.toPrecision(6))),Te=new Set([`Ω`,`F`,`H`,`V`,`A`,`W`,`Hz`,`s`,`Vpp`]);function j(e,t,n=!1){if(t===`%`)return`${we(e*100)}${n?`%`:``}`;let r=n&&t!==``?t:``;if(!Te.has(t)||e===0)return`${we(e)}${r}`;for(let[n,i]of Ce){if(t===`Hz`&&i<1)continue;let a=Number((e/i).toPrecision(6));if(Math.abs(a)>=1&&Math.abs(a)<1e3)return`${a}${n}${r}`}return`${we(e)}${r}`}function Ee(e){return e.name===`tol`?`%`:e.unit===`Ω`||e.unit===`F`||e.unit===`H`||e.unit===`V`||e.unit===`A`||e.unit===`K`?e.unit:``}function De(e,t){return t.kind===`position`?e===`toggle-3pos`?{lo:-1,hi:1,steps:[-1,0,1]}:{lo:t.min??0,hi:t.max??1}:{lo:0,hi:1,steps:[0,1]}}function Oe(e,t){return e.pinNames?.[t]??t}function ke(e,t){let n=t.toLowerCase();if(e.pinNames){let t=Object.entries(e.pinNames).find(([,e])=>e.toLowerCase()===n);if(t)return t[0]}return e.pins.find(e=>e.toLowerCase()===n)??null}var Ae=/^[A-Za-z0-9_+\-/]+$/;function je(e){let t=[],n=new Map;for(let r of e.pins){let i=e.pinNames?.[r];if(i===void 0)continue;if(!Ae.test(i)){t.push({pin:r,text:`pin ${r}'s name "${i}" can use only letters, digits and _ + - /.`});continue}if(i!==r&&e.pins.includes(i)){t.push({pin:r,text:`pin ${r}'s name "${i}" is the number of another pin. Pick a name that is not a pin number.`});continue}let a=n.get(i.toLowerCase());a===void 0?n.set(i.toLowerCase(),r):t.push({pin:r,text:`pin ${r}'s name "${i}" is also pin ${a}'s name. Names must differ, ignoring case.`})}return t}var Me={D:[`A`,`K`],NPN:[`C`,`B`,`E`],PNP:[`C`,`B`,`E`],NJF:[`D`,`G`,`S`],PJF:[`D`,`G`,`S`],NMOS:[`D`,`G`,`S`],PMOS:[`D`,`G`,`S`],VDMOS:[`D`,`G`,`S`]},Ne={bytes:262144,depth:8,elements:2e4},Pe=`D, NPN, PNP, NJF, PJF, NMOS, PMOS or VDMOS`,Fe=new Set([`0`,`gnd`]),Ie=new Set(`r.res.c.cap.l.ind.sw.csw.vswitch.iswitch.urc.ltra.txl.cpl.d.npn.pnp.njf.pjf.nmos.pmos.nmf.pmf.vdmos.nhfet.phfet.gain.summer.mult.divide.limit.climit.pwl.sine.triangle.square.oneshot.slew.int.d_dt.s_xfer.core.hyst.lcouple.aswitch.ilimit.cmeter.lmeter.zener.potentiometer.memristor.sidiode.inductor.capacitor.multi_input_pwl.astate.delay.seegen.cpline.d_and.d_buffer.d_dff.d_dlatch.d_fdiv.d_genlut.d_inverter.d_jkff.d_lut.d_nand.d_nor.d_open_c.d_open_e.d_or.d_osc.d_pulldown.d_pullup.d_pwm.d_ram.d_srff.d_srlatch.d_tff.d_tristate.d_xnor.d_xor.adc_bridge.dac_bridge.bidi_bridge.d_to_real.real_delay.real_gain.real_to_v`.split(`.`)),Le=new Set([`d_source`,`d_state`,`filesource`,`table2d`,`table3d`]),Re=new Set([`d_process`,`d_cosim`]),ze=/(?<![\w])(\w*file)\s*=/i,Be=101;function Ve(e){let t=/[^\t\x20-\x7e]/.exec(e)?.[0];return t===void 0?null:t===`\xA0`?`There is a non-breaking space here, which the simulator does not read as a space. Retype it as a plain space.`:/[\p{C}\p{Z}]/u.test(t)?`There is an invisible character here, which the simulator cannot read. Delete it and retype the line.`:`There is a "${t}" here, which the simulator cannot read. Retype it with plain keyboard characters.`}var He=new Set([`.options`,`.option`,`.opt`,`.global`,`.temp`,`.ic`,`.nodeset`,`.csparam`]),Ue=new Set([`.include`,`.inc`,`.lib`,`.load`]),We=new Set([`.tran`,`.ac`,`.dc`,`.op`,`.noise`,`.tf`,`.sens`,`.pz`,`.disto`,`.four`,`.print`,`.plot`,`.probe`,`.save`,`.meas`,`.measure`,`.width`,`.step`,`.end`]);function Ge(e){let t=e.toLowerCase();return He.has(t)?`${e} would change settings for the whole bench. Delete it and try again.`:Ue.has(t)?`${e} would read another file. Paste that file's text here instead.`:We.has(t)?`${e} belongs to a whole circuit, not a part. Delete it and try again.`:`${e} is not something a part can hold. Delete it and try again.`}var Ke=(e,t,n,r,i)=>({kind:e,name:t,ports:[],line:n,parent:r,subckts:new Map,models:new Map,elements:[],first:i,last:i});function qe(e){let t=e.trimStart();if(t.startsWith(`*`)||t.startsWith(`//`))return``;let n=e.indexOf(`;`),r=n>=0?e.slice(0,n):e;for(let e=0;e<r.length;e++)if(r[e]===`$`&&(e===0||/\s/.test(r[e-1]))&&(e+1===r.length||/\s/.test(r[e+1]))){r=r.slice(0,e);break}return r}var Je=e=>e.trim().replace(/\s*=\s*/g,`=`).split(/\s+/),Ye=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g,` `);function Xe(e){let t=e.findIndex(e=>/^(params|optional):/i.test(e)||e.includes(`=`));return t<0?e:e.slice(0,t)}function Ze(e,t,n){let r=e[0].toLowerCase(),i=e.slice(1),a=i.map(e=>e.toLowerCase()),o=e=>a.slice(0,e),s=a.flatMap(e=>e.includes(`(`)?[e,e.slice(0,e.indexOf(`(`))]:[e]),c=(e,n)=>({name:r,nodes:e,words:s,line:t,...n===void 0?{}:{callee:n}});switch(r[0]){case`x`:{let e=i.findIndex(e=>/^params:/i.test(e)||e.includes(`=`)),t=e<0?i.length:e;return c(o(t-1),i[t-1])}case`s`:case`t`:case`o`:return c(o(4));case`m`:{let e=a.findIndex((e,t)=>t>=3&&t<=5&&n.has(e));return c(o(e>=3?e:4))}case`j`:case`z`:case`u`:return c(o(3));case`k`:return c([]);case`q`:return c(i.length>=5&&!n.has(a[3])&&n.has(a[4])?o(4):o(3));case`e`:case`g`:{let e=/^poly\s*\(\s*(\d+)\s*\)(.*)$/i.exec(i.slice(2).join(` `));if(e){let t=e[2].replace(/[(),]/g,` `).trim().split(/\s+/).filter(Boolean).slice(0,2*Number(e[1]));return c([...o(2),...t.map(e=>e.toLowerCase())])}let t=i[2]??``;return c(o(/^(value|vol|cur|table|laplace|freq|and|or|nand|nor)\b/i.test(t)||t.includes(`=`)||t.includes(`{`)?2:4))}case`a`:return c(i.slice(0,-1).join(` `).replace(/[[\]()]/g,` `).trim().split(/\s+/).filter(e=>e&&!e.startsWith(`%`)).map(e=>(e.startsWith(`~`)?e.slice(1):e).toLowerCase()).filter(e=>e!==`null`));default:return c(o(2))}}function Qe(e){let t=e.replace(/^﻿/,``).split(/\r\n|\r|\n/),n=Ke(`subckt`,``,0,null,0),r={physical:t,root:n,order:[],params:[],problems:[],twice:[]},i=(e,t)=>{r.problems.push({line:e,text:t})},a=[];t.forEach((e,t)=>{let n=qe(e),r=Ve(n);if(r&&i(t+1,r),!n.trim())return;/\\\\\s*$/.test(e)&&i(t+1,`This line ends in \\\\, which the simulator joins to the next line. Delete the \\\\ (use a + line to continue a line).`);let o=n.trimStart();if(o.startsWith(`+`)){let e=a.at(-1);e?(e.text+=` ${o.slice(1)}`,e.last=t):i(t+1,`A + line continues a line, but there is none before it.`)}else a.push({line:t+1,text:n,first:t,last:t})});let o=new Set;for(let e of a){let t=Je(e.text);t[0].toLowerCase()===`.model`&&t[1]&&o.add(t[1].toLowerCase())}let s=[n],c=!1,l=(e,t)=>{let i=t.name.toLowerCase(),a=e.get(i);a?r.twice.push({def:t,problem:{line:t.line,text:`${t.name} is defined twice here (also line ${a.line}). Delete one of them.`}}):e.set(i,t),t.parent===n&&r.order.push(t)},u=!1;for(let e of a){let t=Je(e.text),a=t[0],d=a.startsWith(`.`)?a.toLowerCase():null,f=s[s.length-1];if(c){d===`.endc`&&(c=!1);continue}let p=!1;if(d===`.subckt`){if(!t[1]){i(e.line,`.subckt needs a name.`);continue}s.length-1>Ne.depth&&!u&&(u=!0,i(e.line,`${t[1]} is defined inside more than ${Ne.depth} other .subckts.`)),t.slice(2).some(e=>/^optional:/i.test(e))&&i(e.line,`OPTIONAL: is PSpice's and the simulator cannot read it. Make those pins ordinary ports: delete OPTIONAL: and the =… after each name.`);let n=Ke(`subckt`,t[1],e.line,f,e.first);n.ports=Xe(t.slice(2)),l(f.subckts,n),s.push(n)}else if(d===`.ends`){if(s.length===1)i(e.line,`.ends has no .subckt to end.`);else{let t=s.pop();t.last=e.last}}else if(d===`.model`){let n=/^[A-Za-z_]\w*/.exec(t[2]??``)?.[0];if(!t[1]||!n){i(e.line,`.model needs a name and a type.`);continue}let r=n.toLowerCase(),a=Re.has(r)?`${n} runs a program on the computer; a part cannot do that.`:Le.has(r)?`${n} reads a file from the computer; a part cannot do that.`:Ie.has(r)?null:`${n} is not a model type the simulator can run. Delete it and try again.`;a&&(i(e.line,a),p=!0);let o=Ke(`model`,t[1],e.line,f,e.first);o.type=n.toUpperCase(),o.last=e.last,l(f.models,o)}else if(d===`.param`||d===`.func`)f===n&&r.params.push({first:e.first,last:e.last});else if(d===`.control`){i(e.line,`${a} runs commands, which a part cannot do. Delete the .control block and try again.`),c=!0;continue}else if(d){i(e.line,Ge(a));continue}else if(f===n)i(e.line,`${a} is outside any .subckt, so it has no pins.`);else{let n=/^[eg]/i.test(a)?/^(n?and|n?or)\s*\(\s*(\d+)\s*\)/i.exec(t.slice(3).join(` `)):null;n&&i(e.line,`${a} uses ${n[1].toUpperCase()}(${n[2]}), PSpice's gate form for E and G sources, which the simulator cannot run.`),f.elements.push(Ze(t,e.line,o))}let m=p?null:ze.exec(e.text);m&&i(e.line,`${m[1].toLowerCase()}= reads a file from the computer; a part cannot do that.`)}for(let e of s.slice(1))i(e.line,`.subckt ${e.name} has no .ends.`);return r.problems.sort((e,t)=>(e.line??0)-(t.line??0)),r}var $e=e=>new TextEncoder().encode(e).length>Ne.bytes,et={line:null,text:`The text is over 256 kB. Paste only the part's own .subckt or .model and what it uses, not the whole library.`};function tt(e){if($e(e))return{found:[],problems:[et]};let t=Qe(e);return{found:t.order.map(e=>e.kind===`subckt`?{kind:`subckt`,name:e.name,ports:e.ports,line:e.line}:{kind:`model`,name:e.name,type:e.type,ports:Me[e.type]??[],line:e.line}),problems:[...t.problems,...t.twice.map(e=>e.problem)].sort((e,t)=>(e.line??0)-(t.line??0))}}function nt(e,t,n){let r=t.toLowerCase();for(let t=e;t;t=t.parent){let e=t[n].get(r);if(e)return e}}function rt(e){let t=e;for(;t.parent&&t.parent.parent;)t=t.parent;return t}function it(e,t){if($e(e))return{problems:[et]};let n=Qe(e);if(n.problems.length)return{problems:n.problems};let r=t.toLowerCase(),i=n.root.subckts.get(r)??n.root.models.get(r);if(!i)return{problems:[{line:null,text:`There is no .subckt or .model called ${t} in the text.`}]};let a=n.twice.filter(e=>e.def.parent===n.root&&e.def.kind===i.kind&&e.def.name.toLowerCase()===r);if(a.length)return{problems:a.map(e=>e.problem)};let o=e=>e.trim()&&!qe(e).trim()&&!e.trimStart().startsWith(`*`)?`*${e}`:e,s=e=>[...e].sort((e,t)=>e.first-t.first).map(e=>n.physical.slice(e.first,e.last+1).map(o).join(`
`)).join(`
`);if(i.kind===`model`){let e=Me[i.type];return e?{model:{name:i.name,kind:`model`,type:i.type,ports:e,text:s([i,...n.params]),groundInside:!1,internalNodes:[],elements:1}}:{problems:[{line:i.line,text:`${i.name} is a .model of type ${i.type}; a part can be made from ${Pe} models, or a .subckt.`}]}}let c=i.ports.filter(e=>e.includes(`#`)).map(e=>({line:i.line,text:`Port ${e} of ${i.name} has a #, which a part file cannot write (# starts a comment there). Rename it in the model text.`}));for(let e of i.ports.filter(e=>Fe.has(e.toLowerCase())))c.push({line:i.line,text:`Port ${e} of ${i.name} is ground in the simulator, so its pin would join nothing. Rename it in the model text, on the .subckt line and inside.`});let l=e=>Math.min(e,Ne.elements+1),u=new Map,d=[],f=null,p=!1,m=e=>{let t=u.get(e);if(t)return t;let n=d.indexOf(e);if(n>=0){let t=[...d.slice(n),e].map(e=>e.name);return f=t.length===2?`${t[0]} calls itself.`:`${t[0]} calls ${t[1]}${t.slice(2).map(e=>`, which calls ${e}`).join(``)}.`,null}if(d.length>=Ne.depth)return p=!0,null;d.push(e);let r=1,i=0,a=0;for(let t of e.elements){if(t.callee===void 0){i=l(i+1);continue}let n=nt(e,t.callee,`subckts`);if(!n){c.push({line:t.line,text:`${t.callee} is not defined in the text.`});continue}let o=m(n);if(!o)return d.pop(),null;r=Math.max(r,o.depth+1),i=l(i+o.count),a=l(a+1+o.copies)}if(d.pop(),r>Ne.depth)return p=!0,null;let o={depth:r,count:i,copies:a};return u.set(e,o),o},h=m(i);if(f&&c.push({line:i.line,text:f}),p&&c.push({line:i.line,text:`${i.name} has .subckts nested more than ${Ne.depth} deep.`}),h&&h.count>Ne.elements?c.push({line:i.line,text:`${i.name} expands to more than ${Ye(Ne.elements)} elements; a part can have at most ${Ye(Ne.elements)} elements.`}):h&&h.copies>Ne.elements&&c.push({line:i.line,text:`${i.name} makes more than ${Ye(Ne.elements)} copies of .subckts once expanded; a part can make at most ${Ye(Ne.elements)}.`}),c.length||!h)return{problems:c};let g=[...u.keys()],_=new Set(g.map(rt));for(let e of g)for(let t of e.elements)for(let n of t.words){let t=nt(e,n,`models`);t&&_.add(rt(t))}let v=n.twice.filter(e=>e.def.parent!==n.root&&_.has(rt(e.def)));if(v.length)return{problems:v.map(e=>e.problem)};let y=new Map,b=e=>{let t=y.get(e);if(t)return t;let n=new Set(e.ports.map(e=>e.toLowerCase())),r=new Set,i=e=>(r.add(e),r.size>=Be);listing:{for(let t of e.elements)for(let e of t.nodes)if(!n.has(e)&&!Fe.has(e)&&i(e))break listing;for(let t of e.elements)if(t.callee!==void 0){for(let n of b(nt(e,t.callee,`subckts`)))if(i(`${t.name}.${n}`))break listing}}let a=[...r];return y.set(e,a),a};return{model:{name:i.name,kind:`subckt`,ports:i.ports,text:s([..._,...n.params]),groundInside:g.some(e=>e.elements.some(e=>e.nodes.some(e=>Fe.has(e)))),internalNodes:b(i),elements:h.count}}}var at=[`Diode`,`LED`,`Transistor`,`Op-amp`,`Comparator`,`Timer`,`Logic`,`Regulator`,`Sensors`,`Passive`,`Other`],ot=`vlab part 1`,st=new Set([`id`,`name`,`category`,`package`,`by`,`source`,`license`,`copies`,`fail`,`dialect`]),ct=`id, name, category, package, by, source, license, copies, pin, rating, fail, dialect, check, expect or model`,lt=/^[a-z0-9][a-z0-9-]{1,39}$/,ut=60,dt=26,ft=.5,pt=1,mt={DCV:`V`,ACV:`V`,DIODE:`V`,DCA:`A`,ACA:`A`,OHM:`Ω`},ht=/^\s*vlab\s+part\b/i,gt=65536,_t=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,vt=e=>String.fromCharCode(65+e);function yt(e){return e.replace(/#.*/,``).replace(/[​-‍⁠﻿]/g,``).replace(/[\t\p{Zs}]/gu,` `).replace(/[‐-―−]/g,`-`).trim()}var bt=e=>yt(e).split(` `).filter(e=>e!==``),xt=e=>e.replace(/^﻿/,``).replace(/\r\n?/g,`
`);function St(e){let[t=``,n,...r]=e.map(e=>e.toLowerCase()),i=n!==void 0&&/^\d+$/.test(n)&&r.length===0?Number(n):NaN,a=n===void 0;return t===`axial`&&a?{pkg:{kind:`axial`,span:4},pins:2,is:`an axial part`}:t===`radial`&&a?{pkg:{kind:`radial`,span:2},pins:2,is:`a radial part`}:t===`to92`&&a?{pkg:{kind:`to92`},pins:3,is:`a TO-92`}:t===`to220`&&a?{pkg:{kind:`to220`},pins:3,is:`a TO-220`}:t===`dip`?i>=4&&i<=40&&i%2==0?{pkg:{kind:`dip`,pins:i},pins:i,is:`a DIP-${i}`}:{why:`A DIP has an even number of pins, 4 to 40, like dip 8.`}:t===`sip`?i>=2&&i<=20?{pkg:{kind:`sip`,pins:i},pins:i,is:`a SIP-${i}`}:{why:`A SIP has 2 to 20 pins, like sip 4.`}:{why:`package is axial, radial, to92, to220, dip and its pins, or sip and its pins.`}}function Ct(e,t){for(let n of e.split(`
`)){let e=bt(n);if(e[0]?.toUpperCase()===t&&e[1]?.toLowerCase()===`dmm`)return mt[e[2]?.toUpperCase()??``]??``}return null}function wt(e,t){let n=[],r=(e,t)=>{n.push({line:e,text:t})},i=new Map,a=[],o=[],s=[],c,l,u=e.findIndex(e=>yt(e)!==``);if(u<0)return{problems:[{line:null,text:`There is nothing to read.`}]};let d=0;for(let t of e){if(bt(t)[0]?.toLowerCase()===`model`)break;if(d+=t.length+1,d>gt)return{problems:[{line:null,text:`The lines before model come to more than 64 kB, far more than a part needs. Check that this is a part file.`}]}}let f=bt(e[u]).map(e=>e.toLowerCase());if(f[0]===`vlab`)f.join(` `)!==ot&&r(t+u,f[1]===`part`&&f[2]&&f[2]!==`1`&&f.length===3?`This part file is version ${f[2]}; this site reads version 1.`:`The first line must be "${ot}".`),u++;else{let n=e.findIndex((e,t)=>t>u&&bt(e).map(e=>e.toLowerCase()).join(` `)===ot),i=n<0?0:e.slice(u,n).filter(e=>yt(e)!==``).length;r(t+u,n<0?`The first line must be "${ot}".`:`The first line must be "${ot}". Delete the ${i===1?`line`:`${i} lines`} above it.`),n>=0&&(u=n+1)}for(;u<e.length;u++){let n=t+u,d=bt(e[u]);if(d.length===0)continue;let f=d[0].toLowerCase();if(f===`model`){l={n,name:d[1],text:e.slice(u+1).join(`
`)},d.length>2&&r(n,`model takes one name, like model LM358.`);break}if(f===`check`){d.length>1&&r(n,`check is a line of its own; the circuit goes on the lines after it.`);let t=t=>{for(let n=u+1;n<e.length;n++)if(t(e[n]))return n;return-1},i=t(e=>yt(e).toLowerCase().replace(/\s+/g,` `)===`end check`);if(i<0){r(n,`check has no "end check" line after its circuit.`);let i=t(e=>bt(e)[0]?.toLowerCase()===`model`);u=(i<0?e.length:i)-1;continue}let a=e.slice(u+1,i).map(e=>e.trimStart());for(;a.length&&a[0].trim()===``;)a.shift();for(;a.length&&a[a.length-1].trim()===``;)a.pop();c?r(n,`check is written twice (lines ${c.n} and ${n}).`):a.length===0?r(n,`check has no circuit in it.`):c={n,circuit:a.join(`
`)},u=i}else if(f===`pin`)a.push({n,ws:d});else if(f===`rating`)o.push({n,ws:d});else if(f===`expect`)s.push({n,ws:d});else if(st.has(f)){let e=i.get(f);e?r(n,`${f} is written twice (lines ${e.n} and ${n}).`):i.set(f,{n,ws:d.slice(1)})}else r(n,`"${d[0]}" is not a part file line: they start with ${ct}.`)}let p=e=>i.get(e)?.ws.join(` `),m=(e,t)=>{let n=i.get(e);return n&&n.ws.length!==0||r(n?.n??null,t),n&&n.ws.length?n:void 0},h=m(`id`,`The file has no id line.`),g=h?.ws.join(` `)??``;h&&(lt.test(g)?g in Object.prototype&&r(h.n,`"${g}" cannot be a part id. Pick another.`):r(h.n,`id is 2 to 40 lower-case letters, digits and -, like lm358-ti.`));let _=m(`name`,`The file has no name line.`),v=p(`name`)??``;_&&v.length>ut&&r(_.n,`name is at most ${ut} characters.`);let y=m(`category`,`The file has no category line. Pick ${_t(at.slice(0,-1))} or Other.`),b=at.find(e=>e.toLowerCase()===p(`category`)?.toLowerCase());y&&!b&&r(y.n,`${p(`category`)} is not a category: pick ${at.slice(0,-1).join(`, `)} or Other.`);let x=m(`source`,`The file has no source line. Say where the model came from.`),S=m(`package`,`The file has no package line, like package dip 8.`),C=S?St(S.ws):void 0;S&&C&&`why`in C&&r(S.n,C.why);let w=C&&`pkg`in C?C:void 0,T=i.get(`copies`),E=1;if(T){let e=T.ws.length===1&&/^\d+$/.test(T.ws[0])?Number(T.ws[0]):NaN;e>=1&&e<=dt?E=e:r(T.n,`copies is a whole number from 1 to ${dt}.`)}let D=i.get(`fail`),ee=D?D.ws.join(` `).toLowerCase():`open`;D&&ee!==`open`&&ee!==`short`&&r(D.n,`fail is open or short.`);let te=i.get(`dialect`),ne=te?.ws.join(` `).toLowerCase();te&&ne!==`pspice`&&ne!==`ltspice`&&r(te.n,`dialect is pspice or ltspice.`);let O;if(!l)r(null,`The file has no model line. End the header with model and the name of the .subckt or .model, then the SPICE text.`);else if(!l.name)r(l.n,`model needs the name of the .subckt or .model the part is, like model LM358.`);else{let e=it(l.text,l.name);if(`problems`in e)for(let t of e.problems)r(t.line===null?l.n:l.n+t.line,t.text);else O=e.model}let re=new Map,ie=Array.from({length:E},()=>(O?.ports??[]).map(()=>[]));for(let{n:e,ws:t}of a){let[,n,i,...a]=t;if(n===void 0){r(e,`pin needs its number and name, like pin 1 OUT.`);continue}let o=/^\d+$/.test(n)?String(Number(n)):n;if(!/^\d+$/.test(n)||Number(o)<1){r(e,`pin "${n}" is not a pin number.`);continue}if(w&&Number(o)>w.pins){r(e,`pin ${o}: ${w.is} has pins 1 to ${w.pins}.`);continue}let s=re.get(o);if(s){r(e,`pin ${o} is written twice (lines ${s.n} and ${e}).`);continue}if(i===void 0){r(e,`pin ${o} needs a name, like pin ${o} OUT.`);continue}let c={pin:o,name:i,ports:[],n:e};if(re.set(o,c),O)for(let t of a){let n=0,i=t;if(E>1){let a=/^([A-Za-z])\.(.+)$/.exec(t);if(!a){r(e,`pin ${o}: "${t}" needs its copy, like A.${t}.`);continue}n=a[1].toUpperCase().charCodeAt(0)-65,i=a[2]}let a=O.ports.findIndex(e=>e.toLowerCase()===i.toLowerCase());a<0?r(e,`pin ${o} joins ${t}, which is not a port of ${O.name}. Its ports are ${_t(O.ports)}.`):n>=E?r(e,`pin ${o} joins port ${O.ports[a]} of copy ${vt(n)}, but this part has ${E} copies.`):ie[n][a].some(e=>e.pin===o)?r(e,`pin ${o} lists port ${O.ports[a]}${E>1?` of copy ${vt(n)}`:``} twice.`):(c.ports.push({copy:n,port:O.ports[a]}),ie[n][a].push({pin:o,n:e}))}}if(w&&S)for(let e=1;e<=w.pins;e++)!re.has(String(e))&&!a.some(t=>t.ws[1]!==void 0&&/^\d+$/.test(t.ws[1])&&Number(t.ws[1])===e)&&r(S.n,`pin ${e} has no line. Write it, with no ports if nothing inside joins it.`);if(O){let e=T?.n??l.n;ie.forEach((t,n)=>t.forEach((t,i)=>{let a=`port ${O.ports[i]}${E>1?` of copy ${vt(n)}`:``}`;t.length===0?r(e,`${a} is on no pin.`):t.length>1&&r(t[t.length-1].n,`${a} is on pins ${_t(t.map(e=>e.pin))}.`)}))}let k=[...re.values()].sort((e,t)=>Number(e.pin)-Number(t.pin)),ae=Object.fromEntries(k.map(e=>[e.pin,e.name]));for(let e of je({pins:k.map(e=>e.pin),pinNames:ae}))r(re.get(e.pin).n,e.text);let A=e=>k.find(t=>t.pin===e||t.name.toLowerCase()===e.toLowerCase())?.pin,oe=[],se=(e,t,n,i)=>{let a=Se(n,i);if(`why`in a)r(e,`${t} "${n}" ${a.why}`);else if(!(a.value>0))r(e,`${t} "${n}" must be more than 0.`);else return a.value},ce={voltage:{pins:2,unit:`V`,like:`rating voltage takes two pins and a limit, like rating voltage VCC GND 32V.`},current:{pins:1,unit:`A`,like:`rating current takes a pin and a limit, like rating current OUT 20mA.`},power:{pins:0,unit:`W`,like:`rating power takes a limit, like rating power 500mW.`}},le,ue,de=new Map;for(let{n:e,ws:t}of o){let n=t[1]?.toLowerCase()??``,i=Object.hasOwn(ce,n)?ce[n]:void 0;if(!i){r(e,`rating is voltage, current or power.`);continue}let a=t.slice(2);if(a.length!==i.pins+1&&a.length!==i.pins+2){r(e,i.like);continue}let o=a.slice(0,i.pins).map(e=>({t:e,pin:A(e)})),s=o.find(e=>e.pin===void 0);if(s){r(e,`rating: there is no pin ${s.t}.`);continue}let c=se(e,`rating ${n}`,a[i.pins],i.unit),l=a[i.pins+1],u=l===void 0?pt:se(e,`rating ${n} time`,l,`s`);if(c===void 0||u===void 0)continue;let[d,f]=o.map(e=>e.pin);if(n===`voltage`){if(le&&le.tau!==u){r(e,`rating voltage takes the same time on every line; line ${le.n} has ${j(le.tau,`s`,!0)}.`);continue}le??={n:e,tau:u};let t=oe.find(e=>e.quantity===`voltage`);t?t.pairs.push(c===t.max?{pos:d,neg:f}:{pos:d,neg:f,max:c}):oe.push({quantity:`voltage`,max:c,tau:u,pairs:[{pos:d,neg:f}]})}else if(n===`current`){if(O&&re.get(d)?.ports.length===0){r(e,`rating current ${o[0].t}: pin ${d} joins nothing in the model, so it has no current to rate.`);continue}let t=de.get(d);if(t!==void 0){r(e,`pin ${d}'s current is rated twice (lines ${t} and ${e}).`);continue}de.set(d,e),oe.push({quantity:`current`,max:c,tau:u,pin:d})}else{if(ue!==void 0){r(e,`power is rated twice (lines ${ue} and ${e}).`);continue}ue=e,oe.push({quantity:`power`,max:c,tau:u,total:!0})}}let fe=[];for(let{n:e,ws:t}of s){if(t.length!==5&&(t.length!==7||t[5].toLowerCase()!==`after`)||t[3].toLowerCase()!==`to`){r(e,`expect is written like expect DMM1 4.9V to 5.1V, with after and a time at the end if it needs one.`);continue}if(!c){r(e,`expect needs a check circuit before it.`);continue}let n=t[1].toUpperCase(),i=Ct(c.circuit,n);if(i===null){r(e,`expect: ${n} is not in the check circuit.`);continue}let a=t=>{let n=Se(t,i);if(`why`in n)r(e,`expect "${t}" ${n.why}`);else return n.value},o=a(t[2]),s=a(t[4]),l=t.length===7?se(e,`expect after`,t[6],`s`):ft;o!==void 0&&s!==void 0&&l!==void 0&&(o>s?r(e,`expect: the low end comes first, like 4.9V to 5.1V.`):fe.push({dmm:n,lo:o,hi:s,after:l,line:e}))}if(n.length||!O||!w||!b){let e=e=>e.line??1/0;return{problems:n.map((e,t)=>({p:e,k:t})).sort((t,n)=>e(t.p)-e(n.p)||t.k-n.k).map(({p:e})=>e)}}return{part:{id:g,name:v,category:b,package:w.pkg,...p(`by`)?{by:p(`by`)}:{},source:x.ws.join(` `),...p(`license`)?{license:p(`license`)}:{},copies:E,pins:k.map(({pin:e,name:t,ports:n})=>({pin:e,name:t,ports:n})),ratings:oe,fail:ee,...ne?{dialect:ne}:{},...c?{check:{circuit:c.circuit,expects:fe}}:{},model:O,text:e.join(`
`)}}}function Tt(e){let t=xt(e).split(`
`),n=t.flatMap((e,t)=>ht.test(e)?[t]:[]);if(n.length===0)return[{raw:t,first:1}];let r=n.map((e,r)=>{let i=e,a=r===0?0:n[r-1]+1;for(;i>a&&yt(t[i-1])===``;)i--;return r===0?0:i});return r.map((e,n)=>({raw:t.slice(e,r[n+1]??t.length),first:e+1}))}function Et(e){for(let t=0;t<e.length;t++){let n=bt(e[t])[0]?.toLowerCase();if(n===`model`)return null;if(n!==`check`)continue;let r=e.findIndex((e,n)=>n>t&&yt(e).toLowerCase().replace(/\s+/g,` `)===`end check`);return r<0?null:{start:t,end:r}}return null}function Dt(e){for(let t=0;t<e.length;t++){let n=bt(e[t])[0]?.toLowerCase();if(n===`model`)return-1;if(n===`check`){let n=Et(e.slice(t));if(!n)return-1;t+=n.end}else if(n===`id`)return t}return-1}function Ot(e){let t=e.split(`
`),n=Dt(t);return n<0?void 0:bt(t[n])[1]}function kt(e,t){let n=e.split(`
`),r=Dt(n);if(r<0)return e;let i=bt(n[r])[1];n[r]=n[r].replace(/^(\s*id\s+)\S+/i,`$1${t}`);let a=Et(n);if(a&&i){let e=RegExp(`^(\\s*\\S+\\s+)${i.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}(?=\\s|$)`);for(let r=a.start+1;r<a.end;r++)bt(n[r])[1]===i&&(n[r]=n[r].replace(e,`$1${t}`))}return n.join(`
`)}function At(e){let t=Tt(e);return t.length>1?{problems:[{line:t[1].raw.findIndex(e=>ht.test(e))+t[1].first,text:`This holds more than one part; a part file holds one. Read it as a parts file.`}]}:wt(t[0].raw,t[0].first)}function jt(e){let t=[],n=[];return Tt(e).forEach(({raw:e,first:r},i)=>{let a=wt(e,r);if(`part`in a)t.push(a.part);else for(let e of a.problems)n.push({part:i+1,problem:e})}),{parts:t,problems:n}}function Mt(e,t){let n=j(e,t,!0),r=Se(n,t);return`value`in r&&r.value===e?n:`${e}${t}`}function Nt(e,t){let n=Ct(e,t.dmm)??``,r=t.after===ft?``:` after ${Mt(t.after,`s`)}`;return`expect ${t.dmm} ${Mt(t.lo,n)} to ${Mt(t.hi,n)}${r}`}function Pt(e,t,n){return n===null?`over range`:j(n,Ct(e,t.dmm)??``,!0)}function Ft(e,t){return`${Nt(e,t.expect)}: read ${Pt(e,t.expect,t.reading)}, ${t.pass?`pass`:`fail`}`}function It(e){let t=[ot],n=(e,n)=>{t.push(`${e.padEnd(9)} ${n}`)};n(`id`,e.id),n(`name`,e.name),n(`category`,e.category);let r=e.package;n(`package`,r.kind===`dip`||r.kind===`sip`?`${r.kind} ${r.pins}`:r.kind),e.by&&n(`by`,e.by),n(`source`,e.source),e.license&&n(`license`,e.license),e.copies>1&&n(`copies`,String(e.copies));let i=Math.max(4,...e.pins.map(e=>e.name.length));for(let n of e.pins){let r=n.ports.map(t=>e.copies>1?`${vt(t.copy)}.${t.port}`:t.port).join(` `);t.push(`pin ${n.pin.padEnd(2)} ${n.name.padEnd(i)} ${r}`.trimEnd())}let a=t=>e.pins.find(e=>e.pin===t)?.name??t,o=e=>e===pt?``:` ${Mt(e,`s`)}`;for(let n of e.ratings)if(n.quantity===`voltage`)for(let e of n.pairs??[])t.push(`rating voltage ${a(e.pos)} ${a(e.neg)} ${Mt(e.max??n.max,`V`)}${o(n.tau)}`);else n.quantity===`current`&&n.pin?t.push(`rating current ${a(n.pin)} ${Mt(n.max,`A`)}${o(n.tau)}`):n.quantity===`power`&&t.push(`rating power ${Mt(n.max,`W`)}${o(n.tau)}`);if(n(`fail`,e.fail),e.dialect&&n(`dialect`,e.dialect),e.check){t.push(`check`,...e.check.circuit.split(`
`).map(e=>e.trim()?`  ${e}`:``),`end check`);for(let n of e.check.expects)t.push(Nt(e.check.circuit,n))}return t.push(`model ${e.modelName}`),`${t.join(`
`)}\n${e.modelText.replace(/\n*$/,`
`)}`}function Lt(e,t){return`.model ${e} D(IS=5.00e-9 N=1.8536 RS=1.484 BV=${t})`}function Rt(e){return`.model ${e} D(IS=2.52e-9 N=1.752)`}var zt={ik_ua_per_klx:70,cap_pf_0v:70,dark_current_a:2e-9};function Bt(e){return`.model ${e} D(IS=${zt.dark_current_a} CJO=${zt.cap_pf_0v}p)`}function Vt(e){return`${zt.ik_ua_per_klx}e-6*max(V(${e}),0)/1000`}var Ht={red:{is:1e-20,n:1.6},yellow:{is:53978e-27,n:1.6},green:{is:53978e-27,n:1.6},blue:{is:40833e-32,n:2},white:{is:40833e-32,n:2}};function Ut(e,t){return`.model ${e} D(IS=${t.is.toExponential(4)} N=${t.n} RS=2 CJO=30p VJ=0.75 BV=5 IBV=10u)`}function Wt(e,t){return Ut(e,Ht[t])}var Gt={is:11158e-31,n:2.5},Kt={R300:4.261428162207605,m:.9408869120770089,KRAD:7761843048403342e-30,GTH:18341770744769195e-21,T0:300};function qt(e,t,n,r){let i=`(${Kt.R300}*pow(max(${Kt.T0}+v(${r}),1)/${Kt.T0},${Kt.m}))`,a=`v(${t},${n})`;return[`b_${e}_fil ${t} ${n} I = ${a}/${i}`,`b_${e}_heat 0 ${r} I = ${a}*${a}/${i}`,`b_${e}_rad ${r} 0 I = ${Kt.KRAD}*(pow(max(${Kt.T0}+v(${r}),1),4)-pow(${Kt.T0},4))+${Kt.GTH}*v(${r})`]}var Jt={EMF:1.336,Rint:.356589},Yt={EMF:9,Rint:1.5};function Xt(e){return`.model ${e} sw vt=0.5 vh=0.1 ron=0.05 roff=1e12`}var Zt=[`.SUBCKT UA741 1 2 3 4 5`,`C1   11 12 8.661E-12`,`C2    6  7 30.00E-12`,`DC    5 53 DX`,`DE   54  5 DX`,`DLP  90 91 DX`,`DLN  92 90 DX`,`DP    4  3 DX`,`EGND 99  0 POLY(2) (3,0) (4,0) 0 .5 .5`,`FB    7 99 POLY(5) VB VC VE VLP VLN 0 10.61E6 -10E6 10E6 10E6 -10E6`,`GA    6  0 11 12 188.5E-6`,`GCM   0  6 10 99 5.961E-9`,`IEE  10  4 DC 15.16E-6`,`HLIM 90  0 VLIM 1K`,`Q1   11  2 13 QX`,`Q2   12  1 14 QX`,`R2    6  9 100.0E3`,`RC1   3 11 5.305E3`,`RC2   3 12 5.305E3`,`RE1  13 10 1.836E3`,`RE2  14 10 1.836E3`,`REE  10 99 13.19E6`,`RO1   8  5 50`,`RO2   7 99 100`,`RP    3  4 18.16E3`,`VB    9  0 DC 0`,`VC    3 53 DC 1`,`VE   54  4 DC 1`,`VLIM  7  8 DC 0`,`VLP  91  0 DC 40`,`VLN   0 92 DC 40`,`.MODEL DX D(IS=800.0E-18 RS=1)`,`.MODEL QX NPN(IS=800.0E-18 BF=93.75)`,`.ENDS UA741`],Qt=(()=>{let e=new Set(Zt[0].split(/\s+/).slice(2)),t=new Set;for(let e of Zt.slice(1,-1)){if(e.startsWith(`.`))continue;let n=e.split(/\s+/),r=n[0][0].toUpperCase(),i=r===`Q`?3:(r===`E`||r===`G`)&&!/^POLY/i.test(n[3])?4:2;for(let e of n.slice(1,1+i))t.add(e);for(let n of e.matchAll(/\((\w+),(\w+)\)/g))t.add(n[1]),t.add(n[2])}return[...t].filter(t=>t!==`0`&&!e.has(t))})();function $t(e){return Zt.map(t=>t===`.SUBCKT UA741 1 2 3 4 5`?`.SUBCKT ${e} 1 2 3 4 5`:t===`.ENDS UA741`?`.ENDS ${e}`:t)}var en=e=>e.toLowerCase(),tn=.5,nn=1e-6;function rn(e){let t=en(e);return{run:`d_${t}_run`,zero:`d_${t}_zero`,lines:[`vk_${t}_run k_${t}_run 0 pwl(0 0 ${nn} 0 0.0000011 1)`,`vk_${t}_zero k_${t}_zero 0 dc 0`,`a_${t}_hold [k_${t}_run k_${t}_zero] [d_${t}_run d_${t}_zero] adc_${t}`]}}function an(e){let t=en(e);return[`.model adc_${t} adc_bridge(in_low=${tn} in_high=${tn})`,`.model dac_${t} dac_bridge(out_low=0 out_high=1 out_undef=0.5)`]}function on(e,t,n,r){return`.model stm_${en(e)}_${t} ${n}(${`ic=0 ${r}`.trim()})`}function sn(e,t){let n=en(e);return[`a_${n}_mirror [${t.map(e=>e.out).join(` `)}] [${t.map(e=>`st_${n}_${e.name}`).join(` `)}] dac_${n}`]}function cn(e,t){return t.map(t=>`v(st_${en(e)}_${t})`)}var ln=e=>e.toLowerCase(),un=.3,dn=.7,fn=.5/.0013*1.2,pn=1.5;function mn(e,t,n){let r=ln(e),i=`k_${r}_p${t}`,a=`d_${r}_p${t}`;return{d:a,lines:[`b_${r}_p${t}_in ${i} 0 v='(v(${n.vdd})-v(${n.vss}))>=${pn} ? (v(${n.pin})-v(${n.vss}))/(v(${n.vdd})-v(${n.vss})) : 0'`,`a_${r}_p${t}_in [${i}] [${a}] adc_${r}`]}}function hn(e,t,n,r,i){let a=ln(e),o=`qa_${a}_p${t}`,s=`o_${a}_p${t}`,c=`n_${a}_p${t}_o`,l=i===void 0?`v(${o})`:`(v(${i})*v(${o})+(1-v(${i}))*0.5)`;return[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_drv ${s} ${r.vss} v='(v(${r.vdd})-v(${r.vss}))>=${pn} ? ${l}*(v(${r.vdd})-v(${r.vss})) : 0'`,`r_${a}_p${t}_out ${s} ${c} ${fn}`,`vs_${a}_p${t} ${c} ${r.pin} 0`,`b_${a}_p${t}_idd ${r.vdd} ${r.vss} i='(v(${r.vdd})-v(${r.vss}))>=${pn} ? max(i(vs_${a}_p${t}),0) : 0'`]}var gn=[{id:`a`,a:`1`,b:`2`,ctl:`13`,name:`CONTROL A`},{id:`b`,a:`4`,b:`3`,ctl:`5`,name:`CONTROL B`},{id:`c`,a:`8`,b:`9`,ctl:`6`,name:`CONTROL C`},{id:`d`,a:`11`,b:`10`,ctl:`12`,name:`CONTROL D`}],_n=1e3,vn=1e-12,yn={id:`cd4066b`,name:`CD4066B`,category:`Logic`,pins:Array.from({length:14},(e,t)=>String(t+1)),package:{kind:`dip`,pins:14},pinNames:{...Object.fromEntries(gn.flatMap(e=>{let t=e.id.toUpperCase();return[[e.a,`${t}_IN`],[e.b,`${t}_OUT`],[e.ctl,`CONTROL_${t}`]]})),7:`VSS`,14:`VDD`},params:[{name:`Ron`,nominal:200,unit:`Ω`,min:1,max:1e4}],controls:[],ratings:[],fail:`open`,source:`quad bilateral switch, SCHS051J: pinout p3, switch closed for a control at least 0.7 VDD (p5), open at most 1 V (p8). Ron 200 Ω typical, 500 Ω maximum (make_numbers.py:62); at most 10 mA a pin (make_numbers.py:60). A control between 1 V and 0.7 VDD leaves the switch open and the bench warns. Below 1.5 V of supply every switch is open`,spice:({ref:e,nodes:t,v:n})=>{let r=ln(e),i=n.Ron;if(typeof i!=`number`||!Number.isFinite(i))throw Error(`part ${e}: parameter Ron is ${String(i)}`);let a=t[14],o=t[7],s=[`.model swm_${r} sw vt=0 vh=0.01 ron=${i} roff=1e12`];for(let e of gn){let n=`k_${r}_${e.id}`,i=`${n}_raw`,c=`n_${r}_${e.id}_m`;s.push(`b_${r}_${e.id} ${i} 0 v='(v(${a})-v(${o}))>=${pn} ? (v(${t[e.ctl]})-v(${o}))-${dn}*(v(${a})-v(${o})) : -1'`,`r_${r}_${e.id}_f ${i} ${n} ${_n}`,`c_${r}_${e.id}_f ${n} 0 ${vn}`,`vs_${r}_p${e.a} ${t[e.a]} ${c} 0`,`s_${r}_${e.id} ${c} ${t[e.b]} ${n} 0 swm_${r}`)}return s},logic:{vdd:`14`,vss:`7`,inputs:gn.map(e=>({pin:e.ctl,name:e.name,low:{volts:1},high:{frac:dn}})),sensed:gn.map(e=>e.a),flags:[]}},bn=.8,xn=[`13`,`14`,`15`,`12`,`1`,`5`,`2`,`4`],Sn=[{pin:`11`,name:`A`},{pin:`10`,name:`B`},{pin:`9`,name:`C`}],Cn=`3`,wn=`6`,Tn={id:`cd4051b`,name:`CD4051B`,category:`Logic`,pins:Array.from({length:16},(e,t)=>String(t+1)),package:{kind:`dip`,pins:16},pinNames:{...Object.fromEntries(xn.map((e,t)=>[e,`CH${t}`])),...Object.fromEntries(Sn.map(e=>[e.pin,e.name])),[Cn]:`COM`,[wn]:`INH`,7:`VEE`,8:`VSS`,16:`VDD`},params:[{name:`Ron`,nominal:125,unit:`Ω`,min:1,max:1e4}],controls:[],ratings:[{quantity:`voltage`,max:20,tau:.01,pairs:[{pos:`16`,neg:`7`},{pos:`16`,neg:`8`}]}],fail:`open`,source:`8-channel analog multiplexer, SCHS047O (TI, revised May 2026): pinout Fig 4-1, truth table 7-1 (INH low and C B A = k puts channel k on COM pin 3). Ron 125 Ω typical at VDD − VEE = 15 V (5.5; 180 Ω at 10 V, 470 Ω at 5 V: set Ron for another supply). Address and INH read against half of VDD − VSS; the bench warns between 0.8 V and 0.7 VDD (5.5). Absolute maximum 20 V across the supplies (5.1). At most 10 mA through COM. Below 1.5 V of VDD − VSS every channel is off. Not modelled: Ron against signal level and supply, signals outside VEE to VDD, leakage, charge injection`,spice:({ref:e,nodes:t,v:n})=>{let r=ln(e),i=n.Ron;if(typeof i!=`number`||!Number.isFinite(i))throw Error(`part ${e}: parameter Ron is ${String(i)}`);let a=t[16],o=t[8],s=`(v(${a})-v(${o}))`,c=e=>`(v(${t[e]})-v(${o})>0.5*${s} ? 1 : 0)`,l=`(${c(`11`)}+2*${c(`10`)}+4*${c(`9`)})`,u=`n_${r}_com`,d=[`.model swm_${r} sw vt=0 vh=0.01 ron=${i} roff=1e12`,`vs_${r}_p${Cn} ${t[Cn]} ${u} 0`,`b_${r}_addr k_${r}_addr 0 v='${l}'`,`b_${r}_inh k_${r}_inh 0 v='${c(wn)}'`];for(let[e,n]of xn.entries()){let i=`k_${r}_${e}_raw`,a=`k_${r}_${e}`;d.push(`b_${r}_${e} ${i} 0 v='${s}>=${pn} && v(k_${r}_inh)<0.5 && abs(v(k_${r}_addr)-${e})<0.5 ? 1 : -1'`,`r_${r}_${e}_f ${i} ${a} ${_n}`,`c_${r}_${e}_f ${a} 0 ${vn}`,`s_${r}_${e} ${u} ${t[n]} ${a} 0 swm_${r}`)}return d},logic:{vdd:`16`,vss:`8`,inputs:[...Sn,{pin:wn,name:`INH`}].map(e=>({pin:e.pin,name:e.name,low:{volts:bn},high:{frac:dn}})),sensed:[Cn],flags:[]}},En=[`3`,`2`,`4`,`7`,`10`,`1`,`5`,`6`,`9`,`11`],Dn=`12`,On=[...En,Dn],kn=135e-9,An=115e-9,jn=28e-8,Mn=1e-9,Nn=[[`s1b`,`s5b`],[`s1`,`s2b`],[`s2`,`s3b`],[`s3`,`s4b`],[`s4`,`s5b`],[`s1`,`s5`],[`s1b`,`s2`],[`s2b`,`s3`],[`s3b`,`s4`],[`s4b`,`s5`]],Pn=[1,2,3,4,5],Fn=[...Pn.flatMap(e=>[{name:`s${e}m`,node:`m${e}`},{name:`s${e}s`,node:`s${e}`}]),{name:`def`,node:`def`},{name:`rr`,node:`rr`}],In={id:`cd4017b`,name:`CD4017B`,category:`Logic`,pins:Array.from({length:16},(e,t)=>String(t+1)),package:{kind:`dip`,pins:16},pinNames:{...Object.fromEntries(En.map((e,t)=>[e,`Q${t}`])),[Dn]:`CARRY_OUT`,13:`CLOCK_INHIBIT`,14:`CLOCK`,15:`RESET`,8:`VSS`,16:`VDD`},params:[{name:`delay`,nominal:1,unit:``,min:.1,max:100}],controls:[],ratings:[],fail:`open`,source:`decade counter, SCHS027C: pins and logic from p1; the count advances on each rising edge of CLOCK while CLOCK INHIBIT is low, so CLOCK INHIBIT falling while CLOCK is high also advances it (p1 footnote); RESET high forces Q0. CLOCK to output 135 ns and RESET to output 115 ns typical at 10 V, reset removal 280 ns maximum (p4), all scaled by the delay setting. Inputs read against half the supply; the bench warns between 0.3 and 0.7 VDD (make_numbers.py:56). Outputs through 461.5 Ω (make_numbers.py:59), at most 10 mA a pin (make_numbers.py:60). The count is undefined, with every output at half the supply, until the first RESET after power-up. Below 1.5 V of supply every input reads low and every output sits at VSS. Not modelled: the gating that brings an invalid state back into the count`,spice:({ref:e,nodes:t,v:n})=>{let r=ln(e),i=n.delay;if(typeof i!=`number`||!Number.isFinite(i))throw Error(`part ${e}: parameter delay is ${String(i)}`);let a=e=>({pin:t[e],vdd:t[16],vss:t[8]}),o=rn(e),s=mn(e,`14`,a(`14`)),c=mn(e,`13`,a(`13`)),l=mn(e,`15`,a(`15`)),u=e=>`d_${r}_${e}`,d=(t,n)=>on(e,t,`d_dlatch`,`data_delay=${Mn} enable_delay=${n} set_delay=${Mn} reset_delay=${An*i}`),f=[...o.lines,...s.lines,...c.lines,...l.lines,`b_${r}_low k_${r}_low 0 v='(v(${t[16]})-v(${t[8]}))<${pn} ? 1 : 0'`,`a_${r}_low [k_${r}_low] [${u(`low`)}] adc_${r}`,`a_${r}_g [${s.d} ~${c.d}] ${u(`g`)} and_${r}`,`a_${r}_men [~${u(`g`)} ${o.run}] ${u(`men`)} and_${r}`,`a_${r}_sen [${u(`g`)} ${o.run}] ${u(`sen`)} and_${r}`];for(let e of Pn){let t=u(e===1?`s5b`:`s${e-1}`);f.push(`a_${r}_s${e}m ${t} ${u(`men`)} null ${l.d} ${u(`m${e}`)} ${u(`m${e}b`)} stm_${r}_s${e}m`,`a_${r}_s${e}s ${u(`m${e}`)} ${u(`sen`)} null ${l.d} ${u(`s${e}`)} ${u(`s${e}b`)} stm_${r}_s${e}s`,d(`s${e}m`,Mn),d(`s${e}s`,kn*i))}f.push(`a_${r}_def ${o.zero} ${o.zero} ${l.d} ${u(`low`)} ${u(`def`)} ${u(`defb`)} stm_${r}_def`,on(e,`def`,`d_dlatch`,`data_delay=${Mn} enable_delay=${Mn} set_delay=${An*i} reset_delay=${An*i}`),`a_${r}_rrw ${l.d} ${u(`rrw`)} rem_${r}`,`a_${r}_win [${u(`rrw`)} ~${l.d}] ${u(`win`)} and_${r}`,`a_${r}_rrd [${u(`rr`)} ${u(`win`)}] ${u(`rrd`)} or_${r}`,`a_${r}_rr ${u(`rrd`)} ${u(`sen`)} null ${l.d} ${u(`rr`)} ${u(`rrb`)} stm_${r}_rr`,on(e,`rr`,`d_dff`,`clk_delay=${Mn} set_delay=${Mn} reset_delay=${An*i}`),`.model rem_${r} d_buffer(rise_delay=${jn*i} fall_delay=${jn*i})`,`.model and_${r} d_and(rise_delay=${Mn} fall_delay=${Mn})`,`.model or_${r} d_or(rise_delay=${Mn} fall_delay=${Mn})`,`.model buf_${r} d_buffer(rise_delay=${Mn} fall_delay=${Mn})`);let p=`st_${r}_def`;return En.forEach((t,n)=>{let[i,o]=Nn[n];f.push(`a_${r}_q${n} [${u(i)} ${u(o)}] ${u(`q${n}`)} and_${r}`,...hn(e,t,u(`q${n}`),a(t),p))}),f.push(`a_${r}_co ${u(`s5b`)} ${u(`co`)} buf_${r}`,...hn(e,Dn,u(`co`),a(Dn),p)),f.push(...sn(e,Fn.map(e=>({name:e.name,out:u(e.node)}))),...an(e)),f},probes:e=>cn(e,Fn.map(e=>e.name)),logic:{vdd:`16`,vss:`8`,inputs:[{pin:`14`,name:`CLOCK`,low:{frac:un},high:{frac:dn}},{pin:`13`,name:`CLOCK INHIBIT`,low:{frac:un},high:{frac:dn}},{pin:`15`,name:`RESET`,low:{frac:un},high:{frac:dn}}],sensed:On,flags:[{state:`def`,whenLow:!0,text:`count undefined: not reset since power-up`},{state:`rr`,text:`a CLOCK edge came within the 280 ns reset removal time; a real chip may miss it`}]}},Ln=5e3,Rn=.65,zn=2.25,Bn=.15/.008,Vn=3e-9,Hn=1e-9,Un=100,Wn=[{name:`q`,node:`q`}],Gn={id:`ne555`,name:`NE555`,category:`Timer`,pins:Array.from({length:8},(e,t)=>String(t+1)),package:{kind:`dip`,pins:8},pinNames:{1:`GND`,2:`TRIG`,3:`OUT`,4:`RESET`,5:`CONT`,6:`THRES`,7:`DISCH`,8:`VCC`},params:[],controls:[],ratings:[],fail:`open`,source:`timer, SLFS022K: pins from Table 4-1. A divider of three 5 kΩ resistors (the datasheet gives no value) puts CONT at 2/3 of VCC and the TRIG comparator at half of CONT (p10). The latch follows the function table (p13): RESET low forces the output low and the discharge on; otherwise TRIG below half of CONT sets it, whatever THRES does; otherwise THRES above CONT clears it. RESET switches at 0.65 V, the middle of its 0.3 V and 1 V limits (p5), and the bench warns between those two. Output high 2.25 V below VCC but never below GND, with no output resistance (make_numbers.py:51); output low 70 Ω to GND, 0.35 V at 5 mA (make_numbers.py:52, p6); current the output sources is drawn from VCC. Discharge 18.75 Ω to GND, 0.15 V at 8 mA (p5). Not modelled: the chip's own supply current, the TRIG and THRES input currents, and the output current limit`,spice:({ref:e,nodes:t})=>{let n=ln(e),[r,i,a,o,s,c,l,u]=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`].map(e=>t[e]),d=rn(e),f=e=>`d_${n}_${e}`,p=e=>`k_${n}_${e}`,m=`n_${n}_tap`,h=`qa_${n}`,g=`qb_${n}`,_=`o_${n}_p3`,v=`vs_${n}_p3`;return[...d.lines,`r_${n}_div1 ${u} ${s} ${Ln}`,`r_${n}_div2 ${s} ${m} ${Ln}`,`r_${n}_div3 ${m} ${r} ${Ln}`,`b_${n}_thr ${p(`thr`)} 0 v='${tn}+(v(${c})-v(${s}))'`,`b_${n}_trig ${p(`trig`)} 0 v='${tn}+(v(${m})-v(${i}))'`,`b_${n}_rst ${p(`rstl`)} 0 v='${tn}+(${Rn}-(v(${o})-v(${r})))'`,`a_${n}_cmp [${p(`thr`)} ${p(`trig`)} ${p(`rstl`)}] [${f(`thr`)} ${f(`trig`)} ${f(`rstl`)}] adc_${n}`,...[`thr`,`trig`,`rstl`].flatMap(e=>{let t=`w_${n}_${e}_f`,r=`w_${n}_${e}`;return[`r_${n}_w${e} ${p(e)} ${t} ${_n}`,`c_${n}_w${e} ${t} 0 ${vn}`,`b_${n}_w${e} ${r} 0 v='${Un}*(v(${t})-${tn})'`,`s_${n}_w${e} ${r} 0 ${r} 0 watch_${n}`]}),`.model watch_${n} sw vt=0 vh=0 ron=1e12 roff=1e12`,`a_${n}_set [${f(`trig`)} ~${f(`rstl`)}] ${f(`s`)} set_${n}`,`a_${n}_thnt [${f(`thr`)} ~${f(`trig`)}] ${f(`thnt`)} and_${n}`,`a_${n}_clr [${f(`rstl`)} ${f(`thnt`)}] ${f(`r`)} clr_${n}`,`a_${n}_q ${f(`s`)} ${f(`r`)} ${d.run} null null ${f(`q`)} ${f(`qb`)} stm_${n}_q`,on(e,`q`,`d_srlatch`,``),`.model set_${n} d_and(rise_delay=${Vn} fall_delay=${Hn})`,`.model and_${n} d_and()`,`.model clr_${n} d_or(rise_delay=${Vn} fall_delay=${Hn})`,`a_${n}_qa [${f(`q`)} ${f(`qb`)}] [${h} ${g}] dac_${n}`,`s_${n}_dis ${l} ${r} ${g} 0 dis_${n}`,`.model dis_${n} sw vt=0.5 vh=0.01 ron=${Bn} roff=1e12`,`b_${n}_drv ${_} ${r} v='v(${h})*max(v(${u})-v(${r})-${zn},0)-(1-v(${h}))*70*i(${v})'`,`${v} ${_} ${a} 0`,`b_${n}_icc ${u} ${r} i='max(i(${v}),0)'`,...sn(e,Wn.map(e=>({name:e.name,out:f(e.node)}))),...an(e)]},probes:e=>cn(e,Wn.map(e=>e.name)),logic:{vdd:`8`,vss:`1`,inputs:[{pin:`4`,name:`RESET`,low:{volts:.3},high:{volts:1}}],sensed:[],flags:[]}},Kn=e=>e.toLowerCase(),qn=`lts-4801b`,Jn=[`a`,`b`,`c`,`d`,`e`,`f`,`g`,`h`],Yn=(e,t)=>`${e}:${t}`,Xn={g:`1`,f:`2`,e:`4`,d:`5`,h:`6`,c:`7`,b:`9`,a:`10`},Zn=`3`,Qn=`8`,$n={...Object.fromEntries(Object.entries(Xn).map(([e,t])=>[t,e===`h`?`DP`:e.toUpperCase()])),[Zn]:`CA1`,[Qn]:`CA2`},er={id:qn,name:`LTS-4801B`,category:`Display`,pins:Array.from({length:10},(e,t)=>String(t+1)),pinNames:$n,package:{kind:`dip`,pins:10},params:[],controls:[],ratings:[{quantity:`current`,max:.025,tau:.05},{quantity:`reverseVoltage`,max:5,tau:.01}],dice:Jn.map(e=>[Zn,Xn[e]]),fail:`open`,source:`Lite-On LTS-4801B, blue (GaN on SiC), common anode, right-hand decimal point (p1): pins 1 G, 2 F, 3 and 8 the common anode (joined inside), 4 E, 5 D, 6 DP, 7 C, 9 B, 10 A (p3). Each of the eight segments is the DSI LED die of 08-spice-demos/diode_led_iv.cir:6 with N 2.5 and IS fitted by scripts/fit-led.ts to VF typ 3.8 V at 20 mA (p4). Ratings per segment: 25 mA continuous, 5 V reverse (p4). The sheet is a third-party copy, read on screen only`,spice:({ref:e,nodes:t})=>{let n=Kn(e),r=t[Zn];return[`r_${n}_anode ${r} ${t[Qn]} 0.01`,...Jn.flatMap(e=>{let i=`n_${n}_${e}`;return[`vs_${n}_${e} ${r} ${i} 0`,`d_${n}_${e} ${i} ${t[Xn[e]]} dm_${n}`]}),Ut(`dm_${n}`,Gt)]}},tr=e=>e.toLowerCase(),nr=1.1,rr=1.55,ir=.15,ar=5e-9,or=3.9,sr=4.75,cr=.8,lr=2,ur={IS:1e-8,N:1.05},dr={IS:1e-15,N:1},fr=Number(.10000000000000009.toFixed(6)),pr=e=>`on_${tr(e)}`;function mr(e){let t=tr(e);return[`.model dsch_${t} D(IS=${ur.IS} N=${ur.N})`,`.model dbe_${t} D(IS=${dr.IS} N=${dr.N})`,`.model adc_${t} adc_bridge(in_low=${tn} in_high=${tn})`,`.model dac_${t} dac_bridge(out_low=0 out_high=1 out_undef=0.5 t_rise=${ar} t_fall=${ar})`]}function hr(e,t){let n=tr(e),r=pr(e);return{on:r,lines:[`b_${n}_on ${r} 0 v='min(max((v(${t.vcc})-v(${t.gnd})-${or})/${fr},0),1)'`]}}function gr(e,t,n,r){let i=tr(e),a=`${i}_p${t}`,o=`x_${a}`,s=`y_${a}`,c=`k_${a}`,l=`d_${a}`;return{d:l,x:o,lines:[`r_${a}_eq ${r.vcc} ${o} ${n}`,`dsch_${a} ${o} ${r.pin} dsch_${i}`,`dcl_${a} ${r.gnd} ${r.pin} dsch_${i}`,`dbe_${a}_1 ${o} ${s} dbe_${i}`,`dbe_${a}_2 ${s} ${r.gnd} dbe_${i}`,`b_${a}_in ${c} 0 v='(v(${o})-v(${r.gnd}))/(${1/tn}*${nr})'`,`a_${a}_in [${c}] [${l}] adc_${i}`]}}function _r(e,t,n,r,i=120){let a=tr(e),o=`qa_${a}_p${t}`,s=`(${ir}+v(${o})*(v(${r.vcc})-v(${r.gnd})-${rr}-${ir}))`,c=`(25+v(${o})*(${i}-25))`,l=`v(${pr(e)})*(${s}-(v(${r.pin})-v(${r.gnd})))/${c}`;return{qa:o,lines:[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_h ${r.vcc} ${r.pin} i='v(${o})*${l}'`,`b_${a}_p${t}_l ${r.gnd} ${r.pin} i='(1-v(${o}))*${l}'`]}}function vr(e,t,n,r,i){let a=tr(e),o=`qa_${a}_p${t}`;return{qa:o,lines:[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_sink ${r.pin} ${r.gnd} i='v(${pr(e)})*v(${o})*max(0,v(${r.pin})-v(${r.gnd})-${ir})/${i}'`]}}function yr(e,t,n,r,i,a){let o=tr(e),s=typeof r==`number`?`${r}`:`${r.high}+(${r.low}-${r.high})*(${i.map(e=>`(1-v(${e}))`).join(`+`)})/${i.length}`,c=a.map(e=>`(v(${t.vcc})-v(${e.x}))/${e.rEq}`).join(`+`);return[`b_${o}_icc ${t.vcc} ${t.gnd} i='v(${n})*max(0,(${s})-(${c}))'`]}function br(e,t,n){return{vdd:t,vss:n,inputs:e.map(e=>({pin:e.pin,name:e.name,low:{volts:cr},high:{volts:lr}})),sensed:[],flags:[],floatsHigh:!0,minSupply:sr}}var xr=e=>e.toLowerCase(),Sr=`16`,Cr=`8`,wr={B:`1`,C:`2`,LT:`3`,"BI/RBO":`4`,RBI:`5`,D:`6`,A:`7`},Tr=[[`a`,`13`],[`b`,`12`],[`c`,`11`],[`d`,`10`],[`e`,`9`],[`f`,`15`],[`g`,`14`]],Er={A:25e3,B:25e3,C:25e3,D:25e3,LT:2e4,RBI:2e4,"BI/RBO":2e4},Dr=[`1111110`,`0110000`,`1101101`,`1111001`,`0110011`,`1011011`,`0011111`,`1110000`,`1111111`,`1110011`,`0001101`,`0011001`,`0100011`,`1001011`,`0001111`,`0000000`],Or=8.3,kr=62.5,Ar=1e-7,jr=15,Mr=.007,Nr=Object.entries(wr).map(([e,t])=>({pin:t,name:e})).sort((e,t)=>Number(e.pin)-Number(t.pin)),Pr={...Object.fromEntries(Object.entries(wr).map(([e,t])=>[t,e])),...Object.fromEntries(Tr.map(([e,t])=>[t,`SEG_${e.toUpperCase()}`])),[Sr]:`VCC`,[Cr]:`GND`},Fr={id:`74ls47`,name:`74LS47`,category:`Logic`,pins:Array.from({length:16},(e,t)=>String(t+1)),pinNames:Pr,package:{kind:`dip`,pins:16},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[...[Sr,...Nr.map(e=>e.pin)].map(e=>({pos:e,neg:Cr})),...Tr.map(([,e])=>({pos:e,neg:Cr,max:jr}))]}],source:`BCD-to-seven-segment decoder/driver, SDLS111: pins p1, function table T1 p3. LT low lights every segment; BI/RBO low turns every segment off, whatever the other inputs; RBI low at code 0 with LT high pulls BI/RBO low, which blanks the digit. Segment outputs a to g are open collector, active low, for a common-anode display: ON sinks through 0.15 V plus 8.3 Ω (VO(on) typ 0.25 V at 12 mA and 0.35 V at 24 mA, p11), OFF draws nothing. BI/RBO pulls low through 0.15 V plus 62.5 Ω (VOL typ 0.25 V at 1.6 mA and 0.35 V at 3.2 mA, p11); its high output is not modelled, so left open it reads HIGH like the other inputs. Inputs A to D 25 kΩ, LT, RBI and BI/RBO 20 kΩ (p8). Delays 100 ns, the maximum the sheet prints (p11), with 5 ns edges. ICC 7 mA typ (p11). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70), read HIGH above 1.1 V at its base node. The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V (p11). Over 7 V on VCC or any input, or over 15 V on a segment output (VO(off) max, p11), damages the chip; a negative input does not`,spice:({ref:e,nodes:t})=>{let n=xr(e),r=t[Sr],i=t[Cr],a=e=>({pin:t[e],vcc:r,gnd:i}),o=hr(e,{vcc:r,gnd:i}),s=[...mr(e),...o.lines,`.model and_${n} d_and()`,`.model or_${n} d_or()`,`.model seg_${n} d_and(rise_delay=${Ar} fall_delay=${Ar})`],c={},l=[];for(let{pin:t,name:n}of Nr){let r=gr(e,t,Er[n],a(t));s.push(...r.lines),c[n]=r.d,l.push({x:r.x,rEq:Er[n]})}let u=e=>`d_${n}_k${e}`;for(let e=0;e<16;e++){let t=(t,n)=>(e&t)===0?`~${n}`:n;s.push(`a_${n}_k${e} [${t(8,c.D)} ${t(4,c.C)} ${t(2,c.B)} ${t(1,c.A)}] ${u(e)} and_${n}`)}let d=vr(e,wr[`BI/RBO`],`d_${n}_rbo`,a(wr[`BI/RBO`]),kr);return s.push(`a_${n}_rbo [~${c.RBI} ${u(0)} ${c.LT}] d_${n}_rbo and_${n}`,...d.lines),Tr.forEach(([t,r],i)=>{let o=Dr.flatMap((e,t)=>e[i]===`1`?[u(t)]:[]),l=`d_${n}_lit${t}`,d=`d_${n}_seg${t}`;s.push(`a_${n}_lit${t} [~${c.LT} ${o.join(` `)}] ${l} or_${n}`,`a_${n}_seg${t} [${c[`BI/RBO`]} ${l}] ${d} seg_${n}`,...vr(e,r,d,a(r),Or).lines)}),s.push(...yr(e,{vcc:r,gnd:i},o.on,Mr,[],l)),s},logic:br(Nr,Sr,Cr)},Ir=e=>e.toLowerCase(),Lr=3e-9,Rr=1e-9,zr=1e-8,Br=e=>e.flatMap(e=>[`${e.n}m`,`${e.n}s`]),Vr=`Each flip-flop is a master and a slave latch, which the bench carries through a rebuild; for the first microsecond after one the latches hold, so a clock already high or low is not counted again, and a CLR or PRE that is already low waits out that microsecond before it acts. The gates in front of the latches turn on in 3 ns and off in 1 ns (4 ns and 2 ns for reset, 10 ns to let go of PRE and CLR together), so one hand-over finishes before the next starts. That adds 3 to 5 ns to CLK to Q, on top of the sheet delay at the output, and is not a datasheet number. PRE and CLR low together hold Q and Q̄ HIGH, and whichever is released last decides (the p1 dagger note). While the supply is under 3.95 V both latches are cleared, so a flip-flop starts, and comes back from a sagging supply, with Q LOW (a real chip comes up at random). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input reads HIGH. Output HIGH is VCC - 1.55 V behind 120 Ω, LOW 0.15 V plus 25 Ω, which fit VOH typ 3.4 V at -0.4 mA and VOL typ 0.25 V at 4 mA and 0.35 V at 8 mA (SDLS119 p5, SDLS011 p4), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS112A input low). Over 7 V on VCC or any input damages the chip; a negative input does not`;function Hr(e){let t=e.flops.flatMap(e=>Object.entries(e.ins).map(([t,n])=>({pin:n,name:`${e.n}${t}`}))).sort((e,t)=>Number(e.pin)-Number(t.pin)),n={[e.vcc]:`VCC`,[e.gnd]:`GND`};for(let e of t)n[e.pin]=e.name;for(let t of e.flops)n[t.q]=`${t.n}Q`,n[t.qb]=`${t.n}QBAR`;return{pinNames:n,id:e.id,name:e.name,category:`Logic`,pins:Array.from({length:e.pins},(e,t)=>String(t+1)),package:{kind:`dip`,pins:e.pins},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[e.vcc,...t.map(e=>e.pin)].map(t=>({pos:t,neg:e.gnd}))}],source:`${e.source}. ${Vr}`,spice:({ref:t,nodes:n})=>{let r=Ir(t),i=n[e.vcc],a=n[e.gnd],o=e=>({pin:n[e],vcc:i,gnd:a}),s=e=>`d_${r}_${e}`,c=hr(t,{vcc:i,gnd:a}),l=rn(t),u=[...mr(t),...c.lines,...l.lines,`a_${r}_pwr [${c.on}] [${s(`pwr`)}] adc_${r}`,`.model lat_${r} d_and(rise_delay=${Lr} fall_delay=${Rr})`,`.model both_${r} d_and(rise_delay=${Rr} fall_delay=${zr})`,`.model and_${r} d_and()`,`.model or_${r} d_or()`,`.model buf_${r} d_buffer(rise_delay=${e.tplh} fall_delay=${e.tphl})`],d=[],f=[];for(let n of e.flops){let i=e=>s(`${n.n}${e}`),a=r=>{let i=n.ins[r],a=e.rEq[r],s=gr(t,i,a,o(i));return u.push(...s.lines),f.push({x:s.x,rEq:a}),s.d},c=a(`CLK`),p=a(`PRE`),m=a(`CLR`),[h,g]=e.edge===`rise`?[`~${c}`,c]:[c,`~${c}`];u.push(`a_${r}_${n.n}men [${h} ${l.run}] ${i(`men`)} lat_${r}`,`a_${r}_${n.n}sen [${g} ${l.run}] ${i(`sen`)} lat_${r}`,`a_${r}_${n.n}set [~${p} ${m} ${s(`pwr`)} ${l.run}] ${i(`set`)} lat_${r}`,`a_${r}_${n.n}clear [~${m} ~${s(`pwr`)}] ${i(`clear`)} or_${r}`,`a_${r}_${n.n}rst [${i(`clear`)} ${l.run}] ${i(`rst`)} lat_${r}`);let _;if(e.edge===`rise`)_=a(`D`);else{let e=a(`J`),t=a(`K`);_=i(`jk`),u.push(`a_${r}_${n.n}jq [${e} ${i(`sb`)}] ${i(`jq`)} and_${r}`,`a_${r}_${n.n}kq [~${t} ${i(`s`)}] ${i(`kq`)} and_${r}`,`a_${r}_${n.n}jk [${i(`jq`)} ${i(`kq`)}] ${_} or_${r}`)}u.push(`a_${r}_${n.n}m ${_} ${i(`men`)} ${i(`set`)} ${i(`rst`)} ${i(`m`)} ${i(`mb`)} stm_${r}_${n.n}m`,`a_${r}_${n.n}s ${i(`m`)} ${i(`sen`)} ${i(`set`)} ${i(`rst`)} ${i(`s`)} ${i(`sb`)} stm_${r}_${n.n}s`,on(t,`${n.n}m`,`d_dlatch`,``),on(t,`${n.n}s`,`d_dlatch`,``),`a_${r}_${n.n}both [~${p} ~${m} ${l.run}] ${i(`both`)} both_${r}`,`a_${r}_${n.n}q [${i(`s`)} ${i(`both`)}] ${i(`q`)} or_${r}`,`a_${r}_${n.n}qb [${i(`sb`)} ${i(`both`)}] ${i(`qb`)} or_${r}`,`a_${r}_${n.n}qd ${i(`q`)} ${i(`qd`)} buf_${r}`,`a_${r}_${n.n}qbd ${i(`qb`)} ${i(`qbd`)} buf_${r}`);for(let[e,r]of[[n.q,i(`qd`)],[n.qb,i(`qbd`)]]){let n=_r(t,e,r,o(e));u.push(...n.lines),d.push(n.qa)}}return u.push(...yr(t,{vcc:i,gnd:a},c.on,e.icc,d,f),...sn(t,Br(e.flops).map(e=>({name:e,out:s(e)})))),u},probes:t=>cn(t,Br(e.flops)),logic:br(t,e.vcc,e.gnd)}}var Ur=[Hr({id:`74ls74a`,name:`74LS74A`,pins:14,vcc:`14`,gnd:`7`,edge:`rise`,flops:[{n:1,ins:{CLR:`1`,D:`2`,CLK:`3`,PRE:`4`},q:`5`,qb:`6`},{n:2,ins:{CLR:`13`,D:`12`,CLK:`11`,PRE:`10`},q:`9`,qb:`8`}],rEq:{CLK:18e3,D:31e3,PRE:8250,CLR:8250},icc:.004,tplh:13e-9,tphl:25e-9,source:`dual D positive-edge-triggered flip-flop with preset and clear, SDLS119: pins and function table p1; D goes to Q on the rising CLK edge. Inputs: CLK 18 kΩ and D 31 kΩ, and the 120 Ω pull-up, as drawn in the schematic (p3); PRE and CLR 8.25 kΩ, the SN74LS112A's figure for its -0.8 mA inputs (SDLS011 p3), as these have IIL -0.8 mA too (p5) and the schematic draws 16 kΩ networks with no single equivalent. ICC 4 mA typ; tPLH 13 ns, tPHL 25 ns typ (p5)`}),Hr({id:`74ls112a`,name:`74LS112A`,pins:16,vcc:`16`,gnd:`8`,edge:`fall`,flops:[{n:1,ins:{CLK:`1`,K:`2`,J:`3`,PRE:`4`,CLR:`15`},q:`5`,qb:`6`},{n:2,ins:{CLK:`13`,K:`12`,J:`11`,PRE:`10`,CLR:`14`},q:`9`,qb:`7`}],rEq:{J:3e4,K:3e4,CLK:8250,PRE:8250,CLR:8250},icc:.004,tplh:15e-9,tphl:15e-9,source:`dual J-K negative-edge-triggered flip-flop with preset and clear, SDLS011: pins and function table p1; on the falling CLK edge J K = H L sets, L H clears, H H toggles and L L holds. Inputs: J and K 30 kΩ, CLK, PRE and CLR 8.25 kΩ, the equivalent of each input (p3); 120 Ω pull-up, typical of all outputs (p3). ICC 4 mA typ (p4); tPLH 15 ns, tPHL 15 ns typ (p5)`})],Wr=e=>e.toLowerCase(),Gr=`14`,Kr=`7`,qr=Array.from({length:14},(e,t)=>String(t+1)),Jr=(e,t,n,r)=>({y:r,ins:[{pin:t,name:`${e}A`},{pin:n,name:`${e}B`}]}),Yr=[Jr(1,`1`,`2`,`3`),Jr(2,`4`,`5`,`6`),Jr(3,`10`,`9`,`8`),Jr(4,`13`,`12`,`11`)],Xr=[Jr(1,`1`,`2`,`3`),Jr(2,`4`,`5`,`6`),Jr(3,`9`,`10`,`8`),Jr(4,`12`,`13`,`11`)],Zr=[Jr(1,`2`,`3`,`1`),Jr(2,`5`,`6`,`4`),Jr(3,`8`,`9`,`10`),Jr(4,`11`,`12`,`13`)],Qr=[[`1`,`2`],[`3`,`4`],[`5`,`6`],[`9`,`8`],[`11`,`10`],[`13`,`12`]].map(([e,t],n)=>({y:t,ins:[{pin:e,name:`${n+1}A`}]})),$r=`Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input floats to 1.32 V and reads HIGH. Output HIGH is VCC - 1.55 V behind the pull-up (VOH typ 3.4 V at -0.4 mA, SDLS025D 6.6), LOW 0.15 V plus 25 Ω (VOL typ 0.25 V at 4 mA, 0.35 V at 8 mA, SDLS025D 6.6), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS00 input low). Over 7 V on VCC or any input damages the chip; a negative input does not`;function ei(e){let t=e.gates.flatMap(e=>e.ins).sort((e,t)=>Number(e.pin)-Number(t.pin)),n={[Gr]:`VCC`,[Kr]:`GND`};return e.gates.forEach((e,t)=>{for(let t of e.ins)n[t.pin]=t.name;n[e.y]=`${t+1}Y`}),{pinNames:n,id:e.id,name:e.name,category:`Logic`,pins:qr,package:{kind:`dip`,pins:14},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[Gr,...t.map(e=>e.pin)].map(e=>({pos:e,neg:Kr}))}],source:`${e.source}. ${$r}`,spice:({ref:t,nodes:n})=>{let r=Wr(t),i=n[Gr],a=n[Kr],o=e=>({pin:n[e],vcc:i,gnd:a}),s=hr(t,{vcc:i,gnd:a}),c=[...mr(t),...s.lines,`.model gate_${r} ${e.kind}(rise_delay=${e.tplh} fall_delay=${e.tphl})`],l=[],u=[];return e.gates.forEach((n,i)=>{let a=n.ins.map(n=>gr(t,n.pin,e.rEq,o(n.pin))),s=`d_${r}_y${n.y}`,d=a.length===1?a[0].d:`[${a.map(e=>e.d).join(` `)}]`,f=_r(t,n.y,s,o(n.y),e.rHigh);c.push(...a.flatMap(e=>e.lines),`a_${r}_g${i+1} ${d} ${s} gate_${r}`,...f.lines),l.push(f.qa),u.push(...a.map(t=>({x:t.x,rEq:e.rEq})))}),c.push(...yr(t,{vcc:i,gnd:a},s.on,e.icc,l,u)),c},logic:br(t,Gr,Kr)}}var ti=[ei({id:`74ls00`,name:`74LS00`,kind:`d_nand`,gates:Yr,rEq:2e4,icc:{high:8e-4,low:.0024},tplh:9e-9,tphl:1e-8,source:`quad 2-input NAND, SDLS025D: pins p3, function table p10 (8.4). Inputs 20 kΩ as in the lab7a sim (the sheet has no input schematic); 120 Ω pull-up as drawn in SDLS027 p2. ICCH 0.8 mA, ICCL 2.4 mA typ (6.6); tPLH 9 ns, tPHL 10 ns typ (6.9)`}),ei({id:`74ls02`,name:`74LS02`,kind:`d_nor`,gates:Zr,rEq:2e4,icc:{high:.0016,low:.0028},tplh:1e-8,tphl:1e-8,source:`quad 2-input NOR, SDLS027: pins and function table p1, outputs on 1, 4, 10 and 13. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 1.6 mA, ICCL 2.8 mA typ; tPLH 10 ns, tPHL 10 ns typ (p4)`}),ei({id:`74ls04`,name:`74LS04`,kind:`d_inverter`,gates:Qr,rEq:2e4,icc:{high:.0012,low:.0036},tplh:9e-9,tphl:1e-8,source:`hex inverter, SDLS029C: pins p1, function table p2. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p4). ICCH 1.2 mA, ICCL 3.6 mA typ; tPLH 9 ns, tPHL 10 ns typ (p6)`}),ei({id:`74ls08`,name:`74LS08`,kind:`d_and`,gates:Xr,rEq:2e4,icc:{high:.0024,low:.0044},tplh:8e-9,tphl:1e-8,source:`quad 2-input AND, SDLS033: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 2.4 mA, ICCL 4.4 mA typ; tPLH 8 ns, tPHL 10 ns typ (p4)`}),ei({id:`74ls32`,name:`74LS32`,kind:`d_or`,gates:Xr,rEq:2e4,icc:{high:.0031,low:.0049},tplh:14e-9,tphl:14e-9,source:`quad 2-input OR, SDLS100: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 3.1 mA, ICCL 4.9 mA typ; tPLH 14 ns, tPHL 14 ns typ (p4)`}),ei({id:`74ls86a`,name:`74LS86A`,kind:`d_xor`,gates:Xr,rEq:12500,icc:.0061,tplh:12e-9,tphl:1e-8,rHigh:150,source:`quad 2-input exclusive-OR, SDLS124 (marked obsolete): pins p1, function table p2. Inputs 12.5 kΩ, the equivalent of each input, and a 150 Ω pull-up, typical of all outputs (p2), so a shorted output gives 23 mA. ICC 6.1 mA typ; tPLH 12 ns, tPHL 10 ns typ with the other input low (p4)`})],M=e=>e.toLowerCase();function ni(e,t,n){let r=t[n];if(typeof r!=`number`||!Number.isFinite(r))throw Error(`part ${e}: parameter ${n} is ${String(r)}`);return String(r)}var ri=(e,t,n,r=``)=>`vs_${M(e)}${r} ${t} ${n} 0`,ii=(e,t,n)=>`vc_${M(e)}_${t.name} ctl_${M(e)}_${t.name} 0 dc ${n[t.name]??t.initial}`,ai=(e,t)=>`n_${M(e)}_${t}`,oi=(e,t,n,r={})=>({name:e,nominal:t,unit:n,...r}),si=(e,t)=>({quantity:`power`,max:e,tau:t}),ci={id:`resistor`,name:`Resistor`,category:`Passive`,pins:[`a`,`b`],package:{kind:`axial`,span:4},params:[oi(`R`,1e3,`Ω`,{tol:.05,min:.001,max:1e9}),oi(`tol`,.05,``,{min:.01,max:.05})],controls:[],ratings:[si(.25,2)],fail:`open`,source:`ideal element: a SPICE resistor at the drawn value, no parasitics`,spice:({ref:e,nodes:t,v:n})=>{let r=ai(e,`m`);return[ri(e,t.a,r),`r_${M(e)} ${r} ${t.b} ${ni(e,n,`R`)}`]}};function li(e,t,n,r){let i={name:`position`,kind:`position`,initial:.5};return{id:e,name:t,category:`Passive`,pins:[`a`,`w`,`b`],package:n,params:[oi(`Rt`,1e4,`Ω`,{tol:.2,min:100,max:1e6})],controls:[i],ratings:[r],fail:`open`,source:`ideal element: two behavioural resistors split at the wiper position (at least 0.5 Ω each)`,spice:({ref:e,nodes:t,v:n,ctl:r})=>{let a=r(`position`),o=ai(e,`ma`),s=ai(e,`mb`);return[ii(e,i,n),ri(e,t.a,o,`_a`),`r_${M(e)}_a ${o} ${t.w} r='max(${ni(e,n,`Rt`)}*(1-V(${a})),0.5)'`,`r_${M(e)}_b ${t.w} ${s} r='max(${ni(e,n,`Rt`)}*V(${a}),0.5)'`,ri(e,s,t.b,`_b`)]}}}function ui(e,t,n,r,i,a,o={}){return{id:e,name:t,category:`Passive`,pins:[`a`,`b`],package:n,params:[oi(`C`,1e-7,`F`,{tol:r,min:1e-12,max:1})],controls:[],ratings:[{quantity:`voltage`,max:i,tau:a}],fail:`short`,source:`ideal element: a SPICE capacitor at the drawn value, no ESR or leakage`,spice:({ref:e,nodes:t,v:n})=>{let r=ai(e,`m`);return[ri(e,t.a,r),`c_${M(e)} ${r} ${t.b} ${ni(e,n,`C`)}`]},...o}}var di={id:`cap-electrolytic`,name:`Electrolytic capacitor`,category:`Passive`,pins:[`p`,`n`],package:{kind:`radial`,span:2},params:[oi(`C`,1e-5,`F`,{tol:.2,min:1e-9,max:1}),oi(`Vrated`,25,`V`,{min:1,max:1e3})],controls:[],ratings:[{quantity:`voltage`,max:25,tau:1,param:`Vrated`},{quantity:`reverseVoltage`,max:1,tau:1}],fail:`short`,source:`ideal element: a SPICE capacitor at the drawn value, no ESR or leakage`,spice:({ref:e,nodes:t,v:n})=>{let r=ai(e,`m`);return[ri(e,t.p,r),`c_${M(e)} ${r} ${t.n} ${ni(e,n,`C`)}`]}},fi={id:`inductor`,name:`Inductor`,category:`Passive`,pins:[`a`,`b`],package:{kind:`axial`,span:4},params:[oi(`L`,.001,`H`,{tol:.1,min:1e-9,max:10}),oi(`Rs`,1,`Ω`,{min:.001,max:1e4})],controls:[],ratings:[],fail:`open`,source:`ideal element: a SPICE inductor in series with Rs (Rs defaults to 1 Ω, not from a measurement)`,spice:({ref:e,nodes:t,v:n})=>{let r=ai(e,`m1`),i=ai(e,`m2`);return[ri(e,t.a,r),`l_${M(e)} ${r} ${i} ${ni(e,n,`L`)}`,`r_${M(e)}_s ${i} ${t.b} ${ni(e,n,`Rs`)}`]}};function pi(e,t){return{id:e,name:e.toUpperCase(),category:`Diode`,pins:[`a`,`k`],package:{kind:`axial`,span:4},params:[],controls:[],ratings:[{quantity:`current`,max:1,tau:.5},{quantity:`reverseVoltage`,max:t,tau:.5}],fail:`short`,source:`DLAB, fitted to a SIMULATED Lab 1 forward sweep (08-spice-demos/lab1/diode_forward.cir; no bench data yet); BV ${t} V is the part's rating`,spice:({ref:e,nodes:n})=>{let r=ai(e,`m`);return[ri(e,n.a,r),`d_${M(e)} ${r} ${n.k} dm_${M(e)}`,Lt(`dm_${M(e)}`,t)]}}}var mi=[{quantity:`current`,max:.03,tau:.05},{quantity:`reverseVoltage`,max:5,tau:.01}],hi=`the generic red LED DSI of 08-spice-demos/diode_led_iv.cir:6`,gi={red:`${hi} (about 1.78 V at 20 mA)`,yellow:`${hi} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,green:`${hi} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,blue:`${hi} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`,white:`${hi} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`};function _i(e){return{id:`led-${e}`,name:`LED ${e}`,category:`LED`,pins:[`a`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:mi,fail:`open`,source:gi[e],spice:({ref:t,nodes:n})=>{let r=ai(t,`m`);return[ri(t,n.a,r),`d_${M(t)} ${r} ${n.k} dm_${M(t)}`,Wt(`dm_${M(t)}`,e)]}}}var vi={id:`led-rgb-cc`,name:`LED RGB (common cathode)`,category:`LED`,pins:[`r`,`g`,`b`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:mi,dice:[[`r`,`k`],[`g`,`k`],[`b`,`k`]],fail:`open`,source:`three dice: red is ${gi.red}; green and blue are DSI fitted by scripts/fit-led.ts to 2.0 V and 3.1 V targets at 20 mA (not measured)`,spice:({ref:e,nodes:t})=>[`r`,`g`,`b`].flatMap(n=>{let r=n===`r`?`red`:n===`g`?`green`:`blue`,i=ai(e,`m${n}`);return[ri(e,t[n],i,`_${n}`),`d_${M(e)}_${n} ${i} ${t.k} dm_${M(e)}_${n}`,Wt(`dm_${M(e)}_${n}`,r)]})},yi={id:`led-bicolor`,name:`LED bicolor (red/green)`,category:`LED`,pins:[`a`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:mi,fail:`open`,source:`two dice anti-parallel: red is ${gi.red}; green is DSI fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,spice:({ref:e,nodes:t})=>{let n=ai(e,`m`);return[ri(e,t.a,n),`d_${M(e)}_1 ${n} ${t.k} dm_${M(e)}_1`,Wt(`dm_${M(e)}_1`,`red`),`d_${M(e)}_2 ${t.k} ${n} dm_${M(e)}_2`,Wt(`dm_${M(e)}_2`,`green`)]}},bi={id:`bulb`,name:`Bulb`,category:`Lamp`,pins:[`a`,`b`],package:{kind:`bulb`},params:[],controls:[],ratings:[{quantity:`voltage`,max:7,tau:.5}],fail:`open`,source:`fitted to the Lab 1 bench sweep: 08-spice-demos/lab1/fitted_bench_models.json ("bulb"), written as in lab1/bench_bulb.cir`,spice:({ref:e,nodes:t})=>{let n=ai(e,`m`);return[ri(e,t.a,n),...qt(M(e),n,t.b,`tk_${M(e)}`)]},probes:e=>[`v(tk_${M(e)})`]};function xi(e,t,n,r){return{id:e,name:t,category:`Source`,pins:[`p`,`n`],package:{kind:`battery`},params:[oi(`EMF`,n.EMF,`V`,{min:0,max:100}),oi(`Rint`,n.Rint,`Ω`,{min:.001,max:1e4})],controls:[],ratings:[],fail:`open`,source:r,spice:({ref:e,nodes:t,v:n})=>{let r=ai(e,`e`);return[`vb_${M(e)} ${r} ${t.n} dc ${ni(e,n,`EMF`)}`,`r_${M(e)} ${r} ${t.p} ${ni(e,n,`Rint`)}`]}}}var Si=e=>({name:e,kind:`toggle`,initial:0}),Ci=`ideal element: SPICE switches, 0.05 Ω closed and 1e12 Ω open (models.ts switchModel)`;function wi(e,t,n,r,i,a){return`s_${M(e)}${t} ${n} ${r} ${i} ${a} swm_${M(e)}`}function Ti(e,t,n,r,i,a){let o=n===`toggle`?Si(`state`):{name:`pressed`,kind:`momentary`,initial:0};return{id:e,name:t,category:`Switch`,pins:i,package:r,params:[],controls:[o],ratings:[],fail:`open`,source:Ci,spice:({ref:e,nodes:t,v:n,ctl:r})=>[ii(e,o,n),wi(e,``,t[i[0]],t[i[i.length===4?2:1]],r(o.name),`0`),Xt(`swm_${M(e)}`),...a.map(([n,r],i)=>`r_${M(e)}_j${i+1} ${t[n]} ${t[r]} 1e-3`)]}}var Ei={id:`toggle-spdt`,name:`Toggle SPDT`,category:`Switch`,pins:[`c`,`a`,`b`],package:{kind:`switch`,pins:3},params:[],controls:[Si(`state`)],ratings:[],fail:`open`,source:Ci,spice:({ref:e,nodes:t,v:n,ctl:r})=>{let i=ai(e,`one`);return[ii(e,Si(`state`),n),`vk_${M(e)}_one ${i} 0 dc 1`,wi(e,`_a`,t.c,t.a,i,r(`state`)),wi(e,`_b`,t.c,t.b,r(`state`),`0`),Xt(`swm_${M(e)}`)]}},Di={id:`toggle-3pos`,name:`Toggle on-off-on`,category:`Switch`,pins:[`c`,`a`,`b`],package:{kind:`switch`,pins:3},params:[],controls:[{name:`position`,kind:`position`,initial:0}],ratings:[],fail:`open`,source:Ci,spice:({ref:e,nodes:t,v:n,ctl:r})=>[ii(e,{name:`position`,kind:`position`,initial:0},n),wi(e,`_a`,t.c,t.a,`0`,r(`position`)),wi(e,`_b`,t.c,t.b,r(`position`),`0`),Xt(`swm_${M(e)}`)]};function Oi(e){let t=[...Array.from({length:e},(e,t)=>`a${t+1}`),...Array.from({length:e},(e,t)=>`b${t+1}`)],n=Array.from({length:e},(e,t)=>Si(`s${t+1}`));return{id:`dip-switch-${e}`,name:`DIP switch ${e}`,category:`Switch`,pins:t,package:{kind:`dip-switch`,n:e},params:[],controls:n,ratings:[],fail:`open`,source:Ci,spice:({ref:e,nodes:t,v:r,ctl:i})=>[...n.map(t=>ii(e,t,r)),...n.map((n,r)=>wi(e,`_${r+1}`,t[`a${r+1}`],t[`b${r+1}`],i(n.name),`0`)),Xt(`swm_${M(e)}`)]}}var ki=(()=>{let e=[1,2,3,4],t=e.map(e=>Si(`s${e}`));return{id:`quad-dpst`,name:`Quad DPST switch`,category:`Switch`,pins:e.flatMap(e=>[`s${e}a1`,`s${e}b1`,`s${e}a2`,`s${e}b2`]),package:{kind:`switch`,pins:16},params:[],controls:t,ratings:[],fail:`open`,source:Ci,spice:({ref:n,nodes:r,v:i,ctl:a})=>[...t.map(e=>ii(n,e,i)),...e.flatMap(e=>[wi(n,`_${e}_1`,r[`s${e}a1`],r[`s${e}b1`],a(`s${e}`),`0`),wi(n,`_${e}_2`,r[`s${e}a2`],r[`s${e}b2`],a(`s${e}`),`0`)]),Xt(`swm_${M(n)}`)]}})(),Ai={id:`lm741`,name:`LM741 op-amp`,category:`Op-amp`,pins:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],package:{kind:`dip`,pins:8},pinNames:{1:`NULL1`,2:`IN-`,3:`IN+`,4:`V-`,5:`NULL2`,6:`OUT`,7:`V+`,8:`NC`},optionalPins:[`1`,`5`,`8`],params:[],controls:[],ratings:[],fail:`open`,source:`uA741 Boyle macromodel, 08-spice-demos/lab5/spice/ua741.lib:8-41, unchanged. Pins 2 inv, 3 non-inv, 4 V-, 6 out, 7 V+ (ua741.lib:7); pins 1, 5 and 8 are not in the model. Caveat: output swing and current limit optimistic (lab5/README.md:17-19). The macromodel references earth internally: tie your circuit common to the supply GND`,spice:({ref:e,nodes:t})=>[`x_${M(e)} ${t[3]} ${t[2]} ${t[7]} ${t[4]} ${t[6]} ua741_${M(e)}`,...$t(`ua741_${M(e)}`)],probes:e=>Qt.map(t=>`v(x_${M(e)}.${t})`)},ji=2*Math.PI*3e6,Mi=1.2,Ni=1e-12;function Pi(e,t,n,r,i,a,o){let s=ai(e,`${t}i`),c=`(V(${a})+V(${o}))/2`,l=`(${c}+V(${s}))`,u=`max(V(${a})-${Mi},${c})`,d=`min(V(${o})+${Mi},${c})`,f=`((${l}>=${u} && V(${n})>V(${r})) || (${l}<=${d} && V(${n})<V(${r})))`,p=`(${`max(min(${l},${u}),${d})`}-V(${i}))/1`;return[`b_${M(e)}_${t}i 0 ${s} I = '${Ni*ji}*(V(${n})-V(${r}))*(${f} ? 0 : 1)'`,`c_${M(e)}_${t}i ${s} 0 ${Ni}`,`b_${M(e)}_${t}o 0 ${i} I = '${p}'`,`b_${M(e)}_${t}s ${a} 0 I = 'max(${p},0)'`,`b_${M(e)}_${t}k 0 ${o} I = 'max(-${p},0)'`]}var Fi={id:`tl082`,name:`TL082`,category:`Op-amp`,pins:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],package:{kind:`dip`,pins:8},pinNames:{1:`1OUT`,2:`1IN-`,3:`1IN+`,4:`VCC-`,5:`2IN+`,6:`2IN-`,7:`2OUT`,8:`VCC+`},params:[],controls:[],ratings:[],fail:`open`,source:`op-amp model from the Chua circuit simulation code: each output follows an integrator at 2π·3 MHz per volt, clips 1.2 V inside each rail (±7.8 V on ±9 V) and stops integrating at a limit (no windup). No input current, offset, slew limit, noise or supply current. The integrator counts from the rails' midpoint and the output draws its current from V+ and V- through 1 Ω, so the chip works on a floating supply; the 1 Ω and the integrator's 1 pF are numerical aids`,spice:({ref:e,nodes:t})=>[...Pi(e,`a`,t[3],t[2],t[1],t[8],t[4]),...Pi(e,`b`,t[5],t[6],t[7],t[8],t[4])],probes:e=>[`v(${ai(e,`ai`)})`,`v(${ai(e,`bi`)})`]},Ii={id:`1n4148`,name:`1N4148`,category:`Diode`,pins:[`a`,`k`],package:{kind:`axial`,span:4},params:[],controls:[],ratings:[],fail:`short`,source:`provisional: IS and N from the Chua circuit analysis code; no RS/CJO; vendor model not yet added`,spice:({ref:e,nodes:t})=>{let n=ai(e,`m`);return[ri(e,t.a,n),`d_${M(e)} ${n} ${t.k} dm_${M(e)}`,Rt(`dm_${M(e)}`)]}},Li={name:`lux`,kind:`position`,initial:100,min:.1,max:1e5,scale:`log`},Ri={id:`ldr`,name:`LDR (GL5528)`,category:`Sensors`,pins:[`a`,`b`],package:{kind:`radial`,span:2},params:[oi(`r10`,15e3,`Ω`,{tol:.333,min:.001,max:1e9}),oi(`rdark`,1e6,`Ω`,{min:.001,max:1e9})],controls:[Li],ratings:[],fail:`open`,source:`GL5528, lasertrack/parts.py:32-36: 10-20 kΩ at 10 lux, so r10 is 15 kΩ ± 33.3 % (the midpoint and half-width of that range); 1 MΩ dark; gamma 0.6. R = r10 (lux/10)^-0.6, at most rdark. Rise and decay times (:37-38) not modelled; no power rating`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[ii(e,Li,n),`r_${M(e)} ${t.a} ${t.b} r='min(${ni(e,n,`r10`)}*pow(max(V(${r(`lux`)}),1e-3)/10,-0.6),${ni(e,n,`rdark`)})'`]},zi={id:`bpw34`,name:`BPW34 photodiode`,category:`Sensors`,pins:[`a`,`k`],package:{kind:`radial`,span:2},params:[],controls:[Li],ratings:[],fail:`open`,source:`provisional: a diode with IS 2 nA, the dark current at V_R = 10 V (qdice/parts.py:32-33), and CJO 70 pF (lasertrack/parts.py:64), other terms SPICE defaults; in parallel a photocurrent from K to A of 70 µA at 1000 lux (short-circuit current at 1 klx, illuminant A, lasertrack/parts.py:63). IS is the 10 V dark current, so the open-circuit voltage reads low (at zero bias the dark current is far smaller). No ratings in the files`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[ii(e,Li,n),`d_${M(e)} ${t.a} ${t.k} dm_${M(e)}`,Bt(`dm_${M(e)}`),`b_${M(e)} ${t.k} ${t.a} I=${Vt(r(`lux`))}`]},Bi={name:`temp_c`,kind:`position`,initial:25,min:-20,max:120},Vi={id:`ntc-10k`,name:`NTC thermistor 10 kΩ`,category:`Sensors`,pins:[`a`,`b`],package:{kind:`radial`,span:2},params:[oi(`r25`,1e4,`Ω`,{tol:.01,min:.001,max:1e9}),oi(`beta`,3950,`K`,{tol:.01,min:1,max:1e5})],controls:[Bi],ratings:[],fail:`open`,source:`lasertrack/parts.py:48-49: R25 10 kΩ ± 1 %, beta 3950 K ± 1 %. R = r25 exp(beta (1/T - 1/298.15 K)). No self-heating, and no rating: parts.py:51 gives 10 mW maximum power but no thermal time constant`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[ii(e,Bi,n),`r_${M(e)} ${t.a} ${t.b} r='${ni(e,n,`r25`)}*exp(${ni(e,n,`beta`)}*(1/(V(${r(`temp_c`)})+273.15)-1/298.15))'`]},Hi=[ci,li(`trimmer`,`Trimmer pot`,{kind:`pot3`},si(.1,2)),li(`panel-pot`,`Panel pot`,{kind:`pot3`},si(.5,2)),ui(`cap-ceramic`,`Ceramic capacitor`,{kind:`radial`,span:2},.1,50,1),ui(`cap-film`,`Film capacitor`,{kind:`radial`,span:4},.05,100,1),di,fi,pi(`1n4001`,50),pi(`1n4007`,1e3),Ii,_i(`red`),_i(`yellow`),_i(`green`),_i(`blue`),_i(`white`),vi,yi,bi,xi(`battery-9v`,`9 V battery`,Yt,`editable defaults (EMF 9.0 V, Rint 1.5 Ω), not from a measurement`),xi(`battery-aa`,`AA battery`,Jt,`E and r of a part-used AA cell (08-spice-demos/lab2/sec4_battery.cir:2-6, 25-26)`),Ti(`toggle-spst`,`Toggle SPST`,`toggle`,{kind:`switch`,pins:2},[`a`,`b`],[]),Ei,Di,Ti(`pushbutton`,`Pushbutton`,`momentary`,{kind:`switch`,pins:2},[`a`,`b`],[]),Ti(`tactile`,`Tactile switch`,`momentary`,{kind:`switch`,pins:4},[`1`,`2`,`3`,`4`],[[`1`,`2`],[`3`,`4`]]),Oi(4),Oi(8),ki,Ai,Fi,Ri,zi,Vi,{id:`speaker-8r`,name:`Speaker 8 Ω`,category:`Audio`,pins:[`a`,`b`],package:{kind:`radial`,span:3},params:[],controls:[],ratings:[],fail:`open`,source:`an 8 Ω resistor, the speaker load of 08-spice-demos/lab5/spice/sec1_output_drive.cir:7-8; no inductance, no sound`,spice:({ref:e,nodes:t})=>[`r_${M(e)} ${t.a} ${t.b} 8`]},yn,Tn,In,Gn,...ti,...Ur,Fr,er];function Ui(e,t){return e.param===void 0?e.max:t[e.param]??e.max}var N=Object.fromEntries(Hi.map(e=>[e.id,e])),Wi=new Set(Object.keys(N));function P(e){let t=Object.hasOwn(N,e)?N[e]:void 0;if(!t)throw Error(`unknown part "${e}"`);return t}var Gi=[{id:`1n34a`,name:`1N34A`,category:`Diode`,reason:`model pending (vendor model not yet added)`}],Ki=[{name:`TL072 / LF353`,category:`Op-amp`,needs:`M2 time domain`},{name:`LM358`,category:`Op-amp`,needs:`M2 time domain`},{name:`MCP6002`,category:`Op-amp`,needs:`M2 time domain`},{name:`LM311 / LM2901`,category:`Comparator`,needs:`M2 time domain`},{name:`2N3904 / 2N3906 / 2N4401`,category:`Transistor`,needs:`M2 time domain`},{name:`NE556`,category:`Timer`,needs:`M2 time domain`},{name:`7410 / 7414 / 74266`,category:`Logic`,needs:`M3 logic`},{name:`7476`,category:`Logic`,needs:`M3 logic`},{name:`74LS85 / 74LS194`,category:`Logic`,needs:`M3 logic`},{name:`74HC gates`,category:`Logic`,needs:`M3 logic`},{name:`CD4027 / CD4093 / CD40106`,category:`Logic`,needs:`M3 logic`},{name:`CD74HC4067`,category:`Logic`,needs:`M3 logic`},{name:`VTB8441BH`,category:`Sensors`,needs:`light coupling (non-goal)`},{name:`Laser module`,category:`Optics`,needs:`light coupling (non-goal)`},{name:`SG90 servo`,category:`Motion`,needs:`mechanical coupling (non-goal)`},{name:`Arduino Uno / Nano`,category:`Microcontroller`,needs:`M5 Arduino`},{name:`1N34A`,category:`Diode`,needs:`M1 core bench (vendor model not yet added)`},{name:`1N4004`,category:`Diode`,needs:`M4 part import`}];function qi(e){let t={};for(let[n,r]of Object.entries(e.v)){let e=atob(r),i=new DataView(new ArrayBuffer(e.length));for(let t=0;t<e.length;t++)i.setUint8(t,e.charCodeAt(t));let a=new Float32Array(e.length>>2);for(let e=0;e<a.length;e++)a[e]=i.getFloat32(e*4,!0);t[n]=a}return{t0:e.t0,step:e.step,v:t}}function Ji(e,t){return`pair:${e}|${t}`}var Yi=`ltpsa`,Xi={code:4001,reason:`taken over by another window`},Zi=`(?:[A-Za-z][\\w.]*|[vi]\\([\\w.]+\\))`,Qi=RegExp(`^(?:${Zi}|pair:(?:${Zi}|0)\\|(?:${Zi}|0))$`,`i`);function $i(e){return Qi.test(e)}var ea=100,ta={D:{letter:`d`},NPN:{letter:`q`},PNP:{letter:`q`},NJF:{letter:`j`},PJF:{letter:`j`},NMOS:{letter:`m`,body:!0},PMOS:{letter:`m`,body:!0},VDMOS:{letter:`m`}},na=e=>String.fromCharCode(97+e);function ra(e,t){let n=e.pins.filter(e=>e.ports.length>0),r=new Map(e.pins.flatMap(e=>e.ports.map(t=>[`${t.copy}:${t.port}`,e.pin]))),i=e.model,a=e=>{let t=i.ports.map(t=>`n${r.get(`${e}:${t}`)}`);if(i.kind===`subckt`)return`x${na(e)} ${t.join(` `)} ${i.name}`;let n=ta[i.type];return`${n.letter}${na(e)} ${[...t,...n.body?[t[2]]:[]].join(` `)} ${i.name}`},o=Array.from({length:e.copies},(e,t)=>t),s=i.internalNodes.length*e.copies<=ea,c=e.ratings.some(e=>e.quantity===`power`&&e.total);return{id:e.id,name:e.name,category:e.category,pins:e.pins.map(e=>e.pin),package:e.package,params:[],controls:[],ratings:e.ratings,fail:e.fail,source:e.source,pinNames:Object.fromEntries(e.pins.map(e=>[e.pin,e.name])),...e.pins.some(e=>e.ports.length===0)?{optionalPins:e.pins.filter(e=>e.ports.length===0).map(e=>e.pin)}:{},spice:({ref:e,nodes:t})=>{let r=e.toLowerCase();return[...n.map(e=>`vs_${r}_p${e.pin} ${t[e.pin]} n_${r}_p${e.pin} 0`),`.subckt cp_${r} ${n.map(e=>`n${e.pin}`).join(` `)}`,...i.text.split(`
`),...o.map(a),`.ends cp_${r}`,`x_${r} ${n.map(e=>`n_${r}_p${e.pin}`).join(` `)} cp_${r}`,...c?[`b_${r}_pw pw_${r} 0 v='${n.map(e=>`v(n_${r}_p${e.pin})*i(vs_${r}_p${e.pin})`).join(`+`)}'`]:[]]},probes:e=>[...i.kind!==`subckt`||!s?[]:o.flatMap(t=>i.internalNodes.map(n=>`v(x_${e.toLowerCase()}.x${na(t)}.${n.toLowerCase()})`)).filter($i),...c?[`v(pw_${e.toLowerCase()})`]:[]],custom:{tier:t,groundInside:i.groundInside,text:e.text,...e.by?{by:e.by}:{},...e.license?{license:e.license}:{},...e.dialect?{dialect:e.dialect}:{}}}}var ia=new Set,aa=()=>{for(let e of[...ia])e()},oa=e=>Object.hasOwn(N,e)?N[e]:void 0;function sa(e){let{text:t,model:n,...r}=e;return It({...r,id:``,modelName:n.name,modelText:n.text})}var ca=new Map,la=(e,t)=>ca.get(e)===sa(t),ua=(e,t)=>la(e,t),da=(e,t)=>kt(e,t),fa=(e,t)=>({...e,id:t,text:da(e.text,t)}),pa=40,ma=(e,t)=>`${e.slice(0,pa-String(t).length-1).replace(/-+$/,``)}-${t}`;function ha(e,t){let n=oa(e.id)?.custom;n&&n.tier===t&&n.text===e.text||(N[e.id]=ra(e,t),ca.set(e.id,sa(e)),aa())}function ga(e,t){if(t!==`bench`){if(Wi.has(e.id))throw Error(`${e.id} is a built-in part's id`);let n=oa(e.id)?.custom;if(n&&n.tier!==t&&!la(e.id,e))throw Error(`${e.id} is taken by another part`);return n?.tier===`catalog`&&t===`added`||ha(e,t),e.id}for(let t=1;;t++){let n=t===1?e.id:ma(e.id,t),r=oa(n);if(!r)return ha(fa(e,n),`bench`),n;if(r.custom&&la(n,e))return n}}function _a(e){let t=oa(e)?.custom;if(!t||t.tier!==`bench`)throw Error(`${e} is not a bench's own part`);let n=At(t.text);if(!(`part`in n))throw Error(`${e} no longer reads as a part`);let r=2;for(;oa(ma(e,r));)r++;return delete N[e],ca.delete(e),ha(fa(n.part,ma(e,r)),`bench`),ma(e,r)}function va(e){if(Wi.has(e))throw Error(`${e} is a built-in part's id`);oa(e)&&(delete N[e],ca.delete(e),aa())}function ya(e){return Object.values(N).filter(t=>t.custom&&(e===void 0||t.custom.tier===e))}function ba(e){let t=()=>e();return ia.add(t),()=>{ia.delete(t)}}var xa=Object.assign({});function Sa(e=xa){let t=[];for(let[n,r]of Object.entries(e)){let e=n.replace(/^\//,``),i=e.replace(/^.*\//,``),a=At(r);if(`problems`in a){for(let n of a.problems)t.push(`${e}: ${n.line===null?``:`Line ${n.line}: `}${n.text}`);continue}let{id:o}=a.part;if(i!==`${o}.txt`)t.push(`${e}: its id is ${o}, so the file should be ${o}.txt.`);else if(Wi.has(o))t.push(`${e}: ${o} is a built-in part's id.`);else try{ga(a.part,`catalog`)}catch(n){t.push(`${e}: ${n.message}.`)}}return t}var Ca,F,wa,Ta,Ea=Object.is,Da=0,Oa=[],ka=[],I=e,Aa=I.__b,ja=I.__r,Ma=I.diffed,Na=I.__c,Pa=I.unmount,Fa=I.__;function Ia(e,t){I.__h&&I.__h(F,e,Da||t),Da=0;var n=F.__H||(F.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function L(e){return Da=1,La(Ka,e)}function La(e,t,n){var r=Ia(Ca++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Ka(void 0,t),function(e){var t=(r.__N||r.__)[0],n=r.t(t,e);Ea(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=F,!F.__f)){F.__f=!0;var i=F.shouldComponentUpdate;F.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,Ea(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function R(e,t){var n=Ia(Ca++,3);!I.__s&&Ga(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,F.__H.__h.push(n))}function Ra(e,t){var n=Ia(Ca++,4);!I.__s&&Ga(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,F.__h.push(n))}function z(e){return Da=5,B(function(){return{current:e}},[])}function B(e,t){var n=Ia(Ca++,7);return Ga(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function za(){var e;do{for(;e=ka.shift();)try{Ua(e)}catch(t){I.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=Oa.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Ua),t.__h.some(Wa),t.__h=[]}catch(n){t.__h=[],I.__e(n,e.__v)}}}while(ka.length)}I.__b=function(e){F=null,Aa&&Aa(e)},I.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Fa&&Fa(e,t)},I.__r=function(e){ja&&ja(e),Ca=0;var t=(F=e.__c).__H;t&&(wa==F?F.__h=[]:(t.__h.some(Ua),t.__h.some(Wa),Ca=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),wa=F},I.diffed=function(e){Ma&&Ma(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ha(Oa.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),wa=F=null},I.__c=function(e,t){t.some(function(e){try{e.__h.some(Ua),e.__h=e.__h.filter(function(e){return!e.__||Wa(e)})}catch(t){e.__h=[function(){throw t}]}}),Na&&Na(e,t)},I.unmount=function(e){Pa&&Pa(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Ha(ka.push(r))}else Ua(r)}catch(e){t=e}}),r.__H=void 0,t&&I.__e(t,r.__v))};var Ba=typeof requestAnimationFrame==`function`;function Va(e){var t,n=function(){clearTimeout(r),Ba&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);Ba&&(t=requestAnimationFrame(n))}function Ha(e){e!=1&&Ta==I.requestAnimationFrame||((Ta=I.requestAnimationFrame)||Va)(za)}function Ua(e){var t=F,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),F=t}function Wa(e){var t=F;e.__c=e.__(),F=t}function Ga(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!Ea(t,e[n])})}function Ka(e,t){return typeof t==`function`?t(e):t}var qa=`Tie the supply common to GND: the 741 model is referenced to ground.`;function Ja(e){return e.instruments.flatMap(e=>e.kind===`supply`?[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`].map(t=>`${e.id}/${t}`):e.kind===`pbb509`?[`+`,`COM`,`-`,`5V`].map(t=>`${e.board}/post:${t}`):[])}function Ya(e,t){return e.parts.some(e=>e.partId===`lm741`)?!Ja(e).some(e=>{try{return t.netOf(e)===`0`}catch{return!1}}):!1}var Xa=[2e-4,.002,.02,.2],Za=[200,2e3,2e4,2e5,2e6,2e7],Qa={2e-4:1045,.002:117.8,.02:11.65,.2:1.93},$a={quantity:`current`,max:.25,tau:.05},eo=1e7;function to(e,t){let n=e=>e===`0`?`0`:`v(${e})`;return Ji(n(e),n(t))}var no=.001,ro=3,io=.1,ao=.2;function oo(e,t){return t===`auto`?e[e.length-1]:e.find(e=>e>=t)??e[e.length-1]}function so(e,t){let n=e.id.toLowerCase(),r=t(`${e.id}/COM`),i=t(`${e.id}/VOhm`),a=[],o={},s=[],c=(e,t)=>{a.push(`vc_${n}_${e} ctl_${n}_${e} 0 dc ${t}`),o[`vc_${n}_${e}`]=t};if((e.mode===`DCV`||e.mode===`ACV`)&&a.push(`r_${n}_in ${i} ${r} ${eo}`),e.mode===`ACV`&&s.push(to(i,r)),(e.mode===`OHM`||e.mode===`DIODE`)&&(c(`itest`,e.mode===`DIODE`?no:ao/oo(Za,e.range)),a.push(`b_${n}_test ${r} ${i} I = 'V(ctl_${n}_itest)*tanh((${ro} - V(${i},${r}))/${io})'`)),!e.fuseBlown){let i=t(`${e.id}/mA`);c(`burden`,Qa[oo(Xa,e.mode===`DCA`||e.mode===`ACA`?e.range:`auto`)]),a.push(`vs_${n}_a ${i} ${n}_shunt 0`,`r_${n}_burden ${n}_shunt ${r} r='V(ctl_${n}_burden)'`),s.push(`i(vs_${n}_a)`)}return{lines:a,controls:o,probes:s}}function co(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function lo(e){let t=1-e(),n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function uo(e,t,n){let r=e.params.some(e=>e.name===`tol`)?t.tol:void 0,i={};for(let a of e.params){let e=t[a.name]??a.nominal,o=a.tol===void 0?void 0:r??a.tol;if(o===void 0){i[a.name]=e;continue}let s=Math.max(-o,Math.min(o,lo(n)*o/3));i[a.name]=e*(1+s)}return i}function fo(e,t,n){let r={};for(let i of t.params)r[i.name]=n?e.params[i.name]??i.nominal:e.actual[i.name]??e.params[i.name]??i.nominal;for(let n of t.controls)r[n.name]=e.params[n.name]??n.initial;return r}var po=1.5,mo=.5,ho=(e,t)=>t.pin===void 0?`${e}:${t.quantity}`:`${e}:${t.quantity}@${t.pin}`,go=e=>`${e}/fuse:current`,_o=e=>e.slice(0,e.lastIndexOf(`:`));function vo(e){let t={};for(let n of e.parts)if(!n.damaged)for(let e of N[n.partId]?.ratings??[])t[ho(n.id,e)]=e.tau;for(let n of e.instruments)n.kind===`dmm`&&!n.fuseBlown&&(t[go(n.id)]=$a.tau);return t}function yo(e,t){let n=`i(vs_${e.toLowerCase()}`;return t.filter(e=>e===`${n})`||e.startsWith(`${n}_`)&&e.length===n.length+3)}var bo=e=>e.dice??[[e.pins[0],e.pins[1]]];function xo(e){let t=[];for(let n of e.ratings){if(n.quantity===`reverseVoltage`)for(let[n,r]of bo(e))t.push([r,n]);if(n.quantity===`voltage`){if(n.pairs)for(let e of n.pairs)t.push([e.pos,e.neg]);else t.push([e.pins[0],e.pins[1]])}}return t}function So(e,t,n){let r={},i=e=>{let r=t.nets.netOf(e);return r===`0`?0:n.mean[`v(${r})`]??0},a=e=>{let t=n.ms?.[e];if(t!==void 0)return Math.sqrt(Math.max(0,t));let r=n.mean[e];return r===void 0?void 0:Math.abs(r)},o=e=>{let n=t.nets.netOf(e);return n===`0`?`0`:`v(${n})`};for(let s of e.parts){if(s.damaged)continue;let c=N[s.partId];if(!c||c.ratings.length===0)continue;let l=fo(s,c,e.ideal),u=e=>i(`${s.id}#${e}`),d=(e,t)=>{let r=Ji(o(`${s.id}#${e}`),o(`${s.id}#${t}`)),i=n.lo?.[r],a=n.hi?.[r];if(i!==void 0&&a!==void 0)return{lo:i,hi:a};let c=u(e)-u(t);return{lo:c,hi:c}},f=yo(s.id,t.probes),p=c.ratings.some(e=>e.quantity===`reverseVoltage`);for(let e of c.ratings){let t=Ui(e,l),i;switch(e.quantity){case`power`:if(e.total){let e=n.mean[`v(pw_${s.id.toLowerCase()})`];e!==void 0&&(i=Math.max(0,e))}else if(c.id===`resistor`){let e=a(f[0]);e!==void 0&&(i=e*e*l.R)}else if(c.pins.includes(`w`)){let e=l.Rt,t=l.position,n={a:Math.max(e*(1-t),mo),b:Math.max(e*t,mo)},r=[`a`,`b`].flatMap(e=>{let t=a(`i(vs_${s.id.toLowerCase()}_${e})`);return t===void 0?[]:[t*t*n[e]]});r.length>0&&(i=Math.max(...r))}break;case`current`:{if(e.pin!==void 0){i=a(`i(vs_${s.id.toLowerCase()}_p${e.pin})`);break}let t=f.flatMap(e=>a(e)??[]);t.length>0&&(i=Math.max(...t));break}case`reverseVoltage`:i=Math.max(0,...bo(c).map(([e,t])=>d(t,e).hi));break;case`voltage`:{if(e.pairs){r[ho(s.id,e)]=Math.max(...e.pairs.map(e=>Math.max(0,d(e.pos,e.neg).hi)/(e.max??t)));continue}let n=d(c.pins[0],c.pins[1]);i=p?Math.max(0,n.hi):Math.max(Math.abs(n.lo),Math.abs(n.hi));break}}i!==void 0&&(r[ho(s.id,e)]=i/t)}}for(let t of e.instruments){if(t.kind!==`dmm`||t.fuseBlown)continue;let e=a(`i(vs_${t.id.toLowerCase()}_a)`);e!==void 0&&(r[go(t.id)]=e/$a.max)}return r}function Co(e,t,n,r){let i={},a=new Set,o=new Set;for(let s of new Set([...Object.keys(e.heat),...Object.keys(t)])){let c=e.heat[s]??0,l;if(c>po)l=c;else if(n[s]===void 0)continue;else{let e=t[s]??0;l=e+(c-e)*Math.exp(-r/n[s])}i[s]=l,l>po?o.add(_o(s)):(t[s]??0)>1&&a.add(_o(s))}for(let e of o)a.delete(e);return{state:{heat:i},warning:[...a],burnt:[...o]}}var wo=`abcdefghij`,To=[`+`,`COM`,`-`,`5V`];function Eo(e){switch(e){case`full830`:return{preset:e,rows:63,railsPerSide:2,splitRails:!1};case`half400`:return{preset:e,rows:30,railsPerSide:2,splitRails:!1};case`pbb509`:return{preset:e,rows:34,railsPerSide:2,splitRails:!1}}}function Do(e){if(!Number.isInteger(e.rows)||e.rows<5||e.rows>200)throw Error(`board rows must be an integer 5-200, got ${e.rows}`);if(e.railsPerSide!==0&&e.railsPerSide!==1&&e.railsPerSide!==2)throw Error(`railsPerSide must be 0, 1 or 2, got ${e.railsPerSide}`)}function Oo(e){let t=e.railsPerSide,n=[];return t>=1&&n.push({name:`L1`,x:-(t+1)}),t===2&&n.push({name:`L2`,x:-2}),t===2&&n.push({name:`R2`,x:12}),t>=1&&n.push({name:`R1`,x:t===2?13:12}),n}function ko(e){if(e.preset===`pbb509`)return[Array.from({length:e.rows},(e,t)=>t+1)];let t=e.preset===`half400`?2:3,n=[];for(let r=0;t+r*6+4<=e.rows;r++)n.push(Array.from({length:5},(e,n)=>t+r*6+n));return n}function Ao(e,t){if(e.preset===`pbb509`)return t<=e.rows/2;let n=ko(e);return n.findIndex(e=>e.includes(t))<Math.floor(n.length/2)}function jo(e,t,n,r){return n.splitRails?`${e}/${t}:${Ao(n,r)?`top`:`bot`}`:`${e}/${t}`}function Mo(e,t){Do(t);let n=[];for(let r=1;r<=t.rows;r++)for(let t=0;t<10;t++){let i=t<5;n.push({id:`${e}/${r}${wo[t]}`,x:i?t:t+1,y:r-1,strip:`${e}/s${r}${i?`L`:`R`}`})}let r=ko(t).flat();for(let i of Oo(t))for(let a of r)n.push({id:`${e}/${i.name}.${a}`,x:i.x,y:a-1,strip:jo(e,i.name,t,a)});return n}function No(e,t){return t.preset===`pbb509`?To.map(t=>`${e}/post:${t}`):[]}var Po=[`air`,`water`,.5,1,2,4,8],Fo=[[472.264,1793.08,2846.56,3330.93,2929.8,1124.21,433.975,472.508,1449.39,2662.18,4524.45,2663.56,1449,434.082,1123.73,2932.47,3331.48,2845.02,432.093,1570.97,2668.64,3008.65,502.023,1803.14,2666.89,501.519,1568.65,432.092],[472.785,1798.96,2856.85,3260.88,2723.63,1140.55,435.673,473.032,1456.67,2677.05,4197.39,2677.98,1456.22,435.79,1140.16,2725.52,3260.39,2855.14,437.583,1477.78,2546.27,2995.71,492.08,1629.79,2545.38,491.75,1476.01,437.567],[473.156,1803.18,2864.32,3213.44,2593.78,1152.43,436.883,473.406,1461.89,2687.76,3991.9,2688.49,1461.38,437.012,1152.09,2594.97,3212.51,2862.5,441.546,1417.85,2466.92,2986.91,485.31,1526.8,2466.37,485.065,1416.53,441.523],[473.744,1809.95,2876.57,3142.39,2410.66,1171.76,438.813,473.999,1470.25,2705.2,3702.89,2705.7,1469.67,438.959,1171.47,2410.79,3141.14,2874.6,447.949,1331.66,2352.74,2973.97,474.881,1389.71,2352.44,474.766,1331.05,447.91],[474.49,1818.69,2892.94,3060.35,2211.73,1196.99,441.265,474.749,1480.96,2728.14,3390.41,2728.56,1480.31,441.425,1196.75,2211.06,3059.24,2890.9,456.224,1235.92,2227.04,2959.94,462.086,1251.72,2226.67,462.104,1235.89,456.162],[475.264,1827.96,2911.26,2985.01,2035.79,1224.03,443.814,475.521,1492.14,2753.18,3115.78,2753.84,1491.53,443.968,1223.74,2035.27,2984.61,2909.32,464.965,1149.56,2116.47,2949.01,449.153,1139.63,2115.69,449.167,1149.51,464.897],[475.918,1836.02,2928.12,2929.41,1905.91,1247.59,445.969,476.169,1501.65,2775.56,2914.45,2776.85,1501.17,446.092,1247.09,1906.45,2930.02,2926.43,472.44,1084.97,2037.1,2943.34,438.393,1063.48,2035.74,438.172,1084.22,472.419],[469.872,1621.13,2646.93,3207.2,2931.58,1140.05,439.483,470.015,1391.16,2522.8,4278.9,2524.72,1391.29,439.625,1139.7,2934.62,3208.61,2646.42,434.236,1578.54,2658.14,2941.34,502.613,1805.85,2656.3,502.108,1576.18,434.224],[470.419,1626.32,2657.07,3146.35,2725.12,1156.22,441.176,470.565,1398.22,2536.81,3968.71,2538.29,1398.3,441.328,1155.98,2727.39,3146.75,2656.42,439.715,1484.98,2538.06,2929.74,492.691,1632.45,2537.08,492.359,1483.16,439.688],[470.808,1630.03,2664.42,3104.99,2595.1,1167.98,442.383,470.957,1403.29,2546.92,3773.86,2548.19,1403.32,442.545,1167.78,2596.67,3104.97,2663.66,443.67,1424.8,2460.09,2921.86,485.933,1529.4,2459.45,485.687,1423.43,443.635],[471.426,1635.99,2676.43,3042.88,2411.71,1187.1,444.307,471.579,1411.42,2563.36,3499.9,2564.41,1411.36,444.487,1186.96,2412.24,3042.52,2675.53,450.058,1338.24,2347.76,2910.29,475.522,1392.19,2347.38,475.406,1337.58,450.008],[472.209,1643.66,2692.37,2970.92,2212.51,1212.05,446.753,472.366,1421.81,2585.01,3203.79,2585.95,1421.7,446.947,1211.96,2212.24,2970.64,2691.41,458.315,1242.05,2223.92,2897.84,462.746,1254.04,2223.47,462.762,1241.99,458.242],[473.022,1651.78,2710.02,2904.68,2036.35,1238.78,449.297,473.178,1432.68,2608.64,2943.64,2609.8,1432.61,449.484,1238.65,2036.2,2905.03,2709.16,467.036,1155.28,2114.82,2888.31,449.827,1141.78,2113.97,449.839,1155.2,466.957],[473.71,1658.81,2726.09,2855.77,1906.33,1262.09,451.448,473.858,1441.92,2629.77,2752.99,2631.51,1441.99,451.604,1261.74,1907.17,2857.04,2725.46,474.494,1090.37,2036.42,2883.61,439.075,1065.49,2035,438.852,1089.59,474.461],[468.201,1519.31,2524.01,3126.77,2932.94,1151.34,443.405,468.304,1353.02,2433.33,4121.61,2435.32,1353.29,443.563,1151.09,2936.25,3128.77,2524.05,435.737,1583.9,2651.39,2897.21,503.028,1807.88,2649.48,502.521,1581.51,435.72],[468.766,1524.09,2534,3071.63,2726.28,1167.39,445.094,468.871,1359.93,2446.79,3822.26,2448.35,1360.16,445.263,1167.24,2728.81,3072.65,2533.91,441.209,1490.07,2532.82,2886.45,493.119,1634.42,2531.77,492.786,1488.23,441.175],[469.167,1527.51,2541.23,3034.07,2596.12,1179.06,446.299,469.275,1364.9,2456.5,3634.25,2457.86,1365.07,446.478,1178.96,2597.96,3034.67,2541.05,445.157,1429.71,2455.76,2879.14,486.371,1531.31,2455.06,486.124,1428.32,445.117],[469.805,1532.99,2553.02,2977.57,2412.54,1198.03,448.219,469.918,1372.85,2472.29,3369.96,2473.44,1372.96,448.416,1197.99,2413.35,2977.82,2552.71,451.536,1342.89,2344.67,2868.44,475.973,1393.99,2344.22,475.856,1342.2,451.481],[470.615,1540.04,2568.62,2911.97,2213.14,1222.77,450.661,470.731,1383.04,2493.1,3084.37,2494.14,1383.09,450.871,1222.79,2213.15,2912.26,2568.24,459.78,1246.4,2222.05,2856.99,463.209,1255.71,2221.55,463.225,1246.31,459.701],[471.454,1547.48,2585.79,2851.52,2036.82,1249.28,453.201,471.569,1393.69,2515.82,2833.51,2517.06,1393.77,453.404,1249.26,2036.93,2852.38,2585.5,468.487,1159.33,2113.94,2848.33,450.3,1143.32,2113.03,450.312,1159.23,468.402],[472.165,1553.91,2601.32,2806.88,1906.7,1272.4,455.349,472.272,1402.74,2536.13,2649.71,2537.94,1402.97,455.522,1272.15,1907.76,2808.61,2601.26,475.933,1094.19,2036.18,2844.23,439.554,1066.93,2034.71,439.33,1093.39,475.894],[465.56,1383.57,2354.28,3009.95,2935.31,1169.41,449.663,465.657,1297.28,2305.21,3896.84,2306.95,1297.49,449.833,1169.26,2938.93,3012.65,2354.89,438.089,1592.36,2641.5,2832.19,503.676,1811.2,2639.5,503.169,1589.94,438.068],[466.152,1387.8,2363.99,2962.72,2728.31,1185.26,451.347,466.251,1303.97,2317.87,3613.04,2319.21,1304.14,451.527,1185.22,2731.16,2964.5,2364.48,443.548,1498.11,2525.19,2822.62,493.79,1637.6,2524.04,493.457,1496.24,443.512],[466.573,1390.83,2371.01,2930.47,2597.93,1196.78,452.548,466.675,1308.77,2327,3434.85,2328.15,1308.89,452.738,1196.78,2600.11,2931.84,2371.41,447.488,1437.47,2449.51,2816.13,487.056,1534.38,2448.71,486.808,1436.06,447.444],[467.243,1395.68,2382.42,2881.82,2414.04,1215.49,454.462,467.349,1316.47,2341.86,3184.42,2342.81,1316.53,454.67,1215.56,2415.21,2882.83,2382.7,453.852,1350.23,2340.26,2806.65,476.678,1396.88,2339.72,476.561,1349.52,453.793],[468.092,1401.9,2397.44,2825.2,2214.32,1239.9,456.897,468.2,1326.33,2361.44,2913.88,2362.3,1326.33,457.119,1240.03,2214.7,2826.21,2397.66,462.076,1253.25,2219.49,2796.6,463.935,1258.37,2218.91,463.95,1253.14,461.994],[468.973,1408.46,2413.85,2772.96,2037.73,1266.05,459.431,469.08,1336.65,2382.84,2676.33,2383.9,1336.69,459.645,1266.14,2038.18,2774.45,2414.16,470.762,1165.73,2112.85,2789.19,451.042,1145.77,2111.88,451.053,1165.6,470.673],[469.718,1414.11,2428.58,2734.41,1907.44,1288.85,461.575,469.818,1345.42,2401.98,2502.32,2403.58,1345.59,461.759,1288.73,1908.77,2736.72,2429.1,478.19,1100.24,2036.06,2785.94,440.304,1069.22,2034.54,440.08,1099.42,478.147],[462.256,1246.01,2175.06,2878.73,2938.69,1192.5,457.626,462.375,1234.18,2164,3649.96,2165.2,1234.13,457.8,1192.41,2942.41,2881.73,2175.85,441.01,1602.92,2630.07,2757.41,504.478,1815.45,2628.04,503.971,1600.52,440.993],[462.881,1249.69,2184.38,2839.89,2731.23,1208.07,459.303,463.002,1240.6,2175.77,3383.33,2176.6,1240.5,459.487,1208.09,2734.21,2842.03,2185.06,446.454,1508.15,2516.43,2749.12,494.619,1641.65,2515.24,494.287,1506.29,446.422],[463.325,1252.32,2191.1,2813.28,2600.56,1219.39,460.499,463.448,1245.21,2184.26,3215.96,2184.93,1245.07,460.693,1219.46,2602.9,2815.03,2191.7,450.383,1447.16,2442.37,2743.52,487.903,1538.28,2441.52,487.657,1445.76,450.343],[464.032,1256.54,2202.01,2773.03,2416.26,1237.77,462.407,464.159,1252.61,2198.08,2980.81,2198.57,1252.4,462.618,1237.91,2417.64,2774.44,2202.5,456.728,1359.4,2335.3,2735.38,477.55,1400.54,2334.71,477.434,1358.71,456.674],[464.928,1261.94,2216.3,2726.1,2216.11,1261.73,464.834,465.058,1262.08,2216.3,2726.86,2216.73,1261.82,465.058,1261.94,2216.73,2727.48,2216.73,464.928,1261.82,2216.73,2726.86,464.834,1261.73,2216.11,464.85,1261.72,464.85],[465.859,1267.61,2231.81,2682.78,2039.17,1287.4,467.36,465.987,1271.99,2236.22,2503.95,2236.85,1271.77,467.577,1287.57,2039.83,2684.59,2232.32,473.588,1173.73,2111.83,2720.8,451.96,1148.85,2110.84,451.973,1173.61,473.503],[466.646,1272.49,2245.61,2650.92,1908.66,1309.8,469.499,466.767,1280.43,2254.06,2340.72,2255.2,1280.33,469.686,1309.74,1910.12,2653.49,2246.32,480.993,1107.79,2036.19,2718.48,441.234,1072.08,2034.66,441.01,1106.98,480.954],[458.909,1132.81,2021.83,2759.62,2942.62,1216.59,465.893,458.953,1176.17,2037.9,3430.57,2038.72,1175.99,466.09,1216.53,2946.07,2762.05,2022.23,443.968,1613.66,2619.18,2687.46,505.283,1819.86,2617.29,504.781,1611.33,443.965],[459.565,1136.04,2030.73,2727.91,2734.68,1231.86,467.564,459.611,1182.33,2048.87,3179.27,2049.35,1182.11,467.771,1231.92,2737.43,2729.59,2031.04,449.397,1518.36,2508.12,2680.32,495.453,1645.83,2507.05,495.125,1516.58,449.379],[460.032,1138.35,2037.15,2706.12,2603.69,1242.96,468.755,460.08,1186.75,2056.78,3021.56,2057.11,1186.49,468.972,1243.07,2605.85,2707.46,2037.39,453.314,1457.02,2435.64,2675.5,488.755,1542.28,2434.89,488.513,1455.69,453.289],[460.774,1142.04,2047.55,2673.12,2418.95,1260.97,470.655,460.827,1193.85,2069.68,2800.03,2069.84,1193.53,470.89,1261.15,2420.22,2674.16,2047.68,459.641,1368.74,2330.68,2668.54,478.428,1404.28,2330.19,478.316,1368.11,459.601],[461.717,1146.77,2061.12,2634.6,2218.33,1284.46,473.074,461.771,1202.95,2086.67,2560.87,2086.79,1202.57,473.322,1284.7,2218.89,2635.63,2061.2,467.817,1270.55,2214.24,2661.38,465.738,1265.16,2213.72,465.758,1270.51,467.753],[462.695,1151.73,2075.77,2599.1,2041.01,1309.61,475.592,462.747,1212.47,2105.27,2351,2105.59,1212.13,475.834,1309.81,2041.6,2600.56,2075.91,476.45,1181.88,2111.05,2656.52,452.885,1151.98,2110.15,452.901,1181.82,476.38],[463.523,1155.98,2088.72,2573.14,1910.24,1331.57,477.726,463.568,1220.57,2121.93,2197.36,2122.75,1220.35,477.938,1331.54,1911.58,2575.33,2089.04,483.833,1115.49,2036.54,2655,442.171,1075,2035.1,441.95,1114.73,483.808],[456.155,1054.53,1912.71,2670.67,2946.3,1236.98,472.852,455.938,1131.94,1944.32,3268.67,1945.17,1132.01,473.123,1237,2949.28,2671.98,1912.46,446.41,1622.55,2610.66,2633.73,505.943,1823.55,2609.08,505.447,1620.36,446.428],[456.836,1057.45,1921.27,2643.99,2737.92,1251.99,474.517,456.621,1137.89,1954.7,3028.73,1955.23,1137.92,474.798,1252.13,2740.27,2644.64,1920.94,451.827,1526.82,2501.65,2627.43,496.136,1649.31,2500.84,495.814,1525.16,451.829],[457.32,1059.54,1927.44,2625.62,2606.66,1262.89,475.704,457.107,1142.17,1962.19,2878.18,1962.57,1142.16,475.997,1263.08,2608.46,2626,1927.05,455.735,1465.19,2430.41,2623.18,489.453,1545.62,2429.92,489.217,1463.98,455.731],[458.091,1062.88,1937.43,2597.78,2421.53,1280.59,477.598,457.881,1149.03,1974.4,2666.73,1974.62,1148.96,477.909,1280.85,2422.5,2597.93,1936.94,462.047,1376.48,2327.13,2617.08,479.147,1407.39,2326.88,479.042,1375.96,462.027],[459.07,1067.15,1950.43,2565.3,2220.49,1303.65,480.01,458.861,1157.82,1990.49,2438.51,1990.67,1157.71,480.334,1303.96,2220.82,2565.48,1949.89,470.203,1277.78,2212.4,2610.91,466.479,1268.01,2212.09,466.506,1277.85,470.159],[460.087,1071.62,1964.42,2535.46,2042.83,1328.36,482.522,459.874,1167.03,2008.1,2238.29,2008.48,1166.95,482.84,1328.62,2043.2,2536.09,1963.93,478.815,1188.63,2110.57,2606.92,453.644,1154.58,2109.88,453.666,1188.67,478.764],[460.947,1075.45,1976.72,2513.8,1911.84,1349.93,484.652,460.726,1174.87,2023.9,2091.74,2024.75,1174.91,484.941,1349.96,1912.92,2515.17,1976.4,486.178,1121.87,2036.96,2605.99,442.939,1077.41,2035.72,442.724,1121.21,486.173],[473.821,1750.43,2674.26,3090.43,2873.32,1134.49,438.34,474.073,1449.3,2612.32,4400.83,2613.71,1448.89,438.449,1133.97,2875.57,3090.94,2672.89,436.031,1569.74,2523.8,2781.28,503.816,1770.09,2522.14,503.314,1567.51,436.028],[474.4,1757.72,2688.29,3036.79,2666.68,1149.89,440.031,474.656,1457.01,2626.28,4074.45,2627.18,1456.54,440.15,1149.47,2668.22,3036.31,2686.75,441.32,1475.9,2420.57,2776.88,494.036,1606.94,2419.71,493.708,1474.2,441.301],[474.813,1762.96,2698.46,3000.19,2536.68,1161.1,441.239,475.072,1462.56,2636.35,3869.73,2637.03,1462.03,441.369,1160.73,2537.59,2999.29,2696.8,445.139,1415.52,2352.97,2774.03,487.372,1509.22,2352.44,487.129,1414.25,445.113],[475.47,1771.39,2715.04,2945.01,2353.54,1179.34,443.168,475.734,1471.47,2652.76,3582.31,2653.22,1470.86,443.316,1179.02,2353.5,2943.8,2713.22,451.31,1328.65,2254.79,2770.24,477.093,1378.21,2254.49,476.98,1328.05,451.271],[476.305,1782.26,2736.93,2880.8,2154.94,1203.16,445.628,476.573,1482.91,2674.42,3272.26,2674.8,1482.23,445.79,1202.89,2154.2,2879.7,2735.03,459.295,1232.08,2145.46,2767.23,464.458,1245.23,2145.1,464.475,1232.06,459.232],[477.174,1793.79,2760.92,2821.48,1979.66,1228.73,448.193,477.44,1494.91,2698.16,3000.46,2698.78,1494.26,448.349,1228.41,1979.07,2821.02,2759.12,467.738,1144.94,2048.21,2766.92,451.652,1136.39,2047.46,451.666,1144.89,467.67],[477.909,1803.75,2782.48,2777.62,1850.56,1251.07,450.369,478.169,1505.14,2719.47,2801.7,2720.71,1504.63,450.495,1250.53,1850.91,2778.08,2780.93,474.968,1079.74,1977.8,2769.52,440.971,1062,1976.51,440.75,1079.03,474.946],[471.652,1593.61,2509.66,2992.62,2873.42,1148.52,443.464,471.803,1390.31,2470.26,4150.9,2472.13,1390.42,443.606,1148.14,2876.06,2993.91,2509.2,438.099,1577.91,2521.97,2736.36,504.496,1775.66,2520.25,503.991,1575.62,438.083],[472.263,1599.96,2522.89,2945.34,2666.55,1163.74,445.152,472.418,1397.81,2483.36,3841.83,2484.76,1397.86,445.305,1163.48,2668.48,2945.67,2522.28,443.378,1483.67,2419.79,2732.4,494.742,1611.86,2418.85,494.413,1481.92,443.347],[472.699,1604.52,2532.47,2912.99,2536.41,1174.82,446.358,472.857,1403.21,2492.82,3648.05,2494,1403.2,446.521,1174.6,2537.71,2912.92,2531.76,447.189,1423.02,2352.83,2729.84,488.095,1513.75,2352.21,487.851,1421.71,447.152],[473.393,1611.86,2548.07,2864.13,2353.07,1192.84,448.284,473.555,1411.88,2508.23,3376.08,2509.18,1411.8,448.466,1192.68,2353.44,2863.73,2547.22,453.349,1335.74,2255.5,2726.49,477.841,1382.22,2255.12,477.726,1335.11,453.298],[474.275,1621.3,2568.61,2807.16,2154.27,1216.37,450.741,474.441,1423.01,2528.58,3082.86,2529.43,1422.87,450.937,1216.26,2153.93,2806.82,2567.68,461.318,1238.71,2147.01,2723.96,465.231,1248.73,2146.57,465.247,1238.64,461.245],[475.193,1631.29,2591.02,2754.47,1978.83,1241.62,453.304,475.357,1434.69,2550.89,2825.94,2551.97,1434.59,453.493,1241.47,1978.6,2754.7,2590.19,469.745,1151.12,2050.42,2724.01,452.446,1139.46,2049.61,452.458,1151.03,469.665],[475.97,1639.91,2611.07,2715.54,1849.64,1263.69,455.48,476.128,1444.66,2570.93,2638.14,2572.58,1444.69,455.639,1263.31,1850.29,2716.64,2610.48,476.96,1085.57,1980.44,2726.79,441.776,1064.78,1979.09,441.554,1084.83,476.926],[470.138,1499.38,2406.25,2928.07,2873.58,1158.55,447.122,470.248,1351.6,2379.11,3991.02,2381.05,1351.85,447.281,1158.27,2876.51,2929.92,2406.31,439.554,1583.7,2521.08,2706.46,504.975,1779.68,2519.28,504.469,1581.39,439.533],[470.772,1505.18,2418.97,2884.81,2666.55,1173.64,448.808,470.885,1358.95,2391.65,3693.09,2393.13,1359.15,448.978,1173.48,2668.77,2885.73,2418.88,444.827,1489.18,2419.58,2702.78,495.24,1615.39,2418.57,494.909,1487.4,444.791],[471.224,1509.35,2428.17,2855.18,2536.3,1184.62,450.013,471.339,1364.24,2400.71,3506.33,2401.97,1364.39,450.193,1184.5,2537.9,2855.69,2427.98,448.634,1428.35,2353.04,2700.41,488.605,1517,2352.35,488.36,1427,448.591],[471.944,1516.05,2443.13,2810.35,2352.82,1202.48,451.938,472.064,1372.74,2415.47,3244.3,2416.51,1372.82,452.136,1202.42,2353.49,2810.53,2442.82,454.786,1340.79,2256.27,2697.33,478.368,1385.09,2255.82,478.252,1340.13,454.729],[472.858,1524.66,2462.8,2758.03,2153.87,1225.8,454.392,472.982,1383.66,2434.96,2961.88,2435.91,1383.68,454.604,1225.79,2153.82,2758.24,2462.41,462.744,1243.42,2148.33,2695.09,465.776,1251.22,2147.84,465.791,1243.33,462.664],[473.81,1533.77,2484.21,2709.63,1978.32,1250.82,456.954,473.932,1395.12,2456.35,2714.5,2457.51,1395.18,457.159,1250.77,1978.36,2710.36,2483.92,471.159,1155.51,2052.18,2695.37,453.005,1141.65,2051.31,453.017,1155.41,471.073],[474.617,1541.62,2503.31,2673.89,1849.06,1272.68,459.129,474.732,1404.9,2475.57,2533.72,2477.28,1405.1,459.304,1272.42,1849.94,2675.45,2503.25,478.364,1089.72,1982.47,2698.26,442.345,1066.76,1981.07,442.121,1088.95,478.324],[467.745,1372.15,2260.89,2832.98,2874.05,1174.64,452.977,467.844,1294.93,2248.66,3762.91,2250.38,1295.14,453.148,1174.47,2877.36,2835.55,2261.5,441.846,1592.89,2520.06,2661.73,505.727,1786.11,2518.16,505.22,1590.54,441.82],[468.413,1377.24,2272.85,2795.42,2666.76,1189.51,454.66,468.516,1302.05,2260.4,3480.96,2261.68,1302.21,454.841,1189.46,2669.35,2797.09,2273.33,447.109,1497.93,2419.6,2658.44,496.022,1621.04,2418.49,495.69,1496.11,447.068],[468.89,1380.9,2281.5,2769.63,2536.33,1200.33,455.863,468.995,1307.18,2268.87,3304.28,2269.95,1307.29,456.055,1200.33,2538.31,2770.91,2281.89,450.908,1436.79,2353.69,2656.34,489.406,1522.18,2352.89,489.16,1435.42,450.861],[469.649,1386.76,2295.55,2730.57,2352.61,1217.92,457.785,469.759,1315.42,2282.69,3056.48,2283.56,1315.46,457.994,1217.99,2353.68,2731.5,2295.82,457.048,1348.79,2257.75,2653.66,479.196,1389.67,2257.21,479.08,1348.1,456.987],[470.615,1394.3,2313.98,2684.91,2153.41,1240.89,460.236,470.728,1326.01,2300.95,2789.51,2301.74,1325.99,460.459,1241.02,2153.77,2685.83,2314.18,464.989,1250.89,2150.65,2651.84,466.633,1255.2,2150.07,466.648,1250.78,464.906],[471.62,1402.25,2333.97,2642.66,1977.67,1265.54,462.796,471.731,1337.12,2321,2555.78,2321.99,1337.15,463.012,1265.62,1978.08,2644.05,2334.26,473.386,1162.48,2055.15,2652.43,453.886,1145.13,2054.21,453.896,1162.35,473.296],[472.471,1409.09,2351.71,2611.55,1848.29,1287.08,464.97,472.575,1346.61,2339.02,2385.04,2340.55,1346.78,465.155,1286.95,1849.48,2613.71,2352.22,480.576,1096.3,1985.86,2655.46,443.239,1069.91,1984.39,443.013,1095.5,480.531],[464.745,1241.36,2104.12,2724.3,2875.05,1195.25,460.455,464.861,1230.66,2105.04,3512.94,2106.29,1230.63,460.629,1195.15,2878.54,2727.23,2104.93,444.71,1604.43,2519.21,2609.24,506.662,1794.23,2517.24,506.155,1602.08,444.687],[465.455,1245.75,2115.24,2692.92,2667.4,1209.83,462.134,465.575,1237.5,2115.89,3248.62,2116.73,1237.43,462.319,1209.87,2670.19,2695.01,2115.93,449.961,1508.92,2419.99,2606.38,496.993,1628.16,2418.81,496.663,1507.1,449.923],[465.962,1248.89,2123.27,2671.32,2536.74,1220.44,463.334,466.084,1242.43,2123.71,3083.05,2124.38,1242.31,463.529,1220.53,2538.95,2673.04,2123.89,453.751,1447.41,2354.82,2604.58,490.402,1528.72,2353.97,490.156,1446.04,453.707],[466.769,1253.93,2136.32,2638.56,2352.7,1237.68,465.252,466.895,1250.35,2136.48,2850.92,2136.96,1250.16,465.464,1237.84,2354.03,2639.94,2136.82,459.875,1358.84,2259.89,2602.33,480.227,1395.43,2259.3,480.111,1358.15,459.817],[467.796,1260.4,2153.37,2600.23,2153.17,1260.19,467.7,467.925,1260.54,2153.37,2600.96,2153.79,1260.29,467.925,1260.4,2153.81,2601.57,2153.81,467.796,1260.29,2153.79,2600.96,467.7,1260.19,2153.17,467.716,1260.18,467.716],[468.866,1267.22,2171.81,2564.82,1977.16,1284.34,470.257,468.992,1271.23,2171.93,2382.23,2172.55,1271.03,470.475,1284.52,1977.83,2566.57,2172.32,476.171,1171.26,2059.06,2601.89,454.981,1149.5,2058.09,454.993,1171.13,476.084],[469.771,1273.07,2188.1,2538.86,1847.62,1305.46,472.429,469.891,1280.37,2188.63,2222.51,2189.76,1280.29,472.618,1305.42,1849,2541.34,2188.81,483.341,1104.58,1990.27,2605.07,444.352,1073.86,1988.78,444.127,1103.78,483.298],[461.698,1132.32,1967.37,2623.94,2876.58,1216.82,468.249,461.737,1171.49,1977.03,3291.42,1977.94,1171.36,468.446,1216.76,2879.83,2626.41,1967.84,447.629,1616.24,2518.59,2559.07,507.606,1802.54,2516.74,507.102,1613.95,447.619],[462.449,1136.13,1977.73,2597.94,2668.52,1231.1,469.924,462.491,1178.06,1987.06,3042.82,1987.6,1177.88,470.132,1231.16,2671.12,2599.66,1978.1,452.868,1520.16,2420.59,2556.61,497.975,1635.44,2419.51,497.648,1518.41,452.843],[462.985,1138.86,1985.21,2580.02,2537.62,1241.47,471.121,463.029,1182.79,1994.31,2887.17,1994.68,1182.56,471.34,1241.6,2539.67,2581.4,1985.51,456.648,1458.27,2356.17,2555.07,491.408,1535.4,2355.41,491.166,1456.96,456.618],[463.84,1143.25,1997.35,2552.8,2353.22,1258.34,473.035,463.888,1190.4,2006.14,2669,2006.35,1190.11,473.271,1258.53,2354.46,2553.88,1997.54,462.757,1369.14,2262.23,2553.21,481.269,1401.32,2261.72,481.156,1368.51,462.713],[464.927,1148.87,2013.19,2520.96,2153.32,1280.35,475.479,464.977,1200.18,2021.8,2434.17,2021.96,1199.84,475.728,1280.6,2153.92,2522.02,2013.32,470.658,1269.92,2157.11,2552.26,468.779,1265.29,2156.58,468.799,1269.86,470.59],[466.059,1154.78,2030.25,2491.65,1977.02,1303.97,478.033,466.107,1210.47,2039.01,2228.78,2039.38,1210.16,478.275,1304.18,1977.64,2493.11,2030.45,479.01,1180.24,2063.16,2553.49,456.091,1153.96,2062.27,456.106,1180.17,478.935],[467.019,1159.85,2045.27,2470.32,1847.3,1324.64,480.204,467.059,1219.25,2054.53,2078.85,2055.38,1219.07,480.417,1324.62,1848.58,2472.48,2045.65,486.16,1113.06,1994.87,2556.79,445.48,1077.88,1993.45,445.257,1112.32,486.13],[459.184,1056.17,1868.43,2547.93,2878.28,1235.14,474.832,458.963,1126.35,1882.24,3128.41,1883.18,1126.47,475.103,1235.13,2881.04,2549.35,1868.29,450.053,1626.06,2518.2,2519.81,508.383,1809.46,2516.65,507.884,1623.89,450.062],[459.968,1059.6,1878.23,2525.81,2669.87,1249.14,476.504,459.748,1132.7,1891.68,2891.46,1892.27,1132.77,476.786,1249.27,2672.04,2526.56,1878,455.281,1529.52,2421.2,2517.64,498.783,1641.5,2420.39,498.462,1527.89,455.276],[460.528,1062.06,1885.31,2510.54,2538.74,1259.32,477.699,460.309,1137.28,1898.5,2743.13,1898.93,1137.3,477.992,1259.5,2540.4,2511,1885.01,459.055,1467.32,2357.38,2516.3,492.237,1540.95,2356.87,492.001,1466.12,459.043],[461.42,1065.99,1896.78,2487.34,2354.02,1275.85,479.609,461.204,1144.63,1909.64,2535.29,1909.91,1144.59,479.92,1276.1,2354.93,2487.56,1896.38,465.151,1377.71,2264.26,2514.73,482.126,1406.21,2263.98,482.02,1377.19,465.126],[462.555,1071.04,1911.72,2460.24,2153.8,1297.43,482.049,462.341,1154.09,1924.38,2311.64,1924.61,1154.01,482.374,1297.73,2154.12,2460.49,1911.26,473.034,1277.93,2159.94,2514.09,469.668,1269.52,2159.62,469.694,1277.98,472.986],[463.738,1076.34,1927.78,2435.41,1977.23,1320.59,484.6,463.52,1164.04,1940.61,2116.07,1941.03,1163.99,484.919,1320.84,1977.59,2436.07,1927.39,481.367,1187.73,2066.62,2515.53,457.005,1157.66,2065.93,457.026,1187.75,481.312],[464.741,1080.88,1941.88,2417.5,1847.33,1340.87,486.77,464.515,1172.54,1955.24,1973.37,1956.12,1172.62,487.061,1340.89,1848.32,2418.87,1941.66,488.501,1120.13,1998.73,2518.91,446.41,1081.22,1997.51,446.192,1119.48,488.49],[474.893,1722.55,2567.63,2944.07,2835.81,1141.74,441.39,475.152,1449.27,2579.22,4319.84,2580.58,1448.83,441.5,1141.18,2837.76,2944.49,2566.33,438.791,1568.9,2432.6,2643.59,505.055,1747.93,2431.04,504.553,1566.73,438.787],[475.515,1730.74,2583.64,2899.41,2628.88,1156.47,443.078,475.777,1457.29,2592.53,3994.01,2593.39,1456.79,443.199,1156.04,2630.17,2898.87,2582.16,443.94,1474.6,2340.63,2643.63,495.39,1591.48,2339.82,495.065,1472.96,443.92],[475.958,1736.63,2595.24,2868.8,2498.79,1167.21,444.286,476.224,1463.06,2602.14,3789.85,2602.77,1462.51,444.418,1166.81,2499.49,2867.86,2593.64,447.658,1413.91,2280.04,2643.9,488.802,1497.25,2279.53,488.562,1412.69,447.632],[476.665,1746.12,2614.15,2822.46,2315.65,1184.67,446.218,476.937,1472.36,2617.81,3503.54,2618.22,1471.71,446.368,1184.33,2315.49,2821.22,2612.39,453.669,1326.56,2191.5,2644.96,478.633,1370.31,2191.22,478.521,1325.99,453.629],[477.566,1758.38,2639.04,2768.32,2117.28,1207.51,448.687,477.841,1484.31,2638.55,3195.16,2638.88,1483.6,448.851,1207.21,2116.48,2767.17,2637.19,461.449,1229.43,2092.18,2647.86,466.115,1240.74,2091.84,466.133,1229.41,461.388],[478.504,1771.38,2666.18,2718.16,1942.45,1232.04,451.268,478.778,1496.88,2661.34,2925.26,2661.92,1496.21,451.425,1231.69,1941.79,2717.62,2664.43,469.684,1141.74,2003.2,2653.33,453.406,1134.11,2002.49,453.42,1141.7,469.617],[479.299,1782.62,2690.4,2681.08,1813.86,1253.5,453.462,479.567,1507.63,2681.86,2728.18,2683.06,1507.09,453.59,1252.94,1814.08,2681.41,2688.89,476.742,1076.12,1938.43,2660.48,442.786,1060.95,1937.19,442.565,1075.44,476.72],[472.882,1575.28,2422.99,2860.32,2834.7,1154.52,446.254,473.041,1389.76,2435.38,4067.12,2437.2,1389.83,446.398,1154.12,2837.04,2861.48,2422.53,440.812,1577.46,2435.54,2610.44,505.801,1755.33,2433.9,505.297,1575.24,440.796],[473.541,1582.4,2437.91,2820.58,2627.59,1169.07,447.941,473.703,1397.57,2447.83,3758.91,2449.15,1397.58,448.096,1168.79,2629.27,2820.81,2437.3,445.953,1482.76,2344,2610.54,496.168,1597.86,2343.11,495.84,1481.06,445.922],[474.012,1587.52,2448.72,2793.29,2497.38,1179.67,449.148,474.176,1403.19,2456.82,3565.89,2457.92,1403.15,449.314,1179.43,2498.48,2793.13,2448,449.665,1421.79,2283.66,2610.84,489.6,1503.04,2283.07,489.358,1420.52,449.627],[474.762,1595.77,2466.32,2751.92,2314.09,1196.9,451.079,474.931,1412.24,2471.48,3295.32,2472.36,1412.12,451.263,1196.73,2314.34,2751.45,2465.46,455.665,1334.02,2195.45,2611.93,479.461,1375.34,2195.09,479.346,1333.41,455.615],[475.717,1606.4,2489.46,2703.52,2115.57,1219.44,453.547,475.89,1423.89,2490.9,3004.07,2491.68,1423.72,453.745,1219.3,2115.17,2703.1,2488.52,463.432,1236.39,2096.44,2614.82,466.974,1245.03,2096.03,466.99,1236.33,463.36],[476.712,1617.66,2514.61,2658.67,1940.63,1243.64,456.129,476.884,1436.15,2512.25,2749.32,2513.26,1436.01,456.32,1243.46,1940.33,2658.79,2513.77,471.652,1148.23,2007.68,2620.19,454.29,1137.82,2006.91,454.302,1148.16,471.573],[477.556,1627.37,2536.99,2625.56,1811.98,1264.82,458.324,477.722,1446.64,2531.5,2563.4,2533.07,1446.64,458.486,1264.43,1812.5,2626.51,2536.39,478.697,1082.24,1943.04,2627.16,443.685,1064.27,1941.74,443.462,1081.53,478.662],[471.482,1485.95,2330.98,2804.53,2833.99,1163.68,449.734,471.598,1350.65,2343.1,3905.57,2344.98,1350.88,449.894,1163.37,2836.65,2806.24,2331.02,442.24,1583.57,2437.91,2588.19,506.328,1760.64,2436.19,505.823,1581.31,442.218],[472.167,1492.45,2345.21,2767.94,2626.75,1178.09,451.42,472.287,1358.31,2354.99,3608.7,2356.39,1358.48,451.591,1177.91,2628.74,2768.75,2345.11,447.375,1488.57,2346.64,2588.32,496.717,1602.44,2345.67,496.389,1486.85,447.338],[472.656,1497.12,2355.52,2742.79,2496.46,1188.58,452.626,472.778,1363.83,2363.57,3422.84,2364.75,1363.94,452.809,1188.45,2497.87,2743.21,2355.32,451.083,1427.41,2286.46,2588.63,490.164,1507.2,2285.8,489.921,1426.11,451.04],[473.436,1504.63,2372.3,2704.63,2313.06,1205.65,454.557,473.563,1372.71,2377.58,3162.39,2378.54,1372.75,454.757,1205.58,2313.62,2704.73,2371.96,457.077,1339.34,2198.47,2589.73,480.045,1378.95,2198.03,479.93,1338.7,457.02],[474.43,1514.32,2394.32,2659.96,2114.42,1227.96,457.024,474.56,1384.15,2396.14,2882.13,2397.01,1384.13,457.238,1227.94,2114.33,2660.08,2393.91,464.834,1241.36,2099.64,2592.6,467.581,1248.1,2099.17,467.596,1241.28,464.756],[475.465,1524.57,2418.23,2618.58,1939.4,1251.93,459.606,475.594,1396.18,2416.56,2637.09,2417.64,1396.21,459.813,1251.87,1939.39,2619.2,2417.91,473.044,1152.87,2011.02,2597.89,454.915,1140.47,2010.19,454.926,1152.77,472.959],[476.343,1533.4,2439.45,2588.07,1810.71,1272.91,461.802,476.465,1406.48,2434.97,2458.32,2436.6,1406.65,461.979,1272.63,1811.47,2589.48,2439.36,480.079,1086.61,1946.45,2604.74,444.321,1066.64,1945.1,444.097,1085.87,480.038],[469.269,1364.34,2200.17,2721.61,2833.08,1178.37,455.313,469.373,1293.33,2211.07,3675.29,2212.75,1293.53,455.485,1178.19,2836.15,2724.04,2200.75,444.497,1593.27,2441.94,2554.6,507.159,1769.13,2440.11,506.652,1590.97,444.47],[469.995,1370.02,2213.43,2689.55,2625.63,1192.56,456.998,470.102,1300.76,2222.15,3394.69,2223.37,1300.9,457.181,1192.51,2628.02,2691.12,2213.88,449.624,1497.82,2351.07,2554.77,497.583,1609.74,2350,497.253,1496.05,449.582],[470.513,1374.1,2223.02,2667.48,2495.2,1202.89,458.203,470.622,1306.11,2230.15,3219.1,2231.17,1306.2,458.397,1202.89,2497.03,2668.66,2223.38,453.325,1436.34,2291.13,2555.09,491.053,1513.82,2290.36,490.809,1435,453.277],[471.339,1380.67,2238.63,2633.95,2311.61,1219.68,460.133,471.453,1314.73,2243.21,2973.14,2244.02,1314.75,460.343,1219.75,2312.59,2634.8,2238.86,459.307,1347.8,2203.44,2556.21,480.968,1384.69,2202.91,480.852,1347.13,459.246],[472.392,1389.13,2259.08,2594.67,2112.78,1241.63,462.599,472.509,1325.83,2260.52,2708.61,2261.25,1325.8,462.823,1241.75,2113.11,2595.5,2259.25,467.05,1249.27,2104.89,2559.03,468.539,1252.99,2104.33,468.554,1249.15,466.967],[473.49,1398.06,2281.23,2558.31,1937.62,1265.22,465.181,473.605,1337.52,2279.59,2477.45,2280.53,1337.52,465.398,1265.29,1937.99,2559.59,2281.48,475.243,1160.24,2016.46,2564.19,455.902,1144.68,2015.55,455.912,1160.11,475.153],[474.421,1405.75,2300.83,2531.6,1808.86,1285.86,467.378,474.53,1347.52,2296.8,2308.88,2298.26,1347.66,467.566,1285.72,1809.94,2533.62,2301.31,482.264,1093.56,1951.99,2570.85,445.326,1070.4,1950.57,445.1,1092.8,482.218],[466.495,1238.12,2057.16,2625.81,2832.33,1197.24,462.455,466.612,1228.24,2065.8,3423.26,2067.05,1228.22,462.631,1197.14,2835.64,2628.65,2057.96,447.329,1605.52,2447.25,2514.69,508.195,1779.87,2445.35,507.687,1603.2,447.304],[467.27,1243,2069.35,2598.74,2624.59,1211.13,464.138,467.39,1235.38,2075.98,3160.62,2076.81,1235.3,464.324,1211.17,2627.23,2600.75,2070.04,452.445,1509.49,2356.87,2514.88,498.664,1618.97,2355.72,498.334,1507.71,452.405],[467.823,1246.5,2078.18,2580.06,2493.97,1221.24,465.342,467.946,1240.52,2083.33,2996.34,2083.97,1240.4,465.539,1221.33,2496.07,2581.71,2078.77,456.138,1447.62,2297.21,2515.23,492.163,1522.19,2296.37,491.918,1446.27,456.092],[468.706,1252.13,2092.51,2551.66,2310.12,1237.67,467.27,468.833,1248.82,2095.34,2766.33,2095.79,1248.62,467.484,1237.84,2311.41,2552.98,2092.99,462.107,1358.49,2209.88,2516.34,482.119,1391.94,2209.28,482.004,1357.81,462.048],[469.832,1259.37,2111.26,2518.39,2111.04,1259.15,469.735,469.962,1259.5,2111.26,2519.1,2111.66,1259.26,469.962,1259.37,2111.68,2519.68,2111.68,469.832,1259.26,2111.66,2519.1,469.735,1259.15,2111.04,469.751,1259.14,469.751],[471.006,1267.01,2131.51,2487.66,1935.68,1282.23,472.317,471.134,1270.76,2128.82,2303.18,2129.43,1270.55,472.537,1282.4,1936.34,2489.35,2132.01,478.005,1169.56,2023.44,2524.09,457.135,1149.99,2022.49,457.146,1169.43,477.917],[472.003,1273.57,2149.38,2465.23,1806.81,1302.44,474.516,472.123,1280.4,2144.69,2145.81,2145.8,1280.32,474.706,1302.4,1808.11,2467.61,2150.08,485.008,1102.36,1959.09,2530.51,446.583,1075.13,1957.63,446.356,1101.58,484.964],[463.676,1131.96,1930.77,2536.37,2832.07,1217.03,469.918,463.713,1168.24,1936.43,3200.25,1937.38,1168.13,470.117,1216.96,2835.17,2538.81,1931.27,450.229,1618.09,2452.78,2476.02,509.246,1790.89,2450.98,508.74,1615.84,450.215],[464.499,1136.19,1942.02,2513.7,2624,1230.6,471.598,464.538,1175.1,1945.8,2953.63,1946.35,1174.94,471.808,1230.67,2626.48,2515.4,1942.42,455.334,1521.48,2362.89,2476.24,499.76,1628.44,2361.82,499.433,1519.75,455.306],[465.087,1139.22,1950.17,2498.04,2493.17,1240.47,472.801,465.129,1180.04,1952.57,2799.43,1952.95,1179.83,473.021,1240.6,2495.14,2499.41,1950.48,459.019,1459.21,2303.51,2476.59,493.289,1530.76,2302.75,493.048,1457.92,458.985],[466.026,1144.1,1963.38,2474.22,2309.04,1256.52,474.727,466.072,1188.01,1963.63,2583.62,1963.84,1187.73,474.964,1256.72,2310.25,2475.29,1963.59,464.974,1369.48,2216.54,2477.7,483.289,1399.37,2216.02,483.177,1368.85,464.928],[467.224,1150.37,1980.65,2446.34,2109.66,1277.49,477.191,467.272,1198.28,1978.31,2351.77,1978.48,1197.95,477.441,1277.74,2110.27,2447.39,1980.79,472.68,1269.53,2118.64,2480.39,470.951,1265.46,2118.1,470.97,1269.46,472.611],[468.474,1156.98,1999.25,2420.71,1934.08,1300.02,479.772,468.52,1209.1,1994.52,2149.39,1994.9,1208.81,480.016,1300.23,1934.7,2422.15,1999.46,480.833,1179.15,2030.65,2485.22,458.39,1155.42,2029.78,458.404,1179.07,480.757],[469.535,1162.65,2015.6,2402.16,1805.06,1319.77,481.972,469.573,1218.38,2009.19,2001.95,2010.04,1218.21,482.187,1319.75,1806.29,2404.27,2016,487.818,1111.41,1966.41,2491.4,447.862,1079.98,1965.02,447.637,1110.68,487.785],[461.347,1057.32,1838.37,2468,2832.3,1233.87,476.236,461.122,1122.46,1840.75,3036.42,1841.74,1122.59,476.507,1233.84,2834.89,2469.46,1838.29,452.646,1628.6,2457.41,2445.39,510.113,1800.08,2455.88,509.612,1626.46,452.65],[462.209,1061.12,1848.94,2448.55,2623.92,1247.16,477.914,461.986,1129.08,1849.52,2801.64,1850.14,1129.17,478.197,1247.27,2625.95,2449.33,1848.76,457.742,1531.49,2367.91,2445.63,500.666,1636.33,2367.11,500.344,1529.89,457.733],[462.825,1063.84,1856.58,2435.1,2492.91,1256.82,479.115,462.604,1133.86,1855.86,2654.88,1856.31,1133.9,479.409,1256.99,2494.46,2435.59,1856.33,461.42,1468.9,2308.77,2445.99,494.22,1537.92,2308.26,493.984,1467.72,461.405],[463.81,1068.21,1868.99,2414.64,2308.51,1272.53,481.039,463.591,1141.56,1866.23,2449.56,1866.51,1141.54,481.35,1272.77,2309.37,2414.89,1868.63,467.364,1378.67,2222.1,2447.08,484.256,1405.56,2221.81,484.149,1378.15,467.337],[465.066,1073.83,1885.17,2390.74,2108.87,1293.05,483.501,464.848,1151.49,1879.99,2229.06,1880.23,1151.42,483.827,1293.35,2109.18,2391.01,1884.76,475.055,1278.12,2124.48,2449.72,471.958,1270.72,2124.15,471.983,1278.17,475.005],[466.377,1079.75,1902.58,2368.88,1933.07,1315.12,486.082,466.156,1161.96,1895.2,2036.66,1895.63,1161.93,486.402,1315.35,1933.41,2369.56,1902.22,483.191,1187.17,2036.68,2454.42,459.428,1159.95,2036,459.448,1187.19,483.133],[467.49,1084.81,1917.84,2353.22,1803.93,1334.47,488.282,467.261,1170.94,1908.98,1896.54,1909.86,1171.03,488.574,1334.48,1804.84,2354.57,1917.67,490.161,1118.98,1972.53,2460.41,448.921,1084.02,1971.33,448.701,1118.35,490.146],[476.547,1681.54,2419.21,2743.67,2779.99,1153.16,446.17,476.819,1449.24,2529.97,4200.97,2531.29,1448.77,446.283,1152.56,2781.46,2743.93,2417.96,443.13,1567.57,2303.71,2455.75,506.973,1714.55,2302.3,506.474,1565.52,443.125],[477.238,1691,2437.49,2710.04,2572.67,1166.86,447.86,477.513,1457.74,2542.24,3876.08,2543.03,1457.2,447.984,1166.38,2573.55,2709.4,2436.07,448.061,1472.58,2226.59,2460.97,497.494,1567.95,2225.86,497.173,1471.03,448.041],[477.732,1697.82,2450.78,2686.84,2442.45,1176.83,449.071,478.011,1463.87,2551.11,3672.84,2551.67,1463.27,449.207,1176.4,2442.83,2685.83,2449.24,451.622,1411.41,2175.34,2464.89,491.029,1478.93,2174.88,490.792,1410.26,451.596],[478.522,1708.84,2472.45,2651.56,2259.35,1193.08,451.013,478.806,1473.77,2565.61,3388.28,2565.94,1473.07,451.167,1192.7,2258.99,2650.26,2470.75,457.381,1323.32,2099.82,2471.69,481.039,1358.11,2099.57,480.928,1322.8,457.343],[479.53,1723.11,2500.97,2610.14,2061.34,1214.34,453.503,479.818,1486.54,2584.85,3082.43,2585.11,1485.78,453.671,1214,2060.43,2608.91,2499.18,464.843,1225.3,2014.2,2481.67,468.715,1233.72,2013.9,468.732,1225.3,464.784],[480.583,1738.29,2531.99,2571.7,1887.17,1237.23,456.117,480.871,1500.03,2606.11,2815.38,2606.62,1499.3,456.279,1236.84,1886.4,2571.01,2530.29,472.75,1136.76,1936.71,2494.15,456.168,1130.53,1936.07,456.182,1136.75,472.685],[481.478,1751.42,2559.53,2543.36,1759.35,1257.3,458.347,481.76,1511.6,2625.36,2620.81,2626.47,1511.01,458.481,1256.69,1759.34,2543.48,2558.07,479.536,1070.47,1879.85,2506.89,445.652,1059.28,1878.71,445.432,1069.86,479.515],[474.792,1547.85,2300.11,2677.04,2776.93,1164.02,450.644,474.962,1388.93,2383.49,3944.28,2385.22,1388.96,450.79,1163.57,2778.83,2677.99,2299.64,445.091,1576.77,2312.44,2436.49,507.829,1724.56,2310.93,507.327,1574.65,445.074],[475.528,1556.09,2317.06,2646.7,2569.51,1177.52,452.334,475.702,1397.22,2394.9,3637.52,2396.11,1397.18,452.492,1177.19,2570.81,2646.78,2316.44,450.015,1481.35,2235.08,2441.4,498.39,1576.47,2234.26,498.066,1479.74,449.984],[476.055,1562.03,2329.38,2625.75,2439.23,1187.34,453.546,476.232,1403.2,2403.14,3445.72,2404.12,1403.1,453.715,1187.07,2440.03,2625.46,2328.64,453.571,1419.88,2183.66,2445.11,491.951,1486.59,2183.12,491.712,1418.68,453.534],[476.898,1571.62,2349.45,2593.86,2256.04,1203.35,455.49,477.08,1412.85,2416.61,3177.34,2417.36,1412.68,455.676,1203.14,2256.1,2593.28,2348.57,459.322,1331.34,2107.89,2451.56,481.999,1364.68,2107.56,481.886,1330.77,459.272],[477.974,1584.03,2375.84,2556.41,2057.96,1224.29,457.982,478.16,1425.32,2434.52,2889.09,2435.19,1425.09,458.183,1224.12,2057.46,2555.87,2374.88,466.772,1232.79,2021.96,2461.05,469.716,1239.24,2021.58,469.733,1232.74,466.701],[479.098,1597.21,2404.49,2521.68,1883.76,1246.84,460.599,479.283,1438.51,2454.31,2637.59,2455.22,1438.31,460.794,1246.62,1883.36,2521.64,2403.62,474.666,1143.73,1944.16,2472.99,457.204,1135.23,1943.45,457.216,1143.67,474.589],[480.054,1608.59,2429.88,2496.16,1755.94,1266.61,462.832,480.233,1449.82,2472.27,2454.47,2473.72,1449.76,462.999,1266.18,1756.24,2496.88,2429.25,481.44,1077.04,1887.06,2485.2,446.711,1063.44,1885.86,446.488,1076.38,481.407],[473.575,1465.62,2223.04,2632.06,2774.83,1171.81,453.852,473.702,1349.21,2289.52,3780.35,2291.31,1349.39,454.015,1171.47,2777.07,2633.55,2223.03,446.485,1583.36,2318.85,2423.43,508.436,1731.76,2317.27,507.932,1581.2,446.461],[474.344,1473.15,2239.14,2603.88,2567.33,1185.16,455.543,474.475,1357.34,2300.36,3485.24,2301.64,1357.46,455.717,1184.95,2568.97,2604.51,2238.99,451.404,1487.62,2241.3,2428.14,499.026,1582.59,2240.41,498.701,1485.98,451.366],[474.895,1478.57,2250.83,2584.4,2437,1194.88,456.755,475.028,1363.22,2308.19,3300.81,2309.25,1363.28,456.94,1194.72,2438.13,2584.67,2250.58,454.957,1425.95,2189.76,2431.69,492.606,1492.1,2189.15,492.366,1424.71,454.913],[475.775,1487.32,2269.89,2554.74,2253.76,1210.7,458.699,475.912,1372.71,2321,3042.82,2321.84,1372.69,458.902,1210.61,2254.14,2554.71,2269.5,460.702,1337.09,2113.79,2437.9,482.681,1369.4,2113.39,482.568,1336.48,460.646],[476.899,1498.64,2294.93,2519.91,2055.62,1231.41,461.193,477.04,1384.96,2338.04,2765.87,2338.79,1384.89,461.409,1231.37,2055.44,2519.89,2294.47,468.143,1238.15,2027.62,2447.06,470.429,1243.2,2027.19,470.444,1238.08,468.067],[478.074,1510.66,2322.09,2487.63,1881.4,1253.71,463.812,478.214,1397.92,2356.89,2524.33,2357.86,1397.89,464.022,1253.61,1881.28,2488.08,2321.72,476.028,1148.73,1949.59,2458.61,457.941,1138.6,1948.83,457.953,1148.65,475.945],[479.073,1521.03,2346.12,2463.97,1753.57,1273.27,466.049,479.207,1409.05,2374,2348.54,2375.5,1409.16,466.231,1272.96,1754.13,2465.15,2345.98,482.795,1081.74,1892.32,2470.47,447.464,1066.41,1891.06,447.24,1081.06,482.754],[471.658,1352.32,2111.68,2564.4,2771.69,1184.34,459.009,471.769,1290.88,2155.1,3546.91,2156.71,1291.05,459.183,1184.13,2774.4,2566.62,2112.2,448.698,1593.88,2329.24,2403.51,509.398,1743.29,2327.54,508.892,1591.67,448.668],[472.478,1358.9,2126.58,2539.35,2564.05,1197.45,460.699,472.592,1298.77,2165.12,3268.54,2166.25,1298.88,460.885,1197.38,2566.15,2540.75,2126.97,453.611,1497.66,2251.39,2407.89,500.034,1592.39,2250.38,499.707,1495.97,453.567],[473.064,1363.65,2137.4,2522.03,2433.65,1206.99,461.912,473.181,1304.48,2172.36,3094.66,2173.28,1304.54,462.108,1206.98,2435.24,2523.06,2137.7,457.158,1435.65,2199.63,2411.22,493.644,1500.91,2198.91,493.402,1434.37,457.108],[474.003,1371.3,2155.02,2495.63,2250.3,1222.53,463.858,474.124,1313.69,2184.21,2851.56,2184.93,1313.67,464.071,1222.59,2251.15,2496.35,2155.2,462.894,1346.28,2123.34,2417.04,483.763,1376.95,2122.83,483.648,1345.63,462.832],[475.202,1381.19,2178.15,2464.63,2052.07,1242.86,466.354,475.327,1325.6,2199.99,2590.75,2200.63,1325.53,466.58,1242.96,2052.34,2465.33,2178.26,470.323,1246.74,2036.78,2425.69,471.558,1249.53,2036.25,471.573,1246.63,470.24],[476.457,1391.67,2203.2,2435.97,1877.79,1264.75,468.976,476.58,1338.2,2217.46,2363.46,2218.32,1338.17,469.196,1264.81,1878.09,2437.09,2203.39,478.193,1156.73,1958.37,2436.66,459.111,1143.97,1957.52,459.121,1156.61,478.104],[477.524,1400.71,2225.33,2415.05,1749.94,1283.97,471.217,477.64,1349.03,2233.35,2198.13,2234.71,1349.14,471.408,1283.81,1750.87,2416.86,2225.74,484.947,1089.28,1900.8,2447.97,448.66,1071.17,1899.46,448.433,1088.56,484.9],[469.259,1233.03,1987.53,2485.02,2768.1,1200.46,465.63,469.378,1224.48,2007.28,3291.81,2008.52,1224.46,465.808,1200.35,2771.11,2487.69,1988.3,451.494,1607.25,2342.55,2379.43,510.606,1757.96,2340.75,510.098,1605.01,451.465],[470.141,1238.68,2001.13,2463.5,2560.28,1213.25,467.321,470.263,1232.08,2016.39,3031.9,2017.18,1232,467.51,1213.29,2562.69,2465.38,2001.78,456.398,1510.41,2264.3,2383.44,501.3,1604.86,2263.2,500.972,1508.7,456.355],[470.773,1242.75,2011,2448.59,2429.76,1222.56,468.534,470.897,1237.57,2022.97,2869.65,2023.57,1237.44,468.734,1222.66,2431.68,2450.13,2011.56,459.939,1447.98,2212.26,2386.48,494.949,1512.12,2211.46,494.706,1446.68,459.89],[471.784,1249.31,2027.07,2425.87,2246.26,1237.72,470.481,471.913,1246.44,2033.76,2642.94,2034.17,1246.24,470.698,1237.89,2247.45,2427.1,2027.51,465.663,1357.97,2135.55,2391.85,485.124,1386.53,2134.97,485.009,1357.31,465.603],[473.077,1257.78,2048.13,2399.22,2047.89,1257.56,472.98,473.209,1257.92,2048.13,2399.88,2048.48,1257.66,473.209,1257.78,2048.51,2400.42,2048.51,473.077,1257.66,2048.48,2399.88,472.98,1257.56,2047.89,472.995,1257.54,472.995],[474.43,1266.75,2070.9,2374.68,1873.52,1278.92,475.607,474.56,1270.07,2064.08,2188.22,2064.65,1269.85,475.829,1279.09,1874.15,2376.25,2071.36,480.93,1166.91,1969.6,2410.15,460.584,1150.8,1968.69,460.595,1166.78,480.841],[475.582,1274.47,2090.96,2356.9,1745.65,1297.68,477.852,475.704,1280.52,2078.6,2034.35,2079.65,1280.43,478.045,1297.64,1746.83,2359.12,2091.63,487.667,1098.88,1911.64,2420.8,450.167,1077.19,1910.25,449.939,1098.14,487.62],[466.825,1131.35,1875.69,2409.73,2764.89,1217.42,472.573,466.86,1163.17,1875.77,3066.5,1876.76,1163.08,472.774,1217.34,2767.74,2412.1,1876.21,454.376,1621.09,2356.28,2355.65,511.841,1773.18,2354.56,511.333,1618.89,454.357],[467.769,1136.24,1888.14,2391.39,2556.86,1229.87,474.264,467.807,1170.46,1884.06,2823.05,1884.63,1170.32,474.476,1229.94,2559.14,2393.03,1888.55,459.272,1523.62,2277.62,2359.28,502.595,1617.76,2276.6,502.268,1521.95,459.239],[468.446,1139.77,1897.18,2378.68,2426.2,1238.93,475.477,468.486,1175.74,1890.06,2671.16,1890.45,1175.54,475.7,1239.07,2428.02,2380,1897.51,462.805,1460.76,2225.31,2362.06,496.283,1523.71,2224.57,496.043,1459.5,462.768],[469.53,1145.45,1911.88,2359.31,2242.53,1253.68,477.425,469.574,1184.26,1899.89,2459.02,1900.1,1184,477.665,1253.89,2243.67,2360.35,1912.1,468.518,1370.09,2148.17,2366.98,486.517,1396.45,2147.66,486.404,1369.47,468.469],[470.917,1152.79,1931.14,2336.64,2043.99,1272.99,479.925,470.964,1195.3,1913,2231.73,1913.17,1194.98,480.178,1273.25,2044.59,2337.65,1931.29,475.916,1268.99,2060.6,2374.42,474.436,1265.86,2060.07,474.455,1268.92,475.846],[472.369,1160.54,1951.91,2315.87,1869.51,1293.78,482.556,472.413,1206.99,1927.57,2033.93,1927.95,1206.71,482.802,1293.99,1870.11,2317.24,1952.14,483.751,1177.48,1981.21,2384.01,462.095,1157.85,1980.37,462.108,1177.4,483.673],[473.606,1167.22,1970.19,2300.98,1741.58,1312.06,484.806,473.643,1217.05,1940.87,1890.22,1941.71,1216.89,485.024,1312.05,1742.7,2302.99,1970.6,490.473,1108.85,1922.87,2394.02,451.714,1083.42,1921.54,451.487,1108.15,490.436],[464.815,1059.12,1792.64,2351.4,2762.64,1231.88,478.469,464.588,1116.32,1778.64,2901.27,1779.67,1116.48,478.741,1231.82,2764.96,2352.86,1792.62,456.793,1632.73,2367.75,2336.49,512.867,1785.98,2366.3,512.363,1630.64,456.792],[465.81,1063.51,1804.27,2335.43,2554.4,1244.04,480.159,465.585,1123.37,1786.33,2670,1786.96,1123.47,480.444,1244.13,2556.2,2336.22,1804.14,461.682,1534.73,2288.77,2339.83,503.671,1628.62,2287.99,503.35,1533.18,461.667],[466.523,1066.67,1812.7,2324.35,2423.63,1252.88,481.372,466.3,1128.47,1791.89,2525.75,1792.35,1128.52,481.668,1253.04,2425,2324.85,1812.5,465.21,1471.51,2236.23,2342.39,497.394,1533.46,2235.73,497.158,1470.37,465.19],[467.667,1071.76,1826.41,2307.48,2239.78,1267.28,483.32,467.446,1136.71,1801.01,2324.36,1801.3,1136.69,483.634,1267.51,2240.53,2307.74,1826.11,470.913,1380.29,2158.74,2346.97,487.676,1404.78,2158.45,487.569,1379.79,470.883],[469.131,1078.33,1844.35,2287.79,2041.08,1286.12,485.822,468.911,1147.38,1813.19,2108.69,1813.44,1147.32,486.149,1286.39,2041.35,2288.06,1843.98,478.298,1278.54,2070.75,2353.94,475.65,1272.83,2070.43,475.674,1278.57,478.246],[470.665,1085.27,1863.69,2269.86,1866.48,1306.43,488.455,470.441,1158.69,1826.75,1921.09,1827.19,1158.67,488.777,1306.64,1866.77,2270.5,1863.38,486.119,1186.39,1990.96,2362.99,463.354,1163.77,1990.31,463.374,1186.41,486.059],[471.971,1091.24,1880.67,2257.15,1738.49,1324.29,490.708,471.739,1168.42,1839.14,1784.84,1840.01,1168.53,491.003,1324.28,1739.28,2258.43,1880.54,492.826,1117.25,1932.3,2372.49,453.004,1088.65,1931.15,452.781,1116.64,492.808],[478.582,1634.05,2259.34,2532.45,2714.63,1167.55,452.171,478.869,1449.24,2472.33,4064.37,2473.59,1448.71,452.288,1166.87,2715.53,2532.51,2258.15,448.595,1565.9,2162.4,2258.46,509.341,1674.73,2161.17,508.846,1563.99,448.588],[479.364,1644.88,2279.47,2508.83,2506.92,1179.92,453.871,479.655,1458.33,2483.29,3740.81,2484,1457.72,454,1179.38,2507.32,2508.06,2278.11,453.254,1470.05,2100.13,2267.97,500.102,1539.52,2099.5,499.786,1468.63,453.233],[479.924,1652.72,2294.14,2492.44,2376.59,1188.93,455.093,480.219,1464.91,2491.21,3538.76,2491.68,1464.24,455.234,1188.45,2376.59,2491.33,2292.67,456.619,1408.28,2058.35,2274.98,493.797,1456.6,2057.96,493.564,1407.23,456.593],[480.823,1665.44,2318.14,2467.4,2193.56,1203.63,457.059,481.123,1475.56,2504.19,3256.36,2504.44,1474.8,457.217,1203.2,2192.95,2466.03,2316.51,462.064,1319.27,1996.21,2286.69,484.042,1343.07,1996,483.933,1318.8,462.027],[481.975,1681.99,2349.81,2437.92,1995.99,1222.89,459.589,482.28,1489.37,2521.51,2953.55,2521.7,1488.54,459.762,1222.5,1994.94,2436.61,2348.09,469.125,1220.14,1924.92,2302.81,471.978,1224.96,1924.67,471.997,1220.16,469.068],[483.183,1699.67,2384.3,2410.63,1822.61,1243.69,462.257,483.488,1504.04,2540.78,2689.83,2541.22,1503.24,462.426,1243.24,1821.69,2409.78,2382.65,476.619,1130.53,1859.65,2321.48,459.654,1125.99,1859.1,459.669,1130.54,476.556],[484.212,1715.02,2414.89,2390.71,1695.67,1261.99,464.545,484.513,1516.69,2558.38,2498.17,2559.39,1516.02,464.687,1261.32,1695.39,2390.59,2413.47,483.062,1063.4,1811.35,2339.22,449.288,1057.12,1810.34,449.07,1062.86,483.041],[477.154,1515.33,2164.83,2481.17,2709.12,1176.04,456.179,477.339,1387.93,2322.79,3803.39,2324.42,1387.9,456.329,1175.52,2710.49,2481.89,2164.34,450.502,1575.88,2176.19,2251.06,510.343,1687.6,2174.87,509.844,1573.9,450.483],[477.993,1524.84,2183.51,2459.51,2501.4,1188.19,457.881,478.183,1396.81,2332.87,3498.56,2333.95,1396.7,458.043,1187.82,2502.25,2459.43,2182.87,455.156,1479.56,2113.19,2260.08,501.156,1550.45,2112.48,500.838,1478.07,455.123],[478.596,1531.72,2197.13,2444.47,2371.07,1197.04,459.105,478.788,1403.24,2340.16,3308.33,2341.01,1403.08,459.278,1196.73,2371.51,2444.05,2196.39,458.517,1417.47,2070.93,2266.73,494.886,1466.42,2070.46,494.652,1416.36,458.479],[479.562,1542.88,2219.4,2421.49,2188.05,1211.48,461.074,479.76,1413.65,2352.1,3042.64,2352.73,1413.41,461.265,1211.23,2187.88,2420.8,2218.51,463.954,1327.97,2008.08,2277.86,485.183,1351.46,2007.79,485.072,1327.45,463.905],[480.801,1557.38,2248.76,2394.45,1990.52,1230.41,463.61,481.003,1427.17,2368.06,2757.99,2368.62,1426.86,463.815,1230.19,1989.89,2393.79,2247.8,471.005,1228.25,1935.98,2293.22,473.176,1231.96,1935.66,473.193,1228.23,470.936],[482.101,1572.85,2280.7,2369.45,1817.2,1250.84,466.285,482.302,1441.53,2385.84,2510.32,2386.64,1441.27,466.485,1250.56,1816.66,2369.24,2279.81,478.487,1138.07,1869.97,2311.08,460.901,1131.91,1869.35,460.914,1138.04,478.411],[483.209,1586.27,2308.99,2351.29,1690.33,1268.82,468.579,483.406,1453.94,2402.11,2330.45,2403.43,1453.8,468.753,1268.34,1690.38,2351.76,2308.34,484.918,1070.48,1821.11,2328.09,450.567,1062.33,1820.03,450.346,1069.9,484.884],[476.178,1441.18,2102.51,2446.07,2705.24,1182.13,459.059,476.318,1347.45,2226.83,3636.82,2228.51,1347.58,459.225,1181.73,2706.99,2447.33,2102.46,451.866,1583.06,2186.24,2246.06,511.059,1696.9,2184.83,510.558,1581.04,451.84],[477.059,1449.9,2120.26,2425.71,2497.5,1194.12,460.763,477.202,1356.17,2236.33,3344.05,2237.49,1356.23,460.941,1193.87,2498.73,2426.18,2120.07,456.517,1486.41,2122.71,2254.73,501.91,1558.35,2121.91,501.59,1484.88,456.476],[477.691,1456.21,2133.2,2411.57,2367.18,1202.86,461.988,477.838,1362.49,2243.21,3161.43,2244.13,1362.5,462.177,1202.67,2367.98,2411.7,2132.91,459.874,1424.1,2080.09,2261.13,495.666,1473.51,2079.54,495.429,1422.95,459.829],[478.706,1466.43,2154.36,2389.96,2184.17,1217.11,463.96,478.857,1372.73,2254.48,2906.48,2255.19,1372.66,464.166,1216.98,2184.35,2389.81,2153.93,465.307,1334.25,2016.72,2271.86,485.999,1357.51,2016.36,485.887,1333.69,465.251],[480.007,1479.72,2182.24,2364.55,1986.66,1235.78,466.499,480.162,1386.03,2269.55,2633.48,2270.19,1385.9,466.719,1235.7,1986.37,2364.41,2181.74,472.35,1234.11,1944.03,2286.7,474.033,1237,1943.64,474.049,1234.05,472.274],[481.373,1493.89,2212.54,2341.1,1813.38,1255.95,469.179,481.527,1400.17,2286.37,2396.08,2287.23,1400.08,469.394,1255.81,1813.15,2341.37,2212.13,479.823,1143.51,1877.48,2303.98,461.794,1136.17,1876.79,461.806,1143.45,479.741],[482.538,1506.17,2239.37,2324.12,1686.56,1273.71,471.478,482.686,1412.38,2301.77,2223.76,2303.14,1412.43,471.666,1273.36,1686.89,2325.05,2239.18,486.247,1075.6,1828.21,2320.49,451.484,1066.08,1827.07,451.261,1074.99,486.206],[474.653,1337.54,2010.87,2392.56,2699.21,1191.94,463.7,474.772,1287.84,2089.55,3399.82,2091.09,1287.98,463.877,1191.7,2701.51,2394.55,2011.34,454.047,1594.63,2202.52,2238.41,512.2,1711.93,2200.97,511.696,1592.53,454.013],[475.6,1345.22,2027.29,2374.13,2491.46,1203.68,465.406,475.721,1296.32,2098.22,3124.35,2099.26,1296.39,465.595,1203.59,2493.22,2375.35,2027.63,458.691,1497.45,2138.12,2246.54,503.113,1571.09,2137.2,502.79,1495.86,458.644],[476.279,1350.77,2039.26,2361.32,2361.13,1212.23,466.633,476.404,1302.46,2104.5,2952.64,2105.32,1302.48,466.833,1212.21,2362.46,2362.2,2039.51,462.045,1434.77,2094.93,2252.55,496.909,1484.95,2094.26,496.67,1433.56,461.993],[477.37,1359.75,2058.82,2341.75,2178.12,1226.16,468.608,477.499,1312.42,2114.8,2713.07,2115.41,1312.36,468.824,1226.21,2178.82,2342.35,2058.95,467.469,1344.36,2030.72,2262.65,487.302,1367.26,2030.25,487.189,1343.75,467.407],[478.77,1371.43,2084.58,2318.76,1980.64,1244.44,471.152,478.903,1325.36,2128.59,2456.75,2129.14,1325.25,471.382,1244.53,1980.85,2319.35,2084.64,474.502,1243.54,1957.07,2276.67,475.403,1245.13,1956.58,475.418,1243.44,474.419],[480.241,1383.87,2112.55,2297.61,1807.42,1264.17,473.839,480.372,1339.13,2144,2234.02,2144.77,1339.06,474.063,1264.2,1807.65,2298.57,2112.69,481.962,1152.29,1889.64,2293.07,463.221,1143.04,1888.86,463.232,1152.19,481.872],[481.497,1394.64,2137.28,2282.39,1680.67,1281.56,476.146,481.622,1351.04,2158.16,2072.47,2159.41,1351.1,476.342,1281.38,1681.4,2283.97,2137.64,488.373,1083.86,1839.71,2308.79,452.951,1072.12,1838.48,452.725,1083.2,488.324],[472.763,1226.59,1906.44,2328.69,2691.9,1204.6,469.678,472.883,1219.78,1938.61,3141.12,1939.84,1219.76,469.859,1204.48,2694.59,2331.18,1907.18,456.824,1609.46,2223.48,2229.04,513.647,1731.29,2221.83,513.14,1607.31,456.788],[473.792,1233.21,1921.41,2312.48,2484.11,1215.99,471.386,473.915,1227.94,1946.35,2884.75,1947.12,1227.86,471.579,1216.03,2486.25,2314.22,1922.03,461.462,1511.61,2157.97,2236.52,504.638,1587.5,2156.95,504.313,1509.98,461.413],[474.53,1237.99,1932.31,2301.21,2353.77,1224.29,472.615,474.657,1233.86,1951.96,2725.06,1952.52,1233.72,472.818,1224.4,2355.48,2302.62,1932.84,464.81,1448.47,2114.05,2242.05,498.487,1499.65,2113.28,498.246,1447.23,464.756],[475.718,1245.74,1950.11,2283.99,2170.76,1237.83,474.594,475.848,1243.45,1961.18,2502.41,1961.55,1243.24,474.813,1238.01,2171.85,2285.12,1950.53,470.224,1357.34,2048.75,2251.39,488.957,1379.79,2048.19,488.843,1356.71,470.161],[477.243,1255.79,1973.54,2263.79,1973.3,1255.57,477.145,477.376,1255.93,1973.54,2264.4,1973.86,1255.67,477.376,1255.79,1973.9,2264.9,1973.9,477.243,1255.67,1973.86,2264.4,477.145,1255.57,1973.3,477.159,1255.55,477.159],[478.847,1266.49,1998.95,2245.3,1800.14,1274.74,479.84,478.978,1269.23,1987.39,2057.78,1987.93,1269.01,480.065,1274.91,1800.73,2246.75,1999.38,484.687,1163.58,1905.3,2279.72,465.038,1151.85,1904.45,465.048,1163.46,484.596],[480.217,1275.75,2021.38,2232.11,1673.46,1291.64,482.155,480.341,1280.73,2000.15,1908.01,2001.14,1280.64,482.353,1291.6,1674.5,2234.15,2022.01,491.084,1094.49,1854.53,2294.48,454.819,1079.86,1853.23,454.59,1093.8,491.033],[470.864,1130.49,1810.28,2267.03,2684.78,1217.94,475.968,470.897,1156.75,1804.39,2912.93,1805.4,1156.69,476.171,1217.85,2687.34,2269.29,1810.82,459.712,1624.97,2245.41,2219.61,515.141,1751.65,2243.81,514.633,1622.85,459.685],[471.976,1136.25,1823.94,2252.87,2476.94,1228.97,477.677,472.012,1164.59,1811.31,2673.6,1811.89,1164.46,477.893,1229.05,2478.98,2254.42,1824.37,464.342,1526.43,2178.74,2226.43,506.214,1604.72,2177.78,505.89,1524.83,464.303],[472.776,1140.41,1833.89,2243.01,2346.56,1237.01,478.908,472.814,1170.27,1816.32,2524.62,1816.71,1170.09,479.134,1237.15,2348.2,2244.27,1834.24,467.685,1462.81,2134.04,2231.5,500.118,1515.09,2133.34,499.88,1461.61,467.641],[474.062,1147.15,1850.14,2227.97,2163.52,1250.1,480.89,474.104,1179.5,1824.56,2317.02,1824.77,1179.24,481.133,1250.32,2164.58,2228.96,1850.37,473.09,1370.95,2067.61,2240.07,490.671,1392.93,2067.12,490.558,1370.35,473.037],[475.715,1155.89,1871.5,2210.38,1966.07,1267.28,483.446,475.76,1191.5,1835.64,2095.26,1835.81,1191.19,483.702,1267.54,1966.65,2211.35,1871.67,480.095,1268.39,1991.44,2252.1,478.949,1266.5,1990.94,478.967,1268.31,480.021],[477.456,1165.19,1894.65,2194.38,1792.95,1285.84,486.149,477.498,1204.3,1848.09,1902.9,1848.47,1204.03,486.399,1286.05,1793.52,2195.67,1894.88,487.523,1175.43,1921.71,2266.34,466.922,1161.07,1920.91,466.935,1175.35,487.441],[478.944,1173.22,1915.05,2183.09,1666.33,1302.23,488.473,478.978,1215.38,1859.59,1763.57,1860.4,1215.23,488.695,1302.23,1667.32,2184.96,1915.47,493.904,1105.64,1870.05,2280.15,456.759,1087.96,1868.79,456.53,1104.98,493.862],[469.309,1061.37,1737.56,2218.51,2679.2,1229.34,481.325,469.08,1108.51,1705.34,2745.83,1706.4,1108.69,481.6,1229.24,2681.18,2219.92,1737.6,462.153,1638.13,2263.99,2211.88,516.396,1769.05,2262.65,515.891,1636.13,462.143],[470.491,1066.54,1750.27,2205.9,2471.28,1240.06,483.036,470.263,1116.07,1711.65,2519.08,1712.28,1116.18,483.323,1240.12,2472.8,2206.66,1750.2,466.778,1539.02,2196.34,2218.18,507.539,1619.42,2195.63,507.219,1537.54,466.756],[471.341,1070.28,1759.53,2197.12,2340.87,1247.86,484.267,471.116,1121.56,1716.22,2378,1716.67,1121.62,484.566,1248,2342.02,2197.6,1759.38,470.115,1475,2151,2222.86,501.491,1528.25,2150.53,501.256,1473.91,470.09],[472.709,1076.34,1774.63,2183.74,2157.79,1260.58,486.251,472.487,1130.47,1723.74,2181.5,1724.02,1130.46,486.567,1260.79,2158.41,2183.98,1774.37,475.513,1382.52,2083.62,2230.82,492.113,1404.12,2083.34,492.006,1382.04,475.478],[474.469,1084.18,1794.48,2168.13,1960.32,1277.26,488.811,474.248,1142.07,1733.87,1971.71,1734.11,1142.02,489.142,1277.51,1960.52,2168.37,1794.16,482.506,1279.21,2006.36,2242.05,480.47,1275.8,2006.07,480.493,1279.24,482.451],[476.324,1092.53,1815.97,2154.01,1787.21,1295.31,491.52,476.098,1154.45,1745.28,1789.83,1745.72,1154.44,491.846,1295.49,1787.42,2154.6,1815.7,489.921,1185.51,1935.63,2255.43,468.512,1168.91,1935.03,468.531,1185.54,489.858],[477.911,1099.73,1834.89,2144.18,1660.63,1311.26,493.85,477.676,1165.18,1755.85,1658.16,1756.69,1165.28,494.15,1311.22,1661.25,2145.35,1834.8,496.29,1115.14,1883.23,2268.47,458.397,1094.84,1882.16,458.172,1114.58,496.266],[480.651,1588.57,2117.79,2349.69,2651.63,1182.44,458.414,480.957,1449.25,2416.79,3935.33,2417.98,1448.66,458.535,1181.68,2651.96,2349.53,2116.63,454.298,1564.12,2035.11,2088.06,511.759,1635.41,2034.07,511.271,1562.38,454.289],[481.531,1600.61,2139.01,2333.37,2443.59,1193.42,460.136,481.841,1458.95,2426.37,3613.28,2426.99,1458.27,460.27,1192.82,2443.52,2332.47,2137.69,458.678,1467.37,1984.89,2100.37,502.777,1511.04,1984.39,502.469,1466.09,458.655],[482.164,1609.37,2154.53,2321.99,2313.19,1201.43,461.377,482.478,1465.98,2433.3,3412.48,2433.69,1465.25,461.523,1200.88,2312.79,2320.78,2153.1,461.841,1404.98,1950.92,2109.4,496.646,1434.05,1950.63,496.42,1404.05,461.813],[483.184,1623.62,2180.01,2304.56,2130.26,1214.5,463.381,483.503,1477.42,2444.68,3132.27,2444.85,1476.6,463.544,1214.01,2129.39,2303.12,2178.43,466.96,1315.02,1899.97,2124.39,487.149,1327.69,1899.82,487.043,1314.61,466.923],[484.495,1642.28,2213.77,2284.06,1933.13,1231.67,465.971,484.819,1492.33,2459.96,2832.43,2460.08,1491.44,466.148,1231.21,1931.92,2282.66,2212.1,473.604,1214.73,1840.87,2144.69,475.377,1215.85,1840.69,475.396,1214.78,473.548],[485.876,1662.32,2250.66,2265.25,1760.49,1250.27,468.716,486.201,1508.27,2477.11,2571.92,2477.48,1507.39,468.891,1249.74,1759.41,2264.26,2249.06,480.666,1123.99,1786.2,2167.66,463.309,1121.19,1785.75,463.326,1124.05,480.604],[487.057,1679.8,2283.46,2251.82,1634.38,1266.7,471.081,487.379,1522.09,2492.92,2383.01,2493.82,1521.33,471.232,1265.96,1633.82,2251.45,2282.06,486.748,1055.97,1745.42,2188.93,453.119,1054.79,1744.55,452.905,1055.53,486.727],[479.572,1483.42,2042.44,2309.45,2643.58,1188.52,461.964,479.774,1386.91,2264.36,3670.65,2265.89,1386.82,462.118,1187.94,2644.44,2309.97,2041.94,456.175,1574.89,2052.32,2088.67,512.922,1650.8,2051.17,512.43,1573.06,456.152],[480.525,1494.1,2062.24,2294.21,2435.64,1199.27,463.689,480.73,1396.4,2273.05,3367.93,2274.02,1396.23,463.856,1198.85,2436.07,2293.99,2061.59,460.55,1477.64,2001.13,2100.42,504.007,1524.18,2000.52,503.696,1476.29,460.513],[481.21,1501.87,2076.72,2283.57,2305.31,1207.11,464.934,481.419,1403.29,2279.34,3179.33,2280.07,1403.06,465.111,1206.75,2305.4,2283.05,2075.98,463.709,1414.91,1966.5,2109.05,497.922,1445.87,1966.11,497.692,1413.9,463.668],[482.314,1514.5,2100.48,2267.29,2122.49,1219.9,466.942,482.528,1414.49,2289.67,2916.36,2290.19,1414.18,467.137,1219.6,2122.1,2266.52,2099.6,468.82,1324.41,1914.58,2123.39,488.492,1337.81,1914.34,488.384,1323.94,468.77],[483.735,1531.03,2131.95,2248.16,1925.5,1236.7,469.54,483.953,1429.11,2303.57,2635.24,2304.03,1428.74,469.748,1236.43,1924.75,2247.42,2130.99,475.454,1223.47,1854.38,2142.84,476.796,1224.31,1854.11,476.813,1223.47,475.385],[485.233,1548.76,2166.31,2230.64,1753.03,1254.9,472.295,485.451,1444.74,2319.2,2391.24,2319.9,1444.4,472.5,1254.57,1752.36,2230.29,2165.42,482.503,1132.1,1798.69,2164.9,464.795,1128.35,1798.15,464.809,1132.1,482.428],[486.515,1564.22,2196.82,2218.19,1627.06,1271,474.669,486.73,1458.32,2333.66,2214.45,2334.85,1458.1,474.85,1270.46,1626.87,2218.44,2196.15,488.574,1063.57,1757.14,2185.38,454.651,1061.08,1756.18,454.433,1063.08,488.538],[478.858,1416.8,1991.94,2281.56,2637.84,1192.88,464.519,479.01,1345.63,2166.48,3501.74,2168.07,1345.71,464.688,1192.43,2639.13,2282.61,1991.86,457.526,1582.7,2064.91,2089.25,513.759,1662.02,2063.66,513.263,1580.81,457.495],[479.862,1426.66,2010.8,2267.04,2429.96,1203.45,466.246,480.018,1354.96,2174.59,3211.47,2175.63,1354.96,466.428,1203.17,2430.81,2267.36,2010.59,461.898,1485.1,2013,2100.6,504.893,1533.75,2012.3,504.579,1483.69,461.853],[480.585,1433.82,2024.61,2256.91,2299.68,1211.17,467.492,480.744,1361.74,2180.46,3030.73,2181.27,1361.69,467.685,1210.95,2300.19,2256.93,2024.3,465.053,1422.11,1977.89,2108.95,498.84,1454.48,1977.41,498.609,1421.06,465.005],[481.75,1445.48,2047.24,2241.4,2116.95,1223.75,469.504,481.913,1372.76,2190.11,2778.84,2190.71,1372.64,469.714,1223.6,2116.94,2241.17,2046.81,470.16,1331.23,1925.26,2122.82,489.46,1345.17,1924.94,489.35,1330.72,470.102],[483.25,1460.72,2077.21,2223.2,1920.07,1240.29,472.107,483.418,1387.16,2203.11,2509.74,2203.66,1386.98,472.33,1240.17,1919.68,2222.97,2076.71,476.786,1229.83,1864.25,2141.68,477.819,1230.46,1863.9,477.835,1229.78,476.709],[484.833,1477.07,2109.92,2206.55,1747.71,1258.21,474.869,485,1402.56,2217.76,2276.32,2218.52,1402.42,475.087,1258.02,1747.38,2206.7,2109.49,483.827,1138,1807.82,2163.1,465.867,1133.54,1807.2,465.88,1137.96,483.743],[486.188,1491.31,2138.95,2194.77,1621.84,1274.06,477.249,486.351,1415.95,2231.33,2107.3,2232.57,1415.93,477.444,1273.66,1621.96,2195.49,2138.73,489.889,1069.11,1765.71,2183.02,455.758,1065.65,1764.68,455.537,1068.57,489.845],[477.765,1322.45,1916.49,2238.52,2628.77,1199.89,468.64,477.89,1284.68,2026.39,3261.45,2027.87,1284.8,468.82,1199.63,2630.69,2240.32,1916.93,459.7,1595.36,2085.44,2090.32,515.103,1680.32,2084.05,514.603,1593.38,459.66],[478.853,1331.2,1934.01,2225.09,2421.01,1210.18,470.371,478.981,1293.74,2033.66,2989.08,2034.62,1293.79,470.563,1210.09,2422.45,2226.17,1934.32,464.066,1497.18,2032.35,2101.05,506.317,1549.33,2031.52,506,1495.7,464.012],[479.636,1337.56,1946.81,2215.71,2290.8,1217.69,471.619,479.767,1300.34,2038.92,2819.61,2039.66,1300.34,471.822,1217.66,2291.89,2216.49,1947.04,467.217,1433.8,1996.46,2108.95,500.318,1468.49,1995.85,500.084,1432.68,467.16],[480.899,1347.9,1967.82,2201.37,2108.19,1229.95,473.636,481.035,1311.07,2047.58,2583.6,2048.13,1310.99,473.855,1229.99,2108.76,2201.89,1967.93,472.316,1342.3,1942.67,2122.1,491.017,1357.14,1942.23,490.905,1341.72,472.25],[482.528,1361.41,1995.61,2184.55,1911.48,1246.05,476.247,482.667,1325.1,2059.27,2331.7,2059.77,1324.97,476.479,1246.12,1911.64,2185.06,1995.66,478.931,1240.15,1880.34,2140.01,479.467,1240.45,1879.88,479.482,1240.05,478.846],[484.248,1375.89,2025.92,2169.22,1739.3,1263.5,479.018,484.385,1340.12,2072.49,2113.39,2073.2,1340.03,479.245,1263.51,1739.47,2170.07,2026.04,485.958,1147.58,1822.69,2160.41,467.596,1141.98,1821.97,467.607,1147.49,485.866],[485.722,1388.49,2052.81,2158.43,1613.6,1278.95,481.409,485.854,1353.19,2084.79,1955.44,2085.94,1353.22,481.611,1278.76,1614.16,2159.83,2053.13,492.008,1078.1,1779.67,2179.45,457.544,1073.06,1778.53,457.319,1077.5,491.954],[476.451,1219.79,1828.77,2186.34,2617.48,1208.93,473.96,476.569,1214.84,1872.28,2999.26,1873.5,1214.83,474.144,1208.81,2619.86,2188.66,1829.5,462.493,1611.76,2112.2,2091.81,516.825,1704.23,2110.69,516.32,1609.72,462.448],[477.645,1227.41,1844.77,2174.18,2409.84,1218.86,475.694,477.767,1223.57,1878.61,2746.66,1879.35,1223.49,475.89,1218.91,2411.74,2175.8,1845.38,466.852,1512.86,2057.57,2101.77,508.142,1569.66,2056.64,507.822,1511.31,466.795],[478.506,1232.94,1856.46,2165.68,2279.73,1226.1,476.945,478.631,1229.92,1883.2,2589.62,1883.73,1229.8,477.151,1226.22,2281.27,2167.01,1857,469.998,1448.96,2020.66,2109.11,502.213,1486.75,2019.95,501.977,1447.79,469.938],[479.895,1241.93,1875.64,2152.69,2097.27,1237.91,478.967,480.024,1240.27,1890.76,2371.08,1891.11,1240.07,479.189,1238.11,2098.29,2153.77,1876.06,475.088,1356.67,1965.36,2121.34,493.018,1372.73,1964.83,492.904,1356.06,475.018],[481.689,1253.67,1900.99,2137.49,1900.76,1253.44,481.587,481.821,1253.8,1900.99,2138.07,1901.31,1253.55,481.821,1253.67,1901.35,2138.54,1901.35,481.689,1253.55,1901.31,2138.07,481.587,1253.44,1900.76,481.601,1253.43,481.601],[483.585,1266.26,1928.62,2123.7,1728.81,1270.28,484.37,483.715,1268.32,1912.62,1936.34,1913.14,1268.11,484.598,1270.46,1729.37,2125.06,1929.05,488.699,1160.04,1842.07,2157.21,469.822,1152.95,1841.27,469.832,1159.92,488.604],[485.213,1277.2,1953.1,2114.08,1603.3,1285.21,486.772,485.337,1280.96,1923.48,1790.51,1924.42,1280.87,486.975,1285.19,1604.21,2115.97,1953.73,494.733,1089.8,1797.85,2175.14,459.845,1082.69,1796.64,459.616,1089.17,494.675],[475.174,1129.47,1746.3,2135.09,2606.1,1218.45,479.569,475.202,1149.95,1735.21,2768.1,1736.25,1149.91,479.776,1218.36,2608.38,2137.24,1746.86,465.424,1629.11,2140.66,2093.41,518.625,1729.81,2139.2,518.118,1627.09,465.386],[476.48,1136.14,1760.92,2124.12,2398.58,1227.99,481.306,476.511,1158.32,1740.7,2533.13,1741.29,1158.22,481.525,1228.07,2400.4,2125.6,1761.37,469.777,1529.46,2084.39,2102.58,510.053,1591.37,2083.51,509.732,1527.94,469.728],[477.423,1140.99,1771.61,2116.45,2268.55,1234.94,482.559,477.456,1164.42,1744.68,2387.16,1745.07,1164.27,482.789,1235.1,2270.03,2117.66,1771.98,472.918,1465.03,2046.39,2109.34,504.199,1506.24,2045.73,503.963,1463.89,472.866],[478.944,1148.88,1789.13,2104.74,2086.24,1246.29,484.586,478.981,1174.36,1751.25,2184.18,1751.47,1174.13,484.832,1246.52,2087.22,2105.7,1789.39,477.998,1371.91,1989.48,2120.65,495.115,1389.34,1989,495.004,1371.34,477.938],[480.911,1159.17,1812.28,2091.07,1889.92,1261.2,487.213,480.95,1187.38,1760.17,1967.93,1760.37,1187.1,487.471,1261.47,1890.51,2092.01,1812.48,484.586,1267.78,1923.59,2136.18,483.813,1267.27,1923.1,483.83,1267.7,484.507],[482.993,1170.19,1837.49,2078.73,1718.18,1277.4,490.007,483.03,1201.36,1770.36,1780.88,1770.75,1201.11,490.26,1277.61,1718.73,2079.97,1837.75,491.58,1173.27,1862.67,2154.04,472.164,1164.61,1861.92,472.176,1173.2,491.492],[484.783,1179.77,1859.8,2070.2,1592.86,1291.77,492.421,484.813,1213.54,1779.93,1645.77,1780.72,1213.41,492.648,1291.78,1593.74,2071.96,1860.25,497.597,1102.24,1817.19,2170.85,462.269,1092.92,1816.01,462.04,1101.63,497.547],[474.163,1063.68,1682.83,2094.13,2596.81,1226.59,484.358,473.931,1100.16,1634.07,2598.88,1635.13,1100.34,484.633,1226.45,2598.46,2095.48,1682.91,467.922,1644.01,2165.19,2094.82,520.155,1752.03,2163.98,519.65,1642.11,467.903],[475.563,1069.71,1696.42,2084.08,2389.37,1235.78,486.096,475.333,1108.23,1638.93,2376.95,1639.56,1108.35,486.385,1235.82,2390.62,2084.8,1696.4,472.27,1543.72,2107.51,2103.33,511.678,1610.21,2106.87,511.361,1542.32,472.24],[476.574,1074.09,1706.36,2077.05,2259.42,1242.48,487.351,476.347,1114.12,1642.45,2239.15,1642.9,1114.19,487.651,1242.6,2260.35,2077.51,1706.26,475.407,1478.85,2068.56,2109.62,505.89,1523.12,2068.15,505.658,1477.82,475.374],[478.209,1081.21,1722.64,2066.32,2077.21,1253.42,489.381,477.983,1123.71,1648.29,2047.62,1648.57,1123.71,489.698,1253.61,2077.7,2066.56,1722.44,480.481,1385.02,2010.26,2120.17,496.904,1403.71,2010.02,496.797,1384.57,480.44],[480.323,1090.5,1744.16,2053.81,1881.04,1267.81,492.013,480.099,1136.28,1656.24,1843.72,1656.49,1136.24,492.345,1268.03,1881.18,2054.05,1743.89,487.058,1280.04,1942.79,2134.7,485.713,1279.22,1942.52,485.736,1280.08,486.998],[482.565,1100.45,1767.57,2042.58,1709.46,1283.44,494.814,482.336,1149.79,1665.36,1667.47,1665.8,1149.78,495.142,1283.59,1709.6,2043.13,1767.36,494.038,1184.68,1880.41,2151.5,474.166,1174.68,1879.86,474.184,1184.72,493.97],[484.493,1109.1,1788.28,2034.9,1584.29,1297.33,497.236,484.256,1161.58,1673.97,1540.22,1674.78,1161.69,497.54,1297.27,1584.76,2035.97,1788.24,500.042,1112.96,1833.84,2167.38,464.344,1101.76,1832.86,464.118,1112.46,500.011],[482.387,1552.32,2012.64,2216.65,2601.27,1195.05,463.759,482.711,1449.26,2372.42,3834.08,2373.54,1448.6,463.884,1194.21,2601.11,2216.3,2011.47,459.194,1562.53,1939.18,1964.04,513.798,1603.2,1938.3,513.318,1560.94,459.184],[483.355,1565.24,2034.33,2204.83,2393.02,1204.83,465.509,483.683,1459.46,2380.82,3513.38,2381.36,1458.72,465.648,1204.16,2392.54,2203.79,2033.01,463.337,1465.02,1897.22,1977.85,505.042,1487.43,1896.83,504.742,1463.87,463.312],[484.053,1574.67,2050.25,2196.55,2262.58,1211.98,466.775,484.386,1466.9,2386.9,3313.65,2387.2,1466.1,466.925,1211.37,2261.85,2195.24,2048.83,466.328,1402.1,1868.66,1987.98,499.065,1415.19,1868.45,498.845,1401.27,466.299],[485.18,1590.09,2076.46,2183.88,2079.74,1223.65,468.822,485.518,1479.02,2396.9,3035.26,2397,1478.12,468.989,1223.1,2078.65,2182.36,2074.91,471.169,1311.31,1825.54,2004.78,489.8,1314.68,1825.45,489.698,1310.97,471.132],[486.635,1610.35,2111.34,2169.04,1882.95,1239.01,471.48,486.979,1494.88,2410.41,2737.82,2410.48,1493.92,471.661,1238.48,1881.61,2167.56,2109.69,477.456,1210.03,1775.13,2027.44,478.295,1208.05,1775,478.315,1210.11,477.401],[488.174,1632.25,2149.59,2155.63,1710.89,1255.7,474.309,488.52,1511.93,2425.7,2479.83,2426.02,1510.98,474.488,1255.1,1709.66,2154.51,2148,484.146,1118.3,1728.1,2052.88,466.466,1117.02,1727.73,466.485,1118.4,484.085],[489.496,1651.44,2183.71,2146.34,1585.41,1270.52,476.755,489.839,1526.79,2439.95,2293.06,2440.76,1525.94,476.914,1269.71,1584.62,2145.77,2182.3,489.918,1049.5,1692.82,2076.24,456.446,1052.73,1692.07,456.236,1049.15,489.895],[481.613,1457.43,1949.92,2183.13,2591.1,1199.12,466.938,481.829,1386.04,2217.76,3566.81,2219.19,1385.89,467.095,1198.48,2591.54,2183.47,1949.4,461.066,1573.97,1958.26,1969.17,515.105,1620.43,1957.25,514.618,1572.27,461.04],[482.666,1469,1970.26,2171.88,2383.04,1208.66,468.693,482.886,1396.03,2225.27,3265.94,2226.14,1395.81,468.862,1208.19,2383.12,2171.54,1969.6,465.203,1475.93,1915.23,1982.42,506.429,1502.22,1914.72,506.125,1474.69,465.163],[483.426,1477.45,1985.19,2164,2252.73,1215.62,469.961,483.65,1403.32,2230.69,3078.73,2231.34,1403.03,470.142,1215.22,2252.54,2163.39,1984.44,468.189,1412.63,1885.95,1992.16,500.508,1428.55,1885.62,500.284,1411.72,468.146],[484.654,1491.24,2009.76,2151.94,2070.09,1226.99,472.014,484.883,1415.2,2239.64,2817.99,2240.08,1414.83,472.212,1226.65,2069.52,2151.11,2008.89,473.022,1321.27,1841.75,2008.3,491.326,1326.16,1841.56,491.221,1320.86,472.97],[486.241,1509.38,2042.44,2137.83,1873.55,1241.97,474.681,486.475,1430.77,2251.76,2539.73,2252.15,1430.35,474.891,1241.65,1872.69,2137.03,2041.49,479.297,1219.28,1790.1,2030.11,479.915,1217.69,1789.87,479.933,1219.3,479.228],[487.921,1528.95,2078.26,2125.1,1701.74,1258.24,477.521,488.156,1447.52,2265.52,2298.63,2266.14,1447.12,477.729,1257.85,1700.96,2124.63,2077.38,485.973,1126.87,1741.93,2054.65,468.171,1125.2,1741.45,468.187,1126.91,485.897],[489.364,1546.1,2110.19,2116.31,1576.47,1272.7,479.979,489.596,1462.14,2278.39,2124.25,2279.47,1461.86,480.166,1272.11,1576.08,2116.38,2109.49,491.731,1057.52,1705.77,2077.21,458.211,1059.93,1704.92,457.997,1057.1,491.693],[481.129,1396.65,1907.37,2159.68,2583.78,1202.01,469.226,481.292,1344.06,2118.37,3396.19,2119.86,1344.1,469.397,1201.53,2584.71,2160.56,1907.27,462.421,1582.31,1972.29,1972.98,516.05,1633.08,1971.18,515.56,1580.55,462.385],[482.244,1407.4,1926.82,2148.81,2375.86,1211.37,470.982,482.411,1353.9,2125.29,3108.11,2126.24,1353.86,471.167,1211.06,2376.41,2149.02,1926.59,466.554,1483.89,1928.47,1985.83,507.434,1513.08,1927.86,507.127,1482.58,466.505],[483.049,1415.24,1941.09,2141.21,2245.65,1218.2,472.253,483.22,1361.07,2130.29,2928.96,2131.02,1360.98,472.448,1217.95,2245.91,2141.14,1940.77,469.537,1420.33,1898.65,1995.28,501.554,1438.35,1898.23,501.327,1419.36,469.484],[484.35,1428.05,1964.57,2129.56,2063.16,1229.36,474.31,484.526,1372.77,2138.55,2679.6,2139.08,1372.6,474.522,1229.17,2063.01,2129.27,1964.14,474.364,1328.55,1853.67,2010.96,492.432,1334.58,1853.38,492.325,1328.08,474.303],[486.034,1444.89,1995.8,2115.94,1866.8,1244.04,476.982,486.213,1388.12,2149.76,2413.65,2150.24,1387.89,477.207,1243.89,1866.34,2115.67,1995.3,480.631,1226.05,1801.1,2032.16,481.091,1224.74,1800.79,481.108,1226.02,480.552],[487.817,1463.05,2030.02,2103.66,1695.17,1260.01,479.83,487.997,1404.64,2162.52,2183.38,2163.22,1404.44,480.052,1259.79,1694.75,2103.71,2029.58,487.297,1133.14,1752.08,2056.05,469.411,1131.18,1751.52,469.425,1133.13,487.211],[489.35,1478.95,2060.5,2095.22,1570.05,1274.21,482.296,489.526,1419.06,2174.49,2016.93,2175.64,1418.99,482.496,1273.79,1569.99,2095.79,2060.26,493.045,1063.39,1715.28,2078.04,459.496,1065.2,1714.35,459.278,1062.93,492.998],[480.426,1309.69,1843.05,2123.14,2572.12,1206.65,472.916,480.554,1281.94,1976,3153.41,1977.42,1282.04,473.099,1206.37,2573.74,2124.79,1843.47,464.613,1595.92,1995.33,1979.23,517.579,1653.89,1994.06,517.084,1594.05,464.565],[481.642,1319.32,1861.18,2112.86,2364.42,1215.71,474.676,481.774,1291.5,1982.07,2883.73,1982.97,1291.54,474.871,1215.61,2365.63,2113.84,1861.48,468.74,1496.88,1950.2,1991.44,509.061,1530.9,1949.45,508.75,1495.49,468.679],[482.521,1326.34,1874.48,2105.66,2234.35,1222.32,475.95,482.656,1298.48,1986.46,2716.16,1987.15,1298.46,476.155,1222.29,2235.26,2106.36,1874.7,471.718,1432.89,1919.51,2000.44,503.247,1454.43,1918.95,503.017,1431.84,471.654],[483.942,1337.8,1896.37,2094.63,2052.1,1233.12,478.013,484.081,1309.87,1993.72,2483.09,1994.22,1309.78,478.233,1233.16,2052.57,2095.11,1896.48,476.536,1340.44,1873.23,2015.37,494.226,1348.37,1872.81,494.116,1339.9,476.464],[485.782,1352.86,1925.45,2081.75,1856.03,1247.34,480.693,485.925,1324.84,2003.6,2234.76,2004.06,1324.69,480.927,1247.41,1856.15,2082.22,1925.5,482.79,1237.12,1819.16,2035.6,483,1236.3,1818.72,483.015,1237.03,482.701],[487.735,1369.09,1957.3,2070.16,1684.69,1262.82,483.553,487.877,1340.96,2014.92,2019.97,2015.58,1340.85,483.782,1262.82,1684.81,2070.93,1957.42,489.441,1143.4,1768.74,2058.45,471.424,1140.97,1768.07,471.436,1143.33,489.344],[489.415,1383.3,1985.66,2062.22,1559.81,1276.59,486.03,489.553,1355.06,2025.58,1864.84,2026.67,1355.07,486.236,1276.39,1560.25,2063.49,1985.97,495.174,1073,1730.88,2079.54,461.585,1073.82,1729.83,461.362,1072.47,495.115],[479.642,1213.86,1767.11,2078.27,2557.36,1212.59,477.681,479.757,1210.52,1819.24,2888.42,1820.45,1210.54,477.868,1212.48,2559.52,2080.48,1767.85,467.449,1613.71,2025.71,1987.39,519.557,1681.43,2024.31,519.056,1611.76,467.395],[480.989,1222.32,1783.73,2068.67,2349.94,1221.26,479.445,481.108,1219.72,1824.36,2639.07,1825.09,1219.67,479.643,1221.33,2351.67,2070.23,1784.36,471.569,1513.89,1978.86,1998.81,511.168,1554.45,1977.98,510.853,1512.42,471.503],[481.964,1228.48,1795.93,2061.95,2220.07,1227.58,480.721,482.085,1226.45,1828.07,2484.27,1828.6,1226.34,480.93,1227.72,2221.49,2063.23,1796.47,474.541,1449.35,1947.01,2007.21,505.442,1475.65,1946.33,505.209,1448.23,474.472],[483.542,1238.55,1815.98,2051.65,2038.12,1237.91,482.79,483.667,1237.43,1834.22,2269.15,1834.57,1237.26,483.014,1238.13,2039.08,2052.71,1816.42,479.349,1356.03,1899,2021.2,496.553,1366.56,1898.48,496.441,1355.43,479.273],[485.588,1251.77,1842.62,2039.63,1842.41,1251.53,485.481,485.716,1251.88,1842.62,2040.2,1842.94,1251.65,485.716,1251.77,1843.01,2040.67,1843.01,485.588,1251.65,1842.94,2040.2,485.481,1251.53,1842.41,485.494,1251.51,485.494],[487.763,1266.02,1871.79,2028.84,1671.44,1266.35,488.353,487.889,1267.47,1852.31,1842.39,1852.83,1267.27,488.583,1266.53,1671.99,2030.16,1872.24,492.22,1156.88,1790.68,2061.73,474.045,1153.86,1789.92,474.055,1156.76,492.118],[489.637,1278.49,1897.73,2021.48,1546.86,1279.56,490.844,489.758,1281.12,1861.52,1699.66,1862.43,1281.04,491.051,1279.55,1547.68,2023.28,1898.37,497.935,1085.63,1751.43,2081.66,464.307,1085.15,1750.28,464.079,1085.05,497.869],[478.958,1128.46,1694.55,2033.58,2542.2,1218.81,482.708,478.979,1143.95,1679.7,2654.7,1680.75,1143.95,482.917,1218.73,2544.28,2035.66,1695.14,470.451,1632.74,2058.49,1996.06,521.649,1711.35,2057.13,521.145,1630.8,470.403],[480.445,1135.94,1709.78,2024.63,2335.06,1227.05,484.474,480.468,1152.77,1683.96,2423.5,1684.56,1152.7,484.695,1227.16,2336.73,2026.08,1710.27,474.564,1532.1,2009.76,2006.63,513.399,1579.99,2008.93,513.083,1530.65,474.505],[481.522,1141.4,1720.95,2018.35,2205.39,1233.07,485.753,481.548,1159.22,1687.06,2280.09,1687.47,1159.1,485.984,1233.25,2206.76,2019.54,1721.36,477.531,1466.98,1976.66,2014.43,507.768,1498.64,1976.03,507.535,1465.88,477.47],[483.267,1150.3,1739.32,2008.74,2023.74,1242.9,487.826,483.297,1169.77,1692.2,2080.95,1692.44,1169.57,488.073,1243.15,2024.68,2009.71,1739.63,482.33,1372.75,1926.78,2027.43,499.024,1386.24,1926.31,498.913,1372.19,482.261],[485.534,1161.99,1763.72,1997.53,1828.4,1255.85,490.525,485.566,1183.65,1699.27,1869.2,1699.49,1183.41,490.785,1256.13,1828.99,1998.48,1763.97,488.554,1267.25,1868.57,2045.16,488.119,1267.97,1868.08,488.135,1267.15,488.467],[487.947,1174.59,1790.41,1987.49,1657.8,1269.98,493.41,487.976,1198.66,1707.49,1686.44,1707.9,1198.44,493.664,1270.19,1658.35,1988.71,1790.72,495.167,1171.36,1814.32,2065.32,476.838,1167.76,1813.6,476.85,1171.28,495.072],[490.031,1185.6,1814.14,1980.66,1533.53,1282.59,495.914,490.053,1211.81,1715.38,1554.68,1716.16,1211.71,496.145,1282.61,1534.33,1982.36,1814.62,500.863,1099.21,1773.55,2084.07,467.213,1097.37,1772.45,466.984,1098.65,500.805],[478.477,1065.62,1637.89,1997.4,2529.56,1224.09,487.001,478.242,1092.74,1576.64,2483.52,1577.71,1092.95,487.278,1223.92,2530.98,1998.7,1638.03,473.032,1649.26,2087.17,2003.53,523.447,1737.76,2086.06,522.944,1647.44,473.002],[480.085,1072.42,1652.07,1988.94,2322.66,1231.96,488.768,479.851,1101.24,1580.28,2265.75,1580.91,1101.37,489.058,1231.98,2323.71,1989.64,1652.1,477.14,1547.93,2036.78,2013.4,515.32,1602.48,2036.2,515.006,1546.6,477.1],[481.251,1077.38,1662.47,1983.01,2193.15,1237.7,490.047,481.019,1107.45,1582.91,2130.75,1583.36,1107.54,490.349,1237.8,2193.94,1983.46,1662.42,480.103,1482.31,2002.57,2020.69,509.773,1518.87,2002.19,509.543,1481.34,480.061],[483.141,1085.47,1679.57,1973.92,2011.75,1247.09,492.124,482.912,1117.62,1587.3,1943.4,1587.59,1117.64,492.442,1247.26,2012.16,1974.17,1679.42,484.894,1387.3,1951.05,2032.86,501.156,1403.53,1950.82,501.049,1386.87,484.845],[485.601,1096.1,1702.27,1963.32,1816.71,1259.48,494.829,485.371,1131.01,1593.38,1744.33,1593.64,1130.99,495.161,1259.68,1816.82,1963.57,1702.06,491.106,1280.83,1890.95,2049.51,490.4,1282.39,1890.7,490.422,1280.87,491.039],[488.222,1107.55,1727.1,1953.84,1646.41,1273,497.721,487.988,1145.51,1600.51,1572.63,1600.95,1145.51,498.051,1273.12,1646.52,1954.37,1726.94,497.704,1183.98,1834.95,2068.52,479.256,1179.94,1834.45,479.274,1184.03,497.629],[490.49,1117.57,1749.17,1947.42,1522.4,1285.08,500.235,490.247,1158.23,1607.41,1448.93,1608.2,1158.35,500.542,1285,1522.76,1948.43,1749.17,503.385,1111.06,1792.87,2086.27,469.733,1108.07,1791.96,469.507,1110.61,503.346]],Io=[`A`,`B`,`C`],Lo={A:2,B:2,C:2},Ro=e=>Po.includes(e);function zo(e){let t=e=>Po.indexOf(e);return Fo[t(e.A)*49+t(e.B)*7+t(e.C)]}var Bo=e=>e===`air`?`air`:e===`water`?`water`:`${e} g/L`;function Vo(e){let t=Io.filter(t=>e[t]!==2);return t.length?t.map(t=>`${t} ${Bo(e[t])}`).join(`, `):`uniform`}var Ho=Array.from({length:8},(e,t)=>t+1).flatMap(e=>Array.from({length:8-e},(t,n)=>[e,e+1+n])),Uo={rct:1e3,cdl:1e-5},Wo={A:{r:0,deg:0},B:{r:25,deg:45},C:{r:30,deg:225}};function Go(e,t){let n=e.id.toLowerCase(),r=n=>t(`${e.id}/E${n}`),i=t=>e.contacts?`g_${n}_${t}`:r(t),a=[],o=zo(e.wells);if(e.contacts)for(let e=1;e<=8;e++)a.push(`r_${n}_ct${e} ${r(e)} ${i(e)} ${Uo.rct}`,`c_${n}_dl${e} ${r(e)} ${i(e)} ${Uo.cdl}`);for(let[e,[t,r]]of Ho.entries())i(t)!==i(r)&&a.push(`r_${n}_${t}_${r} ${i(t)} ${i(r)} ${o[e]}`);return{lines:a,controls:{},probes:[]}}var Ko=[1,10,100,1e3,1e4,1e5,1e6],qo=[`sine`,`triangle`,`square`],Jo=[[`amp`,2,20,` Vpp`],[`offset`,-10,10,` V`],[`duty`,.2,.8,``],[`cmos`,4,14.5,` V`]];function Yo(e){return{version:1,ideal:!1,boards:[],parts:[],wires:[],instruments:[{kind:`supply`,id:`SUP1`,on:!1,out:{A:{v:0,iLim:.5},B:{v:0,iLim:.5}}},Qo(`DMM1`,e()),Qo(`DMM2`,e()),Zo(`FG1`),Xo(`SCOPE1`)]}}function Xo(e){let t=()=>({on:!0,vdiv:1,pos:0,probe:10,tip:null,clip:null});return{kind:`scope`,id:e,ch:[t(),t()],sdiv:.001,mode:`YT`,trigger:{source:0,level:0,slope:`rise`,auto:!0},run:!0}}function Zo(e){return{kind:`fgen`,id:e,on:!0,range:1e3,freq:1e3,wave:`sine`,amp:11,ampPull:!1,att:!1,offset:0,offsetPull:!1,duty:.5,dutyPull:!1,cmos:5,cmosPull:!1}}function Qo(e,t){return{kind:`dmm`,id:e,mode:`DCV`,range:`auto`,leads:{red:null,black:null},redJack:`VOhm`,fuseBlown:!1,error:t}}function $o(e){switch(e.kind){case`supply`:return[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`,`GND`].map(t=>`${e.id}/${t}`);case`dmm`:return[`VOhm`,`mA`,`COM`].map(t=>`${e.id}/${t}`);case`fgen`:return[`OUT`,`OUT_GND`,`TTL`,`TTL_GND`].map(t=>`${e.id}/${t}`);case`arduino`:return[...Array.from({length:12},(e,t)=>`D${t+2}`),`GND`].map(t=>`${e.id}/${t}`);case`tank`:return Array.from({length:8},(t,n)=>`${e.id}/E${n+1}`);case`pbb509`:case`scope`:return[]}}function es(e,t){let n=[],r=new Set,i=new Set,a=new Set;for(let t of e.boards)if(r.has(t.id))n.push(`duplicate board id ${t.id}`);else{r.add(t.id);for(let e of Mo(t.id,t.geometry))i.add(e.id);for(let e of No(t.id,t.geometry))a.add(e)}for(let t of e.instruments)for(let e of $o(t))a.add(e);let o=new Set;for(let t of e.parts)for(let e of Object.keys(t.pins))o.add(`${t.id}#${e}`);let s=e=>i.has(e)||a.has(e),c=e=>s(e)||o.has(e),l=(e,t)=>{let r=new Set;for(let i of t)r.has(i)&&n.push(`duplicate ${e} id ${i}`),r.add(i)};l(`part`,e.parts.map(e=>e.id)),l(`wire`,e.wires.map(e=>e.id)),l(`instrument`,e.instruments.map(e=>e.id));let u=new Map,d=(e,t)=>{if(!i.has(e))return;let r=u.get(e);r===void 0?u.set(e,t):n.push(`hole ${e} used by ${r} and by ${t}`)};for(let r of e.parts){let e=t(r.partId);for(let t of e)t in r.pins||n.push(`part ${r.id} is missing pin ${t}`);for(let t of Object.keys(r.pins)){if(!e.includes(t)){n.push(`part ${r.id} has unknown pin ${t}`);continue}let i=r.pins[t];s(i)?d(i,`${r.id} pin ${t}`):n.push(`part ${r.id} pin ${t} is on unknown terminal ${i}`)}}for(let t of e.wires)if(t.a===t.b&&i.has(t.a))n.push(`wire ${t.id} has both ends in hole ${t.a}`),d(t.a,t.id);else for(let e of[t.a,t.b])c(e)?d(e,t.id):n.push(`wire ${t.id} ends on unknown terminal ${e}`);for(let t of e.instruments)t.kind!==`pbb509`&&(`x`in t||`y`in t)&&(Number.isFinite(t.x)&&Number.isFinite(t.y)||n.push(`${t.id} position must be finite x and y numbers`));let f=e.kick&&e.parts.find(t=>t.id===e.kick?.part);f&&!f.partId.startsWith(`cap-`)&&n.push(`kick part ${f.id} is not a capacitor`);for(let t of e.instruments)if(t.kind===`dmm`)for(let e of[`red`,`black`]){let r=t.leads[e];r!==null&&(c(r)?d(r,`${t.id} ${e} lead`):n.push(`${t.id} ${e} lead is on unknown terminal ${r}`))}for(let t of e.instruments)if(t.kind===`scope`){for(let[e,r]of t.ch.entries()){let i=`${t.id} CH${e+1}`;for(let e of[`tip`,`clip`]){let t=r[e];t!==null&&(c(t)?d(t,`${i} ${e}`):n.push(`${i} ${e} is on unknown terminal ${t}`))}r.probe!==1&&r.probe!==10&&n.push(`${i} probe must be ×1 or ×10`),r.vdiv>0&&Number.isFinite(r.vdiv)||n.push(`${i} V/div must be a positive number`)}t.sdiv>0&&Number.isFinite(t.sdiv)||n.push(`${t.id} s/div must be a positive number`)}return n}function ts(e){if(Array.isArray(e))return e.map(ts);if(typeof e==`object`&&e){let t=e;return Object.fromEntries(Object.keys(t).sort().map(e=>[e,ts(t[e])]))}return e}function ns(e){let t={...e,instruments:e.instruments.map(e=>{if(e.kind!==`scope`)return e;let{single:t,...n}=e;return n})};return JSON.stringify(ts(t),null,2)}var rs=e=>typeof e==`object`&&!!e&&!Array.isArray(e),is={text:`text`,number:`a number`,flag:`true or false`,values:`a set of values`},as=(e,t)=>t===`values`?rs(e):t===`flag`?typeof e==`boolean`:typeof e==(t===`text`?`string`:`number`);function os(e,t,n){for(let[r,i]of Object.entries(n)){if(e[r]===void 0)return`${t} has no ${r}`;if(!as(e[r],i))return`${t} ${r} should be ${is[i]}`}return null}var ss={supply:{on:`flag`,out:`values`},pbb509:{board:`text`,on:`flag`,vPos:`number`,vNeg:`number`},dmm:{mode:`text`,leads:`values`,redJack:`text`,fuseBlown:`flag`,error:`values`},scope:{sdiv:`number`,mode:`text`,trigger:`values`,run:`flag`},fgen:{on:`flag`,range:`number`,freq:`number`,wave:`text`,amp:`number`,ampPull:`flag`,att:`flag`,offset:`number`,offsetPull:`flag`,duty:`number`,dutyPull:`flag`,cmos:`number`,cmosPull:`flag`},arduino:{on:`flag`},tank:{wells:`values`,contacts:`flag`}};function cs(e,t){let n=e.kind;if(!(n in ss))return`${t} is of an unknown kind (${String(e.kind)})`;let r=os(e,t,ss[n]);if(r)return r;if(n===`supply`){let n=e.out;for(let e of[`A`,`B`]){if(!rs(n[e]))return`${t} has no output ${e}`;let r=os(n[e],`${t} output ${e}`,{v:`number`,iLim:`number`});if(r)return r}}if(n===`fgen`){if(!Ko.includes(e.range))return`${t} range should be one of ${Ko.join(`, `)}`;if(!qo.includes(e.wave))return`${t} wave should be sine, triangle or square`;let n=e.range,r=(e,t,n)=>!(e>=t-1e-9*Math.abs(t)&&e<=n+1e-9*Math.abs(n));if(r(e.freq,.3*n,3*n))return`${t} freq should be from ${.3*n} to ${3*n} Hz on range ${n}`;for(let[n,i,a,o]of Jo)if(r(e[n],i,a))return`${t} ${n} should be from ${i} to ${a}${o}`}if(n===`arduino`){let n=e.electrodes;if(!Array.isArray(n)||n.length!==4||!n.every(e=>Number.isInteger(e)&&e>=1&&e<=8))return`${t} electrodes should be four electrode numbers, 1 to 8`}if(n===`tank`){let n=e.wells,r=Io.find(e=>!Ro(n[e]));if(r)return`${t} well ${r} should hold one of ${Po.join(`, `)} (salt water in g/L)`}if(n===`dmm`){if(e.range!==`auto`&&typeof e.range!=`number`)return`${t} range should be auto or a number`;let n=e.leads;for(let e of[`red`,`black`])if(n[e]!==null&&typeof n[e]!=`string`)return`${t} ${e} lead should be a terminal or none`;return os(e.error,`${t} error`,{gain:`values`,offset:`values`})}if(n===`scope`){if(!Array.isArray(e.ch))return`${t} has no ch list`;if(e.ch.length!==2)return`${t} should have two channels`;for(let[n,r]of e.ch.entries()){let e=`${t} CH${n+1}`;if(!rs(r))return`${e} is not a channel`;let i=os(r,e,{on:`flag`,vdiv:`number`,pos:`number`,probe:`number`});if(i)return i;for(let t of[`tip`,`clip`])if(r[t]!==null&&typeof r[t]!=`string`)return`${e} ${t} should be a terminal or none`}return os(e.trigger,`${t} trigger`,{source:`number`,level:`number`,slope:`text`,auto:`flag`})}return null}function ls(e,t){if(e.lead===void 0)return null;let n=e.lead;return!Array.isArray(n)||n.length!==2||!n.every(e=>Number.isInteger(e))||n[0]===0&&n[1]===0?`${t} lead should be two whole numbers of holes, not both 0`:e.span===void 0?null:`${t} has both a span and a lead`}function us(e){let t=os(e,`it`,{ideal:`flag`});if(t)return t;if(e.kick!==void 0){if(!rs(e.kick))return`kick should be a part and volts`;let t=os(e.kick,`kick`,{part:`text`,volts:`number`});if(t)return t}for(let t of[`boards`,`parts`,`wires`,`instruments`])if(!Array.isArray(e[t]))return`it has no ${t} list`;if(e.partFiles!==void 0&&(!Array.isArray(e.partFiles)||!e.partFiles.every(e=>typeof e==`string`)))return`partFiles should be a list of part file texts`;if(e.nets!==void 0){if(!Array.isArray(e.nets))return`nets should be a list of names`;for(let[t,n]of e.nets.entries()){let e=rs(n)?os(n,`nets entry ${t+1}`,{name:`text`,at:`text`}):`nets entry ${t+1} is not a name`;if(e)return e}}let n=(t,n,r)=>{for(let[i,a]of e[t].entries()){if(!rs(a))return`${n} ${i+1} is not a ${n}`;let e=os(a,`${n} ${typeof a.id==`string`?a.id:i+1}`,{id:`text`})??r(a,`${n} ${a.id}`);if(e)return e}return null};return n(`boards`,`board`,(e,t)=>os(e,t,{geometry:`values`,x:`number`,y:`number`,rotation:`number`})??os(e.geometry,`${t} geometry`,{preset:`text`,rows:`number`,railsPerSide:`number`,splitRails:`flag`}))??n(`parts`,`part`,(e,t)=>os(e,t,{partId:`text`,pins:`values`,rotation:`number`,params:`values`,actual:`values`,damaged:`flag`})??(e.span===void 0||Number.isInteger(e.span)&&e.span>=1?null:`${t} span should be a whole number of rows, 1 or more`)??ls(e,t))??n(`wires`,`wire`,(e,t)=>os(e,t,{a:`text`,b:`text`,color:`text`}))??n(`instruments`,`instrument`,(e,t)=>os(e,t,{kind:`text`})??cs(e,t))}function ds(e){let t;try{t=JSON.parse(e)}catch(e){throw Error(`This is not a bench file: it is not valid JSON (${e.message}).`)}if(!rs(t))throw Error(`This is not a bench file: it holds no bench.`);if(t.version===void 0)throw Error(`This is not a bench file: it has no version.`);if(t.version!==1)throw Error(`This bench file is version ${String(t.version)}; this build reads version 1.`);for(let e of Array.isArray(t.instruments)?t.instruments:[]){if(!rs(e)||e.kind!==`tank`||e.wells!==void 0||typeof e.load!=`string`)continue;let t=/^rod([ABC])$/.exec(e.load)?.[1];(e.load===`uniform`||t)&&(e.wells={...Lo,...t?{[t]:`air`}:{}},delete e.load)}let n=us(t);if(n)throw Error(`This is not a bench file: ${n}.`);return t}function fs(e,t){let n=new Map,r=e=>{n.has(e)||n.set(e,e)},i=e=>{let t=e;for(;n.get(t)!==t;)t=n.get(t);for(let r=e;r!==t;){let e=n.get(r);n.set(r,t),r=e}return t},a=(e,t)=>{r(e),r(t),n.set(i(e),i(t))};for(let t of e.boards){let e=new Map;for(let n of Mo(t.id,t.geometry)){r(n.id);let t=e.get(n.strip);t===void 0?e.set(n.strip,n.id):a(t,n.id)}for(let e of No(t.id,t.geometry))r(e)}for(let t of e.instruments)for(let e of $o(t))r(e);for(let t of e.parts)for(let[e,n]of Object.entries(t.pins))a(`${t.id}#${e}`,n);for(let t of e.wires)a(t.a,t.b);for(let t of e.instruments)t.kind===`dmm`&&(t.leads.black!==null&&a(`${t.id}/COM`,t.leads.black),t.leads.red!==null&&a(`${t.id}/${t.redJack}`,t.leads.red));for(let e of t)a(t[0],e);let o=new Map;for(let e of n.keys()){let t=i(e),n=o.get(t);n?n.push(e):o.set(t,[e])}let s=new Set(t.map(i)),c=new Map,l=new Map;for(let[e,t]of o){t.sort((e,t)=>e<t?-1:+(e>t));let n=s.has(e)?`0`:`n_`+t[0].replace(/\+/g,`p`).replace(/-/g,`m`).replace(/[^A-Za-z0-9]/g,`_`).toLowerCase(),r=l.get(n);if(r)throw Error(`net name clash "${n}": groups of ${r[0]} and ${t[0]}`);c.set(e,n),l.set(n,t)}return{netOf(e){if(!n.has(e))throw Error(`unknown terminal: ${e}`);return c.get(i(e))},members(e){return[...l.get(e)??[]]},all(){return[...l.keys()]}}}function ps(e,t){return Math.abs(e)>.98*t}var ms=.01,hs=1e-12,gs=1e-6,_s=1e6,vs=1e-12;function ys(e){let t=`${e.name}_i`,n=`max(${e.ilim},${gs})`,r=`(${e.vset} - V(${t},${e.neg}))`;return[`b_${e.name} ${e.neg} ${t} I = '${n}*tanh(${r}/(${n}*${ms}))*V(${e.on})'`,`vs_${e.name} ${t} ${e.pos} 0`,`r_${e.name}_load ${e.pos} ${e.neg} 1e6`,`c_${e.name}_out ${e.pos} ${e.neg} ${hs}`]}var bs=e=>`ctl_${e}`,xs=(e,t)=>`vc_${e} ${bs(e)} 0 dc ${t}`,Ss=e=>`V(${bs(e)})`;function Cs(e,t,n,r,i,a){return{lines:[xs(`${e}_v`,i),xs(`${e}_ilim`,a),...ys({name:e,neg:t,pos:n,vset:Ss(`${e}_v`),ilim:Ss(`${e}_ilim`),on:r})],controls:{[`vc_${e}_v`]:i,[`vc_${e}_ilim`]:a},probes:[`i(vs_${e})`]}}function ws(e,t,n,r,i,a){return{lines:ys({name:e,neg:t,pos:n,vset:String(i),ilim:String(a),on:r}),controls:{},probes:[`i(vs_${e})`]}}function Ts(e,t,n,r,i){let a=`vc_${t}`,o=[...new Set(r)].flatMap((e,n)=>[`r_${t}_iso${n} ${e} 0 ${_s}`,...i?[`c_${t}_iso${n} ${e} 0 ${vs}`]:[]]);return{lines:[`${a} ctl_${t} 0 dc ${n}`,...e.flatMap(e=>e.lines),...o],controls:{[a]:n,...Object.assign({},...e.map(e=>e.controls))},probes:e.flatMap(e=>e.probes)}}var Es=1;function Ds(e,t,n=!1){let r=e.id.toLowerCase(),i=`${r}_on`,a=n=>t(`${e.id}/${n}`);return Ts([Cs(`${r}_a`,a(`A-`),a(`A+`),`ctl_${i}`,e.out.A.v,e.out.A.iLim),Cs(`${r}_b`,a(`B-`),a(`B+`),`ctl_${i}`,e.out.B.v,e.out.B.iLim),ws(`${r}_5v`,a(`5V-`),a(`5V+`),`ctl_${i}`,5,Es)],i,+!!e.on,[a(`A-`),a(`B-`),a(`5V-`)],n)}var Os=[-.4732,16.1],ks=[.4,-15.99],As=5,js={pos:.5,neg:.5,v5:1},Ms=e=>Math.min(1,Math.max(0,e)),Ns=(e,t)=>e[0]+(e[1]-e[0])*t;function Ps(e,t,n=!1){let r=e.id.toLowerCase(),i=`${r}_on`,a=n=>t(`${e.board}/post:${n}`),o=a(`COM`);return Ts([Cs(`${r}_pos`,o,a(`+`),`ctl_${i}`,Ns(Os,Ms(e.vPos)),js.pos),Cs(`${r}_neg`,o,a(`-`),`ctl_${i}`,Ns(ks,Ms(e.vNeg)),js.neg),ws(`${r}_5v`,o,a(`5V`),`ctl_${i}`,As,js.v5)],i,+!!e.on,[o],n)}var Fs=1e-7,Is=25e-9,Ls=e=>Math.min(1,Math.max(0,e));function Rs(e,t){return e*.3*10**t}function zs(e,t){return Ls(Math.log10(t/(e*.3)))}function Bs(e){return 2+18*e}function Vs(e){return Ls((e-2)/18)}function Hs(e){return-10+20*e}function Us(e){return Ls((e+10)/20)}function Ws(e){return .2+.6*e}function Gs(e){return Ls((e-.2)/.6)}function Ks(e){return 4+10.5*e}function qs(e){return Ls((e-4)/10.5)}var Js={sine:0,triangle:1,square:2},Ys=.1;function Xs(e){let t=e.id.toLowerCase(),n=e.amp/2*(e.ampPull?Ys:1)*(e.att?Ys:1);return{[`vc_${t}_f`]:e.freq,[`vc_${t}_amp`]:n,[`vc_${t}_off`]:e.offsetPull?e.offset:0,[`vc_${t}_duty`]:e.dutyPull?e.duty:.5,[`vc_${t}_wave`]:Js[e.wave],[`vc_${t}_ttl`]:e.cmosPull?e.cmos:5,[`vc_${t}_on`]:+!!e.on}}function Zs(e){return Math.min(.001,1/(30*e))}function Qs(e,t,n){let r=e.id.toLowerCase(),i=e=>`V(ctl_${r}_${e})`,a=Xs(e),o=i(`duty`),s=`V(fr_${r})`,c=(e,t)=>`(1+tanh((${e})/(${t})))/2`,l=e=>{let t=`${i(`f`)}*${e}/2.2`;return`-1+2*(${c(s,t)}-${c(`${s}-${o}`,t)}+${c(`${s}-1`,t)})`},u=[...Object.entries(a).map(([e,t])=>`${e} ctl_${e.slice(3)} 0 dc ${t}`),`b_${r}_ph 0 ph_${r} i='${i(`f`)}'`,`c_${r}_ph ph_${r} 0 1`,`r_${r}_ph ph_${r} 0 1e15`,`b_${r}_fr fr_${r} 0 v='V(ph_${r})-floor(V(ph_${r}))'`,`b_${r}_tri tri_${r} 0 v='${s}<${o} ? -1+2*${s}/${o} : 1-2*(${s}-${o})/(1-${o})'`,`b_${r}_sq sq_${r} 0 v='${l(Fs)}'`,`b_${r}_wv wv_${r} 0 v='${i(`wave`)}<0.5 ? sin(pi/2*V(tri_${r})) : ${i(`wave`)}<1.5 ? V(tri_${r}) : V(sq_${r})'`];return n.out&&u.push(`b_${r}_o o_${r} 0 v='${i(`on`)}*max(-10, min(10, ${i(`amp`)}*V(wv_${r})+${i(`off`)}))'`,`r_${r}_out o_${r} ${t(`${e.id}/OUT`)} 50`),n.ttl&&u.push(`b_${r}_sqt sqt_${r} 0 v='${l(Is)}'`,`b_${r}_t t_${r} 0 v='${i(`on`)}*${i(`ttl`)}*(1+V(sqt_${r}))/2'`,`r_${r}_ttl t_${r} ${t(`${e.id}/TTL`)} 50`),{lines:u,controls:a,probes:[`v(ph_${r})`]}}var $s={1:{r:1e6,c:1e-10},10:{r:1e7,c:15e-12}},ec=5e3;function tc(e,t){let n=e.id.toLowerCase(),r=[];for(let[i,a]of e.ch.entries()){if(a.tip===null)continue;let e=t(a.tip);if(e===`0`)continue;let o=$s[a.probe];r.push(`r_${n}_ch${i+1} ${e} 0 ${o.r}`,`c_${n}_ch${i+1} ${e} 0 ${o.c}`)}return{lines:r,controls:{},probes:[]}}function nc(e){return e.ch.flatMap(e=>e.clip===null?[]:[e.clip])}function rc(e,t,n){let r=[],i=!1;for(let n of e.ch){if(!n.on||n.tip===null)continue;let e=t(n.tip);e===`0`?i=!0:r.includes(`v(${e})`)||r.push(`v(${e})`)}return r.length===0&&i&&n!==void 0&&r.push(n),r.length>0?{probes:r,step:e.sdiv/250,keep:ec}:null}var ic=[[2,3,4],[5,6,7],[8,9,10],[11,12,13]],ac=ic.flat(),oc=1e6;function sc(e){let t={};for(let[n,r]of ic.entries()){let i=e[n]-1;for(let[e,n]of r.entries())t[n]=i>>e&1}return t}function cc(e){let t=e.id.toLowerCase(),n=sc(e.electrodes);return Object.fromEntries(ac.map(r=>[`vc_${t}_d${r}`,e.on?5*n[r]:0]))}function lc(e,t){let n=e.id.toLowerCase(),r=t(`${e.id}/GND`),i=cc(e),a=[];for(let o of ac)a.push(`vc_${n}_d${o} ctl_${n}_d${o} 0 dc ${i[`vc_${n}_d${o}`]}`,`b_${n}_d${o} o_${n}_d${o} ${r} v='V(ctl_${n}_d${o})'`,`r_${n}_d${o} o_${n}_d${o} ${t(`${e.id}/D${o}`)} 25`);return r!==`0`&&a.push(`r_${n}_iso ${r} 0 ${oc}`),{lines:a,controls:i,probes:[]}}var uc=/^(\s*\.model\s+stm_(\S+)\s+\w+\(ic=)[^\s)]+/i;function dc(e){let t=0;return e.map(e=>{let n=e.trim().toLowerCase();return t===0?/^\.subckt\s+cp_/.test(n)?(t=1,!0):!1:(n.startsWith(`.subckt`)?t++:n.startsWith(`.ends`)&&t--,!0)})}function fc(e,t){let n=e.split(`
`).filter(e=>!/^\.ic\b/i.test(e.trim())&&e.trim()!==`* start kick (numerical aid)`),r=dc(n),i=n.slice(1).filter(e=>e.trim()!==``&&!e.trim().startsWith(`*`)),a=0,o=i.filter(e=>{let t=e.trim().toLowerCase();return t.startsWith(`.subckt`)?a++:t.startsWith(`.ends`)&&a--,a===0&&!t.startsWith(`.`)}),s=new Set(o.flatMap(e=>e.trim().split(/\s+/).slice(1))),c=new Set(o.map(e=>e.trim().split(/\s+/)[0].toLowerCase()).filter(e=>e.startsWith(`x`))),l=e=>e.includes(`.`)&&c.has(e.slice(0,e.indexOf(`.`)).toLowerCase()),u=new Map;for(let[e,n]of Object.entries(t.v))e!==`0`&&!e.startsWith(`st_`)&&!e.startsWith(`pw_`)&&(s.has(e)||l(e))&&u.set(e,e.startsWith(`ph_`)?n-Math.floor(n):n);for(let e of s)e.startsWith(`ph_`)&&!u.has(e)&&u.set(e,0);for(let e of o){let[t,n,r,i]=e.trim().split(/\s+/);t.startsWith(`vs_`)&&Number(i)===0&&u.has(n)&&!u.has(r)&&r!==`0`&&u.set(r,u.get(n))}let d=n.map((e,n)=>{if(r[n])return e;let i=uc.exec(e);if(i){let n=t.v[`st_${i[2]}`]??t.v[`st_${i[2].toLowerCase()}`];return n===void 0?e:`${i[1]}${+(n>.5)}${e.slice(i[0].length)}`}let a=e.trim().split(/\s+/)[0]?.toLowerCase();if(!a?.startsWith(`l_`))return e;let o=e.replace(/\s+ic=\S+/gi,``),s=t.iL[a];return s===void 0?o:`${o} ic=${s}`});if(u.size>0){let e=`.ic ${[...u].map(([e,t])=>`v(${e})=${t}`).join(` `)}`,t=d.findIndex(e=>/^\.(options|tran|end)\b/i.test(e.trim()));d.splice(t<0?d.length:t,0,e)}return d.join(`
`)}var pc=`* start kick (numerical aid)`;function mc(e,t,n){let r=e.kick,i=r&&e.parts.find(e=>e.id===r.part);if(!r||!i||i.damaged||!i.partId.startsWith(`cap-`))return null;let[a,o]=P(i.partId).pins,s=t.netOf(`${i.id}#${a}`),c=t.netOf(`${i.id}#${o}`);if(s===`0`&&c===`0`)return null;let l=`n_${i.id.toLowerCase()}_m`;if(s===`0`)return[[l,0],[c,-r.volts]];let u=c===`0`?0:n?.v[c]??0;return[[s,u+r.volts],[l,u+r.volts],...c===`0`?[]:[[c,u]]]}function hc(e,t){let n=(e,n)=>Number.isFinite(n)&&!(t.has(e)&&Math.abs(n)>1e3);return{v:Object.fromEntries(Object.entries(e.v).filter(([e,t])=>n(e,t))),iL:Object.fromEntries(Object.entries(e.iL).filter(([,e])=>Number.isFinite(e)))}}var gc=.1,_c=1e-9;function vc(e){return e.instruments.flatMap(e=>{switch(e.kind){case`supply`:return[`${e.id}/GND`];case`scope`:return nc(e);case`fgen`:return[`${e.id}/OUT_GND`,`${e.id}/TTL_GND`];default:return[]}})}function yc(e,t,n){let r=fs(e,vc(e)),i=new Set,a=e=>{let t=r.netOf(e);return t!==`0`&&i.add(t),t},o=[],s=[],c=e.parts.some(e=>P(e.partId).logic!==void 0);for(let t of e.parts){let n=P(t.partId),r=e=>a(`${t.id}#${e}`);if(t.damaged){n.fail===`short`&&n.pins.length>=2&&o.push(`r_${t.id.toLowerCase()}_burnt ${r(n.pins[0])} ${r(n.pins[1])} ${gc}`);continue}let i=Object.fromEntries(n.pins.map(e=>[e,r(e)])),s=t.id,c=n.spice({ref:s,nodes:i,v:fo(t,n,e.ideal),ctl:e=>`ctl_${s.toLowerCase()}_${e}`});o.push(...c)}let l=e.instruments.flatMap(e=>e.kind===`scope`?e.ch.flatMap(e=>e.tip===null?[]:[e.tip]):[]),u=e=>{let t=r.members(r.netOf(e));return t.some(t=>t!==e)||l.some(e=>t.includes(e))},d=null;for(let t of e.instruments)switch(t.kind){case`fgen`:{let e={out:u(`${t.id}/OUT`),ttl:u(`${t.id}/TTL`)};(e.out||e.ttl)&&(s.push(Qs(t,a,e)),d=Math.min(d??1/0,Zs(t.range)));break}case`supply`:s.push(Ds(t,a,c));break;case`pbb509`:s.push(Ps(t,a,c));break;case`dmm`:s.push(so(t,a));break;case`scope`:s.push(tc(t,a));break;case`arduino`:s.push(lc(t,a));break;case`tank`:s.push(Go(t,a))}for(let e of s)o.push(...e.lines);let f=[...i].sort();for(let e of f)o.push(`r_e_${e} ${e} 0 1e12`);let p=dc(o),m=o.filter((e,t)=>!p[t]),h={};for(let e of m){let t=e.split(/\s+/);t[0].startsWith(`vc_`)&&(h[t[0]]=Number(t[t.length-1]))}for(let e of s)Object.assign(h,e.controls);let g=f.map(e=>`v(${e})`),_=new Set;for(let e of m){let t=e.split(/\s+/)[0];t.startsWith(`vs_`)&&(_.add(t),g.push(`i(${t})`))}let v={};for(let t of e.parts){if(t.damaged)continue;for(let e of P(t.partId).probes?.(t.id)??[])g.includes(e)||g.push(e);let e=`vs_${t.id.toLowerCase()}`;_.has(e)&&(v[t.id]=`i(${e})`)}for(let e of s)for(let t of e.probes)g.includes(t)||g.push(t);for(let t of e.parts){if(t.damaged)continue;let e=P(t.partId),n=e=>{let n=r.netOf(`${t.id}#${e}`);return n===`0`?`0`:g.includes(`v(${n})`)?`v(${n})`:null};for(let[t,r]of xo(e)){let e=n(t),i=n(r);if(e===null||i===null||e===i)continue;let a=Ji(e,i);g.includes(a)||g.push(a)}}let y=e.instruments.find(e=>e.kind===`scope`),b=y?rc(y,a,g[0]):null,x=[`virtual lab bench`,...o,...g.filter(e=>e.startsWith(`v(ph_`)).length>0?[`.ic ${g.filter(e=>e.startsWith(`v(ph_`)).map(e=>`${e}=0`).join(` `)}`]:[],c?`.options reltol=1e-4 abstol=${_c}`:`.options reltol=1e-4`,d===null?`.tran 100u 1e9 0 1m uic`:`.tran ${d/10} 1e9 0 ${d} uic`,`.end`].join(`
`),S=n?.kick?mc(e,r,t):null,C=new Set(S?.map(([e])=>e)),w=t&&Object.fromEntries(Object.entries(t.v).filter(([e])=>!C.has(e))),T=t&&w?fc(x,{v:w,iL:Object.fromEntries(Object.entries(t.iL).map(([e,t])=>[`l_${e.toLowerCase()}`,t]))}):x;if(S){let e=T.split(`
`);e.splice(e.findIndex(e=>e.startsWith(`.options`)),0,pc,`.ic ${S.map(([e,t])=>`v(${e})=${t}`).join(` `)}`),T=e.join(`
`)}let E=e.parts.some(e=>!e.damaged&&P(e.partId).custom?.dialect)?Yi:void 0;return{text:T,probes:g,controls:h,nets:r,partCurrent:v,trace:b,...E?{dialect:E}:{}}}var bc=new WeakMap;function xc(e){let t=bc.get(e);if(t===void 0){let n=2166136261,r=e.custom.text;for(let e=0;e<r.length;e++)n=Math.imul(n^r.charCodeAt(e),16777619)>>>0;t=`${n.toString(16)}:${r.length}`,bc.set(e,t)}return t}function Sc(e){let t=(e,t)=>Object.fromEntries(Object.entries(e).filter(([e])=>!t.has(e)).sort(([e],[t])=>e<t?-1:1));return JSON.stringify({ideal:e.ideal,boards:e.boards.map(e=>[e.id,e.geometry]),parts:e.parts.map(e=>{let n=N[e.partId],r=new Set((n?.controls??[]).map(e=>e.name));return[e.id,e.partId,e.pins,e.damaged,t(e.params,r),t(e.actual,r),...n?.custom?[xc(n)]:[]]}),wires:e.wires.map(e=>[e.id,e.a,e.b]),instruments:e.instruments.map(e=>{switch(e.kind){case`dmm`:return[e.id,e.kind,e.mode,e.redJack,e.leads.red,e.leads.black,e.fuseBlown];case`pbb509`:return[e.id,e.kind,e.board];case`supply`:return[e.id,e.kind];case`fgen`:return[e.id,e.kind,e.range];case`scope`:return[e.id,e.kind,e.ch.map(e=>[e.tip,e.clip,e.probe])];case`arduino`:return[e.id,e.kind];case`tank`:return[e.id,e.kind,e.wells.A,e.wells.B,e.wells.C,e.contacts]}})})}var Cc=e=>e.toLowerCase();function wc(e,t,n){let r=[],i=(e,n)=>{let r=t.nets.netOf(n);return r===`0`?0:e[`v(${r})`]??0},a=new Set(e.instruments.flatMap($o));for(let o of e.parts){let e=P(o.partId).logic;if(!e||o.damaged)continue;let s=(e,t)=>i(e,`${o.id}#${t}`),c=t=>s(t,e.vdd)-s(t,e.vss);if(c(n.last)<1.5)continue;let l=(e,t)=>`frac`in t?t.frac*c(e):t.volts,u=(t,n)=>s(t,n)-s(t,e.vss),d=o.id;e.minSupply!==void 0&&c(n.last)<e.minSupply&&r.push(`${d} supply is ${c(n.last).toFixed(2)} V, below the ${e.minSupply} V minimum`);for(let i of e.inputs){let s=`${d} pin ${i.pin} (${i.name})`,c=t.nets.netOf(`${o.id}#${i.pin}`),f=t.nets.members(c).some(e=>e.includes(`#`)?e!==`${o.id}#${i.pin}`:a.has(e));if(!f&&e.floatsHigh){r.push(`${s} is not connected (reads HIGH)`);continue}f||r.push(`${s} is not connected`);let p=e=>u(e,i.pin)>l(e,i.low)&&u(e,i.pin)<l(e,i.high);p(n.last)&&p(n.mean)&&r.push(`${s} is between logic levels (${u(n.last,i.pin).toFixed(2)} V)`)}for(let t of e.sensed){let e=Math.abs(n.mean[`i(vs_${Cc(d)}_p${t})`]??0);e>.01&&r.push(`${d} pin ${t} carries ${(e*1e3).toFixed(1)} mA, over the 10 mA maximum`)}for(let t of e.flags)(n.last[`v(st_${Cc(d)}_${t.state})`]??0)>.5!=(t.whenLow===!0)&&r.push(`${d}: ${t.text}`)}return r}var Tc=19999,Ec=1999999,Dc=.3,Oc=.09,kc=(e,t)=>e.map(e=>({full:e,counts:Tc,pct:t,digits:3})),Ac=[...kc([.2,2,20,200],.1),{full:1e3,counts:1e4,pct:.1,digits:3,step:.1}],jc=kc(Xa,.2),Mc={DCV:Ac,ACV:Ac,DCA:jc,ACA:jc,OHM:kc(Za,.2),DIODE:kc([2],.1)},Nc=(e,t)=>`${e===`ACV`?`DCV`:e===`ACA`?`DCA`:e}:${t}`;function Pc(e,t){return Math.sqrt(Math.max(0,t-e*e))}var Fc=(e,t=e.counts)=>e.step??e.full/(t+1);function Ic(e){let t={gain:{},offset:{}},n=t=>Math.max(-t,Math.min(t,lo(e)*t/3));for(let[e,r]of Object.entries(Mc))if(e!==`ACV`&&e!==`ACA`)for(let i of r)t.gain[Nc(e,i.full)]=n(i.pct/100),t.offset[Nc(e,i.full)]=n(i.digits);return t}function Lc(e,t,n){let r=n.findIndex(t=>t.full>=e);r<0&&(r=n.length-1);let i=e=>e.counts*Fc(e);if(t>i(n[r]))for(;r<n.length-1&&t>i(n[r]);)r++;else for(;r>0&&t<Oc*n[r].full;)r--;return n[r].full}function Rc(e,t){return e===`DCV`||e===`ACV`||e===`DIODE`?t<1?{unit:`mV`,scale:.001}:{unit:`V`,scale:1}:e===`DCA`||e===`ACA`?t<.001?{unit:`µA`,scale:1e-6}:{unit:`mA`,scale:.001}:t<1e3?{unit:`Ω`,scale:1}:t<1e6?{unit:`kΩ`,scale:1e3}:{unit:`MΩ`,scale:1e6}}function zc(e,t,n,r,i,a){let o=Mc[t],s=o.find(e=>e.full===n)??o[o.length-1],c=i?Ec:s.counts,l=i?s.full/(c+1):Fc(s),{unit:u,scale:d}=Rc(t,s.full),f=e;if(!i){let n=Nc(t,s.full),i=Dc*lo(a);f=e*(1+(r.gain[n]??0))+((r.offset[n]??0)+i)*l}let p=Math.round(f/l);if(!(Math.abs(p)<=c))return{text:`OL`,value:null,range:s.full,overload:!0,unit:u};let m=p*l+0,h=Math.max(0,Math.round(-Math.log10(l/d)));return{text:(m/d).toFixed(h),value:m,range:s.full,overload:!1,unit:u}}var Bc=class{sum=0;time=0;push(e,t){this.sum+=e*t,this.time+=t}ready(e=1/3){if(this.time+1e-9<e)return null;let t=this.sum/this.time;return this.sum=0,this.time=0,t}};function Vc(e,t){let n=t/25;return Math.round(e/n)*n}function Hc(e,t,n,r,i){for(let a=Math.min(i,e.length)-1;a>=Math.max(r,1);a--)if(n===`rise`?e[a-1]<t&&e[a]>=t:e[a-1]>t&&e[a]<=t)return a;return-1}var Uc=class{seconds;#e=0;#t=0;#n=0;#r=[];constructor(e){this.seconds=e}push(e,t,n){let r=n.find(e=>e!==null)?.length??0;if(r===0)return;if(!(this.#n>0&&t===this.#e&&n.length===this.#r.length&&n.every((e,t)=>e===null==(this.#r[t]===null))&&Math.abs(e-(this.#t+t))<=t*.001)){let e=Math.max(1,Math.round(this.seconds/t));this.#r=n.map(t=>t===null?null:new Float32Array(e)),this.#e=t,this.#n=0}let i=this.#r.find(e=>e!==null).length,a=Math.max(0,this.#n+r-i);for(let[e,t]of this.#r.entries()){if(t===null)continue;let o=n[e];r>=i?t.set(o.subarray(r-i)):(a>0&&t.copyWithin(0,a,this.#n),t.set(o,this.#n-a))}this.#n=Math.min(i,this.#n+r),this.#t=e+(r-1)*t}window(e){let t=Math.min(this.#n,Math.max(1,Math.round(e/this.#e)));return{t0:this.#t-(t-1)*this.#e,step:this.#e,ch:this.#r.map(e=>e===null?null:e.slice(this.#n-t,this.#n))}}clear(){this.#n=0,this.#r=[]}},Wc=`connection lost`,Gc=.02;function Kc(e){return Math.sqrt(Zc(e/Gc))}var qc=900,Jc=2e3,Yc=2,Xc=1e3,Zc=e=>Math.min(1,Math.max(0,e)),Qc=e=>e.instruments.filter(e=>e.kind===`dmm`);function $c(e,t){let n=e[e.length-1].full;return t===`auto`?n:e.find(e=>e.full>=t)?.full??n}var el=(e,t)=>so({...e,range:t},()=>`0`).controls,tl=(e,t)=>Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([e,n])=>t[e]===n),nl=class{#e;#t;#n;#r;#i;#a=!1;#o=null;#s;#c=!1;#l=!1;#u=!1;#d=!1;#f={};#p=0;#m;#h=null;#g;#_=new Map;#v={};#y={heat:{}};#b=!1;#x=!1;#S={readings:{},glow:{},warning:[],cc:{},supply:{},behind:!1,error:null,errorOnLoad:!1,simTime:0,restart:null,recovered:!1,logic:[],trace:null,ctl:null,run:null};#C=new Set;constructor(e,t){this.#e=e,this.#t=t,this.#n=Yo(()=>Ic(t)),this.#j(this.#n),e.onMessage(e=>this.#I(e)),e.onClose?.(()=>this.#F())}get bench(){return this.#n}setBench(e,t){let n=structuredClone(e),r=yc(n);t?.held&&(this.#o=Sc(n)),(t?.start||n.kick&&rl(this.#n,n))&&(this.#u=!0),t?.start&&(this.#d=!0),this.#w(n,r)}live(){return this.#S}get held(){return this.#o!==null}runAgain(){this.#o=null,this.#T()}controlSeq(){return this.#p}subscribe(e){let t=t=>e(t);return this.#C.add(t),()=>{this.#C.delete(t)}}#w(e,t){this.#P(this.#n,e),this.#j(e),this.#n=e;let n=this.#B();this.#S.readings!==n&&(this.#S={...this.#S,readings:n}),this.#T(t)}#T(e){let t=this.#n,n=Sc(t);if(this.#o!==null){if(n===this.#o)return;this.#o=null}if(this.#i&&(this.#a||n!==this.#i.key||this.#u)){this.#c=!0;return}this.#c=!1;let r=this.#i??this.#r;!r||n!==r.key||!this.#i&&this.#l||this.#u?this.#E():(r.bench=t,r.nl=e??yc(t),this.#k(this.#O(t,r.nl)),this.#A(r.nl.trace))}#E(){let e=this.#n,t=this.#d?void 0:this.#D(),n=yc(e,t,{kick:this.#u||t===void 0});this.#u=!1,this.#d=!1;let r=this.#O(e,n);this.#e.send({type:`load`,netlist:n.text,probes:n.probes,controls:r,...n.trace?{trace:n.trace}:{},...n.dialect?{dialect:n.dialect}:{},seq:this.#p}),this.#f={...r},this.#m=JSON.stringify(n.trace),this.#i={bench:e,nl:n,key:Sc(e)}}#D(){let e=this.#g,t=this.#r;if(!e||!t)return;let n={};for(let[t,r]of Object.entries(e.last)){let e=/^v\((.+)\)$/.exec(t);e&&(n[e[1]]=r)}let r={};for(let n of t.bench.parts){let t=e.last[`i(vs_${n.id.toLowerCase()})`];n.partId===`inductor`&&!n.damaged&&t!==void 0&&(r[n.id]=t)}return hc({v:n,iL:r},new Set(t.nl.nets.all()))}#O(e,t){let n={...t.controls};for(let t of Qc(e)){let e=this.#_.get(t.id);e&&e.mode===t.mode&&Object.assign(n,el(t,e.range))}return n}#k(e){if(this.#a){this.#c=!0;return}let t=this.#i??this.#r;if(t)for(let[n,r]of Object.entries(e))n in t.nl.controls&&this.#f[n]!==r&&(this.#e.send({type:`control`,name:n,value:r,seq:++this.#p}),this.#f[n]=r)}#A(e){if(this.#a){this.#c=!0;return}let t=JSON.stringify(e);t!==this.#m&&(this.#e.send({type:`trace`,trace:e}),this.#m=t)}#j(e){let t=new Set;for(let n of Qc(e)){t.add(n.id);let e=this.#_.get(n.id),r=n.range===`auto`;!e||e.mode!==n.mode?(this.#_.set(n.id,{mode:n.mode,auto:r,range:$c(Mc[n.mode],n.range),avg:new Bc,sq:new Bc,skip:0}),this.#N(n.id)):(e.auto=r,r||this.#M(n,e,$c(Mc[n.mode],n.range)))}for(let e of[...this.#_.keys()])t.has(e)||(this.#_.delete(e),this.#N(e))}#M(e,t,n){n!==t.range&&(tl(el(e,t.range),el(e,n))||(t.skip=Yc),t.range=n,t.avg=new Bc,t.sq=new Bc)}#N(e){if(!(e in this.#v))return;let t={...this.#v};delete t[e],this.#v=t}#P(e,t){let n=new Set;for(let r of e.parts){let e=t.parts.find(e=>e.id===r.id);e&&(!r.damaged||e.damaged)&&n.add(r.id)}for(let r of Qc(e)){let e=Qc(t).find(e=>e.id===r.id);e&&(!r.fuseBlown||e.fuseBlown)&&n.add(`${r.id}/fuse`)}let r=Object.entries(this.#y.heat).filter(([e])=>n.has(e.slice(0,e.lastIndexOf(`:`))));this.#y={heat:Object.fromEntries(r)}}#F(){this.#b=!0,this.#H(),this.#S={...this.#S,error:Wc,errorOnLoad:!1,recovered:!1,readings:this.#B(),supply:{},glow:{},cc:{},warning:[],logic:[]};for(let e of[...this.#C])e(this.#S)}#I(e){if(!this.#b){switch(e.type){case`sample`:this.#U(e);break;case`loaded`:this.#L(e.restart);break;case`error`:this.#R(e.message)}for(let e of[...this.#C])e(this.#S)}}#L(e){this.#H(),this.#i&&(this.#r=this.#i),this.#i=void 0,this.#l=!1,this.#x=!1,this.#S={...this.#S,error:null,errorOnLoad:!1,recovered:!1,restart:e??null,readings:this.#B()},this.#c&&this.#T()}#R(e){let t=this.#i===void 0,n=t&&this.#S.errorOnLoad;this.#x=t&&!n,this.#S=n?{...this.#S,recovered:!1,restart:null}:{...this.#S,error:e,errorOnLoad:!t,recovered:!1,restart:null},this.#i&&!this.#r?this.#V():(this.#H(),this.#a=this.#i!==void 0,this.#s=setTimeout(()=>this.#z(),Xc))}#z(){this.#s=void 0,this.#l=!0,this.#v={};for(let e of this.#_.values())e.avg=new Bc,e.sq=new Bc;this.#S={...this.#S,readings:this.#B(),restart:null,recovered:!1},this.#i?this.#V():this.#f={};for(let e of[...this.#C])e(this.#S)}#B(){return this.#l||this.#b?Object.fromEntries(Qc(this.#n).map(e=>[e.id,null])):this.#v}#V(){this.#H(),this.#i=void 0,this.#f={},this.#m=void 0,this.#c&&this.#T()}#H(){this.#a=!1,this.#s!==void 0&&clearTimeout(this.#s),this.#s=void 0}#U(e){let t=this.#a;this.#a?this.#V():this.#H();let n=this.#r;if(!n)return;this.#g=e,this.#G(n,e);let r=Co(this.#y,So(n.bench,n.nl,e),vo(n.bench),e.dt);this.#y=r.state;let i=this.#x&&!t;this.#x=!1,this.#S={readings:this.#B(),glow:sl(n,e),warning:r.warning,cc:cl(n,e),supply:ll(n,e),behind:e.behind,simTime:e.t,restart:e.restart??null,recovered:i,logic:wc(n.bench,n.nl,e),trace:this.#W(n,e),ctl:e.ctl??null,run:e.run??null,error:i?null:this.#S.error,errorOnLoad:!i&&this.#S.errorOnLoad},this.#K(r.burnt)}#W(e,t){let n=e.bench.instruments.find(e=>e.kind===`scope`);if(!n)return this.#h=null;let r=20*n.sdiv;if(this.#h?.seconds!==r&&(this.#h=new Uc(r)),!t.trace||!n.run)return this.#h;let i=qi(t.trace),a=n.ch.map(n=>{if(!n.on||n.tip===null)return null;let r=e.nl.nets.netOf(n.tip);return r===`0`?new Float32Array(t.trace.n):i.v[`v(${r})`]??null});return this.#h.push(i.t0,i.step,a),this.#h}#G(e,t){for(let n of Qc(e.bench)){let r=this.#_.get(n.id);if(!r||r.mode!==n.mode)continue;if(r.skip>0){r.skip--;continue}let i=al(e,n);if(i){let e=n.mode===`ACA`&&n.fuseBlown;r.avg.push(e?0:t.mean[i]??0,t.dt),r.sq.push(e?0:t.ms[i]??0,t.dt)}else r.avg.push(ol(e,n,r,t),t.dt);let a=r.avg.ready();a!==null&&(i&&(a=Pc(a,r.sq.ready()??0)),r.auto&&(this.#M(n,r,Lc(r.range,Math.abs(a),Mc[r.mode])),this.#k(el(n,r.range))),this.#v={...this.#v,[n.id]:zc(a,r.mode,r.range,n.error,e.bench.ideal,this.#t)})}}#K(e){let t=this.#n,n=e=>e.endsWith(`/fuse`)?Qc(t).find(t=>t.id===e.slice(0,-5)):void 0,r=e.filter(e=>{let r=n(e);if(r)return!r.fuseBlown;let i=t.parts.find(t=>t.id===e);return i!==void 0&&!i.damaged});if(r.length===0)return;let i=structuredClone(t);for(let e of r){let t=n(e);t?Qc(i).find(e=>e.id===t.id).fuseBlown=!0:i.parts.find(t=>t.id===e).damaged=!0}this.#w(i)}};function rl(e,t){return t.instruments.some(t=>(t.kind===`supply`||t.kind===`pbb509`)&&t.on&&e.instruments.some(e=>e.id===t.id&&e.kind===t.kind&&!e.on))}function il(e,t,n){let r=e.nl.nets.netOf(n);return r===`0`?0:t.mean[`v(${r})`]??0}function al(e,t){return t.mode===`ACV`?to(e.nl.nets.netOf(`${t.id}/VOhm`),e.nl.nets.netOf(`${t.id}/COM`)):t.mode===`ACA`?`i(vs_${t.id.toLowerCase()}_a)`:null}function ol(e,t,n,r){let i=il(e,r,`${t.id}/VOhm`)-il(e,r,`${t.id}/COM`);switch(t.mode){case`DCV`:case`DIODE`:case`ACV`:case`ACA`:return i;case`DCA`:return t.fuseBlown?0:r.mean[`i(vs_${t.id.toLowerCase()}_a)`]??0;case`OHM`:return i/el(t,n.range)[`vc_${t.id.toLowerCase()}_itest`]}}function sl(e,t){let n={};for(let r of e.bench.parts){let e=N[r.partId];if(e?.id===`lts-4801b`){let e=r.id.toLowerCase();for(let i of Jn)n[Yn(r.id,i)]=r.damaged?0:Kc(Math.abs(t.mean[`i(vs_${e}_${i})`]??0))}else if(e?.category===`LED`){let i=r.id.toLowerCase(),a=e.pins.includes(`g`)?[`r`,`g`,`b`].map(e=>`i(vs_${i}_${e})`):[`i(vs_${i})`],o=r.damaged?0:Math.max(...a.map(e=>Math.abs(t.mean[e]??0)));n[r.id]=Kc(o)}else if(e?.category===`Lamp`){let i=e.probes?.(r.id)[0],a=r.damaged||i===void 0?void 0:t.mean[i];n[r.id]=a===void 0?0:Zc((Kt.T0+a-qc)/Jc)}}return n}function cl(e,t){let n={};for(let r of e.bench.instruments){let i=r.kind===`supply`?[[`A`,`a`],[`B`,`b`]]:r.kind===`pbb509`?[[`+`,`pos`],[`-`,`neg`]]:[];for(let[a,o]of i){let i=`${r.id.toLowerCase()}_${o}`,s=e.nl.controls[`vc_${i}_ilim`],c=t.mean[`i(vs_${i})`];s!==void 0&&c!==void 0&&(n[`${r.id}/${a}`]=ps(c,s))}}return n}function ll(e,t){let n={};for(let r of e.bench.instruments){if(r.kind!==`supply`&&r.kind!==`pbb509`)continue;let i=r.id.toLowerCase(),a=r.kind===`supply`?[[`A`,`a`,`A+`,`A-`],[`B`,`b`,`B+`,`B-`],[`5V`,`5v`,`5V+`,`5V-`]]:[[`+`,`pos`,`post:+`,`post:COM`],[`-`,`neg`,`post:-`,`post:COM`],[`5V`,`5v`,`post:5V`,`post:COM`]],o=e=>r.kind===`supply`?`${r.id}/${e}`:`${r.board}/${e}`;for(let[s,c,l,u]of a)n[`${r.id}/${s}`]={v:il(e,t,o(l))-il(e,t,o(u)),i:t.mean[`i(vs_${i}_${c})`]??0}}return n}var ul=class{#e;#t=[];#n=[];#r=[];#i=[];#a=null;#o=`open`;#s=!1;constructor(e){this.#e=e,e.addEventListener(`message`,e=>{if(this.#o!==`open`)return;let t=e.data;if(t.type===`starting`||t.type===`ready`){this.#a=t;for(let e of this.#i)e(t)}else if(this.#t.length===0)this.#n.push(t);else for(let e of this.#t)e(t)}),e.addEventListener(`error`,()=>{if(this.#o===`open`){this.#o=`failed`,e.terminate();for(let e of this.#r.splice(0))e()}})}send(e){this.#o===`open`&&this.#e.postMessage(JSON.stringify(e))}onMessage(e){this.#t.push(e);for(let t of this.#n.splice(0))e(t)}onStart(e){this.#i.push(e),this.#a&&e(this.#a)}onClose(e){this.#o===`failed`?e():this.#r.push(e)}get stalled(){return this.#s}fail(){if(this.#o===`open`){this.#o=`failed`,this.#s=!0,this.#e.terminate();for(let e of this.#r.splice(0))e()}}close(){this.#o===`open`&&(this.#o=`closed`,this.#e.terminate())}},dl={loadMs:2e4,quietMs:1e4},fl=class{#e=!1;#t=null;#n=null;#r=!1;#i=null;ready(e){this.#e=!0,this.#t!==null&&(this.#t=e)}sent(e,t){e.type===`load`?(this.#t=t,this.#n=null):e.type===`pause`?this.#r=!0:e.type===`resume`&&(this.#r=!1,this.#n!==null&&(this.#n=t))}got(e,t){e.type===`loaded`?(this.#t=null,this.#n=t):e.type===`error`?(this.#t=null,this.#n=null):this.#n!==null&&(this.#n=t)}tick(e){let t=this.#i;return this.#i=e,t!==null&&e-t>3e3?(this.#t!==null&&(this.#t=e),this.#n!==null&&(this.#n=e),!1):this.stalled(e)}stalled(e){return this.#e?this.#t===null?this.#r||this.#n===null?!1:e-this.#n>=dl.quietMs:e-this.#t>=dl.loadMs:!1}};function pl(e,t,n){return{send(r){t.sent(r,n()),e.send(r)},onMessage(r){e.onMessage(e=>{t.got(e,n()),r(e)})},...e.onClose?{onClose:t=>e.onClose(t)}:{}}}var ml=1006;function hl(e){return new Promise((t,n)=>{let r=new WebSocket(e),i=[],a=[],o=[],s=new Promise(e=>r.addEventListener(`close`,()=>e(),{once:!0})),c=!1,l=!1,u=!1,d=ml,f=e=>{if(!(!c||l||u)){l=!0,d=e;for(let e of o.splice(0))e(d)}},p=e=>{for(let t of[...i])try{t(e)}catch(e){console.error(`message listener failed`,e)}};r.addEventListener(`message`,e=>{let t;try{t=JSON.parse(String(e.data))}catch(e){console.error(`ignored a message that is not JSON`,e);return}i.length===0?a.push(t):p(t)}),r.addEventListener(`error`,()=>{c?(f(ml),r.close()):n(Error(`could not connect to ${e}`))}),r.addEventListener(`close`,e=>f(e.code)),r.addEventListener(`open`,()=>{c=!0,t({send(e){r.readyState===WebSocket.OPEN&&r.send(JSON.stringify(e))},onMessage(e){i.push(e);for(let e of a.splice(0))p(e)},onClose(e){l?e(d):o.push(e)},close(){return u=!0,r.close(),s}})},{once:!0})})}function gl(e,t){return{x:e.x*t.k+t.x,y:e.y*t.k+t.y}}function _l(e,t){return{x:(e.x-t.x)/t.k,y:(e.y-t.y)/t.k}}function vl(e,t,n=.5){let r=null,i=n*n;for(let n of t){let t=(n.x-e.x)**2+(n.y-e.y)**2;t<=i&&(r=n,i=t)}return r}function yl(e,t,n){let r=Math.min(80,Math.max(2,e.k*n)),i=r/e.k;return{k:r,x:t.x-(t.x-e.x)*i,y:t.y-(t.y-e.y)*i}}function bl(e,t){return e.rotation===90?{x:e.x-t.y,y:e.y+t.x}:{x:e.x+t.x,y:e.y+t.y}}function xl(e,t,n){let r=typeof n==`number`?{top:n,right:n,bottom:n,left:n}:n,i=Math.max(e.maxX-e.minX,1e-6),a=Math.max(e.maxY-e.minY,1e-6),o={w:t.w-r.left-r.right,h:t.h-r.top-r.bottom},s=Math.min(80,Math.max(2,Math.min(o.w/i,o.h/a))),c=r.left+o.w/2,l=r.top+o.h/2;return{k:s,x:c-(e.minX+e.maxX)/2*s,y:l-(e.minY+e.maxY)/2*s}}function Sl(e,t){return e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*t:e.deltaY}function Cl(e){return e>=9?`full`:e>=5?`mid`:`far`}function wl(e){let t=(-e%360+360)%360;return t>180?t-360:t}var Tl=1.5,El=1.2,Dl=.4,Ol=1e-6,kl=1.5;function Al(e){return[e.railsPerSide===0?0:-(e.railsPerSide+1),e.railsPerSide===2?13:e.railsPerSide===1?12:10]}function jl(e){let[t,n]=Al(e),r=-2.3000000000000003;return{minX:t-Tl-.5,minY:r,maxX:n+Tl+.5,maxY:r+e.rows-1+5.4-2*Dl}}function Ml(e){if(e.preset!==`pbb509`)return jl(e);let t=-4.7;return{minX:-8,minY:t,maxX:34,maxY:t+e.rows-1+5.4+4}}function Nl(e){let t=Ml(e.geometry),n=bl(e,{x:t.minX,y:t.minY}),r=bl(e,{x:t.maxX,y:t.maxY});return{minX:Math.min(n.x,r.x),minY:Math.min(n.y,r.y),maxX:Math.max(n.x,r.x),maxY:Math.max(n.y,r.y)}}function Pl(e,t){return Math.min(e.maxX,t.maxX)-Math.max(e.minX,t.minX)>Ol&&Math.min(e.maxY,t.maxY)-Math.max(e.minY,t.minY)>Ol}function Fl(e,t){let n=Nl(t);return e.find(e=>e.id!==t.id&&Pl(n,Nl(e)))?.id??null}var Il=e=>Math.round(e*10)/10;function Ll(e,t,n){let r=e.find(e=>e.id===t);if(!r)return n;let i=Math.round(n.x),a=Math.round(n.y),o=Nl({...r,x:i,y:a}),s=1/0,c=1/0,l=(e,t)=>Math.abs(t)<=kl&&Math.abs(t)<Math.abs(e)?t:e;for(let n of e){if(n.id===t)continue;let e=Nl(n);if(Math.min(o.maxY,e.maxY)-Math.max(o.minY,e.minY)>-1.5)for(let t of[e.maxX-o.minX,e.minX-o.maxX,e.minX-o.minX])s=l(s,t);if(Math.min(o.maxX,e.maxX)-Math.max(o.minX,e.minX)>-1.5)for(let t of[e.maxY-o.minY,e.minY-o.maxY,e.minY-o.minY])c=l(c,t)}return{x:Il(i+(Number.isFinite(s)?s:0)),y:Il(a+(Number.isFinite(c)?c:0))}}function Rl(e,t){return{[e.pins[0]]:[0,0],[e.pins[1]]:[0,t]}}function zl(e,t){return Object.fromEntries(e.pins.map((e,n)=>[e,[0,n*t]]))}function Bl(e,t,n){let r=e.package;switch(r.kind){case`axial`:case`radial`:return n?{[e.pins[0]]:[0,0],[e.pins[1]]:n}:Rl(e,t??r.span);case`led5mm`:case`pot3`:case`to92`:case`to220`:case`sip`:return zl(e,1);case`battery`:return Rl(e,3);case`bulb`:return Rl(e,2);case`dip`:return Object.fromEntries(e.pins.map((e,t)=>[e,t<r.pins/2?[0,t]:[2,r.pins-1-t]]));case`dip-switch`:return Object.fromEntries(e.pins.map((e,t)=>[e,[t<r.n?0:2,t%r.n]]));case`switch`:if(r.pins===2)return Rl(e,2);if(r.pins===3)return zl(e,1);if(r.pins===4)return Object.fromEntries(e.pins.map((e,t)=>[e,[t<2?0:2,t%2*2]]));if(r.pins===16)return Object.fromEntries(e.pins.map((e,t)=>[e,t<8?[0,t]:[2,15-t]]));throw Error(`no footprint for a ${r.pins}-pin switch`)}}function Vl([e,t],n){switch((n%360+360)%360){case 0:return[e,t];case 90:return[-t,e];case 180:return[-e,-t];case 270:return[t,-e];default:throw Error(`rotation must be 0, 90, 180 or 270, got ${n}`)}}function Hl(e,t,n,r){return Object.fromEntries(Object.entries(Bl(e,n,r)).map(([e,n])=>[e,Vl(n,t)]))}function Ul(e,t){return t===void 0?null:e.package.kind!==`axial`&&e.package.kind!==`radial`?`${e.name} has a fixed footprint: only two-lead parts take a lead span`:Number.isInteger(t)&&t>=1?null:`a lead span must be a whole number of rows, 1 or more`}function Wl(e){return 1/0}function Gl(e,t){if(t===void 0)return null;if(e.package.kind!==`axial`&&e.package.kind!==`radial`)return`${e.name} has a fixed footprint: only two-lead parts bend their leads`;if(!t.every(e=>Number.isInteger(e))||t[0]===0&&t[1]===0)return`a bent lead must end a whole number of holes away`;let n=Wl(e);return Math.hypot(t[0],t[1])<=n?null:`${e.name} leads reach ${n} holes at most`}function Kl([e,t]){return e===0?t>0?{rotation:0,span:t}:{rotation:180,span:-t}:t===0?e<0?{rotation:90,span:-e}:{rotation:270,span:e}:{rotation:0,lead:[e,t]}}function ql(e){if(!e.lead)return{turn:e.rotation,span:e.span};let[t,n]=e.lead;return{turn:((e.rotation+Math.atan2(-t,n)*180/Math.PI)%360+360)%360,span:Math.hypot(t,n)}}var Jl=new Map;function Yl(e,t){let n=`${e}|${t.preset}|${t.rows}|${t.railsPerSide}|${t.splitRails}`,r=Jl.get(n);return r||(r=new Map(Mo(e,t).map(e=>[`${e.x},${e.y}`,e.id])),Jl.set(n,r)),r}function Xl(e,t,n,r,i,a){let o=t.indexOf(`/`);if(o<1)return null;let s=t.slice(0,o),c=Yl(s,r),l=Mo(s,r).find(e=>e.id===t);if(!l)return null;let u={};for(let[t,[r,o]]of Object.entries(Hl(e,n,i,a))){let e=c.get(`${l.x+r},${l.y+o}`);if(e===void 0)return null;u[t]=e}return u}var Zl=[0,180],Ql=e=>{let t=/\/\d+([a-j])$/.exec(e);return t?t[1]<=`e`?`L`:`R`:null};function $l(e,t){let n=e.pins.length/2,r=e.pins.map(e=>Ql(t[e])),i=r[0];return i!==null&&r.every((e,t)=>e===(t<n?i:i===`L`?`R`:`L`))}function eu(e,t,n,r,i,a){if(e.package.kind===`dip`&&!Zl.includes((n%360+360)%360))return null;let o=Xl(e,t,n,r,i,a);return o&&e.package.kind===`dip`&&!$l(e,o)?null:o}function tu(e,t){return(t+(e.package.kind===`dip`?180:90))%360}function nu(e){if(e.pins.includes(`w`))return`RV`;let t={resistor:`R`,inductor:`L`,ldr:`LDR`,"ntc-10k":`RT`,"speaker-8r":`LS`,bpw34:`D`};return t[e.id]?t[e.id]:e.id.startsWith(`cap-`)?`C`:{Diode:`D`,LED:`LED`,Lamp:`LA`,Source:`BT`,Switch:`SW`,"Op-amp":`U`}[e.category]??`U`}function ru(e,t){let n=new Set([...t].map(e=>e.toLowerCase())),r=1;for(;n.has(`${e}${r}`.toLowerCase());)r++;return`${e}${r}`}var iu=[0,90,180,270],au=(e,t)=>e.parts.find(e=>e.id===t),ou=e=>P(e).pins,su=.3;function cu(e){let t=N[e];if(t)return t;let n=Gi.find(t=>t.id===e);return n?`${n.name}: ${n.reason}`:`unknown part "${e}"`}function lu(e){return{...Object.fromEntries(e.params.map(e=>[e.name,e.nominal])),...Object.fromEntries(e.controls.map(e=>[e.name,e.initial]))}}var uu=e=>Number.isFinite(e.x)&&Number.isFinite(e.y),du=e=>`Boards can sit edge to edge but cannot overlap: ${e} is in the way.`;function fu(e){if(!e)return`a custom board needs its rows, rails per side and split rails`;if(typeof e.splitRails!=`boolean`)return`split rails must be on or off`;let t={preset:`custom`,rows:e.rows,railsPerSide:e.railsPerSide,splitRails:e.splitRails};try{Do(t)}catch(e){return e.message}return t}function pu(e,t,n,r,i={span:t.span,lead:t.lead}){let a=P(t.partId),{span:o,lead:s}=i,c=e.boards.find(e=>n.startsWith(`${e.id}/`));if(!c)return`no board holds hole ${n}`;if(a.package.kind===`dip`&&!Zl.includes(r))return`${a.name} turns 0 or 180 only, got ${r}`;if(o!==void 0&&s!==void 0)return`a part has a lead span or a bent lead, not both`;let l=Ul(a,o)??Gl(a,s);if(l)return l;let u=eu(a,n,r,c.geometry,o,s);if(!u)return a.package.kind===`dip`&&Xl(a,n,r,c.geometry)?`${a.name} must straddle the centre channel: pin 1 in column e (or f when turned)`:`${a.name} does not fit there: a pin would hang off the board`;t.pins=u,t.rotation=r;let d=a.package;return o===void 0||(d.kind===`axial`||d.kind===`radial`)&&o===d.span?delete t.span:t.span=o,s===void 0?delete t.lead:t.lead=[s[0],s[1]],null}function mu(e,t,n){let r=structuredClone(e),i=e=>({error:e}),a=e=>au(r,e);switch(t.op){case`addBoard`:{let e=t.preset===`custom`?fu(t.geometry):Eo(t.preset);if(typeof e==`string`)return i(e);if(!uu(t.at))return i(`a board position must be two numbers`);let n=ru(`B`,r.boards.map(e=>e.id)),a={id:n,geometry:e,x:t.at.x,y:t.at.y,rotation:0},o=Fl(r.boards,a);if(o)return i(du(o));r.boards.push(a),t.preset===`pbb509`&&r.instruments.push({kind:`pbb509`,id:ru(`PBB`,r.instruments.map(e=>e.id)),board:n,on:!1,vPos:su,vNeg:su});break}case`moveBoard`:{let e=r.boards.find(e=>e.id===t.id);if(!e)return i(`no board ${t.id}`);if(!uu(t.at))return i(`a board position must be two numbers`);e.x=t.at.x,e.y=t.at.y;let n=Fl(r.boards,e);if(n)return i(du(n));break}case`rotateBoard`:{let e=r.boards.find(e=>e.id===t.id);if(!e)return i(`no board ${t.id}`);let n=Ml(e.geometry),a=(n.minX+n.maxX)/2,o=(n.minY+n.maxY)/2,s=Math.round(a+o),c=Math.round(o-a);e.rotation===0?(e.rotation=90,e.x+=s,e.y+=c):(e.rotation=0,e.x-=s,e.y-=c);let l=Fl(r.boards,e);if(l)return i(du(l));break}case`deleteBoard`:{if(!r.boards.some(e=>e.id===t.id))return i(`no board ${t.id}`);let e=e=>e.startsWith(`${t.id}/`),n=new Set(r.parts.filter(t=>Object.values(t.pins).some(e)).map(e=>e.id)),a=t=>t!==null&&(e(t)||t.includes(`#`)&&n.has(t.slice(0,t.indexOf(`#`))));r.boards=r.boards.filter(e=>e.id!==t.id),r.parts=r.parts.filter(e=>!n.has(e.id)),r.wires=r.wires.filter(e=>!a(e.a)&&!a(e.b)),r.instruments=r.instruments.filter(e=>e.kind!==`pbb509`||e.board!==t.id);for(let e of r.instruments){if(e.kind===`dmm`)for(let t of[`red`,`black`])a(e.leads[t])&&(e.leads[t]=null);if(e.kind===`scope`)for(let t of e.ch)for(let e of[`tip`,`clip`])a(t[e])&&(t[e]=null)}break}case`addPart`:{let e=cu(t.partId);if(typeof e==`string`)return i(e);if(!iu.includes(t.rotation))return i(`rotation must be 0, 90, 180 or 270, got ${t.rotation}`);if(t.id!==void 0){if(!/^[A-Za-z][A-Za-z0-9_]*$/.test(t.id))return i(`"${t.id}" is not a part name: letters, digits and _, starting with a letter`);if(r.parts.some(e=>e.id.toLowerCase()===t.id?.toLowerCase()))return i(`there is already a part ${t.id}`)}let a=lu(e),o={id:t.id??ru(nu(e),r.parts.map(e=>e.id)),partId:e.id,pins:{},rotation:0,params:a,actual:uo(e,a,n),damaged:!1},s=pu(r,o,t.pin1,t.rotation,{span:t.span,lead:t.lead});if(s)return i(s);r.parts.push(o);break}case`move`:case`rotate`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);let n=P(e.partId),o=t.op===`rotate`&&n.package.kind===`dip`?n.pins[n.pins.length/2]:n.pins[0],s=t.op===`move`?t.pin1:e.pins[o],c=t.op===`move`&&t.span!==void 0?{span:t.span}:void 0,l=pu(r,e,s,t.op===`move`?e.rotation:tu(n,e.rotation),c);if(l)return i(l);break}case`bend`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);let n=P(e.partId);if(n.package.kind!==`axial`&&n.package.kind!==`radial`)return i(`${n.name} has a fixed footprint: only two-lead parts bend their leads`);let[o,s]=n.pins;if(t.pin!==o&&t.pin!==s)return i(`${n.name} has no pin ${t.pin}`);let c=t.pin===o?t.to:e.pins[o],l=t.pin===o?e.pins[s]:t.to;if(c===l)return i(`both leads cannot go in one hole`);let u=r.boards.find(e=>c.startsWith(`${e.id}/`));if(!u||!l.startsWith(`${u.id}/`))return i(`both leads must go in holes on the same board`);let d=e=>Mo(u.id,u.geometry).find(t=>t.id===e),f=d(c),p=d(l);if(!f||!p)return i(`no hole ${f?l:c} on ${u.id}`);let{rotation:m,...h}=Kl([p.x-f.x,p.y-f.y]),g=pu(r,e,c,m,h);if(g)return i(g);break}case`delete`:if(a(t.id)){r.parts=r.parts.filter(e=>e.id!==t.id),r.wires=r.wires.filter(e=>!e.a.startsWith(`${t.id}#`)&&!e.b.startsWith(`${t.id}#`));let e=e=>e?.startsWith(`${t.id}#`)??!1;for(let t of r.instruments){if(t.kind===`dmm`)for(let n of[`red`,`black`])e(t.leads[n])&&(t.leads[n]=null);if(t.kind===`scope`)for(let n of t.ch)for(let t of[`tip`,`clip`])e(n[t])&&(n[t]=null)}}else if(r.wires.some(e=>e.id===t.id))r.wires=r.wires.filter(e=>e.id!==t.id);else return i(`nothing to delete with id ${t.id}`);break;case`wire`:if(t.a===t.b)return i(`a wire needs two different ends`);r.wires.push({id:ru(`W`,r.wires.map(e=>e.id)),a:t.a,b:t.b,color:t.color});break;case`setParam`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);let r=P(e.partId);if(!Number.isFinite(t.value))return i(`${t.name} must be a number`);let o=r.controls.find(e=>e.name===t.name),s=r.params.find(e=>e.name===t.name);if(!o&&!s)return i(`${r.name} has no setting ${t.name}`);if(s&&(s.min!==void 0&&t.value<s.min||s.max!==void 0&&t.value>s.max))return i(`${t.name} must be within ${s.min??`-inf`} to ${s.max??`inf`}`);e.params[t.name]=o?Math.min(o.max??1/0,Math.max(o.min??-1/0,t.value)):t.value,o||(e.actual=uo(r,e.params,n));break}case`setActual`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);if(!P(e.partId).params.some(e=>e.name===t.name))return i(`${P(e.partId).name} has no value ${t.name}`);if(!Number.isFinite(t.value)||t.value<=0)return i(`${t.name} must be a positive number`);e.actual[t.name]=t.value;break}case`replace`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);e.damaged=!1,e.actual=uo(P(e.partId),e.params,n);break}case`setIdeal`:r.ideal=t.on;break;case`setLead`:case`setMode`:case`setRange`:case`setRedJack`:case`replaceFuse`:{let e=r.instruments.find(e=>e.id===t.id);if(e?.kind!==`dmm`)return i(`no DMM ${t.id}`);if(t.op===`setLead`){if(t.to?.startsWith(`${e.id}/`))return i(`a ${e.id} lead cannot go into its own jacks`);e.leads[t.lead]=t.to}else if(t.op===`setMode`)e.mode=t.mode,e.range=`auto`;else if(t.op===`setRange`){if(t.range!==`auto`&&!(Number.isFinite(t.range)&&t.range>0))return i(`a range must be auto or a positive number`);e.range=t.range}else t.op===`setRedJack`?e.redJack=t.jack:e.fuseBlown=!1;break}case`setProbe`:case`setProbeX`:{let e=r.instruments.find(e=>e.id===t.id);if(e?.kind!==`scope`)return i(`no scope ${t.id}`);if(t.ch!==0&&t.ch!==1)return i(`a scope has channels 0 and 1`);t.op===`setProbe`?e.ch[t.ch][t.end]=t.to:e.ch[t.ch].probe=t.x;break}}let o;try{o=es(r,ou)}catch(e){return i(e.message)}return o.length>0?i(o.join(`; `)):{bench:r}}function hu(e,t){let n=structuredClone(t);for(let t of n.parts){let n=au(e,t.id);if(n&&n.partId===t.partId)for(let e of P(t.partId).controls)e.name in n.params&&(t.params[e.name]=n.params[e.name])}return n.instruments=n.instruments.map(t=>{let n=e.instruments.find(e=>e.id===t.id&&e.kind===t.kind);if(t.kind===`supply`&&n?.kind===`supply`)return gu({...t,on:n.on,out:structuredClone(n.out)},n);if(t.kind===`pbb509`&&n?.kind===`pbb509`)return{...t,on:n.on,vPos:n.vPos,vNeg:n.vNeg};if(t.kind===`dmm`&&n?.kind===`dmm`)return gu(t,n);if(t.kind===`scope`&&n?.kind===`scope`){let e=t.ch.map((e,t)=>({...e,on:n.ch[t].on,vdiv:n.ch[t].vdiv,pos:n.ch[t].pos}));return gu({...t,ch:e,sdiv:n.sdiv,mode:n.mode,trigger:{...n.trigger},run:n.run,...n.single?{single:!0}:{}},n)}return t.kind===`fgen`&&n?.kind===`fgen`?gu({...n},n):t}),n}function gu(e,t){let{x:n,y:r,...i}=e;return t.x===void 0||t.y===void 0?i:{...i,x:t.x,y:t.y}}var _u=class{#e=[];#t=[];#n=null;get canUndo(){return this.#e.length>0}get canRedo(){return this.#t.length>0}do(e,t,n){let r=mu(e,t,n);return`error`in r?r.error:(this.#e.push(e),this.#t=[],this.#n=r.bench,r.bench)}rollback(){this.#n=this.#e.pop()??null}undo(){let e=this.#e.pop();return e?(this.#n&&this.#t.push(this.#n),this.#n=e,e):null}redo(){let e=this.#t.pop();return e?(this.#n&&this.#e.push(this.#n),this.#n=e,e):null}clear(){this.#e=[],this.#t=[],this.#n=null}},vu=Symbol.for(`preact-signals`);function yu(){if(wu>1)wu--;else{var e,t=!1;for((function(){var e=Ou;for(Ou=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();Cu!==void 0;){var n=Cu;for(Cu=void 0,Tu++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Mu(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(Tu=0,wu--,t)throw e}}function bu(e){if(wu>0)return e();Du=++Eu,wu++;try{return e()}finally{yu()}}var xu,V=void 0;function Su(e){var t=V,n=xu;V=void 0,xu=void 0;try{return e()}finally{V=t,xu=n}}var Cu=void 0,wu=0,Tu=0,Eu=0,Du=0,Ou=void 0,ku=0;function Au(e){if(V!==void 0){var t=e.n;if(t===void 0||t.t!==V)return t={i:0,S:e,p:V.s,n:void 0,t:V,e:void 0,x:void 0,r:t},V.s!==void 0&&(V.s.n=t),V.s=t,e.n=t,32&V.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=V.s,t.n=void 0,V.s.n=t,V.s=t),t}}function ju(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}ju.prototype.brand=vu,ju.prototype.h=function(){return!0},ju.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?Su(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},ju.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&Su(function(){var e;(e=t.Z)==null||e.call(t)}))}},ju.prototype.subscribe=function(e){var t=this;return Vu(function(){var n=t.value;Su(function(){return e(n)})},{name:`sub`})},ju.prototype.valueOf=function(){return this.value},ju.prototype.toString=function(){return this.value+``},ju.prototype.toJSON=function(){return this.value},ju.prototype.peek=function(){var e=this;return Su(function(){return e.value})},Object.defineProperty(ju.prototype,"value",{get:function(){var e=Au(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Tu>100)throw Error(`Cycle detected`);(function(e){wu!==0&&Tu===0&&e.l!==Du&&(e.l=Du,Ou={S:e,v:e.v,i:e.i,o:Ou})})(this),this.v=e,this.i++,ku++,wu++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{yu()}}}});function H(e,t){return new ju(e,t)}function Mu(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Nu(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Pu(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function Fu(e,t){ju.call(this,void 0,t),this.x=e,this.s=void 0,this.g=ku-1,this.f=4}Fu.prototype=new ju,Fu.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===ku))return!0;if(this.g=ku,this.f|=1,this.i>0&&!Mu(this))return this.f&=-2,!0;var e=V;try{Nu(this),V=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return V=e,Pu(this),this.f&=-2,!0},Fu.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}ju.prototype.S.call(this,e)},Fu.prototype.U=function(e){if(this.t!==void 0&&(ju.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},Fu.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(Fu.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=Au(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function Iu(e,t){return new Fu(e,t)}function Lu(e){var t=e.j;if(e.j=void 0,typeof t==`function`){wu++;var n=V;V=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,Ru(e),t}finally{V=n,yu()}}}function Ru(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,Lu(e)}function zu(e){if(V!==this)throw Error(`Out-of-order effect`);Pu(this),V=e,this.f&=-2;try{8&this.f&&Ru(this)}finally{yu()}}function Bu(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,xu&&xu.push(this)}Bu.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.j=t)}finally{e()}},Bu.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,Lu(this),Nu(this),wu++;var e=V;return V=this,zu.bind(this,e)},Bu.prototype.N=function(){2&this.f||(this.f|=2,this.u=Cu,Cu=this)},Bu.prototype.d=function(){this.f|=8,1&this.f||Ru(this)},Bu.prototype.dispose=function(){this.d()};function Vu(e,t){var n=new Bu(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var Hu,Uu,Wu=typeof window<`u`&&!!window.__PREACT_SIGNALS_DEVTOOLS__,Gu=[];Vu(function(){Hu=this.N})();function Ku(t,n){e[t]=n.bind(null,e[t]||function(){})}function qu(e){if(Uu){var t=Uu;Uu=void 0,t()}Uu=e&&e.S()}function Ju(e){var t=this,r=e.data,i=Xu(r);i.name=`ReactiveDom`,i.value=r;var a=B(function(){for(var e=t,r=t.__v;r=r.__;)if(r.__c){r.__c.__$f|=4;break}var a=Iu(function(){var e=i.value.value;return e===0?0:!0===e?``:e||``}),o=Iu(function(){return!Array.isArray(a.value)&&!n(a.value)}),s=Vu(function(){if(this.N=$u,o.value){var t=a.value;e.__v&&e.__v.__e&&e.__v.__e.nodeType===3&&(e.__v.__e.data=t)}}),c=t.__$u.d;return t.__$u.d=function(){s(),c.call(this)},[o,a]},[]),o=a[0],s=a[1];return o.value?s.peek():s.value}Ju.displayName=`ReactiveTextNode`,Object.defineProperties(ju.prototype,{constructor:{configurable:!0,value:y(x,null).constructor},type:{configurable:!0,value:Ju},props:{configurable:!0,get:function(){var e=this;return{data:{get value(){return e.value}}}}},__b:{configurable:!0,value:1}}),Ku(`__b`,function(e,t){if(qu(),typeof t.type==`string`){var n,r=t.props;for(var i in r)if(i!==`children`){var a=r[i];a instanceof ju&&(n||(t.__np=n={}),n[i]=a,r[i]=a.peek())}}e(t)}),Ku(`__r`,function(e,t){if(e(t),t.type!==x){qu();var n,r=t.__c;r&&(r.__$f&=-2,(n=r.__$u)===void 0&&(r.__$u=n=function(e,t){var n;return Vu(function(){n=this},{name:t}),n.c=e,n}(function(e){return function(){var t;Wu&&((t=this.y)==null||t.call(this)),e.__$f|=1,e.setState({})}}(r),typeof t.type==`function`?t.type.displayName||t.type.name:``))),qu(n)}}),Ku(`__e`,function(e,t,n,r){qu(),e(t,n,r)}),Ku(`diffed`,function(e,t){qu();var n;if(typeof t.type==`string`&&(n=t.__e)){var r=t.__np,i=t.props,a=n.U;if(a)for(var o in a){var s=a[o];s===void 0||r&&o in r||(s.d(),a[o]=void 0)}if(r)for(var c in a||(a={},n.U=a),r){var l=a[c],u=r[c];l===void 0?(l=Yu(n,c,u,i),a[c]=l):l.o(u,i)}}e(t)});function Yu(e,t,n,r){var i=t in e&&e.ownerSVGElement===void 0,a=H(n);return{o:function(e,t){a.value=e,r=t},d:Vu(function(){this.N=$u;var n=a.value.value;r[t]!==n&&(r[t]=n,i?e[t]=n:n!=null&&(!1!==n||t[4]===`-`)?e.setAttribute(t,n):e.removeAttribute(t))})}}Ku(`unmount`,function(e,t){if(typeof t.type==`string`){var n=t.__e;if(n){var r=n.U;if(r)for(var i in n.U=void 0,r){var a=r[i];a&&a.d()}}var o=t.__np;if(o){var s=t.props;for(var c in o)s[c]=o[c]}t.__np=void 0}else{var l=t.__c;if(l){l.__$f|=8;var u=l.__$u;u&&(l.__$u=void 0,u.d())}}e(t)}),Ku(`__h`,function(e,t,n,r){r<3&&(t.__$f|=2),e(t,n,r)}),S.prototype.shouldComponentUpdate=function(e,t){if(this.__R)return!0;var n=this.__$u,r=n&&n.s!==void 0;for(var i in t)return!0;if(this.__f||typeof this.u==`boolean`&&!0===this.u){var a=2&this.__$f;if(!(r||a||4&this.__$f)||1&this.__$f)return!0}else if(!(r||4&this.__$f)||3&this.__$f)return!0;for(var o in e)if(o!==`__source`&&e[o]!==this.props[o])return!0;for(var s in this.props)if(!(s in e))return!0;return!1};function Xu(e,t){return B(function(){return H(e,t)},[])}var Zu=function(e){queueMicrotask(function(){queueMicrotask(e)})};function Qu(){bu(function(){for(var e;e=Gu.shift();)Hu.call(e)})}function $u(){Gu.push(this)===1&&(e.requestAnimationFrame||Zu)(Qu)}var ed=`could not restore the previous circuit: `,td=/\(after an earlier error: (.*)\)$/s,nd=[[/timestep too small/i,`its voltages would not settle (often two sources wired against each other)`],[/singular matrix/i,`part of it has no single solution (often a loop of sources, or a source shorted by a wire)`],[/^netlist rejected/i,`it contains a line the simulator does not accept`],[/^\s*error\b|is not a valid .* instance line|no such device|unknown (device|model|subckt)/i,`one of its parts could not be read`],[/ngspice worker crashed|ngspice exited/i,`the simulator engine stopped`],[/simulation stopped at t =|simulation\(s\) aborted/i,`the run stopped before it should have`]];function rd(e){let t=td.exec(e);return t?rd(t[1]):nd.find(([t])=>t.test(e))?.[1]??`something went wrong in the simulator`}function id(e,t){return e===`connection lost`?{headline:`The connection to the simulator was lost.`,details:null}:e.startsWith(`The simulator could not start`)?{headline:`The simulator could not start. Reload the page to try again.`,details:e}:e.startsWith(ed)?{headline:`The simulator stopped and could not restart this circuit: ${rd(e.slice(40))}.`,details:e}:t?{headline:`The simulator could not run this circuit: ${rd(e)}.`,details:e}:{headline:`The simulator hit a problem with this circuit and restarted it.`,details:e}}var ad=`The simulator stopped answering and was restarted.`;function od(e){let t=[...new Set(e.parts.flatMap(e=>{let t=Object.hasOwn(N,e.partId)?N[e.partId]:void 0;return t?.custom?[t.name]:[]}))];return t.length?`One of the parts added by others may be the cause: ${ld(t)}.`:``}var sd=/^hole (\S+) used by (.+) and by (.+)$/;function cd(e){let t=/^(\S+) pin \S+$/.exec(e);return t?t[1]:/^W\d+$/.test(e)?`wire ${e}`:e.includes(` `)?`the ${e}`:e}var ld=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`;function ud(e){if(e===`not connected to the simulator yet`)return`The simulator is still starting. Try again in a moment.`;let t=e.split(`; `);if(t.some(e=>/^wire \S+ has both ends in hole /.test(e)))return`A wire needs two different holes.`;let n=t.map(e=>sd.exec(e));if(n.every(e=>e!==null)){let e=new Map;for(let t of n){let n=`${cd(t[2])} and ${cd(t[3])}`;e.set(n,[...e.get(n)??[],t[1]])}return`One part or wire per hole: ${[...e].map(([e,t])=>`${e} would share ${ld(t)}`).join(`; `)}.`}let r=e.charAt(0).toUpperCase()+e.slice(1);return/[.!?]$/.test(r)?r:`${r}.`}var dd=[{description:`Virtual lab bench`,accept:{"application/json":[`.json`]}}],fd=()=>window,pd=e=>e instanceof DOMException&&e.name===`AbortError`,md={description:dd[0].description,mime:`application/json`,ext:`.json`},hd={description:`Part file`,mime:`text/plain`,ext:`.txt`},gd=[{description:`Part file or SPICE model`,accept:{"text/plain":[`.txt`,`.lib`,`.sub`,`.cir`,`.mod`,`.inc`,`.spi`,`.ckt`,`.mdl`]}}];async function _d(e,t,n=md){let{showSaveFilePicker:r}=fd();if(r)try{let r=[{description:n.description,accept:{[n.mime]:[n.ext]}}],i=await(await fd().showSaveFilePicker({suggestedName:t,types:r})).createWritable();return await i.write(e),await i.close(),!0}catch(e){if(pd(e))return!1;throw e}let i=URL.createObjectURL(new Blob([e],{type:n.mime})),a=document.createElement(`a`);return a.href=i,a.download=t,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e4),!0}async function vd(e=dd){let{showOpenFilePicker:t}=fd();if(t)try{let[t]=await fd().showOpenFilePicker({types:e,multiple:!1});return await(await t.getFile()).text()}catch(e){if(pd(e))return null;throw e}return new Promise((t,n)=>{let r=document.createElement(`input`);r.type=`file`,r.accept=e.flatMap(e=>Object.entries(e.accept).flatMap(([e,t])=>[...t,e])).join(`,`),r.addEventListener(`change`,()=>{let e=r.files?.[0];e?e.text().then(t,n):t(null)}),r.addEventListener(`cancel`,()=>t(null)),r.click()})}var yd=4,bd=[.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10],xd=[1e-7,2e-7,5e-7,1e-6,2e-6,5e-6,1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1],Sd=(e,t,n)=>Math.min(n,Math.max(t,e));function Cd(e,t,n){let r={ch:[null,null],xy:null,age:null},i=e.window(e.seconds);if(!(i.step>0))return r;let a=Math.max(1,Math.round(10*t.sdiv/i.step)),o=[0,1].map(e=>t.ch[e].on?i.ch[e]??null:null),s=(e,r)=>{let i=t.ch[e];return(n?r:Vc(r,i.vdiv))/i.vdiv+i.pos};if(t.mode===`XY`){let[e,t]=o;if(!e||!t)return r;let n=Math.min(a,e.length),i=e.length-n,c=new Float32Array(2*n),l=new Float32Array(n);for(let r=0;r<n;r++)c[2*r]=Sd(5+s(0,e[i+r]),0,10),c[2*r+1]=Sd(s(1,t[i+r]),-4,yd),l[r]=n>1?(n-1-r)/(n-1):0;return{ch:[null,null],xy:c,age:l}}let c=o.find(e=>e!==null)?.length??0,l=o[t.trigger.source],u=l&&c>=a?Hc(l,t.trigger.level,t.trigger.slope,0,c-a+1):-1;if(u<0&&!t.trigger.auto)return r;let d=u>=0?u:Math.max(0,c-a),f=Math.min(a,c-d);return{ch:o.map((e,n)=>{if(!e)return null;let r=new Float32Array(2*f);for(let a=0;a<f;a++)r[2*a]=a*i.step/t.sdiv,r[2*a+1]=Sd(s(n,e[d+a]),-4,yd);return r}),xy:null,age:null}}var wd=e=>String(Number(e.toPrecision(3))),Td=e=>Math.abs(e)<1?`${wd(e*1e3)}mV`:`${wd(e)}V`,Ed=e=>e<1e-6*(1-1e-9)?`${wd(e*1e9)}ns`:e<.001?`${wd(e*1e6)}µs`:e<1?`${wd(e*1e3)}ms`:`${wd(e)}s`,Dd=`vlab circuit 1
board half
# a 555 blinking an LED about 1.4 times a second
U1     ne555                 GND=gnd TRIG=thr OUT=out RESET=vcc CONT=cont THRES=thr DISCH=dis VCC=vcc
RA     resistor          10k   a=vcc b=dis
RB     resistor          47k   a=dis b=thr
C1     cap-electrolytic  10u   p=thr n=gnd
C2     cap-ceramic       10n   a=cont b=gnd
R1     resistor          470   a=out b=led
D1     led-red                 a=led k=gnd
SUP1   supply            A=9V  A+=vcc A-=gnd GND=gnd
SCOPE1 scope   time=200ms      CH1=out CH2=thr GND=gnd
DMM1   dmm               DCV   red=thr black=gnd
`,Od={trimmer:`w is the wiper: position=1 puts it at a, 0 at b`,"panel-pot":`w is the wiper: position=1 puts it at a, 0 at b`,"led-rgb-cc":`r, g, b are the anodes, k the shared cathode`,"led-bicolor":`red lights with a positive, green with k positive`,"toggle-spst":`state=1 joins a and b`,"toggle-spdt":`state=0 joins c to a, 1 joins c to b`,"toggle-3pos":`position=-1 joins c to a, 0 is off, 1 joins c to b`,pushbutton:`pressed=1 joins a and b`,tactile:`1-2 and 3-4 are joined inside; pressed=1 joins all four`,"dip-switch-4":`switch sN joins aN to bN`,"dip-switch-8":`switch sN joins aN to bN`,"quad-dpst":`switch sN joins sNa1 to sNb1 and sNa2 to sNb2`};function kd(e){let t=Ee(e);return e.min!==void 0&&e.max!==void 0?`${j(e.min,t,!0)} to ${j(e.max,t,!0)}`:``}function Ad(e){let t=[];for(let n of e.controls){let{lo:r,hi:i,steps:a}=De(e.id,n),o=`${a?a.join(`, `).replace(/, (\S+)$/,` or $1`):`${j(r,``)} to ${j(i,``)}`} (default ${j(n.initial,``)})`,s=t.find(e=>e.values===o);s?s.names.push(n.name):t.push({names:[n.name],values:o})}return t.map(e=>e.names.length===1?`${e.names[0]}=${e.values}`:`${e.names.map(e=>`${e}=`).join(`, `)} each ${e.values}`)}function jd(e){return`pins: ${e.pinNames?e.pins.map(t=>Oe(e,t)===t?t:`${t} ${Oe(e,t)}`).join(`, `):e.pins.join(` `)}${e.optionalPins?.length?` (${e.optionalPins.join(`, `).replace(/, (\S+)$/,` and $1`)} may be left out)`:``}`}function Md(e){let t=[`${e.id} — ${e.name}`,jd(e)];return Od[e.id]&&t.push(Od[e.id]),e.params.forEach((n,r)=>{let i=Ee(n),a=`default ${j(n.nominal,i,!0)}`;r===0?t.push(`value${e.category===`Passive`?``:` (optional)`}: ${n.name}, ${kd(n)}${e.category===`Passive`?``:`, ${a}`}`):t.push(`${n.name}=${kd(n)} (${a})`)}),t.push(...Ad(e)),`- ${t.join(`; `)}`}function Nd(){let e=[],t=Object.values(N).filter(e=>!e.custom);for(let n of new Set(t.map(e=>e.category)))e.push(`${n}:`,...t.filter(e=>e.category===n).map(Md));return Gi.length&&e.push(`Not available yet: ${Gi.map(e=>`${e.id} (${e.name})`).join(`, `)}.`),e}var Pd=e=>j(e,`V`,!0),Fd=e=>String(Number(e.toFixed(2)));function Id(){let e=e=>j(e,`s`,!0);return[`- SUP1 supply — the bench supply. Settings: A= and B= volts, 0 to ${Pd(30)} (needed for an output in use); Alim= and Blim= amps, up to ${j(1,`A`,!0)} (default 0.5A); off (default on). Terminals: A+ A- and B+ B- (two outputs that float: join the minus to your ground net), 5V+ 5V- (a fixed 5 V that floats too), GND (earth).`,`- PBB1 pbb509 — the PBB-509 board's own supply, only with pbb509 in the board line. Settings: pos= volts, ${Fd(Os[0])} to ${Fd(Os[1])}; neg= volts, ${Fd(ks[0])} to ${Fd(ks[1])}; off. Terminals: + - COM 5V. pos, neg and 5V are measured from COM: join COM to your ground net.`,`- DMM1 dmm, DMM2 dmm — two meters. Settings: the dial, one of DCV ACV DCA ACA OHM DIODE (needed); range= (default auto). Terminals: red black. On DCA and ACA the meter reads current: put it in series (its red lead goes in the mA jack).`,`- SCOPE1 scope — a two-channel scope. Settings: time= per division, ${e(xd[0])} to ${e(xd[xd.length-1])}; v1= and v2= volts per division, ${Pd(bd[0])} to ${Pd(bd[bd.length-1])}; each a 1-2-5 step (200ms, 5mV). Terminals: CH1 CH2, and GND for both ground clips.`,`- FG1 generator — a function generator. Settings: the wave (sine, square or triangle), the frequency (${.3*Ko[0]}Hz to ${j(3*Ko[Ko.length-1],`Hz`,!0)}) and the amplitude (0.02Vpp to 20Vpp), written without names, then offset= volts (-10 to 10) and duty= (20% to 80%) if needed. Terminals: OUT OUT_GND TTL TTL_GND. Like: FG1 generator sine 1kHz 2Vpp OUT=in OUT_GND=gnd`]}var Ld=12e3,Rd=`If the circuit needs a part that is not listed, ask the student to add it to the Virtual Lab first.`,zd=`Also added in this browser, not on the bench (to use one, ask the student to put it on the bench and copy these instructions again):`;function Bd(e,t,n){let r=e.length?[`Parts added by people, on the bench now:`,...e.map(Md)]:[],i=t.length-n,a=t.slice(0,n).map(e=>`${e.id} (${e.name})`).join(`, `);return n>0?r.push(`${zd} ${a}${i?`, and ${i} more added parts: ask the student for their ids.`:`.`}`):i>0&&r.push(`${zd} ${i} added parts: ask the student for their ids.`),[...r,Rd]}function Vd(e){let t=new Set(e?.parts.map(e=>e.partId)??[]),n=ya().filter(e=>t.has(e.id)),r=ya(`added`).filter(e=>!t.has(e.id)),i=r.length,a=Hd(Bd(n,r,i));for(;a.length>=Ld&&i>0;)a=Hd(Bd(n,r,--i));return a}function Hd(e){return[`You are helping a student build a circuit in the Virtual Lab, a breadboard simulator in the browser.`,``,`HOW TO ANSWER`,`When the student describes a circuit, answer with only a circuit file, in one code block. The student pastes it into the lab, which places the parts and wires them on a breadboard. Explain things only if the student asks.`,``,`THE FORMAT`,`- The first line is: vlab circuit 1`,`- Then, if you like, a board line: board and one or more of half, full and pbb509, left to right (board full pbb509). Without it the lab uses a half board, or a full one if the circuit needs it.`,`- Then one line per part: name part-id value setting=value pin=net ... The value comes right after the part id. Parts with no value take none.`,`- Then one line per instrument in use (see INSTRUMENTS). Leave out an instrument that is not used, and give only the terminals in use.`,`- # starts a comment.`,`- A name is letters, digits and _, starting with a letter (R1, U2, LEDGO), used once.`,`- A net is a name you choose (vcc, out, gnd). Everything on the same net is joined. A net's name means nothing by itself: what it is connected to makes it a supply or a ground.`,`- Give every pin of every part exactly once. Write pin=nc for a pin that is not used. Every net must join at least two pins or terminals, or the lab takes it as a typing mistake.`,`- Never give breadboard holes, rows or wires, only nets. The lab places everything.`,`- Use only the part ids below. Chips take their pin names or numbers (TRIG=thr or 2=thr). On two-lead parts a is the anode and k the cathode; p is plus and n minus.`,`- Values: a number, a prefix and a unit if you like, with no space: 4.7k, 100n, 10u, 2.2M, 9V, 1kHz. Prefixes: p n u m k M G, and meg for M. m is milli and M is mega: 1M is a million ohms, 1m a thousandth. Kilo is a small k (10k); a capital K is kelvin.`,`- Earth: the supply's GND, the scope's GND and the generator's OUT_GND and TTL_GND are joined to earth inside the instruments. Put all the ones you use on the same net.`,``,`PARTS`,...Nd(),...e,``,`INSTRUMENTS`,...Id(),``,`EXAMPLE`,"```",Dd.trim(),"```",``,`If the student pastes back problems from the lab, fix them and send the whole file again, in one code block.`,``].join(`
`)}var Ud={L:[3,2,1,0,4],R:[7,8,9,10,6]},Wd={L:[0,1,2,3,4],R:[10,9,8,7,6]},Gd={L1:`L`,L2:`L`,R2:`R`,R1:`R`},Kd=class{slots=[];owner=new Map;load=new Map;used=new Set;covered=new Set;railUsed=new Set;netStrips=new Map;lowest=0;#e=new Map;#t=new Map;#n=new Map;railNet;constructor(e){this.railNet=e}addBoard(e){let t=Eo(e),n=this.slots.at(-1),r={id:`B${this.slots.length+1}`,preset:e,g:t,first:n?n.first+n.g.rows:0},i=this.slots.length;this.slots.push(r);for(let e of Mo(r.id,t)){let t=/\/(L1|L2|R2|R1)\.\d+$/.exec(e.id)?.[1],n={id:e.id,board:i,x:e.x,row:e.y+1,strip:e.strip,rail:t??null};this.#e.set(e.id,n),this.#t.set(`${i},${e.x},${n.row}`,n);let r=this.#n.get(e.strip);if(r?r.push(n):this.#n.set(e.strip,[n]),t){let n=this.railNet[t];n!==void 0&&this.owner.set(e.strip,n)}}return r}hole(e){return this.#e.get(e)}holeAt(e,t,n){return this.#t.get(`${e},${t},${n}`)}linear(e){return this.slots[e.board].first+e.row}stripHoles(e){return this.#n.get(e)??[]}mainStrip(e,t,n){return`${this.slots[e].id}/s${t}${n}`}isFree(e){return!this.used.has(e.id)&&!this.covered.has(e.id)}loadOf(e){return this.load.get(e)??0}claim(e,t){if(this.owner.set(e,t),!this.#n.get(e)?.[0].rail){let n=this.netStrips.get(t);n?n.push(e):this.netStrips.set(t,[e])}}putPin(e,t){this.owner.has(e.strip)||this.claim(e.strip,t),this.used.add(e.id),e.rail?this.railUsed.add(e.strip):this.load.set(e.strip,this.loadOf(e.strip)+1),this.lowest=Math.max(this.lowest,this.linear(e))}cover(e){this.covered.add(e.id),e.rail||this.load.set(e.strip,this.loadOf(e.strip)+1)}take(e,t){let n=this.peek(e,t);return n&&(this.used.add(n.id),n.rail&&this.railUsed.add(n.strip)),n}peek(e,t){let n=this.#n.get(e)??[];if(n.length===0)return null;if(n[0].rail){let e=n.filter(e=>this.isFree(e));if(t===void 0)return e[0]??null;let r=null;for(let n of e)(!r||Math.abs(n.row-t)<Math.abs(r.row-t))&&(r=n);return r}let r=n[0].x<=4?`L`:`R`;for(let e of Wd[r]){let t=n.find(t=>t.x===e);if(t&&this.isFree(t))return t}return null}freeCount(e){return(this.#n.get(e)??[]).filter(e=>this.isFree(e)).length}railsOf(e,t,n){let r=this.slots[t].id,i=Object.keys(this.railNet).filter(t=>this.railNet[t]===e);return i.sort((e,t)=>Number(Gd[e]!==n)-Number(Gd[t]!==n)),i.map(e=>`${r}/${e}`)}freeStrips(e){let t=[];for(let[n,r]of this.slots.entries())for(let i=1;i<=r.g.rows;i++)for(let a of[`L`,`R`]){let o=this.mainStrip(n,i,a);!this.owner.has(o)&&this.loadOf(o)===0&&this.freeCount(o)===5&&t.push({strip:o,d:Math.abs(r.first+i-e)})}return t.sort((e,t)=>e.d-t.d).map(e=>e.strip)}static capacity(e){return e.reduce((e,t)=>e+2*Eo(t).rows,0)}};function qd(e,t){if(t.kind===`pin`)return e.parts.some(e=>e.id===t.part)?[`${t.part}#${t.pin}`]:[];let n={SUP1:`supply`,FG1:`fgen`,PBB1:`pbb509`,SCOPE1:`scope`}[t.inst]??`dmm`,r=e.instruments.find(e=>e.kind===n&&(n!==`dmm`||e.id===t.inst));switch(r?.kind){case`supply`:case`fgen`:return[`${r.id}/${t.term}`];case`pbb509`:return[`${r.board}/post:${t.term}`];case`dmm`:{let e=t.term===`red`?r.leads.red:r.leads.black;return e===null?[]:[e]}case`scope`:{let[e,n]=r.ch;return(t.term===`CH1`?[e.tip]:t.term===`CH2`?[n.tip]:[e.clip,n.clip]).filter(e=>e!==null)}default:return[]}}function Jd(e){let t=[];for(let n of e.parts){let r=N[n.partId];for(let i of r.pins){let a=n.pins[i],o=`${n.name} pin ${r.pinNames?`${i} (${Oe(r,i)})`:i}`;t.push({at:{kind:`pin`,part:n.name,pin:i},who:o,net:a??`nc:${o}`,shown:a?e.netNames[a]:`nc`})}}for(let n of e.insts)for(let[r,i]of Object.entries(n.terms))i&&t.push({at:{kind:`inst`,inst:n.id,term:r},who:`${n.id} ${r}`,net:i,shown:e.netNames[i]});return t}function Yd(e,t){let n=fs(t,vc(t)),r=e=>{try{return n.netOf(e)}catch{return null}},i=new Map,a=new Map;for(let n of Jd(e)){let e=qd(t,n.at).map(r);if(e.length===0||e.includes(null))return`${n.who} is not connected on the bench.`;for(let t of e){let e=i.get(n.net);if(e&&e.bench!==t)return`${e.s.who} and ${n.who} are both on ${n.shown} in the file but not joined on the bench.`;e||i.set(n.net,{bench:t,s:n});let r=a.get(t);if(r&&r.net!==n.net)return`${r.who} (${r.shown}) and ${n.who} (${n.shown}) are joined on the bench but not in the file.`;r||a.set(t,n)}}return null}var Xd=[{inst:`SUP1`,term:`GND`},{inst:`SCOPE1`,term:`GND`},{inst:`FG1`,term:`OUT_GND`},{inst:`FG1`,term:`TTL_GND`}];function Zd(e){let t=[];for(let n of e.parts){let e=N[n.partId];for(let[r,i]of Object.entries(n.pins)){if(i===null)continue;let a=e?.pinNames?` (${Oe(e,r)})`:``;t.push({net:i,at:{kind:`pin`,part:n.name,pin:r},who:`${n.name} pin ${r}${a}`,line:n.line})}}for(let n of e.insts)for(let[e,r]of Object.entries(n.terms))r!==void 0&&t.push({net:r,at:{kind:`inst`,inst:n.id,term:e},who:`${n.id} ${e}`,line:n.line});return t}var Qd=`vlab circuit 1`,$d=/^[A-Za-z][A-Za-z0-9_]*$/,ef=/^[A-Za-z0-9_]+$/,tf={half:`half`,half400:`half`,full:`full`,full830:`full`,pbb509:`pbb509`},nf=[`DCV`,`ACV`,`DCA`,`ACA`,`OHM`,`DIODE`],rf={DCV:`V`,ACV:`V`,DCA:`A`,ACA:`A`,OHM:`Ω`,DIODE:`V`},af=[`sine`,`square`,`triangle`],of=.3,sf=3e6,cf=.02,lf=20,uf={supply:{ids:[`SUP1`],is:`The supply is SUP1`,what:`the supply`},pbb509:{ids:[`PBB1`],is:`The PBB-509 supply is PBB1`,what:`the PBB-509 board's supply`},dmm:{ids:[`DMM1`,`DMM2`],is:`The meters are DMM1 and DMM2`,what:`a meter`},scope:{ids:[`SCOPE1`],is:`The scope is SCOPE1`,what:`the scope`},generator:{ids:[`FG1`],is:`The generator is FG1`,what:`the generator`}},df=new Set(Object.values(uf).flatMap(e=>e.ids.map(e=>e.toLowerCase()))),ff=(e,t)=>Object.hasOwn(e,t)?e[t]:void 0,pf=/(^|=)[+-]?(\d+\.?\d*|\.\d+)$/,mf=/^(?=.)(meg|[pnuµmkKMG])?(Ω|Ω|ohms?|F|H|V|A|Hz|s|%|Vpp)?$/i,hf=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,gf=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} or ${e[e.length-1]}`;function _f(e){let t=e.split(`
`),n=t.findIndex(e=>/^\s*```/.test(e));if(n<0)return t;let r=t.findIndex((e,t)=>t>n&&/^\s*```/.test(e));return t.slice(n+1,r<0?void 0:r)}function vf(e){return e.replace(/#.*/,``).replace(/\r/g,``).replace(/[\t\p{Zs}]/gu,` `).replace(/[\u2010-\u2015\u2212]/g,`-`).replace(/[“”‘’"']/g,``).replace(/Ω/g,`Ω`).replace(/μ/g,`µ`).trim()}var yf=(e,t)=>e.pinNames?`pin ${t}, ${Oe(e,t)},`:`pin ${t}`,bf=class{problems=[];parts=[];insts=[];boards=null;boardLine=0;netNames=Object.create(null);ghosts=new Set;names=new Map;say(e,t){this.problems.push({line:e,text:t})}net(e,t,n){if(n.toLowerCase()===`nc`)return null;if(!ef.test(n)){this.say(e,`${t}: "${n}" is not a net name. Net names use letters, digits and _.`);return}let r=n.toLowerCase();return this.netNames[r]??=n,r}claim(e,t){if(!$d.test(t))return this.say(e,`"${t}" is not a name: names start with a letter and use letters, digits and _.`),!1;let n=this.names.get(t.toLowerCase());return n===void 0?(this.names.set(t.toLowerCase(),e),!0):(this.say(e,`${t} is named twice (lines ${n} and ${e}).`),!1)}value(e,t,n,r,i,a){let o=Se(n,r);if(`why`in o){this.say(e,`${t} "${n}" ${o.why}`);return}let s=e=>1e-9*Math.abs(e)+1e-15;if(i!==void 0&&o.value<i-s(i)||a!==void 0&&o.value>a+s(a)){let o=i===void 0?`any value`:j(i,r,!0);this.say(e,`${t} "${n}" is out of range: it goes from ${o} to ${a===void 0?`any value`:j(a,r,!0)}.`)}else return o.value}line(e,t){let n=this.joinSpaced(e,t),r=this.parts.length+this.insts.length;this.lineBody(e,n),n[0].toLowerCase()!==`board`&&this.parts.length+this.insts.length===r&&this.ghostNets(n.slice(1))}joinSpaced(e,t){let n=[...t];for(let t=1;t<n.length;t++){if(!pf.test(n[t-1])||!mf.test(n[t]))continue;let r=n[t-1]+n[t];this.say(e,`${n[0]}: "${n[t-1]} ${n[t]}" has a space in it. Write it with no space: ${r}.`),n.splice(t-1,2,r),t--}return n}lineBody(e,t){let[n]=t;if(n.toLowerCase()===`board`){this.board(e,t.slice(1));return}if(n.toLowerCase()===`vlab`){this.say(e,`The version line must be the first line.`);return}if(t.length<2){this.say(e,`"${t.join(` `)}" is not a part or instrument line. Write it as: name part-id value pin=net …`);return}let r=t[1].toLowerCase(),i=ff(uf,r);if(i){if(!i.ids.some(e=>e.toLowerCase()===n.toLowerCase())){this.say(e,`${n} is not an instrument on this bench. ${i.is}.`);return}if(!this.claim(e,n))return;this.instrument(e,r,i.ids.find(e=>e.toLowerCase()===n.toLowerCase()),t.slice(2));return}let a=ff(N,r);if(df.has(n.toLowerCase())){let[t,r]=Object.entries(uf).find(([,e])=>e.ids.some(e=>e.toLowerCase()===n.toLowerCase())),i=r.ids.find(e=>e.toLowerCase()===n.toLowerCase());this.say(e,a?`${n} is an instrument's name; give the part another name.`:`${i} is ${r.what}. Write its line as ${i} ${t}, then its settings and terminals.`)}else if(a)this.claim(e,n)&&this.part(e,n,a,t.slice(2));else{let i=Gi.find(e=>e.id===r);this.say(e,i?`"${t[1]}" (${i.name}) is not available yet: ${i.reason}.`:`"${t[1]}" is not a part this lab has. Use a part id from the instructions.`),this.claim(e,n)}}ghostNets(e){for(let t of e){let e=t.slice(t.indexOf(`=`)+1);t.includes(`=`)&&ef.test(e)&&e.toLowerCase()!==`nc`&&this.ghosts.add(e.toLowerCase())}}board(e,t){if(this.boards){this.say(e,`The board is given twice (lines ${this.boardLine} and ${e}).`);return}let n=[];for(let r of t){let t=ff(tf,r.toLowerCase());t?n.push(t):this.say(e,`"${r}" is not a board. Use half, full or pbb509.`)}t.length===0&&this.say(e,`The board line names no board. Use half, full or pbb509.`),this.boards=n,this.boardLine=e}part(e,t,n,r){let i=`${t} (${n.id})`,a={},o=new Set,s={},c=!1;for(let l of r){let r=l.indexOf(`=`);if(r<0){if(n.params.length===0){this.say(e,`${i} takes no value, but "${l}" was given.`);continue}if(c){this.say(e,`${t} has a second value "${l}". Settings other than the value go as name=value, like tol=1%.`);continue}c=!0;let r=n.params[0],a=this.value(e,`${t}'s value`,l,Ee(r),r.min,r.max);a!==void 0&&(s[r.name]=a);continue}let u=l.slice(0,r),d=l.slice(r+1),f=ke(n,u);if(f!==null){if(o.has(f)){this.say(e,`${i} ${yf(n,f)} is given twice.`),this.ghostNets([l]);continue}o.add(f);let t=this.net(e,`${i} ${yf(n,f).replace(/,$/,``)}`,d);t!==void 0&&(a[f]=t);continue}let p=n.params.find(e=>e.name.toLowerCase()===u.toLowerCase());if(p){let r=this.value(e,`${t}'s ${p.name}`,d,Ee(p),p.min,p.max);r!==void 0&&(s[p.name]=r),p===n.params[0]&&(c=!0);continue}let m=n.controls.find(e=>e.name.toLowerCase()===u.toLowerCase());if(m){let r=d.toLowerCase(),{lo:i,hi:a,steps:o}=De(n.id,m),c=m.kind!==`position`&&(r===`on`||r===`off`)?+(r===`on`):this.value(e,`${t}'s ${m.name}`,d,``,i,a);c!==void 0&&o&&!o.includes(c)?this.say(e,`${t}'s ${m.name} "${d}" must be ${gf(o.map(String))}.`):c!==void 0&&(s[m.name]=c);continue}let h=[...n.params.map(e=>e.name),...n.controls.map(e=>e.name)];this.ghostNets([l]),this.say(e,`${i} has no pin or setting "${u}". Its pins are ${hf(n.pins.map(e=>Oe(n,e)))}${h.length?`; its settings ${hf(h)}`:``}.`)}for(let t of n.pins){if(o.has(t)||n.optionalPins?.includes(t))continue;let r=Oe(n,t);this.say(e,`${i} ${yf(n,t)} is not given. Write ${r}=<net>, or ${r}=nc if it is not used.`)}if(!c&&n.category===`Passive`&&n.params.length>0){let r=n.params[0],a={Ω:`4.7k`,F:`100n`,H:`10m`}[Ee(r)]??`1`;this.say(e,`${i} has no value. Write it after the part id, like ${t} ${n.id} ${a}.`)}this.parts.push({name:t,partId:n.id,line:e,params:s,pins:a})}instrument(e,t,n,r){switch(t){case`supply`:return this.supply(e,r);case`pbb509`:return this.pbb(e,r);case`dmm`:return this.dmm(e,n,r);case`scope`:return this.scope(e,r);default:return this.fgen(e,r)}}terms(e,t,n,r,i,a,o){let s={},c=new Set;for(let l of n){let n=l.indexOf(`=`);if(n<0){o(l)||this.say(e,`${t} has no setting "${l}".`);continue}let u=l.slice(0,n),d=l.slice(n+1),f=r.find(e=>e.toLowerCase()===u.toLowerCase());if(f){if(c.has(f)){this.say(e,`${t} ${f} is given twice.`),this.ghostNets([l]);continue}c.add(f);let n=this.net(e,`${t} ${f}`,d);n&&(s[f]=n)}else a(u.toLowerCase(),d)||(this.ghostNets([l]),this.say(e,`${t} has no terminal or setting "${u}". Its terminals are ${hf([...r])}${i.length?`; its settings ${hf(i)}`:``}.`))}return s}onOff(e,t){let n=e.toLowerCase();return n!==`on`&&n!==`off`?!1:(t.on=n===`on`,!0)}supply(e,t){let n={kind:`supply`,id:`SUP1`,line:e,on:!0,Alim:.5,Blim:.5,terms:{}},r=new Set;n.terms=this.terms(e,`SUP1`,t,[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`,`GND`],[`A=`,`B=`,`Alim=`,`Blim=`,`off`],(t,i)=>{if(t===`a`||t===`b`){r.add(t.toUpperCase());let a=this.value(e,`SUP1 ${t.toUpperCase()}`,i,`V`,0,30);return a!==void 0&&(n[t===`a`?`A`:`B`]=a),!0}if(t===`alim`||t===`blim`){let r=this.value(e,`SUP1 ${t===`alim`?`Alim`:`Blim`}`,i,`A`,1e-6,1);return r!==void 0&&(n[t===`alim`?`Alim`:`Blim`]=r),!0}return!1},e=>this.onOff(e,n));for(let t of[`A`,`B`])(n.terms[`${t}+`]||n.terms[`${t}-`])&&!r.has(t)&&this.say(e,`SUP1 output ${t} is used but has no voltage. Write ${t}=<volts>, like ${t}=9V.`);this.insts.push(n)}pbb(e,t){let n={kind:`pbb509`,id:`PBB1`,line:e,on:!0,terms:{}},r=new Set;n.terms=this.terms(e,`PBB1`,t,[`+`,`-`,`COM`,`5V`],[`pos=`,`neg=`,`off`],(t,i)=>t===`pos`?(r.add(`pos`),n.pos=this.value(e,`PBB1 pos`,i,`V`,Os[0],Os[1]),!0):t===`neg`&&(r.add(`neg`),n.neg=this.value(e,`PBB1 neg`,i,`V`,ks[1],ks[0]),!0),e=>this.onOff(e,n)),n.terms[`+`]&&!r.has(`pos`)&&this.say(e,`PBB1 + is used but has no voltage. Write pos=<volts>, like pos=12V.`),n.terms[`-`]&&!r.has(`neg`)&&this.say(e,`PBB1 - is used but has no voltage. Write neg=<volts>, like neg=-12V.`),this.insts.push(n)}dmm(e,t,n){let r,i=`auto`,a,o=!1,s=this.terms(e,t,n,[`red`,`black`],[`range=`],(e,t)=>e===`range`&&(a=t,!0),n=>{let i=nf.find(e=>e.toLowerCase()===n.toLowerCase());return i?(r=i,!0):(this.say(e,`${t} has no dial position "${n}". Use one of ${gf(nf)}.`),o=!0,!0)});if(!r)o||this.say(e,`${t} needs its dial: one of ${gf(nf)}.`);else{if(a!==void 0&&a.toLowerCase()!==`auto`){let n=this.value(e,`${t} range`,a,rf[r],1e-12);n!==void 0&&(i=n)}this.insts.push({kind:`dmm`,id:t,line:e,mode:r,range:i,terms:s})}}step(e,t,n,r,i){let a=this.value(e,t,n,r);if(a===void 0)return;let o=i.find(e=>Math.abs(e-a)<=1e-9*e);if(o!==void 0)return o;let s=i.reduce((e,t,n)=>Math.abs(Math.log(t/a))<Math.abs(Math.log(i[e]/a))?n:e,0),c=i.slice(Math.max(0,s-2),s+3).map(e=>j(e,r,!0));this.say(e,`${t} "${n}" is not a step of its knob. Use one of ${hf(c)}.`)}scope(e,t){let n={kind:`scope`,id:`SCOPE1`,line:e,vdiv:[void 0,void 0],terms:{}};n.terms=this.terms(e,`SCOPE1`,t,[`CH1`,`CH2`,`GND`],[`time=`,`v1=`,`v2=`],(t,r)=>t===`time`?(n.sdiv=this.step(e,`SCOPE1 time`,r,`s`,xd),!0):t===`v1`||t===`v2`?(n.vdiv[t===`v1`?0:1]=this.step(e,`SCOPE1 ${t}`,r,`V`,bd),!0):!1,()=>!1),this.insts.push(n)}fgen(e,t){let n,r,i={kind:`fgen`,id:`FG1`,line:e,terms:{}},a=new Set;i.terms=this.terms(e,`FG1`,t,[`OUT`,`OUT_GND`,`TTL`,`TTL_GND`],[`offset=`,`duty=`],(t,n)=>t===`offset`?(i.offset=this.value(e,`FG1 offset`,n,`V`,-10,10),!0):t===`duty`&&(i.duty=this.value(e,`FG1 duty`,n,`%`,.2,.8),!0),t=>{let o=af.find(e=>e===t.toLowerCase());return o?(n=o,!0):/hz$/i.test(t)?(a.add(`freq`),r=this.value(e,`FG1 frequency`,t,`Hz`,of,sf),!0):/vpp$/i.test(t)?(a.add(`vpp`),i.vpp=this.value(e,`FG1 amplitude`,t,`Vpp`,cf,lf),!0):(this.say(e,`FG1: "${t}" is not a wave, a frequency or an amplitude. Write them like sine 1kHz 2Vpp.`),a.add(`bad`),!0)}),!n||r===void 0?!a.has(`bad`)&&!(n&&a.has(`freq`))&&this.say(e,`FG1 needs its wave and frequency, like: FG1 generator sine 1kHz 2Vpp OUT=in OUT_GND=gnd.`):(i.terms.OUT&&!a.has(`vpp`)&&this.say(e,`FG1 OUT is used but has no amplitude. Write it like 2Vpp.`),this.insts.push({...i,wave:n,freq:r}))}finish(e){let t=Zd(e),n=new Map;for(let e of t)n.set(e.net,[...n.get(e.net)??[],e]);for(let[t,r]of n){if(r.length!==1||this.ghosts.has(t))continue;let[n]=r,i=n.at.kind===`pin`?`write ${Oe(N[e.parts.find(e=>e.name===n.at.part).partId],n.at.pin)}=nc`:`leave ${n.at.term} out`;this.say(n.line,`"${this.netNames[t]}" is a net with only ${n.who} on it. Check the spelling, or ${i} if it is not used.`)}let r=Xd.flatMap(e=>t.filter(t=>t.at.kind===`inst`&&t.at.inst===e.inst&&t.at.term===e.term)),i=r[0],a=new Set;for(let e of r.slice(1)){if(e.net===i.net||a.has(e.net))continue;a.add(e.net);let[t,n]=[this.netNames[i.net],this.netNames[e.net]];this.say(e.line,`${i.who} is on ${t} but ${e.who} is on ${n}. Both are earth inside the instruments, so this would join ${t} and ${n}.`)}let o=e.insts.find(e=>e.kind===`pbb509`);o&&!e.boards?.includes(`pbb509`)&&this.say(o.line,`PBB1 needs a PBB-509 board: put pbb509 in the board line, like board pbb509.`)}};function xf(e){let t=new bf,n=_f(e.replace(/[\u200B-\u200D\u2060\uFEFF]/g,``)).map((e,t)=>({n:t+1,tokens:vf(e).split(` `).filter(e=>e!==``)})).filter(e=>e.tokens.length>0);if(n.length===0)return{problems:[{line:null,text:`There is nothing to read. Paste the circuit file from your chatbot.`}]};let[r,...i]=n,a=r.tokens.map(e=>e.toLowerCase());if(a[0]===`vlab`){if(a.join(` `)!==Qd){let e=a[1]===`circuit`&&a[2]&&a[2]!==`1`?`This file is version ${a[2]}; this site reads version 1. `:``;t.say(r.n,`${e}The first line must be "${Qd}".`)}}else t.say(r.n,`The first line must be "${Qd}".`),t.line(r.n,r.tokens);for(let e of i)t.line(e.n,e.tokens);let o={boards:t.boards,parts:t.parts,insts:t.insts,netNames:t.netNames};if(o.parts.length===0&&o.insts.length===0&&t.problems.length===0&&t.say(null,`The file has no parts.`),t.finish(o),t.problems.length===0)return{circuit:o};let s=e=>e.line??1/0;return{problems:t.problems.map((e,t)=>({p:e,i:t})).sort((e,t)=>s(e.p)-s(t.p)||e.i-t.i).map(({p:e})=>e)}}function Sf(e){return e.line===null?e.text:`Line ${e.line}: ${e.text}`}var Cf=/^[A-Za-z0-9_]+$/,wf={half400:`half`,full830:`full`,pbb509:`pbb509`},Tf=`0`,Ef=(e,t)=>Math.abs(e-t)<=1e-9*Math.max(Math.abs(e),Math.abs(t)),Df=([e,t],n)=>e+(t-e)*Math.min(1,Math.max(0,n));function Of(e){let t=[...e.boards].sort((e,t)=>e.x-t.x||e.y-t.y),n=t.filter(e=>wf[e.geometry.preset]);return{presets:n.map(e=>wf[e.geometry.preset]),firstPbb:n.find(e=>e.geometry.preset===`pbb509`)?.id??null,custom:t.filter(e=>!wf[e.geometry.preset]).map(e=>e.id)}}function kf(e,t){let n={dmms:[],unsaid:[]};for(let r of e.instruments)r.kind===`supply`&&!n.supply?n.supply=r:r.kind===`pbb509`&&!n.pbb&&r.board===t?n.pbb=r:r.kind===`dmm`&&n.dmms.length<2?n.dmms.push([`DMM${n.dmms.length+1}`,r]):r.kind===`scope`&&!n.scope?n.scope=r:r.kind===`fgen`&&!n.fgen?n.fgen=r:n.unsaid.push(Af(r));return n}function Af(e){switch(e.kind){case`arduino`:return`${e.id} (the Arduino) and what is wired to it`;case`tank`:return`${e.id} (the phantom tank) and what is wired to it`;default:return`${e.id}, a second ${e.kind===`fgen`?`generator`:e.kind}`}}function jf(e){let t=[],n=(e,n,r)=>{r!==null&&t.push({line:e,key:n,at:r})};if(e.supply)for(let t of[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`,`GND`])n(`SUP1`,t,`${e.supply.id}/${t}`);if(e.pbb)for(let t of[`+`,`-`,`COM`,`5V`])n(`PBB1`,t,`${e.pbb.board}/post:${t}`);for(let[t,r]of e.dmms)n(t,`red`,`${r.id}/${r.redJack}`),n(t,`black`,`${r.id}/COM`);if(e.scope){let[t,r]=e.scope.ch;n(`SCOPE1`,`CH1`,t.tip),n(`SCOPE1`,`CH2`,r.tip),n(`SCOPE1`,`GND`,t.clip??r.clip)}if(e.fgen)for(let t of[`OUT`,`OUT_GND`,`TTL`,`TTL_GND`])n(`FG1`,t,`${e.fgen.id}/${t}`);return t}function Mf(e){let t=new Set;for(let n of e.wires)t.add(n.a),t.add(n.b);for(let n of e.parts)for(let e of Object.values(n.pins))t.add(e);for(let n of e.instruments)if(n.kind===`dmm`&&(n.leads.red!==null&&t.add(`${n.id}/${n.redJack}`),n.leads.black!==null&&t.add(`${n.id}/COM`)),n.kind===`scope`)for(let e of n.ch)e.tip!==null&&t.add(e.tip),e.clip!==null&&t.add(e.clip);return t}function Nf(e,t){let n=Mf(e),r=e.parts.flatMap(e=>(N[e.partId]?.pins??[]).map(t=>({line:e.id,key:t,at:`${e.id}#${t}`}))),i=new Set([`CH1`,`CH2`,`GND`].map(e=>`SCOPE1 ${e}`));return[...r,...jf(t).filter(e=>i.has(`${e.line} ${e.key}`)||n.has(e.at))]}function Pf(e){let t=fs(e,vc(e)),n=e=>{try{return t.netOf(e)}catch{return``}},r=new Map,i=new Set,a=(e,t)=>{r.set(e,t),i.add(t.toLowerCase())};for(let t of e.nets??[]){let e=n(t.at);e===``||r.has(e)||!Cf.test(t.name)||t.name.toLowerCase()===`nc`||i.has(t.name.toLowerCase())||a(e,t.name)}t.all().includes(Tf)&&!r.has(Tf)&&!i.has(`gnd`)&&a(Tf,`gnd`);let o=1,s=e=>{let t=r.get(e);if(t!==void 0)return t;for(;i.has(`n${o}`);)o++;return a(e,`n${o}`),`n${o}`},{firstPbb:c}=Of(e),l=Ff(Nf(e,kf(e,c)),n);for(let t of Nf(e,kf(e,c))){let e=n(t.at);(l.get(e)??0)>=2&&s(e)}return{netOf:n,nameOf:s}}function Ff(e,t){let n=new Map;for(let r of e){let e=t(r.at);e!==``&&n.set(e,(n.get(e)??0)+1)}return n}function If(e,t){let n=[];e.params.forEach((e,r)=>{let i=t[e.name]??e.nominal;r===0?n.push(j(i,Ee(e))):Ef(i,e.nominal)||n.push(`${e.name}=${j(i,Ee(e),!0)}`)});for(let r of e.controls){let e=t[r.name]??r.initial;Ef(e,r.initial)||n.push(`${r.name}=${j(e,``)}`)}return n}var Lf=(e,t)=>t.reduce((t,n)=>Math.abs(Math.log(n/e))<Math.abs(Math.log(t/e))?n:t,t[0]);function Rf(e,t,n,r){if(t===`SUP1`&&e.supply){let{out:t,on:r}=e.supply,i=[];for(let e of[`A`,`B`])(n.has(`${e}+`)||n.has(`${e}-`))&&i.push(`${e}=${j(t[e].v,`V`,!0)}`);for(let e of[`A`,`B`])Ef(t[e].iLim,.5)||i.push(`${e}lim=${j(t[e].iLim,`A`,!0)}`);return r||i.push(`off`),i}if(t===`PBB1`&&e.pbb){let t=[];return n.has(`+`)&&t.push(`pos=${j(Df(Os,e.pbb.vPos),`V`,!0)}`),n.has(`-`)&&t.push(`neg=${j(Df(ks,e.pbb.vNeg),`V`,!0)}`),e.pbb.on||t.push(`off`),t}let i=e.dmms.find(([e])=>e===t)?.[1];if(i){let e=i.mode===`DCA`||i.mode===`ACA`;return n.has(`red`)&&i.redJack===`mA`!==e&&r.push(`${t}'s red lead is in the ${i.redJack===`mA`?`mA`:`VΩ`} jack with the dial on ${i.mode}; the import puts it in the ${e?`mA`:`VΩ`} jack`),[i.mode,...i.range===`auto`?[]:[`range=${j(i.range,{DCV:`V`,ACV:`V`,DCA:`A`,ACA:`A`,OHM:`Ω`,DIODE:`V`}[i.mode],!0)}`]]}if(t===`SCOPE1`&&e.scope){let t=[],n=Lf(e.scope.sdiv,xd);return Ef(n,.001)||t.push(`time=${j(n,`s`,!0)}`),e.scope.ch.forEach((e,n)=>{let r=Lf(e.vdiv,bd);Ef(r,1)||t.push(`v${n+1}=${j(r,`V`,!0)}`)}),t}if(t===`FG1`&&e.fgen){let t=e.fgen,i=t.amp*(t.ampPull?.1:1)*(t.att?.1:1),a=[t.wave,j(t.freq,`Hz`,!0),j(i,`Vpp`,!0)];return t.offsetPull&&a.push(`offset=${j(t.offset,`V`,!0)}`),t.dutyPull&&a.push(`duty=${j(t.duty,`%`,!0)}`),t.on||r.push(`FG1 is switched off; the import switches it on`),t.cmosPull&&(n.has(`TTL`)||n.has(`TTL_GND`))&&r.push(`FG1's TTL level knob is pulled; the import leaves TTL at 5 V`),a}return[]}var zf={SUP1:`supply`,PBB1:`pbb509`,DMM1:`dmm`,DMM2:`dmm`,SCOPE1:`scope`,FG1:`generator`};function Bf(e){let t=Of(e),n=kf(e,t.firstPbb),r=Pf(e),i=Nf(e,n),a=Ff(i,r.netOf),o=e=>{let t=r.netOf(e);return t!==``&&(a.get(t)??0)>=2?r.nameOf(t):null},s=[...t.custom.map(e=>`board ${e} is a custom board; the import uses standard boards`),...n.unsaid];e.kick&&s.push(`the start kick on ${e.kick.part}`);let c=[];for(let t of e.parts){let e=N[t.partId];if(!e){s.push(`${t.id}, a ${t.partId} this build doesn't have`);continue}let n=[];for(let r of e.pins){let i=o(`${t.id}#${r}`);i===null&&e.optionalPins?.includes(r)||n.push(`${Oe(e,r)}=${i??`nc`}`)}c.push([t.id,t.partId,[...If(e,t.params),...n]])}for(let e of[`SUP1`,`PBB1`,`DMM1`,`DMM2`,`SCOPE1`,`FG1`]){let t=i.filter(t=>t.line===e).flatMap(e=>{let t=o(e.at);return t===null?[]:[[e.key,t]]});if(t.length===0)continue;let r=Rf(n,e,new Set(t.map(([e])=>e)),s);c.push([e,zf[e],[...r,...t.map(([e,t])=>`${e}=${t}`)]])}let l=Math.max(0,...c.map(([e])=>e.length)),u=Math.max(0,...c.map(([,e])=>e.length)),d=[`vlab circuit 1`];t.presets.length&&d.push(`board ${t.presets.join(` `)}`);for(let e of s)d.push(`# not exported: ${e}.`);for(let[e,t,n]of c)d.push([e.padEnd(l),t.padEnd(u),...n].join(` `).trimEnd());return d.join(`
`)+`
`}var Vf=`This circuit needs more than four boards; try it in parts.`,Hf=4,Uf=2,Wf=3,Gf={half:`half400`,full:`full830`,pbb509:`pbb509`},Kf=[`yellow`,`green`,`orange`,`white`];function qf(e){let t=new Map;for(let n of e)n&&t.set(n,(t.get(n)??0)+1);let n;for(let[e,r]of t)(n===void 0||r>(t.get(n)??0))&&(n=e);return n}function Jf(e){let t=e.insts.find(e=>e.kind===`supply`),n=e.insts.find(e=>e.kind===`pbb509`),r=new Set;for(let e of[t,n])for(let t of Object.values(e?.terms??{}))t&&r.add(t);let i=(t,n)=>e.insts.find(e=>e.id===t)?.terms?.[n],a=(t?.kind===`supply`?t.terms.GND:void 0)??(n?.kind===`pbb509`?n.terms.COM:void 0)??(t?.kind===`supply`?qf([t.terms[`A-`],t.terms[`B-`],t.terms[`5V-`]]):void 0)??Xd.map(e=>i(e.inst,e.term)).find(e=>e!==void 0),o=[],s=[],c=(e,t)=>{t&&t!==a&&!o.includes(t)&&!s.includes(t)&&e.push(t)};for(let t of e.insts){if(t.kind===`supply`)for(let e of[`A`,`B`,`5V`]){let n=t.terms[`${e}+`],r=t.terms[`${e}-`];n!==void 0&&n===a?c(s,r):c(o,n)}t.kind===`pbb509`&&(c(o,t.terms[`+`]),c(s,t.terms[`-`]),c(o,t.terms[`5V`]))}let l={L1:a,L2:o[0],R1:s[0]??a,R2:o[1]??o[0]};for(let e of Object.keys(l))l[e]===void 0&&delete l[e];a&&r.add(a);let u=new Map;for(let e of o)u.set(e,`red`);for(let e of s)u.set(e,`blue`);a&&u.set(a,`black`);let d=0;for(let t of Object.keys(e.netNames))u.has(t)||u.set(t,Kf[d++%Kf.length]);let f=e.insts.find(e=>e.kind===`fgen`);return{rail:l,rails:new Set(Object.values(l)),supply:r,color:u,start:(f?.kind===`fgen`?f.terms.OUT:void 0)??o[0]}}var Yf=e=>{let t=e.package;return t.kind===`dip`||t.kind===`dip-switch`||t.kind===`switch`&&(t.pins===4||t.pins===16)},Xf=e=>e.id===`cap-electrolytic`||e.package.kind===`led5mm`,Zf=(e,t)=>e.pins[t]??`nc:${e.name}#${t}`,Qf=e=>e.startsWith(`nc:`);function $f(e,t){let n=new Map;for(let t of e.parts)for(let e of Object.values(t.pins))e&&n.set(e,[...n.get(e)??[],t]);let r=new Set,i=[],a=[],o=e=>{r.has(e)||(r.add(e),i.push(e))};if(t.start)for(let e of n.get(t.start)??[])o(e);for(;;){for(let e=i.shift();e;e=i.shift()){a.push(e);for(let r of P(e.partId).pins){let i=e.pins[r];if(i&&!t.supply.has(i))for(let e of n.get(i)??[])o(e)}}let s=e.parts.find(e=>!r.has(e));if(!s)return a;o(s)}}var ep=class{L;pw;placed=[];kept=[];#e=[];#t=new Map;#n=new Set;constructor(e,t){this.pw=e,this.L=new Kd(e.rail);for(let e of t)this.addBoard(e)}addBoard(e){this.L.addBoard(e),this.#e.push(1)}group(e){let t=e;for(let e=this.#t.get(t);e!==void 0&&e!==t;e=this.#t.get(t))t=e;return t}join(e,t){let n=this.group(e),r=this.group(t);n!==r&&this.#t.set(n,r)}keep(e,t,n){let r=[];for(let i of t.pins){let t=this.L.hole(n.pins[i]);if(!t)return!1;r.push({pin:i,net:Zf(e,i),h:t})}let i=this.under(r);if(!this.fits(r,i))return!1;if(this.put(e,t,{pins:r,cover:i,rotation:n.rotation,span:n.span,lead:n.lead,cost:0},n),Yf(t)){let e=r[0].h.board;this.#e[e]=Math.max(this.#e[e],...r.map(e=>e.h.row+2))}return!0}keepWire(e,t){let n=this.L.hole(e.a),r=this.L.hole(e.b);if(n&&r&&this.L.isFree(n)&&this.L.isFree(r)&&this.L.owner.get(n.strip)===t&&this.L.owner.get(r.strip)===t){for(let e of[n,r])this.L.used.add(e.id),e.rail&&this.L.railUsed.add(e.strip);this.kept.push({a:e.a,b:e.b,color:e.color}),this.join(n.strip,r.strip)}}under(e){let t=this.L,n=e[0].h.board,r=e.map(e=>e.h.x),i=e.map(e=>e.h.row),a=new Set(e.map(e=>e.h.id)),o=(e,r,i,o)=>{let s=[];for(let c=i;c<=o;c++)for(let i=e;i<=r;i++){let e=t.holeAt(n,i,c);e&&!a.has(e.id)&&s.push(e)}return s},[s,c,l,u]=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)];return s===c||l===u||e.length>3?o(s,c,l,u):[]}primaryRail(e,t){return this.L.railsOf(e,t,`L`)[0]}fits(e,t,n=!0){let r=this.L,i=new Map,a=new Map,o=new Map;for(let{net:t,h:s}of e){if(n&&!r.isFree(s))return!1;let e=r.owner.get(s.strip)??i.get(s.strip);if(s.rail){if(e!==t)return!1;o.set(s.strip,(o.get(s.strip)??0)+1)}else{if(e!==void 0&&e!==t||Qf(t)&&(r.owner.has(s.strip)||r.loadOf(s.strip)>0||r.freeCount(s.strip)<5))return!1;i.set(s.strip,t),a.set(s.strip,(a.get(s.strip)??0)+1)}}for(let e of t){if(n&&!r.isFree(e))return!1;e.rail||a.set(e.strip,(a.get(e.strip)??0)+1)}for(let[e,t]of a)if(r.loadOf(e)+t>3)return!1;for(let[e,t]of o)if(r.freeCount(e)-t<Uf)return!1;return!0}cost(e,t){let n=this.L,r=t,i=new Set,a=new Set,o=0;for(let{net:t,h:s}of e){let e=n.linear(s);if(o=Math.max(o,e),s.rail)n.railUsed.has(s.strip)||(r+=20);else if(!n.owner.has(s.strip)&&!i.has(s.strip)&&(i.add(s.strip),r+=10,!Qf(t)&&(this.pw.rails.has(t)||(n.netStrips.get(t)?.length??0)>0||a.has(t))&&(r+=20),a.add(t)),!Qf(t)&&!this.pw.rails.has(t)){let i=1/0;for(let r of n.netStrips.get(t)??[])i=Math.min(i,Math.abs(n.linear(n.stripHoles(r)[0])-e));i<1/0&&(r+=.5*i)}}return r+Math.max(0,o-n.lowest)}crowd(e,t,n,r){let i=this.L,a=r.map(e=>e.h.row),o=0;for(let r=Math.min(...a);r<=Math.max(...a);r++){let a=i.holeAt(t,n,r);if(a&&this.#n.has(a.id)&&o++,Xf(e))for(let e of[i.holeAt(t,n-1,r),i.holeAt(t,n+1,r)])e&&!i.isFree(e)&&o++}return o}put(e,t,n,r){for(let{net:e,h:t}of n.pins)this.L.putPin(t,e);for(let e of n.cover)this.L.cover(e);let i=n.pins.map(e=>e.h);if(Xf(t)&&i.every(e=>!e.rail&&e.x===i[0].x)){let e=i.map(e=>e.row);for(let t=Math.min(...e);t<=Math.max(...e);t++)for(let e of[this.L.holeAt(i[0].board,i[0].x-1,t),this.L.holeAt(i[0].board,i[0].x+1,t)])e&&this.#n.add(e.id)}let a=n.pins.find(e=>e.pin===t.pins[0]);if(!a)throw Error(`no pin 1 for ${e.name}`);this.placed.push({p:e,def:t,pin1:a.h.id,rotation:n.rotation,span:n.span,lead:n.lead,was:r})}chip(e,t){let n=this.L,r=Object.entries(Hl(t,0));for(let[i,a]of n.slots.entries())for(let o=this.#e[i];o<=a.g.rows;o++){let a=[];for(let[t,[s,c]]of r){let r=n.holeAt(i,4+s,o+c);if(!r)break;a.push({pin:t,net:Zf(e,t),h:r})}if(a.length!==r.length)break;let s=Math.max(...a.map(e=>e.h.row)),c=this.under(a);if(this.fits(a,c))return this.put(e,t,{pins:a,cover:c,rotation:0,cost:0}),this.#e[i]=s+2,!0}return!1}other(e,t){let n=this.L,r=t.package,i=r.kind===`axial`||r.kind===`radial`,a=i?r.span:0,o=Math.min(a+2,Math.floor(Wl(t))),s=i?Array.from({length:Math.max(1,o)},(e,t)=>t+1):[void 0],c=t.pins.map(t=>Zf(e,t)),l=null;for(let e of[0,180])for(let r of s){let o=t.pins.map(n=>Hl(t,e,r)[n][1]),s=Math.min(...o),u=Math.max(...o),d=[];for(let e=s+1;e<u;e++)o.includes(e)||d.push(e);let f=i&&r!==void 0?Math.abs(r-a):0;for(let[i,a]of n.slots.entries())for(let p=1-s;p+u<=a.g.rows;p++)for(let a of[`L`,`R`]){let s=(e,t)=>n.holeAt(i,e,p+t),u=Ud[a][0],m=t.pins.map((e,t)=>({pin:e,net:c[t],h:s(u,o[t])})),h=d.map(e=>s(u,e));if(!this.fits(m,h,!1))continue;let g=this.cost(m,f);if(l&&g>=l.cost)continue;let _=null;for(let n of Ud[a]){let a=t.pins.map((e,t)=>({pin:e,net:c[t],h:s(n,o[t])})),l=d.map(e=>s(n,e));if(!this.fits(a,l))continue;let u=Wf*this.crowd(t,i,n,a);if((!_||g+u<_.cost)&&(_={pins:a,cover:l,rotation:e,span:r,cost:g+u}),u===0)break}_&&(!l||_.cost<l.cost)&&(l=_)}}if(i)for(let[e]of n.slots.entries())for(let[r,i]of Object.entries(this.pw.rail)){let o=c.indexOf(i);if(!(o<0))for(let u of n.stripHoles(`${n.slots[e].id}/${r}`))for(let r of s)for(let s of[1,-1]){let d=n.holeAt(e,u.x+s*r,u.row);if(!d)continue;let f=[{pin:t.pins[o],net:i,h:u},{pin:t.pins[1-o],net:c[1-o],h:d}],p=[];for(let t=Math.min(u.x,d.x)+1;t<Math.max(u.x,d.x);t++){let r=n.holeAt(e,t,u.row);r&&p.push(r)}if(!this.fits(f,p))continue;let m=this.cost(f,Math.abs(r-a));l&&m>=l.cost||(l={pins:f,cover:p,rotation:(o===0?s>0:s<0)?270:90,span:r,cost:m})}}return l?(this.put(e,t,l),!0):!1}};function tp(e,t){let n=[],r=t.slots.findIndex(e=>e.preset===`pbb509`);for(let i of e.insts){let e=i.terms,a=(t,n)=>{for(let r of t){let t=e[r];t&&n(r,t)}};switch(i.kind){case`supply`:a([`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`,`GND`],(e,t)=>n.push({kind:`wire`,from:`SUP1/${e}`,net:t,board:0}));break;case`pbb509`:a([`+`,`-`,`COM`,`5V`],(e,i)=>n.push({kind:`wire`,from:`${t.slots[r].id}/post:${e}`,net:i,board:r}));break;case`fgen`:a([`OUT`,`OUT_GND`,`TTL`,`TTL_GND`],(e,t)=>n.push({kind:`wire`,from:`FG1/${e}`,net:t,board:0}));break;case`dmm`:a([`red`,`black`],(e,t)=>n.push({kind:`lead`,id:i.id,lead:e,net:t,board:0}));break;case`scope`:{a([`CH1`,`CH2`],(e,t)=>n.push({kind:`probe`,ch:e===`CH1`?0:1,end:`tip`,net:t,board:0}));let t=e.GND;if(t){let r=[0,1].filter(t=>e[`CH${t+1}`]);for(let e of r.length?r:[0])n.push({kind:`probe`,ch:e,end:`clip`,net:t,board:0})}break}}}return n}var np=class extends Error{},rp=[`L1`,`L2`,`R2`,`R1`];function ip(e,t){let{L:n,pw:r}=e,i={wires:[],leads:[],probes:[]},a=e=>r.color.get(e)??`white`,o=(e,t)=>{let r=e===void 0?null:n.take(e,t);if(!r)throw new np(`no free hole on ${e}`);return r},s=e=>e.x<=4?`L`:`R`,c=e=>n.linear(n.stripHoles(e)[0]),l=(t,n,r,s)=>{i.wires.push({a:o(t,s).id,b:o(n,s).id,color:a(r)}),e.join(t,n)},u=(e,t,r=`L`,i=0)=>n.railsOf(e,t,r).find(e=>n.freeCount(e)>i),d=e=>n.slots.flatMap(t=>rp.filter(t=>r.rail[t]===e).map(e=>`${t.id}/${e}`));for(let t of r.rails)for(let r of n.netStrips.get(t)??[]){if(d(t).some(t=>e.group(t)===e.group(r)))continue;let c=n.stripHoles(r)[0],l=u(t,c.board,s(c),Uf)??u(t,c.board,s(c));if(l===void 0)throw new np(`no free hole on a ${t} rail`);i.wires.push({a:o(r).id,b:o(l,c.row).id,color:a(t)}),e.join(r,l)}for(let[t,i]of n.netStrips){if(r.rails.has(t)||Qf(t))continue;let a=new Map;for(let t of[...i].sort((e,t)=>c(e)-c(t)))a.set(e.group(t),[...a.get(e.group(t))??[],t]);let o=[...a.values()],s=e=>e.find(e=>n.freeCount(e)>0)??e[0];for(let e=1;e<o.length;e++)l(s(o[e-1]),s(o[e]),t)}let f=tp(t,n),p=new Map;for(let e of f)r.rails.has(e.net)||p.set(e.net,(p.get(e.net)??0)+1);for(let[e,t]of p){let r=n.netStrips.get(e)??[],s=t=>{let r=n.freeStrips(t)[0];if(!r)throw new np(`no free strip for ${e}`);return n.claim(r,e),r};r.length===0&&s(n.lowest+1);let l=()=>(n.netStrips.get(e)??[]).reduce((e,t)=>e+n.freeCount(t),0);for(;l()<t;){let t=(n.netStrips.get(e)??[]).find(e=>n.freeCount(e)>0);if(!t)throw new np(`no free hole on ${e}`);let r=o(t),l=s(c(t));i.wires.push({a:r.id,b:o(l).id,color:a(e)})}}for(let e of f){let t;if(r.rails.has(e.net)){let r=n.slots.flatMap((t,r)=>n.railsOf(e.net,r,`L`)).filter(e=>n.railUsed.has(e)),i=r.find(e=>n.freeCount(e)>Uf)??r.find(e=>n.freeCount(e)>0),a=t=>u(e.net,t,`L`,Uf)??u(e.net,t);t=o(e.kind===`wire`?a(e.board):i??a(0))}else t=o((n.netStrips.get(e.net)??[]).find(e=>n.freeCount(e)>0));e.kind===`wire`?i.wires.push({a:e.from,b:t.id,color:a(e.net)}):e.kind===`lead`?i.leads.push({id:e.id,lead:e.lead,to:t.id}):i.probes.push({ch:e.ch,end:e.end,to:t.id})}for(let t of r.rails){let r=d(t).filter(e=>n.railUsed.has(e));for(let i=1;i<r.length;i++){if(e.group(r[i-1])===e.group(r[i]))continue;let a=e=>new Set(n.stripHoles(e).filter(e=>n.isFree(e)).map(e=>e.row)),o=a(r[i]),s=[...a(r[i-1])].sort((e,t)=>e-t).find(e=>o.has(e));l(r[i-1],r[i],t,s)}}return i}function ap(e,t){let n=0,r=new Map,i=new Map;for(let a of e.parts){let e=P(a.partId);for(let o of e.pins){let s=a.pins[o];Yf(e)?(n++,s&&i.set(s,(i.get(s)??0)+3-1)):s?t.rails.has(s)||r.set(s,(r.get(s)??0)+1):n++}}for(let[e,t]of r)n+=Math.max(0,Math.ceil((t-(i.get(e)??0))/3));return n}function op(e,t){let n=e=>{if(e.preset===`custom`)return!1;let t=Eo(e.preset);return e.rows===t.rows&&e.railsPerSide===t.railsPerSide&&e.splitRails===t.splitRails};if(!(t.boards.length>0&&t.boards.length<=Hf&&t.boards.every((e,t)=>e.id===`B${t+1}`&&e.rotation===0&&n(e.geometry))))return null;let r=t.boards.map(e=>e.geometry.preset);if(e.boards&&e.boards.map(e=>Gf[e]).join()!==r.join())return null;let i=xf(Bf(t));if(!(`circuit`in i))return null;let a=new Map;for(let n of e.parts){let e=e=>(e.name??e.id??``).toLowerCase()===n.name.toLowerCase(),r=i.circuit.parts.find(e),o=t.parts.find(e);r&&o&&r.partId===n.partId&&P(n.partId).pins.every(e=>(r.pins[e]??null)===(n.pins[e]??null))&&a.set(n,o)}if(a.size===0)return null;let o=Pf(t);return{presets:r,at:t.boards.map(e=>({x:e.x,y:e.y})),parts:a,wires:t.wires,nameAt:e=>{let t=o.netOf(e);return t===``?void 0:o.nameOf(t).toLowerCase()}}}function sp(e,t,n,r,i){let a=new ep(t,n),o=()=>!r||a.L.slots.length>=Hf||(a.addBoard(`full830`),!1);for(let n of e.insts){let e=n.kind===`pbb509`?a.L.slots.findIndex(e=>e.preset===`pbb509`):0;if(n.kind===`supply`||n.kind===`pbb509`)for(let r of Object.values(n.terms)){let n=r&&t.rails.has(r)?a.primaryRail(r,e):void 0;n&&a.L.railUsed.add(n)}}let s=new Set,c=[...i?.parts??[]].sort(([e],[t])=>Number(Yf(P(t.partId)))-Number(Yf(P(e.partId))));for(let[e,t]of c)a.keep(e,P(e.partId),t)&&s.add(e);for(let t of i?.wires??[]){let n=i?.nameAt(t.a);n!==void 0&&n===i?.nameAt(t.b)&&e.netNames[n]!==void 0&&a.keepWire(t,n)}let l=$f(e,t);for(let e of[`chip`,`other`])for(let t of l){let n=P(t.partId);if(!(s.has(t)||Yf(n)!==(e===`chip`))){for(;!(e===`chip`?a.chip(t,n):a.other(t,n));)if(o())return r?`big`:`small`}}try{return{pl:a,w:ip(a,e)}}catch(n){if(!(n instanceof np))throw n;return r?a.L.slots.length>=Hf?`big`:sp(e,t,[...a.L.slots.map(e=>e.preset),`full830`],r,i):`small`}}var cp=class extends Error{},lp=(e,[t,n])=>Math.min(1,Math.max(0,(e-t)/(n-t)));function up(e,t,n){for(let r of t.insts)if(r.kind===`supply`){let t=e.instruments.find(e=>e.kind===`supply`);t?.kind===`supply`&&(t.on=r.on,t.out={A:{v:r.A??0,iLim:r.Alim},B:{v:r.B??0,iLim:r.Blim}})}else if(r.kind===`pbb509`){let t=e.instruments.find(e=>e.kind===`pbb509`&&e.board===n);t?.kind===`pbb509`&&(t.on=r.on,r.pos!==void 0&&(t.vPos=lp(r.pos,Os)),r.neg!==void 0&&(t.vNeg=lp(r.neg,ks)))}else if(r.kind===`scope`){let t=e.instruments.find(e=>e.kind===`scope`);t?.kind===`scope`&&(r.sdiv!==void 0&&(t.sdiv=r.sdiv),r.vdiv.forEach((e,n)=>{e!==void 0&&(t.ch[n].vdiv=e)}))}else if(r.kind===`fgen`){let t=e.instruments.find(e=>e.kind===`fgen`);t?.kind===`fgen`&&Object.assign(t,dp(r,t))}}function dp(e,t){let n=Ko.find(t=>3*t>=e.freq*(1-1e-9))??Ko[Ko.length-1],r={on:!0,wave:e.wave,range:n,freq:e.freq,cmosPull:!1,offsetPull:e.offset!==void 0,offset:e.offset??t.offset,dutyPull:e.duty!==void 0,duty:e.duty??t.duty};if(e.vpp!==void 0){let t=e.vpp>=2?0:e.vpp>=.2?1:2;Object.assign(r,{amp:Math.min(20,Math.max(2,e.vpp*10**t)),ampPull:t>=1,att:t>=2})}return r}function fp(e,t,n){let r=new Map;for(let t of e.parts)for(let e of P(t.partId).pins){let n=t.pins[e];n&&!r.has(n)&&r.set(n,`${t.name}#${e}`)}for(let t of e.insts)for(let[e,i]of Object.entries(t.terms))i&&!r.has(i)&&((t.kind===`supply`||t.kind===`fgen`)&&r.set(i,`${t.id}/${e}`),t.kind===`pbb509`&&n&&r.set(i,`${n}/post:${e}`));return Object.keys(e.netNames).flatMap(n=>{let i=r.get(n)??pp(e,t,n);return i?[{name:e.netNames[n],at:i}]:[]})}function pp(e,t,n){for(let r of e.insts){if(r.kind===`dmm`){for(let e of[`red`,`black`])if(r.terms[e]===n)return t.leads.find(t=>t.id===r.id&&t.lead===e)?.to}if(r.kind===`scope`){for(let[e,i]of[`CH1`,`CH2`].entries())if(r.terms[i]===n)return t.probes.find(t=>t.ch===e&&t.end===`tip`)?.to;if(r.terms.GND===n)return t.probes.find(e=>e.end===`clip`)?.to}}}function mp(e,t,n,r,i,a=[]){let o=structuredClone(t),s={...o,boards:[],parts:[],wires:[],instruments:o.instruments.filter(e=>e.kind!==`pbb509`).map(e=>e.kind===`dmm`?{...e,leads:{red:null,black:null}}:e.kind===`scope`?{...e,ch:e.ch.map(e=>({...e,tip:null,clip:null}))}:e)};delete s.nets,delete s.kick;let c=e=>{let t=mu(s,e,n);if(`error`in t)throw new cp(`${e.op}: ${t.error}`);s=t.bench},l={x:0,y:0};for(let[e,t]of r.L.slots.entries())if(a[e]?l=a[e]:e>0&&(l={x:l.x+Ml(r.L.slots[e-1].g).maxX-Ml(t.g).minX,y:l.y}),c({op:`addBoard`,preset:t.preset,at:l}),s.boards[e].id!==t.id)throw new cp(`board ${s.boards[e].id} should be ${t.id}`);let u=[...r.placed].sort((t,n)=>e.parts.indexOf(t.p)-e.parts.indexOf(n.p));for(let{p:e,def:t,pin1:n,rotation:r,span:i,lead:a}of u){c({op:`addPart`,partId:t.id,pin1:n,rotation:r,...a?{lead:a}:i===void 0?{}:{span:i},id:e.name});for(let[n,r]of Object.entries(e.params)){let i=t.params.find(e=>e.name===n),a=i?Math.min(i.max??1/0,Math.max(i.min??-1/0,r)):r;c({op:`setParam`,id:e.name,name:n,value:a})}}for(let{a:e,b:t,color:n}of[...r.kept,...i.wires])c({op:`wire`,a:e,b:t,color:n});for(let t of e.insts)t.kind===`dmm`&&(c({op:`setMode`,id:t.id,mode:t.mode}),t.range!==`auto`&&c({op:`setRange`,id:t.id,range:t.range}),c({op:`setRedJack`,id:t.id,jack:t.mode===`DCA`||t.mode===`ACA`?`mA`:`VOhm`}));for(let e of i.leads)c({op:`setLead`,id:e.id,lead:e.lead,to:e.to});for(let e of i.probes)c({op:`setProbe`,id:`SCOPE1`,ch:e.ch,end:e.end,to:e.to});let d=r.L.slots.find(e=>e.preset===`pbb509`)?.id;up(s,e,d),s.nets=fp(e,i,d);for(let{p:e,was:t}of r.placed){let n=s.parts.find(t=>t.id===e.name);n&&t&&hp(n.params,t.params)&&(n.actual={...t.actual})}return s}var hp=(e,t)=>Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([e,n])=>t[e]===n);function gp(e,t,n,r,i){try{let a=mp(e,t,n,r.pl,r.w,i),o=es(a,e=>P(e).pins);if(o.length>0)return{error:o.join(`; `),bug:!0};let s=Yd(e,a);return s?{error:s,bug:!0}:{bench:a}}catch(e){return{error:e.message,bug:!0}}}function _p(e,t,n,r){try{return vp(e,t,n,r)}catch(e){return{error:e.message,bug:!0}}}function vp(e,t,n,r){let i=Jf(e),a=e.boards?.map(e=>Gf[e]),o=a?[...a,...Array(Math.max(0,Hf-a.length)).fill(`full830`)]:Array(Hf).fill(`full830`),s=ap(e,i);if(s>Kd.capacity(o.slice(0,Hf)))return{error:Vf,bug:!1};let c=r?op(e,r):null;if(c){let r=sp(e,i,c.presets,!0,c);if(r!==`small`&&r!==`big`){let i=gp(e,t,n,r,c.at);if(`bench`in i)return i}}let l=a?[[a,!0]]:s>Kd.capacity([`half400`])?[[[`full830`],!0]]:[[[`half400`],!1],[[`full830`],!0]];for(let[r,a]of l){let o=sp(e,i,r,a);if(o!==`small`)return o===`big`?{error:Vf,bug:!1}:gp(e,t,n,o)}return{error:Vf,bug:!1}}function yp(e,t){return e.parts.length===0&&e.wires.length===0?!1:t===null||ns(e)!==t}var bp=e=>Object.hasOwn(N,e)?N[e]:void 0;function xp(e){let{partFiles:t,...n}=e,r=[],i=new Set;for(let t of e.parts){let e=bp(t.partId)?.custom;e&&!i.has(t.partId)&&(i.add(t.partId),r.push(da(e.text,t.partId)))}return r.length?{...n,partFiles:r}:n}function Sp(e){for(let t of e){let e=At(t);`part`in e&&ga(e.part,`bench`)}}function Cp(e){let{partFiles:t,...n}=e,r=[],i=[];if((t??[]).forEach((e,t)=>{let n=At(e);if(`part`in n){r.push(n.part);return}let a=`This bench's part ${Ot(e)??t+1}`;for(let e of n.problems)i.push(e.line===null?`${a}: ${e.text}`:`${a}, line ${e.line}: ${e.text}`)}),i.length)return{bench:n,notices:[],problems:i,undo:()=>{}};let a=ya(`bench`).map(e=>e.custom.text);for(let e of ya(`bench`))va(e.id);let o=new Map,s=[];for(let e of r){let t=ga(e,`bench`);o.set(e.id,t),t!==e.id&&s.push(`This bench brings its own copy of ${e.id}, called ${t} here.`)}let c=()=>{for(let e of ya(`bench`))va(e.id);Sp(a)};return{bench:{...n,parts:e.parts.map(e=>o.has(e.partId)?{...e,partId:o.get(e.partId)}:e)},notices:s,problems:i,undo:c}}function wp(e){let t=new Set(e.parts.map(e=>e.partId));for(let e of ya(`bench`))t.has(e.id)||va(e.id)}var Tp=null,Ep=!1;function Dp(e){let t=Ep;Ep=!0;try{return e()}finally{Ep=t}}function Op(e){Tp=e;let t=ba(()=>{let t=e.bench;Ep||t.parts.some(e=>bp(e.partId)?.custom)&&t.parts.every(e=>bp(e.partId))&&e.setBench(t)});return()=>{t(),Tp===e&&(Tp=null)}}function kp(e){let t=_a(e);return Ap(e,t),t}function Ap(e,t){let n=Tp;n&&n.bench.parts.some(t=>t.partId===e)&&n.setBench({...n.bench,parts:n.bench.parts.map(n=>n.partId===e?{...n,partId:t}:n)})}var jp=H(null),U=H(Yo(()=>({gain:{},offset:{}}))),Mp=H(null),W=H(`connecting`),Np=H(null),Pp=H(null),Fp=H(`select`),Ip=H(`black`),Lp=H(null),G=H(null),Rp=H(null),zp=H(!1),Bp=H(!1),Vp=H(0),Hp=H(null),Up=H(null),Wp=H(!1),Gp=H(!1),Kp=H(!1),qp=H(!1),Jp=H(!1),Yp=H(null),Xp=new _u,Zp=7e3,Qp={op:`The simulator restarted this circuit from a solved operating point.`,fresh:`The simulator restarted this circuit from rest.`},$p=`The simulator recovered from a problem with this circuit.`,em,tm=null;function K(e,t,n=!1){Rp.value={kind:e,text:e===`error`?ud(t):t},clearTimeout(em),n||(em=setTimeout(()=>{Rp.value=null},Zp))}var nm={op:`addBoard`,preset:`half400`,at:{x:0,y:0}};function rm(e){let t=mu(e,nm,Math.random);return`bench`in t?t.bench:e}function im(e){U.value=e.bench,!e.held&&om.peek()&&(om.value=null),zp.value=Xp.canUndo,Bp.value=Xp.canRedo;let t=Pp.value,n=t?.kind===`part`?e.bench.parts:t?.kind===`wire`?e.bench.wires:e.bench.boards;t&&!n.some(e=>e.id===t.id)&&(Pp.value=null)}var am,om=H(null),sm=!1;function cm(){sm=!0}function lm(){jp.value?.runAgain(),om.value=null}function um(e){let t=jp.value;jp.value=e,am?.(),am=Op(e),e.subscribe(t=>{Mp.value=t,t.restart===`fresh`?K(`info`,Qp.fresh):t.recovered&&K(`info`,$p),e.bench!==U.value&&im(e)});let n=sm;if(sm=!1,t)try{e.setBench(t.bench,n?{held:!0}:void 0),n&&(om.value=[ad,od(t.bench)].filter(Boolean).join(` `))}catch(e){K(`error`,`could not restore the bench after reconnecting: ${e.message}`)}else e.setBench(rm(e.bench));Mp.value=e.live(),im(e)}function q(e){let t=jp.value;if(!t||W.value!==`connected`)return`not connected to the simulator yet`;let n=Xp.do(t.bench,e,Math.random);if(typeof n==`string`)return K(`error`,n),n;try{t.setBench(n)}catch(e){Xp.rollback();let t=e.message;return K(`error`,t),t}return Rp.value=null,im(t),null}function dm(e,t,n){let r=jp.value;if(!r||W.value!==`connected`)return;let i=mu(r.bench,{op:`setParam`,id:e,name:t,value:n},Math.random);if(`error`in i)K(`error`,i.error);else{try{r.setBench(i.bench)}catch(e){K(`error`,e.message);return}U.value=r.bench}}function fm(e,t,n){let r=jp.value;if(!r||W.value!==`connected`)return;let i=structuredClone(r.bench),a=i.instruments.find(n=>n.id===e&&n.kind===t);if(a){n(a);try{r.setBench(i)}catch(e){K(`error`,e.message);return}U.value=r.bench}}function pm(e){let t=jp.value;if(!t)return;let n=e===`undo`?Xp.undo():Xp.redo();if(n){try{t.setBench(hu(t.bench,n))}catch(t){e===`undo`?Xp.redo():Xp.undo(),K(`error`,t.message);return}Rp.value=null,im(t)}}var mm=()=>pm(`undo`),hm=()=>pm(`redo`),gm=e=>P(e).pins,_m=()=>yp(U.value,tm),vm=()=>!_m()||confirm(`Replace the current bench? Unsaved changes will be lost.`),ym=`kept the current bench`;function bm(e,t,n=()=>!0){let r=jp.value;if(!r)return`not connected to the simulator yet`;let i=[],a=Dp(()=>{let t;try{if(t=Cp(ds(e)),t.problems.length)throw Error(t.problems.join(` `));let a=t.bench;i=t.notices;let o=es(a,gm);if(o.length>0)throw Error(`bench file is inconsistent: ${o.slice(0,3).join(`; `)}${o.length>3?`; and ${o.length-3} more`:``}`);return n()?(r.setBench(a,{start:!0}),null):(t.undo(),ym)}catch(e){t?.undo();let n=e.message;return K(`error`,n),n}});return a===null?(tm=ns(r.bench),wp(r.bench),Xp.clear(),Pp.value=null,G.value=null,im(r),Vp.value++,K(`info`,[t?`Loaded ${t}.`:`Bench loaded.`,...i].join(` `),i.length>0),null):a}function xm(){let e=U.value.instruments.flatMap(e=>e.kind===`dmm`?[e.error]:[]),t=0;bm(ns(rm(Yo(()=>e[t++]??{gain:{},offset:{}}))),void 0,vm)===null&&K(`info`,`New bench.`)}function Sm(e){let t=bm(e,`your last bench`,vm);return t===null&&(tm=null),t}function Cm(e,t,n){Wp.value=!1,bm(e,t,vm)===null&&n&&K(`info`,`Loaded ${t}: ${n}.`,!0)}async function wm(){try{let e=await vd();e!==null&&bm(e,void 0,vm)}catch(e){K(`error`,`could not read the file: ${e.message}`)}}async function Tm(){try{await _d(ns(xp(U.value)),`bench.bench.json`)&&(tm=ns(U.value),K(`info`,`Bench saved.`))}catch(e){K(`error`,`could not save the file: ${e.message}`)}}var Em=`The Virtual Lab could not lay this circuit out. This is a bug in the site, not in your file: please send Liam the circuit file.`,Dm={half400:`half board`,full830:`full board`,pbb509:`PBB-509`},Om=[``,`a`,`two`,`three`,`four`];function km(e){let t=new Map;for(let n of e.boards){let e=Dm[n.geometry.preset]??`board`;t.set(e,(t.get(e)??0)+1)}let n=[...t].map(([e,t])=>t===1?`a ${e}`:`${Om[t]??t} ${e}s`);return n.length>1?`${n.slice(0,-1).join(`, `)} and ${n[n.length-1]}`:n[0]??`no board`}function Am(e){let t=xf(e);if(`problems`in t)return t.problems;let n=U.value,r=n.instruments.flatMap(e=>e.kind===`dmm`?[e.error]:[]),i=0,a={...Yo(()=>r[i++]??{gain:{},offset:{}}),ideal:n.ideal},o=_p(t.circuit,a,Math.random,n);if(`error`in o)return o.bug?{fault:Em}:[{line:null,text:o.error}];let s=bm(ns(o.bench),void 0,vm);if(s===ym)return[];if(s!==null)return{fault:ud(s)};let c=o.bench.parts.length;return K(`info`,`Imported ${c} part${c===1?``:`s`} on ${km(o.bench)}.`,!0),null}function jm(){Yp.value={title:`Circuit file`,text:Bf(U.value),save:`circuit.txt`}}async function Mm(){let e=Vd(U.value);try{await navigator.clipboard.writeText(e)}catch{Yp.value={title:`AI instructions`,text:e};return}K(`info`,`AI instructions copied. Paste them into your chatbot, then describe your circuit.`)}var Nm=Object.assign;function Pm(e,t){for(var n in e)if(n!=`__source`&&e[n]!==t[n])return!0;for(var r in t)if(r!=`__source`&&!(r in e))return!0;return!1}var Fm=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;function Im(e,t){function n(e){var n=this.props.ref;return n!=e.ref&&n&&(typeof n==`function`?n(null):n.current=null),t?!t(this.props,e)||n!=e.ref:Pm(this.props,e)}function r(t){return this.shouldComponentUpdate=n,y(e,t)}return r.displayName=`Memo(`+(e.displayName||e.name)+`)`,r.prototype.isReactComponent=!0,r.type=e,r}var Lm=Symbol.for(`react.element`),Rm=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,zm=/[A-Z0-9]/g,Bm=typeof document<`u`,Vm=function(e){return/fil|che|rad/.test(e)};S.prototype.isReactComponent=!0,[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(S.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Hm=e.event;e.event=function(e){return Hm&&(e=Hm(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Um={configurable:!0,get:function(){return this.class}},Wm=e.vnode;e.vnode=function(e){if(typeof e.type==`string`)(function(e){var t=e.props,n=e.type,r={},i=n.indexOf(`-`)==-1;for(var a in t){var o=t[a];if(!(a==`value`&&`defaultValue`in t&&o==null||Bm&&a==`children`&&n==`noscript`||a==`class`||a==`className`)){if(a==`style`&&o&&o.constructor==Object){var s=void 0;for(var c in o)typeof o[c]!=`number`||Fm.test(c)||(s||=o=Nm({},o),o[c]+=`px`)}else if(a==`defaultValue`&&`value`in t&&t.value==null)a=`value`;else if(a==`download`&&!0===o)o=``;else if(a==`translate`&&o===`no`)o=!1;else if(a[0]==`o`&&a[1]==`n`){var l=a.toLowerCase();l==`ondoubleclick`?a=`ondblclick`:l!=`onchange`||n!=`input`&&n!=`textarea`||Vm(t.type)?l==`onfocus`?a=`onfocusin`:l==`onblur`&&(a=`onfocusout`):l=a=`oninput`,l==`oninput`&&r[a=l]&&(a=`oninputCapture`)}else i&&Rm.test(a)?a=a.replace(zm,`-$&`).toLowerCase():o===null&&(o=void 0);r[a]=o}}if(n==`select`){var u=r.defaultValue==null?r.multiple&&Array.isArray(r.value)?r.value:null:r.defaultValue;u!=null&&(r.value=O(t.children).forEach(function(e){e.props.selected=r.multiple?u.indexOf(e.props.value)!=-1:u==e.props.value}))}t.class&&!t.className?(r.class=t.class,Object.defineProperty(r,"className",Um)):t.className&&(r.class=r.className=t.className),e.props=r})(e);else if(typeof e.type==`function`&&(`ref`in e.props&&`prototype`in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=Nm({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!(`ref`in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=Lm,Wm&&Wm(e)};var Gm=Symbol.for(`pv`),Km=0;Array.isArray;function J(t,n,r,i,a,o){n||={};var s,c,l=n;if(`ref`in l&&typeof t!=`function`)for(c in l={},n)c==`ref`?s=n[c]:l[c]=n[c];var u={type:t,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Gm,__v:--Km,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),e.vnode&&e.vnode(u),u}var qm=`abcdefghij`,Jm=.36,Ym=.62,Xm=[`+`,`COM`,`-`,`5V`],Zm={"+":`#c9453b`,COM:`#2b2e34`,"-":`#3763b8`,"5V":`#d98a1f`};function Qm(e){let[t,n]=Al(e),r={minX:t-Tl-.5,minY:-Tl-El,maxX:n+Tl+.5,maxY:e.rows-1+Tl+El};return e.preset===`pbb509`?{minX:r.minX-3,minY:r.minY-2,maxX:34,maxY:r.maxY+2}:r}function $m(e){return{x:22,y:19+e*5}}function eh(e,t,n){let r=e.railsPerSide,i=[];return r>=1&&i.push({name:`L1`,x:-(r+1),line:-(r+1)-.7,plus:r===1}),r===2&&i.push({name:`L2`,x:-2,line:-1,plus:!0}),r===2&&i.push({name:`R2`,x:12,line:11,plus:!0}),r>=1&&i.push({name:`R1`,x:r===2?13:12,line:(r===2?13:12)+.7,plus:r===1}),i.map(e=>{let r=n.filter(n=>n.id.startsWith(`${t}/${e.name}.`)).map(e=>e.y).sort((e,t)=>e-t),i=[];for(let e of r){let t=i[i.length-1];t&&e-t[t.length-1]<=1?t.push(e):i.push([e])}return{...e,ys:i}})}var th=Im(function({id:e,geometry:t,rotation:n}){let r=Mo(e,t),i=eh(t,e,r),a=jl(t),o=[];for(let e=1;e<=t.rows;e++)(e===1||e%5==0)&&o.push(e);let s=t.preset===`pbb509`,c=wl(n),l=(e,t)=>c===0?void 0:`rotate(${c} ${e} ${t})`,u=(e,t,n,r,i)=>J(`text`,{class:t,x:n,y:r,"text-anchor":`middle`,"dominant-baseline":`central`,transform:l(n,r),children:i},e);return J(`g`,{children:[s&&J(nh,{g:t,up:c}),J(`rect`,{class:`board-body`,x:a.minX,y:a.minY,width:a.maxX-a.minX,height:a.maxY-a.minY,rx:.9,filter:`url(#b-board-sh)`}),J(`rect`,{class:`board-channel`,x:4.5,y:-.7,width:1,height:t.rows+.4,rx:.3}),i.map(e=>e.ys.map(t=>J(`line`,{class:e.plus?`rail-red`:`rail-blue`,x1:e.line,x2:e.line,y1:t[0]-.5,y2:t[t.length-1]+.5},`${e.name}${t[0]}`))),r.map(e=>J(`rect`,{class:`hole`,x:e.x-Jm/2,y:e.y-Jm/2,width:Jm,height:Jm,rx:.08},e.id)),[...qm].map((e,n)=>{let r=n<5?n:n+1;return[u(`t${e}`,`label`,r,-El,e),u(`b${e}`,`label`,r,t.rows-1+El,e)]}),o.map(e=>u(`r${e}`,`label label-row fine`,5,e-1,String(e))),i.map(e=>[u(`${e.name}t`,`label ${e.plus?`mark-red`:`mark-blue`}`,e.x,-El,e.plus?`+`:`−`),u(`${e.name}b`,`label ${e.plus?`mark-red`:`mark-blue`}`,e.x,t.rows-1+El,e.plus?`+`:`−`)])]})});function nh({g:e,up:t}){let n=Ml(e);return J(`g`,{children:[J(`rect`,{class:`plate`,x:n.minX,y:n.minY,width:n.maxX-n.minX,height:n.maxY-n.minY,rx:2,filter:`url(#b-board-sh)`}),J(`rect`,{class:`plate-inset`,x:16.5,y:n.minY+2,width:16,height:18.4,rx:1}),J(`text`,{class:`plate-title`,x:24.5,y:n.minY+3.8,"text-anchor":`middle`,"dominant-baseline":`central`,transform:t===0?void 0:`rotate(${t} 24.5 ${n.minY+3.8})`,children:`OUTPUT ADJUST`})]})}function rh({placement:e,lit:t,litPost:n,onPost:r,focus:i=null,selected:a=!1,blocked:o=!1}){let s=Mo(e.id,e.geometry),c=new Map(s.map(e=>[e.id,e])),l=e.geometry.preset===`pbb509`,u=Ml(e.geometry);return J(`g`,{class:`board${o?` blocked`:``}`,"data-board":e.id,transform:`translate(${e.x} ${e.y})${e.rotation===90?` rotate(90)`:``}`,children:[J(th,{id:e.id,geometry:e.geometry,rotation:e.rotation}),(a||o)&&J(`rect`,{class:`board-selected`,x:u.minX-.4,y:u.minY-.4,width:u.maxX-u.minX+.8,height:u.maxY-u.minY+.8,rx:1.2}),t.map(e=>{let t=c.get(e);return t?J(`g`,{class:i&&!i.has(e)?`dim`:void 0,children:[J(`circle`,{class:`hole-halo`,cx:t.x,cy:t.y,r:.62}),J(`rect`,{class:`hole-lit`,x:t.x-Ym/2,y:t.y-Ym/2,width:Ym,height:Ym,rx:.15})]},e):null}),l&&Xm.map((t,i)=>{let{x:a,y:o}=$m(i),s=`${e.id}/post:${t}`;return J(`g`,{class:`post`,onPointerEnter:()=>r(s),onPointerLeave:()=>r(null),children:[J(`circle`,{class:`post-ring`,cx:a,cy:o,r:2,fill:`url(#b-post)`}),J(`circle`,{class:`post-cap`,cx:a,cy:o,r:1.35,fill:Zm[t]}),n===s&&J(`circle`,{class:`post-lit`,cx:a,cy:o,r:2.4}),J(`text`,{class:`plate-label post-name`,x:a+3.4,y:o,"dominant-baseline":`central`,transform:e.rotation===0?void 0:`rotate(${wl(e.rotation)} ${a+3.4} ${o})`,children:t===`-`?`−`:t})]},t)})]})}var ih={black:`#2a2d33`,red:`#d1392e`,blue:`#2f64c8`,green:`#2f9e53`,yellow:`#e8c02a`,orange:`#ee8a1c`,white:`#eceff2`,brown:`#7a4a2a`},ah=.34,oh=.16,sh=2.4;function ch(e){let t=new Map;for(let n of e.boards){for(let e of Mo(n.id,n.geometry))t.set(e.id,bl(n,e));n.geometry.preset===`pbb509`&&Xm.forEach((e,r)=>t.set(`${n.id}/post:${e}`,bl(n,$m(r))))}return t}function lh(e,t,n){let r=n.indexOf(`#`);if(r<1)return t.get(n);let i=e.parts.find(e=>e.id===n.slice(0,r))?.pins[n.slice(r+1)];return i===void 0?void 0:t.get(i)}function uh(e,t){let n=Math.min(sh,Math.hypot(t.x-e.x,t.y-e.y)*oh);return{x:(e.x+t.x)/2,y:(e.y+t.y)/2+n}}function dh(e,t){let n=uh(e,t);return`M ${e.x} ${e.y} Q ${n.x} ${n.y} ${t.x} ${t.y}`}var fh=.35;function ph(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y)||1;return{x1:e.x,y1:e.y,x2:e.x+(t.x-e.x)/n*fh,y2:e.y+(t.y-e.y)/n*fh}}function mh(e,t){let n=uh(e,t);if(Math.hypot(t.x-e.x,t.y-e.y)<3*.35)return{insulation:dh(e,t),ends:[]};let r=fh/(2*Math.hypot(n.x-e.x,n.y-e.y)),i=1-fh/(2*Math.hypot(t.x-n.x,t.y-n.y)),a=(r,i)=>{let a=(1-r)*(1-i),o=(1-r)*i+r*(1-i),s=r*i;return{x:a*e.x+o*n.x+s*t.x,y:a*e.y+o*n.y+s*t.y}},o=a(r,r),s=a(r,i),c=a(i,i);return{insulation:`M ${o.x} ${o.y} Q ${s.x} ${s.y} ${c.x} ${c.y}`,ends:[ph(e,n),ph(t,n)]}}var hh=3;function gh(e,t){let n=Math.min(hh+Math.abs(t.x-e.x)*.15,Math.max(hh,(e.y-t.y)*.6));return`M ${e.x} ${e.y} C ${e.x} ${e.y-n}, ${t.x} ${t.y+Math.max(1,(e.y-t.y)*.25)}, ${t.x} ${t.y}`}function _h({bench:e,points:t,jacks:n,selected:r,interactive:i,onSelect:a,hot:o=null,lit:s=null}){return J(`g`,{class:`wires`,children:e.wires.map(c=>{let l=lh(e,t,c.a),u=lh(e,t,c.b);if(!l||!u)return null;let d=ih[c.color]??c.color,f=n.has(c.a),p=n.has(c.b),m=!f&&!p?mh(l,u):void 0,h=m?m.insulation:f?gh(l,u):gh(u,l),g=f?p?null:u:l,_=m?m.ends:g?[ph(g,{x:g.x,y:g.y+1})]:[],v=f?c.a.split(`/`)[0]:p?c.b.split(`/`)[0]:null;return J(`g`,{class:`wire${v?` cable`:``}${v&&v===o?` hot`:``}${r===c.id?` selected`:``}${s&&!s.has(c.id)?` dim`:``}`,"data-inst":v??void 0,children:[r===c.id&&J(`path`,{d:h,class:`wire-halo`}),J(`path`,{d:h,class:`wire-shadow`}),J(`path`,{d:h,class:`wire-body`,stroke:d}),J(`path`,{d:h,class:`wire-gloss`}),_.map((e,t)=>J(`line`,{class:`wire-metal`,x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2},t)),i&&J(`path`,{d:h,class:`wire-hit`,onPointerDown:e=>{e.stopPropagation(),a(c.id)}})]},c.id)})})}function vh({draft:e}){if(!e)return null;let t=ih[e.color]??e.color;return J(`g`,{class:`wire draft`,children:[J(`path`,{d:dh(e.from,e.to),class:`wire-body`,stroke:t}),J(`circle`,{class:`wire-end`,cx:e.from.x,cy:e.from.y,r:ah,fill:t})]})}var yh={red:{cable:`#c8352a`,dark:`#8f1f17`},black:{cable:`#25282d`,dark:`#0e0f12`}},bh={x:1.25,y:3.1};function xh(e,t,n){return n?{x:0,y:(t.y-e.y)*.9}:bh}function Sh({meters:e,points:t,rests:n,hot:r,tipOf:i,dragging:a,onGrab:o,layer:s}){return J(`g`,{class:`leads leads-${s}`,children:e.flatMap(e=>[`red`,`black`].map(c=>{let l=t.get(`${e.id}/${c===`red`?e.redJack:`COM`}`),u=n.get(`${e.id}/${c}`),d=e.leads[c],f=d===null?void 0:i(d),p=a&&a.dmm===e.id&&a.lead===c?a.at:void 0,m=p??f??u;if(!l||!m)return null;let h=yh[c],g=!p&&f===void 0,_=xh(m,l,g),v=`lead lead-${c}${p?` dragging`:``}${g?` parked`:``}${e.id===r?` hot`:``}`,y={x:m.x+_.x,y:m.y+_.y};return s===`cables`?g?null:J(`g`,{class:`${v} cable`,"data-inst":e.id,children:J(`path`,{d:gh(l,y),class:`lead-cable`,stroke:h.cable})},`${e.id}${c}`):J(`g`,{class:v,children:J(`g`,{class:`lead-tip`,onPointerDown:t=>o(e.id,c,t),children:[J(`title`,{children:`${e.id} ${c} lead: drag onto a hole or post`}),J(`line`,{class:`lead-handle-edge`,x1:m.x+_.x*.28,y1:m.y+_.y*.28,x2:y.x,y2:y.y,stroke:h.dark}),J(`line`,{class:`lead-handle`,x1:m.x+_.x*.28,y1:m.y+_.y*.28,x2:y.x,y2:y.y,stroke:h.cable}),J(`line`,{class:`lead-metal`,x1:m.x,y1:m.y,x2:m.x+_.x*.3,y2:m.y+_.y*.3}),J(`circle`,{cx:m.x,cy:m.y,r:.5,fill:`transparent`})]})},`${e.id}${c}`)}))})}var Ch=e=>Math.min(1,Math.max(0,e));function wh(){return J(x,{children:[J(`linearGradient`,{id:`pn-body`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#3a3f48`}),J(`stop`,{offset:`1`,"stop-color":`#2a2e35`})]}),J(`linearGradient`,{id:`pn-lcd`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#cfd9bd`}),J(`stop`,{offset:`1`,"stop-color":`#b9c5a6`})]}),J(`radialGradient`,{id:`pn-knob`,cx:`0.38`,cy:`0.32`,r:`0.85`,children:[J(`stop`,{offset:`0`,"stop-color":`#5a606b`}),J(`stop`,{offset:`0.55`,"stop-color":`#2d3138`}),J(`stop`,{offset:`1`,"stop-color":`#1b1e23`})]}),J(`radialGradient`,{id:`pn-lamp-on`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff2c8`}),J(`stop`,{offset:`0.5`,"stop-color":`#ffb21f`}),J(`stop`,{offset:`1`,"stop-color":`#d9570a`})]}),J(`radialGradient`,{id:`pn-lamp-red`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[J(`stop`,{offset:`0`,"stop-color":`#ffd9d2`}),J(`stop`,{offset:`0.5`,"stop-color":`#ff4a37`}),J(`stop`,{offset:`1`,"stop-color":`#b3180a`})]}),J(`radialGradient`,{id:`pn-lamp-green`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[J(`stop`,{offset:`0`,"stop-color":`#e6ffd8`}),J(`stop`,{offset:`0.5`,"stop-color":`#4ed66a`}),J(`stop`,{offset:`1`,"stop-color":`#1c8a3b`})]}),J(`radialGradient`,{id:`pn-lamp-off`,cx:`0.4`,cy:`0.35`,r:`0.8`,children:[J(`stop`,{offset:`0`,"stop-color":`#5b6068`}),J(`stop`,{offset:`1`,"stop-color":`#2a2d33`})]})]})}function Th({x:e,y:t,children:n,anchor:r=`middle`,cls:i=``}){return J(`text`,{class:`pn-label ${i}`,x:e,y:t,"text-anchor":r,"dominant-baseline":`central`,children:n})}var Eh=200,Dh=.1,Oh=4e-4,kh=40;function Ah(e,t){let n=e+t;return Math.abs(n)<kh?{detents:0,acc:n}:{detents:n<0?1:-1,acc:0}}function jh({cx:e,cy:t,r:n,norm:r,onNorm:i,typed:a,tip:o,title:s,steps:c}){let l=z(null),u=z(0),[d,f]=L(!1),[p,m]=L(!1),h=-135+270*Ch(r),g=e=>[Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)],_=Array.from({length:11},(e,t)=>g(-135+270*t/10)),v=e=>{e.button===0&&(e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),l.current={y:e.clientY,n:r},f(!0))},y=e=>{let t=l.current;t&&(e.stopPropagation(),i(Ch(t.n+(t.y-e.clientY)/Eh*(e.shiftKey?Dh:1))))},b=e=>{e.stopPropagation(),l.current=null,f(!1)};return J(`g`,{class:`pn-knob`,children:[_.map(([r,i],a)=>J(`line`,{class:`pn-tick`,x1:e+r*(n+.55),y1:t+i*(n+.55),x2:e+r*(n+1.05),y2:t+i*(n+1.05)},a)),J(`g`,{class:`pn-ctl`,onPointerDown:v,onPointerMove:y,onPointerUp:b,onPointerCancel:b,onWheel:e=>{if(e.preventDefault(),e.stopPropagation(),c&&c>1){let t=Ah(u.current,e.deltaY);u.current=t.acc,t.detents!==0&&i(Ch(r+t.detents/(c-1)))}else i(Ch(r-e.deltaY*Oh*(e.shiftKey?Dh:1)))},onDblClick:e=>{e.stopPropagation(),a&&m(!0)},onPointerEnter:()=>f(!0),onPointerLeave:()=>{l.current||f(!1)},children:[J(`title`,{children:s}),J(`circle`,{cx:e,cy:t,r:n+.25,class:`pn-knob-ring`}),J(`circle`,{cx:e,cy:t,r:n,fill:`url(#pn-knob)`,class:`pn-knob-body`}),J(`circle`,{cx:e,cy:t,r:n*.72,class:`pn-knob-cap`}),J(`line`,{class:`pn-knob-ptr`,x1:e+g(h)[0]*n*.28,y1:t+g(h)[1]*n*.28,x2:e+g(h)[0]*n*.9,y2:t+g(h)[1]*n*.9})]}),d&&o&&!p&&J(`g`,{class:`pn-tip`,"pointer-events":`none`,children:[J(`rect`,{x:e-3.2,y:t-n-3.4,width:6.4,height:1.9,rx:.5}),J(`text`,{x:e,y:t-n-2.4,"text-anchor":`middle`,"dominant-baseline":`central`,children:o})]}),p&&a&&J(Mh,{cx:e,cy:t-n-2.4,text:a.text,onDone:e=>{m(!1),e!==null&&a.commit(e)}})]})}function Mh({cx:e,cy:t,text:n,onDone:r}){let i=z(null),[a,o]=L(n),s=z(!1);R(()=>{i.current?.focus(),i.current?.select()},[]);let c=e=>{s.current||(s.current=!0,r(e))};return J(`foreignObject`,{x:e-3.6,y:t-1.2,width:7.2,height:2.4,children:J(`input`,{ref:i,class:`pn-type`,value:a,"aria-label":`Type a value`,spellcheck:!1,onInput:e=>o(e.target.value),onPointerDown:e=>e.stopPropagation(),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?c(e.target.value):e.key===`Escape`&&c(null)},onBlur:e=>c(e.target.value)})})}function Nh({cx:e,cy:t,on:n,onToggle:r,title:i}){return J(`g`,{class:`pn-ctl pn-switch`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),r()},children:[J(`title`,{children:i}),J(`rect`,{x:e-1.1,y:t-1.9,width:2.2,height:3.8,rx:.7,class:`pn-switch-well`}),J(`rect`,{x:e-.65,y:n?t-1.6:t-.15,width:1.3,height:1.75,rx:.45,class:`pn-switch-lever${n?` on`:``}`}),J(`rect`,{x:e-2,y:t-2.6,width:4,height:5.2,fill:`transparent`})]})}function Ph({cx:e,cy:t,r:n=.7,lit:r,tone:i=`amber`}){let a=r?i===`red`?`url(#pn-lamp-red)`:i===`green`?`url(#pn-lamp-green)`:`url(#pn-lamp-on)`:`url(#pn-lamp-off)`;return J(`g`,{class:`pn-lamp${r?` lit`:``}`,children:[r&&J(`circle`,{cx:e,cy:t,r:n*2.1,class:`pn-lamp-halo ${i}`}),J(`circle`,{cx:e,cy:t,r:n+.2,class:`pn-lamp-rim`}),J(`circle`,{cx:e,cy:t,r:n,fill:a})]})}function Y({x:e,y:t,w:n,h:r,label:i,active:a=!1,disabled:o=!1,onPress:s,title:c}){return J(`g`,{class:`pn-ctl pn-button${a?` active`:``}${o?` disabled`:``}`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),o||s()},children:[J(`title`,{children:c??i}),J(`rect`,{x:e,y:t,width:n,height:r,rx:.5}),J(`text`,{x:e+n/2,y:t+r/2+.05,"text-anchor":`middle`,"dominant-baseline":`central`,children:i})]})}var Fh=[[`G`,1e9],[`M`,1e6],[`k`,1e3],[``,1],[`m`,.001],[`µ`,1e-6],[`n`,1e-9],[`p`,1e-12]];function Ih(e,t){if(e===0)return`0 ${t}`.trim();let n=Math.abs(e),[r,i]=Fh.find(([,e])=>n>=e*.9995)??Fh[Fh.length-1];return`${Number((e/i).toPrecision(4))} ${r}${t}`.trim()}function Lh(e){let t=/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*([GMkKmuµnp]?)\s*(?:Ω|ohms?|[FHVAWs])?\s*$/i.exec(e.replace(/μ/g,`µ`));if(!t)return null;let n=t[2]===`K`?`k`:t[2]===`u`?`µ`:t[2],r=Fh.find(([e])=>e===n)?.[1],i=Number(t[1])*(r??1);return Number.isFinite(i)?i:null}var Rh=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2],zh=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1],Bh={E12:Rh,E24:zh};function Vh(e){let t=Bh[e]??zh,n=[];for(let e=0;e<=6;e++)for(let r of t)n.push(Number((r*10**e).toPrecision(6)));return n.push(1e7),n}var Hh=[1e-5,.001,.047],Uh=[200,500],Wh={power:[`Power`,`W`],current:[`Current`,`A`],voltage:[`Voltage`,`V`],reverseVoltage:[`Reverse voltage`,`V`]};function Gh({value:e,unit:t,onCommit:n,label:r}){let[i,a]=L(Ih(e,t)),[o,s]=L(!1);return R(()=>{a(Ih(e,t)),s(!1)},[e,t]),J(`input`,{class:`field${o?` bad`:``}`,"aria-label":r,value:i,spellcheck:!1,onInput:e=>a(e.target.value),onBlur:()=>{let r=Lh(i);r===null?s(!0):(s(!1),r===e?a(Ih(e,t)):n(r))},onKeyDown:n=>{n.key===`Enter`&&n.target.blur(),n.key===`Escape`&&(a(Ih(e,t)),s(!1))}})}function Kh({label:e,children:t}){return J(`div`,{class:`row`,children:[J(`span`,{class:`row-label`,children:e}),J(`span`,{class:`row-value`,children:t})]})}function qh({p:e}){let[t,n]=L(`E24`),r=Vh(t),i=e.params.R,a=r.findIndex(e=>Math.abs(e/i-1)<1e-6);return J(`span`,{class:`picker`,children:[J(`select`,{"aria-label":`E-series`,value:t,onChange:e=>n(e.target.value),children:Object.keys(Bh).map(e=>J(`option`,{value:e,children:e},e))}),J(`select`,{"aria-label":`Standard value`,value:a>=0?String(a):`custom`,onChange:t=>{let n=Number(t.target.value);Number.isFinite(n)&&q({op:`setParam`,id:e.id,name:`R`,value:r[n]})},children:[a<0&&J(`option`,{value:`custom`,children:[Ih(i,`Ω`),` (not in series)`]}),r.map((e,t)=>J(`option`,{value:String(t),children:Ih(e,`Ω`)},t))]})]})}function Jh({p:e}){let t=e.params.L;return J(`span`,{class:`chips`,children:Hh.map(n=>{let r=Math.abs(n/t-1)<1e-6;return J(`button`,{class:`chip${r?` on`:``}`,"aria-pressed":r,onClick:()=>{r||q({op:`setParam`,id:e.id,name:`L`,value:n})},children:Ih(n,`H`)},n)})})}function Yh({p:e}){let t=e.params.Ron??200;return J(`span`,{class:`chips`,children:Uh.map(n=>{let r=Math.abs(n/t-1)<1e-6;return J(`button`,{class:`chip${r?` on`:``}`,"aria-pressed":r,onClick:()=>{r||q({op:`setParam`,id:e.id,name:`Ron`,value:n})},children:Ih(n,`Ω`)},n)})})}function Xh({p:e}){let t=N[e.partId],n=t.params.find(e=>e.name===`tol`);return J(x,{children:t.params.filter(e=>e.name!==`tol`).map(t=>J(`div`,{class:`param`,children:[J(Kh,{label:`${t.name===`R`?`Resistance`:t.name} (nominal)`,children:J(Gh,{label:`${t.name} nominal`,value:e.params[t.name]??t.nominal,unit:t.unit,onCommit:n=>q({op:`setParam`,id:e.id,name:t.name,value:n})})}),t.name===`R`&&J(Kh,{label:`Standard value`,children:J(qh,{p:e})}),t.name===`L`&&J(Kh,{label:`Quick values`,children:J(Jh,{p:e})}),t.name===`Ron`&&J(Kh,{label:`Quick values`,children:J(Yh,{p:e})}),t.tol!==void 0&&J(Kh,{label:`Tolerance`,children:n?J(`select`,{"aria-label":`Tolerance`,value:String(e.params.tol??n.nominal),onChange:t=>q({op:`setParam`,id:e.id,name:`tol`,value:Number(t.target.value)}),children:[J(`option`,{value:`0.05`,children:`±5 %`}),J(`option`,{value:`0.01`,children:`±1 %`})]}):`±${Number((t.tol*100).toPrecision(3))} %`}),t.tol!==void 0&&J(x,{children:[J(Kh,{label:`Actual (measured)`,children:J(Gh,{label:`${t.name} actual`,value:e.actual[t.name]??e.params[t.name]??t.nominal,unit:t.unit,onCommit:n=>q({op:`setActual`,id:e.id,name:t.name,value:n})})}),J(`p`,{class:`hint`,children:`${(((e.actual[t.name]??t.nominal)/(e.params[t.name]??t.nominal)-1)*100).toFixed(2)} % from nominal. Type a measured value to set it as this part's actual value.`})]})]},t.name))})}var Zh={lux:{label:`Light`,unit:`lx`},temp_c:{label:`Temperature`,unit:`°C`}};function Qh(e,t){let n=e.min,r=e.max;return e.scale===`log`?Math.log(t/n)/Math.log(r/n):(t-n)/(r-n)}function $h(e,t){let n=e.min,r=e.max,i=e.scale===`log`?n*(r/n)**t:n+t*(r-n);return e.scale===`log`?Number(i.toPrecision(3)):Math.round(i*10)/10}var eg=(e,t)=>`${e.scale===`log`?Number(t.toPrecision(3)):Number(t.toFixed(1))} ${Zh[e.name]?.unit??``}`.trim();function tg(e){return Lh(e.replace(/\s*(lx|lux|°\s*C|C)\s*$/i,``))}function ng({p:e,c:t}){let n=e.params[t.name]??t.initial,r=n=>dm(e.id,t.name,n),[i,a]=L(eg(t,n)),[o,s]=L(!1);R(()=>{a(eg(t,n)),s(!1)},[n]);let c=e=>{let t=tg(e);t===null?s(!0):(s(!1),r(t))},l=Zh[t.name]?.label??t.name;return J(`div`,{class:`condition`,children:[J(`svg`,{class:`cond-knob`,viewBox:`0 0 12 8.6`,width:84,height:60,children:J(jh,{cx:6,cy:5.2,r:2.2,norm:Qh(t,n),onNorm:e=>r($h(t,e)),tip:eg(t,n),typed:{text:eg(t,n),commit:c},title:`${l} (drag, scroll or double-click to type)`})}),J(`div`,{class:`cond-text`,children:[J(`span`,{class:`row-label`,children:l}),J(`input`,{class:`field${o?` bad`:``}`,"aria-label":l,value:i,spellcheck:!1,onInput:e=>a(e.target.value),onBlur:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur(),e.key===`Escape`&&(a(eg(t,n)),s(!1))}}),J(`span`,{class:`hint`,children:[eg(t,t.min),` to `,eg(t,t.max),t.scale===`log`?`, in decades`:``]})]})]})}var rg={y:3.8,r:3,x:[20.5,28.5]},ig=(e,t)=>e[0]+(e[1]-e[0])*Ch(t),ag=(e,t)=>Ch((t-e[0])/(e[1]-e[0])),og=e=>`${e<0?`−`:`+`}${Math.abs(e).toFixed(2)} V`;function sg({inst:e,placement:t,live:n,onEdit:r}){let i=[{key:`vPos`,range:Os,label:`V+`,cc:`${e.id}/+`},{key:`vNeg`,range:ks,label:`V−`,cc:`${e.id}/-`}];return J(`g`,{class:`panel pbb`,"data-board":t.id,transform:`translate(${t.x} ${t.y})${t.rotation===90?` rotate(90)`:``}`,children:[i.map((t,i)=>{let a=rg.x[i],o=ig(t.range,e[t.key]);return J(`g`,{children:[J(jh,{cx:a,cy:rg.y,r:rg.r,norm:e[t.key],tip:og(o),title:`${t.label} output adjust (drag, scroll or double-click to type volts)`,onNorm:n=>r(e.id,e=>{e[t.key]=Number(n.toFixed(4))}),typed:{text:o.toFixed(2),commit:n=>{let i=Lh(n);i!==null&&r(e.id,e=>{e[t.key]=Number(ag(t.range,i).toFixed(4))})}}}),J(Th,{x:a,y:8.4,cls:`pn-plate`,children:t.label}),J(Ph,{cx:a-1.3,cy:10.4,r:.45,lit:e.on&&(n?.cc[t.cc]??!1),tone:`red`}),J(Th,{x:a+.2,y:10.4,anchor:`start`,cls:`pn-small`,children:`CC`})]},t.key)}),J(Th,{x:20.2,y:13.4,anchor:`start`,cls:`pn-plate`,children:`POWER`}),J(Nh,{cx:27.2,cy:13.4,on:e.on,onToggle:()=>r(e.id,e=>{e.on=!e.on}),title:`Power`}),J(Ph,{cx:30.4,cy:13.4,r:.55,lit:e.on,tone:`green`}),J(`text`,{class:`plate-note`,x:24.5,y:15.3,"text-anchor":`middle`,"dominant-baseline":`central`,children:`limits unverified`})]})}var cg=[`#e8c800`,`#36c6f0`],lg=[`#9b8416`,`#1d6f8f`],ug=48,dg=(e,t,n)=>Math.min(n,Math.max(t,e));function fg(e,t,n){let r=e.getContext(`2d`);if(!r)return;let i=10*ug,a=8*ug;r.fillStyle=`#000`,r.fillRect(0,0,i,a),r.fillStyle=`rgba(170, 170, 170, 0.55)`;let o=ug/5;for(let e=0;e<=10;e++)for(let t=0;t<=40;t++)r.fillRect(Math.min(i-2,e*ug)-1,t*o-1,2,2);for(let e=0;e<=8;e++)for(let t=0;t<=50;t++)r.fillRect(t*o-1,Math.min(a-2,e*ug)-1,2,2);r.strokeStyle=`rgba(170, 170, 170, 0.55)`,r.lineWidth=1,r.beginPath();for(let e=0;e<=50;e++)r.moveTo(e*ug/5,a/2-4),r.lineTo(e*ug/5,a/2+4);for(let e=0;e<=40;e++)r.moveTo(i/2-4,e*ug/5),r.lineTo(i/2+4,e*ug/5);r.stroke();let s=e=>e*ug,c=e=>(4-e)*ug;if(r.lineJoin=`round`,n.mode===`YT`){let e=n.ch[n.trigger.source];if(e.on){let t=c(dg(n.trigger.level/e.vdiv+e.pos,-4,4));r.fillStyle=cg[n.trigger.source],r.beginPath(),r.moveTo(i,t-6),r.lineTo(i-9,t),r.lineTo(i,t+6),r.fill()}for(let[e,n]of(t?.ch??[]).entries())if(!(!n||n.length<4)){r.strokeStyle=cg[e],r.lineWidth=2,r.shadowColor=cg[e],r.shadowBlur=5,r.beginPath(),r.moveTo(s(n[0]),c(n[1]));for(let e=2;e<n.length;e+=2)r.lineTo(s(n[e]),c(n[e+1]));r.stroke(),r.shadowBlur=0}return}let l=t?.xy,u=t?.age;if(!(!l||!u||l.length<4)){r.strokeStyle=cg[0],r.lineWidth=1.6;for(let e=5;e>=0;e--){r.globalAlpha=1-.85*e/5,r.beginPath();for(let t=1;t<u.length;t++)Math.min(5,Math.floor(u[t]*6))===e&&(r.moveTo(s(l[2*t-2]),c(l[2*t-1])),r.lineTo(s(l[2*t]),c(l[2*t+1])));r.stroke()}r.globalAlpha=1}}function pg({scopes:e,inputs:t,rest:n,hot:r,tipOf:i,dragging:a,onGrab:o,layer:s}){return J(`g`,{class:`leads probes-${s}`,children:e.flatMap(e=>{let c=t.get(e.id);return c?[0,1].map(t=>{let l=e.ch[t],u=n=>{let r=a&&a.id===e.id&&a.ch===t&&a.end===n?a.at:void 0,o=l[n];return r??(o===null?void 0:i(o))},d=u(`tip`),f=d??n(c[t],`tip`),p=u(`clip`)??n(c[t],`clip`),m=d===void 0,h=xh(f,c[t],m),g={x:f.x+h.x,y:f.y+h.y},_=`lead probe${a&&a.id===e.id&&a.ch===t?` dragging`:``}${m?` parked`:``}${e.id===r?` hot`:``}`;if(s===`cables`){let n=Math.max(g.y,p.y)+1.5,r=`M ${g.x} ${g.y} Q ${(g.x+p.x)/2} ${n}, ${p.x} ${p.y+.6}`;return J(`g`,{class:`${_} cable`,"data-inst":e.id,children:[!m&&J(`path`,{d:gh(c[t],g),class:`lead-cable`,stroke:`#2c3036`}),(!m||l.clip!==null)&&J(`path`,{d:r,class:`probe-ground`})]},`${e.id}${t}`)}return J(`g`,{class:_,children:[J(`g`,{class:`lead-tip`,onPointerDown:n=>o(e.id,t,`clip`,n),children:[J(`title`,{children:`${e.id} CH${t+1} ground clip: drag onto a hole or post`}),J(`path`,{class:`probe-clip`,d:`M ${p.x-.35} ${p.y+1.5} L ${p.x-.3} ${p.y} L ${p.x+.3} ${p.y} L ${p.x+.35} ${p.y+1.5} Z`}),J(`circle`,{cx:p.x,cy:p.y,r:.5,fill:`transparent`})]}),J(`g`,{class:`lead-tip`,onPointerDown:n=>o(e.id,t,`tip`,n),children:[J(`title`,{children:`${e.id} CH${t+1} probe tip: drag onto a hole or post`}),J(`line`,{class:`lead-handle-edge`,x1:f.x+h.x*.28,y1:f.y+h.y*.28,x2:g.x,y2:g.y,stroke:lg[t]}),J(`line`,{class:`lead-handle`,x1:f.x+h.x*.28,y1:f.y+h.y*.28,x2:g.x,y2:g.y,stroke:`#33373e`}),J(`line`,{class:`probe-band`,x1:f.x+h.x*.62,y1:f.y+h.y*.62,x2:f.x+h.x*.74,y2:f.y+h.y*.74,stroke:cg[t]}),J(`line`,{class:`lead-metal`,x1:f.x,y1:f.y,x2:f.x+h.x*.3,y2:f.y+h.y*.3}),J(`circle`,{cx:f.x,cy:f.y,r:.5,fill:`transparent`})]})]},`${e.id}${t}`)}):[]})})}var mg=(()=>{let e=[];for(let t=0;t<8;t++)for(let n=0;n<8;n++){let r=[t,(t+1)%8],i=[n,(n+1)%8];i.some(e=>r.includes(e))||e.push([r[0]+1,r[1]+1,i[0]+1,i[1]+1])}return e})(),hg=.002;function gg(e,t,n){let r=[[0,0,0],[0,0,0],[0,0,0]],i=[0,0,0];for(let a=0;a<e.length;a++){let o=2*Math.PI*n*a*t,s=[Math.cos(o),Math.sin(o),1];for(let t=0;t<3;t++){i[t]+=s[t]*e[a];for(let e=0;e<3;e++)r[t][e]+=s[t]*s[e]}}let[a,o]=_g(r,i);return Math.hypot(a,o)}function _g(e,t){let n=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),r=n(e);return[0,1,2].map(i=>n(e.map((e,n)=>e.map((e,r)=>r===i?t[n]:e)))/r)}function vg(e,t,n,r,i=100){return{e,tp2:t,tp4:n,v:n/r,i:t/i}}function yg(e){return[`drive_a,drive_b,meas_a,meas_b,v,i`,...e.map(e=>[...e.e,e.v.toExponential(6),e.i.toExponential(6)].join(`,`))].join(`
`)+`
`}function bg(e,t,n=100){let r=e.map(e=>Math.abs(e.tp4/t/(e.tp2/100))),i=r.reduce((e,t)=>e+t,0)/r.length,a=100*Math.sqrt(r.reduce((e,t)=>e+(t-i)**2,0)/r.length)/i;if(!(a<=2))throw Error(`The ring readings spread ${a.toFixed(1)} % (the kit passes below 2 %), so the gain was left as it was. Is this the ring, and is it all ${n} Ω?`);return t*i/(n/8)}function xg(e,t){let n=e.instruments.find(e=>e.id===t);if(!n||n.kind!==`arduino`)return`there is no Arduino ${t} on the bench`;if(!n.on)return`${t} is off`;let r=e.instruments.find(e=>e.kind===`fgen`);if(!r||r.kind!==`fgen`||!r.on)return`the function generator is off`;let i=e.instruments.find(e=>e.kind===`scope`);if(!i||i.kind!==`scope`)return`there is no scope on the bench`;if(!i.ch[0].on||i.ch[0].tip===null||!i.ch[1].on||i.ch[1].tip===null)return`put scope CH1 on TP2 and CH2 on TP4, both on`;if(!i.run)return`the scope is stopped: press RUN/STOP`;let a=4/r.freq/20;return i.sdiv<a?`set the scope to ${Math.ceil(a*1e6)} µs/div or slower, so it holds 3 cycles`:null}var Sg=class{#e;#t;#n;#r;#i=-1;#a=null;#o=0;#s=0;#c=-1/0;#l=[];#u=null;constructor(e,t,n,r){this.#e=e,this.#t=t,this.#n=n,this.#r=r}get running(){return this.#u!==null}start(){let e=xg(this.#e.bench(),this.#t);e?this.#r.onError(e):(this.#l=[],this.#i=-1,this.#c=-1/0,this.#u=this.#e.subscribe((e,t,n,r)=>this.#f(e,t,n,r)),this.#d())}stop(){this.#u?.(),this.#u=null}#d(){if(this.#i++,this.#i>=mg.length){this.stop(),this.#r.onDone(this.#l);return}let e=structuredClone(this.#e.bench()),t=e.instruments.find(e=>e.id===this.#t&&e.kind===`arduino`);t?(t.electrodes=[...mg[this.#i]],this.#o=0,this.#a=null,this.#e.setBench(e),this.#s=this.#e.controlSeq()):(this.stop(),this.#r.onError(`${this.#t} is gone from the bench`))}#f(e,t,n,r=null){if(!this.running||(t<this.#c&&this.#a!==null&&(this.#a=t),this.#a===null&&(n===null?t>this.#c&&this.#o<2&&++this.#o===2&&(this.#a=t):n>=this.#s&&(this.#a=t>this.#c&&Number.isFinite(this.#c)?this.#c:t)),this.#c=t,this.#a===null||e===null))return;let i=this.#e.bench(),a=xg(i,this.#t);if(a){this.stop(),this.#r.onError(a);return}let o=i.instruments.find(e=>e.kind===`fgen`),s=o?.kind===`fgen`?o.freq:0,c=e.window(e.seconds),l=Math.max(0,Math.ceil((Math.max(this.#a,r??-1/0)+hg-c.t0)/c.step));if(((c.ch[0]?.length??0)-l)*c.step<3/s||!c.ch[0]||!c.ch[1])return;let u=gg(c.ch[0].subarray(l),c.step,s),d=gg(c.ch[1].subarray(l),c.step,s),f=vg(mg[this.#i],u,d,this.#n);this.#l.push(f),this.#r.onRow(this.#i,f),this.#d()}},Cg=(e,t,n)=>`M${t},${e} L${t+.8},${e-.8} L${n-.8},${e-.8} L${n},${e} L${n-.8},${e+.8} L${t+.8},${e+.8} Z`,wg=(e,t,n)=>`M${e},${t} L${e+.8},${t+.8} L${e+.8},${n-.8} L${e},${n} L${e-.8},${n-.8} L${e-.8},${t+.8} Z`,Tg={a:Cg(.9,1.1,4.9),g:Cg(5,1.1,4.9),d:Cg(9.1,1.1,4.9),f:wg(.9,1.1,4.9),b:wg(5.1,1.1,4.9),e:wg(.9,5.1,8.9),c:wg(5.1,5.1,8.9)},Eg=Object.keys(Tg),Dg={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`,"-":`g`,O:`abcdef`,L:`def`,E:`adefg`,r:`eg`,F:`aefg`," ":``},Og=10,kg=.72;function Ag(e){let t=[];for(let n of e)n===`.`?t.length===0||t[t.length-1].dp?t.push({ch:` `,dp:!0}):t[t.length-1].dp=!0:t.push({ch:n,dp:!1});return t}function jg(e,t){let n=Ag(e);return n.length<=t?n:n.slice(0,t)}function Mg({x:e,y:t,h:n,count:r,text:i,on:a,off:o,ghost:s=.12,glow:c=!1,places:l}){let u=n/Og,d=n*kg,f=jg(i,r),p=r-f.length;return J(`g`,{class:c?`seg-glow`:void 0,transform:`translate(${e} ${t}) skewX(-5) scale(${u})`,children:Array.from({length:r},(e,t)=>{let n=t>=p?f[t-p]:void 0,r=new Set(Dg[n?.ch??` `]??``),i=l?.[t]??`abcdefgp`;return J(`g`,{transform:`translate(${t*d/u} 0)`,children:[Eg.filter(e=>i.includes(e)).map(e=>J(`path`,{d:Tg[e],fill:o,opacity:s},`o${e}`)),i.includes(`p`)&&J(`circle`,{cx:6.4,cy:9.1,r:.55,fill:o,opacity:s}),Eg.filter(e=>r.has(e)).map(e=>J(`path`,{d:Tg[e],fill:a},e)),n?.dp&&J(`circle`,{cx:6.4,cy:9.1,r:.6,fill:a})]},t)})})}var Ng=3e3,Pg=()=>mg.map(()=>null),X=H({id:null,rows:Pg(),running:!1,gain:242,message:null,key:null,forScan:!1,slow:!1}),Fg=null,Ig=null;function Lg(e){Ig!==null&&clearTimeout(Ig),Ig=e?setTimeout(()=>{Ig=null,X.value.running&&(X.value={...X.value,slow:!0})},Ng):null}var Rg=new WeakMap;function zg(e){let t=Rg.get(e);return t===void 0&&Rg.set(e,t=Sc(e)),t}var Bg=(e,t,n)=>e.id===t&&e.key===zg(n),Vg=(e,t=X.value.gain)=>e.tp4/t/(e.tp2/100);function Hg(e){let t=jp.value;return!t||W.value!==`connected`?null:{bench:()=>t.bench,controlSeq:()=>t.controlSeq(),setBench:e=>{try{t.setBench(e),U.value=t.bench}catch(e){Wg(e.message)}},subscribe:n=>t.subscribe(r=>{zg(t.bench)===e?n(r.trace,r.simTime,r.ctl,r.run):Wg(`the circuit changed`)})}}function Ug(e,t){Wg();let n=zg(U.value),r=Hg(n);r?(X.value={...X.value,id:e,rows:Pg(),running:!0,message:null,key:n,forScan:!!t,slow:!1},Lg(!0),Fg=new Sg(r,e,X.value.gain,{onRow:(e,t)=>{let n=[...X.value.rows];n[e]=t,X.value={...X.value,rows:n,slow:!1},Lg(!0)},onDone:e=>{Fg=null,Lg(!1),X.value={...X.value,running:!1,slow:!1},t?.(e)},onError:e=>{Fg=null,Lg(!1),X.value={...X.value,running:!1,message:e,slow:!1},K(`error`,`Frame stopped: ${e}.`)}}),Fg.start()):K(`error`,`not connected to the simulator yet`)}function Wg(e=null){Fg?.stop(),Fg=null,Lg(!1),X.value.slow&&(X.value={...X.value,slow:!1}),(X.value.running||e)&&(X.value={...X.value,running:!1,message:e})}function Gg(e){Number.isFinite(e)&&e>0&&(X.value={...X.value,gain:e})}function Kg(){let e=X.value.rows;if(e.some(e=>e===null))K(`error`,`Run a whole frame on the test ring first.`);else try{Gg(bg(e,X.value.gain))}catch(e){K(`error`,e.message)}}async function qg(){let e=X.value.rows;if(e.some(e=>e===null))return;let t=X.value.gain;try{await _d(yg(e.map(e=>vg(e.e,e.tp2,e.tp4,t))),`eit_frame.csv`,{description:`EIT frame (eit_image.py)`,mime:`text/csv`,ext:`.csv`})}catch(e){K(`error`,`Could not save the frame: ${e.message}`)}}function Jg(e,t){let n=mg.findIndex(t=>t.join()===e.electrodes.join()),r=mg[n<0?0:(n+t+mg.length)%mg.length];fm(e.id,`arduino`,e=>{e.electrodes=[...r]})}function Yg(e,t){fm(e.id,`arduino`,e=>{e.electrodes[t]=e.electrodes[t]%8+1})}function Xg(e){let t=Uint8Array.from(atob(e.S_f32),e=>e.charCodeAt(0)),n=new DataView(t.buffer),r=new Float32Array(t.length/4);for(let e=0;e<r.length;e++)r[e]=n.getFloat32(4*e,!0);let i=e.area_mm2.length;if(r.length!==e.keys.length*i)throw Error(`the image model's S has ${r.length} values, not ${e.keys.length} × ${i}`);return{keys:e.keys.map(e=>[e[0],e[1],e[2],e[3]]),lam:e.lam,nodes:Float64Array.from(e.nodes_mm),tris:Uint32Array.from(e.tris),area:Float64Array.from(e.area_mm2),cent:Float64Array.from(e.cent_mm),n:i,S:r}}function Zg(e,t,n){for(let t=0;t<n;t++){let r=e[t*n+t];for(let i=0;i<t;i++)r-=e[t*n+i]**2;if(!(r>0))throw Error(`the image step has a singular matrix`);let i=Math.sqrt(r);e[t*n+t]=i;for(let r=t+1;r<n;r++){let a=e[r*n+t];for(let i=0;i<t;i++)a-=e[r*n+i]*e[t*n+i];e[r*n+t]=a/i}}let r=Float64Array.from(t);for(let t=0;t<n;t++){for(let i=0;i<t;i++)r[t]-=e[t*n+i]*r[i];r[t]/=e[t*n+t]}for(let t=n-1;t>=0;t--){for(let i=t+1;i<n;i++)r[t]-=e[i*n+t]*r[i];r[t]/=e[t*n+t]}return r}function Qg(e,t,n){let r=n.length,i=e.n;if(t.length!==r)throw Error(`${t.length} changes for ${r} readings`);let a=t=>e.S.subarray(n[t]*i,n[t]*i+i),o=Array.from({length:r},(e,t)=>a(t)),s=new Float64Array(i);for(let e=0;e<i;e++){let t=0;for(let n of o)t+=n[e]*n[e];s[e]=t>0?1/t:0}let c=new Float64Array(r*r);for(let t=0;t<r;t++){for(let e=t;e<r;e++){let n=0,a=o[t],l=o[e];for(let e=0;e<i;e++)n+=a[e]*l[e]*s[e];c[t*r+e]=n,c[e*r+t]=n}c[t*r+t]+=e.lam}let l=Zg(c,Float64Array.from(t),r),u=new Float64Array(i);for(let e=0;e<r;e++){let t=o[e],n=l[e];for(let e=0;e<i;e++)u[e]+=t[e]*n}for(let e=0;e<i;e++)u[e]*=s[e];return u}function $g(e,t,n=.25){let r=0;for(let n=1;n<e.n;n++)Math.abs(t[n])>Math.abs(t[r])&&(r=n);let i=t[r]<0?-1:1,a=n*Math.abs(t[r]),o=0,s=0,c=0;for(let n=0;n<e.n;n++)i*t[n]<a||(o+=e.cent[2*n]*e.area[n],s+=e.cent[2*n+1]*e.area[n],c+=e.area[n]);return{x:o/c,y:s/c,sign:i}}var e_={...Wo,D:{r:35,deg:135}};function t_(e){let t=e.deg*Math.PI/180;return{x:e.r*Math.cos(t),y:e.r*Math.sin(t)}}function n_(e,t){let n={well:``,mm:1/0};for(let[r,i]of Object.entries(e_)){let a=t_(i),o=Math.hypot(e-a.x,t-a.y);o<n.mm&&(n={well:r,mm:o})}return n}function r_(e){return e[0].map((t,n)=>e.reduce((e,t)=>e+t[n],0)/e.length)}var i_=`modulepreload`,a_=function(e){return`/virtual-lab/`+e},o_={},s_=function(e){return e.pathname.endsWith(`.css`)},c_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},l_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=a_(t,n);let r=s(t),i=s_(r);return c_(o_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:i_,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Z=H({open:!1,arduino:null,label:null,frames:[],baseline:null,repeat:!1,scanning:null}),u_=H(null);function d_(e){let t=e.instruments.find(e=>e.kind===`tank`);return t?Vo(t.wells):null}var f_=(e,t)=>e.label?.trim()||d_(t)||`frame`,p_=e=>[...new Set(e.frames.map(e=>e.label))],m_=(e,t)=>e.frames.filter(e=>e.label===t),h_=(e,t,n)=>({...e,frames:[...e.frames,{label:t,rows:n}]});function g_(e,t){return{...e,frames:e.frames.filter(e=>e.label!==t),baseline:e.baseline===t?null:e.baseline}}var __=(e,t)=>m_(e,t).length?{...e,baseline:t}:e,v_=(e,t)=>e.map(e=>Vg(e,t));function y_(e,t,n,r,i){if(!t)return{kind:`loading`};let a=e.baseline?m_(e,e.baseline):[];if(!e.baseline||!a.length)return{kind:`no-baseline`};let o=r_(a.map(e=>v_(e.rows,r))),s=i?i.flatMap((e,t)=>e?[t]:[]):[],c,l,u;if(i&&s.length&&n!==e.baseline)l=s,c=l.map(e=>(Vg(i[e],r)-o[e])/o[e]),u=`'${n}' vs baseline: frame coming in (${s.length} of ${i.length} readings)`;else{let t=m_(e,n);if(!t.length||n===e.baseline)return{kind:`baseline-only`,baseline:e.baseline};let i=r_(t.map(e=>v_(e.rows,r)));l=i.map((e,t)=>t),c=i.map((e,t)=>(e-o[t])/o[t]),u=`'${n}' (${t.length} frame${t.length>1?`s`:``}) vs baseline '${e.baseline}' (${a.length})`}let d=Qg(t,c,l),f=$g(t,d),p=n_(f.x,f.y);return{kind:`image`,img:d,title:u,x:f.x,y:f.y,sign:f.sign,well:p.well,mm:p.mm,largest:Math.max(...c.map(Math.abs))}}var b_=()=>X.value.running&&X.value.forScan;function x_(){u_.value||l_(()=>import(`./eit-image-model-DCX2pcyZ.js`).then(e=>{u_.value=Xg(JSON.parse(e.default))}),[]).catch(e=>K(`error`,`Could not load the EIT image model: ${e.message}`))}function S_(e){Up.value=null,Z.value={...Z.value,open:!0,arduino:e},x_()}function C_(){Z.value={...Z.value,open:!1,repeat:!1}}function w_(){let e=Z.value;if(!e.arduino)return;let t=f_(e,U.value);Z.value={...e,scanning:t},Ug(e.arduino,e=>{let n={...h_(Z.value,t,e),scanning:null};Z.value=n,n.repeat&&n.open&&setTimeout(w_,0)})}function T_(){Z.value={...Z.value,repeat:!1},w_()}function E_(){Z.value.repeat&&b_()?D_():(Z.value={...Z.value,repeat:!0},b_()||w_())}function D_(){Z.value={...Z.value,repeat:!1,scanning:null},b_()&&Wg()}function O_(e){Z.value={...Z.value,label:e.trim()?e:null}}var k_=10,A_=12,j_=`#c3231b`,M_=`#1c1c1c`,N_=`#24873a`;function P_(e,t){let n=t.flatMap(e=>e.sockets),r=Object.fromEntries(n.filter(e=>e.jack&&!e.off).map(e=>[e.jack,{x:e.x,y:13}])),i=n.filter(e=>e.input!==void 0).sort((e,t)=>e.input-t.input).map(e=>({x:e.x,y:13}));return i.length?{w:e,strip:t,jacks:r,inputs:i}:{w:e,strip:t,jacks:r}}var F_=[0,1,2,3].map(e=>({label:`U${e+1} A B C`,sockets:[0,1,2].map(t=>({x:22+e*74+t*20,kind:`banana`,color:`#2b6fd6`,jack:`D${2+e*3+t}`}))})),I_={supply:P_(300,[{label:`CH1 + −`,sockets:[{x:26,kind:`post`,color:j_,jack:`A+`},{x:50,kind:`post`,color:M_,jack:`A-`}]},{label:`GND`,sockets:[{x:104,kind:`post`,color:N_,jack:`GND`}]},{label:`5V 3A + −`,sockets:[{x:150,kind:`post`,color:j_,jack:`5V+`},{x:174,kind:`post`,color:M_,jack:`5V-`}]},{label:`CH2 + −`,sockets:[{x:250,kind:`post`,color:j_,jack:`B+`},{x:274,kind:`post`,color:M_,jack:`B-`}]}]),dmm:P_(190,[{label:`V·Ω`,sockets:[{x:30,kind:`banana`,color:j_,jack:`VOhm`}]},{label:`COM`,sockets:[{x:72,kind:`banana`,color:M_,jack:`COM`}]},{label:`mA`,sockets:[{x:114,kind:`banana`,color:j_,jack:`mA`}]},{label:`20A`,sockets:[{x:158,kind:`banana`,color:j_,off:!0}]}]),fgen:P_(320,[{label:`OUTPUT 50Ω`,sockets:[{x:60,kind:`post`,color:j_,jack:`OUT`},{x:84,kind:`post`,color:M_,jack:`OUT_GND`}]},{label:`TTL/CMOS`,sockets:[{x:150,kind:`post`,color:j_,jack:`TTL`},{x:174,kind:`post`,color:M_,jack:`TTL_GND`}]}]),scope:P_(480,[{label:`CH1`,sockets:[{x:248,kind:`bnc`,color:`#e8c800`,input:0}]},{label:`CH2`,sockets:[{x:296,kind:`bnc`,color:`#36c6f0`,input:1}]},{label:`EXT TRIG`,sockets:[{x:400,kind:`bnc`,color:`#c8c8c8`,off:!0}]}]),arduino:P_(360,[...F_,{label:`GND`,sockets:[{x:322,kind:`banana`,color:M_,jack:`GND`}]}]),tank:P_(220,Array.from({length:8},(e,t)=>({label:`E${t+1}`,sockets:[{x:22+t*25,kind:`post`,color:`#b08d2a`,jack:`E${t+1}`}]})))},L_={[j_]:`red`,[M_]:`black`,[N_]:`green`};function R_(e,t,n){let r=t.indexOf(`/`),i=r>0?e.instruments.find(e=>e.id===t.slice(0,r)):void 0,a=t.slice(r+1),o=i&&I_[i.kind]?.strip.flatMap(e=>e.sockets).find(e=>e.jack===a&&!e.off);return(o&&L_[o.color])??n}var z_=[`supply`,`dmm`,`fgen`,`scope`,`arduino`,`tank`],B_=e=>{let t=z_.indexOf(e);return t<0?z_.length:t};function V_(e,t){let n=e.instruments.map((e,t)=>({inst:e,i:t})).filter(({inst:e})=>I_[e.kind]).sort((e,t)=>B_(e.inst.kind)-B_(t.inst.kind)||e.i-t.i).map(({inst:e})=>e),r=n.reduce((e,t)=>e+I_[t.kind].w,0)+k_*Math.max(0,n.length-1),i=r>0?Math.min(1,(t.w-24)/r):1,a=new Map,o=A_;for(let e of n){let n=I_[e.kind].w*i,r=184*i;a.set(e.id,{id:e.id,kind:e.kind,x:o,y:t.h-r,w:n,h:r,scale:i}),o+=n+k_*i}return a}var H_=(e,t)=>({x:e.x+t.x*e.scale,y:e.y+t.y*e.scale});function U_(e,t){let n=new Map;for(let r of e.instruments){let e=t.get(r.id),i=I_[r.kind];if(e&&i)for(let t of $o(r)){let r=i.jacks[t.slice(t.indexOf(`/`)+1)];r&&n.set(t,H_(e,r))}}return n}function W_(e){return(I_[e.kind]?.inputs??[]).map(t=>H_(e,t))}var G_={tip:0,clip:-10,lead:0};function K_(e,t){return{x:e.x+G_[t],y:e.y-13-8}}var q_=46,J_=30/4,Y_=13/4,X_=10.4;function Z_(){let e=(e,t,n=.35,r=.3)=>J(`radialGradient`,{id:e,cx:n,cy:r,r:`0.75`,children:t.map(([e,t])=>J(`stop`,{offset:e,"stop-color":t},e))}),t=(e,t)=>J(`linearGradient`,{id:e,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:t.map(([e,t,n])=>J(`stop`,{offset:e,"stop-color":t,"stop-opacity":n??1},e))});return J(x,{children:[t(`da-body`,[[0,`#e9ebe9`],[.55,`#d6d8d6`],[1,`#c6c8c6`]]),t(`da-strip`,[[0,`#34373a`],[1,`#1d1f21`]]),t(`da-btn`,[[0,`#f4f5f4`],[1,`#c9cbc9`]]),t(`da-btn-dark`,[[0,`#55585c`],[1,`#2c2e31`]]),t(`da-win-red`,[[0,`#140b0b`],[1,`#241414`]]),t(`da-win-green`,[[0,`#081109`],[1,`#122016`]]),J(`linearGradient`,{id:`da-glare`,x1:`0`,y1:`0`,x2:`0.6`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.14`}),J(`stop`,{offset:`0.4`,"stop-color":`#fff`,"stop-opacity":`0`})]}),e(`da-knob`,[[0,`#9a9ea2`],[.35,`#55595d`],[.7,`#2b2d30`],[1,`#1b1c1e`]]),e(`da-post-red`,[[0,`#ff7a6e`],[.55,`#c3231b`],[1,`#7d120d`]]),e(`da-post-black`,[[0,`#777`],[.55,`#1c1c1c`],[1,`#000`]]),e(`da-post-green`,[[0,`#7fdc8a`],[.55,`#24873a`],[1,`#11501f`]]),J(`radialGradient`,{id:`da-bnc`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[J(`stop`,{offset:`0.3`,"stop-color":`#111`}),J(`stop`,{offset:`0.31`,"stop-color":`#c7c9cb`}),J(`stop`,{offset:`0.6`,"stop-color":`#c7c9cb`}),J(`stop`,{offset:`0.61`,"stop-color":`#8a8c8e`}),J(`stop`,{offset:`1`,"stop-color":`#6d6f71`})]})]})}var Q_={"#c3231b":`url(#da-post-red)`,"#1c1c1c":`url(#da-post-black)`,"#24873a":`url(#da-post-green)`};function $_({face:e,brand:t,model:n,what:r,full:i=!1,plugs:a,onJack:o,children:s}){let c=I_[e.kind],l=(c?.w??0)/4,u=q_,d=J(x,{children:[J(`text`,{class:`da-brand`,x:1.6,y:X_,children:t}),J(`text`,{class:`da-model`,x:l-1.6,y:X_,"text-anchor":`end`,children:n})]});return J(`g`,{class:`face face-${e.kind} da`,"data-face":e.id,transform:`translate(${e.x} ${e.y}) scale(${e.scale*4})`,children:[J(`rect`,{class:`da-body`,width:l,height:u-.5,rx:1.4,fill:`url(#da-body)`}),J(`path`,{d:`M0 ${J_} V1.4 A1.4 1.4 0 0 1 1.4 0 H${l-1.4} A1.4 1.4 0 0 1 ${l} 1.4 V${J_} Z`,fill:`url(#da-strip)`}),J(`line`,{class:`da-strip-edge`,x1:0,y1:J_,x2:l,y2:J_}),c?.strip.map(t=>{let n=t.sockets.reduce((e,t)=>e+t.x,0)/t.sockets.length/4;return J(`g`,{children:[t.sockets.map(t=>J(ev,{s:t,id:e.id,plug:t.jack?a?.(t.jack):void 0,onJack:o},t.x)),J(`text`,{class:`da-strip-label`,x:n,y:J_-1,"text-anchor":`middle`,fill:t.sockets[0].kind===`bnc`&&!t.sockets[0].off?t.sockets[0].color:void 0,children:t.label})]},t.label)}),i?d:J(`g`,{class:`da-plate`,onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),Up.value=e.id},children:[J(`title`,{children:`Open the full ${r}`}),J(`rect`,{x:.8,y:7.800000000000001,width:l-1.6,height:3.4,fill:`transparent`}),d]}),s,!i&&J(`g`,{class:`da-expand`,children:J(Y,{x:l-5.6,y:u-4.9,w:4.4,h:3.6,label:`⤢`,title:`Open the full ${r}`,onPress:()=>{Up.value=e.id}})})]})}function ev({s:e,id:t,plug:n,onJack:r}){let i=e.x/4,a=e.jack&&!e.off?`${t}/${e.jack}`:void 0,o=a&&r?()=>r(e.jack):void 0,s=e.off?`Not in the simulator yet`:a??`${t} input`;return J(`g`,{class:`da-socket da-${e.kind}${e.off?` off`:``}${o?` pn-ctl`:``}`,onPointerDown:o?e=>e.stopPropagation():void 0,onClick:o?e=>{e.stopPropagation(),o()}:void 0,children:[J(`title`,{children:s}),e.kind===`post`&&J(x,{children:[J(`circle`,{cx:i,cy:Y_+.25,r:2,fill:`#000`,opacity:.35}),J(`circle`,{cx:i,cy:Y_,r:1.9,fill:Q_[e.color]??e.color}),J(`circle`,{cx:i,cy:Y_,r:.45,fill:`#0b0b0b`})]}),e.kind===`banana`&&J(x,{children:[J(`circle`,{cx:i,cy:Y_,r:1.45,fill:`#111`,stroke:e.color,"stroke-width":.7}),J(`circle`,{cx:i,cy:Y_,r:.55,fill:`#000`})]}),e.kind===`bnc`&&J(x,{children:[J(`circle`,{cx:i,cy:Y_,r:2.2,fill:`url(#da-bnc)`}),J(`circle`,{cx:i-2.25,cy:Y_,r:.35,fill:`#8a8c8e`}),J(`circle`,{cx:i+2.25,cy:Y_,r:.35,fill:`#8a8c8e`})]}),n&&J(`circle`,{class:`pn-plug`,cx:i,cy:Y_,r:.95,fill:n}),n&&J(`circle`,{class:`plug-shine`,cx:i-.3,cy:Y_-.3,r:.27}),J(`circle`,{cx:i,cy:Y_,r:2.4,fill:`transparent`})]})}function tv({x:e,y:t,w:n,h:r,tone:i,children:a}){return J(`g`,{children:[J(`rect`,{class:`da-win`,x:e,y:t,width:n,height:r,rx:.5,fill:`url(#da-win-${i})`}),a,J(`rect`,{x:e,y:t,width:n,height:r,rx:.5,fill:`url(#da-glare)`,"pointer-events":`none`})]})}var Q=({x:e,y:t,children:n,anchor:r=`middle`,cls:i=``})=>J(Th,{x:e,y:t,anchor:r,cls:`da-print ${i}`,children:n}),nv=`Not in the simulator yet`,rv=e=>e.replace(/^([A-Za-z]+)(\d+)$/,`$1 $2`),iv=`#ff3b30`,av=150,ov=45,sv=12.6,cv=5.3,lv=3.15;function uv(e,t){if(e===null)return`#c9cbc9`;let n=Math.max(-1,Math.min(1,(e-t)/t/.05)),r=Math.abs(n),[i,a,o]=n<0?[70,120,210]:[205,60,50],s=(e,t)=>Math.round(t+(e-t)*r);return`rgb(${s(i,214)} ${s(a,236)} ${s(o,214)})`}function dv({face:e,inst:t,plugs:n,full:r,onEdit:i}){let a=X.value,o=Bg(a,t.id,U.value),s=(o?a.rows:mg.map(()=>null)).map(e=>e?Vg(e,a.gain):null),c=s.filter(e=>e!==null),l=c.length?c.reduce((e,t)=>e+t,0)/c.length:0,u=c.length?(Math.max(...c)-Math.min(...c))/l:0,d=mg.findIndex(e=>e.join()===t.electrodes.join()),f=o&&a.running,p=c.length===mg.length,m=(e,n,r)=>J(`g`,{class:`pn-ctl`,onPointerDown:e=>e.stopPropagation(),onClick:n=>{n.stopPropagation(),f||Yg(t,e)},children:[J(`title`,{children:`U${e+1}: electrode ${t.electrodes[e]} (click for the next one)`}),J(tv,{x:n,y:14.4,w:7,h:7,tone:`red`,children:J(Mg,{x:n+1.9,y:15.5,h:4.8,count:1,text:t.on?String(t.electrodes[e]):` `,on:iv,off:iv,ghost:.1,glow:!0})}),J(Q,{x:n+3.5,y:23.2,children:`U${e+1} ${r}`})]}),h=f?`reading ${c.length+1} of 40…`:o&&a.message?`stopped: ${a.message}`:p?`mean ${l.toFixed(2)} Ω · spread ${(u*100).toFixed(2)} %`:`Run takes the 40 readings`;return J($_,{face:e,brand:`ARDUINO`,model:`UNO · EIT MUX · ${rv(t.id)}`,what:`Arduino`,full:r,plugs:e=>n.get(`${t.id}/${e}`),children:[J(Q,{x:9.1,y:13,cls:`da-head`,children:`DRIVE`}),J(Q,{x:27.2,y:13,cls:`da-head`,children:`MEASURE`}),m(0,1.6,`+`),m(1,9.6,`−`),m(2,19.6,`+`),m(3,27.6,`−`),J(Y,{x:1.6,y:25.4,w:10.4,h:3,label:`◀ PREV`,disabled:f,title:`The previous setting in the scan order`,onPress:()=>Jg(t,-1)}),J(Y,{x:13.2,y:25.4,w:10.4,h:3,label:`NEXT ▶`,disabled:f,title:`The next setting in the scan order`,onPress:()=>Jg(t,1)}),J(Y,{x:26.4,y:25.4,w:8.2,h:3,label:`USB`,active:t.on,title:`USB power: the pins drive only while it is on`,onPress:()=>{f&&Wg(),i(t.id,e=>{e.on=!e.on})}}),J(Ph,{cx:36.6,cy:26.9,r:.6,lit:t.on,tone:`green`}),J(Q,{x:1.6,y:31.4,anchor:`start`,cls:`sm`,children:d>=0?`setting ${d+1} of 40 in the scan order`:`a setting outside the scan order`}),J(Q,{x:1.6,y:33.6,anchor:`start`,cls:`sm`,children:`E${t.electrodes[0]}–E${t.electrodes[1]} driven, E${t.electrodes[2]}–E${t.electrodes[3]} measured`}),J(Q,{x:1.6,y:37.2,anchor:`start`,cls:`sm${o&&a.message?` da-warn`:``}`,children:h}),Array.from({length:8},(e,t)=>J(`g`,{children:[J(Q,{x:44.2,y:sv+t*lv+lv/2,anchor:`end`,cls:`sm`,children:`${t+1}–${(t+1)%8+1}`}),Array.from({length:5},(e,n)=>{let r=t*5+n,i=mg[r],a=s[r];return J(`g`,{class:`eit-cell${r===d?` now`:``}`,children:[J(`title`,{children:`E${i[0]}–E${i[1]} drive, E${i[2]}–E${i[3]} measure${a===null?``:`: ${a.toFixed(3)} Ω`}`}),J(`rect`,{x:ov+n*cv,y:sv+t*lv,width:5.05,height:2.9,rx:.3,fill:uv(a,l)}),J(`text`,{x:ov+n*cv+5.05/2,y:sv+t*lv+2.9/2,"text-anchor":`middle`,"dominant-baseline":`central`,children:a===null?`${i[2]}–${i[3]}`:a.toFixed(2)})]},n)})]},t)),J(Q,{x:58.25,y:39.4,cls:`sm`,children:`drive pair down, |V/I| in Ω across`}),J(Y,{x:73.6,y:12.6,w:14.8,h:3.2,label:f?`STOP`:`RUN FRAME`,active:f,title:f?`Stop the frame`:`Step the 40 settings and read TP2 (CH1) and TP4 (CH2) after each`,onPress:()=>f?Wg():Ug(t.id)}),J(Y,{x:73.6,y:16.6,w:14.8,h:3.2,label:`SAVE CSV`,disabled:!o||!p,title:`Save the frame as drive_a,drive_b,meas_a,meas_b,v,i (eit_image.py)`,onPress:()=>{qg()}}),J(jh,{cx:77.4,cy:24.4,r:2.4,norm:(a.gain-av)/150,title:`Chain gain (drag, scroll or double-click to type)`,tip:`gain ${a.gain.toFixed(1)}`,onNorm:e=>Gg(Math.round((av+e*150)*10)/10),typed:{text:a.gain.toFixed(1),commit:e=>Gg(Number(e))}}),J(Q,{x:84.6,y:23.6,cls:`da-head`,children:`GAIN`}),J(Q,{x:84.6,y:26,children:a.gain.toFixed(1)}),J(Y,{x:73.6,y:29.2,w:14.8,h:3.2,label:`GAIN FROM RING`,disabled:!o||!p||f,title:`Take the gain off this frame, if it was taken on the test ring of equal resistors`,onPress:Kg}),J(Y,{x:73.6,y:34.2,w:14.8,h:3.2,label:`EIT SCAN`,title:`Open the EIT scan window: sets, baseline and the difference image`,onPress:()=>S_(t.id)})]})}var fv=`-OL-`,pv=[`g`,`bcp`,`abcdefgp`,`abcdefgp`,`abcdefgp`,`abcdefg`],mv={m:.001,µ:1e-6,k:1e3,M:1e6},hv=e=>e.length>1?mv[e[0]]??1:1;function gv(e,t){if(!t)return``;let n=Mc[e],r=n.find(e=>e.full===t.range)??n[n.length-1],i=r.step??r.full/(r.counts+1),a=`  ${fv}`;if(t.overload)return a;if(t.value===null)return``;let o=Math.round(t.value/i);if(Math.abs(o)>r.counts)return a;let s=Math.max(0,Math.round(-Math.log10(i/hv(t.unit)))),c=String(Math.abs(o)).padStart(5,`0`).split(``),l=c.length-1-s;for(let e=0;e<l&&c[e]===`0`;e++)c[e]=` `;c[0]===`0`&&(c[0]=` `);let u=s>0?`${c.slice(0,l+1).join(``)}.${c.slice(l+1).join(``)}`:c.join(``);return`${o<0?`-`:` `}${u}`}var _v=[{label:`DCV`,mode:`DCV`,title:`DC volts`},{label:`ACV`,mode:`ACV`,title:`AC volts, true RMS`},{label:`Ω`,mode:`OHM`,title:`Ohms`},{label:`▷|`,mode:`DIODE`,title:`Diode test`},{label:`DCA`,mode:`DCA`,title:`DC amps (red lead in mA)`},{label:`ACA`,mode:`ACA`,title:`AC amps, true RMS (red lead in mA)`}],vv={DCV:`DCV`,ACV:`ACV`,DCA:`DCA`,ACA:`ACA`,OHM:`Ω`,DIODE:`▷|`},yv=e=>String(Number(e.toPrecision(3)));function bv(e,t){return e===`OHM`?t>=1e6?`${yv(t/1e6)}M`:t>=1e3?`${yv(t/1e3)}k`:yv(t):t>=1?yv(t):t>=.001?`${yv(t*1e3)}m`:`${yv(t*1e6)}µ`}var xv={x:2.5,y:12.2,w:42.5,h:10.2},Sv={x:2.5,w:42.5,gap:.5};function Cv({face:e,inst:t,reading:n,wiring:r,plugs:i,full:a,run:o}){let s=gv(t.mode,n),c=pv.length,l=Math.min(xv.h-1.8,(xv.w-2.4)/(c*kg)),u=e=>i.get(`${t.id}/${e}`)??(e===t.redJack?`#d0382c`:e===`COM`?`#1b1d21`:void 0),d=r?void 0:e=>{(e===`VOhm`||e===`mA`)&&t.redJack!==e&&o({op:`setRedJack`,id:t.id,jack:e})},f=(e,t)=>{let n=(Sv.w-(e.length-1)*Sv.gap)/e.length;return J(`g`,{children:e.map((e,r)=>t(e,Sv.x+r*(n+Sv.gap),n))})},p=Mc[t.mode].map(e=>e.full);return J($_,{face:e,brand:`GW INSTEK`,model:`GDM-8145 · ${rv(t.id)}`,what:`multimeter`,full:a,plugs:u,onJack:d,children:[J(tv,{x:xv.x,y:xv.y,w:xv.w,h:xv.h,tone:`red`,children:J(`g`,{"data-reading":s,children:J(Mg,{x:xv.x+xv.w-1.2-c*l*kg,y:xv.y+(xv.h-l)/2,h:l,count:c,text:s,on:`#ff3b30`,off:`#ff3b30`,ghost:.1,glow:!0,places:pv})})}),J(Ph,{cx:3.4,cy:24.4,r:.5,lit:n!=null,tone:`red`}),J(Q,{x:4.4,y:24.4,anchor:`start`,children:vv[t.mode]}),J(Q,{x:23.75,y:24.4,children:t.range===`auto`?`AUTO`:`MANUAL`}),J(Q,{x:45,y:24.4,anchor:`end`,children:n?.unit??``}),f(_v,(e,n,r)=>J(Y,{x:n,y:26.2,w:r,h:3,label:e.label,title:e.title,active:e.mode===t.mode,disabled:e.mode===null,onPress:()=>{e.mode&&e.mode!==t.mode&&o({op:`setMode`,id:t.id,mode:e.mode})}},e.label)),f([`auto`,...p],(e,n,r)=>J(Y,{x:n,y:30.2,w:r,h:3,label:e===`auto`?`AUTO`:bv(t.mode,e),title:e===`auto`?`Autorange`:`Range ${bv(t.mode,e)}`,active:t.range===e,onPress:()=>{t.range!==e&&o({op:`setRange`,id:t.id,range:e})}},String(e))),t.fuseBlown&&J(`g`,{children:[J(Ph,{cx:3.4,cy:36.4,r:.55,lit:!0,tone:`red`}),J(Q,{x:4.6,y:36.4,anchor:`start`,cls:`da-warn`,children:`FUSE BLOWN`}),J(Y,{x:19.5,y:35,w:11,h:2.8,label:`Replace fuse`,onPress:()=>o({op:`replaceFuse`,id:t.id})})]})]})}var wv=[{unit:`M`,scale:1e6},{unit:`k`,scale:1e3},{unit:``,scale:1},{unit:`m`,scale:.001}];function Tv(e){let t=wv.findIndex(t=>e>=t.scale);t<0&&(t=wv.length-1),t>0&&Number((e/wv[t].scale).toPrecision(5))>=1e3&&--t;let{unit:n,scale:r}=wv[t];return{text:(e/r).toPrecision(5),unit:n}}var Ev=`#ff3b30`,Dv=6,Ov={x:2.5,y:12.2,w:32,h:9},kv=2.1,Av=37.8,jv=(e,t)=>Number(e.toFixed(t)),Mv=(e,t,n)=>Math.min(n,Math.max(t,e)),Nv=e=>e>=1e6?`${e/1e6}M`:e>=1e3?`${e/1e3}k`:String(e);function Pv({cx:e,cy:t,label:n,title:r,input:i}){return J(`g`,{"data-input":i,class:i?`da-socket off`:`da-socket`,children:[J(`title`,{children:r}),J(`circle`,{cx:e,cy:t,r:2.2,fill:`url(#da-bnc)`}),J(`circle`,{cx:e-2.25,cy:t,r:.35,fill:`#8a8c8e`}),J(`circle`,{cx:e+2.25,cy:t,r:.35,fill:`#8a8c8e`}),J(Q,{x:e,y:t+3.6,cls:`sm`,children:n})]})}function Fv({face:e,inst:t,plugs:n,full:r,onEdit:i}){let a=e=>i(t.id,e),o=Tv(t.freq),s=t.on?o.text:` `,c=o.unit,l=Math.min(Ov.h-1.8,(Ov.w-2.4)/(Dv*kg)),u=(e,t,n,r,i=`red`)=>J(`g`,{"data-lamp":e,"data-lit":t,children:J(Ph,{cx:n,cy:r,r:.5,lit:t,tone:i})}),d=e=>a(t=>{t.freq=Number((t.freq*(e/t.range)).toPrecision(10)),t.range=e}),f=[...Ko].reverse(),p=[{label:`SQUARE`,wave:`square`},{label:`TRIANGLE`,wave:`triangle`},{label:`SINE`,wave:`sine`}],m=(e,t,n,r,i,a,o)=>J(`g`,{children:[J(Q,{x:e,y:33.6,children:t}),J(jh,{cx:e,cy:Av,r:kv,norm:n,title:`${t} (drag, scroll or double-click to type)`,tip:r,onNorm:a,typed:{text:i,commit:o}})]}),h=(e,n,r)=>J(`g`,{children:[J(Y,{x:e-3,y:41.8,w:6,h:2.6,label:`PULL`,title:`${r}: ${t[n]?`pulled`:`pushed in`}`,active:t[n],onPress:()=>a(e=>{e[n]=!e[n]})}),u(n,t[n],e-4.2,43.1)]}),g=(e,t,n,r=1)=>{let i=Lh(e);return i===null?null:Mv(i/r,t,n)};return J($_,{face:e,brand:`GW INSTEK`,model:`GFG-8216A · ${rv(t.id)}`,what:`function generator`,full:r,plugs:e=>n.get(`${t.id}/${e}`),children:[J(tv,{x:Ov.x,y:Ov.y,w:Ov.w,h:Ov.h,tone:`red`,children:J(`g`,{"data-reading":t.on?`${s} ${c}Hz`:``,children:J(Mg,{x:Ov.x+Ov.w-1.2-Dv*l*kg,y:Ov.y+(Ov.h-l)/2,h:l,count:Dv,text:s,on:Ev,off:Ev,ghost:.1,glow:!0})})}),[`M`,`k`,`m`,`Hz`].map((e,n)=>J(`g`,{children:[u(`unit-${e}`,t.on&&e===(c||`Hz`),37.6+n%2*6.4,13.6+Math.floor(n/2)*3),J(Q,{x:38.4+n%2*6.4,y:13.6+Math.floor(n/2)*3,anchor:`start`,children:e})]},e)),u(`gate`,!1,37.6,19.6),J(Q,{x:38.4,y:19.6,anchor:`start`,children:`GATE`}),u(`over`,!1,44,19.6),J(Q,{x:44.8,y:19.6,anchor:`start`,children:`OVER`}),J(Y,{x:54,y:13,w:11,h:2.8,label:`INT/EXT`,title:nv,disabled:!0,onPress:()=>{}}),J(Y,{x:54,y:16.4,w:11,h:2.8,label:`GATE`,title:nv,disabled:!0,onPress:()=>{}}),J(Pv,{cx:73,cy:15,label:`VCF IN`,title:nv,input:`vcf`}),f.map((e,n)=>{let r=2.5+n*9,i=Nv(e);return J(`g`,{children:[u(`range-${i}`,t.on&&t.range===e,r+4,22.8),J(Y,{x:r,y:23.8,w:8,h:2.8,label:i,title:`Range ${i}`,active:t.range===e,onPress:()=>d(e)})]},e)}),p.map((e,n)=>{let r=2.5+n*12;return J(`g`,{children:[u(`wave-${e.wave}`,t.on&&t.wave===e.wave,r+5.5,28.2),J(Y,{x:r,y:29.2,w:11,h:2.8,label:e.label,title:`${e.label[0]}${e.label.slice(1).toLowerCase()} wave`,active:t.wave===e.wave,onPress:()=>a(t=>{t.wave=e.wave})})]},e.wave)}),u(`att`,t.att,45.5,28.2),J(Y,{x:40,y:29.2,w:11,h:2.8,label:`ATT −20dB`,title:`Attenuate the output a further 20 dB`,active:t.att,onPress:()=>a(e=>{e.att=!e.att})}),m(7,`FREQUENCY`,zs(t.range,t.freq),`${o.text} ${c}Hz`,String(Number(t.freq.toPrecision(5))),e=>a(t=>{t.freq=Number(Rs(t.range,e).toPrecision(5))}),e=>{let t=Lh(e);t!==null&&a(e=>{e.freq=Mv(t,e.range*.3,e.range*3)})}),m(19,`DUTY`,Gs(t.duty),`${jv(t.duty*100,0)} %`,String(jv(t.duty*100,0)),e=>a(t=>{t.duty=jv(Ws(e),2)}),e=>{let t=g(e,.2,.8,100);t!==null&&a(e=>{e.duty=jv(t,3)})}),m(31,`CMOS`,qs(t.cmos),`${t.cmos.toFixed(1)} V`,t.cmos.toFixed(1),e=>a(t=>{t.cmos=jv(Ks(e),1)}),e=>{let t=g(e,4,14.5);t!==null&&a(e=>{e.cmos=jv(t,1)})}),m(43,`OFFSET`,Us(t.offset),`${t.offset.toFixed(2)} V`,t.offset.toFixed(2),e=>a(t=>{t.offset=jv(Hs(e),2)}),e=>{let t=g(e,-10,10);t!==null&&a(e=>{e.offset=jv(t,2)})}),m(55,`AMPL`,Vs(t.amp),`${t.amp.toFixed(1)} Vpp`,t.amp.toFixed(1),e=>a(t=>{t.amp=jv(Bs(e),2)}),e=>{let t=g(e,2,20);t!==null&&a(e=>{e.amp=jv(t,2)})}),h(19,`dutyPull`,`Duty pull (use the duty knob)`),h(31,`cmosPull`,`CMOS pull (use the CMOS level)`),h(43,`offsetPull`,`Offset pull (use the offset knob)`),h(55,`ampPull`,`Ampl pull (a further −20 dB)`),J(Pv,{cx:65,cy:30,label:`OUTPUT 50Ω`,title:`Output, 50 Ω`}),J(Pv,{cx:74.5,cy:30,label:`TTL/CMOS`,title:`TTL/CMOS output`}),J(Y,{x:62,y:38.6,w:8,h:3,label:`POWER`,title:`Power`,active:t.on,onPress:()=>a(e=>{e.on=!e.on})}),u(`power`,t.on,60.4,40.1)]})}var Iv=.1;function Lv(e,t){let n=e.length;if(n===0)return null;let r=1/0,i=-1/0,a=0;for(let t=0;t<n;t++){let n=e[t];n<r&&(r=n),n>i&&(i=n),a+=n}return{pkpk:i-r,mean:a/n,freq:Rv(e,t,r,i)}}function Rv(e,t,n,r){let i=r-n;if(!(i>0)||!(t>0))return null;let a=(r+n)/2,o=i*Iv,s=t=>{let n=t;for(;n>0&&e[n-1]>=a;)n--;return n===0?0:n-1+(a-e[n-1])/(e[n]-e[n-1])},c=0,l=[];for(let t=0;t<e.length;t++)e[t]<a-o?c=-1:e[t]>a+o&&(c===-1&&l.push(s(t)),c=1);return l.length<2?null:(l.length-1)/((l[l.length-1]-l[0])*t)}var zv={V:[[1,``],[.001,`m`],[1e-6,`µ`]],Hz:[[1e6,`M`],[1e3,`k`],[1,``]],s:[[1,``],[.001,`m`],[1e-6,`µ`],[1e-9,`n`]]};function Bv(e,t){if(e===null||!Number.isFinite(e))return`?`;let n=t===`V`?3:4;if(e===0)return`${0 .toPrecision(n)}${t}`;let r=zv[t],i=r.findIndex(([t])=>Math.abs(e)>=t);i<0&&(i=r.length-1),i>0&&Math.abs(Number((e/r[i][0]).toPrecision(n)))>=1e3&&i--;let[a,o]=r[i];return`${(e/a).toPrecision(n)}${o}${t}`}var Vv=6,Hv=(e,t,n)=>Math.min(n,Math.max(t,e)),Uv=(e,t)=>e.find(e=>e>=t*(1-1e-9))??e[e.length-1];function Wv(e,t){let n=[null,null];for(let[r,i]of e.ch.entries()){let e=t.ch[r];if(!i.on||!e||e.length===0)continue;let a=1/0,o=-1/0;for(let t of e)t<a&&(a=t),t>o&&(o=t);o>a&&(i.vdiv=Uv(bd,(o-a)/Vv)),n[r]=(o+a)/2,i.pos=Hv(-n[r]/i.vdiv,-4,4)}let r=t.ch[e.trigger.source];if(e.ch[e.trigger.source].on&&r&&r.length>0){let i=Lv(r,t.step)?.freq;i&&(e.sdiv=Uv(xd,2/i/10)),e.trigger.level=n[e.trigger.source]}e.trigger.slope=`rise`,e.trigger.auto=!0,e.run=!0,e.single=!1}var Gv=50,Kv=3/20,qv=1e7,Jv=.5,Yv=.001;function Xv(e){let t=[];for(let n=e;Gv/n<qv*(1-1e-9);)n=Uv(xd,n*Kv/Gv),t.unshift(n);return t}var Zv=(e,t,n)=>e.step>0&&e.step<=n/250*(1+1e-6)&&(e.ch[t]?.length??0)*e.step>=10*n*(1-1e-6),Qv=(e,t,n)=>Math.abs(e.step*250/n-1)<1e-6&&(e.ch[t]?.length??0)>=5e3,$v={t0:0,step:0,ch:[]},ey=(e,t)=>({edit:n=>{n.sdiv=e,Wv(n,t)},search:null}),ty=(e,t)=>{let n=e.probes[0];return{edit:e=>{e.sdiv=n},search:{...e,sdiv:n,probes:e.probes.slice(1),ref:t}}};function ny(e,t){let n=e.trigger.source,r=e.ch[n],i=Xv(e.sdiv),a=t&&Zv(t,n,e.sdiv)?t:null;if(!r.on||r.tip===null||i.length===0&&a)return Wv(e,t??$v),null;e.run=!0,e.single=!1;let o={sdiv:e.sdiv,probes:i,from:e.sdiv,src:n,ref:null};if(!a)return o;let s=ty(o,a);return s.edit(e),s.search}function ry(e,t){if(!e.ref)return!t||!Zv(t,e.src,e.from)?null:e.probes.length>0?ty(e,t):ey(e.from,t);if(!t||!Qv(t,e.src,e.sdiv))return null;let n=Lv(t.ch[e.src],t.step),r=Lv(e.ref.ch[e.src],e.ref.step);return n?.freq&&n.pkpk>=Math.max(Jv*(r?.pkpk??0),Yv)?ey(e.sdiv,t):e.probes.length>0?ty(e,e.ref):ey(e.from,e.ref)}function iy(e,t){let n=0;for(let[r,i]of e.entries())Math.abs(Math.log(i/t))<Math.abs(Math.log(e[n]/t))&&(n=r);return 1-n/(e.length-1)}function ay(e,t){return e[Math.round((1-Ch(t))*(e.length-1))]}var oy=(e,t,n)=>Math.min(n,Math.max(t,e)),sy=e=>Math.round((e*8-4)*25)/25,cy={x:1.4,y:11.6,w:50.4,h:33},ly={x:2.2,y:12.4,w:48.8,h:31.4},uy={x:3,y:15.4,w:32,h:25.6},dy={x:35.8,y:15.4,w:14.6,h:4.9,step:5.12},fy=48,py={ch:[62,74],h:86,trig:100},my=[{ch:0,kind:`Pk-Pk`},{ch:0,kind:`Freq`},{ch:0,kind:`Mean`},{ch:1,kind:`Pk-Pk`},{ch:1,kind:`Period`}],hy=(e,t)=>e?t===`Pk-Pk`?Bv(e.pkpk,`V`):t===`Mean`?Bv(e.mean,`V`):t===`Freq`?Bv(e.freq,`Hz`):Bv(e.freq?1/e.freq:null,`s`):`?`;function gy({face:e,inst:t,trace:n,ideal:r,full:i,run:a,onEdit:o}){let s=z(null),c=z(null),l=z(null),u=z(null),d=z(!1);R(()=>{if(!s.current)return;let e=n?Cd(n,t,r):null;e!==null&&t.mode===`YT`&&!t.trigger.auto&&e.ch.every(e=>e===null)?e=c.current&&{...c.current,ch:c.current.ch.map((e,n)=>t.ch[n].on?e:null)}:c.current=e,fg(s.current,e,t)});let f=e=>o(t.id,e),p=n?.window(n.seconds),m=p&&p.step>0?Math.max(1,Math.round(10*t.sdiv/p.step)):0,h=e=>{let n=p?.ch[e];return t.ch[e].on&&n&&n.length>0?n.subarray(Math.max(0,n.length-m)):null},g=[0,1].map(e=>{let t=h(e);return t&&p?Lv(t,p.step):null}),_=p?.ch[t.trigger.source],v=t.mode===`YT`&&_&&t.ch[t.trigger.source].on&&_.length>=m?Hc(_,t.trigger.level,t.trigger.slope,0,_.length-m+1):-1,y=v>=0;t.single?l.current===null&&(l.current=p&&p.step>0?p.t0+(p.ch.find(e=>e)?.length??0)*p.step:0):l.current=null,R(()=>{t.single&&t.run&&p&&l.current!==null&&y&&p.t0+v*p.step>=l.current&&f(e=>{e.run=!1,e.single=!1})}),R(()=>{let e=u.current;if(!e)return;if(!d.current){if(t.sdiv!==e.sdiv||!t.run||t.single)return;d.current=!0}let n=t.ch[t.trigger.source];if(t.sdiv!==e.sdiv||t.trigger.source!==e.src||!n.on||n.tip===null||!t.run||t.single){u.current=null;return}let r=ry(e,p??null);r&&(u.current=r.search,d.current=!1,f(r.edit))});let b=t.run?y?[`Trig'd`,`#3f3`]:t.trigger.auto?[`Auto`,`#ffb030`]:[`Ready`,`#ffb030`]:[`Stop`,`#ff5a4a`],x=t.trigger,S=t.ch[x.source],C=e=>{let n=t.ch[e],r=py.ch[e];return J(`g`,{class:`ring${e+1}`,children:[J(Y,{x:r-4.5,y:19,w:9,h:2.6,label:`CH${e+1}`,active:n.on,title:`CH${e+1} on/off`,onPress:()=>f(t=>{t.ch[e].on=!t.ch[e].on})}),J(Y,{x:r-4.5,y:22.2,w:9,h:2.4,label:`PROBE ×${n.probe}`,title:`Probe ×1 / ×10`,onPress:()=>a({op:`setProbeX`,id:t.id,ch:e,x:n.probe===10?1:10})}),J(jh,{cx:r,cy:28.2,r:1.9,norm:(n.pos+4)/8,title:`CH${e+1} position`,tip:`${n.pos.toFixed(2)} div`,onNorm:t=>f(n=>{n.ch[e].pos=sy(t)}),typed:{text:String(n.pos),commit:t=>{let n=Number(t);Number.isFinite(n)&&f(t=>{t.ch[e].pos=oy(n,-4,4)})}}}),J(Q,{x:r,y:31.4,cls:`da-ch${e+1}`,children:`POSITION`}),J(jh,{cx:r,cy:36.4,r:2.6,norm:iy(bd,n.vdiv),title:`CH${e+1} volts/div`,tip:`${Td(n.vdiv)}/div`,steps:bd.length,onNorm:t=>f(n=>{n.ch[e].vdiv=ay(bd,t)})}),J(Q,{x:r,y:41.4,cls:`da-ch${e+1}`,children:`VOLTS/DIV`})]},e)},w=(e,t,n,r)=>J(Y,{x:t,y:n,w:8.6,h:2.6,label:e,active:r?.active,disabled:!r?.onPress,title:r?.title??`Not in the simulator yet`,onPress:r?.onPress??(()=>{})},e);return J($_,{face:e,brand:`Tektronix`,model:`TBS 1052B-EDU · ${rv(t.id)}`,what:`scope`,full:i,children:[J(`rect`,{x:cy.x,y:cy.y,width:cy.w,height:cy.h,rx:.8,fill:`#2c2e30`}),J(`rect`,{x:ly.x,y:ly.y,width:ly.w,height:ly.h,rx:.3,fill:`#000`}),J(`g`,{class:`da-scr`,children:[J(`text`,{x:3,y:14.2,fill:`#fff`,"font-weight":`700`,children:`Tek`}),J(`text`,{x:8,y:14.2,fill:b[1],children:`▶ ${b[0]}`}),J(`text`,{x:22,y:14.2,fill:`#ddd`,children:t.mode===`XY`?`X-Y`:`M Pos: 0.000s`})]}),J(`foreignObject`,{x:uy.x,y:uy.y,width:uy.w,height:uy.h,children:J(`canvas`,{ref:s,class:`sc-screen`,width:10*fy,height:8*fy})}),J(`g`,{class:`da-scr da-scr-small`,children:[J(`text`,{x:3,y:42.8,fill:t.ch[0].on?cg[0]:`#666`,children:`CH1 ${Td(t.ch[0].vdiv)}`}),J(`text`,{x:11.6,y:42.8,fill:t.ch[1].on?cg[1]:`#666`,children:`CH2 ${Td(t.ch[1].vdiv)}`}),J(`text`,{x:20.2,y:42.8,fill:`#ddd`,children:`M ${Ed(t.sdiv)}`}),J(`text`,{x:27.6,y:42.8,fill:cg[x.source],children:`CH${x.source+1} ${x.slope===`rise`?`↑`:`↓`} ${Td(x.level)}`})]}),my.map((e,n)=>{let r=dy.y+n*dy.step;return J(`g`,{class:`da-scr da-meas`,"data-measure":`CH${e.ch+1} ${e.kind}`,children:[J(`rect`,{x:dy.x,y:r,width:dy.w,height:dy.h,fill:`#111`,stroke:`#444`,"stroke-width":.1}),J(`text`,{x:dy.x+.6,y:r+.3+1.7,style:{fontSize:2},children:[J(`tspan`,{fill:cg[e.ch],children:`CH${e.ch+1} `}),J(`tspan`,{fill:`#aaa`,children:e.kind})]}),J(`text`,{x:dy.x+.6,y:r+.3+3.9,style:{fontSize:2},fill:`#fff`,children:t.ch[e.ch].on?hy(g[e.ch],e.kind):`Off`})]},n)}),J(`rect`,{x:ly.x,y:ly.y,width:ly.w,height:ly.h,rx:.3,fill:`url(#da-glare)`,"pointer-events":`none`}),my.map((e,t)=>J(Y,{x:52.6,y:dy.y+.4+t*dy.step,w:2.4,h:4.2,label:``,disabled:!0,title:nv,onPress:()=>{}},t)),w(`SAVE/REC`,57,12),w(`MEASURE`,66.1,12,{active:!0,title:`Measure: the five readouts beside the screen`,onPress:()=>{}}),w(`ACQUIRE`,75.2,12),w(`CURSOR`,84.3,12),w(`DISPLAY`,57,15.2,{active:t.mode===`XY`,title:`Display format: ${t.mode===`XY`?`X-Y`:`Y-T`} (press for ${t.mode===`XY`?`Y-T`:`X-Y`})`,onPress:()=>f(e=>{e.mode=e.mode===`YT`?`XY`:`YT`})}),w(`AUTOSET`,66.1,15.2,{title:`Autoset: fit V/div, s/div and the trigger to the signal, and run`,onPress:()=>{let e=null;f(t=>{e=ny(t,p??null)}),u.current=e,d.current=!1}}),w(`SINGLE`,75.2,15.2,{active:!!t.single,title:`Single: run until one triggered screen is taken, then stop`,onPress:()=>f(e=>{e.run=!0,e.single=!0})}),w(`RUN/STOP`,84.3,15.2,{active:t.run,title:t.run?`Running: press to stop`:`Stopped: press to run`,onPress:()=>f(e=>{e.run=!e.run,e.single=!1})}),C(0),C(1),J(`g`,{"pointer-events":`none`,children:J(jh,{cx:py.h,cy:28.2,r:1.9,norm:.5,title:nv,onNorm:()=>{}})}),J(Q,{x:py.h,y:31.4,children:`POSITION`}),J(jh,{cx:py.h,cy:36.4,r:2.6,norm:iy(xd,t.sdiv),title:`Seconds/div`,tip:`${Ed(t.sdiv)}/div`,steps:xd.length,onNorm:e=>f(t=>{t.sdiv=ay(xd,e)})}),J(Q,{x:py.h,y:41.4,children:`SEC/DIV`}),J(Q,{x:py.trig+5,y:13.2,cls:`da-head`,children:`TRIGGER`}),J(Y,{x:py.trig-4.5,y:19,w:9,h:2.6,label:`SRC CH${x.source+1}`,title:`Trigger source`,onPress:()=>f(e=>{e.trigger.source=+(e.trigger.source===0)})}),J(Y,{x:py.trig+5.5,y:19,w:9,h:2.6,label:x.slope===`rise`?`↑ RISE`:`↓ FALL`,title:`Trigger slope`,onPress:()=>f(e=>{e.trigger.slope=e.trigger.slope===`rise`?`fall`:`rise`})}),J(Y,{x:py.trig+5.5,y:22.2,w:9,h:2.4,label:x.auto?`AUTO`:`NORMAL`,active:x.auto,title:`Auto: show the newest screen when there is no edge`,onPress:()=>f(e=>{e.trigger.auto=!e.trigger.auto})}),J(jh,{cx:py.trig,cy:28.2,r:1.9,norm:(x.level/S.vdiv+4)/8,title:`Trigger level`,tip:Td(x.level),onNorm:e=>f(t=>{t.trigger.level=sy(e)*t.ch[t.trigger.source].vdiv}),typed:{text:String(x.level),commit:e=>{let t=Number(e);Number.isFinite(t)&&f(e=>{e.trigger.level=t})}}}),J(Q,{x:py.trig,y:31.4,children:`LEVEL`})]})}function _y(e){let t=Math.abs(e);return t<9.995?t.toFixed(2):t<99.95?t.toFixed(1):t.toFixed(0)}function vy(e,t){let n=Lh(e);return n===null?null:Math.min(t,Math.max(0,n))}var yy=`#ff3b30`,by=`#3cff5a`,xy=26,Sy=(e,t)=>Number(e.toFixed(t));function Cy({face:e,inst:t,live:n,plugs:r,full:i,onEdit:a}){let o=e=>a(t.id,e),s=(e,r,i)=>{let a=n?.supply[`${t.id}/${i}`],s=a&&t.on?a.v:0,c=a&&t.on?a.i:0,l=(n?.cc[`${t.id}/${i}`]??!1)&&t.on,u=t.out[i],d=(e,t,n,r)=>J(`g`,{class:`tone-${r}`,"data-reading":`${t} ${n}`,children:[J(tv,{x:e,y:14.4,w:12.4,h:7,tone:r,children:J(Mg,{x:e+1,y:15.5,h:4.8,count:3,text:t,on:r===`red`?yy:by,off:r===`red`?yy:by,ghost:.1,glow:!0})}),J(Q,{x:e+6.2,y:23.2,children:n})]});return J(`g`,{children:[J(Q,{x:e+xy/2,y:13,cls:`da-head`,children:r}),d(e,_y(s),`V`,`red`),d(e+13.6,_y(c),`A`,`green`),J(Ph,{cx:e+6.6,cy:25.6,r:.55,lit:t.on&&!l,tone:`green`}),J(Q,{x:e+7.6,y:25.6,anchor:`start`,children:`C.V.`}),J(Ph,{cx:e+15.2,cy:25.6,r:.55,lit:l,tone:`red`}),J(Q,{x:e+16.2,y:25.6,anchor:`start`,children:`C.C.`}),J(jh,{cx:e+6.4,cy:31.8,r:2.4,norm:u.v/30,title:`${r.split(` `)[0]} voltage (drag, scroll or double-click to type)`,tip:`${u.v.toFixed(2)} V`,onNorm:e=>o(t=>{t.out[i].v=Sy(e*30,2)}),typed:{text:u.v.toFixed(2),commit:e=>{let t=vy(e,30);t!==null&&o(e=>{e.out[i].v=Sy(t,2)})}}}),J(jh,{cx:e+19.6,cy:31.8,r:2.4,norm:u.iLim/1,title:`${r.split(` `)[0]} current limit (drag, scroll or double-click to type)`,tip:`${u.iLim.toFixed(3)} A`,onNorm:e=>o(t=>{t.out[i].iLim=Sy(e*1,3)}),typed:{text:u.iLim.toFixed(3),commit:e=>{let t=vy(e,1);t!==null&&o(e=>{e.out[i].iLim=Sy(t,3)})}}}),J(Q,{x:e+6.4,y:37.2,children:`VOLTAGE`}),J(Q,{x:e+19.6,y:37.2,children:`CURRENT`})]})},c=()=>o(e=>{e.on=!e.on});return J($_,{face:e,brand:`GW INSTEK`,model:`GPS-3030DD · ${rv(t.id)}`,what:`supply`,full:i,plugs:e=>r.get(`${t.id}/${e}`),children:[s(1.6,`CH1 · MASTER`,`A`),s(47.400000000000006,`CH2 · SLAVE`,`B`),J(Q,{x:37.5,y:13,cls:`da-head`,children:`TRACKING`}),J(Y,{x:32.5,y:14.4,w:10,h:2.6,label:`INDEP`,active:!0,title:`Independent: the two channels are set apart`,onPress:()=>{}}),J(Y,{x:32.5,y:17.6,w:10,h:2.6,label:`SERIES`,disabled:!0,title:nv,onPress:()=>{}}),J(Y,{x:32.5,y:20.8,w:10,h:2.6,label:`PARAL`,disabled:!0,title:nv,onPress:()=>{}}),J(`g`,{class:`pn-ctl pn-switch pn-button da-output${t.on?` active`:``}`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),c()},children:[J(`title`,{children:`Output on/off`}),J(`rect`,{x:32.5,y:25.2,width:10,height:3,rx:.5}),J(`text`,{x:37.5,y:26.75,"text-anchor":`middle`,"dominant-baseline":`central`,children:`OUTPUT`})]}),J(Ph,{cx:36,cy:31,r:.6,lit:t.on,tone:`red`}),J(Q,{x:37.1,y:31,anchor:`start`,children:`ON`})]})}var wy=13.5,Ty=28,Ey=10,Dy=e=>e/50*Ey,Oy=[207,227,230],ky=[238,246,248],Ay=[63,143,156];function jy(e){if(e===`air`)return`#f7f7f5`;if(e===`water`)return`#e8f2f8`;let t=Math.max(-1,Math.min(1,Math.log2(e/2)/2)),n=t<0?ky:Ay;return`rgb(${Oy.map((e,r)=>Math.round(e+(n[r]-e)*Math.abs(t))).join(` `)})`}var My=(e,t)=>Po[(Po.indexOf(e)+t+Po.length)%Po.length],Ny={A:`the centre`,B:`toward E2`,C:`toward E6`};function Py({face:e,inst:t,plugs:n,full:r,onEdit:i}){let a=e=>i(t.id,e),o=(e,t)=>a(n=>{n.wells[e]=My(n.wells[e],t)}),s=Io.every(e=>t.wells[e]===2);return J($_,{face:e,brand:`PHANTOM`,model:`8-ELECTRODE TANK · ${rv(t.id)}`,what:`tank`,full:r,plugs:e=>n.get(`${t.id}/${e}`),children:[J(`circle`,{cx:wy,cy:Ty,r:Ey,fill:`#cfe3e6`,stroke:`#6f8f94`,"stroke-width":.35}),Io.map(e=>{let n=Wo[e],r=t.wells[e],i=wy+Dy(n.r)*Math.cos(n.deg*Math.PI/180),a=Ty-Dy(n.r)*Math.sin(n.deg*Math.PI/180),s=r===2;return J(`g`,{class:`pn-ctl`,onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),o(e,1)},children:[J(`title`,{children:`Well ${e} (${Ny[e]}): ${s?`salt water as strong as the gel`:Bo(r)} (click for the next fill)`}),J(`circle`,{cx:i,cy:a,r:Dy(10),fill:jy(r),stroke:s?`#7f9da1`:`#3a3c3e`,"stroke-width":s?.18:.28,"stroke-dasharray":s?`0.5 0.4`:void 0}),J(Q,{x:i,y:a,cls:`sm`,children:e})]},e)}),Array.from({length:8},(e,t)=>{let n=-Math.PI/2+t*Math.PI/4;return J(`g`,{children:[J(`circle`,{cx:wy+Ey*Math.cos(n),cy:Ty+Ey*Math.sin(n),r:.85,fill:`#b08d2a`,stroke:`#5a4512`,"stroke-width":.15}),J(Q,{x:wy+12.3*Math.cos(n),y:Ty+12.3*Math.sin(n),cls:`sm`,children:`E${t+1}`})]},t)}),J(Q,{x:wy,y:43.4,cls:`sm`,children:s?`uniform gel`:Vo(t.wells)}),J(Q,{x:41,y:14,cls:`da-head`,children:`WELLS`}),Io.map((e,n)=>{let r=15.6+n*4.2;return J(`g`,{children:[J(Q,{x:30.4,y:r+1.6,cls:`da-head`,children:e}),J(Y,{x:32.2,y:r,w:3.6,h:3.2,label:`◀`,title:`Well ${e}: the fill before`,onPress:()=>o(e,-1)}),J(Q,{x:42,y:r+1.6,children:t.wells[e]===`air`||t.wells[e]===`water`?Bo(t.wells[e]):`salt ${Bo(t.wells[e])}`}),J(Y,{x:48.2,y:r,w:3.6,h:3.2,label:`▶`,title:`Well ${e}: the next fill`,onPress:()=>o(e,1)})]},e)}),J(Y,{x:30,y:28.6,w:22,h:3,label:`ALL GEL`,active:s,title:`Fill all three wells with salt water as strong as the gel (2 g/L): the uniform tank`,onPress:()=>a(e=>{e.wells={...Lo}})}),J(Y,{x:30,y:32.4,w:22,h:3,label:`CONTACTS`,active:t.contacts,title:`Each electrode's contact: charge-transfer resistance and double-layer capacitance`,onPress:()=>a(e=>{e.contacts=!e.contacts})}),J(Q,{x:41,y:38.4,cls:`sm`,children:`a change rebuilds the circuit`})]})}function Fy({bench:e,faces:t,stage:n,live:r,plugs:i,wiring:a,run:o,onSupply:s,onScope:c,onFgen:l,onArduino:u,onTank:d}){let f=n.h-200;return J(`g`,{class:`shelf`,children:[J(`defs`,{children:[J(`linearGradient`,{id:`shelf-lip`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#3a3d40`}),J(`stop`,{offset:`1`,"stop-color":`#1d1f21`})]}),J(`linearGradient`,{id:`shelf-band`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#1f2124`}),J(`stop`,{offset:`1`,"stop-color":`#141517`})]})]}),J(`rect`,{class:`shelf-bg`,x:0,y:f,width:n.w,height:200,fill:`url(#shelf-band)`}),J(`rect`,{class:`shelf-lip`,x:0,y:f,width:n.w,height:6,fill:`url(#shelf-lip)`}),J(`line`,{class:`shelf-edge`,x1:0,y1:f+.5,x2:n.w,y2:f+.5}),e.instruments.map(n=>{let f=t.get(n.id);if(!f)return null;let p={onPointerEnter:()=>{Hp.value=n.id},onPointerLeave:()=>{Hp.value===n.id&&(Hp.value=null)}};return n.kind===`supply`?J(`g`,{...p,children:J(Cy,{face:f,inst:n,live:r,plugs:i,onEdit:s})},n.id):n.kind===`dmm`?J(`g`,{...p,children:J(Cv,{face:f,inst:n,reading:r?.readings[n.id],wiring:a,plugs:i,run:o})},n.id):n.kind===`fgen`?J(`g`,{...p,children:J(Fv,{face:f,inst:n,plugs:i,onEdit:l})},n.id):n.kind===`scope`?J(`g`,{...p,children:J(gy,{face:f,inst:n,trace:r?.trace??null,ideal:e.ideal,run:o,onEdit:c})},n.id):n.kind===`arduino`?J(`g`,{...p,children:J(dv,{face:f,inst:n,plugs:i,onEdit:u})},n.id):n.kind===`tank`?J(`g`,{...p,children:J(Py,{face:f,inst:n,plugs:i,onEdit:d})},n.id):null})]})}function Iy({onAdd:e,onClose:t}){let[n,r]=L(`30`),[i,a]=L(2),[o,s]=L(!1);return J(`form`,{class:`custom-board`,"aria-label":`Custom board`,onSubmit:r=>{r.preventDefault(),e({preset:`custom`,rows:Number(n),railsPerSide:i,splitRails:o})===null&&t()},onKeyDown:e=>{e.key===`Escape`&&t()},children:[J(`label`,{children:[`Rows `,J(`input`,{type:`number`,min:5,max:200,step:1,value:n,onInput:e=>r(e.target.value)})]}),J(`label`,{children:[`Rails per side`,J(`select`,{value:String(i),onChange:e=>a(Number(e.target.value)),children:[J(`option`,{value:`0`,children:`0`}),J(`option`,{value:`1`,children:`1`}),J(`option`,{value:`2`,children:`2`})]})]}),J(`label`,{class:`check`,children:[J(`input`,{type:`checkbox`,checked:o,onChange:e=>s(e.target.checked)}),` Split rails halfway`]}),J(`button`,{type:`submit`,children:`Add`}),J(`button`,{type:`button`,class:`dismiss`,"aria-label":`Close`,onClick:t,children:`×`})]})}var Ly={black:`#1c1c1e`,brown:`#7b4a24`,red:`#c8312b`,orange:`#ee7d12`,yellow:`#e9c716`,green:`#2f8f46`,blue:`#2c5fb3`,violet:`#7a45a6`,grey:`#8d9199`,white:`#f3f3f1`,gold:`#c9a227`,silver:`#bfc4cb`},Ry=[`black`,`brown`,`red`,`orange`,`yellow`,`green`,`blue`,`violet`,`grey`,`white`],zy=[[.1,`silver`],[.05,`gold`],[.02,`red`],[.01,`brown`]];function By(e,t){let n=t<=.01?3:2,r=Math.max(e,.01),i=Math.floor(Math.log10(r)+1e-9),a=Math.round(r/10**(i-(n-1)));a>=10**n&&(a=Math.round(a/10),i+=1);let o=i-(n-1),s=String(a).padStart(n,`0`).split(``).map(e=>Ry[Number(e)]),c=o===-1?`gold`:o===-2?`silver`:Ry[Math.min(9,Math.max(0,o))],l=zy.find(([e])=>Math.abs(e-t)<1e-9)?.[1]??`gold`;return[...s,c,l]}function Vy(){return J(`defs`,{children:[J(`linearGradient`,{id:`g-cyl`,x1:`0`,x2:`1`,y1:`0`,y2:`0`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.5`}),J(`stop`,{offset:`0.35`,"stop-color":`#fff`,"stop-opacity":`0`}),J(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.3`})]}),J(`radialGradient`,{id:`g-dome`,cx:`0.35`,cy:`0.3`,r:`0.8`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.75`}),J(`stop`,{offset:`0.45`,"stop-color":`#fff`,"stop-opacity":`0.08`}),J(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.22`})]}),J(`linearGradient`,{id:`g-chip`,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.12`}),J(`stop`,{offset:`0.5`,"stop-color":`#fff`,"stop-opacity":`0`}),J(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.25`})]}),J(`radialGradient`,{id:`g-cone`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[J(`stop`,{offset:`0.3`,"stop-color":`#4a4f57`}),J(`stop`,{offset:`0.85`,"stop-color":`#2a2d32`}),J(`stop`,{offset:`1`,"stop-color":`#1b1d21`})]}),J(`radialGradient`,{id:`g-warn`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[J(`stop`,{offset:`0.3`,"stop-color":`#ff7a1a`,"stop-opacity":`0.85`}),J(`stop`,{offset:`1`,"stop-color":`#ff7a1a`,"stop-opacity":`0`})]}),J(`radialGradient`,{id:`g-scorch`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[J(`stop`,{offset:`0`,"stop-color":`#0d0b0a`,"stop-opacity":`0.85`}),J(`stop`,{offset:`0.6`,"stop-color":`#1b1613`,"stop-opacity":`0.5`}),J(`stop`,{offset:`1`,"stop-color":`#1b1613`,"stop-opacity":`0`})]}),J(`linearGradient`,{id:`b-hole`,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[J(`stop`,{offset:`0`,"stop-color":`#1c1b18`}),J(`stop`,{offset:`0.6`,"stop-color":`#3a3833`}),J(`stop`,{offset:`1`,"stop-color":`#77716a`})]}),J(`radialGradient`,{id:`b-post`,cx:`0.4`,cy:`0.35`,r:`0.75`,children:[J(`stop`,{offset:`0`,"stop-color":`#f4f6f8`}),J(`stop`,{offset:`1`,"stop-color":`#8d949c`})]}),J(`radialGradient`,{id:`b-alu`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[J(`stop`,{offset:`0`,"stop-color":`#f1f3f5`}),J(`stop`,{offset:`0.7`,"stop-color":`#c3c8ce`}),J(`stop`,{offset:`1`,"stop-color":`#8e959d`})]}),J(`filter`,{id:`b-sh`,x:`-5%`,y:`-5%`,width:`110%`,height:`110%`,children:[J(`feGaussianBlur`,{stdDeviation:`0.16`}),J(`feOffset`,{dx:`0.12`,dy:`0.2`})]}),J(`filter`,{id:`b-board-sh`,x:`-5%`,y:`-5%`,width:`110%`,height:`110%`,children:J(`feDropShadow`,{dx:`0`,dy:`0.3`,stdDeviation:`0.45`,"flood-color":`#1b1f27`,"flood-opacity":`0.22`})}),J(`filter`,{id:`f-char`,"color-interpolation-filters":`sRGB`,children:J(`feColorMatrix`,{type:`matrix`,values:`0.15 0.29 0.05 0 0  0.13 0.25 0.05 0 0  0.12 0.22 0.04 0 0  0 0 0 1 0`})}),J(`filter`,{id:`f-bad`,"color-interpolation-filters":`sRGB`,children:J(`feColorMatrix`,{type:`matrix`,values:`0.3 0.59 0.11 0 0.35  0.18 0.3 0.05 0 0  0.18 0.3 0.05 0 0  0 0 0 1 0`})})]})}var Hy=1/2.54,Uy={w:9.7,h:12.9},Wy={x:1-Uy.w*Hy/2,y:2-Uy.h*Hy/2,w:Uy.w*Hy,h:Uy.h*Hy};function Gy(e,t){let n=e.package;if((n.kind===`axial`||n.kind===`radial`)&&t!==void 0&&t!==n.span){if(Jy(e,t))return{x:-1,y:-1,w:2,h:t+1.4};let n=Ky(e),r=Yy(e,t),i=Math.min(n.x,-.4),a=Math.min(n.y+r,-.4);return{x:i,y:a,w:Math.max(n.x+n.w,.4)-i,h:Math.max(n.y+n.h+r,t+.4)-a}}return Ky(e)}function Ky(e){let t=e.package;switch(t.kind){case`axial`:case`radial`:return e.id===`cap-electrolytic`?{x:-1.7,y:-.7,w:3.4,h:3.4}:e.id===`speaker-8r`?{x:-.5,y:-.7,w:6.3,h:4.4}:{x:-1.2,y:-.4,w:2.4,h:t.span+.8};case`dip`:return e.id===`lts-4801b`?{x:Wy.x-.05,y:Wy.y-.05,w:Wy.w+.1,h:Wy.h+.1}:{x:-.45,y:-.85,w:2.9,h:t.pins/2+.7};case`led5mm`:{let t=e.pins.length,n=t>2?1.9:1.5;return{x:-n-.1,y:(t-1)/2-n-.1,w:2*n+.2,h:2*n+.2}}case`pot3`:return{x:-1.8,y:-1,w:3.6,h:4};case`bulb`:return{x:-2.1,y:-1.1,w:4.2,h:4.2};case`battery`:return e.id===`battery-9v`?{x:-.5,y:-1.5,w:6.4,h:6}:{x:-.5,y:-1.5,w:4.8,h:6};case`dip-switch`:return{x:-.9,y:-.9,w:3.8,h:t.n+.8};case`to92`:return{x:-.6,y:-.5,w:1.8,h:e.pins.length-1+1};case`to220`:return{x:-.55,y:-1.05,w:1.95,h:e.pins.length-1+2.1};case`sip`:return{x:-.45,y:-.65,w:1.55,h:e.pins.length-1+1.3};case`switch`:return t.pins===4?{x:-.9,y:-.9,w:3.8,h:3.8}:t.pins===16?{x:-.9,y:-.9,w:3.8,h:8.8}:{x:-1.5,y:-1,w:3,h:(t.pins,4)}}}function qy(e){return e.id===`resistor`?2.5:e.id===`inductor`?2.7:e.id===`1n4148`?1.7:2.8}var Jy=(e,t)=>e.package.kind===`axial`&&t<qy(e)+.2,Yy=(e,t)=>e.id===`speaker-8r`||!(`span`in e.package)?0:(t-e.package.span)/2,Xy=({x1:e,y1:t,x2:n,y2:r})=>J(`g`,{children:[J(`line`,{class:`lead`,x1:e,y1:t,x2:n,y2:r}),J(`line`,{class:`lead-hi`,x1:e,y1:t,x2:n,y2:r})]});function Zy({onClick:e,children:t,cursor:n=`pointer`}){return J(`g`,{class:`ctl`,style:{cursor:n},onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),e()},children:t})}function Qy({name:e,onControl:t,children:n}){return J(`g`,{class:`ctl`,style:{cursor:`pointer`},onPointerDown:n=>{n.stopPropagation(),t?.(e,1);let r=()=>{t?.(e,0),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r)};window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)},children:n})}var $y=-135,eb=270;function tb({cx:e,cy:t,r:n,pos:r,rot:i,onControl:a,children:o}){let s=e=>{let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-(t.left+t.width/2),r=e.clientY-(t.top+t.height/2),o=Math.atan2(n,-r)*180/Math.PI-i;o=(o+540)%360-180,a?.(`position`,Math.round((Math.max($y,Math.min(135,o))-$y)/eb*1e3)/1e3)};return J(`g`,{class:`ctl`,style:{cursor:`grab`},onPointerDown:e=>{e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),s(e)},onPointerMove:e=>{e.buttons&1&&s(e)},children:[o,J(`circle`,{cx:e,cy:t,r:n,fill:`transparent`}),J(`g`,{transform:`rotate(${$y+eb*r} ${e} ${t})`,children:J(`line`,{class:`knob-mark`,x1:e,y1:t,x2:e,y2:t-n*.92})})]})}function nb({params:e}){let t=e.tol??.05,n=By(e.R??1e3,t),r=n.length===5,i=r?[1.2,1.5,1.8,2.1,2.72]:[1.25,1.62,1.99,2.7],a=r?`#86adc8`:`#dcc7a1`;return J(`g`,{children:[J(`rect`,{x:-.5,y:.75,width:1,height:.62,rx:.3,fill:a}),J(`rect`,{x:-.5,y:2.63,width:1,height:.62,rx:.3,fill:a}),J(`rect`,{x:-.4,y:1.05,width:.8,height:1.9,fill:a}),n.map((e,t)=>J(`rect`,{x:t===0||t===n.length-1?-.47:-.4,y:i[t]-.1,width:t===0||t===n.length-1?.94:.8,height:.2,fill:Ly[e]},t)),J(`rect`,{x:-.5,y:.75,width:1,height:2.5,rx:.3,fill:`url(#g-cyl)`})]})}function rb({params:e}){return J(`g`,{children:[J(`ellipse`,{cx:0,cy:1,rx:.95,ry:.82,fill:`#df9a45`}),J(`ellipse`,{cx:0,cy:1,rx:.95,ry:.82,fill:`url(#g-dome)`}),J(`text`,{class:`print`,x:0,y:1.04,"text-anchor":`middle`,"dominant-baseline":`central`,children:gb(e.C??1e-7)})]})}function ib(){return J(`g`,{children:[J(`rect`,{x:-1,y:.5,width:2,height:3,rx:.3,fill:`#e6c13d`}),J(`rect`,{x:-1,y:.5,width:2,height:.35,rx:.2,fill:`#b9942a`}),J(`rect`,{x:-1,y:.5,width:2,height:3,rx:.3,fill:`url(#g-cyl)`})]})}function ab(){return J(`g`,{children:[J(`circle`,{cx:0,cy:1,r:1.45,fill:`#20314d`}),J(`path`,{d:`M -1.175 1.85 L 1.175 1.85 A 1.45 1.45 0 0 1 -1.175 1.85 Z`,fill:`#d9dde3`}),[-.55,0,.55].map(e=>J(`rect`,{x:e-.17,y:2.18,width:.34,height:.1,fill:`#20314d`},e)),J(`circle`,{cx:0,cy:.85,r:.95,fill:`url(#b-alu)`,stroke:`#7d848c`,"stroke-width":.05}),J(`path`,{d:`M -0.55 0.4 L 0.55 1.3 M 0.55 0.4 L -0.55 1.3`,class:`vent`}),J(`text`,{class:`print plus`,x:.95,y:-.05,"text-anchor":`middle`,"dominant-baseline":`central`,children:`+`})]})}function ob(){return J(`g`,{children:[J(`rect`,{x:-.62,y:.65,width:1.24,height:2.7,rx:.25,fill:`#2c5568`}),[.95,1.4,1.85,2.3,2.75].map(e=>J(`rect`,{x:-.7,y:e,width:1.4,height:.26,rx:.13,fill:`#b86a2a`},e)),J(`rect`,{x:-.62,y:.65,width:1.24,height:2.7,rx:.25,fill:`url(#g-cyl)`})]})}function sb(){return J(`g`,{children:[J(`rect`,{x:-.55,y:.6,width:1.1,height:2.8,rx:.25,fill:`#23262c`}),J(`rect`,{x:-.55,y:2.78,width:1.1,height:.4,fill:`#c3c8cf`}),J(`rect`,{x:-.55,y:.6,width:1.1,height:2.8,rx:.25,fill:`url(#g-cyl)`})]})}function cb(){return J(`g`,{children:[J(`rect`,{x:-.42,y:1.15,width:.84,height:1.7,rx:.36,fill:`#e9a25a`,"fill-opacity":.55,stroke:`#b9773c`,"stroke-opacity":.5,"stroke-width":.05}),J(`rect`,{x:-.09,y:1.3,width:.18,height:.55,fill:`#b8bdc4`}),J(`rect`,{x:-.09,y:2.15,width:.18,height:.55,fill:`#b8bdc4`}),J(`rect`,{x:-.2,y:1.85,width:.4,height:.3,fill:`#5b4a3a`}),J(`rect`,{x:-.42,y:2.42,width:.84,height:.24,fill:`#17181b`}),J(`rect`,{x:-.42,y:1.15,width:.84,height:1.7,rx:.36,fill:`url(#g-cyl)`})]})}function lb({params:e,uid:t}){let n=e.lux??100,r=Math.max(0,Math.min(1,(Math.log10(Math.max(n,.1))+1)/6)),i=[.42,.7,.98,1.26,1.54],a=i.map((e,t)=>(t===0?`M -0.62 ${e}`:``)+` L ${t%2?-.62:.62} ${e}`+(t<i.length-1?` L ${t%2?-.62:.62} ${i[t+1]}`:``)).join(``),o=`ldr-${t??`x`}`;return J(`g`,{children:[J(`circle`,{cx:0,cy:1,r:1.1,fill:`#ece7da`,stroke:`#bfb7a4`,"stroke-width":.07}),J(`defs`,{children:J(`clipPath`,{id:o,children:J(`circle`,{cx:0,cy:1,r:.95})})}),J(`g`,{"clip-path":`url(#${o})`,children:[J(`rect`,{x:-1,y:0,width:.3,height:2,fill:`#c3c7cc`}),J(`rect`,{x:.7,y:0,width:.3,height:2,fill:`#c3c7cc`}),J(`path`,{d:a,fill:`none`,stroke:`#c0502a`,"stroke-width":.17,"stroke-linejoin":`round`})]}),J(`circle`,{cx:0,cy:1,r:1.1,fill:`#fff4b8`,opacity:.42*r}),J(`circle`,{cx:0,cy:1,r:1.1,fill:`url(#g-dome)`,opacity:.8})]})}function ub({params:e,rot:t}){let n=e.lux??100,r=Math.max(0,Math.min(1,(Math.log10(Math.max(n,.1))+1)/6)),i=(e,n)=>J(`g`,{transform:`rotate(${-t} 0.8 ${n})`,children:J(`text`,{class:`print pd`,x:.8,y:n,"text-anchor":`middle`,"dominant-baseline":`central`,children:e})});return J(`g`,{children:[J(`rect`,{x:-1.05,y:.18,width:2.1,height:1.64,rx:.2,fill:`#dfe7ec`,"fill-opacity":.9,stroke:`#a7b2bb`,"stroke-width":.06}),J(`rect`,{x:-.62,y:.4,width:1.12,height:1.2,rx:.05,fill:`#2b3850`}),J(`rect`,{x:-.62,y:.4,width:1.12,height:.17,fill:`#c9a24a`}),J(`path`,{d:`M 0.32 0.5 Q 0.62 0.18 0.62 0.62`,fill:`none`,stroke:`#c9a24a`,"stroke-width":.04}),J(`rect`,{x:-.62,y:.4,width:1.12,height:1.2,rx:.05,fill:`#fff4b8`,opacity:.5*r}),J(`rect`,{x:-1.05,y:.18,width:2.1,height:1.64,rx:.2,fill:`url(#g-dome)`,opacity:.55}),i(`A`,.42),i(`K`,1.58)]})}function db(){return J(`g`,{children:[J(`ellipse`,{cx:0,cy:1,rx:.62,ry:.74,fill:`#1e1f22`,stroke:`#0c0d0f`,"stroke-width":.05}),J(`ellipse`,{cx:0,cy:1,rx:.62,ry:.74,fill:`url(#g-dome)`}),J(`ellipse`,{cx:-.2,cy:.68,rx:.16,ry:.1,fill:`#fff`,opacity:.45,transform:`rotate(-30 -0.2 0.68)`})]})}function fb({rot:e,span:t}){let n=3.6,r=1.5;return J(`g`,{children:[J(`path`,{d:`M 0 0 C 1 0 1 1.05 1.6500000000000001 1.05`,class:`flying`,stroke:`#c9453b`}),J(`path`,{d:`M 0 ${t} C 1 ${t} 1 1.95 1.6500000000000001 1.95`,class:`flying`,stroke:`#2a2d33`}),[45,135,225,315].map(e=>{let t=e*Math.PI/180,i=n+1.78*Math.cos(t),a=r+1.78*Math.sin(t);return J(`g`,{children:[J(`circle`,{cx:i,cy:a,r:.4,fill:`#6d737c`}),J(`circle`,{cx:i,cy:a,r:.15,fill:`#1b1d21`})]},e)}),J(`circle`,{cx:n,cy:r,r:1.95,fill:`#5c626b`,stroke:`#3b4047`,"stroke-width":.08}),J(`rect`,{x:1.5500000000000003,y:.85,width:.42,height:1.3,rx:.1,fill:`#c9a24a`}),J(`circle`,{cx:n,cy:r,r:1.62,fill:`url(#g-cone)`}),J(`circle`,{cx:n,cy:r,r:1.5,fill:`none`,stroke:`#3a3e45`,"stroke-width":.16}),J(`circle`,{cx:n,cy:r,r:.55,fill:`#1c1e22`}),J(`circle`,{cx:n,cy:r,r:.55,fill:`url(#g-dome)`}),J(`g`,{transform:`rotate(${-e} ${n} 2.55)`,children:J(`text`,{class:`print spk`,x:n,y:2.55,"text-anchor":`middle`,"dominant-baseline":`central`,children:`8 Ω`})})]})}var pb={lm741:`741`,ne555:`555`,cd4066b:`4066`,cd4051b:`4051`,cd4017b:`4017`},mb={lm741:{main:`UA741CP`,sub:`TI 2241`,short:`741`},tl082:{main:`TL082CP`,sub:`TI 2238`,short:`082`},ne555:{main:`NE555P`,sub:`TI E4 2241`,short:`555`},cd4066b:{main:`CD4066BE`,sub:`TI 2236`,short:`4066`},cd4051b:{main:`CD4051BE`,sub:`TI 2240`,short:`4051`},cd4017b:{main:`CD4017BE`,sub:`TI 2239`,short:`4017`}};function hb(e){return Object.hasOwn(mb,e.id)?mb[e.id]:{main:e.name,sub:``,short:Object.hasOwn(pb,e.id)?pb[e.id]:e.name}}function gb(e){let t=Math.round(e*0xe8d4a51000*1e3)/1e3;if(t<100)return String(Number(t.toPrecision(2)));let n=Math.floor(Math.log10(t))-1;return`${Math.round(t/10**n)}${n}`}function _b(e,t){return e&&t>.01?`lg-${e}`:null}function vb({def:e,rot:t}){let n=e.package.pins/2,r=-.55,i=n-1+1.1,a=Array.from({length:n},(e,t)=>t),o=hb(e),s=(n-1)/2,c=(t%180+180)%180==90,l=(e,t)=>Math.min(.75,.9*e/(.62*t.length));return J(`g`,{children:[a.map(e=>J(`g`,{children:[J(`rect`,{x:-.12,y:e-.13,width:.5,height:.26,rx:.06,fill:`#c2c7ce`,stroke:`#8b919a`,"stroke-width":.04}),J(`rect`,{x:1.62,y:e-.13,width:.5,height:.26,rx:.06,fill:`#c2c7ce`,stroke:`#8b919a`,"stroke-width":.04})]},e)),J(`rect`,{x:.3,y:r,width:1.4,height:i,rx:.1,fill:`#1d1f23`}),J(`rect`,{x:.38,y:-.47000000000000003,width:1.24,height:i-.16,rx:.07,fill:`#25282d`}),J(`path`,{d:`M 0.74 ${r} A 0.26 0.26 0 0 0 1.26 ${r} Z`,fill:`#0e0f11`}),J(`circle`,{cx:.62,cy:.05,r:.13,fill:`#121316`,stroke:`#34373d`,"stroke-width":.04}),J(`rect`,{x:.3,y:r,width:1.4,height:i,rx:.1,fill:`url(#g-chip)`}),J(`g`,{transform:`rotate(${wl(t)} 1 ${s})`,children:c?J(`g`,{children:[J(`text`,{class:`chip-label`,x:1,y:s-.2,"font-size":l(i,o.main),"text-anchor":`middle`,"dominant-baseline":`central`,children:o.main}),o.sub&&J(`text`,{class:`chip-sub`,x:1,y:s+.33,"text-anchor":`middle`,"dominant-baseline":`central`,children:o.sub})]}):J(`text`,{class:`chip-label`,x:1,y:s,"font-size":l(1.4,o.short),"text-anchor":`middle`,"dominant-baseline":`central`,children:o.short})})]})}function yb({def:e,rot:t}){let n=e.package.kind,r=e.pins.length,i=(r-1)/2,a=(t%180+180)%180==90,o,s;if(n===`to92`){let e=-.35,t=r-1+.35,n=`M -0.45 ${e} L -0.45 ${t} L 0.3 ${t} A 0.75 ${(t-e)/2} 0 0 0 0.3 ${e} Z`;o=J(`g`,{children:[J(`path`,{d:n,fill:`#1d1f23`}),J(`path`,{d:n,fill:`url(#g-chip)`})]}),s=.8*(t-e)}else if(n===`to220`){let e=-.9,t=r-1+1.8;o=J(`g`,{children:[J(`rect`,{x:1,y:-.9500000000000001,width:.25,height:t+.1,rx:.04,fill:`#b8bdc4`,stroke:`#8b919a`,"stroke-width":.04}),J(`rect`,{x:-.45,y:e,width:1.45,height:t,rx:.06,fill:`#1d1f23`}),J(`rect`,{x:-.45,y:e,width:1.45,height:t,rx:.06,fill:`url(#g-chip)`})]}),s=t}else{let e=-.5,t=r-1+1;o=J(`g`,{children:[J(`rect`,{x:-.3,y:e,width:1.25,height:t,rx:.08,fill:`#1d1f23`}),J(`circle`,{cx:.6,cy:-.28,r:.09,fill:`#121316`,stroke:`#34373d`,"stroke-width":.03}),J(`rect`,{x:-.3,y:e,width:1.25,height:t,rx:.08,fill:`url(#g-chip)`})]}),s=t-.5}let c=Math.min(.5,.9*s/(.62*Math.max(1,e.name.length))),l=n===`to92`?.55:.6;return J(`g`,{children:[o,J(`g`,{transform:`rotate(${wl(t)+(a?0:-90)} ${l} ${i})`,children:J(`text`,{class:`chip-label`,x:l,y:i,style:{fontSize:`${c}px`},"text-anchor":`middle`,"dominant-baseline":`central`,children:e.name})})]})}var bb={red:`#e0342d`,yellow:`#f3c431`,green:`#2fb552`,blue:`#2f6fe4`,white:`#e8ecf1`,rgb:`#dfe3e8`,bicolor:`#e0342d`},xb={red:`#ff6a5c`,yellow:`#fff08a`,green:`#7dff9e`,blue:`#7fb0ff`,white:`#ffffff`,rgb:`#ffffff`,bicolor:`#ff8a5c`};function Sb({def:e,glow:t,uid:n}){let r=e.pins.length,i=e.id.startsWith(`led-`)?e.id.slice(4):`red`,a=bb[i===`rgb-cc`?`rgb`:i]??bb.red,o=xb[i===`rgb-cc`?`rgb`:i]??xb.red,s=(r-1)/2,c=r>2?1.3:1,l=s+c-.15,u=Math.sqrt(c*c-(l-s)**2),d=`M ${-u} ${l} A ${c} ${c} 0 1 1 ${u} ${l} Z`,f=_b(n,t),p=n&&t<=.01?.45:.82;return J(`g`,{children:[f&&J(`g`,{children:[J(`defs`,{children:J(`radialGradient`,{id:f,children:[J(`stop`,{offset:`0.2`,"stop-color":o,"stop-opacity":`0.9`}),J(`stop`,{offset:`1`,"stop-color":o,"stop-opacity":`0`})]})}),J(`circle`,{cx:0,cy:s,r:1.3+3.2*t,fill:`url(#${f})`,opacity:.35+.65*t})]}),J(`path`,{d,fill:a,"fill-opacity":p,stroke:`#00000033`,"stroke-width":.08}),i===`bicolor`&&J(`g`,{children:[J(`defs`,{children:J(`clipPath`,{id:`lc-${n??`x`}`,children:J(`path`,{d})})}),J(`rect`,{x:0,y:s-c,width:c,height:2*c,fill:bb.green,"fill-opacity":p,"clip-path":`url(#lc-${n??`x`})`})]}),t>.01&&J(`circle`,{cx:0,cy:s,r:c*.82,fill:o,opacity:Math.min(1,.25+t)}),J(`circle`,{cx:0,cy:s,r:c,fill:`url(#g-dome)`}),J(`ellipse`,{cx:-.3*c,cy:s-.4*c,rx:.3*c,ry:.17*c,fill:`#fff`,opacity:.7,transform:`rotate(-30 ${-.3*c} ${s-.4*c})`})]})}var Cb={x:2.7,y:1.45},wb=`#f2f2ee`,Tb=`#2f6fe4`;function Eb(e,t,n){if(e.id===`lts-4801b`)return Object.fromEntries(Jn.map(e=>[e,n?.[Yn(t,e)]??0]))}function Db({segments:e}){let t=t=>e?.[t]??0,n=e=>{let n=t(e)>.01;return{fill:n?Tb:wb,stroke:n?Tb:`none`,"stroke-opacity":.25+.45*t(e),"stroke-width":.8}};return J(`g`,{transform:`translate(${Wy.x} ${Wy.y}) scale(${Hy})`,children:[J(`rect`,{width:Uy.w,height:Uy.h,rx:.4,fill:`#76797e`,stroke:`#4f5257`,"stroke-width":.25}),J(`g`,{transform:`translate(${Cb.x} ${Cb.y}) skewX(-10)`,children:[Jn.filter(e=>e!==`h`).map(e=>J(`path`,{"data-seg":e,d:Tg[e],...n(e)},e)),J(`circle`,{"data-seg":`h`,cx:7,cy:9.1,r:.6,...n(`h`)})]})]})}function Ob({glow:e,uid:t}){let n=`bg-${t??`x`}`;return J(`g`,{children:[e>.01&&t&&J(`g`,{children:[J(`defs`,{children:J(`radialGradient`,{id:n,children:[J(`stop`,{offset:`0.25`,"stop-color":`#ffc766`,"stop-opacity":`0.95`}),J(`stop`,{offset:`1`,"stop-color":`#ff9a2e`,"stop-opacity":`0`})]})}),J(`circle`,{cx:0,cy:1,r:1.6+4.2*e,fill:`url(#${n})`,opacity:.3+.7*e})]}),J(`circle`,{cx:0,cy:1,r:1.75,fill:`#8d939c`}),J(`circle`,{cx:0,cy:1,r:1.5,fill:e>.01?`#ffe39a`:`#dce6ee`,"fill-opacity":e>.01?.55+.4*e:.55,stroke:`#fff`,"stroke-opacity":.6,"stroke-width":.08}),J(`path`,{d:`M 0 0 L -0.45 0.35 L 0.45 0.65 L -0.45 1 L 0.45 1.35 L -0.45 1.65 L 0 2`,fill:`none`,stroke:e>.01?`#fff6d0`:`#59606a`,"stroke-width":.14,"stroke-linejoin":`round`}),J(`circle`,{cx:0,cy:1,r:1.5,fill:`url(#g-dome)`})]})}function kb({def:e,params:t,rot:n}){let r=e.id===`battery-9v`,i=1.9,a=r?5.5:3.7,o=r?`9V`:`AA ${t.EMF??1.5}V`,s=(i+a)/2;return J(`g`,{children:[J(`path`,{d:`M 0 0 C 1 0 1 0 1.9 0`,class:`flying`,stroke:`#c9453b`}),J(`path`,{d:`M 0 3 C 1 3 1 3 1.9 3`,class:`flying`,stroke:`#2a2d33`}),J(`rect`,{x:i,y:-1.2,width:a-i,height:5.4,rx:.4,fill:r?`#2b3038`:`#1f2328`}),J(`rect`,{x:i,y:r?-1.2:3.2,width:a-i,height:r?1.1:1,rx:.3,fill:r?`#c9a227`:`#c28b2e`}),J(`rect`,{x:i,y:-1.2,width:a-i,height:5.4,rx:.4,fill:`url(#g-cyl)`}),J(`g`,{transform:`rotate(${-n} ${s} 1.6)`,children:J(`text`,{class:`batt-label`,x:s,y:1.6,"text-anchor":`middle`,"dominant-baseline":`central`,children:o})})]})}function Ab({def:e,params:t,rot:n,onControl:r}){let i=e.id===`panel-pot`,a=t.position??.5;return J(`g`,{children:i?J(`g`,{children:[J(`rect`,{x:-1.6,y:-.8,width:3.2,height:3.6,rx:.35,fill:`#9aa1ab`}),J(`rect`,{x:-1.6,y:-.8,width:3.2,height:3.6,rx:.35,fill:`url(#g-cyl)`}),J(tb,{cx:0,cy:1,r:1.2,pos:a,rot:n,onControl:r,children:[J(`circle`,{cx:0,cy:1,r:1.25,fill:`#2d3238`,stroke:`#0e1013`,"stroke-width":.08}),J(`circle`,{cx:0,cy:1,r:1.25,fill:`url(#g-dome)`})]})]}):J(`g`,{children:[J(`rect`,{x:-1.5,y:-.8,width:3,height:3.6,rx:.3,fill:`#2a60b0`}),J(`rect`,{x:-1.5,y:-.8,width:3,height:3.6,rx:.3,fill:`url(#g-cyl)`}),J(tb,{cx:0,cy:1,r:.95,pos:a,rot:n,onControl:r,children:[J(`circle`,{cx:0,cy:1,r:.98,fill:`#c9a24a`,stroke:`#6b5420`,"stroke-width":.08}),J(`circle`,{cx:0,cy:1,r:.98,fill:`url(#g-dome)`})]})]})})}function jb({x:e,y:t,tip:n,onClick:r}){return J(Zy,{onClick:r,children:[J(`rect`,{x:e-.9,y:t-1.2,width:1.8,height:2.4,fill:`transparent`}),J(`circle`,{cx:e,cy:t,r:.55,fill:`#cfd3d9`,stroke:`#80868f`,"stroke-width":.06}),n!==0&&J(`line`,{x1:e,y1:t,x2:e,y2:t+n*1.05,stroke:`#8d939c`,"stroke-width":.5,"stroke-linecap":`round`}),J(`circle`,{cx:e,cy:t+n*1.05,r:n===0?.3:.42,fill:`#e8ebef`,stroke:`#80868f`,"stroke-width":.06})]})}function Mb({def:e,params:t,onControl:n}){let r=e.controls[0].name,i=t[r]??e.controls[0].initial,a=e.id===`toggle-3pos`,o=a?i:i?1:-1,s=a?i>=1?-1:i+1:+!i;return J(`g`,{children:[J(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`#383d46`}),J(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`url(#g-cyl)`}),J(jb,{x:0,y:1,tip:o,onClick:()=>n?.(r,s)})]})}function Nb({def:e,params:t,onControl:n,tactile:r}){let i=e.controls[0].name,a=(t[i]??0)>.5,o=+!!r;return J(`g`,{children:[r?J(`rect`,{x:-.5,y:-.5,width:3,height:3,rx:.3,fill:`#30343b`}):J(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`#383d46`}),J(Qy,{name:i,onControl:n,children:[J(`circle`,{cx:o,cy:1,r:a?.78:.88,fill:a?`#8a2a24`:`#c9453b`,stroke:`#521915`,"stroke-width":.08}),J(`circle`,{cx:o,cy:1,r:a?.78:.88,fill:`url(#g-dome)`})]})]})}function Pb({def:e,params:t,onControl:n}){let r=e.package.kind===`switch`,i=r?8:e.package.n,a=e.controls.map((e,t)=>({name:e.name,y:r?2*t+.5:t}));return J(`g`,{children:[J(`rect`,{x:-.55,y:-.65,width:3.1,height:i+.3,rx:.3,fill:`#c4332d`}),J(`rect`,{x:-.55,y:-.65,width:3.1,height:i+.3,rx:.3,fill:`url(#g-cyl)`}),J(`text`,{class:`print on`,x:1,y:-.2,"text-anchor":`middle`,"dominant-baseline":`central`,children:`ON`}),a.map((e,r)=>{let i=(t[e.name]??0)>.5;return J(Zy,{onClick:()=>n?.(e.name,+!i),children:[J(`rect`,{x:.2,y:e.y-.34,width:1.6,height:.68,rx:.2,fill:`#f1f1ee`}),J(`rect`,{x:i?1:.25,y:e.y-.3,width:.7,height:.6,rx:.15,fill:i?`#2f9e53`:`#555b63`}),J(`text`,{class:`print dip-n`,x:2.2,y:e.y,"text-anchor":`middle`,"dominant-baseline":`central`,children:r+1})]},e.name)})]})}function Fb({def:e,params:t,span:n}){let r=t.tol??.05,i=e.id===`resistor`?r<=.01?`#86adc8`:`#d9c29b`:e.id===`inductor`?`#2c5568`:e.id===`1n4148`?`#e9a25a`:`#23262c`,a=e.id===`resistor`?Ly[By(t.R??1e3,r)[0]]:e.id===`inductor`?`#b86a2a`:e.id===`1n4148`?`#17181b`:`#c3c8cf`,o=e.id===`1n4148`?.45:.62;return J(`g`,{children:[J(`path`,{class:`lead`,d:`M 0 0 Q 0.9 ${n/2} 0 ${n}`,fill:`none`}),J(`path`,{class:`lead-hi`,d:`M 0 0 Q 0.9 ${n/2} 0 ${n}`,fill:`none`}),J(`circle`,{cx:0,cy:0,r:o,fill:i}),J(`circle`,{cx:0,cy:0,r:o*.7,fill:`none`,stroke:a,"stroke-width":.14}),J(`circle`,{cx:0,cy:0,r:o,fill:`url(#g-dome)`})]})}function Ib(e){let{def:t,span:n}=e;if(t.id===`speaker-8r`)return J(fb,{rot:e.rot,span:n});if(Jy(t,n))return J(Fb,{def:t,params:e.params,span:n});let r=Yy(t,n);return J(`g`,{children:[J(Xy,{x1:0,y1:0,x2:0,y2:n}),J(`g`,{transform:r===0?void 0:`translate(0 ${r})`,children:J(Lb,{...e})})]})}function Lb(e){let{def:t}=e;return t.id===`resistor`?J(nb,{...e}):t.id===`cap-ceramic`?J(rb,{params:e.params}):t.id===`cap-film`?J(ib,{}):t.id===`cap-electrolytic`?J(ab,{}):t.id===`inductor`?J(ob,{}):t.id===`1n4148`?J(cb,{}):t.id===`ldr`?J(lb,{params:e.params,uid:e.id}):t.id===`bpw34`?J(ub,{params:e.params,rot:e.rot}):t.id===`ntc-10k`?J(db,{}):J(sb,{})}function Rb(e){let{def:t}=e,n=t.package;switch(n.kind){case`axial`:case`radial`:return J(Ib,{...e,span:e.span??n.span});case`dip`:return t.id===`lts-4801b`?J(Db,{segments:e.segments}):J(vb,{def:t,rot:e.rot});case`led5mm`:return J(Sb,{def:t,glow:e.glow??0,uid:e.id});case`bulb`:return J(Ob,{glow:e.glow??0,uid:e.id});case`battery`:return J(kb,{def:t,params:e.params,rot:e.rot});case`pot3`:return J(Ab,{...e});case`dip-switch`:return J(Pb,{...e});case`to92`:case`to220`:case`sip`:return J(yb,{def:t,rot:e.rot});case`switch`:return n.pins===16?J(Pb,{...e}):n.pins===4?J(Nb,{tactile:!0,...e}):t.controls[0].kind===`momentary`?J(Nb,{tactile:!1,...e}):J(Mb,{...e})}}function zb({def:e,span:t}){let n=e.package;if(n.kind===`axial`||n.kind===`radial`){let r=t??n.span;if(Jy(e,r))return J(`circle`,{cx:0,cy:0,r:e.id===`1n4148`?.45:.62});let i=Yy(e,r);if(e.id===`cap-electrolytic`)return J(`circle`,{cx:0,cy:1+i,r:1.45});if(e.id===`cap-ceramic`)return J(`ellipse`,{cx:0,cy:1+i,rx:.95,ry:.82});if(n.kind===`axial`){let t=qy(e);return J(`rect`,{x:-.5,y:(n.span-t)/2+i,width:1,height:t,rx:.35})}}if(n.kind===`dip`&&e.id===`lts-4801b`)return J(`rect`,{x:Wy.x,y:Wy.y,width:Wy.w,height:Wy.h,rx:.15});if(n.kind===`dip`)return J(`rect`,{x:.3,y:-.55,width:1.4,height:n.pins/2+.1,rx:.1});if(n.kind===`led5mm`){let t=e.pins.length;return J(`circle`,{cx:0,cy:(t-1)/2,r:t>2?1.3:1})}let r=Gy(e,t);return J(`rect`,{x:r.x+.25,y:r.y+.25,width:Math.max(.2,r.w-.5),height:Math.max(.2,r.h-.5),rx:.4})}function Bb({def:e,at:t,rot:n,span:r}){return J(`g`,{transform:`translate(${t.x} ${t.y}) rotate(${n})`,children:J(zb,{def:e,span:r})})}function Vb(e){let t=Gy(e.def,e.span),n=t.x+t.w/2,r=t.y+t.h/2,i=[`part`,e.ghost?`ghost ghost-${e.ghost}`:``,e.damaged?`burnt`:``,e.selected?`selected`:``].filter(Boolean).join(` `),a=e.def.id===`lts-4801b`?[]:Object.values(Hl(e.def,0,e.span)),o=e.def.package,s=e.onLeadEnd&&(o.kind===`axial`||o.kind===`radial`)?Object.entries(Hl(e.def,0,e.span)):[];return J(`g`,{class:i,transform:`translate(${e.at.x} ${e.at.y}) rotate(${e.rot})`,"data-part":e.id,children:[J(`rect`,{class:`hit`,x:t.x,y:t.y,width:t.w,height:t.h,fill:`transparent`,onPointerDown:e.onBody}),e.warn&&!e.damaged&&J(`ellipse`,{class:`warn-halo`,cx:n,cy:r,rx:t.w*.85,ry:t.h*.85,fill:`url(#g-warn)`}),J(`g`,{class:`art`,filter:e.damaged?`url(#f-char)`:e.ghost===`bad`?`url(#f-bad)`:void 0,children:[J(Rb,{...e}),a.map(([e,t],n)=>J(`circle`,{class:`pin-dot`,cx:e,cy:t,r:.22},n))]}),e.damaged&&J(`g`,{class:`scorch`,children:[J(`ellipse`,{cx:n,cy:r,rx:t.w*.42,ry:t.h*.42,fill:`url(#g-scorch)`}),J(`path`,{d:`M ${n-.3} ${t.y-.1} q 0.5 -0.9 0 -1.6 q -0.4 -0.7 0.2 -1.3`,class:`smoke`})]}),e.selected&&J(`rect`,{class:`sel-box`,x:t.x,y:t.y,width:t.w,height:t.h,rx:.5}),s.map(([t,[n,r]])=>J(`circle`,{class:`lead-grip`,"data-pin":t,cx:n,cy:r,r:.5,onPointerDown:n=>e.onLeadEnd?.(t,n),children:J(`title`,{children:`Drag to bend this lead to another hole`})},t))]})}var Hb={bench:`#24272a`,grain:`#2a2d30`,topbar:`#17191b`,board:`#f1ede2`};function Ub(e){if(e.button===1||e.button===0&&e.space)return`pan`;if(e.button!==0)return`none`;let t=e.tool===`select`&&!e.carrying;switch(e.target){case`control`:return`control`;case`panel`:return e.carrying?`bench`:`panel`;case`board`:case`part`:case`wire`:case`lead`:return t?e.target:`bench`;case`bench`:return`bench`;case`shelf`:return e.tool===`wire`&&!e.carrying?`jack`:`none`}}function Wb(e){return e===`control`||e===`none`?`nothing`:e===`jack`?`jack`:`all`}function Gb(e){if(typeof e!=`object`||!e)return!1;let t=e;return t.tagName===`INPUT`||t.tagName===`SELECT`||t.tagName===`TEXTAREA`||t.isContentEditable===!0}var Kb=new Set([`BUTTON`,`A`,`SUMMARY`]),qb=new Set([`button`,`link`,`menuitem`,`menuitemcheckbox`,`menuitemradio`,`checkbox`,`radio`,`switch`,`option`,`tab`]);function Jb(e){if(typeof e!=`object`||!e)return!1;let t=e;if(typeof t.tagName==`string`&&Kb.has(t.tagName))return!0;let n=typeof t.getAttribute==`function`?t.getAttribute(`role`):null;return typeof n==`string`&&qb.has(n)}var Yb=(e,t)=>e.code===`Space`&&!Gb(e.target)&&!(t&&Jb(e.target)),Xb=[`Op-amp`,`Comparator`,`Timer`,`Logic`,`Microcontroller`,`Transistor`],Zb=e=>e.id.startsWith(`cap-`),Qb=e=>e.id===`inductor`,$b=[{key:`R`,label:`Resistors and pots`,match:e=>e.category===`Passive`&&!Zb(e)&&!Qb(e)},{key:`C`,label:`Capacitors`,match:Zb},{key:`L`,label:`Inductors`,match:Qb},{key:`D`,label:`Diodes`,match:e=>e.category===`Diode`},{key:`LED`,label:`LEDs and lamps`,match:e=>e.category===`LED`||e.category===`Lamp`||e.category===`Display`},{key:`IC`,label:`Chips`,match:e=>Xb.includes(e.category)},{key:`SW`,label:`Switches`,match:e=>e.category===`Switch`},{key:`More`,label:`Sources, sensors and more`,match:e=>!$b.some(t=>t.key!==`More`&&t.match(e))}];function ex(e){return($b.find(t=>t.match(e))??$b[$b.length-1]).label}var tx=/^[a-z0-9][a-z0-9-]{1,35}$/,nx=e=>String.fromCharCode(65+e);function rx(e){return e<=2?{kind:`axial`,span:4}:e===3?{kind:`to92`}:e<=8?{kind:`dip`,pins:8}:{kind:`dip`,pins:Math.min(40,e+e%2)}}function ix(e){return e.kind===`dip`||e.kind===`sip`?e.pins:e.kind===`to92`||e.kind===`to220`?3:2}function ax(e,t){let n=new Set,r=e=>/^\d+$/.test(e)&&Number(e)>=1&&Number(e)<=t,i=t-Math.min(e.length,t);return Array.from({length:t},(t,a)=>{let o=String(a+1),s=e[a],c;if(s===void 0)c=i===1?`NC`:`NC${o}`;else if(Ae.test(s)&&(!r(s)||s===o)&&!n.has(s.toLowerCase()))c=s;else{c=`P${o}`;for(let e=2;n.has(c.toLowerCase());e++)c=`P${o}_${e}`}return n.add(c.toLowerCase()),{pin:o,name:c,ports:s??``}})}function ox(e){let t=e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(0,33).replace(/-+$/,``),n=t.length>=2?t:`${t||`custom`}-part`,r=e=>!Wi.has(e)&&!Object.hasOwn(N,e);if(r(n))return n;for(let e=2;;e++)if(r(`${n}-${e}`))return`${n}-${e}`}function sx(e,t){let n=tt(e).found.filter(e=>e.ports.length>0);if(n.length===0)return{problems:[{line:null,text:`There is no .subckt or .model in this text.`}]};let r=n.find(e=>e.name.toLowerCase()===t?.toLowerCase())??n[0],i=rx(r.ports.length);return{found:n,draft:{modelText:e,chosen:r.name,id:ox(r.name),name:r.name,category:r.kind===`model`?r.type===`D`?`Diode`:`Transistor`:`Other`,package:i,copies:1,pins:ax(r.ports,ix(i)),by:``,source:``,license:``,ratings:``,fail:`open`,dialect:``,check:``}}}function cx(e){let{text:t,model:n,...r}=e,i=It({...r,modelName:n.name,modelText:n.text}).split(`
`),a=i.findIndex(e=>e===`check`),o=i.findIndex(e=>e.startsWith(`model `));return{modelText:n.text,chosen:n.name,id:e.id,name:e.name,category:e.category,package:e.package,copies:e.copies,pins:e.pins.map(t=>({pin:t.pin,name:t.name,ports:t.ports.map(t=>e.copies>1?`${nx(t.copy)}.${t.port}`:t.port).join(` `)})),by:e.by??``,source:e.source,license:e.license??``,ratings:i.filter(e=>e.startsWith(`rating `)).join(`
`),fail:e.fail===`short`?`short`:`open`,dialect:e.dialect??``,check:a>=0?i.slice(a,o).join(`
`):``}}var lx=e=>e.kind===`dip`||e.kind===`sip`?`${e.kind} ${e.pins}`:e.kind;function ux(e){let t=[`vlab part 1`],n=(e,n)=>{n.trim()&&t.push(`${e.padEnd(9)} ${n.trim()}`)};n(`id`,e.id),n(`name`,e.name),n(`category`,e.category),n(`package`,lx(e.package)),n(`by`,e.by),n(`source`,e.source),n(`license`,e.license),e.copies!==1&&n(`copies`,String(e.copies));for(let n of e.pins)t.push(`pin ${n.pin} ${n.name.trim()} ${n.ports.trim()}`.trimEnd());return t.push(...e.ratings.split(`
`).map(e=>e.trim()).filter(e=>e!==``)),n(`fail`,e.fail),n(`dialect`,e.dialect),e.check.trim()&&t.push(...e.check.replace(/\n+$/,``).split(`
`)),t.push(`model ${e.chosen}`),`${t.join(`
`)}\n${e.modelText.replace(/\n*$/,`
`)}`}var dx=[/^The file has no (id|name|source) line/,/^id is 2 to 40 /],fx=[[`name`,`name`],[`by`,`Added by`],[`source`,`Model from`],[`license`,`License`]];function px(e){let t=[],n=e=>{t.push({line:null,text:e})},r=e.id.trim();r?tx.test(r)?Wi.has(r)?n(`${r} is a built-in part's id. Pick another.`):ya(`catalog`).some(e=>e.id===r)&&n(`${r} is a part in the shared catalog. Pick another id.`):n(`id is 2 to 36 lower-case letters, digits and -, like lm358-ti.`):n(`Give the part an id, like lm358-ti.`),e.name.trim()||n(`Give the part a name, like LM358 dual op-amp.`),e.source.trim()||n(`Say where the model came from, under Model from.`);for(let[t,r]of fx)String(e[t]).includes(`#`)&&n(`${r} cannot hold #, which starts a comment in a part file.`);let i=!1,a=e.pins.some(e=>e.ports.includes(`#`))?hx(e):[];for(let t of e.pins){let e=t.ports.split(/\s+/).filter(e=>e.includes(`#`)),r=e.length>0&&!t.name.includes(`#`)&&e.every(e=>a.some(t=>mx(e,t.port)))?``:`${t.name}${t.ports}`.includes(`#`)?`pin ${t.pin} cannot hold #, which starts a comment in a part file.`:t.name.trim()?/\s/.test(t.name.trim())?`pin ${t.pin}'s name cannot hold spaces.`:``:`pin ${t.pin} needs a name.`;r&&n(r),(r||e.length)&&(i=!0)}let o=e.pins.flatMap(e=>e.ports.split(/\s+/));for(let e of a)o.some(t=>mx(t,e.port))&&t.push(e.problem);if(i)return t;let s=ux(e),c=s.split(`
`).findIndex(e=>e.startsWith(`model `))+1,l=At(s),u=`problems`in l?l.problems.filter(e=>!dx.some(t=>t.test(e.text))):[];return[...t,...u.map(e=>({line:e.line!==null&&e.line>c?e.line-c:null,text:e.text}))]}var mx=(e,t)=>e===t||e.endsWith(`.${t}`);function hx(e){let t=it(e.modelText,e.chosen);return`problems`in t?t.problems.flatMap(e=>{let t=/^Port (\S+) of /.exec(e.text)?.[1];return t?.includes(`#`)?[{port:t,problem:e}]:[]}):[]}var gx=new WeakMap;function _x(e){if(!gx.has(e)){let t=At(e.custom?.text??``);gx.set(e,`part`in t?t.part:null)}return gx.get(e)??null}var vx=(e,t)=>t?`${e}; checked: ${t}.`:`${e}.`;function yx(e){let t=e.custom;if(!t)return``;let n=t.tier===`bench`?_x(e):null,r=n?ya(`catalog`).find(e=>ua(e.id,n)):void 0,i=t.tier===`catalog`?t:r?.custom;return i?vx(`From the shared catalog${i.by?`. Added by ${i.by}`:``}`,i.checked):t.by?`Added by ${t.by}. Not checked.`:t.tier===`bench`?`Came with this bench. Not checked.`:`Added in this browser. Not checked.`}var bx=`virtual-lab:my-parts`,xx=()=>{try{return globalThis.localStorage??null}catch{return null}},Sx=`This browser could not keep the part; it works until you close the page.`,Cx=e=>Ot(e);function wx(e){if(!e)return[];try{let t=e.getItem(bx);if(t===null)return[];let n=JSON.parse(t);return Array.isArray(n)?n.flatMap(e=>{if(typeof e==`string`)return[{text:e,added:``}];let t=e;return t&&typeof t.text==`string`?[{text:t.text,added:typeof t.added==`string`?t.added:``}]:[]}):[]}catch{return[]}}function Tx(e,t){if(!e)return!1;try{return e.setItem(bx,JSON.stringify(t)),!0}catch{return!1}}var Ex=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,Dx=e=>e.reduce((e,t)=>e+t.text.length,0),Ox=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`;function kx(e){let t=[];for(let n of wx(e)){let e=At(n.text);if(`part`in e)try{ga(e.part,`added`),t.push(e.part)}catch{}}return t}function Ax(e,t,n,r=new Date){let i=wx(e),a=[],o=[],s=[];for(let e of t){if(Wi.has(e.id)){o.push(`${e.id} is a built-in part; this file's part needs another id.`);continue}let t=Object.hasOwn(N,e.id)?N[e.id].custom:void 0,c=t!==void 0&&ua(e.id,e);if(c&&t.tier!==`bench`)continue;if(t?.tier===`catalog`&&!c){o.push(`${e.id} is a part in the shared catalog; this file's part needs another id.`);continue}if(t?.tier===`added`&&!n(N[e.id],e))continue;let l={text:e.text,added:Ex(r)},u=i.findIndex(t=>Cx(t.text)===e.id),d=u<0?[...i,l]:i.map((e,t)=>t===u?l:e),f=Dx(d);if(f>2097152){let t=[...d].sort((e,t)=>t.text.length-e.text.length).slice(0,3).map(e=>`${Cx(e.text)} (${Math.round(e.text.length/1024)} kB)`);o.push(`${e.id} was not added: your added parts would come to ${(f/1024/1024).toFixed(1)} MB, over the 2 MB this browser keeps. The biggest are ${Ox(t)}. Remove some from your drawer first.`)}else t?.tier===`bench`&&!c&&s.push(`This bench brings its own copy of ${e.id}, called ${kp(e.id)} here.`),ga(e,`added`),i=d,a.push(e.id)}return a.length===0||Tx(e,i)?{added:a,skipped:o,notices:s}:{added:a,skipped:o,notices:s,notKept:Sx}}function jx(e,t){return wx(e).find(e=>Cx(e.text)===t)?.added||void 0}function Mx(e,t){Object.hasOwn(N,t)&&N[t].custom?.tier===`added`&&va(t);let n=wx(e),r=n.filter(e=>Cx(e.text)!==t);r.length!==n.length&&Tx(e,r)}function Nx(){return ya(`added`).map(e=>e.custom.text.replace(/\n*$/,`
`)).join(`
`)}var Px={simS:.01,wallMs:5e3,startMs:6e4},Fx=`The trial simulator did not start within a minute.`,Ix=`The model took too long: over 5 seconds for 10 ms of circuit time, so it would make the bench crawl.`,Lx=`The model gave a value that is not a number.`,Rx=` This looks like a PSpice or LTspice model. Try Dialect: PSpice.`;function zx(e){let t=Object.fromEntries(e.pins.map(e=>[e,`p${e.toLowerCase()}`]));return{type:`load`,netlist:[`virtual lab part trial`,...e.spice({ref:`T1`,nodes:t,v:{},ctl:e=>e}),...e.pins.map(e=>`r_t1_p${e.toLowerCase()} ${t[e]} 0 100k`),...e.pins.map(e=>`r_e_${t[e]} ${t[e]} 0 1e12`),`.options reltol=1e-4`,`.tran 100u 1e9 0 1m uic`,`.end`].join(`
`),probes:e.pins.map(e=>`v(${t[e]})`),controls:{},...e.custom?.dialect?{dialect:Yi}:{}}}async function Bx(e,t,n,r){let i=()=>{},a=new Promise(e=>{i=e}),o=[],s=!1,c=0;e.onMessage(e=>{if(e.type===`error`){if(e.message.startsWith(`The simulator could not start`)){i({ok:!1,why:Fx});return}let t=e.message.split(`
`)[0].trim(),r=!n.custom?.dialect&&/no such function|unknown function/i.test(e.message)?Rx:``;i({ok:!1,why:`The model did not run: ngspice says '${t}'.${r}`})}else e.type===`sample`&&(Object.values(e.last).some(e=>!Number.isFinite(e))?i({ok:!1,why:Lx}):e.t>=Px.simS?i({ok:!0}):s&&r()-c>=Px.wallMs&&i({ok:!1,why:Ix}))}),o.push(setTimeout(()=>{s||i({ok:!1,why:Fx})},Px.startMs)),t.then(()=>{s=!0,c=r(),o.push(setTimeout(()=>i({ok:!1,why:Ix}),Px.wallMs)),e.send(zx(n))});try{return await a}finally{for(let e of o)clearTimeout(e);e.close()}}var Vx={wallMs:3e4,perSimSecondMs:2e3},Hx=5,Ux=(e,t)=>e.range===t.range&&(e.value===null?t.value===null:t.value!==null&&Math.abs(e.value-t.value)<=1e-4*Math.abs(e.value));async function Wx(e,t,n){let r=e.check;if(!r)return{problem:`This part has no check circuit.`};let i=xf(r.circuit);if(!(`circuit`in i))return{problem:`The check circuit: ${i.problems.map(Sf).join(` `)}`};let a=i.circuit;if(!a.parts.some(t=>t.partId===e.id))return{problem:`The check circuit does not use ${e.id}.`};let o=new Set(a.insts.flatMap(e=>e.kind===`dmm`?[e.id]:[])),s=r.expects.find(e=>!o.has(e.dmm));if(s)return{problem:`expect: ${s.dmm} is not in the check circuit.`};if(r.expects.length===0)return{results:[]};if(!ua(e.id,e))throw Error(`runCheck: ${e.id} is not registered as this part`);let c=_p(a,Yo(()=>({gain:{},offset:{}})),n);if(!(`bench`in c))return{problem:`The check circuit: ${c.error}`};let l=new nl(t,n),u=Math.max(...r.expects.map(e=>e.after)),d=Vx.wallMs+Vx.perSimSecondMs*u;return new Promise(e=>{let t=r.expects.map(()=>[]),n=l.live().readings,i=()=>{},a=t=>{clearTimeout(o),i(),e(t)},o=setTimeout(()=>a({problem:`The check circuit did not reach ${u} s of circuit time within ${d/1e3} s.`}),d),s=e=>e.length>=Hx||e.length>=2&&Ux(e[e.length-2],e[e.length-1]);i=l.subscribe(e=>{e.error?a({problem:`The check circuit did not run: ngspice says '${e.error.split(`
`)[0].trim()}'.`}):(r.expects.forEach((r,i)=>{let a=e.readings[r.dmm];e.simTime>=r.after&&a&&a!==n[r.dmm]&&!s(t[i])&&t[i].push(a)}),n=e.readings,t.every(s)&&a({results:r.expects.map((e,n)=>{let r=t[n].at(-1).value;return{expect:e,reading:r,pass:r!==null&&r>=e.lo&&r<=e.hi}})}))});try{l.setBench({...c.bench,ideal:!0},{start:!0})}catch(e){a({problem:`The check circuit: ${e.message}`})}})}function Gx(){let e=new ul(new Worker(new URL(`/virtual-lab/assets/sim-worker-ClNxqfr0.js`,``+import.meta.url),{type:`module`}));return{t:e,ready:new Promise(t=>{e.onStart(e=>{e.type===`ready`&&t()})})}}function Kx(e){let{t,ready:n}=Gx();return Bx(t,n,e,()=>performance.now())}async function qx(e){let{t,ready:n}=Gx(),r,i=new Promise(e=>{r=setTimeout(()=>e(`late`),Px.startMs)});try{return await Promise.race([n,i])===`late`?{problem:`The check simulator did not start within a minute.`}:await Wx(e,t,co(Date.now()))}finally{clearTimeout(r),t.close()}}var Jx=`Paste a model (.subckt or .model; a whole .lib is fine) or a part file.`,Yx=/^\s*vlab\s+part\b/im,Xx=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],Zx=H(``),Qx=H(null),$x=H([]),eS=H([]),tS=H(null),nS=H(null),rS=H(null),iS=H(null),aS=H(null),oS=Iu(()=>Qx.value?px(Qx.value):[]),sS=e=>e.line===null?e.text:`Line ${e.line}: ${e.text}`,cS=e=>{let[,t,n]=e.split(`-`).map(Number);return`${n} ${Xx[t-1]}`},lS=e=>e.ports.length>0;function uS(){Zx.value=``,Qx.value=null,$x.value=[],eS.value=[],tS.value=null,nS.value=null,rS.value=null,iS.value=null,aS.value=null}function dS(e){Qx.value=e,Zx.value=e.modelText,$x.value=tt(e.modelText).found.filter(lS),eS.value=[],nS.value=null,rS.value=null,aS.value=null}function fS(e){if(e?.custom){uS();let t=At(e.custom.text);`part`in t&&(dS(cx(t.part)),iS.value=e.id)}else iS.value&&uS();Jp.value=!0}function pS(e=!1){Jp.value=!1,e&&uS()}function mS(e){if(Zx.value=e,rS.value=null,aS.value=null,!e.trim()){Qx.value=null,$x.value=[],eS.value=[],tS.value=null;return}if(Yx.test(e)){let t=jt(e),n=(e.match(new RegExp(Yx.source,`gim`))??[]).length>1;if(t.problems.length){Qx.value=null,$x.value=[],tS.value=null,eS.value=t.problems.map(({part:e,problem:t})=>n?`Part ${e}${t.line===null?``:`, line ${t.line}`}: ${t.text}`:sS(t));return}let r=t.parts.map(cx);tS.value=r.length>1?{drafts:r,at:0}:null,dS(r[0]),Zx.value=r[0].modelText;return}let t=Qx.value,n=sx(e,t?.chosen);if(`problems`in n){Qx.value=null,$x.value=[],eS.value=n.problems.map(sS);return}let r=t&&$x.value.find(e=>e.name===t.chosen),i=n.found.find(e=>e.name===n.draft.chosen);$x.value=n.found,eS.value=[],Qx.value=t&&r&&t.chosen===i.name&&r.ports.join(` `)===i.ports.join(` `)?{...t,modelText:e}:t?{...n.draft,by:t.by,source:t.source,license:t.license}:n.draft}function hS(e){let t=Qx.value,n=sx(Zx.value,e);`draft`in n&&(Qx.value=t?{...n.draft,by:t.by,source:t.source,license:t.license}:n.draft)}function gS(e,t){return[...Array.from({length:t},(t,n)=>e.find(e=>e.pin===String(n+1))??{pin:String(n+1),name:`NC${n+1}`,ports:``}),...e.filter(e=>Number(e.pin)>t&&e.ports.trim()!==``)]}function _S(e,t){let n=e.split(/\s+/).filter(e=>e!==``);return(t>1?n.map(e=>/^[A-Za-z]\./.test(e)?e:`A.${e}`):n.map(e=>e.replace(/^A\./i,``))).join(` `)}function vS(e){let t=Qx.value;if(!t)return;let n={...t,...e};e.package&&(n={...n,pins:gS(n.pins,ix(e.package))}),e.copies!==void 0&&e.copies>1!=t.copies>1&&(n={...n,pins:n.pins.map(t=>({...t,ports:_S(t.ports,e.copies)}))}),Qx.value=n,aS.value=null}function yS(e,t){let n=Qx.value;n&&vS({pins:n.pins.map((n,r)=>r===e?{...n,...t}:n)})}async function bS(){let e=Qx.value;if(!e||oS.value.length>0||nS.value===`running`)return!1;let t=ux(e),n=At(t);if(!(`part`in n))return!1;nS.value=`running`;let r;try{r=await Kx(ra(n.part,`added`))}catch(e){r={ok:!1,why:`The trial could not run: ${e instanceof Error?e.message:String(e)}`}}return nS.value={for:t,ok:r.ok,text:r.ok?`It runs.`:r.why},r.ok}function xS(){let e=tS.value;e&&e.at+1<e.drafts.length?(tS.value={...e,at:e.at+1},dS(e.drafts[e.at+1])):pS(!0)}function SS(e){let t=iS.value,n=Ax(xx(),[e],()=>!0);n.skipped.length?aS.value=n.skipped.join(` `):(t&&t!==e.id&&Object.hasOwn(N,t)&&N[t].custom?.tier===`added`&&Dp(()=>{Ap(t,e.id),Mx(xx(),t)}),K(`info`,[`${e.name} ${n.added.length?`added to`:`is already in`} your drawer, under ${ex(e)}.`,...n.notices,...n.notKept?[n.notKept]:[]].join(` `),!0),xS())}async function CS(){let e=Qx.value;if(!e||oS.value.length>0||rS.value)return;let t=ux(e),n=At(t);if(!(`part`in n))return;let r=nS.value;if(!(r!==null&&r!==`running`&&r.for===t&&r.ok)&&!await bS())return;let i=n.part,a=Object.hasOwn(N,i.id)?N[i.id]:void 0;if(a?.custom?.tier===`added`&&!ua(i.id,i)&&iS.value!==i.id){let e=jx(xx(),i.id);rS.value={part:i,text:`A part with id ${i.id} is already in your drawer (${a.name}${e?`, added ${cS(e)}`:``}). Replace it?`}}else SS(i)}async function wS(e){let t=rS.value;rS.value=null,t&&e&&SS(t.part)}function TS(){xS()}async function ES(){let e=await vd(gd);e!==null&&mS(e)}function DS(e){let t=Object.hasOwn(N,e)?N[e].custom?.text:void 0;if(Mx(xx(),e),!t||!U.value.parts.some(t=>t.partId===e))return;let n=At(t);`part`in n&&ga(n.part,`bench`)}function OS(e){let t=Object.hasOwn(N,e)?N[e].custom?.text:void 0,n=t?At(t):void 0;if(!n||!(`part`in n))return;let r=Ax(xx(),[n.part],()=>!0);if(r.skipped.length){K(`error`,r.skipped.join(` `));return}let i=`${n.part.name} added to your drawer, under ${ex(n.part)}.`;K(`info`,r.notKept?`${i} ${r.notKept}`:i,!0)}var kS=[{kind:`axial`,label:`Axial (2 leads)`},{kind:`radial`,label:`Radial (2 leads)`},{kind:`to92`,label:`TO-92`},{kind:`to220`,label:`TO-220`},{kind:`dip`,label:`DIP`},{kind:`sip`,label:`SIP`}];function AS(e,t){return e===`dip`?{kind:`dip`,pins:Math.max(4,Math.min(40,t+t%2))}:e===`sip`?{kind:`sip`,pins:Math.max(2,Math.min(20,t))}:e===`axial`?{kind:`axial`,span:4}:e===`radial`?{kind:`radial`,span:2}:{kind:e}}var jS=e=>e.target.value;function MS({d:e}){let t=$x.value,n=e.package;return J(x,{children:[J(`div`,{class:`add-line`,children:[J(`span`,{children:`Found: ${t.map(e=>`${e.name} (${e.ports.length} ports)`).join(`, `)}`}),t.length>1&&J(`select`,{value:e.chosen,"aria-label":`Model`,onChange:e=>hS(jS(e)),children:t.map(e=>J(`option`,{value:e.name,children:e.name},e.name))})]}),J(`div`,{class:`add-line`,children:[J(`label`,{children:[`Name `,J(`input`,{class:`wide`,value:e.name,maxLength:60,onInput:e=>vS({name:jS(e)})})]}),J(`label`,{children:[`Id `,J(`input`,{value:e.id,maxLength:36,spellcheck:!1,onInput:e=>vS({id:jS(e)})})]}),J(`select`,{value:e.category,"aria-label":`Category`,onChange:e=>vS({category:jS(e)}),children:at.map(e=>J(`option`,{value:e,children:e},e))})]}),J(`div`,{class:`add-line`,children:[J(`label`,{children:[`Package `,J(`select`,{value:n.kind,onChange:e=>vS({package:AS(jS(e),ix(n))}),children:kS.map(e=>J(`option`,{value:e.kind,children:e.label},e.kind))})]}),(n.kind===`dip`||n.kind===`sip`)&&J(`label`,{children:[`pins `,J(`input`,{class:`narrow`,type:`number`,value:n.pins,min:n.kind===`dip`?4:2,max:n.kind===`dip`?40:20,step:n.kind===`dip`?2:1,onChange:e=>vS({package:AS(n.kind,Number(jS(e))||0)})})]}),J(`label`,{children:[`Copies of the model `,J(`select`,{value:String(e.copies),onChange:e=>vS({copies:Number(jS(e))}),children:[1,2,3,4,5,6,7,8].map(e=>J(`option`,{value:String(e),children:e},e))})]}),J(`label`,{children:[`Dialect `,J(`select`,{value:e.dialect,onChange:e=>vS({dialect:jS(e)}),children:[J(`option`,{value:``,children:`plain ngspice`}),J(`option`,{value:`pspice`,children:`PSpice`}),J(`option`,{value:`ltspice`,children:`LTspice`})]})]})]}),J(`table`,{class:`pin-table`,children:[J(`thead`,{children:J(`tr`,{children:[J(`th`,{children:`Pin`}),J(`th`,{children:`Name`}),J(`th`,{children:e.copies>1?`Ports (A.OUT; several with spaces)`:`Ports (several with spaces)`})]})}),J(`tbody`,{children:e.pins.map((e,t)=>J(`tr`,{children:[J(`td`,{children:e.pin}),J(`td`,{children:J(`input`,{value:e.name,spellcheck:!1,"aria-label":`Pin ${e.pin} name`,onInput:e=>yS(t,{name:jS(e)})})}),J(`td`,{children:J(`input`,{class:`wide`,value:e.ports,spellcheck:!1,placeholder:`none`,"aria-label":`Pin ${e.pin} ports`,onInput:e=>yS(t,{ports:jS(e)})})})]},e.pin))})]}),J(`div`,{class:`add-line`,children:[J(`label`,{children:[`Added by `,J(`input`,{value:e.by,onInput:e=>vS({by:jS(e)})})]}),J(`label`,{children:[`Model from `,J(`input`,{class:`wide`,value:e.source,placeholder:`TI LM358 PSpice model, ti.com`,onInput:e=>vS({source:jS(e)})})]})]}),J(`div`,{class:`add-line`,children:J(`label`,{children:[`License `,J(`input`,{class:`wide`,value:e.license,onInput:e=>vS({license:jS(e)})})]})}),J(`details`,{class:`more`,children:[J(`summary`,{children:`Ratings (optional)`}),J(`textarea`,{class:`small-text`,value:e.ratings,spellcheck:!1,placeholder:`rating voltage V+ V- 32V
rating current OUT 40mA
rating power 500mW`,onInput:e=>vS({ratings:jS(e)})}),J(`label`,{children:[`Burns out `,J(`select`,{value:e.fail,onChange:e=>vS({fail:jS(e)}),children:[J(`option`,{value:`open`,children:`open`}),J(`option`,{value:`short`,children:`short`})]})]})]}),J(`details`,{class:`more`,children:[J(`summary`,{children:`Check circuit (for the shared catalog)`}),J(`textarea`,{class:`small-text`,value:e.check,spellcheck:!1,placeholder:`check
  vlab circuit 1
  …
end check
expect DMM1 4.9V to 5.1V`,onInput:e=>vS({check:jS(e)})})]})]})}function NS(){if(!Jp.value)return null;let e=Qx.value,t=oS.value,n=nS.value,r=e&&n&&n!==`running`&&n.for===ux(e)?n:null,i=tS.value,a=n===`running`,o=!e||t.length>0||a;return J(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&pS()},children:J(`div`,{class:`overlay-card circuit-card add-part-card`,role:`dialog`,"aria-label":`Add a part`,onKeyDown:e=>{e.key===`Escape`&&pS()},children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:()=>pS(),children:`×`}),J(`h3`,{children:iS.value?`Edit a part`:`Add a part`}),J(`div`,{class:`add-line`,children:[J(`p`,{class:`hint`,children:Jx}),J(`button`,{class:`tb`,onClick:()=>void ES(),children:`Open a file…`})]}),J(`textarea`,{class:`circuit-text`,value:Zx.value,spellcheck:!1,wrap:`off`,placeholder:`.subckt LM358 IN+ IN- V+ V- OUT`,onInput:e=>mS(e.target.value)}),i&&J(`p`,{class:`muted`,children:`Part ${i.at+1} of ${i.drafts.length} in this file.`}),eS.value.length>0&&J(`div`,{class:`circuit-problems`,role:`alert`,children:J(`ul`,{children:eS.value.map((e,t)=>J(`li`,{children:e},t))})}),e&&J(MS,{d:e}),e&&t.length>0&&J(`div`,{class:`circuit-problems`,role:`alert`,children:J(`ul`,{children:t.map((e,t)=>J(`li`,{children:sS(e)},t))})}),aS.value&&J(`div`,{class:`circuit-problems circuit-fault`,role:`alert`,children:J(`p`,{children:aS.value})}),rS.value&&J(`div`,{class:`circuit-problems`,role:`alert`,children:[J(`p`,{children:rS.value.text}),J(`div`,{class:`card-buttons`,children:[J(`button`,{class:`tb`,onClick:()=>void wS(!1),children:`Cancel`}),J(`button`,{class:`tb primary`,onClick:()=>void wS(!0),children:`Replace`})]})]}),a&&J(`p`,{class:`trial`,children:`Trying it…`}),r&&J(`p`,{class:`trial ${r.ok?`ok`:`bad`}`,children:r.text}),J(`div`,{class:`card-buttons`,children:[i&&J(`button`,{class:`tb`,onClick:TS,children:`Skip`}),J(`button`,{class:`tb`,disabled:o,onClick:()=>void bS(),children:`Try it`}),J(`button`,{class:`tb primary`,disabled:o||rS.value!==null,onClick:()=>void CS(),children:`Add to drawer`})]})]})})}var PS=`The check did not pass: every expect line must read within its range.`;function FS(e,t,n){let r=[];return e.check?e.check.expects.length===0?r.push(`The check circuit needs at least one expect line from the datasheet.`):t?.some(e=>!e.pass)&&r.push(PS):r.push(`The catalog needs a check circuit with at least one expect line from the datasheet.`),e.license||r.push(`The catalog needs a license line: the terms that let this model be shared publicly.`),e.by||r.push(`The catalog needs a by line: your name as it will be shown with the part.`),e.id.length>36?r.push(`The catalog takes ids of 36 characters at most; ${e.id} has ${e.id.length}.`):Wi.has(e.id)?r.push(`${e.id} is a built-in part's id. Pick another.`):n.has(e.id)&&r.push(`${e.id} is already in the catalog. Pick another id.`),r}var IS=`https://github.com/liamlts/virtual-lab-parts`,LS=6e4,RS=`Your part, with your name as you wrote it, will be public on GitHub. You need a free GitHub account.`;function zS(e,t){return FS(e,t,new Set(ya(`catalog`).map(e=>e.id)))}var BS=e=>e.length>LS,VS=()=>`${IS}/issues/new?template=part.yml`,HS=H(null),US=H(null),WS=H(!1);async function GS(e){let t=e.custom;if(!t||t.tier===`catalog`)return;let n=At(t.text);if(!(`part`in n))return;if(HS.value={def:e,part:n.part,text:t.text},WS.value=!1,!n.part.check||n.part.check.expects.length===0){US.value={results:[]};return}US.value=`running`;let r=await qx(n.part);HS.value?.def===e&&(US.value=r)}function KS(){HS.value=null,US.value=null,WS.value=!1}async function qS(e,t){try{await navigator.clipboard.writeText(t)}catch{Yp.value={title:`Part file`,text:t,save:`${e}.txt`};return}WS.value=!0}function JS(){let e=HS.value;if(!e)return null;let t=US.value,n=t!==null&&t!==`running`,r=n&&`results`in t?t.results:null,i=n?zS(e.part,r):[],a=n&&`results`in t&&i.length===0,o=BS(e.text),s=e.part.check?.circuit??``;return J(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&KS()},children:J(`div`,{class:`overlay-card circuit-card submit-card`,role:`dialog`,"aria-label":`Submit to the shared catalog`,onKeyDown:e=>{e.key===`Escape`&&KS()},children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:KS,children:`×`}),J(`h3`,{children:`Submit to the shared catalog`}),J(`p`,{class:`muted`,children:`${e.def.name} (${e.part.id})`}),J(`p`,{class:`public-note`,children:RS}),t===`running`&&J(`p`,{class:`trial`,children:`Running the check circuit…`}),r&&r.length>0&&J(`ul`,{class:`check-results`,children:r.map((e,t)=>J(`li`,{class:e.pass?`ok`:`bad`,children:Ft(s,e)},t))}),n&&`problem`in t&&J(`div`,{class:`circuit-problems circuit-fault`,role:`alert`,children:J(`p`,{children:t.problem})}),i.length>0&&J(`div`,{class:`circuit-problems`,role:`alert`,children:J(`ul`,{children:i.map((e,t)=>J(`li`,{children:e},t))})}),a&&o&&J(`p`,{class:`muted`,children:`This part file is too long for the form. Send it as a pull request instead.`}),WS.value&&J(`p`,{class:`trial ok`,children:`Copied. Paste it into the form's Part file box.`}),J(`div`,{class:`card-buttons`,children:[a&&J(`button`,{class:`tb`,onClick:()=>qS(e.part.id,e.text),children:`Copy part file`}),a&&!o&&J(`button`,{class:`tb primary`,onClick:()=>{open(VS(),`_blank`,`noopener`)},children:`Open the submission form`})]})]})})}var YS=12,XS=8;function ZS(e,t,n){let r=e.x+e.w+YS;return{x:r+t.w<=n.w-XS?r:e.x-YS-t.w,y:Math.max(XS,Math.min(e.y,n.h-200-t.h-XS))}}function QS({anchor:e,stage:t,holes:n}){let r=Pp.value,i=z(null),[a,o]=L({w:280,h:240});if(Ra(()=>{let e=i.current;if(!e)return;let t={w:e.offsetWidth,h:e.offsetHeight};(t.w!==a.w||t.h!==a.h)&&o(t)}),!r||!e)return null;let s=ZS(e,a,t);return J(`div`,{ref:i,class:`card`,style:{left:`${s.x}px`,top:`${s.y}px`},onPointerDown:e=>e.stopPropagation(),onWheel:e=>e.stopPropagation(),children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,title:`Close (Esc)`,onClick:()=>{Pp.value=null},children:`×`}),r.kind===`part`&&J(eC,{id:r.id,card:i}),r.kind===`wire`&&J(tC,{id:r.id}),r.kind===`board`&&J(nC,{id:r.id}),r.kind===`net`&&J(x,{children:[J(`h3`,{children:[`Net at `,r.id]}),J(`p`,{class:`muted`,children:[n,` hole`,n===1?``:`s`,` joined.`]})]})]})}function $S({def:e}){let t=e.custom;return J(`div`,{class:`actions part-file`,children:[t.tier===`added`&&J(`button`,{onClick:()=>fS(e),children:`Edit`}),t.tier===`bench`&&J(`button`,{onClick:()=>OS(e.id),children:`Add to my drawer`}),J(`button`,{onClick:()=>void _d(t.text.replace(/\n*$/,`
`),`${e.id}.txt`,hd),children:`Save part file`}),t.tier!==`catalog`&&J(`button`,{onClick:()=>void GS(e),children:`Submit to the shared catalog…`}),t.tier===`added`&&J(`button`,{onClick:()=>{confirm(`Take ${e.name} out of your drawer? This bench keeps its own copy.`)&&DS(e.id)},children:`Remove from my drawer`})]})}function eC({id:e,card:t}){let n=U.value,r=n.parts.find(t=>t.id===e);if(!r)return null;let i=N[r.partId],a=fo(r,i,n.ideal),o=Mp.value?.warning.includes(r.id)??!1,s=i.ratings.find(e=>e.quantity===`power`),c=i.ratings.filter(e=>e!==s),l=i.controls.filter(e=>e.min!==void 0&&e.max!==void 0);return J(x,{children:[J(`h3`,{children:[i.name,` `,J(`span`,{class:`pid`,children:r.id})]}),i.custom&&J(`p`,{class:`tier`,children:yx(i)}),i.custom?.groundInside&&J(`p`,{class:`ground-note`,children:`The model references earth inside: tie your circuit common to the supply GND.`}),J(Xh,{p:r}),i.params.length===0&&J(`p`,{class:`muted`,children:`No adjustable values.`}),l.map(e=>J(ng,{p:r,c:e},e.name)),s&&J(Kh,{label:`Power rating`,children:Ih(Ui(s,a),`W`)}),J(`div`,{class:`state ${r.damaged?`burnt`:o?`warn`:`ok`}`,children:r.damaged?`Burnt out (${i.fail===`open`?`open circuit`:`short circuit`})`:o?`Over its rating`:`Healthy`}),r.damaged&&J(`button`,{class:`replace`,onClick:()=>q({op:`replace`,id:r.id}),children:`Replace`}),J(`div`,{class:`actions`,children:[i.params.length>0&&J(`button`,{onClick:()=>{let e=t.current?.querySelector(`input.field`);e?.focus(),e?.select()},children:`Change value`}),J(`button`,{onClick:()=>q({op:`rotate`,id:r.id}),children:[`Rotate `,J(`kbd`,{children:`R`})]}),J(`button`,{onClick:()=>q({op:`delete`,id:r.id}),children:[`Delete `,J(`kbd`,{children:`⌫`})]})]}),J(`details`,{class:`more`,children:[J(`summary`,{children:`More`}),c.map(e=>{let[t,n]=Wh[e.quantity];return J(Kh,{label:t,children:Ih(Ui(e,a),n)},e.quantity)}),i.source.startsWith(`provisional`)&&J(`span`,{class:`badge-provisional`,children:`Provisional model`}),J(`p`,{class:`source`,children:i.source}),i.custom&&J($S,{def:i})]})]})}function tC({id:e}){let t=U.value.wires.find(t=>t.id===e);return t?J(x,{children:[J(`h3`,{children:[`Wire `,J(`span`,{class:`pid`,children:t.id})]}),J(Kh,{label:`Colour`,children:[J(`span`,{class:`wire-swatch`,style:{background:ih[t.color]??t.color}}),` `,t.color]}),J(Kh,{label:`From`,children:J(`code`,{children:t.a})}),J(Kh,{label:`To`,children:J(`code`,{children:t.b})}),J(`div`,{class:`actions`,children:J(`button`,{onClick:()=>q({op:`delete`,id:t.id}),children:[`Delete `,J(`kbd`,{children:`⌫`})]})})]}):null}function nC({id:e}){let t=U.value,n=t.boards.find(t=>t.id===e);if(!n)return null;let r=n.geometry,i=t.parts.filter(e=>Object.values(e.pins).some(e=>e.startsWith(`${n.id}/`))).length;return J(x,{children:[J(`h3`,{children:[`Board `,J(`span`,{class:`pid`,children:n.id})]}),J(Kh,{label:`Kind`,children:r.preset===`pbb509`?`PBB-509`:r.preset}),J(Kh,{label:`Parts on it`,children:i}),J(`div`,{class:`actions`,children:[J(`button`,{onClick:()=>q({op:`rotateBoard`,id:n.id}),children:[`Turn sideways `,J(`kbd`,{children:`R`})]}),J(`button`,{onClick:()=>q({op:`deleteBoard`,id:n.id}),children:[`Delete `,J(`kbd`,{children:`⌫`})]})]})]})}function rC(e,t,n){let r=Math.min(120,t.w),i=Math.min(Math.max(t.left+e.dx,r-t.w),n.w-r),a=Math.min(Math.max(t.top+e.dy,0),n.h-30);return{dx:i-t.left,dy:a-t.top}}var iC=new Map;function aC(e){return iC.get(e)??{dx:0,dy:0}}function oC(e,t){iC.set(e,t)}function sC(e,t){let n=e?.offsetParent;if(!e||!(n instanceof HTMLElement))return null;let r=e.getBoundingClientRect(),i=n.getBoundingClientRect();return{base:{left:r.left-i.left-t.dx,top:r.top-i.top-t.dy,w:r.width,h:r.height},stage:{w:i.width,h:i.height}}}function cC(e,t){let n=z(null),[r,i]=L(()=>aC(e)),a=z(r),o=z(null),[s,c]=L(!1),l=e=>{a.current=e,i(e)};return R(()=>{l(aC(e))},[e]),Ra(()=>{let t=sC(n.current,a.current);if(!t)return;let r=rC(a.current,t.base,t.stage);(r.dx!==a.current.dx||r.dy!==a.current.dy)&&(l(r),oC(e,r))},[e,t.w,t.h]),{off:r,card:n,head:{onPointerDown:e=>{if(e.button!==0||e.target.closest(`button`))return;let t=sC(n.current,a.current);t&&(o.current={x:e.clientX,y:e.clientY,from:a.current,...t},e.currentTarget.setPointerCapture(e.pointerId),c(!0),e.preventDefault())},onPointerMove:e=>{let t=o.current;t&&l(rC({dx:t.from.dx+e.clientX-t.x,dy:t.from.dy+e.clientY-t.y},t.base,t.stage))},onPointerUp:()=>{o.current&&(o.current=null,c(!1),oC(e,a.current))},onPointerCancel:()=>{o.current&&(o.current=null,c(!1),oC(e,a.current))}},dragging:s}}var lC=[`#2a78d6`,`#eb6834`,`#1baf7a`,`#8e5bc4`,`#c8405a`,`#7a8590`],uC=`#222`,dC=50;function fC(e){let t=Math.max(-1,Math.min(1,e)),[n,r]=t<0?[[240,239,236],[42,120,214]]:[[240,239,236],[227,73,72]],i=Math.abs(t);return`rgb(${n.map((e,t)=>Math.round(e+(r[t]-e)*i)).join(` `)})`}function pC(e){let t=Array.from(e,Math.abs).sort((e,t)=>e-t),n=.995*(t.length-1),r=Math.floor(n);return t[r]+(t[Math.min(r+1,t.length-1)]-t[r])*(n-r)||1}var mC=new WeakMap;function hC(e){let t=mC.get(e);return t||(t=Array.from({length:e.n},(t,n)=>[0,1,2].map(t=>{let r=e.tris[3*n+t];return`${e.nodes[2*r].toFixed(2)},${(-e.nodes[2*r+1]).toFixed(2)}`}).join(` `)),mC.set(e,t)),t}function gC({m:e,view:t}){let n=t.kind===`image`?t.img:null,r=n?pC(n):1;return J(`svg`,{class:`eit-disc`,viewBox:`-60 -60 120 120`,role:`img`,"aria-label":`Difference image`,children:[e&&n?hC(e).map((e,t)=>J(`polygon`,{points:e,fill:fC(n[t]/r),stroke:fC(n[t]/r),"stroke-width":.15},t)):J(`circle`,{r:dC,fill:`#f0efec`}),J(`circle`,{r:dC,fill:`none`,stroke:`#555`,"stroke-width":.6}),Object.entries(e_).map(([e,t])=>{let n=t_(t);return J(`g`,{children:[J(`circle`,{cx:n.x,cy:-n.y,r:10,fill:`none`,stroke:`#666`,"stroke-width":.35,"stroke-dasharray":`1.6 1.2`}),J(`text`,{x:n.x,y:-n.y,class:`eit-well`,children:e})]},e)}),Array.from({length:8},(e,t)=>{let n=Math.PI/2-t*Math.PI/4;return J(`g`,{children:[J(`rect`,{x:dC*Math.cos(n)-1.6,y:-50*Math.sin(n)-1.6,width:3.2,height:3.2,fill:`#b08d2a`}),J(`text`,{x:56*Math.cos(n),y:-56*Math.sin(n),class:`eit-el`,children:`E${t+1}`})]},t)}),t.kind===`image`&&J(`g`,{stroke:`#111`,"stroke-width":.9,children:[J(`line`,{x1:t.x-4,y1:-t.y,x2:t.x+4,y2:-t.y}),J(`line`,{x1:t.x,y1:-t.y-4,x2:t.x,y2:-t.y+4})]})]})}function _C({w:e,h:t,title:n,xlabel:r,ylabel:i,x:a,y:o,yticks:s,children:c}){let l=t=>44+(t-a[0])/(a[1]-a[0]||1)*(e-44-8),u=e=>t-26-(e-o[0])/(o[1]-o[0]||1)*(t-18-26);return J(`svg`,{class:`eit-plot`,width:e,height:t,children:[J(`text`,{x:e/2,y:12,class:`eit-plot-title`,children:n}),J(`rect`,{x:44,y:18,width:e-44-8,height:t-18-26,fill:`#fff`,stroke:`#c5c8cc`}),s.map(e=>J(`g`,{children:[J(`line`,{x1:41,x2:44,y1:u(e),y2:u(e),stroke:`#888`}),J(`text`,{x:39,y:u(e),class:`eit-tick`,"text-anchor":`end`,children:String(e)})]},e)),J(`text`,{x:(44+e-8)/2,y:t-4,class:`eit-axis`,children:r}),J(`text`,{x:10,y:(18+t-26)/2,class:`eit-axis`,transform:`rotate(-90 10 ${(18+t-26)/2})`,children:i}),c(l,u)]})}function vC(e,t,n=4){let r=(t-e)/n,i=10**Math.floor(Math.log10(r)),a=[1,2,5,10].map(e=>e*i).find(e=>e>=r)??10*i,o=[];for(let n=Math.ceil(e/a)*a;n<=t+1e-9*a;n+=a)o.push(+n.toPrecision(12));return o}function yC(e){switch(e.kind){case`loading`:return{text:`Getting the image model ready …`,muted:!0};case`no-baseline`:return{text:`The image appears once a baseline set is chosen.`,muted:!0};case`baseline-only`:return{text:`Change the tank, give it a new label, and scan.`,muted:!0};case`image`:return{text:`Object found at x = ${e.x.toFixed(1)} mm, y = ${e.y.toFixed(1)} mm (${e.sign>0?`more`:`less`} conductive than the background) · nearest well ${e.well}, ${e.mm.toFixed(1)} mm away · largest change ${(100*e.largest).toFixed(1)} %`,muted:!1}}}function bC({stage:e}){let t=cC(`eit-scan`,e),n=Z.value;if(!n.open)return null;let r=U.value,i=X.value,a=u_.value,o=n.arduino?r.instruments.find(e=>e.id===n.arduino&&e.kind===`arduino`):void 0,s=b_(),c=f_(n,r),l=s&&n.scanning?i.rows:null,u=l?n.scanning:c,d=y_(n,a,u,i.gain,l),f=p_(n),p=e=>lC[Math.max(0,f.indexOf(e))%lC.length],m=yC(d),h=d.kind===`image`?pC(d.img):1,g=f.map(e=>{let t=r_(m_(n,e).map(e=>v_(e.rows,i.gain))),r=t.reduce((e,t)=>e+t,0)/t.length;return{l:e,ys:t.map(e=>e/r),ref:r}}),_=l?l.flatMap((e,t)=>e?[{k:t,z:Vg(e,i.gain)}]:[]):[],v=g.find(e=>e.l===u)?.ref??(_.length?_.reduce((e,t)=>e+t.z,0)/_.length:1),y=Math.max(1.2,...g.flatMap(e=>e.ys),..._.map(e=>e.z/v)),b=n.frames.map(e=>({l:e.label,z:v_(e.rows,i.gain).reduce((e,t)=>e+t,0)/e.rows.length})),S=b.map(e=>e.z),C=S.length?Math.min(...S):0,w=S.length?Math.max(...S):1,T=Math.max((w-C)*.15,w*.02,1e-6);return J(`div`,{ref:t.card,class:`eit-scan`,style:{translate:`${t.off.dx}px ${t.off.dy}px`},onPointerDown:e=>e.stopPropagation(),onWheel:e=>e.stopPropagation(),children:[J(`div`,{class:`expanded-head${t.dragging?` dragging`:``}`,title:`Drag to move`,...t.head,children:[J(`b`,{children:`EIT scan · ${n.arduino?rv(n.arduino):``}`}),J(`button`,{class:`expanded-close`,title:`Close (the sets are kept)`,"aria-label":`Close`,onClick:C_,children:`×`})]}),o?J(x,{children:[J(`div`,{class:`eit-row`,children:[J(`label`,{class:`eit-label`,children:[`Label`,J(`input`,{type:`text`,value:n.label??``,placeholder:f_({...n,label:null},r),disabled:s,spellcheck:!1,title:`The set the next frame goes into; empty follows the tank's gel`,onInput:e=>O_(e.target.value)})]}),J(`button`,{onClick:T_,disabled:s||!o.on,title:o.on?`Take one frame (40 readings) into this label`:`Switch the Arduino on (USB) first`,children:`Scan once`}),J(`button`,{class:n.repeat&&s?`on`:``,onClick:E_,disabled:!o.on,title:`Frame after frame into this label until Stop`,children:`Repeat`}),J(`button`,{onClick:D_,disabled:!s,title:`Stop the frame coming in (it is not kept)`,children:`Stop`}),J(`span`,{class:`eit-sep`}),J(`button`,{onClick:()=>{Z.value=__(Z.value,c)},disabled:!m_(n,c).length||n.baseline===c,title:`Use the '${c}' set as the baseline`,children:`Use as baseline`}),J(`button`,{onClick:()=>{Z.value=g_(Z.value,c)},disabled:!m_(n,c).length||s,title:`Forget the '${c}' frames`,children:`Forget set`})]}),J(`div`,{class:`eit-sets`,children:[f.length===0&&J(`span`,{class:`muted`,children:`No frames yet. Scan the uniform tank first, then use it as the baseline.`}),f.map(e=>J(`button`,{class:`eit-chip${e===u?` on`:``}`,onClick:()=>O_(e===d_(r)?``:e),disabled:s,title:`Show '${e}' (the next frame goes into it too)`,children:[J(`i`,{style:{background:p(e)}}),`${e} · ${m_(n,e).length}${e===n.baseline?` · baseline`:``}`]},e)),s&&J(`span`,{class:`eit-coming`,children:`reading ${_.length+1} of ${mg.length} into '${n.scanning}'…`}),s&&i.slow&&J(`span`,{class:`eit-coming muted`,children:`the simulator runs slowly for its first half-minute or so after a circuit loads, so this reading can take a while`})]}),J(`div`,{class:`eit-body`,children:[J(`div`,{class:`eit-left`,children:[J(`div`,{class:`eit-plot-title eit-img-title`,children:d.kind===`image`?d.title:d.kind===`baseline-only`?`Baseline: '${d.baseline}'`:`Image`}),J(gC,{m:a,view:d}),J(`div`,{class:`eit-bar`,title:`colour scale ±${h.toPrecision(2)} (arbitrary units)`,children:[J(`span`,{children:`less conductive`}),J(`i`,{}),J(`span`,{children:`more conductive`})]})]}),J(`div`,{class:`eit-right`,children:[J(_C,{w:360,h:168,title:`Readings / mean, per set`,xlabel:`Reading (5 per drive pair)`,ylabel:`Reading / mean`,x:[.5,40.5],y:[0,1.3*y],yticks:vC(0,1.3*y),children:(e,t)=>J(x,{children:[[5,10,15,20,25,30,35].map(n=>J(`line`,{x1:e(n+.5),x2:e(n+.5),y1:t(0),y2:t(1.3*y),stroke:`#ddd`,"stroke-dasharray":`3 3`},n)),g.map(n=>J(`g`,{children:[J(`polyline`,{points:n.ys.map((n,r)=>`${e(r+1)},${t(n)}`).join(` `),fill:`none`,stroke:p(n.l),"stroke-width":1.2}),n.ys.map((r,i)=>J(`circle`,{cx:e(i+1),cy:t(r),r:1.8,fill:p(n.l)},i))]},n.l)),_.map(n=>J(`circle`,{cx:e(n.k+1),cy:t(n.z/v),r:2.4,fill:`none`,stroke:uC},n.k))]})}),J(_C,{w:360,h:150,title:`Every frame: drift shows up here`,xlabel:`Frame (in the order taken)`,ylabel:`Mean |V/I| (Ω)`,x:[.5,Math.max(1,b.length)+.5],y:[C-T,w+T],yticks:S.length?vC(C-T,w+T,3):[],children:(e,t)=>b.map((n,r)=>J(`circle`,{cx:e(r+1),cy:t(n.z),r:3,fill:p(n.l),children:J(`title`,{children:`${n.l}: ${n.z.toFixed(3)} Ω`})},r))})]})]}),J(`p`,{class:`eit-msg${m.muted?` muted`:``}`,children:m.text}),i.message&&i.forScan&&!s&&J(`p`,{class:`eit-msg warn`,children:`The last frame stopped (${i.message}) and was not kept.`})]}):J(`p`,{class:`eit-msg muted`,children:`This bench has no Arduino to scan with.`})]})}var xC=3,SC=36,CC=40;function wC(e,t){return Math.max(1,Math.min(xC,.7*e.w/t.w,(e.h-200-CC-SC)/t.h))}var TC={supply:`DC power supply`,dmm:`Multimeter`,fgen:`Function generator`,scope:`Oscilloscope`,arduino:`Arduino (mux address lines)`,tank:`Phantom tank`},EC=new Map;function DC({stage:e}){let t=Up.value,n=cC(t??``,e),r=U.value,i=t?r.instruments.find(e=>e.id===t):void 0;if(!i||i.kind===`pbb509`)return null;let a=I_[i.kind].w,o=wC(e,{w:a,h:184}),s={id:i.id,kind:i.kind,x:0,y:0,w:a,h:184,scale:1},c=Mp.value;return J(`div`,{ref:n.card,class:`expanded`,style:{bottom:`212px`,translate:`${n.off.dx}px ${n.off.dy}px`},onPointerDown:e=>e.stopPropagation(),onWheel:e=>e.stopPropagation(),children:[J(`div`,{class:`expanded-head${n.dragging?` dragging`:``}`,title:`Drag to move`,...n.head,children:[J(`b`,{children:`${TC[i.kind]} · ${rv(i.id)}`}),J(`button`,{class:`expanded-close`,title:`Close (Esc)`,"aria-label":`Close`,onClick:()=>{Up.value=null},children:`×`})]}),J(`svg`,{class:`expanded-svg`,width:a*o,height:184*o,viewBox:`0 0 ${a} 184`,children:[J(`defs`,{children:[J(wh,{}),J(Z_,{})]}),i.kind===`supply`&&J(Cy,{face:s,inst:i,live:c,plugs:EC,full:!0,onEdit:(e,t)=>fm(e,`supply`,t)}),i.kind===`dmm`&&J(Cv,{face:s,inst:i,reading:c?.readings[i.id],wiring:!1,plugs:EC,full:!0,run:q}),i.kind===`fgen`&&J(Fv,{face:s,inst:i,plugs:EC,full:!0,onEdit:(e,t)=>fm(e,`fgen`,t)}),i.kind===`scope`&&J(gy,{face:s,inst:i,trace:c?.trace??null,ideal:r.ideal,full:!0,run:q,onEdit:(e,t)=>fm(e,`scope`,t)}),i.kind===`arduino`&&J(dv,{face:s,inst:i,plugs:EC,full:!0,onEdit:(e,t)=>fm(e,`arduino`,t)}),i.kind===`tank`&&J(Py,{face:s,inst:i,plugs:EC,full:!0,onEdit:(e,t)=>fm(e,`tank`,t)})]})]})}function OC(e,t,n){if(!n||n.kind===`board`)return null;let r=[];if(n.kind===`part`)r.push(...Object.values(e.parts.find(e=>e.id===n.id)?.pins??{}));else if(n.kind===`wire`){let t=e.wires.find(e=>e.id===n.id);t&&r.push(t.a,t.b)}else r.push(n.id);let i=new Set;for(let e of new Set(r.map(e=>t.netOf(e))))for(let n of t.members(e))i.add(n);return{parts:new Set(e.parts.filter(e=>e.id===n.id||Object.values(e.pins).some(e=>i.has(e))).map(e=>e.id)),wires:new Set(e.wires.filter(e=>e.id===n.id||i.has(e.a)||i.has(e.b)).map(e=>e.id)),terminals:i}}var kC={R:`Ω`,C:`F`,L:`H`,EMF:`V`},AC=`Rt`;function jC(e,t){let n=n=>t[n]??e.params.find(e=>e.name===n)?.nominal;for(let[e,t]of Object.entries(kC)){let r=n(e);if(r!==void 0)return Ih(r,t)}let r=n(AC);if(r!==void 0)return`${Ih(r,`Ω`)} pot`;let i=e.name.replace(/\s*\(.*\)\s*$/,``);return e.category===`LED`?`${i.replace(/^LED\s+/,``)} LED`:i}var MC=`virtual-lab:labels`,NC=H((()=>{try{return localStorage.getItem(MC)===`1`}catch{return!1}})());NC.subscribe(e=>{try{localStorage.setItem(MC,e?`1`:`0`)}catch{}});var PC=H(!1),FC=`A breadboard bench with a power supply, two multimeters, a function generator and a scope, simulated live by ngspice.`,IC=`Click an instrument's name to open it full size.`,LC=e=>!PC.value&&e.parts.length===0&&e.wires.length===0;function RC({bench:e}){if(!LC(e))return null;let t=e.boards.length>0;return J(`div`,{class:`welcome-wrap`,children:J(`div`,{class:`welcome`,role:`note`,children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:()=>{PC.value=!0},children:`×`}),J(`p`,{class:`welcome-what`,children:FC}),J(`ol`,{children:[J(`li`,{children:t?`Drag a part from the drawer on the left onto the board.`:`Add a board (top left), then drag a part from the drawer onto it.`}),J(`li`,{children:[`Press `,J(`kbd`,{children:`W`}),` for a wire, then click two holes.`]}),J(`li`,{children:`Drag the red and black DMM leads onto holes to measure.`}),J(`li`,{children:IC})]}),J(`div`,{class:`welcome-foot`,children:[J(`button`,{class:`tb primary`,disabled:W.value!==`connected`,onClick:()=>{Wp.value=!0},children:`Open an example`}),J(`button`,{class:`linkish`,onClick:()=>{Kp.value=!0},children:[`Help and shortcuts `,J(`kbd`,{children:`?`})]})]})]})})}var zC=[{preset:`half400`,label:`Half breadboard (400 holes)`},{preset:`full830`,label:`Full breadboard (830 holes)`},{preset:`pbb509`,label:`PBB-509 trainer`}],BC=1.0015,VC=1.25,HC=.3,UC={top:70,right:36,bottom:220,left:36},WC={minX:0,minY:0,maxX:66,maxY:40},GC=3,KC=1.1,qC=.6,JC=1.7,YC=6;function XC(e,t){let n=Qm(t),r=ZC(e);if(!r)return{x:-n.minX,y:-n.minY};let i=e.boards.reduce((e,t)=>Nl(t).maxX>Nl(e).maxX?t:e);return{x:r.maxX+YC-n.minX,y:i.y}}function ZC(e){let t=null;for(let n of e.boards){let e=Qm(n.geometry);for(let r of[{x:e.minX,y:e.minY},{x:e.maxX,y:e.maxY}]){let e=bl(n,r);t=t?{minX:Math.min(t.minX,e.x),minY:Math.min(t.minY,e.y),maxX:Math.max(t.maxX,e.x),maxY:Math.max(t.maxY,e.y)}:{minX:e.x,minY:e.y,maxX:e.x,maxY:e.y}}}return t}var QC=300;function $C(e,t){return new Map([...e].map(([e,n])=>[e,_l(n,t)]))}function ew({children:e}){let t=U.value,n=Mp.value,r=Fp.value,i=Pp.value,a=G.value,o=Lp.value,s=W.value===`connected`,c=z(null),[l,u]=L({x:80,y:80,k:12}),[d,f]=L(null),[p,m]=L(null),[h,g]=L(!1),_=z(!1),[v,y]=L(!1),[b,S]=L(null),C=z(null),w=z(null),T=z(null),E=z(!1),D=z(null),[ee,te]=L(null),ne=z(null),[O,re]=L(null),ie=z(null),[k,ae]=L(null),[A,oe]=L({w:800,h:600}),se=z(null),[ce,le]=L(null),[ue,de]=L(!1),[fe,pe]=L(!1),[me,he]=L(null),ge=B(()=>ce?{...t,boards:t.boards.map(e=>e.id===ce.id?{...e,x:ce.x,y:ce.y}:e)}:t,[t,ce]),_e=B(()=>{let e=ce&&ge.boards.find(e=>e.id===ce.id);return e?Fl(ge.boards,e)!==null:!1},[ge,ce]),ve=(e=>e.boards.map(e=>{let t=e.geometry;return`${e.id}:${t.preset}:${t.rows}:${t.railsPerSide}:${t.splitRails}:${e.x},${e.y},${e.rotation}`}).join(`|`))(ge),ye=t.instruments.map(e=>`${e.id}:${e.kind}`).join(`|`),be=B(()=>ge.boards.flatMap(e=>Mo(e.id,e.geometry).map(t=>({...t,...bl(e,t)}))),[ve]),xe=B(()=>ch(ge),[ve]),Se=B(()=>V_(t,A),[ye,A.w,A.h]),Ce=B(()=>U_(t,Se),[Se]),we=B(()=>$C(Ce,l),[Ce,l]),Te=B(()=>new Set(we.keys()),[we]),j=B(()=>new Map([...xe,...we]),[xe,we]),Ee=B(()=>[...j].filter(([e])=>e.includes(`/post:`)||we.has(e)),[j,we]),De=B(()=>fs(t,vc(t)),[t]),Oe=B(()=>OC(t,De,i),[t,De,i]),ke=d?De.netOf(d):null,Ae=B(()=>new Set(ke?De.members(ke):[]),[De,ke]),je=B(()=>new Map(t.parts.flatMap(e=>Object.entries(e.pins).map(([t,n])=>[n,`${e.id}#${t}`]))),[t.parts]),Me=e=>t.boards.find(t=>e.startsWith(`${t.id}/`));R(()=>{});let Ne=()=>{let e=c.current?.getBoundingClientRect();return{w:e?.width??800,h:e?.height??600}},Pe=()=>{let e=Ne();oe(t=>t.w===e.w&&t.h===e.h?t:e)},Fe=LC(t),Ie=()=>{let e=Fe?{...UC,right:UC.right+388}:UC;u(xl(ZC(t)??WC,Ne(),e))},Le=()=>{ze.current=!1,Ie()},Re=e=>{ze.current=!0,u(t=>yl(t,{x:A.w/2,y:Math.max(0,A.h-200)/2},e))},ze=z(!1);R(Ie,[t.boards.length,ye]),R(()=>{Vp.value>0&&Le()},[Vp.value]);let Be=PC.value;R(()=>{Be&&!ze.current&&Ie()},[Be]);let Ve=z(Ie);Ve.current=Ie,R(()=>{let e=c.current;if(!e)return;Pe();let t=new ResizeObserver(()=>{Pe(),ze.current||Ve.current()});return t.observe(e),()=>t.disconnect()},[]),R(()=>{let e=c.current;if(!e)return;let t=t=>{if(t.preventDefault(),t.target instanceof Element&&t.target.closest(`.shelf`))return;let n=e.getBoundingClientRect();ze.current=!0,u(e=>yl(e,{x:t.clientX-n.left,y:t.clientY-n.top},BC**-Sl(t,n.height)))};return e.addEventListener(`wheel`,t,{passive:!1}),()=>e.removeEventListener(`wheel`,t)},[]),R(()=>{let e=!1,t=e=>{_.current=e,y(e)},n=t=>{let n=t.target;e=n instanceof Element&&n.matches(`:focus-visible`)},r=()=>{e=!1},i=n=>{n.code===`Space`&&(_.current||Yb(n,e))&&(n.preventDefault(),_.current||t(!0))},a=e=>{e.code===`Space`&&_.current&&(e.preventDefault(),t(!1))},o=()=>t(!1);return window.addEventListener(`focusin`,n,!0),window.addEventListener(`pointerdown`,r,!0),window.addEventListener(`keydown`,i),window.addEventListener(`keyup`,a),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`focusin`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i),window.removeEventListener(`keyup`,a),window.removeEventListener(`blur`,o)}},[]),R(()=>{let e=()=>{w.current=null,G.value&&!G.value.sticky&&(G.value=null)};return window.addEventListener(`pointerup`,e),()=>window.removeEventListener(`pointerup`,e)},[]);let He=e=>{let t=c.current.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},Ue=(e,t)=>{let n=null,r=vl(e,be,qC);r&&(n={terminal:je.get(r.id)??r.id,at:r,d:Math.hypot(r.x-e.x,r.y-e.y)});for(let[r,i]of Ee){if(t&&r.startsWith(`${t}/`))continue;let a=Math.hypot(i.x-e.x,i.y-e.y);a<=JC&&(!n||a<n.d)&&(n={terminal:r,at:i,d:a})}return n},We=B(()=>{if(!a||!b)return null;let e=a.grab??{x:0,y:0},n={x:b.x-e.x,y:b.y-e.y},r=vl(n,be,KC),i=a.moveId?t.parts.find(e=>e.id===a.moveId):void 0,o=i?ql(i):{turn:a.rotation,span:void 0};if(!r)return{at:n,rot:o.turn,span:o.span,ok:!1,error:null,cmd:null};let s=i?{op:`move`,id:i.id,pin1:r.id}:{op:`addPart`,partId:a.partId,pin1:r.id,rotation:a.rotation},c=mu(t,s,()=>.5),l=Me(r.id);return{at:r,rot:(o.turn+(l?.rotation??0))%360,span:o.span,ok:`bench`in c,error:`error`in c?ud(c.error):null,cmd:s}},[a,b,t,be]),Ge=B(()=>{if(!k)return null;let e=vl(k.at,be,KC);if(!e)return null;let n=mu(t,{op:`bend`,id:k.id,pin:k.pin,to:e.id},()=>.5);if(`error`in n)return{hole:e,ok:!1,error:ud(n.error)};let r=n.bench.parts.find(e=>e.id===k.id),i=r&&N[r.partId],a=r&&i?j.get(r.pins[i.pins[0]]):void 0;if(!r||!i||!a)return null;let o=ql(r),s=Me(r.pins[i.pins[0]]);return{hole:e,ok:!0,error:null,part:r,at:a,rot:(o.turn+(s?.rotation??0))%360,span:o.span}},[k,t,be,j]),Ke=e=>!(e instanceof Element)||e.closest(`.hole, .hole-lit, .hole-halo, .post`)?null:e.closest(`[data-board]`)?.getAttribute(`data-board`)??null,qe=e=>e instanceof Element?e.closest(`.ctl, .pn-ctl, .pn-type`)?`control`:e.closest(`.lead-grip`)?`lead`:e.closest(`[data-part]`)?`part`:e.closest(`.wire-hit`)?`wire`:e.closest(`.lead-tip`)?`lead`:e.closest(`.shelf`)?`shelf`:Ke(e)?`board`:`bench`:`bench`,Je=(e,t)=>Ub({button:e.button,space:_.current,target:t,tool:Fp.value,carrying:G.value!==null}),Ye=(e,t)=>{let n=He(e);C.current={sx:n.x,sy:n.y,vx:l.x,vy:l.y,moved:!1,only:t},c.current.setPointerCapture(e.pointerId)},Xe=e=>{let t=Je(e,qe(e.target));T.current=t,t===`pan`&&(e.stopPropagation(),e.preventDefault(),Ye(e,!0))},Ze=e=>{let n=Je(e,qe(e.target)),r=n===`board`?Ke(e.target):null,i=r?t.boards.find(e=>e.id===r):void 0;if(i){let t=He(e);Pp.value={kind:`board`,id:i.id},se.current={id:i.id,sx:t.x,sy:t.y,bx:i.x,by:i.y,moved:!1},c.current.setPointerCapture(e.pointerId)}else(n===`bench`||n===`pan`)&&Ye(e,n===`pan`)},Qe=(e,n)=>Ll(t.boards,e.id,{x:e.bx+(n.x-e.sx)/l.k,y:e.by+(n.y-e.sy)/l.k}),$e=e=>t=>{if(Je(t,`part`)!==`part`)return;t.stopPropagation();let n=He(t);Pp.value={kind:`part`,id:e.id},E.current=!0,w.current={part:e,sx:n.x,sy:n.y},c.current.setPointerCapture(t.pointerId)},et=(e,t,n)=>{if(Je(n,`lead`)!==`lead`)return;n.stopPropagation();let r=He(n);D.current={dmm:e,color:t,sx:r.x,sy:r.y,moved:!1},c.current.setPointerCapture(n.pointerId)},tt=e=>(t,n)=>{if(Je(n,`lead`)!==`lead`)return;n.stopPropagation();let r=He(n);E.current=!0,ie.current={id:e.id,pin:t,sx:r.x,sy:r.y,moved:!1},c.current.setPointerCapture(n.pointerId)},nt=(e,t,n,r)=>{if(Je(r,`lead`)!==`lead`)return;r.stopPropagation();let i=He(r);ne.current={id:e,ch:t,end:n,sx:i.x,sy:i.y,moved:!1},c.current.setPointerCapture(r.pointerId)},rt=e=>{let n=He(e),r=se.current;if(r){if(!r.moved&&Math.hypot(n.x-r.sx,n.y-r.sy)<GC)return;r.moved=!0,f(null),le({id:r.id,...Qe(r,n)});return}let i=D.current;if(i){if(!i.moved&&Math.hypot(n.x-i.sx,n.y-i.sy)<GC)return;i.moved=!0,f(null),te({dmm:i.dmm,lead:i.color,at:_l(n,l)});return}let a=ne.current;if(a){if(!a.moved&&Math.hypot(n.x-a.sx,n.y-a.sy)<GC)return;a.moved=!0,f(null),re({id:a.id,ch:a.ch,end:a.end,at:_l(n,l)});return}let o=ie.current;if(o){if(!o.moved&&Math.hypot(n.x-o.sx,n.y-o.sy)<GC)return;o.moved=!0,f(null),ae({id:o.id,pin:o.pin,at:_l(n,l)});return}let s=w.current;if(s&&!G.value){if(Math.hypot(n.x-s.sx,n.y-s.sy)<GC)return;let e=lh(t,j,`${s.part.id}#${N[s.part.partId].pins[0]}`),r=_l(n,l);G.value={partId:s.part.partId,rotation:s.part.rotation,sticky:!1,moveId:s.part.id,grab:e?{x:r.x-e.x,y:r.y-e.y}:{x:0,y:0}},f(null)}let c=C.current;if(c){if(!c.moved&&Math.hypot(n.x-c.sx,n.y-c.sy)<GC)return;c.moved||(c.moved=!0,ze.current=!0,g(!0),f(null)),u(e=>({...e,x:c.vx+n.x-c.sx,y:c.vy+n.y-c.sy}));return}let d=_l(n,l);(G.value||Lp.value)&&S(d);let p=G.value||n.y>=A.h-200?null:vl(d,be);f(e=>e===(p?.id??null)?e:p?.id??null)},it=e=>{let n=T.current;T.current=null;let r=C.current;if(C.current=null,g(!1),w.current=null,c.current?.hasPointerCapture(e.pointerId)&&c.current.releasePointerCapture(e.pointerId),r?.only)return;let i=se.current;if(i){se.current=null,le(null);let t=Qe(i,He(e));if(i.moved&&(t.x!==i.bx||t.y!==i.by))q({op:`moveBoard`,id:i.id,at:t});else if(!i.moved&&Fp.value===`select`){let t=at(_l(He(e),l));t&&(Pp.value={kind:`net`,id:t})}return}let a=D.current;if(a){D.current=null,te(null),a.moved&&q({op:`setLead`,id:a.dmm,lead:a.color,to:Ue(_l(He(e),l),a.dmm)?.terminal??null});return}let o=ne.current;if(o){ne.current=null,re(null),o.moved&&q({op:`setProbe`,id:o.id,ch:o.ch,end:o.end,to:Ue(_l(He(e),l))?.terminal??null});return}let s=ie.current;if(s){ie.current=null,ae(null);let n=s.moved?vl(_l(He(e),l),be,KC):null,r=t.parts.find(e=>e.id===s.id)?.pins[s.pin];n&&n.id!==r&&q({op:`bend`,id:s.id,pin:s.pin,to:n.id});return}let u=Wb(n);if(u===`nothing`)return;let d=G.value;if(d){if(E.current=!1,r?.moved)return;if(We?.ok&&We.cmd){if(q(We.cmd)===null){if(We.cmd.op===`addPart`){let e=U.value.parts[U.value.parts.length-1];e&&(Pp.value={kind:`part`,id:e.id})}G.value=null;return}}else We?.error&&K(`error`,We.error);d.sticky||(G.value=null);return}if(r?.moved){E.current=!1;return}let f=_l(He(e),l);if(Fp.value===`wire`){let e=Ue(f);if(!e||u===`jack`&&!we.has(e.terminal))return;if(Lp.value===null){Lp.value=e.terminal,he(R_(U.value,e.terminal,Ip.value)),S(f);return}if(e.terminal===Lp.value){Lp.value=null;return}q({op:`wire`,a:Lp.value,b:e.terminal,color:me??Ip.value})===null&&(Lp.value=null);return}if(E.current){E.current=!1;return}let p=at(f);Pp.value=p?{kind:`net`,id:p}:null},at=e=>{let t=vl(e,be,HC);return t&&!je.has(t.id)?t.id:null},ot=e=>{q({op:`addBoard`,preset:e,at:XC(t,Eo(e))})},st=e=>q({op:`addBoard`,preset:`custom`,geometry:e,at:XC(t,e)}),ct=d?j.get(d):void 0,lt=ct?be.filter(e=>Ae.has(e.id)).length:0,ut=ct?gl(ct,l):null,dt=r===`wire`&&b?Ue(b):null,ft=o?lh(t,j,o):void 0,pt=a?.moveId??null,mt=Ge?.ok?k?.id??null:null,ht=pt&&We?pt:mt??``,gt=B(()=>J(`g`,{class:`shadows`,filter:`url(#b-sh)`,children:t.parts.map(e=>{let n=N[e.partId],r=n&&lh(t,j,`${e.id}#${n.pins[0]}`);if(!n||!r||e.id===ht)return null;let i=Me(e.pins[n.pins[0]]),a=ql(e);return J(Bb,{def:n,at:r,rot:(a.turn+(i?.rotation??0))%360,span:a.span},e.id)})}),[t.parts.map(e=>`${e.id}:${e.partId}:${e.pins[N[e.partId]?.pins[0]??``]??``}:${e.rotation}:${e.span??``}:${e.lead??``}`).join(`|`)+`#${ge.boards.map(e=>`${e.id}:${e.x}:${e.y}:${e.rotation}`).join(`|`)}#${ht}`]),_t=a?N[a.partId]:void 0,vt=a?.moveId?t.parts.find(e=>e.id===a.moveId):void 0,yt=a&&_t?vt?.params??lu(_t):{},bt=We&&b?gl(We.at,l):null,xt=Ge&&!Ge.ok?gl(Ge.hole,l):null,St=ee?Ue(ee.at,ee.dmm):null,Ct=t.instruments.filter(e=>e.kind===`dmm`),wt=r===`wire`,Tt=Hp.value,Et={meters:Ct,points:j,rests:new Map(Ct.flatMap(e=>[`red`,`black`].flatMap(t=>{let n=Ce.get(`${e.id}/${t===`red`?e.redJack:`COM`}`);return n?[[`${e.id}/${t}`,_l(K_(n,`lead`),l)]]:[]}))),hot:Tt,tipOf:e=>lh(t,j,e),dragging:ee&&St?{...ee,at:St.at}:ee,onGrab:et},Dt=O?Ue(O.at):null,Ot={scopes:t.instruments.filter(e=>e.kind===`scope`),inputs:new Map([...Se.values()].filter(e=>e.kind===`scope`).map(e=>[e.id,W_(e).map(e=>_l(e,l))])),rest:(e,t)=>_l(K_(gl(e,l),t),l),hot:Tt,tipOf:e=>lh(t,j,e),dragging:O&&Dt?{...O,at:Dt.at}:O,onGrab:nt},kt=new Map(t.wires.flatMap(e=>[e.a,e.b].filter(e=>we.has(e)).map(t=>[t,ih[e.color]??e.color]))),At=`translate(${l.x} ${l.y}) scale(${l.k})`,jt=e=>(N[e.partId]?.pins??[]).flatMap(n=>{let r=lh(t,j,`${e.id}#${n}`);return r?[gl(r,l)]:[]}),Mt=e=>e&&e.x+e.w>0&&e.x<A.w&&e.y+e.h>0&&e.y<A.h-200?e:null,Nt=null;if(i?.kind===`part`){let e=t.parts.find(e=>e.id===i.id);Nt=e?tw(jt(e),l.k*.8):null}else if(i?.kind===`wire`){let e=t.wires.find(e=>e.id===i.id);Nt=e?tw([e.a,e.b].flatMap(e=>{let n=lh(t,j,e);return n?[gl(n,l)]:[]}),6):null}else if(i?.kind===`board`)Nt=tw(be.filter(e=>e.id.startsWith(`${i.id}/`)).map(e=>gl(e,l)),l.k);else if(i?.kind===`net`){let e=j.get(i.id);Nt=e?tw([gl(e,l)],8):null}Nt=Mt(Nt);let Pt=i?.kind===`net`&&Oe?be.filter(e=>Oe.terminals.has(e.id)).length:0,Ft=e=>{let t=jt(e);if(t.length===0||!N[e.partId])return null;let n=t.reduce((e,t)=>e+t.x,0)/t.length,r=Math.min(...t.map(e=>e.y));return{id:e.id,x:n,y:r,label:jC(N[e.partId],e.params)}},It=p?t.parts.find(e=>e.id===p):void 0,Lt=It&&(i?.kind!==`part`||i.id!==It.id)?Ft(It):null,Rt=NC.value?t.parts.flatMap(e=>{let t=Ft(e);return t&&t.y<A.h-200?[{...t,y:t.y-Math.max(10,l.k*.9)}]:[]}):[];return J(`div`,{class:`bench${r===`wire`?` tool-wire`:``}${a?` carrying`:``}`,children:[J(`svg`,{ref:c,class:`bench-svg${h?` panning`:``}${v?` space`:``}${k?` bending`:``}`,"data-detail":Cl(l.k),onPointerDownCapture:Xe,onPointerDown:Ze,onPointerMove:rt,onPointerUp:it,onPointerLeave:()=>{!C.current&&!w.current&&(f(null),S(null))},children:[J(`defs`,{children:[J(`pattern`,{id:`grain`,width:4,height:4,patternUnits:`userSpaceOnUse`,children:[J(`rect`,{width:3,height:4,fill:Hb.bench}),J(`rect`,{x:3,width:1,height:4,fill:Hb.grain})]}),J(`radialGradient`,{id:`bench-light`,cx:`0.4`,cy:`0`,r:`0.75`,children:[J(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.07`}),J(`stop`,{offset:`1`,"stop-color":`#fff`,"stop-opacity":`0`})]}),J(wh,{}),J(Z_,{}),J(`filter`,{id:`shadow`,x:`-10%`,y:`-10%`,width:`120%`,height:`125%`,children:J(`feDropShadow`,{dx:`0`,dy:`0.35`,stdDeviation:`0.55`,"flood-color":`#1b1f27`,"flood-opacity":`0.28`})})]}),J(`rect`,{class:`bench-bg`,width:`100%`,height:`100%`,fill:`url(#grain)`}),J(`rect`,{width:`100%`,height:Math.max(0,A.h-200),fill:`url(#bench-light)`}),J(`g`,{transform:At,children:[ge.boards.map(e=>J(rh,{placement:e,lit:[...new Set([...Ae,...Oe?.terminals??[]])].filter(t=>t.startsWith(`${e.id}/`)),focus:Oe?.terminals??null,litPost:d,onPost:e=>{C.current||f(e)},selected:i?.kind===`board`&&i.id===e.id,blocked:ce?.id===e.id&&_e},e.id)),t.instruments.map(e=>{let t=e.kind===`pbb509`?ge.boards.find(t=>t.id===e.board):void 0;return e.kind===`pbb509`&&t?J(sg,{inst:e,placement:t,live:n,onEdit:(e,t)=>fm(e,`pbb509`,t)},e.id):null}),gt,t.parts.map(e=>{let o=N[e.partId],s=lh(t,j,`${e.id}#${o.pins[0]}`);if(!o||!s||pt===e.id&&We||mt===e.id)return null;let c=Me(e.pins[o.pins[0]]),l=ql(e),u=i?.kind===`part`&&i.id===e.id;return J(`g`,{class:Oe&&!Oe.parts.has(e.id)?`dim`:void 0,onPointerEnter:()=>m(e.id),onPointerLeave:()=>m(t=>t===e.id?null:t),children:J(Vb,{id:e.id,def:o,params:e.params,damaged:e.damaged,at:s,rot:(l.turn+(c?.rotation??0))%360,span:l.span,glow:n?.glow[e.id]??0,segments:Eb(o,e.id,n?.glow),warn:n?.warning.includes(e.id)??!1,selected:u,onBody:$e(e),onControl:(t,n)=>dm(e.id,t,n),onLeadEnd:u&&r===`select`&&!a?tt(e):void 0})},e.id)}),J(_h,{bench:t,points:j,jacks:Te,selected:i?.kind===`wire`?i.id:null,interactive:r===`select`&&!a,hot:Tt,lit:Oe?.wires??null,onSelect:e=>{Pp.value={kind:`wire`,id:e},E.current=!0}}),J(Sh,{layer:`cables`,...Et}),J(pg,{layer:`cables`,...Ot})]}),NC.value&&J(nw,{tags:Rt}),J(Fy,{bench:t,faces:Se,stage:A,live:n,plugs:kt,wiring:wt,run:q,onSupply:(e,t)=>fm(e,`supply`,t),onScope:(e,t)=>fm(e,`scope`,t),onFgen:(e,t)=>fm(e,`fgen`,t),onArduino:(e,t)=>fm(e,`arduino`,t),onTank:(e,t)=>fm(e,`tank`,t)}),J(`g`,{transform:At,children:[J(Sh,{layer:`tips`,...Et}),J(pg,{layer:`tips`,...Ot}),St&&J(`circle`,{class:`wire-target`,cx:St.at.x,cy:St.at.y,r:.7}),Dt&&J(`circle`,{class:`wire-target`,cx:Dt.at.x,cy:Dt.at.y,r:.7}),dt&&J(`circle`,{class:`wire-target`,cx:dt.at.x,cy:dt.at.y,r:.55}),ft&&J(`circle`,{class:`wire-target wire-from`,cx:ft.x,cy:ft.y,r:.62}),J(vh,{draft:ft&&b?{from:ft,to:dt?.at??b,color:me??Ip.value}:null}),We&&_t&&J(Vb,{def:_t,params:yt,damaged:!1,at:We.at,rot:We.rot,span:We.span,ghost:We.ok?`ok`:`bad`}),Ge?.ok&&Ge.part&&Ge.at&&N[Ge.part.partId]&&J(Vb,{def:N[Ge.part.partId],params:Ge.part.params,damaged:!1,at:Ge.at,rot:Ge.rot??0,span:Ge.span,ghost:`ok`}),Ge&&J(`circle`,{class:`wire-target`,cx:Ge.hole.x,cy:Ge.hole.y,r:.7})]})]}),J(RC,{bench:t}),Lt&&!a&&!C.current&&J(`div`,{class:`tip`,style:{left:`${Lt.x+14}px`,top:`${Lt.y+14}px`},children:[J(`b`,{children:Lt.id}),` · `,J(`span`,{children:Lt.label})]}),ct&&ut&&!a&&!Lt&&J(`div`,{class:`tip`,style:{left:`${ut.x+14}px`,top:`${ut.y+14}px`},children:[J(`b`,{children:d}),` `,J(`span`,{children:[lt,` hole`,lt===1?``:`s`,` on this net`]})]}),We&&!We.ok&&We.error&&bt&&J(`div`,{class:`tip tip-bad`,style:bt.x+16+QC>Ne().w?{left:`${bt.x-16}px`,top:`${bt.y+16}px`,transform:`translateX(-100%)`}:{left:`${bt.x+16}px`,top:`${bt.y+16}px`},children:We.error}),xt&&Ge?.error&&J(`div`,{class:`tip tip-bad`,style:xt.x+16+QC>Ne().w?{left:`${xt.x-16}px`,top:`${xt.y+16}px`,transform:`translateX(-100%)`}:{left:`${xt.x+16}px`,top:`${xt.y+16}px`},children:Ge.error}),J(`div`,{class:`bench-top`,children:[J(`div`,{class:`toolbar`,children:[J(`span`,{class:`menu`,children:[J(`button`,{class:fe?`on`:``,disabled:!s,"aria-expanded":fe,"aria-haspopup":`menu`,onClick:()=>pe(!fe),children:`Add board ▾`}),fe&&s&&J(x,{children:[J(`div`,{class:`menu-backdrop`,onPointerDown:()=>pe(!1)}),J(`ul`,{class:`menu-list add-list`,role:`menu`,children:[zC.map(e=>J(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{pe(!1),ot(e.preset)},onKeyDown:t=>{t.key===`Enter`&&(pe(!1),ot(e.preset))},children:J(`b`,{children:e.label})},e.preset)),J(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{pe(!1),de(!0)},onKeyDown:e=>{e.key===`Enter`&&(pe(!1),de(!0))},children:J(`b`,{children:`Custom size…`})})]})]})]}),J(`span`,{class:`toolbar-sep`}),J(`button`,{class:r===`select`?`on`:``,onClick:()=>{Fp.value=`select`,Lp.value=null},children:`Select`}),J(`button`,{class:r===`wire`?`on`:``,onClick:()=>{Fp.value=`wire`,Pp.value=null},children:`Wire`}),r===`wire`&&Object.entries(ih).map(([e,t])=>J(`button`,{class:`swatch${(Lp.value&&me?me:Ip.value)===e?` on`:``}`,title:e,style:{background:t},onClick:()=>{Ip.value=e,Lp.value&&he(e)}},e)),J(`span`,{class:`toolbar-sep`}),J(`button`,{onClick:Le,title:`Fit (F)`,children:`Fit`}),J(`button`,{class:`zoom`,onClick:()=>Re(VC),title:`Zoom in`,"aria-label":`Zoom in`,children:`+`}),J(`button`,{class:`zoom`,onClick:()=>Re(1/VC),title:`Zoom out`,"aria-label":`Zoom out`,children:`−`})]}),ue&&s&&J(Iy,{onAdd:st,onClose:()=>de(!1)}),e]}),J(QS,{anchor:Nt,stage:A,holes:Pt}),J(DC,{stage:A}),J(bC,{stage:A})]})}function tw(e,t){if(e.length===0)return null;let n=e.map(e=>e.x),r=e.map(e=>e.y),i=Math.min(...n)-t,a=Math.min(...r)-t;return{x:i,y:a,w:Math.max(...n)+t-i,h:Math.max(...r)+t-a}}function nw({tags:e}){return J(`g`,{class:`part-labels`,"aria-hidden":`true`,children:e.map(e=>J(`text`,{x:e.x,y:e.y,"text-anchor":`middle`,children:e.label},e.id))})}var rw=`virtual-lab:autosave`,iw=1e3,aw=`This browser has no room left to keep your bench, so a refresh would lose it. Use File > Save.`;function ow(e,t,n){if(!e)return!1;try{return e.setItem(rw,JSON.stringify({text:t,at:n})),!0}catch{try{e.removeItem(rw)}catch{}return!1}}function sw(e){if(!e)return null;try{let t=e.getItem(rw);if(t===null)return null;let n=JSON.parse(t);return typeof n?.text!=`string`||typeof n.at!=`number`?null:(ds(n.text),{text:n.text,at:n.at})}catch{return null}}function cw(e,t){if(!e)return!1;try{let{partFiles:n,...r}=ds(e.text);return(r.parts.length>0||r.wires.length>0)&&ns(r)!==ns(t)}catch{return!1}}var lw=H(null),uw=()=>{try{return localStorage}catch{return null}};function dw(){let e=!1,t=null,n,r=!1,i=e=>{let t=uw();ow(t,e,Date.now())||!t||r||(r=!0,K(`info`,aw,!0))},a=Vu(()=>{let r=U.value;if(W.value!==`connected`)return;let a=ns(r);if(!e){e=!0;let n=sw(uw());if(cw(n,r)){lw.value=n,t=a;return}}lw.peek()&&a===t||(clearTimeout(n),n=setTimeout(()=>{i(ns(xp(r)))},iw))});return()=>{a(),clearTimeout(n)}}function fw(){lw.value=null,ow(uw(),ns(xp(U.value)),Date.now())}var pw=2e3,mw={drops:3,withinMs:6e4};async function hw(e,t){let n=[],r=!0;for(;;){try{let{transport:i,ended:a}=await e();t.attach(i),t.status(`connected`),r&&(r=!1,t.first?.());let o=await a;if(o===`taken`){t.status(`taken`),await t.reclaimed(),t.status(`connecting`);continue}if(o===`stalled`)t.stalled?.();else if(t.cap){let e=Date.now();for(n.push(e);n[0]<=e-t.cap.withinMs;)n.shift();if(n.length>=t.cap.drops){t.status(`stopped`);return}}t.status(`disconnected`)}catch{}await new Promise(e=>setTimeout(e,pw))}}function gw(e,t){let n=new URLSearchParams(e).get(`engine`);return n===`wasm`||n===`server`?n:t===`wasm`?`wasm`:`server`}var _w=e=>new Date(e).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`});function vw(){let e=lw.value;return e?J(`div`,{class:`banner banner-info banner-restore`,role:`status`,children:[J(`span`,{children:[`Your last bench from `,_w(e.at),` was kept in this browser.`]}),J(`button`,{class:`tb primary`,onClick:()=>{Sm(e.text)===null&&(lw.value=null)},children:`Restore`}),J(`button`,{class:`tb`,onClick:fw,children:`Discard`})]}):null}var yw=[],bw={},xw=[],Sw=46;function Cw({def:e}){let t=Gy(e),n=Math.min(Sw/t.w,Sw/t.h)*.92,r=t.w*n,i=t.h*n;return J(`svg`,{class:`preview`,width:Sw,height:Sw,viewBox:`0 0 ${Sw} ${Sw}`,children:J(`g`,{transform:`translate(${(Sw-r)/2-t.x*n} ${(Sw-i)/2-t.y*n}) scale(${n})`,children:J(Vb,{def:e,params:lu(e),damaged:!1,at:{x:0,y:0},rot:0})})})}function ww(e,t){return e.filter(e=>!t.some(t=>t.name===e.name))}var Tw=ww(Ki,Gi),Ew=`Not in the simulator yet`,Dw=e=>e.toLowerCase().replace(/[\s-]+/g,``);function Ow(e,t){let n=Dw(t),r=Dw(t.trim().split(/\s+/)[0]??``);return e.split(` / `).some(e=>[n,r].includes(Dw(e)))}function kw(e){let t=e.trim().toLowerCase();if(!t)return[];let n=ya(`catalog`).map(e=>e.name);return Tw.filter(e=>(e.name.toLowerCase().includes(t)||e.category.toLowerCase().includes(t))&&!n.some(t=>Ow(e.name,t)))}var Aw=`Drag onto a board, or click and then click a hole`;function jw(e){return t=>{t.button===0&&W.value===`connected`&&(t.preventDefault(),G.value={partId:e,rotation:0,sticky:!1})}}var Mw=H(0);ba(()=>{Mw.value++});var Nw=()=>Object.values(N).filter(e=>e.custom||!xw.includes(e.id)),Pw=e=>e.custom?.tier??`built-in`,Fw=(e,t)=>{let n=$b.find(t=>t.key===e);return n?Nw().filter(e=>t.includes(Pw(e))&&n.match(e)):[]},Iw=e=>Fw(e,[`built-in`]),Lw=e=>Fw(e,[`catalog`]),Rw=e=>Fw(e,[`added`]),zw=e=>Fw(e,[`bench`]),Bw=e=>t=>[t.name,t.id,t.category].some(t=>t.toLowerCase().includes(e));function Vw(e){let t=e.trim().toLowerCase();return t?Nw().filter(Bw(t)):[]}function Hw(e){return e.custom?`${e.name}\n${yx(e)}\n${e.source}\n\n${Aw}`:`${e.source}\n\n${Aw}`}var Uw={catalog:`Shared catalog`,added:`Added`,bench:`On this bench`};function Ww({d:e,armed:t,onPicked:n,note:r}){return J(`div`,{class:`item${t?` armed`:``}`,title:Hw(e),onPointerDown:jw(e.id),onPointerUp:()=>{G.value?.partId!==e.id||G.value.moveId||(G.value={...G.value,sticky:!0},n())},children:[J(Cw,{def:e}),J(`span`,{class:`name`,children:[e.name,r&&J(`small`,{children:r})]})]})}function Gw({heading:e,parts:t,armed:n,onPicked:r}){return t.length===0?null:J(`section`,{class:`drawer-section`,children:[J(`h3`,{children:e}),t.map(e=>J(Ww,{d:e,armed:n===e.id,onPicked:r},e.id))]})}function Kw({d:e}){return J(`div`,{class:`item pending`,title:e.reason,children:[J(`span`,{class:`preview`}),J(`span`,{class:`name`,children:[e.name,J(`small`,{children:Ew})]})]})}var qw=`search`;function Jw(){Mw.value;let e=G.value&&!G.value.moveId?G.value.partId:null,[t,n]=L(null),[r,i]=L(!1),[a,o]=L(``),s=z(null);R(()=>{t===qw&&s.current?.focus()},[t]);let c=()=>{n(null),i(!1)},l=e=>{r||n(e)},u=e=>{t===e&&r?c():(n(e),i(!0))},d=t&&t!==qw?$b.find(e=>e.key===t):void 0,f=a.trim().toLowerCase();return J(`aside`,{class:`drawer`,onPointerLeave:()=>{(!r||e)&&c()},children:[J(`nav`,{class:`rail`,"aria-label":`Parts`,children:[$b.map(e=>J(`button`,{class:`rail-btn${t===e.key?` on`:``}`,title:e.label,"aria-expanded":t===e.key,onPointerEnter:()=>l(e.key),onClick:()=>u(e.key),children:e.key},e.key)),J(`button`,{class:`rail-btn rail-search${t===qw?` on`:``}`,title:`Search parts`,"aria-label":`Search parts`,"aria-expanded":t===qw,onPointerEnter:()=>l(qw),onClick:()=>u(qw),children:`⌕`}),J(`button`,{class:`rail-btn rail-add`,title:`Add a part`,"aria-label":`Add a part`,onPointerEnter:()=>{r||n(null)},onClick:()=>{c(),fS()},children:`+`})]}),t&&J(`div`,{class:`flyout`,children:[d&&J(x,{children:[J(`div`,{class:`panel-title`,children:d.label}),J(`div`,{class:`drawer-scroll`,children:[Iw(d.key).map(t=>J(Ww,{d:t,armed:e===t.id,onPicked:c},t.id)),Gi.filter(d.match).map(e=>J(Kw,{d:e},e.id)),J(Gw,{heading:`Shared catalog`,parts:Lw(d.key),armed:e,onPicked:c}),J(Gw,{heading:`Added parts`,parts:Rw(d.key),armed:e,onPicked:c}),J(Gw,{heading:`On this bench`,parts:zw(d.key),armed:e,onPicked:c})]})]}),t===qw&&J(x,{children:[J(`input`,{ref:s,class:`part-search`,type:`search`,placeholder:`Search parts`,value:a,onInput:e=>o(e.target.value),onKeyDown:e=>{e.key===`Escape`&&c()}}),J(`div`,{class:`drawer-scroll`,children:[Vw(a).map(t=>J(Ww,{d:t,armed:e===t.id,onPicked:c,note:t.custom&&Uw[t.custom.tier]},t.id)),f&&Gi.filter(Bw(f)).map(e=>J(Kw,{d:e},e.id)),f&&Vw(a).length===0&&J(`p`,{class:`muted none`,children:[`No part matches “`,a.trim(),`”.`]}),kw(a).length>0&&J(`section`,{class:`later`,children:[J(`h3`,{children:`Not in the simulator yet`}),kw(a).map(e=>J(`div`,{class:`item planned`,title:e.category,children:J(`span`,{class:`name`,children:e.name})},e.name))]})]})]})]})]})}var Yw=[...[{file:`lab1_220.bench.json`,title:`Lab 1 220 Ω`,note:`set the supply to about 1, 2 and 5 V; read V and I each time and work out R`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/10a",
        "red": "B1/post:+"
      },
      "mode": "DCA",
      "range": "auto",
      "redJack": "mA"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/post:COM",
        "red": "B1/post:+"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "B1",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0,
      "vPos": 0.08852846764656193
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 218.52163065302526
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 220
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/14a",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W1"
    }
  ]
}
`},{file:`lab1_10k.bench.json`,title:`Lab 1 10 kΩ`,note:`step the supply up, read V and I each time, and plot I against V`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/10a",
        "red": "B1/post:+"
      },
      "mode": "DCA",
      "range": "auto",
      "redJack": "mA"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/post:COM",
        "red": "B1/post:+"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "B1",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0,
      "vPos": 0.08864914440180532
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 9892.049497373784
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 10000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/14a",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W1"
    }
  ]
}
`},{file:`lab1_bulb.bench.json`,title:`Lab 1 bulb`,note:`step the supply from 0.1 V up to 5 V; read V and I and work out R each time`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/10a",
        "red": "B1/post:+"
      },
      "mode": "DCA",
      "range": "auto",
      "redJack": "mA"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/14d",
        "red": "B1/10d"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "B1",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0,
      "vPos": 0.38756546713971957
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "L1",
      "params": {},
      "partId": "bulb",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/14a",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W1"
    }
  ]
}
`},{file:`lab2_divider.bench.json`,title:`Lab 2 divider`,note:`put DMM2 across each resistor in turn; compare V1/V2 with R1/R2`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/post:COM",
        "red": "B1/post:+"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/18d",
        "red": "B1/14d"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "B1",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0,
      "vPos": 0.585233992228417
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 100000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "R2",
      "params": {
        "R": 200000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/14b",
        "b": "B1/18b"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/post:+",
      "b": "B1/10a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "B1/18a",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W2"
    }
  ]
}
`},{file:`lab2_dvm_impedance.bench.json`,title:`Lab 2: meter input impedance`,note:`4.7 MΩ in series with DMM2 across 10 V; work out the meter's input resistance`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 10
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/L1.14",
        "red": "B1/14b"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 4730199.082313335,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 4700000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/A+",
      "b": "B1/10a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "SUP1/A-",
      "b": "B1/L1.2",
      "color": "black",
      "id": "W2"
    }
  ]
}
`},{file:`lab2_aa_load.bench.json`,title:`Lab 2: AA cell under load`,note:`read the cell with the 10 Ω load on, then off; work out its internal resistance`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/13c",
        "red": "B1/10c"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "EMF": 1.336,
        "Rint": 0.356589
      },
      "damaged": false,
      "id": "BT1",
      "params": {
        "EMF": 1.336,
        "Rint": 0.356589
      },
      "partId": "battery-aa",
      "pins": {
        "n": "B1/13f",
        "p": "B1/10f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10.064253366624117,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 10,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10a",
        "b": "B1/14a"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/10e",
      "b": "B1/10g",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "B1/13e",
      "b": "B1/13g",
      "color": "black",
      "id": "W2"
    },
    {
      "a": "B1/13b",
      "b": "B1/14b",
      "color": "black",
      "id": "W3"
    }
  ]
}
`},{file:`lab2_network.bench.json`,title:`Lab 2: five-resistor network`,note:`work out the network's total resistance, then read it on DMM2`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/13a",
        "red": "B1/5a"
      },
      "mode": "OHM",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 201285.06733248231,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 200000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5c",
        "b": "B1/9c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 473134.9706205078,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2",
      "params": {
        "R": 470000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9d",
        "b": "B1/13d"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 462205.45687246014,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3",
      "params": {
        "R": 470000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5g",
        "b": "B1/9g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 152988.41520958094,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R4",
      "params": {
        "R": 150000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9h",
        "b": "B1/13h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 96605.43372746023,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R5",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9i",
        "b": "B1/13i"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/5e",
      "b": "B1/5f",
      "color": "yellow",
      "id": "W1"
    },
    {
      "a": "B1/13e",
      "b": "B1/13f",
      "color": "yellow",
      "id": "W2"
    }
  ]
}
`},{file:`lab3_scope.bench.json`,title:`Lab 3: 60 Hz on the scope`,note:`60 Hz from the generator; Measure reads Pk-Pk, Freq, Period`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 10,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 60,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 100,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B1/L1.11",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B1/10c",
          "vdiv": 2
        },
        {
          "clip": "B1/L1.12",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B1/10d",
          "vdiv": 2
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.005,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [],
  "version": 1,
  "wires": [
    {
      "a": "FG1/OUT",
      "b": "B1/10a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "FG1/OUT_GND",
      "b": "B1/L1.10",
      "color": "black",
      "id": "W2"
    }
  ]
}
`},{file:`lab3_rc.bench.json`,title:`Lab 3: RC and the TTL output`,note:`work out τ = RC and fo = 1/(2πRC); then set the generator well below and well above fo`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 100,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 100,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B1/L1.11",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B1/10c",
          "vdiv": 2
        },
        {
          "clip": "B1/L1.15",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B1/14d",
          "vdiv": 2
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 2.5,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 2012.8506733248232,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 2000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10b",
        "b": "B1/14b"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1.0133403005127992e-7
      },
      "damaged": false,
      "id": "C1",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/14c",
        "b": "B1/16c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "FG1/TTL",
      "b": "B1/10a",
      "color": "yellow",
      "id": "W1"
    },
    {
      "a": "FG1/TTL_GND",
      "b": "B1/L1.10",
      "color": "black",
      "id": "W2"
    },
    {
      "a": "B1/16a",
      "b": "B1/L1.16",
      "color": "black",
      "id": "W3"
    }
  ]
}
`},{file:`lab7b_dice.bench.json`,title:`Lab 7b dice`,note:`open the switch to stop the roll`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "U1",
      "params": {},
      "partId": "74ls112a",
      "pins": {
        "1": "B1/4e",
        "2": "B1/5e",
        "3": "B1/6e",
        "4": "B1/7e",
        "5": "B1/8e",
        "6": "B1/9e",
        "7": "B1/10e",
        "8": "B1/11e",
        "9": "B1/11f",
        "10": "B1/10f",
        "11": "B1/9f",
        "12": "B1/8f",
        "13": "B1/7f",
        "14": "B1/6f",
        "15": "B1/5f",
        "16": "B1/4f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U2",
      "params": {},
      "partId": "74ls112a",
      "pins": {
        "1": "B1/18e",
        "2": "B1/19e",
        "3": "B1/20e",
        "4": "B1/21e",
        "5": "B1/22e",
        "6": "B1/23e",
        "7": "B1/24e",
        "8": "B1/25e",
        "9": "B1/25f",
        "10": "B1/24f",
        "11": "B1/23f",
        "12": "B1/22f",
        "13": "B1/21f",
        "14": "B1/20f",
        "15": "B1/19f",
        "16": "B1/18f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U3",
      "params": {},
      "partId": "74ls47",
      "pins": {
        "1": "B1/29e",
        "2": "B1/30e",
        "3": "B1/31e",
        "4": "B1/32e",
        "5": "B1/33e",
        "6": "B1/34e",
        "7": "B1/35e",
        "8": "B1/36e",
        "9": "B1/36f",
        "10": "B1/35f",
        "11": "B1/34f",
        "12": "B1/33f",
        "13": "B1/32f",
        "14": "B1/31f",
        "15": "B1/30f",
        "16": "B1/29f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U4",
      "params": {},
      "partId": "lts-4801b",
      "pins": {
        "1": "B1/42e",
        "2": "B1/43e",
        "3": "B1/44e",
        "4": "B1/45e",
        "5": "B1/46e",
        "6": "B1/46f",
        "7": "B1/45f",
        "8": "B1/44f",
        "9": "B1/43f",
        "10": "B1/42f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 390.24934464612215,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/38j",
        "b": "B1/42j"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 393.8126337628837,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/39i",
        "b": "B1/43i"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 386.5892754335881,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/41h",
        "b": "B1/45h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 391.2101149358301,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R4",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/40d",
        "b": "B1/46d"
      },
      "rotation": 0,
      "span": 6
    },
    {
      "actual": {
        "R": 387.931308335518,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R5",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/41c",
        "b": "B1/45c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 385.5883918651521,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R6",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/39b",
        "b": "B1/43b"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 390.81585855068596,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R7",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/38a",
        "b": "B1/42a"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 396.45742071933944,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R8",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/8a",
        "b": "B1/12a"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 396.89362186333767,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R9",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/11j",
        "b": "B1/15j"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 393.97158508981585,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R10",
      "params": {
        "R": 390,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/22a",
        "b": "B1/26a"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED1",
      "params": {},
      "partId": "led-red",
      "pins": {
        "a": "B1/12c",
        "k": "B1/13c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED2",
      "params": {},
      "partId": "led-red",
      "pins": {
        "a": "B1/15h",
        "k": "B1/16h"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED3",
      "params": {},
      "partId": "led-red",
      "pins": {
        "a": "B1/26c",
        "k": "B1/27c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "SW1",
      "params": {
        "state": 1
      },
      "partId": "toggle-spst",
      "pins": {
        "a": "B1/2c",
        "b": "B1/4c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/5V+",
      "b": "B1/L2.3",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "SUP1/5V+",
      "b": "B1/R2.3",
      "color": "red",
      "id": "W2"
    },
    {
      "a": "SUP1/5V-",
      "b": "B1/L1.4",
      "color": "black",
      "id": "W3"
    },
    {
      "a": "SUP1/5V-",
      "b": "B1/R1.3",
      "color": "black",
      "id": "W4"
    },
    {
      "a": "FG1/TTL",
      "b": "B1/2a",
      "color": "yellow",
      "id": "W5"
    },
    {
      "a": "FG1/TTL_GND",
      "b": "B1/L1.3",
      "color": "black",
      "id": "W6"
    },
    {
      "a": "B1/5a",
      "b": "B1/L2.5",
      "color": "red",
      "id": "W7"
    },
    {
      "a": "B1/6a",
      "b": "B1/L2.6",
      "color": "red",
      "id": "W8"
    },
    {
      "a": "B1/7a",
      "b": "B1/L2.7",
      "color": "red",
      "id": "W9"
    },
    {
      "a": "B1/11b",
      "b": "B1/L1.11",
      "color": "black",
      "id": "W10"
    },
    {
      "a": "B1/4j",
      "b": "B1/R2.4",
      "color": "red",
      "id": "W11"
    },
    {
      "a": "B1/5j",
      "b": "B1/R2.5",
      "color": "red",
      "id": "W12"
    },
    {
      "a": "B1/6j",
      "b": "B1/R2.6",
      "color": "red",
      "id": "W13"
    },
    {
      "a": "B1/8j",
      "b": "B1/R2.7",
      "color": "red",
      "id": "W14"
    },
    {
      "a": "B1/9j",
      "b": "B1/R2.9",
      "color": "red",
      "id": "W15"
    },
    {
      "a": "B1/10j",
      "b": "B1/R2.10",
      "color": "red",
      "id": "W16"
    },
    {
      "a": "B1/8d",
      "b": "B1/7g",
      "color": "green",
      "id": "W17"
    },
    {
      "a": "B1/13a",
      "b": "B1/L1.13",
      "color": "black",
      "id": "W18"
    },
    {
      "a": "B1/8c",
      "b": "B1/35a",
      "color": "green",
      "id": "W19"
    },
    {
      "a": "B1/11g",
      "b": "B1/18a",
      "color": "blue",
      "id": "W20"
    },
    {
      "a": "B1/11h",
      "b": "B1/29a",
      "color": "blue",
      "id": "W21"
    },
    {
      "a": "B1/16j",
      "b": "B1/R1.16",
      "color": "black",
      "id": "W22"
    },
    {
      "a": "B1/19a",
      "b": "B1/L2.18",
      "color": "red",
      "id": "W23"
    },
    {
      "a": "B1/20a",
      "b": "B1/L2.19",
      "color": "red",
      "id": "W24"
    },
    {
      "a": "B1/21a",
      "b": "B1/L2.21",
      "color": "red",
      "id": "W25"
    },
    {
      "a": "B1/25b",
      "b": "B1/L1.25",
      "color": "black",
      "id": "W26"
    },
    {
      "a": "B1/18j",
      "b": "B1/R2.17",
      "color": "red",
      "id": "W27"
    },
    {
      "a": "B1/19j",
      "b": "B1/R2.18",
      "color": "red",
      "id": "W28"
    },
    {
      "a": "B1/20j",
      "b": "B1/R2.19",
      "color": "red",
      "id": "W29"
    },
    {
      "a": "B1/21j",
      "b": "B1/R2.21",
      "color": "red",
      "id": "W30"
    },
    {
      "a": "B1/22j",
      "b": "B1/R2.22",
      "color": "red",
      "id": "W31"
    },
    {
      "a": "B1/23j",
      "b": "B1/R2.23",
      "color": "red",
      "id": "W32"
    },
    {
      "a": "B1/24j",
      "b": "B1/R2.24",
      "color": "red",
      "id": "W33"
    },
    {
      "a": "B1/27a",
      "b": "B1/L1.27",
      "color": "black",
      "id": "W34"
    },
    {
      "a": "B1/22b",
      "b": "B1/30a",
      "color": "orange",
      "id": "W35"
    },
    {
      "a": "B1/31a",
      "b": "B1/L2.30",
      "color": "red",
      "id": "W36"
    },
    {
      "a": "B1/32a",
      "b": "B1/L2.31",
      "color": "red",
      "id": "W37"
    },
    {
      "a": "B1/33a",
      "b": "B1/L2.33",
      "color": "red",
      "id": "W38"
    },
    {
      "a": "B1/34a",
      "b": "B1/L1.34",
      "color": "black",
      "id": "W39"
    },
    {
      "a": "B1/36a",
      "b": "B1/L1.36",
      "color": "black",
      "id": "W40"
    },
    {
      "a": "B1/29j",
      "b": "B1/R2.29",
      "color": "red",
      "id": "W41"
    },
    {
      "a": "B1/32g",
      "b": "B1/38f",
      "color": "white",
      "id": "W42"
    },
    {
      "a": "B1/33g",
      "b": "B1/39f",
      "color": "white",
      "id": "W43"
    },
    {
      "a": "B1/34g",
      "b": "B1/41f",
      "color": "white",
      "id": "W44"
    },
    {
      "a": "B1/35g",
      "b": "B1/40e",
      "color": "white",
      "id": "W45"
    },
    {
      "a": "B1/36g",
      "b": "B1/41e",
      "color": "white",
      "id": "W46"
    },
    {
      "a": "B1/30g",
      "b": "B1/39e",
      "color": "white",
      "id": "W47"
    },
    {
      "a": "B1/31g",
      "b": "B1/38e",
      "color": "white",
      "id": "W48"
    },
    {
      "a": "B1/44a",
      "b": "B1/L2.45",
      "color": "red",
      "id": "W49"
    }
  ]
}
`},{file:`rc_charge.bench.json`,title:`RC charge`,note:`DMM2 watches the cap charge to 4.95 V, τ about 1 s`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 5
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/16b",
        "red": "B1/14b"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 102048.44672565971,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 0.000009344865566192077,
        "Vrated": 25
      },
      "damaged": false,
      "id": "C1",
      "params": {
        "C": 0.00001,
        "Vrated": 25
      },
      "partId": "cap-electrolytic",
      "pins": {
        "n": "B1/16d",
        "p": "B1/14d"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/A+",
      "b": "B1/10a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "B1/16a",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W2"
    }
  ]
}
`},{file:`led_470.bench.json`,title:`Red LED and 470 Ω`,note:`about 15 mA; DMM1 in series, DMM2 across the LED`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 9
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0.0013208596116919844,
          "DCA:0.002": 0.000012156844721408116,
          "DCA:0.02": 0.0004369523790364405,
          "DCA:0.2": -0.0001791429700419491,
          "DCV:0.2": -0.0007507610268453115,
          "DCV:1000": -0.0004836855778094323,
          "DCV:2": 0.0003153802216135075,
          "DCV:20": -0.000016107658008819094,
          "DCV:200": -0.00003878652633655759,
          "DIODE:2": 0.00015555311860907344,
          "OHM:200": 0.0007025064510768941,
          "OHM:2000": -0.00014654762813627934,
          "OHM:20000": -0.00023714433165790853,
          "OHM:200000": -0.0005247643897202565,
          "OHM:2000000": -0.0011450572462710902,
          "OHM:20000000": -0.0005806878919854561
        },
        "offset": {
          "DCA:0.0002": 2.071008211119209,
          "DCA:0.002": 1.791759860885307,
          "DCA:0.02": -0.5783044703321805,
          "DCA:0.2": 0.27133113044526996,
          "DCV:0.2": 0.034518694564292504,
          "DCV:1000": 0.6359434932182455,
          "DCV:2": 1.2422632947308516,
          "DCV:20": 0.3100385010142479,
          "DCV:200": 1.1881455590089554,
          "DIODE:2": -0.03175510961723461,
          "OHM:200": -0.8846287933410992,
          "OHM:2000": 1.0963890075362561,
          "OHM:20000": -0.014047257349114236,
          "OHM:200000": -0.13840492658901846,
          "OHM:2000000": -0.5148868153194203,
          "OHM:20000000": -1.4863406995842847
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/19c",
        "red": "B1/15c"
      },
      "mode": "DCA",
      "range": "auto",
      "redJack": "mA"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0.0006836126527852266,
          "DCA:0.002": -0.0001000293111225995,
          "DCA:0.02": 0.000049707840423561923,
          "DCA:0.2": 0.001096407758709492,
          "DCV:0.2": -0.00007750162166745455,
          "DCV:1000": -0.00022512187367901434,
          "DCV:2": -0.00024653374480238985,
          "DCV:20": -0.00035298123104284223,
          "DCV:200": -0.00010109071338381004,
          "DIODE:2": -0.00021203686041825463,
          "OHM:200": 0.0011664933814601456,
          "OHM:2000": 0.0005109328333262297,
          "OHM:20000": 0.00013808129541170036,
          "OHM:200000": 0.001078698916586761,
          "OHM:2000000": -0.0006746201559916272,
          "OHM:20000000": -0.0007024484481022116
        },
        "offset": {
          "DCA:0.0002": -0.5477549939131413,
          "DCA:0.002": -0.5724510721524543,
          "DCA:0.02": 0.7761649852326952,
          "DCA:0.2": -0.1939657230909646,
          "DCV:0.2": -0.3893434120863611,
          "DCV:1000": -0.04830516035640109,
          "DCV:2": -0.786319997865588,
          "DCV:20": -0.08457661163861625,
          "DCV:200": 0.382136496440532,
          "DIODE:2": 0.18026400649361718,
          "OHM:200": -1.7276132887600941,
          "OHM:2000": 0.9176698505568636,
          "OHM:20000": -0.18093324562354798,
          "OHM:200000": 1.2280328363408093,
          "OHM:2000000": 0.5177208615886759,
          "OHM:20000000": -0.9085264310179754
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/15b",
        "red": "B1/14b"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "R": 458.366652309153,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 470,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10c",
        "b": "B1/14c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED1",
      "params": {},
      "partId": "led-red",
      "pins": {
        "a": "B1/14d",
        "k": "B1/15d"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/A+",
      "b": "B1/10a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "B1/19a",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W2"
    }
  ]
}
`},{file:`lm741_inverting.bench.json`,title:`741 inverting amp`,note:`gain of about −10 on ±15 V; try another RF`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 15
        },
        "B": {
          "iLim": 0.5,
          "v": 15
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/L2.26",
        "red": "B1/12j"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "U1",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B1/10e",
        "2": "B1/11e",
        "3": "B1/12e",
        "4": "B1/13e",
        "5": "B1/13f",
        "6": "B1/12f",
        "7": "B1/11f",
        "8": "B1/10f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10112.682701409443,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/11c",
        "b": "B1/15c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 98771.56674254993,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/12h",
        "b": "B1/16h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 8947.842540909962,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3",
      "params": {
        "R": 9000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/15e",
        "b": "B1/15h"
      },
      "rotation": 270
    },
    {
      "actual": {
        "R": 1011.0642000476115,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R4",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/15d",
        "b": "B1/19d"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/16j",
      "b": "B1/11a",
      "color": "green",
      "id": "W1"
    },
    {
      "a": "B1/12a",
      "b": "B1/L2.12",
      "color": "black",
      "id": "W2"
    },
    {
      "a": "B1/19a",
      "b": "B1/L2.20",
      "color": "black",
      "id": "W3"
    },
    {
      "a": "SUP1/5V+",
      "b": "B1/15j",
      "color": "yellow",
      "id": "W4"
    },
    {
      "a": "SUP1/A+",
      "b": "B1/11j",
      "color": "red",
      "id": "W5"
    },
    {
      "a": "B1/13a",
      "b": "SUP1/B-",
      "color": "blue",
      "id": "W6"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/B+",
      "color": "black",
      "id": "W7"
    },
    {
      "a": "B1/L2.2",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W8"
    },
    {
      "a": "SUP1/5V-",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W9"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/GND",
      "color": "black",
      "id": "W10"
    }
  ]
}
`},{file:`lm741_open_loop.bench.json`,title:`741 open loop`,note:`no feedback, so the output sits near the − rail`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 15
        },
        "B": {
          "iLim": 0.5,
          "v": 15
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/L2.26",
        "red": "B1/12j"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "U1",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B1/10e",
        "2": "B1/11e",
        "3": "B1/12e",
        "4": "B1/13e",
        "5": "B1/13f",
        "6": "B1/12f",
        "7": "B1/11f",
        "8": "B1/10f"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/5V+",
      "b": "B1/11a",
      "color": "yellow",
      "id": "W1"
    },
    {
      "a": "B1/12a",
      "b": "B1/L2.12",
      "color": "black",
      "id": "W2"
    },
    {
      "a": "SUP1/A+",
      "b": "B1/11j",
      "color": "red",
      "id": "W3"
    },
    {
      "a": "B1/13a",
      "b": "SUP1/B-",
      "color": "blue",
      "id": "W4"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/B+",
      "color": "black",
      "id": "W5"
    },
    {
      "a": "B1/L2.2",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W6"
    },
    {
      "a": "SUP1/5V-",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W7"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/GND",
      "color": "black",
      "id": "W8"
    }
  ]
}
`},{file:`lm741_speaker.bench.json`,title:`741 driving an 8 Ω speaker`,note:`the 741 current-limits near 40 mA, so the speaker sees about 0.33 V, not 5 V`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 15
        },
        "B": {
          "iLim": 0.5,
          "v": 15
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/16a",
        "red": "B1/12j"
      },
      "mode": "DCA",
      "range": "auto",
      "redJack": "mA"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/19a",
        "red": "B1/16c"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "U1",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B1/10e",
        "2": "B1/11e",
        "3": "B1/12e",
        "4": "B1/13e",
        "5": "B1/13f",
        "6": "B1/12f",
        "7": "B1/11f",
        "8": "B1/10f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LS1",
      "params": {},
      "partId": "speaker-8r",
      "pins": {
        "a": "B1/16e",
        "b": "B1/19e"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/5V+",
      "b": "B1/12a",
      "color": "yellow",
      "id": "W1"
    },
    {
      "a": "B1/12i",
      "b": "B1/11c",
      "color": "green",
      "id": "W2"
    },
    {
      "a": "SUP1/A+",
      "b": "B1/11j",
      "color": "red",
      "id": "W3"
    },
    {
      "a": "B1/13a",
      "b": "SUP1/B-",
      "color": "blue",
      "id": "W4"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/B+",
      "color": "black",
      "id": "W5"
    },
    {
      "a": "SUP1/5V-",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W6"
    },
    {
      "a": "SUP1/A-",
      "b": "SUP1/GND",
      "color": "black",
      "id": "W7"
    },
    {
      "a": "B1/L1.2",
      "b": "SUP1/A-",
      "color": "black",
      "id": "W8"
    },
    {
      "a": "B1/19c",
      "b": "B1/L1.20",
      "color": "black",
      "id": "W9"
    }
  ]
}
`},{file:`sensors.bench.json`,title:`LDR and NTC dividers`,note:`turn the light and temperature knobs on the part's card`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "half400",
        "railsPerSide": 2,
        "rows": 30,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": true,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/L1.12",
        "red": "B1/12b"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/R1.22",
        "red": "B1/14j"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "r10": 13663.933259081474,
        "rdark": 1000000
      },
      "damaged": false,
      "id": "LDR1",
      "params": {
        "lux": 100,
        "r10": 15000,
        "rdark": 1000000
      },
      "partId": "ldr",
      "pins": {
        "a": "B1/10c",
        "b": "B1/12c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 795.8387243933704,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 820,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/12d",
        "b": "B1/16d"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 9912.092488638564,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10h",
        "b": "B1/14h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "beta": 3941.31037746507,
        "r25": 9966.83173137217
      },
      "damaged": false,
      "id": "RT1",
      "params": {
        "beta": 3950,
        "r25": 10000,
        "temp_c": 25
      },
      "partId": "ntc-10k",
      "pins": {
        "a": "B1/14i",
        "b": "B1/16i"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/5V+",
      "b": "B1/L2.2",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "SUP1/5V-",
      "b": "B1/L1.2",
      "color": "black",
      "id": "W2"
    },
    {
      "a": "SUP1/5V+",
      "b": "B1/R2.2",
      "color": "red",
      "id": "W3"
    },
    {
      "a": "SUP1/5V-",
      "b": "B1/R1.2",
      "color": "black",
      "id": "W4"
    },
    {
      "a": "B1/L2.10",
      "b": "B1/10a",
      "color": "red",
      "id": "W5"
    },
    {
      "a": "B1/16a",
      "b": "B1/L1.16",
      "color": "black",
      "id": "W6"
    },
    {
      "a": "B1/R2.10",
      "b": "B1/10j",
      "color": "red",
      "id": "W7"
    },
    {
      "a": "B1/16j",
      "b": "B1/R1.16",
      "color": "black",
      "id": "W8"
    }
  ]
}
`},{file:`laplace_t1.bench.json`,title:`LaplaceGrid T1`,note:`5 V across the grid; move the red leads node to node`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    }
  ],
  "ideal": true,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.5,
          "v": 0
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": "B1/post:COM",
        "red": "B1/5d"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": "B1/post:COM",
        "red": "B1/9i"
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "B1",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0,
      "vPos": 0
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "RV1_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/1b",
        "b": "B1/5b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV2_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5c",
        "b": "B1/9c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV3_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9b",
        "b": "B1/13b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV4_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/13c",
        "b": "B1/17c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV5_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/17b",
        "b": "B1/21b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV6_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/21c",
        "b": "B1/25c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV7_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/25b",
        "b": "B1/29b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV1_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5g",
        "b": "B1/9g"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV2_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9h",
        "b": "B1/13h"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV3_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/13g",
        "b": "B1/17g"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV4_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/17h",
        "b": "B1/21h"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV5_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/21g",
        "b": "B1/25g"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV6_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/25h",
        "b": "B1/29h"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RV7_2",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/29g",
        "b": "B1/33g"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH1_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/1e",
        "b": "B1/5f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH2_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5e",
        "b": "B1/9f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH3_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9e",
        "b": "B1/13f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH4_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/13e",
        "b": "B1/17f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH5_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/17e",
        "b": "B1/21f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH6_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/21e",
        "b": "B1/25f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH7_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/25e",
        "b": "B1/29f"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "RH8_1",
      "params": {
        "R": 1000
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/29e",
        "b": "B1/33f"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "B1/post:5V",
      "b": "B1/1a",
      "color": "red",
      "id": "W1"
    },
    {
      "a": "B1/post:5V",
      "b": "B1/5j",
      "color": "red",
      "id": "W2"
    },
    {
      "a": "B1/29a",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W3"
    },
    {
      "a": "B1/33j",
      "b": "B1/post:COM",
      "color": "black",
      "id": "W4"
    }
  ]
}
`},{file:`goforgold.bench.json`,title:`Go for Gold`,note:`switch the supply on, then press the game button while the GO light is lit`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B1",
      "rotation": 0,
      "x": 0,
      "y": 0
    },
    {
      "geometry": {
        "preset": "custom",
        "railsPerSide": 0,
        "rows": 10,
        "splitRails": false
      },
      "id": "B2",
      "rotation": 0,
      "x": 17,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "id": "SUP1",
      "kind": "supply",
      "on": false,
      "out": {
        "A": {
          "iLim": 0.05,
          "v": 9
        },
        "B": {
          "iLim": 0.5,
          "v": 0
        }
      }
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": -0.00007347224096354696,
          "DCA:0.002": 0.00015137957926041542,
          "DCA:0.02": -0.00015735089614693658,
          "DCA:0.2": 0.0004922518747606626,
          "DCV:0.2": -0.00013204729449005037,
          "DCV:1000": 0.00029936424581580477,
          "DCV:2": 0.00003372088656953803,
          "DCV:20": 0.0002679189290961754,
          "DCV:200": 0.00024879910535185583,
          "DIODE:2": -0.0005055190894247122,
          "OHM:200": 0.0000881061565392517,
          "OHM:2000": -0.0007773657145037359,
          "OHM:20000": 0.00016752054843906068,
          "OHM:200000": -0.00019171517203598766,
          "OHM:2000000": -0.0014738136570909182,
          "OHM:20000000": -0.0008756934705616125
        },
        "offset": {
          "DCA:0.0002": 1.6612851041014194,
          "DCA:0.002": -0.1218598620140281,
          "DCA:0.02": 0.8102347605657552,
          "DCA:0.2": 0.3959911028641144,
          "DCV:0.2": -1.082060346683033,
          "DCV:1000": 1.2903125780477733,
          "DCV:2": 0.48106279477602004,
          "DCV:20": -0.27128849302583763,
          "DCV:200": -0.3067000432283152,
          "DIODE:2": 1.4657888251399591,
          "OHM:200": -1.2999875382967951,
          "OHM:2000": -0.9321905713794529,
          "OHM:20000": 0.6205706533093249,
          "OHM:200000": 0.5130516779256072,
          "OHM:2000000": 0.2241606894319205,
          "OHM:20000000": 0.28866802226971316
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "error": {
        "gain": {
          "DCA:0.0002": -0.00007347224096354696,
          "DCA:0.002": 0.00015137957926041542,
          "DCA:0.02": -0.00015735089614693658,
          "DCA:0.2": 0.0004922518747606626,
          "DCV:0.2": -0.00013204729449005037,
          "DCV:1000": 0.00029936424581580477,
          "DCV:2": 0.00003372088656953803,
          "DCV:20": 0.0002679189290961754,
          "DCV:200": 0.00024879910535185583,
          "DIODE:2": -0.0005055190894247122,
          "OHM:200": 0.0000881061565392517,
          "OHM:2000": -0.0007773657145037359,
          "OHM:20000": 0.00016752054843906068,
          "OHM:200000": -0.00019171517203598766,
          "OHM:2000000": -0.0014738136570909182,
          "OHM:20000000": -0.0008756934705616125
        },
        "offset": {
          "DCA:0.0002": 1.6612851041014194,
          "DCA:0.002": -0.1218598620140281,
          "DCA:0.02": 0.8102347605657552,
          "DCA:0.2": 0.3959911028641144,
          "DCV:0.2": -1.082060346683033,
          "DCV:1000": 1.2903125780477733,
          "DCV:2": 0.48106279477602004,
          "DCV:20": -0.27128849302583763,
          "DCV:200": -0.3067000432283152,
          "DIODE:2": 1.4657888251399591,
          "OHM:200": -1.2999875382967951,
          "OHM:2000": -0.9321905713794529,
          "OHM:20000": 0.6205706533093249,
          "OHM:200000": 0.5130516779256072,
          "OHM:2000000": 0.2241606894319205,
          "OHM:20000000": 0.28866802226971316
        }
      },
      "fuseBlown": false,
      "id": "DMM2",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 11,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 1000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 1000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        },
        {
          "clip": null,
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": null,
          "vdiv": 1
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.001,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    }
  ],
  "parts": [
    {
      "actual": {},
      "damaged": false,
      "id": "U1",
      "params": {},
      "partId": "ne555",
      "pins": {
        "1": "B1/4e",
        "2": "B1/5e",
        "3": "B1/6e",
        "4": "B1/7e",
        "5": "B1/7f",
        "6": "B1/6f",
        "7": "B1/5f",
        "8": "B1/4f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 9.867952705509949e-8
      },
      "damaged": false,
      "id": "Cd1",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/R1.9",
        "b": "B1/R2.9"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 98196.56608886161,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RA",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5j",
        "b": "B1/R1.5"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 47079.24408343842,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RB1",
      "params": {
        "R": 47000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/5g",
        "b": "B1/8g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 15120.265698694007,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RB2",
      "params": {
        "R": 15000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/8h",
        "b": "B1/6h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 0.000010535837858192353,
        "Vrated": 25
      },
      "damaged": false,
      "id": "C1",
      "params": {
        "C": 0.00001
      },
      "partId": "cap-electrolytic",
      "pins": {
        "n": "B1/R2.6",
        "p": "B1/6j"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 9.909570502324721e-9
      },
      "damaged": false,
      "id": "Ccont",
      "params": {
        "C": 1e-8
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/7j",
        "b": "B1/R2.7"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LEDGO",
      "params": {},
      "partId": "led-white",
      "pins": {
        "a": "B1/8c",
        "k": "B1/6c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 1012.439955267593,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RGO",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/8a",
        "b": "B1/L1.9"
      },
      "rotation": 0
    },
    {
      "actual": {
        "Ron": 200
      },
      "damaged": false,
      "id": "U2",
      "params": {},
      "partId": "cd4066b",
      "pins": {
        "1": "B1/13e",
        "2": "B1/14e",
        "3": "B1/15e",
        "4": "B1/16e",
        "5": "B1/17e",
        "6": "B1/18e",
        "7": "B1/19e",
        "8": "B1/19f",
        "9": "B1/18f",
        "10": "B1/17f",
        "11": "B1/16f",
        "12": "B1/15f",
        "13": "B1/14f",
        "14": "B1/13f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 9.897766652257227e-8
      },
      "damaged": false,
      "id": "Cd2",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/R1.12",
        "b": "B1/R2.12"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 101496.82122907901,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/9f",
        "b": "B1/9e"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 15322.578144511943,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2a",
      "params": {
        "R": 15000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/11i",
        "b": "B1/10i"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 14972.44790963867,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2b",
      "params": {
        "R": 15000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/10f",
        "b": "B1/11e"
      },
      "rotation": 0
    },
    {
      "actual": {
        "delay": 1
      },
      "damaged": false,
      "id": "U3",
      "params": {},
      "partId": "cd4017b",
      "pins": {
        "1": "B1/28e",
        "2": "B1/29e",
        "3": "B1/30e",
        "4": "B1/31e",
        "5": "B1/32e",
        "6": "B1/33e",
        "7": "B1/34e",
        "8": "B1/35e",
        "9": "B1/35f",
        "10": "B1/34f",
        "11": "B1/33f",
        "12": "B1/32f",
        "13": "B1/31f",
        "14": "B1/30f",
        "15": "B1/29f",
        "16": "B1/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1.0553761701367139e-7
      },
      "damaged": false,
      "id": "Cd3",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/R1.27",
        "b": "B1/R2.27"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 2208.3258768593228,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RL2",
      "params": {
        "R": 2200,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/29b",
        "b": "B1/25b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED2",
      "params": {},
      "partId": "led-yellow",
      "pins": {
        "a": "B1/25a",
        "k": "B1/L2.25"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 2195.5318050594856,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RL1",
      "params": {
        "R": 2200,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/30b",
        "b": "B1/39b"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED1",
      "params": {},
      "partId": "led-yellow",
      "pins": {
        "a": "B1/39a",
        "k": "B1/L2.39"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 2191.3457007119187,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RL3",
      "params": {
        "R": 2200,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/31d",
        "b": "B1/41d"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED3",
      "params": {},
      "partId": "led-yellow",
      "pins": {
        "a": "B1/41a",
        "k": "B1/L2.41"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 2229.708607887411,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RL4",
      "params": {
        "R": 2200,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/34c",
        "b": "B1/43c"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "LED4",
      "params": {},
      "partId": "led-yellow",
      "pins": {
        "a": "B1/43a",
        "k": "B1/L2.43"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 101230.62968690167,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rrst",
      "params": {
        "R": 100000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/29j",
        "b": "B1/R2.29"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1.0131997034288037e-7
      },
      "damaged": false,
      "id": "Crst",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/29i",
        "b": "B1/28i"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "S1",
      "params": {},
      "partId": "pushbutton",
      "pins": {
        "a": "B2/2c",
        "b": "B2/4c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "delay": 1
      },
      "damaged": false,
      "id": "U4",
      "params": {},
      "partId": "cd4017b",
      "pins": {
        "1": "B1/48e",
        "2": "B1/49e",
        "3": "B1/50e",
        "4": "B1/51e",
        "5": "B1/52e",
        "6": "B1/53e",
        "7": "B1/54e",
        "8": "B1/55e",
        "9": "B1/55f",
        "10": "B1/54f",
        "11": "B1/53f",
        "12": "B1/52f",
        "13": "B1/51f",
        "14": "B1/50f",
        "15": "B1/49f",
        "16": "B1/48f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1.0044053078269625e-7
      },
      "damaged": false,
      "id": "Cd4",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B1/R1.47",
        "b": "B1/R2.47"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 9783.335410283868,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rclk",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B1/50i",
        "b": "B1/R2.51"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "S2",
      "params": {},
      "partId": "pushbutton",
      "pins": {
        "a": "B2/7c",
        "b": "B2/9c"
      },
      "rotation": 0
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "SUP1/A+",
      "b": "B1/R1.61",
      "color": "#d03c32",
      "id": "W1"
    },
    {
      "a": "SUP1/A-",
      "b": "B1/R2.60",
      "color": "#222222",
      "id": "W2"
    },
    {
      "a": "B1/R2.3",
      "b": "B1/L2.3",
      "color": "#222222",
      "id": "W3"
    },
    {
      "a": "B1/R1.3",
      "b": "B1/L1.3",
      "color": "#d03c32",
      "id": "W4"
    },
    {
      "a": "B1/4a",
      "b": "B1/L2.4",
      "color": "#222222",
      "id": "W5"
    },
    {
      "a": "B1/4j",
      "b": "B1/R1.4",
      "color": "#d03c32",
      "id": "W6"
    },
    {
      "a": "B1/7a",
      "b": "B1/L1.7",
      "color": "#d03c32",
      "id": "W7"
    },
    {
      "a": "B1/5b",
      "b": "B1/6i",
      "color": "#2a62b8",
      "id": "W8"
    },
    {
      "a": "B1/13j",
      "b": "B1/R1.13",
      "color": "#d03c32",
      "id": "W9"
    },
    {
      "a": "B1/19a",
      "b": "B1/L2.19",
      "color": "#222222",
      "id": "W10"
    },
    {
      "a": "B1/14j",
      "b": "B1/R2.15",
      "color": "#222222",
      "id": "W11"
    },
    {
      "a": "B1/15j",
      "b": "B1/R2.16",
      "color": "#222222",
      "id": "W12"
    },
    {
      "a": "B1/5i",
      "b": "B1/9i",
      "color": "#f08a24",
      "id": "W13"
    },
    {
      "a": "B1/5d",
      "b": "B1/11d",
      "color": "#2a62b8",
      "id": "W14"
    },
    {
      "a": "B1/9b",
      "b": "B1/16b",
      "color": "#f08a24",
      "id": "W15"
    },
    {
      "a": "B1/11a",
      "b": "B1/15a",
      "color": "#2a62b8",
      "id": "W16"
    },
    {
      "a": "B1/9g",
      "b": "B1/18g",
      "color": "#f08a24",
      "id": "W17"
    },
    {
      "a": "B1/11h",
      "b": "B1/19h",
      "color": "#2a62b8",
      "id": "W18"
    },
    {
      "a": "B1/28j",
      "b": "B1/R1.28",
      "color": "#d03c32",
      "id": "W19"
    },
    {
      "a": "B1/35a",
      "b": "B1/L2.35",
      "color": "#222222",
      "id": "W20"
    },
    {
      "a": "B1/17d",
      "b": "B1/29d",
      "color": "#2e9e4f",
      "id": "W21"
    },
    {
      "a": "B1/18c",
      "b": "B1/31c",
      "color": "#2e9e4f",
      "id": "W22"
    },
    {
      "a": "B1/34a",
      "b": "B1/31j",
      "color": "#2e9e4f",
      "id": "W23"
    },
    {
      "a": "B1/29g",
      "b": "B1/26g",
      "color": "#d6589f",
      "id": "W24"
    },
    {
      "a": "B1/26j",
      "b": "B2/4a",
      "color": "#7a5a30",
      "id": "W25"
    },
    {
      "a": "B1/R1.24",
      "b": "B2/2a",
      "color": "#7a5a30",
      "id": "W26"
    },
    {
      "a": "B1/48j",
      "b": "B1/R1.48",
      "color": "#d03c32",
      "id": "W27"
    },
    {
      "a": "B1/55a",
      "b": "B1/L2.55",
      "color": "#222222",
      "id": "W28"
    },
    {
      "a": "B1/49a",
      "b": "B1/46a",
      "color": "#8e5bb5",
      "id": "W29"
    },
    {
      "a": "B1/46e",
      "b": "B1/46f",
      "color": "#8e5bb5",
      "id": "W30"
    },
    {
      "a": "B1/46g",
      "b": "B1/51g",
      "color": "#8e5bb5",
      "id": "W31"
    },
    {
      "a": "B1/46h",
      "b": "B1/30h",
      "color": "#8e5bb5",
      "id": "W32"
    },
    {
      "a": "B1/6a",
      "b": "B1/49j",
      "color": "#c99a00",
      "id": "W33"
    },
    {
      "a": "B1/50j",
      "b": "B2/9a",
      "color": "#7a5a30",
      "id": "W34"
    },
    {
      "a": "B1/R1.52",
      "b": "B2/7a",
      "color": "#7a5a30",
      "id": "W35"
    }
  ]
}
`},{file:`eit_ring.bench.json`,title:`EIT, 4×741 on the test ring`,note:`eight 100 Ω in a ring; Run frame on the Arduino takes the 40 readings, all equal`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "A",
      "rotation": 0,
      "x": 0,
      "y": 0
    },
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B",
      "rotation": 0,
      "x": 24,
      "y": 0
    },
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "PBB",
      "rotation": 0,
      "x": 56,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 10,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 10000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 10000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B/R2.25",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/20f",
          "vdiv": 0.02
        },
        {
          "clip": "B/R2.27",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/50i",
          "vdiv": 0.5
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.00005,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "PBB",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0.6345332519829164,
      "vPos": 0.6319358965076147
    },
    {
      "electrodes": [
        1,
        2,
        3,
        4
      ],
      "id": "ARD1",
      "kind": "arduino",
      "on": true
    }
  ],
  "parts": [
    {
      "actual": {
        "C": 0.000001
      },
      "damaged": false,
      "id": "Cb",
      "params": {
        "C": 0.000001
      },
      "partId": "cap-film",
      "pins": {
        "a": "B/3g",
        "b": "B/5g"
      },
      "rotation": 0,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlim",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/5h",
        "b": "B/10h"
      },
      "rotation": 0,
      "span": 5
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.01
      },
      "damaged": false,
      "id": "Rs",
      "lead": [
        4,
        2
      ],
      "params": {
        "R": 100,
        "tol": 0.01
      },
      "partId": "resistor",
      "pins": {
        "a": "B/20h",
        "b": "B/R2.22"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U5",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/28e",
        "2": "B/29e",
        "3": "B/30e",
        "4": "B/31e",
        "5": "B/31f",
        "6": "B/30f",
        "7": "B/29f",
        "8": "B/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.28",
        "b": "B/R2.28"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.30",
        "b": "B/L2.30"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U6",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/32e",
        "2": "B/33e",
        "3": "B/34e",
        "4": "B/35e",
        "5": "B/35f",
        "6": "B/34f",
        "7": "B/33f",
        "8": "B/32f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.34",
        "b": "B/R2.34"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.34",
        "b": "B/L2.34"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U7",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/40e",
        "2": "B/41e",
        "3": "B/42e",
        "4": "B/43e",
        "5": "B/43f",
        "6": "B/42f",
        "7": "B/41f",
        "8": "B/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.40",
        "b": "B/R2.40"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.41",
        "b": "B/L2.41"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U8",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/48e",
        "2": "B/49e",
        "3": "B/50e",
        "4": "B/51e",
        "5": "B/51f",
        "6": "B/50f",
        "7": "B/49f",
        "8": "B/48f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.48",
        "b": "B/R2.48"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.52",
        "b": "B/L2.52"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1a",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29d",
        "b": "B/30g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/33d",
        "b": "B/34g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 820,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RG",
      "params": {
        "R": 820,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29c",
        "b": "B/33c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/37g",
        "b": "B/37d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/38g",
        "b": "B/38d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2b",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/42a",
        "b": "B/L2.42"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/41d",
        "b": "B/42g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-8
      },
      "damaged": false,
      "id": "Chp",
      "params": {
        "C": 1e-8
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/42h",
        "b": "B/45h"
      },
      "rotation": 0,
      "span": 3
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rhp",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45j",
        "b": "B/R2.45"
      },
      "rotation": 270,
      "span": 2
    },
    {
      "actual": {
        "R": 4700,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlp",
      "params": {
        "R": 4700,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45g",
        "b": "B/45d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "C": 1e-9
      },
      "damaged": false,
      "id": "Clp",
      "params": {
        "C": 1e-9
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/45a",
        "b": "B/L2.45"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rf",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49d",
        "b": "B/50g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 1000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rgnd",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49a",
        "b": "B/L2.49"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U1",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/4e",
        "2": "A/5e",
        "3": "A/6e",
        "4": "A/7e",
        "5": "A/8e",
        "6": "A/9e",
        "7": "A/10e",
        "8": "A/11e",
        "9": "A/11f",
        "10": "A/10f",
        "11": "A/9f",
        "12": "A/8f",
        "13": "A/7f",
        "14": "A/6f",
        "15": "A/5f",
        "16": "A/4f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU1a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.5",
        "b": "A/R2.5"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU1b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.12",
        "b": "A/L2.12"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U2",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/16e",
        "2": "A/17e",
        "3": "A/18e",
        "4": "A/19e",
        "5": "A/20e",
        "6": "A/21e",
        "7": "A/22e",
        "8": "A/23e",
        "9": "A/23f",
        "10": "A/22f",
        "11": "A/21f",
        "12": "A/20f",
        "13": "A/19f",
        "14": "A/18f",
        "15": "A/17f",
        "16": "A/16f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU2a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.17",
        "b": "A/R2.17"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU2b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.24",
        "b": "A/L2.24"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U3",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/28e",
        "2": "A/29e",
        "3": "A/30e",
        "4": "A/31e",
        "5": "A/32e",
        "6": "A/33e",
        "7": "A/34e",
        "8": "A/35e",
        "9": "A/35f",
        "10": "A/34f",
        "11": "A/33f",
        "12": "A/32f",
        "13": "A/31f",
        "14": "A/30f",
        "15": "A/29f",
        "16": "A/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU3a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.29",
        "b": "A/R2.29"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU3b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.36",
        "b": "A/L2.36"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U4",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/40e",
        "2": "A/41e",
        "3": "A/42e",
        "4": "A/43e",
        "5": "A/44e",
        "6": "A/45e",
        "7": "A/46e",
        "8": "A/47e",
        "9": "A/47f",
        "10": "A/46f",
        "11": "A/45f",
        "12": "A/44f",
        "13": "A/43f",
        "14": "A/42f",
        "15": "A/41f",
        "16": "A/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU4a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.41",
        "b": "A/R2.41"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU4b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.48",
        "b": "A/L2.48"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R12",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/49h",
        "b": "A/53h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R23",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/53g",
        "b": "A/57g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R34",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/57h",
        "b": "A/61h"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R45",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/61g",
        "b": "A/61c"
      },
      "rotation": 90,
      "span": 5
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R56",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/61d",
        "b": "A/57d"
      },
      "rotation": 180
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R67",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/57c",
        "b": "A/53c"
      },
      "rotation": 180
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R78",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/53d",
        "b": "A/49d"
      },
      "rotation": 180
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R81",
      "params": {
        "R": 100,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "A/49c",
        "b": "A/49g"
      },
      "rotation": 270,
      "span": 5
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "PBB/post:+",
      "b": "B/R1.61",
      "color": "#d03c32",
      "id": "W1"
    },
    {
      "a": "PBB/post:-",
      "b": "B/L1.61",
      "color": "#2a62b8",
      "id": "W2"
    },
    {
      "a": "B/R2.55",
      "b": "B/L2.55",
      "color": "#222222",
      "id": "W3"
    },
    {
      "a": "FG1/OUT",
      "b": "B/3j",
      "color": "#f08a24",
      "id": "W4"
    },
    {
      "a": "FG1/OUT_GND",
      "b": "B/R2.21",
      "color": "#222222",
      "id": "W5"
    },
    {
      "a": "PBB/post:COM",
      "b": "B/R2.23",
      "color": "#222222",
      "id": "W6"
    },
    {
      "a": "B/29j",
      "b": "B/R1.29",
      "color": "#d03c32",
      "id": "W7"
    },
    {
      "a": "B/31a",
      "b": "B/L1.31",
      "color": "#2a62b8",
      "id": "W8"
    },
    {
      "a": "B/33j",
      "b": "B/R1.33",
      "color": "#d03c32",
      "id": "W9"
    },
    {
      "a": "B/35a",
      "b": "B/L1.35",
      "color": "#2a62b8",
      "id": "W10"
    },
    {
      "a": "B/41j",
      "b": "B/R1.41",
      "color": "#d03c32",
      "id": "W11"
    },
    {
      "a": "B/43a",
      "b": "B/L1.43",
      "color": "#2a62b8",
      "id": "W12"
    },
    {
      "a": "B/49j",
      "b": "B/R1.49",
      "color": "#d03c32",
      "id": "W13"
    },
    {
      "a": "B/51a",
      "b": "B/L1.51",
      "color": "#2a62b8",
      "id": "W14"
    },
    {
      "a": "B/34h",
      "b": "B/37h",
      "color": "#c99a00",
      "id": "W15"
    },
    {
      "a": "B/37b",
      "b": "B/41b",
      "color": "#c99a00",
      "id": "W16"
    },
    {
      "a": "B/30i",
      "b": "B/38i",
      "color": "#c99a00",
      "id": "W17"
    },
    {
      "a": "B/38c",
      "b": "B/42c",
      "color": "#c99a00",
      "id": "W18"
    },
    {
      "a": "B/45c",
      "b": "B/50c",
      "color": "#c99a00",
      "id": "W19"
    },
    {
      "a": "A/4j",
      "b": "A/R1.4",
      "color": "#d03c32",
      "id": "W20"
    },
    {
      "a": "A/9a",
      "b": "A/L2.9",
      "color": "#222222",
      "id": "W21"
    },
    {
      "a": "A/10a",
      "b": "A/L1.10",
      "color": "#2a62b8",
      "id": "W22"
    },
    {
      "a": "A/11a",
      "b": "A/L2.11",
      "color": "#222222",
      "id": "W23"
    },
    {
      "a": "A/16j",
      "b": "A/R1.16",
      "color": "#d03c32",
      "id": "W24"
    },
    {
      "a": "A/21a",
      "b": "A/L2.21",
      "color": "#222222",
      "id": "W25"
    },
    {
      "a": "A/22a",
      "b": "A/L1.22",
      "color": "#2a62b8",
      "id": "W26"
    },
    {
      "a": "A/23a",
      "b": "A/L2.23",
      "color": "#222222",
      "id": "W27"
    },
    {
      "a": "A/28j",
      "b": "A/R1.28",
      "color": "#d03c32",
      "id": "W28"
    },
    {
      "a": "A/33a",
      "b": "A/L2.33",
      "color": "#222222",
      "id": "W29"
    },
    {
      "a": "A/34a",
      "b": "A/L1.34",
      "color": "#2a62b8",
      "id": "W30"
    },
    {
      "a": "A/35a",
      "b": "A/L2.35",
      "color": "#222222",
      "id": "W31"
    },
    {
      "a": "A/40j",
      "b": "A/R1.40",
      "color": "#d03c32",
      "id": "W32"
    },
    {
      "a": "A/45a",
      "b": "A/L2.45",
      "color": "#222222",
      "id": "W33"
    },
    {
      "a": "A/46a",
      "b": "A/L1.46",
      "color": "#2a62b8",
      "id": "W34"
    },
    {
      "a": "A/47a",
      "b": "A/L2.47",
      "color": "#222222",
      "id": "W35"
    },
    {
      "a": "A/R2.3",
      "b": "A/L2.3",
      "color": "#222222",
      "id": "W36"
    },
    {
      "a": "A/4d",
      "b": "A/16d",
      "color": "#911eb4",
      "id": "W37"
    },
    {
      "a": "A/16c",
      "b": "A/28c",
      "color": "#911eb4",
      "id": "W38"
    },
    {
      "a": "A/28b",
      "b": "A/40b",
      "color": "#911eb4",
      "id": "W39"
    },
    {
      "a": "A/40a",
      "b": "A/61b",
      "color": "#911eb4",
      "id": "W40"
    },
    {
      "a": "A/8d",
      "b": "A/20d",
      "color": "#20b5d6",
      "id": "W41"
    },
    {
      "a": "A/20c",
      "b": "A/32c",
      "color": "#20b5d6",
      "id": "W42"
    },
    {
      "a": "A/32b",
      "b": "A/44b",
      "color": "#20b5d6",
      "id": "W43"
    },
    {
      "a": "A/44a",
      "b": "A/57b",
      "color": "#20b5d6",
      "id": "W44"
    },
    {
      "a": "A/5d",
      "b": "A/17d",
      "color": "#f032e6",
      "id": "W45"
    },
    {
      "a": "A/17c",
      "b": "A/29c",
      "color": "#f032e6",
      "id": "W46"
    },
    {
      "a": "A/29b",
      "b": "A/41b",
      "color": "#f032e6",
      "id": "W47"
    },
    {
      "a": "A/41a",
      "b": "A/53b",
      "color": "#f032e6",
      "id": "W48"
    },
    {
      "a": "A/7d",
      "b": "A/19d",
      "color": "#9a6324",
      "id": "W49"
    },
    {
      "a": "A/19c",
      "b": "A/31c",
      "color": "#9a6324",
      "id": "W50"
    },
    {
      "a": "A/31b",
      "b": "A/43b",
      "color": "#9a6324",
      "id": "W51"
    },
    {
      "a": "A/43a",
      "b": "A/49b",
      "color": "#9a6324",
      "id": "W52"
    },
    {
      "a": "A/7g",
      "b": "A/19g",
      "color": "#e6194b",
      "id": "W53"
    },
    {
      "a": "A/19h",
      "b": "A/31h",
      "color": "#e6194b",
      "id": "W54"
    },
    {
      "a": "A/31i",
      "b": "A/43i",
      "color": "#e6194b",
      "id": "W55"
    },
    {
      "a": "A/43j",
      "b": "A/49i",
      "color": "#e6194b",
      "id": "W56"
    },
    {
      "a": "A/6g",
      "b": "A/18g",
      "color": "#3cb44b",
      "id": "W57"
    },
    {
      "a": "A/18h",
      "b": "A/30h",
      "color": "#3cb44b",
      "id": "W58"
    },
    {
      "a": "A/30i",
      "b": "A/42i",
      "color": "#3cb44b",
      "id": "W59"
    },
    {
      "a": "A/42j",
      "b": "A/53i",
      "color": "#3cb44b",
      "id": "W60"
    },
    {
      "a": "A/5g",
      "b": "A/17g",
      "color": "#4363d8",
      "id": "W61"
    },
    {
      "a": "A/17h",
      "b": "A/29h",
      "color": "#4363d8",
      "id": "W62"
    },
    {
      "a": "A/29i",
      "b": "A/41i",
      "color": "#4363d8",
      "id": "W63"
    },
    {
      "a": "A/41j",
      "b": "A/57i",
      "color": "#4363d8",
      "id": "W64"
    },
    {
      "a": "A/8g",
      "b": "A/20g",
      "color": "#f58231",
      "id": "W65"
    },
    {
      "a": "A/20h",
      "b": "A/32h",
      "color": "#f58231",
      "id": "W66"
    },
    {
      "a": "A/32i",
      "b": "A/44i",
      "color": "#f58231",
      "id": "W67"
    },
    {
      "a": "A/44j",
      "b": "A/61i",
      "color": "#f58231",
      "id": "W68"
    },
    {
      "a": "A/9j",
      "b": "ARD1/D2",
      "color": "#8c8c8c",
      "id": "W69"
    },
    {
      "a": "A/10j",
      "b": "ARD1/D3",
      "color": "#8c8c8c",
      "id": "W70"
    },
    {
      "a": "A/11j",
      "b": "ARD1/D4",
      "color": "#8c8c8c",
      "id": "W71"
    },
    {
      "a": "A/21j",
      "b": "ARD1/D5",
      "color": "#8c8c8c",
      "id": "W72"
    },
    {
      "a": "A/22j",
      "b": "ARD1/D6",
      "color": "#8c8c8c",
      "id": "W73"
    },
    {
      "a": "A/23j",
      "b": "ARD1/D7",
      "color": "#8c8c8c",
      "id": "W74"
    },
    {
      "a": "A/33j",
      "b": "ARD1/D8",
      "color": "#8c8c8c",
      "id": "W75"
    },
    {
      "a": "A/34j",
      "b": "ARD1/D9",
      "color": "#8c8c8c",
      "id": "W76"
    },
    {
      "a": "A/35j",
      "b": "ARD1/D10",
      "color": "#8c8c8c",
      "id": "W77"
    },
    {
      "a": "A/45j",
      "b": "ARD1/D11",
      "color": "#8c8c8c",
      "id": "W78"
    },
    {
      "a": "A/46j",
      "b": "ARD1/D12",
      "color": "#8c8c8c",
      "id": "W79"
    },
    {
      "a": "A/47j",
      "b": "ARD1/D13",
      "color": "#8c8c8c",
      "id": "W80"
    },
    {
      "a": "A/R2.7",
      "b": "ARD1/GND",
      "color": "#222222",
      "id": "W81"
    },
    {
      "a": "A/6a",
      "b": "B/10j",
      "color": "#f08a24",
      "id": "W82"
    },
    {
      "a": "A/18a",
      "b": "B/20j",
      "color": "#f08a24",
      "id": "W83"
    },
    {
      "a": "A/30a",
      "b": "B/30a",
      "color": "#2e9e4f",
      "id": "W84"
    },
    {
      "a": "A/42a",
      "b": "B/34a",
      "color": "#8e5bb5",
      "id": "W85"
    },
    {
      "a": "B/R2.24",
      "b": "A/L2.25",
      "color": "#222222",
      "id": "W86"
    },
    {
      "a": "PBB/post:5V",
      "b": "A/R1.58",
      "color": "#d03c32",
      "id": "W87"
    },
    {
      "a": "B/L1.57",
      "b": "A/L1.58",
      "color": "#2a62b8",
      "id": "W88"
    }
  ]
}
`},{file:`eit_tank.bench.json`,title:`EIT, 4×741 on the phantom tank`,note:`in EIT SCAN, scan the uniform tank as baseline, then fill a well with air, water or salt and scan`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "A",
      "rotation": 0,
      "x": 0,
      "y": 0
    },
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B",
      "rotation": 0,
      "x": 24,
      "y": 0
    },
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "PBB",
      "rotation": 0,
      "x": 56,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 10,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 10000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 10000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B/R2.25",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/20f",
          "vdiv": 0.02
        },
        {
          "clip": "B/R2.27",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/50i",
          "vdiv": 0.5
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.00005,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "PBB",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0.6345332519829164,
      "vPos": 0.6319358965076147
    },
    {
      "electrodes": [
        1,
        2,
        3,
        4
      ],
      "id": "ARD1",
      "kind": "arduino",
      "on": true
    },
    {
      "contacts": true,
      "id": "TANK1",
      "kind": "tank",
      "wells": {
        "A": 2,
        "B": 2,
        "C": 2
      }
    }
  ],
  "parts": [
    {
      "actual": {
        "C": 0.000001
      },
      "damaged": false,
      "id": "Cb",
      "params": {
        "C": 0.000001
      },
      "partId": "cap-film",
      "pins": {
        "a": "B/3g",
        "b": "B/5g"
      },
      "rotation": 0,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlim",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/5h",
        "b": "B/10h"
      },
      "rotation": 0,
      "span": 5
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.01
      },
      "damaged": false,
      "id": "Rs",
      "lead": [
        4,
        2
      ],
      "params": {
        "R": 100,
        "tol": 0.01
      },
      "partId": "resistor",
      "pins": {
        "a": "B/20h",
        "b": "B/R2.22"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U5",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/28e",
        "2": "B/29e",
        "3": "B/30e",
        "4": "B/31e",
        "5": "B/31f",
        "6": "B/30f",
        "7": "B/29f",
        "8": "B/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.28",
        "b": "B/R2.28"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.30",
        "b": "B/L2.30"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U6",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/32e",
        "2": "B/33e",
        "3": "B/34e",
        "4": "B/35e",
        "5": "B/35f",
        "6": "B/34f",
        "7": "B/33f",
        "8": "B/32f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.34",
        "b": "B/R2.34"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.34",
        "b": "B/L2.34"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U7",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/40e",
        "2": "B/41e",
        "3": "B/42e",
        "4": "B/43e",
        "5": "B/43f",
        "6": "B/42f",
        "7": "B/41f",
        "8": "B/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.40",
        "b": "B/R2.40"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.41",
        "b": "B/L2.41"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U8",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/48e",
        "2": "B/49e",
        "3": "B/50e",
        "4": "B/51e",
        "5": "B/51f",
        "6": "B/50f",
        "7": "B/49f",
        "8": "B/48f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.48",
        "b": "B/R2.48"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.52",
        "b": "B/L2.52"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1a",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29d",
        "b": "B/30g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/33d",
        "b": "B/34g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 820,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RG",
      "params": {
        "R": 820,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29c",
        "b": "B/33c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/37g",
        "b": "B/37d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/38g",
        "b": "B/38d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2b",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/42a",
        "b": "B/L2.42"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/41d",
        "b": "B/42g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-8
      },
      "damaged": false,
      "id": "Chp",
      "params": {
        "C": 1e-8
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/42h",
        "b": "B/45h"
      },
      "rotation": 0,
      "span": 3
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rhp",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45j",
        "b": "B/R2.45"
      },
      "rotation": 270,
      "span": 2
    },
    {
      "actual": {
        "R": 4700,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlp",
      "params": {
        "R": 4700,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45g",
        "b": "B/45d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "C": 1e-9
      },
      "damaged": false,
      "id": "Clp",
      "params": {
        "C": 1e-9
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/45a",
        "b": "B/L2.45"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rf",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49d",
        "b": "B/50g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 1000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rgnd",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49a",
        "b": "B/L2.49"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U1",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/4e",
        "2": "A/5e",
        "3": "A/6e",
        "4": "A/7e",
        "5": "A/8e",
        "6": "A/9e",
        "7": "A/10e",
        "8": "A/11e",
        "9": "A/11f",
        "10": "A/10f",
        "11": "A/9f",
        "12": "A/8f",
        "13": "A/7f",
        "14": "A/6f",
        "15": "A/5f",
        "16": "A/4f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU1a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.5",
        "b": "A/R2.5"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU1b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.12",
        "b": "A/L2.12"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U2",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/16e",
        "2": "A/17e",
        "3": "A/18e",
        "4": "A/19e",
        "5": "A/20e",
        "6": "A/21e",
        "7": "A/22e",
        "8": "A/23e",
        "9": "A/23f",
        "10": "A/22f",
        "11": "A/21f",
        "12": "A/20f",
        "13": "A/19f",
        "14": "A/18f",
        "15": "A/17f",
        "16": "A/16f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU2a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.17",
        "b": "A/R2.17"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU2b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.24",
        "b": "A/L2.24"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U3",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/28e",
        "2": "A/29e",
        "3": "A/30e",
        "4": "A/31e",
        "5": "A/32e",
        "6": "A/33e",
        "7": "A/34e",
        "8": "A/35e",
        "9": "A/35f",
        "10": "A/34f",
        "11": "A/33f",
        "12": "A/32f",
        "13": "A/31f",
        "14": "A/30f",
        "15": "A/29f",
        "16": "A/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU3a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.29",
        "b": "A/R2.29"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU3b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.36",
        "b": "A/L2.36"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "Ron": 125
      },
      "damaged": false,
      "id": "U4",
      "params": {
        "Ron": 125
      },
      "partId": "cd4051b",
      "pins": {
        "1": "A/40e",
        "2": "A/41e",
        "3": "A/42e",
        "4": "A/43e",
        "5": "A/44e",
        "6": "A/45e",
        "7": "A/46e",
        "8": "A/47e",
        "9": "A/47f",
        "10": "A/46f",
        "11": "A/45f",
        "12": "A/44f",
        "13": "A/43f",
        "14": "A/42f",
        "15": "A/41f",
        "16": "A/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU4a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/R1.41",
        "b": "A/R2.41"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU4b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "A/L1.48",
        "b": "A/L2.48"
      },
      "rotation": 270,
      "span": 1
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "PBB/post:+",
      "b": "B/R1.61",
      "color": "#d03c32",
      "id": "W1"
    },
    {
      "a": "PBB/post:-",
      "b": "B/L1.61",
      "color": "#2a62b8",
      "id": "W2"
    },
    {
      "a": "B/R2.55",
      "b": "B/L2.55",
      "color": "#222222",
      "id": "W3"
    },
    {
      "a": "FG1/OUT",
      "b": "B/3j",
      "color": "#f08a24",
      "id": "W4"
    },
    {
      "a": "FG1/OUT_GND",
      "b": "B/R2.21",
      "color": "#222222",
      "id": "W5"
    },
    {
      "a": "PBB/post:COM",
      "b": "B/R2.23",
      "color": "#222222",
      "id": "W6"
    },
    {
      "a": "B/29j",
      "b": "B/R1.29",
      "color": "#d03c32",
      "id": "W7"
    },
    {
      "a": "B/31a",
      "b": "B/L1.31",
      "color": "#2a62b8",
      "id": "W8"
    },
    {
      "a": "B/33j",
      "b": "B/R1.33",
      "color": "#d03c32",
      "id": "W9"
    },
    {
      "a": "B/35a",
      "b": "B/L1.35",
      "color": "#2a62b8",
      "id": "W10"
    },
    {
      "a": "B/41j",
      "b": "B/R1.41",
      "color": "#d03c32",
      "id": "W11"
    },
    {
      "a": "B/43a",
      "b": "B/L1.43",
      "color": "#2a62b8",
      "id": "W12"
    },
    {
      "a": "B/49j",
      "b": "B/R1.49",
      "color": "#d03c32",
      "id": "W13"
    },
    {
      "a": "B/51a",
      "b": "B/L1.51",
      "color": "#2a62b8",
      "id": "W14"
    },
    {
      "a": "B/34h",
      "b": "B/37h",
      "color": "#c99a00",
      "id": "W15"
    },
    {
      "a": "B/37b",
      "b": "B/41b",
      "color": "#c99a00",
      "id": "W16"
    },
    {
      "a": "B/30i",
      "b": "B/38i",
      "color": "#c99a00",
      "id": "W17"
    },
    {
      "a": "B/38c",
      "b": "B/42c",
      "color": "#c99a00",
      "id": "W18"
    },
    {
      "a": "B/45c",
      "b": "B/50c",
      "color": "#c99a00",
      "id": "W19"
    },
    {
      "a": "A/4j",
      "b": "A/R1.4",
      "color": "#d03c32",
      "id": "W20"
    },
    {
      "a": "A/9a",
      "b": "A/L2.9",
      "color": "#222222",
      "id": "W21"
    },
    {
      "a": "A/10a",
      "b": "A/L1.10",
      "color": "#2a62b8",
      "id": "W22"
    },
    {
      "a": "A/11a",
      "b": "A/L2.11",
      "color": "#222222",
      "id": "W23"
    },
    {
      "a": "A/16j",
      "b": "A/R1.16",
      "color": "#d03c32",
      "id": "W24"
    },
    {
      "a": "A/21a",
      "b": "A/L2.21",
      "color": "#222222",
      "id": "W25"
    },
    {
      "a": "A/22a",
      "b": "A/L1.22",
      "color": "#2a62b8",
      "id": "W26"
    },
    {
      "a": "A/23a",
      "b": "A/L2.23",
      "color": "#222222",
      "id": "W27"
    },
    {
      "a": "A/28j",
      "b": "A/R1.28",
      "color": "#d03c32",
      "id": "W28"
    },
    {
      "a": "A/33a",
      "b": "A/L2.33",
      "color": "#222222",
      "id": "W29"
    },
    {
      "a": "A/34a",
      "b": "A/L1.34",
      "color": "#2a62b8",
      "id": "W30"
    },
    {
      "a": "A/35a",
      "b": "A/L2.35",
      "color": "#222222",
      "id": "W31"
    },
    {
      "a": "A/40j",
      "b": "A/R1.40",
      "color": "#d03c32",
      "id": "W32"
    },
    {
      "a": "A/45a",
      "b": "A/L2.45",
      "color": "#222222",
      "id": "W33"
    },
    {
      "a": "A/46a",
      "b": "A/L1.46",
      "color": "#2a62b8",
      "id": "W34"
    },
    {
      "a": "A/47a",
      "b": "A/L2.47",
      "color": "#222222",
      "id": "W35"
    },
    {
      "a": "A/R2.3",
      "b": "A/L2.3",
      "color": "#222222",
      "id": "W36"
    },
    {
      "a": "A/4d",
      "b": "A/16d",
      "color": "#911eb4",
      "id": "W37"
    },
    {
      "a": "A/16c",
      "b": "A/28c",
      "color": "#911eb4",
      "id": "W38"
    },
    {
      "a": "A/28b",
      "b": "A/40b",
      "color": "#911eb4",
      "id": "W39"
    },
    {
      "a": "A/40a",
      "b": "A/61b",
      "color": "#911eb4",
      "id": "W40"
    },
    {
      "a": "A/8d",
      "b": "A/20d",
      "color": "#20b5d6",
      "id": "W41"
    },
    {
      "a": "A/20c",
      "b": "A/32c",
      "color": "#20b5d6",
      "id": "W42"
    },
    {
      "a": "A/32b",
      "b": "A/44b",
      "color": "#20b5d6",
      "id": "W43"
    },
    {
      "a": "A/44a",
      "b": "A/57b",
      "color": "#20b5d6",
      "id": "W44"
    },
    {
      "a": "A/5d",
      "b": "A/17d",
      "color": "#f032e6",
      "id": "W45"
    },
    {
      "a": "A/17c",
      "b": "A/29c",
      "color": "#f032e6",
      "id": "W46"
    },
    {
      "a": "A/29b",
      "b": "A/41b",
      "color": "#f032e6",
      "id": "W47"
    },
    {
      "a": "A/41a",
      "b": "A/53b",
      "color": "#f032e6",
      "id": "W48"
    },
    {
      "a": "A/7d",
      "b": "A/19d",
      "color": "#9a6324",
      "id": "W49"
    },
    {
      "a": "A/19c",
      "b": "A/31c",
      "color": "#9a6324",
      "id": "W50"
    },
    {
      "a": "A/31b",
      "b": "A/43b",
      "color": "#9a6324",
      "id": "W51"
    },
    {
      "a": "A/43a",
      "b": "A/49b",
      "color": "#9a6324",
      "id": "W52"
    },
    {
      "a": "A/7g",
      "b": "A/19g",
      "color": "#e6194b",
      "id": "W53"
    },
    {
      "a": "A/19h",
      "b": "A/31h",
      "color": "#e6194b",
      "id": "W54"
    },
    {
      "a": "A/31i",
      "b": "A/43i",
      "color": "#e6194b",
      "id": "W55"
    },
    {
      "a": "A/43j",
      "b": "A/49i",
      "color": "#e6194b",
      "id": "W56"
    },
    {
      "a": "A/6g",
      "b": "A/18g",
      "color": "#3cb44b",
      "id": "W57"
    },
    {
      "a": "A/18h",
      "b": "A/30h",
      "color": "#3cb44b",
      "id": "W58"
    },
    {
      "a": "A/30i",
      "b": "A/42i",
      "color": "#3cb44b",
      "id": "W59"
    },
    {
      "a": "A/42j",
      "b": "A/53i",
      "color": "#3cb44b",
      "id": "W60"
    },
    {
      "a": "A/5g",
      "b": "A/17g",
      "color": "#4363d8",
      "id": "W61"
    },
    {
      "a": "A/17h",
      "b": "A/29h",
      "color": "#4363d8",
      "id": "W62"
    },
    {
      "a": "A/29i",
      "b": "A/41i",
      "color": "#4363d8",
      "id": "W63"
    },
    {
      "a": "A/41j",
      "b": "A/57i",
      "color": "#4363d8",
      "id": "W64"
    },
    {
      "a": "A/8g",
      "b": "A/20g",
      "color": "#f58231",
      "id": "W65"
    },
    {
      "a": "A/20h",
      "b": "A/32h",
      "color": "#f58231",
      "id": "W66"
    },
    {
      "a": "A/32i",
      "b": "A/44i",
      "color": "#f58231",
      "id": "W67"
    },
    {
      "a": "A/44j",
      "b": "A/61i",
      "color": "#f58231",
      "id": "W68"
    },
    {
      "a": "A/9j",
      "b": "ARD1/D2",
      "color": "#8c8c8c",
      "id": "W69"
    },
    {
      "a": "A/10j",
      "b": "ARD1/D3",
      "color": "#8c8c8c",
      "id": "W70"
    },
    {
      "a": "A/11j",
      "b": "ARD1/D4",
      "color": "#8c8c8c",
      "id": "W71"
    },
    {
      "a": "A/21j",
      "b": "ARD1/D5",
      "color": "#8c8c8c",
      "id": "W72"
    },
    {
      "a": "A/22j",
      "b": "ARD1/D6",
      "color": "#8c8c8c",
      "id": "W73"
    },
    {
      "a": "A/23j",
      "b": "ARD1/D7",
      "color": "#8c8c8c",
      "id": "W74"
    },
    {
      "a": "A/33j",
      "b": "ARD1/D8",
      "color": "#8c8c8c",
      "id": "W75"
    },
    {
      "a": "A/34j",
      "b": "ARD1/D9",
      "color": "#8c8c8c",
      "id": "W76"
    },
    {
      "a": "A/35j",
      "b": "ARD1/D10",
      "color": "#8c8c8c",
      "id": "W77"
    },
    {
      "a": "A/45j",
      "b": "ARD1/D11",
      "color": "#8c8c8c",
      "id": "W78"
    },
    {
      "a": "A/46j",
      "b": "ARD1/D12",
      "color": "#8c8c8c",
      "id": "W79"
    },
    {
      "a": "A/47j",
      "b": "ARD1/D13",
      "color": "#8c8c8c",
      "id": "W80"
    },
    {
      "a": "A/R2.7",
      "b": "ARD1/GND",
      "color": "#222222",
      "id": "W81"
    },
    {
      "a": "A/6a",
      "b": "B/10j",
      "color": "#f08a24",
      "id": "W82"
    },
    {
      "a": "A/18a",
      "b": "B/20j",
      "color": "#f08a24",
      "id": "W83"
    },
    {
      "a": "A/30a",
      "b": "B/30a",
      "color": "#2e9e4f",
      "id": "W84"
    },
    {
      "a": "A/42a",
      "b": "B/34a",
      "color": "#8e5bb5",
      "id": "W85"
    },
    {
      "a": "B/R2.24",
      "b": "A/L2.25",
      "color": "#222222",
      "id": "W86"
    },
    {
      "a": "PBB/post:5V",
      "b": "A/R1.58",
      "color": "#d03c32",
      "id": "W87"
    },
    {
      "a": "B/L1.57",
      "b": "A/L1.58",
      "color": "#2a62b8",
      "id": "W88"
    },
    {
      "a": "A/49j",
      "b": "TANK1/E1",
      "color": "#7a5a30",
      "id": "W89"
    },
    {
      "a": "A/53j",
      "b": "TANK1/E2",
      "color": "#7a5a30",
      "id": "W90"
    },
    {
      "a": "A/57j",
      "b": "TANK1/E3",
      "color": "#7a5a30",
      "id": "W91"
    },
    {
      "a": "A/61j",
      "b": "TANK1/E4",
      "color": "#7a5a30",
      "id": "W92"
    },
    {
      "a": "A/61a",
      "b": "TANK1/E5",
      "color": "#7a5a30",
      "id": "W93"
    },
    {
      "a": "A/57a",
      "b": "TANK1/E6",
      "color": "#7a5a30",
      "id": "W94"
    },
    {
      "a": "A/53a",
      "b": "TANK1/E7",
      "color": "#7a5a30",
      "id": "W95"
    },
    {
      "a": "A/49a",
      "b": "TANK1/E8",
      "color": "#7a5a30",
      "id": "W96"
    }
  ]
}
`},{file:`eit_b2_gain.bench.json`,title:`EIT board B, gain check`,note:`generator at 1 V pp, TP2 into MEAS+, MEAS− to ground: TP4 about 2.35 V pp`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B",
      "rotation": 0,
      "x": 0,
      "y": 0
    },
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "PBB",
      "rotation": 0,
      "x": 32,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 10,
      "ampPull": false,
      "att": true,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 10000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 10000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B/R2.25",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/20f",
          "vdiv": 0.005
        },
        {
          "clip": "B/R2.27",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/50i",
          "vdiv": 0.5
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.00005,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "PBB",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0.6345332519829164,
      "vPos": 0.6319358965076147
    }
  ],
  "parts": [
    {
      "actual": {
        "C": 0.000001
      },
      "damaged": false,
      "id": "Cb",
      "params": {
        "C": 0.000001
      },
      "partId": "cap-film",
      "pins": {
        "a": "B/3g",
        "b": "B/5g"
      },
      "rotation": 0,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlim",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/5h",
        "b": "B/10h"
      },
      "rotation": 0,
      "span": 5
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.01
      },
      "damaged": false,
      "id": "Rs",
      "lead": [
        4,
        2
      ],
      "params": {
        "R": 100,
        "tol": 0.01
      },
      "partId": "resistor",
      "pins": {
        "a": "B/20h",
        "b": "B/R2.22"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U5",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/28e",
        "2": "B/29e",
        "3": "B/30e",
        "4": "B/31e",
        "5": "B/31f",
        "6": "B/30f",
        "7": "B/29f",
        "8": "B/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.28",
        "b": "B/R2.28"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.30",
        "b": "B/L2.30"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U6",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/32e",
        "2": "B/33e",
        "3": "B/34e",
        "4": "B/35e",
        "5": "B/35f",
        "6": "B/34f",
        "7": "B/33f",
        "8": "B/32f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.34",
        "b": "B/R2.34"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.34",
        "b": "B/L2.34"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U7",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/40e",
        "2": "B/41e",
        "3": "B/42e",
        "4": "B/43e",
        "5": "B/43f",
        "6": "B/42f",
        "7": "B/41f",
        "8": "B/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.40",
        "b": "B/R2.40"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.41",
        "b": "B/L2.41"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U8",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/48e",
        "2": "B/49e",
        "3": "B/50e",
        "4": "B/51e",
        "5": "B/51f",
        "6": "B/50f",
        "7": "B/49f",
        "8": "B/48f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.48",
        "b": "B/R2.48"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.52",
        "b": "B/L2.52"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1a",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29d",
        "b": "B/30g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/33d",
        "b": "B/34g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 820,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RG",
      "params": {
        "R": 820,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29c",
        "b": "B/33c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/37g",
        "b": "B/37d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/38g",
        "b": "B/38d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2b",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/42a",
        "b": "B/L2.42"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/41d",
        "b": "B/42g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-8
      },
      "damaged": false,
      "id": "Chp",
      "params": {
        "C": 1e-8
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/42h",
        "b": "B/45h"
      },
      "rotation": 0,
      "span": 3
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rhp",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45j",
        "b": "B/R2.45"
      },
      "rotation": 270,
      "span": 2
    },
    {
      "actual": {
        "R": 4700,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlp",
      "params": {
        "R": 4700,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45g",
        "b": "B/45d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "C": 1e-9
      },
      "damaged": false,
      "id": "Clp",
      "params": {
        "C": 1e-9
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/45a",
        "b": "B/L2.45"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rf",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49d",
        "b": "B/50g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 1000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rgnd",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49a",
        "b": "B/L2.49"
      },
      "rotation": 90,
      "span": 2
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "PBB/post:+",
      "b": "B/R1.61",
      "color": "#d03c32",
      "id": "W1"
    },
    {
      "a": "PBB/post:-",
      "b": "B/L1.61",
      "color": "#2a62b8",
      "id": "W2"
    },
    {
      "a": "B/R2.55",
      "b": "B/L2.55",
      "color": "#222222",
      "id": "W3"
    },
    {
      "a": "FG1/OUT",
      "b": "B/3j",
      "color": "#f08a24",
      "id": "W4"
    },
    {
      "a": "FG1/OUT_GND",
      "b": "B/R2.21",
      "color": "#222222",
      "id": "W5"
    },
    {
      "a": "PBB/post:COM",
      "b": "B/R2.23",
      "color": "#222222",
      "id": "W6"
    },
    {
      "a": "B/29j",
      "b": "B/R1.29",
      "color": "#d03c32",
      "id": "W7"
    },
    {
      "a": "B/31a",
      "b": "B/L1.31",
      "color": "#2a62b8",
      "id": "W8"
    },
    {
      "a": "B/33j",
      "b": "B/R1.33",
      "color": "#d03c32",
      "id": "W9"
    },
    {
      "a": "B/35a",
      "b": "B/L1.35",
      "color": "#2a62b8",
      "id": "W10"
    },
    {
      "a": "B/41j",
      "b": "B/R1.41",
      "color": "#d03c32",
      "id": "W11"
    },
    {
      "a": "B/43a",
      "b": "B/L1.43",
      "color": "#2a62b8",
      "id": "W12"
    },
    {
      "a": "B/49j",
      "b": "B/R1.49",
      "color": "#d03c32",
      "id": "W13"
    },
    {
      "a": "B/51a",
      "b": "B/L1.51",
      "color": "#2a62b8",
      "id": "W14"
    },
    {
      "a": "B/34h",
      "b": "B/37h",
      "color": "#c99a00",
      "id": "W15"
    },
    {
      "a": "B/37b",
      "b": "B/41b",
      "color": "#c99a00",
      "id": "W16"
    },
    {
      "a": "B/30i",
      "b": "B/38i",
      "color": "#c99a00",
      "id": "W17"
    },
    {
      "a": "B/38c",
      "b": "B/42c",
      "color": "#c99a00",
      "id": "W18"
    },
    {
      "a": "B/45c",
      "b": "B/50c",
      "color": "#c99a00",
      "id": "W19"
    },
    {
      "a": "B/10j",
      "b": "B/20j",
      "color": "#f08a24",
      "id": "W20"
    },
    {
      "a": "B/20g",
      "b": "B/30b",
      "color": "#2e9e4f",
      "id": "W21"
    },
    {
      "a": "B/34b",
      "b": "B/L2.36",
      "color": "#222222",
      "id": "W22"
    }
  ]
}
`},{file:`eit_b2_cm.bench.json`,title:`EIT board B, common-mode check`,note:`both in-amp inputs on TP2: TP4 should stay under 20 mV pp`,text:`{
  "boards": [
    {
      "geometry": {
        "preset": "full830",
        "railsPerSide": 2,
        "rows": 63,
        "splitRails": false
      },
      "id": "B",
      "rotation": 0,
      "x": 0,
      "y": 0
    },
    {
      "geometry": {
        "preset": "pbb509",
        "railsPerSide": 2,
        "rows": 34,
        "splitRails": false
      },
      "id": "PBB",
      "rotation": 0,
      "x": 32,
      "y": 0
    }
  ],
  "ideal": false,
  "instruments": [
    {
      "error": {
        "gain": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        },
        "offset": {
          "DCA:0.0002": 0,
          "DCA:0.002": 0,
          "DCA:0.02": 0,
          "DCA:0.2": 0,
          "DCV:0.2": 0,
          "DCV:1000": 0,
          "DCV:2": 0,
          "DCV:20": 0,
          "DCV:200": 0,
          "DIODE:2": 0,
          "OHM:200": 0,
          "OHM:2000": 0,
          "OHM:20000": 0,
          "OHM:200000": 0,
          "OHM:2000000": 0,
          "OHM:20000000": 0
        }
      },
      "fuseBlown": false,
      "id": "DMM1",
      "kind": "dmm",
      "leads": {
        "black": null,
        "red": null
      },
      "mode": "DCV",
      "range": "auto",
      "redJack": "VOhm"
    },
    {
      "amp": 10,
      "ampPull": false,
      "att": false,
      "cmos": 5,
      "cmosPull": false,
      "duty": 0.5,
      "dutyPull": false,
      "freq": 10000,
      "id": "FG1",
      "kind": "fgen",
      "offset": 0,
      "offsetPull": false,
      "on": true,
      "range": 10000,
      "wave": "sine"
    },
    {
      "ch": [
        {
          "clip": "B/R2.25",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/20f",
          "vdiv": 0.02
        },
        {
          "clip": "B/R2.27",
          "on": true,
          "pos": 0,
          "probe": 10,
          "tip": "B/50i",
          "vdiv": 0.01
        }
      ],
      "id": "SCOPE1",
      "kind": "scope",
      "mode": "YT",
      "run": true,
      "sdiv": 0.00005,
      "trigger": {
        "auto": true,
        "level": 0,
        "slope": "rise",
        "source": 0
      }
    },
    {
      "board": "PBB",
      "id": "PBB1",
      "kind": "pbb509",
      "on": true,
      "vNeg": 0.6345332519829164,
      "vPos": 0.6319358965076147
    }
  ],
  "parts": [
    {
      "actual": {
        "C": 0.000001
      },
      "damaged": false,
      "id": "Cb",
      "params": {
        "C": 0.000001
      },
      "partId": "cap-film",
      "pins": {
        "a": "B/3g",
        "b": "B/5g"
      },
      "rotation": 0,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlim",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/5h",
        "b": "B/10h"
      },
      "rotation": 0,
      "span": 5
    },
    {
      "actual": {
        "R": 100,
        "tol": 0.01
      },
      "damaged": false,
      "id": "Rs",
      "lead": [
        4,
        2
      ],
      "params": {
        "R": 100,
        "tol": 0.01
      },
      "partId": "resistor",
      "pins": {
        "a": "B/20h",
        "b": "B/R2.22"
      },
      "rotation": 0
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U5",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/28e",
        "2": "B/29e",
        "3": "B/30e",
        "4": "B/31e",
        "5": "B/31f",
        "6": "B/30f",
        "7": "B/29f",
        "8": "B/28f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.28",
        "b": "B/R2.28"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU5b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.30",
        "b": "B/L2.30"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U6",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/32e",
        "2": "B/33e",
        "3": "B/34e",
        "4": "B/35e",
        "5": "B/35f",
        "6": "B/34f",
        "7": "B/33f",
        "8": "B/32f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.34",
        "b": "B/R2.34"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU6b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.34",
        "b": "B/L2.34"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U7",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/40e",
        "2": "B/41e",
        "3": "B/42e",
        "4": "B/43e",
        "5": "B/43f",
        "6": "B/42f",
        "7": "B/41f",
        "8": "B/40f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.40",
        "b": "B/R2.40"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU7b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.41",
        "b": "B/L2.41"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {},
      "damaged": false,
      "id": "U8",
      "params": {},
      "partId": "lm741",
      "pins": {
        "1": "B/48e",
        "2": "B/49e",
        "3": "B/50e",
        "4": "B/51e",
        "5": "B/51f",
        "6": "B/50f",
        "7": "B/49f",
        "8": "B/48f"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8a",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/R1.48",
        "b": "B/R2.48"
      },
      "rotation": 90,
      "span": 1
    },
    {
      "actual": {
        "C": 1e-7
      },
      "damaged": false,
      "id": "CU8b",
      "params": {
        "C": 1e-7
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/L1.52",
        "b": "B/L2.52"
      },
      "rotation": 270,
      "span": 1
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1a",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29d",
        "b": "B/30g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R1b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/33d",
        "b": "B/34g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 820,
        "tol": 0.05
      },
      "damaged": false,
      "id": "RG",
      "params": {
        "R": 820,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/29c",
        "b": "B/33c"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/37g",
        "b": "B/37d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2a",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/38g",
        "b": "B/38d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R2b",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/42a",
        "b": "B/L2.42"
      },
      "rotation": 90,
      "span": 2
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "R3b",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/41d",
        "b": "B/42g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "C": 1e-8
      },
      "damaged": false,
      "id": "Chp",
      "params": {
        "C": 1e-8
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/42h",
        "b": "B/45h"
      },
      "rotation": 0,
      "span": 3
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rhp",
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45j",
        "b": "B/R2.45"
      },
      "rotation": 270,
      "span": 2
    },
    {
      "actual": {
        "R": 4700,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rlp",
      "params": {
        "R": 4700,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/45g",
        "b": "B/45d"
      },
      "rotation": 90
    },
    {
      "actual": {
        "C": 1e-9
      },
      "damaged": false,
      "id": "Clp",
      "params": {
        "C": 1e-9
      },
      "partId": "cap-ceramic",
      "pins": {
        "a": "B/45a",
        "b": "B/L2.45"
      },
      "rotation": 90
    },
    {
      "actual": {
        "R": 10000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rf",
      "lead": [
        4,
        1
      ],
      "params": {
        "R": 10000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49d",
        "b": "B/50g"
      },
      "rotation": 0
    },
    {
      "actual": {
        "R": 1000,
        "tol": 0.05
      },
      "damaged": false,
      "id": "Rgnd",
      "params": {
        "R": 1000,
        "tol": 0.05
      },
      "partId": "resistor",
      "pins": {
        "a": "B/49a",
        "b": "B/L2.49"
      },
      "rotation": 90,
      "span": 2
    }
  ],
  "version": 1,
  "wires": [
    {
      "a": "PBB/post:+",
      "b": "B/R1.61",
      "color": "#d03c32",
      "id": "W1"
    },
    {
      "a": "PBB/post:-",
      "b": "B/L1.61",
      "color": "#2a62b8",
      "id": "W2"
    },
    {
      "a": "B/R2.55",
      "b": "B/L2.55",
      "color": "#222222",
      "id": "W3"
    },
    {
      "a": "FG1/OUT",
      "b": "B/3j",
      "color": "#f08a24",
      "id": "W4"
    },
    {
      "a": "FG1/OUT_GND",
      "b": "B/R2.21",
      "color": "#222222",
      "id": "W5"
    },
    {
      "a": "PBB/post:COM",
      "b": "B/R2.23",
      "color": "#222222",
      "id": "W6"
    },
    {
      "a": "B/29j",
      "b": "B/R1.29",
      "color": "#d03c32",
      "id": "W7"
    },
    {
      "a": "B/31a",
      "b": "B/L1.31",
      "color": "#2a62b8",
      "id": "W8"
    },
    {
      "a": "B/33j",
      "b": "B/R1.33",
      "color": "#d03c32",
      "id": "W9"
    },
    {
      "a": "B/35a",
      "b": "B/L1.35",
      "color": "#2a62b8",
      "id": "W10"
    },
    {
      "a": "B/41j",
      "b": "B/R1.41",
      "color": "#d03c32",
      "id": "W11"
    },
    {
      "a": "B/43a",
      "b": "B/L1.43",
      "color": "#2a62b8",
      "id": "W12"
    },
    {
      "a": "B/49j",
      "b": "B/R1.49",
      "color": "#d03c32",
      "id": "W13"
    },
    {
      "a": "B/51a",
      "b": "B/L1.51",
      "color": "#2a62b8",
      "id": "W14"
    },
    {
      "a": "B/34h",
      "b": "B/37h",
      "color": "#c99a00",
      "id": "W15"
    },
    {
      "a": "B/37b",
      "b": "B/41b",
      "color": "#c99a00",
      "id": "W16"
    },
    {
      "a": "B/30i",
      "b": "B/38i",
      "color": "#c99a00",
      "id": "W17"
    },
    {
      "a": "B/38c",
      "b": "B/42c",
      "color": "#c99a00",
      "id": "W18"
    },
    {
      "a": "B/45c",
      "b": "B/50c",
      "color": "#c99a00",
      "id": "W19"
    },
    {
      "a": "B/10j",
      "b": "B/20j",
      "color": "#f08a24",
      "id": "W20"
    },
    {
      "a": "B/20g",
      "b": "B/30b",
      "color": "#2e9e4f",
      "id": "W21"
    },
    {
      "a": "B/34b",
      "b": "B/20i",
      "color": "#8e5bb5",
      "id": "W22"
    }
  ]
}
`}].map(e=>({...e,note:bw[e.file]??e.note})),...yw],Xw=/^(goforgold|eit_)/,Zw=new Set(yw.map(e=>e.file));function Qw(e){return e.startsWith(`lab`)?`Labs`:Xw.test(e)||Zw.has(e)?`Projects`:`Circuits`}function $w(e){return[`Labs`,`Circuits`,`Projects`].map(t=>({name:t,items:e.filter(e=>Qw(e.file)===t)})).filter(e=>e.items.length>0)}var eT=(e,t,n)=>({op:`addBoard`,preset:e,at:{x:t,y:n}}),$=(e,t,n=0)=>({op:`addPart`,partId:e,pin1:t,rotation:n}),tT=(e,t,n)=>({op:`wire`,a:e,b:t,color:n}),nT={parts:[eT(`half400`,6,6),eT(`half400`,36,6),$(`battery-9v`,`B1/4j`),$(`resistor`,`B1/4g`),$(`led-red`,`B1/8h`),tT(`B1/9i`,`B1/7i`,`black`),{op:`setParam`,id:`R1`,name:`R`,value:470},$(`resistor`,`B1/12b`),$(`resistor`,`B1/12d`),{op:`setParam`,id:`R2`,name:`R`,value:4700},{op:`setParam`,id:`R3`,name:`tol`,value:.01},{op:`setParam`,id:`R3`,name:`R`,value:1e4},$(`cap-ceramic`,`B1/12g`),$(`cap-film`,`B1/12i`),$(`cap-electrolytic`,`B1/20b`),$(`1n4001`,`B1/20e`),$(`inductor`,`B1/20g`),$(`1n4007`,`B1/20i`),tT(`B1/16a`,`B1/20a`,`yellow`),$(`battery-aa`,`B2/4j`),$(`bulb`,`B2/4g`),tT(`B2/6i`,`B2/7i`,`blue`),$(`led-red`,`B2/11a`),$(`led-yellow`,`B2/11d`),$(`led-green`,`B2/11g`),$(`led-blue`,`B2/11j`),$(`led-white`,`B2/15a`),$(`led-rgb-cc`,`B2/15d`),$(`led-bicolor`,`B2/15g`),$(`trimmer`,`B2/19b`),$(`panel-pot`,`B2/19g`),$(`toggle-spst`,`B2/23a`),$(`toggle-spdt`,`B2/23d`),$(`toggle-3pos`,`B2/23g`),$(`pushbutton`,`B2/23j`),$(`tactile`,`B2/26a`),$(`dip-switch-4`,`B2/26e`)],boards:[eT(`full830`,0,0),eT(`pbb509`,30,0)]},rT=[eT(`full830`,30,4),$(`resistor`,`B1/10c`),{op:`setParam`,id:`R1`,name:`R`,value:100},tT(`SUP1/A+`,`B1/10a`,`red`),tT(`SUP1/A-`,`B1/14a`,`black`),{op:`setLead`,id:`DMM1`,lead:`red`,to:`B1/10b`},{op:`setLead`,id:`DMM1`,lead:`black`,to:`B1/14b`}];function iT(e){let t={lab1:`lab1_220`,opamp:`lm741_inverting`}[e]??e,n=Yw.find(e=>e.file===`${t}.bench.json`);if(n)Cm(n.text,n.title,n.note);else if(e===`examples`)Wp.value=!0;else if(e===`supply`){for(let e of rT)if(q(e)!==null)break;fm(`SUP1`,`supply`,e=>{e.on=!0,e.out.A.v=5,e.out.A.iLim=.02})}else for(let t of nT[e]??[])if(q(t)!==null)break}var aT=6.6,oT=24,sT=6;function cT(e){return Math.ceil(e.length*aT+oT)}function lT(e,t){let n=e;if(n.length===0)return{chips:[],summary:null,all:n};if(n.reduce((e,t)=>e+cT(t.label),0)+sT*(n.length-1)<=t||n.length===1)return{chips:n,summary:null,all:n};let r=`⚠ ${n.length} warnings`;return{chips:[],summary:cT(r)<=t?r:`⚠ ${n.length}`,all:n}}var uT=[{key:`new`,label:`New`,enabled:!0},{key:`open`,label:`Open…`,enabled:!0},{key:`save`,label:`Save`,enabled:!0},{key:`examples`,label:`Examples`,enabled:!0},{key:`import`,label:`Import circuit…`,enabled:!0},{key:`export`,label:`Export circuit file…`,enabled:!0},{key:`ai`,label:`Copy AI instructions`,enabled:!0},{key:`addparts`,label:`Add parts…`,enabled:!0},{key:`myparts`,label:`Save my parts…`,enabled:!0}],dT=uT.filter(e=>e.enabled),fT=$w(Yw),pT=()=>{Gp.value=!1,Wp.value=!1};function mT(e){e===`examples`?Wp.value=!Wp.value:(pT(),e===`new`?xm():e===`open`?wm():e===`save`?Tm():e===`import`?qp.value=!0:e===`export`?jm():e===`ai`?Mm():e===`addparts`?fS():e===`myparts`&&hT())}async function hT(){ya(`added`).length===0?K(`info`,`You have not added any parts yet. Add one with + at the bottom of the drawer.`):await _d(Nx(),`parts.txt`,hd)}var gT=[`save`,`export`,`ai`,`myparts`];function _T(e,t){return uT.some(t=>t.key===e&&t.enabled)?t===`connected`||t===`stopped`&&gT.includes(e):!1}function vT({status:e}){let t=!uT.some(t=>_T(t.key,e)),n=(Gp.value||Wp.value)&&!t,r=Wp.value&&_T(`examples`,e);return J(`span`,{class:`menu`,children:[J(`button`,{class:`tb${n?` on`:``}`,disabled:t,"aria-expanded":n,"aria-haspopup":`menu`,onClick:()=>{n?pT():Gp.value=!0},children:`File ▾`}),n&&J(x,{children:[J(`div`,{class:`menu-backdrop`,onPointerDown:pT}),J(`ul`,{class:`menu-list file-list`,role:`menu`,children:dT.map(t=>{let n=_T(t.key,e);return J(`li`,{role:`menuitem`,tabIndex:n?0:-1,"aria-disabled":!n,class:`${n?``:`disabled`}${t.key===`examples`&&r?` on`:``}`,onClick:()=>{n&&mT(t.key)},onKeyDown:e=>{e.key===`Enter`&&n&&mT(t.key)},children:J(`b`,{children:[t.label,t.key===`examples`?` ▸`:``]})},t.key)})}),r&&J(`ul`,{class:`menu-list examples-list`,role:`menu`,"aria-label":`Examples`,children:fT.map(e=>[J(`li`,{class:`menu-group`,role:`presentation`,children:e.name},`group-${e.name}`),...e.items.map(e=>J(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{pT(),Cm(e.text,e.title,e.note)},onKeyDown:t=>{t.key===`Enter`&&(pT(),Cm(e.text,e.title,e.note))},children:[J(`b`,{children:e.title}),J(`span`,{children:e.note})]},e.file))])})]})]})}var yT=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);function bT(e){return[[`R`,`rotate the part being placed or the selected part; turn the selected board sideways`],[`Delete`,`delete the selected part, wire or board`],[`W`,`wire tool on or off`],[`Esc`,`close the open menu or instrument, drop the part, cancel the wire, clear the selection`],[e?`⌘Z`:`Ctrl+Z`,`undo`],[e?`⇧⌘Z`:`Ctrl+Shift+Z`,`redo`],[`F`,`fit the boards and instruments in view`],[`Space+drag`,`pan from anywhere, over boards and parts too; middle-drag does the same`],[`?`,`this card`]]}function xT(){return Kp.value?J(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&(Kp.value=!1)},children:J(`div`,{class:`overlay-card help-card`,role:`dialog`,"aria-label":`Help`,children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:()=>{Kp.value=!1},children:`×`}),J(`h3`,{children:`Virtual Lab`}),J(`p`,{children:`A breadboard bench for the PHYS 2371/2372 electronics labs. The simulator (ngspice) runs in this browser, on your own computer, and nothing you build is sent anywhere. Your bench is kept in this browser and offered back after a refresh; File > Save keeps a copy as a file.`}),J(`p`,{children:`If something does not work, or a reading looks wrong, tell Liam: say which browser you used, what you did and what you saw. A saved bench helps.`}),J(`h4`,{children:`Keyboard shortcuts`}),J(`table`,{children:J(`tbody`,{children:bT(yT).map(([e,t])=>J(`tr`,{children:[J(`td`,{children:J(`kbd`,{children:e})}),J(`td`,{children:t})]},e))})}),J(`p`,{class:`hint`,children:`Drag the bench to pan, scroll to zoom. Drag a board by its body to move it. Click an instrument's name, or ⤢, to open it full size.`}),J(`p`,{class:`hint help-foot`,children:[`Version `,`282848a 2026-12-18`,` · `,J(`a`,{href:`https://github.com/liamlts/virtual-lab`,target:`_blank`,rel:`noreferrer`,children:`source and licences`})]})]})}):null}function ST({width:e,coarse:t,fine:n}){return t&&!n||e<700}var CT=()=>({width:window.innerWidth,coarse:window.matchMedia(`(pointer: coarse)`).matches,fine:window.matchMedia(`(any-pointer: fine)`).matches});function wT(){let[e,t]=L(()=>ST(CT())),[n,r]=L(!1);if(R(()=>{let e=()=>t(ST(CT()));return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),!e||n)return null;let i=`${location.origin}${location.pathname}`;return J(`div`,{class:`overlay small-screen`,children:J(`div`,{class:`overlay-card`,role:`dialog`,"aria-label":`Use a laptop or desktop`,children:[J(`h3`,{children:`Virtual Lab needs a laptop or desktop`}),J(`p`,{children:`The bench is built for a mouse or trackpad and a wide window. Open this address on a computer:`}),J(`p`,{class:`address`,children:i}),J(`button`,{class:`tb`,onClick:()=>r(!0),children:`Continue anyway`})]})})}var TT={description:`Circuit file`,mime:`text/plain`,ext:`.txt`},ET=`text-card-box`,DT=H(``);async function OT(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}var kT=()=>{Yp.value=null,DT.value=``};async function AT(e){await OT(e)?DT.value=`Copied.`:(document.getElementById(ET)?.select(),DT.value=`The browser would not copy it. It is selected: copy it with Ctrl+C (⌘C on a Mac).`)}async function jT(e,t){try{await _d(e,t,TT)&&(DT.value=`Saved.`)}catch(e){DT.value=`Could not save the file: ${e.message}`}}function MT(){let e=Yp.value;return e?J(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&kT()},children:J(`div`,{class:`overlay-card circuit-card`,role:`dialog`,"aria-label":e.title,onKeyDown:e=>{e.key===`Escape`&&kT()},children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:kT,children:`×`}),J(`h3`,{children:e.title}),J(`textarea`,{id:ET,class:`circuit-text`,value:e.text,readOnly:!0,spellcheck:!1,wrap:`off`}),J(`div`,{class:`card-buttons`,children:[DT.value&&J(`span`,{class:`note`,children:DT.value}),J(`button`,{class:`tb`,onClick:()=>void AT(e.text),children:`Copy`}),e.save&&J(`button`,{class:`tb`,onClick:()=>void jT(e.text,e.save),children:`Save`})]})]})}):null}var NT=`Paste the circuit file from your chatbot.`,PT=`The Virtual Lab could not import this circuit file. Please fix these and send the whole file again:`,FT=H(``),IT=H(null),LT=H(null),RT=H(``),zT=e=>e===1?`1 problem. Paste it back to your chatbot:`:`${e} problems. Paste these back to your chatbot:`,BT=e=>e.line===null?e.text:`Line ${e.line}: ${e.text}`,VT=e=>[PT,...e.map(e=>`- ${BT(e)}`)].join(`
`),HT=()=>{qp.value=!1,RT.value=``},UT=e=>{e?.focus()};function WT(){RT.value=``,LT.value=null;let e=Am(FT.value);e===null?(FT.value=``,IT.value=null,HT()):`fault`in e?(IT.value=null,LT.value=e.fault):e.length>0&&(IT.value=e)}async function GT(e){RT.value=await OT(VT(e))?`Copied.`:`The browser would not copy them. Select the problems and copy them by hand.`}function KT(){if(!qp.value)return null;let e=IT.value;return J(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&HT()},children:J(`div`,{class:`overlay-card circuit-card`,role:`dialog`,"aria-label":`Import circuit`,onKeyDown:e=>{e.key===`Escape`&&HT()},children:[J(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:HT,children:`×`}),J(`h3`,{children:`Import circuit`}),J(`p`,{children:NT}),J(`textarea`,{ref:UT,class:`circuit-text`,value:FT.value,spellcheck:!1,wrap:`off`,placeholder:`vlab circuit 1`,onInput:e=>{FT.value=e.target.value,RT.value=``}}),LT.value&&J(`div`,{class:`circuit-problems circuit-fault`,role:`alert`,children:J(`p`,{children:LT.value})}),e&&J(`div`,{class:`circuit-problems`,role:`alert`,children:[J(`p`,{children:zT(e.length)}),J(`ul`,{children:e.map((e,t)=>J(`li`,{children:BT(e)},t))})]}),J(`div`,{class:`card-buttons`,children:[RT.value&&J(`span`,{class:`note`,children:RT.value}),e&&J(`button`,{class:`tb`,onClick:()=>void GT(e),children:`Copy problems`}),J(`button`,{class:`tb primary`,disabled:FT.value.trim()===``,onClick:WT,children:`Import`})]})]})})}function qT({loaded:e,total:t}){return t>0?`Loading the simulator… ${Math.min(100,Math.floor(100*e/t))}%`:`Loading the simulator…`}function JT(e){return e>0&&e<.1?Math.min(6,Math.ceil(-Math.log10(e))):1}function YT(e,t=1/0){if(e<=0)return`t = 0.0 s`;if(e<.001)return`t = ${Math.round(e*1e6)} µs`;let n=JT(t);return e*1e3<999.95?`t = ${(e*1e3).toFixed(Math.max(1,n-3))} ms`:`t = ${e.toFixed(n)} s`}var XT=3,ZT=class{#e=[];note(e,t){let n=this.#e;for(n.push([e,t]);n.length>2&&e-n[1][0]>=XT;)n.shift();let[r,i]=n[0];return e-r>=1?(t-i)/(e-r):1/0}},QT=2e3,$T=null,eE=()=>{$T?.()};async function tE(){let e=await hl(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws`);return Np.value=null,{transport:e,ended:new Promise(t=>e.onClose(e=>t(e===Xi.code?`taken`:`dropped`)))}}async function nE(){let e=new ul(new Worker(new URL(`/virtual-lab/assets/sim-worker-ClNxqfr0.js`,``+import.meta.url),{type:`module`})),t=new fl;Np.value={loaded:0,total:0},e.onStart(e=>{Np.value=e.type===`ready`?null:{loaded:e.loaded,total:e.total},e.type===`ready`&&t.ready(Date.now())});let n=setInterval(()=>{t.tick(Date.now())&&e.fail()},1e3),r=new Promise(t=>e.onClose(()=>{clearInterval(n),t(e.stalled?`stalled`:`dropped`)}));return{transport:pl(e,t,Date.now),ended:r}}var rE=!1;async function iE(){if(rE)return;rE=!0;let e=gw(location.search,{BASE_URL:`/virtual-lab/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_ENGINE:`wasm`}.VITE_ENGINE)===`wasm`;e&&typeof WebAssembly>`u`?W.value=`unsupported`:await hw(e?nE:tE,{attach:e=>um(new nl(e,Math.random)),status:e=>{W.value=e},async reclaimed(){await new Promise(e=>{$T=e}),$T=null},first(){let e=new URLSearchParams(location.search).get(`demo`);e&&iT(e)},cap:e?mw:void 0,stalled:cm})}function aE(e){if(Gb(e.target))return;if(qp.value||Yp.value){e.key===`Escape`&&(qp.value=!1,Yp.value=null);return}let t=e.metaKey||e.ctrlKey;if(t&&e.key.toLowerCase()===`z`){e.preventDefault(),e.shiftKey?hm():mm();return}if(t)return;let n=Pp.value,r=G.value;switch(e.key){case`Escape`:if(Up.value){Up.value=null;break}if(Gp.value||Wp.value||Kp.value){Gp.value=!1,Wp.value=!1,Kp.value=!1;break}G.value=null,Lp.value=null,Pp.value=null;break;case`?`:Kp.value=!Kp.value;break;case`f`:case`F`:Vp.value++;break;case`r`:case`R`:r&&!r.moveId?G.value={...r,rotation:tu(P(r.partId),r.rotation)}:n?.kind===`part`?q({op:`rotate`,id:n.id}):n?.kind===`board`&&q({op:`rotateBoard`,id:n.id});break;case`Delete`:case`Backspace`:n&&n.kind!==`net`&&(e.preventDefault(),q(n.kind===`board`?{op:`deleteBoard`,id:n.id}:{op:`delete`,id:n.id}));break;case`w`:case`W`:Fp.value=Fp.value===`wire`?`select`:`wire`,Lp.value=null}}var oE={connecting:`Connecting to simulator…`,connected:`Simulator connected`,disconnected:`Disconnected`,taken:`In use in another window`,stopped:`Stopped`,unsupported:`Not supported`},sE={stopped:`The simulator stopped three times on this bench. Save your bench with Save, then reload the page.`,unsupported:`This browser can't run the simulator. Use a current Chrome, Edge, Firefox or Safari on a computer.`};function cE({list:e,logic:t,earthTie:n}){let r=z(null),[i,a]=L(0),[o,s]=L(!1);Ra(()=>{let e=r.current;if(!e)return;let t=()=>a(e.clientWidth);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let c=e=>e.endsWith(`/fuse`)?`${e.slice(0,-5)} fuse`:e,l=lT([...n?[{key:`earth-tie`,label:`⚠ ${qa}`}]:[],...e.map(e=>({key:e,label:`⚠ ${c(e)} over rating`})),...t.map(e=>({key:`logic:`+e,label:`⚠ `+e}))],i),u=o&&l.summary!==null;return R(()=>{l.summary===null&&s(!1)},[l.summary===null]),J(`span`,{class:`warn-slot`,ref:r,children:J(`span`,{class:`warnings`,role:`status`,children:[l.chips.map(e=>J(`span`,{class:`warn-chip${e.key===`earth-tie`?` warn-long`:``}`,title:e.label.slice(2),children:e.label},e.key)),l.summary!==null&&J(`span`,{class:`menu`,children:[J(`button`,{class:`warn-chip warn-summary`,"aria-expanded":u,title:l.all.map(e=>e.label).join(`
`),onClick:()=>s(!o),children:l.summary}),u&&J(x,{children:[J(`div`,{class:`menu-backdrop`,onPointerDown:()=>s(!1)}),J(`ul`,{class:`menu-list warn-list`,children:l.all.map(e=>J(`li`,{children:e.label},e.key))})]})]})]})})}function lE(e){_m()&&(e.preventDefault(),e.returnValue=``)}function uE({raw:e,onLoad:t,disconnected:n}){let{headline:r,details:i}=id(e,t);return J(`div`,{class:`banner banner-error banner-sim`,role:`alert`,children:[J(`span`,{children:[r,n?` Retrying every 2 s; the bench is kept.`:``]}),i&&J(`details`,{children:[J(`summary`,{children:`Details`}),J(`pre`,{children:i})]})]})}function dE(){let e=Mp.value,t=Rp.value,n=W.value===`connected`&&!e?.error?Np.value:null;return J(`div`,{class:`notices`,children:[W.value===`taken`&&J(`div`,{class:`banner banner-taken`,role:`alert`,children:[J(`span`,{children:`The simulator is in use in another window.`}),J(`button`,{class:`tb`,onClick:eE,children:`Use it here`})]}),om.value&&W.value===`connected`&&J(`div`,{class:`banner banner-error`,role:`alert`,children:[J(`span`,{children:om.value}),J(`button`,{class:`tb`,onClick:lm,children:`Run again`})]}),(W.value===`stopped`||W.value===`unsupported`)&&J(`div`,{class:`banner banner-error`,role:`alert`,children:J(`span`,{children:sE[W.value]})}),e?.error&&W.value!==`taken`&&W.value!==`stopped`&&J(uE,{raw:e.error,onLoad:e.errorOnLoad,disconnected:W.value===`disconnected`}),n&&J(`div`,{class:`banner banner-info banner-loading`,role:`status`,children:J(`span`,{children:[qT(n),` It runs in this browser, so the first visit takes a few seconds.`]})}),J(vw,{}),t&&J(`div`,{class:`banner banner-${t.kind}`,role:`status`,children:[J(`span`,{children:t.text}),J(`button`,{class:`dismiss`,"aria-label":`Dismiss`,onClick:()=>{Rp.value=null},children:`×`})]})]})}function fE(){R(()=>{iE();let e=dw();return window.addEventListener(`keydown`,aE),window.addEventListener(`beforeunload`,lE),()=>{window.removeEventListener(`keydown`,aE),window.removeEventListener(`beforeunload`,lE),e()}},[]);let e=Mp.value,t=U.value,n=W.value===`connected`,r=n&&!e?.error?Np.value:null,i=z(new ZT).current.note(performance.now()/1e3,e?.simTime??0),a=z(performance.now());R(()=>{a.current=performance.now()},[e?.simTime]);let[o,s]=L(!1);R(()=>{let e=setInterval(()=>s(performance.now()-a.current>=QT),500);return()=>clearInterval(e)},[]);let c=n&&!r&&o&&!e?.error,l=B(()=>{if(!t.parts.some(e=>e.partId===`lm741`))return!1;try{return Ya(t,yc(t).nets)}catch{return!1}},[t]);return J(`div`,{class:`app`,children:[J(`svg`,{class:`defs`,width:`0`,height:`0`,"aria-hidden":`true`,children:J(Vy,{})}),J(`header`,{class:`topbar`,children:[J(`span`,{class:`brand`,children:`Virtual Lab`}),J(vT,{status:W.value}),J(`span`,{class:`undo-redo`,children:[J(`button`,{class:`tb icon`,disabled:!zp.value,onClick:mm,title:`Undo (${yT?`⌘Z`:`Ctrl+Z`})`,"aria-label":`Undo`,children:`↶`}),J(`button`,{class:`tb icon`,disabled:!Bp.value,onClick:hm,title:`Redo (${yT?`⇧⌘Z`:`Ctrl+Shift+Z`})`,"aria-label":`Redo`,children:`↷`})]}),r?J(`span`,{class:`status status-connecting`,title:`The simulator runs in this browser; it is still loading`,children:qT(r)}):J(`span`,{class:`status status-${W.value}`,title:oE[W.value],children:n?J(`span`,{class:`simtime`,title:`Simulated time since power-on`,children:YT(e?.simTime??0,i)}):oE[W.value]}),c&&J(`span`,{class:`status status-connecting`,title:`The simulated time has not moved for a few seconds: this bench simulates much slower than real time`,children:`Working…`}),n&&!r&&!c&&e?.behind&&J(`span`,{class:`status status-behind`,title:`The simulation cannot keep up with real time`,children:`Simulation behind`}),J(cE,{list:e?.warning??[],logic:e?.logic??[],earthTie:l}),J(`label`,{class:`ideal${NC.value?` on`:``}`,title:`Labels: each part's value or name beside it on the bench`,children:[J(`input`,{type:`checkbox`,checked:NC.value,onChange:e=>{NC.value=e.target.checked}}),J(`span`,{class:`switch`,"aria-hidden":`true`}),` Labels`]}),J(`label`,{class:`ideal${U.value.ideal?` on`:``}`,title:`Ideal: nominal part values, a perfect meter, more digits`,children:[J(`input`,{type:`checkbox`,checked:U.value.ideal,disabled:!n,onChange:e=>q({op:`setIdeal`,on:e.target.checked})}),J(`span`,{class:`switch`,"aria-hidden":`true`}),` Ideal`]}),J(`button`,{class:`tb help`,onClick:()=>{Kp.value=!Kp.value},title:`Help and keyboard shortcuts (?)`,"aria-label":`Help`,children:`?`}),J(`span`,{class:`version`,title:`Version: the commit this was built from, and its date`,children:`282848a 2026-12-18`})]}),J(`div`,{class:`workspace`,children:[J(Jw,{}),J(ew,{children:J(dE,{})})]}),J(xT,{}),J(KT,{}),J(NS,{}),J(JS,{}),J(MT,{}),J(wT,{})]})}for(let e of Sa())console.warn(`Shared catalog: ${e}`);kx(xx()),pe(J(fE,{}),document.getElementById(`app`));