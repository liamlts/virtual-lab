(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l,u,d=Symbol.for(`pv`),f={},p=[],m=/^m(i|n|o|s|text|space)$/,h=Array.isArray,g=p.slice,_=Object.assign;function v(e){e&&e.parentNode&&e.remove()}function y(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?g.call(arguments,2):n),b(e,o,r,i,null)}function b(n,r,i,a,o){var s={type:n,props:r,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:d,__v:o||++t,__i:-1,__u:0};return!o&&e.vnode&&e.vnode(s),s}function x(e){return e.children}function S(e,t){this.props=e,this.context=t,this.__g=0}function C(e,t){if(t==null)return e.__&&C(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:C(e)}function ee(t){var n,r=t.__v,i=r.__e,a=[],o=[],s=t.__P;s&&((n=_({constructor:d},r)).__v=r.__v+1,e.vnode&&e.vnode(n),O(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i||C(r),32&r.__u,o),n.__v=r.__v,n.__.__k[n.__i]=n,ue(a,n,o),r.__=r.__e=null,n.__e!=i&&w(n))}function w(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),w(e)}function T(t){(8&t.__g||(t.__g|=8,r.push(t),a++))&&i==e.debounceRendering||((i=e.debounceRendering)||queueMicrotask)(E)}function E(){try{for(var e,t=1;r.length;)r.length>t&&r.sort(o),e=r.shift(),t=r.length,8&e.__g&&ee(e)}finally{(a=r.length)&&(i||queueMicrotask)(E)}}function te(e,t,n,r,i,a,o,s,c,l,u){var d,m,h,g,_,v,y=r.__k||p,b=t.length;for(c=ne(n,t,y,c,b),d=0;d<b;d++)(h=n.__k[d])!=null&&(m=~h.__i&&y[h.__i]||f,h.__i=d,v=O(e,h,m,i,a,o,s,c,l,u),g=h.__e,(m.ref!=h.ref||8&m.__u)&&(m.ref&&k(m.ref,null,h,m),h.ref&&u.push(h.ref,h.__c||g,h)),_||=g,4&h.__u?(c=re(h,c,e,!m.__v),m.__e&&(m.__e=null)):typeof h.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),h.__u&=-21);return n.__e=_,c}function ne(e,t,n,r,i){var a,o,s,c,l,u,f,p,m,g=n.length,_=g,v=0,y=0,S=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=S[a]=b(null,o):h(o)?o=S[a]=b(x,{children:o}):o.constructor===d&&o.__b?o=S[a]=b(o.type,o.props,o.key,o.ref,o.__v):S[a]=o,c=a+v,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=ae(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?v--:l==c+1?v++:l!=c&&(l>c?v--:v++,y=1)):(~l||(i>g?v--:i<g&&v++),typeof o.type!=`function`&&(o.__u|=4))):S[a]=null;if(y){for(u=[],f=[],a=0;a<i;a++)if((o=S[a])&&16&o.__u){for(v=0,p=u.length;v<p;)u[m=v+p>>1]<o.__i?v=m+1:p=m;u[v]=o.__i,f[a]=v+1}for(v=u.length;a--;)f[a]&&(f[a]==v?v--:S[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=C(s)),fe(s,s));return r}function re(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=re(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=C(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function ie(e,t){return t||=[],e!=null&&typeof e!=`boolean`&&(h(e)?e.some(function(e){ie(e,t)}):t.push(e)),t}function ae(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function D(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function oe(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||D(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||D(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),typeof r!=`function`&&(r=null),(e.__e||={})[t]=n,n&&r||(o=u[t]||(u[t]=se(t)),(e.__a||={})[t]=l,a=t!=(t=t.replace(c,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function se(t){return function(n){var r=this.__e;if(r){if(r=r[t],n[s]==null)n[s]=l++;else if(n[s]<this.__a[t])return;return r(e.event?e.event(n):n)}}}function O(t,n,r,i,a,o,s,c,l,u){var f,m,g,y,b,ee,w,T,E,ne,re,ie,ae,D,oe,se,O,ue,k=n.type;if(n.constructor!==d)return null;128&r.__u&&(l=32&r.__u,f=r.__c.__z)&&(n.__u|=l,m=o=[],f.nodeType==8?c=ce(f,o):o.push(f),c=o[0]||c),(f=e.__b)&&f(n);n:if(typeof k==`function`){g=s.length;try{if(T=n.props,E=(f=k.prototype)&&f.render,ne=(f=k.contextType)&&i[f.__c],re=f?ne?ne.props.value:f.__:i,(y=r.__c)?(n.__c=y,2&y.__g&&(y.__g|=1)):(E?n.__c=y=new k(T,re):(n.__c=y=new S(T,re),y.constructor=k,y.render=pe),ne&&ne.sub(y),y.state||(y.state={}),y.__n=i,y.__g|=8,y.__h=[],y.__k=[]),E&&(y.__s||(y.__s=y.state),k.getDerivedStateFromProps&&(y.__s==y.state&&(y.__s=_({},y.__s)),_(y.__s,k.getDerivedStateFromProps(T,y.__s)))),b=y.props,ee=y.state,y.__v=n,r.__c){if(T!==b&&E&&!k.getDerivedStateFromProps&&y.componentWillReceiveProps&&y.componentWillReceiveProps(T,re),n.__v==r.__v&&!(8&y.__g)||!(4&y.__g)&&y.shouldComponentUpdate&&!1===y.shouldComponentUpdate(T,y.__s,re)){n.__v!=r.__v&&(y.props=T,y.state=y.__s,y.__g&=-9),n.__e=r.__e,n.__k=r.__k,n.__k.some(function(e){e&&(e.__=n)}),p.push.apply(y.__h,y.__k),y.__k=[],y.__h.length&&s.push(y),c=C(r);break n}y.componentWillUpdate&&y.componentWillUpdate(T,y.__s,re),E&&y.componentDidUpdate&&y.__h.push(function(){y.componentDidUpdate(b,ee,w)})}else E&&!k.getDerivedStateFromProps&&y.componentWillMount&&y.componentWillMount(),E&&y.componentDidMount&&y.__h.push(y.componentDidMount);y.context=re,y.props=T,y.__P=t,y.__g&=-5,ie=e.__r,ae=E?25:0;do y.__g&=-9,ie&&ie(n),f=y.render(y.props,y.state=y.__s,y.context);while(8&y.__g&&++ae<25);E&&(p.push.apply(y.__h,y.__k),y.__k=[]),y.state=y.__s,y.getChildContext&&(i=_({},i,y.getChildContext())),E&&r.__c&&y.getSnapshotBeforeUpdate&&(w=y.getSnapshotBeforeUpdate(b,ee)),D=f&&f.type===x&&f.key==null?f.props.children:f,T.__P&&(f=c,a=(t=T.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=t&&(r.__k.some(function(e){e&&fe(e,e)}),r.__k=null),c=r.__k?C(r,0):null),c=te(t,h(D)?D:[D],n,r,i,a,o,s,c,l,u),T.__P&&(n.__e=null,c=f),n.__u&=-161,m&&m.some(v),y.__h.length&&s.push(y),1&y.__g&&(y.__g&=-4)}catch(t){if(s.length=g,n.__v=null,l||o){if(t&&t.then){if(n.__u|=128|l,o){for(~(O=o.indexOf(c||void 0))||(O=o.length);(ue=o[O-1])&&ue.nodeType==8;)O--;for(;O<o.length;O++)if(ue=o[O]){if(o[O]=null,oe){if(ue==se)break}else{if(ue.nodeType!=8)break;ue.data.startsWith(`$s`)&&(se=ce(oe=ue))}}}if(!oe){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;oe=c}(f=ce(oe=n.__c.__z||(n.__c.__z=oe)))?(n.__e=oe,c=f):n.__e=c,c&&=c.nextSibling}else o&&o.some(v)}else n.__e=r.__e;n.__k||=r.__k||[],t&&t.then||le(n),e.__e(t,n,r)}}else c=n.__e=de(r.__e,n,r,i,a,o,s,l,u,t);return(f=e.diffed)&&f(n),c}function ce(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function le(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(le))}function ue(t,n,r){for(var i=0;i<r.length;)k(r[i++],r[i++],r[i++]);e.__c&&e.__c(n,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(e){e.call(n)})}catch(t){e.__e(t,n.__v)}})}function de(t,n,r,i,a,o,s,c,l,u){var d,p,_,y,b,x,S,ee,w=r.props||f,T=n.props,E=n.type;if(E==`svg`?a=`http://www.w3.org/2000/svg`:E==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(d=0;d<o.length;d++)if((b=o[d])&&(E?b.localName==E:b.nodeType==3)){t=b,o[d]=null;break}}if(!t){if(ee=u.ownerDocument||document,!E)return ee.createTextNode(T);t=ee.createElementNS(a,E,T.is?T:u),c&&=(e.__m&&e.__m(n,o),!1),o=null}if(E){if(u=E==`template`&&t.content||t,o=E==`textarea`&&T.defaultValue!=null?null:o&&g.call(u.childNodes),!c&&o)for(w={},d=0;d<t.attributes.length;d++)w[(b=t.attributes[d]).name]=b.value;for(d in w)b=w[d],d==`dangerouslySetInnerHTML`?_=b:d==`children`||d in T||d==`value`&&`defaultValue`in T||d==`checked`&&`defaultChecked`in T||oe(t,d,null,b,a);for(d in T)b=T[d],d==`children`?y=b:d==`dangerouslySetInnerHTML`?p=b:d==`value`?x=b:d==`checked`?S=b:c&&typeof b!=`function`||w[d]===b||oe(t,d,b,w[d],a);p?(c||_&&(p.__html==_.__html||p.__html==t.innerHTML)||(t.innerHTML=p.__html),n.__k=[]):(_&&(t.textContent=``),(E==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&m.test(E))&&(a=`http://www.w3.org/1999/xhtml`),te(u,h(y)?y:[y],n,r,i,a,o,s,o?o[0]:r.__k&&C(r,0),c,l),o&&o.some(v)),c&&E!=`textarea`||(d=`value`,E==`progress`&&x==null?t.removeAttribute(d):x==null||x===t[d]&&(E!=`progress`||x)||oe(t,d,x,w[d],a),d=`checked`,S!=null&&S!=t[d]&&oe(t,d,S,w[d],a))}else w===T||c&&t.data==T||(t.data=T);return t}function k(t,n,r,i){try{typeof t==`function`?n?n.__x=t(n)||1:(i&&=i.__c||i.__e)&&(n=i.__x)&&(i.__x=null,typeof n==`function`?n():t(null)):t.current=n}catch(t){e.__e(t,r)}}function fe(t,n,r){var i,a,o,s;if(e.unmount&&e.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||k(i,null,n,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(t){e.__e(t,n)}i.__P=i.__n=null}if(i=t.__k)for(s=0;s<i.length;s++)i[s]&&fe(i[s],n,typeof t.type!=`function`||r&&!t.props.__P);!r&&(i=t.__c)&&(i=i.__z)&&(a=ce(i,o=[]))&&(i==t.__e&&o.some(v),v(a),v(i)),r||v(t.__e),t.__e=t.__c=t.__=null}function pe(e,t,n){return this.constructor(e,n)}function me(t,n){var r,i,a,o;e.__&&e.__(t,n),n.nodeType==9&&(n=n.documentElement),i=(r=t&&32&t.__u)?null:n.__k,n.__k=b(x,{children:[t]}),a=[],o=[],O(n,n.__k,i||f,f,n.namespaceURI,i?null:n.firstChild?g.call(n.childNodes):null,a,i?i.__e:n.firstChild,r,o),ue(a,n.__k,o),n.__k.props.children=null}e={__e:function(e,t,n,r){for(var i,o,s;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((s=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),s=1),s&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw a=0,e}},t=0,n=function(e){return e!=null&&e.constructor===d},S.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=_({},this.state)),typeof e==`function`&&(e=e(_({},n),this.props)),e&&(_(n,e),this.__v&&(t&&this.__k.push(t),T(this)))},S.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),T(this))},S.prototype.render=x,r=[],a=0,o=function(e,t){return e.__v.__b-t.__v.__b},s=Symbol(),c=/(PointerCapture)$|Capture$/i,l=0,u={};var he,A,ge,_e,ve=Object.is,ye=0,be=[],j=[],M=e,xe=M.__b,Se=M.__r,Ce=M.diffed,we=M.__c,Te=M.unmount,Ee=M.__;function De(e,t){M.__h&&M.__h(A,e,ye||t),ye=0;var n=A.__H||(A.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return ye=1,Oe(Le,e)}function Oe(e,t,n){var r=De(he++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):Le(void 0,t),function(e){var t=(r.__N||r.__)[0],n=r.t(t,e);ve(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=A,!A.__f)){A.__f=!0;var i=A.shouldComponentUpdate;A.shouldComponentUpdate=function(e,t,n){var r=this.__H;if(!r)return!0;var a=!1,o=this.props!=e;if(r.__.some(function(e){e.__N&&(a=!0,ve(e.__[0],e.__N[0])||(o=!0))}),i){var s=i.call(this,e,t,n);return a?s||o:s}return!a||o}}return r.__}function P(e,t){var n=De(he++,3);!M.__s&&Ie(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,A.__H.__h.push(n))}function ke(e,t){var n=De(he++,4);!M.__s&&Ie(n.__H,t)&&(n.__P=!1,n.__=e,n.u=t,A.__h.push(n))}function F(e){return ye=5,I(function(){return{current:e}},[])}function I(e,t){var n=De(he++,7);return Ie(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Ae(){var e;do{for(;e=j.shift();)try{Pe(e)}catch(t){M.__e(t,{__:(e=e.__P)&&e.__v})}for(;e=be.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Pe),t.__h.some(Fe),t.__h=[]}catch(n){t.__h=[],M.__e(n,e.__v)}}}while(j.length)}M.__b=function(e){A=null,xe&&xe(e)},M.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Ee&&Ee(e,t)},M.__r=function(e){Se&&Se(e),he=0;var t=(A=e.__c).__H;t&&(ge==A?A.__h=[]:(t.__h.some(Pe),t.__h.some(Fe),he=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),ge=A},M.diffed=function(e){Ce&&Ce(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ne(be.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),ge=A=null},M.__c=function(e,t){t.some(function(e){try{e.__h.some(Pe),e.__h=e.__h.filter(function(e){return!e.__||Fe(e)})}catch(t){e.__h=[function(){throw t}]}}),we&&we(e,t)},M.unmount=function(e){Te&&Te(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Ne(j.push(r))}else Pe(r)}catch(e){t=e}}),r.__H=void 0,t&&M.__e(t,r.__v))};var je=typeof requestAnimationFrame==`function`;function Me(e){var t,n=function(){clearTimeout(r),je&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);je&&(t=requestAnimationFrame(n))}function Ne(e){e!=1&&_e==M.requestAnimationFrame||((_e=M.requestAnimationFrame)||Me)(Ae)}function Pe(e){var t=A,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),A=t}function Fe(e){var t=A;e.__c=e.__(),A=t}function Ie(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!ve(t,e[n])})}function Le(e,t){return typeof t==`function`?t(e):t}var L=`Tie the supply common to GND: the 741 model is referenced to ground.`;function Re(e){return e.instruments.flatMap(e=>e.kind===`supply`?[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`].map(t=>`${e.id}/${t}`):e.kind===`pbb509`?[`+`,`COM`,`-`,`5V`].map(t=>`${e.board}/post:${t}`):[])}function ze(e,t){return e.parts.some(e=>e.partId===`lm741`)?!Re(e).some(e=>{try{return t.netOf(e)===`0`}catch{return!1}}):!1}function Be(e,t){return`pair:${e}|${t}`}var Ve={code:4001,reason:`taken over by another window`},He=[2e-4,.002,.02,.2],Ue=[200,2e3,2e4,2e5,2e6,2e7],We={2e-4:1045,.002:117.8,.02:11.65,.2:1.93},Ge={quantity:`current`,max:.25,tau:.05},Ke=1e7;function qe(e,t){let n=e=>e===`0`?`0`:`v(${e})`;return Be(n(e),n(t))}var Je=.001,Ye=3,Xe=.1,Ze=.2;function Qe(e,t){return t===`auto`?e[e.length-1]:e.find(e=>e>=t)??e[e.length-1]}function $e(e,t){let n=e.id.toLowerCase(),r=t(`${e.id}/COM`),i=t(`${e.id}/VOhm`),a=[],o={},s=[],c=(e,t)=>{a.push(`vc_${n}_${e} ctl_${n}_${e} 0 dc ${t}`),o[`vc_${n}_${e}`]=t};if((e.mode===`DCV`||e.mode===`ACV`)&&a.push(`r_${n}_in ${i} ${r} ${Ke}`),e.mode===`ACV`&&s.push(qe(i,r)),(e.mode===`OHM`||e.mode===`DIODE`)&&(c(`itest`,e.mode===`DIODE`?Je:Ze/Qe(Ue,e.range)),a.push(`b_${n}_test ${r} ${i} I = 'V(ctl_${n}_itest)*tanh((${Ye} - V(${i},${r}))/${Xe})'`)),!e.fuseBlown){let i=t(`${e.id}/mA`);c(`burden`,We[Qe(He,e.mode===`DCA`||e.mode===`ACA`?e.range:`auto`)]),a.push(`vs_${n}_a ${i} ${n}_shunt 0`,`r_${n}_burden ${n}_shunt ${r} r='V(ctl_${n}_burden)'`),s.push(`i(vs_${n}_a)`)}return{lines:a,controls:o,probes:s}}function et(e,t){return`.model ${e} D(IS=5.00e-9 N=1.8536 RS=1.484 BV=${t})`}function tt(e){return`.model ${e} D(IS=2.52e-9 N=1.752)`}var nt={ik_ua_per_klx:70,cap_pf_0v:70,dark_current_a:2e-9};function rt(e){return`.model ${e} D(IS=${nt.dark_current_a} CJO=${nt.cap_pf_0v}p)`}function it(e){return`${nt.ik_ua_per_klx}e-6*max(V(${e}),0)/1000`}var at={red:{is:1e-20,n:1.6},yellow:{is:53978e-27,n:1.6},green:{is:53978e-27,n:1.6},blue:{is:40833e-32,n:2},white:{is:40833e-32,n:2}};function ot(e,t){return`.model ${e} D(IS=${t.is.toExponential(4)} N=${t.n} RS=2 CJO=30p VJ=0.75 BV=5 IBV=10u)`}function st(e,t){return ot(e,at[t])}var ct={is:11158e-31,n:2.5},lt={R300:4.261428162207605,m:.9408869120770089,KRAD:7761843048403342e-30,GTH:18341770744769195e-21,T0:300};function ut(e,t,n,r){let i=`(${lt.R300}*pow(max(${lt.T0}+v(${r}),1)/${lt.T0},${lt.m}))`,a=`v(${t},${n})`;return[`b_${e}_fil ${t} ${n} I = ${a}/${i}`,`b_${e}_heat 0 ${r} I = ${a}*${a}/${i}`,`b_${e}_rad ${r} 0 I = ${lt.KRAD}*(pow(max(${lt.T0}+v(${r}),1),4)-pow(${lt.T0},4))+${lt.GTH}*v(${r})`]}var dt={EMF:1.336,Rint:.356589},ft={EMF:9,Rint:1.5};function pt(e){return`.model ${e} sw vt=0.5 vh=0.1 ron=0.05 roff=1e12`}var mt=[`.SUBCKT UA741 1 2 3 4 5`,`C1   11 12 8.661E-12`,`C2    6  7 30.00E-12`,`DC    5 53 DX`,`DE   54  5 DX`,`DLP  90 91 DX`,`DLN  92 90 DX`,`DP    4  3 DX`,`EGND 99  0 POLY(2) (3,0) (4,0) 0 .5 .5`,`FB    7 99 POLY(5) VB VC VE VLP VLN 0 10.61E6 -10E6 10E6 10E6 -10E6`,`GA    6  0 11 12 188.5E-6`,`GCM   0  6 10 99 5.961E-9`,`IEE  10  4 DC 15.16E-6`,`HLIM 90  0 VLIM 1K`,`Q1   11  2 13 QX`,`Q2   12  1 14 QX`,`R2    6  9 100.0E3`,`RC1   3 11 5.305E3`,`RC2   3 12 5.305E3`,`RE1  13 10 1.836E3`,`RE2  14 10 1.836E3`,`REE  10 99 13.19E6`,`RO1   8  5 50`,`RO2   7 99 100`,`RP    3  4 18.16E3`,`VB    9  0 DC 0`,`VC    3 53 DC 1`,`VE   54  4 DC 1`,`VLIM  7  8 DC 0`,`VLP  91  0 DC 40`,`VLN   0 92 DC 40`,`.MODEL DX D(IS=800.0E-18 RS=1)`,`.MODEL QX NPN(IS=800.0E-18 BF=93.75)`,`.ENDS UA741`],ht=(()=>{let e=new Set(mt[0].split(/\s+/).slice(2)),t=new Set;for(let e of mt.slice(1,-1)){if(e.startsWith(`.`))continue;let n=e.split(/\s+/),r=n[0][0].toUpperCase(),i=r===`Q`?3:(r===`E`||r===`G`)&&!/^POLY/i.test(n[3])?4:2;for(let e of n.slice(1,1+i))t.add(e);for(let n of e.matchAll(/\((\w+),(\w+)\)/g))t.add(n[1]),t.add(n[2])}return[...t].filter(t=>t!==`0`&&!e.has(t))})();function gt(e){return mt.map(t=>t===`.SUBCKT UA741 1 2 3 4 5`?`.SUBCKT ${e} 1 2 3 4 5`:t===`.ENDS UA741`?`.ENDS ${e}`:t)}var _t=e=>e.toLowerCase(),vt=.5,yt=1e-6;function bt(e){let t=_t(e);return{run:`d_${t}_run`,zero:`d_${t}_zero`,lines:[`vk_${t}_run k_${t}_run 0 pwl(0 0 ${yt} 0 0.0000011 1)`,`vk_${t}_zero k_${t}_zero 0 dc 0`,`a_${t}_hold [k_${t}_run k_${t}_zero] [d_${t}_run d_${t}_zero] adc_${t}`]}}function xt(e){let t=_t(e);return[`.model adc_${t} adc_bridge(in_low=${vt} in_high=${vt})`,`.model dac_${t} dac_bridge(out_low=0 out_high=1 out_undef=0.5)`]}function St(e,t,n,r){return`.model stm_${_t(e)}_${t} ${n}(${`ic=0 ${r}`.trim()})`}function Ct(e,t){let n=_t(e);return[`a_${n}_mirror [${t.map(e=>e.out).join(` `)}] [${t.map(e=>`st_${n}_${e.name}`).join(` `)}] dac_${n}`]}function wt(e,t){return t.map(t=>`v(st_${_t(e)}_${t})`)}var Tt=e=>e.toLowerCase(),Et=.3,Dt=.7,Ot=.5/.0013*1.2,kt=1.5;function At(e,t,n){let r=Tt(e),i=`k_${r}_p${t}`,a=`d_${r}_p${t}`;return{d:a,lines:[`b_${r}_p${t}_in ${i} 0 v='(v(${n.vdd})-v(${n.vss}))>=${kt} ? (v(${n.pin})-v(${n.vss}))/(v(${n.vdd})-v(${n.vss})) : 0'`,`a_${r}_p${t}_in [${i}] [${a}] adc_${r}`]}}function jt(e,t,n,r,i){let a=Tt(e),o=`qa_${a}_p${t}`,s=`o_${a}_p${t}`,c=`n_${a}_p${t}_o`,l=i===void 0?`v(${o})`:`(v(${i})*v(${o})+(1-v(${i}))*0.5)`;return[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_drv ${s} ${r.vss} v='(v(${r.vdd})-v(${r.vss}))>=${kt} ? ${l}*(v(${r.vdd})-v(${r.vss})) : 0'`,`r_${a}_p${t}_out ${s} ${c} ${Ot}`,`vs_${a}_p${t} ${c} ${r.pin} 0`,`b_${a}_p${t}_idd ${r.vdd} ${r.vss} i='(v(${r.vdd})-v(${r.vss}))>=${kt} ? max(i(vs_${a}_p${t}),0) : 0'`]}var Mt=[{id:`a`,a:`1`,b:`2`,ctl:`13`,name:`CONTROL A`},{id:`b`,a:`4`,b:`3`,ctl:`5`,name:`CONTROL B`},{id:`c`,a:`8`,b:`9`,ctl:`6`,name:`CONTROL C`},{id:`d`,a:`11`,b:`10`,ctl:`12`,name:`CONTROL D`}],Nt=1e3,Pt=1e-12,Ft={id:`cd4066b`,name:`CD4066B`,category:`Logic`,pins:Array.from({length:14},(e,t)=>String(t+1)),package:{kind:`dip`,pins:14},params:[{name:`Ron`,nominal:200,unit:`Ω`,min:1,max:1e4}],controls:[],ratings:[],fail:`open`,source:`quad bilateral switch, SCHS051J: pinout p3, switch closed for a control at least 0.7 VDD (p5), open at most 1 V (p8). Ron 200 Ω typical, 500 Ω maximum (make_numbers.py:62); at most 10 mA a pin (make_numbers.py:60). A control between 1 V and 0.7 VDD leaves the switch open and the bench warns. Below 1.5 V of supply every switch is open`,spice:({ref:e,nodes:t,v:n})=>{let r=Tt(e),i=n.Ron;if(typeof i!=`number`||!Number.isFinite(i))throw Error(`part ${e}: parameter Ron is ${String(i)}`);let a=t[14],o=t[7],s=[`.model swm_${r} sw vt=0 vh=0.01 ron=${i} roff=1e12`];for(let e of Mt){let n=`k_${r}_${e.id}`,i=`${n}_raw`,c=`n_${r}_${e.id}_m`;s.push(`b_${r}_${e.id} ${i} 0 v='(v(${a})-v(${o}))>=${kt} ? (v(${t[e.ctl]})-v(${o}))-${Dt}*(v(${a})-v(${o})) : -1'`,`r_${r}_${e.id}_f ${i} ${n} ${Nt}`,`c_${r}_${e.id}_f ${n} 0 ${Pt}`,`vs_${r}_p${e.a} ${t[e.a]} ${c} 0`,`s_${r}_${e.id} ${c} ${t[e.b]} ${n} 0 swm_${r}`)}return s},logic:{vdd:`14`,vss:`7`,inputs:Mt.map(e=>({pin:e.ctl,name:e.name,low:{volts:1},high:{frac:Dt}})),sensed:Mt.map(e=>e.a),flags:[]}},It=[`3`,`2`,`4`,`7`,`10`,`1`,`5`,`6`,`9`,`11`],Lt=`12`,Rt=[...It,Lt],zt=135e-9,Bt=115e-9,Vt=28e-8,Ht=1e-9,Ut=[[`s1b`,`s5b`],[`s1`,`s2b`],[`s2`,`s3b`],[`s3`,`s4b`],[`s4`,`s5b`],[`s1`,`s5`],[`s1b`,`s2`],[`s2b`,`s3`],[`s3b`,`s4`],[`s4b`,`s5`]],Wt=[1,2,3,4,5],Gt=[...Wt.flatMap(e=>[{name:`s${e}m`,node:`m${e}`},{name:`s${e}s`,node:`s${e}`}]),{name:`def`,node:`def`},{name:`rr`,node:`rr`}],Kt={id:`cd4017b`,name:`CD4017B`,category:`Logic`,pins:Array.from({length:16},(e,t)=>String(t+1)),package:{kind:`dip`,pins:16},params:[{name:`delay`,nominal:1,unit:``,min:.1,max:100}],controls:[],ratings:[],fail:`open`,source:`decade counter, SCHS027C: pins and logic from p1; the count advances on each rising edge of CLOCK while CLOCK INHIBIT is low, so CLOCK INHIBIT falling while CLOCK is high also advances it (p1 footnote); RESET high forces Q0. CLOCK to output 135 ns and RESET to output 115 ns typical at 10 V, reset removal 280 ns maximum (p4), all scaled by the delay setting. Inputs read against half the supply; the bench warns between 0.3 and 0.7 VDD (make_numbers.py:56). Outputs through 461.5 Ω (make_numbers.py:59), at most 10 mA a pin (make_numbers.py:60). The count is undefined, with every output at half the supply, until the first RESET after power-up. Below 1.5 V of supply every input reads low and every output sits at VSS. Not modelled: the gating that brings an invalid state back into the count`,spice:({ref:e,nodes:t,v:n})=>{let r=Tt(e),i=n.delay;if(typeof i!=`number`||!Number.isFinite(i))throw Error(`part ${e}: parameter delay is ${String(i)}`);let a=e=>({pin:t[e],vdd:t[16],vss:t[8]}),o=bt(e),s=At(e,`14`,a(`14`)),c=At(e,`13`,a(`13`)),l=At(e,`15`,a(`15`)),u=e=>`d_${r}_${e}`,d=(t,n)=>St(e,t,`d_dlatch`,`data_delay=${Ht} enable_delay=${n} set_delay=${Ht} reset_delay=${Bt*i}`),f=[...o.lines,...s.lines,...c.lines,...l.lines,`b_${r}_low k_${r}_low 0 v='(v(${t[16]})-v(${t[8]}))<${kt} ? 1 : 0'`,`a_${r}_low [k_${r}_low] [${u(`low`)}] adc_${r}`,`a_${r}_g [${s.d} ~${c.d}] ${u(`g`)} and_${r}`,`a_${r}_men [~${u(`g`)} ${o.run}] ${u(`men`)} and_${r}`,`a_${r}_sen [${u(`g`)} ${o.run}] ${u(`sen`)} and_${r}`];for(let e of Wt){let t=u(e===1?`s5b`:`s${e-1}`);f.push(`a_${r}_s${e}m ${t} ${u(`men`)} null ${l.d} ${u(`m${e}`)} ${u(`m${e}b`)} stm_${r}_s${e}m`,`a_${r}_s${e}s ${u(`m${e}`)} ${u(`sen`)} null ${l.d} ${u(`s${e}`)} ${u(`s${e}b`)} stm_${r}_s${e}s`,d(`s${e}m`,Ht),d(`s${e}s`,zt*i))}f.push(`a_${r}_def ${o.zero} ${o.zero} ${l.d} ${u(`low`)} ${u(`def`)} ${u(`defb`)} stm_${r}_def`,St(e,`def`,`d_dlatch`,`data_delay=${Ht} enable_delay=${Ht} set_delay=${Bt*i} reset_delay=${Bt*i}`),`a_${r}_rrw ${l.d} ${u(`rrw`)} rem_${r}`,`a_${r}_win [${u(`rrw`)} ~${l.d}] ${u(`win`)} and_${r}`,`a_${r}_rrd [${u(`rr`)} ${u(`win`)}] ${u(`rrd`)} or_${r}`,`a_${r}_rr ${u(`rrd`)} ${u(`sen`)} null ${l.d} ${u(`rr`)} ${u(`rrb`)} stm_${r}_rr`,St(e,`rr`,`d_dff`,`clk_delay=${Ht} set_delay=${Ht} reset_delay=${Bt*i}`),`.model rem_${r} d_buffer(rise_delay=${Vt*i} fall_delay=${Vt*i})`,`.model and_${r} d_and(rise_delay=${Ht} fall_delay=${Ht})`,`.model or_${r} d_or(rise_delay=${Ht} fall_delay=${Ht})`,`.model buf_${r} d_buffer(rise_delay=${Ht} fall_delay=${Ht})`);let p=`st_${r}_def`;return It.forEach((t,n)=>{let[i,o]=Ut[n];f.push(`a_${r}_q${n} [${u(i)} ${u(o)}] ${u(`q${n}`)} and_${r}`,...jt(e,t,u(`q${n}`),a(t),p))}),f.push(`a_${r}_co ${u(`s5b`)} ${u(`co`)} buf_${r}`,...jt(e,Lt,u(`co`),a(Lt),p)),f.push(...Ct(e,Gt.map(e=>({name:e.name,out:u(e.node)}))),...xt(e)),f},probes:e=>wt(e,Gt.map(e=>e.name)),logic:{vdd:`16`,vss:`8`,inputs:[{pin:`14`,name:`CLOCK`,low:{frac:Et},high:{frac:Dt}},{pin:`13`,name:`CLOCK INHIBIT`,low:{frac:Et},high:{frac:Dt}},{pin:`15`,name:`RESET`,low:{frac:Et},high:{frac:Dt}}],sensed:Rt,flags:[{state:`def`,whenLow:!0,text:`count undefined: not reset since power-up`},{state:`rr`,text:`a CLOCK edge came within the 280 ns reset removal time; a real chip may miss it`}]}},qt=5e3,Jt=.65,Yt=2.25,Xt=.15/.008,Zt=3e-9,Qt=1e-9,$t=100,en=[{name:`q`,node:`q`}],tn={id:`ne555`,name:`NE555`,category:`Timer`,pins:Array.from({length:8},(e,t)=>String(t+1)),package:{kind:`dip`,pins:8},params:[],controls:[],ratings:[],fail:`open`,source:`timer, SLFS022K: pins from Table 4-1. A divider of three 5 kΩ resistors (the datasheet gives no value) puts CONT at 2/3 of VCC and the TRIG comparator at half of CONT (p10). The latch follows the function table (p13): RESET low forces the output low and the discharge on; otherwise TRIG below half of CONT sets it, whatever THRES does; otherwise THRES above CONT clears it. RESET switches at 0.65 V, the middle of its 0.3 V and 1 V limits (p5), and the bench warns between those two. Output high 2.25 V below VCC but never below GND, with no output resistance (make_numbers.py:51); output low 70 Ω to GND, 0.35 V at 5 mA (make_numbers.py:52, p6); current the output sources is drawn from VCC. Discharge 18.75 Ω to GND, 0.15 V at 8 mA (p5). Not modelled: the chip's own supply current, the TRIG and THRES input currents, and the output current limit`,spice:({ref:e,nodes:t})=>{let n=Tt(e),[r,i,a,o,s,c,l,u]=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`].map(e=>t[e]),d=bt(e),f=e=>`d_${n}_${e}`,p=e=>`k_${n}_${e}`,m=`n_${n}_tap`,h=`qa_${n}`,g=`qb_${n}`,_=`o_${n}_p3`,v=`vs_${n}_p3`;return[...d.lines,`r_${n}_div1 ${u} ${s} ${qt}`,`r_${n}_div2 ${s} ${m} ${qt}`,`r_${n}_div3 ${m} ${r} ${qt}`,`b_${n}_thr ${p(`thr`)} 0 v='${vt}+(v(${c})-v(${s}))'`,`b_${n}_trig ${p(`trig`)} 0 v='${vt}+(v(${m})-v(${i}))'`,`b_${n}_rst ${p(`rstl`)} 0 v='${vt}+(${Jt}-(v(${o})-v(${r})))'`,`a_${n}_cmp [${p(`thr`)} ${p(`trig`)} ${p(`rstl`)}] [${f(`thr`)} ${f(`trig`)} ${f(`rstl`)}] adc_${n}`,...[`thr`,`trig`,`rstl`].flatMap(e=>{let t=`w_${n}_${e}_f`,r=`w_${n}_${e}`;return[`r_${n}_w${e} ${p(e)} ${t} ${Nt}`,`c_${n}_w${e} ${t} 0 ${Pt}`,`b_${n}_w${e} ${r} 0 v='${$t}*(v(${t})-${vt})'`,`s_${n}_w${e} ${r} 0 ${r} 0 watch_${n}`]}),`.model watch_${n} sw vt=0 vh=0 ron=1e12 roff=1e12`,`a_${n}_set [${f(`trig`)} ~${f(`rstl`)}] ${f(`s`)} set_${n}`,`a_${n}_thnt [${f(`thr`)} ~${f(`trig`)}] ${f(`thnt`)} and_${n}`,`a_${n}_clr [${f(`rstl`)} ${f(`thnt`)}] ${f(`r`)} clr_${n}`,`a_${n}_q ${f(`s`)} ${f(`r`)} ${d.run} null null ${f(`q`)} ${f(`qb`)} stm_${n}_q`,St(e,`q`,`d_srlatch`,``),`.model set_${n} d_and(rise_delay=${Zt} fall_delay=${Qt})`,`.model and_${n} d_and()`,`.model clr_${n} d_or(rise_delay=${Zt} fall_delay=${Qt})`,`a_${n}_qa [${f(`q`)} ${f(`qb`)}] [${h} ${g}] dac_${n}`,`s_${n}_dis ${l} ${r} ${g} 0 dis_${n}`,`.model dis_${n} sw vt=0.5 vh=0.01 ron=${Xt} roff=1e12`,`b_${n}_drv ${_} ${r} v='v(${h})*max(v(${u})-v(${r})-${Yt},0)-(1-v(${h}))*70*i(${v})'`,`${v} ${_} ${a} 0`,`b_${n}_icc ${u} ${r} i='max(i(${v}),0)'`,...Ct(e,en.map(e=>({name:e.name,out:f(e.node)}))),...xt(e)]},probes:e=>wt(e,en.map(e=>e.name)),logic:{vdd:`8`,vss:`1`,inputs:[{pin:`4`,name:`RESET`,low:{volts:.3},high:{volts:1}}],sensed:[],flags:[]}},nn=e=>e.toLowerCase(),rn=`lts-4801b`,an=[`a`,`b`,`c`,`d`,`e`,`f`,`g`,`h`],on=(e,t)=>`${e}:${t}`,sn={g:`1`,f:`2`,e:`4`,d:`5`,h:`6`,c:`7`,b:`9`,a:`10`},cn=`3`,ln=`8`,un={id:rn,name:`LTS-4801B`,category:`Display`,pins:Array.from({length:10},(e,t)=>String(t+1)),package:{kind:`dip`,pins:10},params:[],controls:[],ratings:[{quantity:`current`,max:.025,tau:.05},{quantity:`reverseVoltage`,max:5,tau:.01}],dice:an.map(e=>[cn,sn[e]]),fail:`open`,source:`Lite-On LTS-4801B, blue (GaN on SiC), common anode, right-hand decimal point (p1): pins 1 G, 2 F, 3 and 8 the common anode (joined inside), 4 E, 5 D, 6 DP, 7 C, 9 B, 10 A (p3). Each of the eight segments is the DSI LED die of 08-spice-demos/diode_led_iv.cir:6 with N 2.5 and IS fitted by scripts/fit-led.ts to VF typ 3.8 V at 20 mA (p4). Ratings per segment: 25 mA continuous, 5 V reverse (p4). The sheet is a third-party copy, read on screen only`,spice:({ref:e,nodes:t})=>{let n=nn(e),r=t[cn];return[`r_${n}_anode ${r} ${t[ln]} 0.01`,...an.flatMap(e=>{let i=`n_${n}_${e}`;return[`vs_${n}_${e} ${r} ${i} 0`,`d_${n}_${e} ${i} ${t[sn[e]]} dm_${n}`]}),ot(`dm_${n}`,ct)]}},dn=e=>e.toLowerCase(),fn=1.1,pn=1.55,mn=.15,hn=5e-9,gn=3.9,_n=4.75,vn=.8,yn=2,bn={IS:1e-8,N:1.05},xn={IS:1e-15,N:1},Sn=Number(.10000000000000009.toFixed(6)),Cn=e=>`on_${dn(e)}`;function wn(e){let t=dn(e);return[`.model dsch_${t} D(IS=${bn.IS} N=${bn.N})`,`.model dbe_${t} D(IS=${xn.IS} N=${xn.N})`,`.model adc_${t} adc_bridge(in_low=${vt} in_high=${vt})`,`.model dac_${t} dac_bridge(out_low=0 out_high=1 out_undef=0.5 t_rise=${hn} t_fall=${hn})`]}function Tn(e,t){let n=dn(e),r=Cn(e);return{on:r,lines:[`b_${n}_on ${r} 0 v='min(max((v(${t.vcc})-v(${t.gnd})-${gn})/${Sn},0),1)'`]}}function En(e,t,n,r){let i=dn(e),a=`${i}_p${t}`,o=`x_${a}`,s=`y_${a}`,c=`k_${a}`,l=`d_${a}`;return{d:l,x:o,lines:[`r_${a}_eq ${r.vcc} ${o} ${n}`,`dsch_${a} ${o} ${r.pin} dsch_${i}`,`dcl_${a} ${r.gnd} ${r.pin} dsch_${i}`,`dbe_${a}_1 ${o} ${s} dbe_${i}`,`dbe_${a}_2 ${s} ${r.gnd} dbe_${i}`,`b_${a}_in ${c} 0 v='(v(${o})-v(${r.gnd}))/(${1/vt}*${fn})'`,`a_${a}_in [${c}] [${l}] adc_${i}`]}}function Dn(e,t,n,r,i=120){let a=dn(e),o=`qa_${a}_p${t}`,s=`(${mn}+v(${o})*(v(${r.vcc})-v(${r.gnd})-${pn}-${mn}))`,c=`(25+v(${o})*(${i}-25))`,l=`v(${Cn(e)})*(${s}-(v(${r.pin})-v(${r.gnd})))/${c}`;return{qa:o,lines:[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_h ${r.vcc} ${r.pin} i='v(${o})*${l}'`,`b_${a}_p${t}_l ${r.gnd} ${r.pin} i='(1-v(${o}))*${l}'`]}}function On(e,t,n,r,i){let a=dn(e),o=`qa_${a}_p${t}`;return{qa:o,lines:[`a_${a}_p${t}_out [${n}] [${o}] dac_${a}`,`b_${a}_p${t}_sink ${r.pin} ${r.gnd} i='v(${Cn(e)})*v(${o})*max(0,v(${r.pin})-v(${r.gnd})-${mn})/${i}'`]}}function kn(e,t,n,r,i,a){let o=dn(e),s=typeof r==`number`?`${r}`:`${r.high}+(${r.low}-${r.high})*(${i.map(e=>`(1-v(${e}))`).join(`+`)})/${i.length}`,c=a.map(e=>`(v(${t.vcc})-v(${e.x}))/${e.rEq}`).join(`+`);return[`b_${o}_icc ${t.vcc} ${t.gnd} i='v(${n})*max(0,(${s})-(${c}))'`]}function An(e,t,n){return{vdd:t,vss:n,inputs:e.map(e=>({pin:e.pin,name:e.name,low:{volts:vn},high:{volts:yn}})),sensed:[],flags:[],floatsHigh:!0,minSupply:_n}}var jn=e=>e.toLowerCase(),Mn=`16`,Nn=`8`,Pn={B:`1`,C:`2`,LT:`3`,"BI/RBO":`4`,RBI:`5`,D:`6`,A:`7`},Fn=[[`a`,`13`],[`b`,`12`],[`c`,`11`],[`d`,`10`],[`e`,`9`],[`f`,`15`],[`g`,`14`]],In={A:25e3,B:25e3,C:25e3,D:25e3,LT:2e4,RBI:2e4,"BI/RBO":2e4},Ln=[`1111110`,`0110000`,`1101101`,`1111001`,`0110011`,`1011011`,`0011111`,`1110000`,`1111111`,`1110011`,`0001101`,`0011001`,`0100011`,`1001011`,`0001111`,`0000000`],Rn=8.3,zn=62.5,Bn=1e-7,Vn=15,Hn=.007,Un=Object.entries(Pn).map(([e,t])=>({pin:t,name:e})).sort((e,t)=>Number(e.pin)-Number(t.pin)),Wn={id:`74ls47`,name:`74LS47`,category:`Logic`,pins:Array.from({length:16},(e,t)=>String(t+1)),package:{kind:`dip`,pins:16},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[...[Mn,...Un.map(e=>e.pin)].map(e=>({pos:e,neg:Nn})),...Fn.map(([,e])=>({pos:e,neg:Nn,max:Vn}))]}],source:`BCD-to-seven-segment decoder/driver, SDLS111: pins p1, function table T1 p3. LT low lights every segment; BI/RBO low turns every segment off, whatever the other inputs; RBI low at code 0 with LT high pulls BI/RBO low, which blanks the digit. Segment outputs a to g are open collector, active low, for a common-anode display: ON sinks through 0.15 V plus 8.3 Ω (VO(on) typ 0.25 V at 12 mA and 0.35 V at 24 mA, p11), OFF draws nothing. BI/RBO pulls low through 0.15 V plus 62.5 Ω (VOL typ 0.25 V at 1.6 mA and 0.35 V at 3.2 mA, p11); its high output is not modelled, so left open it reads HIGH like the other inputs. Inputs A to D 25 kΩ, LT, RBI and BI/RBO 20 kΩ (p8). Delays 100 ns, the maximum the sheet prints (p11), with 5 ns edges. ICC 7 mA typ (p11). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70), read HIGH above 1.1 V at its base node. The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V (p11). Over 7 V on VCC or any input, or over 15 V on a segment output (VO(off) max, p11), damages the chip; a negative input does not`,spice:({ref:e,nodes:t})=>{let n=jn(e),r=t[Mn],i=t[Nn],a=e=>({pin:t[e],vcc:r,gnd:i}),o=Tn(e,{vcc:r,gnd:i}),s=[...wn(e),...o.lines,`.model and_${n} d_and()`,`.model or_${n} d_or()`,`.model seg_${n} d_and(rise_delay=${Bn} fall_delay=${Bn})`],c={},l=[];for(let{pin:t,name:n}of Un){let r=En(e,t,In[n],a(t));s.push(...r.lines),c[n]=r.d,l.push({x:r.x,rEq:In[n]})}let u=e=>`d_${n}_k${e}`;for(let e=0;e<16;e++){let t=(t,n)=>(e&t)===0?`~${n}`:n;s.push(`a_${n}_k${e} [${t(8,c.D)} ${t(4,c.C)} ${t(2,c.B)} ${t(1,c.A)}] ${u(e)} and_${n}`)}let d=On(e,Pn[`BI/RBO`],`d_${n}_rbo`,a(Pn[`BI/RBO`]),zn);return s.push(`a_${n}_rbo [~${c.RBI} ${u(0)} ${c.LT}] d_${n}_rbo and_${n}`,...d.lines),Fn.forEach(([t,r],i)=>{let o=Ln.flatMap((e,t)=>e[i]===`1`?[u(t)]:[]),l=`d_${n}_lit${t}`,d=`d_${n}_seg${t}`;s.push(`a_${n}_lit${t} [~${c.LT} ${o.join(` `)}] ${l} or_${n}`,`a_${n}_seg${t} [${c[`BI/RBO`]} ${l}] ${d} seg_${n}`,...On(e,r,d,a(r),Rn).lines)}),s.push(...kn(e,{vcc:r,gnd:i},o.on,Hn,[],l)),s},logic:An(Un,Mn,Nn)},Gn=e=>e.toLowerCase(),Kn=3e-9,qn=1e-9,Jn=1e-8,Yn=e=>e.flatMap(e=>[`${e.n}m`,`${e.n}s`]),Xn=`Each flip-flop is a master and a slave latch, which the bench carries through a rebuild; for the first microsecond after one the latches hold, so a clock already high or low is not counted again, and a CLR or PRE that is already low waits out that microsecond before it acts. The gates in front of the latches turn on in 3 ns and off in 1 ns (4 ns and 2 ns for reset, 10 ns to let go of PRE and CLR together), so one hand-over finishes before the next starts. That adds 3 to 5 ns to CLK to Q, on top of the sheet delay at the output, and is not a datasheet number. PRE and CLR low together hold Q and Q̄ HIGH, and whichever is released last decides (the p1 dagger note). While the supply is under 3.95 V both latches are cleared, so a flip-flop starts, and comes back from a sagging supply, with Q LOW (a real chip comes up at random). Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input reads HIGH. Output HIGH is VCC - 1.55 V behind 120 Ω, LOW 0.15 V plus 25 Ω, which fit VOH typ 3.4 V at -0.4 mA and VOL typ 0.25 V at 4 mA and 0.35 V at 8 mA (SDLS119 p5, SDLS011 p4), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS112A input low). Over 7 V on VCC or any input damages the chip; a negative input does not`;function Zn(e){let t=e.flops.flatMap(e=>Object.entries(e.ins).map(([t,n])=>({pin:n,name:`${e.n}${t}`}))).sort((e,t)=>Number(e.pin)-Number(t.pin));return{id:e.id,name:e.name,category:`Logic`,pins:Array.from({length:e.pins},(e,t)=>String(t+1)),package:{kind:`dip`,pins:e.pins},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[e.vcc,...t.map(e=>e.pin)].map(t=>({pos:t,neg:e.gnd}))}],source:`${e.source}. ${Xn}`,spice:({ref:t,nodes:n})=>{let r=Gn(t),i=n[e.vcc],a=n[e.gnd],o=e=>({pin:n[e],vcc:i,gnd:a}),s=e=>`d_${r}_${e}`,c=Tn(t,{vcc:i,gnd:a}),l=bt(t),u=[...wn(t),...c.lines,...l.lines,`a_${r}_pwr [${c.on}] [${s(`pwr`)}] adc_${r}`,`.model lat_${r} d_and(rise_delay=${Kn} fall_delay=${qn})`,`.model both_${r} d_and(rise_delay=${qn} fall_delay=${Jn})`,`.model and_${r} d_and()`,`.model or_${r} d_or()`,`.model buf_${r} d_buffer(rise_delay=${e.tplh} fall_delay=${e.tphl})`],d=[],f=[];for(let n of e.flops){let i=e=>s(`${n.n}${e}`),a=r=>{let i=n.ins[r],a=e.rEq[r],s=En(t,i,a,o(i));return u.push(...s.lines),f.push({x:s.x,rEq:a}),s.d},c=a(`CLK`),p=a(`PRE`),m=a(`CLR`),[h,g]=e.edge===`rise`?[`~${c}`,c]:[c,`~${c}`];u.push(`a_${r}_${n.n}men [${h} ${l.run}] ${i(`men`)} lat_${r}`,`a_${r}_${n.n}sen [${g} ${l.run}] ${i(`sen`)} lat_${r}`,`a_${r}_${n.n}set [~${p} ${m} ${s(`pwr`)} ${l.run}] ${i(`set`)} lat_${r}`,`a_${r}_${n.n}clear [~${m} ~${s(`pwr`)}] ${i(`clear`)} or_${r}`,`a_${r}_${n.n}rst [${i(`clear`)} ${l.run}] ${i(`rst`)} lat_${r}`);let _;if(e.edge===`rise`)_=a(`D`);else{let e=a(`J`),t=a(`K`);_=i(`jk`),u.push(`a_${r}_${n.n}jq [${e} ${i(`sb`)}] ${i(`jq`)} and_${r}`,`a_${r}_${n.n}kq [~${t} ${i(`s`)}] ${i(`kq`)} and_${r}`,`a_${r}_${n.n}jk [${i(`jq`)} ${i(`kq`)}] ${_} or_${r}`)}u.push(`a_${r}_${n.n}m ${_} ${i(`men`)} ${i(`set`)} ${i(`rst`)} ${i(`m`)} ${i(`mb`)} stm_${r}_${n.n}m`,`a_${r}_${n.n}s ${i(`m`)} ${i(`sen`)} ${i(`set`)} ${i(`rst`)} ${i(`s`)} ${i(`sb`)} stm_${r}_${n.n}s`,St(t,`${n.n}m`,`d_dlatch`,``),St(t,`${n.n}s`,`d_dlatch`,``),`a_${r}_${n.n}both [~${p} ~${m} ${l.run}] ${i(`both`)} both_${r}`,`a_${r}_${n.n}q [${i(`s`)} ${i(`both`)}] ${i(`q`)} or_${r}`,`a_${r}_${n.n}qb [${i(`sb`)} ${i(`both`)}] ${i(`qb`)} or_${r}`,`a_${r}_${n.n}qd ${i(`q`)} ${i(`qd`)} buf_${r}`,`a_${r}_${n.n}qbd ${i(`qb`)} ${i(`qbd`)} buf_${r}`);for(let[e,r]of[[n.q,i(`qd`)],[n.qb,i(`qbd`)]]){let n=Dn(t,e,r,o(e));u.push(...n.lines),d.push(n.qa)}}return u.push(...kn(t,{vcc:i,gnd:a},c.on,e.icc,d,f),...Ct(t,Yn(e.flops).map(e=>({name:e,out:s(e)})))),u},probes:t=>wt(t,Yn(e.flops)),logic:An(t,e.vcc,e.gnd)}}var Qn=[Zn({id:`74ls74a`,name:`74LS74A`,pins:14,vcc:`14`,gnd:`7`,edge:`rise`,flops:[{n:1,ins:{CLR:`1`,D:`2`,CLK:`3`,PRE:`4`},q:`5`,qb:`6`},{n:2,ins:{CLR:`13`,D:`12`,CLK:`11`,PRE:`10`},q:`9`,qb:`8`}],rEq:{CLK:18e3,D:31e3,PRE:8250,CLR:8250},icc:.004,tplh:13e-9,tphl:25e-9,source:`dual D positive-edge-triggered flip-flop with preset and clear, SDLS119: pins and function table p1; D goes to Q on the rising CLK edge. Inputs: CLK 18 kΩ and D 31 kΩ, and the 120 Ω pull-up, as drawn in the schematic (p3); PRE and CLR 8.25 kΩ, the SN74LS112A's figure for its -0.8 mA inputs (SDLS011 p3), as these have IIL -0.8 mA too (p5) and the schematic draws 16 kΩ networks with no single equivalent. ICC 4 mA typ; tPLH 13 ns, tPHL 25 ns typ (p5)`}),Zn({id:`74ls112a`,name:`74LS112A`,pins:16,vcc:`16`,gnd:`8`,edge:`fall`,flops:[{n:1,ins:{CLK:`1`,K:`2`,J:`3`,PRE:`4`,CLR:`15`},q:`5`,qb:`6`},{n:2,ins:{CLK:`13`,K:`12`,J:`11`,PRE:`10`,CLR:`14`},q:`9`,qb:`7`}],rEq:{J:3e4,K:3e4,CLK:8250,PRE:8250,CLR:8250},icc:.004,tplh:15e-9,tphl:15e-9,source:`dual J-K negative-edge-triggered flip-flop with preset and clear, SDLS011: pins and function table p1; on the falling CLK edge J K = H L sets, L H clears, H H toggles and L L holds. Inputs: J and K 30 kΩ, CLK, PRE and CLR 8.25 kΩ, the equivalent of each input (p3); 120 Ω pull-up, typical of all outputs (p3). ICC 4 mA typ (p4); tPLH 15 ns, tPHL 15 ns typ (p5)`})],$n=e=>e.toLowerCase(),er=`14`,tr=`7`,nr=Array.from({length:14},(e,t)=>String(t+1)),rr=(e,t,n,r)=>({y:r,ins:[{pin:t,name:`${e}A`},{pin:n,name:`${e}B`}]}),ir=[rr(1,`1`,`2`,`3`),rr(2,`4`,`5`,`6`),rr(3,`10`,`9`,`8`),rr(4,`13`,`12`,`11`)],ar=[rr(1,`1`,`2`,`3`),rr(2,`4`,`5`,`6`),rr(3,`9`,`10`,`8`),rr(4,`12`,`13`,`11`)],or=[rr(1,`2`,`3`,`1`),rr(2,`5`,`6`,`4`),rr(3,`8`,`9`,`10`),rr(4,`11`,`12`,`13`)],sr=[[`1`,`2`],[`3`,`4`],[`5`,`6`],[`9`,`8`],[`11`,`10`],[`13`,`12`]].map(([e,t],n)=>({y:t,ins:[{pin:e,name:`${n+1}A`}]})),cr=`Each input is the lab7a floating-input stage (08-spice-demos/lab7a_floating_input/sim_floating_input.py:62-70): R_eq from VCC to a base node, a Schottky diode to the pin, a clamp diode from GND and two base-emitter diodes, read HIGH above 1.1 V at the base node, so an open input floats to 1.32 V and reads HIGH. Output HIGH is VCC - 1.55 V behind the pull-up (VOH typ 3.4 V at -0.4 mA, SDLS025D 6.6), LOW 0.15 V plus 25 Ω (VOL typ 0.25 V at 4 mA, 0.35 V at 8 mA, SDLS025D 6.6), with 5 ns edges (no sheet gives one). The outputs fade from on at 4.0 V of supply to off at 3.9 V; the bench warns below the 4.75 V minimum and between VIL 0.8 V and VIH 2.0 V. The supply draws the typical ICC in total, or what the input stages draw where that is more (every LS00 input low). Over 7 V on VCC or any input damages the chip; a negative input does not`;function lr(e){let t=e.gates.flatMap(e=>e.ins).sort((e,t)=>Number(e.pin)-Number(t.pin));return{id:e.id,name:e.name,category:`Logic`,pins:nr,package:{kind:`dip`,pins:14},params:[],controls:[],fail:`open`,ratings:[{quantity:`voltage`,max:7,tau:.01,pairs:[er,...t.map(e=>e.pin)].map(e=>({pos:e,neg:tr}))}],source:`${e.source}. ${cr}`,spice:({ref:t,nodes:n})=>{let r=$n(t),i=n[er],a=n[tr],o=e=>({pin:n[e],vcc:i,gnd:a}),s=Tn(t,{vcc:i,gnd:a}),c=[...wn(t),...s.lines,`.model gate_${r} ${e.kind}(rise_delay=${e.tplh} fall_delay=${e.tphl})`],l=[],u=[];return e.gates.forEach((n,i)=>{let a=n.ins.map(n=>En(t,n.pin,e.rEq,o(n.pin))),s=`d_${r}_y${n.y}`,d=a.length===1?a[0].d:`[${a.map(e=>e.d).join(` `)}]`,f=Dn(t,n.y,s,o(n.y),e.rHigh);c.push(...a.flatMap(e=>e.lines),`a_${r}_g${i+1} ${d} ${s} gate_${r}`,...f.lines),l.push(f.qa),u.push(...a.map(t=>({x:t.x,rEq:e.rEq})))}),c.push(...kn(t,{vcc:i,gnd:a},s.on,e.icc,l,u)),c},logic:An(t,er,tr)}}var ur=[lr({id:`74ls00`,name:`74LS00`,kind:`d_nand`,gates:ir,rEq:2e4,icc:{high:8e-4,low:.0024},tplh:9e-9,tphl:1e-8,source:`quad 2-input NAND, SDLS025D: pins p3, function table p10 (8.4). Inputs 20 kΩ as in the lab7a sim (the sheet has no input schematic); 120 Ω pull-up as drawn in SDLS027 p2. ICCH 0.8 mA, ICCL 2.4 mA typ (6.6); tPLH 9 ns, tPHL 10 ns typ (6.9)`}),lr({id:`74ls02`,name:`74LS02`,kind:`d_nor`,gates:or,rEq:2e4,icc:{high:.0016,low:.0028},tplh:1e-8,tphl:1e-8,source:`quad 2-input NOR, SDLS027: pins and function table p1, outputs on 1, 4, 10 and 13. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 1.6 mA, ICCL 2.8 mA typ; tPLH 10 ns, tPHL 10 ns typ (p4)`}),lr({id:`74ls04`,name:`74LS04`,kind:`d_inverter`,gates:sr,rEq:2e4,icc:{high:.0012,low:.0036},tplh:9e-9,tphl:1e-8,source:`hex inverter, SDLS029C: pins p1, function table p2. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p4). ICCH 1.2 mA, ICCL 3.6 mA typ; tPLH 9 ns, tPHL 10 ns typ (p6)`}),lr({id:`74ls08`,name:`74LS08`,kind:`d_and`,gates:ar,rEq:2e4,icc:{high:.0024,low:.0044},tplh:8e-9,tphl:1e-8,source:`quad 2-input AND, SDLS033: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 2.4 mA, ICCL 4.4 mA typ; tPLH 8 ns, tPHL 10 ns typ (p4)`}),lr({id:`74ls32`,name:`74LS32`,kind:`d_or`,gates:ar,rEq:2e4,icc:{high:.0031,low:.0049},tplh:14e-9,tphl:14e-9,source:`quad 2-input OR, SDLS100: pins and function table p1. Inputs 20 kΩ and the 120 Ω pull-up as drawn in the schematic (p2). ICCH 3.1 mA, ICCL 4.9 mA typ; tPLH 14 ns, tPHL 14 ns typ (p4)`}),lr({id:`74ls86a`,name:`74LS86A`,kind:`d_xor`,gates:ar,rEq:12500,icc:.0061,tplh:12e-9,tphl:1e-8,rHigh:150,source:`quad 2-input exclusive-OR, SDLS124 (marked obsolete): pins p1, function table p2. Inputs 12.5 kΩ, the equivalent of each input, and a 150 Ω pull-up, typical of all outputs (p2), so a shorted output gives 23 mA. ICC 6.1 mA typ; tPLH 12 ns, tPHL 10 ns typ with the other input low (p4)`})],R=e=>e.toLowerCase();function dr(e,t,n){let r=t[n];if(typeof r!=`number`||!Number.isFinite(r))throw Error(`part ${e}: parameter ${n} is ${String(r)}`);return String(r)}var fr=(e,t,n,r=``)=>`vs_${R(e)}${r} ${t} ${n} 0`,pr=(e,t,n)=>`vc_${R(e)}_${t.name} ctl_${R(e)}_${t.name} 0 dc ${n[t.name]??t.initial}`,z=(e,t)=>`n_${R(e)}_${t}`,mr=(e,t,n,r={})=>({name:e,nominal:t,unit:n,...r}),hr=(e,t)=>({quantity:`power`,max:e,tau:t}),gr={id:`resistor`,name:`Resistor`,category:`Passive`,pins:[`a`,`b`],package:{kind:`axial`,span:4},params:[mr(`R`,1e3,`Ω`,{tol:.05,min:.001,max:1e9}),mr(`tol`,.05,``,{min:.01,max:.05})],controls:[],ratings:[hr(.25,2)],fail:`open`,source:`ideal element: a SPICE resistor at the drawn value, no parasitics`,spice:({ref:e,nodes:t,v:n})=>{let r=z(e,`m`);return[fr(e,t.a,r),`r_${R(e)} ${r} ${t.b} ${dr(e,n,`R`)}`]}};function _r(e,t,n,r){let i={name:`position`,kind:`position`,initial:.5};return{id:e,name:t,category:`Passive`,pins:[`a`,`w`,`b`],package:n,params:[mr(`Rt`,1e4,`Ω`,{tol:.2,min:100,max:1e6})],controls:[i],ratings:[r],fail:`open`,source:`ideal element: two behavioural resistors split at the wiper position (at least 0.5 Ω each)`,spice:({ref:e,nodes:t,v:n,ctl:r})=>{let a=r(`position`),o=z(e,`ma`),s=z(e,`mb`);return[pr(e,i,n),fr(e,t.a,o,`_a`),`r_${R(e)}_a ${o} ${t.w} r='max(${dr(e,n,`Rt`)}*(1-V(${a})),0.5)'`,`r_${R(e)}_b ${t.w} ${s} r='max(${dr(e,n,`Rt`)}*V(${a}),0.5)'`,fr(e,s,t.b,`_b`)]}}}function vr(e,t,n,r,i,a,o={}){return{id:e,name:t,category:`Passive`,pins:[`a`,`b`],package:n,params:[mr(`C`,1e-7,`F`,{tol:r,min:1e-12,max:1})],controls:[],ratings:[{quantity:`voltage`,max:i,tau:a}],fail:`short`,source:`ideal element: a SPICE capacitor at the drawn value, no ESR or leakage`,spice:({ref:e,nodes:t,v:n})=>{let r=z(e,`m`);return[fr(e,t.a,r),`c_${R(e)} ${r} ${t.b} ${dr(e,n,`C`)}`]},...o}}var yr={id:`cap-electrolytic`,name:`Electrolytic capacitor`,category:`Passive`,pins:[`p`,`n`],package:{kind:`radial`,span:2},params:[mr(`C`,1e-5,`F`,{tol:.2,min:1e-9,max:1}),mr(`Vrated`,25,`V`,{min:1,max:1e3})],controls:[],ratings:[{quantity:`voltage`,max:25,tau:1,param:`Vrated`},{quantity:`reverseVoltage`,max:1,tau:1}],fail:`short`,source:`ideal element: a SPICE capacitor at the drawn value, no ESR or leakage`,spice:({ref:e,nodes:t,v:n})=>{let r=z(e,`m`);return[fr(e,t.p,r),`c_${R(e)} ${r} ${t.n} ${dr(e,n,`C`)}`]}},br={id:`inductor`,name:`Inductor`,category:`Passive`,pins:[`a`,`b`],package:{kind:`axial`,span:4},params:[mr(`L`,.001,`H`,{tol:.1,min:1e-9,max:10}),mr(`Rs`,1,`Ω`,{min:.001,max:1e4})],controls:[],ratings:[],fail:`open`,source:`ideal element: a SPICE inductor in series with Rs (Rs defaults to 1 Ω, not from a measurement)`,spice:({ref:e,nodes:t,v:n})=>{let r=z(e,`m1`),i=z(e,`m2`);return[fr(e,t.a,r),`l_${R(e)} ${r} ${i} ${dr(e,n,`L`)}`,`r_${R(e)}_s ${i} ${t.b} ${dr(e,n,`Rs`)}`]}};function xr(e,t){return{id:e,name:e.toUpperCase(),category:`Diode`,pins:[`a`,`k`],package:{kind:`axial`,span:4},params:[],controls:[],ratings:[{quantity:`current`,max:1,tau:.5},{quantity:`reverseVoltage`,max:t,tau:.5}],fail:`short`,source:`DLAB, fitted to a SIMULATED Lab 1 forward sweep (08-spice-demos/lab1/diode_forward.cir; no bench data yet); BV ${t} V is the part's rating`,spice:({ref:e,nodes:n})=>{let r=z(e,`m`);return[fr(e,n.a,r),`d_${R(e)} ${r} ${n.k} dm_${R(e)}`,et(`dm_${R(e)}`,t)]}}}var Sr=[{quantity:`current`,max:.03,tau:.05},{quantity:`reverseVoltage`,max:5,tau:.01}],Cr=`the generic red LED DSI of 08-spice-demos/diode_led_iv.cir:6`,wr={red:`${Cr} (about 1.78 V at 20 mA)`,yellow:`${Cr} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,green:`${Cr} with IS fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,blue:`${Cr} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`,white:`${Cr} with N 2.0 and IS fitted by scripts/fit-led.ts to a 3.1 V target at 20 mA (not measured)`};function Tr(e){return{id:`led-${e}`,name:`LED ${e}`,category:`LED`,pins:[`a`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:Sr,fail:`open`,source:wr[e],spice:({ref:t,nodes:n})=>{let r=z(t,`m`);return[fr(t,n.a,r),`d_${R(t)} ${r} ${n.k} dm_${R(t)}`,st(`dm_${R(t)}`,e)]}}}var Er={id:`led-rgb-cc`,name:`LED RGB (common cathode)`,category:`LED`,pins:[`r`,`g`,`b`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:Sr,dice:[[`r`,`k`],[`g`,`k`],[`b`,`k`]],fail:`open`,source:`three dice: red is ${wr.red}; green and blue are DSI fitted by scripts/fit-led.ts to 2.0 V and 3.1 V targets at 20 mA (not measured)`,spice:({ref:e,nodes:t})=>[`r`,`g`,`b`].flatMap(n=>{let r=n===`r`?`red`:n===`g`?`green`:`blue`,i=z(e,`m${n}`);return[fr(e,t[n],i,`_${n}`),`d_${R(e)}_${n} ${i} ${t.k} dm_${R(e)}_${n}`,st(`dm_${R(e)}_${n}`,r)]})},Dr={id:`led-bicolor`,name:`LED bicolor (red/green)`,category:`LED`,pins:[`a`,`k`],package:{kind:`led5mm`},params:[],controls:[],ratings:Sr,fail:`open`,source:`two dice anti-parallel: red is ${wr.red}; green is DSI fitted by scripts/fit-led.ts to a 2.0 V target at 20 mA (not measured)`,spice:({ref:e,nodes:t})=>{let n=z(e,`m`);return[fr(e,t.a,n),`d_${R(e)}_1 ${n} ${t.k} dm_${R(e)}_1`,st(`dm_${R(e)}_1`,`red`),`d_${R(e)}_2 ${t.k} ${n} dm_${R(e)}_2`,st(`dm_${R(e)}_2`,`green`)]}},Or={id:`bulb`,name:`Bulb`,category:`Lamp`,pins:[`a`,`b`],package:{kind:`bulb`},params:[],controls:[],ratings:[{quantity:`voltage`,max:7,tau:.5}],fail:`open`,source:`fitted to the Lab 1 bench sweep: 08-spice-demos/lab1/fitted_bench_models.json ("bulb"), written as in lab1/bench_bulb.cir`,spice:({ref:e,nodes:t})=>{let n=z(e,`m`);return[fr(e,t.a,n),...ut(R(e),n,t.b,`tk_${R(e)}`)]},probes:e=>[`v(tk_${R(e)})`]};function kr(e,t,n,r){return{id:e,name:t,category:`Source`,pins:[`p`,`n`],package:{kind:`battery`},params:[mr(`EMF`,n.EMF,`V`,{min:0,max:100}),mr(`Rint`,n.Rint,`Ω`,{min:.001,max:1e4})],controls:[],ratings:[],fail:`open`,source:r,spice:({ref:e,nodes:t,v:n})=>{let r=z(e,`e`);return[`vb_${R(e)} ${r} ${t.n} dc ${dr(e,n,`EMF`)}`,`r_${R(e)} ${r} ${t.p} ${dr(e,n,`Rint`)}`]}}}var Ar=e=>({name:e,kind:`toggle`,initial:0}),jr=`ideal element: SPICE switches, 0.05 Ω closed and 1e12 Ω open (models.ts switchModel)`;function Mr(e,t,n,r,i,a){return`s_${R(e)}${t} ${n} ${r} ${i} ${a} swm_${R(e)}`}function Nr(e,t,n,r,i,a){let o=n===`toggle`?Ar(`state`):{name:`pressed`,kind:`momentary`,initial:0};return{id:e,name:t,category:`Switch`,pins:i,package:r,params:[],controls:[o],ratings:[],fail:`open`,source:jr,spice:({ref:e,nodes:t,v:n,ctl:r})=>[pr(e,o,n),Mr(e,``,t[i[0]],t[i[i.length===4?2:1]],r(o.name),`0`),pt(`swm_${R(e)}`),...a.map(([n,r],i)=>`r_${R(e)}_j${i+1} ${t[n]} ${t[r]} 1e-3`)]}}var Pr={id:`toggle-spdt`,name:`Toggle SPDT`,category:`Switch`,pins:[`c`,`a`,`b`],package:{kind:`switch`,pins:3},params:[],controls:[Ar(`state`)],ratings:[],fail:`open`,source:jr,spice:({ref:e,nodes:t,v:n,ctl:r})=>{let i=z(e,`one`);return[pr(e,Ar(`state`),n),`vk_${R(e)}_one ${i} 0 dc 1`,Mr(e,`_a`,t.c,t.a,i,r(`state`)),Mr(e,`_b`,t.c,t.b,r(`state`),`0`),pt(`swm_${R(e)}`)]}},Fr={id:`toggle-3pos`,name:`Toggle on-off-on`,category:`Switch`,pins:[`c`,`a`,`b`],package:{kind:`switch`,pins:3},params:[],controls:[{name:`position`,kind:`position`,initial:0}],ratings:[],fail:`open`,source:jr,spice:({ref:e,nodes:t,v:n,ctl:r})=>[pr(e,{name:`position`,kind:`position`,initial:0},n),Mr(e,`_a`,t.c,t.a,`0`,r(`position`)),Mr(e,`_b`,t.c,t.b,r(`position`),`0`),pt(`swm_${R(e)}`)]};function Ir(e){let t=[...Array.from({length:e},(e,t)=>`a${t+1}`),...Array.from({length:e},(e,t)=>`b${t+1}`)],n=Array.from({length:e},(e,t)=>Ar(`s${t+1}`));return{id:`dip-switch-${e}`,name:`DIP switch ${e}`,category:`Switch`,pins:t,package:{kind:`dip-switch`,n:e},params:[],controls:n,ratings:[],fail:`open`,source:jr,spice:({ref:e,nodes:t,v:r,ctl:i})=>[...n.map(t=>pr(e,t,r)),...n.map((n,r)=>Mr(e,`_${r+1}`,t[`a${r+1}`],t[`b${r+1}`],i(n.name),`0`)),pt(`swm_${R(e)}`)]}}var Lr=(()=>{let e=[1,2,3,4],t=e.map(e=>Ar(`s${e}`));return{id:`quad-dpst`,name:`Quad DPST switch`,category:`Switch`,pins:e.flatMap(e=>[`s${e}a1`,`s${e}b1`,`s${e}a2`,`s${e}b2`]),package:{kind:`switch`,pins:16},params:[],controls:t,ratings:[],fail:`open`,source:jr,spice:({ref:n,nodes:r,v:i,ctl:a})=>[...t.map(e=>pr(n,e,i)),...e.flatMap(e=>[Mr(n,`_${e}_1`,r[`s${e}a1`],r[`s${e}b1`],a(`s${e}`),`0`),Mr(n,`_${e}_2`,r[`s${e}a2`],r[`s${e}b2`],a(`s${e}`),`0`)]),pt(`swm_${R(n)}`)]}})(),Rr={id:`lm741`,name:`LM741 op-amp`,category:`Op-amp`,pins:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],package:{kind:`dip`,pins:8},params:[],controls:[],ratings:[],fail:`open`,source:`uA741 Boyle macromodel, 08-spice-demos/lab5/spice/ua741.lib:8-41, unchanged. Pins 2 inv, 3 non-inv, 4 V-, 6 out, 7 V+ (ua741.lib:7); pins 1, 5 and 8 are not in the model. Caveat: output swing and current limit optimistic (lab5/README.md:17-19). The macromodel references earth internally: tie your circuit common to the supply GND`,spice:({ref:e,nodes:t})=>[`x_${R(e)} ${t[3]} ${t[2]} ${t[7]} ${t[4]} ${t[6]} ua741_${R(e)}`,...gt(`ua741_${R(e)}`)],probes:e=>ht.map(t=>`v(x_${R(e)}.${t})`)},zr=2*Math.PI*3e6,Br=1.2,Vr=1e-12;function Hr(e,t,n,r,i,a,o){let s=z(e,`${t}i`),c=`(V(${a})+V(${o}))/2`,l=`(${c}+V(${s}))`,u=`max(V(${a})-${Br},${c})`,d=`min(V(${o})+${Br},${c})`,f=`((${l}>=${u} && V(${n})>V(${r})) || (${l}<=${d} && V(${n})<V(${r})))`,p=`(${`max(min(${l},${u}),${d})`}-V(${i}))/1`;return[`b_${R(e)}_${t}i 0 ${s} I = '${Vr*zr}*(V(${n})-V(${r}))*(${f} ? 0 : 1)'`,`c_${R(e)}_${t}i ${s} 0 ${Vr}`,`b_${R(e)}_${t}o 0 ${i} I = '${p}'`,`b_${R(e)}_${t}s ${a} 0 I = 'max(${p},0)'`,`b_${R(e)}_${t}k 0 ${o} I = 'max(-${p},0)'`]}var Ur={id:`tl082`,name:`TL082`,category:`Op-amp`,pins:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],package:{kind:`dip`,pins:8},params:[],controls:[],ratings:[],fail:`open`,source:`op-amp model from the Chua circuit simulation code: each output follows an integrator at 2π·3 MHz per volt, clips 1.2 V inside each rail (±7.8 V on ±9 V) and stops integrating at a limit (no windup). No input current, offset, slew limit, noise or supply current. The integrator counts from the rails' midpoint and the output draws its current from V+ and V- through 1 Ω, so the chip works on a floating supply; the 1 Ω and the integrator's 1 pF are numerical aids`,spice:({ref:e,nodes:t})=>[...Hr(e,`a`,t[3],t[2],t[1],t[8],t[4]),...Hr(e,`b`,t[5],t[6],t[7],t[8],t[4])],probes:e=>[`v(${z(e,`ai`)})`,`v(${z(e,`bi`)})`]},Wr={id:`1n4148`,name:`1N4148`,category:`Diode`,pins:[`a`,`k`],package:{kind:`axial`,span:4},params:[],controls:[],ratings:[],fail:`short`,source:`provisional: IS and N from the Chua circuit analysis code; no RS/CJO; vendor model not yet added`,spice:({ref:e,nodes:t})=>{let n=z(e,`m`);return[fr(e,t.a,n),`d_${R(e)} ${n} ${t.k} dm_${R(e)}`,tt(`dm_${R(e)}`)]}},Gr={name:`lux`,kind:`position`,initial:100,min:.1,max:1e5,scale:`log`},Kr={id:`ldr`,name:`LDR (GL5528)`,category:`Sensors`,pins:[`a`,`b`],package:{kind:`radial`,span:2},params:[mr(`r10`,15e3,`Ω`,{tol:.333,min:.001,max:1e9}),mr(`rdark`,1e6,`Ω`,{min:.001,max:1e9})],controls:[Gr],ratings:[],fail:`open`,source:`GL5528, lasertrack/parts.py:32-36: 10-20 kΩ at 10 lux, so r10 is 15 kΩ ± 33.3 % (the midpoint and half-width of that range); 1 MΩ dark; gamma 0.6. R = r10 (lux/10)^-0.6, at most rdark. Rise and decay times (:37-38) not modelled; no power rating`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[pr(e,Gr,n),`r_${R(e)} ${t.a} ${t.b} r='min(${dr(e,n,`r10`)}*pow(max(V(${r(`lux`)}),1e-3)/10,-0.6),${dr(e,n,`rdark`)})'`]},qr={id:`bpw34`,name:`BPW34 photodiode`,category:`Sensors`,pins:[`a`,`k`],package:{kind:`radial`,span:2},params:[],controls:[Gr],ratings:[],fail:`open`,source:`provisional: a diode with IS 2 nA, the dark current at V_R = 10 V (qdice/parts.py:32-33), and CJO 70 pF (lasertrack/parts.py:64), other terms SPICE defaults; in parallel a photocurrent from K to A of 70 µA at 1000 lux (short-circuit current at 1 klx, illuminant A, lasertrack/parts.py:63). IS is the 10 V dark current, so the open-circuit voltage reads low (at zero bias the dark current is far smaller). No ratings in the files`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[pr(e,Gr,n),`d_${R(e)} ${t.a} ${t.k} dm_${R(e)}`,rt(`dm_${R(e)}`),`b_${R(e)} ${t.k} ${t.a} I=${it(r(`lux`))}`]},Jr={name:`temp_c`,kind:`position`,initial:25,min:-20,max:120},Yr={id:`ntc-10k`,name:`NTC thermistor 10 kΩ`,category:`Sensors`,pins:[`a`,`b`],package:{kind:`radial`,span:2},params:[mr(`r25`,1e4,`Ω`,{tol:.01,min:.001,max:1e9}),mr(`beta`,3950,`K`,{tol:.01,min:1,max:1e5})],controls:[Jr],ratings:[],fail:`open`,source:`lasertrack/parts.py:48-49: R25 10 kΩ ± 1 %, beta 3950 K ± 1 %. R = r25 exp(beta (1/T - 1/298.15 K)). No self-heating, and no rating: parts.py:51 gives 10 mW maximum power but no thermal time constant`,spice:({ref:e,nodes:t,v:n,ctl:r})=>[pr(e,Jr,n),`r_${R(e)} ${t.a} ${t.b} r='${dr(e,n,`r25`)}*exp(${dr(e,n,`beta`)}*(1/(V(${r(`temp_c`)})+273.15)-1/298.15))'`]},Xr=[gr,_r(`trimmer`,`Trimmer pot`,{kind:`pot3`},hr(.1,2)),_r(`panel-pot`,`Panel pot`,{kind:`pot3`},hr(.5,2)),vr(`cap-ceramic`,`Ceramic capacitor`,{kind:`radial`,span:2},.1,50,1),vr(`cap-film`,`Film capacitor`,{kind:`radial`,span:4},.05,100,1),yr,br,xr(`1n4001`,50),xr(`1n4007`,1e3),Wr,Tr(`red`),Tr(`yellow`),Tr(`green`),Tr(`blue`),Tr(`white`),Er,Dr,Or,kr(`battery-9v`,`9 V battery`,ft,`editable defaults (EMF 9.0 V, Rint 1.5 Ω), not from a measurement`),kr(`battery-aa`,`AA battery`,dt,`E and r of a part-used AA cell (08-spice-demos/lab2/sec4_battery.cir:2-6, 25-26)`),Nr(`toggle-spst`,`Toggle SPST`,`toggle`,{kind:`switch`,pins:2},[`a`,`b`],[]),Pr,Fr,Nr(`pushbutton`,`Pushbutton`,`momentary`,{kind:`switch`,pins:2},[`a`,`b`],[]),Nr(`tactile`,`Tactile switch`,`momentary`,{kind:`switch`,pins:4},[`1`,`2`,`3`,`4`],[[`1`,`2`],[`3`,`4`]]),Ir(4),Ir(8),Lr,Rr,Ur,Kr,qr,Yr,{id:`speaker-8r`,name:`Speaker 8 Ω`,category:`Audio`,pins:[`a`,`b`],package:{kind:`radial`,span:3},params:[],controls:[],ratings:[],fail:`open`,source:`an 8 Ω resistor, the speaker load of 08-spice-demos/lab5/spice/sec1_output_drive.cir:7-8; no inductance, no sound`,spice:({ref:e,nodes:t})=>[`r_${R(e)} ${t.a} ${t.b} 8`]},Ft,Kt,tn,...ur,...Qn,Wn,un];function Zr(e,t){return e.param===void 0?e.max:t[e.param]??e.max}var B=Object.fromEntries(Xr.map(e=>[e.id,e]));function V(e){let t=B[e];if(!t)throw Error(`unknown part "${e}"`);return t}var Qr=[{id:`1n34a`,name:`1N34A`,category:`Diode`,reason:`model pending (vendor model not yet added)`}],$r=[{name:`TL072 / LF353`,category:`Op-amp`,needs:`M2 time domain`},{name:`LM358`,category:`Op-amp`,needs:`M2 time domain`},{name:`MCP6002`,category:`Op-amp`,needs:`M2 time domain`},{name:`LM311 / LM2901`,category:`Comparator`,needs:`M2 time domain`},{name:`2N3904 / 2N3906 / 2N4401`,category:`Transistor`,needs:`M2 time domain`},{name:`NE556`,category:`Timer`,needs:`M2 time domain`},{name:`7410 / 7414 / 74266`,category:`Logic`,needs:`M3 logic`},{name:`7476`,category:`Logic`,needs:`M3 logic`},{name:`74LS85 / 74LS194`,category:`Logic`,needs:`M3 logic`},{name:`74HC gates`,category:`Logic`,needs:`M3 logic`},{name:`CD4027 / CD4093 / CD40106`,category:`Logic`,needs:`M3 logic`},{name:`CD74HC4067`,category:`Logic`,needs:`M3 logic`},{name:`VTB8441BH`,category:`Sensors`,needs:`light coupling (non-goal)`},{name:`Laser module`,category:`Optics`,needs:`light coupling (non-goal)`},{name:`SG90 servo`,category:`Motion`,needs:`mechanical coupling (non-goal)`},{name:`Arduino Uno / Nano`,category:`Microcontroller`,needs:`M5 Arduino`},{name:`1N34A`,category:`Diode`,needs:`M1 core bench (vendor model not yet added)`},{name:`1N4004`,category:`Diode`,needs:`M4 part import`}];function ei(e){let t=1-e(),n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function ti(e,t,n){let r=e.params.some(e=>e.name===`tol`)?t.tol:void 0,i={};for(let a of e.params){let e=t[a.name]??a.nominal,o=a.tol===void 0?void 0:r??a.tol;if(o===void 0){i[a.name]=e;continue}let s=Math.max(-o,Math.min(o,ei(n)*o/3));i[a.name]=e*(1+s)}return i}function ni(e,t,n){let r={};for(let i of t.params)r[i.name]=n?e.params[i.name]??i.nominal:e.actual[i.name]??e.params[i.name]??i.nominal;for(let n of t.controls)r[n.name]=e.params[n.name]??n.initial;return r}var ri=1.5,ii=.5,ai=(e,t)=>`${e}:${t.quantity}`,oi=e=>`${e}/fuse:current`,si=e=>e.slice(0,e.lastIndexOf(`:`));function ci(e){let t={};for(let n of e.parts)if(!n.damaged)for(let e of B[n.partId]?.ratings??[])t[ai(n.id,e)]=e.tau;for(let n of e.instruments)n.kind===`dmm`&&!n.fuseBlown&&(t[oi(n.id)]=Ge.tau);return t}function li(e,t){let n=`i(vs_${e.toLowerCase()}`;return t.filter(e=>e===`${n})`||e.startsWith(`${n}_`)&&e.length===n.length+3)}var ui=e=>e.dice??[[e.pins[0],e.pins[1]]];function di(e){let t=[];for(let n of e.ratings){if(n.quantity===`reverseVoltage`)for(let[n,r]of ui(e))t.push([r,n]);if(n.quantity===`voltage`){if(n.pairs)for(let e of n.pairs)t.push([e.pos,e.neg]);else t.push([e.pins[0],e.pins[1]])}}return t}function fi(e,t,n){let r={},i=e=>{let r=t.nets.netOf(e);return r===`0`?0:n.mean[`v(${r})`]??0},a=e=>{let t=n.ms?.[e];if(t!==void 0)return Math.sqrt(Math.max(0,t));let r=n.mean[e];return r===void 0?void 0:Math.abs(r)},o=e=>{let n=t.nets.netOf(e);return n===`0`?`0`:`v(${n})`};for(let s of e.parts){if(s.damaged)continue;let c=B[s.partId];if(!c||c.ratings.length===0)continue;let l=ni(s,c,e.ideal),u=e=>i(`${s.id}#${e}`),d=(e,t)=>{let r=Be(o(`${s.id}#${e}`),o(`${s.id}#${t}`)),i=n.lo?.[r],a=n.hi?.[r];if(i!==void 0&&a!==void 0)return{lo:i,hi:a};let c=u(e)-u(t);return{lo:c,hi:c}},f=li(s.id,t.probes),p=c.ratings.some(e=>e.quantity===`reverseVoltage`);for(let e of c.ratings){let t=Zr(e,l),n;switch(e.quantity){case`power`:if(c.id===`resistor`){let e=a(f[0]);e!==void 0&&(n=e*e*l.R)}else if(c.pins.includes(`w`)){let e=l.Rt,t=l.position,r={a:Math.max(e*(1-t),ii),b:Math.max(e*t,ii)},i=[`a`,`b`].flatMap(e=>{let t=a(`i(vs_${s.id.toLowerCase()}_${e})`);return t===void 0?[]:[t*t*r[e]]});i.length>0&&(n=Math.max(...i))}break;case`current`:{let e=f.flatMap(e=>a(e)??[]);e.length>0&&(n=Math.max(...e));break}case`reverseVoltage`:n=Math.max(0,...ui(c).map(([e,t])=>d(t,e).hi));break;case`voltage`:{if(e.pairs){r[ai(s.id,e)]=Math.max(...e.pairs.map(e=>Math.max(0,d(e.pos,e.neg).hi)/(e.max??t)));continue}let i=d(c.pins[0],c.pins[1]);n=p?Math.max(0,i.hi):Math.max(Math.abs(i.lo),Math.abs(i.hi));break}}n!==void 0&&(r[ai(s.id,e)]=n/t)}}for(let t of e.instruments){if(t.kind!==`dmm`||t.fuseBlown)continue;let e=a(`i(vs_${t.id.toLowerCase()}_a)`);e!==void 0&&(r[oi(t.id)]=e/Ge.max)}return r}function pi(e,t,n,r){let i={},a=new Set,o=new Set;for(let s of new Set([...Object.keys(e.heat),...Object.keys(t)])){let c=e.heat[s]??0,l;if(c>ri)l=c;else if(n[s]===void 0)continue;else{let e=t[s]??0;l=e+(c-e)*Math.exp(-r/n[s])}i[s]=l,l>ri?o.add(si(s)):(t[s]??0)>1&&a.add(si(s))}for(let e of o)a.delete(e);return{state:{heat:i},warning:[...a],burnt:[...o]}}var mi=`abcdefghij`,hi=[`+`,`COM`,`-`,`5V`];function gi(e){switch(e){case`full830`:return{preset:e,rows:63,railsPerSide:2,splitRails:!1};case`half400`:return{preset:e,rows:30,railsPerSide:2,splitRails:!1};case`pbb509`:return{preset:e,rows:34,railsPerSide:2,splitRails:!1}}}function _i(e){if(!Number.isInteger(e.rows)||e.rows<5||e.rows>200)throw Error(`board rows must be an integer 5-200, got ${e.rows}`);if(e.railsPerSide!==0&&e.railsPerSide!==1&&e.railsPerSide!==2)throw Error(`railsPerSide must be 0, 1 or 2, got ${e.railsPerSide}`)}function vi(e){let t=e.railsPerSide,n=[];return t>=1&&n.push({name:`L1`,x:-(t+1)}),t===2&&n.push({name:`L2`,x:-2}),t===2&&n.push({name:`R2`,x:12}),t>=1&&n.push({name:`R1`,x:t===2?13:12}),n}function yi(e){if(e.preset===`pbb509`)return[Array.from({length:e.rows},(e,t)=>t+1)];let t=e.preset===`half400`?2:3,n=[];for(let r=0;t+r*6+4<=e.rows;r++)n.push(Array.from({length:5},(e,n)=>t+r*6+n));return n}function bi(e,t){if(e.preset===`pbb509`)return t<=e.rows/2;let n=yi(e);return n.findIndex(e=>e.includes(t))<Math.floor(n.length/2)}function xi(e,t,n,r){return n.splitRails?`${e}/${t}:${bi(n,r)?`top`:`bot`}`:`${e}/${t}`}function Si(e,t){_i(t);let n=[];for(let r=1;r<=t.rows;r++)for(let t=0;t<10;t++){let i=t<5;n.push({id:`${e}/${r}${mi[t]}`,x:i?t:t+1,y:r-1,strip:`${e}/s${r}${i?`L`:`R`}`})}let r=yi(t).flat();for(let i of vi(t))for(let a of r)n.push({id:`${e}/${i.name}.${a}`,x:i.x,y:a-1,strip:xi(e,i.name,t,a)});return n}function Ci(e,t){return t.preset===`pbb509`?hi.map(t=>`${e}/post:${t}`):[]}var wi=[1,10,100,1e3,1e4,1e5,1e6],Ti=[`sine`,`triangle`,`square`],Ei=[[`amp`,2,20,` Vpp`],[`offset`,-10,10,` V`],[`duty`,.2,.8,``],[`cmos`,4,14.5,` V`]];function Di(e){return{version:1,ideal:!1,boards:[],parts:[],wires:[],instruments:[{kind:`supply`,id:`SUP1`,on:!1,out:{A:{v:0,iLim:.5},B:{v:0,iLim:.5}}},Ai(`DMM1`,e()),Ai(`DMM2`,e()),ki(`FG1`),Oi(`SCOPE1`)]}}function Oi(e){let t=()=>({on:!0,vdiv:1,pos:0,probe:10,tip:null,clip:null});return{kind:`scope`,id:e,ch:[t(),t()],sdiv:.001,mode:`YT`,trigger:{source:0,level:0,slope:`rise`,auto:!0},run:!0}}function ki(e){return{kind:`fgen`,id:e,on:!0,range:1e3,freq:1e3,wave:`sine`,amp:11,ampPull:!1,att:!1,offset:0,offsetPull:!1,duty:.5,dutyPull:!1,cmos:5,cmosPull:!1}}function Ai(e,t){return{kind:`dmm`,id:e,mode:`DCV`,range:`auto`,leads:{red:null,black:null},redJack:`VOhm`,fuseBlown:!1,error:t}}function ji(e){switch(e.kind){case`supply`:return[`A+`,`A-`,`B+`,`B-`,`5V+`,`5V-`,`GND`].map(t=>`${e.id}/${t}`);case`dmm`:return[`VOhm`,`mA`,`COM`].map(t=>`${e.id}/${t}`);case`fgen`:return[`OUT`,`OUT_GND`,`TTL`,`TTL_GND`].map(t=>`${e.id}/${t}`);case`pbb509`:case`scope`:return[]}}function Mi(e,t){let n=[],r=new Set,i=new Set,a=new Set;for(let t of e.boards)if(r.has(t.id))n.push(`duplicate board id ${t.id}`);else{r.add(t.id);for(let e of Si(t.id,t.geometry))i.add(e.id);for(let e of Ci(t.id,t.geometry))a.add(e)}for(let t of e.instruments)for(let e of ji(t))a.add(e);let o=new Set;for(let t of e.parts)for(let e of Object.keys(t.pins))o.add(`${t.id}#${e}`);let s=e=>i.has(e)||a.has(e),c=e=>s(e)||o.has(e),l=(e,t)=>{let r=new Set;for(let i of t)r.has(i)&&n.push(`duplicate ${e} id ${i}`),r.add(i)};l(`part`,e.parts.map(e=>e.id)),l(`wire`,e.wires.map(e=>e.id)),l(`instrument`,e.instruments.map(e=>e.id));let u=new Map,d=(e,t)=>{if(!i.has(e))return;let r=u.get(e);r===void 0?u.set(e,t):n.push(`hole ${e} used by ${r} and by ${t}`)};for(let r of e.parts){let e=t(r.partId);for(let t of e)t in r.pins||n.push(`part ${r.id} is missing pin ${t}`);for(let t of Object.keys(r.pins)){if(!e.includes(t)){n.push(`part ${r.id} has unknown pin ${t}`);continue}let i=r.pins[t];s(i)?d(i,`${r.id} pin ${t}`):n.push(`part ${r.id} pin ${t} is on unknown terminal ${i}`)}}for(let t of e.wires)if(t.a===t.b&&i.has(t.a))n.push(`wire ${t.id} has both ends in hole ${t.a}`),d(t.a,t.id);else for(let e of[t.a,t.b])c(e)?d(e,t.id):n.push(`wire ${t.id} ends on unknown terminal ${e}`);for(let t of e.instruments)t.kind!==`pbb509`&&(`x`in t||`y`in t)&&(Number.isFinite(t.x)&&Number.isFinite(t.y)||n.push(`${t.id} position must be finite x and y numbers`));let f=e.kick&&e.parts.find(t=>t.id===e.kick?.part);f&&!f.partId.startsWith(`cap-`)&&n.push(`kick part ${f.id} is not a capacitor`);for(let t of e.instruments)if(t.kind===`dmm`)for(let e of[`red`,`black`]){let r=t.leads[e];r!==null&&(c(r)?d(r,`${t.id} ${e} lead`):n.push(`${t.id} ${e} lead is on unknown terminal ${r}`))}for(let t of e.instruments)if(t.kind===`scope`){for(let[e,r]of t.ch.entries()){let i=`${t.id} CH${e+1}`;for(let e of[`tip`,`clip`]){let t=r[e];t!==null&&(c(t)?d(t,`${i} ${e}`):n.push(`${i} ${e} is on unknown terminal ${t}`))}r.probe!==1&&r.probe!==10&&n.push(`${i} probe must be ×1 or ×10`),r.vdiv>0&&Number.isFinite(r.vdiv)||n.push(`${i} V/div must be a positive number`)}t.sdiv>0&&Number.isFinite(t.sdiv)||n.push(`${t.id} s/div must be a positive number`)}return n}function Ni(e){if(Array.isArray(e))return e.map(Ni);if(typeof e==`object`&&e){let t=e;return Object.fromEntries(Object.keys(t).sort().map(e=>[e,Ni(t[e])]))}return e}function Pi(e){let t={...e,instruments:e.instruments.map(e=>{if(e.kind!==`scope`)return e;let{single:t,...n}=e;return n})};return JSON.stringify(Ni(t),null,2)}var Fi=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Ii={text:`text`,number:`a number`,flag:`true or false`,values:`a set of values`},Li=(e,t)=>t===`values`?Fi(e):t===`flag`?typeof e==`boolean`:typeof e==(t===`text`?`string`:`number`);function Ri(e,t,n){for(let[r,i]of Object.entries(n)){if(e[r]===void 0)return`${t} has no ${r}`;if(!Li(e[r],i))return`${t} ${r} should be ${Ii[i]}`}return null}var zi={supply:{on:`flag`,out:`values`},pbb509:{board:`text`,on:`flag`,vPos:`number`,vNeg:`number`},dmm:{mode:`text`,leads:`values`,redJack:`text`,fuseBlown:`flag`,error:`values`},scope:{sdiv:`number`,mode:`text`,trigger:`values`,run:`flag`},fgen:{on:`flag`,range:`number`,freq:`number`,wave:`text`,amp:`number`,ampPull:`flag`,att:`flag`,offset:`number`,offsetPull:`flag`,duty:`number`,dutyPull:`flag`,cmos:`number`,cmosPull:`flag`}};function Bi(e,t){let n=e.kind;if(!(n in zi))return`${t} is of an unknown kind (${String(e.kind)})`;let r=Ri(e,t,zi[n]);if(r)return r;if(n===`supply`){let n=e.out;for(let e of[`A`,`B`]){if(!Fi(n[e]))return`${t} has no output ${e}`;let r=Ri(n[e],`${t} output ${e}`,{v:`number`,iLim:`number`});if(r)return r}}if(n===`fgen`){if(!wi.includes(e.range))return`${t} range should be one of ${wi.join(`, `)}`;if(!Ti.includes(e.wave))return`${t} wave should be sine, triangle or square`;let n=e.range,r=(e,t,n)=>!(e>=t-1e-9*Math.abs(t)&&e<=n+1e-9*Math.abs(n));if(r(e.freq,.3*n,3*n))return`${t} freq should be from ${.3*n} to ${3*n} Hz on range ${n}`;for(let[n,i,a,o]of Ei)if(r(e[n],i,a))return`${t} ${n} should be from ${i} to ${a}${o}`}if(n===`dmm`){if(e.range!==`auto`&&typeof e.range!=`number`)return`${t} range should be auto or a number`;let n=e.leads;for(let e of[`red`,`black`])if(n[e]!==null&&typeof n[e]!=`string`)return`${t} ${e} lead should be a terminal or none`;return Ri(e.error,`${t} error`,{gain:`values`,offset:`values`})}if(n===`scope`){if(!Array.isArray(e.ch))return`${t} has no ch list`;if(e.ch.length!==2)return`${t} should have two channels`;for(let[n,r]of e.ch.entries()){let e=`${t} CH${n+1}`;if(!Fi(r))return`${e} is not a channel`;let i=Ri(r,e,{on:`flag`,vdiv:`number`,pos:`number`,probe:`number`});if(i)return i;for(let t of[`tip`,`clip`])if(r[t]!==null&&typeof r[t]!=`string`)return`${e} ${t} should be a terminal or none`}return Ri(e.trigger,`${t} trigger`,{source:`number`,level:`number`,slope:`text`,auto:`flag`})}return null}function Vi(e){let t=Ri(e,`it`,{ideal:`flag`});if(t)return t;if(e.kick!==void 0){if(!Fi(e.kick))return`kick should be a part and volts`;let t=Ri(e.kick,`kick`,{part:`text`,volts:`number`});if(t)return t}for(let t of[`boards`,`parts`,`wires`,`instruments`])if(!Array.isArray(e[t]))return`it has no ${t} list`;let n=(t,n,r)=>{for(let[i,a]of e[t].entries()){if(!Fi(a))return`${n} ${i+1} is not a ${n}`;let e=Ri(a,`${n} ${typeof a.id==`string`?a.id:i+1}`,{id:`text`})??r(a,`${n} ${a.id}`);if(e)return e}return null};return n(`boards`,`board`,(e,t)=>Ri(e,t,{geometry:`values`,x:`number`,y:`number`,rotation:`number`})??Ri(e.geometry,`${t} geometry`,{preset:`text`,rows:`number`,railsPerSide:`number`,splitRails:`flag`}))??n(`parts`,`part`,(e,t)=>Ri(e,t,{partId:`text`,pins:`values`,rotation:`number`,params:`values`,actual:`values`,damaged:`flag`})??(e.span===void 0||Number.isInteger(e.span)&&e.span>=1?null:`${t} span should be a whole number of rows, 1 or more`))??n(`wires`,`wire`,(e,t)=>Ri(e,t,{a:`text`,b:`text`,color:`text`}))??n(`instruments`,`instrument`,(e,t)=>Ri(e,t,{kind:`text`})??Bi(e,t))}function Hi(e){let t;try{t=JSON.parse(e)}catch(e){throw Error(`This is not a bench file: it is not valid JSON (${e.message}).`)}if(!Fi(t))throw Error(`This is not a bench file: it holds no bench.`);if(t.version===void 0)throw Error(`This is not a bench file: it has no version.`);if(t.version!==1)throw Error(`This bench file is version ${String(t.version)}; this build reads version 1.`);let n=Vi(t);if(n)throw Error(`This is not a bench file: ${n}.`);return t}function Ui(e,t){let n=new Map,r=e=>{n.has(e)||n.set(e,e)},i=e=>{let t=e;for(;n.get(t)!==t;)t=n.get(t);for(let r=e;r!==t;){let e=n.get(r);n.set(r,t),r=e}return t},a=(e,t)=>{r(e),r(t),n.set(i(e),i(t))};for(let t of e.boards){let e=new Map;for(let n of Si(t.id,t.geometry)){r(n.id);let t=e.get(n.strip);t===void 0?e.set(n.strip,n.id):a(t,n.id)}for(let e of Ci(t.id,t.geometry))r(e)}for(let t of e.instruments)for(let e of ji(t))r(e);for(let t of e.parts)for(let[e,n]of Object.entries(t.pins))a(`${t.id}#${e}`,n);for(let t of e.wires)a(t.a,t.b);for(let t of e.instruments)t.kind===`dmm`&&(t.leads.black!==null&&a(`${t.id}/COM`,t.leads.black),t.leads.red!==null&&a(`${t.id}/${t.redJack}`,t.leads.red));for(let e of t)a(t[0],e);let o=new Map;for(let e of n.keys()){let t=i(e),n=o.get(t);n?n.push(e):o.set(t,[e])}let s=new Set(t.map(i)),c=new Map,l=new Map;for(let[e,t]of o){t.sort((e,t)=>e<t?-1:+(e>t));let n=s.has(e)?`0`:`n_`+t[0].replace(/\+/g,`p`).replace(/-/g,`m`).replace(/[^A-Za-z0-9]/g,`_`).toLowerCase(),r=l.get(n);if(r)throw Error(`net name clash "${n}": groups of ${r[0]} and ${t[0]}`);c.set(e,n),l.set(n,t)}return{netOf(e){if(!n.has(e))throw Error(`unknown terminal: ${e}`);return c.get(i(e))},members(e){return[...l.get(e)??[]]},all(){return[...l.keys()]}}}function Wi(e,t){return Math.abs(e)>.98*t}var Gi=.01,Ki=1e-12,qi=1e-6,Ji=1e6,Yi=1e-12;function Xi(e){let t=`${e.name}_i`,n=`max(${e.ilim},${qi})`,r=`(${e.vset} - V(${t},${e.neg}))`;return[`b_${e.name} ${e.neg} ${t} I = '${n}*tanh(${r}/(${n}*${Gi}))*V(${e.on})'`,`vs_${e.name} ${t} ${e.pos} 0`,`r_${e.name}_load ${e.pos} ${e.neg} 1e6`,`c_${e.name}_out ${e.pos} ${e.neg} ${Ki}`]}var Zi=e=>`ctl_${e}`,Qi=(e,t)=>`vc_${e} ${Zi(e)} 0 dc ${t}`,$i=e=>`V(${Zi(e)})`;function ea(e,t,n,r,i,a){return{lines:[Qi(`${e}_v`,i),Qi(`${e}_ilim`,a),...Xi({name:e,neg:t,pos:n,vset:$i(`${e}_v`),ilim:$i(`${e}_ilim`),on:r})],controls:{[`vc_${e}_v`]:i,[`vc_${e}_ilim`]:a},probes:[`i(vs_${e})`]}}function ta(e,t,n,r,i,a){return{lines:Xi({name:e,neg:t,pos:n,vset:String(i),ilim:String(a),on:r}),controls:{},probes:[`i(vs_${e})`]}}function na(e,t,n,r,i){let a=`vc_${t}`,o=[...new Set(r)].flatMap((e,n)=>[`r_${t}_iso${n} ${e} 0 ${Ji}`,...i?[`c_${t}_iso${n} ${e} 0 ${Yi}`]:[]]);return{lines:[`${a} ctl_${t} 0 dc ${n}`,...e.flatMap(e=>e.lines),...o],controls:{[a]:n,...Object.assign({},...e.map(e=>e.controls))},probes:e.flatMap(e=>e.probes)}}var ra=1;function ia(e,t,n=!1){let r=e.id.toLowerCase(),i=`${r}_on`,a=n=>t(`${e.id}/${n}`);return na([ea(`${r}_a`,a(`A-`),a(`A+`),`ctl_${i}`,e.out.A.v,e.out.A.iLim),ea(`${r}_b`,a(`B-`),a(`B+`),`ctl_${i}`,e.out.B.v,e.out.B.iLim),ta(`${r}_5v`,a(`5V-`),a(`5V+`),`ctl_${i}`,5,ra)],i,+!!e.on,[a(`A-`),a(`B-`),a(`5V-`)],n)}var aa=[-.4732,16.1],oa=[.4,-15.99],sa=5,ca={pos:.5,neg:.5,v5:1},la=e=>Math.min(1,Math.max(0,e)),ua=(e,t)=>e[0]+(e[1]-e[0])*t;function da(e,t,n=!1){let r=e.id.toLowerCase(),i=`${r}_on`,a=n=>t(`${e.board}/post:${n}`),o=a(`COM`);return na([ea(`${r}_pos`,o,a(`+`),`ctl_${i}`,ua(aa,la(e.vPos)),ca.pos),ea(`${r}_neg`,o,a(`-`),`ctl_${i}`,ua(oa,la(e.vNeg)),ca.neg),ta(`${r}_5v`,o,a(`5V`),`ctl_${i}`,sa,ca.v5)],i,+!!e.on,[o],n)}var fa=1e-7,pa=25e-9,ma=e=>Math.min(1,Math.max(0,e));function ha(e,t){return e*.3*10**t}function ga(e,t){return ma(Math.log10(t/(e*.3)))}function _a(e){return 2+18*e}function va(e){return ma((e-2)/18)}function ya(e){return-10+20*e}function ba(e){return ma((e+10)/20)}function xa(e){return .2+.6*e}function Sa(e){return ma((e-.2)/.6)}function Ca(e){return 4+10.5*e}function wa(e){return ma((e-4)/10.5)}var Ta={sine:0,triangle:1,square:2},Ea=.1;function Da(e){let t=e.id.toLowerCase(),n=e.amp/2*(e.ampPull?Ea:1)*(e.att?Ea:1);return{[`vc_${t}_f`]:e.freq,[`vc_${t}_amp`]:n,[`vc_${t}_off`]:e.offsetPull?e.offset:0,[`vc_${t}_duty`]:e.dutyPull?e.duty:.5,[`vc_${t}_wave`]:Ta[e.wave],[`vc_${t}_ttl`]:e.cmosPull?e.cmos:5,[`vc_${t}_on`]:+!!e.on}}function Oa(e){return Math.min(.001,1/(30*e))}function ka(e,t,n){let r=e.id.toLowerCase(),i=e=>`V(ctl_${r}_${e})`,a=Da(e),o=i(`duty`),s=`V(fr_${r})`,c=(e,t)=>`(1+tanh((${e})/(${t})))/2`,l=e=>{let t=`${i(`f`)}*${e}/2.2`;return`-1+2*(${c(s,t)}-${c(`${s}-${o}`,t)}+${c(`${s}-1`,t)})`},u=[...Object.entries(a).map(([e,t])=>`${e} ctl_${e.slice(3)} 0 dc ${t}`),`b_${r}_ph 0 ph_${r} i='${i(`f`)}'`,`c_${r}_ph ph_${r} 0 1`,`r_${r}_ph ph_${r} 0 1e15`,`b_${r}_fr fr_${r} 0 v='V(ph_${r})-floor(V(ph_${r}))'`,`b_${r}_tri tri_${r} 0 v='${s}<${o} ? -1+2*${s}/${o} : 1-2*(${s}-${o})/(1-${o})'`,`b_${r}_sq sq_${r} 0 v='${l(fa)}'`,`b_${r}_wv wv_${r} 0 v='${i(`wave`)}<0.5 ? sin(pi/2*V(tri_${r})) : ${i(`wave`)}<1.5 ? V(tri_${r}) : V(sq_${r})'`];return n.out&&u.push(`b_${r}_o o_${r} 0 v='${i(`on`)}*max(-10, min(10, ${i(`amp`)}*V(wv_${r})+${i(`off`)}))'`,`r_${r}_out o_${r} ${t(`${e.id}/OUT`)} 50`),n.ttl&&u.push(`b_${r}_sqt sqt_${r} 0 v='${l(pa)}'`,`b_${r}_t t_${r} 0 v='${i(`on`)}*${i(`ttl`)}*(1+V(sqt_${r}))/2'`,`r_${r}_ttl t_${r} ${t(`${e.id}/TTL`)} 50`),{lines:u,controls:a,probes:[`v(ph_${r})`]}}var Aa={1:{r:1e6,c:1e-10},10:{r:1e7,c:15e-12}},ja=5e3;function Ma(e,t){let n=e.id.toLowerCase(),r=[];for(let[i,a]of e.ch.entries()){if(a.tip===null)continue;let e=t(a.tip);if(e===`0`)continue;let o=Aa[a.probe];r.push(`r_${n}_ch${i+1} ${e} 0 ${o.r}`,`c_${n}_ch${i+1} ${e} 0 ${o.c}`)}return{lines:r,controls:{},probes:[]}}function Na(e){return e.ch.flatMap(e=>e.clip===null?[]:[e.clip])}function Pa(e,t,n){let r=[],i=!1;for(let n of e.ch){if(!n.on||n.tip===null)continue;let e=t(n.tip);e===`0`?i=!0:r.includes(`v(${e})`)||r.push(`v(${e})`)}return r.length===0&&i&&n!==void 0&&r.push(n),r.length>0?{probes:r,step:e.sdiv/250,keep:ja}:null}var Fa=/^(\s*\.model\s+stm_(\S+)\s+\w+\(ic=)[^\s)]+/i;function Ia(e,t){let n=e.split(`
`).filter(e=>!/^\.ic\b/i.test(e.trim())&&e.trim()!==`* start kick (numerical aid)`),r=n.slice(1).filter(e=>e.trim()!==``&&!e.trim().startsWith(`*`)),i=0,a=r.filter(e=>{let t=e.trim().toLowerCase();return t.startsWith(`.subckt`)?i++:t.startsWith(`.ends`)&&i--,i===0&&!t.startsWith(`.`)}),o=new Set(a.flatMap(e=>e.trim().split(/\s+/).slice(1))),s=new Set(a.map(e=>e.trim().split(/\s+/)[0].toLowerCase()).filter(e=>e.startsWith(`x`))),c=e=>e.includes(`.`)&&s.has(e.slice(0,e.indexOf(`.`)).toLowerCase()),l=new Map;for(let[e,n]of Object.entries(t.v))e!==`0`&&!e.startsWith(`st_`)&&(o.has(e)||c(e))&&l.set(e,e.startsWith(`ph_`)?n-Math.floor(n):n);for(let e of o)e.startsWith(`ph_`)&&!l.has(e)&&l.set(e,0);for(let e of a){let[t,n,r,i]=e.trim().split(/\s+/);t.startsWith(`vs_`)&&Number(i)===0&&l.has(n)&&!l.has(r)&&r!==`0`&&l.set(r,l.get(n))}let u=n.map(e=>{let n=Fa.exec(e);if(n){let r=t.v[`st_${n[2]}`]??t.v[`st_${n[2].toLowerCase()}`];return r===void 0?e:`${n[1]}${+(r>.5)}${e.slice(n[0].length)}`}let r=e.trim().split(/\s+/)[0]?.toLowerCase();if(!r?.startsWith(`l_`))return e;let i=e.replace(/\s+ic=\S+/gi,``),a=t.iL[r];return a===void 0?i:`${i} ic=${a}`});if(l.size>0){let e=`.ic ${[...l].map(([e,t])=>`v(${e})=${t}`).join(` `)}`,t=u.findIndex(e=>/^\.(options|tran|end)\b/i.test(e.trim()));u.splice(t<0?u.length:t,0,e)}return u.join(`
`)}var La=`* start kick (numerical aid)`;function Ra(e,t,n){let r=e.kick,i=r&&e.parts.find(e=>e.id===r.part);if(!r||!i||i.damaged||!i.partId.startsWith(`cap-`))return null;let[a,o]=V(i.partId).pins,s=t.netOf(`${i.id}#${a}`),c=t.netOf(`${i.id}#${o}`);if(s===`0`&&c===`0`)return null;let l=`n_${i.id.toLowerCase()}_m`;if(s===`0`)return[[l,0],[c,-r.volts]];let u=c===`0`?0:n?.v[c]??0;return[[s,u+r.volts],[l,u+r.volts],...c===`0`?[]:[[c,u]]]}function za(e,t){let n=(e,n)=>Number.isFinite(n)&&!(t.has(e)&&Math.abs(n)>1e3);return{v:Object.fromEntries(Object.entries(e.v).filter(([e,t])=>n(e,t))),iL:Object.fromEntries(Object.entries(e.iL).filter(([,e])=>Number.isFinite(e)))}}var Ba=.1,Va=1e-9;function Ha(e){return e.instruments.flatMap(e=>{switch(e.kind){case`supply`:return[`${e.id}/GND`];case`scope`:return Na(e);case`fgen`:return[`${e.id}/OUT_GND`,`${e.id}/TTL_GND`];default:return[]}})}function Ua(e,t,n){let r=Ui(e,Ha(e)),i=new Set,a=e=>{let t=r.netOf(e);return t!==`0`&&i.add(t),t},o=[],s=[],c=e.parts.some(e=>V(e.partId).logic!==void 0);for(let t of e.parts){let n=V(t.partId),r=e=>a(`${t.id}#${e}`);if(t.damaged){n.fail===`short`&&n.pins.length>=2&&o.push(`r_${t.id.toLowerCase()}_burnt ${r(n.pins[0])} ${r(n.pins[1])} ${Ba}`);continue}let i=Object.fromEntries(n.pins.map(e=>[e,r(e)])),s=t.id,c=n.spice({ref:s,nodes:i,v:ni(t,n,e.ideal),ctl:e=>`ctl_${s.toLowerCase()}_${e}`});o.push(...c)}let l=e.instruments.flatMap(e=>e.kind===`scope`?e.ch.flatMap(e=>e.tip===null?[]:[e.tip]):[]),u=e=>{let t=r.members(r.netOf(e));return t.some(t=>t!==e)||l.some(e=>t.includes(e))},d=null;for(let t of e.instruments)switch(t.kind){case`fgen`:{let e={out:u(`${t.id}/OUT`),ttl:u(`${t.id}/TTL`)};(e.out||e.ttl)&&(s.push(ka(t,a,e)),d=Math.min(d??1/0,Oa(t.range)));break}case`supply`:s.push(ia(t,a,c));break;case`pbb509`:s.push(da(t,a,c));break;case`dmm`:s.push($e(t,a));break;case`scope`:s.push(Ma(t,a))}for(let e of s)o.push(...e.lines);let f=[...i].sort();for(let e of f)o.push(`r_e_${e} ${e} 0 1e12`);let p={};for(let e of o){let t=e.split(/\s+/);t[0].startsWith(`vc_`)&&(p[t[0]]=Number(t[t.length-1]))}for(let e of s)Object.assign(p,e.controls);let m=f.map(e=>`v(${e})`),h=new Set;for(let e of o){let t=e.split(/\s+/)[0];t.startsWith(`vs_`)&&(h.add(t),m.push(`i(${t})`))}let g={};for(let t of e.parts){if(t.damaged)continue;for(let e of V(t.partId).probes?.(t.id)??[])m.includes(e)||m.push(e);let e=`vs_${t.id.toLowerCase()}`;h.has(e)&&(g[t.id]=`i(${e})`)}for(let e of s)for(let t of e.probes)m.includes(t)||m.push(t);for(let t of e.parts){if(t.damaged)continue;let e=V(t.partId),n=e=>{let n=r.netOf(`${t.id}#${e}`);return n===`0`?`0`:m.includes(`v(${n})`)?`v(${n})`:null};for(let[t,r]of di(e)){let e=n(t),i=n(r);if(e===null||i===null||e===i)continue;let a=Be(e,i);m.includes(a)||m.push(a)}}let _=e.instruments.find(e=>e.kind===`scope`),v=_?Pa(_,a,m[0]):null,y=[`virtual lab bench`,...o,...m.filter(e=>e.startsWith(`v(ph_`)).length>0?[`.ic ${m.filter(e=>e.startsWith(`v(ph_`)).map(e=>`${e}=0`).join(` `)}`]:[],c?`.options reltol=1e-4 abstol=${Va}`:`.options reltol=1e-4`,d===null?`.tran 100u 1e9 0 1m uic`:`.tran ${d/10} 1e9 0 ${d} uic`,`.end`].join(`
`),b=n?.kick?Ra(e,r,t):null,x=new Set(b?.map(([e])=>e)),S=t&&Object.fromEntries(Object.entries(t.v).filter(([e])=>!x.has(e))),C=t&&S?Ia(y,{v:S,iL:Object.fromEntries(Object.entries(t.iL).map(([e,t])=>[`l_${e.toLowerCase()}`,t]))}):y;if(b){let e=C.split(`
`);e.splice(e.findIndex(e=>e.startsWith(`.options`)),0,La,`.ic ${b.map(([e,t])=>`v(${e})=${t}`).join(` `)}`),C=e.join(`
`)}return{text:C,probes:m,controls:p,nets:r,partCurrent:g,trace:v}}function Wa(e){let t=(e,t)=>Object.fromEntries(Object.entries(e).filter(([e])=>!t.has(e)).sort(([e],[t])=>e<t?-1:1));return JSON.stringify({ideal:e.ideal,boards:e.boards.map(e=>[e.id,e.geometry]),parts:e.parts.map(e=>{let n=new Set((B[e.partId]?.controls??[]).map(e=>e.name));return[e.id,e.partId,e.pins,e.damaged,t(e.params,n),t(e.actual,n)]}),wires:e.wires.map(e=>[e.id,e.a,e.b]),instruments:e.instruments.map(e=>{switch(e.kind){case`dmm`:return[e.id,e.kind,e.mode,e.redJack,e.leads.red,e.leads.black,e.fuseBlown];case`pbb509`:return[e.id,e.kind,e.board];case`supply`:return[e.id,e.kind];case`fgen`:return[e.id,e.kind,e.range];case`scope`:return[e.id,e.kind,e.ch.map(e=>[e.tip,e.clip,e.probe])]}})})}var Ga=e=>e.toLowerCase();function Ka(e,t,n){let r=[],i=(e,n)=>{let r=t.nets.netOf(n);return r===`0`?0:e[`v(${r})`]??0},a=new Set(e.instruments.flatMap(ji));for(let o of e.parts){let e=V(o.partId).logic;if(!e||o.damaged)continue;let s=(e,t)=>i(e,`${o.id}#${t}`),c=t=>s(t,e.vdd)-s(t,e.vss);if(c(n.last)<1.5)continue;let l=(e,t)=>`frac`in t?t.frac*c(e):t.volts,u=(t,n)=>s(t,n)-s(t,e.vss),d=o.id;e.minSupply!==void 0&&c(n.last)<e.minSupply&&r.push(`${d} supply is ${c(n.last).toFixed(2)} V, below the ${e.minSupply} V minimum`);for(let i of e.inputs){let s=`${d} pin ${i.pin} (${i.name})`,c=t.nets.netOf(`${o.id}#${i.pin}`),f=t.nets.members(c).some(e=>e.includes(`#`)?e!==`${o.id}#${i.pin}`:a.has(e));if(!f&&e.floatsHigh){r.push(`${s} is not connected (reads HIGH)`);continue}f||r.push(`${s} is not connected`);let p=e=>u(e,i.pin)>l(e,i.low)&&u(e,i.pin)<l(e,i.high);p(n.last)&&p(n.mean)&&r.push(`${s} is between logic levels (${u(n.last,i.pin).toFixed(2)} V)`)}for(let t of e.sensed){let e=Math.abs(n.mean[`i(vs_${Ga(d)}_p${t})`]??0);e>.01&&r.push(`${d} pin ${t} carries ${(e*1e3).toFixed(1)} mA, over the 10 mA maximum`)}for(let t of e.flags)(n.last[`v(st_${Ga(d)}_${t.state})`]??0)>.5!=(t.whenLow===!0)&&r.push(`${d}: ${t.text}`)}return r}var qa=19999,Ja=1999999,Ya=.3,Xa=.09,Za=(e,t)=>e.map(e=>({full:e,counts:qa,pct:t,digits:3})),Qa=[...Za([.2,2,20,200],.1),{full:1e3,counts:1e4,pct:.1,digits:3,step:.1}],$a=Za(He,.2),eo={DCV:Qa,ACV:Qa,DCA:$a,ACA:$a,OHM:Za(Ue,.2),DIODE:Za([2],.1)},to=(e,t)=>`${e===`ACV`?`DCV`:e===`ACA`?`DCA`:e}:${t}`;function no(e,t){return Math.sqrt(Math.max(0,t-e*e))}var ro=(e,t=e.counts)=>e.step??e.full/(t+1);function io(e){let t={gain:{},offset:{}},n=t=>Math.max(-t,Math.min(t,ei(e)*t/3));for(let[e,r]of Object.entries(eo))if(e!==`ACV`&&e!==`ACA`)for(let i of r)t.gain[to(e,i.full)]=n(i.pct/100),t.offset[to(e,i.full)]=n(i.digits);return t}function ao(e,t,n){let r=n.findIndex(t=>t.full>=e);r<0&&(r=n.length-1);let i=e=>e.counts*ro(e);if(t>i(n[r]))for(;r<n.length-1&&t>i(n[r]);)r++;else for(;r>0&&t<Xa*n[r].full;)r--;return n[r].full}function oo(e,t){return e===`DCV`||e===`ACV`||e===`DIODE`?t<1?{unit:`mV`,scale:.001}:{unit:`V`,scale:1}:e===`DCA`||e===`ACA`?t<.001?{unit:`µA`,scale:1e-6}:{unit:`mA`,scale:.001}:t<1e3?{unit:`Ω`,scale:1}:t<1e6?{unit:`kΩ`,scale:1e3}:{unit:`MΩ`,scale:1e6}}function so(e,t,n,r,i,a){let o=eo[t],s=o.find(e=>e.full===n)??o[o.length-1],c=i?Ja:s.counts,l=i?s.full/(c+1):ro(s),{unit:u,scale:d}=oo(t,s.full),f=e;if(!i){let n=to(t,s.full),i=Ya*ei(a);f=e*(1+(r.gain[n]??0))+((r.offset[n]??0)+i)*l}let p=Math.round(f/l);if(!(Math.abs(p)<=c))return{text:`OL`,value:null,range:s.full,overload:!0,unit:u};let m=p*l+0,h=Math.max(0,Math.round(-Math.log10(l/d)));return{text:(m/d).toFixed(h),value:m,range:s.full,overload:!1,unit:u}}var co=class{sum=0;time=0;push(e,t){this.sum+=e*t,this.time+=t}ready(e=1/3){if(this.time+1e-9<e)return null;let t=this.sum/this.time;return this.sum=0,this.time=0,t}};function lo(e,t){let n=t/25;return Math.round(e/n)*n}function uo(e,t,n,r,i){for(let a=Math.min(i,e.length)-1;a>=Math.max(r,1);a--)if(n===`rise`?e[a-1]<t&&e[a]>=t:e[a-1]>t&&e[a]<=t)return a;return-1}var fo=class{seconds;#e=0;#t=0;#n=0;#r=[];constructor(e){this.seconds=e}push(e,t,n){let r=n.find(e=>e!==null)?.length??0;if(r===0)return;if(!(this.#n>0&&t===this.#e&&n.length===this.#r.length&&n.every((e,t)=>e===null==(this.#r[t]===null))&&Math.abs(e-(this.#t+t))<=t*.001)){let e=Math.max(1,Math.round(this.seconds/t));this.#r=n.map(t=>t===null?null:new Float32Array(e)),this.#e=t,this.#n=0}let i=this.#r.find(e=>e!==null).length,a=Math.max(0,this.#n+r-i);for(let[e,t]of this.#r.entries()){if(t===null)continue;let o=n[e];r>=i?t.set(o.subarray(r-i)):(a>0&&t.copyWithin(0,a,this.#n),t.set(o,this.#n-a))}this.#n=Math.min(i,this.#n+r),this.#t=e+(r-1)*t}window(e){let t=Math.min(this.#n,Math.max(1,Math.round(e/this.#e)));return{t0:this.#t-(t-1)*this.#e,step:this.#e,ch:this.#r.map(e=>e===null?null:e.slice(this.#n-t,this.#n))}}clear(){this.#n=0,this.#r=[]}};function po(e){let t={};for(let[n,r]of Object.entries(e.v)){let e=atob(r),i=new DataView(new ArrayBuffer(e.length));for(let t=0;t<e.length;t++)i.setUint8(t,e.charCodeAt(t));let a=new Float32Array(e.length>>2);for(let e=0;e<a.length;e++)a[e]=i.getFloat32(e*4,!0);t[n]=a}return{t0:e.t0,step:e.step,v:t}}var mo=`connection lost`,ho=.02;function go(e){return Math.sqrt(xo(e/ho))}var _o=900,vo=2e3,yo=2,bo=1e3,xo=e=>Math.min(1,Math.max(0,e)),So=e=>e.instruments.filter(e=>e.kind===`dmm`);function Co(e,t){let n=e[e.length-1].full;return t===`auto`?n:e.find(e=>e.full>=t)?.full??n}var wo=(e,t)=>$e({...e,range:t},()=>`0`).controls,To=(e,t)=>Object.keys(e).length===Object.keys(t).length&&Object.entries(e).every(([e,n])=>t[e]===n),Eo=class{#e;#t;#n;#r;#i;#a=!1;#o;#s=!1;#c=!1;#l=!1;#u=!1;#d={};#f;#p=null;#m;#h=new Map;#g={};#_={heat:{}};#v=!1;#y=!1;#b={readings:{},glow:{},warning:[],cc:{},supply:{},behind:!1,error:null,errorOnLoad:!1,simTime:0,restart:null,recovered:!1,logic:[],trace:null};#x=new Set;constructor(e,t){this.#e=e,this.#t=t,this.#n=Di(()=>io(t)),this.#k(this.#n),e.onMessage(e=>this.#P(e)),e.onClose?.(()=>this.#N())}get bench(){return this.#n}setBench(e,t){let n=structuredClone(e),r=Ua(n);(t?.start||n.kick&&Do(this.#n,n))&&(this.#l=!0),t?.start&&(this.#u=!0),this.#S(n,r)}live(){return this.#b}subscribe(e){let t=t=>e(t);return this.#x.add(t),()=>{this.#x.delete(t)}}#S(e,t){this.#M(this.#n,e),this.#k(e),this.#n=e;let n=this.#R();this.#b.readings!==n&&(this.#b={...this.#b,readings:n}),this.#C(t)}#C(e){let t=this.#n,n=Wa(t);if(this.#i&&(this.#a||n!==this.#i.key||this.#l)){this.#s=!0;return}this.#s=!1;let r=this.#i??this.#r;!r||n!==r.key||!this.#i&&this.#c||this.#l?this.#w():(r.bench=t,r.nl=e??Ua(t),this.#D(this.#E(t,r.nl)),this.#O(r.nl.trace))}#w(){let e=this.#n,t=this.#u?void 0:this.#T(),n=Ua(e,t,{kick:this.#l||t===void 0});this.#l=!1,this.#u=!1;let r=this.#E(e,n);this.#e.send({type:`load`,netlist:n.text,probes:n.probes,controls:r,...n.trace?{trace:n.trace}:{}}),this.#d={...r},this.#f=JSON.stringify(n.trace),this.#i={bench:e,nl:n,key:Wa(e)}}#T(){let e=this.#m,t=this.#r;if(!e||!t)return;let n={};for(let[t,r]of Object.entries(e.last)){let e=/^v\((.+)\)$/.exec(t);e&&(n[e[1]]=r)}let r={};for(let n of t.bench.parts){let t=e.last[`i(vs_${n.id.toLowerCase()})`];n.partId===`inductor`&&!n.damaged&&t!==void 0&&(r[n.id]=t)}return za({v:n,iL:r},new Set(t.nl.nets.all()))}#E(e,t){let n={...t.controls};for(let t of So(e)){let e=this.#h.get(t.id);e&&e.mode===t.mode&&Object.assign(n,wo(t,e.range))}return n}#D(e){if(this.#a){this.#s=!0;return}let t=this.#i??this.#r;if(t)for(let[n,r]of Object.entries(e))n in t.nl.controls&&this.#d[n]!==r&&(this.#e.send({type:`control`,name:n,value:r}),this.#d[n]=r)}#O(e){if(this.#a){this.#s=!0;return}let t=JSON.stringify(e);t!==this.#f&&(this.#e.send({type:`trace`,trace:e}),this.#f=t)}#k(e){let t=new Set;for(let n of So(e)){t.add(n.id);let e=this.#h.get(n.id),r=n.range===`auto`;!e||e.mode!==n.mode?(this.#h.set(n.id,{mode:n.mode,auto:r,range:Co(eo[n.mode],n.range),avg:new co,sq:new co,skip:0}),this.#j(n.id)):(e.auto=r,r||this.#A(n,e,Co(eo[n.mode],n.range)))}for(let e of[...this.#h.keys()])t.has(e)||(this.#h.delete(e),this.#j(e))}#A(e,t,n){n!==t.range&&(To(wo(e,t.range),wo(e,n))||(t.skip=yo),t.range=n,t.avg=new co,t.sq=new co)}#j(e){if(!(e in this.#g))return;let t={...this.#g};delete t[e],this.#g=t}#M(e,t){let n=new Set;for(let r of e.parts){let e=t.parts.find(e=>e.id===r.id);e&&(!r.damaged||e.damaged)&&n.add(r.id)}for(let r of So(e)){let e=So(t).find(e=>e.id===r.id);e&&(!r.fuseBlown||e.fuseBlown)&&n.add(`${r.id}/fuse`)}let r=Object.entries(this.#_.heat).filter(([e])=>n.has(e.slice(0,e.lastIndexOf(`:`))));this.#_={heat:Object.fromEntries(r)}}#N(){this.#v=!0,this.#B(),this.#b={...this.#b,error:mo,errorOnLoad:!1,recovered:!1,readings:this.#R(),supply:{},glow:{},cc:{},warning:[],logic:[]};for(let e of[...this.#x])e(this.#b)}#P(e){if(!this.#v){switch(e.type){case`sample`:this.#V(e);break;case`loaded`:this.#F(e.restart);break;case`error`:this.#I(e.message)}for(let e of[...this.#x])e(this.#b)}}#F(e){this.#B(),this.#i&&(this.#r=this.#i),this.#i=void 0,this.#c=!1,this.#y=!1,this.#b={...this.#b,error:null,errorOnLoad:!1,recovered:!1,restart:e??null,readings:this.#R()},this.#s&&this.#C()}#I(e){let t=this.#i===void 0,n=t&&this.#b.errorOnLoad;this.#y=t&&!n,this.#b=n?{...this.#b,recovered:!1,restart:null}:{...this.#b,error:e,errorOnLoad:!t,recovered:!1,restart:null},this.#i&&!this.#r?this.#z():(this.#B(),this.#a=this.#i!==void 0,this.#o=setTimeout(()=>this.#L(),bo))}#L(){this.#o=void 0,this.#c=!0,this.#g={};for(let e of this.#h.values())e.avg=new co,e.sq=new co;this.#b={...this.#b,readings:this.#R(),restart:null,recovered:!1},this.#i?this.#z():this.#d={};for(let e of[...this.#x])e(this.#b)}#R(){return this.#c||this.#v?Object.fromEntries(So(this.#n).map(e=>[e.id,null])):this.#g}#z(){this.#B(),this.#i=void 0,this.#d={},this.#f=void 0,this.#s&&this.#C()}#B(){this.#a=!1,this.#o!==void 0&&clearTimeout(this.#o),this.#o=void 0}#V(e){let t=this.#a;this.#a?this.#z():this.#B();let n=this.#r;if(!n)return;this.#m=e,this.#U(n,e);let r=pi(this.#_,fi(n.bench,n.nl,e),ci(n.bench),e.dt);this.#_=r.state;let i=this.#y&&!t;this.#y=!1,this.#b={readings:this.#R(),glow:jo(n,e),warning:r.warning,cc:Mo(n,e),supply:No(n,e),behind:e.behind,simTime:e.t,restart:e.restart??null,recovered:i,logic:Ka(n.bench,n.nl,e),trace:this.#H(n,e),error:i?null:this.#b.error,errorOnLoad:!i&&this.#b.errorOnLoad},this.#W(r.burnt)}#H(e,t){let n=e.bench.instruments.find(e=>e.kind===`scope`);if(!n)return this.#p=null;let r=20*n.sdiv;if(this.#p?.seconds!==r&&(this.#p=new fo(r)),!t.trace||!n.run)return this.#p;let i=po(t.trace),a=n.ch.map(n=>{if(!n.on||n.tip===null)return null;let r=e.nl.nets.netOf(n.tip);return r===`0`?new Float32Array(t.trace.n):i.v[`v(${r})`]??null});return this.#p.push(i.t0,i.step,a),this.#p}#U(e,t){for(let n of So(e.bench)){let r=this.#h.get(n.id);if(!r||r.mode!==n.mode)continue;if(r.skip>0){r.skip--;continue}let i=ko(e,n);if(i){let e=n.mode===`ACA`&&n.fuseBlown;r.avg.push(e?0:t.mean[i]??0,t.dt),r.sq.push(e?0:t.ms[i]??0,t.dt)}else r.avg.push(Ao(e,n,r,t),t.dt);let a=r.avg.ready();a!==null&&(i&&(a=no(a,r.sq.ready()??0)),r.auto&&(this.#A(n,r,ao(r.range,Math.abs(a),eo[r.mode])),this.#D(wo(n,r.range))),this.#g={...this.#g,[n.id]:so(a,r.mode,r.range,n.error,e.bench.ideal,this.#t)})}}#W(e){let t=this.#n,n=e=>e.endsWith(`/fuse`)?So(t).find(t=>t.id===e.slice(0,-5)):void 0,r=e.filter(e=>{let r=n(e);if(r)return!r.fuseBlown;let i=t.parts.find(t=>t.id===e);return i!==void 0&&!i.damaged});if(r.length===0)return;let i=structuredClone(t);for(let e of r){let t=n(e);t?So(i).find(e=>e.id===t.id).fuseBlown=!0:i.parts.find(t=>t.id===e).damaged=!0}this.#S(i)}};function Do(e,t){return t.instruments.some(t=>(t.kind===`supply`||t.kind===`pbb509`)&&t.on&&e.instruments.some(e=>e.id===t.id&&e.kind===t.kind&&!e.on))}function Oo(e,t,n){let r=e.nl.nets.netOf(n);return r===`0`?0:t.mean[`v(${r})`]??0}function ko(e,t){return t.mode===`ACV`?qe(e.nl.nets.netOf(`${t.id}/VOhm`),e.nl.nets.netOf(`${t.id}/COM`)):t.mode===`ACA`?`i(vs_${t.id.toLowerCase()}_a)`:null}function Ao(e,t,n,r){let i=Oo(e,r,`${t.id}/VOhm`)-Oo(e,r,`${t.id}/COM`);switch(t.mode){case`DCV`:case`DIODE`:case`ACV`:case`ACA`:return i;case`DCA`:return t.fuseBlown?0:r.mean[`i(vs_${t.id.toLowerCase()}_a)`]??0;case`OHM`:return i/wo(t,n.range)[`vc_${t.id.toLowerCase()}_itest`]}}function jo(e,t){let n={};for(let r of e.bench.parts){let e=B[r.partId];if(e?.id===`lts-4801b`){let e=r.id.toLowerCase();for(let i of an)n[on(r.id,i)]=r.damaged?0:go(Math.abs(t.mean[`i(vs_${e}_${i})`]??0))}else if(e?.category===`LED`){let i=r.id.toLowerCase(),a=e.pins.includes(`g`)?[`r`,`g`,`b`].map(e=>`i(vs_${i}_${e})`):[`i(vs_${i})`],o=r.damaged?0:Math.max(...a.map(e=>Math.abs(t.mean[e]??0)));n[r.id]=go(o)}else if(e?.category===`Lamp`){let i=e.probes?.(r.id)[0],a=r.damaged||i===void 0?void 0:t.mean[i];n[r.id]=a===void 0?0:xo((lt.T0+a-_o)/vo)}}return n}function Mo(e,t){let n={};for(let r of e.bench.instruments){let i=r.kind===`supply`?[[`A`,`a`],[`B`,`b`]]:r.kind===`pbb509`?[[`+`,`pos`],[`-`,`neg`]]:[];for(let[a,o]of i){let i=`${r.id.toLowerCase()}_${o}`,s=e.nl.controls[`vc_${i}_ilim`],c=t.mean[`i(vs_${i})`];s!==void 0&&c!==void 0&&(n[`${r.id}/${a}`]=Wi(c,s))}}return n}function No(e,t){let n={};for(let r of e.bench.instruments){if(r.kind!==`supply`&&r.kind!==`pbb509`)continue;let i=r.id.toLowerCase(),a=r.kind===`supply`?[[`A`,`a`,`A+`,`A-`],[`B`,`b`,`B+`,`B-`],[`5V`,`5v`,`5V+`,`5V-`]]:[[`+`,`pos`,`post:+`,`post:COM`],[`-`,`neg`,`post:-`,`post:COM`],[`5V`,`5v`,`post:5V`,`post:COM`]],o=e=>r.kind===`supply`?`${r.id}/${e}`:`${r.board}/${e}`;for(let[s,c,l,u]of a)n[`${r.id}/${s}`]={v:Oo(e,t,o(l))-Oo(e,t,o(u)),i:t.mean[`i(vs_${i}_${c})`]??0}}return n}var Po=class{#e;#t=[];#n=[];#r=[];#i=`open`;constructor(e){this.#e=e,e.addEventListener(`message`,e=>{if(this.#i!==`open`)return;let t=e.data;if(this.#t.length===0)this.#n.push(t);else for(let e of this.#t)e(t)}),e.addEventListener(`error`,()=>{if(this.#i===`open`){this.#i=`failed`,e.terminate();for(let e of this.#r.splice(0))e()}})}send(e){this.#i===`open`&&this.#e.postMessage(JSON.stringify(e))}onMessage(e){this.#t.push(e);for(let t of this.#n.splice(0))e(t)}onClose(e){this.#i===`failed`?e():this.#r.push(e)}close(){this.#i===`open`&&(this.#i=`closed`,this.#e.terminate())}},Fo=1006;function Io(e){return new Promise((t,n)=>{let r=new WebSocket(e),i=[],a=[],o=[],s=new Promise(e=>r.addEventListener(`close`,()=>e(),{once:!0})),c=!1,l=!1,u=!1,d=Fo,f=e=>{if(!(!c||l||u)){l=!0,d=e;for(let e of o.splice(0))e(d)}},p=e=>{for(let t of[...i])try{t(e)}catch(e){console.error(`message listener failed`,e)}};r.addEventListener(`message`,e=>{let t;try{t=JSON.parse(String(e.data))}catch(e){console.error(`ignored a message that is not JSON`,e);return}i.length===0?a.push(t):p(t)}),r.addEventListener(`error`,()=>{c?(f(Fo),r.close()):n(Error(`could not connect to ${e}`))}),r.addEventListener(`close`,e=>f(e.code)),r.addEventListener(`open`,()=>{c=!0,t({send(e){r.readyState===WebSocket.OPEN&&r.send(JSON.stringify(e))},onMessage(e){i.push(e);for(let e of a.splice(0))p(e)},onClose(e){l?e(d):o.push(e)},close(){return u=!0,r.close(),s}})},{once:!0})})}function Lo(e,t){return{x:e.x*t.k+t.x,y:e.y*t.k+t.y}}function Ro(e,t){return{x:(e.x-t.x)/t.k,y:(e.y-t.y)/t.k}}function zo(e,t,n=.5){let r=null,i=n*n;for(let n of t){let t=(n.x-e.x)**2+(n.y-e.y)**2;t<=i&&(r=n,i=t)}return r}function Bo(e,t,n){let r=Math.min(80,Math.max(2,e.k*n)),i=r/e.k;return{k:r,x:t.x-(t.x-e.x)*i,y:t.y-(t.y-e.y)*i}}function Vo(e,t){return e.rotation===90?{x:e.x-t.y,y:e.y+t.x}:{x:e.x+t.x,y:e.y+t.y}}function Ho(e,t,n){let r=typeof n==`number`?{top:n,right:n,bottom:n,left:n}:n,i=Math.max(e.maxX-e.minX,1e-6),a=Math.max(e.maxY-e.minY,1e-6),o={w:t.w-r.left-r.right,h:t.h-r.top-r.bottom},s=Math.min(80,Math.max(2,Math.min(o.w/i,o.h/a))),c=r.left+o.w/2,l=r.top+o.h/2;return{k:s,x:c-(e.minX+e.maxX)/2*s,y:l-(e.minY+e.maxY)/2*s}}function Uo(e,t){return e.deltaMode===1?e.deltaY*16:e.deltaMode===2?e.deltaY*t:e.deltaY}function Wo(e){return e>=9?`full`:e>=5?`mid`:`far`}function Go(e){let t=(-e%360+360)%360;return t>180?t-360:t}var Ko=1.5,qo=1.2,Jo=.4,Yo=1e-6,Xo=1.5;function Zo(e){return[e.railsPerSide===0?0:-(e.railsPerSide+1),e.railsPerSide===2?13:e.railsPerSide===1?12:10]}function Qo(e){let[t,n]=Zo(e),r=-2.3000000000000003;return{minX:t-Ko-.5,minY:r,maxX:n+Ko+.5,maxY:r+e.rows-1+5.4-2*Jo}}function $o(e){if(e.preset!==`pbb509`)return Qo(e);let t=-4.7;return{minX:-8,minY:t,maxX:34,maxY:t+e.rows-1+5.4+4}}function es(e){let t=$o(e.geometry),n=Vo(e,{x:t.minX,y:t.minY}),r=Vo(e,{x:t.maxX,y:t.maxY});return{minX:Math.min(n.x,r.x),minY:Math.min(n.y,r.y),maxX:Math.max(n.x,r.x),maxY:Math.max(n.y,r.y)}}function ts(e,t){return Math.min(e.maxX,t.maxX)-Math.max(e.minX,t.minX)>Yo&&Math.min(e.maxY,t.maxY)-Math.max(e.minY,t.minY)>Yo}function ns(e,t){let n=es(t);return e.find(e=>e.id!==t.id&&ts(n,es(e)))?.id??null}var rs=e=>Math.round(e*10)/10;function is(e,t,n){let r=e.find(e=>e.id===t);if(!r)return n;let i=Math.round(n.x),a=Math.round(n.y),o=es({...r,x:i,y:a}),s=1/0,c=1/0,l=(e,t)=>Math.abs(t)<=Xo&&Math.abs(t)<Math.abs(e)?t:e;for(let n of e){if(n.id===t)continue;let e=es(n);if(Math.min(o.maxY,e.maxY)-Math.max(o.minY,e.minY)>-1.5)for(let t of[e.maxX-o.minX,e.minX-o.maxX,e.minX-o.minX])s=l(s,t);if(Math.min(o.maxX,e.maxX)-Math.max(o.minX,e.minX)>-1.5)for(let t of[e.maxY-o.minY,e.minY-o.maxY,e.minY-o.minY])c=l(c,t)}return{x:rs(i+(Number.isFinite(s)?s:0)),y:rs(a+(Number.isFinite(c)?c:0))}}function as(e,t){return{[e.pins[0]]:[0,0],[e.pins[1]]:[0,t]}}function os(e,t){return Object.fromEntries(e.pins.map((e,n)=>[e,[0,n*t]]))}function ss(e,t){let n=e.package;switch(n.kind){case`axial`:case`radial`:return as(e,t??n.span);case`led5mm`:case`pot3`:return os(e,1);case`battery`:return as(e,3);case`bulb`:return as(e,2);case`dip`:return Object.fromEntries(e.pins.map((e,t)=>[e,t<n.pins/2?[0,t]:[2,n.pins-1-t]]));case`dip-switch`:return Object.fromEntries(e.pins.map((e,t)=>[e,[t<n.n?0:2,t%n.n]]));case`switch`:if(n.pins===2)return as(e,2);if(n.pins===3)return os(e,1);if(n.pins===4)return Object.fromEntries(e.pins.map((e,t)=>[e,[t<2?0:2,t%2*2]]));if(n.pins===16)return Object.fromEntries(e.pins.map((e,t)=>[e,t<8?[0,t]:[2,15-t]]));throw Error(`no footprint for a ${n.pins}-pin switch`)}}function cs([e,t],n){switch((n%360+360)%360){case 0:return[e,t];case 90:return[-t,e];case 180:return[-e,-t];case 270:return[t,-e];default:throw Error(`rotation must be 0, 90, 180 or 270, got ${n}`)}}function ls(e,t,n){return Object.fromEntries(Object.entries(ss(e,n)).map(([e,n])=>[e,cs(n,t)]))}function us(e,t){return t===void 0?null:e.package.kind!==`axial`&&e.package.kind!==`radial`?`${e.name} has a fixed footprint: only two-lead parts take a lead span`:Number.isInteger(t)&&t>=1?null:`a lead span must be a whole number of rows, 1 or more`}var ds=new Map;function fs(e,t){let n=`${e}|${t.preset}|${t.rows}|${t.railsPerSide}|${t.splitRails}`,r=ds.get(n);return r||(r=new Map(Si(e,t).map(e=>[`${e.x},${e.y}`,e.id])),ds.set(n,r)),r}function ps(e,t,n,r,i){let a=t.indexOf(`/`);if(a<1)return null;let o=t.slice(0,a),s=fs(o,r),c=Si(o,r).find(e=>e.id===t);if(!c)return null;let l={};for(let[t,[r,a]]of Object.entries(ls(e,n,i))){let e=s.get(`${c.x+r},${c.y+a}`);if(e===void 0)return null;l[t]=e}return l}var ms=[0,180],hs=e=>{let t=/\/\d+([a-j])$/.exec(e);return t?t[1]<=`e`?`L`:`R`:null};function gs(e,t){let n=e.pins.length/2,r=e.pins.map(e=>hs(t[e])),i=r[0];return i!==null&&r.every((e,t)=>e===(t<n?i:i===`L`?`R`:`L`))}function _s(e,t,n,r,i){if(e.package.kind===`dip`&&!ms.includes((n%360+360)%360))return null;let a=ps(e,t,n,r,i);return a&&e.package.kind===`dip`&&!gs(e,a)?null:a}function vs(e,t){return(t+(e.package.kind===`dip`?180:90))%360}function ys(e){if(e.pins.includes(`w`))return`RV`;let t={resistor:`R`,inductor:`L`,ldr:`LDR`,"ntc-10k":`RT`,"speaker-8r":`LS`,bpw34:`D`};return t[e.id]?t[e.id]:e.id.startsWith(`cap-`)?`C`:{Diode:`D`,LED:`LED`,Lamp:`LA`,Source:`BT`,Switch:`SW`,"Op-amp":`U`}[e.category]??`U`}function bs(e,t){let n=new Set(t),r=1;for(;n.has(`${e}${r}`);)r++;return`${e}${r}`}var xs=[0,90,180,270],Ss=(e,t)=>e.parts.find(e=>e.id===t),Cs=e=>V(e).pins,ws=.3;function Ts(e){let t=B[e];if(t)return t;let n=Qr.find(t=>t.id===e);return n?`${n.name}: ${n.reason}`:`unknown part "${e}"`}function Es(e){return{...Object.fromEntries(e.params.map(e=>[e.name,e.nominal])),...Object.fromEntries(e.controls.map(e=>[e.name,e.initial]))}}var Ds=e=>Number.isFinite(e.x)&&Number.isFinite(e.y),Os=e=>`Boards can sit edge to edge but cannot overlap: ${e} is in the way.`;function ks(e){if(!e)return`a custom board needs its rows, rails per side and split rails`;if(typeof e.splitRails!=`boolean`)return`split rails must be on or off`;let t={preset:`custom`,rows:e.rows,railsPerSide:e.railsPerSide,splitRails:e.splitRails};try{_i(t)}catch(e){return e.message}return t}function As(e,t,n,r,i=t.span){let a=V(t.partId),o=e.boards.find(e=>n.startsWith(`${e.id}/`));if(!o)return`no board holds hole ${n}`;if(a.package.kind===`dip`&&!ms.includes(r))return`${a.name} turns 0 or 180 only, got ${r}`;let s=us(a,i);if(s)return s;let c=_s(a,n,r,o.geometry,i);if(!c)return a.package.kind===`dip`&&ps(a,n,r,o.geometry)?`${a.name} must straddle the centre channel: pin 1 in column e (or f when turned)`:`${a.name} does not fit there: a pin would hang off the board`;t.pins=c,t.rotation=r;let l=a.package;return i===void 0||(l.kind===`axial`||l.kind===`radial`)&&i===l.span?delete t.span:t.span=i,null}function js(e,t,n){let r=structuredClone(e),i=e=>({error:e}),a=e=>Ss(r,e);switch(t.op){case`addBoard`:{let e=t.preset===`custom`?ks(t.geometry):gi(t.preset);if(typeof e==`string`)return i(e);if(!Ds(t.at))return i(`a board position must be two numbers`);let n=bs(`B`,r.boards.map(e=>e.id)),a={id:n,geometry:e,x:t.at.x,y:t.at.y,rotation:0},o=ns(r.boards,a);if(o)return i(Os(o));r.boards.push(a),t.preset===`pbb509`&&r.instruments.push({kind:`pbb509`,id:bs(`PBB`,r.instruments.map(e=>e.id)),board:n,on:!1,vPos:ws,vNeg:ws});break}case`moveBoard`:{let e=r.boards.find(e=>e.id===t.id);if(!e)return i(`no board ${t.id}`);if(!Ds(t.at))return i(`a board position must be two numbers`);e.x=t.at.x,e.y=t.at.y;let n=ns(r.boards,e);if(n)return i(Os(n));break}case`rotateBoard`:{let e=r.boards.find(e=>e.id===t.id);if(!e)return i(`no board ${t.id}`);let n=$o(e.geometry),a=(n.minX+n.maxX)/2,o=(n.minY+n.maxY)/2,s=Math.round(a+o),c=Math.round(o-a);e.rotation===0?(e.rotation=90,e.x+=s,e.y+=c):(e.rotation=0,e.x-=s,e.y-=c);let l=ns(r.boards,e);if(l)return i(Os(l));break}case`deleteBoard`:{if(!r.boards.some(e=>e.id===t.id))return i(`no board ${t.id}`);let e=e=>e.startsWith(`${t.id}/`),n=new Set(r.parts.filter(t=>Object.values(t.pins).some(e)).map(e=>e.id)),a=t=>t!==null&&(e(t)||t.includes(`#`)&&n.has(t.slice(0,t.indexOf(`#`))));r.boards=r.boards.filter(e=>e.id!==t.id),r.parts=r.parts.filter(e=>!n.has(e.id)),r.wires=r.wires.filter(e=>!a(e.a)&&!a(e.b)),r.instruments=r.instruments.filter(e=>e.kind!==`pbb509`||e.board!==t.id);for(let e of r.instruments){if(e.kind===`dmm`)for(let t of[`red`,`black`])a(e.leads[t])&&(e.leads[t]=null);if(e.kind===`scope`)for(let t of e.ch)for(let e of[`tip`,`clip`])a(t[e])&&(t[e]=null)}break}case`addPart`:{let e=Ts(t.partId);if(typeof e==`string`)return i(e);if(!xs.includes(t.rotation))return i(`rotation must be 0, 90, 180 or 270, got ${t.rotation}`);let a=Es(e),o={id:bs(ys(e),r.parts.map(e=>e.id)),partId:e.id,pins:{},rotation:0,params:a,actual:ti(e,a,n),damaged:!1},s=As(r,o,t.pin1,t.rotation,t.span);if(s)return i(s);r.parts.push(o);break}case`move`:case`rotate`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);let n=V(e.partId),o=t.op===`rotate`&&n.package.kind===`dip`?n.pins[n.pins.length/2]:n.pins[0],s=As(r,e,t.op===`move`?t.pin1:e.pins[o],t.op===`move`?e.rotation:vs(n,e.rotation),t.op===`move`?t.span:void 0);if(s)return i(s);break}case`delete`:if(a(t.id)){r.parts=r.parts.filter(e=>e.id!==t.id),r.wires=r.wires.filter(e=>!e.a.startsWith(`${t.id}#`)&&!e.b.startsWith(`${t.id}#`));let e=e=>e?.startsWith(`${t.id}#`)??!1;for(let t of r.instruments){if(t.kind===`dmm`)for(let n of[`red`,`black`])e(t.leads[n])&&(t.leads[n]=null);if(t.kind===`scope`)for(let n of t.ch)for(let t of[`tip`,`clip`])e(n[t])&&(n[t]=null)}}else if(r.wires.some(e=>e.id===t.id))r.wires=r.wires.filter(e=>e.id!==t.id);else return i(`nothing to delete with id ${t.id}`);break;case`wire`:if(t.a===t.b)return i(`a wire needs two different ends`);r.wires.push({id:bs(`W`,r.wires.map(e=>e.id)),a:t.a,b:t.b,color:t.color});break;case`setParam`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);let r=V(e.partId);if(!Number.isFinite(t.value))return i(`${t.name} must be a number`);let o=r.controls.find(e=>e.name===t.name),s=r.params.find(e=>e.name===t.name);if(!o&&!s)return i(`${r.name} has no setting ${t.name}`);if(s&&(s.min!==void 0&&t.value<s.min||s.max!==void 0&&t.value>s.max))return i(`${t.name} must be within ${s.min??`-inf`} to ${s.max??`inf`}`);e.params[t.name]=o?Math.min(o.max??1/0,Math.max(o.min??-1/0,t.value)):t.value,o||(e.actual=ti(r,e.params,n));break}case`setActual`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);if(!V(e.partId).params.some(e=>e.name===t.name))return i(`${V(e.partId).name} has no value ${t.name}`);if(!Number.isFinite(t.value)||t.value<=0)return i(`${t.name} must be a positive number`);e.actual[t.name]=t.value;break}case`replace`:{let e=a(t.id);if(!e)return i(`no part ${t.id}`);e.damaged=!1,e.actual=ti(V(e.partId),e.params,n);break}case`setIdeal`:r.ideal=t.on;break;case`setLead`:case`setMode`:case`setRange`:case`setRedJack`:case`replaceFuse`:{let e=r.instruments.find(e=>e.id===t.id);if(e?.kind!==`dmm`)return i(`no DMM ${t.id}`);if(t.op===`setLead`){if(t.to?.startsWith(`${e.id}/`))return i(`a ${e.id} lead cannot go into its own jacks`);e.leads[t.lead]=t.to}else if(t.op===`setMode`)e.mode=t.mode,e.range=`auto`;else if(t.op===`setRange`){if(t.range!==`auto`&&!(Number.isFinite(t.range)&&t.range>0))return i(`a range must be auto or a positive number`);e.range=t.range}else t.op===`setRedJack`?e.redJack=t.jack:e.fuseBlown=!1;break}case`setProbe`:case`setProbeX`:{let e=r.instruments.find(e=>e.id===t.id);if(e?.kind!==`scope`)return i(`no scope ${t.id}`);if(t.ch!==0&&t.ch!==1)return i(`a scope has channels 0 and 1`);t.op===`setProbe`?e.ch[t.ch][t.end]=t.to:e.ch[t.ch].probe=t.x;break}}let o;try{o=Mi(r,Cs)}catch(e){return i(e.message)}return o.length>0?i(o.join(`; `)):{bench:r}}function Ms(e,t){let n=structuredClone(t);for(let t of n.parts){let n=Ss(e,t.id);if(n&&n.partId===t.partId)for(let e of V(t.partId).controls)e.name in n.params&&(t.params[e.name]=n.params[e.name])}return n.instruments=n.instruments.map(t=>{let n=e.instruments.find(e=>e.id===t.id&&e.kind===t.kind);if(t.kind===`supply`&&n?.kind===`supply`)return Ns({...t,on:n.on,out:structuredClone(n.out)},n);if(t.kind===`pbb509`&&n?.kind===`pbb509`)return{...t,on:n.on,vPos:n.vPos,vNeg:n.vNeg};if(t.kind===`dmm`&&n?.kind===`dmm`)return Ns(t,n);if(t.kind===`scope`&&n?.kind===`scope`){let e=t.ch.map((e,t)=>({...e,on:n.ch[t].on,vdiv:n.ch[t].vdiv,pos:n.ch[t].pos}));return Ns({...t,ch:e,sdiv:n.sdiv,mode:n.mode,trigger:{...n.trigger},run:n.run,...n.single?{single:!0}:{}},n)}return t.kind===`fgen`&&n?.kind===`fgen`?Ns({...n},n):t}),n}function Ns(e,t){let{x:n,y:r,...i}=e;return t.x===void 0||t.y===void 0?i:{...i,x:t.x,y:t.y}}var Ps=class{#e=[];#t=[];#n=null;get canUndo(){return this.#e.length>0}get canRedo(){return this.#t.length>0}do(e,t,n){let r=js(e,t,n);return`error`in r?r.error:(this.#e.push(e),this.#t=[],this.#n=r.bench,r.bench)}rollback(){this.#n=this.#e.pop()??null}undo(){let e=this.#e.pop();return e?(this.#n&&this.#t.push(this.#n),this.#n=e,e):null}redo(){let e=this.#t.pop();return e?(this.#n&&this.#e.push(this.#n),this.#n=e,e):null}clear(){this.#e=[],this.#t=[],this.#n=null}},Fs=Symbol.for(`preact-signals`);function Is(){if(Vs>1)Vs--;else{var e,t=!1;for((function(){var e=Gs;for(Gs=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();Bs!==void 0;){var n=Bs;for(Bs=void 0,Hs++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Js(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(Hs=0,Vs--,t)throw e}}function Ls(e){if(Vs>0)return e();Ws=++Us,Vs++;try{return e()}finally{Is()}}var Rs,H=void 0;function zs(e){var t=H,n=Rs;H=void 0,Rs=void 0;try{return e()}finally{H=t,Rs=n}}var Bs=void 0,Vs=0,Hs=0,Us=0,Ws=0,Gs=void 0,Ks=0;function qs(e){if(H!==void 0){var t=e.n;if(t===void 0||t.t!==H)return t={i:0,S:e,p:H.s,n:void 0,t:H,e:void 0,x:void 0,r:t},H.s!==void 0&&(H.s.n=t),H.s=t,e.n=t,32&H.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=H.s,t.n=void 0,H.s.n=t,H.s=t),t}}function U(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}U.prototype.brand=Fs,U.prototype.h=function(){return!0},U.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?zs(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},U.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&zs(function(){var e;(e=t.Z)==null||e.call(t)}))}},U.prototype.subscribe=function(e){var t=this;return rc(function(){var n=t.value;zs(function(){return e(n)})},{name:`sub`})},U.prototype.valueOf=function(){return this.value},U.prototype.toString=function(){return this.value+``},U.prototype.toJSON=function(){return this.value},U.prototype.peek=function(){var e=this;return zs(function(){return e.value})},Object.defineProperty(U.prototype,"value",{get:function(){var e=qs(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Hs>100)throw Error(`Cycle detected`);(function(e){Vs!==0&&Hs===0&&e.l!==Ws&&(e.l=Ws,Gs={S:e,v:e.v,i:e.i,o:Gs})})(this),this.v=e,this.i++,Ks++,Vs++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Is()}}}});function W(e,t){return new U(e,t)}function Js(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Ys(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Xs(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function Zs(e,t){U.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Ks-1,this.f=4}Zs.prototype=new U,Zs.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Ks))return!0;if(this.g=Ks,this.f|=1,this.i>0&&!Js(this))return this.f&=-2,!0;var e=H;try{Ys(this),H=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return H=e,Xs(this),this.f&=-2,!0},Zs.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}U.prototype.S.call(this,e)},Zs.prototype.U=function(e){if(this.t!==void 0&&(U.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},Zs.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(Zs.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=qs(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function Qs(e,t){return new Zs(e,t)}function $s(e){var t=e.j;if(e.j=void 0,typeof t==`function`){Vs++;var n=H;H=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,ec(e),t}finally{H=n,Is()}}}function ec(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,$s(e)}function tc(e){if(H!==this)throw Error(`Out-of-order effect`);Xs(this),H=e,this.f&=-2;try{8&this.f&&ec(this)}finally{Is()}}function nc(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Rs&&Rs.push(this)}nc.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.j=t)}finally{e()}},nc.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,$s(this),Ys(this),Vs++;var e=H;return H=this,tc.bind(this,e)},nc.prototype.N=function(){2&this.f||(this.f|=2,this.u=Bs,Bs=this)},nc.prototype.d=function(){this.f|=8,1&this.f||ec(this)},nc.prototype.dispose=function(){this.d()};function rc(e,t){var n=new nc(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var ic,ac,oc=typeof window<`u`&&!!window.__PREACT_SIGNALS_DEVTOOLS__,sc=[];rc(function(){ic=this.N})();function cc(t,n){e[t]=n.bind(null,e[t]||function(){})}function lc(e){if(ac){var t=ac;ac=void 0,t()}ac=e&&e.S()}function uc(e){var t=this,r=e.data,i=fc(r);i.name=`ReactiveDom`,i.value=r;var a=I(function(){for(var e=t,r=t.__v;r=r.__;)if(r.__c){r.__c.__$f|=4;break}var a=Qs(function(){var e=i.value.value;return e===0?0:!0===e?``:e||``}),o=Qs(function(){return!Array.isArray(a.value)&&!n(a.value)}),s=rc(function(){if(this.N=hc,o.value){var t=a.value;e.__v&&e.__v.__e&&e.__v.__e.nodeType===3&&(e.__v.__e.data=t)}}),c=t.__$u.d;return t.__$u.d=function(){s(),c.call(this)},[o,a]},[]),o=a[0],s=a[1];return o.value?s.peek():s.value}uc.displayName=`ReactiveTextNode`,Object.defineProperties(U.prototype,{constructor:{configurable:!0,value:y(x,null).constructor},type:{configurable:!0,value:uc},props:{configurable:!0,get:function(){var e=this;return{data:{get value(){return e.value}}}}},__b:{configurable:!0,value:1}}),cc(`__b`,function(e,t){if(lc(),typeof t.type==`string`){var n,r=t.props;for(var i in r)if(i!==`children`){var a=r[i];a instanceof U&&(n||(t.__np=n={}),n[i]=a,r[i]=a.peek())}}e(t)}),cc(`__r`,function(e,t){if(e(t),t.type!==x){lc();var n,r=t.__c;r&&(r.__$f&=-2,(n=r.__$u)===void 0&&(r.__$u=n=function(e,t){var n;return rc(function(){n=this},{name:t}),n.c=e,n}(function(e){return function(){var t;oc&&((t=this.y)==null||t.call(this)),e.__$f|=1,e.setState({})}}(r),typeof t.type==`function`?t.type.displayName||t.type.name:``))),lc(n)}}),cc(`__e`,function(e,t,n,r){lc(),e(t,n,r)}),cc(`diffed`,function(e,t){lc();var n;if(typeof t.type==`string`&&(n=t.__e)){var r=t.__np,i=t.props,a=n.U;if(a)for(var o in a){var s=a[o];s===void 0||r&&o in r||(s.d(),a[o]=void 0)}if(r)for(var c in a||(a={},n.U=a),r){var l=a[c],u=r[c];l===void 0?(l=dc(n,c,u,i),a[c]=l):l.o(u,i)}}e(t)});function dc(e,t,n,r){var i=t in e&&e.ownerSVGElement===void 0,a=W(n);return{o:function(e,t){a.value=e,r=t},d:rc(function(){this.N=hc;var n=a.value.value;r[t]!==n&&(r[t]=n,i?e[t]=n:n!=null&&(!1!==n||t[4]===`-`)?e.setAttribute(t,n):e.removeAttribute(t))})}}cc(`unmount`,function(e,t){if(typeof t.type==`string`){var n=t.__e;if(n){var r=n.U;if(r)for(var i in n.U=void 0,r){var a=r[i];a&&a.d()}}var o=t.__np;if(o){var s=t.props;for(var c in o)s[c]=o[c]}t.__np=void 0}else{var l=t.__c;if(l){l.__$f|=8;var u=l.__$u;u&&(l.__$u=void 0,u.d())}}e(t)}),cc(`__h`,function(e,t,n,r){r<3&&(t.__$f|=2),e(t,n,r)}),S.prototype.shouldComponentUpdate=function(e,t){if(this.__R)return!0;var n=this.__$u,r=n&&n.s!==void 0;for(var i in t)return!0;if(this.__f||typeof this.u==`boolean`&&!0===this.u){var a=2&this.__$f;if(!(r||a||4&this.__$f)||1&this.__$f)return!0}else if(!(r||4&this.__$f)||3&this.__$f)return!0;for(var o in e)if(o!==`__source`&&e[o]!==this.props[o])return!0;for(var s in this.props)if(!(s in e))return!0;return!1};function fc(e,t){return I(function(){return W(e,t)},[])}var pc=function(e){queueMicrotask(function(){queueMicrotask(e)})};function mc(){Ls(function(){for(var e;e=sc.shift();)ic.call(e)})}function hc(){sc.push(this)===1&&(e.requestAnimationFrame||pc)(mc)}var gc=[{description:`Virtual lab bench`,accept:{"application/json":[`.json`]}}],_c=()=>window,vc=e=>e instanceof DOMException&&e.name===`AbortError`;async function yc(e,t){let{showSaveFilePicker:n}=_c();if(n)try{let n=await(await _c().showSaveFilePicker({suggestedName:t,types:gc})).createWritable();return await n.write(e),await n.close(),!0}catch(e){if(vc(e))return!1;throw e}let r=URL.createObjectURL(new Blob([e],{type:`application/json`})),i=document.createElement(`a`);return i.href=r,i.download=t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e4),!0}async function bc(){let{showOpenFilePicker:e}=_c();if(e)try{let[e]=await _c().showOpenFilePicker({types:gc,multiple:!1});return await(await e.getFile()).text()}catch(e){if(vc(e))return null;throw e}return new Promise((e,t)=>{let n=document.createElement(`input`);n.type=`file`,n.accept=`.json,application/json`,n.addEventListener(`change`,()=>{let r=n.files?.[0];r?r.text().then(e,t):e(null)}),n.addEventListener(`cancel`,()=>e(null)),n.click()})}function xc(e,t){return e.parts.length===0&&e.wires.length===0?!1:t===null||Pi(e)!==t}var Sc=W(null),G=W(Di(()=>({gain:{},offset:{}}))),Cc=W(null),K=W(`connecting`),wc=W(null),Tc=W(`select`),Ec=W(`black`),Dc=W(null),q=W(null),Oc=W(null),kc=W(!1),Ac=W(!1),jc=W(0),Mc=W(null),Nc=W(null),Pc=W(!1),Fc=W(!1),Ic=W(!1),Lc=new Ps,Rc=7e3,zc={op:`The simulator restarted this circuit from a solved operating point.`,fresh:`The simulator restarted this circuit from rest.`},Bc=`The simulator recovered from a problem with this circuit.`,Vc,Hc=null;function J(e,t){Oc.value={kind:e,text:t},clearTimeout(Vc),Vc=setTimeout(()=>{Oc.value=null},Rc)}function Uc(e){G.value=e.bench,kc.value=Lc.canUndo,Ac.value=Lc.canRedo;let t=wc.value,n=t?.kind===`part`?e.bench.parts:t?.kind===`wire`?e.bench.wires:e.bench.boards;t&&!n.some(e=>e.id===t.id)&&(wc.value=null)}function Wc(e){let t=Sc.value;if(Sc.value=e,e.subscribe(t=>{Cc.value=t,t.restart===`fresh`?J(`info`,zc.fresh):t.recovered&&J(`info`,Bc),e.bench!==G.value&&Uc(e)}),t)try{e.setBench(t.bench)}catch(e){J(`error`,`could not restore the bench after reconnecting: ${e.message}`)}Cc.value=e.live(),Uc(e)}function Y(e){let t=Sc.value;if(!t||K.value!==`connected`)return`not connected to the simulator yet`;let n=Lc.do(t.bench,e,Math.random);if(typeof n==`string`)return J(`error`,n),n;try{t.setBench(n)}catch(e){Lc.rollback();let t=e.message;return J(`error`,t),t}return Oc.value=null,Uc(t),null}function Gc(e,t,n){let r=Sc.value;if(!r||K.value!==`connected`)return;let i=js(r.bench,{op:`setParam`,id:e,name:t,value:n},Math.random);if(`error`in i)J(`error`,i.error);else{try{r.setBench(i.bench)}catch(e){J(`error`,e.message);return}G.value=r.bench}}function Kc(e,t,n){let r=Sc.value;if(!r||K.value!==`connected`)return;let i=structuredClone(r.bench),a=i.instruments.find(n=>n.id===e&&n.kind===t);if(a){n(a);try{r.setBench(i)}catch(e){J(`error`,e.message);return}G.value=r.bench}}function qc(e){let t=Sc.value;if(!t)return;let n=e===`undo`?Lc.undo():Lc.redo();if(n){try{t.setBench(Ms(t.bench,n))}catch(t){e===`undo`?Lc.redo():Lc.undo(),J(`error`,t.message);return}Oc.value=null,Uc(t)}}var Jc=()=>qc(`undo`),Yc=()=>qc(`redo`),Xc=e=>V(e).pins,Zc=()=>xc(G.value,Hc),Qc=()=>!Zc()||confirm(`Replace the current bench? Unsaved changes will be lost.`),$c=`kept the current bench`;function el(e,t,n=()=>!0){let r=Sc.value;if(!r)return`not connected to the simulator yet`;let i;try{i=Hi(e);let t=Mi(i,Xc);if(t.length>0)throw Error(`bench file is inconsistent: ${t.slice(0,3).join(`; `)}${t.length>3?`; and ${t.length-3} more`:``}`);if(!n())return $c;r.setBench(i,{start:!0})}catch(e){let t=e.message;return J(`error`,t),t}return Hc=Pi(r.bench),Lc.clear(),wc.value=null,q.value=null,Uc(r),jc.value++,J(`info`,t?`Loaded ${t}.`:`Bench loaded.`),null}function tl(){let e=G.value.instruments.flatMap(e=>e.kind===`dmm`?[e.error]:[]),t=0;el(Pi(Di(()=>e[t++]??{gain:{},offset:{}})),void 0,Qc)===null&&J(`info`,`New bench.`)}function nl(e){let t=el(e,`your last bench`,Qc);return t===null&&(Hc=null),t}function rl(e,t){Pc.value=!1,el(e,t,Qc)}async function il(){try{let e=await bc();e!==null&&el(e,void 0,Qc)}catch(e){J(`error`,`could not read the file: ${e.message}`)}}async function al(){try{let e=Pi(G.value);await yc(e,`bench.bench.json`)&&(Hc=e,J(`info`,`Bench saved.`))}catch(e){J(`error`,`could not save the file: ${e.message}`)}}var ol=Object.assign;function sl(e,t){for(var n in e)if(n!=`__source`&&e[n]!==t[n])return!0;for(var r in t)if(r!=`__source`&&!(r in e))return!0;return!1}var cl=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;function ll(e,t){function n(e){var n=this.props.ref;return n!=e.ref&&n&&(typeof n==`function`?n(null):n.current=null),t?!t(this.props,e)||n!=e.ref:sl(this.props,e)}function r(t){return this.shouldComponentUpdate=n,y(e,t)}return r.displayName=`Memo(`+(e.displayName||e.name)+`)`,r.prototype.isReactComponent=!0,r.type=e,r}var ul=Symbol.for(`react.element`),dl=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,fl=/[A-Z0-9]/g,pl=typeof document<`u`,ml=function(e){return/fil|che|rad/.test(e)};S.prototype.isReactComponent=!0,[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(S.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var hl=e.event;e.event=function(e){return hl&&(e=hl(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var gl={configurable:!0,get:function(){return this.class}},_l=e.vnode;e.vnode=function(e){if(typeof e.type==`string`)(function(e){var t=e.props,n=e.type,r={},i=n.indexOf(`-`)==-1;for(var a in t){var o=t[a];if(!(a==`value`&&`defaultValue`in t&&o==null||pl&&a==`children`&&n==`noscript`||a==`class`||a==`className`)){if(a==`style`&&o&&o.constructor==Object){var s=void 0;for(var c in o)typeof o[c]!=`number`||cl.test(c)||(s||=o=ol({},o),o[c]+=`px`)}else if(a==`defaultValue`&&`value`in t&&t.value==null)a=`value`;else if(a==`download`&&!0===o)o=``;else if(a==`translate`&&o===`no`)o=!1;else if(a[0]==`o`&&a[1]==`n`){var l=a.toLowerCase();l==`ondoubleclick`?a=`ondblclick`:l!=`onchange`||n!=`input`&&n!=`textarea`||ml(t.type)?l==`onfocus`?a=`onfocusin`:l==`onblur`&&(a=`onfocusout`):l=a=`oninput`,l==`oninput`&&r[a=l]&&(a=`oninputCapture`)}else i&&dl.test(a)?a=a.replace(fl,`-$&`).toLowerCase():o===null&&(o=void 0);r[a]=o}}if(n==`select`){var u=r.defaultValue==null?r.multiple&&Array.isArray(r.value)?r.value:null:r.defaultValue;u!=null&&(r.value=ie(t.children).forEach(function(e){e.props.selected=r.multiple?u.indexOf(e.props.value)!=-1:u==e.props.value}))}t.class&&!t.className?(r.class=t.class,Object.defineProperty(r,"className",gl)):t.className&&(r.class=r.className=t.className),e.props=r})(e);else if(typeof e.type==`function`&&(`ref`in e.props&&`prototype`in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=ol({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!(`ref`in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=ul,_l&&_l(e)};var vl=Symbol.for(`pv`),yl=0;Array.isArray;function X(t,n,r,i,a,o){n||={};var s,c,l=n;if(`ref`in l&&typeof t!=`function`)for(c in l={},n)c==`ref`?s=n[c]:l[c]=n[c];var u={type:t,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:vl,__v:--yl,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),e.vnode&&e.vnode(u),u}var bl=`abcdefghij`,xl=.36,Sl=.62,Cl=[`+`,`COM`,`-`,`5V`],wl={"+":`#c9453b`,COM:`#2b2e34`,"-":`#3763b8`,"5V":`#d98a1f`};function Tl(e){let[t,n]=Zo(e),r={minX:t-Ko-.5,minY:-Ko-qo,maxX:n+Ko+.5,maxY:e.rows-1+Ko+qo};return e.preset===`pbb509`?{minX:r.minX-3,minY:r.minY-2,maxX:34,maxY:r.maxY+2}:r}function El(e){return{x:22,y:19+e*5}}function Dl(e,t,n){let r=e.railsPerSide,i=[];return r>=1&&i.push({name:`L1`,x:-(r+1),line:-(r+1)-.7,plus:r===1}),r===2&&i.push({name:`L2`,x:-2,line:-1,plus:!0}),r===2&&i.push({name:`R2`,x:12,line:11,plus:!0}),r>=1&&i.push({name:`R1`,x:r===2?13:12,line:(r===2?13:12)+.7,plus:r===1}),i.map(e=>{let r=n.filter(n=>n.id.startsWith(`${t}/${e.name}.`)).map(e=>e.y).sort((e,t)=>e-t),i=[];for(let e of r){let t=i[i.length-1];t&&e-t[t.length-1]<=1?t.push(e):i.push([e])}return{...e,ys:i}})}var Ol=ll(function({id:e,geometry:t,rotation:n}){let r=Si(e,t),i=Dl(t,e,r),a=Qo(t),o=[];for(let e=1;e<=t.rows;e++)(e===1||e%5==0)&&o.push(e);let s=t.preset===`pbb509`,c=Go(n),l=(e,t)=>c===0?void 0:`rotate(${c} ${e} ${t})`,u=(e,t,n,r,i)=>X(`text`,{class:t,x:n,y:r,"text-anchor":`middle`,"dominant-baseline":`central`,transform:l(n,r),children:i},e);return X(`g`,{children:[s&&X(kl,{g:t,up:c}),X(`rect`,{class:`board-body`,x:a.minX,y:a.minY,width:a.maxX-a.minX,height:a.maxY-a.minY,rx:.9,filter:`url(#b-board-sh)`}),X(`rect`,{class:`board-channel`,x:4.5,y:-.7,width:1,height:t.rows+.4,rx:.3}),i.map(e=>e.ys.map(t=>X(`line`,{class:e.plus?`rail-red`:`rail-blue`,x1:e.line,x2:e.line,y1:t[0]-.5,y2:t[t.length-1]+.5},`${e.name}${t[0]}`))),r.map(e=>X(`rect`,{class:`hole`,x:e.x-xl/2,y:e.y-xl/2,width:xl,height:xl,rx:.08},e.id)),[...bl].map((e,n)=>{let r=n<5?n:n+1;return[u(`t${e}`,`label`,r,-qo,e),u(`b${e}`,`label`,r,t.rows-1+qo,e)]}),o.map(e=>u(`r${e}`,`label label-row fine`,5,e-1,String(e))),i.map(e=>[u(`${e.name}t`,`label ${e.plus?`mark-red`:`mark-blue`}`,e.x,-qo,e.plus?`+`:`−`),u(`${e.name}b`,`label ${e.plus?`mark-red`:`mark-blue`}`,e.x,t.rows-1+qo,e.plus?`+`:`−`)])]})});function kl({g:e,up:t}){let n=$o(e);return X(`g`,{children:[X(`rect`,{class:`plate`,x:n.minX,y:n.minY,width:n.maxX-n.minX,height:n.maxY-n.minY,rx:2,filter:`url(#b-board-sh)`}),X(`rect`,{class:`plate-inset`,x:16.5,y:n.minY+2,width:16,height:18.4,rx:1}),X(`text`,{class:`plate-title`,x:24.5,y:n.minY+3.8,"text-anchor":`middle`,"dominant-baseline":`central`,transform:t===0?void 0:`rotate(${t} 24.5 ${n.minY+3.8})`,children:`OUTPUT ADJUST`})]})}function Al({placement:e,lit:t,litPost:n,onPost:r,focus:i=null,selected:a=!1,blocked:o=!1}){let s=Si(e.id,e.geometry),c=new Map(s.map(e=>[e.id,e])),l=e.geometry.preset===`pbb509`,u=$o(e.geometry);return X(`g`,{class:`board${o?` blocked`:``}`,"data-board":e.id,transform:`translate(${e.x} ${e.y})${e.rotation===90?` rotate(90)`:``}`,children:[X(Ol,{id:e.id,geometry:e.geometry,rotation:e.rotation}),(a||o)&&X(`rect`,{class:`board-selected`,x:u.minX-.4,y:u.minY-.4,width:u.maxX-u.minX+.8,height:u.maxY-u.minY+.8,rx:1.2}),t.map(e=>{let t=c.get(e);return t?X(`g`,{class:i&&!i.has(e)?`dim`:void 0,children:[X(`circle`,{class:`hole-halo`,cx:t.x,cy:t.y,r:.62}),X(`rect`,{class:`hole-lit`,x:t.x-Sl/2,y:t.y-Sl/2,width:Sl,height:Sl,rx:.15})]},e):null}),l&&Cl.map((t,i)=>{let{x:a,y:o}=El(i),s=`${e.id}/post:${t}`;return X(`g`,{class:`post`,onPointerEnter:()=>r(s),onPointerLeave:()=>r(null),children:[X(`circle`,{class:`post-ring`,cx:a,cy:o,r:2,fill:`url(#b-post)`}),X(`circle`,{class:`post-cap`,cx:a,cy:o,r:1.35,fill:wl[t]}),n===s&&X(`circle`,{class:`post-lit`,cx:a,cy:o,r:2.4}),X(`text`,{class:`plate-label post-name`,x:a+3.4,y:o,"dominant-baseline":`central`,transform:e.rotation===0?void 0:`rotate(${Go(e.rotation)} ${a+3.4} ${o})`,children:t===`-`?`−`:t})]},t)})]})}var jl={black:`#2a2d33`,red:`#d1392e`,blue:`#2f64c8`,green:`#2f9e53`,yellow:`#e8c02a`,orange:`#ee8a1c`,white:`#eceff2`,brown:`#7a4a2a`},Ml=.34,Nl=.16,Pl=2.4;function Fl(e){let t=new Map;for(let n of e.boards){for(let e of Si(n.id,n.geometry))t.set(e.id,Vo(n,e));n.geometry.preset===`pbb509`&&Cl.forEach((e,r)=>t.set(`${n.id}/post:${e}`,Vo(n,El(r))))}return t}function Il(e,t,n){let r=n.indexOf(`#`);if(r<1)return t.get(n);let i=e.parts.find(e=>e.id===n.slice(0,r))?.pins[n.slice(r+1)];return i===void 0?void 0:t.get(i)}function Ll(e,t){let n=Math.min(Pl,Math.hypot(t.x-e.x,t.y-e.y)*Nl);return{x:(e.x+t.x)/2,y:(e.y+t.y)/2+n}}function Rl(e,t){let n=Ll(e,t);return`M ${e.x} ${e.y} Q ${n.x} ${n.y} ${t.x} ${t.y}`}var zl=.35;function Bl(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y)||1;return{x1:e.x,y1:e.y,x2:e.x+(t.x-e.x)/n*zl,y2:e.y+(t.y-e.y)/n*zl}}function Vl(e,t){let n=Ll(e,t);if(Math.hypot(t.x-e.x,t.y-e.y)<3*.35)return{insulation:Rl(e,t),ends:[]};let r=zl/(2*Math.hypot(n.x-e.x,n.y-e.y)),i=1-zl/(2*Math.hypot(t.x-n.x,t.y-n.y)),a=(r,i)=>{let a=(1-r)*(1-i),o=(1-r)*i+r*(1-i),s=r*i;return{x:a*e.x+o*n.x+s*t.x,y:a*e.y+o*n.y+s*t.y}},o=a(r,r),s=a(r,i),c=a(i,i);return{insulation:`M ${o.x} ${o.y} Q ${s.x} ${s.y} ${c.x} ${c.y}`,ends:[Bl(e,n),Bl(t,n)]}}var Hl=3;function Ul(e,t){let n=Math.min(Hl+Math.abs(t.x-e.x)*.15,Math.max(Hl,(e.y-t.y)*.6));return`M ${e.x} ${e.y} C ${e.x} ${e.y-n}, ${t.x} ${t.y+Math.max(1,(e.y-t.y)*.25)}, ${t.x} ${t.y}`}function Wl({bench:e,points:t,jacks:n,selected:r,interactive:i,onSelect:a,hot:o=null,lit:s=null}){return X(`g`,{class:`wires`,children:e.wires.map(c=>{let l=Il(e,t,c.a),u=Il(e,t,c.b);if(!l||!u)return null;let d=jl[c.color]??c.color,f=n.has(c.a),p=n.has(c.b),m=!f&&!p?Vl(l,u):void 0,h=m?m.insulation:f?Ul(l,u):Ul(u,l),g=f?p?null:u:l,_=m?m.ends:g?[Bl(g,{x:g.x,y:g.y+1})]:[],v=f?c.a.split(`/`)[0]:p?c.b.split(`/`)[0]:null;return X(`g`,{class:`wire${v?` cable`:``}${v&&v===o?` hot`:``}${r===c.id?` selected`:``}${s&&!s.has(c.id)?` dim`:``}`,"data-inst":v??void 0,children:[r===c.id&&X(`path`,{d:h,class:`wire-halo`}),X(`path`,{d:h,class:`wire-shadow`}),X(`path`,{d:h,class:`wire-body`,stroke:d}),X(`path`,{d:h,class:`wire-gloss`}),_.map((e,t)=>X(`line`,{class:`wire-metal`,x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2},t)),i&&X(`path`,{d:h,class:`wire-hit`,onPointerDown:e=>{e.stopPropagation(),a(c.id)}})]},c.id)})})}function Gl({draft:e}){if(!e)return null;let t=jl[e.color]??e.color;return X(`g`,{class:`wire draft`,children:[X(`path`,{d:Rl(e.from,e.to),class:`wire-body`,stroke:t}),X(`circle`,{class:`wire-end`,cx:e.from.x,cy:e.from.y,r:Ml,fill:t})]})}var Kl={red:{cable:`#c8352a`,dark:`#8f1f17`},black:{cable:`#25282d`,dark:`#0e0f12`}},ql={x:1.25,y:3.1};function Jl(e,t,n){return n?{x:0,y:(t.y-e.y)*.9}:ql}function Yl({meters:e,points:t,rests:n,hot:r,tipOf:i,dragging:a,onGrab:o,layer:s}){return X(`g`,{class:`leads leads-${s}`,children:e.flatMap(e=>[`red`,`black`].map(c=>{let l=t.get(`${e.id}/${c===`red`?e.redJack:`COM`}`),u=n.get(`${e.id}/${c}`),d=e.leads[c],f=d===null?void 0:i(d),p=a&&a.dmm===e.id&&a.lead===c?a.at:void 0,m=p??f??u;if(!l||!m)return null;let h=Kl[c],g=!p&&f===void 0,_=Jl(m,l,g),v=`lead lead-${c}${p?` dragging`:``}${g?` parked`:``}${e.id===r?` hot`:``}`,y={x:m.x+_.x,y:m.y+_.y};return s===`cables`?g?null:X(`g`,{class:`${v} cable`,"data-inst":e.id,children:X(`path`,{d:Ul(l,y),class:`lead-cable`,stroke:h.cable})},`${e.id}${c}`):X(`g`,{class:v,children:X(`g`,{class:`lead-tip`,onPointerDown:t=>o(e.id,c,t),children:[X(`title`,{children:`${e.id} ${c} lead: drag onto a hole or post`}),X(`line`,{class:`lead-handle-edge`,x1:m.x+_.x*.28,y1:m.y+_.y*.28,x2:y.x,y2:y.y,stroke:h.dark}),X(`line`,{class:`lead-handle`,x1:m.x+_.x*.28,y1:m.y+_.y*.28,x2:y.x,y2:y.y,stroke:h.cable}),X(`line`,{class:`lead-metal`,x1:m.x,y1:m.y,x2:m.x+_.x*.3,y2:m.y+_.y*.3}),X(`circle`,{cx:m.x,cy:m.y,r:.5,fill:`transparent`})]})},`${e.id}${c}`)}))})}var Xl=e=>Math.min(1,Math.max(0,e));function Zl(){return X(x,{children:[X(`linearGradient`,{id:`pn-body`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#3a3f48`}),X(`stop`,{offset:`1`,"stop-color":`#2a2e35`})]}),X(`linearGradient`,{id:`pn-lcd`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#cfd9bd`}),X(`stop`,{offset:`1`,"stop-color":`#b9c5a6`})]}),X(`radialGradient`,{id:`pn-knob`,cx:`0.38`,cy:`0.32`,r:`0.85`,children:[X(`stop`,{offset:`0`,"stop-color":`#5a606b`}),X(`stop`,{offset:`0.55`,"stop-color":`#2d3138`}),X(`stop`,{offset:`1`,"stop-color":`#1b1e23`})]}),X(`radialGradient`,{id:`pn-lamp-on`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff2c8`}),X(`stop`,{offset:`0.5`,"stop-color":`#ffb21f`}),X(`stop`,{offset:`1`,"stop-color":`#d9570a`})]}),X(`radialGradient`,{id:`pn-lamp-red`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[X(`stop`,{offset:`0`,"stop-color":`#ffd9d2`}),X(`stop`,{offset:`0.5`,"stop-color":`#ff4a37`}),X(`stop`,{offset:`1`,"stop-color":`#b3180a`})]}),X(`radialGradient`,{id:`pn-lamp-green`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[X(`stop`,{offset:`0`,"stop-color":`#e6ffd8`}),X(`stop`,{offset:`0.5`,"stop-color":`#4ed66a`}),X(`stop`,{offset:`1`,"stop-color":`#1c8a3b`})]}),X(`radialGradient`,{id:`pn-lamp-off`,cx:`0.4`,cy:`0.35`,r:`0.8`,children:[X(`stop`,{offset:`0`,"stop-color":`#5b6068`}),X(`stop`,{offset:`1`,"stop-color":`#2a2d33`})]})]})}function Ql({x:e,y:t,children:n,anchor:r=`middle`,cls:i=``}){return X(`text`,{class:`pn-label ${i}`,x:e,y:t,"text-anchor":r,"dominant-baseline":`central`,children:n})}var $l=200,eu=.1,tu=4e-4,nu=40;function ru(e,t){let n=e+t;return Math.abs(n)<nu?{detents:0,acc:n}:{detents:n<0?1:-1,acc:0}}function iu({cx:e,cy:t,r:n,norm:r,onNorm:i,typed:a,tip:o,title:s,steps:c}){let l=F(null),u=F(0),[d,f]=N(!1),[p,m]=N(!1),h=-135+270*Xl(r),g=e=>[Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)],_=Array.from({length:11},(e,t)=>g(-135+270*t/10)),v=e=>{e.button===0&&(e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),l.current={y:e.clientY,n:r},f(!0))},y=e=>{let t=l.current;t&&(e.stopPropagation(),i(Xl(t.n+(t.y-e.clientY)/$l*(e.shiftKey?eu:1))))},b=e=>{e.stopPropagation(),l.current=null,f(!1)};return X(`g`,{class:`pn-knob`,children:[_.map(([r,i],a)=>X(`line`,{class:`pn-tick`,x1:e+r*(n+.55),y1:t+i*(n+.55),x2:e+r*(n+1.05),y2:t+i*(n+1.05)},a)),X(`g`,{class:`pn-ctl`,onPointerDown:v,onPointerMove:y,onPointerUp:b,onPointerCancel:b,onWheel:e=>{if(e.preventDefault(),e.stopPropagation(),c&&c>1){let t=ru(u.current,e.deltaY);u.current=t.acc,t.detents!==0&&i(Xl(r+t.detents/(c-1)))}else i(Xl(r-e.deltaY*tu*(e.shiftKey?eu:1)))},onDblClick:e=>{e.stopPropagation(),a&&m(!0)},onPointerEnter:()=>f(!0),onPointerLeave:()=>{l.current||f(!1)},children:[X(`title`,{children:s}),X(`circle`,{cx:e,cy:t,r:n+.25,class:`pn-knob-ring`}),X(`circle`,{cx:e,cy:t,r:n,fill:`url(#pn-knob)`,class:`pn-knob-body`}),X(`circle`,{cx:e,cy:t,r:n*.72,class:`pn-knob-cap`}),X(`line`,{class:`pn-knob-ptr`,x1:e+g(h)[0]*n*.28,y1:t+g(h)[1]*n*.28,x2:e+g(h)[0]*n*.9,y2:t+g(h)[1]*n*.9})]}),d&&o&&!p&&X(`g`,{class:`pn-tip`,"pointer-events":`none`,children:[X(`rect`,{x:e-3.2,y:t-n-3.4,width:6.4,height:1.9,rx:.5}),X(`text`,{x:e,y:t-n-2.4,"text-anchor":`middle`,"dominant-baseline":`central`,children:o})]}),p&&a&&X(au,{cx:e,cy:t-n-2.4,text:a.text,onDone:e=>{m(!1),e!==null&&a.commit(e)}})]})}function au({cx:e,cy:t,text:n,onDone:r}){let i=F(null),[a,o]=N(n),s=F(!1);P(()=>{i.current?.focus(),i.current?.select()},[]);let c=e=>{s.current||(s.current=!0,r(e))};return X(`foreignObject`,{x:e-3.6,y:t-1.2,width:7.2,height:2.4,children:X(`input`,{ref:i,class:`pn-type`,value:a,"aria-label":`Type a value`,spellcheck:!1,onInput:e=>o(e.target.value),onPointerDown:e=>e.stopPropagation(),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`?c(e.target.value):e.key===`Escape`&&c(null)},onBlur:e=>c(e.target.value)})})}function ou({cx:e,cy:t,on:n,onToggle:r,title:i}){return X(`g`,{class:`pn-ctl pn-switch`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),r()},children:[X(`title`,{children:i}),X(`rect`,{x:e-1.1,y:t-1.9,width:2.2,height:3.8,rx:.7,class:`pn-switch-well`}),X(`rect`,{x:e-.65,y:n?t-1.6:t-.15,width:1.3,height:1.75,rx:.45,class:`pn-switch-lever${n?` on`:``}`}),X(`rect`,{x:e-2,y:t-2.6,width:4,height:5.2,fill:`transparent`})]})}function su({cx:e,cy:t,r:n=.7,lit:r,tone:i=`amber`}){let a=r?i===`red`?`url(#pn-lamp-red)`:i===`green`?`url(#pn-lamp-green)`:`url(#pn-lamp-on)`:`url(#pn-lamp-off)`;return X(`g`,{class:`pn-lamp${r?` lit`:``}`,children:[r&&X(`circle`,{cx:e,cy:t,r:n*2.1,class:`pn-lamp-halo ${i}`}),X(`circle`,{cx:e,cy:t,r:n+.2,class:`pn-lamp-rim`}),X(`circle`,{cx:e,cy:t,r:n,fill:a})]})}function Z({x:e,y:t,w:n,h:r,label:i,active:a=!1,disabled:o=!1,onPress:s,title:c}){return X(`g`,{class:`pn-ctl pn-button${a?` active`:``}${o?` disabled`:``}`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),o||s()},children:[X(`title`,{children:c??i}),X(`rect`,{x:e,y:t,width:n,height:r,rx:.5}),X(`text`,{x:e+n/2,y:t+r/2+.05,"text-anchor":`middle`,"dominant-baseline":`central`,children:i})]})}var cu=[[`G`,1e9],[`M`,1e6],[`k`,1e3],[``,1],[`m`,.001],[`µ`,1e-6],[`n`,1e-9],[`p`,1e-12]];function lu(e,t){if(e===0)return`0 ${t}`.trim();let n=Math.abs(e),[r,i]=cu.find(([,e])=>n>=e*.9995)??cu[cu.length-1];return`${Number((e/i).toPrecision(4))} ${r}${t}`.trim()}function uu(e){let t=/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*([GMkKmuµnp]?)\s*(?:Ω|ohms?|[FHVAWs])?\s*$/i.exec(e.replace(/μ/g,`µ`));if(!t)return null;let n=t[2]===`K`?`k`:t[2]===`u`?`µ`:t[2],r=cu.find(([e])=>e===n)?.[1],i=Number(t[1])*(r??1);return Number.isFinite(i)?i:null}var du=[1,1.2,1.5,1.8,2.2,2.7,3.3,3.9,4.7,5.6,6.8,8.2],fu=[1,1.1,1.2,1.3,1.5,1.6,1.8,2,2.2,2.4,2.7,3,3.3,3.6,3.9,4.3,4.7,5.1,5.6,6.2,6.8,7.5,8.2,9.1],pu={E12:du,E24:fu};function mu(e){let t=pu[e]??fu,n=[];for(let e=0;e<=6;e++)for(let r of t)n.push(Number((r*10**e).toPrecision(6)));return n.push(1e7),n}var hu=[1e-5,.001,.047],gu=[200,500],_u={power:[`Power`,`W`],current:[`Current`,`A`],voltage:[`Voltage`,`V`],reverseVoltage:[`Reverse voltage`,`V`]};function vu({value:e,unit:t,onCommit:n,label:r}){let[i,a]=N(lu(e,t)),[o,s]=N(!1);return P(()=>{a(lu(e,t)),s(!1)},[e,t]),X(`input`,{class:`field${o?` bad`:``}`,"aria-label":r,value:i,spellcheck:!1,onInput:e=>a(e.target.value),onBlur:()=>{let r=uu(i);r===null?s(!0):(s(!1),r===e?a(lu(e,t)):n(r))},onKeyDown:n=>{n.key===`Enter`&&n.target.blur(),n.key===`Escape`&&(a(lu(e,t)),s(!1))}})}function yu({label:e,children:t}){return X(`div`,{class:`row`,children:[X(`span`,{class:`row-label`,children:e}),X(`span`,{class:`row-value`,children:t})]})}function bu({p:e}){let[t,n]=N(`E24`),r=mu(t),i=e.params.R,a=r.findIndex(e=>Math.abs(e/i-1)<1e-6);return X(`span`,{class:`picker`,children:[X(`select`,{"aria-label":`E-series`,value:t,onChange:e=>n(e.target.value),children:Object.keys(pu).map(e=>X(`option`,{value:e,children:e},e))}),X(`select`,{"aria-label":`Standard value`,value:a>=0?String(a):`custom`,onChange:t=>{let n=Number(t.target.value);Number.isFinite(n)&&Y({op:`setParam`,id:e.id,name:`R`,value:r[n]})},children:[a<0&&X(`option`,{value:`custom`,children:[lu(i,`Ω`),` (not in series)`]}),r.map((e,t)=>X(`option`,{value:String(t),children:lu(e,`Ω`)},t))]})]})}function xu({p:e}){let t=e.params.L;return X(`span`,{class:`chips`,children:hu.map(n=>{let r=Math.abs(n/t-1)<1e-6;return X(`button`,{class:`chip${r?` on`:``}`,"aria-pressed":r,onClick:()=>{r||Y({op:`setParam`,id:e.id,name:`L`,value:n})},children:lu(n,`H`)},n)})})}function Su({p:e}){let t=e.params.Ron??200;return X(`span`,{class:`chips`,children:gu.map(n=>{let r=Math.abs(n/t-1)<1e-6;return X(`button`,{class:`chip${r?` on`:``}`,"aria-pressed":r,onClick:()=>{r||Y({op:`setParam`,id:e.id,name:`Ron`,value:n})},children:lu(n,`Ω`)},n)})})}function Cu({p:e}){let t=B[e.partId],n=t.params.find(e=>e.name===`tol`);return X(x,{children:t.params.filter(e=>e.name!==`tol`).map(t=>X(`div`,{class:`param`,children:[X(yu,{label:`${t.name===`R`?`Resistance`:t.name} (nominal)`,children:X(vu,{label:`${t.name} nominal`,value:e.params[t.name]??t.nominal,unit:t.unit,onCommit:n=>Y({op:`setParam`,id:e.id,name:t.name,value:n})})}),t.name===`R`&&X(yu,{label:`Standard value`,children:X(bu,{p:e})}),t.name===`L`&&X(yu,{label:`Quick values`,children:X(xu,{p:e})}),t.name===`Ron`&&X(yu,{label:`Quick values`,children:X(Su,{p:e})}),t.tol!==void 0&&X(yu,{label:`Tolerance`,children:n?X(`select`,{"aria-label":`Tolerance`,value:String(e.params.tol??n.nominal),onChange:t=>Y({op:`setParam`,id:e.id,name:`tol`,value:Number(t.target.value)}),children:[X(`option`,{value:`0.05`,children:`±5 %`}),X(`option`,{value:`0.01`,children:`±1 %`})]}):`±${Number((t.tol*100).toPrecision(3))} %`}),t.tol!==void 0&&X(x,{children:[X(yu,{label:`Actual (measured)`,children:X(vu,{label:`${t.name} actual`,value:e.actual[t.name]??e.params[t.name]??t.nominal,unit:t.unit,onCommit:n=>Y({op:`setActual`,id:e.id,name:t.name,value:n})})}),X(`p`,{class:`hint`,children:`${(((e.actual[t.name]??t.nominal)/(e.params[t.name]??t.nominal)-1)*100).toFixed(2)} % from nominal. Type a measured value to set it as this part's actual value.`})]})]},t.name))})}var wu={lux:{label:`Light`,unit:`lx`},temp_c:{label:`Temperature`,unit:`°C`}};function Tu(e,t){let n=e.min,r=e.max;return e.scale===`log`?Math.log(t/n)/Math.log(r/n):(t-n)/(r-n)}function Eu(e,t){let n=e.min,r=e.max,i=e.scale===`log`?n*(r/n)**t:n+t*(r-n);return e.scale===`log`?Number(i.toPrecision(3)):Math.round(i*10)/10}var Du=(e,t)=>`${e.scale===`log`?Number(t.toPrecision(3)):Number(t.toFixed(1))} ${wu[e.name]?.unit??``}`.trim();function Ou(e){return uu(e.replace(/\s*(lx|lux|°\s*C|C)\s*$/i,``))}function ku({p:e,c:t}){let n=e.params[t.name]??t.initial,r=n=>Gc(e.id,t.name,n),[i,a]=N(Du(t,n)),[o,s]=N(!1);P(()=>{a(Du(t,n)),s(!1)},[n]);let c=e=>{let t=Ou(e);t===null?s(!0):(s(!1),r(t))},l=wu[t.name]?.label??t.name;return X(`div`,{class:`condition`,children:[X(`svg`,{class:`cond-knob`,viewBox:`0 0 12 8.6`,width:84,height:60,children:X(iu,{cx:6,cy:5.2,r:2.2,norm:Tu(t,n),onNorm:e=>r(Eu(t,e)),tip:Du(t,n),typed:{text:Du(t,n),commit:c},title:`${l} (drag, scroll or double-click to type)`})}),X(`div`,{class:`cond-text`,children:[X(`span`,{class:`row-label`,children:l}),X(`input`,{class:`field${o?` bad`:``}`,"aria-label":l,value:i,spellcheck:!1,onInput:e=>a(e.target.value),onBlur:e=>c(e.target.value),onKeyDown:e=>{e.key===`Enter`&&e.target.blur(),e.key===`Escape`&&(a(Du(t,n)),s(!1))}}),X(`span`,{class:`hint`,children:[Du(t,t.min),` to `,Du(t,t.max),t.scale===`log`?`, in decades`:``]})]})]})}var Au={y:3.8,r:3,x:[20.5,28.5]},ju=(e,t)=>e[0]+(e[1]-e[0])*Xl(t),Mu=(e,t)=>Xl((t-e[0])/(e[1]-e[0])),Nu=e=>`${e<0?`−`:`+`}${Math.abs(e).toFixed(2)} V`;function Pu({inst:e,placement:t,live:n,onEdit:r}){let i=[{key:`vPos`,range:aa,label:`V+`,cc:`${e.id}/+`},{key:`vNeg`,range:oa,label:`V−`,cc:`${e.id}/-`}];return X(`g`,{class:`panel pbb`,"data-board":t.id,transform:`translate(${t.x} ${t.y})${t.rotation===90?` rotate(90)`:``}`,children:[i.map((t,i)=>{let a=Au.x[i],o=ju(t.range,e[t.key]);return X(`g`,{children:[X(iu,{cx:a,cy:Au.y,r:Au.r,norm:e[t.key],tip:Nu(o),title:`${t.label} output adjust (drag, scroll or double-click to type volts)`,onNorm:n=>r(e.id,e=>{e[t.key]=Number(n.toFixed(4))}),typed:{text:o.toFixed(2),commit:n=>{let i=uu(n);i!==null&&r(e.id,e=>{e[t.key]=Number(Mu(t.range,i).toFixed(4))})}}}),X(Ql,{x:a,y:8.4,cls:`pn-plate`,children:t.label}),X(su,{cx:a-1.3,cy:10.4,r:.45,lit:e.on&&(n?.cc[t.cc]??!1),tone:`red`}),X(Ql,{x:a+.2,y:10.4,anchor:`start`,cls:`pn-small`,children:`CC`})]},t.key)}),X(Ql,{x:20.2,y:13.4,anchor:`start`,cls:`pn-plate`,children:`POWER`}),X(ou,{cx:27.2,cy:13.4,on:e.on,onToggle:()=>r(e.id,e=>{e.on=!e.on}),title:`Power`}),X(su,{cx:30.4,cy:13.4,r:.55,lit:e.on,tone:`green`}),X(`text`,{class:`plate-note`,x:24.5,y:15.3,"text-anchor":`middle`,"dominant-baseline":`central`,children:`limits unverified`})]})}var Fu=4,Iu=[.002,.005,.01,.02,.05,.1,.2,.5,1,2,5,10],Lu=[1e-7,2e-7,5e-7,1e-6,2e-6,5e-6,1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1],Ru=(e,t,n)=>Math.min(n,Math.max(t,e));function zu(e,t,n){let r={ch:[null,null],xy:null,age:null},i=e.window(e.seconds);if(!(i.step>0))return r;let a=Math.max(1,Math.round(10*t.sdiv/i.step)),o=[0,1].map(e=>t.ch[e].on?i.ch[e]??null:null),s=(e,r)=>{let i=t.ch[e];return(n?r:lo(r,i.vdiv))/i.vdiv+i.pos};if(t.mode===`XY`){let[e,t]=o;if(!e||!t)return r;let n=Math.min(a,e.length),i=e.length-n,c=new Float32Array(2*n),l=new Float32Array(n);for(let r=0;r<n;r++)c[2*r]=Ru(5+s(0,e[i+r]),0,10),c[2*r+1]=Ru(s(1,t[i+r]),-4,Fu),l[r]=n>1?(n-1-r)/(n-1):0;return{ch:[null,null],xy:c,age:l}}let c=o.find(e=>e!==null)?.length??0,l=o[t.trigger.source],u=l&&c>=a?uo(l,t.trigger.level,t.trigger.slope,0,c-a+1):-1;if(u<0&&!t.trigger.auto)return r;let d=u>=0?u:Math.max(0,c-a),f=Math.min(a,c-d);return{ch:o.map((e,n)=>{if(!e)return null;let r=new Float32Array(2*f);for(let a=0;a<f;a++)r[2*a]=a*i.step/t.sdiv,r[2*a+1]=Ru(s(n,e[d+a]),-4,Fu);return r}),xy:null,age:null}}var Bu=e=>String(Number(e.toPrecision(3))),Vu=e=>Math.abs(e)<1?`${Bu(e*1e3)}mV`:`${Bu(e)}V`,Hu=e=>e<1e-6*(1-1e-9)?`${Bu(e*1e9)}ns`:e<.001?`${Bu(e*1e6)}µs`:e<1?`${Bu(e*1e3)}ms`:`${Bu(e)}s`,Uu=[`#e8c800`,`#36c6f0`],Wu=[`#9b8416`,`#1d6f8f`],Gu=48,Ku=(e,t,n)=>Math.min(n,Math.max(t,e));function qu(e,t,n){let r=e.getContext(`2d`);if(!r)return;let i=10*Gu,a=8*Gu;r.fillStyle=`#000`,r.fillRect(0,0,i,a),r.fillStyle=`rgba(170, 170, 170, 0.55)`;let o=Gu/5;for(let e=0;e<=10;e++)for(let t=0;t<=40;t++)r.fillRect(Math.min(i-2,e*Gu)-1,t*o-1,2,2);for(let e=0;e<=8;e++)for(let t=0;t<=50;t++)r.fillRect(t*o-1,Math.min(a-2,e*Gu)-1,2,2);r.strokeStyle=`rgba(170, 170, 170, 0.55)`,r.lineWidth=1,r.beginPath();for(let e=0;e<=50;e++)r.moveTo(e*Gu/5,a/2-4),r.lineTo(e*Gu/5,a/2+4);for(let e=0;e<=40;e++)r.moveTo(i/2-4,e*Gu/5),r.lineTo(i/2+4,e*Gu/5);r.stroke();let s=e=>e*Gu,c=e=>(4-e)*Gu;if(r.lineJoin=`round`,n.mode===`YT`){let e=n.ch[n.trigger.source];if(e.on){let t=c(Ku(n.trigger.level/e.vdiv+e.pos,-4,4));r.fillStyle=Uu[n.trigger.source],r.beginPath(),r.moveTo(i,t-6),r.lineTo(i-9,t),r.lineTo(i,t+6),r.fill()}for(let[e,n]of(t?.ch??[]).entries())if(!(!n||n.length<4)){r.strokeStyle=Uu[e],r.lineWidth=2,r.shadowColor=Uu[e],r.shadowBlur=5,r.beginPath(),r.moveTo(s(n[0]),c(n[1]));for(let e=2;e<n.length;e+=2)r.lineTo(s(n[e]),c(n[e+1]));r.stroke(),r.shadowBlur=0}return}let l=t?.xy,u=t?.age;if(!(!l||!u||l.length<4)){r.strokeStyle=Uu[0],r.lineWidth=1.6;for(let e=5;e>=0;e--){r.globalAlpha=1-.85*e/5,r.beginPath();for(let t=1;t<u.length;t++)Math.min(5,Math.floor(u[t]*6))===e&&(r.moveTo(s(l[2*t-2]),c(l[2*t-1])),r.lineTo(s(l[2*t]),c(l[2*t+1])));r.stroke()}r.globalAlpha=1}}function Ju({scopes:e,inputs:t,rest:n,hot:r,tipOf:i,dragging:a,onGrab:o,layer:s}){return X(`g`,{class:`leads probes-${s}`,children:e.flatMap(e=>{let c=t.get(e.id);return c?[0,1].map(t=>{let l=e.ch[t],u=n=>{let r=a&&a.id===e.id&&a.ch===t&&a.end===n?a.at:void 0,o=l[n];return r??(o===null?void 0:i(o))},d=u(`tip`),f=d??n(c[t],`tip`),p=u(`clip`)??n(c[t],`clip`),m=d===void 0,h=Jl(f,c[t],m),g={x:f.x+h.x,y:f.y+h.y},_=`lead probe${a&&a.id===e.id&&a.ch===t?` dragging`:``}${m?` parked`:``}${e.id===r?` hot`:``}`;if(s===`cables`){let n=Math.max(g.y,p.y)+1.5,r=`M ${g.x} ${g.y} Q ${(g.x+p.x)/2} ${n}, ${p.x} ${p.y+.6}`;return X(`g`,{class:`${_} cable`,"data-inst":e.id,children:[!m&&X(`path`,{d:Ul(c[t],g),class:`lead-cable`,stroke:`#2c3036`}),(!m||l.clip!==null)&&X(`path`,{d:r,class:`probe-ground`})]},`${e.id}${t}`)}return X(`g`,{class:_,children:[X(`g`,{class:`lead-tip`,onPointerDown:n=>o(e.id,t,`clip`,n),children:[X(`title`,{children:`${e.id} CH${t+1} ground clip: drag onto a hole or post`}),X(`path`,{class:`probe-clip`,d:`M ${p.x-.35} ${p.y+1.5} L ${p.x-.3} ${p.y} L ${p.x+.3} ${p.y} L ${p.x+.35} ${p.y+1.5} Z`}),X(`circle`,{cx:p.x,cy:p.y,r:.5,fill:`transparent`})]}),X(`g`,{class:`lead-tip`,onPointerDown:n=>o(e.id,t,`tip`,n),children:[X(`title`,{children:`${e.id} CH${t+1} probe tip: drag onto a hole or post`}),X(`line`,{class:`lead-handle-edge`,x1:f.x+h.x*.28,y1:f.y+h.y*.28,x2:g.x,y2:g.y,stroke:Wu[t]}),X(`line`,{class:`lead-handle`,x1:f.x+h.x*.28,y1:f.y+h.y*.28,x2:g.x,y2:g.y,stroke:`#33373e`}),X(`line`,{class:`probe-band`,x1:f.x+h.x*.62,y1:f.y+h.y*.62,x2:f.x+h.x*.74,y2:f.y+h.y*.74,stroke:Uu[t]}),X(`line`,{class:`lead-metal`,x1:f.x,y1:f.y,x2:f.x+h.x*.3,y2:f.y+h.y*.3}),X(`circle`,{cx:f.x,cy:f.y,r:.5,fill:`transparent`})]})]},`${e.id}${t}`)}):[]})})}var Yu=(e,t,n)=>`M${t},${e} L${t+.8},${e-.8} L${n-.8},${e-.8} L${n},${e} L${n-.8},${e+.8} L${t+.8},${e+.8} Z`,Xu=(e,t,n)=>`M${e},${t} L${e+.8},${t+.8} L${e+.8},${n-.8} L${e},${n} L${e-.8},${n-.8} L${e-.8},${t+.8} Z`,Zu={a:Yu(.9,1.1,4.9),g:Yu(5,1.1,4.9),d:Yu(9.1,1.1,4.9),f:Xu(.9,1.1,4.9),b:Xu(5.1,1.1,4.9),e:Xu(.9,5.1,8.9),c:Xu(5.1,5.1,8.9)},Qu=Object.keys(Zu),$u={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`,"-":`g`,O:`abcdef`,L:`def`,E:`adefg`,r:`eg`,F:`aefg`," ":``},ed=10,td=.72;function nd(e){let t=[];for(let n of e)n===`.`?t.length===0||t[t.length-1].dp?t.push({ch:` `,dp:!0}):t[t.length-1].dp=!0:t.push({ch:n,dp:!1});return t}function rd(e,t){let n=nd(e);return n.length<=t?n:n.slice(0,t)}function id({x:e,y:t,h:n,count:r,text:i,on:a,off:o,ghost:s=.12,glow:c=!1,places:l}){let u=n/ed,d=n*td,f=rd(i,r),p=r-f.length;return X(`g`,{class:c?`seg-glow`:void 0,transform:`translate(${e} ${t}) skewX(-5) scale(${u})`,children:Array.from({length:r},(e,t)=>{let n=t>=p?f[t-p]:void 0,r=new Set($u[n?.ch??` `]??``),i=l?.[t]??`abcdefgp`;return X(`g`,{transform:`translate(${t*d/u} 0)`,children:[Qu.filter(e=>i.includes(e)).map(e=>X(`path`,{d:Zu[e],fill:o,opacity:s},`o${e}`)),i.includes(`p`)&&X(`circle`,{cx:6.4,cy:9.1,r:.55,fill:o,opacity:s}),Qu.filter(e=>r.has(e)).map(e=>X(`path`,{d:Zu[e],fill:a},e)),n?.dp&&X(`circle`,{cx:6.4,cy:9.1,r:.6,fill:a})]},t)})})}var ad=10,od=12,sd=`#c3231b`,cd=`#1c1c1c`,ld=`#24873a`;function ud(e,t){let n=t.flatMap(e=>e.sockets),r=Object.fromEntries(n.filter(e=>e.jack&&!e.off).map(e=>[e.jack,{x:e.x,y:13}])),i=n.filter(e=>e.input!==void 0).sort((e,t)=>e.input-t.input).map(e=>({x:e.x,y:13}));return i.length?{w:e,strip:t,jacks:r,inputs:i}:{w:e,strip:t,jacks:r}}var dd={supply:ud(300,[{label:`CH1 + −`,sockets:[{x:26,kind:`post`,color:sd,jack:`A+`},{x:50,kind:`post`,color:cd,jack:`A-`}]},{label:`GND`,sockets:[{x:104,kind:`post`,color:ld,jack:`GND`}]},{label:`5V 3A + −`,sockets:[{x:150,kind:`post`,color:sd,jack:`5V+`},{x:174,kind:`post`,color:cd,jack:`5V-`}]},{label:`CH2 + −`,sockets:[{x:250,kind:`post`,color:sd,jack:`B+`},{x:274,kind:`post`,color:cd,jack:`B-`}]}]),dmm:ud(190,[{label:`V·Ω`,sockets:[{x:30,kind:`banana`,color:sd,jack:`VOhm`}]},{label:`COM`,sockets:[{x:72,kind:`banana`,color:cd,jack:`COM`}]},{label:`mA`,sockets:[{x:114,kind:`banana`,color:sd,jack:`mA`}]},{label:`20A`,sockets:[{x:158,kind:`banana`,color:sd,off:!0}]}]),fgen:ud(320,[{label:`OUTPUT 50Ω`,sockets:[{x:60,kind:`post`,color:sd,jack:`OUT`},{x:84,kind:`post`,color:cd,jack:`OUT_GND`}]},{label:`TTL/CMOS`,sockets:[{x:150,kind:`post`,color:sd,jack:`TTL`},{x:174,kind:`post`,color:cd,jack:`TTL_GND`}]}]),scope:ud(480,[{label:`CH1`,sockets:[{x:248,kind:`bnc`,color:`#e8c800`,input:0}]},{label:`CH2`,sockets:[{x:296,kind:`bnc`,color:`#36c6f0`,input:1}]},{label:`EXT TRIG`,sockets:[{x:400,kind:`bnc`,color:`#c8c8c8`,off:!0}]}])},fd=[`supply`,`dmm`,`fgen`,`scope`],pd=e=>{let t=fd.indexOf(e);return t<0?fd.length:t};function md(e,t){let n=e.instruments.map((e,t)=>({inst:e,i:t})).filter(({inst:e})=>dd[e.kind]).sort((e,t)=>pd(e.inst.kind)-pd(t.inst.kind)||e.i-t.i).map(({inst:e})=>e),r=n.reduce((e,t)=>e+dd[t.kind].w,0)+ad*Math.max(0,n.length-1),i=r>0?Math.min(1,(t.w-24)/r):1,a=new Map,o=od;for(let e of n){let n=dd[e.kind].w*i,r=184*i;a.set(e.id,{id:e.id,kind:e.kind,x:o,y:t.h-r,w:n,h:r,scale:i}),o+=n+ad*i}return a}var hd=(e,t)=>({x:e.x+t.x*e.scale,y:e.y+t.y*e.scale});function gd(e,t){let n=new Map;for(let r of e.instruments){let e=t.get(r.id),i=dd[r.kind];if(e&&i)for(let t of ji(r)){let r=i.jacks[t.slice(t.indexOf(`/`)+1)];r&&n.set(t,hd(e,r))}}return n}function _d(e){return(dd[e.kind]?.inputs??[]).map(t=>hd(e,t))}var vd={tip:0,clip:-10,lead:0};function yd(e,t){return{x:e.x+vd[t],y:e.y-13-8}}var bd=46,xd=30/4,Sd=13/4,Cd=10.4;function wd(){let e=(e,t,n=.35,r=.3)=>X(`radialGradient`,{id:e,cx:n,cy:r,r:`0.75`,children:t.map(([e,t])=>X(`stop`,{offset:e,"stop-color":t},e))}),t=(e,t)=>X(`linearGradient`,{id:e,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:t.map(([e,t,n])=>X(`stop`,{offset:e,"stop-color":t,"stop-opacity":n??1},e))});return X(x,{children:[t(`da-body`,[[0,`#e9ebe9`],[.55,`#d6d8d6`],[1,`#c6c8c6`]]),t(`da-strip`,[[0,`#34373a`],[1,`#1d1f21`]]),t(`da-btn`,[[0,`#f4f5f4`],[1,`#c9cbc9`]]),t(`da-btn-dark`,[[0,`#55585c`],[1,`#2c2e31`]]),t(`da-win-red`,[[0,`#140b0b`],[1,`#241414`]]),t(`da-win-green`,[[0,`#081109`],[1,`#122016`]]),X(`linearGradient`,{id:`da-glare`,x1:`0`,y1:`0`,x2:`0.6`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.14`}),X(`stop`,{offset:`0.4`,"stop-color":`#fff`,"stop-opacity":`0`})]}),e(`da-knob`,[[0,`#9a9ea2`],[.35,`#55595d`],[.7,`#2b2d30`],[1,`#1b1c1e`]]),e(`da-post-red`,[[0,`#ff7a6e`],[.55,`#c3231b`],[1,`#7d120d`]]),e(`da-post-black`,[[0,`#777`],[.55,`#1c1c1c`],[1,`#000`]]),e(`da-post-green`,[[0,`#7fdc8a`],[.55,`#24873a`],[1,`#11501f`]]),X(`radialGradient`,{id:`da-bnc`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[X(`stop`,{offset:`0.3`,"stop-color":`#111`}),X(`stop`,{offset:`0.31`,"stop-color":`#c7c9cb`}),X(`stop`,{offset:`0.6`,"stop-color":`#c7c9cb`}),X(`stop`,{offset:`0.61`,"stop-color":`#8a8c8e`}),X(`stop`,{offset:`1`,"stop-color":`#6d6f71`})]})]})}var Td={"#c3231b":`url(#da-post-red)`,"#1c1c1c":`url(#da-post-black)`,"#24873a":`url(#da-post-green)`};function Ed({face:e,brand:t,model:n,what:r,full:i=!1,plugs:a,onJack:o,children:s}){let c=dd[e.kind],l=(c?.w??0)/4,u=bd;return X(`g`,{class:`face face-${e.kind} da`,"data-face":e.id,transform:`translate(${e.x} ${e.y}) scale(${e.scale*4})`,children:[X(`rect`,{class:`da-body`,width:l,height:u-.5,rx:1.4,fill:`url(#da-body)`}),X(`path`,{d:`M0 ${xd} V1.4 A1.4 1.4 0 0 1 1.4 0 H${l-1.4} A1.4 1.4 0 0 1 ${l} 1.4 V${xd} Z`,fill:`url(#da-strip)`}),X(`line`,{class:`da-strip-edge`,x1:0,y1:xd,x2:l,y2:xd}),c?.strip.map(t=>{let n=t.sockets.reduce((e,t)=>e+t.x,0)/t.sockets.length/4;return X(`g`,{children:[t.sockets.map(t=>X(Dd,{s:t,id:e.id,plug:t.jack?a?.(t.jack):void 0,onJack:o},t.x)),X(`text`,{class:`da-strip-label`,x:n,y:xd-1,"text-anchor":`middle`,fill:t.sockets[0].kind===`bnc`&&!t.sockets[0].off?t.sockets[0].color:void 0,children:t.label})]},t.label)}),X(`text`,{class:`da-brand`,x:1.6,y:Cd,children:t}),X(`text`,{class:`da-model`,x:l-1.6,y:Cd,"text-anchor":`end`,children:n}),s,!i&&X(`g`,{class:`da-expand`,children:X(Z,{x:l-5.6,y:u-4.9,w:4.4,h:3.6,label:`⤢`,title:`Open the full ${r}`,onPress:()=>{Nc.value=e.id}})})]})}function Dd({s:e,id:t,plug:n,onJack:r}){let i=e.x/4,a=e.jack&&!e.off?`${t}/${e.jack}`:void 0,o=a&&r?()=>r(e.jack):void 0,s=e.off?`Not in the simulator yet`:a??`${t} input`;return X(`g`,{class:`da-socket da-${e.kind}${e.off?` off`:``}${o?` pn-ctl`:``}`,onPointerDown:o?e=>e.stopPropagation():void 0,onClick:o?e=>{e.stopPropagation(),o()}:void 0,children:[X(`title`,{children:s}),e.kind===`post`&&X(x,{children:[X(`circle`,{cx:i,cy:Sd+.25,r:2,fill:`#000`,opacity:.35}),X(`circle`,{cx:i,cy:Sd,r:1.9,fill:Td[e.color]??e.color}),X(`circle`,{cx:i,cy:Sd,r:.45,fill:`#0b0b0b`})]}),e.kind===`banana`&&X(x,{children:[X(`circle`,{cx:i,cy:Sd,r:1.45,fill:`#111`,stroke:e.color,"stroke-width":.7}),X(`circle`,{cx:i,cy:Sd,r:.55,fill:`#000`})]}),e.kind===`bnc`&&X(x,{children:[X(`circle`,{cx:i,cy:Sd,r:2.2,fill:`url(#da-bnc)`}),X(`circle`,{cx:i-2.25,cy:Sd,r:.35,fill:`#8a8c8e`}),X(`circle`,{cx:i+2.25,cy:Sd,r:.35,fill:`#8a8c8e`})]}),n&&X(`circle`,{class:`pn-plug`,cx:i,cy:Sd,r:.95,fill:n}),n&&X(`circle`,{class:`plug-shine`,cx:i-.3,cy:Sd-.3,r:.27}),X(`circle`,{cx:i,cy:Sd,r:2.4,fill:`transparent`})]})}function Od({x:e,y:t,w:n,h:r,tone:i,children:a}){return X(`g`,{children:[X(`rect`,{class:`da-win`,x:e,y:t,width:n,height:r,rx:.5,fill:`url(#da-win-${i})`}),a,X(`rect`,{x:e,y:t,width:n,height:r,rx:.5,fill:`url(#da-glare)`,"pointer-events":`none`})]})}var Q=({x:e,y:t,children:n,anchor:r=`middle`,cls:i=``})=>X(Ql,{x:e,y:t,anchor:r,cls:`da-print ${i}`,children:n}),kd=`Not in the simulator yet`,Ad=e=>e.replace(/^([A-Za-z]+)(\d+)$/,`$1 $2`),jd=`-OL-`,Md=[`g`,`bcp`,`abcdefgp`,`abcdefgp`,`abcdefgp`,`abcdefg`],Nd={m:.001,µ:1e-6,k:1e3,M:1e6},Pd=e=>e.length>1?Nd[e[0]]??1:1;function Fd(e,t){if(!t)return``;let n=eo[e],r=n.find(e=>e.full===t.range)??n[n.length-1],i=r.step??r.full/(r.counts+1),a=`  ${jd}`;if(t.overload)return a;if(t.value===null)return``;let o=Math.round(t.value/i);if(Math.abs(o)>r.counts)return a;let s=Math.max(0,Math.round(-Math.log10(i/Pd(t.unit)))),c=String(Math.abs(o)).padStart(5,`0`).split(``),l=c.length-1-s;for(let e=0;e<l&&c[e]===`0`;e++)c[e]=` `;c[0]===`0`&&(c[0]=` `);let u=s>0?`${c.slice(0,l+1).join(``)}.${c.slice(l+1).join(``)}`:c.join(``);return`${o<0?`-`:` `}${u}`}var Id=[{label:`DCV`,mode:`DCV`,title:`DC volts`},{label:`ACV`,mode:`ACV`,title:`AC volts, true RMS`},{label:`Ω`,mode:`OHM`,title:`Ohms`},{label:`▷|`,mode:`DIODE`,title:`Diode test`},{label:`DCA`,mode:`DCA`,title:`DC amps (red lead in mA)`},{label:`ACA`,mode:`ACA`,title:`AC amps, true RMS (red lead in mA)`}],Ld={DCV:`DCV`,ACV:`ACV`,DCA:`DCA`,ACA:`ACA`,OHM:`Ω`,DIODE:`▷|`},Rd=e=>String(Number(e.toPrecision(3)));function zd(e,t){return e===`OHM`?t>=1e6?`${Rd(t/1e6)}M`:t>=1e3?`${Rd(t/1e3)}k`:Rd(t):t>=1?Rd(t):t>=.001?`${Rd(t*1e3)}m`:`${Rd(t*1e6)}µ`}var Bd={x:2.5,y:12.2,w:42.5,h:10.2},Vd={x:2.5,w:42.5,gap:.5};function Hd({face:e,inst:t,reading:n,wiring:r,plugs:i,full:a,run:o}){let s=Fd(t.mode,n),c=Md.length,l=Math.min(Bd.h-1.8,(Bd.w-2.4)/(c*td)),u=e=>i.get(`${t.id}/${e}`)??(e===t.redJack?`#d0382c`:e===`COM`?`#1b1d21`:void 0),d=r?void 0:e=>{(e===`VOhm`||e===`mA`)&&t.redJack!==e&&o({op:`setRedJack`,id:t.id,jack:e})},f=(e,t)=>{let n=(Vd.w-(e.length-1)*Vd.gap)/e.length;return X(`g`,{children:e.map((e,r)=>t(e,Vd.x+r*(n+Vd.gap),n))})},p=eo[t.mode].map(e=>e.full);return X(Ed,{face:e,brand:`GW INSTEK`,model:`GDM-8145 · ${Ad(t.id)}`,what:`multimeter`,full:a,plugs:u,onJack:d,children:[X(Od,{x:Bd.x,y:Bd.y,w:Bd.w,h:Bd.h,tone:`red`,children:X(`g`,{"data-reading":s,children:X(id,{x:Bd.x+Bd.w-1.2-c*l*td,y:Bd.y+(Bd.h-l)/2,h:l,count:c,text:s,on:`#ff3b30`,off:`#ff3b30`,ghost:.1,glow:!0,places:Md})})}),X(su,{cx:3.4,cy:24.4,r:.5,lit:n!=null,tone:`red`}),X(Q,{x:4.4,y:24.4,anchor:`start`,children:Ld[t.mode]}),X(Q,{x:23.75,y:24.4,children:t.range===`auto`?`AUTO`:`MANUAL`}),X(Q,{x:45,y:24.4,anchor:`end`,children:n?.unit??``}),f(Id,(e,n,r)=>X(Z,{x:n,y:26.2,w:r,h:3,label:e.label,title:e.title,active:e.mode===t.mode,disabled:e.mode===null,onPress:()=>{e.mode&&e.mode!==t.mode&&o({op:`setMode`,id:t.id,mode:e.mode})}},e.label)),f([`auto`,...p],(e,n,r)=>X(Z,{x:n,y:30.2,w:r,h:3,label:e===`auto`?`AUTO`:zd(t.mode,e),title:e===`auto`?`Autorange`:`Range ${zd(t.mode,e)}`,active:t.range===e,onPress:()=>{t.range!==e&&o({op:`setRange`,id:t.id,range:e})}},String(e))),t.fuseBlown&&X(`g`,{children:[X(su,{cx:3.4,cy:36.4,r:.55,lit:!0,tone:`red`}),X(Q,{x:4.6,y:36.4,anchor:`start`,cls:`da-warn`,children:`FUSE BLOWN`}),X(Z,{x:19.5,y:35,w:11,h:2.8,label:`Replace fuse`,onPress:()=>o({op:`replaceFuse`,id:t.id})})]})]})}var Ud=[{unit:`M`,scale:1e6},{unit:`k`,scale:1e3},{unit:``,scale:1},{unit:`m`,scale:.001}];function Wd(e){let t=Ud.findIndex(t=>e>=t.scale);t<0&&(t=Ud.length-1),t>0&&Number((e/Ud[t].scale).toPrecision(5))>=1e3&&--t;let{unit:n,scale:r}=Ud[t];return{text:(e/r).toPrecision(5),unit:n}}var Gd=`#ff3b30`,Kd=6,qd={x:2.5,y:12.2,w:32,h:9},Jd=2.1,Yd=37.8,Xd=(e,t)=>Number(e.toFixed(t)),Zd=(e,t,n)=>Math.min(n,Math.max(t,e)),Qd=e=>e>=1e6?`${e/1e6}M`:e>=1e3?`${e/1e3}k`:String(e);function $d({cx:e,cy:t,label:n,title:r,input:i}){return X(`g`,{"data-input":i,class:i?`da-socket off`:`da-socket`,children:[X(`title`,{children:r}),X(`circle`,{cx:e,cy:t,r:2.2,fill:`url(#da-bnc)`}),X(`circle`,{cx:e-2.25,cy:t,r:.35,fill:`#8a8c8e`}),X(`circle`,{cx:e+2.25,cy:t,r:.35,fill:`#8a8c8e`}),X(Q,{x:e,y:t+3.6,cls:`sm`,children:n})]})}function ef({face:e,inst:t,plugs:n,full:r,onEdit:i}){let a=e=>i(t.id,e),o=Wd(t.freq),s=t.on?o.text:` `,c=o.unit,l=Math.min(qd.h-1.8,(qd.w-2.4)/(Kd*td)),u=(e,t,n,r,i=`red`)=>X(`g`,{"data-lamp":e,"data-lit":t,children:X(su,{cx:n,cy:r,r:.5,lit:t,tone:i})}),d=e=>a(t=>{t.freq=Number((t.freq*(e/t.range)).toPrecision(10)),t.range=e}),f=[...wi].reverse(),p=[{label:`SQUARE`,wave:`square`},{label:`TRIANGLE`,wave:`triangle`},{label:`SINE`,wave:`sine`}],m=(e,t,n,r,i,a,o)=>X(`g`,{children:[X(Q,{x:e,y:33.6,children:t}),X(iu,{cx:e,cy:Yd,r:Jd,norm:n,title:`${t} (drag, scroll or double-click to type)`,tip:r,onNorm:a,typed:{text:i,commit:o}})]}),h=(e,n,r)=>X(`g`,{children:[X(Z,{x:e-3,y:41.8,w:6,h:2.6,label:`PULL`,title:`${r}: ${t[n]?`pulled`:`pushed in`}`,active:t[n],onPress:()=>a(e=>{e[n]=!e[n]})}),u(n,t[n],e-4.2,43.1)]}),g=(e,t,n,r=1)=>{let i=uu(e);return i===null?null:Zd(i/r,t,n)};return X(Ed,{face:e,brand:`GW INSTEK`,model:`GFG-8216A · ${Ad(t.id)}`,what:`function generator`,full:r,plugs:e=>n.get(`${t.id}/${e}`),children:[X(Od,{x:qd.x,y:qd.y,w:qd.w,h:qd.h,tone:`red`,children:X(`g`,{"data-reading":t.on?`${s} ${c}Hz`:``,children:X(id,{x:qd.x+qd.w-1.2-Kd*l*td,y:qd.y+(qd.h-l)/2,h:l,count:Kd,text:s,on:Gd,off:Gd,ghost:.1,glow:!0})})}),[`M`,`k`,`m`,`Hz`].map((e,n)=>X(`g`,{children:[u(`unit-${e}`,t.on&&e===(c||`Hz`),37.6+n%2*6.4,13.6+Math.floor(n/2)*3),X(Q,{x:38.4+n%2*6.4,y:13.6+Math.floor(n/2)*3,anchor:`start`,children:e})]},e)),u(`gate`,!1,37.6,19.6),X(Q,{x:38.4,y:19.6,anchor:`start`,children:`GATE`}),u(`over`,!1,44,19.6),X(Q,{x:44.8,y:19.6,anchor:`start`,children:`OVER`}),X(Z,{x:54,y:13,w:11,h:2.8,label:`INT/EXT`,title:kd,disabled:!0,onPress:()=>{}}),X(Z,{x:54,y:16.4,w:11,h:2.8,label:`GATE`,title:kd,disabled:!0,onPress:()=>{}}),X($d,{cx:73,cy:15,label:`VCF IN`,title:kd,input:`vcf`}),f.map((e,n)=>{let r=2.5+n*9,i=Qd(e);return X(`g`,{children:[u(`range-${i}`,t.on&&t.range===e,r+4,22.8),X(Z,{x:r,y:23.8,w:8,h:2.8,label:i,title:`Range ${i}`,active:t.range===e,onPress:()=>d(e)})]},e)}),p.map((e,n)=>{let r=2.5+n*12;return X(`g`,{children:[u(`wave-${e.wave}`,t.on&&t.wave===e.wave,r+5.5,28.2),X(Z,{x:r,y:29.2,w:11,h:2.8,label:e.label,title:`${e.label[0]}${e.label.slice(1).toLowerCase()} wave`,active:t.wave===e.wave,onPress:()=>a(t=>{t.wave=e.wave})})]},e.wave)}),u(`att`,t.att,45.5,28.2),X(Z,{x:40,y:29.2,w:11,h:2.8,label:`ATT −20dB`,title:`Attenuate the output a further 20 dB`,active:t.att,onPress:()=>a(e=>{e.att=!e.att})}),m(7,`FREQUENCY`,ga(t.range,t.freq),`${o.text} ${c}Hz`,String(Number(t.freq.toPrecision(5))),e=>a(t=>{t.freq=Number(ha(t.range,e).toPrecision(5))}),e=>{let t=uu(e);t!==null&&a(e=>{e.freq=Zd(t,e.range*.3,e.range*3)})}),m(19,`DUTY`,Sa(t.duty),`${Xd(t.duty*100,0)} %`,String(Xd(t.duty*100,0)),e=>a(t=>{t.duty=Xd(xa(e),2)}),e=>{let t=g(e,.2,.8,100);t!==null&&a(e=>{e.duty=Xd(t,3)})}),m(31,`CMOS`,wa(t.cmos),`${t.cmos.toFixed(1)} V`,t.cmos.toFixed(1),e=>a(t=>{t.cmos=Xd(Ca(e),1)}),e=>{let t=g(e,4,14.5);t!==null&&a(e=>{e.cmos=Xd(t,1)})}),m(43,`OFFSET`,ba(t.offset),`${t.offset.toFixed(2)} V`,t.offset.toFixed(2),e=>a(t=>{t.offset=Xd(ya(e),2)}),e=>{let t=g(e,-10,10);t!==null&&a(e=>{e.offset=Xd(t,2)})}),m(55,`AMPL`,va(t.amp),`${t.amp.toFixed(1)} Vpp`,t.amp.toFixed(1),e=>a(t=>{t.amp=Xd(_a(e),2)}),e=>{let t=g(e,2,20);t!==null&&a(e=>{e.amp=Xd(t,2)})}),h(19,`dutyPull`,`Duty pull (use the duty knob)`),h(31,`cmosPull`,`CMOS pull (use the CMOS level)`),h(43,`offsetPull`,`Offset pull (use the offset knob)`),h(55,`ampPull`,`Ampl pull (a further −20 dB)`),X($d,{cx:65,cy:30,label:`OUTPUT 50Ω`,title:`Output, 50 Ω`}),X($d,{cx:74.5,cy:30,label:`TTL/CMOS`,title:`TTL/CMOS output`}),X(Z,{x:62,y:38.6,w:8,h:3,label:`POWER`,title:`Power`,active:t.on,onPress:()=>a(e=>{e.on=!e.on})}),u(`power`,t.on,60.4,40.1)]})}var tf=.1;function nf(e,t){let n=e.length;if(n===0)return null;let r=1/0,i=-1/0,a=0;for(let t=0;t<n;t++){let n=e[t];n<r&&(r=n),n>i&&(i=n),a+=n}return{pkpk:i-r,mean:a/n,freq:rf(e,t,r,i)}}function rf(e,t,n,r){let i=r-n;if(!(i>0)||!(t>0))return null;let a=(r+n)/2,o=i*tf,s=t=>{let n=t;for(;n>0&&e[n-1]>=a;)n--;return n===0?0:n-1+(a-e[n-1])/(e[n]-e[n-1])},c=0,l=[];for(let t=0;t<e.length;t++)e[t]<a-o?c=-1:e[t]>a+o&&(c===-1&&l.push(s(t)),c=1);return l.length<2?null:(l.length-1)/((l[l.length-1]-l[0])*t)}var af={V:[[1,``],[.001,`m`],[1e-6,`µ`]],Hz:[[1e6,`M`],[1e3,`k`],[1,``]],s:[[1,``],[.001,`m`],[1e-6,`µ`],[1e-9,`n`]]};function of(e,t){if(e===null||!Number.isFinite(e))return`?`;let n=t===`V`?3:4;if(e===0)return`${0 .toPrecision(n)}${t}`;let r=af[t],i=r.findIndex(([t])=>Math.abs(e)>=t);i<0&&(i=r.length-1),i>0&&Math.abs(Number((e/r[i][0]).toPrecision(n)))>=1e3&&i--;let[a,o]=r[i];return`${(e/a).toPrecision(n)}${o}${t}`}var sf=6,cf=(e,t,n)=>Math.min(n,Math.max(t,e)),lf=(e,t)=>e.find(e=>e>=t*(1-1e-9))??e[e.length-1];function uf(e,t){let n=[null,null];for(let[r,i]of e.ch.entries()){let e=t.ch[r];if(!i.on||!e||e.length===0)continue;let a=1/0,o=-1/0;for(let t of e)t<a&&(a=t),t>o&&(o=t);o>a&&(i.vdiv=lf(Iu,(o-a)/sf)),n[r]=(o+a)/2,i.pos=cf(-n[r]/i.vdiv,-4,4)}let r=t.ch[e.trigger.source];if(e.ch[e.trigger.source].on&&r&&r.length>0){let i=nf(r,t.step)?.freq;i&&(e.sdiv=lf(Lu,2/i/10)),e.trigger.level=n[e.trigger.source]}e.trigger.slope=`rise`,e.trigger.auto=!0,e.run=!0,e.single=!1}var df=50,ff=3/20,pf=1e7,mf=.5,hf=.001;function gf(e){let t=[];for(let n=e;df/n<pf*(1-1e-9);)n=lf(Lu,n*ff/df),t.unshift(n);return t}var _f=(e,t,n)=>e.step>0&&e.step<=n/250*(1+1e-6)&&(e.ch[t]?.length??0)*e.step>=10*n*(1-1e-6),vf=(e,t,n)=>Math.abs(e.step*250/n-1)<1e-6&&(e.ch[t]?.length??0)>=5e3,yf={t0:0,step:0,ch:[]},bf=(e,t)=>({edit:n=>{n.sdiv=e,uf(n,t)},search:null}),xf=(e,t)=>{let n=e.probes[0];return{edit:e=>{e.sdiv=n},search:{...e,sdiv:n,probes:e.probes.slice(1),ref:t}}};function Sf(e,t){let n=e.trigger.source,r=e.ch[n],i=gf(e.sdiv),a=t&&_f(t,n,e.sdiv)?t:null;if(!r.on||r.tip===null||i.length===0&&a)return uf(e,t??yf),null;e.run=!0,e.single=!1;let o={sdiv:e.sdiv,probes:i,from:e.sdiv,src:n,ref:null};if(!a)return o;let s=xf(o,a);return s.edit(e),s.search}function Cf(e,t){if(!e.ref)return!t||!_f(t,e.src,e.from)?null:e.probes.length>0?xf(e,t):bf(e.from,t);if(!t||!vf(t,e.src,e.sdiv))return null;let n=nf(t.ch[e.src],t.step),r=nf(e.ref.ch[e.src],e.ref.step);return n?.freq&&n.pkpk>=Math.max(mf*(r?.pkpk??0),hf)?bf(e.sdiv,t):e.probes.length>0?xf(e,e.ref):bf(e.from,e.ref)}function wf(e,t){let n=0;for(let[r,i]of e.entries())Math.abs(Math.log(i/t))<Math.abs(Math.log(e[n]/t))&&(n=r);return 1-n/(e.length-1)}function Tf(e,t){return e[Math.round((1-Xl(t))*(e.length-1))]}var Ef=(e,t,n)=>Math.min(n,Math.max(t,e)),Df=e=>Math.round((e*8-4)*25)/25,Of={x:1.4,y:11.6,w:50.4,h:33},kf={x:2.2,y:12.4,w:48.8,h:31.4},Af={x:3,y:15.4,w:32,h:25.6},jf={x:35.8,y:15.4,w:14.6,h:4.9,step:5.12},Mf=48,Nf={ch:[62,74],h:86,trig:100},Pf=[{ch:0,kind:`Pk-Pk`},{ch:0,kind:`Freq`},{ch:0,kind:`Mean`},{ch:1,kind:`Pk-Pk`},{ch:1,kind:`Period`}],Ff=(e,t)=>e?t===`Pk-Pk`?of(e.pkpk,`V`):t===`Mean`?of(e.mean,`V`):t===`Freq`?of(e.freq,`Hz`):of(e.freq?1/e.freq:null,`s`):`?`;function If({face:e,inst:t,trace:n,ideal:r,full:i,run:a,onEdit:o}){let s=F(null),c=F(null),l=F(null),u=F(null);P(()=>{if(!s.current)return;let e=n?zu(n,t,r):null;e!==null&&t.mode===`YT`&&!t.trigger.auto&&e.ch.every(e=>e===null)?e=c.current&&{...c.current,ch:c.current.ch.map((e,n)=>t.ch[n].on?e:null)}:c.current=e,qu(s.current,e,t)});let d=e=>o(t.id,e),f=n?.window(n.seconds),p=f&&f.step>0?Math.max(1,Math.round(10*t.sdiv/f.step)):0,m=e=>{let n=f?.ch[e];return t.ch[e].on&&n&&n.length>0?n.subarray(Math.max(0,n.length-p)):null},h=[0,1].map(e=>{let t=m(e);return t&&f?nf(t,f.step):null}),g=f?.ch[t.trigger.source],_=t.mode===`YT`&&g&&t.ch[t.trigger.source].on&&g.length>=p?uo(g,t.trigger.level,t.trigger.slope,0,g.length-p+1):-1,v=_>=0;t.single?l.current===null&&(l.current=f&&f.step>0?f.t0+(f.ch.find(e=>e)?.length??0)*f.step:0):l.current=null,P(()=>{t.single&&t.run&&f&&l.current!==null&&v&&f.t0+_*f.step>=l.current&&d(e=>{e.run=!1,e.single=!1})}),P(()=>{let e=u.current;if(!e)return;let n=t.ch[t.trigger.source];if(t.sdiv!==e.sdiv||t.trigger.source!==e.src||!n.on||n.tip===null||!t.run||t.single){u.current=null;return}let r=Cf(e,f??null);r&&(u.current=r.search,d(r.edit))});let y=t.run?v?[`Trig'd`,`#3f3`]:t.trigger.auto?[`Auto`,`#ffb030`]:[`Ready`,`#ffb030`]:[`Stop`,`#ff5a4a`],b=t.trigger,x=t.ch[b.source],S=e=>{let n=t.ch[e],r=Nf.ch[e];return X(`g`,{class:`ring${e+1}`,children:[X(Z,{x:r-4.5,y:19,w:9,h:2.6,label:`CH${e+1}`,active:n.on,title:`CH${e+1} on/off`,onPress:()=>d(t=>{t.ch[e].on=!t.ch[e].on})}),X(Z,{x:r-4.5,y:22.2,w:9,h:2.4,label:`PROBE ×${n.probe}`,title:`Probe ×1 / ×10`,onPress:()=>a({op:`setProbeX`,id:t.id,ch:e,x:n.probe===10?1:10})}),X(iu,{cx:r,cy:28.2,r:1.9,norm:(n.pos+4)/8,title:`CH${e+1} position`,tip:`${n.pos.toFixed(2)} div`,onNorm:t=>d(n=>{n.ch[e].pos=Df(t)}),typed:{text:String(n.pos),commit:t=>{let n=Number(t);Number.isFinite(n)&&d(t=>{t.ch[e].pos=Ef(n,-4,4)})}}}),X(Q,{x:r,y:31.4,cls:`da-ch${e+1}`,children:`POSITION`}),X(iu,{cx:r,cy:36.4,r:2.6,norm:wf(Iu,n.vdiv),title:`CH${e+1} volts/div`,tip:`${Vu(n.vdiv)}/div`,steps:Iu.length,onNorm:t=>d(n=>{n.ch[e].vdiv=Tf(Iu,t)})}),X(Q,{x:r,y:41.4,cls:`da-ch${e+1}`,children:`VOLTS/DIV`})]},e)},C=(e,t,n,r)=>X(Z,{x:t,y:n,w:8.6,h:2.6,label:e,active:r?.active,disabled:!r?.onPress,title:r?.title??`Not in the simulator yet`,onPress:r?.onPress??(()=>{})},e);return X(Ed,{face:e,brand:`Tektronix`,model:`TBS 1052B-EDU · ${Ad(t.id)}`,what:`scope`,full:i,children:[X(`rect`,{x:Of.x,y:Of.y,width:Of.w,height:Of.h,rx:.8,fill:`#2c2e30`}),X(`rect`,{x:kf.x,y:kf.y,width:kf.w,height:kf.h,rx:.3,fill:`#000`}),X(`g`,{class:`da-scr`,children:[X(`text`,{x:3,y:14.2,fill:`#fff`,"font-weight":`700`,children:`Tek`}),X(`text`,{x:8,y:14.2,fill:y[1],children:`▶ ${y[0]}`}),X(`text`,{x:22,y:14.2,fill:`#ddd`,children:t.mode===`XY`?`X-Y`:`M Pos: 0.000s`})]}),X(`foreignObject`,{x:Af.x,y:Af.y,width:Af.w,height:Af.h,children:X(`canvas`,{ref:s,class:`sc-screen`,width:10*Mf,height:8*Mf})}),X(`g`,{class:`da-scr da-scr-small`,children:[X(`text`,{x:3,y:42.8,fill:t.ch[0].on?Uu[0]:`#666`,children:`CH1 ${Vu(t.ch[0].vdiv)}`}),X(`text`,{x:11.6,y:42.8,fill:t.ch[1].on?Uu[1]:`#666`,children:`CH2 ${Vu(t.ch[1].vdiv)}`}),X(`text`,{x:20.2,y:42.8,fill:`#ddd`,children:`M ${Hu(t.sdiv)}`}),X(`text`,{x:27.6,y:42.8,fill:Uu[b.source],children:`CH${b.source+1} ${b.slope===`rise`?`↑`:`↓`} ${Vu(b.level)}`})]}),Pf.map((e,n)=>{let r=jf.y+n*jf.step;return X(`g`,{class:`da-scr da-meas`,"data-measure":`CH${e.ch+1} ${e.kind}`,children:[X(`rect`,{x:jf.x,y:r,width:jf.w,height:jf.h,fill:`#111`,stroke:`#444`,"stroke-width":.1}),X(`text`,{x:jf.x+.6,y:r+.3+1.7,style:{fontSize:2},children:[X(`tspan`,{fill:Uu[e.ch],children:`CH${e.ch+1} `}),X(`tspan`,{fill:`#aaa`,children:e.kind})]}),X(`text`,{x:jf.x+.6,y:r+.3+3.9,style:{fontSize:2},fill:`#fff`,children:t.ch[e.ch].on?Ff(h[e.ch],e.kind):`Off`})]},n)}),X(`rect`,{x:kf.x,y:kf.y,width:kf.w,height:kf.h,rx:.3,fill:`url(#da-glare)`,"pointer-events":`none`}),Pf.map((e,t)=>X(Z,{x:52.6,y:jf.y+.4+t*jf.step,w:2.4,h:4.2,label:``,disabled:!0,title:kd,onPress:()=>{}},t)),C(`SAVE/REC`,57,12),C(`MEASURE`,66.1,12,{active:!0,title:`Measure: the five readouts beside the screen`,onPress:()=>{}}),C(`ACQUIRE`,75.2,12),C(`CURSOR`,84.3,12),C(`DISPLAY`,57,15.2,{active:t.mode===`XY`,title:`Display format: ${t.mode===`XY`?`X-Y`:`Y-T`} (press for ${t.mode===`XY`?`Y-T`:`X-Y`})`,onPress:()=>d(e=>{e.mode=e.mode===`YT`?`XY`:`YT`})}),C(`AUTOSET`,66.1,15.2,{title:`Autoset: fit V/div, s/div and the trigger to the signal, and run`,onPress:()=>{let e=null;d(t=>{e=Sf(t,f??null)}),u.current=e}}),C(`SINGLE`,75.2,15.2,{active:!!t.single,title:`Single: run until one triggered screen is taken, then stop`,onPress:()=>d(e=>{e.run=!0,e.single=!0})}),C(`RUN/STOP`,84.3,15.2,{active:t.run,title:t.run?`Running: press to stop`:`Stopped: press to run`,onPress:()=>d(e=>{e.run=!e.run,e.single=!1})}),S(0),S(1),X(`g`,{"pointer-events":`none`,children:X(iu,{cx:Nf.h,cy:28.2,r:1.9,norm:.5,title:kd,onNorm:()=>{}})}),X(Q,{x:Nf.h,y:31.4,children:`POSITION`}),X(iu,{cx:Nf.h,cy:36.4,r:2.6,norm:wf(Lu,t.sdiv),title:`Seconds/div`,tip:`${Hu(t.sdiv)}/div`,steps:Lu.length,onNorm:e=>d(t=>{t.sdiv=Tf(Lu,e)})}),X(Q,{x:Nf.h,y:41.4,children:`SEC/DIV`}),X(Q,{x:Nf.trig+5,y:13.2,cls:`da-head`,children:`TRIGGER`}),X(Z,{x:Nf.trig-4.5,y:19,w:9,h:2.6,label:`SRC CH${b.source+1}`,title:`Trigger source`,onPress:()=>d(e=>{e.trigger.source=+(e.trigger.source===0)})}),X(Z,{x:Nf.trig+5.5,y:19,w:9,h:2.6,label:b.slope===`rise`?`↑ RISE`:`↓ FALL`,title:`Trigger slope`,onPress:()=>d(e=>{e.trigger.slope=e.trigger.slope===`rise`?`fall`:`rise`})}),X(Z,{x:Nf.trig+5.5,y:22.2,w:9,h:2.4,label:b.auto?`AUTO`:`NORMAL`,active:b.auto,title:`Auto: show the newest screen when there is no edge`,onPress:()=>d(e=>{e.trigger.auto=!e.trigger.auto})}),X(iu,{cx:Nf.trig,cy:28.2,r:1.9,norm:(b.level/x.vdiv+4)/8,title:`Trigger level`,tip:Vu(b.level),onNorm:e=>d(t=>{t.trigger.level=Df(e)*t.ch[t.trigger.source].vdiv}),typed:{text:String(b.level),commit:e=>{let t=Number(e);Number.isFinite(t)&&d(e=>{e.trigger.level=t})}}}),X(Q,{x:Nf.trig,y:31.4,children:`LEVEL`})]})}function Lf(e){let t=Math.abs(e);return t<9.995?t.toFixed(2):t<99.95?t.toFixed(1):t.toFixed(0)}function Rf(e,t){let n=uu(e);return n===null?null:Math.min(t,Math.max(0,n))}var zf=`#ff3b30`,Bf=`#3cff5a`,Vf=26,Hf=(e,t)=>Number(e.toFixed(t));function Uf({face:e,inst:t,live:n,plugs:r,full:i,onEdit:a}){let o=e=>a(t.id,e),s=(e,r,i)=>{let a=n?.supply[`${t.id}/${i}`],s=a&&t.on?a.v:0,c=a&&t.on?a.i:0,l=(n?.cc[`${t.id}/${i}`]??!1)&&t.on,u=t.out[i],d=(e,t,n,r)=>X(`g`,{class:`tone-${r}`,"data-reading":`${t} ${n}`,children:[X(Od,{x:e,y:14.4,w:12.4,h:7,tone:r,children:X(id,{x:e+1,y:15.5,h:4.8,count:3,text:t,on:r===`red`?zf:Bf,off:r===`red`?zf:Bf,ghost:.1,glow:!0})}),X(Q,{x:e+6.2,y:23.2,children:n})]});return X(`g`,{children:[X(Q,{x:e+Vf/2,y:13,cls:`da-head`,children:r}),d(e,Lf(s),`V`,`red`),d(e+13.6,Lf(c),`A`,`green`),X(su,{cx:e+6.6,cy:25.6,r:.55,lit:t.on&&!l,tone:`green`}),X(Q,{x:e+7.6,y:25.6,anchor:`start`,children:`C.V.`}),X(su,{cx:e+15.2,cy:25.6,r:.55,lit:l,tone:`red`}),X(Q,{x:e+16.2,y:25.6,anchor:`start`,children:`C.C.`}),X(iu,{cx:e+6.4,cy:31.8,r:2.4,norm:u.v/30,title:`${r.split(` `)[0]} voltage (drag, scroll or double-click to type)`,tip:`${u.v.toFixed(2)} V`,onNorm:e=>o(t=>{t.out[i].v=Hf(e*30,2)}),typed:{text:u.v.toFixed(2),commit:e=>{let t=Rf(e,30);t!==null&&o(e=>{e.out[i].v=Hf(t,2)})}}}),X(iu,{cx:e+19.6,cy:31.8,r:2.4,norm:u.iLim/1,title:`${r.split(` `)[0]} current limit (drag, scroll or double-click to type)`,tip:`${u.iLim.toFixed(3)} A`,onNorm:e=>o(t=>{t.out[i].iLim=Hf(e*1,3)}),typed:{text:u.iLim.toFixed(3),commit:e=>{let t=Rf(e,1);t!==null&&o(e=>{e.out[i].iLim=Hf(t,3)})}}}),X(Q,{x:e+6.4,y:37.2,children:`VOLTAGE`}),X(Q,{x:e+19.6,y:37.2,children:`CURRENT`})]})},c=()=>o(e=>{e.on=!e.on});return X(Ed,{face:e,brand:`GW INSTEK`,model:`GPS-3030DD · ${Ad(t.id)}`,what:`supply`,full:i,plugs:e=>r.get(`${t.id}/${e}`),children:[s(1.6,`CH1 · MASTER`,`A`),s(47.400000000000006,`CH2 · SLAVE`,`B`),X(Q,{x:37.5,y:13,cls:`da-head`,children:`TRACKING`}),X(Z,{x:32.5,y:14.4,w:10,h:2.6,label:`INDEP`,active:!0,title:`Independent: the two channels are set apart`,onPress:()=>{}}),X(Z,{x:32.5,y:17.6,w:10,h:2.6,label:`SERIES`,disabled:!0,title:kd,onPress:()=>{}}),X(Z,{x:32.5,y:20.8,w:10,h:2.6,label:`PARAL`,disabled:!0,title:kd,onPress:()=>{}}),X(`g`,{class:`pn-ctl pn-switch pn-button da-output${t.on?` active`:``}`,onPointerDown:e=>e.stopPropagation(),onClick:e=>{e.stopPropagation(),c()},children:[X(`title`,{children:`Output on/off`}),X(`rect`,{x:32.5,y:25.2,width:10,height:3,rx:.5}),X(`text`,{x:37.5,y:26.75,"text-anchor":`middle`,"dominant-baseline":`central`,children:`OUTPUT`})]}),X(su,{cx:36,cy:31,r:.6,lit:t.on,tone:`red`}),X(Q,{x:37.1,y:31,anchor:`start`,children:`ON`})]})}function Wf({bench:e,faces:t,stage:n,live:r,plugs:i,wiring:a,run:o,onSupply:s,onScope:c,onFgen:l}){let u=n.h-200;return X(`g`,{class:`shelf`,children:[X(`defs`,{children:[X(`linearGradient`,{id:`shelf-lip`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#3a3d40`}),X(`stop`,{offset:`1`,"stop-color":`#1d1f21`})]}),X(`linearGradient`,{id:`shelf-band`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#1f2124`}),X(`stop`,{offset:`1`,"stop-color":`#141517`})]})]}),X(`rect`,{class:`shelf-bg`,x:0,y:u,width:n.w,height:200,fill:`url(#shelf-band)`}),X(`rect`,{class:`shelf-lip`,x:0,y:u,width:n.w,height:6,fill:`url(#shelf-lip)`}),X(`line`,{class:`shelf-edge`,x1:0,y1:u+.5,x2:n.w,y2:u+.5}),e.instruments.map(n=>{let u=t.get(n.id);if(!u)return null;let d={onPointerEnter:()=>{Mc.value=n.id},onPointerLeave:()=>{Mc.value===n.id&&(Mc.value=null)}};return n.kind===`supply`?X(`g`,{...d,children:X(Uf,{face:u,inst:n,live:r,plugs:i,onEdit:s})},n.id):n.kind===`dmm`?X(`g`,{...d,children:X(Hd,{face:u,inst:n,reading:r?.readings[n.id],wiring:a,plugs:i,run:o})},n.id):n.kind===`fgen`?X(`g`,{...d,children:X(ef,{face:u,inst:n,plugs:i,onEdit:l})},n.id):n.kind===`scope`?X(`g`,{...d,children:X(If,{face:u,inst:n,trace:r?.trace??null,ideal:e.ideal,run:o,onEdit:c})},n.id):null})]})}function Gf({onAdd:e,onClose:t}){let[n,r]=N(`30`),[i,a]=N(2),[o,s]=N(!1);return X(`form`,{class:`custom-board`,"aria-label":`Custom board`,onSubmit:r=>{r.preventDefault(),e({preset:`custom`,rows:Number(n),railsPerSide:i,splitRails:o})===null&&t()},onKeyDown:e=>{e.key===`Escape`&&t()},children:[X(`label`,{children:[`Rows `,X(`input`,{type:`number`,min:5,max:200,step:1,value:n,onInput:e=>r(e.target.value)})]}),X(`label`,{children:[`Rails per side`,X(`select`,{value:String(i),onChange:e=>a(Number(e.target.value)),children:[X(`option`,{value:`0`,children:`0`}),X(`option`,{value:`1`,children:`1`}),X(`option`,{value:`2`,children:`2`})]})]}),X(`label`,{class:`check`,children:[X(`input`,{type:`checkbox`,checked:o,onChange:e=>s(e.target.checked)}),` Split rails halfway`]}),X(`button`,{type:`submit`,children:`Add`}),X(`button`,{type:`button`,class:`dismiss`,"aria-label":`Close`,onClick:t,children:`×`})]})}var Kf={black:`#1c1c1e`,brown:`#7b4a24`,red:`#c8312b`,orange:`#ee7d12`,yellow:`#e9c716`,green:`#2f8f46`,blue:`#2c5fb3`,violet:`#7a45a6`,grey:`#8d9199`,white:`#f3f3f1`,gold:`#c9a227`,silver:`#bfc4cb`},qf=[`black`,`brown`,`red`,`orange`,`yellow`,`green`,`blue`,`violet`,`grey`,`white`],Jf=[[.1,`silver`],[.05,`gold`],[.02,`red`],[.01,`brown`]];function Yf(e,t){let n=t<=.01?3:2,r=Math.max(e,.01),i=Math.floor(Math.log10(r)+1e-9),a=Math.round(r/10**(i-(n-1)));a>=10**n&&(a=Math.round(a/10),i+=1);let o=i-(n-1),s=String(a).padStart(n,`0`).split(``).map(e=>qf[Number(e)]),c=o===-1?`gold`:o===-2?`silver`:qf[Math.min(9,Math.max(0,o))],l=Jf.find(([e])=>Math.abs(e-t)<1e-9)?.[1]??`gold`;return[...s,c,l]}function Xf(){return X(`defs`,{children:[X(`linearGradient`,{id:`g-cyl`,x1:`0`,x2:`1`,y1:`0`,y2:`0`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.5`}),X(`stop`,{offset:`0.35`,"stop-color":`#fff`,"stop-opacity":`0`}),X(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.3`})]}),X(`radialGradient`,{id:`g-dome`,cx:`0.35`,cy:`0.3`,r:`0.8`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.75`}),X(`stop`,{offset:`0.45`,"stop-color":`#fff`,"stop-opacity":`0.08`}),X(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.22`})]}),X(`linearGradient`,{id:`g-chip`,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.12`}),X(`stop`,{offset:`0.5`,"stop-color":`#fff`,"stop-opacity":`0`}),X(`stop`,{offset:`1`,"stop-color":`#000`,"stop-opacity":`0.25`})]}),X(`radialGradient`,{id:`g-cone`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[X(`stop`,{offset:`0.3`,"stop-color":`#4a4f57`}),X(`stop`,{offset:`0.85`,"stop-color":`#2a2d32`}),X(`stop`,{offset:`1`,"stop-color":`#1b1d21`})]}),X(`radialGradient`,{id:`g-warn`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[X(`stop`,{offset:`0.3`,"stop-color":`#ff7a1a`,"stop-opacity":`0.85`}),X(`stop`,{offset:`1`,"stop-color":`#ff7a1a`,"stop-opacity":`0`})]}),X(`radialGradient`,{id:`g-scorch`,cx:`0.5`,cy:`0.5`,r:`0.5`,children:[X(`stop`,{offset:`0`,"stop-color":`#0d0b0a`,"stop-opacity":`0.85`}),X(`stop`,{offset:`0.6`,"stop-color":`#1b1613`,"stop-opacity":`0.5`}),X(`stop`,{offset:`1`,"stop-color":`#1b1613`,"stop-opacity":`0`})]}),X(`linearGradient`,{id:`b-hole`,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[X(`stop`,{offset:`0`,"stop-color":`#1c1b18`}),X(`stop`,{offset:`0.6`,"stop-color":`#3a3833`}),X(`stop`,{offset:`1`,"stop-color":`#77716a`})]}),X(`radialGradient`,{id:`b-post`,cx:`0.4`,cy:`0.35`,r:`0.75`,children:[X(`stop`,{offset:`0`,"stop-color":`#f4f6f8`}),X(`stop`,{offset:`1`,"stop-color":`#8d949c`})]}),X(`radialGradient`,{id:`b-alu`,cx:`0.4`,cy:`0.35`,r:`0.7`,children:[X(`stop`,{offset:`0`,"stop-color":`#f1f3f5`}),X(`stop`,{offset:`0.7`,"stop-color":`#c3c8ce`}),X(`stop`,{offset:`1`,"stop-color":`#8e959d`})]}),X(`filter`,{id:`b-sh`,x:`-5%`,y:`-5%`,width:`110%`,height:`110%`,children:[X(`feGaussianBlur`,{stdDeviation:`0.16`}),X(`feOffset`,{dx:`0.12`,dy:`0.2`})]}),X(`filter`,{id:`b-board-sh`,x:`-5%`,y:`-5%`,width:`110%`,height:`110%`,children:X(`feDropShadow`,{dx:`0`,dy:`0.3`,stdDeviation:`0.45`,"flood-color":`#1b1f27`,"flood-opacity":`0.22`})}),X(`filter`,{id:`f-char`,"color-interpolation-filters":`sRGB`,children:X(`feColorMatrix`,{type:`matrix`,values:`0.15 0.29 0.05 0 0  0.13 0.25 0.05 0 0  0.12 0.22 0.04 0 0  0 0 0 1 0`})}),X(`filter`,{id:`f-bad`,"color-interpolation-filters":`sRGB`,children:X(`feColorMatrix`,{type:`matrix`,values:`0.3 0.59 0.11 0 0.35  0.18 0.3 0.05 0 0  0.18 0.3 0.05 0 0  0 0 0 1 0`})})]})}var Zf=1/2.54,Qf={w:9.7,h:12.9},$f={x:1-Qf.w*Zf/2,y:2-Qf.h*Zf/2,w:Qf.w*Zf,h:Qf.h*Zf};function ep(e,t){let n=e.package;if((n.kind===`axial`||n.kind===`radial`)&&t!==void 0&&t!==n.span){if(rp(e,t))return{x:-1,y:-1,w:2,h:t+1.4};let n=tp(e),r=ip(e,t),i=Math.min(n.x,-.4),a=Math.min(n.y+r,-.4);return{x:i,y:a,w:Math.max(n.x+n.w,.4)-i,h:Math.max(n.y+n.h+r,t+.4)-a}}return tp(e)}function tp(e){let t=e.package;switch(t.kind){case`axial`:case`radial`:return e.id===`cap-electrolytic`?{x:-1.7,y:-.7,w:3.4,h:3.4}:e.id===`speaker-8r`?{x:-.5,y:-.7,w:6.3,h:4.4}:{x:-1.2,y:-.4,w:2.4,h:t.span+.8};case`dip`:return e.id===`lts-4801b`?{x:$f.x-.05,y:$f.y-.05,w:$f.w+.1,h:$f.h+.1}:{x:-.45,y:-.85,w:2.9,h:t.pins/2+.7};case`led5mm`:{let t=e.pins.length,n=t>2?1.9:1.5;return{x:-n-.1,y:(t-1)/2-n-.1,w:2*n+.2,h:2*n+.2}}case`pot3`:return{x:-1.8,y:-1,w:3.6,h:4};case`bulb`:return{x:-2.1,y:-1.1,w:4.2,h:4.2};case`battery`:return e.id===`battery-9v`?{x:-.5,y:-1.5,w:6.4,h:6}:{x:-.5,y:-1.5,w:4.8,h:6};case`dip-switch`:return{x:-.9,y:-.9,w:3.8,h:t.n+.8};case`switch`:return t.pins===4?{x:-.9,y:-.9,w:3.8,h:3.8}:t.pins===16?{x:-.9,y:-.9,w:3.8,h:8.8}:{x:-1.5,y:-1,w:3,h:(t.pins,4)}}}function np(e){return e.id===`resistor`?2.5:e.id===`inductor`?2.7:e.id===`1n4148`?1.7:2.8}var rp=(e,t)=>e.package.kind===`axial`&&t<np(e)+.2,ip=(e,t)=>e.id===`speaker-8r`||!(`span`in e.package)?0:(t-e.package.span)/2,ap=({x1:e,y1:t,x2:n,y2:r})=>X(`g`,{children:[X(`line`,{class:`lead`,x1:e,y1:t,x2:n,y2:r}),X(`line`,{class:`lead-hi`,x1:e,y1:t,x2:n,y2:r})]});function op({onClick:e,children:t,cursor:n=`pointer`}){return X(`g`,{class:`ctl`,style:{cursor:n},onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),e()},children:t})}function sp({name:e,onControl:t,children:n}){return X(`g`,{class:`ctl`,style:{cursor:`pointer`},onPointerDown:n=>{n.stopPropagation(),t?.(e,1);let r=()=>{t?.(e,0),window.removeEventListener(`pointerup`,r),window.removeEventListener(`pointercancel`,r)};window.addEventListener(`pointerup`,r),window.addEventListener(`pointercancel`,r)},children:n})}var cp=-135,lp=270;function up({cx:e,cy:t,r:n,pos:r,rot:i,onControl:a,children:o}){let s=e=>{let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-(t.left+t.width/2),r=e.clientY-(t.top+t.height/2),o=Math.atan2(n,-r)*180/Math.PI-i;o=(o+540)%360-180,a?.(`position`,Math.round((Math.max(cp,Math.min(135,o))-cp)/lp*1e3)/1e3)};return X(`g`,{class:`ctl`,style:{cursor:`grab`},onPointerDown:e=>{e.stopPropagation(),e.currentTarget.setPointerCapture(e.pointerId),s(e)},onPointerMove:e=>{e.buttons&1&&s(e)},children:[o,X(`circle`,{cx:e,cy:t,r:n,fill:`transparent`}),X(`g`,{transform:`rotate(${cp+lp*r} ${e} ${t})`,children:X(`line`,{class:`knob-mark`,x1:e,y1:t,x2:e,y2:t-n*.92})})]})}function dp({params:e}){let t=e.tol??.05,n=Yf(e.R??1e3,t),r=n.length===5,i=r?[1.2,1.5,1.8,2.1,2.72]:[1.25,1.62,1.99,2.7],a=r?`#86adc8`:`#dcc7a1`;return X(`g`,{children:[X(`rect`,{x:-.5,y:.75,width:1,height:.62,rx:.3,fill:a}),X(`rect`,{x:-.5,y:2.63,width:1,height:.62,rx:.3,fill:a}),X(`rect`,{x:-.4,y:1.05,width:.8,height:1.9,fill:a}),n.map((e,t)=>X(`rect`,{x:t===0||t===n.length-1?-.47:-.4,y:i[t]-.1,width:t===0||t===n.length-1?.94:.8,height:.2,fill:Kf[e]},t)),X(`rect`,{x:-.5,y:.75,width:1,height:2.5,rx:.3,fill:`url(#g-cyl)`})]})}function fp({params:e}){return X(`g`,{children:[X(`ellipse`,{cx:0,cy:1,rx:.95,ry:.82,fill:`#df9a45`}),X(`ellipse`,{cx:0,cy:1,rx:.95,ry:.82,fill:`url(#g-dome)`}),X(`text`,{class:`print`,x:0,y:1.04,"text-anchor":`middle`,"dominant-baseline":`central`,children:Tp(e.C??1e-7)})]})}function pp(){return X(`g`,{children:[X(`rect`,{x:-1,y:.5,width:2,height:3,rx:.3,fill:`#e6c13d`}),X(`rect`,{x:-1,y:.5,width:2,height:.35,rx:.2,fill:`#b9942a`}),X(`rect`,{x:-1,y:.5,width:2,height:3,rx:.3,fill:`url(#g-cyl)`})]})}function mp(){return X(`g`,{children:[X(`circle`,{cx:0,cy:1,r:1.45,fill:`#20314d`}),X(`path`,{d:`M -1.175 1.85 L 1.175 1.85 A 1.45 1.45 0 0 1 -1.175 1.85 Z`,fill:`#d9dde3`}),[-.55,0,.55].map(e=>X(`rect`,{x:e-.17,y:2.18,width:.34,height:.1,fill:`#20314d`},e)),X(`circle`,{cx:0,cy:.85,r:.95,fill:`url(#b-alu)`,stroke:`#7d848c`,"stroke-width":.05}),X(`path`,{d:`M -0.55 0.4 L 0.55 1.3 M 0.55 0.4 L -0.55 1.3`,class:`vent`}),X(`text`,{class:`print plus`,x:.95,y:-.05,"text-anchor":`middle`,"dominant-baseline":`central`,children:`+`})]})}function hp(){return X(`g`,{children:[X(`rect`,{x:-.62,y:.65,width:1.24,height:2.7,rx:.25,fill:`#2c5568`}),[.95,1.4,1.85,2.3,2.75].map(e=>X(`rect`,{x:-.7,y:e,width:1.4,height:.26,rx:.13,fill:`#b86a2a`},e)),X(`rect`,{x:-.62,y:.65,width:1.24,height:2.7,rx:.25,fill:`url(#g-cyl)`})]})}function gp(){return X(`g`,{children:[X(`rect`,{x:-.55,y:.6,width:1.1,height:2.8,rx:.25,fill:`#23262c`}),X(`rect`,{x:-.55,y:2.78,width:1.1,height:.4,fill:`#c3c8cf`}),X(`rect`,{x:-.55,y:.6,width:1.1,height:2.8,rx:.25,fill:`url(#g-cyl)`})]})}function _p(){return X(`g`,{children:[X(`rect`,{x:-.42,y:1.15,width:.84,height:1.7,rx:.36,fill:`#e9a25a`,"fill-opacity":.55,stroke:`#b9773c`,"stroke-opacity":.5,"stroke-width":.05}),X(`rect`,{x:-.09,y:1.3,width:.18,height:.55,fill:`#b8bdc4`}),X(`rect`,{x:-.09,y:2.15,width:.18,height:.55,fill:`#b8bdc4`}),X(`rect`,{x:-.2,y:1.85,width:.4,height:.3,fill:`#5b4a3a`}),X(`rect`,{x:-.42,y:2.42,width:.84,height:.24,fill:`#17181b`}),X(`rect`,{x:-.42,y:1.15,width:.84,height:1.7,rx:.36,fill:`url(#g-cyl)`})]})}function vp({params:e,uid:t}){let n=e.lux??100,r=Math.max(0,Math.min(1,(Math.log10(Math.max(n,.1))+1)/6)),i=[.42,.7,.98,1.26,1.54],a=i.map((e,t)=>(t===0?`M -0.62 ${e}`:``)+` L ${t%2?-.62:.62} ${e}`+(t<i.length-1?` L ${t%2?-.62:.62} ${i[t+1]}`:``)).join(``),o=`ldr-${t??`x`}`;return X(`g`,{children:[X(`circle`,{cx:0,cy:1,r:1.1,fill:`#ece7da`,stroke:`#bfb7a4`,"stroke-width":.07}),X(`defs`,{children:X(`clipPath`,{id:o,children:X(`circle`,{cx:0,cy:1,r:.95})})}),X(`g`,{"clip-path":`url(#${o})`,children:[X(`rect`,{x:-1,y:0,width:.3,height:2,fill:`#c3c7cc`}),X(`rect`,{x:.7,y:0,width:.3,height:2,fill:`#c3c7cc`}),X(`path`,{d:a,fill:`none`,stroke:`#c0502a`,"stroke-width":.17,"stroke-linejoin":`round`})]}),X(`circle`,{cx:0,cy:1,r:1.1,fill:`#fff4b8`,opacity:.42*r}),X(`circle`,{cx:0,cy:1,r:1.1,fill:`url(#g-dome)`,opacity:.8})]})}function yp({params:e,rot:t}){let n=e.lux??100,r=Math.max(0,Math.min(1,(Math.log10(Math.max(n,.1))+1)/6)),i=(e,n)=>X(`g`,{transform:`rotate(${-t} 0.8 ${n})`,children:X(`text`,{class:`print pd`,x:.8,y:n,"text-anchor":`middle`,"dominant-baseline":`central`,children:e})});return X(`g`,{children:[X(`rect`,{x:-1.05,y:.18,width:2.1,height:1.64,rx:.2,fill:`#dfe7ec`,"fill-opacity":.9,stroke:`#a7b2bb`,"stroke-width":.06}),X(`rect`,{x:-.62,y:.4,width:1.12,height:1.2,rx:.05,fill:`#2b3850`}),X(`rect`,{x:-.62,y:.4,width:1.12,height:.17,fill:`#c9a24a`}),X(`path`,{d:`M 0.32 0.5 Q 0.62 0.18 0.62 0.62`,fill:`none`,stroke:`#c9a24a`,"stroke-width":.04}),X(`rect`,{x:-.62,y:.4,width:1.12,height:1.2,rx:.05,fill:`#fff4b8`,opacity:.5*r}),X(`rect`,{x:-1.05,y:.18,width:2.1,height:1.64,rx:.2,fill:`url(#g-dome)`,opacity:.55}),i(`A`,.42),i(`K`,1.58)]})}function bp(){return X(`g`,{children:[X(`ellipse`,{cx:0,cy:1,rx:.62,ry:.74,fill:`#1e1f22`,stroke:`#0c0d0f`,"stroke-width":.05}),X(`ellipse`,{cx:0,cy:1,rx:.62,ry:.74,fill:`url(#g-dome)`}),X(`ellipse`,{cx:-.2,cy:.68,rx:.16,ry:.1,fill:`#fff`,opacity:.45,transform:`rotate(-30 -0.2 0.68)`})]})}function xp({rot:e,span:t}){let n=3.6,r=1.5;return X(`g`,{children:[X(`path`,{d:`M 0 0 C 1 0 1 1.05 1.6500000000000001 1.05`,class:`flying`,stroke:`#c9453b`}),X(`path`,{d:`M 0 ${t} C 1 ${t} 1 1.95 1.6500000000000001 1.95`,class:`flying`,stroke:`#2a2d33`}),[45,135,225,315].map(e=>{let t=e*Math.PI/180,i=n+1.78*Math.cos(t),a=r+1.78*Math.sin(t);return X(`g`,{children:[X(`circle`,{cx:i,cy:a,r:.4,fill:`#6d737c`}),X(`circle`,{cx:i,cy:a,r:.15,fill:`#1b1d21`})]},e)}),X(`circle`,{cx:n,cy:r,r:1.95,fill:`#5c626b`,stroke:`#3b4047`,"stroke-width":.08}),X(`rect`,{x:1.5500000000000003,y:.85,width:.42,height:1.3,rx:.1,fill:`#c9a24a`}),X(`circle`,{cx:n,cy:r,r:1.62,fill:`url(#g-cone)`}),X(`circle`,{cx:n,cy:r,r:1.5,fill:`none`,stroke:`#3a3e45`,"stroke-width":.16}),X(`circle`,{cx:n,cy:r,r:.55,fill:`#1c1e22`}),X(`circle`,{cx:n,cy:r,r:.55,fill:`url(#g-dome)`}),X(`g`,{transform:`rotate(${-e} ${n} 2.55)`,children:X(`text`,{class:`print spk`,x:n,y:2.55,"text-anchor":`middle`,"dominant-baseline":`central`,children:`8 Ω`})})]})}var Sp={lm741:`741`,ne555:`555`,cd4066b:`4066`,cd4017b:`4017`},Cp={lm741:{main:`UA741CP`,sub:`TI 2241`,short:`741`},tl082:{main:`TL082CP`,sub:`TI 2238`,short:`082`},ne555:{main:`NE555P`,sub:`TI E4 2241`,short:`555`},cd4066b:{main:`CD4066BE`,sub:`TI 2236`,short:`4066`},cd4017b:{main:`CD4017BE`,sub:`TI 2239`,short:`4017`}};function wp(e){return Cp[e.id]??{main:e.name,sub:``,short:Sp[e.id]??e.name}}function Tp(e){let t=Math.round(e*0xe8d4a51000*1e3)/1e3;if(t<100)return String(Number(t.toPrecision(2)));let n=Math.floor(Math.log10(t))-1;return`${Math.round(t/10**n)}${n}`}function Ep(e,t){return e&&t>.01?`lg-${e}`:null}function Dp({def:e,rot:t}){let n=e.package.pins/2,r=-.55,i=n-1+1.1,a=Array.from({length:n},(e,t)=>t),o=wp(e),s=(n-1)/2,c=(t%180+180)%180==90,l=(e,t)=>Math.min(.75,.9*e/(.62*t.length));return X(`g`,{children:[a.map(e=>X(`g`,{children:[X(`rect`,{x:-.12,y:e-.13,width:.5,height:.26,rx:.06,fill:`#c2c7ce`,stroke:`#8b919a`,"stroke-width":.04}),X(`rect`,{x:1.62,y:e-.13,width:.5,height:.26,rx:.06,fill:`#c2c7ce`,stroke:`#8b919a`,"stroke-width":.04})]},e)),X(`rect`,{x:.3,y:r,width:1.4,height:i,rx:.1,fill:`#1d1f23`}),X(`rect`,{x:.38,y:-.47000000000000003,width:1.24,height:i-.16,rx:.07,fill:`#25282d`}),X(`path`,{d:`M 0.74 ${r} A 0.26 0.26 0 0 0 1.26 ${r} Z`,fill:`#0e0f11`}),X(`circle`,{cx:.62,cy:.05,r:.13,fill:`#121316`,stroke:`#34373d`,"stroke-width":.04}),X(`rect`,{x:.3,y:r,width:1.4,height:i,rx:.1,fill:`url(#g-chip)`}),X(`g`,{transform:`rotate(${Go(t)} 1 ${s})`,children:c?X(`g`,{children:[X(`text`,{class:`chip-label`,x:1,y:s-.2,"font-size":l(i,o.main),"text-anchor":`middle`,"dominant-baseline":`central`,children:o.main}),o.sub&&X(`text`,{class:`chip-sub`,x:1,y:s+.33,"text-anchor":`middle`,"dominant-baseline":`central`,children:o.sub})]}):X(`text`,{class:`chip-label`,x:1,y:s,"font-size":l(1.4,o.short),"text-anchor":`middle`,"dominant-baseline":`central`,children:o.short})})]})}var Op={red:`#e0342d`,yellow:`#f3c431`,green:`#2fb552`,blue:`#2f6fe4`,white:`#e8ecf1`,rgb:`#dfe3e8`,bicolor:`#e0342d`},kp={red:`#ff6a5c`,yellow:`#fff08a`,green:`#7dff9e`,blue:`#7fb0ff`,white:`#ffffff`,rgb:`#ffffff`,bicolor:`#ff8a5c`};function Ap({def:e,glow:t,uid:n}){let r=e.pins.length,i=e.id.startsWith(`led-`)?e.id.slice(4):`red`,a=Op[i===`rgb-cc`?`rgb`:i]??Op.red,o=kp[i===`rgb-cc`?`rgb`:i]??kp.red,s=(r-1)/2,c=r>2?1.3:1,l=s+c-.15,u=Math.sqrt(c*c-(l-s)**2),d=`M ${-u} ${l} A ${c} ${c} 0 1 1 ${u} ${l} Z`,f=Ep(n,t),p=n&&t<=.01?.45:.82;return X(`g`,{children:[f&&X(`g`,{children:[X(`defs`,{children:X(`radialGradient`,{id:f,children:[X(`stop`,{offset:`0.2`,"stop-color":o,"stop-opacity":`0.9`}),X(`stop`,{offset:`1`,"stop-color":o,"stop-opacity":`0`})]})}),X(`circle`,{cx:0,cy:s,r:1.3+3.2*t,fill:`url(#${f})`,opacity:.35+.65*t})]}),X(`path`,{d,fill:a,"fill-opacity":p,stroke:`#00000033`,"stroke-width":.08}),i===`bicolor`&&X(`g`,{children:[X(`defs`,{children:X(`clipPath`,{id:`lc-${n??`x`}`,children:X(`path`,{d})})}),X(`rect`,{x:0,y:s-c,width:c,height:2*c,fill:Op.green,"fill-opacity":p,"clip-path":`url(#lc-${n??`x`})`})]}),t>.01&&X(`circle`,{cx:0,cy:s,r:c*.82,fill:o,opacity:Math.min(1,.25+t)}),X(`circle`,{cx:0,cy:s,r:c,fill:`url(#g-dome)`}),X(`ellipse`,{cx:-.3*c,cy:s-.4*c,rx:.3*c,ry:.17*c,fill:`#fff`,opacity:.7,transform:`rotate(-30 ${-.3*c} ${s-.4*c})`})]})}var jp={x:2.7,y:1.45},Mp=`#f2f2ee`;function Np(e,t,n){if(e.id===`lts-4801b`)return Object.fromEntries(an.map(e=>[e,n?.[on(t,e)]??0]))}function Pp({segments:e}){let t=t=>e?.[t]??0,n=e=>{let n=t(e)>.01;return{fill:n?kp.blue:Mp,stroke:n?kp.blue:`none`,"stroke-opacity":.25+.45*t(e),"stroke-width":.8}};return X(`g`,{transform:`translate(${$f.x} ${$f.y}) scale(${Zf})`,children:[X(`rect`,{width:Qf.w,height:Qf.h,rx:.4,fill:`#76797e`,stroke:`#4f5257`,"stroke-width":.25}),X(`g`,{transform:`translate(${jp.x} ${jp.y}) skewX(-10)`,children:[an.filter(e=>e!==`h`).map(e=>X(`path`,{"data-seg":e,d:Zu[e],...n(e)},e)),X(`circle`,{"data-seg":`h`,cx:7,cy:9.1,r:.6,...n(`h`)})]})]})}function Fp({glow:e,uid:t}){let n=`bg-${t??`x`}`;return X(`g`,{children:[e>.01&&t&&X(`g`,{children:[X(`defs`,{children:X(`radialGradient`,{id:n,children:[X(`stop`,{offset:`0.25`,"stop-color":`#ffc766`,"stop-opacity":`0.95`}),X(`stop`,{offset:`1`,"stop-color":`#ff9a2e`,"stop-opacity":`0`})]})}),X(`circle`,{cx:0,cy:1,r:1.6+4.2*e,fill:`url(#${n})`,opacity:.3+.7*e})]}),X(`circle`,{cx:0,cy:1,r:1.75,fill:`#8d939c`}),X(`circle`,{cx:0,cy:1,r:1.5,fill:e>.01?`#ffe39a`:`#dce6ee`,"fill-opacity":e>.01?.55+.4*e:.55,stroke:`#fff`,"stroke-opacity":.6,"stroke-width":.08}),X(`path`,{d:`M 0 0 L -0.45 0.35 L 0.45 0.65 L -0.45 1 L 0.45 1.35 L -0.45 1.65 L 0 2`,fill:`none`,stroke:e>.01?`#fff6d0`:`#59606a`,"stroke-width":.14,"stroke-linejoin":`round`}),X(`circle`,{cx:0,cy:1,r:1.5,fill:`url(#g-dome)`})]})}function Ip({def:e,params:t,rot:n}){let r=e.id===`battery-9v`,i=1.9,a=r?5.5:3.7,o=r?`9V`:`AA ${t.EMF??1.5}V`,s=(i+a)/2;return X(`g`,{children:[X(`path`,{d:`M 0 0 C 1 0 1 0 1.9 0`,class:`flying`,stroke:`#c9453b`}),X(`path`,{d:`M 0 3 C 1 3 1 3 1.9 3`,class:`flying`,stroke:`#2a2d33`}),X(`rect`,{x:i,y:-1.2,width:a-i,height:5.4,rx:.4,fill:r?`#2b3038`:`#1f2328`}),X(`rect`,{x:i,y:r?-1.2:3.2,width:a-i,height:r?1.1:1,rx:.3,fill:r?`#c9a227`:`#c28b2e`}),X(`rect`,{x:i,y:-1.2,width:a-i,height:5.4,rx:.4,fill:`url(#g-cyl)`}),X(`g`,{transform:`rotate(${-n} ${s} 1.6)`,children:X(`text`,{class:`batt-label`,x:s,y:1.6,"text-anchor":`middle`,"dominant-baseline":`central`,children:o})})]})}function Lp({def:e,params:t,rot:n,onControl:r}){let i=e.id===`panel-pot`,a=t.position??.5;return X(`g`,{children:i?X(`g`,{children:[X(`rect`,{x:-1.6,y:-.8,width:3.2,height:3.6,rx:.35,fill:`#9aa1ab`}),X(`rect`,{x:-1.6,y:-.8,width:3.2,height:3.6,rx:.35,fill:`url(#g-cyl)`}),X(up,{cx:0,cy:1,r:1.2,pos:a,rot:n,onControl:r,children:[X(`circle`,{cx:0,cy:1,r:1.25,fill:`#2d3238`,stroke:`#0e1013`,"stroke-width":.08}),X(`circle`,{cx:0,cy:1,r:1.25,fill:`url(#g-dome)`})]})]}):X(`g`,{children:[X(`rect`,{x:-1.5,y:-.8,width:3,height:3.6,rx:.3,fill:`#2a60b0`}),X(`rect`,{x:-1.5,y:-.8,width:3,height:3.6,rx:.3,fill:`url(#g-cyl)`}),X(up,{cx:0,cy:1,r:.95,pos:a,rot:n,onControl:r,children:[X(`circle`,{cx:0,cy:1,r:.98,fill:`#c9a24a`,stroke:`#6b5420`,"stroke-width":.08}),X(`circle`,{cx:0,cy:1,r:.98,fill:`url(#g-dome)`})]})]})})}function Rp({x:e,y:t,tip:n,onClick:r}){return X(op,{onClick:r,children:[X(`rect`,{x:e-.9,y:t-1.2,width:1.8,height:2.4,fill:`transparent`}),X(`circle`,{cx:e,cy:t,r:.55,fill:`#cfd3d9`,stroke:`#80868f`,"stroke-width":.06}),n!==0&&X(`line`,{x1:e,y1:t,x2:e,y2:t+n*1.05,stroke:`#8d939c`,"stroke-width":.5,"stroke-linecap":`round`}),X(`circle`,{cx:e,cy:t+n*1.05,r:n===0?.3:.42,fill:`#e8ebef`,stroke:`#80868f`,"stroke-width":.06})]})}function zp({def:e,params:t,onControl:n}){let r=e.controls[0].name,i=t[r]??e.controls[0].initial,a=e.id===`toggle-3pos`,o=a?i:i?1:-1,s=a?i>=1?-1:i+1:+!i;return X(`g`,{children:[X(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`#383d46`}),X(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`url(#g-cyl)`}),X(Rp,{x:0,y:1,tip:o,onClick:()=>n?.(r,s)})]})}function Bp({def:e,params:t,onControl:n,tactile:r}){let i=e.controls[0].name,a=(t[i]??0)>.5,o=+!!r;return X(`g`,{children:[r?X(`rect`,{x:-.5,y:-.5,width:3,height:3,rx:.3,fill:`#30343b`}):X(`rect`,{x:-1.2,y:-.7,width:2.4,height:3.4,rx:.3,fill:`#383d46`}),X(sp,{name:i,onControl:n,children:[X(`circle`,{cx:o,cy:1,r:a?.78:.88,fill:a?`#8a2a24`:`#c9453b`,stroke:`#521915`,"stroke-width":.08}),X(`circle`,{cx:o,cy:1,r:a?.78:.88,fill:`url(#g-dome)`})]})]})}function Vp({def:e,params:t,onControl:n}){let r=e.package.kind===`switch`,i=r?8:e.package.n,a=e.controls.map((e,t)=>({name:e.name,y:r?2*t+.5:t}));return X(`g`,{children:[X(`rect`,{x:-.55,y:-.65,width:3.1,height:i+.3,rx:.3,fill:`#c4332d`}),X(`rect`,{x:-.55,y:-.65,width:3.1,height:i+.3,rx:.3,fill:`url(#g-cyl)`}),X(`text`,{class:`print on`,x:1,y:-.2,"text-anchor":`middle`,"dominant-baseline":`central`,children:`ON`}),a.map((e,r)=>{let i=(t[e.name]??0)>.5;return X(op,{onClick:()=>n?.(e.name,+!i),children:[X(`rect`,{x:.2,y:e.y-.34,width:1.6,height:.68,rx:.2,fill:`#f1f1ee`}),X(`rect`,{x:i?1:.25,y:e.y-.3,width:.7,height:.6,rx:.15,fill:i?`#2f9e53`:`#555b63`}),X(`text`,{class:`print dip-n`,x:2.2,y:e.y,"text-anchor":`middle`,"dominant-baseline":`central`,children:r+1})]},e.name)})]})}function Hp({def:e,params:t,span:n}){let r=t.tol??.05,i=e.id===`resistor`?r<=.01?`#86adc8`:`#d9c29b`:e.id===`inductor`?`#2c5568`:e.id===`1n4148`?`#e9a25a`:`#23262c`,a=e.id===`resistor`?Kf[Yf(t.R??1e3,r)[0]]:e.id===`inductor`?`#b86a2a`:e.id===`1n4148`?`#17181b`:`#c3c8cf`,o=e.id===`1n4148`?.45:.62;return X(`g`,{children:[X(`path`,{class:`lead`,d:`M 0 0 Q 0.9 ${n/2} 0 ${n}`,fill:`none`}),X(`path`,{class:`lead-hi`,d:`M 0 0 Q 0.9 ${n/2} 0 ${n}`,fill:`none`}),X(`circle`,{cx:0,cy:0,r:o,fill:i}),X(`circle`,{cx:0,cy:0,r:o*.7,fill:`none`,stroke:a,"stroke-width":.14}),X(`circle`,{cx:0,cy:0,r:o,fill:`url(#g-dome)`})]})}function Up(e){let{def:t,span:n}=e;if(t.id===`speaker-8r`)return X(xp,{rot:e.rot,span:n});if(rp(t,n))return X(Hp,{def:t,params:e.params,span:n});let r=ip(t,n);return X(`g`,{children:[X(ap,{x1:0,y1:0,x2:0,y2:n}),X(`g`,{transform:r===0?void 0:`translate(0 ${r})`,children:X(Wp,{...e})})]})}function Wp(e){let{def:t}=e;return t.id===`resistor`?X(dp,{...e}):t.id===`cap-ceramic`?X(fp,{params:e.params}):t.id===`cap-film`?X(pp,{}):t.id===`cap-electrolytic`?X(mp,{}):t.id===`inductor`?X(hp,{}):t.id===`1n4148`?X(_p,{}):t.id===`ldr`?X(vp,{params:e.params,uid:e.id}):t.id===`bpw34`?X(yp,{params:e.params,rot:e.rot}):t.id===`ntc-10k`?X(bp,{}):X(gp,{})}function Gp(e){let{def:t}=e,n=t.package;switch(n.kind){case`axial`:case`radial`:return X(Up,{...e,span:e.span??n.span});case`dip`:return t.id===`lts-4801b`?X(Pp,{segments:e.segments}):X(Dp,{def:t,rot:e.rot});case`led5mm`:return X(Ap,{def:t,glow:e.glow??0,uid:e.id});case`bulb`:return X(Fp,{glow:e.glow??0,uid:e.id});case`battery`:return X(Ip,{def:t,params:e.params,rot:e.rot});case`pot3`:return X(Lp,{...e});case`dip-switch`:return X(Vp,{...e});case`switch`:return n.pins===16?X(Vp,{...e}):n.pins===4?X(Bp,{tactile:!0,...e}):t.controls[0].kind===`momentary`?X(Bp,{tactile:!1,...e}):X(zp,{...e})}}function Kp({def:e,span:t}){let n=e.package;if(n.kind===`axial`||n.kind===`radial`){let r=t??n.span;if(rp(e,r))return X(`circle`,{cx:0,cy:0,r:e.id===`1n4148`?.45:.62});let i=ip(e,r);if(e.id===`cap-electrolytic`)return X(`circle`,{cx:0,cy:1+i,r:1.45});if(e.id===`cap-ceramic`)return X(`ellipse`,{cx:0,cy:1+i,rx:.95,ry:.82});if(n.kind===`axial`){let t=np(e);return X(`rect`,{x:-.5,y:(n.span-t)/2+i,width:1,height:t,rx:.35})}}if(n.kind===`dip`&&e.id===`lts-4801b`)return X(`rect`,{x:$f.x,y:$f.y,width:$f.w,height:$f.h,rx:.15});if(n.kind===`dip`)return X(`rect`,{x:.3,y:-.55,width:1.4,height:n.pins/2+.1,rx:.1});if(n.kind===`led5mm`){let t=e.pins.length;return X(`circle`,{cx:0,cy:(t-1)/2,r:t>2?1.3:1})}let r=ep(e,t);return X(`rect`,{x:r.x+.25,y:r.y+.25,width:Math.max(.2,r.w-.5),height:Math.max(.2,r.h-.5),rx:.4})}function qp({def:e,at:t,rot:n,span:r}){return X(`g`,{transform:`translate(${t.x} ${t.y}) rotate(${n})`,children:X(Kp,{def:e,span:r})})}function Jp(e){let t=ep(e.def,e.span),n=t.x+t.w/2,r=t.y+t.h/2,i=[`part`,e.ghost?`ghost ghost-${e.ghost}`:``,e.damaged?`burnt`:``,e.selected?`selected`:``].filter(Boolean).join(` `),a=e.def.id===`lts-4801b`?[]:Object.values(ls(e.def,0,e.span));return X(`g`,{class:i,transform:`translate(${e.at.x} ${e.at.y}) rotate(${e.rot})`,"data-part":e.id,children:[X(`rect`,{class:`hit`,x:t.x,y:t.y,width:t.w,height:t.h,fill:`transparent`,onPointerDown:e.onBody}),e.warn&&!e.damaged&&X(`ellipse`,{class:`warn-halo`,cx:n,cy:r,rx:t.w*.85,ry:t.h*.85,fill:`url(#g-warn)`}),X(`g`,{class:`art`,filter:e.damaged?`url(#f-char)`:e.ghost===`bad`?`url(#f-bad)`:void 0,children:[X(Gp,{...e}),a.map(([e,t],n)=>X(`circle`,{class:`pin-dot`,cx:e,cy:t,r:.22},n))]}),e.damaged&&X(`g`,{class:`scorch`,children:[X(`ellipse`,{cx:n,cy:r,rx:t.w*.42,ry:t.h*.42,fill:`url(#g-scorch)`}),X(`path`,{d:`M ${n-.3} ${t.y-.1} q 0.5 -0.9 0 -1.6 q -0.4 -0.7 0.2 -1.3`,class:`smoke`})]}),e.selected&&X(`rect`,{class:`sel-box`,x:t.x,y:t.y,width:t.w,height:t.h,rx:.5})]})}var Yp={bench:`#24272a`,grain:`#2a2d30`,topbar:`#17191b`,board:`#f1ede2`};function Xp(e){if(e.button===1||e.button===0&&e.space)return`pan`;if(e.button!==0)return`none`;let t=e.tool===`select`&&!e.carrying;switch(e.target){case`control`:return`control`;case`panel`:return e.carrying?`bench`:`panel`;case`board`:case`part`:case`wire`:case`lead`:return t?e.target:`bench`;case`bench`:return`bench`;case`shelf`:return e.tool===`wire`&&!e.carrying?`jack`:`none`}}function Zp(e){return e===`control`||e===`none`?`nothing`:e===`jack`?`jack`:`all`}function Qp(e){if(typeof e!=`object`||!e)return!1;let t=e;return t.tagName===`INPUT`||t.tagName===`SELECT`||t.tagName===`TEXTAREA`||t.isContentEditable===!0}var $p=new Set([`BUTTON`,`A`,`SUMMARY`]),em=new Set([`button`,`link`,`menuitem`,`menuitemcheckbox`,`menuitemradio`,`checkbox`,`radio`,`switch`,`option`,`tab`]);function tm(e){if(typeof e!=`object`||!e)return!1;let t=e;if(typeof t.tagName==`string`&&$p.has(t.tagName))return!0;let n=typeof t.getAttribute==`function`?t.getAttribute(`role`):null;return typeof n==`string`&&em.has(n)}var nm=(e,t)=>e.code===`Space`&&!Qp(e.target)&&!(t&&tm(e.target)),rm=12,im=8;function am(e,t,n){let r=e.x+e.w+rm;return{x:r+t.w<=n.w-im?r:e.x-rm-t.w,y:Math.max(im,Math.min(e.y,n.h-200-t.h-im))}}function om({anchor:e,stage:t,holes:n}){let r=wc.value,i=F(null),[a,o]=N({w:280,h:240});if(ke(()=>{let e=i.current;if(!e)return;let t={w:e.offsetWidth,h:e.offsetHeight};(t.w!==a.w||t.h!==a.h)&&o(t)}),!r||!e)return null;let s=am(e,a,t);return X(`div`,{ref:i,class:`card`,style:{left:`${s.x}px`,top:`${s.y}px`},onPointerDown:e=>e.stopPropagation(),onWheel:e=>e.stopPropagation(),children:[X(`button`,{class:`dismiss`,"aria-label":`Close`,title:`Close (Esc)`,onClick:()=>{wc.value=null},children:`×`}),r.kind===`part`&&X(sm,{id:r.id,card:i}),r.kind===`wire`&&X(cm,{id:r.id}),r.kind===`board`&&X(lm,{id:r.id}),r.kind===`net`&&X(x,{children:[X(`h3`,{children:[`Net at `,r.id]}),X(`p`,{class:`muted`,children:[n,` hole`,n===1?``:`s`,` joined.`]})]})]})}function sm({id:e,card:t}){let n=G.value,r=n.parts.find(t=>t.id===e);if(!r)return null;let i=B[r.partId],a=ni(r,i,n.ideal),o=Cc.value?.warning.includes(r.id)??!1,s=i.ratings.find(e=>e.quantity===`power`),c=i.ratings.filter(e=>e!==s),l=i.controls.filter(e=>e.min!==void 0&&e.max!==void 0);return X(x,{children:[X(`h3`,{children:[i.name,` `,X(`span`,{class:`pid`,children:r.id})]}),X(Cu,{p:r}),i.params.length===0&&X(`p`,{class:`muted`,children:`No adjustable values.`}),l.map(e=>X(ku,{p:r,c:e},e.name)),s&&X(yu,{label:`Power rating`,children:lu(Zr(s,a),`W`)}),X(`div`,{class:`state ${r.damaged?`burnt`:o?`warn`:`ok`}`,children:r.damaged?`Burnt out (${i.fail===`open`?`open circuit`:`short circuit`})`:o?`Over its rating`:`Healthy`}),r.damaged&&X(`button`,{class:`replace`,onClick:()=>Y({op:`replace`,id:r.id}),children:`Replace`}),X(`div`,{class:`actions`,children:[i.params.length>0&&X(`button`,{onClick:()=>{let e=t.current?.querySelector(`input.field`);e?.focus(),e?.select()},children:`Change value`}),X(`button`,{onClick:()=>Y({op:`rotate`,id:r.id}),children:[`Rotate `,X(`kbd`,{children:`R`})]}),X(`button`,{onClick:()=>Y({op:`delete`,id:r.id}),children:[`Delete `,X(`kbd`,{children:`⌫`})]})]}),X(`details`,{class:`more`,children:[X(`summary`,{children:`More`}),c.map(e=>{let[t,n]=_u[e.quantity];return X(yu,{label:t,children:lu(Zr(e,a),n)},e.quantity)}),i.source.startsWith(`provisional`)&&X(`span`,{class:`badge-provisional`,children:`Provisional model`}),X(`p`,{class:`source`,children:i.source})]})]})}function cm({id:e}){let t=G.value.wires.find(t=>t.id===e);return t?X(x,{children:[X(`h3`,{children:[`Wire `,X(`span`,{class:`pid`,children:t.id})]}),X(yu,{label:`Colour`,children:[X(`span`,{class:`wire-swatch`,style:{background:jl[t.color]??t.color}}),` `,t.color]}),X(yu,{label:`From`,children:X(`code`,{children:t.a})}),X(yu,{label:`To`,children:X(`code`,{children:t.b})}),X(`div`,{class:`actions`,children:X(`button`,{onClick:()=>Y({op:`delete`,id:t.id}),children:[`Delete `,X(`kbd`,{children:`⌫`})]})})]}):null}function lm({id:e}){let t=G.value,n=t.boards.find(t=>t.id===e);if(!n)return null;let r=n.geometry,i=t.parts.filter(e=>Object.values(e.pins).some(e=>e.startsWith(`${n.id}/`))).length;return X(x,{children:[X(`h3`,{children:[`Board `,X(`span`,{class:`pid`,children:n.id})]}),X(yu,{label:`Kind`,children:r.preset===`pbb509`?`PBB-509`:r.preset}),X(yu,{label:`Parts on it`,children:i}),X(`div`,{class:`actions`,children:[X(`button`,{onClick:()=>Y({op:`rotateBoard`,id:n.id}),children:[`Turn sideways `,X(`kbd`,{children:`R`})]}),X(`button`,{onClick:()=>Y({op:`deleteBoard`,id:n.id}),children:[`Delete `,X(`kbd`,{children:`⌫`})]})]})]})}var um=3,dm=36,fm=40;function pm(e,t){return Math.max(1,Math.min(um,.7*e.w/t.w,(e.h-200-fm-dm)/t.h))}var mm={supply:`DC power supply`,dmm:`Multimeter`,fgen:`Function generator`,scope:`Oscilloscope`},hm=new Map;function gm({stage:e}){let t=Nc.value,n=G.value,r=t?n.instruments.find(e=>e.id===t):void 0;if(!r||r.kind===`pbb509`)return null;let i=dd[r.kind].w,a=pm(e,{w:i,h:184}),o={id:r.id,kind:r.kind,x:0,y:0,w:i,h:184,scale:1},s=Cc.value;return X(`div`,{class:`expanded`,style:{bottom:`212px`},onPointerDown:e=>e.stopPropagation(),onWheel:e=>e.stopPropagation(),children:[X(`div`,{class:`expanded-head`,children:[X(`b`,{children:`${mm[r.kind]} · ${Ad(r.id)}`}),X(`button`,{class:`expanded-close`,title:`Close (Esc)`,"aria-label":`Close`,onClick:()=>{Nc.value=null},children:`×`})]}),X(`svg`,{class:`expanded-svg`,width:i*a,height:184*a,viewBox:`0 0 ${i} 184`,children:[X(`defs`,{children:[X(Zl,{}),X(wd,{})]}),r.kind===`supply`&&X(Uf,{face:o,inst:r,live:s,plugs:hm,full:!0,onEdit:(e,t)=>Kc(e,`supply`,t)}),r.kind===`dmm`&&X(Hd,{face:o,inst:r,reading:s?.readings[r.id],wiring:!1,plugs:hm,full:!0,run:Y}),r.kind===`fgen`&&X(ef,{face:o,inst:r,plugs:hm,full:!0,onEdit:(e,t)=>Kc(e,`fgen`,t)}),r.kind===`scope`&&X(If,{face:o,inst:r,trace:s?.trace??null,ideal:n.ideal,full:!0,run:Y,onEdit:(e,t)=>Kc(e,`scope`,t)})]})]})}function _m(e,t,n){if(!n||n.kind===`board`)return null;let r=[];if(n.kind===`part`)r.push(...Object.values(e.parts.find(e=>e.id===n.id)?.pins??{}));else if(n.kind===`wire`){let t=e.wires.find(e=>e.id===n.id);t&&r.push(t.a,t.b)}else r.push(n.id);let i=new Set;for(let e of new Set(r.map(e=>t.netOf(e))))for(let n of t.members(e))i.add(n);return{parts:new Set(e.parts.filter(e=>e.id===n.id||Object.values(e.pins).some(e=>i.has(e))).map(e=>e.id)),wires:new Set(e.wires.filter(e=>e.id===n.id||i.has(e.a)||i.has(e.b)).map(e=>e.id)),terminals:i}}var vm={R:`Ω`,C:`F`,L:`H`,EMF:`V`},ym=`Rt`;function bm(e,t){let n=n=>t[n]??e.params.find(e=>e.name===n)?.nominal;for(let[e,t]of Object.entries(vm)){let r=n(e);if(r!==void 0)return lu(r,t)}let r=n(ym);if(r!==void 0)return`${lu(r,`Ω`)} pot`;let i=e.name.replace(/\s*\(.*\)\s*$/,``);return e.category===`LED`?`${i.replace(/^LED\s+/,``)} LED`:i}var xm=`virtual-lab:labels`,Sm=W((()=>{try{return localStorage.getItem(xm)===`1`}catch{return!1}})());Sm.subscribe(e=>{try{localStorage.setItem(xm,e?`1`:`0`)}catch{}});var Cm=W(!1),wm=e=>!Cm.value&&e.parts.length===0&&e.wires.length===0;function Tm({bench:e}){if(!wm(e))return null;let t=e.boards.length>0;return X(`div`,{class:`welcome-wrap`,children:X(`div`,{class:`welcome`,role:`note`,children:[X(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:()=>{Cm.value=!0},children:`×`}),X(`p`,{class:`welcome-what`,children:`A breadboard, a DC supply and two meters, simulated live by ngspice.`}),X(`ol`,{children:[X(`li`,{children:t?`Drag a part from the drawer onto the board.`:`Add a board (top left), then drag a part from the drawer onto it.`}),X(`li`,{children:[`Press `,X(`kbd`,{children:`W`}),` for a wire, then click two holes.`]}),X(`li`,{children:`Drag the red and black DMM leads onto holes to measure.`})]}),X(`div`,{class:`welcome-foot`,children:[X(`button`,{class:`tb primary`,disabled:K.value!==`connected`,onClick:()=>{Pc.value=!0},children:`Open an example`}),X(`button`,{class:`linkish`,onClick:()=>{Ic.value=!0},children:[`Shortcuts `,X(`kbd`,{children:`?`})]})]})]})})}var Em=[{preset:`full830`,label:`full830`},{preset:`half400`,label:`half400`},{preset:`pbb509`,label:`PBB-509`}],Dm=1.0015,Om=1.25,km=.3,Am={top:70,right:36,bottom:220,left:36},jm={minX:0,minY:0,maxX:66,maxY:40},Mm=3,Nm=1.1,Pm=.6,Fm=1.7,Im=6;function Lm(e,t){let n=Tl(t),r=Rm(e);if(!r)return{x:-n.minX,y:-n.minY};let i=e.boards.reduce((e,t)=>es(t).maxX>es(e).maxX?t:e);return{x:r.maxX+Im-n.minX,y:i.y}}function Rm(e){let t=null;for(let n of e.boards){let e=Tl(n.geometry);for(let r of[{x:e.minX,y:e.minY},{x:e.maxX,y:e.maxY}]){let e=Vo(n,r);t=t?{minX:Math.min(t.minX,e.x),minY:Math.min(t.minY,e.y),maxX:Math.max(t.maxX,e.x),maxY:Math.max(t.maxY,e.y)}:{minX:e.x,minY:e.y,maxX:e.x,maxY:e.y}}}return t}var zm=300;function Bm(e,t){return new Map([...e].map(([e,n])=>[e,Ro(n,t)]))}function Vm({children:e}){let t=G.value,n=Cc.value,r=Tc.value,i=wc.value,a=q.value,o=Dc.value,s=K.value===`connected`,c=F(null),[l,u]=N({x:80,y:80,k:12}),[d,f]=N(null),[p,m]=N(null),[h,g]=N(!1),_=F(!1),[v,y]=N(!1),[b,S]=N(null),C=F(null),ee=F(null),w=F(null),T=F(!1),E=F(null),[te,ne]=N(null),re=F(null),[ie,ae]=N(null),[D,oe]=N({w:800,h:600}),se=F(null),[O,ce]=N(null),[le,ue]=N(!1),[de,k]=N(!1),fe=I(()=>O?{...t,boards:t.boards.map(e=>e.id===O.id?{...e,x:O.x,y:O.y}:e)}:t,[t,O]),pe=I(()=>{let e=O&&fe.boards.find(e=>e.id===O.id);return e?ns(fe.boards,e)!==null:!1},[fe,O]),me=(e=>e.boards.map(e=>{let t=e.geometry;return`${e.id}:${t.preset}:${t.rows}:${t.railsPerSide}:${t.splitRails}:${e.x},${e.y},${e.rotation}`}).join(`|`))(fe),he=t.instruments.map(e=>`${e.id}:${e.kind}`).join(`|`),A=I(()=>fe.boards.flatMap(e=>Si(e.id,e.geometry).map(t=>({...t,...Vo(e,t)}))),[me]),ge=I(()=>Fl(fe),[me]),_e=I(()=>md(t,D),[he,D.w,D.h]),ve=I(()=>gd(t,_e),[_e]),ye=I(()=>Bm(ve,l),[ve,l]),be=I(()=>new Set(ye.keys()),[ye]),j=I(()=>new Map([...ge,...ye]),[ge,ye]),M=I(()=>[...j].filter(([e])=>e.includes(`/post:`)||ye.has(e)),[j,ye]),xe=I(()=>Ui(t,Ha(t)),[t]),Se=I(()=>_m(t,xe,i),[t,xe,i]),Ce=d?xe.netOf(d):null,we=I(()=>new Set(Ce?xe.members(Ce):[]),[xe,Ce]),Te=I(()=>new Map(t.parts.flatMap(e=>Object.entries(e.pins).map(([t,n])=>[n,`${e.id}#${t}`]))),[t.parts]),Ee=e=>t.boards.find(t=>e.startsWith(`${t.id}/`));P(()=>{});let De=()=>{let e=c.current?.getBoundingClientRect();return{w:e?.width??800,h:e?.height??600}},Oe=()=>{let e=De();oe(t=>t.w===e.w&&t.h===e.h?t:e)},ke=wm(t),Ae=()=>{let e=ke?{...Am,right:Am.right+388}:Am;u(Ho(Rm(t)??jm,De(),e))},je=()=>{Ne.current=!1,Ae()},Me=e=>{Ne.current=!0,u(t=>Bo(t,{x:D.w/2,y:Math.max(0,D.h-200)/2},e))},Ne=F(!1);P(Ae,[t.boards.length,he]),P(()=>{jc.value>0&&je()},[jc.value]);let Pe=Cm.value;P(()=>{Pe&&!Ne.current&&Ae()},[Pe]);let Fe=F(Ae);Fe.current=Ae,P(()=>{let e=c.current;if(!e)return;Oe();let t=new ResizeObserver(()=>{Oe(),Ne.current||Fe.current()});return t.observe(e),()=>t.disconnect()},[]),P(()=>{let e=c.current;if(!e)return;let t=t=>{if(t.preventDefault(),t.target instanceof Element&&t.target.closest(`.shelf`))return;let n=e.getBoundingClientRect();Ne.current=!0,u(e=>Bo(e,{x:t.clientX-n.left,y:t.clientY-n.top},Dm**-Uo(t,n.height)))};return e.addEventListener(`wheel`,t,{passive:!1}),()=>e.removeEventListener(`wheel`,t)},[]),P(()=>{let e=!1,t=e=>{_.current=e,y(e)},n=t=>{let n=t.target;e=n instanceof Element&&n.matches(`:focus-visible`)},r=()=>{e=!1},i=n=>{n.code===`Space`&&(_.current||nm(n,e))&&(n.preventDefault(),_.current||t(!0))},a=e=>{e.code===`Space`&&_.current&&(e.preventDefault(),t(!1))},o=()=>t(!1);return window.addEventListener(`focusin`,n,!0),window.addEventListener(`pointerdown`,r,!0),window.addEventListener(`keydown`,i),window.addEventListener(`keyup`,a),window.addEventListener(`blur`,o),()=>{window.removeEventListener(`focusin`,n,!0),window.removeEventListener(`pointerdown`,r,!0),window.removeEventListener(`keydown`,i),window.removeEventListener(`keyup`,a),window.removeEventListener(`blur`,o)}},[]),P(()=>{let e=()=>{ee.current=null,q.value&&!q.value.sticky&&(q.value=null)};return window.addEventListener(`pointerup`,e),()=>window.removeEventListener(`pointerup`,e)},[]);let Ie=e=>{let t=c.current.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},Le=(e,t)=>{let n=null,r=zo(e,A,Pm);r&&(n={terminal:Te.get(r.id)??r.id,at:r,d:Math.hypot(r.x-e.x,r.y-e.y)});for(let[r,i]of M){if(t&&r.startsWith(`${t}/`))continue;let a=Math.hypot(i.x-e.x,i.y-e.y);a<=Fm&&(!n||a<n.d)&&(n={terminal:r,at:i,d:a})}return n},L=I(()=>{if(!a||!b)return null;let e=a.grab??{x:0,y:0},n={x:b.x-e.x,y:b.y-e.y},r=zo(n,A,Nm),i=a.moveId?t.parts.find(e=>e.id===a.moveId):void 0;if(!r)return{at:n,rot:a.rotation,ok:!1,error:null,cmd:null};let o=i?{op:`move`,id:i.id,pin1:r.id}:{op:`addPart`,partId:a.partId,pin1:r.id,rotation:a.rotation},s=js(t,o,()=>.5),c=Ee(r.id);return{at:r,rot:((i?i.rotation:a.rotation)+(c?.rotation??0))%360,ok:`bench`in s,error:`error`in s?s.error:null,cmd:o}},[a,b,t,A]),Re=e=>!(e instanceof Element)||e.closest(`.hole, .hole-lit, .hole-halo, .post`)?null:e.closest(`[data-board]`)?.getAttribute(`data-board`)??null,ze=e=>e instanceof Element?e.closest(`.ctl, .pn-ctl, .pn-type`)?`control`:e.closest(`[data-part]`)?`part`:e.closest(`.wire-hit`)?`wire`:e.closest(`.lead-tip`)?`lead`:e.closest(`.shelf`)?`shelf`:Re(e)?`board`:`bench`:`bench`,Be=(e,t)=>Xp({button:e.button,space:_.current,target:t,tool:Tc.value,carrying:q.value!==null}),Ve=(e,t)=>{let n=Ie(e);C.current={sx:n.x,sy:n.y,vx:l.x,vy:l.y,moved:!1,only:t},c.current.setPointerCapture(e.pointerId)},He=e=>{let t=Be(e,ze(e.target));w.current=t,t===`pan`&&(e.stopPropagation(),e.preventDefault(),Ve(e,!0))},Ue=e=>{let n=Be(e,ze(e.target)),r=n===`board`?Re(e.target):null,i=r?t.boards.find(e=>e.id===r):void 0;if(i){let t=Ie(e);wc.value={kind:`board`,id:i.id},se.current={id:i.id,sx:t.x,sy:t.y,bx:i.x,by:i.y,moved:!1},c.current.setPointerCapture(e.pointerId)}else(n===`bench`||n===`pan`)&&Ve(e,n===`pan`)},We=(e,n)=>is(t.boards,e.id,{x:e.bx+(n.x-e.sx)/l.k,y:e.by+(n.y-e.sy)/l.k}),Ge=e=>t=>{if(Be(t,`part`)!==`part`)return;t.stopPropagation();let n=Ie(t);wc.value={kind:`part`,id:e.id},T.current=!0,ee.current={part:e,sx:n.x,sy:n.y},c.current.setPointerCapture(t.pointerId)},Ke=(e,t,n)=>{if(Be(n,`lead`)!==`lead`)return;n.stopPropagation();let r=Ie(n);E.current={dmm:e,color:t,sx:r.x,sy:r.y,moved:!1},c.current.setPointerCapture(n.pointerId)},qe=(e,t,n,r)=>{if(Be(r,`lead`)!==`lead`)return;r.stopPropagation();let i=Ie(r);re.current={id:e,ch:t,end:n,sx:i.x,sy:i.y,moved:!1},c.current.setPointerCapture(r.pointerId)},Je=e=>{let n=Ie(e),r=se.current;if(r){if(!r.moved&&Math.hypot(n.x-r.sx,n.y-r.sy)<Mm)return;r.moved=!0,f(null),ce({id:r.id,...We(r,n)});return}let i=E.current;if(i){if(!i.moved&&Math.hypot(n.x-i.sx,n.y-i.sy)<Mm)return;i.moved=!0,f(null),ne({dmm:i.dmm,lead:i.color,at:Ro(n,l)});return}let a=re.current;if(a){if(!a.moved&&Math.hypot(n.x-a.sx,n.y-a.sy)<Mm)return;a.moved=!0,f(null),ae({id:a.id,ch:a.ch,end:a.end,at:Ro(n,l)});return}let o=ee.current;if(o&&!q.value){if(Math.hypot(n.x-o.sx,n.y-o.sy)<Mm)return;let e=Il(t,j,`${o.part.id}#${B[o.part.partId].pins[0]}`),r=Ro(n,l);q.value={partId:o.part.partId,rotation:o.part.rotation,sticky:!1,moveId:o.part.id,grab:e?{x:r.x-e.x,y:r.y-e.y}:{x:0,y:0}},f(null)}let s=C.current;if(s){if(!s.moved&&Math.hypot(n.x-s.sx,n.y-s.sy)<Mm)return;s.moved||(s.moved=!0,Ne.current=!0,g(!0),f(null)),u(e=>({...e,x:s.vx+n.x-s.sx,y:s.vy+n.y-s.sy}));return}let c=Ro(n,l);(q.value||Dc.value)&&S(c);let d=q.value||n.y>=D.h-200?null:zo(c,A);f(e=>e===(d?.id??null)?e:d?.id??null)},Ye=e=>{let t=w.current;w.current=null;let n=C.current;if(C.current=null,g(!1),ee.current=null,c.current?.hasPointerCapture(e.pointerId)&&c.current.releasePointerCapture(e.pointerId),n?.only)return;let r=se.current;if(r){se.current=null,ce(null);let t=We(r,Ie(e));if(r.moved&&(t.x!==r.bx||t.y!==r.by))Y({op:`moveBoard`,id:r.id,at:t});else if(!r.moved&&Tc.value===`select`){let t=Xe(Ro(Ie(e),l));t&&(wc.value={kind:`net`,id:t})}return}let i=E.current;if(i){E.current=null,ne(null),i.moved&&Y({op:`setLead`,id:i.dmm,lead:i.color,to:Le(Ro(Ie(e),l),i.dmm)?.terminal??null});return}let a=re.current;if(a){re.current=null,ae(null),a.moved&&Y({op:`setProbe`,id:a.id,ch:a.ch,end:a.end,to:Le(Ro(Ie(e),l))?.terminal??null});return}let o=Zp(t);if(o===`nothing`)return;let s=q.value;if(s){if(T.current=!1,n?.moved)return;if(L?.ok&&L.cmd){if(Y(L.cmd)===null){if(L.cmd.op===`addPart`){let e=G.value.parts[G.value.parts.length-1];e&&(wc.value={kind:`part`,id:e.id})}q.value=null;return}}else L?.error&&J(`error`,L.error);s.sticky||(q.value=null);return}if(n?.moved){T.current=!1;return}let u=Ro(Ie(e),l);if(Tc.value===`wire`){let e=Le(u);if(!e||o===`jack`&&!ye.has(e.terminal))return;if(Dc.value===null){Dc.value=e.terminal,S(u);return}if(e.terminal===Dc.value){Dc.value=null;return}Y({op:`wire`,a:Dc.value,b:e.terminal,color:Ec.value})===null&&(Dc.value=null);return}if(T.current){T.current=!1;return}let d=Xe(u);wc.value=d?{kind:`net`,id:d}:null},Xe=e=>{let t=zo(e,A,km);return t&&!Te.has(t.id)?t.id:null},Ze=e=>{Y({op:`addBoard`,preset:e,at:Lm(t,gi(e))})},Qe=e=>Y({op:`addBoard`,preset:`custom`,geometry:e,at:Lm(t,e)}),$e=d?j.get(d):void 0,et=$e?A.filter(e=>we.has(e.id)).length:0,tt=$e?Lo($e,l):null,nt=r===`wire`&&b?Le(b):null,rt=o?Il(t,j,o):void 0,it=a?.moveId??null,at=it&&L?it:``,ot=I(()=>X(`g`,{class:`shadows`,filter:`url(#b-sh)`,children:t.parts.map(e=>{let n=B[e.partId],r=n&&Il(t,j,`${e.id}#${n.pins[0]}`);if(!n||!r||e.id===at)return null;let i=Ee(e.pins[n.pins[0]]);return X(qp,{def:n,at:r,rot:(e.rotation+(i?.rotation??0))%360,span:e.span},e.id)})}),[t.parts.map(e=>`${e.id}:${e.partId}:${e.pins[B[e.partId]?.pins[0]??``]??``}:${e.rotation}:${e.span??``}`).join(`|`)+`#${fe.boards.map(e=>`${e.id}:${e.x}:${e.y}:${e.rotation}`).join(`|`)}#${at}`]),st=a?B[a.partId]:void 0,ct=a?.moveId?t.parts.find(e=>e.id===a.moveId):void 0,lt=a&&st?ct?.params??Es(st):{},ut=L&&b?Lo(L.at,l):null,dt=te?Le(te.at,te.dmm):null,ft=t.instruments.filter(e=>e.kind===`dmm`),pt=r===`wire`,mt=Mc.value,ht={meters:ft,points:j,rests:new Map(ft.flatMap(e=>[`red`,`black`].flatMap(t=>{let n=ve.get(`${e.id}/${t===`red`?e.redJack:`COM`}`);return n?[[`${e.id}/${t}`,Ro(yd(n,`lead`),l)]]:[]}))),hot:mt,tipOf:e=>Il(t,j,e),dragging:te&&dt?{...te,at:dt.at}:te,onGrab:Ke},gt=ie?Le(ie.at):null,_t={scopes:t.instruments.filter(e=>e.kind===`scope`),inputs:new Map([..._e.values()].filter(e=>e.kind===`scope`).map(e=>[e.id,_d(e).map(e=>Ro(e,l))])),rest:(e,t)=>Ro(yd(Lo(e,l),t),l),hot:mt,tipOf:e=>Il(t,j,e),dragging:ie&&gt?{...ie,at:gt.at}:ie,onGrab:qe},vt=new Map(t.wires.flatMap(e=>[e.a,e.b].filter(e=>ye.has(e)).map(t=>[t,jl[e.color]??e.color]))),yt=`translate(${l.x} ${l.y}) scale(${l.k})`,bt=e=>(B[e.partId]?.pins??[]).flatMap(n=>{let r=Il(t,j,`${e.id}#${n}`);return r?[Lo(r,l)]:[]}),xt=e=>e&&e.x+e.w>0&&e.x<D.w&&e.y+e.h>0&&e.y<D.h-200?e:null,St=null;if(i?.kind===`part`){let e=t.parts.find(e=>e.id===i.id);St=e?Hm(bt(e),l.k*.8):null}else if(i?.kind===`wire`){let e=t.wires.find(e=>e.id===i.id);St=e?Hm([e.a,e.b].flatMap(e=>{let n=Il(t,j,e);return n?[Lo(n,l)]:[]}),6):null}else if(i?.kind===`board`)St=Hm(A.filter(e=>e.id.startsWith(`${i.id}/`)).map(e=>Lo(e,l)),l.k);else if(i?.kind===`net`){let e=j.get(i.id);St=e?Hm([Lo(e,l)],8):null}St=xt(St);let Ct=i?.kind===`net`&&Se?A.filter(e=>Se.terminals.has(e.id)).length:0,wt=e=>{let t=bt(e);if(t.length===0||!B[e.partId])return null;let n=t.reduce((e,t)=>e+t.x,0)/t.length,r=Math.min(...t.map(e=>e.y));return{id:e.id,x:n,y:r,label:bm(B[e.partId],e.params)}},Tt=p?t.parts.find(e=>e.id===p):void 0,Et=Tt&&(i?.kind!==`part`||i.id!==Tt.id)?wt(Tt):null,Dt=Sm.value?t.parts.flatMap(e=>{let t=wt(e);return t&&t.y<D.h-200?[{...t,y:t.y-Math.max(10,l.k*.9)}]:[]}):[];return X(`div`,{class:`bench${r===`wire`?` tool-wire`:``}${a?` carrying`:``}`,children:[X(`svg`,{ref:c,class:`bench-svg${h?` panning`:``}${v?` space`:``}`,"data-detail":Wo(l.k),onPointerDownCapture:He,onPointerDown:Ue,onPointerMove:Je,onPointerUp:Ye,onPointerLeave:()=>{!C.current&&!ee.current&&(f(null),S(null))},children:[X(`defs`,{children:[X(`pattern`,{id:`grain`,width:4,height:4,patternUnits:`userSpaceOnUse`,children:[X(`rect`,{width:3,height:4,fill:Yp.bench}),X(`rect`,{x:3,width:1,height:4,fill:Yp.grain})]}),X(`radialGradient`,{id:`bench-light`,cx:`0.4`,cy:`0`,r:`0.75`,children:[X(`stop`,{offset:`0`,"stop-color":`#fff`,"stop-opacity":`0.07`}),X(`stop`,{offset:`1`,"stop-color":`#fff`,"stop-opacity":`0`})]}),X(Zl,{}),X(wd,{}),X(`filter`,{id:`shadow`,x:`-10%`,y:`-10%`,width:`120%`,height:`125%`,children:X(`feDropShadow`,{dx:`0`,dy:`0.35`,stdDeviation:`0.55`,"flood-color":`#1b1f27`,"flood-opacity":`0.28`})})]}),X(`rect`,{class:`bench-bg`,width:`100%`,height:`100%`,fill:`url(#grain)`}),X(`rect`,{width:`100%`,height:Math.max(0,D.h-200),fill:`url(#bench-light)`}),X(`g`,{transform:yt,children:[fe.boards.map(e=>X(Al,{placement:e,lit:[...new Set([...we,...Se?.terminals??[]])].filter(t=>t.startsWith(`${e.id}/`)),focus:Se?.terminals??null,litPost:d,onPost:e=>{C.current||f(e)},selected:i?.kind===`board`&&i.id===e.id,blocked:O?.id===e.id&&pe},e.id)),t.instruments.map(e=>{let t=e.kind===`pbb509`?fe.boards.find(t=>t.id===e.board):void 0;return e.kind===`pbb509`&&t?X(Pu,{inst:e,placement:t,live:n,onEdit:(e,t)=>Kc(e,`pbb509`,t)},e.id):null}),ot,t.parts.map(e=>{let r=B[e.partId],a=Il(t,j,`${e.id}#${r.pins[0]}`);if(!r||!a||it===e.id&&L)return null;let o=Ee(e.pins[r.pins[0]]);return X(`g`,{class:Se&&!Se.parts.has(e.id)?`dim`:void 0,onPointerEnter:()=>m(e.id),onPointerLeave:()=>m(t=>t===e.id?null:t),children:X(Jp,{id:e.id,def:r,params:e.params,damaged:e.damaged,at:a,rot:(e.rotation+(o?.rotation??0))%360,span:e.span,glow:n?.glow[e.id]??0,segments:Np(r,e.id,n?.glow),warn:n?.warning.includes(e.id)??!1,selected:i?.kind===`part`&&i.id===e.id,onBody:Ge(e),onControl:(t,n)=>Gc(e.id,t,n)})},e.id)}),X(Wl,{bench:t,points:j,jacks:be,selected:i?.kind===`wire`?i.id:null,interactive:r===`select`&&!a,hot:mt,lit:Se?.wires??null,onSelect:e=>{wc.value={kind:`wire`,id:e},T.current=!0}}),X(Yl,{layer:`cables`,...ht}),X(Ju,{layer:`cables`,..._t})]}),Sm.value&&X(Um,{tags:Dt}),X(Wf,{bench:t,faces:_e,stage:D,live:n,plugs:vt,wiring:pt,run:Y,onSupply:(e,t)=>Kc(e,`supply`,t),onScope:(e,t)=>Kc(e,`scope`,t),onFgen:(e,t)=>Kc(e,`fgen`,t)}),X(`g`,{transform:yt,children:[X(Yl,{layer:`tips`,...ht}),X(Ju,{layer:`tips`,..._t}),dt&&X(`circle`,{class:`wire-target`,cx:dt.at.x,cy:dt.at.y,r:.7}),gt&&X(`circle`,{class:`wire-target`,cx:gt.at.x,cy:gt.at.y,r:.7}),nt&&X(`circle`,{class:`wire-target`,cx:nt.at.x,cy:nt.at.y,r:.55}),rt&&X(`circle`,{class:`wire-target wire-from`,cx:rt.x,cy:rt.y,r:.62}),X(Gl,{draft:rt&&b?{from:rt,to:nt?.at??b,color:Ec.value}:null}),L&&st&&X(Jp,{def:st,params:lt,damaged:!1,at:L.at,rot:L.rot,span:ct?.span,ghost:L.ok?`ok`:`bad`})]})]}),X(Tm,{bench:t}),Et&&!a&&!C.current&&X(`div`,{class:`tip`,style:{left:`${Et.x+14}px`,top:`${Et.y+14}px`},children:[X(`b`,{children:Et.id}),` · `,X(`span`,{children:Et.label})]}),$e&&tt&&!a&&!Et&&X(`div`,{class:`tip`,style:{left:`${tt.x+14}px`,top:`${tt.y+14}px`},children:[X(`b`,{children:d}),` `,X(`span`,{children:[et,` hole`,et===1?``:`s`,` on this net`]})]}),L&&!L.ok&&L.error&&ut&&X(`div`,{class:`tip tip-bad`,style:ut.x+16+zm>De().w?{left:`${ut.x-16}px`,top:`${ut.y+16}px`,transform:`translateX(-100%)`}:{left:`${ut.x+16}px`,top:`${ut.y+16}px`},children:L.error}),X(`div`,{class:`bench-top`,children:[X(`div`,{class:`toolbar`,children:[X(`span`,{class:`menu`,children:[X(`button`,{class:de?`on`:``,disabled:!s,"aria-expanded":de,"aria-haspopup":`menu`,onClick:()=>k(!de),children:`Add board ▾`}),de&&s&&X(x,{children:[X(`div`,{class:`menu-backdrop`,onPointerDown:()=>k(!1)}),X(`ul`,{class:`menu-list add-list`,role:`menu`,children:[Em.map(e=>X(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{k(!1),Ze(e.preset)},onKeyDown:t=>{t.key===`Enter`&&(k(!1),Ze(e.preset))},children:X(`b`,{children:e.label})},e.preset)),X(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{k(!1),ue(!0)},onKeyDown:e=>{e.key===`Enter`&&(k(!1),ue(!0))},children:X(`b`,{children:`Custom…`})})]})]})]}),X(`span`,{class:`toolbar-sep`}),X(`button`,{class:r===`select`?`on`:``,onClick:()=>{Tc.value=`select`,Dc.value=null},children:`Select`}),X(`button`,{class:r===`wire`?`on`:``,onClick:()=>{Tc.value=`wire`,wc.value=null},children:`Wire`}),r===`wire`&&Object.entries(jl).map(([e,t])=>X(`button`,{class:`swatch${Ec.value===e?` on`:``}`,title:e,style:{background:t},onClick:()=>{Ec.value=e}},e)),X(`span`,{class:`toolbar-sep`}),X(`button`,{onClick:je,title:`Fit (F)`,children:`Fit`}),X(`button`,{class:`zoom`,onClick:()=>Me(Om),title:`Zoom in`,"aria-label":`Zoom in`,children:`+`}),X(`button`,{class:`zoom`,onClick:()=>Me(1/Om),title:`Zoom out`,"aria-label":`Zoom out`,children:`−`})]}),le&&s&&X(Gf,{onAdd:Qe,onClose:()=>ue(!1)}),e]}),X(om,{anchor:St,stage:D,holes:Ct}),X(gm,{stage:D})]})}function Hm(e,t){if(e.length===0)return null;let n=e.map(e=>e.x),r=e.map(e=>e.y),i=Math.min(...n)-t,a=Math.min(...r)-t;return{x:i,y:a,w:Math.max(...n)+t-i,h:Math.max(...r)+t-a}}function Um({tags:e}){return X(`g`,{class:`part-labels`,"aria-hidden":`true`,children:e.map(e=>X(`text`,{x:e.x,y:e.y,"text-anchor":`middle`,children:e.label},e.id))})}var Wm=`virtual-lab:autosave`,Gm=1e3;function Km(e,t,n){if(!e)return!1;try{return e.setItem(Wm,JSON.stringify({text:t,at:n})),!0}catch{return!1}}function qm(e){if(!e)return null;try{let t=e.getItem(Wm);if(t===null)return null;let n=JSON.parse(t);return typeof n?.text!=`string`||typeof n.at!=`number`?null:(Hi(n.text),{text:n.text,at:n.at})}catch{return null}}function Jm(e,t){if(!e)return!1;try{let n=Hi(e.text);return(n.parts.length>0||n.wires.length>0)&&Pi(n)!==Pi(t)}catch{return!1}}var Ym=W(null),Xm=()=>{try{return localStorage}catch{return null}};function Zm(){let e=!1,t=null,n,r=rc(()=>{let r=G.value;if(K.value!==`connected`)return;let i=Pi(r);if(!e){e=!0;let n=qm(Xm());if(Jm(n,r)){Ym.value=n,t=i;return}}Ym.peek()&&i===t||(clearTimeout(n),n=setTimeout(()=>{Km(Xm(),i,Date.now())},Gm))});return()=>{r(),clearTimeout(n)}}function Qm(){Ym.value=null,Km(Xm(),Pi(G.value),Date.now())}var $m=2e3,eh={drops:3,withinMs:6e4};async function th(e,t){let n=[],r=!0;for(;;){try{let{transport:i,ended:a}=await e();if(t.attach(i),t.status(`connected`),r&&(r=!1,t.first?.()),await a===`taken`){t.status(`taken`),await t.reclaimed(),t.status(`connecting`);continue}if(t.cap){let e=Date.now();for(n.push(e);n[0]<=e-t.cap.withinMs;)n.shift();if(n.length>=t.cap.drops){t.status(`stopped`);return}}t.status(`disconnected`)}catch{}await new Promise(e=>setTimeout(e,$m))}}function nh(e,t){let n=new URLSearchParams(e).get(`engine`);return n===`wasm`||n===`server`?n:t===`wasm`?`wasm`:`server`}var rh=e=>new Date(e).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`});function ih(){let e=Ym.value;return e?X(`div`,{class:`banner banner-info banner-restore`,role:`status`,children:[X(`span`,{children:[`Your last bench from `,rh(e.at),` was kept in this browser.`]}),X(`button`,{class:`tb primary`,onClick:()=>{nl(e.text)===null&&(Ym.value=null)},children:`Restore`}),X(`button`,{class:`tb`,onClick:Qm,children:`Discard`})]}):null}var ah=46;function oh({def:e}){let t=ep(e),n=Math.min(ah/t.w,ah/t.h)*.92,r=t.w*n,i=t.h*n;return X(`svg`,{class:`preview`,width:ah,height:ah,viewBox:`0 0 ${ah} ${ah}`,children:X(`g`,{transform:`translate(${(ah-r)/2-t.x*n} ${(ah-i)/2-t.y*n}) scale(${n})`,children:X(Jp,{def:e,params:Es(e),damaged:!1,at:{x:0,y:0},rot:0})})})}function sh(e,t){return e.filter(e=>!t.some(t=>t.name===e.name))}var ch=sh($r,Qr),lh=`Drag onto a board, or click and then click a hole`;function uh(e){return t=>{t.button===0&&K.value===`connected`&&(t.preventDefault(),q.value={partId:e,rotation:0,sticky:!1})}}var dh=[`Op-amp`,`Comparator`,`Timer`,`Logic`,`Microcontroller`,`Transistor`],fh=e=>e.id.startsWith(`cap-`),ph=e=>e.id===`inductor`,mh=[{key:`R`,label:`Resistors and pots`,match:e=>e.category===`Passive`&&!fh(e)&&!ph(e)},{key:`C`,label:`Capacitors`,match:fh},{key:`L`,label:`Inductors`,match:ph},{key:`D`,label:`Diodes`,match:e=>e.category===`Diode`},{key:`LED`,label:`LEDs and lamps`,match:e=>e.category===`LED`||e.category===`Lamp`||e.category===`Display`},{key:`IC`,label:`Chips`,match:e=>dh.includes(e.category)},{key:`SW`,label:`Switches`,match:e=>e.category===`Switch`},{key:`More`,label:`Sources, sensors and more`,match:e=>!mh.some(t=>t.key!==`More`&&t.match(e))}],hh=Object.values(B),gh=e=>mh.find(t=>t.key===e);function _h(e){let t=gh(e);return t?hh.filter(t.match):[]}var vh=e=>t=>[t.name,t.id,t.category].some(t=>t.toLowerCase().includes(e));function yh(e){let t=e.trim().toLowerCase();return t?hh.filter(vh(t)):[]}function bh({d:e,armed:t,onPicked:n}){return X(`div`,{class:`item${t?` armed`:``}`,title:`${e.source}\n\n${lh}`,onPointerDown:uh(e.id),onPointerUp:()=>{q.value?.partId!==e.id||q.value.moveId||(q.value={...q.value,sticky:!0},n())},children:[X(oh,{def:e}),X(`span`,{class:`name`,children:e.name})]})}function xh({d:e}){return X(`div`,{class:`item pending`,title:e.reason,children:[X(`span`,{class:`preview`}),X(`span`,{class:`name`,children:[e.name,X(`small`,{children:`model pending`})]})]})}var Sh=`search`;function Ch(){let e=q.value&&!q.value.moveId?q.value.partId:null,[t,n]=N(null),[r,i]=N(!1),[a,o]=N(``),s=F(null);P(()=>{t===Sh&&s.current?.focus()},[t]);let c=()=>{n(null),i(!1)},l=e=>{r||n(e)},u=e=>{t===e&&r?c():(n(e),i(!0))},d=t&&t!==Sh?gh(t):void 0,f=a.trim().toLowerCase();return X(`aside`,{class:`drawer`,onPointerLeave:()=>{(!r||e)&&c()},children:[X(`nav`,{class:`rail`,"aria-label":`Parts`,children:[mh.map(e=>X(`button`,{class:`rail-btn${t===e.key?` on`:``}`,title:e.label,"aria-expanded":t===e.key,onPointerEnter:()=>l(e.key),onClick:()=>u(e.key),children:e.key},e.key)),X(`button`,{class:`rail-btn rail-search${t===Sh?` on`:``}`,title:`Search parts`,"aria-label":`Search parts`,"aria-expanded":t===Sh,onPointerEnter:()=>l(Sh),onClick:()=>u(Sh),children:`⌕`})]}),t&&X(`div`,{class:`flyout`,children:[d&&X(x,{children:[X(`div`,{class:`panel-title`,children:d.label}),X(`div`,{class:`drawer-scroll`,children:[_h(d.key).map(t=>X(bh,{d:t,armed:e===t.id,onPicked:c},t.id)),Qr.filter(d.match).map(e=>X(xh,{d:e},e.id))]})]}),t===Sh&&X(x,{children:[X(`input`,{ref:s,class:`part-search`,type:`search`,placeholder:`Search parts`,value:a,onInput:e=>o(e.target.value),onKeyDown:e=>{e.key===`Escape`&&c()}}),X(`div`,{class:`drawer-scroll`,children:[yh(a).map(t=>X(bh,{d:t,armed:e===t.id,onPicked:c},t.id)),f&&Qr.filter(vh(f)).map(e=>X(xh,{d:e},e.id)),f&&yh(a).length===0&&X(`p`,{class:`muted none`,children:[`No part matches “`,a.trim(),`”.`]}),X(`section`,{class:`later`,children:[X(`h3`,{children:`Coming later`}),ch.map(e=>X(`div`,{class:`item planned`,title:`${e.category}: needs ${e.needs}`,children:X(`span`,{class:`name`,children:[e.name,X(`small`,{children:e.needs})]})},e.name))]})]})]})]})]})}var wh=[],Th={},Eh=[...[{file:`lab1_220.bench.json`,title:`Lab 1 220 Ω`,note:`set the supply to about 1, 2 and 5 V; read V and I each time and work out R`,text:`{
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
`}].map(e=>({...e,note:Th[e.file]??e.note})),...wh],Dh=(e,t,n)=>({op:`addBoard`,preset:e,at:{x:t,y:n}}),$=(e,t,n=0)=>({op:`addPart`,partId:e,pin1:t,rotation:n}),Oh=(e,t,n)=>({op:`wire`,a:e,b:t,color:n}),kh={parts:[Dh(`half400`,6,6),Dh(`half400`,36,6),$(`battery-9v`,`B1/4j`),$(`resistor`,`B1/4g`),$(`led-red`,`B1/8h`),Oh(`B1/9i`,`B1/7i`,`black`),{op:`setParam`,id:`R1`,name:`R`,value:470},$(`resistor`,`B1/12b`),$(`resistor`,`B1/12d`),{op:`setParam`,id:`R2`,name:`R`,value:4700},{op:`setParam`,id:`R3`,name:`tol`,value:.01},{op:`setParam`,id:`R3`,name:`R`,value:1e4},$(`cap-ceramic`,`B1/12g`),$(`cap-film`,`B1/12i`),$(`cap-electrolytic`,`B1/20b`),$(`1n4001`,`B1/20e`),$(`inductor`,`B1/20g`),$(`1n4007`,`B1/20i`),Oh(`B1/16a`,`B1/20a`,`yellow`),$(`battery-aa`,`B2/4j`),$(`bulb`,`B2/4g`),Oh(`B2/6i`,`B2/7i`,`blue`),$(`led-red`,`B2/11a`),$(`led-yellow`,`B2/11d`),$(`led-green`,`B2/11g`),$(`led-blue`,`B2/11j`),$(`led-white`,`B2/15a`),$(`led-rgb-cc`,`B2/15d`),$(`led-bicolor`,`B2/15g`),$(`trimmer`,`B2/19b`),$(`panel-pot`,`B2/19g`),$(`toggle-spst`,`B2/23a`),$(`toggle-spdt`,`B2/23d`),$(`toggle-3pos`,`B2/23g`),$(`pushbutton`,`B2/23j`),$(`tactile`,`B2/26a`),$(`dip-switch-4`,`B2/26e`)],boards:[Dh(`full830`,0,0),Dh(`pbb509`,30,0)]},Ah=[Dh(`full830`,30,4),$(`resistor`,`B1/10c`),{op:`setParam`,id:`R1`,name:`R`,value:100},Oh(`SUP1/A+`,`B1/10a`,`red`),Oh(`SUP1/A-`,`B1/14a`,`black`),{op:`setLead`,id:`DMM1`,lead:`red`,to:`B1/10b`},{op:`setLead`,id:`DMM1`,lead:`black`,to:`B1/14b`}];function jh(e){let t={lab1:`lab1_220`,opamp:`lm741_inverting`}[e]??e,n=Eh.find(e=>e.file===`${t}.bench.json`);if(n)el(n.text,n.title);else if(e===`examples`)Pc.value=!0;else if(e===`supply`){for(let e of Ah)if(Y(e)!==null)break;Kc(`SUP1`,`supply`,e=>{e.on=!0,e.out.A.v=5,e.out.A.iLim=.02})}else for(let t of kh[e]??[])if(Y(t)!==null)break}var Mh=`could not restore the previous circuit: `,Nh=/\(after an earlier error: (.*)\)$/s,Ph=[[/timestep too small/i,`its voltages would not settle (often two sources wired against each other)`],[/singular matrix/i,`part of it has no single solution (often a loop of sources, or a source shorted by a wire)`],[/^netlist rejected/i,`it contains a line the simulator does not accept`],[/^\s*error\b|is not a valid .* instance line|no such device|unknown (device|model|subckt)/i,`one of its parts could not be read`],[/ngspice worker crashed|ngspice exited/i,`the simulator engine stopped`],[/simulation stopped at t =|simulation\(s\) aborted/i,`the run stopped before it should have`]];function Fh(e){let t=Nh.exec(e);return t?Fh(t[1]):Ph.find(([t])=>t.test(e))?.[1]??`something went wrong in the simulator`}function Ih(e,t){return e===`connection lost`?{headline:`The connection to the simulator was lost.`,details:null}:e.startsWith(`The simulator could not start`)?{headline:`The simulator could not start. Reload the page to try again.`,details:e}:e.startsWith(Mh)?{headline:`The simulator stopped and could not restart this circuit: ${Fh(e.slice(40))}.`,details:e}:t?{headline:`The simulator could not run this circuit: ${Fh(e)}.`,details:e}:{headline:`The simulator hit a problem with this circuit and restarted it.`,details:e}}var Lh=6.6,Rh=24,zh=6;function Bh(e){return Math.ceil(e.length*Lh+Rh)}function Vh(e,t){let n=e;if(n.length===0)return{chips:[],summary:null,all:n};if(n.reduce((e,t)=>e+Bh(t.label),0)+zh*(n.length-1)<=t||n.length===1)return{chips:n,summary:null,all:n};let r=`⚠ ${n.length} warnings`;return{chips:[],summary:Bh(r)<=t?r:`⚠ ${n.length}`,all:n}}var Hh=[{key:`new`,label:`New`,enabled:!0},{key:`open`,label:`Open…`,enabled:!0},{key:`save`,label:`Save`,enabled:!0},{key:`examples`,label:`Examples`,enabled:!0},{key:`import`,label:`Import circuit…`,enabled:!1},{key:`ai`,label:`Copy AI instructions`,enabled:!1}],Uh=`Coming soon`,Wh=()=>{Fc.value=!1,Pc.value=!1};function Gh(e){e===`examples`?Pc.value=!Pc.value:(Wh(),e===`new`?tl():e===`open`?il():e===`save`&&al())}function Kh(e,t){return Hh.some(t=>t.key===e&&t.enabled)?t===`connected`||t===`stopped`&&e===`save`:!1}function qh({status:e}){let t=!Hh.some(t=>Kh(t.key,e)),n=(Fc.value||Pc.value)&&!t,r=Pc.value&&Kh(`examples`,e);return X(`span`,{class:`menu`,children:[X(`button`,{class:`tb${n?` on`:``}`,disabled:t,"aria-expanded":n,"aria-haspopup":`menu`,onClick:()=>{n?Wh():Fc.value=!0},children:`File ▾`}),n&&X(x,{children:[X(`div`,{class:`menu-backdrop`,onPointerDown:Wh}),X(`ul`,{class:`menu-list file-list`,role:`menu`,children:Hh.map(t=>{let n=Kh(t.key,e);return X(`li`,{role:`menuitem`,tabIndex:n?0:-1,"aria-disabled":!n,class:`${n?``:`disabled`}${t.key===`examples`&&r?` on`:``}`,title:t.enabled?void 0:Uh,onClick:()=>{n&&Gh(t.key)},onKeyDown:e=>{e.key===`Enter`&&n&&Gh(t.key)},children:[X(`b`,{children:[t.label,t.key===`examples`?` ▸`:``]}),!t.enabled&&X(`span`,{children:Uh})]},t.key)})}),r&&X(`ul`,{class:`menu-list examples-list`,role:`menu`,"aria-label":`Examples`,children:Eh.map(e=>X(`li`,{role:`menuitem`,tabIndex:0,onClick:()=>{Wh(),rl(e.text,e.title)},onKeyDown:t=>{t.key===`Enter`&&(Wh(),rl(e.text,e.title))},children:[X(`b`,{children:e.title}),X(`span`,{children:e.note})]},e.file))})]})]})}var Jh=[[`R`,`rotate the part being placed or the selected part; turn the selected board sideways`],[`Delete`,`delete the selected part, wire or board`],[`W`,`wire tool on or off`],[`Esc`,`close the open menu or instrument, drop the part, cancel the wire, clear the selection`],[`⌘Z`,`undo`],[`⇧⌘Z`,`redo`],[`F`,`fit the boards and instruments in view`],[`Space+drag`,`pan from anywhere, over boards and parts too; middle-drag does the same`],[`?`,`this list`]];function Yh(){return Ic.value?X(`div`,{class:`overlay`,onPointerDown:e=>{e.target===e.currentTarget&&(Ic.value=!1)},children:X(`div`,{class:`overlay-card`,role:`dialog`,"aria-label":`Keyboard shortcuts`,children:[X(`button`,{class:`dismiss`,"aria-label":`Close`,onClick:()=>{Ic.value=!1},children:`×`}),X(`h3`,{children:`Keyboard shortcuts`}),X(`table`,{children:X(`tbody`,{children:Jh.map(([e,t])=>X(`tr`,{children:[X(`td`,{children:X(`kbd`,{children:e})}),X(`td`,{children:t})]},e))})}),X(`p`,{class:`hint`,children:`Drag the bench to pan, scroll to zoom. Space+drag or middle-drag pans from anywhere. Drag a board by its body to move it. The instruments sit on the shelf; ⤢ opens one full size.`})]})}):null}var Xh=null,Zh=()=>{Xh?.()};async function Qh(){let e=await Io(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws`);return{transport:e,ended:new Promise(t=>e.onClose(e=>t(e===Ve.code?`taken`:`dropped`)))}}async function $h(){let e=new Po(new Worker(new URL(`/virtual-lab/assets/sim-worker-DcA-8gnY.js`,``+import.meta.url),{type:`module`}));return{transport:e,ended:new Promise(t=>e.onClose(()=>t(`dropped`)))}}var eg=!1;async function tg(){if(eg)return;eg=!0;let e=nh(location.search,{BASE_URL:`/virtual-lab/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_ENGINE:`wasm`}.VITE_ENGINE)===`wasm`;e&&typeof WebAssembly>`u`?K.value=`unsupported`:await th(e?$h:Qh,{attach:e=>Wc(new Eo(e,Math.random)),status:e=>{K.value=e},async reclaimed(){await new Promise(e=>{Xh=e}),Xh=null},first(){let e=new URLSearchParams(location.search).get(`demo`);e&&jh(e)},cap:e?eh:void 0})}function ng(e){if(Qp(e.target))return;let t=e.metaKey||e.ctrlKey;if(t&&e.key.toLowerCase()===`z`){e.preventDefault(),e.shiftKey?Yc():Jc();return}if(t)return;let n=wc.value,r=q.value;switch(e.key){case`Escape`:if(Nc.value){Nc.value=null;break}if(Fc.value||Pc.value||Ic.value){Fc.value=!1,Pc.value=!1,Ic.value=!1;break}q.value=null,Dc.value=null,wc.value=null;break;case`?`:Ic.value=!Ic.value;break;case`f`:case`F`:jc.value++;break;case`r`:case`R`:r&&!r.moveId?q.value={...r,rotation:vs(V(r.partId),r.rotation)}:n?.kind===`part`?Y({op:`rotate`,id:n.id}):n?.kind===`board`&&Y({op:`rotateBoard`,id:n.id});break;case`Delete`:case`Backspace`:n&&n.kind!==`net`&&(e.preventDefault(),Y(n.kind===`board`?{op:`deleteBoard`,id:n.id}:{op:`delete`,id:n.id}));break;case`w`:case`W`:Tc.value=Tc.value===`wire`?`select`:`wire`,Dc.value=null}}var rg={connecting:`Connecting to simulator…`,connected:`Simulator connected`,disconnected:`Disconnected`,taken:`In use in another window`,stopped:`Stopped`,unsupported:`Not supported`},ig={stopped:`The simulator stopped three times on this bench. Save your bench with Save, then reload the page.`,unsupported:`This browser can't run the simulator. Use a current Chrome, Edge, Firefox or Safari on a computer.`};function ag({list:e,logic:t,earthTie:n}){let r=F(null),[i,a]=N(0),[o,s]=N(!1);ke(()=>{let e=r.current;if(!e)return;let t=()=>a(e.clientWidth);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let c=e=>e.endsWith(`/fuse`)?`${e.slice(0,-5)} fuse`:e,l=Vh([...n?[{key:`earth-tie`,label:`⚠ ${L}`}]:[],...e.map(e=>({key:e,label:`⚠ ${c(e)} over rating`})),...t.map(e=>({key:`logic:`+e,label:`⚠ `+e}))],i),u=o&&l.summary!==null;return P(()=>{l.summary===null&&s(!1)},[l.summary===null]),X(`span`,{class:`warn-slot`,ref:r,children:X(`span`,{class:`warnings`,role:`status`,children:[l.chips.map(e=>X(`span`,{class:`warn-chip${e.key===`earth-tie`?` warn-long`:``}`,title:e.label.slice(2),children:e.label},e.key)),l.summary!==null&&X(`span`,{class:`menu`,children:[X(`button`,{class:`warn-chip warn-summary`,"aria-expanded":u,title:l.all.map(e=>e.label).join(`
`),onClick:()=>s(!o),children:l.summary}),u&&X(x,{children:[X(`div`,{class:`menu-backdrop`,onPointerDown:()=>s(!1)}),X(`ul`,{class:`menu-list warn-list`,children:l.all.map(e=>X(`li`,{children:e.label},e.key))})]})]})]})})}function og(e){Zc()&&(e.preventDefault(),e.returnValue=``)}function sg({raw:e,onLoad:t,disconnected:n}){let{headline:r,details:i}=Ih(e,t);return X(`div`,{class:`banner banner-error banner-sim`,role:`alert`,children:[X(`span`,{children:[r,n?` Retrying every 2 s; the bench is kept.`:``]}),i&&X(`details`,{children:[X(`summary`,{children:`Details`}),X(`pre`,{children:i})]})]})}function cg(){let e=Cc.value,t=Oc.value;return X(`div`,{class:`notices`,children:[K.value===`taken`&&X(`div`,{class:`banner banner-taken`,role:`alert`,children:[X(`span`,{children:`The simulator is in use in another window.`}),X(`button`,{class:`tb`,onClick:Zh,children:`Use it here`})]}),(K.value===`stopped`||K.value===`unsupported`)&&X(`div`,{class:`banner banner-error`,role:`alert`,children:X(`span`,{children:ig[K.value]})}),e?.error&&K.value!==`taken`&&K.value!==`stopped`&&X(sg,{raw:e.error,onLoad:e.errorOnLoad,disconnected:K.value===`disconnected`}),X(ih,{}),t&&X(`div`,{class:`banner banner-${t.kind}`,role:`status`,children:[X(`span`,{children:t.text}),X(`button`,{class:`dismiss`,"aria-label":`Dismiss`,onClick:()=>{Oc.value=null},children:`×`})]})]})}function lg(){P(()=>{tg();let e=Zm();return window.addEventListener(`keydown`,ng),window.addEventListener(`beforeunload`,og),()=>{window.removeEventListener(`keydown`,ng),window.removeEventListener(`beforeunload`,og),e()}},[]);let e=Cc.value,t=G.value,n=K.value===`connected`,r=I(()=>{if(!t.parts.some(e=>e.partId===`lm741`))return!1;try{return ze(t,Ua(t).nets)}catch{return!1}},[t]);return X(`div`,{class:`app`,children:[X(`svg`,{class:`defs`,width:`0`,height:`0`,"aria-hidden":`true`,children:X(Xf,{})}),X(`header`,{class:`topbar`,children:[X(`span`,{class:`brand`,children:`Virtual Lab`}),X(qh,{status:K.value}),X(`span`,{class:`undo-redo`,children:[X(`button`,{class:`tb icon`,disabled:!kc.value,onClick:Jc,title:`Undo (⌘Z)`,"aria-label":`Undo`,children:`↶`}),X(`button`,{class:`tb icon`,disabled:!Ac.value,onClick:Yc,title:`Redo (⇧⌘Z)`,"aria-label":`Redo`,children:`↷`})]}),X(`span`,{class:`status status-${K.value}`,title:rg[K.value],children:n?X(`span`,{class:`simtime`,title:`Simulated time since power-on`,children:[`t = `,(e?.simTime??0).toFixed(1),` s`]}):rg[K.value]}),n&&e?.behind&&X(`span`,{class:`status status-behind`,title:`The simulation cannot keep up with real time`,children:`Simulation behind`}),X(ag,{list:e?.warning??[],logic:e?.logic??[],earthTie:r}),X(`label`,{class:`ideal${Sm.value?` on`:``}`,title:`Labels: each part's value or name beside it on the bench`,children:[X(`input`,{type:`checkbox`,checked:Sm.value,onChange:e=>{Sm.value=e.target.checked}}),X(`span`,{class:`switch`,"aria-hidden":`true`}),` Labels`]}),X(`label`,{class:`ideal${G.value.ideal?` on`:``}`,title:`Ideal: nominal part values, a perfect meter, more digits`,children:[X(`input`,{type:`checkbox`,checked:G.value.ideal,disabled:!n,onChange:e=>Y({op:`setIdeal`,on:e.target.checked})}),X(`span`,{class:`switch`,"aria-hidden":`true`}),` Ideal`]}),X(`button`,{class:`tb help`,onClick:()=>{Ic.value=!Ic.value},title:`Keyboard shortcuts (?)`,"aria-label":`Keyboard shortcuts`,children:`?`}),X(`span`,{class:`version`,title:`Version: the commit this was built from, and its date`,children:`2af157a 2026-12-04`})]}),X(`div`,{class:`workspace`,children:[X(Ch,{}),X(Vm,{children:X(cg,{})})]}),X(Yh,{})]})}me(X(lg,{}),document.getElementById(`app`));