(function(){const p=document.createElement("link").relList;if(p&&p.supports&&p.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))r(v);new MutationObserver(v=>{for(const f of v)if(f.type==="childList")for(const g of f.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&r(g)}).observe(document,{childList:!0,subtree:!0});function u(v){const f={};return v.integrity&&(f.integrity=v.integrity),v.referrerPolicy&&(f.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?f.credentials="include":v.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(v){if(v.ep)return;v.ep=!0;const f=u(v);fetch(v.href,f)}})();function ah(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var Yr={exports:{}},gi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xf;function bm(){if(Xf)return gi;Xf=1;var c=Symbol.for("react.transitional.element"),p=Symbol.for("react.fragment");function u(r,v,f){var g=null;if(f!==void 0&&(g=""+f),v.key!==void 0&&(g=""+v.key),"key"in v){f={};for(var A in v)A!=="key"&&(f[A]=v[A])}else f=v;return v=f.ref,{$$typeof:c,type:r,key:g,ref:v!==void 0?v:null,props:f}}return gi.Fragment=p,gi.jsx=u,gi.jsxs=u,gi}var Gf;function xm(){return Gf||(Gf=1,Yr.exports=bm()),Yr.exports}var o=xm(),Xr={exports:{}},Ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function ym(){if(Vf)return Ce;Vf=1;var c=Symbol.for("react.transitional.element"),p=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),g=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),E=Symbol.iterator;function C(h){return h===null||typeof h!="object"?null:(h=E&&h[E]||h["@@iterator"],typeof h=="function"?h:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,$={};function K(h,S,z){this.props=h,this.context=S,this.refs=$,this.updater=z||M}K.prototype.isReactComponent={},K.prototype.setState=function(h,S){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,S,"setState")},K.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function I(){}I.prototype=K.prototype;function W(h,S,z){this.props=h,this.context=S,this.refs=$,this.updater=z||M}var B=W.prototype=new I;B.constructor=W,L(B,K.prototype),B.isPureReactComponent=!0;var ae=Array.isArray;function V(){}var k={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function F(h,S,z){var U=z.ref;return{$$typeof:c,type:h,key:S,ref:U!==void 0?U:null,props:z}}function re(h,S){return F(h.type,S,h.props)}function Se(h){return typeof h=="object"&&h!==null&&h.$$typeof===c}function xe(h){var S={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(z){return S[z]})}var Y=/\/+/g;function P(h,S){return typeof h=="object"&&h!==null&&h.key!=null?xe(""+h.key):S.toString(36)}function Ee(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(V,V):(h.status="pending",h.then(function(S){h.status==="pending"&&(h.status="fulfilled",h.value=S)},function(S){h.status==="pending"&&(h.status="rejected",h.reason=S)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function x(h,S,z,U,Z){var ne=typeof h;(ne==="undefined"||ne==="boolean")&&(h=null);var ie=!1;if(h===null)ie=!0;else switch(ne){case"bigint":case"string":case"number":ie=!0;break;case"object":switch(h.$$typeof){case c:case p:ie=!0;break;case T:return ie=h._init,x(ie(h._payload),S,z,U,Z)}}if(ie)return Z=Z(h),ie=U===""?"."+P(h,0):U,ae(Z)?(z="",ie!=null&&(z=ie.replace(Y,"$&/")+"/"),x(Z,S,z,"",function(Me){return Me})):Z!=null&&(Se(Z)&&(Z=re(Z,z+(Z.key==null||h&&h.key===Z.key?"":(""+Z.key).replace(Y,"$&/")+"/")+ie)),S.push(Z)),1;ie=0;var he=U===""?".":U+":";if(ae(h))for(var ue=0;ue<h.length;ue++)U=h[ue],ne=he+P(U,ue),ie+=x(U,S,z,ne,Z);else if(ue=C(h),typeof ue=="function")for(h=ue.call(h),ue=0;!(U=h.next()).done;)U=U.value,ne=he+P(U,ue++),ie+=x(U,S,z,ne,Z);else if(ne==="object"){if(typeof h.then=="function")return x(Ee(h),S,z,U,Z);throw S=String(h),Error("Objects are not valid as a React child (found: "+(S==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":S)+"). If you meant to render a collection of children, use an array instead.")}return ie}function le(h,S,z){if(h==null)return h;var U=[],Z=0;return x(h,U,"","",function(ne){return S.call(z,ne,Z++)}),U}function se(h){if(h._status===-1){var S=h._result;S=S(),S.then(function(z){(h._status===0||h._status===-1)&&(h._status=1,h._result=z)},function(z){(h._status===0||h._status===-1)&&(h._status=2,h._result=z)}),h._status===-1&&(h._status=0,h._result=S)}if(h._status===1)return h._result.default;throw h._result}var q=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var S=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(S))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},_={map:le,forEach:function(h,S,z){le(h,function(){S.apply(this,arguments)},z)},count:function(h){var S=0;return le(h,function(){S++}),S},toArray:function(h){return le(h,function(S){return S})||[]},only:function(h){if(!Se(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return Ce.Activity=b,Ce.Children=_,Ce.Component=K,Ce.Fragment=u,Ce.Profiler=v,Ce.PureComponent=W,Ce.StrictMode=r,Ce.Suspense=y,Ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,Ce.__COMPILER_RUNTIME={__proto__:null,c:function(h){return k.H.useMemoCache(h)}},Ce.cache=function(h){return function(){return h.apply(null,arguments)}},Ce.cacheSignal=function(){return null},Ce.cloneElement=function(h,S,z){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var U=L({},h.props),Z=h.key;if(S!=null)for(ne in S.key!==void 0&&(Z=""+S.key),S)!te.call(S,ne)||ne==="key"||ne==="__self"||ne==="__source"||ne==="ref"&&S.ref===void 0||(U[ne]=S[ne]);var ne=arguments.length-2;if(ne===1)U.children=z;else if(1<ne){for(var ie=Array(ne),he=0;he<ne;he++)ie[he]=arguments[he+2];U.children=ie}return F(h.type,Z,U)},Ce.createContext=function(h){return h={$$typeof:g,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:f,_context:h},h},Ce.createElement=function(h,S,z){var U,Z={},ne=null;if(S!=null)for(U in S.key!==void 0&&(ne=""+S.key),S)te.call(S,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(Z[U]=S[U]);var ie=arguments.length-2;if(ie===1)Z.children=z;else if(1<ie){for(var he=Array(ie),ue=0;ue<ie;ue++)he[ue]=arguments[ue+2];Z.children=he}if(h&&h.defaultProps)for(U in ie=h.defaultProps,ie)Z[U]===void 0&&(Z[U]=ie[U]);return F(h,ne,Z)},Ce.createRef=function(){return{current:null}},Ce.forwardRef=function(h){return{$$typeof:A,render:h}},Ce.isValidElement=Se,Ce.lazy=function(h){return{$$typeof:T,_payload:{_status:-1,_result:h},_init:se}},Ce.memo=function(h,S){return{$$typeof:m,type:h,compare:S===void 0?null:S}},Ce.startTransition=function(h){var S=k.T,z={};k.T=z;try{var U=h(),Z=k.S;Z!==null&&Z(z,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(V,q)}catch(ne){q(ne)}finally{S!==null&&z.types!==null&&(S.types=z.types),k.T=S}},Ce.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},Ce.use=function(h){return k.H.use(h)},Ce.useActionState=function(h,S,z){return k.H.useActionState(h,S,z)},Ce.useCallback=function(h,S){return k.H.useCallback(h,S)},Ce.useContext=function(h){return k.H.useContext(h)},Ce.useDebugValue=function(){},Ce.useDeferredValue=function(h,S){return k.H.useDeferredValue(h,S)},Ce.useEffect=function(h,S){return k.H.useEffect(h,S)},Ce.useEffectEvent=function(h){return k.H.useEffectEvent(h)},Ce.useId=function(){return k.H.useId()},Ce.useImperativeHandle=function(h,S,z){return k.H.useImperativeHandle(h,S,z)},Ce.useInsertionEffect=function(h,S){return k.H.useInsertionEffect(h,S)},Ce.useLayoutEffect=function(h,S){return k.H.useLayoutEffect(h,S)},Ce.useMemo=function(h,S){return k.H.useMemo(h,S)},Ce.useOptimistic=function(h,S){return k.H.useOptimistic(h,S)},Ce.useReducer=function(h,S,z){return k.H.useReducer(h,S,z)},Ce.useRef=function(h){return k.H.useRef(h)},Ce.useState=function(h){return k.H.useState(h)},Ce.useSyncExternalStore=function(h,S,z){return k.H.useSyncExternalStore(h,S,z)},Ce.useTransition=function(){return k.H.useTransition()},Ce.version="19.2.0",Ce}var Pf;function Ir(){return Pf||(Pf=1,Xr.exports=ym()),Xr.exports}var N=Ir();const vm=ah(N);var Gr={exports:{}},bi={},Vr={exports:{}},Pr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zf;function wm(){return Zf||(Zf=1,(function(c){function p(x,le){var se=x.length;x.push(le);e:for(;0<se;){var q=se-1>>>1,_=x[q];if(0<v(_,le))x[q]=le,x[se]=_,se=q;else break e}}function u(x){return x.length===0?null:x[0]}function r(x){if(x.length===0)return null;var le=x[0],se=x.pop();if(se!==le){x[0]=se;e:for(var q=0,_=x.length,h=_>>>1;q<h;){var S=2*(q+1)-1,z=x[S],U=S+1,Z=x[U];if(0>v(z,se))U<_&&0>v(Z,z)?(x[q]=Z,x[U]=se,q=U):(x[q]=z,x[S]=se,q=S);else if(U<_&&0>v(Z,se))x[q]=Z,x[U]=se,q=U;else break e}}return le}function v(x,le){var se=x.sortIndex-le.sortIndex;return se!==0?se:x.id-le.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;c.unstable_now=function(){return f.now()}}else{var g=Date,A=g.now();c.unstable_now=function(){return g.now()-A}}var y=[],m=[],T=1,b=null,E=3,C=!1,M=!1,L=!1,$=!1,K=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function B(x){for(var le=u(m);le!==null;){if(le.callback===null)r(m);else if(le.startTime<=x)r(m),le.sortIndex=le.expirationTime,p(y,le);else break;le=u(m)}}function ae(x){if(L=!1,B(x),!M)if(u(y)!==null)M=!0,V||(V=!0,xe());else{var le=u(m);le!==null&&Ee(ae,le.startTime-x)}}var V=!1,k=-1,te=5,F=-1;function re(){return $?!0:!(c.unstable_now()-F<te)}function Se(){if($=!1,V){var x=c.unstable_now();F=x;var le=!0;try{e:{M=!1,L&&(L=!1,I(k),k=-1),C=!0;var se=E;try{t:{for(B(x),b=u(y);b!==null&&!(b.expirationTime>x&&re());){var q=b.callback;if(typeof q=="function"){b.callback=null,E=b.priorityLevel;var _=q(b.expirationTime<=x);if(x=c.unstable_now(),typeof _=="function"){b.callback=_,B(x),le=!0;break t}b===u(y)&&r(y),B(x)}else r(y);b=u(y)}if(b!==null)le=!0;else{var h=u(m);h!==null&&Ee(ae,h.startTime-x),le=!1}}break e}finally{b=null,E=se,C=!1}le=void 0}}finally{le?xe():V=!1}}}var xe;if(typeof W=="function")xe=function(){W(Se)};else if(typeof MessageChannel<"u"){var Y=new MessageChannel,P=Y.port2;Y.port1.onmessage=Se,xe=function(){P.postMessage(null)}}else xe=function(){K(Se,0)};function Ee(x,le){k=K(function(){x(c.unstable_now())},le)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(x){x.callback=null},c.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<x?Math.floor(1e3/x):5},c.unstable_getCurrentPriorityLevel=function(){return E},c.unstable_next=function(x){switch(E){case 1:case 2:case 3:var le=3;break;default:le=E}var se=E;E=le;try{return x()}finally{E=se}},c.unstable_requestPaint=function(){$=!0},c.unstable_runWithPriority=function(x,le){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var se=E;E=x;try{return le()}finally{E=se}},c.unstable_scheduleCallback=function(x,le,se){var q=c.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?q+se:q):se=q,x){case 1:var _=-1;break;case 2:_=250;break;case 5:_=1073741823;break;case 4:_=1e4;break;default:_=5e3}return _=se+_,x={id:T++,callback:le,priorityLevel:x,startTime:se,expirationTime:_,sortIndex:-1},se>q?(x.sortIndex=se,p(m,x),u(y)===null&&x===u(m)&&(L?(I(k),k=-1):L=!0,Ee(ae,se-q))):(x.sortIndex=_,p(y,x),M||C||(M=!0,V||(V=!0,xe()))),x},c.unstable_shouldYield=re,c.unstable_wrapCallback=function(x){var le=E;return function(){var se=E;E=le;try{return x.apply(this,arguments)}finally{E=se}}}})(Pr)),Pr}var Qf;function Sm(){return Qf||(Qf=1,Vr.exports=wm()),Vr.exports}var Zr={exports:{}},zt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kf;function Cm(){if(Kf)return zt;Kf=1;var c=Ir();function p(y){var m="https://react.dev/errors/"+y;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var T=2;T<arguments.length;T++)m+="&args[]="+encodeURIComponent(arguments[T])}return"Minified React error #"+y+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var r={d:{f:u,r:function(){throw Error(p(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},v=Symbol.for("react.portal");function f(y,m,T){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:v,key:b==null?null:""+b,children:y,containerInfo:m,implementation:T}}var g=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function A(y,m){if(y==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zt.createPortal=function(y,m){var T=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(p(299));return f(y,m,null,T)},zt.flushSync=function(y){var m=g.T,T=r.p;try{if(g.T=null,r.p=2,y)return y()}finally{g.T=m,r.p=T,r.d.f()}},zt.preconnect=function(y,m){typeof y=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(y,m))},zt.prefetchDNS=function(y){typeof y=="string"&&r.d.D(y)},zt.preinit=function(y,m){if(typeof y=="string"&&m&&typeof m.as=="string"){var T=m.as,b=A(T,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;T==="style"?r.d.S(y,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:E,fetchPriority:C}):T==="script"&&r.d.X(y,{crossOrigin:b,integrity:E,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zt.preinitModule=function(y,m){if(typeof y=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var T=A(m.as,m.crossOrigin);r.d.M(y,{crossOrigin:T,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(y)},zt.preload=function(y,m){if(typeof y=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var T=m.as,b=A(T,m.crossOrigin);r.d.L(y,T,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zt.preloadModule=function(y,m){if(typeof y=="string")if(m){var T=A(m.as,m.crossOrigin);r.d.m(y,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:T,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(y)},zt.requestFormReset=function(y){r.d.r(y)},zt.unstable_batchedUpdates=function(y,m){return y(m)},zt.useFormState=function(y,m,T){return g.H.useFormState(y,m,T)},zt.useFormStatus=function(){return g.H.useHostTransitionStatus()},zt.version="19.2.0",zt}var Wf;function Tm(){if(Wf)return Zr.exports;Wf=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(p){console.error(p)}}return c(),Zr.exports=Cm(),Zr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function jm(){if($f)return bi;$f=1;var c=Sm(),p=Ir(),u=Tm();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function v(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(f(e)!==e)throw Error(r(188))}function m(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(r(188));return t!==e?null:e}for(var l=e,n=t;;){var a=l.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){l=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===l)return y(a),e;if(i===n)return y(a),t;i=i.sibling}throw Error(r(188))}if(l.return!==n.return)l=a,n=i;else{for(var s=!1,d=a.child;d;){if(d===l){s=!0,l=a,n=i;break}if(d===n){s=!0,n=a,l=i;break}d=d.sibling}if(!s){for(d=i.child;d;){if(d===l){s=!0,l=i,n=a;break}if(d===n){s=!0,n=i,l=a;break}d=d.sibling}if(!s)throw Error(r(189))}}if(l.alternate!==n)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?e:t}function T(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=T(e),t!==null)return t;e=e.sibling}return null}var b=Object.assign,E=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),M=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),I=Symbol.for("react.consumer"),W=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),ae=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),Se=Symbol.iterator;function xe(e){return e===null||typeof e!="object"?null:(e=Se&&e[Se]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Symbol.for("react.client.reference");function P(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Y?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case L:return"Fragment";case K:return"Profiler";case $:return"StrictMode";case ae:return"Suspense";case V:return"SuspenseList";case F:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case M:return"Portal";case W:return e.displayName||"Context";case I:return(e._context.displayName||"Context")+".Consumer";case B:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case k:return t=e.displayName||null,t!==null?t:P(e.type)||"Memo";case te:t=e._payload,e=e._init;try{return P(e(t))}catch{}}return null}var Ee=Array.isArray,x=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},q=[],_=-1;function h(e){return{current:e}}function S(e){0>_||(e.current=q[_],q[_]=null,_--)}function z(e,t){_++,q[_]=e.current,e.current=t}var U=h(null),Z=h(null),ne=h(null),ie=h(null);function he(e,t){switch(z(ne,t),z(Z,e),z(U,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ff(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ff(t),e=hf(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}S(U),z(U,e)}function ue(){S(U),S(Z),S(ne)}function Me(e){e.memoizedState!==null&&z(ie,e);var t=U.current,l=hf(t,e.type);t!==l&&(z(Z,e),z(U,l))}function pe(e){Z.current===e&&(S(U),S(Z)),ie.current===e&&(S(ie),fi._currentValue=se)}var Te,oe;function de(e){if(Te===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);Te=t&&t[1]||"",oe=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Te+e+oe}var be=!1;function ce(e,t){if(!e||be)return"";be=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(G){var O=G}Reflect.construct(e,[],ee)}else{try{ee.call()}catch(G){O=G}e.call(ee.prototype)}}else{try{throw Error()}catch(G){O=G}(ee=e())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(G){if(G&&O&&typeof G.stack=="string")return[G.stack,O.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],d=i[1];if(s&&d){var w=s.split(`
`),R=d.split(`
`);for(a=n=0;n<w.length&&!w[n].includes("DetermineComponentFrameRoot");)n++;for(;a<R.length&&!R[a].includes("DetermineComponentFrameRoot");)a++;if(n===w.length||a===R.length)for(n=w.length-1,a=R.length-1;1<=n&&0<=a&&w[n]!==R[a];)a--;for(;1<=n&&0<=a;n--,a--)if(w[n]!==R[a]){if(n!==1||a!==1)do if(n--,a--,0>a||w[n]!==R[a]){var Q=`
`+w[n].replace(" at new "," at ");return e.displayName&&Q.includes("<anonymous>")&&(Q=Q.replace("<anonymous>",e.displayName)),Q}while(1<=n&&0<=a);break}}}finally{be=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?de(l):""}function je(e,t){switch(e.tag){case 26:case 27:case 5:return de(e.type);case 16:return de("Lazy");case 13:return e.child!==t&&t!==null?de("Suspense Fallback"):de("Suspense");case 19:return de("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return de("Activity");default:return""}}function Ge(e){try{var t="",l=null;do t+=je(e,l),l=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ue=Object.prototype.hasOwnProperty,Ke=c.unstable_scheduleCallback,at=c.unstable_cancelCallback,bt=c.unstable_shouldYield,Ie=c.unstable_requestPaint,Be=c.unstable_now,Ve=c.unstable_getCurrentPriorityLevel,tt=c.unstable_ImmediatePriority,it=c.unstable_UserBlockingPriority,ut=c.unstable_NormalPriority,fl=c.unstable_LowPriority,kt=c.unstable_IdlePriority,hl=c.log,vt=c.unstable_setDisableYieldValue,Xt=null,ot=null;function Mt(e){if(typeof hl=="function"&&vt(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(Xt,e)}catch{}}var De=Math.clz32?Math.clz32:xl,Ct=Math.log,Ht=Math.LN2;function xl(e){return e>>>=0,e===0?32:31-(Ct(e)/Ht|0)|0}var At=256,el=262144,Gt=4194304;function Vt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function jl(e,t,l){var n=e.pendingLanes;if(n===0)return 0;var a=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var d=n&134217727;return d!==0?(n=d&~i,n!==0?a=Vt(n):(s&=d,s!==0?a=Vt(s):l||(l=d&~e,l!==0&&(a=Vt(l))))):(d=n&~i,d!==0?a=Vt(d):s!==0?a=Vt(s):l||(l=n&~e,l!==0&&(a=Vt(l)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:a}function yl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wn(){var e=Gt;return Gt<<=1,(Gt&62914560)===0&&(Gt=4194304),e}function $e(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function Lt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xt(e,t,l,n,a,i){var s=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var d=e.entanglements,w=e.expirationTimes,R=e.hiddenUpdates;for(l=s&~l;0<l;){var Q=31-De(l),ee=1<<Q;d[Q]=0,w[Q]=-1;var O=R[Q];if(O!==null)for(R[Q]=null,Q=0;Q<O.length;Q++){var G=O[Q];G!==null&&(G.lane&=-536870913)}l&=~ee}n!==0&&Fn(e,n,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function Fn(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-De(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|l&261930}function Yn(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var n=31-De(l),a=1<<n;a&t|e[n]&t&&(e[n]|=t),l&=~a}}function Xn(e,t){var l=t&-t;return l=(l&42)!==0?1:Nl(l),(l&(e.suspendedLanes|t))!==0?0:l}function Nl(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function X(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function we(){var e=le.p;return e!==0?e:(e=window.event,e===void 0?32:Bf(e.type))}function Rt(e,t){var l=le.p;try{return le.p=e,t()}finally{le.p=l}}var Pt=Math.random().toString(36).slice(2),nt="__reactFiber$"+Pt,ft="__reactProps$"+Pt,tl="__reactContainer$"+Pt,ve="__reactEvents$"+Pt,Fe="__reactListeners$"+Pt,Bt="__reactHandles$"+Pt,Pl="__reactResources$"+Pt,vl="__reactMarker$"+Pt;function za(e){delete e[nt],delete e[ft],delete e[ve],delete e[Fe],delete e[Bt]}function El(e){var t=e[nt];if(t)return t;for(var l=e.parentNode;l;){if(t=l[tl]||l[nt]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=vf(e);e!==null;){if(l=e[nt])return l;e=vf(e)}return t}e=l,l=e.parentNode}return null}function Zl(e){if(e=e[nt]||e[tl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Sn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function Gn(e){var t=e[Pl];return t||(t=e[Pl]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function wt(e){e[vl]=!0}var Jr=new Set,ec={};function Cn(e,t){Vn(e,t),Vn(e+"Capture",t)}function Vn(e,t){for(ec[e]=t,e=0;e<t.length;e++)Jr.add(t[e])}var rh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tc={},lc={};function ch(e){return Ue.call(lc,e)?!0:Ue.call(tc,e)?!1:rh.test(e)?lc[e]=!0:(tc[e]=!0,!1)}function xi(e,t,l){if(ch(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function yi(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function zl(e,t,l,n){if(n===null)e.removeAttribute(l);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+n)}}function ll(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function nc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function dh(e,t,l){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){l=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return l},setValue:function(s){l=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ro(e){if(!e._valueTracker){var t=nc(e)?"checked":"value";e._valueTracker=dh(e,t,""+e[t])}}function ac(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),n="";return e&&(n=nc(e)?e.checked?"true":"false":e.value),e=n,e!==l?(t.setValue(e),!0):!1}function vi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var uh=/[\n"\\]/g;function nl(e){return e.replace(uh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Bo(e,t,l,n,a,i,s,d){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ll(t)):e.value!==""+ll(t)&&(e.value=""+ll(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Oo(e,s,ll(t)):l!=null?Oo(e,s,ll(l)):n!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+ll(d):e.removeAttribute("name")}function ic(e,t,l,n,a,i,s,d){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Ro(e);return}l=l!=null?""+ll(l):"",t=t!=null?""+ll(t):l,d||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=d?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Ro(e)}function Oo(e,t,l){t==="number"&&vi(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function Pn(e,t,l,n){if(e=e.options,t){t={};for(var a=0;a<l.length;a++)t["$"+l[a]]=!0;for(l=0;l<e.length;l++)a=t.hasOwnProperty("$"+e[l].value),e[l].selected!==a&&(e[l].selected=a),a&&n&&(e[l].defaultSelected=!0)}else{for(l=""+ll(l),t=null,a=0;a<e.length;a++){if(e[a].value===l){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function oc(e,t,l){if(t!=null&&(t=""+ll(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+ll(l):""}function sc(e,t,l,n){if(t==null){if(n!=null){if(l!=null)throw Error(r(92));if(Ee(n)){if(1<n.length)throw Error(r(93));n=n[0]}l=n}l==null&&(l=""),t=l}l=ll(t),e.defaultValue=l,n=e.textContent,n===l&&n!==""&&n!==null&&(e.value=n),Ro(e)}function Zn(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var fh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rc(e,t,l){var n=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,l):typeof l!="number"||l===0||fh.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function cc(e,t,l){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,l!=null){for(var n in l)!l.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&l[a]!==n&&rc(e,a,n)}else for(var i in t)t.hasOwnProperty(i)&&rc(e,i,t[i])}function _o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ph=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wi(e){return ph.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ml(){}var Uo=null;function qo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qn=null,Kn=null;function dc(e){var t=Zl(e);if(t&&(e=t.stateNode)){var l=e[ft]||null;e:switch(e=t.stateNode,t.type){case"input":if(Bo(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+nl(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var n=l[t];if(n!==e&&n.form===e.form){var a=n[ft]||null;if(!a)throw Error(r(90));Bo(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<l.length;t++)n=l[t],n.form===e.form&&ac(n)}break e;case"textarea":oc(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&Pn(e,!!l.multiple,t,!1)}}}var Fo=!1;function uc(e,t,l){if(Fo)return e(t,l);Fo=!0;try{var n=e(t);return n}finally{if(Fo=!1,(Qn!==null||Kn!==null)&&(ro(),Qn&&(t=Qn,e=Kn,Kn=Qn=null,dc(t),e)))for(t=0;t<e.length;t++)dc(e[t])}}function Ma(e,t){var l=e.stateNode;if(l===null)return null;var n=l[ft]||null;if(n===null)return null;l=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(r(231,t,typeof l));return l}var Al=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yo=!1;if(Al)try{var Aa={};Object.defineProperty(Aa,"passive",{get:function(){Yo=!0}}),window.addEventListener("test",Aa,Aa),window.removeEventListener("test",Aa,Aa)}catch{Yo=!1}var Ql=null,Xo=null,Si=null;function fc(){if(Si)return Si;var e,t=Xo,l=t.length,n,a="value"in Ql?Ql.value:Ql.textContent,i=a.length;for(e=0;e<l&&t[e]===a[e];e++);var s=l-e;for(n=1;n<=s&&t[l-n]===a[i-n];n++);return Si=a.slice(e,1<n?1-n:void 0)}function Ci(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ti(){return!0}function hc(){return!1}function Ot(e){function t(l,n,a,i,s){this._reactName=l,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(l=e[d],this[d]=l?l(i):i[d]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ti:hc,this.isPropagationStopped=hc,this}return b(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ti)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ti)},persist:function(){},isPersistent:Ti}),t}var Tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ji=Ot(Tn),La=b({},Tn,{view:0,detail:0}),mh=Ot(La),Go,Vo,Da,Ni=b({},La,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Da&&(Da&&e.type==="mousemove"?(Go=e.screenX-Da.screenX,Vo=e.screenY-Da.screenY):Vo=Go=0,Da=e),Go)},movementY:function(e){return"movementY"in e?e.movementY:Vo}}),pc=Ot(Ni),gh=b({},Ni,{dataTransfer:0}),bh=Ot(gh),xh=b({},La,{relatedTarget:0}),Po=Ot(xh),yh=b({},Tn,{animationName:0,elapsedTime:0,pseudoElement:0}),vh=Ot(yh),wh=b({},Tn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sh=Ot(wh),Ch=b({},Tn,{data:0}),mc=Ot(Ch),Th={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Eh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Nh[e])?!!t[e]:!1}function Zo(){return Eh}var zh=b({},La,{key:function(e){if(e.key){var t=Th[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ci(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zo,charCode:function(e){return e.type==="keypress"?Ci(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ci(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Mh=Ot(zh),Ah=b({},Ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gc=Ot(Ah),Lh=b({},La,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zo}),Dh=Ot(Lh),kh=b({},Tn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hh=Ot(kh),Rh=b({},Ni,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bh=Ot(Rh),Oh=b({},Tn,{newState:0,oldState:0}),_h=Ot(Oh),Uh=[9,13,27,32],Qo=Al&&"CompositionEvent"in window,ka=null;Al&&"documentMode"in document&&(ka=document.documentMode);var qh=Al&&"TextEvent"in window&&!ka,bc=Al&&(!Qo||ka&&8<ka&&11>=ka),xc=" ",yc=!1;function vc(e,t){switch(e){case"keyup":return Uh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wn=!1;function Fh(e,t){switch(e){case"compositionend":return wc(t);case"keypress":return t.which!==32?null:(yc=!0,xc);case"textInput":return e=t.data,e===xc&&yc?null:e;default:return null}}function Yh(e,t){if(Wn)return e==="compositionend"||!Qo&&vc(e,t)?(e=fc(),Si=Xo=Ql=null,Wn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bc&&t.locale!=="ko"?null:t.data;default:return null}}var Xh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Xh[e.type]:t==="textarea"}function Cc(e,t,l,n){Qn?Kn?Kn.push(n):Kn=[n]:Qn=n,t=go(t,"onChange"),0<t.length&&(l=new ji("onChange","change",null,l,n),e.push({event:l,listeners:t}))}var Ha=null,Ra=null;function Gh(e){of(e,0)}function Ei(e){var t=Sn(e);if(ac(t))return e}function Tc(e,t){if(e==="change")return t}var jc=!1;if(Al){var Ko;if(Al){var Wo="oninput"in document;if(!Wo){var Nc=document.createElement("div");Nc.setAttribute("oninput","return;"),Wo=typeof Nc.oninput=="function"}Ko=Wo}else Ko=!1;jc=Ko&&(!document.documentMode||9<document.documentMode)}function Ec(){Ha&&(Ha.detachEvent("onpropertychange",zc),Ra=Ha=null)}function zc(e){if(e.propertyName==="value"&&Ei(Ra)){var t=[];Cc(t,Ra,e,qo(e)),uc(Gh,t)}}function Vh(e,t,l){e==="focusin"?(Ec(),Ha=t,Ra=l,Ha.attachEvent("onpropertychange",zc)):e==="focusout"&&Ec()}function Ph(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ei(Ra)}function Zh(e,t){if(e==="click")return Ei(t)}function Qh(e,t){if(e==="input"||e==="change")return Ei(t)}function Kh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zt=typeof Object.is=="function"?Object.is:Kh;function Ba(e,t){if(Zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),n=Object.keys(t);if(l.length!==n.length)return!1;for(n=0;n<l.length;n++){var a=l[n];if(!Ue.call(t,a)||!Zt(e[a],t[a]))return!1}return!0}function Mc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ac(e,t){var l=Mc(e);e=0;for(var n;l;){if(l.nodeType===3){if(n=e+l.textContent.length,e<=t&&n>=t)return{node:l,offset:t-e};e=n}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Mc(l)}}function Lc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Dc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=vi(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=vi(e.document)}return t}function $o(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Wh=Al&&"documentMode"in document&&11>=document.documentMode,$n=null,Io=null,Oa=null,Jo=!1;function kc(e,t,l){var n=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Jo||$n==null||$n!==vi(n)||(n=$n,"selectionStart"in n&&$o(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Oa&&Ba(Oa,n)||(Oa=n,n=go(Io,"onSelect"),0<n.length&&(t=new ji("onSelect","select",null,t,l),e.push({event:t,listeners:n}),t.target=$n)))}function jn(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var In={animationend:jn("Animation","AnimationEnd"),animationiteration:jn("Animation","AnimationIteration"),animationstart:jn("Animation","AnimationStart"),transitionrun:jn("Transition","TransitionRun"),transitionstart:jn("Transition","TransitionStart"),transitioncancel:jn("Transition","TransitionCancel"),transitionend:jn("Transition","TransitionEnd")},es={},Hc={};Al&&(Hc=document.createElement("div").style,"AnimationEvent"in window||(delete In.animationend.animation,delete In.animationiteration.animation,delete In.animationstart.animation),"TransitionEvent"in window||delete In.transitionend.transition);function Nn(e){if(es[e])return es[e];if(!In[e])return e;var t=In[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Hc)return es[e]=t[l];return e}var Rc=Nn("animationend"),Bc=Nn("animationiteration"),Oc=Nn("animationstart"),$h=Nn("transitionrun"),Ih=Nn("transitionstart"),Jh=Nn("transitioncancel"),_c=Nn("transitionend"),Uc=new Map,ts="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ts.push("scrollEnd");function pl(e,t){Uc.set(e,t),Cn(t,[e])}var zi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},al=[],Jn=0,ls=0;function Mi(){for(var e=Jn,t=ls=Jn=0;t<e;){var l=al[t];al[t++]=null;var n=al[t];al[t++]=null;var a=al[t];al[t++]=null;var i=al[t];if(al[t++]=null,n!==null&&a!==null){var s=n.pending;s===null?a.next=a:(a.next=s.next,s.next=a),n.pending=a}i!==0&&qc(l,a,i)}}function Ai(e,t,l,n){al[Jn++]=e,al[Jn++]=t,al[Jn++]=l,al[Jn++]=n,ls|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ns(e,t,l,n){return Ai(e,t,l,n),Li(e)}function En(e,t){return Ai(e,null,null,t),Li(e)}function qc(e,t,l){e.lanes|=l;var n=e.alternate;n!==null&&(n.lanes|=l);for(var a=!1,i=e.return;i!==null;)i.childLanes|=l,n=i.alternate,n!==null&&(n.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-De(l),e=i.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=l|536870912),i):null}function Li(e){if(50<ii)throw ii=0,fr=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ea={};function ep(e,t,l,n){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qt(e,t,l,n){return new ep(e,t,l,n)}function as(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ll(e,t){var l=e.alternate;return l===null?(l=Qt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function Fc(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Di(e,t,l,n,a,i){var s=0;if(n=e,typeof e=="function")as(e)&&(s=1);else if(typeof e=="string")s=im(e,l,U.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case F:return e=Qt(31,l,t,a),e.elementType=F,e.lanes=i,e;case L:return zn(l.children,a,i,t);case $:s=8,a|=24;break;case K:return e=Qt(12,l,t,a|2),e.elementType=K,e.lanes=i,e;case ae:return e=Qt(13,l,t,a),e.elementType=ae,e.lanes=i,e;case V:return e=Qt(19,l,t,a),e.elementType=V,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case W:s=10;break e;case I:s=9;break e;case B:s=11;break e;case k:s=14;break e;case te:s=16,n=null;break e}s=29,l=Error(r(130,e===null?"null":typeof e,"")),n=null}return t=Qt(s,l,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function zn(e,t,l,n){return e=Qt(7,e,n,t),e.lanes=l,e}function is(e,t,l){return e=Qt(6,e,null,t),e.lanes=l,e}function Yc(e){var t=Qt(18,null,null,0);return t.stateNode=e,t}function os(e,t,l){return t=Qt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xc=new WeakMap;function il(e,t){if(typeof e=="object"&&e!==null){var l=Xc.get(e);return l!==void 0?l:(t={value:e,source:t,stack:Ge(t)},Xc.set(e,t),t)}return{value:e,source:t,stack:Ge(t)}}var ta=[],la=0,ki=null,_a=0,ol=[],sl=0,Kl=null,wl=1,Sl="";function Dl(e,t){ta[la++]=_a,ta[la++]=ki,ki=e,_a=t}function Gc(e,t,l){ol[sl++]=wl,ol[sl++]=Sl,ol[sl++]=Kl,Kl=e;var n=wl;e=Sl;var a=32-De(n)-1;n&=~(1<<a),l+=1;var i=32-De(t)+a;if(30<i){var s=a-a%5;i=(n&(1<<s)-1).toString(32),n>>=s,a-=s,wl=1<<32-De(t)+a|l<<a|n,Sl=i+e}else wl=1<<i|l<<a|n,Sl=e}function ss(e){e.return!==null&&(Dl(e,1),Gc(e,1,0))}function rs(e){for(;e===ki;)ki=ta[--la],ta[la]=null,_a=ta[--la],ta[la]=null;for(;e===Kl;)Kl=ol[--sl],ol[sl]=null,Sl=ol[--sl],ol[sl]=null,wl=ol[--sl],ol[sl]=null}function Vc(e,t){ol[sl++]=wl,ol[sl++]=Sl,ol[sl++]=Kl,wl=t.id,Sl=t.overflow,Kl=e}var Tt=null,Je=null,Re=!1,Wl=null,rl=!1,cs=Error(r(519));function $l(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ua(il(t,e)),cs}function Pc(e){var t=e.stateNode,l=e.type,n=e.memoizedProps;switch(t[nt]=e,t[ft]=n,l){case"dialog":Le("cancel",t),Le("close",t);break;case"iframe":case"object":case"embed":Le("load",t);break;case"video":case"audio":for(l=0;l<si.length;l++)Le(si[l],t);break;case"source":Le("error",t);break;case"img":case"image":case"link":Le("error",t),Le("load",t);break;case"details":Le("toggle",t);break;case"input":Le("invalid",t),ic(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Le("invalid",t);break;case"textarea":Le("invalid",t),sc(t,n.value,n.defaultValue,n.children)}l=n.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||n.suppressHydrationWarning===!0||df(t.textContent,l)?(n.popover!=null&&(Le("beforetoggle",t),Le("toggle",t)),n.onScroll!=null&&Le("scroll",t),n.onScrollEnd!=null&&Le("scrollend",t),n.onClick!=null&&(t.onclick=Ml),t=!0):t=!1,t||$l(e,!0)}function Zc(e){for(Tt=e.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:rl=!1;return;case 27:case 3:rl=!0;return;default:Tt=Tt.return}}function na(e){if(e!==Tt)return!1;if(!Re)return Zc(e),Re=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||Er(e.type,e.memoizedProps)),l=!l),l&&Je&&$l(e),Zc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Je=yf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Je=yf(e)}else t===27?(t=Je,fn(e.type)?(e=Dr,Dr=null,Je=e):Je=t):Je=Tt?dl(e.stateNode.nextSibling):null;return!0}function Mn(){Je=Tt=null,Re=!1}function ds(){var e=Wl;return e!==null&&(Ft===null?Ft=e:Ft.push.apply(Ft,e),Wl=null),e}function Ua(e){Wl===null?Wl=[e]:Wl.push(e)}var us=h(null),An=null,kl=null;function Il(e,t,l){z(us,t._currentValue),t._currentValue=l}function Hl(e){e._currentValue=us.current,S(us)}function fs(e,t,l){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===l)break;e=e.return}}function hs(e,t,l,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var s=a.child;i=i.firstContext;e:for(;i!==null;){var d=i;i=a;for(var w=0;w<t.length;w++)if(d.context===t[w]){i.lanes|=l,d=i.alternate,d!==null&&(d.lanes|=l),fs(i.return,l,e),n||(s=null);break e}i=d.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(r(341));s.lanes|=l,i=s.alternate,i!==null&&(i.lanes|=l),fs(s,l,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function aa(e,t,l,n){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(r(387));if(s=s.memoizedProps,s!==null){var d=a.type;Zt(a.pendingProps.value,s.value)||(e!==null?e.push(d):e=[d])}}else if(a===ie.current){if(s=a.alternate,s===null)throw Error(r(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(fi):e=[fi])}a=a.return}e!==null&&hs(t,e,l,n),t.flags|=262144}function Hi(e){for(e=e.firstContext;e!==null;){if(!Zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ln(e){An=e,kl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function jt(e){return Qc(An,e)}function Ri(e,t){return An===null&&Ln(e),Qc(e,t)}function Qc(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},kl===null){if(e===null)throw Error(r(308));kl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else kl=kl.next=t;return l}var tp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},lp=c.unstable_scheduleCallback,np=c.unstable_NormalPriority,ht={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ps(){return{controller:new tp,data:new Map,refCount:0}}function qa(e){e.refCount--,e.refCount===0&&lp(np,function(){e.controller.abort()})}var Fa=null,ms=0,ia=0,oa=null;function ap(e,t){if(Fa===null){var l=Fa=[];ms=0,ia=xr(),oa={status:"pending",value:void 0,then:function(n){l.push(n)}}}return ms++,t.then(Kc,Kc),t}function Kc(){if(--ms===0&&Fa!==null){oa!==null&&(oa.status="fulfilled");var e=Fa;Fa=null,ia=0,oa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ip(e,t){var l=[],n={status:"pending",value:null,reason:null,then:function(a){l.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<l.length;a++)(0,l[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<l.length;a++)(0,l[a])(void 0)}),n}var Wc=x.S;x.S=function(e,t){ku=Be(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ap(e,t),Wc!==null&&Wc(e,t)};var Dn=h(null);function gs(){var e=Dn.current;return e!==null?e:We.pooledCache}function Bi(e,t){t===null?z(Dn,Dn.current):z(Dn,t.pool)}function $c(){var e=gs();return e===null?null:{parent:ht._currentValue,pool:e}}var sa=Error(r(460)),bs=Error(r(474)),Oi=Error(r(542)),_i={then:function(){}};function Ic(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jc(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(Ml,Ml),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,td(e),e;default:if(typeof t.status=="string")t.then(Ml,Ml);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,td(e),e}throw Hn=t,sa}}function kn(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Hn=l,sa):l}}var Hn=null;function ed(){if(Hn===null)throw Error(r(459));var e=Hn;return Hn=null,e}function td(e){if(e===sa||e===Oi)throw Error(r(483))}var ra=null,Ya=0;function Ui(e){var t=Ya;return Ya+=1,ra===null&&(ra=[]),Jc(ra,e,t)}function Xa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function qi(e,t){throw t.$$typeof===E?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ld(e){function t(D,j){if(e){var H=D.deletions;H===null?(D.deletions=[j],D.flags|=16):H.push(j)}}function l(D,j){if(!e)return null;for(;j!==null;)t(D,j),j=j.sibling;return null}function n(D){for(var j=new Map;D!==null;)D.key!==null?j.set(D.key,D):j.set(D.index,D),D=D.sibling;return j}function a(D,j){return D=Ll(D,j),D.index=0,D.sibling=null,D}function i(D,j,H){return D.index=H,e?(H=D.alternate,H!==null?(H=H.index,H<j?(D.flags|=67108866,j):H):(D.flags|=67108866,j)):(D.flags|=1048576,j)}function s(D){return e&&D.alternate===null&&(D.flags|=67108866),D}function d(D,j,H,J){return j===null||j.tag!==6?(j=is(H,D.mode,J),j.return=D,j):(j=a(j,H),j.return=D,j)}function w(D,j,H,J){var ge=H.type;return ge===L?Q(D,j,H.props.children,J,H.key):j!==null&&(j.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===te&&kn(ge)===j.type)?(j=a(j,H.props),Xa(j,H),j.return=D,j):(j=Di(H.type,H.key,H.props,null,D.mode,J),Xa(j,H),j.return=D,j)}function R(D,j,H,J){return j===null||j.tag!==4||j.stateNode.containerInfo!==H.containerInfo||j.stateNode.implementation!==H.implementation?(j=os(H,D.mode,J),j.return=D,j):(j=a(j,H.children||[]),j.return=D,j)}function Q(D,j,H,J,ge){return j===null||j.tag!==7?(j=zn(H,D.mode,J,ge),j.return=D,j):(j=a(j,H),j.return=D,j)}function ee(D,j,H){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=is(""+j,D.mode,H),j.return=D,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case C:return H=Di(j.type,j.key,j.props,null,D.mode,H),Xa(H,j),H.return=D,H;case M:return j=os(j,D.mode,H),j.return=D,j;case te:return j=kn(j),ee(D,j,H)}if(Ee(j)||xe(j))return j=zn(j,D.mode,H,null),j.return=D,j;if(typeof j.then=="function")return ee(D,Ui(j),H);if(j.$$typeof===W)return ee(D,Ri(D,j),H);qi(D,j)}return null}function O(D,j,H,J){var ge=j!==null?j.key:null;if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return ge!==null?null:d(D,j,""+H,J);if(typeof H=="object"&&H!==null){switch(H.$$typeof){case C:return H.key===ge?w(D,j,H,J):null;case M:return H.key===ge?R(D,j,H,J):null;case te:return H=kn(H),O(D,j,H,J)}if(Ee(H)||xe(H))return ge!==null?null:Q(D,j,H,J,null);if(typeof H.then=="function")return O(D,j,Ui(H),J);if(H.$$typeof===W)return O(D,j,Ri(D,H),J);qi(D,H)}return null}function G(D,j,H,J,ge){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return D=D.get(H)||null,d(j,D,""+J,ge);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case C:return D=D.get(J.key===null?H:J.key)||null,w(j,D,J,ge);case M:return D=D.get(J.key===null?H:J.key)||null,R(j,D,J,ge);case te:return J=kn(J),G(D,j,H,J,ge)}if(Ee(J)||xe(J))return D=D.get(H)||null,Q(j,D,J,ge,null);if(typeof J.then=="function")return G(D,j,H,Ui(J),ge);if(J.$$typeof===W)return G(D,j,H,Ri(j,J),ge);qi(j,J)}return null}function fe(D,j,H,J){for(var ge=null,Oe=null,me=j,ze=j=0,He=null;me!==null&&ze<H.length;ze++){me.index>ze?(He=me,me=null):He=me.sibling;var _e=O(D,me,H[ze],J);if(_e===null){me===null&&(me=He);break}e&&me&&_e.alternate===null&&t(D,me),j=i(_e,j,ze),Oe===null?ge=_e:Oe.sibling=_e,Oe=_e,me=He}if(ze===H.length)return l(D,me),Re&&Dl(D,ze),ge;if(me===null){for(;ze<H.length;ze++)me=ee(D,H[ze],J),me!==null&&(j=i(me,j,ze),Oe===null?ge=me:Oe.sibling=me,Oe=me);return Re&&Dl(D,ze),ge}for(me=n(me);ze<H.length;ze++)He=G(me,D,ze,H[ze],J),He!==null&&(e&&He.alternate!==null&&me.delete(He.key===null?ze:He.key),j=i(He,j,ze),Oe===null?ge=He:Oe.sibling=He,Oe=He);return e&&me.forEach(function(bn){return t(D,bn)}),Re&&Dl(D,ze),ge}function ye(D,j,H,J){if(H==null)throw Error(r(151));for(var ge=null,Oe=null,me=j,ze=j=0,He=null,_e=H.next();me!==null&&!_e.done;ze++,_e=H.next()){me.index>ze?(He=me,me=null):He=me.sibling;var bn=O(D,me,_e.value,J);if(bn===null){me===null&&(me=He);break}e&&me&&bn.alternate===null&&t(D,me),j=i(bn,j,ze),Oe===null?ge=bn:Oe.sibling=bn,Oe=bn,me=He}if(_e.done)return l(D,me),Re&&Dl(D,ze),ge;if(me===null){for(;!_e.done;ze++,_e=H.next())_e=ee(D,_e.value,J),_e!==null&&(j=i(_e,j,ze),Oe===null?ge=_e:Oe.sibling=_e,Oe=_e);return Re&&Dl(D,ze),ge}for(me=n(me);!_e.done;ze++,_e=H.next())_e=G(me,D,ze,_e.value,J),_e!==null&&(e&&_e.alternate!==null&&me.delete(_e.key===null?ze:_e.key),j=i(_e,j,ze),Oe===null?ge=_e:Oe.sibling=_e,Oe=_e);return e&&me.forEach(function(gm){return t(D,gm)}),Re&&Dl(D,ze),ge}function Qe(D,j,H,J){if(typeof H=="object"&&H!==null&&H.type===L&&H.key===null&&(H=H.props.children),typeof H=="object"&&H!==null){switch(H.$$typeof){case C:e:{for(var ge=H.key;j!==null;){if(j.key===ge){if(ge=H.type,ge===L){if(j.tag===7){l(D,j.sibling),J=a(j,H.props.children),J.return=D,D=J;break e}}else if(j.elementType===ge||typeof ge=="object"&&ge!==null&&ge.$$typeof===te&&kn(ge)===j.type){l(D,j.sibling),J=a(j,H.props),Xa(J,H),J.return=D,D=J;break e}l(D,j);break}else t(D,j);j=j.sibling}H.type===L?(J=zn(H.props.children,D.mode,J,H.key),J.return=D,D=J):(J=Di(H.type,H.key,H.props,null,D.mode,J),Xa(J,H),J.return=D,D=J)}return s(D);case M:e:{for(ge=H.key;j!==null;){if(j.key===ge)if(j.tag===4&&j.stateNode.containerInfo===H.containerInfo&&j.stateNode.implementation===H.implementation){l(D,j.sibling),J=a(j,H.children||[]),J.return=D,D=J;break e}else{l(D,j);break}else t(D,j);j=j.sibling}J=os(H,D.mode,J),J.return=D,D=J}return s(D);case te:return H=kn(H),Qe(D,j,H,J)}if(Ee(H))return fe(D,j,H,J);if(xe(H)){if(ge=xe(H),typeof ge!="function")throw Error(r(150));return H=ge.call(H),ye(D,j,H,J)}if(typeof H.then=="function")return Qe(D,j,Ui(H),J);if(H.$$typeof===W)return Qe(D,j,Ri(D,H),J);qi(D,H)}return typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint"?(H=""+H,j!==null&&j.tag===6?(l(D,j.sibling),J=a(j,H),J.return=D,D=J):(l(D,j),J=is(H,D.mode,J),J.return=D,D=J),s(D)):l(D,j)}return function(D,j,H,J){try{Ya=0;var ge=Qe(D,j,H,J);return ra=null,ge}catch(me){if(me===sa||me===Oi)throw me;var Oe=Qt(29,me,null,D.mode);return Oe.lanes=J,Oe.return=D,Oe}finally{}}}var Rn=ld(!0),nd=ld(!1),Jl=!1;function xs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ys(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function en(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function tn(e,t,l){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(qe&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Li(e),qc(e,null,l),t}return Ai(e,n,t,l),Li(e)}function Ga(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Yn(e,l)}}function vs(e,t){var l=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,l===n)){var a=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var s={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?a=i=s:i=i.next=s,l=l.next}while(l!==null);i===null?a=i=t:i=i.next=t}else a=i=t;l={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var ws=!1;function Va(){if(ws){var e=oa;if(e!==null)throw e}}function Pa(e,t,l,n){ws=!1;var a=e.updateQueue;Jl=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,d=a.shared.pending;if(d!==null){a.shared.pending=null;var w=d,R=w.next;w.next=null,s===null?i=R:s.next=R,s=w;var Q=e.alternate;Q!==null&&(Q=Q.updateQueue,d=Q.lastBaseUpdate,d!==s&&(d===null?Q.firstBaseUpdate=R:d.next=R,Q.lastBaseUpdate=w))}if(i!==null){var ee=a.baseState;s=0,Q=R=w=null,d=i;do{var O=d.lane&-536870913,G=O!==d.lane;if(G?(ke&O)===O:(n&O)===O){O!==0&&O===ia&&(ws=!0),Q!==null&&(Q=Q.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var fe=e,ye=d;O=t;var Qe=l;switch(ye.tag){case 1:if(fe=ye.payload,typeof fe=="function"){ee=fe.call(Qe,ee,O);break e}ee=fe;break e;case 3:fe.flags=fe.flags&-65537|128;case 0:if(fe=ye.payload,O=typeof fe=="function"?fe.call(Qe,ee,O):fe,O==null)break e;ee=b({},ee,O);break e;case 2:Jl=!0}}O=d.callback,O!==null&&(e.flags|=64,G&&(e.flags|=8192),G=a.callbacks,G===null?a.callbacks=[O]:G.push(O))}else G={lane:O,tag:d.tag,payload:d.payload,callback:d.callback,next:null},Q===null?(R=Q=G,w=ee):Q=Q.next=G,s|=O;if(d=d.next,d===null){if(d=a.shared.pending,d===null)break;G=d,d=G.next,G.next=null,a.lastBaseUpdate=G,a.shared.pending=null}}while(!0);Q===null&&(w=ee),a.baseState=w,a.firstBaseUpdate=R,a.lastBaseUpdate=Q,i===null&&(a.shared.lanes=0),sn|=s,e.lanes=s,e.memoizedState=ee}}function ad(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function id(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)ad(l[e],t)}var ca=h(null),Fi=h(0);function od(e,t){e=Xl,z(Fi,e),z(ca,t),Xl=e|t.baseLanes}function Ss(){z(Fi,Xl),z(ca,ca.current)}function Cs(){Xl=Fi.current,S(ca),S(Fi)}var Kt=h(null),cl=null;function ln(e){var t=e.alternate;z(ct,ct.current&1),z(Kt,e),cl===null&&(t===null||ca.current!==null||t.memoizedState!==null)&&(cl=e)}function Ts(e){z(ct,ct.current),z(Kt,e),cl===null&&(cl=e)}function sd(e){e.tag===22?(z(ct,ct.current),z(Kt,e),cl===null&&(cl=e)):nn()}function nn(){z(ct,ct.current),z(Kt,Kt.current)}function Wt(e){S(Kt),cl===e&&(cl=null),S(ct)}var ct=h(0);function Yi(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Ar(l)||Lr(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rl=0,Ne=null,Pe=null,pt=null,Xi=!1,da=!1,Bn=!1,Gi=0,Za=0,ua=null,op=0;function st(){throw Error(r(321))}function js(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!Zt(e[l],t[l]))return!1;return!0}function Ns(e,t,l,n,a,i){return Rl=i,Ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,x.H=e===null||e.memoizedState===null?Gd:Fs,Bn=!1,i=l(n,a),Bn=!1,da&&(i=cd(t,l,n,a)),rd(e),i}function rd(e){x.H=Wa;var t=Pe!==null&&Pe.next!==null;if(Rl=0,pt=Pe=Ne=null,Xi=!1,Za=0,ua=null,t)throw Error(r(300));e===null||mt||(e=e.dependencies,e!==null&&Hi(e)&&(mt=!0))}function cd(e,t,l,n){Ne=e;var a=0;do{if(da&&(ua=null),Za=0,da=!1,25<=a)throw Error(r(301));if(a+=1,pt=Pe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}x.H=Vd,i=t(l,n)}while(da);return i}function sp(){var e=x.H,t=e.useState()[0];return t=typeof t.then=="function"?Qa(t):t,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(Ne.flags|=1024),t}function Es(){var e=Gi!==0;return Gi=0,e}function zs(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function Ms(e){if(Xi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xi=!1}Rl=0,pt=Pe=Ne=null,da=!1,Za=Gi=0,ua=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pt===null?Ne.memoizedState=pt=e:pt=pt.next=e,pt}function dt(){if(Pe===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=pt===null?Ne.memoizedState:pt.next;if(t!==null)pt=t,Pe=e;else{if(e===null)throw Ne.alternate===null?Error(r(467)):Error(r(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},pt===null?Ne.memoizedState=pt=e:pt=pt.next=e}return pt}function Vi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qa(e){var t=Za;return Za+=1,ua===null&&(ua=[]),e=Jc(ua,e,t),t=Ne,(pt===null?t.memoizedState:pt.next)===null&&(t=t.alternate,x.H=t===null||t.memoizedState===null?Gd:Fs),e}function Pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Qa(e);if(e.$$typeof===W)return jt(e)}throw Error(r(438,String(e)))}function As(e){var t=null,l=Ne.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var n=Ne.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Vi(),Ne.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),n=0;n<e;n++)l[n]=re;return t.index++,l}function Bl(e,t){return typeof t=="function"?t(e):t}function Zi(e){var t=dt();return Ls(t,Pe,e)}function Ls(e,t,l){var n=e.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=l;var a=e.baseQueue,i=n.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}t.baseQueue=a=i,n.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var d=s=null,w=null,R=t,Q=!1;do{var ee=R.lane&-536870913;if(ee!==R.lane?(ke&ee)===ee:(Rl&ee)===ee){var O=R.revertLane;if(O===0)w!==null&&(w=w.next={lane:0,revertLane:0,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),ee===ia&&(Q=!0);else if((Rl&O)===O){R=R.next,O===ia&&(Q=!0);continue}else ee={lane:0,revertLane:R.revertLane,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},w===null?(d=w=ee,s=i):w=w.next=ee,Ne.lanes|=O,sn|=O;ee=R.action,Bn&&l(i,ee),i=R.hasEagerState?R.eagerState:l(i,ee)}else O={lane:ee,revertLane:R.revertLane,gesture:R.gesture,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},w===null?(d=w=O,s=i):w=w.next=O,Ne.lanes|=ee,sn|=ee;R=R.next}while(R!==null&&R!==t);if(w===null?s=i:w.next=d,!Zt(i,e.memoizedState)&&(mt=!0,Q&&(l=oa,l!==null)))throw l;e.memoizedState=i,e.baseState=s,e.baseQueue=w,n.lastRenderedState=i}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ds(e){var t=dt(),l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=e;var n=l.dispatch,a=l.pending,i=t.memoizedState;if(a!==null){l.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);Zt(i,t.memoizedState)||(mt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,n]}function dd(e,t,l){var n=Ne,a=dt(),i=Re;if(i){if(l===void 0)throw Error(r(407));l=l()}else l=t();var s=!Zt((Pe||a).memoizedState,l);if(s&&(a.memoizedState=l,mt=!0),a=a.queue,Rs(hd.bind(null,n,a,e),[e]),a.getSnapshot!==t||s||pt!==null&&pt.memoizedState.tag&1){if(n.flags|=2048,fa(9,{destroy:void 0},fd.bind(null,n,a,l,t),null),We===null)throw Error(r(349));i||(Rl&127)!==0||ud(n,t,l)}return l}function ud(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=Ne.updateQueue,t===null?(t=Vi(),Ne.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function fd(e,t,l,n){t.value=l,t.getSnapshot=n,pd(t)&&md(e)}function hd(e,t,l){return l(function(){pd(t)&&md(e)})}function pd(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!Zt(e,l)}catch{return!0}}function md(e){var t=En(e,2);t!==null&&Yt(t,e,2)}function ks(e){var t=Dt();if(typeof e=="function"){var l=e;if(e=l(),Bn){Mt(!0);try{l()}finally{Mt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:e},t}function gd(e,t,l,n){return e.baseState=l,Ls(e,Pe,typeof n=="function"?n:Bl)}function rp(e,t,l,n,a){if(Wi(e))throw Error(r(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};x.T!==null?l(!0):i.isTransition=!1,n(i),l=t.pending,l===null?(i.next=t.pending=i,bd(t,i)):(i.next=l.next,t.pending=l.next=i)}}function bd(e,t){var l=t.action,n=t.payload,a=e.state;if(t.isTransition){var i=x.T,s={};x.T=s;try{var d=l(a,n),w=x.S;w!==null&&w(s,d),xd(e,t,d)}catch(R){Hs(e,t,R)}finally{i!==null&&s.types!==null&&(i.types=s.types),x.T=i}}else try{i=l(a,n),xd(e,t,i)}catch(R){Hs(e,t,R)}}function xd(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(n){yd(e,t,n)},function(n){return Hs(e,t,n)}):yd(e,t,l)}function yd(e,t,l){t.status="fulfilled",t.value=l,vd(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,bd(e,l)))}function Hs(e,t,l){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=l,vd(t),t=t.next;while(t!==n)}e.action=null}function vd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wd(e,t){return t}function Sd(e,t){if(Re){var l=We.formState;if(l!==null){e:{var n=Ne;if(Re){if(Je){t:{for(var a=Je,i=rl;a.nodeType!==8;){if(!i){a=null;break t}if(a=dl(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){Je=dl(a.nextSibling),n=a.data==="F!";break e}}$l(n)}n=!1}n&&(t=l[0])}}return l=Dt(),l.memoizedState=l.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wd,lastRenderedState:t},l.queue=n,l=Fd.bind(null,Ne,n),n.dispatch=l,n=ks(!1),i=qs.bind(null,Ne,!1,n.queue),n=Dt(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,l=rp.bind(null,Ne,a,i,l),a.dispatch=l,n.memoizedState=e,[t,l,!1]}function Cd(e){var t=dt();return Td(t,Pe,e)}function Td(e,t,l){if(t=Ls(e,t,wd)[0],e=Zi(Bl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Qa(t)}catch(s){throw s===sa?Oi:s}else n=t;t=dt();var a=t.queue,i=a.dispatch;return l!==t.memoizedState&&(Ne.flags|=2048,fa(9,{destroy:void 0},cp.bind(null,a,l),null)),[n,i,e]}function cp(e,t){e.action=t}function jd(e){var t=dt(),l=Pe;if(l!==null)return Td(t,l,e);dt(),t=t.memoizedState,l=dt();var n=l.queue.dispatch;return l.memoizedState=e,[t,n,!1]}function fa(e,t,l,n){return e={tag:e,create:l,deps:n,inst:t,next:null},t=Ne.updateQueue,t===null&&(t=Vi(),Ne.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(n=l.next,l.next=e,e.next=n,t.lastEffect=e),e}function Nd(){return dt().memoizedState}function Qi(e,t,l,n){var a=Dt();Ne.flags|=e,a.memoizedState=fa(1|t,{destroy:void 0},l,n===void 0?null:n)}function Ki(e,t,l,n){var a=dt();n=n===void 0?null:n;var i=a.memoizedState.inst;Pe!==null&&n!==null&&js(n,Pe.memoizedState.deps)?a.memoizedState=fa(t,i,l,n):(Ne.flags|=e,a.memoizedState=fa(1|t,i,l,n))}function Ed(e,t){Qi(8390656,8,e,t)}function Rs(e,t){Ki(2048,8,e,t)}function dp(e){Ne.flags|=4;var t=Ne.updateQueue;if(t===null)t=Vi(),Ne.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function zd(e){var t=dt().memoizedState;return dp({ref:t,nextImpl:e}),function(){if((qe&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Md(e,t){return Ki(4,2,e,t)}function Ad(e,t){return Ki(4,4,e,t)}function Ld(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dd(e,t,l){l=l!=null?l.concat([e]):null,Ki(4,4,Ld.bind(null,t,e),l)}function Bs(){}function kd(e,t){var l=dt();t=t===void 0?null:t;var n=l.memoizedState;return t!==null&&js(t,n[1])?n[0]:(l.memoizedState=[e,t],e)}function Hd(e,t){var l=dt();t=t===void 0?null:t;var n=l.memoizedState;if(t!==null&&js(t,n[1]))return n[0];if(n=e(),Bn){Mt(!0);try{e()}finally{Mt(!1)}}return l.memoizedState=[n,t],n}function Os(e,t,l){return l===void 0||(Rl&1073741824)!==0&&(ke&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=Ru(),Ne.lanes|=e,sn|=e,l)}function Rd(e,t,l,n){return Zt(l,t)?l:ca.current!==null?(e=Os(e,l,n),Zt(e,t)||(mt=!0),e):(Rl&42)===0||(Rl&1073741824)!==0&&(ke&261930)===0?(mt=!0,e.memoizedState=l):(e=Ru(),Ne.lanes|=e,sn|=e,t)}function Bd(e,t,l,n,a){var i=le.p;le.p=i!==0&&8>i?i:8;var s=x.T,d={};x.T=d,qs(e,!1,t,l);try{var w=a(),R=x.S;if(R!==null&&R(d,w),w!==null&&typeof w=="object"&&typeof w.then=="function"){var Q=ip(w,n);Ka(e,t,Q,Jt(e))}else Ka(e,t,n,Jt(e))}catch(ee){Ka(e,t,{then:function(){},status:"rejected",reason:ee},Jt())}finally{le.p=i,s!==null&&d.types!==null&&(s.types=d.types),x.T=s}}function up(){}function _s(e,t,l,n){if(e.tag!==5)throw Error(r(476));var a=Od(e).queue;Bd(e,a,t,se,l===null?up:function(){return _d(e),l(n)})}function Od(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:se},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _d(e){var t=Od(e);t.next===null&&(t=e.alternate.memoizedState),Ka(e,t.next.queue,{},Jt())}function Us(){return jt(fi)}function Ud(){return dt().memoizedState}function qd(){return dt().memoizedState}function fp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=Jt();e=en(l);var n=tn(t,e,l);n!==null&&(Yt(n,t,l),Ga(n,t,l)),t={cache:ps()},e.payload=t;return}t=t.return}}function hp(e,t,l){var n=Jt();l={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Wi(e)?Yd(t,l):(l=ns(e,t,l,n),l!==null&&(Yt(l,e,n),Xd(l,t,n)))}function Fd(e,t,l){var n=Jt();Ka(e,t,l,n)}function Ka(e,t,l,n){var a={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Wi(e))Yd(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,d=i(s,l);if(a.hasEagerState=!0,a.eagerState=d,Zt(d,s))return Ai(e,t,a,0),We===null&&Mi(),!1}catch{}finally{}if(l=ns(e,t,a,n),l!==null)return Yt(l,e,n),Xd(l,t,n),!0}return!1}function qs(e,t,l,n){if(n={lane:2,revertLane:xr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Wi(e)){if(t)throw Error(r(479))}else t=ns(e,l,n,2),t!==null&&Yt(t,e,2)}function Wi(e){var t=e.alternate;return e===Ne||t!==null&&t===Ne}function Yd(e,t){da=Xi=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function Xd(e,t,l){if((l&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Yn(e,l)}}var Wa={readContext:jt,use:Pi,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Wa.useEffectEvent=st;var Gd={readContext:jt,use:Pi,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:jt,useEffect:Ed,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,Qi(4194308,4,Ld.bind(null,t,e),l)},useLayoutEffect:function(e,t){return Qi(4194308,4,e,t)},useInsertionEffect:function(e,t){Qi(4,2,e,t)},useMemo:function(e,t){var l=Dt();t=t===void 0?null:t;var n=e();if(Bn){Mt(!0);try{e()}finally{Mt(!1)}}return l.memoizedState=[n,t],n},useReducer:function(e,t,l){var n=Dt();if(l!==void 0){var a=l(t);if(Bn){Mt(!0);try{l(t)}finally{Mt(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=hp.bind(null,Ne,e),[n.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=ks(e);var t=e.queue,l=Fd.bind(null,Ne,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:Bs,useDeferredValue:function(e,t){var l=Dt();return Os(l,e,t)},useTransition:function(){var e=ks(!1);return e=Bd.bind(null,Ne,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var n=Ne,a=Dt();if(Re){if(l===void 0)throw Error(r(407));l=l()}else{if(l=t(),We===null)throw Error(r(349));(ke&127)!==0||ud(n,t,l)}a.memoizedState=l;var i={value:l,getSnapshot:t};return a.queue=i,Ed(hd.bind(null,n,i,e),[e]),n.flags|=2048,fa(9,{destroy:void 0},fd.bind(null,n,i,l,t),null),l},useId:function(){var e=Dt(),t=We.identifierPrefix;if(Re){var l=Sl,n=wl;l=(n&~(1<<32-De(n)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Gi++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=op++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Us,useFormState:Sd,useActionState:Sd,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=qs.bind(null,Ne,!0,l),l.dispatch=t,[e,t]},useMemoCache:As,useCacheRefresh:function(){return Dt().memoizedState=fp.bind(null,Ne)},useEffectEvent:function(e){var t=Dt(),l={impl:e};return t.memoizedState=l,function(){if((qe&2)!==0)throw Error(r(440));return l.impl.apply(void 0,arguments)}}},Fs={readContext:jt,use:Pi,useCallback:kd,useContext:jt,useEffect:Rs,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ad,useMemo:Hd,useReducer:Zi,useRef:Nd,useState:function(){return Zi(Bl)},useDebugValue:Bs,useDeferredValue:function(e,t){var l=dt();return Rd(l,Pe.memoizedState,e,t)},useTransition:function(){var e=Zi(Bl)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Qa(e),t]},useSyncExternalStore:dd,useId:Ud,useHostTransitionStatus:Us,useFormState:Cd,useActionState:Cd,useOptimistic:function(e,t){var l=dt();return gd(l,Pe,e,t)},useMemoCache:As,useCacheRefresh:qd};Fs.useEffectEvent=zd;var Vd={readContext:jt,use:Pi,useCallback:kd,useContext:jt,useEffect:Rs,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ad,useMemo:Hd,useReducer:Ds,useRef:Nd,useState:function(){return Ds(Bl)},useDebugValue:Bs,useDeferredValue:function(e,t){var l=dt();return Pe===null?Os(l,e,t):Rd(l,Pe.memoizedState,e,t)},useTransition:function(){var e=Ds(Bl)[0],t=dt().memoizedState;return[typeof e=="boolean"?e:Qa(e),t]},useSyncExternalStore:dd,useId:Ud,useHostTransitionStatus:Us,useFormState:jd,useActionState:jd,useOptimistic:function(e,t){var l=dt();return Pe!==null?gd(l,Pe,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:As,useCacheRefresh:qd};Vd.useEffectEvent=zd;function Ys(e,t,l,n){t=e.memoizedState,l=l(n,t),l=l==null?t:b({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var Xs={enqueueSetState:function(e,t,l){e=e._reactInternals;var n=Jt(),a=en(n);a.payload=t,l!=null&&(a.callback=l),t=tn(e,a,n),t!==null&&(Yt(t,e,n),Ga(t,e,n))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var n=Jt(),a=en(n);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=tn(e,a,n),t!==null&&(Yt(t,e,n),Ga(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=Jt(),n=en(l);n.tag=2,t!=null&&(n.callback=t),t=tn(e,n,l),t!==null&&(Yt(t,e,l),Ga(t,e,l))}};function Pd(e,t,l,n,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!Ba(l,n)||!Ba(a,i):!0}function Zd(e,t,l,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,n),t.state!==e&&Xs.enqueueReplaceState(t,t.state,null)}function On(e,t){var l=t;if("ref"in t){l={};for(var n in t)n!=="ref"&&(l[n]=t[n])}if(e=e.defaultProps){l===t&&(l=b({},l));for(var a in e)l[a]===void 0&&(l[a]=e[a])}return l}function Qd(e){zi(e)}function Kd(e){console.error(e)}function Wd(e){zi(e)}function $i(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function $d(e,t,l){try{var n=e.onCaughtError;n(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Gs(e,t,l){return l=en(l),l.tag=3,l.payload={element:null},l.callback=function(){$i(e,t)},l}function Id(e){return e=en(e),e.tag=3,e}function Jd(e,t,l,n){var a=l.type.getDerivedStateFromError;if(typeof a=="function"){var i=n.value;e.payload=function(){return a(i)},e.callback=function(){$d(t,l,n)}}var s=l.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){$d(t,l,n),typeof a!="function"&&(rn===null?rn=new Set([this]):rn.add(this));var d=n.stack;this.componentDidCatch(n.value,{componentStack:d!==null?d:""})})}function pp(e,t,l,n,a){if(l.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=l.alternate,t!==null&&aa(t,l,a,!0),l=Kt.current,l!==null){switch(l.tag){case 31:case 13:return cl===null?co():l.alternate===null&&rt===0&&(rt=3),l.flags&=-257,l.flags|=65536,l.lanes=a,n===_i?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([n]):t.add(n),mr(e,n,a)),!1;case 22:return l.flags|=65536,n===_i?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([n]):l.add(n)),mr(e,n,a)),!1}throw Error(r(435,l.tag))}return mr(e,n,a),co(),!1}if(Re)return t=Kt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==cs&&(e=Error(r(422),{cause:n}),Ua(il(e,l)))):(n!==cs&&(t=Error(r(423),{cause:n}),Ua(il(t,l))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=il(n,l),a=Gs(e.stateNode,n,a),vs(e,a),rt!==4&&(rt=2)),!1;var i=Error(r(520),{cause:n});if(i=il(i,l),ai===null?ai=[i]:ai.push(i),rt!==4&&(rt=2),t===null)return!0;n=il(n,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=a&-a,l.lanes|=e,e=Gs(l.stateNode,n,e),vs(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(rn===null||!rn.has(i))))return l.flags|=65536,a&=-a,l.lanes|=a,a=Id(a),Jd(a,e,l,n),vs(l,a),!1}l=l.return}while(l!==null);return!1}var Vs=Error(r(461)),mt=!1;function Nt(e,t,l,n){t.child=e===null?nd(t,null,l,n):Rn(t,e.child,l,n)}function eu(e,t,l,n,a){l=l.render;var i=t.ref;if("ref"in n){var s={};for(var d in n)d!=="ref"&&(s[d]=n[d])}else s=n;return Ln(t),n=Ns(e,t,l,s,i,a),d=Es(),e!==null&&!mt?(zs(e,t,a),Ol(e,t,a)):(Re&&d&&ss(t),t.flags|=1,Nt(e,t,n,a),t.child)}function tu(e,t,l,n,a){if(e===null){var i=l.type;return typeof i=="function"&&!as(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,lu(e,t,i,n,a)):(e=Di(l.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Js(e,a)){var s=i.memoizedProps;if(l=l.compare,l=l!==null?l:Ba,l(s,n)&&e.ref===t.ref)return Ol(e,t,a)}return t.flags|=1,e=Ll(i,n),e.ref=t.ref,e.return=t,t.child=e}function lu(e,t,l,n,a){if(e!==null){var i=e.memoizedProps;if(Ba(i,n)&&e.ref===t.ref)if(mt=!1,t.pendingProps=n=i,Js(e,a))(e.flags&131072)!==0&&(mt=!0);else return t.lanes=e.lanes,Ol(e,t,a)}return Ps(e,t,l,n,a)}function nu(e,t,l,n){var a=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~i}else n=0,t.child=null;return au(e,t,i,l,n)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Bi(t,i!==null?i.cachePool:null),i!==null?od(t,i):Ss(),sd(t);else return n=t.lanes=536870912,au(e,t,i!==null?i.baseLanes|l:l,l,n)}else i!==null?(Bi(t,i.cachePool),od(t,i),nn(),t.memoizedState=null):(e!==null&&Bi(t,null),Ss(),nn());return Nt(e,t,a,l),t.child}function $a(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function au(e,t,l,n,a){var i=gs();return i=i===null?null:{parent:ht._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Bi(t,null),Ss(),sd(t),e!==null&&aa(e,t,n,!0),t.childLanes=a,null}function Ii(e,t){return t=eo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function iu(e,t,l){return Rn(t,e.child,null,l),e=Ii(t,t.pendingProps),e.flags|=2,Wt(t),t.memoizedState=null,e}function mp(e,t,l){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Re){if(n.mode==="hidden")return e=Ii(t,n),t.lanes=536870912,$a(null,e);if(Ts(t),(e=Je)?(e=xf(e,rl),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Kl!==null?{id:wl,overflow:Sl}:null,retryLane:536870912,hydrationErrors:null},l=Yc(e),l.return=t,t.child=l,Tt=t,Je=null)):e=null,e===null)throw $l(t);return t.lanes=536870912,null}return Ii(t,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(Ts(t),a)if(t.flags&256)t.flags&=-257,t=iu(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(mt||aa(e,t,l,!1),a=(l&e.childLanes)!==0,mt||a){if(n=We,n!==null&&(s=Xn(n,l),s!==0&&s!==i.retryLane))throw i.retryLane=s,En(e,s),Yt(n,e,s),Vs;co(),t=iu(e,t,l)}else e=i.treeContext,Je=dl(s.nextSibling),Tt=t,Re=!0,Wl=null,rl=!1,e!==null&&Vc(t,e),t=Ii(t,n),t.flags|=4096;return t}return e=Ll(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ji(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function Ps(e,t,l,n,a){return Ln(t),l=Ns(e,t,l,n,void 0,a),n=Es(),e!==null&&!mt?(zs(e,t,a),Ol(e,t,a)):(Re&&n&&ss(t),t.flags|=1,Nt(e,t,l,a),t.child)}function ou(e,t,l,n,a,i){return Ln(t),t.updateQueue=null,l=cd(t,n,l,a),rd(e),n=Es(),e!==null&&!mt?(zs(e,t,i),Ol(e,t,i)):(Re&&n&&ss(t),t.flags|=1,Nt(e,t,l,i),t.child)}function su(e,t,l,n,a){if(Ln(t),t.stateNode===null){var i=ea,s=l.contextType;typeof s=="object"&&s!==null&&(i=jt(s)),i=new l(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Xs,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},xs(t),s=l.contextType,i.context=typeof s=="object"&&s!==null?jt(s):ea,i.state=t.memoizedState,s=l.getDerivedStateFromProps,typeof s=="function"&&(Ys(t,l,s,n),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Xs.enqueueReplaceState(i,i.state,null),Pa(t,n,i,a),Va(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var d=t.memoizedProps,w=On(l,d);i.props=w;var R=i.context,Q=l.contextType;s=ea,typeof Q=="object"&&Q!==null&&(s=jt(Q));var ee=l.getDerivedStateFromProps;Q=typeof ee=="function"||typeof i.getSnapshotBeforeUpdate=="function",d=t.pendingProps!==d,Q||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d||R!==s)&&Zd(t,i,n,s),Jl=!1;var O=t.memoizedState;i.state=O,Pa(t,n,i,a),Va(),R=t.memoizedState,d||O!==R||Jl?(typeof ee=="function"&&(Ys(t,l,ee,n),R=t.memoizedState),(w=Jl||Pd(t,l,w,n,O,R,s))?(Q||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=R),i.props=n,i.state=R,i.context=s,n=w):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,ys(e,t),s=t.memoizedProps,Q=On(l,s),i.props=Q,ee=t.pendingProps,O=i.context,R=l.contextType,w=ea,typeof R=="object"&&R!==null&&(w=jt(R)),d=l.getDerivedStateFromProps,(R=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==ee||O!==w)&&Zd(t,i,n,w),Jl=!1,O=t.memoizedState,i.state=O,Pa(t,n,i,a),Va();var G=t.memoizedState;s!==ee||O!==G||Jl||e!==null&&e.dependencies!==null&&Hi(e.dependencies)?(typeof d=="function"&&(Ys(t,l,d,n),G=t.memoizedState),(Q=Jl||Pd(t,l,Q,n,O,G,w)||e!==null&&e.dependencies!==null&&Hi(e.dependencies))?(R||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,G,w),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,G,w)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=G),i.props=n,i.state=G,i.context=w,n=Q):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Ji(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,l=n&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=Rn(t,e.child,null,a),t.child=Rn(t,null,l,a)):Nt(e,t,l,a),t.memoizedState=i.state,e=t.child):e=Ol(e,t,a),e}function ru(e,t,l,n){return Mn(),t.flags|=256,Nt(e,t,l,n),t.child}var Zs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qs(e){return{baseLanes:e,cachePool:$c()}}function Ks(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=It),e}function cu(e,t,l){var n=t.pendingProps,a=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(ct.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(Re){if(a?ln(t):nn(),(e=Je)?(e=xf(e,rl),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Kl!==null?{id:wl,overflow:Sl}:null,retryLane:536870912,hydrationErrors:null},l=Yc(e),l.return=t,t.child=l,Tt=t,Je=null)):e=null,e===null)throw $l(t);return Lr(e)?t.lanes=32:t.lanes=536870912,null}var d=n.children;return n=n.fallback,a?(nn(),a=t.mode,d=eo({mode:"hidden",children:d},a),n=zn(n,a,l,null),d.return=t,n.return=t,d.sibling=n,t.child=d,n=t.child,n.memoizedState=Qs(l),n.childLanes=Ks(e,s,l),t.memoizedState=Zs,$a(null,n)):(ln(t),Ws(t,d))}var w=e.memoizedState;if(w!==null&&(d=w.dehydrated,d!==null)){if(i)t.flags&256?(ln(t),t.flags&=-257,t=$s(e,t,l)):t.memoizedState!==null?(nn(),t.child=e.child,t.flags|=128,t=null):(nn(),d=n.fallback,a=t.mode,n=eo({mode:"visible",children:n.children},a),d=zn(d,a,l,null),d.flags|=2,n.return=t,d.return=t,n.sibling=d,t.child=n,Rn(t,e.child,null,l),n=t.child,n.memoizedState=Qs(l),n.childLanes=Ks(e,s,l),t.memoizedState=Zs,t=$a(null,n));else if(ln(t),Lr(d)){if(s=d.nextSibling&&d.nextSibling.dataset,s)var R=s.dgst;s=R,n=Error(r(419)),n.stack="",n.digest=s,Ua({value:n,source:null,stack:null}),t=$s(e,t,l)}else if(mt||aa(e,t,l,!1),s=(l&e.childLanes)!==0,mt||s){if(s=We,s!==null&&(n=Xn(s,l),n!==0&&n!==w.retryLane))throw w.retryLane=n,En(e,n),Yt(s,e,n),Vs;Ar(d)||co(),t=$s(e,t,l)}else Ar(d)?(t.flags|=192,t.child=e.child,t=null):(e=w.treeContext,Je=dl(d.nextSibling),Tt=t,Re=!0,Wl=null,rl=!1,e!==null&&Vc(t,e),t=Ws(t,n.children),t.flags|=4096);return t}return a?(nn(),d=n.fallback,a=t.mode,w=e.child,R=w.sibling,n=Ll(w,{mode:"hidden",children:n.children}),n.subtreeFlags=w.subtreeFlags&65011712,R!==null?d=Ll(R,d):(d=zn(d,a,l,null),d.flags|=2),d.return=t,n.return=t,n.sibling=d,t.child=n,$a(null,n),n=t.child,d=e.child.memoizedState,d===null?d=Qs(l):(a=d.cachePool,a!==null?(w=ht._currentValue,a=a.parent!==w?{parent:w,pool:w}:a):a=$c(),d={baseLanes:d.baseLanes|l,cachePool:a}),n.memoizedState=d,n.childLanes=Ks(e,s,l),t.memoizedState=Zs,$a(e.child,n)):(ln(t),l=e.child,e=l.sibling,l=Ll(l,{mode:"visible",children:n.children}),l.return=t,l.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=l,t.memoizedState=null,l)}function Ws(e,t){return t=eo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function eo(e,t){return e=Qt(22,e,null,t),e.lanes=0,e}function $s(e,t,l){return Rn(t,e.child,null,l),e=Ws(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function du(e,t,l){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),fs(e.return,t,l)}function Is(e,t,l,n,a,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:l,tailMode:a,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=l,s.tailMode=a,s.treeForkCount=i)}function uu(e,t,l){var n=t.pendingProps,a=n.revealOrder,i=n.tail;n=n.children;var s=ct.current,d=(s&2)!==0;if(d?(s=s&1|2,t.flags|=128):s&=1,z(ct,s),Nt(e,t,n,l),n=Re?_a:0,!d&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&du(e,l,t);else if(e.tag===19)du(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(l=t.child,a=null;l!==null;)e=l.alternate,e!==null&&Yi(e)===null&&(a=l),l=l.sibling;l=a,l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null),Is(t,!1,a,l,i,n);break;case"backwards":case"unstable_legacy-backwards":for(l=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Yi(e)===null){t.child=a;break}e=a.sibling,a.sibling=l,l=a,a=e}Is(t,!0,l,null,i,n);break;case"together":Is(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ol(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),sn|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(aa(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,l=Ll(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=Ll(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function Js(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Hi(e)))}function gp(e,t,l){switch(t.tag){case 3:he(t,t.stateNode.containerInfo),Il(t,ht,e.memoizedState.cache),Mn();break;case 27:case 5:Me(t);break;case 4:he(t,t.stateNode.containerInfo);break;case 10:Il(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ts(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(ln(t),t.flags|=128,null):(l&t.child.childLanes)!==0?cu(e,t,l):(ln(t),e=Ol(e,t,l),e!==null?e.sibling:null);ln(t);break;case 19:var a=(e.flags&128)!==0;if(n=(l&t.childLanes)!==0,n||(aa(e,t,l,!1),n=(l&t.childLanes)!==0),a){if(n)return uu(e,t,l);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),z(ct,ct.current),n)break;return null;case 22:return t.lanes=0,nu(e,t,l,t.pendingProps);case 24:Il(t,ht,e.memoizedState.cache)}return Ol(e,t,l)}function fu(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)mt=!0;else{if(!Js(e,l)&&(t.flags&128)===0)return mt=!1,gp(e,t,l);mt=(e.flags&131072)!==0}else mt=!1,Re&&(t.flags&1048576)!==0&&Gc(t,_a,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=kn(t.elementType),t.type=e,typeof e=="function")as(e)?(n=On(e,n),t.tag=1,t=su(null,t,e,n,l)):(t.tag=0,t=Ps(null,t,e,n,l));else{if(e!=null){var a=e.$$typeof;if(a===B){t.tag=11,t=eu(null,t,e,n,l);break e}else if(a===k){t.tag=14,t=tu(null,t,e,n,l);break e}}throw t=P(e)||e,Error(r(306,t,""))}}return t;case 0:return Ps(e,t,t.type,t.pendingProps,l);case 1:return n=t.type,a=On(n,t.pendingProps),su(e,t,n,a,l);case 3:e:{if(he(t,t.stateNode.containerInfo),e===null)throw Error(r(387));n=t.pendingProps;var i=t.memoizedState;a=i.element,ys(e,t),Pa(t,n,null,l);var s=t.memoizedState;if(n=s.cache,Il(t,ht,n),n!==i.cache&&hs(t,[ht],l,!0),Va(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=ru(e,t,n,l);break e}else if(n!==a){a=il(Error(r(424)),t),Ua(a),t=ru(e,t,n,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Je=dl(e.firstChild),Tt=t,Re=!0,Wl=null,rl=!0,l=nd(t,null,n,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(Mn(),n===a){t=Ol(e,t,l);break e}Nt(e,t,n,l)}t=t.child}return t;case 26:return Ji(e,t),e===null?(l=Tf(t.type,null,t.pendingProps,null))?t.memoizedState=l:Re||(l=t.type,e=t.pendingProps,n=bo(ne.current).createElement(l),n[nt]=t,n[ft]=e,Et(n,l,e),wt(n),t.stateNode=n):t.memoizedState=Tf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Me(t),e===null&&Re&&(n=t.stateNode=wf(t.type,t.pendingProps,ne.current),Tt=t,rl=!0,a=Je,fn(t.type)?(Dr=a,Je=dl(n.firstChild)):Je=a),Nt(e,t,t.pendingProps.children,l),Ji(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Re&&((a=n=Je)&&(n=Pp(n,t.type,t.pendingProps,rl),n!==null?(t.stateNode=n,Tt=t,Je=dl(n.firstChild),rl=!1,a=!0):a=!1),a||$l(t)),Me(t),a=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Er(a,i)?n=null:s!==null&&Er(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Ns(e,t,sp,null,null,l),fi._currentValue=a),Ji(e,t),Nt(e,t,n,l),t.child;case 6:return e===null&&Re&&((e=l=Je)&&(l=Zp(l,t.pendingProps,rl),l!==null?(t.stateNode=l,Tt=t,Je=null,e=!0):e=!1),e||$l(t)),null;case 13:return cu(e,t,l);case 4:return he(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Rn(t,null,n,l):Nt(e,t,n,l),t.child;case 11:return eu(e,t,t.type,t.pendingProps,l);case 7:return Nt(e,t,t.pendingProps,l),t.child;case 8:return Nt(e,t,t.pendingProps.children,l),t.child;case 12:return Nt(e,t,t.pendingProps.children,l),t.child;case 10:return n=t.pendingProps,Il(t,t.type,n.value),Nt(e,t,n.children,l),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,Ln(t),a=jt(a),n=n(a),t.flags|=1,Nt(e,t,n,l),t.child;case 14:return tu(e,t,t.type,t.pendingProps,l);case 15:return lu(e,t,t.type,t.pendingProps,l);case 19:return uu(e,t,l);case 31:return mp(e,t,l);case 22:return nu(e,t,l,t.pendingProps);case 24:return Ln(t),n=jt(ht),e===null?(a=gs(),a===null&&(a=We,i=ps(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=l),a=i),t.memoizedState={parent:n,cache:a},xs(t),Il(t,ht,a)):((e.lanes&l)!==0&&(ys(e,t),Pa(t,null,null,l),Va()),a=e.memoizedState,i=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Il(t,ht,n)):(n=i.cache,Il(t,ht,n),n!==a.cache&&hs(t,[ht],l,!0))),Nt(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function _l(e){e.flags|=4}function er(e,t,l,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Uu())e.flags|=8192;else throw Hn=_i,bs}else e.flags&=-16777217}function hu(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Mf(t))if(Uu())e.flags|=8192;else throw Hn=_i,bs}function to(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?wn():536870912,e.lanes|=t,ga|=t)}function Ia(e,t){if(!Re)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var n=null;l!==null;)l.alternate!==null&&(n=l),l=l.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function et(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,n=0;if(t)for(var a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=l,t}function bp(e,t,l){var n=t.pendingProps;switch(rs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return et(t),null;case 1:return et(t),null;case 3:return l=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Hl(ht),ue(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(na(t)?_l(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ds())),et(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(_l(t),i!==null?(et(t),hu(t,i)):(et(t),er(t,a,null,n,l))):i?i!==e.memoizedState?(_l(t),et(t),hu(t,i)):(et(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&_l(t),et(t),er(t,a,e,n,l)),null;case 27:if(pe(t),l=ne.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return et(t),null}e=U.current,na(t)?Pc(t):(e=wf(a,n,l),t.stateNode=e,_l(t))}return et(t),null;case 5:if(pe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return et(t),null}if(i=U.current,na(t))Pc(t);else{var s=bo(ne.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(a,{is:n.is}):s.createElement(a)}}i[nt]=t,i[ft]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(Et(i,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&_l(t)}}return et(t),er(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(r(166));if(e=ne.current,na(t)){if(e=t.stateNode,l=t.memoizedProps,n=null,a=Tt,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[nt]=t,e=!!(e.nodeValue===l||n!==null&&n.suppressHydrationWarning===!0||df(e.nodeValue,l)),e||$l(t,!0)}else e=bo(e).createTextNode(n),e[nt]=t,t.stateNode=e}return et(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(n=na(t),l!==null){if(e===null){if(!n)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[nt]=t}else Mn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;et(t),e=!1}else l=ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(Wt(t),t):(Wt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return et(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=na(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));a[nt]=t}else Mn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;et(t),a=!1}else a=ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Wt(t),t):(Wt(t),null)}return Wt(t),(t.flags&128)!==0?(t.lanes=l,t):(l=n!==null,e=e!==null&&e.memoizedState!==null,l&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==a&&(n.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),to(t,t.updateQueue),et(t),null);case 4:return ue(),e===null&&Sr(t.stateNode.containerInfo),et(t),null;case 10:return Hl(t.type),et(t),null;case 19:if(S(ct),n=t.memoizedState,n===null)return et(t),null;if(a=(t.flags&128)!==0,i=n.rendering,i===null)if(a)Ia(n,!1);else{if(rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Yi(e),i!==null){for(t.flags|=128,Ia(n,!1),e=i.updateQueue,t.updateQueue=e,to(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)Fc(l,e),l=l.sibling;return z(ct,ct.current&1|2),Re&&Dl(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&Be()>oo&&(t.flags|=128,a=!0,Ia(n,!1),t.lanes=4194304)}else{if(!a)if(e=Yi(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,to(t,e),Ia(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!Re)return et(t),null}else 2*Be()-n.renderingStartTime>oo&&l!==536870912&&(t.flags|=128,a=!0,Ia(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=Be(),e.sibling=null,l=ct.current,z(ct,a?l&1|2:l&1),Re&&Dl(t,n.treeForkCount),e):(et(t),null);case 22:case 23:return Wt(t),Cs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(l&536870912)!==0&&(t.flags&128)===0&&(et(t),t.subtreeFlags&6&&(t.flags|=8192)):et(t),l=t.updateQueue,l!==null&&to(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==l&&(t.flags|=2048),e!==null&&S(Dn),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Hl(ht),et(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function xp(e,t){switch(rs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hl(ht),ue(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return pe(t),null;case 31:if(t.memoizedState!==null){if(Wt(t),t.alternate===null)throw Error(r(340));Mn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Wt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Mn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return S(ct),null;case 4:return ue(),null;case 10:return Hl(t.type),null;case 22:case 23:return Wt(t),Cs(),e!==null&&S(Dn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Hl(ht),null;case 25:return null;default:return null}}function pu(e,t){switch(rs(t),t.tag){case 3:Hl(ht),ue();break;case 26:case 27:case 5:pe(t);break;case 4:ue();break;case 31:t.memoizedState!==null&&Wt(t);break;case 13:Wt(t);break;case 19:S(ct);break;case 10:Hl(t.type);break;case 22:case 23:Wt(t),Cs(),e!==null&&S(Dn);break;case 24:Hl(ht)}}function Ja(e,t){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var a=n.next;l=a;do{if((l.tag&e)===e){n=void 0;var i=l.create,s=l.inst;n=i(),s.destroy=n}l=l.next}while(l!==a)}}catch(d){Xe(t,t.return,d)}}function an(e,t,l){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){var s=n.inst,d=s.destroy;if(d!==void 0){s.destroy=void 0,a=t;var w=l,R=d;try{R()}catch(Q){Xe(a,w,Q)}}}n=n.next}while(n!==i)}}catch(Q){Xe(t,t.return,Q)}}function mu(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{id(t,l)}catch(n){Xe(e,e.return,n)}}}function gu(e,t,l){l.props=On(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(n){Xe(e,t,n)}}function ei(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof l=="function"?e.refCleanup=l(n):l.current=n}}catch(a){Xe(e,t,a)}}function Cl(e,t){var l=e.ref,n=e.refCleanup;if(l!==null)if(typeof n=="function")try{n()}catch(a){Xe(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(a){Xe(e,t,a)}else l.current=null}function bu(e){var t=e.type,l=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break e;case"img":l.src?n.src=l.src:l.srcSet&&(n.srcset=l.srcSet)}}catch(a){Xe(e,e.return,a)}}function tr(e,t,l){try{var n=e.stateNode;qp(n,e.type,l,t),n[ft]=t}catch(a){Xe(e,e.return,a)}}function xu(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fn(e.type)||e.tag===4}function lr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function nr(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=Ml));else if(n!==4&&(n===27&&fn(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(nr(e,t,l),e=e.sibling;e!==null;)nr(e,t,l),e=e.sibling}function lo(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(n!==4&&(n===27&&fn(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(lo(e,t,l),e=e.sibling;e!==null;)lo(e,t,l),e=e.sibling}function yu(e){var t=e.stateNode,l=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Et(t,n,l),t[nt]=e,t[ft]=l}catch(i){Xe(e,e.return,i)}}var Ul=!1,gt=!1,ar=!1,vu=typeof WeakSet=="function"?WeakSet:Set,St=null;function yp(e,t){if(e=e.containerInfo,jr=To,e=Dc(e),$o(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var s=0,d=-1,w=-1,R=0,Q=0,ee=e,O=null;t:for(;;){for(var G;ee!==l||a!==0&&ee.nodeType!==3||(d=s+a),ee!==i||n!==0&&ee.nodeType!==3||(w=s+n),ee.nodeType===3&&(s+=ee.nodeValue.length),(G=ee.firstChild)!==null;)O=ee,ee=G;for(;;){if(ee===e)break t;if(O===l&&++R===a&&(d=s),O===i&&++Q===n&&(w=s),(G=ee.nextSibling)!==null)break;ee=O,O=ee.parentNode}ee=G}l=d===-1||w===-1?null:{start:d,end:w}}else l=null}l=l||{start:0,end:0}}else l=null;for(Nr={focusedElem:e,selectionRange:l},To=!1,St=t;St!==null;)if(t=St,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,St=e;else for(;St!==null;){switch(t=St,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)a=e[l],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,l=t,a=i.memoizedProps,i=i.memoizedState,n=l.stateNode;try{var fe=On(l.type,a);e=n.getSnapshotBeforeUpdate(fe,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(ye){Xe(l,l.return,ye)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)Mr(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Mr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,St=e;break}St=t.return}}function wu(e,t,l){var n=l.flags;switch(l.tag){case 0:case 11:case 15:Fl(e,l),n&4&&Ja(5,l);break;case 1:if(Fl(e,l),n&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(s){Xe(l,l.return,s)}else{var a=On(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Xe(l,l.return,s)}}n&64&&mu(l),n&512&&ei(l,l.return);break;case 3:if(Fl(e,l),n&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{id(e,t)}catch(s){Xe(l,l.return,s)}}break;case 27:t===null&&n&4&&yu(l);case 26:case 5:Fl(e,l),t===null&&n&4&&bu(l),n&512&&ei(l,l.return);break;case 12:Fl(e,l);break;case 31:Fl(e,l),n&4&&Tu(e,l);break;case 13:Fl(e,l),n&4&&ju(e,l),n&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=zp.bind(null,l),Qp(e,l))));break;case 22:if(n=l.memoizedState!==null||Ul,!n){t=t!==null&&t.memoizedState!==null||gt,a=Ul;var i=gt;Ul=n,(gt=t)&&!i?Yl(e,l,(l.subtreeFlags&8772)!==0):Fl(e,l),Ul=a,gt=i}break;case 30:break;default:Fl(e,l)}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&za(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var lt=null,_t=!1;function ql(e,t,l){for(l=l.child;l!==null;)Cu(e,t,l),l=l.sibling}function Cu(e,t,l){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(Xt,l)}catch{}switch(l.tag){case 26:gt||Cl(l,t),ql(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:gt||Cl(l,t);var n=lt,a=_t;fn(l.type)&&(lt=l.stateNode,_t=!1),ql(e,t,l),ci(l.stateNode),lt=n,_t=a;break;case 5:gt||Cl(l,t);case 6:if(n=lt,a=_t,lt=null,ql(e,t,l),lt=n,_t=a,lt!==null)if(_t)try{(lt.nodeType===9?lt.body:lt.nodeName==="HTML"?lt.ownerDocument.body:lt).removeChild(l.stateNode)}catch(i){Xe(l,t,i)}else try{lt.removeChild(l.stateNode)}catch(i){Xe(l,t,i)}break;case 18:lt!==null&&(_t?(e=lt,gf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),Ta(e)):gf(lt,l.stateNode));break;case 4:n=lt,a=_t,lt=l.stateNode.containerInfo,_t=!0,ql(e,t,l),lt=n,_t=a;break;case 0:case 11:case 14:case 15:an(2,l,t),gt||an(4,l,t),ql(e,t,l);break;case 1:gt||(Cl(l,t),n=l.stateNode,typeof n.componentWillUnmount=="function"&&gu(l,t,n)),ql(e,t,l);break;case 21:ql(e,t,l);break;case 22:gt=(n=gt)||l.memoizedState!==null,ql(e,t,l),gt=n;break;default:ql(e,t,l)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ta(e)}catch(l){Xe(t,t.return,l)}}}function ju(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ta(e)}catch(l){Xe(t,t.return,l)}}function vp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new vu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new vu),t;default:throw Error(r(435,e.tag))}}function no(e,t){var l=vp(e);t.forEach(function(n){if(!l.has(n)){l.add(n);var a=Mp.bind(null,e,n);n.then(a,a)}})}function Ut(e,t){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n],i=e,s=t,d=s;e:for(;d!==null;){switch(d.tag){case 27:if(fn(d.type)){lt=d.stateNode,_t=!1;break e}break;case 5:lt=d.stateNode,_t=!1;break e;case 3:case 4:lt=d.stateNode.containerInfo,_t=!0;break e}d=d.return}if(lt===null)throw Error(r(160));Cu(i,s,a),lt=null,_t=!1,i=a.alternate,i!==null&&(i.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling}var ml=null;function Nu(e,t){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ut(t,e),qt(e),n&4&&(an(3,e,e.return),Ja(3,e),an(5,e,e.return));break;case 1:Ut(t,e),qt(e),n&512&&(gt||l===null||Cl(l,l.return)),n&64&&Ul&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?n:l.concat(n))));break;case 26:var a=ml;if(Ut(t,e),qt(e),n&512&&(gt||l===null||Cl(l,l.return)),n&4){var i=l!==null?l.memoizedState:null;if(n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null){e:{n=e.type,l=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":i=a.getElementsByTagName("title")[0],(!i||i[vl]||i[nt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(n),a.head.insertBefore(i,a.querySelector("head > title"))),Et(i,n,l),i[nt]=e,wt(i),n=i;break e;case"link":var s=Ef("link","href",a).get(n+(l.href||""));if(s){for(var d=0;d<s.length;d++)if(i=s[d],i.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&i.getAttribute("rel")===(l.rel==null?null:l.rel)&&i.getAttribute("title")===(l.title==null?null:l.title)&&i.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){s.splice(d,1);break t}}i=a.createElement(n),Et(i,n,l),a.head.appendChild(i);break;case"meta":if(s=Ef("meta","content",a).get(n+(l.content||""))){for(d=0;d<s.length;d++)if(i=s[d],i.getAttribute("content")===(l.content==null?null:""+l.content)&&i.getAttribute("name")===(l.name==null?null:l.name)&&i.getAttribute("property")===(l.property==null?null:l.property)&&i.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute("charset")===(l.charSet==null?null:l.charSet)){s.splice(d,1);break t}}i=a.createElement(n),Et(i,n,l),a.head.appendChild(i);break;default:throw Error(r(468,n))}i[nt]=e,wt(i),n=i}e.stateNode=n}else zf(a,e.type,e.stateNode);else e.stateNode=Nf(a,n,e.memoizedProps);else i!==n?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,n===null?zf(a,e.type,e.stateNode):Nf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&tr(e,e.memoizedProps,l.memoizedProps)}break;case 27:Ut(t,e),qt(e),n&512&&(gt||l===null||Cl(l,l.return)),l!==null&&n&4&&tr(e,e.memoizedProps,l.memoizedProps);break;case 5:if(Ut(t,e),qt(e),n&512&&(gt||l===null||Cl(l,l.return)),e.flags&32){a=e.stateNode;try{Zn(a,"")}catch(fe){Xe(e,e.return,fe)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,tr(e,a,l!==null?l.memoizedProps:a)),n&1024&&(ar=!0);break;case 6:if(Ut(t,e),qt(e),n&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,l=e.stateNode;try{l.nodeValue=n}catch(fe){Xe(e,e.return,fe)}}break;case 3:if(vo=null,a=ml,ml=xo(t.containerInfo),Ut(t,e),ml=a,qt(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Ta(t.containerInfo)}catch(fe){Xe(e,e.return,fe)}ar&&(ar=!1,Eu(e));break;case 4:n=ml,ml=xo(e.stateNode.containerInfo),Ut(t,e),qt(e),ml=n;break;case 12:Ut(t,e),qt(e);break;case 31:Ut(t,e),qt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,no(e,n)));break;case 13:Ut(t,e),qt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(io=Be()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,no(e,n)));break;case 22:a=e.memoizedState!==null;var w=l!==null&&l.memoizedState!==null,R=Ul,Q=gt;if(Ul=R||a,gt=Q||w,Ut(t,e),gt=Q,Ul=R,qt(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(l===null||w||Ul||gt||_n(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){w=l=t;try{if(i=w.stateNode,a)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{d=w.stateNode;var ee=w.memoizedProps.style,O=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;d.style.display=O==null||typeof O=="boolean"?"":(""+O).trim()}}catch(fe){Xe(w,w.return,fe)}}}else if(t.tag===6){if(l===null){w=t;try{w.stateNode.nodeValue=a?"":w.memoizedProps}catch(fe){Xe(w,w.return,fe)}}}else if(t.tag===18){if(l===null){w=t;try{var G=w.stateNode;a?bf(G,!0):bf(w.stateNode,!1)}catch(fe){Xe(w,w.return,fe)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(l=n.retryQueue,l!==null&&(n.retryQueue=null,no(e,l))));break;case 19:Ut(t,e),qt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,no(e,n)));break;case 30:break;case 21:break;default:Ut(t,e),qt(e)}}function qt(e){var t=e.flags;if(t&2){try{for(var l,n=e.return;n!==null;){if(xu(n)){l=n;break}n=n.return}if(l==null)throw Error(r(160));switch(l.tag){case 27:var a=l.stateNode,i=lr(e);lo(e,i,a);break;case 5:var s=l.stateNode;l.flags&32&&(Zn(s,""),l.flags&=-33);var d=lr(e);lo(e,d,s);break;case 3:case 4:var w=l.stateNode.containerInfo,R=lr(e);nr(e,R,w);break;default:throw Error(r(161))}}catch(Q){Xe(e,e.return,Q)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Eu(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Fl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)wu(e,t.alternate,t),t=t.sibling}function _n(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:an(4,t,t.return),_n(t);break;case 1:Cl(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&gu(t,t.return,l),_n(t);break;case 27:ci(t.stateNode);case 26:case 5:Cl(t,t.return),_n(t);break;case 22:t.memoizedState===null&&_n(t);break;case 30:_n(t);break;default:_n(t)}e=e.sibling}}function Yl(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:Yl(a,i,l),Ja(4,i);break;case 1:if(Yl(a,i,l),n=i,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(R){Xe(n,n.return,R)}if(n=i,a=n.updateQueue,a!==null){var d=n.stateNode;try{var w=a.shared.hiddenCallbacks;if(w!==null)for(a.shared.hiddenCallbacks=null,a=0;a<w.length;a++)ad(w[a],d)}catch(R){Xe(n,n.return,R)}}l&&s&64&&mu(i),ei(i,i.return);break;case 27:yu(i);case 26:case 5:Yl(a,i,l),l&&n===null&&s&4&&bu(i),ei(i,i.return);break;case 12:Yl(a,i,l);break;case 31:Yl(a,i,l),l&&s&4&&Tu(a,i);break;case 13:Yl(a,i,l),l&&s&4&&ju(a,i);break;case 22:i.memoizedState===null&&Yl(a,i,l),ei(i,i.return);break;case 30:break;default:Yl(a,i,l)}t=t.sibling}}function ir(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&qa(l))}function or(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&qa(e))}function gl(e,t,l,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zu(e,t,l,n),t=t.sibling}function zu(e,t,l,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:gl(e,t,l,n),a&2048&&Ja(9,t);break;case 1:gl(e,t,l,n);break;case 3:gl(e,t,l,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&qa(e)));break;case 12:if(a&2048){gl(e,t,l,n),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,d=i.onPostCommit;typeof d=="function"&&d(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(w){Xe(t,t.return,w)}}else gl(e,t,l,n);break;case 31:gl(e,t,l,n);break;case 13:gl(e,t,l,n);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?gl(e,t,l,n):ti(e,t):i._visibility&2?gl(e,t,l,n):(i._visibility|=2,ha(e,t,l,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&ir(s,t);break;case 24:gl(e,t,l,n),a&2048&&or(t.alternate,t);break;default:gl(e,t,l,n)}}function ha(e,t,l,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,d=l,w=n,R=s.flags;switch(s.tag){case 0:case 11:case 15:ha(i,s,d,w,a),Ja(8,s);break;case 23:break;case 22:var Q=s.stateNode;s.memoizedState!==null?Q._visibility&2?ha(i,s,d,w,a):ti(i,s):(Q._visibility|=2,ha(i,s,d,w,a)),a&&R&2048&&ir(s.alternate,s);break;case 24:ha(i,s,d,w,a),a&&R&2048&&or(s.alternate,s);break;default:ha(i,s,d,w,a)}t=t.sibling}}function ti(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,n=t,a=n.flags;switch(n.tag){case 22:ti(l,n),a&2048&&ir(n.alternate,n);break;case 24:ti(l,n),a&2048&&or(n.alternate,n);break;default:ti(l,n)}t=t.sibling}}var li=8192;function pa(e,t,l){if(e.subtreeFlags&li)for(e=e.child;e!==null;)Mu(e,t,l),e=e.sibling}function Mu(e,t,l){switch(e.tag){case 26:pa(e,t,l),e.flags&li&&e.memoizedState!==null&&om(l,ml,e.memoizedState,e.memoizedProps);break;case 5:pa(e,t,l);break;case 3:case 4:var n=ml;ml=xo(e.stateNode.containerInfo),pa(e,t,l),ml=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=li,li=16777216,pa(e,t,l),li=n):pa(e,t,l));break;default:pa(e,t,l)}}function Au(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ni(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];St=n,Du(n,e)}Au(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Lu(e),e=e.sibling}function Lu(e){switch(e.tag){case 0:case 11:case 15:ni(e),e.flags&2048&&an(9,e,e.return);break;case 3:ni(e);break;case 12:ni(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ao(e)):ni(e);break;default:ni(e)}}function ao(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];St=n,Du(n,e)}Au(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:an(8,t,t.return),ao(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,ao(t));break;default:ao(t)}e=e.sibling}}function Du(e,t){for(;St!==null;){var l=St;switch(l.tag){case 0:case 11:case 15:an(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var n=l.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:qa(l.memoizedState.cache)}if(n=l.child,n!==null)n.return=l,St=n;else e:for(l=e;St!==null;){n=St;var a=n.sibling,i=n.return;if(Su(n),n===l){St=null;break e}if(a!==null){a.return=i,St=a;break e}St=i}}}var wp={getCacheForType:function(e){var t=jt(ht),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return jt(ht).controller.signal}},Sp=typeof WeakMap=="function"?WeakMap:Map,qe=0,We=null,Ae=null,ke=0,Ye=0,$t=null,on=!1,ma=!1,sr=!1,Xl=0,rt=0,sn=0,Un=0,rr=0,It=0,ga=0,ai=null,Ft=null,cr=!1,io=0,ku=0,oo=1/0,so=null,rn=null,yt=0,cn=null,ba=null,Gl=0,dr=0,ur=null,Hu=null,ii=0,fr=null;function Jt(){return(qe&2)!==0&&ke!==0?ke&-ke:x.T!==null?xr():we()}function Ru(){if(It===0)if((ke&536870912)===0||Re){var e=el;el<<=1,(el&3932160)===0&&(el=262144),It=e}else It=536870912;return e=Kt.current,e!==null&&(e.flags|=32),It}function Yt(e,t,l){(e===We&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)&&(xa(e,0),dn(e,ke,It,!1)),Lt(e,l),((qe&2)===0||e!==We)&&(e===We&&((qe&2)===0&&(Un|=l),rt===4&&dn(e,ke,It,!1)),Tl(e))}function Bu(e,t,l){if((qe&6)!==0)throw Error(r(327));var n=!l&&(t&127)===0&&(t&e.expiredLanes)===0||yl(e,t),a=n?jp(e,t):pr(e,t,!0),i=n;do{if(a===0){ma&&!n&&dn(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!Cp(l)){a=pr(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var d=e;a=ai;var w=d.current.memoizedState.isDehydrated;if(w&&(xa(d,s).flags|=256),s=pr(d,s,!1),s!==2){if(sr&&!w){d.errorRecoveryDisabledLanes|=i,Un|=i,a=4;break e}i=Ft,Ft=a,i!==null&&(Ft===null?Ft=i:Ft.push.apply(Ft,i))}a=s}if(i=!1,a!==2)continue}}if(a===1){xa(e,0),dn(e,t,0,!0);break}e:{switch(n=e,i=a,i){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:dn(n,t,It,!on);break e;case 2:Ft=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=io+300-Be(),10<a)){if(dn(n,t,It,!on),jl(n,0,!0)!==0)break e;Gl=t,n.timeoutHandle=pf(Ou.bind(null,n,l,Ft,so,cr,t,It,Un,ga,on,i,"Throttled",-0,0),a);break e}Ou(n,l,Ft,so,cr,t,It,Un,ga,on,i,null,-0,0)}}break}while(!0);Tl(e)}function Ou(e,t,l,n,a,i,s,d,w,R,Q,ee,O,G){if(e.timeoutHandle=-1,ee=t.subtreeFlags,ee&8192||(ee&16785408)===16785408){ee={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ml},Mu(t,i,ee);var fe=(i&62914560)===i?io-Be():(i&4194048)===i?ku-Be():0;if(fe=sm(ee,fe),fe!==null){Gl=i,e.cancelPendingCommit=fe(Vu.bind(null,e,t,i,l,n,a,s,d,w,Q,ee,null,O,G)),dn(e,i,s,!R);return}}Vu(e,t,i,l,n,a,s,d,w)}function Cp(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var n=0;n<l.length;n++){var a=l[n],i=a.getSnapshot;a=a.value;try{if(!Zt(i(),a))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function dn(e,t,l,n){t&=~rr,t&=~Un,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var i=31-De(a),s=1<<i;n[i]=-1,a&=~s}l!==0&&Fn(e,l,t)}function ro(){return(qe&6)===0?(oi(0),!1):!0}function hr(){if(Ae!==null){if(Ye===0)var e=Ae.return;else e=Ae,kl=An=null,Ms(e),ra=null,Ya=0,e=Ae;for(;e!==null;)pu(e.alternate,e),e=e.return;Ae=null}}function xa(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,Xp(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),Gl=0,hr(),We=e,Ae=l=Ll(e.current,null),ke=t,Ye=0,$t=null,on=!1,ma=yl(e,t),sr=!1,ga=It=rr=Un=sn=rt=0,Ft=ai=null,cr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-De(n),i=1<<a;t|=e[a],n&=~i}return Xl=t,Mi(),l}function _u(e,t){Ne=null,x.H=Wa,t===sa||t===Oi?(t=ed(),Ye=3):t===bs?(t=ed(),Ye=4):Ye=t===Vs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$t=t,Ae===null&&(rt=1,$i(e,il(t,e.current)))}function Uu(){var e=Kt.current;return e===null?!0:(ke&4194048)===ke?cl===null:(ke&62914560)===ke||(ke&536870912)!==0?e===cl:!1}function qu(){var e=x.H;return x.H=Wa,e===null?Wa:e}function Fu(){var e=x.A;return x.A=wp,e}function co(){rt=4,on||(ke&4194048)!==ke&&Kt.current!==null||(ma=!0),(sn&134217727)===0&&(Un&134217727)===0||We===null||dn(We,ke,It,!1)}function pr(e,t,l){var n=qe;qe|=2;var a=qu(),i=Fu();(We!==e||ke!==t)&&(so=null,xa(e,t)),t=!1;var s=rt;e:do try{if(Ye!==0&&Ae!==null){var d=Ae,w=$t;switch(Ye){case 8:hr(),s=6;break e;case 3:case 2:case 9:case 6:Kt.current===null&&(t=!0);var R=Ye;if(Ye=0,$t=null,ya(e,d,w,R),l&&ma){s=0;break e}break;default:R=Ye,Ye=0,$t=null,ya(e,d,w,R)}}Tp(),s=rt;break}catch(Q){_u(e,Q)}while(!0);return t&&e.shellSuspendCounter++,kl=An=null,qe=n,x.H=a,x.A=i,Ae===null&&(We=null,ke=0,Mi()),s}function Tp(){for(;Ae!==null;)Yu(Ae)}function jp(e,t){var l=qe;qe|=2;var n=qu(),a=Fu();We!==e||ke!==t?(so=null,oo=Be()+500,xa(e,t)):ma=yl(e,t);e:do try{if(Ye!==0&&Ae!==null){t=Ae;var i=$t;t:switch(Ye){case 1:Ye=0,$t=null,ya(e,t,i,1);break;case 2:case 9:if(Ic(i)){Ye=0,$t=null,Xu(t);break}t=function(){Ye!==2&&Ye!==9||We!==e||(Ye=7),Tl(e)},i.then(t,t);break e;case 3:Ye=7;break e;case 4:Ye=5;break e;case 7:Ic(i)?(Ye=0,$t=null,Xu(t)):(Ye=0,$t=null,ya(e,t,i,7));break;case 5:var s=null;switch(Ae.tag){case 26:s=Ae.memoizedState;case 5:case 27:var d=Ae;if(s?Mf(s):d.stateNode.complete){Ye=0,$t=null;var w=d.sibling;if(w!==null)Ae=w;else{var R=d.return;R!==null?(Ae=R,uo(R)):Ae=null}break t}}Ye=0,$t=null,ya(e,t,i,5);break;case 6:Ye=0,$t=null,ya(e,t,i,6);break;case 8:hr(),rt=6;break e;default:throw Error(r(462))}}Np();break}catch(Q){_u(e,Q)}while(!0);return kl=An=null,x.H=n,x.A=a,qe=l,Ae!==null?0:(We=null,ke=0,Mi(),rt)}function Np(){for(;Ae!==null&&!bt();)Yu(Ae)}function Yu(e){var t=fu(e.alternate,e,Xl);e.memoizedProps=e.pendingProps,t===null?uo(e):Ae=t}function Xu(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=ou(l,t,t.pendingProps,t.type,void 0,ke);break;case 11:t=ou(l,t,t.pendingProps,t.type.render,t.ref,ke);break;case 5:Ms(t);default:pu(l,t),t=Ae=Fc(t,Xl),t=fu(l,t,Xl)}e.memoizedProps=e.pendingProps,t===null?uo(e):Ae=t}function ya(e,t,l,n){kl=An=null,Ms(t),ra=null,Ya=0;var a=t.return;try{if(pp(e,a,t,l,ke)){rt=1,$i(e,il(l,e.current)),Ae=null;return}}catch(i){if(a!==null)throw Ae=a,i;rt=1,$i(e,il(l,e.current)),Ae=null;return}t.flags&32768?(Re||n===1?e=!0:ma||(ke&536870912)!==0?e=!1:(on=e=!0,(n===2||n===9||n===3||n===6)&&(n=Kt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Gu(t,e)):uo(t)}function uo(e){var t=e;do{if((t.flags&32768)!==0){Gu(t,on);return}e=t.return;var l=bp(t.alternate,t,Xl);if(l!==null){Ae=l;return}if(t=t.sibling,t!==null){Ae=t;return}Ae=t=e}while(t!==null);rt===0&&(rt=5)}function Gu(e,t){do{var l=xp(e.alternate,e);if(l!==null){l.flags&=32767,Ae=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=l}while(e!==null);rt=6,Ae=null}function Vu(e,t,l,n,a,i,s,d,w){e.cancelPendingCommit=null;do fo();while(yt!==0);if((qe&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(i=t.lanes|t.childLanes,i|=ls,xt(e,l,i,s,d,w),e===We&&(Ae=We=null,ke=0),ba=t,cn=e,Gl=l,dr=i,ur=a,Hu=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ap(ut,function(){return Wu(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=x.T,x.T=null,a=le.p,le.p=2,s=qe,qe|=4;try{yp(e,t,l)}finally{qe=s,le.p=a,x.T=n}}yt=1,Pu(),Zu(),Qu()}}function Pu(){if(yt===1){yt=0;var e=cn,t=ba,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=x.T,x.T=null;var n=le.p;le.p=2;var a=qe;qe|=4;try{Nu(t,e);var i=Nr,s=Dc(e.containerInfo),d=i.focusedElem,w=i.selectionRange;if(s!==d&&d&&d.ownerDocument&&Lc(d.ownerDocument.documentElement,d)){if(w!==null&&$o(d)){var R=w.start,Q=w.end;if(Q===void 0&&(Q=R),"selectionStart"in d)d.selectionStart=R,d.selectionEnd=Math.min(Q,d.value.length);else{var ee=d.ownerDocument||document,O=ee&&ee.defaultView||window;if(O.getSelection){var G=O.getSelection(),fe=d.textContent.length,ye=Math.min(w.start,fe),Qe=w.end===void 0?ye:Math.min(w.end,fe);!G.extend&&ye>Qe&&(s=Qe,Qe=ye,ye=s);var D=Ac(d,ye),j=Ac(d,Qe);if(D&&j&&(G.rangeCount!==1||G.anchorNode!==D.node||G.anchorOffset!==D.offset||G.focusNode!==j.node||G.focusOffset!==j.offset)){var H=ee.createRange();H.setStart(D.node,D.offset),G.removeAllRanges(),ye>Qe?(G.addRange(H),G.extend(j.node,j.offset)):(H.setEnd(j.node,j.offset),G.addRange(H))}}}}for(ee=[],G=d;G=G.parentNode;)G.nodeType===1&&ee.push({element:G,left:G.scrollLeft,top:G.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<ee.length;d++){var J=ee[d];J.element.scrollLeft=J.left,J.element.scrollTop=J.top}}To=!!jr,Nr=jr=null}finally{qe=a,le.p=n,x.T=l}}e.current=t,yt=2}}function Zu(){if(yt===2){yt=0;var e=cn,t=ba,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=x.T,x.T=null;var n=le.p;le.p=2;var a=qe;qe|=4;try{wu(e,t.alternate,t)}finally{qe=a,le.p=n,x.T=l}}yt=3}}function Qu(){if(yt===4||yt===3){yt=0,Ie();var e=cn,t=ba,l=Gl,n=Hu;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?yt=5:(yt=0,ba=cn=null,Ku(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(rn=null),X(l),t=t.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(Xt,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=x.T,a=le.p,le.p=2,x.T=null;try{for(var i=e.onRecoverableError,s=0;s<n.length;s++){var d=n[s];i(d.value,{componentStack:d.stack})}}finally{x.T=t,le.p=a}}(Gl&3)!==0&&fo(),Tl(e),a=e.pendingLanes,(l&261930)!==0&&(a&42)!==0?e===fr?ii++:(ii=0,fr=e):ii=0,oi(0)}}function Ku(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,qa(t)))}function fo(){return Pu(),Zu(),Qu(),Wu()}function Wu(){if(yt!==5)return!1;var e=cn,t=dr;dr=0;var l=X(Gl),n=x.T,a=le.p;try{le.p=32>l?32:l,x.T=null,l=ur,ur=null;var i=cn,s=Gl;if(yt=0,ba=cn=null,Gl=0,(qe&6)!==0)throw Error(r(331));var d=qe;if(qe|=4,Lu(i.current),zu(i,i.current,s,l),qe=d,oi(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(Xt,i)}catch{}return!0}finally{le.p=a,x.T=n,Ku(e,t)}}function $u(e,t,l){t=il(l,t),t=Gs(e.stateNode,t,2),e=tn(e,t,2),e!==null&&(Lt(e,2),Tl(e))}function Xe(e,t,l){if(e.tag===3)$u(e,e,l);else for(;t!==null;){if(t.tag===3){$u(t,e,l);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(rn===null||!rn.has(n))){e=il(l,e),l=Id(2),n=tn(t,l,2),n!==null&&(Jd(l,n,t,e),Lt(n,2),Tl(n));break}}t=t.return}}function mr(e,t,l){var n=e.pingCache;if(n===null){n=e.pingCache=new Sp;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(l)||(sr=!0,a.add(l),e=Ep.bind(null,e,t,l),t.then(e,e))}function Ep(e,t,l){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,We===e&&(ke&l)===l&&(rt===4||rt===3&&(ke&62914560)===ke&&300>Be()-io?(qe&2)===0&&xa(e,0):rr|=l,ga===ke&&(ga=0)),Tl(e)}function Iu(e,t){t===0&&(t=wn()),e=En(e,t),e!==null&&(Lt(e,t),Tl(e))}function zp(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),Iu(e,l)}function Mp(e,t){var l=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(l=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(r(314))}n!==null&&n.delete(t),Iu(e,l)}function Ap(e,t){return Ke(e,t)}var ho=null,va=null,gr=!1,po=!1,br=!1,un=0;function Tl(e){e!==va&&e.next===null&&(va===null?ho=va=e:va=va.next=e),po=!0,gr||(gr=!0,Dp())}function oi(e,t){if(!br&&po){br=!0;do for(var l=!1,n=ho;n!==null;){if(e!==0){var a=n.pendingLanes;if(a===0)var i=0;else{var s=n.suspendedLanes,d=n.pingedLanes;i=(1<<31-De(42|e)+1)-1,i&=a&~(s&~d),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,lf(n,i))}else i=ke,i=jl(n,n===We?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||yl(n,i)||(l=!0,lf(n,i));n=n.next}while(l);br=!1}}function Lp(){Ju()}function Ju(){po=gr=!1;var e=0;un!==0&&Yp()&&(e=un);for(var t=Be(),l=null,n=ho;n!==null;){var a=n.next,i=ef(n,t);i===0?(n.next=null,l===null?ho=a:l.next=a,a===null&&(va=l)):(l=n,(e!==0||(i&3)!==0)&&(po=!0)),n=a}yt!==0&&yt!==5||oi(e),un!==0&&(un=0)}function ef(e,t){for(var l=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-De(i),d=1<<s,w=a[s];w===-1?((d&l)===0||(d&n)!==0)&&(a[s]=vn(d,t)):w<=t&&(e.expiredLanes|=d),i&=~d}if(t=We,l=ke,l=jl(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,l===0||e===t&&(Ye===2||Ye===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&at(n),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||yl(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(n!==null&&at(n),X(l)){case 2:case 8:l=it;break;case 32:l=ut;break;case 268435456:l=kt;break;default:l=ut}return n=tf.bind(null,e),l=Ke(l,n),e.callbackPriority=t,e.callbackNode=l,t}return n!==null&&n!==null&&at(n),e.callbackPriority=2,e.callbackNode=null,2}function tf(e,t){if(yt!==0&&yt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(fo()&&e.callbackNode!==l)return null;var n=ke;return n=jl(e,e===We?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Bu(e,n,t),ef(e,Be()),e.callbackNode!=null&&e.callbackNode===l?tf.bind(null,e):null)}function lf(e,t){if(fo())return null;Bu(e,t,!0)}function Dp(){Gp(function(){(qe&6)!==0?Ke(tt,Lp):Ju()})}function xr(){if(un===0){var e=ia;e===0&&(e=At,At<<=1,(At&261888)===0&&(At=256)),un=e}return un}function nf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:wi(""+e)}function af(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function kp(e,t,l,n,a){if(t==="submit"&&l&&l.stateNode===a){var i=nf((a[ft]||null).action),s=n.submitter;s&&(t=(t=s[ft]||null)?nf(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var d=new ji("action","action",null,n,a);e.push({event:d,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(un!==0){var w=s?af(a,s):new FormData(a);_s(l,{pending:!0,data:w,method:a.method,action:i},null,w)}}else typeof i=="function"&&(d.preventDefault(),w=s?af(a,s):new FormData(a),_s(l,{pending:!0,data:w,method:a.method,action:i},i,w))},currentTarget:a}]})}}for(var yr=0;yr<ts.length;yr++){var vr=ts[yr],Hp=vr.toLowerCase(),Rp=vr[0].toUpperCase()+vr.slice(1);pl(Hp,"on"+Rp)}pl(Rc,"onAnimationEnd"),pl(Bc,"onAnimationIteration"),pl(Oc,"onAnimationStart"),pl("dblclick","onDoubleClick"),pl("focusin","onFocus"),pl("focusout","onBlur"),pl($h,"onTransitionRun"),pl(Ih,"onTransitionStart"),pl(Jh,"onTransitionCancel"),pl(_c,"onTransitionEnd"),Vn("onMouseEnter",["mouseout","mouseover"]),Vn("onMouseLeave",["mouseout","mouseover"]),Vn("onPointerEnter",["pointerout","pointerover"]),Vn("onPointerLeave",["pointerout","pointerover"]),Cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var si="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si));function of(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var n=e[l],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var d=n[s],w=d.instance,R=d.currentTarget;if(d=d.listener,w!==i&&a.isPropagationStopped())break e;i=d,a.currentTarget=R;try{i(a)}catch(Q){zi(Q)}a.currentTarget=null,i=w}else for(s=0;s<n.length;s++){if(d=n[s],w=d.instance,R=d.currentTarget,d=d.listener,w!==i&&a.isPropagationStopped())break e;i=d,a.currentTarget=R;try{i(a)}catch(Q){zi(Q)}a.currentTarget=null,i=w}}}}function Le(e,t){var l=t[ve];l===void 0&&(l=t[ve]=new Set);var n=e+"__bubble";l.has(n)||(sf(t,e,2,!1),l.add(n))}function wr(e,t,l){var n=0;t&&(n|=4),sf(l,e,n,t)}var mo="_reactListening"+Math.random().toString(36).slice(2);function Sr(e){if(!e[mo]){e[mo]=!0,Jr.forEach(function(l){l!=="selectionchange"&&(Bp.has(l)||wr(l,!1,e),wr(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[mo]||(t[mo]=!0,wr("selectionchange",!1,t))}}function sf(e,t,l,n){switch(Bf(t)){case 2:var a=dm;break;case 8:a=um;break;default:a=Or}l=a.bind(null,t,l,e),a=void 0,!Yo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,l,{capture:!0,passive:a}):e.addEventListener(t,l,!0):a!==void 0?e.addEventListener(t,l,{passive:a}):e.addEventListener(t,l,!1)}function Cr(e,t,l,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var d=n.stateNode.containerInfo;if(d===a)break;if(s===4)for(s=n.return;s!==null;){var w=s.tag;if((w===3||w===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;d!==null;){if(s=El(d),s===null)return;if(w=s.tag,w===5||w===6||w===26||w===27){n=i=s;continue e}d=d.parentNode}}n=n.return}uc(function(){var R=i,Q=qo(l),ee=[];e:{var O=Uc.get(e);if(O!==void 0){var G=ji,fe=e;switch(e){case"keypress":if(Ci(l)===0)break e;case"keydown":case"keyup":G=Mh;break;case"focusin":fe="focus",G=Po;break;case"focusout":fe="blur",G=Po;break;case"beforeblur":case"afterblur":G=Po;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":G=pc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":G=bh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":G=Dh;break;case Rc:case Bc:case Oc:G=vh;break;case _c:G=Hh;break;case"scroll":case"scrollend":G=mh;break;case"wheel":G=Bh;break;case"copy":case"cut":case"paste":G=Sh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":G=gc;break;case"toggle":case"beforetoggle":G=_h}var ye=(t&4)!==0,Qe=!ye&&(e==="scroll"||e==="scrollend"),D=ye?O!==null?O+"Capture":null:O;ye=[];for(var j=R,H;j!==null;){var J=j;if(H=J.stateNode,J=J.tag,J!==5&&J!==26&&J!==27||H===null||D===null||(J=Ma(j,D),J!=null&&ye.push(ri(j,J,H))),Qe)break;j=j.return}0<ye.length&&(O=new G(O,fe,null,l,Q),ee.push({event:O,listeners:ye}))}}if((t&7)===0){e:{if(O=e==="mouseover"||e==="pointerover",G=e==="mouseout"||e==="pointerout",O&&l!==Uo&&(fe=l.relatedTarget||l.fromElement)&&(El(fe)||fe[tl]))break e;if((G||O)&&(O=Q.window===Q?Q:(O=Q.ownerDocument)?O.defaultView||O.parentWindow:window,G?(fe=l.relatedTarget||l.toElement,G=R,fe=fe?El(fe):null,fe!==null&&(Qe=f(fe),ye=fe.tag,fe!==Qe||ye!==5&&ye!==27&&ye!==6)&&(fe=null)):(G=null,fe=R),G!==fe)){if(ye=pc,J="onMouseLeave",D="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(ye=gc,J="onPointerLeave",D="onPointerEnter",j="pointer"),Qe=G==null?O:Sn(G),H=fe==null?O:Sn(fe),O=new ye(J,j+"leave",G,l,Q),O.target=Qe,O.relatedTarget=H,J=null,El(Q)===R&&(ye=new ye(D,j+"enter",fe,l,Q),ye.target=H,ye.relatedTarget=Qe,J=ye),Qe=J,G&&fe)t:{for(ye=Op,D=G,j=fe,H=0,J=D;J;J=ye(J))H++;J=0;for(var ge=j;ge;ge=ye(ge))J++;for(;0<H-J;)D=ye(D),H--;for(;0<J-H;)j=ye(j),J--;for(;H--;){if(D===j||j!==null&&D===j.alternate){ye=D;break t}D=ye(D),j=ye(j)}ye=null}else ye=null;G!==null&&rf(ee,O,G,ye,!1),fe!==null&&Qe!==null&&rf(ee,Qe,fe,ye,!0)}}e:{if(O=R?Sn(R):window,G=O.nodeName&&O.nodeName.toLowerCase(),G==="select"||G==="input"&&O.type==="file")var Oe=Tc;else if(Sc(O))if(jc)Oe=Qh;else{Oe=Ph;var me=Vh}else G=O.nodeName,!G||G.toLowerCase()!=="input"||O.type!=="checkbox"&&O.type!=="radio"?R&&_o(R.elementType)&&(Oe=Tc):Oe=Zh;if(Oe&&(Oe=Oe(e,R))){Cc(ee,Oe,l,Q);break e}me&&me(e,O,R),e==="focusout"&&R&&O.type==="number"&&R.memoizedProps.value!=null&&Oo(O,"number",O.value)}switch(me=R?Sn(R):window,e){case"focusin":(Sc(me)||me.contentEditable==="true")&&($n=me,Io=R,Oa=null);break;case"focusout":Oa=Io=$n=null;break;case"mousedown":Jo=!0;break;case"contextmenu":case"mouseup":case"dragend":Jo=!1,kc(ee,l,Q);break;case"selectionchange":if(Wh)break;case"keydown":case"keyup":kc(ee,l,Q)}var ze;if(Qo)e:{switch(e){case"compositionstart":var He="onCompositionStart";break e;case"compositionend":He="onCompositionEnd";break e;case"compositionupdate":He="onCompositionUpdate";break e}He=void 0}else Wn?vc(e,l)&&(He="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(He="onCompositionStart");He&&(bc&&l.locale!=="ko"&&(Wn||He!=="onCompositionStart"?He==="onCompositionEnd"&&Wn&&(ze=fc()):(Ql=Q,Xo="value"in Ql?Ql.value:Ql.textContent,Wn=!0)),me=go(R,He),0<me.length&&(He=new mc(He,e,null,l,Q),ee.push({event:He,listeners:me}),ze?He.data=ze:(ze=wc(l),ze!==null&&(He.data=ze)))),(ze=qh?Fh(e,l):Yh(e,l))&&(He=go(R,"onBeforeInput"),0<He.length&&(me=new mc("onBeforeInput","beforeinput",null,l,Q),ee.push({event:me,listeners:He}),me.data=ze)),kp(ee,e,R,l,Q)}of(ee,t)})}function ri(e,t,l){return{instance:e,listener:t,currentTarget:l}}function go(e,t){for(var l=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=Ma(e,l),a!=null&&n.unshift(ri(e,a,i)),a=Ma(e,t),a!=null&&n.push(ri(e,a,i))),e.tag===3)return n;e=e.return}return[]}function Op(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function rf(e,t,l,n,a){for(var i=t._reactName,s=[];l!==null&&l!==n;){var d=l,w=d.alternate,R=d.stateNode;if(d=d.tag,w!==null&&w===n)break;d!==5&&d!==26&&d!==27||R===null||(w=R,a?(R=Ma(l,i),R!=null&&s.unshift(ri(l,R,w))):a||(R=Ma(l,i),R!=null&&s.push(ri(l,R,w)))),l=l.return}s.length!==0&&e.push({event:t,listeners:s})}var _p=/\r\n?/g,Up=/\u0000|\uFFFD/g;function cf(e){return(typeof e=="string"?e:""+e).replace(_p,`
`).replace(Up,"")}function df(e,t){return t=cf(t),cf(e)===t}function Ze(e,t,l,n,a,i){switch(l){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Zn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Zn(e,""+n);break;case"className":yi(e,"class",n);break;case"tabIndex":yi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(e,l,n);break;case"style":cc(e,n,i);break;case"data":if(t!=="object"){yi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=wi(""+n),e.setAttribute(l,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&Ze(e,t,"name",a.name,a,null),Ze(e,t,"formEncType",a.formEncType,a,null),Ze(e,t,"formMethod",a.formMethod,a,null),Ze(e,t,"formTarget",a.formTarget,a,null)):(Ze(e,t,"encType",a.encType,a,null),Ze(e,t,"method",a.method,a,null),Ze(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=wi(""+n),e.setAttribute(l,n);break;case"onClick":n!=null&&(e.onclick=Ml);break;case"onScroll":n!=null&&Le("scroll",e);break;case"onScrollEnd":n!=null&&Le("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}l=wi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""+n):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":n===!0?e.setAttribute(l,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(l,n):e.removeAttribute(l);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(l):e.setAttribute(l,n);break;case"popover":Le("beforetoggle",e),Le("toggle",e),xi(e,"popover",n);break;case"xlinkActuate":zl(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":zl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":zl(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":zl(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":zl(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":zl(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":zl(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":zl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":zl(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":xi(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=hh.get(l)||l,xi(e,l,n))}}function Tr(e,t,l,n,a,i){switch(l){case"style":cc(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"children":typeof n=="string"?Zn(e,n):(typeof n=="number"||typeof n=="bigint")&&Zn(e,""+n);break;case"onScroll":n!=null&&Le("scroll",e);break;case"onScrollEnd":n!=null&&Le("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Ml);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ec.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(a=l.endsWith("Capture"),t=l.slice(2,a?l.length-7:void 0),i=e[ft]||null,i=i!=null?i[l]:null,typeof i=="function"&&e.removeEventListener(t,i,a),typeof n=="function")){typeof i!="function"&&i!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,n,a);break e}l in e?e[l]=n:n===!0?e.setAttribute(l,""):xi(e,l,n)}}}function Et(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var n=!1,a=!1,i;for(i in l)if(l.hasOwnProperty(i)){var s=l[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ze(e,t,i,s,l,null)}}a&&Ze(e,t,"srcSet",l.srcSet,l,null),n&&Ze(e,t,"src",l.src,l,null);return;case"input":Le("invalid",e);var d=i=s=a=null,w=null,R=null;for(n in l)if(l.hasOwnProperty(n)){var Q=l[n];if(Q!=null)switch(n){case"name":a=Q;break;case"type":s=Q;break;case"checked":w=Q;break;case"defaultChecked":R=Q;break;case"value":i=Q;break;case"defaultValue":d=Q;break;case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(r(137,t));break;default:Ze(e,t,n,Q,l,null)}}ic(e,i,d,w,R,s,a,!1);return;case"select":Le("invalid",e),n=s=i=null;for(a in l)if(l.hasOwnProperty(a)&&(d=l[a],d!=null))switch(a){case"value":i=d;break;case"defaultValue":s=d;break;case"multiple":n=d;default:Ze(e,t,a,d,l,null)}t=i,l=s,e.multiple=!!n,t!=null?Pn(e,!!n,t,!1):l!=null&&Pn(e,!!n,l,!0);return;case"textarea":Le("invalid",e),i=a=n=null;for(s in l)if(l.hasOwnProperty(s)&&(d=l[s],d!=null))switch(s){case"value":n=d;break;case"defaultValue":a=d;break;case"children":i=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(r(91));break;default:Ze(e,t,s,d,l,null)}sc(e,n,a,i);return;case"option":for(w in l)if(l.hasOwnProperty(w)&&(n=l[w],n!=null))switch(w){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Ze(e,t,w,n,l,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(n=0;n<si.length;n++)Le(si[n],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(R in l)if(l.hasOwnProperty(R)&&(n=l[R],n!=null))switch(R){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ze(e,t,R,n,l,null)}return;default:if(_o(t)){for(Q in l)l.hasOwnProperty(Q)&&(n=l[Q],n!==void 0&&Tr(e,t,Q,n,l,void 0));return}}for(d in l)l.hasOwnProperty(d)&&(n=l[d],n!=null&&Ze(e,t,d,n,l,null))}function qp(e,t,l,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,s=null,d=null,w=null,R=null,Q=null;for(G in l){var ee=l[G];if(l.hasOwnProperty(G)&&ee!=null)switch(G){case"checked":break;case"value":break;case"defaultValue":w=ee;default:n.hasOwnProperty(G)||Ze(e,t,G,null,n,ee)}}for(var O in n){var G=n[O];if(ee=l[O],n.hasOwnProperty(O)&&(G!=null||ee!=null))switch(O){case"type":i=G;break;case"name":a=G;break;case"checked":R=G;break;case"defaultChecked":Q=G;break;case"value":s=G;break;case"defaultValue":d=G;break;case"children":case"dangerouslySetInnerHTML":if(G!=null)throw Error(r(137,t));break;default:G!==ee&&Ze(e,t,O,G,n,ee)}}Bo(e,s,d,w,R,Q,i,a);return;case"select":G=s=d=O=null;for(i in l)if(w=l[i],l.hasOwnProperty(i)&&w!=null)switch(i){case"value":break;case"multiple":G=w;default:n.hasOwnProperty(i)||Ze(e,t,i,null,n,w)}for(a in n)if(i=n[a],w=l[a],n.hasOwnProperty(a)&&(i!=null||w!=null))switch(a){case"value":O=i;break;case"defaultValue":d=i;break;case"multiple":s=i;default:i!==w&&Ze(e,t,a,i,n,w)}t=d,l=s,n=G,O!=null?Pn(e,!!l,O,!1):!!n!=!!l&&(t!=null?Pn(e,!!l,t,!0):Pn(e,!!l,l?[]:"",!1));return;case"textarea":G=O=null;for(d in l)if(a=l[d],l.hasOwnProperty(d)&&a!=null&&!n.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:Ze(e,t,d,null,n,a)}for(s in n)if(a=n[s],i=l[s],n.hasOwnProperty(s)&&(a!=null||i!=null))switch(s){case"value":O=a;break;case"defaultValue":G=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(r(91));break;default:a!==i&&Ze(e,t,s,a,n,i)}oc(e,O,G);return;case"option":for(var fe in l)if(O=l[fe],l.hasOwnProperty(fe)&&O!=null&&!n.hasOwnProperty(fe))switch(fe){case"selected":e.selected=!1;break;default:Ze(e,t,fe,null,n,O)}for(w in n)if(O=n[w],G=l[w],n.hasOwnProperty(w)&&O!==G&&(O!=null||G!=null))switch(w){case"selected":e.selected=O&&typeof O!="function"&&typeof O!="symbol";break;default:Ze(e,t,w,O,n,G)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in l)O=l[ye],l.hasOwnProperty(ye)&&O!=null&&!n.hasOwnProperty(ye)&&Ze(e,t,ye,null,n,O);for(R in n)if(O=n[R],G=l[R],n.hasOwnProperty(R)&&O!==G&&(O!=null||G!=null))switch(R){case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(r(137,t));break;default:Ze(e,t,R,O,n,G)}return;default:if(_o(t)){for(var Qe in l)O=l[Qe],l.hasOwnProperty(Qe)&&O!==void 0&&!n.hasOwnProperty(Qe)&&Tr(e,t,Qe,void 0,n,O);for(Q in n)O=n[Q],G=l[Q],!n.hasOwnProperty(Q)||O===G||O===void 0&&G===void 0||Tr(e,t,Q,O,n,G);return}}for(var D in l)O=l[D],l.hasOwnProperty(D)&&O!=null&&!n.hasOwnProperty(D)&&Ze(e,t,D,null,n,O);for(ee in n)O=n[ee],G=l[ee],!n.hasOwnProperty(ee)||O===G||O==null&&G==null||Ze(e,t,ee,O,n,G)}function uf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fp(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),n=0;n<l.length;n++){var a=l[n],i=a.transferSize,s=a.initiatorType,d=a.duration;if(i&&d&&uf(s)){for(s=0,d=a.responseEnd,n+=1;n<l.length;n++){var w=l[n],R=w.startTime;if(R>d)break;var Q=w.transferSize,ee=w.initiatorType;Q&&uf(ee)&&(w=w.responseEnd,s+=Q*(w<d?1:(d-R)/(w-R)))}if(--n,t+=8*(i+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var jr=null,Nr=null;function bo(e){return e.nodeType===9?e:e.ownerDocument}function ff(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Er(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zr=null;function Yp(){var e=window.event;return e&&e.type==="popstate"?e===zr?!1:(zr=e,!0):(zr=null,!1)}var pf=typeof setTimeout=="function"?setTimeout:void 0,Xp=typeof clearTimeout=="function"?clearTimeout:void 0,mf=typeof Promise=="function"?Promise:void 0,Gp=typeof queueMicrotask=="function"?queueMicrotask:typeof mf<"u"?function(e){return mf.resolve(null).then(e).catch(Vp)}:pf;function Vp(e){setTimeout(function(){throw e})}function fn(e){return e==="head"}function gf(e,t){var l=t,n=0;do{var a=l.nextSibling;if(e.removeChild(l),a&&a.nodeType===8)if(l=a.data,l==="/$"||l==="/&"){if(n===0){e.removeChild(a),Ta(t);return}n--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")n++;else if(l==="html")ci(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,ci(l);for(var i=l.firstChild;i;){var s=i.nextSibling,d=i.nodeName;i[vl]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=s}}else l==="body"&&ci(e.ownerDocument.body);l=a}while(l);Ta(t)}function bf(e,t){var l=e;e=0;do{var n=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),n&&n.nodeType===8)if(l=n.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=n}while(l)}function Mr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Mr(l),za(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function Pp(e,t,l,n){for(;e.nodeType===1;){var a=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[vl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=dl(e.nextSibling),e===null)break}return null}function Zp(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=dl(e.nextSibling),e===null))return null;return e}function xf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=dl(e.nextSibling),e===null))return null;return e}function Ar(e){return e.data==="$?"||e.data==="$~"}function Lr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qp(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var n=function(){t(),l.removeEventListener("DOMContentLoaded",n)};l.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function dl(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Dr=null;function yf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return dl(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function vf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function wf(e,t,l){switch(t=bo(l),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ci(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);za(e)}var ul=new Map,Sf=new Set;function xo(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Vl=le.d;le.d={f:Kp,r:Wp,D:$p,C:Ip,L:Jp,m:em,X:lm,S:tm,M:nm};function Kp(){var e=Vl.f(),t=ro();return e||t}function Wp(e){var t=Zl(e);t!==null&&t.tag===5&&t.type==="form"?_d(t):Vl.r(e)}var wa=typeof document>"u"?null:document;function Cf(e,t,l){var n=wa;if(n&&typeof t=="string"&&t){var a=nl(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof l=="string"&&(a+='[crossorigin="'+l+'"]'),Sf.has(a)||(Sf.add(a),e={rel:e,crossOrigin:l,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),Et(t,"link",e),wt(t),n.head.appendChild(t)))}}function $p(e){Vl.D(e),Cf("dns-prefetch",e,null)}function Ip(e,t){Vl.C(e,t),Cf("preconnect",e,t)}function Jp(e,t,l){Vl.L(e,t,l);var n=wa;if(n&&e&&t){var a='link[rel="preload"][as="'+nl(t)+'"]';t==="image"&&l&&l.imageSrcSet?(a+='[imagesrcset="'+nl(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(a+='[imagesizes="'+nl(l.imageSizes)+'"]')):a+='[href="'+nl(e)+'"]';var i=a;switch(t){case"style":i=Sa(e);break;case"script":i=Ca(e)}ul.has(i)||(e=b({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),ul.set(i,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(di(i))||t==="script"&&n.querySelector(ui(i))||(t=n.createElement("link"),Et(t,"link",e),wt(t),n.head.appendChild(t)))}}function em(e,t){Vl.m(e,t);var l=wa;if(l&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+nl(n)+'"][href="'+nl(e)+'"]',i=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Ca(e)}if(!ul.has(i)&&(e=b({rel:"modulepreload",href:e},t),ul.set(i,e),l.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(ui(i)))return}n=l.createElement("link"),Et(n,"link",e),wt(n),l.head.appendChild(n)}}}function tm(e,t,l){Vl.S(e,t,l);var n=wa;if(n&&e){var a=Gn(n).hoistableStyles,i=Sa(e);t=t||"default";var s=a.get(i);if(!s){var d={loading:0,preload:null};if(s=n.querySelector(di(i)))d.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":t},l),(l=ul.get(i))&&kr(e,l);var w=s=n.createElement("link");wt(w),Et(w,"link",e),w._p=new Promise(function(R,Q){w.onload=R,w.onerror=Q}),w.addEventListener("load",function(){d.loading|=1}),w.addEventListener("error",function(){d.loading|=2}),d.loading|=4,yo(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:d},a.set(i,s)}}}function lm(e,t){Vl.X(e,t);var l=wa;if(l&&e){var n=Gn(l).hoistableScripts,a=Ca(e),i=n.get(a);i||(i=l.querySelector(ui(a)),i||(e=b({src:e,async:!0},t),(t=ul.get(a))&&Hr(e,t),i=l.createElement("script"),wt(i),Et(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function nm(e,t){Vl.M(e,t);var l=wa;if(l&&e){var n=Gn(l).hoistableScripts,a=Ca(e),i=n.get(a);i||(i=l.querySelector(ui(a)),i||(e=b({src:e,async:!0,type:"module"},t),(t=ul.get(a))&&Hr(e,t),i=l.createElement("script"),wt(i),Et(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function Tf(e,t,l,n){var a=(a=ne.current)?xo(a):null;if(!a)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=Sa(l.href),l=Gn(a).hoistableStyles,n=l.get(t),n||(n={type:"style",instance:null,count:0,state:null},l.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=Sa(l.href);var i=Gn(a).hoistableStyles,s=i.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=a.querySelector(di(e)))&&!i._p&&(s.instance=i,s.state.loading=5),ul.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},ul.set(e,l),i||am(a,e,l,s.state))),t&&n===null)throw Error(r(528,""));return s}if(t&&n!==null)throw Error(r(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ca(l),l=Gn(a).hoistableScripts,n=l.get(t),n||(n={type:"script",instance:null,count:0,state:null},l.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Sa(e){return'href="'+nl(e)+'"'}function di(e){return'link[rel="stylesheet"]['+e+"]"}function jf(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function am(e,t,l,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Et(t,"link",l),wt(t),e.head.appendChild(t))}function Ca(e){return'[src="'+nl(e)+'"]'}function ui(e){return"script[async]"+e}function Nf(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+nl(l.href)+'"]');if(n)return t.instance=n,wt(n),n;var a=b({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),wt(n),Et(n,"style",a),yo(n,l.precedence,e),t.instance=n;case"stylesheet":a=Sa(l.href);var i=e.querySelector(di(a));if(i)return t.state.loading|=4,t.instance=i,wt(i),i;n=jf(l),(a=ul.get(a))&&kr(n,a),i=(e.ownerDocument||e).createElement("link"),wt(i);var s=i;return s._p=new Promise(function(d,w){s.onload=d,s.onerror=w}),Et(i,"link",n),t.state.loading|=4,yo(i,l.precedence,e),t.instance=i;case"script":return i=Ca(l.src),(a=e.querySelector(ui(i)))?(t.instance=a,wt(a),a):(n=l,(a=ul.get(i))&&(n=b({},l),Hr(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),wt(a),Et(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,yo(n,l.precedence,e));return t.instance}function yo(e,t,l){for(var n=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,i=a,s=0;s<n.length;s++){var d=n[s];if(d.dataset.precedence===t)i=d;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function kr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var vo=null;function Ef(e,t,l){if(vo===null){var n=new Map,a=vo=new Map;a.set(l,n)}else a=vo,n=a.get(l),n||(n=new Map,a.set(l,n));if(n.has(e))return n;for(n.set(e,null),l=l.getElementsByTagName(e),a=0;a<l.length;a++){var i=l[a];if(!(i[vl]||i[nt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var d=n.get(s);d?d.push(i):n.set(s,[i])}}return n}function zf(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function im(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Mf(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function om(e,t,l,n){if(l.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var a=Sa(n.href),i=t.querySelector(di(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=wo.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,wt(i);return}i=t.ownerDocument||t,n=jf(n),(a=ul.get(a))&&kr(n,a),i=i.createElement("link"),wt(i);var s=i;s._p=new Promise(function(d,w){s.onload=d,s.onerror=w}),Et(i,"link",n),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=wo.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Rr=0;function sm(e,t){return e.stylesheets&&e.count===0&&Co(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var n=setTimeout(function(){if(e.stylesheets&&Co(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Rr===0&&(Rr=62500*Fp());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Co(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Rr?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function wo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Co(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var So=null;function Co(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,So=new Map,t.forEach(rm,e),So=null,wo.call(e))}function rm(e,t){if(!(t.state.loading&4)){var l=So.get(e);if(l)var n=l.get(null);else{l=new Map,So.set(e,l);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var s=a[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(l.set(s.dataset.precedence,s),n=s)}n&&l.set(null,n)}a=t.instance,s=a.getAttribute("data-precedence"),i=l.get(s)||n,i===n&&l.set(null,a),l.set(s,a),this.count++,n=wo.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var fi={$$typeof:W,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function cm(e,t,l,n,a,i,s,d,w){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=$e(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$e(0),this.hiddenUpdates=$e(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=w,this.incompleteTransitions=new Map}function Af(e,t,l,n,a,i,s,d,w,R,Q,ee){return e=new cm(e,t,l,s,w,R,Q,ee,d),t=1,i===!0&&(t|=24),i=Qt(3,null,null,t),e.current=i,i.stateNode=e,t=ps(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:l,cache:t},xs(i),e}function Lf(e){return e?(e=ea,e):ea}function Df(e,t,l,n,a,i){a=Lf(a),n.context===null?n.context=a:n.pendingContext=a,n=en(t),n.payload={element:l},i=i===void 0?null:i,i!==null&&(n.callback=i),l=tn(e,n,t),l!==null&&(Yt(l,e,t),Ga(l,e,t))}function kf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Br(e,t){kf(e,t),(e=e.alternate)&&kf(e,t)}function Hf(e){if(e.tag===13||e.tag===31){var t=En(e,67108864);t!==null&&Yt(t,e,67108864),Br(e,67108864)}}function Rf(e){if(e.tag===13||e.tag===31){var t=Jt();t=Nl(t);var l=En(e,t);l!==null&&Yt(l,e,t),Br(e,t)}}var To=!0;function dm(e,t,l,n){var a=x.T;x.T=null;var i=le.p;try{le.p=2,Or(e,t,l,n)}finally{le.p=i,x.T=a}}function um(e,t,l,n){var a=x.T;x.T=null;var i=le.p;try{le.p=8,Or(e,t,l,n)}finally{le.p=i,x.T=a}}function Or(e,t,l,n){if(To){var a=_r(n);if(a===null)Cr(e,t,n,jo,l),Of(e,n);else if(hm(a,e,t,l,n))n.stopPropagation();else if(Of(e,n),t&4&&-1<fm.indexOf(e)){for(;a!==null;){var i=Zl(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Vt(i.pendingLanes);if(s!==0){var d=i;for(d.pendingLanes|=2,d.entangledLanes|=2;s;){var w=1<<31-De(s);d.entanglements[1]|=w,s&=~w}Tl(i),(qe&6)===0&&(oo=Be()+500,oi(0))}}break;case 31:case 13:d=En(i,2),d!==null&&Yt(d,i,2),ro(),Br(i,2)}if(i=_r(n),i===null&&Cr(e,t,n,jo,l),i===a)break;a=i}a!==null&&n.stopPropagation()}else Cr(e,t,n,null,l)}}function _r(e){return e=qo(e),Ur(e)}var jo=null;function Ur(e){if(jo=null,e=El(e),e!==null){var t=f(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=g(t),e!==null)return e;e=null}else if(l===31){if(e=A(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return jo=e,null}function Bf(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ve()){case tt:return 2;case it:return 8;case ut:case fl:return 32;case kt:return 268435456;default:return 32}default:return 32}}var qr=!1,hn=null,pn=null,mn=null,hi=new Map,pi=new Map,gn=[],fm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Of(e,t){switch(e){case"focusin":case"focusout":hn=null;break;case"dragenter":case"dragleave":pn=null;break;case"mouseover":case"mouseout":mn=null;break;case"pointerover":case"pointerout":hi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pi.delete(t.pointerId)}}function mi(e,t,l,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Zl(t),t!==null&&Hf(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function hm(e,t,l,n,a){switch(t){case"focusin":return hn=mi(hn,e,t,l,n,a),!0;case"dragenter":return pn=mi(pn,e,t,l,n,a),!0;case"mouseover":return mn=mi(mn,e,t,l,n,a),!0;case"pointerover":var i=a.pointerId;return hi.set(i,mi(hi.get(i)||null,e,t,l,n,a)),!0;case"gotpointercapture":return i=a.pointerId,pi.set(i,mi(pi.get(i)||null,e,t,l,n,a)),!0}return!1}function _f(e){var t=El(e.target);if(t!==null){var l=f(t);if(l!==null){if(t=l.tag,t===13){if(t=g(l),t!==null){e.blockedOn=t,Rt(e.priority,function(){Rf(l)});return}}else if(t===31){if(t=A(l),t!==null){e.blockedOn=t,Rt(e.priority,function(){Rf(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function No(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=_r(e.nativeEvent);if(l===null){l=e.nativeEvent;var n=new l.constructor(l.type,l);Uo=n,l.target.dispatchEvent(n),Uo=null}else return t=Zl(l),t!==null&&Hf(t),e.blockedOn=l,!1;t.shift()}return!0}function Uf(e,t,l){No(e)&&l.delete(t)}function pm(){qr=!1,hn!==null&&No(hn)&&(hn=null),pn!==null&&No(pn)&&(pn=null),mn!==null&&No(mn)&&(mn=null),hi.forEach(Uf),pi.forEach(Uf)}function Eo(e,t){e.blockedOn===t&&(e.blockedOn=null,qr||(qr=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,pm)))}var zo=null;function qf(e){zo!==e&&(zo=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){zo===e&&(zo=null);for(var t=0;t<e.length;t+=3){var l=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(Ur(n||l)===null)continue;break}var i=Zl(l);i!==null&&(e.splice(t,3),t-=3,_s(i,{pending:!0,data:a,method:l.method,action:n},n,a))}}))}function Ta(e){function t(w){return Eo(w,e)}hn!==null&&Eo(hn,e),pn!==null&&Eo(pn,e),mn!==null&&Eo(mn,e),hi.forEach(t),pi.forEach(t);for(var l=0;l<gn.length;l++){var n=gn[l];n.blockedOn===e&&(n.blockedOn=null)}for(;0<gn.length&&(l=gn[0],l.blockedOn===null);)_f(l),l.blockedOn===null&&gn.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(n=0;n<l.length;n+=3){var a=l[n],i=l[n+1],s=a[ft]||null;if(typeof i=="function")s||qf(l);else if(s){var d=null;if(i&&i.hasAttribute("formAction")){if(a=i,s=i[ft]||null)d=s.formAction;else if(Ur(a)!==null)continue}else d=s.action;typeof d=="function"?l[n+1]=d:(l.splice(n,3),n-=3),qf(l)}}}function Ff(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(l,20)}function l(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Fr(e){this._internalRoot=e}Mo.prototype.render=Fr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var l=t.current,n=Jt();Df(l,n,e,t,null,null)},Mo.prototype.unmount=Fr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Df(e.current,2,null,e,null,null),ro(),t[tl]=null}};function Mo(e){this._internalRoot=e}Mo.prototype.unstable_scheduleHydration=function(e){if(e){var t=we();e={blockedOn:null,target:e,priority:t};for(var l=0;l<gn.length&&t!==0&&t<gn[l].priority;l++);gn.splice(l,0,e),l===0&&_f(e)}};var Yf=p.version;if(Yf!=="19.2.0")throw Error(r(527,Yf,"19.2.0"));le.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(t),e=e!==null?T(e):null,e=e===null?null:e.stateNode,e};var mm={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ao=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ao.isDisabled&&Ao.supportsFiber)try{Xt=Ao.inject(mm),ot=Ao}catch{}}return bi.createRoot=function(e,t){if(!v(e))throw Error(r(299));var l=!1,n="",a=Qd,i=Kd,s=Wd;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Af(e,1,!1,null,null,l,n,null,a,i,s,Ff),e[tl]=t.current,Sr(e),new Fr(t)},bi.hydrateRoot=function(e,t,l){if(!v(e))throw Error(r(299));var n=!1,a="",i=Qd,s=Kd,d=Wd,w=null;return l!=null&&(l.unstable_strictMode===!0&&(n=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(s=l.onCaughtError),l.onRecoverableError!==void 0&&(d=l.onRecoverableError),l.formState!==void 0&&(w=l.formState)),t=Af(e,1,!0,t,l??null,n,a,w,i,s,d,Ff),t.context=Lf(null),l=t.current,n=Jt(),n=Nl(n),a=en(n),a.callback=null,tn(l,a,n),l=n,t.current.lanes=l,Lt(t,l),Tl(t),e[tl]=t.current,Sr(e),new Mo(t)},bi.version="19.2.0",bi}var If;function Nm(){if(If)return Gr.exports;If=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(p){console.error(p)}}return c(),Gr.exports=jm(),Gr.exports}var Em=Nm();const zm=ah(Em),Mm=({htmlCode:c,cssCode:p,jsCode:u,onHtmlChange:r,onCssChange:v,onJsChange:f,onClearCode:g,scrollToLine:A,onScrollComplete:y,t:m})=>{const T=N.useRef(null),b=N.useRef(null),E=N.useRef(!1),[C,M]=N.useState("html"),L={html:c,css:p,js:u},$={html:"htmlmixed",css:"css",js:"javascript"};N.useEffect(()=>{if(!T.current)return;let I;const W=setInterval(()=>{typeof CodeMirror<"u"&&(clearInterval(W),I=CodeMirror(T.current,{lineNumbers:!0,theme:"material-darker",mode:$[C],value:L[C],lineWrapping:!1}),b.current=I,I.on("change",B=>{if(E.current)return;const ae=B.getValue();(C==="html"?r:C==="css"?v:f)(ae)}))},100);return()=>{if(clearInterval(W),b.current){const B=b.current.getWrapperElement();B!=null&&B.parentNode&&B.parentNode.removeChild(B),b.current=null}}},[]),N.useEffect(()=>{const I=b.current;if(!I)return;const W=L[C],B=$[C];if(I.getOption("mode")!==B&&I.setOption("mode",B),I.getValue()!==W){E.current=!0;const ae=I.getCursor();I.setValue(W),I.setCursor(ae),setTimeout(()=>{E.current=!1},20)}},[C,c,p,u,L,$]),N.useEffect(()=>{const I=b.current;if(I&&A&&C==="html"){const W=A-1;I.scrollIntoView({line:W,ch:0},100),I.addLineClass(W,"background","cm-line-highlight"),setTimeout(()=>{I.getLineHandle(W)&&I.removeLineClass(W,"background","cm-line-highlight")},1500),y()}},[A,C,y]);const K=({tab:I,label:W})=>o.jsx("button",{onClick:()=>M(I),className:`px-4 py-2 text-sm font-medium transition-colors ${C===I?"text-white bg-[#282c34]":"text-gray-400 hover:text-white"}`,children:W});return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
        /* CodeMirror custom styles */
        .CodeMirror {
          height: 100%;
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
        }
        .CodeMirror-gutters {
          background-color: #21252b !important;
          border-right: 1px solid #3a3f4c;
        }
        .cm-line-highlight {
          background-color: rgba(255, 255, 0, 0.15);
        }
        /* Scrollbar styles for CodeMirror */
        .CodeMirror-scrollbar-filler, .CodeMirror-gutter-filler {
          background-color: #282c34;
        }
        .CodeMirror-vscrollbar::-webkit-scrollbar,
        .CodeMirror-hscrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .CodeMirror-vscrollbar::-webkit-scrollbar-track,
        .CodeMirror-hscrollbar::-webkit-scrollbar-track {
          background: #282c34;
        }
        .CodeMirror-vscrollbar::-webkit-scrollbar-thumb,
        .CodeMirror-hscrollbar::-webkit-scrollbar-thumb {
          background-color: #555;
          border-radius: 4px;
          border: 2px solid #282c34;
        }
        .CodeMirror-vscrollbar::-webkit-scrollbar-thumb:hover,
        .CodeMirror-hscrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #777;
        }
      `}),o.jsxs("div",{className:"flex flex-col h-full bg-[#282c34] rounded-lg shadow-inner",children:[o.jsxs("div",{className:"bg-gray-700 text-white px-2 rounded-t-lg font-medium flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center",children:[o.jsx(K,{tab:"html",label:"HTML"}),o.jsx(K,{tab:"css",label:"CSS"}),o.jsx(K,{tab:"js",label:"JavaScript"})]}),o.jsxs("button",{onClick:()=>g(C),title:m("editor.clearCode",{tab:C.toUpperCase()}),className:"text-gray-400 hover:text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 transition-colors",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"})}),m("editor.clearCodeShort")]})]}),o.jsx("div",{ref:T,className:"flex-grow w-full rounded-b-lg overflow-hidden relative"})]})]})},Am=`
    .selected-element-highlight {
      outline: 2px solid #3b82f6 !important;
      outline-offset: 2px;
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
    }
    *:hover {
      outline: 1px dashed #a0aec0;
    }
    .selected-element-highlight:hover {
       outline: 2px solid #3b82f6 !important;
    }
    [contenteditable="true"] {
      outline: 2px solid #dc2626 !important; /* Changed from green to red for editing state */
      cursor: text;
    }
    .is-dragging, .is-dragging * {
        user-select: none !important;
        -webkit-user-select: none !important;
        cursor: move !important;
    }
    #mini-toolbar {
        position: absolute;
        background-color: white;
        border-radius: 6px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        display: flex;
        gap: 4px;
        padding: 4px;
        z-index: 10000;
        transform: translateY(-100%) translateY(-8px);
        transition: opacity 0.1s ease-in-out;
    }
    #mini-toolbar button {
        background: none;
        border: none;
        cursor: pointer;
        padding: 6px;
        border-radius: 4px;
        color: #4a5568;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    #mini-toolbar button:hover {
        background-color: #f1f3f5;
        color: #1a202c;
    }
    .drag-ghost {
      position: absolute;
      pointer-events: none;
      opacity: 0.7;
      z-index: 10001;
    }
    .drop-zone-highlight {
        outline: 2px dashed #3b82f6 !important;
        outline-offset: 2px;
        background-color: rgba(59, 130, 246, 0.1);
    }
    .drop-placeholder {
        background-color: rgba(59, 130, 246, 0.3);
        flex-shrink: 0;
    }
    /* Animation Keyframes */
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes slideUp {
        from { opacity: 0; transform: translateY(var(--anim-distance, 20px)); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideDown {
        from { opacity: 0; transform: translateY(calc(var(--anim-distance, 20px) * -1)); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(calc(var(--anim-distance, 20px) * -1)); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(var(--anim-distance, 20px)); }
        to { opacity: 1; transform: translateX(0); }
    }
    /* Animation Classes */
    .anim-fade-in {
        animation-name: fadeIn;
        animation-fill-mode: forwards;
        animation-timing-function: ease-out;
    }
    .anim-slide-up {
        animation-name: slideUp;
        animation-fill-mode: forwards;
        animation-timing-function: ease-out;
    }
    .anim-slide-down {
        animation-name: slideDown;
        animation-fill-mode: forwards;
        animation-timing-function: ease-out;
    }
    .anim-slide-in-left {
        animation-name: slideInLeft;
        animation-fill-mode: forwards;
        animation-timing-function: ease-out;
    }
    .anim-slide-in-right {
        animation-name: slideInRight;
        animation-fill-mode: forwards;
        animation-timing-function: ease-out;
    }
  `,Lm=`
    // Wrap script in a DOMContentLoaded listener to ensure everything is ready.
    document.addEventListener('DOMContentLoaded', () => {
      let currentSelectedSelectors = [];
      let resizerDiv = null;
      let miniToolbar = null;
      let ignoreNextClick = false;
      let selectionBox = null;
      let isSelecting = false;
      let startX = 0;
      let startY = 0;
      let isMultiSelectModeEnabled = false;

      function getCssPath(el) {
        if (!(el instanceof Element) || el.id?.startsWith('resizer-handle') || el.id === 'page-resize-handle' || el.closest('#mini-toolbar')) return null;
        const path = [];
        while (el && el.nodeType === Node.ELEMENT_NODE) {
            let selector = el.nodeName.toLowerCase();
            // FIX for Font Awesome SVG replacement: treat FA SVGs as <i> tags for path generation.
            if (selector === 'svg' && el.classList.contains('svg-inline--fa')) {
                selector = 'i';
            }

            if (el.id) {
                selector = '#' + el.id;
                path.unshift(selector);
                break;
            } else {
                let sib = el, nth = 1;
                while (sib = sib.previousElementSibling) {
                    let sibSelector = sib.nodeName.toLowerCase();
                    if (sibSelector === 'svg' && sib.classList.contains('svg-inline--fa')) {
                        sibSelector = 'i';
                    }
                    if (sibSelector === selector) nth++;
                }
                if (nth !== 1) selector += ":nth-of-type(" + nth + ")";
            }
            path.unshift(selector);
            if (el.parentNode && el.parentNode.nodeType !== Node.ELEMENT_NODE) break;
            el = el.parentNode;
        }
        return path.join(" > ");
      }
      
      const findTargetElement = (startEl) => {
          let finalTarget = startEl;
          const imageWrapper = finalTarget.closest('.image-wrapper');
          const chartContainer = finalTarget.closest('.chart-container');
          const table = finalTarget.closest('table');
          
          if (imageWrapper && imageWrapper.contains(finalTarget)) {
              finalTarget = imageWrapper;
          } else if (chartContainer && chartContainer.contains(finalTarget)) {
              finalTarget = chartContainer;
          } else if (table && table.contains(finalTarget) && finalTarget.tagName !== 'TABLE') {
              finalTarget = table;
          }
          return finalTarget;
      };

      function createOrUpdateMiniToolbar(element) {
          if (!miniToolbar) {
              miniToolbar = document.createElement('div');
              miniToolbar.id = 'mini-toolbar';
              miniToolbar.style.opacity = '0';

              const duplicateButton = document.createElement('button');
              duplicateButton.title = '요소 복제';
              duplicateButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2 2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
              duplicateButton.onclick = (e) => {
                  e.stopPropagation();
                  if (currentSelectedSelectors.length === 1) {
                      const elToDupe = document.querySelector(currentSelectedSelectors[0]);
                      if (elToDupe) {
                          const rect = elToDupe.getBoundingClientRect();
                          const serializableRect = { top: rect.top, left: rect.left };
                          window.parent.postMessage({ type: 'duplicate-element', payload: { selector: currentSelectedSelectors[0], rect: serializableRect } }, '*');
                      }
                  }
              };
              miniToolbar.appendChild(duplicateButton);

              const deleteButton = document.createElement('button');
              deleteButton.title = '요소 삭제';
              deleteButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';
              deleteButton.onclick = (e) => {
                  e.stopPropagation();
                  if (currentSelectedSelectors.length > 0) {
                      window.parent.postMessage({ type: 'delete-element' }, '*');
                  }
              };
              miniToolbar.appendChild(deleteButton);
              document.body.appendChild(miniToolbar);
          }

          if (element) {
              const rect = element.getBoundingClientRect();
              miniToolbar.style.left = (rect.left + window.scrollX) + 'px';
              miniToolbar.style.top = (rect.top + window.scrollY) + 'px';
              miniToolbar.style.opacity = '1';
          } else {
              miniToolbar.style.opacity = '0';
          }
      }
      
      function buildElementInfo(element) {
        const computedStyle = getComputedStyle(element);
        const link = element.closest('a');
        const lineHeightStr = computedStyle.lineHeight;
        let lineHeight = 1.5; // default for 'normal'
        if (lineHeightStr !== 'normal') {
            const lhPx = parseFloat(lineHeightStr);
            const fsPx = parseFloat(computedStyle.fontSize);
            if (fsPx > 0 && !isNaN(lhPx)) {
                lineHeight = parseFloat((lhPx / fsPx).toFixed(2));
            }
        }

        return {
          id: getCssPath(element),
          tagName: element.tagName,
          text: element.innerHTML,
          currentFontSize: Math.round(parseFloat(computedStyle.fontSize)),
          currentWidth: Math.round(element.offsetWidth),
          currentHeight: Math.round(element.offsetHeight),
          currentTop: element.offsetTop,
          currentLeft: element.offsetLeft,
          color: computedStyle.color,
          backgroundColor: computedStyle.backgroundColor,
          fontWeight: computedStyle.fontWeight,
          fontStyle: computedStyle.fontStyle,
          textDecoration: computedStyle.textDecorationLine,
          textAlign: computedStyle.textAlign,
          fontFamily: computedStyle.fontFamily,
          isLink: !!link,
          linkHref: link ? link.getAttribute('href') || '' : '',
          linkTarget: link ? link.getAttribute('target') || '' : '',
          paddingTop: Math.round(parseFloat(computedStyle.paddingTop)),
          paddingRight: Math.round(parseFloat(computedStyle.paddingRight)),
          paddingBottom: Math.round(parseFloat(computedStyle.paddingBottom)),
          paddingLeft: Math.round(parseFloat(computedStyle.paddingLeft)),
          marginTop: Math.round(parseFloat(computedStyle.marginTop)),
          marginRight: Math.round(parseFloat(computedStyle.marginRight)),
          marginBottom: Math.round(parseFloat(computedStyle.marginBottom)),
          marginLeft: Math.round(parseFloat(computedStyle.marginLeft)),
          borderWidth: Math.round(parseFloat(computedStyle.borderTopWidth)),
          borderStyle: computedStyle.borderTopStyle,
          borderColor: computedStyle.borderTopColor,
          borderRadius: Math.round(parseFloat(computedStyle.borderRadius)),
          boxShadow: computedStyle.boxShadow,
          opacity: parseFloat(computedStyle.opacity),
          zIndex: computedStyle.zIndex === 'auto' ? 0 : parseInt(computedStyle.zIndex, 10),
          position: computedStyle.position,
          display: computedStyle.display,
          flexDirection: computedStyle.flexDirection,
          alignItems: computedStyle.alignItems,
          justifyContent: computedStyle.justifyContent,
          lineNumber: element.dataset.lineNumber ? parseInt(element.dataset.lineNumber, 10) : 0,
          animationDuration: computedStyle.animationDuration,
          lineHeight: lineHeight,
        };
      }

      document.addEventListener('click', (e) => {
          if (ignoreNextClick) {
              ignoreNextClick = false;
              e.preventDefault();
              e.stopPropagation();
              return;
          }

          const target = e.target;
          if (!target || target.id?.startsWith('resizer-handle') || target.id === 'page-resize-handle' || target.isContentEditable || target.closest('#mini-toolbar')) {
              return;
          }
          
          e.preventDefault();
          e.stopPropagation();

          const bodyBg = getComputedStyle(document.body).backgroundColor;
          const isShiftPressed = e.shiftKey;
          
          // Find containing slide for context
          const containingSlide = target.closest('.slide-item, [class*="slide-"]');
          const slideSelector = containingSlide ? getCssPath(containingSlide) : null;

          if (target === document.body || target === document.documentElement) {
              if(!isMultiSelectModeEnabled && !isShiftPressed) window.parent.postMessage({ type: 'element-select', payload: { info: null, bodyBg, slideSelector: null } }, '*');
              return;
          }
          
          const finalTarget = findTargetElement(target);
          const selector = getCssPath(finalTarget);

          if (!selector) {
              if(!isMultiSelectModeEnabled && !isShiftPressed) window.parent.postMessage({ type: 'element-select', payload: { info: null, bodyBg, slideSelector } }, '*');
              return;
          }

          const info = buildElementInfo(finalTarget);
          
          if (isMultiSelectModeEnabled || isShiftPressed) {
              window.parent.postMessage({ type: 'element-toggle-select', payload: { info, slideSelector } }, '*');
          } else {
              window.parent.postMessage({ type: 'element-select', payload: { info, bodyBg, slideSelector } }, '*');
          }
      }, true);
      
      document.addEventListener('dblclick', (e) => {
          const target = e.target;
          if (!target || target.id?.startsWith('resizer-handle') || target.id === 'page-resize-handle') return;

          e.preventDefault();
          e.stopPropagation();

          const finalTarget = findTargetElement(target);

          finalTarget.contentEditable = true;
          finalTarget.focus();
          
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(finalTarget);
          range.collapse(false);
          selection.removeAllRanges();
          selection.addRange(range);

          const originalHtml = finalTarget.innerHTML;

          const cleanup = () => {
              finalTarget.contentEditable = false;
              finalTarget.removeEventListener('blur', onBlur);
              finalTarget.removeEventListener('keydown', onKeydown);
          };

          const onBlur = () => {
              cleanup();
              const newHtml = finalTarget.innerHTML;
              if (newHtml !== originalHtml) {
                const selector = getCssPath(finalTarget);
                if(selector) {
                    window.parent.postMessage({
                        type: 'element-text-update',
                        payload: { selector: selector, newHtml: newHtml }
                    }, '*');
                }
              }
          };
          
          const onKeydown = (ev) => {
            if (ev.key === 'Enter' && !ev.shiftKey) {
              ev.preventDefault();
              finalTarget.blur();
            } else if (ev.key === 'Escape') {
              finalTarget.innerHTML = originalHtml;
              finalTarget.blur();
            }
          };

          finalTarget.addEventListener('blur', onBlur);
          finalTarget.addEventListener('keydown', onKeydown);
      });

      function createOrUpdateResizer(element) {
          if (resizerDiv) resizerDiv.remove();
          if (!element) return;

          resizerDiv = document.createElement('div');
          resizerDiv.style.position = 'absolute';
          resizerDiv.style.pointerEvents = 'none';
          resizerDiv.style.zIndex = '9998';
          resizerDiv.style.border = '1px solid #3b82f6';

          const rect = element.getBoundingClientRect();
          resizerDiv.style.left = (rect.left + window.scrollX) + 'px';
          resizerDiv.style.top = (rect.top + window.scrollY) + 'px';
          resizerDiv.style.width = rect.width + 'px';
          resizerDiv.style.height = rect.height + 'px';
          document.body.appendChild(resizerDiv);
          
          const updateResizerPosition = (el) => {
              if (!resizerDiv) return;
              const currentRect = el.getBoundingClientRect();
              resizerDiv.style.left = (currentRect.left + window.scrollX) + 'px';
              resizerDiv.style.top = (currentRect.top + window.scrollY) + 'px';
              resizerDiv.style.width = currentRect.width + 'px';
              resizerDiv.style.height = currentRect.height + 'px';
          };

          const handles = [
              { name: 'tl', cursor: 'nwse-resize', top: '-4px', left: '-4px' },
              { name: 'tc', cursor: 'ns-resize', top: '-4px', left: '50%', transform: 'translateX(-50%)' },
              { name: 'tr', cursor: 'nesw-resize', top: '-4px', right: '-4px' },
              { name: 'ml', cursor: 'ew-resize', top: '50%', left: '-4px', transform: 'translateY(-50%)' },
              { name: 'mr', cursor: 'ew-resize', top: '50%', right: '-4px', transform: 'translateY(-50%)' },
              { name: 'bl', cursor: 'nesw-resize', bottom: '-4px', left: '-4px' },
              { name: 'bc', cursor: 'ns-resize', bottom: '-4px', left: '50%', transform: 'translateX(-50%)' },
              { name: 'br', cursor: 'nwse-resize', bottom: '-4px', right: '-4px' },
          ];
          
          handles.forEach(handleInfo => {
              const handle = document.createElement('div');
              handle.id = 'resizer-handle-' + handleInfo.name;
              Object.assign(handle.style, {
                  position: 'absolute', width: '8px', height: '8px',
                  backgroundColor: '#3b82f6', border: '1px solid white',
                  cursor: handleInfo.cursor, pointerEvents: 'all', zIndex: '9999',
                  top: handleInfo.top, bottom: handleInfo.bottom,
                  left: handleInfo.left, right: handleInfo.right,
                  transform: handleInfo.transform || ''
              });
              
              handle.addEventListener('mousedown', (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  
                  const computedStyle = getComputedStyle(element);
                  const isAbsolute = computedStyle.position === 'absolute';

                  const startX = e.clientX;
                  const startY = e.clientY;
                  const startWidth = element.offsetWidth;
                  const startHeight = element.offsetHeight;
                  const startTop = element.offsetTop;
                  const startLeft = element.offsetLeft;
                  const cs = window.getComputedStyle(element);
                  const startMarginLeft = parseFloat(cs.marginLeft);
                  const startMarginTop = parseFloat(cs.marginTop);
                  let needsPositionUpdate = false;

                  if (isAbsolute) {
                      if (cs.transform !== 'none') {
                          needsPositionUpdate = true;
                          const parent = element.offsetParent || document.body;
                          const parentRect = parent.getBoundingClientRect();
                          const rect = element.getBoundingClientRect();
                          const newTop = rect.top - parentRect.top;
                          const newLeft = rect.left - parentRect.left;
                          element.style.top = newTop + 'px';
                          element.style.left = newLeft + 'px';
                          element.style.transform = 'none';
                          element.style.margin = '0px';
                      }
                  }

                  const onMouseMove = (moveEvent) => {
                      const dx = moveEvent.clientX - startX;
                      const dy = moveEvent.clientY - startY;

                      if (isAbsolute) {
                          let newWidth = startWidth, newHeight = startHeight, newTop = startTop, newLeft = startLeft;
                          
                          const isCornerHandle = ['tl', 'tr', 'bl', 'br'].includes(handleInfo.name);
                          const maintainAspectRatio = isCornerHandle && (element.tagName === 'IMG' || element.classList.contains('image-wrapper'));

                          if (element.classList.contains('image-wrapper')) {
                              const img = element.querySelector('img');
                              if (img) img.style.objectFit = maintainAspectRatio ? 'cover' : 'fill';
                          }

                          if (maintainAspectRatio) {
                              const aspectRatio = startWidth / startHeight;
                              let widthChange = 0;
                              if (handleInfo.name.includes('r')) widthChange = dx;
                              if (handleInfo.name.includes('l')) widthChange = -dx;
                              let heightChange = 0;
                              if (handleInfo.name.includes('b')) heightChange = dy;
                              if (handleInfo.name.includes('t')) heightChange = -dy;
                              
                              if (Math.abs(widthChange) / startWidth > Math.abs(heightChange) / startHeight) {
                                  newWidth = startWidth + widthChange;
                                  newHeight = newWidth / aspectRatio;
                              } else {
                                  newHeight = startHeight + heightChange;
                                  newWidth = newHeight * aspectRatio;
                              }
                              if (handleInfo.name.includes('l')) newLeft = startLeft + (startWidth - newWidth);
                              if (handleInfo.name.includes('t')) newTop = startTop + (startHeight - newHeight);
                          } else {
                              if (handleInfo.name.includes('r')) newWidth = startWidth + dx;
                              if (handleInfo.name.includes('l')) { newWidth = startWidth - dx; newLeft = startLeft + dx; }
                              if (handleInfo.name.includes('b')) newHeight = startHeight + dy;
                              if (handleInfo.name.includes('t')) { newHeight = startHeight - dy; newTop = startTop + dy; }
                          }

                          if (newWidth > 10) { element.style.width = newWidth + 'px'; element.style.left = newLeft + 'px'; }
                          if (newHeight > 10) { element.style.height = newHeight + 'px'; element.style.top = newTop + 'px'; }
                      } else {
                          const parent = element.parentElement;
                          const isFlexChild = parent && getComputedStyle(parent).display === 'flex';
                          let newWidth = startWidth, newHeight = startHeight, newMarginLeft = startMarginLeft, newMarginTop = startMarginTop;
                          
                          if (handleInfo.name.includes('r')) newWidth = startWidth + dx;
                          if (handleInfo.name.includes('l')) { newWidth = startWidth - dx; newMarginLeft = startMarginLeft + dx; }
                          if (handleInfo.name.includes('b')) newHeight = startHeight + dy;
                          if (handleInfo.name.includes('t')) { newHeight = startHeight - dy; newMarginTop = startMarginTop + dy; }

                          if (newWidth > 10) {
                              if (isFlexChild) {
                                  element.style.flexBasis = newWidth + 'px';
                                  element.style.flexGrow = '0';
                                  element.style.flexShrink = '0';
                              } else {
                                  element.style.width = newWidth + 'px';
                              }
                              element.style.marginLeft = newMarginLeft + 'px';
                          }
                          if (newHeight > 10) {
                              element.style.height = newHeight + 'px';
                              element.style.marginTop = newMarginTop + 'px';
                          }
                      }
                      updateResizerPosition(element);
                  };
                  
                  const onMouseUp = () => {
                      document.removeEventListener('mousemove', onMouseMove);
                      document.removeEventListener('mouseup', onMouseUp);

                      const elementSelector = getCssPath(element);
                      let stylesToUpdate = {};
                      const updates = [];
                      
                      if (isAbsolute) {
                          stylesToUpdate = { 
                              width: element.style.width, height: element.style.height,
                              top: element.style.top, left: element.style.left
                          };
                          if (needsPositionUpdate) {
                              stylesToUpdate.transform = 'none';
                              stylesToUpdate.margin = '0px';
                          }
                          updates.push({ selector: elementSelector, styles: stylesToUpdate });
                          if (element.classList.contains('image-wrapper')) {
                              const img = element.querySelector('img');
                              if (img) {
                                  const isCornerHandle = ['tl', 'tr', 'bl', 'br'].includes(handleInfo.name);
                                  updates.push({
                                      selector: getCssPath(img),
                                      styles: { objectFit: isCornerHandle ? 'cover' : 'fill' }
                                  });
                              }
                          }
                      } else {
                          const parent = element.parentElement;
                          const isFlexChild = parent && getComputedStyle(parent).display === 'flex';
                          stylesToUpdate = { 
                              height: element.style.height,
                              marginLeft: element.style.marginLeft,
                              marginTop: element.style.marginTop
                          };
                          if (isFlexChild) {
                              stylesToUpdate.flexBasis = element.style.flexBasis;
                              stylesToUpdate.flexGrow = '0';
                              stylesToUpdate.flexShrink = '0';
                          } else {
                              stylesToUpdate.width = element.style.width;
                          }
                          updates.push({ selector: elementSelector, styles: stylesToUpdate });
                      }
                      
                      Object.keys(stylesToUpdate).forEach(key => {
                          if (stylesToUpdate[key] === '') delete stylesToUpdate[key];
                      });

                      if (updates.length > 1) {
                          window.parent.postMessage({ type: 'elements-styles-update', payload: { updates } }, '*');
                      } else if (updates.length === 1 && updates[0].selector) {
                          window.parent.postMessage({ type: 'element-styles-update', payload: updates[0] }, '*');
                      }
                  };

                  document.addEventListener('mousemove', onMouseMove);
                  document.addEventListener('mouseup', onMouseUp, { once: true });
              });
              resizerDiv.appendChild(handle);
          });
      }

      function onDragStart(e) {
          const element = e.currentTarget;
          if (e.button !== 0 || e.target.isContentEditable || e.target.id.startsWith('resizer-handle-')) return;
      
          e.preventDefault();
          e.stopPropagation();
      
          let isDragging = false;
          const isAbsolute = getComputedStyle(element).position === 'absolute';
          const startX = e.clientX;
          const startY = e.clientY;
      
          const rect = element.getBoundingClientRect();
          const docInitialTop = rect.top + window.scrollY;
          const docInitialLeft = rect.left + window.scrollX;
      
          let ghost, placeholder, dropTargets, currentDropTarget;
          let accumulatedX = 0;
          let accumulatedY = 0;
      
          function onDragMove(moveEvent) {
              if (!isDragging) {
                  if (Math.abs(moveEvent.clientX - startX) < 5 && Math.abs(moveEvent.clientY - startY) < 5) {
                      return;
                  }
                  isDragging = true;
                  document.body.classList.add('is-dragging');
      
                  ghost = element.cloneNode(true);
                  ghost.classList.add('drag-ghost');
                  ghost.style.border = '2px dashed #3b82f6';
                  Object.assign(ghost.style, {
                      boxSizing: 'border-box',
                      width: rect.width + 'px',
                      height: rect.height + 'px',
                      left: docInitialLeft + 'px',
                      top: docInitialTop + 'px',
                  });
                  document.body.appendChild(ghost);
      
                  if (!isAbsolute) {
                      element.style.opacity = '0.4';
                      dropTargets = Array.from(document.querySelectorAll('div, section, header, footer, main, article, aside')).filter(dz => {
                          const style = getComputedStyle(dz);
                          return dz !== element && !element.contains(dz) && (style.display === 'flex' || style.display === 'grid' || style.display === 'block');
                      });
                  }
              }
      
              moveEvent.preventDefault();
              accumulatedX += moveEvent.movementX;
              accumulatedY += moveEvent.movementY;
      
              ghost.style.left = (docInitialLeft + accumulatedX) + 'px';
              ghost.style.top = (docInitialTop + accumulatedY) + 'px';
      
              if (!isAbsolute) {
                  ghost.style.display = 'none';
                  const elUnder = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY);
                  ghost.style.display = '';
      
                  let foundTarget = null;
                  let parent = elUnder;
                  while (parent) {
                      if (dropTargets && dropTargets.includes(parent)) {
                          foundTarget = parent;
                          break;
                      }
                      parent = parent.parentElement;
                  }
      
                  if (currentDropTarget && currentDropTarget !== foundTarget) {
                      currentDropTarget.classList.remove('drop-zone-highlight');
                      if (placeholder) placeholder.remove();
                      placeholder = null;
                  }
      
                  currentDropTarget = foundTarget;
      
                  if (currentDropTarget) {
                      currentDropTarget.classList.add('drop-zone-highlight');
      
                      if (!placeholder) {
                          placeholder = document.createElement('div');
                          placeholder.classList.add('drop-placeholder');
                          Object.assign(placeholder.style, { width: rect.width + 'px', height: rect.height + 'px' });
                      }
      
                      const children = [...currentDropTarget.children].filter(c => c !== ghost && c !== placeholder);
                      let nextEl = null;
                      for (const child of children) {
                          const childRect = child.getBoundingClientRect();
                          if (moveEvent.clientY < childRect.top + childRect.height / 2) {
                              nextEl = child;
                              break;
                          }
                      }
                      currentDropTarget.insertBefore(placeholder, nextEl);
                  }
              }
          }
      
          function onDragEnd(upEvent) {
              document.removeEventListener('mousemove', onDragMove);
              document.removeEventListener('mouseup', onDragEnd);
              if (!isAbsolute) element.style.opacity = '';
      
              if (isDragging) {
                  ignoreNextClick = true;
                  document.body.classList.remove('is-dragging');
      
                  if (isAbsolute && !currentDropTarget) {
                      const offsetParent = element.offsetParent || document.body;
                      const parentRect = offsetParent.getBoundingClientRect();
                      const finalViewportTop = rect.top + accumulatedY;
                      const finalViewportLeft = rect.left + accumulatedX;
                      
                      const newTop = finalViewportTop - parentRect.top - (parseFloat(getComputedStyle(offsetParent).borderTopWidth) || 0);
                      const newLeft = finalViewportLeft - parentRect.left - (parseFloat(getComputedStyle(offsetParent).borderLeftWidth) || 0);
      
                      element.style.top = newTop + 'px';
                      element.style.left = newLeft + 'px';
                      element.style.transform = 'none';
                      element.style.margin = '0';
                      
                      const selector = getCssPath(element);
                      if (selector) {
                          window.parent.postMessage({
                              type: 'element-styles-update',
                              payload: { 
                                  selector, 
                                  styles: { 
                                      position: 'absolute', 
                                      top: element.style.top, 
                                      left: element.style.left,
                                      transform: 'none',
                                      margin: '0',
                                  }
                              }
                          }, '*');
                      }
                  } else if (currentDropTarget && placeholder) {
                      if (isAbsolute && getComputedStyle(currentDropTarget).position === 'static') {
                          const confirmed = confirm('자유형 요소를 일반 레이아웃에 추가하면 위치가 초기화되고 기본 요소로 변경됩니다. 계속하시겠습니까?');
                          if (!confirmed) {
                              if (ghost) ghost.remove();
                              if (placeholder) placeholder.remove();
                              if (currentDropTarget) currentDropTarget.classList.remove('drop-zone-highlight');
                              return;
                          }
                      }
                      
                      const children = [...currentDropTarget.children];
                      const dropIndex = children.indexOf(placeholder);
                      window.parent.postMessage({
                          type: 'element-drop',
                          payload: {
                              draggedSelector: getCssPath(element),
                              targetContainerSelector: getCssPath(currentDropTarget),
                              dropIndex
                          }
                      }, '*');
                  }
              }
      
              if (ghost) ghost.remove();
              if (placeholder) placeholder.remove();
              if (currentDropTarget) currentDropTarget.classList.remove('drop-zone-highlight');
          }
      
          document.addEventListener('mousemove', onDragMove);
          document.addEventListener('mouseup', onDragEnd, { once: true });
      }

      let globalTextStyleTag = null;
      function updateGlobalTextStyle(isHidden) {
        if (!globalTextStyleTag) {
            globalTextStyleTag = document.createElement('style');
            globalTextStyleTag.id = 'global-text-visibility-style';
            document.head.appendChild(globalTextStyleTag);
        }
        globalTextStyleTag.textContent = isHidden ? 'body, body * { color: transparent !important; text-shadow: none !important; }' : '';
      }
      
      const slideContainer = document.querySelector('.slide-container');
      if (slideContainer) {
          const pageResizeHandle = document.createElement('div');
          pageResizeHandle.id = 'page-resize-handle';
          pageResizeHandle.style.position = 'fixed';
          pageResizeHandle.style.width = '15px';
          pageResizeHandle.style.height = '15px';
          pageResizeHandle.style.borderRight = '4px solid #3b82f6';
          pageResizeHandle.style.borderBottom = '4px solid #3b82f6';
          pageResizeHandle.style.cursor = 'se-resize';
          pageResizeHandle.style.zIndex = '10001';
          pageResizeHandle.style.borderRadius = '2px';

          document.body.appendChild(pageResizeHandle);

          const positionHandle = () => {
              const rect = slideContainer.getBoundingClientRect();
              pageResizeHandle.style.left = (rect.right - 10) + 'px';
              pageResizeHandle.style.top = (rect.bottom - 10) + 'px';
          };
          
          positionHandle();
          
          new ResizeObserver(positionHandle).observe(slideContainer);
          window.addEventListener('scroll', positionHandle, { passive: true, capture: true });

          pageResizeHandle.addEventListener('mousedown', (e) => {
              e.preventDefault();
              e.stopPropagation();

              const startX = e.clientX;
              const startY = e.clientY;
              const startWidth = slideContainer.offsetWidth;
              const startHeight = slideContainer.offsetHeight;

              const onMouseMove = (e) => {
                  const newWidth = Math.max(200, startWidth + (e.clientX - startX));
                  const newHeight = Math.max(100, startHeight + (e.clientY - startY));
                  slideContainer.style.width = newWidth + 'px';
                  slideContainer.style.height = newHeight + 'px';
              };

              const onMouseUp = () => {
                  document.removeEventListener('mousemove', onMouseMove);
                  document.removeEventListener('mouseup', onMouseUp);
                  const newWidth = parseInt(slideContainer.style.width, 10);
                  const newHeight = parseInt(slideContainer.style.height, 10);
                  window.parent.postMessage({
                      type: 'page-resize-end',
                      payload: { width: newWidth, height: newHeight }
                  }, '*');
              };

              document.addEventListener('mousemove', onMouseMove);
              document.addEventListener('mouseup', onMouseUp, { once: true });
          });
      }
      
      document.addEventListener('keydown', (event) => {
        if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && document.activeElement.isContentEditable === false) {
            return;
        }
        const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const modKey = isMac ? event.metaKey : event.ctrlKey;

        if (modKey && event.key.toLowerCase() === 'z') {
          event.preventDefault();
          if (event.shiftKey) {
            window.parent.postMessage({ type: 'redo' }, '*');
          } else {
            window.parent.postMessage({ type: 'undo' }, '*');
          }
          return;
        }
        
        if (!isMac && modKey && event.key.toLowerCase() === 'y') {
          event.preventDefault();
          window.parent.postMessage({ type: 'redo' }, '*');
        }
        
        if (event.key === 'Delete' && currentSelectedSelectors.length > 0) {
          const activeEl = document.activeElement;
          if (activeEl && (activeEl.isContentEditable || activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
            return;
          }
          event.preventDefault();
          window.parent.postMessage({ type: 'delete-element' }, '*');
        }

        if (event.key === 'Escape' && currentSelectedSelectors.length > 0) {
          event.preventDefault();
          const bodyBg = getComputedStyle(document.body).backgroundColor;
          window.parent.postMessage({ type: 'element-select', payload: { info: null, bodyBg } }, '*');
        }
      });
      
      const onSelectionMove = (e) => {
        if (!isSelecting || !selectionBox) return;
        const currentX = e.clientX;
        const currentY = e.clientY;
        
        const left = Math.min(startX, currentX) + window.scrollX;
        const top = Math.min(startY, currentY) + window.scrollY;
        const width = Math.abs(currentX - startX);
        const height = Math.abs(currentY - startY);

        selectionBox.style.left = left + 'px';
        selectionBox.style.top = top + 'px';
        selectionBox.style.width = width + 'px';
        selectionBox.style.height = height + 'px';
      }

      const onSelectionUp = () => {
        isSelecting = false;
        document.removeEventListener('mousemove', onSelectionMove);
        document.removeEventListener('mouseup', onSelectionUp);
        
        if (selectionBox) {
            const selectionRect = selectionBox.getBoundingClientRect();
            selectionBox.remove();
            selectionBox = null;

            if (selectionRect.width > 5 || selectionRect.height > 5) {
                const selectedInfos = [];
                const slideContainer = document.querySelector('.slide-container');
                if (slideContainer) {
                    const elements = slideContainer.querySelectorAll('*:not(script):not(style)');
                    elements.forEach(el => {
                        if (el.id === 'resizer-handle' || el.closest('#mini-toolbar') || el.closest('#page-resize-handle')) return;
                        const elRect = el.getBoundingClientRect();
                        if (
                            selectionRect.left < elRect.right &&
                            selectionRect.right > elRect.left &&
                            selectionRect.top < elRect.bottom &&
                            selectionRect.bottom > elRect.top
                        ) {
                            const finalTarget = findTargetElement(el);
                            if(finalTarget && !selectedInfos.some(info => info.id === getCssPath(finalTarget))) {
                                selectedInfos.push(buildElementInfo(finalTarget));
                            }
                        }
                    });
                }
                window.parent.postMessage({ type: 'elements-multiselect', payload: { infos: selectedInfos } }, '*');
            }
        }
      }

      document.body.addEventListener('mousedown', (e) => {
          if (isMultiSelectModeEnabled && e.button === 0 && !e.target.isContentEditable) {
            let isClickOnSelected = false;
            let target = e.target;
            while(target && target !== document.body) {
                if (target.classList.contains('selected-element-highlight')) {
                    isClickOnSelected = true;
                    break;
                }
                target = target.parentElement;
            }

            if (isClickOnSelected) {
                // Multi-drag logic would go here
                return;
            }

              isSelecting = true;
              startX = e.clientX;
              startY = e.clientY;

              selectionBox = document.createElement('div');
              selectionBox.style.position = 'absolute';
              selectionBox.style.border = '1px solid #3b82f6';
              selectionBox.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
              selectionBox.style.zIndex = '10000';
              selectionBox.style.pointerEvents = 'none';
              selectionBox.style.left = (startX + window.scrollX) + 'px';
              selectionBox.style.top = (startY + window.scrollY) + 'px';
              selectionBox.style.width = '0px';
              selectionBox.style.height = '0px';
              document.body.appendChild(selectionBox);

              document.addEventListener('mousemove', onSelectionMove);
              document.addEventListener('mouseup', onSelectionUp, { once: true });
          }
      });

      window.addEventListener('message', (event) => {
        const { type, payload } = event.data;
        if (type === 'highlight-element') {
          const { ids } = payload;
          
          document.querySelectorAll('.selected-element-highlight').forEach(el => {
            el.classList.remove('selected-element-highlight');
          });

          document.querySelectorAll('[data-drag-listener="true"]').forEach(el => {
              el.removeEventListener('mousedown', onDragStart);
              el.removeAttribute('data-drag-listener');
              el.style.cursor = '';
          });
          
          createOrUpdateResizer(null); 
          createOrUpdateMiniToolbar(null);

          if (ids && ids.length > 0) {
            const elements = ids.map(selector => {
                try {
                    return document.querySelector(selector);
                } catch(e) { console.error('Invalid selector for highlight:', selector); return null; }
            }).filter(Boolean);

            elements.forEach(el => el.classList.add('selected-element-highlight'));
            
            if (ids.length === 1) {
                const el = elements[0];
                if (el) {
                   createOrUpdateResizer(el);
                   createOrUpdateMiniToolbar(el);
                   el.setAttribute('data-drag-listener', 'true');
                   el.addEventListener('mousedown', onDragStart);
                   el.style.cursor = 'move';
                }
            } else if (ids.length > 1) {
                // Multi-select drag logic would attach listeners here
            }
          }
          currentSelectedSelectors = ids || [];
        } else if (type === 'apply-style') {
            const { selector, property, value } = payload;
            try {
                const el = document.querySelector(selector);
                if (el) {
                    el.style[property] = value;
                    if(currentSelectedSelectors.length === 1 && currentSelectedSelectors[0] === selector) {
                        createOrUpdateResizer(el);
                        createOrUpdateMiniToolbar(el);
                    }
                }
            } catch (e) {
                console.error('Failed to apply style', e);
            }
        } else if (type === 'toggle-global-text') {
          updateGlobalTextStyle(payload.isHidden);
        } else if (type === 'set-multi-select-mode') {
            isMultiSelectModeEnabled = payload.enabled;
            document.body.style.setProperty('user-select', isMultiSelectModeEnabled ? 'none' : '', 'important');
        } else if (type === 'page-size-update') {
            const { width, height } = payload;
            const container = document.querySelector('.slide-container');
            if (container) {
                container.style.width = width + 'px';
                container.style.height = height + 'px';
            }
        } else if (type === 'select-element-by-selector') {
            const { selector } = payload;
            try {
                const element = document.querySelector(selector);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    const info = buildElementInfo(element);
                    const bodyBg = getComputedStyle(document.body).backgroundColor;
                    window.parent.postMessage({ type: 'element-select', payload: { info, bodyBg } }, '*');
                }
            } catch (e) {
                console.error('Failed to select element by selector', selector, e);
            }
        } else if (type === 'get-content-size') {
            let width = 0;
            let height = 0;
            const PADDING = 32; // 16px on each side

            const contentBox = document.querySelector('.slide-container') || document.querySelector('main');
            
            if (contentBox) {
                const rect = contentBox.getBoundingClientRect();
                width = Math.ceil(rect.width);
                height = Math.ceil(rect.height);
            } else {
                let minX = Infinity, minY = Infinity, maxX = 0, maxY = 0;
                const children = Array.from(document.body.children).filter(el => 
                    el.tagName.toLowerCase() !== 'script' && !el.id.startsWith('editor-') && !el.id.startsWith('resizer-') && el.id !== 'page-resize-handle' && el.id !== 'mini-toolbar'
                );
                if (children.length > 0) {
                    children.forEach(child => {
                        const rect = child.getBoundingClientRect();
                        if (rect.width > 0 || rect.height > 0) { // Check if element is visible
                            minX = Math.min(minX, rect.left);
                            minY = Math.min(minY, rect.top);
                            maxX = Math.max(maxX, rect.right);
                            maxY = Math.max(maxY, rect.bottom);
                        }
                    });

                    if (isFinite(minX)) {
                        width = Math.ceil(maxX - minX);
                        height = Math.ceil(maxY - minY);
                    }
                }
            }

            if (width === 0 || height === 0) {
                width = document.body.scrollWidth;
                height = document.body.scrollHeight;
            }
            
            window.parent.postMessage({
                type: 'content-size-response',
                payload: { 
                    width: width + PADDING,
                    height: height + PADDING
                }
            }, '*');
        }
      });

      // Auto-sizing logic to ensure the parent iframe container is correctly sized
      let lastKnownWidth = 0;
      let lastKnownHeight = 0;

      /**
       * Parse a px value from an inline style string.
       * e.g. parseInlineStylePx("width: 1280px; height: 720px;", "width") => 1280
       */
      function parseInlineStylePx(styleStr, prop) {
          if (!styleStr) return null;
          const regex = new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([\\d.]+)px', 'i');
          const match = styleStr.match(regex);
          return match ? parseFloat(match[1]) : null;
      }

      const updateParentDimensions = () => {
          const docEl = document.documentElement;
          const bodyEl = document.body;

          requestAnimationFrame(() => {
              const slideContainer = document.querySelector('.slide-container');
              
              const messagePayload = {};
              let hasUpdates = false;

              // --- Slide container size detection (for AI-generated slides like Genspark) ---
              // Handles multiple positioning styles:
              //  - Explicit inline style: style="width:1440px; height:810px"
              //  - Positive-left children: left:60px + width:1320px → right edge = 1380px
              //  - Negative-left children: left:-320px + width:1180px → right edge = 860px
              //  - Right-based children: right:80px + width:520px → minimum width = 600px
              //  - Fallback to standard 1440×810 when nothing is conclusive
              if (slideContainer) {
                  const inlineStyle = slideContainer.getAttribute('style') || '';
                  let detectedWidth = parseInlineStylePx(inlineStyle, 'width');
                  let detectedHeight = parseInlineStylePx(inlineStyle, 'height');

                  if (!detectedWidth || !detectedHeight) {
                      // Regex that handles negative px values: e.g. left:-320px → -320
                      function parseSignedPx(styleStr, prop) {
                          if (!styleStr) return null;
                          var re = new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*(-?[\\d.]+)px', 'i');
                          var m = styleStr.match(re);
                          return m ? parseFloat(m[1]) : null;
                      }

                      var maxRightEdge = 0;   // rightmost pixel reached by left+width children
                      var maxBottomEdge = 0;  // bottommost pixel reached by top+height children
                      var minWidthForRight = 0; // minimum width required by right-positioned children
                      var minHeightForBottom = 0; // minimum height required by bottom-positioned children

                      var children = slideContainer.querySelectorAll('[style]');
                      children.forEach(function(child) {
                          var cs = child.getAttribute('style') || '';
                          var cl = parseSignedPx(cs, 'left');
                          var ct = parseSignedPx(cs, 'top');
                          var cr = parseSignedPx(cs, 'right');
                          var cb = parseSignedPx(cs, 'bottom');
                          var cw = parseSignedPx(cs, 'width');
                          var ch = parseSignedPx(cs, 'height');

                          // left + width → right edge of element
                          if (cl !== null && cw !== null) {
                              var rightEdge = cl + cw;
                              if (rightEdge > maxRightEdge) maxRightEdge = rightEdge;
                          }
                          // top + height → bottom edge of element
                          if (ct !== null && ch !== null) {
                              var bottomEdge = ct + ch;
                              if (bottomEdge > maxBottomEdge) maxBottomEdge = bottomEdge;
                          }
                          // right + width → minimum container width required
                          if (cr !== null && cw !== null) {
                              var minW = cr + cw;
                              if (minW > minWidthForRight) minWidthForRight = minW;
                          }
                          // bottom + height → minimum container height required
                          if (cb !== null && ch !== null) {
                              var minH = cb + ch;
                              if (minH > minHeightForBottom) minHeightForBottom = minH;
                          }
                      });

                      // Use the larger of left-based right-edge or right-based minimum
                      var computedWidth = Math.max(maxRightEdge, minWidthForRight);
                      var computedHeight = Math.max(maxBottomEdge, minHeightForBottom);

                      // Genspark decorative circles often inflate dimensions beyond the actual
                      // slide. Clamp to reasonable maximum of 2560px.
                      computedWidth = Math.min(computedWidth, 2560);
                      computedHeight = Math.min(computedHeight, 1440);

                      if (!detectedWidth && computedWidth > 300) detectedWidth = computedWidth;
                      if (!detectedHeight && computedHeight > 200) detectedHeight = computedHeight;

                      // FALLBACK: If the slide-container has absolute-positioned children
                      // but we still can't determine dimensions (e.g. only right/bottom values
                      // found that are too small), use standard presentation size 1440×810.
                      var hasAbsoluteChildren = !!slideContainer.querySelector('[style*="absolute"]');
                      if (!detectedWidth && hasAbsoluteChildren) detectedWidth = 1440;
                      if (!detectedHeight && hasAbsoluteChildren) detectedHeight = 810;
                  }

                  if (detectedWidth && detectedWidth > 0 && detectedWidth !== lastKnownWidth) {
                      lastKnownWidth = detectedWidth;
                      messagePayload.width = detectedWidth;
                      hasUpdates = true;
                  }
                  if (detectedHeight && detectedHeight > 0 && detectedHeight !== lastKnownHeight) {
                      lastKnownHeight = detectedHeight;
                      messagePayload.height = detectedHeight;
                      hasUpdates = true;
                  }

                  // ALWAYS exit here when a slideContainer is found.
                  // Falling through to the body.scrollHeight measurement causes an
                  // oscillation loop: scroll dims differ from slide dims → resize →
                  // ResizeObserver fires → repeat.
                  if (hasUpdates) {
                      window.parent.postMessage({
                          type: 'page-dimensions-init',
                          payload: messagePayload
                      }, '*');
                  }
                  return; // ← always exit; never use scroll measurement for slide layouts
              }
              // --- End slide container size detection ---

              // To get accurate scroll dimensions, temporarily override overflow and height styles
              const originalDocOverflow = docEl.style.overflow;
              const originalBodyOverflow = bodyEl.style.overflow;
              const originalBodyHeight = bodyEl.style.height;
              
              docEl.style.overflow = 'visible';
              bodyEl.style.overflow = 'visible';
              bodyEl.style.height = 'auto'; 

              const newHeight = bodyEl.scrollHeight;

              // Restore original styles
              docEl.style.overflow = originalDocOverflow;
              bodyEl.style.overflow = originalBodyOverflow;
              bodyEl.style.height = originalBodyHeight;

              if (newHeight > 0 && newHeight !== lastKnownHeight) {
                  lastKnownHeight = newHeight;
                  messagePayload.height = newHeight;
                  hasUpdates = true;
              }

              // Only measure and report width IF a slide-container with fixed size exists.
              // Otherwise, the parent container dictates the width for responsive content.
              if (slideContainer) {
                  const newWidth = slideContainer.scrollWidth;
                  if (newWidth > 0 && newWidth !== lastKnownWidth) {
                      lastKnownWidth = newWidth;
                      messagePayload.width = newWidth;
                      hasUpdates = true;
                  }
              } else {
                  // If no slide container, reset our known width. This ensures that if the user
                  // later adds a slide-container, its width will be reported correctly.
                  lastKnownWidth = 0;
              }

              if (hasUpdates) {
                  window.parent.postMessage({
                      type: 'page-dimensions-init',
                      payload: messagePayload
                  }, '*');
              }
          });
      };
      
      // A ResizeObserver is the most reliable way to catch size changes from any source
      // (CSS changes, content changes, image loading, etc.)
      const observer = new ResizeObserver(updateParentDimensions);
      observer.observe(document.documentElement);

      // We also add a 'load' listener as a fallback for slow-loading resources like images
      // that might not trigger the observer immediately.
      window.addEventListener('load', () => {
        // A small timeout after load allows for final rendering paints.
        setTimeout(updateParentDimensions, 150);
      });
      
      // An initial call to set the size as soon as possible.
      requestAnimationFrame(updateParentDimensions);

      // Report if page size is defined by a template structure
      const initialSlideContainer = document.querySelector('.slide-container');
      window.parent.postMessage({
          type: 'page-info',
          payload: { isSizeDefined: !!initialSlideContainer }
      }, '*');
    });
`,Dm=c=>{let p=c.querySelector('meta[charset="UTF-8"]');p||(p=c.createElement("meta"),p.setAttribute("charset","UTF-8"),c.head.prepend(p))},km=c=>c.split(`
`).map((r,v)=>{const f=v+1;return r.replace(/(^\s*<([a-zA-Z1-6]+))/g,(g,A,y)=>["!DOCTYPE","html","head","body","script","style","meta","link","title"].includes(y.toLowerCase())?g:`${A} data-line-number="${f}"`)}).join(`
`),xn=(c,p)=>{if(!c)return null;const u=new RegExp(`(?:^|;)\\s*${p}\\s*:\\s*(-?[\\d.]+)px`,"i"),r=c.match(u);return r?parseFloat(r[1]):null},Hm=(c,p)=>`
/* ── Slide container ─────────────────────────────────────── */
.slide-container {
  position: relative;
  width: ${c}px;
  height: ${p}px;
  overflow: hidden;
  background: #fff;
  font-family: 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif;
  box-sizing: border-box;
}

/* ── Header: chapter badge ───────────────────────────────── */
.hd-chapter {
  position: absolute;
  left: 60px;
  top: 52px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
}
.hd-chapter .num-badge {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #F5821F;
  color: #fff;
  font-family: 'Barlow', sans-serif;
  font-weight: 800;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.hd-chapter .num-text {
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px;
  color: #6B6C78;
  font-weight: 500;
  letter-spacing: 0.02em;
}

/* ── Header: brand name ──────────────────────────────────── */
.hd-brand {
  position: absolute;
  right: 60px;
  top: 62px;
  font-family: 'Barlow', sans-serif;
  font-weight: 800;
  font-size: 18px;
  color: #1F2028;
  letter-spacing: 0.02em;
  z-index: 10;
}
.hd-brand .dot {
  color: #F5821F;
}

/* ── Header: divider rule ────────────────────────────────── */
.hd-rule {
  position: absolute;
  left: 60px;
  top: 112px;
  width: 1320px;
  height: 1px;
  background: #E4E5EA;
  z-index: 10;
}

/* ── Title block ─────────────────────────────────────────── */
.title-block {
  position: absolute;
  left: 60px;
  top: 134px;
  width: 860px;
  z-index: 10;
}
.title-block .eyebrow {
  font-family: 'Barlow', sans-serif;
  font-weight: 700;
  font-size: 11px;
  color: #F5821F;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.title-block h1 {
  font-family: 'Noto Sans KR', sans-serif;
  font-weight: 700;
  font-size: 46px;
  color: #1F2028;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px 0;
}
.title-block h1 .em {
  color: #F5821F;
}
.title-block .sub {
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 15px;
  color: #6B6C78;
  font-weight: 400;
  line-height: 1.6;
}

/* ── Footer rule ─────────────────────────────────────────── */
.ft-rule {
  position: absolute;
  left: 60px;
  bottom: 44px;
  width: 1320px;
  height: 1px;
  background: #E4E5EA;
  z-index: 10;
}

/* ── Footer brand ────────────────────────────────────────── */
.ft-brand {
  position: absolute;
  left: 60px;
  bottom: 20px;
  font-family: 'Barlow', sans-serif;
  font-size: 11px;
  color: #6B6C78;
  letter-spacing: 0.08em;
  z-index: 10;
}
.ft-brand .pg {
  color: #1F2028;
  font-weight: 700;
}

/* ── Slide title variants ────────────────────────────────── */
.slide-title {
  position: absolute;
  left: 60px;
  top: 134px;
  font-family: 'Noto Sans KR', sans-serif;
  font-weight: 700;
  font-size: 46px;
  color: #1F2028;
  line-height: 1.15;
  z-index: 10;
}
`,Rm=(c,p,u)=>{const r=km(c),f=new DOMParser().parseFromString(r,"text/html");Dm(f);let g=1440,A=810;const y=f.querySelector(".slide-container");if(y){const K=y.getAttribute("style")||"";let I=xn(K,"width"),W=xn(K,"height");if(!I||!W){let B=0,ae=0,V=0,k=0;y.querySelectorAll("[style]").forEach(Se=>{const xe=Se.getAttribute("style")||"",Y=xn(xe,"left"),P=xn(xe,"top"),Ee=xn(xe,"right"),x=xn(xe,"bottom"),le=xn(xe,"width"),se=xn(xe,"height");if(Y!==null&&le!==null){const q=Y+le;q>B&&(B=q)}if(P!==null&&se!==null){const q=P+se;q>ae&&(ae=q)}if(Ee!==null&&le!==null){const q=Ee+le;q>V&&(V=q)}if(x!==null&&se!==null){const q=x+se;q>k&&(k=q)}});const F=Math.max(B,V),re=Math.max(ae,k);F>300&&(I=Math.min(F,2560)),re>200&&(W=Math.min(re,1440))}I&&(g=I),W&&(A=W)}const m=Array.from(f.querySelectorAll('link[rel="stylesheet"]')).filter(K=>{const I=K.getAttribute("href")||"";return I.startsWith("../")||I.startsWith("./assets/")||I.includes("chrome.css")});if(m.length>0){m.forEach(I=>I.remove());const K=f.createElement("style");K.id="chrome-css-fallback",K.textContent=Hm(g,A),f.head.insertBefore(K,f.head.firstChild)}const T=f.createElement("link");T.rel="preconnect",T.href="https://fonts.googleapis.com",f.head.appendChild(T);const b=f.createElement("link");b.rel="preconnect",b.href="https://fonts.gstatic.com",b.setAttribute("crossorigin",""),f.head.appendChild(b);const E=f.createElement("link");E.rel="stylesheet",E.href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Gowun+Dodum&family=Google+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Lato:wght@400;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;700&family=Nanum+Gothic&family=Nanum+Myeongjo&family=Noto+Sans+KR:wght@400;500;700&family=Open+Sans:wght@400;700&family=Oswald:wght@400;500;700&family=Playfair+Display:wght@400;700&family=Poppins:wght@400;500;700&family=Roboto:wght@400;500;700&family=Source+Sans+Pro:wght@400;700&display=swap",f.head.appendChild(E);const C=f.createElement("style");C.id="editor-style",C.textContent=Am,f.head.appendChild(C);const M=f.createElement("style");M.id="user-styles",M.textContent=p,f.head.appendChild(M);const L=f.createElement("script");L.id="editor-script",L.textContent=Lm,f.body.appendChild(L);const $=f.createElement("script");return $.id="user-script",$.textContent=u,f.body.appendChild($),`<!DOCTYPE html>
${f.documentElement.outerHTML}`},Bm=N.forwardRef(({htmlCode:c,cssCode:p,jsCode:u,selectedElementIds:r},v)=>{const f=N.useRef(null);N.useImperativeHandle(v,()=>f.current);const g=N.useRef({x:0,y:0}),A=N.useRef(!0),y=N.useCallback(()=>{const m=f.current;m&&m.contentWindow&&(A.current||setTimeout(()=>{var T;(T=m.contentWindow)==null||T.scrollTo({top:g.current.y,left:g.current.x,behavior:"instant"})},50),A.current=!1)},[]);return N.useEffect(()=>{const m=f.current;if(m){m.contentWindow&&(g.current={x:m.contentWindow.scrollX,y:m.contentWindow.scrollY});const T=Rm(c,p,u);m.srcdoc=T}},[c,p,u]),N.useEffect(()=>{const m=f.current;m!=null&&m.contentWindow&&m.contentWindow.postMessage({type:"highlight-element",payload:{ids:r}},"*")},[r]),o.jsx("iframe",{ref:f,title:"HTML Preview",className:"w-full h-full bg-white shadow-lg border-none",sandbox:"allow-scripts allow-same-origin",onLoad:y})}),Om=["transparent","#000000","#495057","#ced4da","#f1f3f5","#ffffff","#fa5252","#e64980","#be4bdb","#7950f2","#4c6ef5","#228be6","#15aabf","#12b886","#40c057","#82c91e","#f59f00","#f76707"],Jf=({color:c})=>c==="transparent"?o.jsx("div",{title:"Transparent",className:"w-full h-full bg-white relative",children:o.jsx("div",{className:"absolute w-[150%] h-[1.5px] bg-red-500 top-1/2 left-1/2",style:{transform:"translate(-50%, -50%) rotate(-45deg)"}})}):o.jsx("div",{style:{backgroundColor:c},className:"w-full h-full"}),Ea=({value:c,onChange:p,disabled:u,title:r,t:v})=>{const[f,g]=N.useState(!1),A=N.useRef(null),y=N.useRef(null),[m,T]=N.useState(c||"#000000");return N.useEffect(()=>{const b=E=>{A.current&&!A.current.contains(E.target)&&g(!1)};return document.addEventListener("click",b),()=>{document.removeEventListener("click",b)}},[]),N.useEffect(()=>{f&&T(c||"#000000")},[f,c]),o.jsxs("div",{ref:A,className:"relative",children:[o.jsx("button",{type:"button",onClick:()=>g(b=>!b),disabled:u,title:r,className:"w-7 h-7 p-0.5 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed",children:o.jsx("div",{className:"w-full h-full rounded-[3px] border border-gray-200 overflow-hidden",children:o.jsx(Jf,{color:c})})}),f&&o.jsxs("div",{className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg z-50 ring-1 ring-black ring-opacity-5",onMouseDown:b=>b.stopPropagation(),children:[o.jsx("div",{className:"grid grid-cols-5 gap-2 p-2",children:Om.map(b=>o.jsx("button",{type:"button",onClick:()=>{T(b)},className:`w-full h-7 rounded border hover:scale-110 transition-transform overflow-hidden ${m===b?"border-blue-500 ring-2 ring-blue-300":"border-gray-200"}`,title:b,children:o.jsx(Jf,{color:b})},b))}),o.jsxs("div",{className:"border-t border-gray-200 p-2 space-y-2",children:[o.jsx("button",{type:"button",onClick:()=>{var b;return(b=y.current)==null?void 0:b.click()},className:"w-full text-sm text-center px-2 py-1.5 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500",children:v("colorPicker.custom")}),o.jsx("input",{ref:y,type:"color",value:m==="transparent"?"#ffffff":m,onChange:b=>T(b.target.value),className:"opacity-0 w-0 h-0 absolute"}),o.jsx("button",{type:"button",onClick:()=>{p(m),g(!1)},className:"w-full text-sm text-center px-2 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500",children:v("colorPicker.confirm")})]})]})]})},eh=(c,p)=>{let u=null;return(...r)=>{u&&clearTimeout(u),u=setTimeout(()=>c(...r),p)}},ja=c=>new Promise((p,u)=>{const r=v=>{if(v>=c.length){u(new Error("Failed to load script from all provided sources."));return}const f=c[v],g=document.createElement("script");g.src=f,g.async=!0,g.crossOrigin="anonymous",g.onload=()=>p(!0),g.onerror=A=>{console.warn(`Failed to load script from ${f}, trying next fallback. Error:`,A),g.remove(),r(v+1)},document.body.appendChild(g)};r(0)}),Ho=async c=>{var A;if(!((A=c==null?void 0:c.contentWindow)!=null&&A.document))return;const p=c.contentWindow.document,u=c.contentWindow,r=[];if(Array.from(p.getElementsByTagName("img")).forEach(y=>{y.complete||r.push(new Promise(m=>{y.onload=m,y.onerror=()=>{console.warn(`Failed to load image: ${y.src}`),m(null)}}))}),Array.from(p.scripts).find(y=>y.src.includes("fontawesome"))&&r.push(new Promise(y=>{let b=0;const E=setInterval(()=>{p.documentElement.dataset.faI2svg!==void 0?(clearInterval(E),setTimeout(()=>y(null),250)):b>=5e3&&(clearInterval(E),console.warn("Font Awesome SVG replacement timed out."),y(null)),b+=100},100)})),c.contentWindow.document.fonts)try{r.push(c.contentWindow.document.fonts.ready)}catch(y){console.warn("Error waiting for iframe fonts to be ready:",y)}const g=Array.from(p.getElementsByTagName("canvas")).filter(y=>{var m;return(m=y.parentElement)==null?void 0:m.classList.contains("chart-container")});g.length>0&&u.Chart&&g.forEach(y=>{r.push(new Promise(m=>{let E=0;const C=setInterval(()=>{const M=u.Chart.getChart(y);M&&!M.animating?(clearInterval(C),m(null)):E>=3e3&&(clearInterval(C),console.warn("Chart rendering timed out for canvas:",y.id),m(null)),E+=100},100)}))}),await Promise.all(r),await new Promise(y=>setTimeout(y,300))},qn=c=>{if(typeof c!="string")if(Array.isArray(c)&&c.length>0&&typeof c[0]=="string")c=c[0];else return"000000";if(!c||c==="transparent")return"000000";if(c.startsWith("#"))return c.substring(1);const p=document.createElement("div");p.style.color=c,document.body.appendChild(p);const u=window.getComputedStyle(p).color;document.body.removeChild(p);const r=u.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);if(r){const v=f=>("0"+parseInt(f,10).toString(16)).slice(-2);return`${v(r[1])}${v(r[2])}${v(r[3])}`}return"000000"},ko=c=>{if(!c||c==="transparent")return"transparent";const p=c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);if(!p)return"#ffffff";if((p[4]?parseFloat(p[4]):1)<.1)return"transparent";const r=v=>("0"+parseInt(v,10).toString(16)).slice(-2);return`#${r(p[1])}${r(p[2])}${r(p[3])}`},ih=(c,p=1280,u=.85)=>new Promise((r,v)=>{const f=new Image,g=URL.createObjectURL(c);f.onload=()=>{URL.revokeObjectURL(g);const A=document.createElement("canvas");let{width:y,height:m}=f;y>m?y>p&&(m*=p/y,y=p):m>p&&(y*=p/m,m=p),A.width=Math.round(y),A.height=Math.round(m);const T=A.getContext("2d");if(!T)return v(new Error("Could not get canvas context"));T.drawImage(f,0,0,A.width,A.height);const b=c.type==="image/png"?"image/png":"image/jpeg";r(A.toDataURL(b,u))},f.onerror=A=>{URL.revokeObjectURL(g),v(A)},f.src=g});function _m(c){if(!(c instanceof Element))return"";const p=[];for(;c&&c.nodeType===Node.ELEMENT_NODE;){let u=c.nodeName.toLowerCase();if(c.id){u="#"+c.id,p.unshift(u);break}else{let r=c,v=1;for(;r=r.previousElementSibling;)r.nodeName.toLowerCase()===u&&v++;v!==1&&(u+=`:nth-of-type(${v})`)}if(p.unshift(u),!c.parentNode||c.parentNode.nodeType!==Node.ELEMENT_NODE)break;c=c.parentNode}return p.join(" > ")}const Um=({onInsert:c,onClose:p,setBlobUrlMap:u,t:r})=>{const[v,f]=N.useState(""),g=N.useRef(null),A=N.useRef(null);N.useEffect(()=>{const T=b=>{g.current&&!g.current.contains(b.target)&&p()};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]);const y=()=>{v.trim()&&(c(`<div class="image-wrapper" style="width: 300px; height: 200px; overflow: hidden;"><img src="${v}" alt="사용자 이미지" style="display: block; width: 100%; height: 100%; object-fit: cover;" /></div>`),p())},m=async T=>{var E;const b=(E=T.target.files)==null?void 0:E[0];if(b)try{const C=URL.createObjectURL(b),M=await ih(b);u(L=>({...L,[C]:M})),c(`<div class="image-wrapper" style="width: 300px; height: 200px; overflow: hidden;"><img src="${C}" alt="${b.name}" style="display: block; width: 100%; height: 100%; object-fit: cover;" /></div>`),p()}catch(C){console.error("Image processing failed:",C),alert("이미지 처리 중 오류가 발생했습니다. 다른 파일을 시도해주세요.")}};return o.jsxs("div",{ref:g,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2",children:r("imagePopover.title")}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("input",{type:"text",value:v,onChange:T=>f(T.target.value),placeholder:"https://...",className:"flex-grow text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",onKeyDown:T=>T.key==="Enter"&&y()}),o.jsx("button",{onClick:y,className:"text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:r("imagePopover.insert")})]}),o.jsxs("div",{className:"relative my-3 flex items-center",children:[o.jsx("div",{className:"flex-grow border-t border-gray-200"}),o.jsx("span",{className:"flex-shrink mx-2 text-xs text-gray-400",children:r("imagePopover.or")}),o.jsx("div",{className:"flex-grow border-t border-gray-200"})]}),o.jsx("input",{type:"file",ref:A,onChange:m,accept:"image/*",className:"hidden"}),o.jsxs("button",{onClick:()=>{var T;return(T=A.current)==null?void 0:T.click()},className:"w-full text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center gap-2",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})}),r("imagePopover.upload")]})]})},qm=({onInsert:c,onClose:p,t:u})=>{const[r,v]=N.useState(""),f=N.useRef(null),g=N.useRef(null),A=T=>{let b,E=T.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);return E&&E[1]?(b=E[1],{type:"iframe",url:`https://www.youtube.com/embed/${b}`}):(E=T.match(/(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|)(\d+)/),E&&E[1]?(b=E[1],{type:"iframe",url:`https://player.vimeo.com/video/${b}`}):T.match(/\.(mp4|webm|ogv)$/i)?{type:"video",url:T}:null)};N.useEffect(()=>{const T=b=>{f.current&&!f.current.contains(b.target)&&p()};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]);const y=()=>{if(!r.trim())return;const T=A(r);T&&(T.type==="iframe"?c(`<div class="video-wrapper" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 560px; background: #000; border-radius: 8px;">
                            <iframe src="${T.url}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position: absolute; top: 2%; left: 2%; width: 96%; height: 96%; border-radius: 6px;"></iframe>
                          </div>`):c(`<div class="video-wrapper" style="width: 560px; height: 315px; background: #000; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            <video controls src="${T.url}" style="width: calc(100% - 20px); height: calc(100% - 20px); border-radius: 6px;"></video>
                          </div>`),p())},m=T=>{var E;const b=(E=T.target.files)==null?void 0:E[0];if(b&&b.type.startsWith("video/")){const C=new FileReader;C.onload=M=>{var $;const L=($=M.target)==null?void 0:$.result;L&&(c(`<div class="video-wrapper" style="width: 560px; height: 315px; background: #000; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                                <video controls src="${L}" style="width: calc(100% - 20px); height: calc(100% - 20px); border-radius: 6px;"></video>
                              </div>`),p())},C.readAsDataURL(b)}};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2",children:u("videoPopover.title")}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("input",{type:"text",value:r,onChange:T=>v(T.target.value),placeholder:u("videoPopover.placeholder"),className:"flex-grow text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",onKeyDown:T=>T.key==="Enter"&&y()}),o.jsx("button",{onClick:y,className:"text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:u("videoPopover.insert")})]}),o.jsxs("div",{className:"relative my-3 flex items-center",children:[o.jsx("div",{className:"flex-grow border-t border-gray-200"}),o.jsx("span",{className:"flex-shrink mx-2 text-xs text-gray-400",children:u("videoPopover.or")}),o.jsx("div",{className:"flex-grow border-t border-gray-200"})]}),o.jsx("input",{type:"file",ref:g,onChange:m,accept:"video/*",className:"hidden"}),o.jsxs("button",{onClick:()=>{var T;return(T=g.current)==null?void 0:T.click()},className:"w-full text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center gap-2",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})}),u("videoPopover.upload")]})]})},Fm=["fas fa-star","fas fa-heart","fas fa-user","fas fa-check","fas fa-times","fas fa-cog","fas fa-home","fas fa-envelope","fas fa-phone","fas fa-search","fas fa-link","fas fa-cloud","fas fa-arrow-right","fas fa-arrow-left","fas fa-arrow-up","fas fa-arrow-down","fas fa-play","fas fa-pause","fas fa-stop","fas fa-edit","fas fa-trash","fas fa-plus","fas fa-minus","fas fa-info-circle","fas fa-question-circle","fas fa-exclamation-triangle","fas fa-calendar-alt","fas fa-clock","fas fa-camera","fas fa-image","fas fa-video","fas fa-music","fas fa-file","fas fa-folder","fas fa-map-marker-alt","fas fa-lightbulb","fas fa-comment","fas fa-thumbs-up","fas fa-thumbs-down","fas fa-gift","fas fa-shopping-cart","fas fa-credit-card","fas fa-globe"],Ym=({onInsert:c,onClose:p,t:u})=>{const[r,v]=N.useState(""),f=N.useRef(null);N.useEffect(()=>{const y=m=>{f.current&&!f.current.contains(m.target)&&p()};return document.addEventListener("mousedown",y),()=>document.removeEventListener("mousedown",y)},[p]);const g=Fm.filter(y=>y.includes(r.toLowerCase())),A=y=>{c(`<i class="${y}" style="font-size: 24px;"></i>`),p()};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("input",{type:"text",value:r,onChange:y=>v(y.target.value),placeholder:u("iconPopover.search"),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"}),o.jsx("div",{className:"max-h-48 overflow-y-auto grid grid-cols-6 gap-2",children:g.map(y=>o.jsx("button",{title:y.replace("fas fa-",""),onClick:()=>A(y),className:"flex items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black",children:o.jsx("i",{className:y,style:{fontSize:"20px"}})},y))})]})},Xm=({onInsert:c,onClose:p,t:u})=>{const[r,v]=N.useState(3),[f,g]=N.useState(3),A=N.useRef(null);N.useEffect(()=>{const T=b=>{A.current&&!A.current.contains(b.target)&&p()};return document.addEventListener("mousedown",T),()=>document.removeEventListener("mousedown",T)},[p]);const y=(T,b)=>{let E='<table style="width: 400px; border-collapse: collapse; border: 1px solid #dee2e6;">';if(T>0){E+="<thead><tr>";for(let C=0;C<b;C++)E+=`<th style="border: 1px solid #dee2e6; padding: 12px; text-align: left; background-color: #f8f9fa;">헤더 ${C+1}</th>`;E+="</tr></thead>"}if(T>1){E+="<tbody>";for(let C=0;C<T-1;C++){E+="<tr>";for(let M=0;M<b;M++)E+='<td style="border: 1px solid #dee2e6; padding: 12px;">내용</td>';E+="</tr>"}E+="</tbody>"}return E+="</table>",E},m=()=>{const T=y(r,f);c(T),p()};return o.jsxs("div",{ref:A,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-3",children:u("tablePopover.title")}),o.jsxs("div",{className:"flex items-center justify-between gap-4 mb-4",children:[o.jsxs("div",{className:"flex-1",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("tablePopover.rows")}),o.jsx("input",{type:"number",value:r,onChange:T=>v(Math.max(1,parseInt(T.target.value,10)||1)),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",min:"1"})]}),o.jsxs("div",{className:"flex-1",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("tablePopover.cols")}),o.jsx("input",{type:"number",value:f,onChange:T=>g(Math.max(1,parseInt(T.target.value,10)||1)),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",min:"1"})]})]}),o.jsx("button",{onClick:m,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:u("tablePopover.insert")})]})},Gm=({onInsert:c,onClose:p,t:u})=>{const r=N.useRef(null);N.useEffect(()=>{const g=A=>{r.current&&!r.current.contains(A.target)&&p()};return document.addEventListener("mousedown",g),()=>document.removeEventListener("mousedown",g)},[p]);const v={rectangle:{name:u("shapePopover.rectangle"),html:'<div data-shape-type="rectangle" style="width: 150px; height: 100px; background-color: #4c6ef5; border-radius: 8px;"></div>',preview:o.jsx("div",{className:"w-10 h-7 bg-blue-500 rounded"})},circle:{name:u("shapePopover.circle"),html:'<div data-shape-type="circle" style="width: 100px; height: 100px; background-color: #12b886; border-radius: 50%;"></div>',preview:o.jsx("div",{className:"w-8 h-8 bg-green-500 rounded-full"})},oval:{name:u("shapePopover.oval"),html:'<div data-shape-type="oval" style="width: 150px; height: 80px; background-color: #be4bdb; border-radius: 50%;"></div>',preview:o.jsx("div",{className:"w-12 h-8 bg-purple-500 rounded-full"})},triangle:{name:u("shapePopover.triangle"),html:'<div data-shape-type="triangle" style="width: 0; height: 0; border-left: 50px solid transparent; border-right: 50px solid transparent; border-bottom: 100px solid #f76707;"></div>',preview:o.jsx("div",{style:{width:0,height:0,borderLeft:"16px solid transparent",borderRight:"16px solid transparent",borderBottom:"28px solid #f76707"}})},line:{name:u("shapePopover.line"),html:'<div data-shape-type="line" style="width: 150px; height: 4px; background-color: #495057; border-radius: 2px;"></div>',preview:o.jsx("div",{className:"w-10 h-1 bg-gray-700 rounded-full"})}},f=g=>{c(g),p()};return o.jsxs("div",{ref:r,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:u("shapePopover.title")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Object.values(v).map(g=>o.jsxs("button",{title:g.name,onClick:()=>f(g.html),className:"flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black gap-2 h-20",children:[g.preview,o.jsx("span",{className:"text-xs text-gray-600",children:g.name})]},g.name))})]})},Vm=c=>[{value:"bar",label:c("chartPopover.bar")},{value:"line",label:c("chartPopover.line")},{value:"pie",label:c("chartPopover.pie")},{value:"doughnut",label:c("chartPopover.doughnut")}],th={vivid:{background:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40"],border:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40"]},pastel:{background:["#FFB6C1","#ADD8E6","#FFFFE0","#98FB98","#E6E6FA","#FFDAB9"],border:["#FFB6C1","#ADD8E6","#FFFFE0","#98FB98","#E6E6FA","#FFDAB9"]},office:{background:["#4A698A","#8A9A8A","#C3996B","#666666","#9985A8","#7794AD"],border:["#4A698A","#8A9A8A","#C3996B","#666666","#9985A8","#7794AD"]},black:{background:["#00FFFF","#FF00FF","#FFFF00","#00FF00","#FFA500","#BF00FF"],border:["#00FFFF","#FF00FF","#FFFF00","#00FF00","#FFA500","#BF00FF"]},primary:{background:["#FF0000","#0000FF","#FFFF00","#008000","#FFA500","#800080"],border:["#FF0000","#0000FF","#FFFF00","#008000","#FFA500","#800080"]},simple:{background:["#696969","#708090","#778899","#A9A9A9","#C0C0C0","#D3D3D3"],border:["#696969","#708090","#778899","#A9A9A9","#C0C0C0","#D3D3D3"]}},lh=c=>({vivid:c("chartPopover.themes.vivid"),pastel:c("chartPopover.themes.pastel"),office:c("chartPopover.themes.office"),black:c("chartPopover.themes.black"),primary:c("chartPopover.themes.primary"),simple:c("chartPopover.themes.simple"),custom:c("chartPopover.themes.custom")}),Pm=({onInsert:c,onClose:p,t:u})=>{const r=N.useRef(null),[v,f]=N.useState("bar"),[g,A]=N.useState(u("chartPopover.chartTitlePlaceholder")),[y,m]=N.useState("1월, 2월, 3월, 4월, 5월, 6월"),[T,b]=N.useState([{seriesLabel:"매출액 (백만원)",data:"65, 59, 80, 81, 56, 55"}]),[E,C]=N.useState("vivid"),[M,L]=N.useState(th.vivid.background);N.useEffect(()=>{const V=k=>{r.current&&!r.current.contains(k.target)&&p()};return document.addEventListener("mousedown",V),()=>document.removeEventListener("mousedown",V)},[p]);const $=(V,k)=>{L(te=>{const F=[...te];return F[V]=k,F})},K=(V,k,te)=>{b(F=>{const re=[...F];return re[V]={...re[V],[k]:te},re})},I=()=>{b(V=>[...V,{seriesLabel:`데이터 ${V.length+1}`,data:""}])},W=V=>{b(k=>k.filter((te,F)=>F!==V))},B=()=>{const V=`chart-canvas-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,k=`<div class="chart-container" style="width: 450px; height: 300px;"><canvas id="${V}"></canvas></div>`,te=y.split(",").map(P=>P.trim()),F=E==="custom"?{background:M,border:M}:th[E],re=v==="pie"||v==="doughnut",Se={type:v,data:{labels:te,datasets:T.map((P,Ee)=>({label:P.seriesLabel,data:P.data.split(",").map(x=>parseFloat(x.trim())||0),backgroundColor:re?F.background:F.background[Ee%F.background.length],borderColor:re?F.border:F.border[Ee%F.border.length],borderWidth:1}))},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!!g.trim(),text:g.trim()},legend:{position:"top"}}}},xe=`chartInstance_${V.replace(/-/g,"_")}`,Y=`
document.addEventListener('DOMContentLoaded', function() {
    const canvasEl = document.getElementById('${V}');
    if (canvasEl) {
        const ctx = canvasEl.getContext('2d');
        const ${xe} = new Chart(ctx, ${JSON.stringify(Se,null,2)});
    }
});
`;c(k,Y),p()},ae=({label:V,value:k,onChange:te,placeholder:F})=>o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:V}),o.jsx("input",{type:"text",value:k,onChange:re=>te(re.target.value),placeholder:F,className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]});return o.jsxs("div",{ref:r,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4 max-h-[80vh] flex flex-col",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-3 flex-shrink-0",children:u("chartPopover.title")}),o.jsxs("div",{className:"space-y-3 overflow-y-auto pr-2 flex-grow",children:[o.jsx("div",{className:"flex items-center justify-between gap-2",children:Vm(u).map(V=>o.jsx("button",{onClick:()=>f(V.value),className:`flex-1 text-sm py-1 rounded ${v===V.value?"bg-blue-600 text-white":"bg-gray-200 text-gray-700 hover:bg-gray-300"}`,children:V.label},V.value))}),o.jsx(ae,{label:u("chartPopover.chartTitle"),value:g,onChange:A,placeholder:u("chartPopover.chartTitlePlaceholder")}),o.jsx(ae,{label:u("chartPopover.dataLabels"),value:y,onChange:m,placeholder:u("chartPopover.dataLabelsPlaceholder")}),o.jsxs("div",{className:"space-y-2 border-t border-gray-200 pt-3 mt-3",children:[o.jsx("label",{className:"block text-xs text-gray-600",children:u("chartPopover.datasets")}),T.map((V,k)=>o.jsxs("div",{className:"p-2 border border-gray-200 rounded-md space-y-2 relative",children:[o.jsx(ae,{label:u("chartPopover.seriesName",{index:k+1}),value:V.seriesLabel,onChange:te=>K(k,"seriesLabel",te)}),o.jsx(ae,{label:u("chartPopover.dataValues"),value:V.data,onChange:te=>K(k,"data",te)}),T.length>1&&o.jsx("button",{onClick:()=>W(k),className:"absolute top-1 right-1 text-gray-400 hover:text-red-500 p-1",title:u("chartPopover.removeSeries"),children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]},k)),o.jsx("button",{onClick:I,className:"w-full text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md",children:u("chartPopover.addSeries")})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("chartPopover.colorTheme")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Object.keys(lh(u)).map(V=>o.jsx("button",{onClick:()=>C(V),className:`text-sm py-1 rounded ${E===V?"bg-blue-600 text-white":"bg-gray-200 text-gray-700 hover:bg-gray-300"}`,children:lh(u)[V]},V))})]}),E==="custom"&&o.jsxs("div",{className:"mt-3",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("chartPopover.customColors")}),o.jsx("div",{className:"grid grid-cols-6 gap-2 bg-gray-50 p-2 rounded-md",children:M.map((V,k)=>o.jsx(Ea,{value:V,onChange:te=>$(k,te),title:u("chartPopover.colorN",{index:k+1}),t:u},k))})]})]}),o.jsx("button",{onClick:B,className:"mt-4 w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:u("chartPopover.insert")})]})},Zm=({selectedElement:c,onClose:p,onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:v})=>{const f=N.useRef(null),[g,A]=N.useState({marginTop:c.marginTop,marginRight:c.marginRight,marginBottom:c.marginBottom,marginLeft:c.marginLeft,paddingTop:c.paddingTop,paddingRight:c.paddingRight,paddingBottom:c.paddingBottom,paddingLeft:c.paddingLeft});N.useEffect(()=>{A({marginTop:c.marginTop,marginRight:c.marginRight,marginBottom:c.marginBottom,marginLeft:c.marginLeft,paddingTop:c.paddingTop,paddingRight:c.paddingRight,paddingBottom:c.paddingBottom,paddingLeft:c.paddingLeft})},[c]);const y=(C,M)=>{A(L=>({...L,[C]:M})),u(C,M)};N.useEffect(()=>{const C=M=>{f.current&&!f.current.contains(M.target)&&v.current&&!v.current.contains(M.target)&&p()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p,v]);const m=()=>{y("marginTop",0),y("marginRight",0),y("marginBottom",0),y("marginLeft",0)},T=()=>{y("paddingTop",0),y("paddingRight",0),y("paddingBottom",0),y("paddingLeft",0)},b=({label1:C,value1:M,onChange1:L,label2:$,value2:K,onChange2:I})=>{const W=({label:B,value:ae,onChange:V})=>o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm text-gray-600 w-12",children:B}),o.jsx("input",{type:"range",min:-50,max:150,value:ae,onChange:k=>V(parseInt(k.target.value,10)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsx("div",{className:"relative w-16",children:o.jsx("input",{type:"number",value:ae,onChange:k=>V(parseInt(k.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})})]});return o.jsxs("div",{className:"grid grid-cols-2 gap-x-6 gap-y-2",children:[o.jsx(W,{label:C,value:M,onChange:L}),o.jsx(W,{label:$,value:K,onChange:I})]})},E=c.id.length>40?`...${c.id.slice(-37)}`:c.id;return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"flex justify-between items-center mb-4",children:o.jsx("p",{className:"text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded",title:c.id,children:E})}),o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:"Margin"}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(b,{label1:"Top",value1:g.marginTop,onChange1:C=>y("marginTop",C),label2:"Right",value2:g.marginRight,onChange2:C=>y("marginRight",C)}),o.jsx(b,{label1:"Bottom",value1:g.marginBottom,onChange1:C=>y("marginBottom",C),label2:"Left",value2:g.marginLeft,onChange2:C=>y("marginLeft",C)})]})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:"Padding"}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(b,{label1:"Top",value1:g.paddingTop,onChange1:C=>y("paddingTop",C),label2:"Right",value2:g.paddingRight,onChange2:C=>y("paddingRight",C)}),o.jsx(b,{label1:"Bottom",value1:g.paddingBottom,onChange1:C=>y("paddingBottom",C),label2:"Left",value2:g.paddingLeft,onChange2:C=>y("paddingLeft",C)})]})]})]}),o.jsxs("div",{className:"flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200",children:[o.jsx("button",{onClick:m,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:"Reset Margin"}),o.jsx("button",{onClick:T,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:"Reset Padding"})]})]})},Qm=({selectedElement:c,onClose:p,onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:v,t:f})=>{const g=N.useRef(null),[A,y]=N.useState({currentWidth:c.currentWidth,currentHeight:c.currentHeight,opacity:c.opacity});N.useEffect(()=>{y({currentWidth:c.currentWidth,currentHeight:c.currentHeight,opacity:c.opacity})},[c]);const m=(M,L)=>{y($=>({...$,[M]:L})),u(M,L)},T=M=>{const L=M/100;y($=>({...$,opacity:L})),r("opacity",L)};N.useEffect(()=>{const M=L=>{g.current&&!g.current.contains(L.target)&&v.current&&!v.current.contains(L.target)&&p()};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[p,v]);const b=()=>{T(100)},E=({label:M,value:L,onChange:$,min:K,max:I,unit:W})=>o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm text-gray-600 w-12",children:M}),o.jsx("input",{type:"range",min:K,max:I,value:L,onChange:B=>$(parseInt(B.target.value,10)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsxs("div",{className:"relative w-20",children:[o.jsx("input",{type:"number",value:L,onChange:B=>$(parseInt(B.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("span",{className:"absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400",children:W})]})]}),C=c.id.length>40?`...${c.id.slice(-37)}`:c.id;return o.jsxs("div",{ref:g,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"flex justify-between items-center mb-4",children:o.jsx("p",{className:"text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded",title:c.id,children:C})}),o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:f("effectsPopover.size")}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(E,{label:f("effectsPopover.width"),value:A.currentWidth,onChange:M=>m("currentWidth",M),min:10,max:1280,unit:"px"}),o.jsx(E,{label:f("effectsPopover.height"),value:A.currentHeight,onChange:M=>m("currentHeight",M),min:10,max:1080,unit:"px"})]})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:f("effectsPopover.effects")}),o.jsx("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:o.jsx(E,{label:f("effectsPopover.opacity"),value:Math.round(A.opacity*100),onChange:T,min:0,max:100,unit:"%"})})]})]}),o.jsx("div",{className:"flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200",children:o.jsx("button",{onClick:b,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:f("effectsPopover.reset")})})]})},Km=({selectedElement:c,onClose:p,onUpdate:u,triggerRef:r,t:v})=>{const f=N.useRef(null),[g,A]=N.useState(""),[y,m]=N.useState("_self");N.useEffect(()=>{c!=null&&c.isLink?(A(c.linkHref),m(c.linkTarget||"_self")):(A(""),m("_self"))},[c]),N.useEffect(()=>{const E=C=>{f.current&&!f.current.contains(C.target)&&r.current&&!r.current.contains(C.target)&&p()};return document.addEventListener("mousedown",E),()=>document.removeEventListener("mousedown",E)},[p,r]);const T=()=>{let E=g.trim();E&&(/^(https?:\/\/|mailto:|tel:)/i.test(E)||(E=`http://${E}`),u(E,y),p())},b=()=>{u("","",!0),p()};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-3",children:v("linkPopover.title")}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{children:[o.jsx("label",{htmlFor:"link-url",className:"block text-xs text-gray-600 mb-1",children:v("linkPopover.urlLabel")}),o.jsx("input",{id:"link-url",type:"text",value:g,onChange:E=>A(E.target.value),placeholder:"https://example.com",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{htmlFor:"link-target",className:"block text-xs text-gray-600 mb-1",children:v("linkPopover.targetLabel")}),o.jsxs("select",{id:"link-target",value:y,onChange:E=>m(E.target.value),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white",children:[o.jsx("option",{value:"_self",children:v("linkPopover.currentTab")}),o.jsx("option",{value:"_blank",children:v("linkPopover.newTab")}),o.jsx("option",{value:"_parent",children:v("linkPopover.parentFrame")}),o.jsx("option",{value:"_top",children:v("linkPopover.topFrame")})]})]})]}),o.jsxs("div",{className:"flex justify-between items-center mt-4 pt-4 border-t border-gray-200",children:[o.jsx("button",{onClick:b,disabled:!(c!=null&&c.isLink),className:"text-sm text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed",children:v("linkPopover.remove")}),o.jsx("button",{onClick:T,className:"text-sm bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:v("linkPopover.apply")})]})]})},Wm=c=>[{name:c("layoutPresetPopover.singleBox"),html:'<div style="width: 300px; padding: 20px; border: 1px dashed #ccc; min-height: 100px; background-color: #f9f9f9; border-radius: 8px;">새로운 레이아웃 박스</div>',preview:o.jsx("div",{className:"w-full h-full bg-gray-200 border border-dashed border-gray-400 rounded-sm"})},{name:c("layoutPresetPopover.twoCol"),html:`<div style="display: flex; gap: 20px; width: 500px; padding: 20px; border: 1px dashed #ccc; min-height: 200px; background-color: #f9f9f9; border-radius: 8px;">
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex gap-1 p-0.5",children:[o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"})]})},{name:c("layoutPresetPopover.threeCol"),html:`<div style="display: flex; gap: 20px; width: 600px; padding: 20px; border: 1px dashed #ccc; min-height: 150px; background-color: #f9f9f9; border-radius: 8px;">
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex gap-1 p-0.5",children:[o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"})]})},{name:c("layoutPresetPopover.contentSidebar"),html:`<div style="display: flex; gap: 20px; width: 500px; padding: 20px; border: 1px dashed #ccc; min-height: 250px; background-color: #f9f9f9; border-radius: 8px;">
    <div style="flex: 3; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
    <div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex gap-1 p-0.5",children:[o.jsx("div",{className:"w-[66%] bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"})]})},{name:c("layoutPresetPopover.headerFooter"),html:`<div style="display: flex; flex-direction: column; gap: 15px; width: 400px; padding: 20px; border: 1px dashed #ccc; min-height: 300px; background-color: #f9f9f9; border-radius: 8px;">
    <div style="min-height: 50px; border: 1px dashed #aaa; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #666;">Header</div>
    <div style="flex-grow: 1; min-height: 100px; border: 1px dashed #aaa; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #666;">Content</div>
    <div style="min-height: 40px; border: 1px dashed #aaa; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #666;">Footer</div>
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex flex-col gap-1 p-0.5",children:[o.jsx("div",{className:"h-2 bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"flex-1 bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsx("div",{className:"h-2 bg-gray-200 border border-dashed border-gray-400 rounded-sm"})]})},{name:c("layoutPresetPopover.imageText"),html:`<div style="display: flex; align-items: center; gap: 20px; width: 500px; padding: 20px; border: 1px dashed #ccc; min-height: 180px; background-color: #f9f9f9; border-radius: 8px;">
    <div style="flex: 1; min-height: 120px; border: 1px dashed #aaa; border-radius: 4px; display: flex; align-items: center; justify-content: center; background: #eee; font-size: 12px; color: #666;">Image</div>
    <div style="flex: 1; min-height: 50px;">
        <h3 style="margin: 0 0 10px 0; font-family: sans-serif; font-size: 18px;">제목</h3>
        <p style="margin: 0; font-family: sans-serif; font-size: 14px; color: #555;">여기에 설명을 입력하세요.</p>
    </div>
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex items-center gap-1 p-0.5",children:[o.jsx("div",{className:"w-1/2 h-full bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsxs("div",{className:"w-1/2 h-full flex flex-col gap-1",children:[o.jsx("div",{className:"h-2 w-3/4 bg-gray-200 rounded-sm"}),o.jsx("div",{className:"h-1 w-full bg-gray-200 rounded-sm"}),o.jsx("div",{className:"h-1 w-full bg-gray-200 rounded-sm"})]})]})}],$m=({onInsert:c,onClose:p,triggerRef:u,t:r})=>{const v=N.useRef(null),[f,g]=N.useState(1),[A,y]=N.useState(2),[m,T]=N.useState(20);N.useEffect(()=>{const C=M=>{v.current&&!v.current.contains(M.target)&&u.current&&!u.current.contains(M.target)&&p()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p,u]);const b=C=>{c(C),p()},E=()=>{const C=Math.max(1,Math.min(12,f)),M=Math.max(1,Math.min(12,A)),L=Math.max(0,m),$='<div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>',K=`<div style="display: flex; flex: 1; gap: ${L}px;">
            ${Array.from({length:M},()=>$).join(`
            `)}
        </div>`,I=Array.from({length:C},()=>K).join(`
    `),W=`<div style="display: flex; flex-direction: column; gap: ${L}px; width: 600px; padding: 20px; border: 1px dashed #ccc; min-height: 200px; background-color: #f9f9f9; border-radius: 8px;">
    ${I}
</div>`;b(W)};return o.jsxs("div",{ref:v,className:"absolute top-full left-0 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:r("layoutPresetPopover.title")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Wm(r).map(C=>o.jsxs("button",{title:C.name,onClick:()=>b(C.html),className:"flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black gap-2 h-20 group",children:[o.jsx("div",{className:"h-8 w-12",children:C.preview}),o.jsx("span",{className:"text-xs text-gray-600 group-hover:text-gray-800",children:C.name})]},C.name))}),o.jsxs("div",{className:"border-t border-gray-200 mt-3 pt-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:r("layoutPresetPopover.custom")}),o.jsxs("div",{className:"grid grid-cols-3 gap-3 px-1 mb-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.rows")}),o.jsx("input",{type:"number",value:f,onChange:C=>g(parseInt(C.target.value,10)||1),min:"1",max:"12",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.cols")}),o.jsx("input",{type:"number",value:A,onChange:C=>y(parseInt(C.target.value,10)||1),min:"1",max:"12",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.gap")}),o.jsx("input",{type:"number",value:m,onChange:C=>T(parseInt(C.target.value,10)||0),min:"0",step:"5",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]})]}),o.jsx("button",{onClick:E,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:r("layoutPresetPopover.create")})]})]})},Im=({onClose:c,onHoverStyleChange:p,triggerRef:u,initialColor:r,initialBackgroundColor:v,t:f})=>{const g=N.useRef(null),[A,y]=N.useState(r||"transparent"),[m,T]=N.useState(v||"transparent");N.useEffect(()=>{y(r||"transparent"),T(v||"transparent")},[r,v]),N.useEffect(()=>{const C=M=>{g.current&&!g.current.contains(M.target)&&u.current&&!u.current.contains(M.target)&&c()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[c,u]);const b=C=>{y(C),p("color",C)},E=C=>{T(C),p("backgroundColor",C)};return o.jsxs("div",{ref:g,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-3",children:f("interactionPopover.title")}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm text-gray-600",children:f("interactionPopover.hoverTextColor")}),o.jsx(Ea,{value:A,onChange:b,title:f("interactionPopover.hoverTextColor"),t:f})]}),o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm text-gray-600",children:f("interactionPopover.hoverBgColor")}),o.jsx(Ea,{value:m,onChange:E,title:f("interactionPopover.hoverBgColor"),t:f})]})]})]})},Jm=[1,1.5,2,3],eg=({selectedElement:c,onClose:p,onGenericStyleChange:u,triggerRef:r,t:v})=>{const f=N.useRef(null),[g,A]=N.useState(c.lineHeight||1.5);N.useEffect(()=>{A(c.lineHeight||1.5)},[c.lineHeight]),N.useEffect(()=>{const E=C=>{f.current&&!f.current.contains(C.target)&&r.current&&!r.current.contains(C.target)&&p()};return document.addEventListener("mousedown",E),()=>document.removeEventListener("mousedown",E)},[p,r]);const y=E=>{const C=Math.max(.5,Math.round(E*10)/10);A(C),u("lineHeight",C)},m=()=>{y(1.5)},T=E=>{y(E)},b=E=>{const C="flex-1 px-2 py-1 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400";return Math.abs(g-E)<.05?`${C} bg-blue-600 text-white`:`${C} bg-gray-200 hover:bg-gray-300 text-gray-800`};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"mb-4",children:o.jsx("p",{className:"text-sm font-semibold text-gray-800",children:v("lineHeightPopover.title")})}),o.jsx("div",{className:"flex items-center justify-between gap-2 mb-4",children:Jm.map(E=>o.jsx("button",{onClick:()=>T(E),className:b(E),children:E.toFixed(1)},E))}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"range",min:"0.5",max:"3",step:"0.1",value:g,onChange:E=>y(parseFloat(E.target.value)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsx("div",{className:"relative w-20",children:o.jsx("input",{type:"number",step:"0.1",value:g.toFixed(1),onChange:E=>y(parseFloat(E.target.value)||1.5),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})})]}),o.jsx("div",{className:"flex justify-end mt-4 pt-4 border-t border-gray-200",children:o.jsx("button",{onClick:m,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:v("lineHeightPopover.default")})})]})},tg=c=>({[c("controls.shadow.presets.none")]:"none",[c("controls.shadow.presets.sm")]:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",[c("controls.shadow.presets.md")]:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",[c("controls.shadow.presets.lg")]:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"}),lg=c=>({[c("controls.buttonStyle.presets.basic")]:{backgroundColor:"#3b82f6",color:"#ffffff",border:"1px solid transparent",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"},[c("controls.buttonStyle.presets.outline")]:{backgroundColor:"transparent",color:"#3b82f6",border:"1px solid #3b82f6",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"},[c("controls.buttonStyle.presets.text")]:{backgroundColor:"transparent",color:"#3b82f6",border:"none",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"}}),ng=c=>[{value:"solid",label:c("controls.style.borderStyles.solid")},{value:"dashed",label:c("controls.style.borderStyles.dashed")},{value:"dotted",label:c("controls.style.borderStyles.dotted")},{value:"double",label:c("controls.style.borderStyles.double")},{value:"groove",label:c("controls.style.borderStyles.groove")},{value:"ridge",label:c("controls.style.borderStyles.ridge")},{value:"inset",label:c("controls.style.borderStyles.inset")},{value:"outset",label:c("controls.style.borderStyles.outset")},{value:"none",label:c("controls.style.borderStyles.none")}],ag=["Noto Sans KR","Nanum Gothic","Nanum Myeongjo","Gowun Dodum","Google Sans","Roboto","Poppins","Montserrat","Open Sans","Lato","Source Sans Pro","Merriweather","Oswald","Playfair Display","JetBrains Mono","Courier New","Arial","Helvetica","Verdana","Tahoma","Trebuchet MS","Times New Roman","Georgia","Garamond","Brush Script MT"],ig=[8,9,10,11,12,14,16,18,20,24,30,36,48,60,72],og=`
<div style="width: 320px; padding: 24px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); font-family: sans-serif;">
    <h2 style="font-size: 22px; margin-top: 0; margin-bottom: 20px; text-align: center;">로그인</h2>
    <div style="margin-bottom: 16px;">
        <label for="email" style="display: block; font-size: 14px; margin-bottom: 6px; color: #555;">이메일</label>
        <input type="email" id="email" style="width: 100%; padding: 10px; font-size: 14px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
    </div>
    <div style="margin-bottom: 20px;">
        <label for="password" style="display: block; font-size: 14px; margin-bottom: 6px; color: #555;">비밀번호</label>
        <input type="password" id="password" style="width: 100%; padding: 10px; font-size: 14px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
    </div>
    <button style="width: 100%; padding: 12px; font-size: 16px; border: none; border-radius: 4px; background-color: #007bff; color: white; cursor: pointer;">로그인</button>
</div>
`,sg=({selectedElements:c,setSelectedElements:p,onNumericStyleChange:u,onGenericStyleChange:r,onTextAlignChange:v,onVerticalAlignChange:f,onTextStyleToggle:g,onTextColorChange:A,onBgChange:y,onUndo:m,onRedo:T,canUndo:b,canRedo:E,onInsertElement:C,bodyBgColor:M,pageWidth:L,pageHeight:$,onPageSizeChange:K,isMultiSelectMode:I,setIsMultiSelectMode:W,setBlobUrlMap:B,onLinkUpdate:ae,onApplyStylePreset:V,onAlignmentChange:k,onApplyAnimation:te,onAutoResize:F,isPageSizeDefined:re,onHoverStyleChange:Se,cssCode:xe,t:Y})=>{const P=c.length===0,Ee=c.length>1,x=c[0]||null,le=N.useMemo(()=>{if(!x||!xe)return{color:"",backgroundColor:""};const we=x.id.replace(/([.*+?^${}()|[\]\/\\])/g,"\\$1"),Rt=new RegExp(`${we}\\s*:\\s*hover\\b[^\\{]*\\{([\\s\\S]*?)\\}`,"i"),Pt=xe.match(Rt);if(!Pt)return{color:"",backgroundColor:""};const nt=Pt[1],ft=nt.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i),tl=nt.match(/(?:^|;)\s*background-color\s*:\s*([^;]+)/i)||nt.match(/(?:^|;)\s*background\s*:\s*([^;]+)/i),ve=Fe=>Fe?Fe.replace(/!important/i,"").trim():"";return{color:ve(ft==null?void 0:ft[1]),backgroundColor:ve(tl==null?void 0:tl[1])}},[xe,x]),[se,q]=N.useState(!1),[_,h]=N.useState(!1),[S,z]=N.useState(!1),[U,Z]=N.useState(!1),[ne,ie]=N.useState(!1),[he,ue]=N.useState(!1),[Me,pe]=N.useState(!1),[Te,oe]=N.useState(!1),[de,be]=N.useState(!1),[ce,je]=N.useState(!1),[Ge,Ue]=N.useState(!1),[Ke,at]=N.useState(!1),[bt,Ie]=N.useState(!1),Be=N.useRef(null),Ve=N.useRef(null),tt=N.useRef(null),it=N.useRef(null),ut=N.useRef(null),fl=N.useRef(null),kt=N.useRef(null),[hl,vt]=N.useState(L),[Xt,ot]=N.useState($),[Mt,De]=N.useState(""),[Ct,Ht]=N.useState(""),[xl,At]=N.useState("");N.useEffect(()=>{if(c.length===1){De(c[0].currentFontSize);const X=parseFloat(c[0].animationDuration);!isNaN(X)&&X>0?Ht(X.toFixed(1)):Ht("");const we=c[0].animDistance;if(we&&typeof we=="string"){const Rt=parseFloat(we);At(isNaN(Rt)?"":Rt)}else At("")}else De(""),Ht(""),At("")},[c]);const el=X=>{if(P||!(x!=null&&x.animationDuration))return;const we=Math.max(.1,X),Rt=`${we.toFixed(1)}s`;Ht(we.toFixed(1)),r("animationDuration",Rt)},Gt=X=>{if(P)return;const we=Math.max(0,X);At(we),r("animDistance",`${we}px`)};N.useEffect(()=>{const X=we=>{it.current&&!it.current.contains(we.target)&&je(!1)};return document.addEventListener("click",X),()=>document.removeEventListener("click",X)},[]);const Vt=X=>{De(X),u("currentFontSize",X),je(!1)},jl=()=>{const X=parseInt(String(Mt),10);!isNaN(X)&&X>0?u("currentFontSize",X):c.length===1?De(c[0].currentFontSize):De("")};N.useEffect(()=>{vt(L)},[L]),N.useEffect(()=>{ot($)},[$]);const yl=(X,we)=>{(X==="width"?vt:ot)(we)},vn=()=>{const X=parseInt(String(hl),10);!isNaN(X)&&X>0&&X!==L&&K("width",X);const we=parseInt(String(Xt),10);!isNaN(we)&&we>0&&we!==$&&K("height",we)},wn=()=>{if(P)return;const X=parseFloat(String(Ct));if(!isNaN(X)&&X>0)el(X);else if(x){const we=parseFloat(x.animationDuration);Ht(isNaN(we)?"":we.toFixed(1))}else Ht("")},$e=X=>{const we="p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed";return X?`${we} bg-blue-100 text-blue-700`:`${we} hover:bg-gray-200`},Lt=X=>{const we="px-2 py-1 text-xs rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed";return X?`${we} bg-blue-100 text-blue-700`:`${we} bg-gray-200 hover:bg-gray-300`},xt=({title:X,children:we,className:Rt})=>o.jsxs("div",{className:`flex items-center gap-1 ${Rt}`,children:[X&&o.jsx("label",{className:"text-xs whitespace-nowrap break-keep font-medium text-gray-700 w-16 text-right flex-shrink-0",children:X}),o.jsx("div",{className:"flex items-center gap-1 flex-wrap",children:we})]}),Fn=[{value:"static",label:Y("controls.layout.positions.static")},{value:"relative",label:Y("controls.layout.positions.relative")},{value:"absolute",label:Y("controls.layout.positions.absolute")},{value:"fixed",label:Y("controls.layout.positions.fixed")},{value:"sticky",label:Y("controls.layout.positions.sticky")}],Yn=()=>{const X=!I;W(X),!X&&c.length>1&&p([])},Xn=()=>x?x.backgroundColor:M??"#ffffff",Nl=X=>x?x.flexDirection==="column"?x.justifyContent===X:x.alignItems===X:!1;return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
        @keyframes fade-in-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-down { animation: fade-in-down 0.2s ease-out forwards; }
        .control-separator { height: auto; align-self: stretch; width: 1px; background-color: #e5e7eb; margin: 0 0.5rem; }
        .control-separator-sm { height: 1.5rem; width: 1px; background-color: #d1d5db; margin: 0 0.25rem; }
      `}),o.jsx("div",{className:"bg-white/95 p-2 shadow-md z-10 border-b border-gray-200 animate-fade-in-down flex-shrink-0",children:o.jsxs("div",{className:"max-w-full mx-auto flex flex-col gap-y-2 px-2",children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-1",children:[o.jsx(xt,{title:Y("controls.history.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsx("button",{title:Y("controls.history.undo"),onClick:m,className:"p-1.5 rounded hover:bg-gray-200 disabled:opacity-50",disabled:!b,children:o.jsx("i",{className:"fas fa-undo-alt"})}),o.jsx("button",{title:Y("controls.history.redo"),onClick:T,className:"p-1.5 rounded hover:bg-gray-200 disabled:opacity-50",disabled:!E,children:o.jsx("i",{className:"fas fa-redo-alt"})})]})}),o.jsxs(xt,{title:Y("controls.pageSize.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:hl,onChange:X=>yl("width",X.target.value),onKeyDown:X=>X.key==="Enter"&&vn(),className:"w-20 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:Y("controls.pageSize.width")})]}),o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:Xt,onChange:X=>yl("height",X.target.value),onKeyDown:X=>X.key==="Enter"&&vn(),className:"w-20 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:Y("controls.pageSize.height")})]}),o.jsx("button",{onClick:vn,className:"text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",title:Y("controls.pageSize.title")+" "+Y("controls.pageSize.apply"),children:Y("controls.pageSize.apply")})]}),o.jsx(xt,{title:Y("controls.insert.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:ut,title:Y("controls.insert.layoutBox"),onClick:()=>Ue(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-th-large text-blue-500"})}),Ge&&o.jsx($m,{onInsert:C,onClose:()=>Ue(!1),triggerRef:ut,t:Y})]}),o.jsx("button",{title:Y("controls.insert.text"),onClick:()=>C('<p style="width: 250px; padding: 10px; font-size: 16px; border: 1px dashed #ccc; cursor: text;">새로운 텍스트 박스</p>'),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-font text-gray-700"})}),o.jsx("button",{title:Y("controls.insert.button"),onClick:()=>C('<button style="padding: 10px 20px; font-size: 16px; border-radius: 5px; border: 1px solid #ccc; background-color: #f0f0f0; cursor: pointer;">클릭하세요</button>'),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"far fa-square-check text-gray-700"})}),o.jsx("button",{title:Y("controls.insert.loginForm"),onClick:()=>C(og),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-right-to-bracket text-gray-700"})}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.table"),onClick:()=>Z(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-table text-green-600"})}),U&&o.jsx(Xm,{onInsert:C,onClose:()=>Z(!1),t:Y})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.chart"),onClick:()=>ue(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-chart-pie text-purple-600"})}),he&&o.jsx(Pm,{onInsert:C,onClose:()=>ue(!1),t:Y})]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.image"),onClick:()=>q(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-image text-orange-500"})}),se&&o.jsx(Um,{onInsert:C,onClose:()=>q(!1),setBlobUrlMap:B,t:Y})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.video"),onClick:()=>h(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-video text-red-600"})}),_&&o.jsx(qm,{onInsert:C,onClose:()=>h(!1),t:Y})]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.icon"),onClick:()=>z(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-star text-yellow-500"})}),S&&o.jsx(Ym,{onInsert:C,onClose:()=>z(!1),t:Y})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:Y("controls.insert.shape"),onClick:()=>ie(X=>!X),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-shapes text-indigo-500"})}),ne&&o.jsx(Gm,{onInsert:C,onClose:()=>ie(!1),t:Y})]})]})}),o.jsx(xt,{title:Y("controls.alignment.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsx("button",{title:Y("controls.alignment.left"),onClick:()=>k("left"),disabled:P,className:$e(!1),children:o.jsx("i",{className:"fas fa-align-left"})}),o.jsx("button",{title:Y("controls.alignment.center"),onClick:()=>k("center"),disabled:P,className:$e(!1),children:o.jsx("i",{className:"fas fa-align-center"})}),o.jsx("button",{title:Y("controls.alignment.right"),onClick:()=>k("right"),disabled:P,className:$e(!1),children:o.jsx("i",{className:"fas fa-align-right"})})]})}),o.jsxs(xt,{title:Y("controls.layout.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",title:Y("controls.layout.zIndex"),value:(x==null?void 0:x.zIndex)??0,onChange:X=>r("zIndex",parseInt(X.target.value,10)||0),disabled:P,className:"w-16 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:Y("controls.layout.zIndex")})]}),o.jsxs("div",{className:"relative",children:[o.jsx("select",{title:Y("controls.layout.position"),value:(x==null?void 0:x.position)??"static",onChange:X=>r("position",X.target.value),disabled:P,className:"w-28 text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 bg-white",children:Fn.map(X=>o.jsx("option",{value:X.value,children:X.label},X.value))}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:Y("controls.layout.position")})]})]}),o.jsxs(xt,{title:Y("controls.format.title"),children:[o.jsx("select",{value:(x==null?void 0:x.fontFamily)??"Arial",onChange:X=>r("fontFamily",X.target.value),disabled:P,title:Y("controls.format.font"),className:"w-32 text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 bg-white",children:ag.map(X=>o.jsx("option",{value:X,children:X},X))}),o.jsxs("div",{ref:it,className:"relative",onMouseDown:X=>X.stopPropagation(),children:[o.jsxs("div",{className:"flex items-center border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-blue-500 bg-white",children:[o.jsx("input",{type:"number",value:Mt,onChange:X=>{De(X.target.value);const we=parseInt(X.target.value,10);!isNaN(we)&&we>0&&u("currentFontSize",we)},onBlur:jl,onKeyDown:X=>{X.key==="Enter"&&(jl(),X.target.blur())},disabled:P,title:Y("controls.format.fontSize"),placeholder:Ee?"...":"",className:"w-16 text-sm p-1 border-none rounded-l-md focus:outline-none disabled:bg-gray-100 text-center"}),o.jsx("span",{className:"text-xs text-gray-400 pr-1 select-none",children:"px"}),o.jsx("button",{onClick:()=>je(X=>!X),disabled:P,className:"p-1 border-l border-gray-300 text-gray-500 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border-r-0 border-t-0 border-b-0",style:{height:"14px"},title:Y("controls.format.selectFontSize"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]}),ce&&o.jsx("ul",{className:"absolute top-full mt-1 w-full bg-white rounded-md shadow-lg z-50 max-h-48 overflow-y-auto ring-1 ring-black ring-opacity-5",children:ig.map(X=>o.jsx("li",{onClick:()=>Vt(X),className:"px-3 py-1.5 text-sm text-center hover:bg-blue-100 cursor-pointer",children:X},X))})]}),o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:[o.jsx(Ea,{value:(x==null?void 0:x.color)??"#000000",onChange:A,disabled:P,title:Y("controls.format.color"),t:Y}),o.jsx("button",{title:Y("controls.format.bold"),onClick:()=>g("fontWeight","bold"),className:$e((x==null?void 0:x.fontWeight)==="bold"||parseInt((x==null?void 0:x.fontWeight)??"400")>=700),disabled:P,children:o.jsx("i",{className:"fas fa-bold"})}),o.jsx("button",{title:Y("controls.format.italic"),onClick:()=>g("fontStyle","italic"),className:$e((x==null?void 0:x.fontStyle)==="italic"),disabled:P,children:o.jsx("i",{className:"fas fa-italic"})}),o.jsx("button",{title:Y("controls.format.underline"),onClick:()=>g("textDecoration","underline"),className:$e((x==null?void 0:x.textDecoration.includes("underline"))??!1),disabled:P,children:o.jsx("i",{className:"fas fa-underline"})}),o.jsx("button",{title:Y("controls.format.strikethrough"),onClick:()=>g("textDecoration","line-through"),className:$e((x==null?void 0:x.textDecoration.includes("line-through"))??!1),disabled:P,children:o.jsx("i",{className:"fas fa-strikethrough"})}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:tt,title:Y("controls.format.link"),onClick:()=>be(X=>!X),className:$e((x==null?void 0:x.isLink)??!1),disabled:P||Ee,children:o.jsx("i",{className:"fas fa-link"})}),de&&o.jsx(Km,{selectedElement:x,onClose:()=>be(!1),onUpdate:ae,triggerRef:tt,t:Y})]}),o.jsx("button",{title:Y("controls.format.alignLeft"),onClick:()=>v("left"),className:$e((x==null?void 0:x.textAlign)==="left"),disabled:P,children:o.jsx("i",{className:"fas fa-align-left"})}),o.jsx("button",{title:Y("controls.format.alignCenter"),onClick:()=>v("center"),className:$e((x==null?void 0:x.textAlign)==="center"),disabled:P,children:o.jsx("i",{className:"fas fa-align-center"})}),o.jsx("button",{title:Y("controls.format.alignRight"),onClick:()=>v("right"),className:$e((x==null?void 0:x.textAlign)==="right"),disabled:P,children:o.jsx("i",{className:"fas fa-align-right"})}),o.jsx("div",{className:"control-separator-sm"}),o.jsx("button",{title:Y("controls.format.alignTop"),onClick:()=>f("flex-start"),className:$e(Nl("flex-start")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 2.6665H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 6.6665H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 10.6665H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("button",{title:Y("controls.format.alignMiddle"),onClick:()=>f("center"),className:$e(Nl("center")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 8H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 4H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 12H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("button",{title:Y("controls.format.alignBottom"),onClick:()=>f("flex-end"),className:$e(Nl("flex-end")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 13.3335H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 5.3335H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 9.3335H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:kt,title:Y("controls.format.lineHeight"),onClick:()=>Ie(X=>!X),className:`${$e(bt)} flex items-center gap-1 px-2`,disabled:P||Ee,children:[o.jsx("i",{className:"fas fa-mouse-pointer"}),o.jsx("span",{className:"text-sm",children:Y("controls.format.lineHeight")})]}),bt&&o.jsx(eg,{selectedElement:x,onClose:()=>Ie(!1),onGenericStyleChange:r,triggerRef:kt,t:Y})]})]})]}),o.jsx(xt,{title:Y("controls.background.title"),children:o.jsx(Ea,{value:Xn(),onChange:y,disabled:P,title:Y(x?"controls.background.elementBg":"controls.background.pageBg"),t:Y})}),o.jsx(xt,{title:Y("controls.multiSelect.title"),children:o.jsx("button",{title:Y("controls.multiSelect.mode"),onClick:Yn,className:$e(I),children:o.jsx("i",{className:"far fa-square"})})})]}),o.jsx("div",{className:"w-full h-px bg-gray-200"}),o.jsxs("div",{className:`flex items-center flex-wrap gap-x-3 gap-y-2 w-full transition-opacity duration-200 ${P?"opacity-40 pointer-events-none":""}`,children:[o.jsxs(xt,{title:Y("controls.spacing.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:Be,title:Y("controls.spacing.marginPadding"),onClick:()=>pe(X=>!X),className:$e(Me),disabled:P||Ee,children:o.jsx("i",{className:"fas fa-ruler-combined"})}),Me&&x&&o.jsx(Zm,{selectedElement:x,onClose:()=>pe(!1),onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:Be})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:Ve,title:Y("controls.effects.title"),onClick:()=>oe(X=>!X),className:$e(Te),disabled:P||Ee,children:o.jsx("i",{className:"fas fa-vector-square"})}),Te&&x&&o.jsx(Qm,{selectedElement:x,onClose:()=>oe(!1),onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:Ve,t:Y})]})]}),o.jsxs(xt,{title:Y("controls.style.title"),children:[o.jsx("span",{className:"text-xs font-medium text-gray-500",children:Y("controls.style.border")}),o.jsx("input",{type:"number",value:(x==null?void 0:x.borderWidth)??0,onChange:X=>u("borderWidth",parseInt(X.target.value,10)),disabled:P,className:"w-14 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"}),o.jsx("select",{value:(x==null?void 0:x.borderStyle)??"none",onChange:X=>r("borderStyle",X.target.value),disabled:P,className:"text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100",children:ng(Y).map(X=>o.jsx("option",{value:X.value,children:X.label},X.value))}),o.jsx(Ea,{value:(x==null?void 0:x.borderColor)??"#000000",onChange:X=>r("borderColor",X),disabled:P,title:Y("controls.style.borderColor"),t:Y}),o.jsx("div",{className:"control-separator-sm"}),o.jsx("span",{className:"text-xs font-medium text-gray-500",children:Y("controls.style.corner")}),o.jsx("input",{type:"range",min:"0",max:"100",value:(x==null?void 0:x.borderRadius)??0,onChange:X=>u("borderRadius",parseInt(X.target.value,10)),className:"w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer",disabled:P}),o.jsxs("span",{className:"text-sm text-gray-600 w-12 text-left",children:[(x==null?void 0:x.borderRadius)??0,"px"]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:fl,title:Y("controls.interaction.hoverEdit"),onClick:()=>at(X=>!X),className:`${$e(Ke)} flex items-center gap-1 px-2`,disabled:P||Ee,children:[o.jsx("i",{className:"fas fa-mouse-pointer"}),o.jsx("span",{className:"text-sm",children:Y("controls.interaction.hoverEdit")})]}),Ke&&o.jsx(Im,{onClose:()=>at(!1),onHoverStyleChange:Se,triggerRef:fl,initialColor:le.color,initialBackgroundColor:le.backgroundColor,t:Y})]})]}),o.jsx(xt,{title:Y("controls.buttonStyle.title"),children:o.jsx("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:Object.entries(lg(Y)).map(([X,we])=>o.jsx("button",{title:X,onClick:()=>V(we),className:Lt(!1),disabled:P,children:X},X))})}),o.jsx(xt,{title:Y("controls.shadow.title"),children:o.jsx("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:Object.entries(tg(Y)).map(([X,we])=>o.jsx("button",{title:X,onClick:()=>r("boxShadow",we),className:Lt((x==null?void 0:x.boxShadow)===we),disabled:P,children:X},X))})}),o.jsx(xt,{title:Y("controls.animation.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:[o.jsx("button",{title:Y("controls.animation.presets.fadeIn"),onClick:()=>te("anim-fade-in"),className:Lt(!1),disabled:P,children:Y("controls.animation.presets.fadeIn")}),o.jsx("button",{title:Y("controls.animation.presets.slideUp"),onClick:()=>te("anim-slide-up"),className:Lt(!1),disabled:P,children:Y("controls.animation.presets.slideUp")}),o.jsx("button",{title:Y("controls.animation.presets.slideInLeft"),onClick:()=>te("anim-slide-in-left"),className:Lt(!1),disabled:P,children:Y("controls.animation.presets.slideInLeft")}),o.jsx("button",{title:Y("controls.animation.presets.slideDown"),onClick:()=>te("anim-slide-down"),className:Lt(!1),disabled:P,children:Y("controls.animation.presets.slideDown")}),o.jsx("button",{title:Y("controls.animation.presets.slideInRight"),onClick:()=>te("anim-slide-in-right"),className:Lt(!1),disabled:P,children:Y("controls.animation.presets.slideInRight")}),o.jsx("button",{title:Y("controls.animation.presets.remove"),onClick:()=>te(""),className:$e(!1),disabled:P,children:o.jsx("i",{className:"fas fa-ban"})})]})}),o.jsx(xt,{title:Y("controls.speed.title"),children:o.jsxs("div",{className:"flex items-center",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",step:"0.1",value:Ct,onChange:X=>Ht(X.target.value),onBlur:wn,onKeyDown:X=>{X.key==="Enter"&&(wn(),X.target.blur())},disabled:P||!(x!=null&&x.animationDuration),title:Y("controls.speed.duration"),placeholder:"...",className:"w-16 h-8 text-sm p-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 text-center pr-5"}),o.jsx("span",{className:"absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 select-none pointer-events-none",children:"s"})]}),o.jsxs("div",{className:"flex flex-col -ml-px",children:[o.jsx("button",{onClick:()=>el(Number(Ct||"0.7")+.1),disabled:P||!(x!=null&&x.animationDuration),className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-tr-md border-b-0 border-l-0",style:{height:"16px",lineHeight:"14px"},title:Y("controls.speed.slower"),children:o.jsx("i",{className:"fas fa-chevron-up text-xs"})}),o.jsx("button",{onClick:()=>el(Number(Ct||"0.7")-.1),disabled:P||!(x!=null&&x.animationDuration),className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-br-md border-l-0",style:{height:"16px",lineHeight:"14px"},title:Y("controls.speed.faster"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]})]})}),o.jsx(xt,{title:Y("controls.distance.title"),children:o.jsxs("div",{className:"flex items-center",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:xl,onChange:X=>At(X.target.value),onBlur:()=>{const X=parseFloat(String(xl));isNaN(X)||Gt(X)},onKeyDown:X=>{if(X.key==="Enter"){const we=parseFloat(String(xl));isNaN(we)||(Gt(we),X.target.blur())}},disabled:P,title:Y("controls.distance.pixels"),placeholder:"...",className:"w-16 h-8 text-sm p-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 text-center pr-5"}),o.jsx("span",{className:"absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 select-none pointer-events-none",children:"px"})]}),o.jsxs("div",{className:"flex flex-col -ml-px",children:[o.jsx("button",{onClick:()=>Gt(Number(xl||"20")+5),disabled:P,className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-tr-md border-b-0 border-l-0",style:{height:"16px",lineHeight:"14px"},title:Y("controls.distance.more"),children:o.jsx("i",{className:"fas fa-chevron-up text-xs"})}),o.jsx("button",{onClick:()=>Gt(Math.max(0,Number(xl||"20")-5)),disabled:P,className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-br-md border-l-0",style:{height:"16px",lineHeight:"14px"},title:Y("controls.distance.less"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]})]})})]})]})})]})},yn=(c,p,u)=>`
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>새 문서</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <style>
        /* Mimics the structure and essential styles from initialHtml.ts */
        html, body {
            overflow: hidden; /* Prevent scrollbars from resizer handles overflowing the body */
        }
        body {
            margin: 0;
            background-color: #e5e7eb; /* Match the editor's preview pane background */
        }
        .slide-container {
            /* This is a wrapper for one or more slides. */
            display: flex;
            flex-direction: column;
            align-items: center; /* Center slides */
            padding: 32px 0; /* Padding for single slide view */
            margin: 0 auto;
        }
        .slide-item {
            /* This is the actual slide content area */
            width: ${c}px;
            height: ${p}px;
            background-color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            overflow: hidden; /* Important for the slide itself */
        }
        /* Basic reset for content inside */
        .slide-item > * { margin: 0; }
    </style>
</head>
<body>
    <div class="slide-container">
        <div class="slide-item">
            ${u}
        </div>
    </div>
</body>
</html>
`.trim(),rg=c=>[{name:c("templates.blankCanvas.name"),description:c("templates.blankCanvas.description"),icon:"fas fa-file",width:1280,height:720,html:yn(1280,720,c("templates.blankCanvas.content"))},{name:c("templates.presentation.name"),description:c("templates.presentation.description"),icon:"fas fa-desktop",width:1280,height:720,html:yn(1280,720,c("templates.presentation.content"))},{name:c("templates.a4.name"),description:c("templates.a4.description"),icon:"fas fa-file-alt",width:794,height:1123,html:yn(794,1123,c("templates.a4.content"))},{name:c("templates.mobile.name"),description:c("templates.mobile.description"),icon:"fas fa-mobile-alt",width:375,height:667,html:yn(375,667,c("templates.mobile.content"))},{name:c("templates.social.name"),description:c("templates.social.description"),icon:"fab fa-instagram",width:1080,height:1080,html:yn(1080,1080,c("templates.social.content"))},{name:c("templates.banner.name"),description:c("templates.banner.description"),icon:"fas fa-ad",width:728,height:90,html:yn(728,90,c("templates.banner.content"))}],cg=({onSelect:c,onClose:p,triggerRef:u,t:r})=>{const v=N.useRef(null),[f,g]=N.useState(1280),[A,y]=N.useState(720),m=rg(r);N.useEffect(()=>{const b=E=>{v.current&&!v.current.contains(E.target)&&u.current&&!u.current.contains(E.target)&&p()};return document.addEventListener("mousedown",b),()=>document.removeEventListener("mousedown",b)},[p,u]);const T=()=>{console.log(`[Debug] Creating custom template with size: ${f}x${A}`);const b={name:r("templates.custom.name"),description:r("templates.custom.description",{width:f,height:A}),icon:"fas fa-ruler-combined",width:f,height:A,html:yn(f,A,r("templates.custom.content"))};c(b)};return o.jsxs("div",{ref:v,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-2 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2 px-2 pt-1",children:r("newFilePopover.title")}),o.jsx("div",{className:"grid grid-cols-2 gap-2",children:m.map(b=>o.jsxs("button",{onClick:()=>c(b),className:"flex flex-col items-center justify-center text-center p-3 rounded-lg hover:bg-gray-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500",children:[o.jsx("i",{className:`${b.icon} fa-2x text-gray-600 mb-2`}),o.jsx("span",{className:"text-sm font-medium text-gray-800",children:b.name}),o.jsx("span",{className:"text-xs text-gray-500",children:b.description})]},b.name))}),o.jsxs("div",{className:"border-t border-gray-200 mt-2 pt-2 px-2",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:r("newFilePopover.customSize")}),o.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[o.jsxs("div",{className:"relative flex-1",children:[o.jsx("input",{type:"number",value:f,onChange:b=>g(parseInt(b.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:"W"})]}),o.jsxs("div",{className:"relative flex-1",children:[o.jsx("input",{type:"number",value:A,onChange:b=>y(parseInt(b.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:"H"})]})]}),o.jsx("button",{onClick:T,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:r("newFilePopover.create")})]})]})},dg=({view:c,setView:p,isPreviewSizerOpen:u,setIsPreviewSizerOpen:r,previewSizerRef:v,previewScale:f,setPreviewScale:g,isControlsVisible:A,setIsControlsVisible:y,isGlobalTextHidden:m,setIsGlobalTextHidden:T,fileInputRef:b,handleFileOpen:E,handleOpenClick:C,isDownloading:M,libsLoadingState:L,handleDownloadHTML:$,handleDownloadPPTX:K,handleDownloadPDF:I,handleDownloadImage:W,handleOpenInNewTab:B,setSelectedElements:ae,setIsManualOpen:V,isLayersPanelOpen:k,onToggleLayersPanel:te,onNewFile:F,onExtractText:re,isOcrLoading:Se,language:xe,setLanguage:Y,t:P})=>{const[Ee,x]=N.useState(!1),le=N.useRef(null),se=Z=>{const ne="px-3 py-1 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150";return c===Z?`${ne} bg-blue-600 text-white`:`${ne} bg-white text-gray-700 hover:bg-gray-100`},q="px-3 py-1.5 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150 bg-white text-gray-700 hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed disabled:bg-gray-50",_="flex flex-col items-center justify-center w-12 py-2 text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-150",h=()=>{if(M)return P("header.downloadPptx");switch(L){case"loading":return P("header.downloadPptxLoading");case"error":return P("header.downloadPptxError");case"loaded":default:return P("header.downloadPptx")}},S=()=>{if(M)return P("header.downloadPdf");switch(L){case"loading":return P("header.downloadPdfLoading");case"error":return P("header.downloadPdfError");case"loaded":default:return P("header.downloadPdf")}},z=async Z=>{ae([]),await new Promise(ne=>setTimeout(ne,100)),Z()},U=()=>{Y(Z=>Z==="ko"?"en":"ko")};return o.jsxs("header",{className:"bg-white shadow-sm px-4 py-1 flex justify-between items-center flex-shrink-0 z-20",children:[o.jsx("h1",{className:"text-2xl font-bold text-gray-700 flex items-center",children:P("header.title")}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.languageChange")}),o.jsx("button",{onClick:U,title:P("header.languageToggleTooltip"),className:q,children:xe==="ko"?"EN":"KO"})]}),o.jsx("div",{className:"h-6 w-px bg-gray-300 mx-1"})," ",o.jsxs("button",{onClick:()=>V(!0),className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150",title:P("header.manual"),children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.manual")})]}),o.jsxs("button",{title:P("header.layers"),onClick:te,className:`flex flex-col items-center justify-center w-16 py-1 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150 ${k?"bg-blue-100 text-blue-700":"bg-white hover:bg-gray-100"}`,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",viewBox:"0 0 20 20",fill:"currentColor",children:o.jsx("path",{fillRule:"evenodd",d:"M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm2-1a1 1 0 00-1 1v2h12V5a1 1 0 00-1-1H5zM4 9v6a1 1 0 001 1h10a1 1 0 001-1V9H4z",clipRule:"evenodd"})})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.layers")})]}),o.jsxs("button",{title:P("header.extractText"),onClick:re,disabled:Se||L!=="loaded",className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150 disabled:cursor-wait disabled:bg-gray-50",children:[o.jsx("div",{className:"h-6 flex items-center",children:Se?o.jsxs("svg",{className:"animate-spin h-5 w-5 text-blue-600",xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",children:[o.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),o.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}):o.jsx("i",{className:"fas fa-spell-check fa-lg text-teal-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.extractText")})]}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:le,onClick:()=>x(Z=>!Z),title:P("header.newFile"),className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150",children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-circle-plus fa-lg text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.newFile")})]}),Ee&&o.jsx(cg,{onSelect:Z=>{F(Z),x(!1)},onClose:()=>x(!1),triggerRef:le,t:P})]}),o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.import")}),o.jsxs("div",{className:"flex items-center gap-0",children:[o.jsx("input",{type:"file",ref:b,onChange:E,accept:".html,.htm,.pdf,.pptx,image/*",style:{display:"none"}}),o.jsxs("button",{onClick:()=>C(".html,.htm"),title:P("header.import")+" HTML",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-code fa-xl text-blue-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importHtml")})]}),o.jsxs("button",{onClick:()=>C(".pdf"),title:P("header.import")+" PDF",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-pdf fa-xl text-red-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importPdf")})]}),o.jsxs("button",{onClick:()=>C(".pptx"),title:P("header.import")+" PPTX",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-powerpoint fa-xl text-orange-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importPptx")})]}),o.jsxs("button",{onClick:()=>C("image/*"),title:P("header.import")+" IMG",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-image fa-xl text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importImg")})]})]})]}),o.jsxs("div",{className:"relative",ref:v,children:[o.jsx("button",{onClick:()=>r(Z=>!Z),className:q,title:P("header.previewSize"),children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"})})}),u&&o.jsxs("div",{className:"absolute left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4 origin-top",children:[o.jsx("label",{htmlFor:"preview-scale",className:"block text-sm font-medium text-gray-700 mb-2",children:P("header.previewScale")}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{id:"preview-scale",type:"range",min:"25",max:"200",step:"5",value:f,onChange:Z=>g(parseInt(Z.target.value,10)),className:"w-full"}),o.jsxs("span",{className:"text-sm text-gray-600 w-12 text-right",children:[f,"%"]})]})]})]}),o.jsx("button",{onClick:()=>y(Z=>!Z),className:q,children:P("header.editControls")}),o.jsx("button",{onClick:()=>T(Z=>!Z),className:q,children:P(m?"header.showAllText":"header.hideAllText")}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsx("button",{onClick:()=>p("split"),className:se("split"),children:P("header.splitView")}),o.jsx("button",{onClick:()=>p("editor"),className:se("editor"),children:P("header.editorView")}),o.jsx("button",{onClick:()=>p("preview"),className:se("preview"),children:P("header.previewView")}),o.jsx("button",{onClick:B,title:"새 탭에서 미리보기 열기",className:q,children:P("header.newTabView")})]}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.download")}),o.jsxs("div",{className:"flex items-center gap-0",children:[o.jsxs("button",{onClick:()=>z($),disabled:M,title:P("header.download")+" HTML",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-code fa-xl text-blue-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadHtml")})]}),o.jsxs("button",{onClick:()=>z(I),title:S(),disabled:M||L!=="loaded",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-pdf fa-xl text-red-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadPdf")})]}),o.jsxs("button",{onClick:()=>z(K),title:h(),disabled:M||L!=="loaded",className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-powerpoint fa-xl text-orange-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadPptx")})]}),o.jsxs("button",{onClick:()=>z(W),disabled:M,title:P("header.download")+" "+P("header.downloadImage"),className:_,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-image fa-xl text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadImage")})]})]})]})]})]})},ug=({view:c,editorPane:p,previewPane:u,previewScale:r,pageWidth:v,pageHeight:f})=>{const[g,A]=N.useState(30),[y,m]=N.useState(!1),T=N.useRef(null),b=L=>{L.preventDefault(),m(!0)},E=N.useCallback(()=>{m(!1)},[]),C=N.useCallback(L=>{if(!y)return;const $=L.clientX/window.innerWidth*100;$>10&&$<90&&A($)},[y]);N.useEffect(()=>(y&&(window.addEventListener("mousemove",C),window.addEventListener("mouseup",E)),()=>{window.removeEventListener("mousemove",C),window.removeEventListener("mouseup",E)}),[y,C,E]);const M=o.jsx("div",{style:{width:`${v*(r/100)}px`,height:`${f*(r/100)}px`,flexShrink:0},children:o.jsx("div",{style:{width:`${v}px`,height:`${f}px`,transform:`scale(${r/100})`,transformOrigin:"top left"},children:u})});return o.jsxs("main",{className:"flex-grow flex flex-row p-4 overflow-hidden min-h-0",children:[c==="editor"&&o.jsx("div",{className:"w-full h-full",children:p}),c==="preview"&&o.jsx("div",{ref:T,className:"w-full h-full overflow-auto bg-gray-200 flex items-start justify-center p-8",children:M}),c==="split"&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:`h-full ${y?"pointer-events-none":""}`,style:{width:`calc(${g}% - 4px)`},children:p}),o.jsx("div",{className:"w-2 cursor-col-resize bg-gray-300 hover:bg-blue-500 transition-colors rounded-full",onMouseDown:b}),o.jsx("div",{ref:T,className:`h-full overflow-auto bg-gray-200 flex items-start justify-center p-8 ${y?"pointer-events-none":""}`,style:{width:`calc(${100-g}% - 4px)`},children:M})]})]})},fg=({isOpen:c,onClose:p,t:u})=>{const r=N.useRef(null);N.useEffect(()=>{const A=y=>{y.key==="Escape"&&p()};return c&&document.addEventListener("keydown",A),()=>{document.removeEventListener("keydown",A)}},[c,p]);const v=A=>{r.current&&!r.current.contains(A.target)&&p()};if(!c)return null;const f=({title:A,children:y})=>o.jsxs("div",{className:"mb-6",children:[o.jsx("h3",{className:"text-xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-3",children:A}),o.jsx("div",{className:"text-gray-600 space-y-2 text-base leading-relaxed",children:y})]}),g=({children:A})=>o.jsx("kbd",{className:"px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md",children:A});return o.jsxs("div",{className:"fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",onClick:v,children:[o.jsxs("div",{ref:r,className:"bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in-down",style:{animation:"fade-in-down 0.3s ease-out forwards"},children:[o.jsxs("header",{className:"flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-lg z-10",children:[o.jsxs("h2",{className:"text-2xl font-bold text-gray-800",children:[o.jsx("i",{className:"fas fa-book-open text-blue-500 mr-3"}),u("manual.title")]}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600 transition-colors",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-7 w-7",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsxs("main",{className:"p-6 overflow-y-auto",children:[o.jsx(f,{title:u("manual.intro"),children:o.jsx("p",{children:"라이브 HTML 편집기에 오신 것을 환영합니다! 이 강력한 도구는 코딩과 디자인의 경계를 허물어줍니다. 코드를 직접 편집하고, 실시간 미리보기에서 요소를 시각적으로 조작하며, 다양한 스타일을 적용하여 웹 페이지, 프레젠테이션, 문서 등을 손쉽게 제작할 수 있습니다. 또한, PDF나 PPTX 파일을 불러와 편집 가능한 웹 콘텐츠로 변환하는 혁신적인 기능도 제공합니다."})}),o.jsxs(f,{title:u("manual.layout"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"1. 헤더:"})," 화면 상단에는 파일 관리(새 파일, 불러오기, 내보내기), 보기 모드 변경, 미리보기 제어, 레이어 패널 열기 등 핵심 기능 버튼들이 위치합니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"2. 코드 편집기:"})," 좌측(분할 모드 시)에는 HTML, CSS, JavaScript 코드를 작성할 수 있는 탭 기반 편집기가 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"3. 실시간 미리보기:"})," 우측(분할 모드 시)에는 코드 변경 사항이 즉시 반영되는 미리보기 화면이 표시됩니다. 이 화면에서 직접 요소를 클릭하여 선택하고 편집할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"4. 컨트롤 패널:"})," '편집' 버튼을 클릭하면 나타나는 패널로, 선택된 요소의 스타일(글꼴, 색상, 레이아웃 등)을 상세하게 조정할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"5. 레이어 패널:"})," 문서의 전체 구조를 트리 형태로 확인하고, 복잡한 요소들을 쉽게 선택하고 관리할 수 있습니다."]})]}),o.jsxs(f,{title:u("manual.gettingStarted"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"새 파일 만들기:"})," 헤더의 '새 파일' 버튼을 클릭하세요. '빈 캔버스', '프레젠테이션' 등 다양한 템플릿을 선택하거나, '사용자 지정 크기'에 너비와 높이를 직접 입력하여 새 작업을 시작할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"파일 불러오기:"})," 헤더의 '불러오기' 섹션에서 원하는 파일 형식 버튼을 클릭하여 기존 파일을 가져올 수 있습니다.",o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"HTML:"})," 기존 웹 페이지를 그대로 불러와 편집을 계속할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"PDF:"})," 정적인 PDF를 분석하여 배경과 텍스트, 이미지가 분리된 편집 가능한 HTML로 변환합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"PPTX:"})," 파워포인트 파일을 분석하여 각 슬라이드를 HTML 요소로 변환하여 웹 콘텐츠로 재활용할 수 있습니다."]})]})]})]}),o.jsxs(f,{title:u("manual.coreFeatures"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"미리보기 화면 조작:"}),o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4 space-y-1",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"선택:"})," 편집할 요소를 클릭하여 선택합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"다중 선택:"})," ",o.jsx(g,{children:"Shift"})," 키를 누른 채 여러 요소를 클릭하거나, 컨트롤 패널의 '다중 선택' 모드를 활성화한 후 드래그하여 여러 요소를 한 번에 선택할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"텍스트 수정:"})," 텍스트 요소를 더블 클릭하면 내용을 직접 수정할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"이동 & 크기 조절:"})," `position: absolute` 스타일이 적용된 요소는 드래그하여 위치를 자유롭게 옮길 수 있습니다. 요소를 선택하면 나타나는 핸들을 드래그하여 크기를 조절할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"요소 복제 & 삭제:"})," 요소를 선택하면 좌측 상단에 나타나는 미니 툴바의 아이콘을 클릭하여 복제하거나 삭제할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"드래그 앤 드롭:"})," 일반적인 요소(absolute가 아닌)를 드래그하여 다른 컨테이너 박스로 옮기거나 순서를 변경할 수 있습니다."]})]})]}),o.jsxs("p",{children:[o.jsx("strong",{children:"코드 에디터 사용:"})," 좌측의 에디터에서 HTML, CSS, JavaScript 코드를 직접 수정할 수 있습니다. 변경사항은 즉시 우측 미리보기 화면에 반영됩니다."]})]}),o.jsxs(f,{title:u("manual.controlsGuide"),children:[o.jsx("p",{children:"컨트롤 패널은 선택된 요소에 따라 활성화되며, 다음과 같은 다양한 스타일을 시각적으로 제어할 수 있습니다."}),o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4 space-y-1",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"작업 내역:"})," 실행 취소(",o.jsx(g,{children:"Ctrl+Z"}),") 및 다시 실행(",o.jsx(g,{children:"Ctrl+Y"}),")."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"페이지 크기:"})," 전체 문서/슬라이드의 크기 조절 및 배경색 지정."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"삽입:"})," 텍스트, 버튼, 레이아웃 박스부터 표, 차트, 이미지, 비디오, 아이콘, 도형 등 다양한 요소를 페이지에 추가합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"인터랙션:"})," 요소에 마우스를 올렸을 때(Hover)의 글자색, 배경색 등 동적인 효과를 설정합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"정렬 & 레이아웃:"})," 선택된 요소의 정렬, 위치 기준(`position`), 쌓임 순서(`z-index`) 등을 제어합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"서식:"})," 글꼴, 크기, 색상, 굵기/기울임 등의 텍스트 스타일과 링크를 설정합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"간격 & 효과:"})," Margin, Padding 등 외부/내부 여백과 요소의 크기, 투명도를 조절합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"꾸미기:"})," 테두리, 모서리 둥글기, 그림자 효과, 미리 정의된 버튼 스타일을 적용합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"애니메이션:"})," 나타나기, 올라오기 등 간단한 CSS 애니메이션 효과와 속도를 조절합니다."]})]})]}),o.jsxs(f,{title:u("manual.advanced"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"레이어 패널:"})," 복잡하게 겹쳐있거나 찾기 힘든 요소를 트리 구조에서 쉽게 찾아 선택하거나 숨김/표시 처리할 수 있습니다. 패널 자체를 드래그하여 원하는 위치로 이동시킬 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"내보내기:"})," 작업물을 웹 표준 ",o.jsx("strong",{children:"HTML"})," 파일, 인쇄용 ",o.jsx("strong",{children:"PDF"}),", 발표용 ",o.jsx("strong",{children:"PPTX"}),", 그리고 ",o.jsx("strong",{children:"이미지(PNG)"})," 파일로 저장할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"새 탭에서 미리보기:"})," 실제 웹 환경과 유사한 새 탭에서 결과물을 확인합니다. 슬라이드 구조가 있을 경우 프레젠테이션 컨트롤러가 함께 제공되어 발표 모드로 활용할 수 있습니다."]})]}),o.jsx(f,{title:u("manual.shortcuts"),children:o.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[o.jsxs("li",{children:[o.jsx(g,{children:"Ctrl"})," / ",o.jsx(g,{children:"Cmd"})," + ",o.jsx(g,{children:"Z"})," : 실행 취소"]}),o.jsxs("li",{children:[o.jsx(g,{children:"Ctrl"})," / ",o.jsx(g,{children:"Cmd"})," + ",o.jsx(g,{children:"Shift"})," + ",o.jsx(g,{children:"Z"})," (또는 ",o.jsx(g,{children:"Ctrl"})," + ",o.jsx(g,{children:"Y"}),") : 다시 실행"]}),o.jsxs("li",{children:[o.jsx(g,{children:"Delete"})," / ",o.jsx(g,{children:"Backspace"})," : 선택된 요소 삭제"]}),o.jsxs("li",{children:[o.jsx(g,{children:"Escape"})," : 요소 선택 해제"]}),o.jsxs("li",{children:[o.jsx(g,{children:"Shift"})," + 클릭 : 다중 요소 선택/해제"]})]})})]})]}),o.jsx("style",{children:`
        @keyframes fade-in-down { 
          from { opacity: 0; transform: translateY(-20px) scale(0.98); } 
          to { opacity: 1; transform: translateY(0) scale(1); } 
        }
      `})]})},hg=({isOpen:c,onClose:p,extractedText:u,isLoading:r,t:v})=>{const[f,g]=N.useState(v("ocr.copy")),A=N.useRef(null);N.useEffect(()=>{c&&g(v("ocr.copy"))},[c,v]);const y=()=>{u&&navigator.clipboard.writeText(u).then(()=>{g(v("ocr.copied")),setTimeout(()=>g(v("ocr.copy")),2e3)}).catch(T=>{console.error("Failed to copy text: ",T),alert("Failed to copy text.")})},m=T=>{A.current&&!A.current.contains(T.target)&&p()};return c?o.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",onClick:m,children:o.jsxs("div",{ref:A,className:"bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col",children:[o.jsxs("header",{className:"flex items-center justify-between p-4 border-b border-gray-200",children:[o.jsx("h2",{className:"text-xl font-bold text-gray-800",children:v("ocr.title")}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("main",{className:"p-6 overflow-y-auto bg-gray-50 flex-grow min-h-[200px]",children:r?o.jsxs("div",{className:"flex flex-col items-center justify-center h-full text-center",children:[o.jsxs("svg",{className:"animate-spin h-8 w-8 text-blue-500 mb-4",xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",children:[o.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),o.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}),o.jsx("p",{className:"text-md font-medium text-gray-700",children:v("ocr.loading")})]}):o.jsx("pre",{className:"whitespace-pre-wrap font-sans text-sm text-gray-800 p-2 bg-white border border-gray-200 rounded-md",children:u})}),o.jsx("footer",{className:"p-4 border-t border-gray-200 bg-white rounded-b-lg flex justify-end",children:o.jsx("button",{onClick:y,disabled:r||!u||u===v("ocr.noTextFound"),className:"px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:f})})]})}):null},pg=c=>{const u=new DOMParser().parseFromString(c,"text/html"),r=f=>{var m;const g=f.tagName.toLowerCase();if(["script","style","head","meta","link","title"].includes(g))return null;const A=_m(f);if(!A)return null;const y=Array.from(f.children).map(T=>r(T)).filter(T=>T!==null);return{tagName:g,selector:A,children:y,contentSample:((m=f.textContent)==null?void 0:m.trim().substring(0,30))||"",isHidden:f.style.display==="none"}};return Array.from(u.body.children).map(f=>r(f)).filter(Boolean)},oh=({node:c,selectedElementIds:p,onSelect:u,onToggleVisibility:r,level:v,t:f})=>{const g=p.includes(c.selector);return o.jsxs("div",{children:[o.jsxs("div",{onClick:A=>{A.stopPropagation(),u(c.selector)},className:`flex items-center justify-between py-1.5 pr-2 rounded cursor-pointer transition-colors ${g?"bg-blue-100":"hover:bg-gray-100"}`,style:{paddingLeft:`${v*16+8}px`},children:[o.jsxs("div",{className:"flex items-center gap-2 overflow-hidden",children:[o.jsx("span",{className:"font-mono text-xs text-blue-600 flex-shrink-0",children:c.tagName}),c.contentSample&&o.jsx("span",{className:"text-xs text-gray-500 truncate",children:c.contentSample})]}),o.jsx("div",{className:"flex items-center gap-2 flex-shrink-0",children:o.jsx("button",{onClick:A=>{A.stopPropagation(),r(c.selector)},className:`p-1 rounded-full text-xs ${c.isHidden?"text-gray-400":"text-gray-700"} hover:bg-gray-200`,title:c.isHidden?f("layers.show"):f("layers.hide"),children:o.jsx("i",{className:`fas ${c.isHidden?"fa-eye-slash":"fa-eye"}`})})})]}),c.children.length>0&&o.jsx("div",{className:"border-l border-gray-200",children:c.children.map(A=>o.jsx(oh,{node:A,selectedElementIds:p,onSelect:u,onToggleVisibility:r,level:v+1,t:f},A.selector))})]})},mg=({isOpen:c,onClose:p,htmlCode:u,selectedElementIds:r,onSelectElement:v,onToggleVisibility:f,t:g})=>{const A=N.useRef(null),[y,m]=N.useState({x:window.innerWidth-420,y:150}),[T,b]=N.useState(!1),E=N.useRef({x:0,y:0}),C=N.useMemo(()=>pg(u),[u]),M=K=>{b(!0),E.current={x:K.clientX-y.x,y:K.clientY-y.y}},L=K=>{T&&m({x:K.clientX-E.current.x,y:K.clientY-E.current.y})},$=()=>{b(!1)};return N.useEffect(()=>(T&&(document.addEventListener("mousemove",L),document.addEventListener("mouseup",$)),()=>{document.removeEventListener("mousemove",L),document.removeEventListener("mouseup",$)}),[T]),c?o.jsxs("div",{ref:A,className:"fixed bg-white rounded-lg shadow-2xl w-[400px] h-[600px] flex flex-col z-40 border border-gray-200",style:{top:`${y.y}px`,left:`${y.x}px`},onMouseDown:K=>K.stopPropagation(),children:[o.jsxs("header",{onMouseDown:M,className:"flex items-center justify-between p-3 border-b border-gray-200 cursor-move bg-gray-50 rounded-t-lg",children:[o.jsxs("h3",{className:"text-base font-semibold text-gray-800",children:[o.jsx("i",{className:"fas fa-layer-group text-blue-500 mr-2"}),g("layers.title")]}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600 transition-colors",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("main",{className:"p-1 overflow-y-auto flex-grow",children:C.length>0?C.map(K=>o.jsx(oh,{node:K,selectedElementIds:r,onSelect:v,onToggleVisibility:f,level:0,t:g},K.selector)):o.jsx("div",{className:"flex items-center justify-center h-full text-sm text-gray-400",children:g("layers.empty")})})]}):null},Qr=`<!DOCTYPE html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>라이브 HTML 편집기 프레젠테이션</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&amp;display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<style>
    /* Global Styles */
    html, body {
        overflow: hidden !important; /* Prevent internal scrollbars; scrolling is handled by the parent frame */
    }
    body {
        margin: 0;
        background-color: #e5e7eb; /* Match the editor's preview pane background */
    }
    .slide-container {
        /* width is now controlled by individual slides */
        display: flex;
        flex-direction: column;
        align-items: center; /* Center the slides horizontally */
        gap: 32px; /* Add space BETWEEN slides */
        padding: 32px 0; /* Add space at the top and bottom of the whole set */
        margin: 0 auto;
    }

    /* --- SLIDE 1 STYLES --- */
    .slide-1 {
        font-family: 'Noto Sans KR', sans-serif;
        background-color: #FFFFFF;
        color: #333333;
        width: 1280px;
        height: 720px;
        position: relative;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        overflow: hidden;
    }
    .slide-1 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-1 .header { background-color: #FF6B35; color: white; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; height: 60px; }
    .slide-1 .header-title { font-size: 25px; font-weight: 700; }
    .slide-1 .header-subtitle { font-size: 16px; font-weight: 500; }
    .slide-1 .main-content { display: flex; flex: 1; height: calc(100% - 60px); position: relative; }
    .slide-1 .left-column { width: 50%; height: 100%; padding: 30px; position: absolute; left: 0; top: 0; }
    .slide-1 .right-column { width: 50%; height: 100%; background-color: #F8F8F8; padding: 30px; position: absolute; left: 50%; top: 0; }
    .slide-1 .title { font-size: 26px; font-weight: 600; color: #333; line-height: 1.2; position: absolute; top: 40px; left: 40px; width: 90%; }
    .slide-1 .title span { color: #FF6B35; }
    .slide-1 .subtitle { font-size: 18px; color: #555; line-height: 1.5; position: absolute; top: 130px; left: 40px; width: 90%; }
    .slide-1 .problem-list { position: absolute; top: 280px; left: 40px; width: 90%; }
    .slide-1 .problem-item { display: flex; margin-bottom: 20px; align-items: center; }
    .slide-1 .problem-icon { background-color: #FF6B35; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; flex-shrink: 0; }
    .slide-1 .problem-text { font-size: 16px; line-height: 1.5; }
    .slide-1 .problem-title { font-weight: 700; margin-bottom: 5px; color: #444; }
    .slide-1 .comparison-table { width: 90%; border-collapse: collapse; box-shadow: 0 4px 8px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; position: absolute; top: 60px; left: 40px; }
    .slide-1 .comparison-table th { background-color: #FF6B35; color: white; text-align: left; padding: 12px 15px; font-weight: 500; }
    .slide-1 .comparison-table td { padding: 10px 15px; border-bottom: 1px solid #e0e0e0; }
    .slide-1 .comparison-table tr:last-child td { border-bottom: none; }
    .slide-1 .comparison-table tr:nth-child(even) { background-color: #f2f2f2; }
    .slide-1 .highlight { color: #FF6B35; font-weight: 700; }
    .slide-1 .chart-container { height: 200px; position: absolute; top: 380px; left: 40px; width: 90%; }
    .slide-1 .divider { height: 4px; width: 80px; background-color: #FF6B35; position: absolute; top: 100px; left: 40px; }
    
    /* --- SLIDE 2 STYLES --- */
    .slide-2 { font-family: 'Noto Sans KR', sans-serif; background-color: #121212; color: #ffffff; width: 1280px; height: 720px; position: relative; display: flex; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,0.1); overflow: hidden; }
    .slide-2 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-2 .header { background-color: #000000; padding: 20px 40px; color: white; display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #00d4ff; }
    .slide-2 .header-title { font-size: 24px; font-weight: 700; color: #00d4ff; }
    .slide-2 .header-subtitle { font-size: 16px; font-weight: 400; color: #888888; }
    .slide-2 .content { display: flex; flex: 1; padding: 30px; background-color: #121212; position: relative; }
    .slide-2 .left-column { flex: 1; padding-right: 30px; position: absolute; left: 30px; top: 30px; width: 50%; height: 90%; }
    .slide-2 .right-column { flex: 1; display: flex; flex-direction: column; justify-content: space-between; position: absolute; left: 50%; top: 30px; width: 50%; padding-left: 30px; height: 90%; }
    .slide-2 .title { font-size: 26px; font-weight: 700; color: #00d4ff; line-height: 1.2; position: absolute; top: 20px; left: 0px; }
    .slide-2 .feature-section { margin-bottom: 25px; position: absolute; width: 90%; }
    .slide-2 .feature-section.fs1 { top: 100px; left: 0px; }
    .slide-2 .feature-section.fs2 { top: 320px; left: 0px; }
    .slide-2 .feature-title { font-size: 22px; font-weight: 700; color: #00ff88; margin-bottom: 15px; }
    .slide-2 .feature-item { display: flex; align-items: flex-start; margin-bottom: 15px; }
    .slide-2 .feature-icon { color: #00d4ff; margin-right: 15px; font-size: 20px; padding-top: 3px; }
    .slide-2 .feature-text { flex: 1; font-size: 16px; line-height: 1.5; }
    .slide-2 .feature-text strong { color: #00ff88; }
    .slide-2 .comparison-table { width: 90%; border-collapse: collapse; border: 1px solid #333333; position: absolute; top: 100px; left: 0; }
    .slide-2 .comparison-table th { background-color: #000000; color: #00d4ff; padding: 12px; text-align: left; font-size: 16px; font-weight: 500; border: 1px solid #333333; }
    .slide-2 .comparison-table td { padding: 10px 12px; border: 1px solid #333333; font-size: 15px; background-color: #1a1a1a; }
    .slide-2 .comparison-table tr:nth-child(even) td { background-color: #222222; }
    .slide-2 .chart-container { width: 90%; height: 250px; border-radius: 8px; padding: 15px; position: absolute; bottom: 0px; left: 0; }
    .slide-2 .section-title { font-size: 20px; font-weight: 700; color: #00d4ff; margin-bottom: 15px; text-align: center; }
    .slide-2 .highlight { color: #00ff88; }

    /* --- SLIDE 3 STYLES --- */
    .slide-3 { font-family: 'Noto Sans KR', sans-serif; background-color: #ffffff; color: #333333; width: 1280px; height: 720px; position: relative; display: flex; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,0.1); overflow: hidden; }
    .slide-3 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-3 .header { background-color: #9B59B6; padding: 20px 40px; color: white; display: flex; justify-content: space-between; align-items: center; }
    .slide-3 .header-title { font-size: 24px; font-weight: 700; }
    .slide-3 .header-subtitle { font-size: 16px; font-weight: 400; }
    .slide-3 .content { display: flex; flex: 1; padding: 30px; position: relative; }
    .slide-3 .left-column { flex: 1; padding-right: 30px; position: absolute; left: 30px; top: 30px; width: 50%; height: 90%; }
    .slide-3 .right-column { flex: 1; display: flex; flex-direction: column; justify-content: space-between; position: absolute; left: 50%; top: 30px; width: 50%; padding-left: 30px; height: 90%; }
    .slide-3 .title { font-size: 26px; font-weight: 700; color: #4A90E2; line-height: 1.2; position: absolute; top: 20px; left: 0px; }
    .slide-3 .subtitle { font-size: 20px; font-weight: 600; color: #E91E63; position: absolute; top: 130px; left: 0px; }
    .slide-3 .value-items { margin-top: 20px; position: absolute; top: 200px; left: 0px; width: 90%; }
    .slide-3 .value-item { display: flex; align-items: flex-start; margin-bottom: 20px; }
    .slide-3 .value-icon { margin-right: 15px; font-size: 28px; }
    .slide-3 .value-content { flex: 1; }
    .slide-3 .value-title { font-size: 18px; font-weight: 700; margin-bottom: 5px; line-height: 1.4; }
    .slide-3 .value-description { font-size: 15px; line-height: 1.5; }
    .slide-3 .comparison-table { width: 90%; border-collapse: collapse; border: 1px solid #e0e0e0; position: absolute; top: 60px; left: 0px; }
    .slide-3 .comparison-table th { padding: 12px; text-align: left; font-size: 15px; font-weight: 500; border: 1px solid #e0e0e0; }
    .slide-3 .comparison-table td { padding: 10px 12px; border: 1px solid #e0e0e0; font-size: 14px; }
    .slide-3 .chart-container { width: 90%; height: 260px; position: absolute; bottom: 0px; left: 0px; }
    .slide-3 .section-title { font-size: 18px; font-weight: 700; margin-bottom: 12px; text-align: center; }
    .slide-3 .icon-blue { color: #4A90E2; }
    .slide-3 .icon-purple { color: #9B59B6; }
    .slide-3 .icon-pink { color: #E91E63; }
    .slide-3 .th-blue { background-color: #4A90E2; color: white; }
    .slide-3 .th-purple { background-color: #9B59B6; color: white; }
    .slide-3 .th-green { background-color: #4CAF50; color: white; }
    .slide-3 .tr-blue { background-color: #EBF5FF; }
    .slide-3 .tr-purple { background-color: #F6EFFE; }
    .slide-3 .tr-green { background-color: #EEFBEE; }
</style>
</head>
<body>
<div class="slide-container">
    <!-- SLIDE 1: 무엇을, 왜 만들었는가? -->
    <div class="slide-1">
        <div class="header">
            <div class="header-title">라이브 HTML 편집기</div>
            <div class="header-subtitle">코딩과 디자인의 경계를 허물다</div>
        </div>
        <div class="main-content">
            <div class="left-column">
                <h1 class="title">무엇을 왜 만들었는가?</h1>
                <div class="divider"></div>
                <p class="subtitle">코드 편집기의 강력함과 디자인 툴의 직관성을 하나로 합쳐, 아이디어가 결과물이 되는 시간을 획기적으로 단축시키는 솔루션입니다.</p>
                <div class="problem-list">
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-code-branch"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">분리된 작업 환경</div>
                            <div>개발자는 코드를, 디자이너는 시안을, 기획자는 문서를 보며 발생하는 비효율과 반복적인 수정 작업.</div>
                        </div>
                    </div>
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-user-slash"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">높은 진입 장벽</div>
                            <div>코딩 지식이 없으면 간단한 웹 콘텐츠 수정조차 어려웠던 문제.</div>
                        </div>
                    </div>
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-file-export"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">변환 문제</div>
                            <div>HTML TO PPTX 정확도 높은 변환이 가능해 몇번의 수정으로 프리젠테이션 가능.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <table class="comparison-table">
                    <thead><tr><th>비교항목</th><th>기존 워크플로우</th><th>라이브 HTML 편집기</th></tr></thead>
                    <tbody>
                        <tr><td>제작 시간</td><td>평균 3시간</td><td><span class="highlight">평균 1시간</span></td></tr>
                        <tr><td>팀 협업</td><td>개별 툴 사용</td><td><span class="highlight">단일 플랫폼</span></td></tr>
                        <tr><td>수정 용이성</td><td>개발자 필요</td><td><span class="highlight">누구나 가능</span></td></tr>
                        <tr><td>내보내기</td><td>단일 포맷</td><td><span class="highlight">다중 포맷</span></td></tr>
                        <tr><td>학습 곡선</td><td>가파름</td><td><span class="highlight">완만함</span></td></tr>
                    </tbody>
                </table>
                <div class="chart-container"><canvas id="efficiencyChart"></canvas></div>
            </div>
        </div>
    </div>

    <!-- SLIDE 2: 어떻게 가능한가? -->
    <div class="slide-2">
        <div class="header">
            <div class="header-title">어떻게 가능한가? - 핵심 기능</div>
            <div class="header-subtitle">라이브 HTML 편집기 피치 덱</div>
        </div>
        <div class="content">
            <div class="left-column">
                <h1 class="title">직관적인 편집, 혁신적인 재활용</h1>
                <div class="feature-section fs1">
                    <h2 class="feature-title">1. 실시간 시각적 편집 (WYSIWYG, 그 이상)</h2>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-hand-pointer"></i></div>
                        <div class="feature-text"><strong>다이렉트 핸들링:</strong> <br>미리보기 화면에서 마치 파워포인트처럼 요소를 클릭하여 선택하고, 드래그하여 옮기고, 더블클릭하여 텍스트를 바로 수정합니다.</div>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-sliders-h"></i></div>
                        <div class="feature-text"><strong>상세 컨트롤 패널:</strong> <br>코드를 전혀 몰라도, 선택한 요소의 글꼴, 색상, 여백, 그림자 등 모든 디자인 속성을 전문가처럼 제어할 수 있습니다.</div>
                    </div>
                </div>
                <div class="feature-section fs2">
                    <h2 class="feature-title">2. 콘텐츠의 무한한 확장성 (One Source, Multi-Use)</h2>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-file-pdf"></i></div>
                        <div class="feature-text"><strong>PDF의 재탄생:</strong> <br>정적인 PDF 문서를 불러오면, AI가 배경과 텍스트를 자동으로 분리하여 편집 가능한 동적 HTML 콘텐츠로 완벽하게 변환합니다.</div>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-file-powerpoint"></i></div>
                        <div class="feature-text"><strong>지능형 내보내기:</strong> <br>작업물을 단순 이미지가 아닌, 텍스트와 차트가 살아있는 네이티브 파워포인트(PPTX) 파일로 내보내 즉시 발표 자료로 활용할 수 있습니다. (PDF, 이미지, HTML은 기본)</div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <div>
                    <h3 class="section-title">기능 비교: 일반 편집기 vs <span class="highlight">라이브 HTML 편집기</span></h3>
                    <table class="comparison-table" style="position: absolute; top: 58px; left: 25px;">
                        <thead><tr><th>기능</th><th>일반 HTML 편집기</th><th>라이브 HTML 편집기</th></tr></thead>
                        <tbody>
                            <tr><td><strong>시각적 편집</strong></td><td>제한적</td><td>완전 통합</td></tr>
                            <tr><td><strong>코드 자동 생성</strong></td><td>부분적</td><td>지능형 생성</td></tr>
                            <tr><td><strong>PDF 변환</strong></td><td>불가능</td><td>AI 기반 변환</td></tr>
                            <tr><td><strong>PPTX 내보내기</strong></td><td>불가능</td><td>네이티브 지원</td></tr>
                            <tr><td><strong>비개발자 접근성</strong></td><td>낮음</td><td>매우 높음</td></tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h3 class="section-title">사용자 만족도 향상</h3>
                    <div class="chart-container" style="position: absolute; top: 333px; left: 20px;"><canvas id="satisfactionChart"></canvas></div>
                </div>
            </div>
        </div>
    </div>

    <!-- SLIDE 3: 기대효과 및 비전 -->
    <div class="slide-3">
        <div class="header">
            <div class="header-title">우리에게 어떤 의미가 있는가? - 기대효과 및 비전</div>
            <div class="header-subtitle">라이브 HTML 편집기 피치 덱</div>
        </div>
        <div class="content">
            <div class="left-column">
                <h1 class="title">콘텐츠 제작의<br>패러다임을 바꾸다</h1>
                <h2 class="subtitle">고객 가치</h2>
                <div class="value-items">
                    <div class="value-item">
                        <div class="value-icon icon-blue"><i class="fas fa-chart-line"></i></div>
                        <div class="value-content">
                            <div class="value-title">생산성 50% 향상</div>
                            <div class="value-description">웹 페이지, 보고서, 프레젠테이션 제작 워크플로우를 하나로 통합하여 작업 시간을 획기적으로 단축합니다.</div>
                        </div>
                    </div>
                    <div class="value-item">
                        <div class="value-icon icon-purple"><i class="fas fa-users"></i></div>
                        <div class="value-content">
                            <div class="value-title">역할의 확장</div>
                            <div class="value-description">비개발 직군(기획자, 디자이너, 마케터)도 직접 고품질의 디지털 콘텐츠를 제작하고 수정할 수 있습니다.</div>
                        </div>
                    </div>
                    <div class="value-item">
                        <div class="value-icon icon-pink"><i class="fas fa-coins"></i></div>
                        <div class="value-content">
                            <div class="value-title">비용 절감</div>
                            <div class="value-description">외주 개발이나 디자이너의 추가 작업 없이, 내부에서 신속하게 콘텐츠를 제작하고 배포할 수 있습니다.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <div>
                    <h3 class="section-title" style="color: #4A90E2;">ROI 비교 분석</h3>
                    <table class="comparison-table" style="position: absolute; top: 43px; left: 35px; width: 556px; height: 231px;">
                        <thead><tr><th class="th-blue">항목</th><th class="th-purple">기존 방식</th><th class="th-green">라이브 HTML 편집기</th></tr></thead>
                        <tbody>
                            <tr class="tr-blue"><td><strong>초기 투자 비용</strong></td><td>중간</td><td>낮음</td></tr>
                            <tr class="tr-purple"><td><strong>유지보수 비용</strong></td><td>높음</td><td>매우 낮음</td></tr>
                            <tr class="tr-green"><td><strong>작업자 교육 비용</strong></td><td>높음</td><td>낮음</td></tr>
                            <tr class="tr-blue"><td><strong>콘텐츠 생산량</strong></td><td>월 10건</td><td>월 25건</td></tr>
                            <tr class="tr-purple"><td><strong>투자 회수 기간</strong></td><td>12개월</td><td>4개월</td></tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h3 class="section-title" style="color: #9B59B6;">시장 성장 예측</h3>
                    <div class="chart-container" style="position: absolute; top: 307px; left: 35px; width: 554px; height: 223px;"><canvas id="marketGrowthChart"></canvas></div>
                </div>
            </div>
        </div>
    </div>
</div>
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Chart for Slide 1
    if (document.getElementById('efficiencyChart')) {
        const ctx1 = document.getElementById('efficiencyChart').getContext('2d');
        new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: ['편집 속도', '배포 시간', '작업 효율성', '협업 용이성', '유지보수성'],
                datasets: [{
                    label: '기존 방식', data: [35, 40, 30, 25, 20], backgroundColor: '#AAAAAA',
                }, {
                    label: '라이브 HTML 편집기', data: [85, 90, 75, 80, 85], backgroundColor: '#FF6B35',
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { y: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + '%' } }, x: { grid: { display: false } } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Chart for Slide 2
    if (document.getElementById('satisfactionChart')) {
        const ctx2 = document.getElementById('satisfactionChart').getContext('2d');
        new Chart(ctx2, {
            type: 'radar',
            data: {
                labels: ['사용 편의성', '작업 속도', '결과물 품질', '기능 다양성', '확장성'],
                datasets: [{
                    label: '일반 HTML 편집기', data: [40, 35, 60, 50, 30], backgroundColor: 'rgba(136, 136, 136, 0.2)',
                    borderColor: '#888888', borderWidth: 2, pointBackgroundColor: '#888888'
                }, {
                    label: '라이브 HTML 편집기', data: [85, 90, 85, 80, 95], backgroundColor: 'rgba(0, 212, 255, 0.2)',
                    borderColor: '#00d4ff', borderWidth: 2, pointBackgroundColor: '#00ff88'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.2)' },
                        grid: { color: 'rgba(255, 255, 255, 0.2)' },
                        pointLabels: { color: '#ffffff', font: { family: "'Noto Sans KR', sans-serif", size: 12 } },
                        ticks: { backdropColor: 'transparent', color: '#888888' }
                    }
                },
                plugins: { legend: { position: 'bottom', labels: { color: '#ffffff', font: { family: "'Noto Sans KR', sans-serif" } } } }
            }
        });
    }

    // Chart for Slide 3
    if (document.getElementById('marketGrowthChart')) {
        const ctx3 = document.getElementById('marketGrowthChart').getContext('2d');
        new Chart(ctx3, {
            type: 'line',
            data: {
                labels: ['2025', '2026', '2027', '2028', '2029', '2030'],
                datasets: [
                    { label: '전통적 도구 시장', data: [100, 105, 110, 112, 115, 117], backgroundColor: 'rgba(153, 102, 255, 0.2)', borderColor: '#9B59B6', borderWidth: 3, tension: 0.3 },
                    { label: '통합 편집기 시장', data: [40, 80, 130, 190, 260, 350], backgroundColor: 'rgba(75, 192, 192, 0.2)', borderColor: '#4CAF50', borderWidth: 3, tension: 0.3 },
                    { label: '라이브 HTML 편집기 점유율', data: [5, 15, 30, 50, 75, 110], backgroundColor: 'rgba(255, 159, 64, 0.2)', borderColor: '#FF9800', borderWidth: 3, tension: 0.3 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { font: { family: "'Noto Sans KR', sans-serif", size: 12 } } } },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: '시장 규모 (단위: 억원)', font: { family: "'Noto Sans KR', sans-serif" } }, ticks: { font: { family: "'Noto Sans KR', sans-serif" } } },
                    x: { ticks: { font: { family: "'Noto Sans KR', sans-serif" } } }
                }
            }
        });
    }
});
<\/script>



</body></html>
`,Kr=`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Live HTML Editor Presentation</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&amp;display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<style>
    /* Global Styles */
    html, body {
        overflow: hidden !important; /* Prevent internal scrollbars; scrolling is handled by the parent frame */
    }
    body {
        margin: 0;
        background-color: #e5e7eb; /* Match the editor's preview pane background */
    }
    .slide-container {
        /* width is now controlled by individual slides */
        display: flex;
        flex-direction: column;
        align-items: center; /* Center the slides horizontally */
        gap: 32px; /* Add space BETWEEN slides */
        padding: 32px 0; /* Add space at the top and bottom of the whole set */
        margin: 0 auto;
    }

    /* --- SLIDE 1 STYLES --- */
    .slide-1 {
        font-family: 'Noto Sans KR', sans-serif;
        background-color: #FFFFFF;
        color: #333333;
        width: 1280px;
        height: 720px;
        position: relative;
        display: flex;
        flex-direction: column;
        box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        overflow: hidden;
    }
    .slide-1 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-1 .header { background-color: #FF6B35; color: white; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; height: 60px; }
    .slide-1 .header-title { font-size: 25px; font-weight: 700; }
    .slide-1 .header-subtitle { font-size: 16px; font-weight: 500; }
    .slide-1 .main-content { display: flex; flex: 1; height: calc(100% - 60px); position: relative; }
    .slide-1 .left-column { width: 50%; height: 100%; padding: 30px; position: absolute; left: 0; top: 0; }
    .slide-1 .right-column { width: 50%; height: 100%; background-color: #F8F8F8; padding: 30px; position: absolute; left: 50%; top: 0; }
    .slide-1 .title { font-size: 26px; font-weight: 600; color: #333; line-height: 1.2; position: absolute; top: 40px; left: 40px; width: 90%; }
    .slide-1 .title span { color: #FF6B35; }
    .slide-1 .subtitle { font-size: 18px; color: #555; line-height: 1.5; position: absolute; top: 130px; left: 40px; width: 90%; }
    .slide-1 .problem-list { position: absolute; top: 280px; left: 40px; width: 90%; }
    .slide-1 .problem-item { display: flex; margin-bottom: 20px; align-items: center; }
    .slide-1 .problem-icon { background-color: #FF6B35; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 15px; flex-shrink: 0; }
    .slide-1 .problem-text { font-size: 16px; line-height: 1.5; }
    .slide-1 .problem-title { font-weight: 700; margin-bottom: 5px; color: #444; }
    .slide-1 .comparison-table { width: 90%; border-collapse: collapse; box-shadow: 0 4px 8px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; position: absolute; top: 60px; left: 40px; }
    .slide-1 .comparison-table th { background-color: #FF6B35; color: white; text-align: left; padding: 12px 15px; font-weight: 500; }
    .slide-1 .comparison-table td { padding: 10px 15px; border-bottom: 1px solid #e0e0e0; }
    .slide-1 .comparison-table tr:last-child td { border-bottom: none; }
    .slide-1 .comparison-table tr:nth-child(even) { background-color: #f2f2f2; }
    .slide-1 .highlight { color: #FF6B35; font-weight: 700; }
    .slide-1 .chart-container { height: 200px; position: absolute; top: 380px; left: 40px; width: 90%; }
    .slide-1 .divider { height: 4px; width: 80px; background-color: #FF6B35; position: absolute; top: 100px; left: 40px; }
    
    /* --- SLIDE 2 STYLES --- */
    .slide-2 { font-family: 'Noto Sans KR', sans-serif; background-color: #121212; color: #ffffff; width: 1280px; height: 720px; position: relative; display: flex; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,0.1); overflow: hidden; }
    .slide-2 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-2 .header { background-color: #000000; padding: 20px 40px; color: white; display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #00d4ff; }
    .slide-2 .header-title { font-size: 24px; font-weight: 700; color: #00d4ff; }
    .slide-2 .header-subtitle { font-size: 16px; font-weight: 400; color: #888888; }
    .slide-2 .content { display: flex; flex: 1; padding: 30px; background-color: #121212; position: relative; }
    .slide-2 .left-column { flex: 1; padding-right: 30px; position: absolute; left: 30px; top: 30px; width: 50%; height: 90%; }
    .slide-2 .right-column { flex: 1; display: flex; flex-direction: column; justify-content: space-between; position: absolute; left: 50%; top: 30px; width: 50%; padding-left: 30px; height: 90%; }
    .slide-2 .title { font-size: 26px; font-weight: 700; color: #00d4ff; line-height: 1.2; position: absolute; top: 20px; left: 0px; }
    .slide-2 .feature-section { margin-bottom: 25px; position: absolute; width: 90%; }
    .slide-2 .feature-section.fs1 { top: 100px; left: 0px; }
    .slide-2 .feature-section.fs2 { top: 320px; left: 0px; }
    .slide-2 .feature-title { font-size: 22px; font-weight: 700; color: #00ff88; margin-bottom: 15px; }
    .slide-2 .feature-item { display: flex; align-items: flex-start; margin-bottom: 15px; }
    .slide-2 .feature-icon { color: #00d4ff; margin-right: 15px; font-size: 20px; padding-top: 3px; }
    .slide-2 .feature-text { flex: 1; font-size: 16px; line-height: 1.5; }
    .slide-2 .feature-text strong { color: #00ff88; }
    .slide-2 .comparison-table { width: 90%; border-collapse: collapse; border: 1px solid #333333; position: absolute; top: 100px; left: 0; }
    .slide-2 .comparison-table th { background-color: #000000; color: #00d4ff; padding: 12px; text-align: left; font-size: 16px; font-weight: 500; border: 1px solid #333333; }
    .slide-2 .comparison-table td { padding: 10px 12px; border: 1px solid #333333; font-size: 15px; background-color: #1a1a1a; }
    .slide-2 .comparison-table tr:nth-child(even) td { background-color: #222222; }
    .slide-2 .chart-container { width: 90%; height: 250px; border-radius: 8px; padding: 15px; position: absolute; bottom: 0px; left: 0; }
    .slide-2 .section-title { font-size: 20px; font-weight: 700; color: #00d4ff; margin-bottom: 15px; text-align: center; }
    .slide-2 .highlight { color: #00ff88; }

    /* --- SLIDE 3 STYLES --- */
    .slide-3 { font-family: 'Noto Sans KR', sans-serif; background-color: #ffffff; color: #333333; width: 1280px; height: 720px; position: relative; display: flex; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,0.1); overflow: hidden; }
    .slide-3 * { margin: 0; padding: 0; box-sizing: border-box; }
    .slide-3 .header { background-color: #9B59B6; padding: 20px 40px; color: white; display: flex; justify-content: space-between; align-items: center; }
    .slide-3 .header-title { font-size: 24px; font-weight: 700; }
    .slide-3 .header-subtitle { font-size: 16px; font-weight: 400; }
    .slide-3 .content { display: flex; flex: 1; padding: 30px; position: relative; }
    .slide-3 .left-column { flex: 1; padding-right: 30px; position: absolute; left: 30px; top: 30px; width: 50%; height: 90%; }
    .slide-3 .right-column { flex: 1; display: flex; flex-direction: column; justify-content: space-between; position: absolute; left: 50%; top: 30px; width: 50%; padding-left: 30px; height: 90%; }
    .slide-3 .title { font-size: 26px; font-weight: 700; color: #4A90E2; line-height: 1.2; position: absolute; top: 20px; left: 0px; }
    .slide-3 .subtitle { font-size: 20px; font-weight: 600; color: #E91E63; position: absolute; top: 130px; left: 0px; }
    .slide-3 .value-items { margin-top: 20px; position: absolute; top: 200px; left: 0px; width: 90%; }
    .slide-3 .value-item { display: flex; align-items: flex-start; margin-bottom: 20px; }
    .slide-3 .value-icon { margin-right: 15px; font-size: 28px; }
    .slide-3 .value-content { flex: 1; }
    .slide-3 .value-title { font-size: 18px; font-weight: 700; margin-bottom: 5px; line-height: 1.4; }
    .slide-3 .value-description { font-size: 15px; line-height: 1.5; }
    .slide-3 .comparison-table { width: 90%; border-collapse: collapse; border: 1px solid #e0e0e0; position: absolute; top: 60px; left: 0px; }
    .slide-3 .comparison-table th { padding: 12px; text-align: left; font-size: 15px; font-weight: 500; border: 1px solid #e0e0e0; }
    .slide-3 .comparison-table td { padding: 10px 12px; border: 1px solid #e0e0e0; font-size: 14px; }
    .slide-3 .chart-container { width: 90%; height: 260px; position: absolute; bottom: 0px; left: 0px; }
    .slide-3 .section-title { font-size: 18px; font-weight: 700; margin-bottom: 12px; text-align: center; }
    .slide-3 .icon-blue { color: #4A90E2; }
    .slide-3 .icon-purple { color: #9B59B6; }
    .slide-3 .icon-pink { color: #E91E63; }
    .slide-3 .th-blue { background-color: #4A90E2; color: white; }
    .slide-3 .th-purple { background-color: #9B59B6; color: white; }
    .slide-3 .th-green { background-color: #4CAF50; color: white; }
    .slide-3 .tr-blue { background-color: #EBF5FF; }
    .slide-3 .tr-purple { background-color: #F6EFFE; }
    .slide-3 .tr-green { background-color: #EEFBEE; }
</style>
</head>
<body>
<div class="slide-container">
    <!-- SLIDE 1: What and Why -->
    <div class="slide-1">
        <div class="header">
            <div class="header-title">Live HTML Editor</div>
            <div class="header-subtitle">Breaking the Boundary Between Code and Design</div>
        </div>
        <div class="main-content">
            <div class="left-column">
                <h1 class="title">What & Why?</h1>
                <div class="divider"></div>
                <p class="subtitle">A solution that dramatically reduces the time from idea to result by combining the power of a code editor with the intuitiveness of a design tool.</p>
                <div class="problem-list">
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-code-branch"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">Separated Work Environments</div>
                            <div>Inefficiencies and repetitive revisions arising from developers viewing code, designers viewing mockups, and planners viewing documents.</div>
                        </div>
                    </div>
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-user-slash"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">High Entry Barrier</div>
                            <div>The difficulty of making even simple web content modifications without coding knowledge.</div>
                        </div>
                    </div>
                    <div class="problem-item">
                        <div class="problem-icon"><i class="fas fa-file-export"></i></div>
                        <div class="problem-text">
                            <div class="problem-title">Conversion Issues</div>
                            <div>High-accuracy conversion from HTML to PPTX allows for presentations with just a few edits.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <table class="comparison-table">
                    <thead><tr><th>Comparison</th><th>Traditional Workflow</th><th>Live HTML Editor</th></tr></thead>
                    <tbody>
                        <tr><td>Production Time</td><td>Avg. 3 hours</td><td><span class="highlight">Avg. 1 hour</span></td></tr>
                        <tr><td>Team Collaboration</td><td>Separate Tools</td><td><span class="highlight">Single Platform</span></td></tr>
                        <tr><td>Ease of Modification</td><td>Developer Needed</td><td><span class="highlight">Anyone Can Do It</span></td></tr>
                        <tr><td>Export</td><td>Single Format</td><td><span class="highlight">Multiple Formats</span></td></tr>
                        <tr><td>Learning Curve</td><td>Steep</td><td><span class="highlight">Gentle</span></td></tr>
                    </tbody>
                </table>
                <div class="chart-container"><canvas id="efficiencyChart"></canvas></div>
            </div>
        </div>
    </div>

    <!-- SLIDE 2: How is it possible? -->
    <div class="slide-2">
        <div class="header">
            <div class="header-title">How It's Possible - Core Features</div>
            <div class="header-subtitle">Live HTML Editor Pitch Deck</div>
        </div>
        <div class="content">
            <div class="left-column">
                <h1 class="title">Intuitive Editing, Innovative Reusability</h1>
                <div class="feature-section fs1">
                    <h2 class="feature-title">1. Real-time Visual Editing (Beyond WYSIWYG)</h2>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-hand-pointer"></i></div>
                        <div class="feature-text"><strong>Direct Manipulation:</strong> <br>Select elements by clicking, move them by dragging, and edit text directly by double-clicking on the preview screen, just like in PowerPoint.</div>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-sliders-h"></i></div>
                        <div class="feature-text"><strong>Detailed Control Panel:</strong> <br>Control all design properties of a selected element like font, color, margins, and shadows like a pro, without any coding knowledge.</div>
                    </div>
                </div>
                <div class="feature-section fs2">
                    <h2 class="feature-title">2. Infinite Content Scalability (One Source, Multi-Use)</h2>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-file-pdf"></i></div>
                        <div class="feature-text"><strong>Rebirth of PDFs:</strong> <br>When you import a static PDF document, AI automatically separates the background and text, perfectly converting it into editable, dynamic HTML content.</div>
                    </div>
                    <div class="feature-item">
                        <div class="feature-icon"><i class="fas fa-file-powerpoint"></i></div>
                        <div class="feature-text"><strong>Intelligent Exporting:</strong> <br>Export your work not just as an image, but as a native PowerPoint (PPTX) file with live text and charts, ready for immediate presentation. (PDF, image, HTML are standard).</div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <div>
                    <h3 class="section-title">Feature Comparison: Standard vs <span class="highlight">Live Editor</span></h3>
                    <table class="comparison-table" style="position: absolute; top: 58px; left: 25px;">
                        <thead><tr><th>Feature</th><th>Standard HTML Editor</th><th>Live HTML Editor</th></tr></thead>
                        <tbody>
                            <tr><td><strong>Visual Editing</strong></td><td>Limited</td><td>Fully Integrated</td></tr>
                            <tr><td><strong>Code Generation</strong></td><td>Partial</td><td>Intelligent</td></tr>
                            <tr><td><strong>PDF Conversion</strong></td><td>Impossible</td><td>AI-Based</td></tr>
                            <tr><td><strong>PPTX Export</strong></td><td>Impossible</td><td>Native Support</td></tr>
                            <tr><td><strong>Non-developer Access</strong></td><td>Low</td><td>Very High</td></tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h3 class="section-title">User Satisfaction Improvement</h3>
                    <div class="chart-container" style="position: absolute; top: 333px; left: 20px;"><canvas id="satisfactionChart"></canvas></div>
                </div>
            </div>
        </div>
    </div>

    <!-- SLIDE 3: Expected Effects & Vision -->
    <div class="slide-3">
        <div class="header">
            <div class="header-title">What It Means for Us - Expected Effects & Vision</div>
            <div class="header-subtitle">Live HTML Editor Pitch Deck</div>
        </div>
        <div class="content">
            <div class="left-column">
                <h1 class="title">Changing the Paradigm<br>of Content Creation</h1>
                <h2 class="subtitle">Customer Value</h2>
                <div class="value-items">
                    <div class="value-item">
                        <div class="value-icon icon-blue"><i class="fas fa-chart-line"></i></div>
                        <div class="value-content">
                            <div class="value-title">50% Productivity Increase</div>
                            <div class="value-description">Drastically reduces production time by integrating web page, report, and presentation creation workflows into one.</div>
                        </div>
                    </div>
                    <div class="value-item">
                        <div class="value-icon icon-purple"><i class="fas fa-users"></i></div>
                        <div class="value-content">
                            <div class="value-title">Role Expansion</div>
                            <div class="value-description">Non-developers (planners, designers, marketers) can directly create and modify high-quality digital content.</div>
                        </div>
                    </div>
                    <div class="value-item">
                        <div class="value-icon icon-pink"><i class="fas fa-coins"></i></div>
                        <div class="value-content">
                            <div class="value-title">Cost Reduction</div>
                            <div class="value-description">Rapidly produce and deploy content in-house without the need for outsourcing development or additional designer work.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right-column">
                <div>
                    <h3 class="section-title" style="color: #4A90E2;">ROI Comparative Analysis</h3>
                    <table class="comparison-table" style="position: absolute; top: 43px; left: 35px; width: 556px; height: 231px;">
                        <thead><tr><th class="th-blue">Item</th><th class="th-purple">Traditional</th><th class="th-green">Live HTML Editor</th></tr></thead>
                        <tbody>
                            <tr class="tr-blue"><td><strong>Initial Investment</strong></td><td>Medium</td><td>Low</td></tr>
                            <tr class="tr-purple"><td><strong>Maintenance Cost</strong></td><td>High</td><td>Very Low</td></tr>
                            <tr class="tr-green"><td><strong>Training Cost</strong></td><td>High</td><td>Low</td></tr>
                            <tr class="tr-blue"><td><strong>Content Output</strong></td><td>10/month</td><td>25/month</td></tr>
                            <tr class="tr-purple"><td><strong>Payback Period</strong></td><td>12 months</td><td>4 months</td></tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <h3 class="section-title" style="color: #9B59B6;">Market Growth Forecast</h3>
                    <div class="chart-container" style="position: absolute; top: 307px; left: 35px; width: 554px; height: 223px;"><canvas id="marketGrowthChart"></canvas></div>
                </div>
            </div>
        </div>
    </div>
</div>
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Chart for Slide 1
    if (document.getElementById('efficiencyChart')) {
        const ctx1 = document.getElementById('efficiencyChart').getContext('2d');
        new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: ['Editing Speed', 'Deployment Time', 'Efficiency', 'Collaboration', 'Maintenance'],
                datasets: [{
                    label: 'Traditional', data: [35, 40, 30, 25, 20], backgroundColor: '#AAAAAA',
                }, {
                    label: 'Live HTML Editor', data: [85, 90, 75, 80, 85], backgroundColor: '#FF6B35',
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { y: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + '%' } }, x: { grid: { display: false } } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Chart for Slide 2
    if (document.getElementById('satisfactionChart')) {
        const ctx2 = document.getElementById('satisfactionChart').getContext('2d');
        new Chart(ctx2, {
            type: 'radar',
            data: {
                labels: ['Usability', 'Speed', 'Quality', 'Features', 'Scalability'],
                datasets: [{
                    label: 'Standard HTML Editor', data: [40, 35, 60, 50, 30], backgroundColor: 'rgba(136, 136, 136, 0.2)',
                    borderColor: '#888888', borderWidth: 2, pointBackgroundColor: '#888888'
                }, {
                    label: 'Live HTML Editor', data: [85, 90, 85, 80, 95], backgroundColor: 'rgba(0, 212, 255, 0.2)',
                    borderColor: '#00d4ff', borderWidth: 2, pointBackgroundColor: '#00ff88'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.2)' },
                        grid: { color: 'rgba(255, 255, 255, 0.2)' },
                        pointLabels: { color: '#ffffff', font: { family: "'Noto Sans KR', sans-serif", size: 12 } },
                        ticks: { backdropColor: 'transparent', color: '#888888' }
                    }
                },
                plugins: { legend: { position: 'bottom', labels: { color: '#ffffff', font: { family: "'Noto Sans KR', sans-serif" } } } }
            }
        });
    }

    // Chart for Slide 3
    if (document.getElementById('marketGrowthChart')) {
        const ctx3 = document.getElementById('marketGrowthChart').getContext('2d');
        new Chart(ctx3, {
            type: 'line',
            data: {
                labels: ['2025', '2026', '2027', '2028', '2029', '2030'],
                datasets: [
                    { label: 'Traditional Tool Market', data: [100, 105, 110, 112, 115, 117], backgroundColor: 'rgba(153, 102, 255, 0.2)', borderColor: '#9B59B6', borderWidth: 3, tension: 0.3 },
                    { label: 'Integrated Editor Market', data: [40, 80, 130, 190, 260, 350], backgroundColor: 'rgba(75, 192, 192, 0.2)', borderColor: '#4CAF50', borderWidth: 3, tension: 0.3 },
                    { label: 'Live HTML Editor Share', data: [5, 15, 30, 50, 75, 110], backgroundColor: 'rgba(255, 159, 64, 0.2)', borderColor: '#FF9800', borderWidth: 3, tension: 0.3 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { font: { family: "'Noto Sans KR', sans-serif", size: 12 } } } },
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Market Size (in millions)', font: { family: "'Noto Sans KR', sans-serif" } }, ticks: { font: { family: "'Noto Sans KR', sans-serif" } } },
                    x: { ticks: { font: { family: "'Noto Sans KR', sans-serif" } } }
                }
            }
        });
    }
});
<\/script>



</body></html>
`,gg=c=>{const[p,u]=N.useState({past:[],present:{html:c==="ko"?Qr:Kr,css:"",js:""},future:[]});N.useEffect(()=>{u(L=>{const $=L.present.html.trim(),K=Qr.trim(),I=Kr.trim();if($===K&&c==="en"){const W={...L.present,html:Kr};return{...L,present:W}}if($===I&&c==="ko"){const W={...L.present,html:Qr};return{...L,present:W}}return L})},[c]);const{past:r,present:v,future:f}=p,g=N.useCallback((L,$=!0)=>{u(K=>{const{past:I,present:W}=K,B={...W,...L};return B.html===W.html&&B.css===W.css&&B.js===W.js?K:$?{past:[...I,W],present:B,future:[]}:{...K,present:B}})},[]),A=L=>g({html:L}),y=L=>g({css:L}),m=L=>g({js:L}),T=L=>{switch(L){case"html":A("<!DOCTYPE html><html><head></head><body></body></html>");break;case"css":y("");break;case"js":m("");break}},b=r.length>0,E=f.length>0,C=N.useCallback(()=>{u(L=>{if(L.past.length===0)return L;const $=L.past[L.past.length-1];return{past:L.past.slice(0,L.past.length-1),present:$,future:[L.present,...L.future]}})},[]),M=N.useCallback(()=>{u(L=>{if(L.future.length===0)return L;const $=L.future[0],K=L.future.slice(1);return{past:[...L.past,L.present],present:$,future:K}})},[]);return{history:p,setHistory:u,present:v,setHtmlCode:A,setCssCode:y,setJsCode:m,handleClearCode:T,canUndo:b,canRedo:E,handleUndo:C,handleRedo:M}},bg=({setHistory:c,present:p,selectedElements:u,setSelectedElements:r,setBodyBgColor:v,previewIframeRef:f,pageWidth:g,pageHeight:A,setPageWidth:y,setPageHeight:m,lastActiveSlideSelector:T})=>{const b=N.useCallback((q,_=!0)=>{c(h=>{const z=new DOMParser().parseFromString(h.present.html,"text/html");q(z);const U=`<!DOCTYPE html>
${z.documentElement.outerHTML}`;if(U===h.present.html)return h;const Z={...h.present,html:U};return _?{past:[...h.past,h.present],present:Z,future:[]}:{...h,present:Z}})},[c]),E=N.useCallback(()=>{if(u.length===0)return;const q=u.map(_=>_.id);b(_=>{q.forEach(h=>{const S=_.querySelector(h);if(S&&S.parentNode&&S.tagName.toLowerCase()!=="body"&&!S.classList.contains("slide-container")){const z=S.dataset.liveEditorId;if(z){const U=_.querySelector(`[data-placeholder-for="${z}"]`);U==null||U.remove()}S.parentNode.removeChild(S)}})}),r([])},[u,b,r]),C=N.useCallback((q,_)=>{q&&(b(h=>{var Me;const S=h.querySelector(q);if(!S||!S.parentNode)return;const z=S.cloneNode(!0);z.removeAttribute("id");let U=0,Z=0;if((Me=f.current)!=null&&Me.contentWindow){const pe=f.current.contentWindow;U=pe.scrollY,Z=pe.scrollX}const ne=_.top+U+20,ie=_.left+Z+20;z.style.position="absolute",z.style.top=`${ne}px`,z.style.left=`${ie}px`;const he=parseInt(z.style.zIndex||"0");z.style.zIndex=isNaN(he)?"100":String(Math.max(he,100)+1);const ue=h.querySelector(".slide-container");if(ue){const pe=ue.style.position;(!pe||pe==="static")&&(ue.style.position="relative"),ue.appendChild(z)}else h.body.appendChild(z)}),r([]))},[b,f,r]),M=N.useCallback((q,_)=>{c(h=>{const z=new DOMParser().parseFromString(h.present.html,"text/html"),U=z.createElement("div");U.innerHTML=q.trim();const Z=U.firstChild;if(!Z)return h;Z.style.position="absolute",Z.style.top="50%",Z.style.left="50%",Z.style.transform="translate(-50%, -50%)",Z.style.zIndex="100";let ne=null;if(T)try{ne=z.querySelector(T)}catch(Me){console.error("Invalid selector for last active slide:",T,Me),ne=null}if(!ne){const Me=z.querySelectorAll('.slide-item, [class*="slide-"]');ne=Array.from(Me).find(pe=>!pe.classList.contains("slide-container"))}ne||(ne=z.querySelector(".slide-container")||z.body);const ie=ne.style.position;if((!ie||ie==="static")&&(ne.style.position="relative"),ne.appendChild(Z),_){const Me=z.createElement("script");Me.textContent=_,z.body.appendChild(Me)}const he=`<!DOCTYPE html>
${z.documentElement.outerHTML}`,ue={...h.present,html:he};return ue.html===h.present.html?h:{past:[...h.past,h.present],present:ue,future:[]}})},[c,T]),L=N.useCallback((q,_)=>{q&&(b(h=>{const S=h.querySelector(q);S&&(S.innerHTML=_)}),r([]))},[b,r]),$=N.useCallback((q,_)=>{b(h=>{const S=h.querySelector(q);if(S){Object.assign(S.style,_);const z=S.dataset.liveEditorId;if(z){const U=h.querySelector(`[data-placeholder-for="${z}"]`);U&&(_.width&&(U.style.width=_.width),_.height&&(U.style.height=_.height))}}}),r(h=>h.map(S=>{if(S.id!==q)return S;const z={...S};return _.width&&(z.currentWidth=parseInt(_.width,10)),_.height&&(z.currentHeight=parseInt(_.height,10)),_.marginLeft&&(z.marginLeft=parseInt(_.marginLeft,10)),_.marginTop&&(z.marginTop=parseInt(_.marginTop,10)),z}))},[b,r]),K=N.useCallback(q=>{q.length!==0&&b(_=>{q.forEach(({selector:h,styles:S})=>{if(h)try{const z=_.querySelector(h);z&&Object.keys(S).forEach(U=>{z.style[U]=S[U]})}catch(z){console.error(`Failed to apply styles to selector: ${h}`,z)}})})},[b]),I=N.useCallback(eh((q,_)=>{b(h=>{q.forEach(S=>{const z=h.querySelector(S);if(z){Object.entries(_).forEach(([Z,ne])=>{z.style[Z]=ne});const U=z.dataset.liveEditorId;if(U){const Z=h.querySelector(`[data-placeholder-for="${U}"]`);Z&&(_.width&&(Z.style.width=_.width),_.height&&(Z.style.height=_.height))}}})})},300),[b]),W=N.useCallback((q,_)=>{if(u.length===0)return;const h=q==="position"&&_==="absolute",S=q==="position"&&_!=="absolute",z=q==="animDistance",U=ne=>{const ie={},ue=typeof _=="number"&&!["opacity","zIndex","lineHeight"].includes(q)?`${_}px`:String(_);return z||(ie[q]=ue),q==="zIndex"&&ne.position==="static"&&(ie.position="relative"),h&&(ie.width=`${ne.currentWidth}px`,ie.height=`${ne.currentHeight}px`,ie.top=`${ne.currentTop}px`,ie.left=`${ne.currentLeft}px`,ie.transform="none",ie.margin="0"),ie},Z=u.map(ne=>({selector:ne.id,styles:U(ne)}));r(ne=>ne.map(ie=>{const he={[q]:_};return q==="zIndex"&&ie.position==="static"&&(he.position="relative"),{...ie,...he}})),z||Z.forEach(({selector:ne,styles:ie})=>{Object.entries(ie).forEach(([he,ue])=>{var Me,pe;(pe=(Me=f.current)==null?void 0:Me.contentWindow)==null||pe.postMessage({type:"apply-style",payload:{selector:ne,property:he,value:ue}},"*")})}),b(ne=>{if(u.forEach(ie=>{var Me;const he=ne.querySelector(ie.id);if(!he)return;if(h){const pe=he.dataset.liveEditorId||`le-${Date.now()}-${Math.random().toString(36).substr(2,9)}`;if(he.dataset.liveEditorId=pe,!ne.querySelector(`[data-placeholder-for="${pe}"]`)){const Te=ne.createElement("div");Te.dataset.placeholderFor=pe,Te.setAttribute("aria-hidden","true"),Te.style.cssText=`
                            width: ${ie.currentWidth}px;
                            height: ${ie.currentHeight}px;
                            margin-top: ${ie.marginTop}px;
                            margin-right: ${ie.marginRight}px;
                            margin-bottom: ${ie.marginBottom}px;
                            margin-left: ${ie.marginLeft}px;
                            flex-shrink: 0;
                            visibility: hidden;
                            pointer-events: none;
                        `,(Me=he.parentNode)==null||Me.insertBefore(Te,he)}}if(S){const pe=he.dataset.liveEditorId;if(pe){const Te=ne.querySelector(`[data-placeholder-for="${pe}"]`);Te==null||Te.remove()}}const ue=U(ie);if(ue&&Object.assign(he.style,ue),z){const Te=typeof _=="number"?`${_}px`:String(_);he.style.setProperty("--anim-distance",Te)}}),h){const ie=ne.querySelector(".slide-container");if(ie){const he=ie.style.position;(!he||he==="static")&&(ie.style.position="relative")}}})},[u,b,f,r]),B=N.useCallback((q,_,h="px")=>{if(u.length===0)return;const z={currentFontSize:"fontSize",currentWidth:"width",currentHeight:"height"}[q]||q,U=`${_}${h}`,Z=u.map(he=>{const ue={[q]:_};return q==="borderWidth"&&_>0&&he.borderStyle==="none"&&(ue.borderStyle="solid"),{...he,...ue}});r(Z);const ne=u.map(he=>he.id);ne.forEach((he,ue)=>{const Me={[z]:U};q==="borderWidth"&&_>0&&u[ue].borderStyle==="none"&&(Me.borderStyle="solid"),Object.entries(Me).forEach(([pe,Te])=>{var oe,de;(de=(oe=f.current)==null?void 0:oe.contentWindow)==null||de.postMessage({type:"apply-style",payload:{selector:he,property:pe,value:Te}},"*")})});const ie={[z]:U};q==="borderWidth"&&_>0&&u.some(he=>he.borderStyle==="none")&&(ie.borderStyle="solid"),I(ne,ie)},[u,r,f,I]),ae=N.useCallback(q=>{W("textAlign",q)},[W]),V=N.useCallback(q=>{if(u.length!==1)return;const _=u.map(S=>{const z={display:"flex"};return S.flexDirection==="column"?z.justifyContent=q:z.alignItems=q,{selector:S.id,styles:z}}),h=u.map(S=>{const z={display:"flex"};return S.flexDirection==="column"?z.justifyContent=q:z.alignItems=q,{...S,...z}});r(h),b(S=>{_.forEach(({selector:z,styles:U})=>{const Z=S.querySelector(z);Z&&Object.assign(Z.style,U)})}),_.forEach(({selector:S,styles:z})=>{Object.entries(z).forEach(([U,Z])=>{var ne,ie;(ie=(ne=f.current)==null?void 0:ne.contentWindow)==null||ie.postMessage({type:"apply-style",payload:{selector:S,property:U,value:Z}},"*")})})},[u,b,f,r]),k=N.useCallback((q,_)=>{if(u.length===0)return;const h=u[0];let S;if(q==="fontWeight")S=h.fontWeight==="bold"||parseInt(h.fontWeight)>=700?"normal":"bold";else if(q==="fontStyle")S=h.fontStyle==="italic"?"normal":"italic";else{const z=h.textDecoration.split(" ").filter(Z=>Z&&Z!=="none"),U=String(_);z.includes(U)?S=z.filter(Z=>Z!==U).join(" ")||"none":S=[...z,U].join(" ")}W(q,S)},[u,W]),te=N.useCallback(q=>{W("color",q)},[W]),F=N.useCallback(q=>{var h,S;if(u.length>0)W("backgroundColor",q);else{const z=q==="transparent"?"#ffffff":q;v(z),(S=(h=f.current)==null?void 0:h.contentWindow)==null||S.postMessage({type:"apply-style",payload:{selector:"body",property:"backgroundColor",value:z}},"*"),b(U=>{const Z=U.querySelector("body");Z&&(Z.style.backgroundColor=z)})}},[u,W,v,b,f]),re=N.useCallback((q,_)=>{if(u.length!==1)return;const h=u[0].id;if(!h)return;const S=q==="backgroundColor"?"background-color":q;c(z=>{let U=z.present.css;const Z=h.replace(/([.*+?^${}()|[\]\/\\])/g,"\\$1"),ne=new RegExp(`${Z}\\s*:\\s*hover\\s*\\{([^}]*)\\}`,"im"),ie=U.match(ne);let he;if(ie){const Me=ie[1],pe=new Map;if(Me.split(";").forEach(oe=>{if(oe.trim()){const de=oe.indexOf(":");if(de>-1){const be=oe.substring(0,de).trim(),ce=oe.substring(de+1).trim();be&&pe.set(be,ce)}}}),_==="transparent"||_===""?pe.delete(S):pe.set(S,`${_} !important`),Array.from(pe.keys()).filter(oe=>oe!=="transition").length===0)he=U.replace(ne,"");else{pe.has("transition")||pe.set("transition","background-color 0.3s ease, color 0.3s ease");const oe=Array.from(pe.entries()).map(([be,ce])=>`  ${be}: ${ce};`).join(`
`),de=`${h}:hover {
${oe}
}`;he=U.replace(ne,de)}}else if(_!=="transparent"&&_!==""){const Me=`
${h}:hover {
  ${S}: ${_} !important;
  transition: background-color 0.3s ease, color 0.3s ease;
}
`;he=U+Me}else return z;if(he.trim()===U.trim())return z;const ue={...z.present,css:he};return{past:[...z.past,z.present],present:ue,future:[]}}),r(z=>z.map(U=>U.id!==h?U:q==="color"?{...U,hoverColor:_==="transparent"?"":_}:{...U,hoverBackgroundColor:_==="transparent"?"":_}))},[u,c]),Se=N.useCallback(eh((q,_)=>{b(h=>{const S=h.querySelector(".slide-container");S&&(S.style[q]=`${_}px`)})},300),[b]),xe=N.useCallback((q,_)=>{var z,U;const h=q==="width"?_:g,S=q==="height"?_:A;q==="width"&&y(_),q==="height"&&m(_),(U=(z=f.current)==null?void 0:z.contentWindow)==null||U.postMessage({type:"page-size-update",payload:{width:h,height:S}},"*"),Se(q,_)},[g,A,y,m,f,Se]),Y=N.useCallback((q,_,h=!1)=>{if(u.length===0)return;const S=u[0].id;b(z=>{var ne;const U=z.querySelector(S);if(!U)return;const Z=U.closest("a");if(h){if(Z&&Z.parentNode){for(;Z.firstChild;)Z.parentNode.insertBefore(Z.firstChild,Z);Z.parentNode.removeChild(Z)}}else if(Z)Z.href=q,Z.target=_;else{const ie=z.createElement("a");ie.href=q,ie.target=_,(ne=U.parentNode)==null||ne.insertBefore(ie,U),ie.appendChild(U)}})},[u,b]),P=N.useCallback(q=>{u.length!==0&&b(_=>{u.forEach(h=>{const S=_.querySelector(h.id);S&&(S.style.border="",S.style.backgroundColor="",S.style.color="",S.style.padding="",S.style.borderRadius="",Object.entries(q).forEach(([z,U])=>{S.style[z]=U}))})})},[u,b]),Ee=N.useCallback(q=>{if(u.length!==1)return;const _=u[0],h=_.id,S={};if(_.position==="absolute"){switch(q){case"left":S.left="0px",S.transform="translateX(0%)";break;case"center":S.left="50%",S.transform="translateX(-50%)";break;case"right":S.left="100%",S.transform="translateX(-100%)";break}S.marginLeft="",S.marginRight=""}else{switch(q){case"left":S.marginLeft="0",S.marginRight="auto";break;case"center":S.marginLeft="auto",S.marginRight="auto";break;case"right":S.marginLeft="auto",S.marginRight="0";break}S.left="",S.transform=""}b(z=>{const U=z.querySelector(h);U&&Object.assign(U.style,S)})},[u,b]),x=N.useCallback(q=>{b(_=>{const h=_.querySelector(q);if(!h)return;h.style.display==="none"?(h.style.display="",h.style.length===0&&h.removeAttribute("style")):h.style.display="none"})},[b]),le=N.useCallback(q=>{u.length!==0&&b(_=>{u.forEach(h=>{const S=_.querySelector(h.id);if(S){const z=Array.from(S.classList).filter(U=>U.startsWith("anim-"));S.classList.remove(...z),q?(S.classList.add(q),(!S.style.animationDuration||S.style.animationDuration==="0s")&&(S.style.animationDuration="0.7s")):S.style.animationDuration=""}})})},[u,b]),se=N.useCallback((q,_,h)=>{b(S=>{const z=S.querySelector(q),U=S.querySelector(_);if(!z||!U){console.error("Drop failed: element or container not found.");return}z.style.position="",z.style.top="",z.style.left="",z.style.transform="";const Z=["width","height","color","background-color","font-size","font-family"];for(const ue of Z)if(z.style.getPropertyValue(ue))break;z.style.cssText.split(";").map(ue=>ue.trim()).filter(ue=>ue&&!ue.startsWith("position")&&!ue.startsWith("top")&&!ue.startsWith("left")&&!ue.startsWith("transform")).length===0&&z.removeAttribute("style");const ie=z.dataset.liveEditorId;if(ie){const ue=S.querySelector(`[data-placeholder-for="${ie}"]`);ue==null||ue.remove(),delete z.dataset.liveEditorId}const he=U.children[h];U.insertBefore(z,he||null)}),r([])},[b,r]);return{updateHtmlDOM:b,handleDeleteElement:E,handleDuplicateElement:C,handleInsertElement:M,handleUpdateText:L,handleStylesUpdate:$,handleMultipleStylesUpdate:K,handleNumericStyleChange:B,handleGenericStyleChange:W,handleTextAlignChange:ae,handleVerticalAlignChange:V,handleTextStyleToggle:k,handleTextColorChange:te,handleBgChange:F,handlePageSizeChange:xe,handleLinkUpdate:Y,handleApplyStylePreset:P,handleAlignmentChange:Ee,handleToggleElementVisibility:x,handleApplyAnimation:le,handleElementDrop:se,handleHoverStyleChange:re}},xg=()=>{const[c,p]=N.useState("split"),[u,r]=N.useState(!0),[v,f]=N.useState(!1),[g,A]=N.useState(100),[y,m]=N.useState(!1),[T,b]=N.useState(!1),E=N.useRef(null);return N.useEffect(()=>{const C=M=>{E.current&&!E.current.contains(M.target)&&f(!1)};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[]),{view:c,setView:p,isControlsVisible:u,setIsControlsVisible:r,isPreviewSizerOpen:v,setIsPreviewSizerOpen:f,previewScale:g,setPreviewScale:A,isGlobalTextHidden:y,setIsGlobalTextHidden:m,isMultiSelectMode:T,setIsMultiSelectMode:b,previewSizerRef:E}},yg=9525,bl=c=>Math.round(c/yg);function vg(c){var p=`
`,u="  ",r="";return c.split(/(<[^>]*>)/).filter(Boolean).forEach(function(v){const f=v.trim();f&&(f.match(/^<\//)&&(p=p.slice(0,-u.length)),r+=p+f,f.match(/^<[^\/]/)&&!f.match(/\/$/)&&!f.match(/<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)/)&&(p+=u))}),r.replace(/^\n+/,"")}class wg{constructor(p,u,r){this.themeColors={},this.chartScripts=[],this.chartCount=0,this.blobMap={},this.NS={p:"http://schemas.openxmlformats.org/presentationml/2006/main",a:"http://schemas.openxmlformats.org/drawingml/2006/main",r:"http://schemas.openxmlformats.org/officeDocument/2006/relationships",c:"http://schemas.openxmlformats.org/drawingml/2006/chart"},this.zip=p,this.updateMessage=u,this.t=r}_get(p,u,r){if(!p)return null;const v=p.getElementsByTagNameNS(r,u);return v.length>0?v[0]:null}_getAll(p,u,r){return p?Array.from(p.getElementsByTagNameNS(r,u)):[]}async getXml(p){const u=this.zip.file(p);if(!u)throw new Error(`${p} not found in zip`);const r=await u.async("string"),v=new DOMParser().parseFromString(r,"application/xml"),f=v.querySelector("parsererror");if(f)throw console.error(`Error parsing XML for ${p}:`,f.textContent),new Error(`XML parsing error in ${p}`);return v}_resolveRelPath(p){return p?p.startsWith("/")||p.startsWith("ppt/")?p.replace(/^\//,""):p.startsWith("../")?`ppt/${p.substring(3)}`:p.startsWith("slides/")?`ppt/${p}`:`ppt/slides/${p}`:""}async parseTheme(){try{const p=await this.getXml("ppt/theme/theme1.xml"),u=this._get(p.documentElement,"clrScheme",this.NS.a);if(!u)return;const r={};for(const v of Array.from(u.children)){if(v.namespaceURI!==this.NS.a)continue;const f=v.localName,g=this._get(v,"srgbClr",this.NS.a);g&&(r[f]=`#${g.getAttribute("val")}`)}this.themeColors=r}catch(p){console.warn("Could not parse theme file. Using default colors.",p)}}parseColor(p,u="transparent"){if(!p)return u;const r=this._get(p,"srgbClr",this.NS.a);if(r)return`#${r.getAttribute("val")}`;const v=this._get(p,"schemeClr",this.NS.a);if(v){const f=v.getAttribute("val"),g=this.themeColors[f];if(g)return g}return u}parseFill(p){if(!p)return"";const u=this._get(p,"solidFill",this.NS.a);return u?`background-color: ${this.parseColor(u,"transparent")};`:this._get(p,"noFill",this.NS.a)?"background-color: transparent;":""}parseTxBody(p){var v;if(!p)return"";let u="";const r=this._getAll(p,"p",this.NS.a);for(const f of r){const g=this._get(f,"pPr",this.NS.a),A=(g==null?void 0:g.getAttribute("algn"))||"left";u+=`<div style="text-align: ${A};">`;const y=this._getAll(f,"r",this.NS.a);for(const m of y){const T=this._get(m,"rPr",this.NS.a),b=((v=this._get(m,"t",this.NS.a))==null?void 0:v.textContent)||"";let E="";if(T){const C=T.getAttribute("sz");C&&(E+=`font-size: ${Math.round(parseInt(C,10)/100)+2}px;`),T.getAttribute("b")==="1"&&(E+="font-weight: bold;"),T.getAttribute("i")==="1"&&(E+="font-style: italic;");const M=this._get(T,"solidFill",this.NS.a);M&&(E+=`color: ${this.parseColor(M,"#000000")};`)}u+=`<span style="${E}">${b.replace(/ /g,"&nbsp;")}</span>`}u+="</div>"}return u}async parseShape(p,u){const r=this._get(p,"spPr",this.NS.p)||this._get(p,"picPr",this.NS.p);if(!r)return"";const v=this._get(r,"xfrm",this.NS.a);if(!v)return"";const f=this._get(v,"off",this.NS.a),g=this._get(v,"ext",this.NS.a);if(!f||!g)return"";const A=bl(parseInt(f.getAttribute("x")||"0",10)),y=bl(parseInt(f.getAttribute("y")||"0",10)),m=bl(parseInt(g.getAttribute("cx")||"0",10)),T=bl(parseInt(g.getAttribute("cy")||"0",10));let b=`position: absolute; left: ${A}px; top: ${y}px; width: ${m}px; height: ${T}px;`;b+=this.parseFill(r);const E=this._get(r,"ln",this.NS.a);if(E){const K=bl(parseInt(E.getAttribute("w")||"0",10));if(K>0){const I=this._get(E,"solidFill",this.NS.a);b+=`border: ${K}px solid ${this.parseColor(I,"#000000")};`}}const C=this._get(r,"prstGeom",this.NS.a);if(C){const K=C.getAttribute("prst");K==="roundRect"&&(b+="border-radius: 8px;"),K==="oval"&&(b+="border-radius: 50%;")}let M="";const L=this._get(p,"blipFill",this.NS.p);if(L){const K=this._get(L,"blip",this.NS.a),I=K==null?void 0:K.getAttribute("r:embed");if(I&&u){const W=u.querySelector(`Relationship[Id="${I}"]`);if(W){const B=this._resolveRelPath(W.getAttribute("Target")),ae=this.zip.file(B);if(ae){const V=await this._createImageAssets(ae,B);V&&(M=`<img src="${V}" style="width: 100%; height: 100%; object-fit: cover;" />`,b+="overflow: hidden;")}}}}const $=this._get(p,"txBody",this.NS.p);if($){const K=this._get($,"bodyPr",this.NS.a);let I="";if(K){const B=K.getAttribute("anchor");B==="ctr"&&(I="display: flex; flex-direction: column; justify-content: center;"),B==="b"&&(I="display: flex; flex-direction: column; justify-content: flex-end;")}const W=this.parseTxBody($);M+=`<div style="height: 100%; ${I}">${W}</div>`}return`<div style="${b}">${M}</div>`}async parseGraphicFrame(p,u){const r=this._get(p,"xfrm",this.NS.p);if(!r)return"";const v=this._get(r,"off",this.NS.a),f=this._get(r,"ext",this.NS.a),g=bl(parseInt((v==null?void 0:v.getAttribute("x"))||"0",10)),A=bl(parseInt((v==null?void 0:v.getAttribute("y"))||"0",10)),y=bl(parseInt((f==null?void 0:f.getAttribute("cx"))||"0",10)),m=bl(parseInt((f==null?void 0:f.getAttribute("cy"))||"0",10));let T=`position: absolute; left: ${g}px; top: ${A}px; width: ${y}px; height: ${m}px;`;const b=this._get(p,"graphic",this.NS.a),E=this._get(b,"graphicData",this.NS.a);if((E==null?void 0:E.getAttribute("uri"))==="http://schemas.openxmlformats.org/drawingml/2006/chart")return this._parseChart(E,T,u);const C=this._get(E,"tbl",this.NS.a);return C?this.parseTable(C,T):`<div style="${T} border: 1px dashed grey;"><p style="text-align: center; color: grey; font-size: 12px; padding-top: 45%;">지원되지 않는 차트/다이어그램 레이아웃입니다.</p></div>`}async _parseChart(p,u,r){this.chartCount++;const v=`chart-canvas-${this.chartCount}`,f=this._get(p,"chart",this.NS.c),g=f==null?void 0:f.getAttribute("r:id");if(!g||!r)return`<div style="${u}">[차트 데이터를 찾을 수 없습니다]</div>`;const A=r.querySelector(`Relationship[Id="${g}"]`);if(!A)return`<div style="${u}">[차트 관계를 찾을 수 없습니다]</div>`;const y=this._resolveRelPath(A.getAttribute("Target")),m=await this.getXml(y),T=this._get(m,"plotArea",this.NS.c);if(!T)return`<div style="${u}">[차트 영역을 찾을 수 없습니다]</div>`;const b={barChart:"bar",bar3DChart:"bar",lineChart:"line",line3DChart:"line",pieChart:"pie",pie3DChart:"pie",doughnutChart:"doughnut",areaChart:"line"};let E=null,C=null;for(const B of Array.from(T.children))if(B.namespaceURI===this.NS.c&&b[B.localName]){E=B,C=b[B.localName];break}if(!E)return`<div style="${u} border: 1px dashed grey;"><p style="text-align: center; color: grey; font-size: 12px; padding-top: 45%;">지원되지 않는 차트 종류입니다.</p></div>`;const M={labels:[],datasets:[]},L=this._getAll(E,"ser",this.NS.c);if(L.length===0)return`<div style="${u}">[차트 시리즈 데이터 없음]</div>`;const $=this._get(L[0],"cat",this.NS.c),K=this._get($,"strRef",this.NS.c)||this._get($,"numRef",this.NS.c);if(K){const B=this._getAll(K,"pt",this.NS.c);M.labels=B.map(ae=>{var V;return((V=this._get(ae,"v",this.NS.c))==null?void 0:V.textContent)||""})}L.forEach(B=>{var te;const ae=((te=this._get(this._get(B,"tx",this.NS.c),"v",this.NS.c))==null?void 0:te.textContent)||"Series",V=this._get(B,"val",this.NS.c),k=this._get(V,"numRef",this.NS.c);if(k){const re=this._getAll(k,"pt",this.NS.c).map(P=>{var Ee;return parseFloat(((Ee=this._get(P,"v",this.NS.c))==null?void 0:Ee.textContent)||"0")}),Se=this._get(B,"spPr",this.NS.c),xe=this._get(Se,"solidFill",this.NS.a),Y=this.parseColor(xe,"#4c6ef5");M.datasets.push({label:ae,data:re,backgroundColor:Y})}}),C==="line"&&E.localName==="areaChart"&&M.datasets.forEach(B=>{B.fill="start"});const I={responsive:!0,maintainAspectRatio:!1},W=`new Chart(document.getElementById('${v}'), { type: '${C}', data: ${JSON.stringify(M)}, options: ${JSON.stringify(I)} });`;return this.chartScripts.push(W),`<div class="chart-container" style="${u}"><canvas id="${v}"></canvas></div>`}parseTable(p,u){let r='<table style="width: 100%; height: 100%; border-collapse: collapse;">';const v=this._getAll(p,"tr",this.NS.a);for(const f of v){r+="<tr>";const g=this._getAll(f,"tc",this.NS.a);for(const A of g){const y=this._get(A,"txBody",this.NS.a),m=this._get(A,"tcPr",this.NS.a);let T="padding: 8px; border: 1px solid #ccc;";m&&(T+=this.parseFill(m));const b=this.parseTxBody(y);r+=`<td style="${T}">${b}</td>`}r+="</tr>"}return r+="</table>",`<div style="${u}">${r}</div>`}async parseBackground(p,u){const r=this._get(p.documentElement,"cSld",this.NS.p),v=this._get(r,"bg",this.NS.p);if(!v)return"";const f=this._get(v,"bgPr",this.NS.p);if(!f)return"";const g=this._get(f,"solidFill",this.NS.a);if(g)return`background-color: ${this.parseColor(g,"transparent")};`;const A=this._get(f,"blipFill",this.NS.a);if(A){const y=this._get(A,"blip",this.NS.a),m=y==null?void 0:y.getAttribute("r:embed");if(m&&u){const T=u.querySelector(`Relationship[Id="${m}"]`);if(T){const b=this._resolveRelPath(T.getAttribute("Target")),E=this.zip.file(b);if(E){const C=await this._createImageAssets(E,b);if(C)return`background-image: url(${C}); background-size: cover;`}}}}return""}async _createImageAssets(p,u){try{const r=this.getMimeType(u),v=await p.async("blob"),f=new File([v],p.name,{type:r}),g=URL.createObjectURL(f),A=await ih(f);return this.blobMap[g]=A,g}catch(r){return console.error("Failed to process image from PPTX",r),""}}getMimeType(p){switch(p.split(".").pop().toLowerCase()){case"png":return"image/png";case"jpg":case"jpeg":return"image/jpeg";case"gif":return"image/gif";case"svg":return"image/svg+xml";default:return"application/octet-stream"}}async convert(){await this.parseTheme();const p=await this.getXml("ppt/presentation.xml"),u=this._get(p.documentElement,"sldSz",this.NS.p),r=bl(parseInt((u==null?void 0:u.getAttribute("cx"))||"12192000",10)),v=bl(parseInt((u==null?void 0:u.getAttribute("cy"))||"6858000",10)),f=this._get(p.documentElement,"sldIdLst",this.NS.p),g=this._getAll(f,"sldId",this.NS.p).map(T=>T.getAttribute("r:id")),A=await this.getXml("ppt/_rels/presentation.xml.rels");let y="";for(const[T,b]of g.entries())try{this.updateMessage(this.t("pptxConverter.slideProcess",{current:T+1,total:g.length}));const E=A.querySelector(`Relationship[Id="${b}"]`);if(!E)continue;const C=this._resolveRelPath(E.getAttribute("Target")),M=await this.getXml(C),L=`ppt/slides/_rels/${C.split("/").pop()}.rels`;let $=null;this.zip.file(L)&&($=await this.getXml(L));const K=await this.parseBackground(M,$);let I="";const W=this._get(M.documentElement,"spTree",this.NS.p);if(W)for(const B of Array.from(W.children)){const ae=B.localName;ae==="sp"||ae==="pic"?I+=await this.parseShape(B,$):ae==="graphicFrame"&&(I+=await this.parseGraphicFrame(B,$))}y+=`<div class="slide-item" style="width: ${r}px; height: ${v}px; ${K}">${I}</div>`}catch(E){console.error(`슬라이드 rId=${b} 처리 중 오류 발생:`,E),y+=`<div class="slide-item" style="width: ${r}px; height: ${v}px; background-color: #FFF0F0; border: 2px solid #D9534F;"><p style="text-align:center; padding-top: 45%; color: #D9534F; font-weight: bold;">슬라이드 ${T+1} 변환에 실패했습니다.</p></div>`}let m=`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8" />
    <script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
    <style>
        body { 
            margin: 0; 
        }
        .slide-container {
            /* This is now the main wrapper for all slides */
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2rem;
            padding: 2rem 0;
        }
        .slide-item {
            /* This is for each individual slide */
            position: relative;
            overflow: hidden;
            background-color: white;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            flex-shrink: 0;
        }
    </style>
</head>
<body>
    <div class="slide-container">
        ${y}
    </div>`;if(this.chartScripts.length>0){const T=`
                <script>
                    document.addEventListener('DOMContentLoaded', function() {
                        ${this.chartScripts.join(`
`)}
                    });
                <\/script>
            `;m+=T}return m+="</body></html>",m}}async function Sg(c,p,u){const r=window.JSZip;if(!r)throw new Error("JSZip 라이브러리가 로드되지 않았습니다.");const v=await r.loadAsync(c),f=new wg(v,p,u),g=await f.convert();return{html:vg(g),blobMap:f.blobMap}}const Cg=({setHistory:c,setSelectedElements:p,setAdLoadingState:u,setPreviewScale:r,setBlobUrlMap:v,t:f})=>{const g=N.useRef(null),A=(C,M)=>async()=>{const $=Date.now();u({isLoading:!0,progress:0,message:f("adLoading.preparing"),operationType:"Import",fileType:M});let K=!1,I=null,W=null,B=null,ae=0;C((te,F)=>{u(re=>({...re,message:te,progress:F?Math.min(90,F):re.progress}))}).then(te=>{I=te}).catch(te=>{B=te}).finally(()=>{K=!0,ae=Date.now(),u(te=>({...te,progress:Math.max(te.progress,90),message:f("adLoading.finalizing")}))});const k=new Promise(te=>setTimeout(te,1e4));W=window.setInterval(()=>{if(K){const te=$+1e4-ae;if(te>0){const F=Date.now()-ae,Se=90+Math.min(1,F/te)*9;u(xe=>({...xe,progress:Math.min(99,Se)}))}else u(F=>({...F,progress:99}))}else{const te=Date.now()-$,F=Math.min(90,te/1e4*100);u(re=>({...re,progress:Math.max(re.progress,F)}))}},100);try{if(await k,await new Promise(te=>{const F=()=>{K?te():setTimeout(F,100)};F()}),W&&clearInterval(W),B)throw console.error(`${M} import failed:`,B),alert(B.message),B;return u(te=>({...te,progress:100,message:f("importLoading.complete")})),setTimeout(()=>{u({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})},2e3),I}catch{return W&&clearInterval(W),u({isLoading:!1,progress:0,message:"",operationType:null,fileType:null}),null}},y=async C=>{const $=await A(K=>new Promise(async(I,W)=>{const B=window.pdfjsLib;if(!B)return W(new Error(f("errors.pdfLibrary")));K(f("loading.pdfAnalysis"));const ae=new FileReader;ae.onload=async V=>{var k;try{const te=new Uint8Array((k=V.target)==null?void 0:k.result),F=await B.getDocument({data:te}).promise,re=96/72;let Se="";for(let Y=1;Y<=F.numPages;Y++){const P=Y/F.numPages*90;K(f("loading.pdfPage",{current:Y,total:F.numPages}),P);const Ee=await F.getPage(Y),x=2,le=Ee.getViewport({scale:x}),se=Ee.getViewport({scale:1}),q=document.createElement("canvas"),_=q.getContext("2d");q.height=le.height,q.width=le.width,await Ee.render({canvasContext:_,viewport:le}).promise;const h=await Ee.getTextContent();_.globalCompositeOperation="destination-out",h.items.forEach(pe=>{if(!pe.str.trim())return;const Te=pe.transform,oe=Te[4]*x,de=le.height-Te[5]*x,be=pe.width*x,ce=pe.height*x,je=1*x;_.fillRect(oe-je,de-ce-je,be+je*2,ce+je*2)}),_.globalCompositeOperation="source-over";const S=q.toDataURL("image/png"),z=h.styles;let U="";const Z=new Map,ne=2;h.items.forEach(pe=>{if(!pe.str.trim())return;const Te=Math.round(pe.transform[5]/ne)*ne;Z.has(Te)||Z.set(Te,[]),Z.get(Te).push(pe)}),Array.from(Z.values()).sort((pe,Te)=>Te[0].transform[5]-pe[0].transform[5]).forEach(pe=>{if(pe.length===0)return;pe.sort((ce,je)=>ce.transform[4]-je.transform[4]);const oe=pe.map(ce=>ce.height).reduce((ce,je)=>{const Ge=Math.round(je);return ce[Ge]=(ce[Ge]||0)+1,ce},{}),de=parseFloat(Object.keys(oe).reduce((ce,je)=>oe[parseInt(ce)]>oe[parseInt(je)]?ce:je,"10")),be=[];if(pe.length>0){let ce={...pe[0]};for(let je=1;je<pe.length;je++){const Ge=pe[je-1],Ue=pe[je],Ke=Ge.transform[4]+Ge.width,at=Ue.transform[4]-Ke,bt=Ge.fontName===Ue.fontName,Ie=de*.3,Be=de*1;if(bt&&at>-5&&at<Be){const Ve=at>Ie?" ":"";ce.str+=Ve+Ue.str,ce.width=Ue.transform[4]+Ue.width-ce.transform[4]}else be.push(ce),ce={...Ue}}be.push(ce)}be.forEach(ce=>{const je=z[ce.fontName],Ge=ce.transform,Ue=Ge[4]*re,Ke=(se.height-Ge[5]-ce.height)*re,at=ce.height*re,bt=ce.width*re,Ie=`position: absolute; background-color: transparent; left: ${Ue}px; top: ${Ke}px; width: ${bt}px; font-size: ${at}px; font-family: "${(je==null?void 0:je.fontFamily)||"sans-serif"}", sans-serif; line-height: 1.0;`,Be=ce.str.replace(/ /g,"&nbsp;");U+=`<div style="${Ie}">${Be}</div>`})});const he=se.width*re,ue=se.height*re,Me=`
                            <div class="slide-item" style="position: relative; width: ${he}px; height: ${ue}px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); background-color: white; overflow: hidden; flex-shrink: 0;">
                                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: url(${S}); background-size: cover;"></div>
                                ${U}
                            </div>`;Se+=Me}const xe=`<!DOCTYPE html><html><head><meta charset="UTF-8" /><style>body { margin: 0; }.slide-container {display: flex; flex-direction: column; align-items: center; gap: 2rem; padding: 2rem 0; margin: 0 auto; width: fit-content;}</style></head><body><div class="slide-container">${Se}</div></body></html>`;I(xe)}catch(te){const F=te instanceof Error?te.message:f("errors.unknown");W(new Error(f("errors.pdfProcess",{message:F})))}},ae.readAsArrayBuffer(C)}),"PDF")();$&&(c({past:[],present:{html:$,css:"",js:""},future:[]}),p([]),r(100))},m=async C=>{const $=await A(K=>Sg(C,K,f),"PPTX")();if($){const{html:K,blobMap:I}=$;c({past:[],present:{html:K,css:"",js:""},future:[]}),v(W=>({...W,...I})),p([]),r(100)}},T=async C=>{const $=await A(K=>new Promise(async(I,W)=>{K(f("loading.imageImport"),20);try{const B=new Image,ae=URL.createObjectURL(C);B.onload=async()=>{K(f("loading.imageImport"),50);const{naturalWidth:V,naturalHeight:k}=B,te=await new Promise((xe,Y)=>{const P=new FileReader;P.onload=()=>xe(P.result),P.onerror=Y,P.readAsDataURL(C)}),F={[ae]:te},re=`<img src="${ae}" alt="${C.name}" style="display: block; max-width: 100%; max-height: 100%; box-shadow: 0 10px 30px rgba(0,0,0,0.15); border-radius: 8px;" />`,Se=yn(V,k,re);K(f("loading.imageImport"),90),I({html:Se,blobMap:F})},B.onerror=V=>{URL.revokeObjectURL(ae),W(new Error(f("errors.imageProcessError")))},B.src=ae}catch(B){W(B)}}),"Image")();if($){const{html:K,blobMap:I}=$;c({past:[],present:{html:K,css:"",js:""},future:[]}),v(W=>({...W,...I})),p([]),r(100)}};return{fileInputRef:g,handleFileOpen:C=>{var L;const M=(L=C.target.files)==null?void 0:L[0];M&&(M.type.startsWith("text/html")?A(I=>new Promise((W,B)=>{try{I(f("loading.htmlImport"),30);const ae=new FileReader;ae.onload=V=>{var te;const k=(te=V.target)==null?void 0:te.result;typeof k=="string"?(c({past:[],present:{html:k,css:"",js:""},future:[]}),p([]),I(f("loading.htmlImport"),90),W()):B(new Error("파일 내용을 읽을 수 없습니다."))},ae.onerror=()=>B(new Error("파일을 읽는 중 오류가 발생했습니다.")),ae.readAsText(M)}catch(ae){B(ae)}}),"PDF")():M.type==="application/pdf"?y(M):M.name.endsWith(".pptx")?m(M):M.type.startsWith("image/")?T(M):console.error("지원하지 않는 파일 형식입니다."),C.target.value="")},handleOpenClick:C=>{g.current&&(g.current.accept=C,g.current.click())}}},Tg=c=>new Promise(p=>{const u=()=>{console.warn(`Direct image load failed for ${c}. Trying a CORS proxy fallback.`);const v=`https://corsproxy.io/?${encodeURIComponent(c)}`,f=new Image;f.crossOrigin="Anonymous",f.onload=()=>{const g=document.createElement("canvas");g.width=f.naturalWidth,g.height=f.naturalHeight;const A=g.getContext("2d");if(!A){console.error("Could not get canvas context for proxied image."),p("");return}A.drawImage(f,0,0);try{const y=g.toDataURL("image/png");p(y)}catch(y){console.error(`Canvas tainted for proxied URL ${v}.`,y),p("")}},f.onerror=()=>{console.error(`CORS proxy also failed for ${c}. The image will be captured from the screen, which may have lower quality.`),p("")},f.src=v},r=new Image;r.crossOrigin="Anonymous",r.onload=()=>{const v=document.createElement("canvas");v.width=r.naturalWidth,v.height=r.naturalHeight;const f=v.getContext("2d");if(!f){console.error("Could not get canvas context for image conversion."),p("");return}f.drawImage(r,0,0);try{const g=v.toDataURL("image/png");p(g)}catch(g){console.warn(`Canvas may be tainted for ${c} despite crossOrigin attribute. This usually means the server does not send correct CORS headers.`,g),u()}},r.onerror=()=>{u()},r.src=c}),jg=async(c,p,u)=>{var m,T,b;if(!((T=(m=c.current)==null?void 0:m.contentDocument)!=null&&T.body))throw new Error("미리보기를 분석할 수 없습니다.");const r=1.13,v=96,f=c.current.contentDocument,g=c.current.contentWindow,A=f.createElement("style");A.textContent=`
    *:hover { outline: none !important; }
    .selected-element-highlight { outline: none !important; box-shadow: none !important; }
    i[class*="fa-"], svg.svg-inline--fa {
      transform: translateY(-9px);
    }
  `,f.head.appendChild(A);const y=E=>{const C=["Noto Sans KR","Nanum Gothic","Nanum Myeongjo","Gowun Dodum","Malgun Gothic"],M=E.split(",").map($=>$.trim().replace(/['"]/g,"")),L=M.find($=>C.some(K=>$.toLowerCase()===K.toLowerCase()));return L||M[0]||"Arial"};try{await Ho(c.current);const E=window.html2canvas,C=window.PptxGenJS;if(!E||!C)throw new Error("PPTX 생성에 필요한 라이브러리가 로드되지 않았습니다.");const M=new C;let L=[];const $=V=>{const k=Array.from(V.classList).find(te=>/^slide-\d+$/.test(te));return k?parseInt(k.split("-")[1],10):1/0},K=Array.from(f.querySelectorAll('.slide-item, div[class*="slide-"]')).filter(V=>Array.from(V.classList).some(k=>k==="slide-item"||/^slide-\d+$/.test(k)));if(K.length>0)L=K.sort((V,k)=>$(V)-$(k));else{const V=f.querySelector(".slide-container");V&&V.offsetWidth>0&&V.offsetHeight>0&&(L=[V])}if(L.length===0&&(L=Array.from(f.body.children).filter(V=>V instanceof HTMLElement&&V.tagName.toLowerCase()!=="script"&&V.tagName.toLowerCase()!=="style"&&!["mini-toolbar","resizer-handle","page-resize-handle"].includes(V.id)&&!V.querySelector("parsererror"))),L.length===0&&f.body.innerHTML.trim()!==""){const V=f.body.cloneNode(!0);V.querySelectorAll("script, style, #mini-toolbar, #resizer-handle, #page-resize-handle").forEach(k=>k.remove()),V.innerHTML.trim()!==""&&(L=[f.body])}if(L.length===0)throw new Error(u("errors.slideElementNotFound"));const I=L.find(V=>V.offsetWidth>0&&V.offsetHeight>0),W="AISTUDIO_CUSTOM_LAYOUT";if(I){const V=I.offsetWidth,k=I.offsetHeight;M.defineLayout({name:W,width:V*r/96,height:k*r/96})}else console.warn("No visible slides found, using default 1280x720 presentation size."),M.defineLayout({name:W,width:1280*r/96,height:720*r/96});M.layout=W;const B=V=>{if(!V)return!1;let k=V;for(;k&&k.nodeName.toLowerCase()!=="body";){const te=g.getComputedStyle(k);if(te.display==="none"||te.visibility==="hidden"||parseFloat(te.opacity)<.1)return!1;k=k.parentElement}return!0},ae=V=>["left","right","center","justify"].includes(V)?V:V==="start"?"left":V==="end"?"right":"left";for(let V=0;V<L.length;V++){const k=L[V],te=10+V/L.length*70;if(p(u("pptxConverter.slideProcess",{current:V+1,total:L.length}),te),k.offsetWidth<=0||k.offsetHeight<=0)continue;const F=k.getBoundingClientRect(),re=[],Se=[],xe=[],Y=[],P=[],Ee=[],x=[],le=[],se=[],q=new Set;try{const h=Array.from(k.querySelectorAll("img")).map(async oe=>{if(B(oe)){const de=oe.getBoundingClientRect();if(de.width>0&&de.height>0&&oe.src&&!oe.src.startsWith("data:image/gif")){const be=oe.src.startsWith("data:")?oe.src:await Tg(oe.src);if(be){Y.push({data:be,x:`${(de.left-F.left)/F.width*100}%`,y:`${(de.top-F.top)/F.height*100}%`,w:`${de.width/F.width*100}%`,h:`${de.height/F.height*100}%`});const ce=oe.style.visibility;oe.style.visibility="hidden",se.push({element:oe,visibility:ce}),q.add(oe)}}}});await Promise.all(h);const S=[],z=f.createTreeWalker(k,NodeFilter.SHOW_TEXT,null);let U;for(;U=z.nextNode();){if(!((b=U.nodeValue)!=null&&b.trim()))continue;const oe=U.parentElement;if(!oe||["SCRIPT","STYLE"].includes(oe.tagName)||oe.closest("svg, table, canvas")||!B(oe))continue;const de=f.createRange();de.selectNode(U);const be=de.getBoundingClientRect();if(be.width<1||be.height<1)continue;const ce=g.getComputedStyle(oe);S.push({text:U.nodeValue.trim(),rect:be,style:ce,node:U})}S.forEach(oe=>{const de=f.createElement("span");de.style.visibility="hidden",oe.node.parentNode.insertBefore(de,oe.node),de.appendChild(oe.node),re.push(de)});const Z=g.Chart;Z&&Array.from(k.querySelectorAll("canvas")).forEach(de=>{var ce,je,Ge,Ue,Ke,at,bt;const be=Z.getChart(de);if(be&&B(de)){const Ie=de.getBoundingClientRect(),Be=be.config,tt={bar:M.ChartType.bar,line:M.ChartType.line,pie:M.ChartType.pie,doughnut:M.ChartType.doughnut,radar:M.ChartType.radar}[Be.type];if(tt){const it=Be.data.datasets.map(vt=>({name:vt.label||"Series",labels:Be.data.labels,values:vt.data}));let ut;const fl=Be.type;if(fl==="pie"||fl==="doughnut"){const vt=(ce=Be.data.datasets[0])==null?void 0:ce.backgroundColor;Array.isArray(vt)&&(ut=vt.map(Xt=>qn(Xt)))}else ut=Be.data.datasets.map(vt=>qn(vt.backgroundColor||"#4A90E2"));const kt={x:(Ie.left-F.left)*r/v,y:(Ie.top-F.top)*r/v,w:Ie.width*r/v,h:Ie.height*r/v,chartColors:ut,showLegend:((Ue=(Ge=(je=Be.options)==null?void 0:je.plugins)==null?void 0:Ge.legend)==null?void 0:Ue.display)!==!1,title:(bt=(at=(Ke=Be.options)==null?void 0:Ke.plugins)==null?void 0:at.title)==null?void 0:bt.text};Se.push({type:tt,data:it,options:kt});const hl=de.style.display;de.style.display="none",le.push({element:de,display:hl})}}});const ne=Array.from(k.querySelectorAll("table"));for(const oe of ne){if(!B(oe))continue;const de=oe.getBoundingClientRect(),be=[],ce=Array.from(oe.querySelectorAll("tr"));for(const Ue of ce){const Ke=[],at=Array.from(Ue.querySelectorAll("th, td"));for(const bt of at){const Ie=bt,Ve=Array.from(Ie.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa')).map(async De=>{if(q.has(De)||!B(De))return;const Ct=De.getBoundingClientRect();if(!(Ct.width<1||Ct.height<1))try{const At=(await E(De,{backgroundColor:null,useCORS:!0,scale:2,logging:!1,width:Ct.width,height:Ct.height+22,x:0,y:-11,scrollX:0,scrollY:0})).toDataURL("image/png");if(At){const el=Ct.height+22,Gt=Ct.top-11;x.push({data:At,x:`${(Ct.left-F.left)/F.width*100}%`,y:`${(Gt-F.top)/F.height*100}%`,w:`${Ct.width/F.width*100}%`,h:`${el/F.height*100}%`});const Vt=De.style.visibility;De.style.visibility="hidden",se.push({element:De,visibility:Vt}),q.add(De)}}catch(Ht){console.warn("테이블 셀의 아이콘을 이미지로 캡처하지 못했습니다:",De,Ht)}});await Promise.all(Ve);const tt=Ie.cloneNode(!0);tt.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa').forEach(De=>De.remove());const it=g.getComputedStyle(Ie),ut=parseFloat(it.fontSize),fl=isNaN(ut)?Math.round(12*r):Math.max(1,Math.round(ut*.75*r)+1),kt=it.backgroundColor;let hl;const vt=kt.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);!vt||vt[4]&&parseFloat(vt[4])<.1||kt==="transparent"||kt==="rgba(0, 0, 0, 0)"||(hl={color:qn(kt)});const ot=tt.innerText.trim().split(`
`).map(De=>({text:De||" ",options:{paraSpaceBefore:0,paraSpaceAfter:0}}));ot.length===0&&ot.push({text:" ",options:{paraSpaceBefore:0,paraSpaceAfter:0}});const Mt={margin:[4,0,4,0],align:ae(it.textAlign),valign:it.verticalAlign||"middle",bold:parseInt(it.fontWeight,10)>=600,italic:it.fontStyle==="italic",fontFace:y(it.fontFamily),fontSize:fl,color:qn(it.color),fill:hl,colspan:Ie.colSpan>1?Ie.colSpan:void 0,rowspan:Ie.rowSpan>1?Ie.rowSpan:void 0};Ke.push({text:ot,options:Mt})}be.push(Ke)}const je={x:`${(de.left-F.left)/F.width*100}%`,y:`${(de.top-F.top)/F.height*100}%`,w:`${de.width/F.width*100}%`};xe.push({rows:be,options:je});const Ge=oe.style.visibility;oe.style.visibility="hidden",se.push({element:oe,visibility:Ge}),q.add(oe)}const he=Array.from(k.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa')).map(async oe=>{if(q.has(oe)||!B(oe)||oe.closest("table"))return;const de=oe.getBoundingClientRect();if(!(de.width<1||de.height<1))try{const je=(await E(oe,{backgroundColor:null,useCORS:!0,scale:2,logging:!1,width:de.width,height:de.height+22,x:0,y:-11,scrollX:0,scrollY:0})).toDataURL("image/png");if(je){const Ge=de.height+22,Ue=de.top-11;x.push({data:je,x:`${(de.left-F.left)/F.width*100}%`,y:`${(Ue-F.top)/F.height*100}%`,w:`${de.width/F.width*100}%`,h:`${Ge/F.height*100}%`});const Ke=oe.style.visibility;oe.style.visibility="hidden",se.push({element:oe,visibility:Ke}),q.add(oe)}}catch(be){console.warn("Failed to capture icon as image:",oe,be)}});await Promise.all(he);const ue=Array.from(k.querySelectorAll("div, span, section, header, footer, main, article"));for(const oe of ue){if(q.has(oe)||!B(oe)||oe.closest("table, canvas, img"))continue;const de=oe,be=g.getComputedStyle(de),ce=de.getBoundingClientRect();if(ce.width<1||ce.height<1)continue;const je=F.width*F.height;if(ce.width*ce.height>je*.25)continue;const Ue=be.backgroundColor&&be.backgroundColor!=="rgba(0, 0, 0, 0)"&&be.backgroundColor!=="transparent",Ke=be.borderWidth&&parseFloat(be.borderWidth)>0;if(!Ue&&!Ke)continue;const at=Ve=>{const tt=Ve.style.visibility;Ve.style.visibility="hidden",se.push({element:Ve,visibility:tt}),q.add(Ve)},bt=Array.from(de.children).some(Ve=>{const tt=Ve;return tt.style.visibility!=="hidden"&&getComputedStyle(tt).display!=="none"}),Ie=Array.from(de.childNodes).some(Ve=>Ve.nodeType===3&&Ve.textContent.trim().length>0);if(!bt&&!Ie){const Ve={x:`${(ce.left-F.left)/F.width*100}%`,y:`${(ce.top-F.top)/F.height*100}%`,w:`${ce.width/F.width*100}%`,h:`${ce.height/F.height*100}%`,fill:Ue?{color:qn(be.backgroundColor)}:void 0};Ke&&(Ve.line={color:qn(be.borderColor),width:Math.max(.75,parseFloat(be.borderWidth)*.75)});const tt=parseFloat(be.borderRadius);let ut=be.borderRadius==="50%"||tt>=Math.min(ce.width,ce.height)/2-1?M.shapes.OVAL:M.shapes.RECTANGLE;ut===M.shapes.RECTANGLE&&tt>0&&(ut=M.shapes.ROUNDED_RECTANGLE,Ve.rectRadius=Math.min(.5,tt/Math.min(ce.width,ce.height))),Ee.push({type:ut,options:Ve}),at(de)}else try{const tt=(await E(de,{backgroundColor:null,useCORS:!0,allowTaint:!0,logging:!1,scale:2})).toDataURL("image/png");P.push({data:tt,x:`${(ce.left-F.left)/F.width*100}%`,y:`${(ce.top-F.top)/F.height*100}%`,w:`${ce.width/F.width*100}%`,h:`${ce.height/F.height*100}%`}),at(de),de.querySelectorAll("*").forEach(it=>q.add(it))}catch(Ve){console.error("복합 도형 캡처 실패:",oe,Ve)}}const pe=(await E(k,{useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,backgroundColor:null,scale:2,width:F.width,height:F.height,x:0,y:0,scrollX:0,scrollY:0})).toDataURL("image/jpeg",.92),Te=M.addSlide();Te.addImage({data:pe,x:0,y:0,w:"100%",h:"100%"}),Ee.forEach(oe=>Te.addShape(oe.type,oe.options)),P.forEach(oe=>Te.addImage(oe)),Y.forEach(oe=>Te.addImage(oe)),x.forEach(oe=>Te.addImage(oe)),xe.forEach(oe=>Te.addTable(oe.rows,oe.options)),Se.forEach(oe=>Te.addChart(oe.type,oe.data,oe.options)),S.forEach(oe=>{const{text:de,rect:be,style:ce}=oe;if(be.width<=1||be.height<=1)return;const je=parseFloat(ce.fontSize);if(isNaN(je)||je<=0)return;const Ge=parseInt(ce.fontWeight,10)>=600;let Ue=be.width*1.05;Ge&&(Ue*=1.4);const Ke=be.height*1.4;Te.addText(de,{x:`${(be.left-F.left)/F.width*100}%`,y:`${(be.top-F.top)/F.height*100}%`,w:`${Ue/F.width*100}%`,h:`${Ke/F.height*100}%`,fontSize:Math.max(1,Math.round(je*.75*r)),fontFace:y(ce.fontFamily),color:qn(ce.color),align:ae(ce.textAlign),valign:"middle",bold:Ge,italic:ce.fontStyle==="italic"})})}finally{re.forEach(_=>{var h;_.firstChild&&((h=_.parentNode)==null||h.insertBefore(_.firstChild,_)),_.remove()}),le.forEach(_=>{_.element.style.display=_.display}),se.forEach(_=>{_.element.style.visibility=_.visibility})}}return M.write("blob")}finally{A.parentNode&&f.head.removeChild(A)}},Ng=async(c,p,u)=>{var f,g;if(!((g=(f=c.current)==null?void 0:f.contentDocument)!=null&&g.body))throw new Error("미리보기를 분석할 수 없습니다.");const r=c.current.contentDocument,v=r.createElement("style");v.textContent=`
      *:hover { outline: none !important; }
      .selected-element-highlight { outline: none !important; box-shadow: none !important; }
      i[class*="fa-"], svg.svg-inline--fa {
        transform: translateY(-6px);
      }
    `,r.head.appendChild(v);try{await Ho(c.current);const{jsPDF:A}=window.jspdf,y=window.html2canvas;if(!A||!y)throw new Error("PDF 생성에 필요한 라이브러리가 로드되지 않았습니다.");const m=b=>{const E=Array.from(b.classList).find(C=>/^slide-\d+$/.test(C));return E?parseInt(E.split("-")[1],10):1/0},T=Array.from(r.querySelectorAll('.slide-item, div[class*="slide-"]')).filter(b=>Array.from(b.classList).some(E=>E==="slide-item"||/^slide-\d+$/.test(E))).sort((b,E)=>m(b)-m(E));if(T.length>1){const b=T[0],E=b.offsetWidth,C=b.offsetHeight,M=new A({orientation:E>C?"l":"p",unit:"px",format:[E,C],hotfixes:["px_scaling"]});for(let L=0;L<T.length;L++){const $=T[L],K=10+L/T.length*70;p(u("pptxConverter.slideProcess",{current:L+1,total:T.length}),K);const W=(await y($,{scale:3,useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:$.offsetWidth,height:$.offsetHeight})).toDataURL("image/jpeg",.9);L>0&&M.addPage([$.offsetWidth,$.offsetHeight],$.offsetWidth>$.offsetHeight?"l":"p"),M.addImage(W,"JPEG",0,0,$.offsetWidth,$.offsetHeight)}return M.output("blob")}else{p(u("adLoading.generating",{fileType:"PDF"}),30);const b=r.body,E=await y(b,{scale:3,useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:b.scrollWidth,height:b.scrollHeight});p(u("adLoading.generating",{fileType:"PDF"}),70);const C=E.toDataURL("image/jpeg",.9),M=b.scrollWidth,L=b.scrollHeight,$=new A({orientation:M>L?"l":"p",unit:"px",format:[M,L],hotfixes:["px_scaling"]});return $.addImage(C,"JPEG",0,0,M,L),$.output("blob")}}finally{v.parentNode&&r.head.removeChild(v)}},Eg=()=>{try{return localStorage.getItem("editor-language")==="en"?"en":"ko"}catch{return"ko"}},zg=()=>Eg()==="en"?"BKSOFTEditor":"이지업에디터",Lo=c=>String(c).padStart(2,"0"),Mg=()=>{const c=new Date;return`${c.getFullYear()}${Lo(c.getMonth()+1)}${Lo(c.getDate())}_${Lo(c.getHours())}${Lo(c.getMinutes())}`},Do=c=>`${zg()}_${Mg()}.${c}`,Ag=(c,p)=>{const u=c instanceof Blob?URL.createObjectURL(c):c,r=document.createElement("a");r.href=u,r.download=p,document.body.appendChild(r),r.click(),document.body.removeChild(r),c instanceof Blob&&URL.revokeObjectURL(u)},Lg=({htmlCode:c,cssCode:p,jsCode:u,previewIframeRef:r,setAdLoadingState:v,blobUrlMap:f,t:g})=>{const A=(C,M,L)=>async()=>{const K=Date.now();v({isLoading:!0,progress:0,message:g("adLoading.preparing"),operationType:"Download",fileType:M});let I=!1,W=null,B=null,ae=null,V=0;C((F,re)=>{v(Se=>({...Se,message:F,progress:re?Math.min(90,re):Se.progress}))}).then(F=>{W=F}).catch(F=>{ae=F}).finally(()=>{I=!0,V=Date.now(),v(F=>({...F,progress:Math.max(F.progress,90),message:g("adLoading.finalizing")}))});const te=new Promise(F=>setTimeout(F,1e4));B=window.setInterval(()=>{if(I){const F=K+1e4-V;if(F>0){const re=Date.now()-V,xe=90+Math.min(1,re/F)*9;v(Y=>({...Y,progress:Math.min(99,xe)}))}else v(re=>({...re,progress:99}))}else{const F=Date.now()-K,re=Math.min(90,F/1e4*100);v(Se=>({...Se,progress:Math.max(Se.progress,re)}))}},100);try{if(await te,await new Promise(F=>{const re=()=>{I?F():setTimeout(re,100)};re()}),B&&clearInterval(B),ae)throw console.error(`${M} generation failed:`,ae),alert(ae.message),ae;W&&Ag(W,L),v(F=>({...F,progress:100,message:g("adLoading.downloadComplete")})),setTimeout(()=>{v({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})},2e3)}catch{B&&clearInterval(B),v({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})}},y=()=>{var W,B,ae,V,k;const M=new DOMParser().parseFromString(c,"text/html");M.querySelectorAll('img[src^="blob:"]').forEach(te=>{const F=te,re=f[F.src];re?F.src=re:console.warn(`Could not find a base64 replacement for blob URL: ${F.src}`)}),M.querySelectorAll('[style*="blob:"]').forEach(te=>{const F=te;let re=F.getAttribute("style");re&&((re.match(/blob:[^"';)]+/g)||[]).forEach(xe=>{const Y=f[xe];Y&&(re=re.replace(xe,Y))}),F.setAttribute("style",re))});let L=M.querySelector('meta[name="viewport"]');L||(L=document.createElement("meta"),L.setAttribute("name","viewport"),L.setAttribute("content","width=device-width, initial-scale=1.0"),M.head.prepend(L));let $=M.querySelector("meta[charset]");$||($=document.createElement("meta"),$.setAttribute("charset","UTF-8"),M.head.prepend($));const I=`${p}


        /* Animation Keyframes */
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
        }
        /* Animation Classes */
        .anim-fade-in {
            animation-name: fadeIn;
            animation-fill-mode: forwards;
            animation-timing-function: ease-out;
        }
        .anim-slide-up {
            animation-name: slideUp;
            animation-fill-mode: forwards;
            animation-timing-function: ease-out;
        }
        .anim-slide-in-left {
            animation-name: slideInLeft;
            animation-fill-mode: forwards;
            animation-timing-function: ease-out;
        }
    `;if(I.trim()){const te=document.createElement("style");te.textContent=I,M.head.appendChild(te)}if(u.trim()){const te=document.createElement("script");te.textContent=u,M.body.appendChild(te)}return M.querySelectorAll(".selected-element-highlight").forEach(te=>te.classList.remove("selected-element-highlight")),(W=M.getElementById("editor-script"))==null||W.remove(),(B=M.getElementById("editor-style"))==null||B.remove(),(ae=M.getElementById("global-text-visibility-style"))==null||ae.remove(),(V=M.getElementById("user-styles"))==null||V.remove(),(k=M.getElementById("user-script"))==null||k.remove(),`<!DOCTYPE html>
${M.documentElement.outerHTML}`},m=A(async C=>{C(g("adLoading.generating",{fileType:"HTML"}),30);const M=y(),L=new Blob([M],{type:"text/html;charset=utf-8"});return C(g("adLoading.generating",{fileType:"HTML"}),80),L},"HTML",Do("html")),T=A(async C=>await jg(r,(M,L)=>C(M,L),g),"PPTX",Do("pptx")),b=A(async C=>await Ng(r,(M,L)=>C(M,L),g),"PDF",Do("pdf")),E=A(async C=>{var $,K;if(!((K=($=r.current)==null?void 0:$.contentDocument)!=null&&K.body))throw new Error("미리보기를 분석할 수 없습니다.");C(g("adLoading.generating",{fileType:"Image"}),20);const M=r.current.contentDocument,L=M.createElement("style");L.textContent=`
      *:hover { outline: none !important; }
      .selected-element-highlight { outline: none !important; box-shadow: none !important; }
      i[class*="fa-"], svg.svg-inline--fa {
        transform: translateY(-7px);
      }
    `;try{M.head.appendChild(L),await Ho(r.current);const I=window.html2canvas;if(!I)throw new Error(g("errors.imageLibrary"));C(g("adLoading.generating",{fileType:"Image"}),50);const W=r.current.contentDocument.body,B=await I(W,{useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:W.scrollWidth,height:W.scrollHeight});return C(g("adLoading.generating",{fileType:"Image"}),80),B.toDataURL("image/png")}finally{L.parentNode&&M.head.removeChild(L)}},"Image",Do("png"));return{handleDownloadHTML:m,handleDownloadPPTX:T,handleDownloadPDF:b,handleDownloadImage:E}},Wr=c=>{if(!c)return null;const p={...c};return p.backgroundColor=ko(c.backgroundColor),p.color=ko(c.color),p.borderColor=ko(c.borderColor),c.fontFamily&&(p.fontFamily=c.fontFamily.split(",")[0].replace(/['"]/g,"").trim()),p},Dg=({handleUpdateText:c,handleStylesUpdate:p,handleMultipleStylesUpdate:u,updateHtmlDOM:r,handleDuplicateElement:v,handleDeleteElement:f,handleUndo:g,handleRedo:A,setSelectedElements:y,setBodyBgColor:m,setIsControlsVisible:T,setPageWidth:b,setPageHeight:E,setScrollToLine:C,setLastActiveSlideSelector:M,handleElementDrop:L,setIsPageSizeDefined:$})=>{N.useEffect(()=>{const K=I=>{const{type:W,payload:B}=I.data;switch(W){case"element-select":{const k=Wr(B.info);y(k?[k]:[]),B.slideSelector&&M(B.slideSelector),k!=null&&k.lineNumber?C(k.lineNumber):C(null),k&&T(!0),B.bodyBg&&m(ko(B.bodyBg));break}case"elements-multiselect":{const k=B.infos.map(Wr).filter(Boolean);y(k),k.length>0&&T(!0);break}case"element-toggle-select":{const k=Wr(B.info);if(!k)break;B.slideSelector&&M(B.slideSelector),y(te=>{const F=te.findIndex(re=>re.id===k.id);return F>-1?[...te.slice(0,F),...te.slice(F+1)]:[...te,k]});break}case"element-text-update":c(B.selector,B.newHtml);break;case"element-styles-update":p(B.selector,B.styles);break;case"elements-styles-update":u(B.updates);break;case"page-dimensions-init":typeof B.width=="number"&&b(B.width),typeof B.height=="number"&&E(B.height);break;case"page-resize-end":const{width:ae,height:V}=B;b(ae),E(V),r(k=>{const te=k.querySelector(".slide-container");te&&(te.style.width=`${ae}px`,te.style.height=`${V}px`)});break;case"duplicate-element":v(B.selector,B.rect);break;case"delete-element":f();break;case"element-drop":L(B.draggedSelector,B.targetContainerSelector,B.dropIndex);break;case"undo":g();break;case"redo":A();break;case"force-deselect":y([]);break;case"page-info":$(B.isSizeDefined);break;case"content-size-response":typeof B.width=="number"&&B.width>0&&b(B.width),typeof B.height=="number"&&B.height>0&&E(B.height);break}};return window.addEventListener("message",K),()=>window.removeEventListener("message",K)},[c,p,u,r,v,f,g,A,y,m,T,b,E,C,M,L,$])},kg=`
<div id="pc-top-bar">
    <div class="pc-group">
      <span class="pc-label">뷰포트</span>
      <button id="pc-desktop-btn" title="데스크탑 (1440x900)">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
      </button>
      <button id="pc-tablet-btn" title="태블릿 (768x1024)">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
      </button>
      <button id="pc-mobile-btn" title="모바일 (375x812)">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
      </button>
    </div>
    <div class="pc-separator"></div>
    <div class="pc-group">
      <span class="pc-label">보기</span>
      <button id="pc-fullscreen-btn" title="전체 화면">
        <svg id="pc-fullscreen-enter-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
        <svg id="pc-fullscreen-exit-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: none;"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path></svg>
      </button>
      <button id="pc-print-btn" title="인쇄 미리보기">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
      </button>
    </div>
    <div class="pc-separator" id="pc-slide-controls-separator" style="display: none;"></div>
    <div class="pc-group" id="pc-slide-nav-group" style="display: none;">
      <button id="pc-prev-slide-nav-btn" title="이전 슬라이드">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <span id="pc-slide-counter"></span>
      <button id="pc-next-slide-nav-btn" title="다음 슬라이드">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    </div>
    <div class="pc-group pc-presentation-group" id="pc-presentation-group" style="display: none;">
       <button id="pc-presentation-btn" title="프레젠테이션 시작">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        <span>발표 시작</span>
      </button>
    </div>
</div>
<div id="pc-on-screen-nav" class="pc-on-screen-nav">
  <button id="pc-prev-slide" title="이전 슬라이드 (←)">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </button>
  <button id="pc-exit-presentation" title="프레젠테이션 종료 (Esc)">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"></path></svg>
  </button>
  <button id="pc-next-slide" title="다음 슬라이드 (→)">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </button>
</div>
`,Hg=`
:root {
  --pc-bg-color: rgba(255, 255, 255, 0.9);
  --pc-text-color: #374151;
  --pc-border-color: #e5e7eb;
  --pc-shadow: 0 4px 12px rgba(0,0,0,0.1);
  --pc-accent-color: #3b82f6;
}
@supports (backdrop-filter: blur(10px)) {
  :root {
    --pc-bg-color: rgba(255, 255, 255, 0.8);
  }
}

body {
  padding-top: 60px; /* Make space for the top bar */
}
body .slide-container {
  padding-top: 0;
}

#pc-top-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background-color: var(--pc-bg-color);
  border-bottom: 1px solid var(--pc-border-color);
  box-shadow: var(--pc-shadow);
  z-index: 9999;
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 16px;
  backdrop-filter: blur(10px);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: var(--pc-text-color);
}

.pc-group {
  display: flex;
  align-items: center;
  gap: 4px;
}

.pc-group .pc-label {
  font-size: 12px;
  font-weight: 500;
  margin-right: 8px;
  color: #6b7280;
  white-space: nowrap;
}

.pc-group button {
  width: 38px;
  height: 38px;
  background-color: transparent;
  border: none;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  color: var(--pc-text-color);
}
.pc-group button:hover {
  background-color: rgba(0,0,0,0.05);
}
.pc-group button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background-color: transparent;
}


.pc-separator {
  width: 1px;
  height: 28px;
  background-color: var(--pc-border-color);
}

#pc-slide-counter {
  font-size: 14px;
  font-weight: 500;
  color: #4b5563;
  padding: 0 4px;
  min-width: 50px;
  text-align: center;
}

.pc-presentation-group button {
  width: auto;
  padding: 0 12px;
  gap: 6px;
  background-color: #f3f4f6;
  border: 1px solid #e5e7eb;
}
.pc-presentation-group button:hover {
  background-color: #e5e7eb;
}
.pc-presentation-group button span {
  font-size: 13px;
  font-weight: 500;
}

/* Slide-by-slide view */
body.pc-slide-view-active {
    display: flex;
    min-height: 100vh;
    align-items: center;
    justify-content: center;
    flex-direction: column;
}
body.pc-slide-view-active .slide-container {
    padding: 0 !important;
    width: auto !important; /* Allow container to shrink-wrap the slide */
}
body.pc-slide-view-active .slide-item, body.pc-slide-view-active [class*="slide-"] {
    display: none;
}
body.pc-slide-view-active .pc-active-slide {
    display: block !important;
}

/* Presentation Mode Styles */
html.pc-presentation-active, body.pc-presentation-active {
    height: 100% !important;
    width: 100% !important;
    overflow: hidden !important;
    margin: 0;
    padding: 0 !important;
    background-color: #222;
}
body.pc-presentation-active #pc-top-bar {
    display: none !important;
}
body.pc-presentation-active .slide-container {
    width: 100% !important;
    height: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
    gap: 0 !important;
    position: relative;
    display: block; /* Override flex */
}
/* Hide all slides by default, but keep them in the layout tree for size calculations */
body.pc-presentation-active .slide-container > * {
    visibility: hidden;
}
/* Show and style only the active slide */
body.pc-presentation-active .pc-active-presentation-slide {
    visibility: visible !important;
    display: block !important;
    position: absolute !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) scale(var(--slide-scale, 1));
    transform-origin: center center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.pc-on-screen-nav {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10001;
  display: none;
  align-items: center;
  gap: 8px;
  background-color: var(--pc-bg-color);
  border: 1px solid var(--pc-border-color);
  border-radius: 24px;
  padding: 8px;
  box-shadow: var(--pc-shadow);
  backdrop-filter: blur(10px);
}
body.pc-presentation-active .pc-on-screen-nav {
  display: flex;
}
.pc-on-screen-nav button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  color: var(--pc-text-color);
}
.pc-on-screen-nav button:hover {
  background-color: rgba(0,0,0,0.05);
}


/* Print styles */
@media print {
  body {
    padding-top: 0 !important;
    background-color: #fff !important;
  }
  #pc-top-bar, #pc-on-screen-nav {
    display: none !important;
  }
  @page {
    size: auto;
    margin: 0mm;
  }
  html, body {
      width: 100%;
      height: auto;
      overflow: visible !important;
  }
  .slide-container {
    display: block !important;
    padding: 0 !important;
    margin: 0 !important;
    width: auto !important;
    height: auto !important;
    gap: 0 !important;
  }
  .slide-item, [class*="slide-"] {
    page-break-after: always;
    page-break-inside: avoid;
    box-shadow: none !important;
    border: none !important;
    display: block !important;
    overflow: hidden !important;
    /* We don't force width/height, let the browser scale to fit the page */
  }
  .slide-item:last-child, [class*="slide-"]:last-child {
    page-break-after: avoid;
  }
}
`,Rg=`
document.addEventListener('DOMContentLoaded', () => {
    // Top Bar Controls
    const topBar = document.getElementById('pc-top-bar');
    const desktopBtn = document.getElementById('pc-desktop-btn');
    const tabletBtn = document.getElementById('pc-tablet-btn');
    const mobileBtn = document.getElementById('pc-mobile-btn');
    
    const fullscreenBtn = document.getElementById('pc-fullscreen-btn');
    const fullscreenEnterIcon = document.getElementById('pc-fullscreen-enter-icon');
    const fullscreenExitIcon = document.getElementById('pc-fullscreen-exit-icon');
    const printBtn = document.getElementById('pc-print-btn');

    // Slide Navigation (One-by-one view)
    const slideControlsSeparator = document.getElementById('pc-slide-controls-separator');
    const slideNavGroup = document.getElementById('pc-slide-nav-group');
    const prevSlideNavBtn = document.getElementById('pc-prev-slide-nav-btn');
    const nextSlideNavBtn = document.getElementById('pc-next-slide-nav-btn');
    const slideCounter = document.getElementById('pc-slide-counter');

    // Immersive Presentation Mode
    const presentationGroup = document.getElementById('pc-presentation-group');
    const presentationBtn = document.getElementById('pc-presentation-btn');
    const onScreenNav = document.getElementById('pc-on-screen-nav');
    const prevSlideBtn = document.getElementById('pc-prev-slide');
    const nextSlideBtn = document.getElementById('pc-next-slide');
    const exitPresentationBtn = document.getElementById('pc-exit-presentation');

    let isPresentationMode = false;
    let isSlideViewMode = false;
    let slides = [];
    let currentSlideIndex = 0;

    // --- FUNCTION DEFINITIONS ---

    const resizeWindow = (width, height) => window.resizeTo(width, height);
    
    const getSlides = () => {
        return Array.from(document.querySelectorAll('.slide-item, [class*="slide-"]'))
                    .filter(el => !el.classList.contains('slide-container'));
    };

    const updateSlideCounter = () => {
        if (slides.length > 0) {
            slideCounter.textContent = \`\${currentSlideIndex + 1} / \${slides.length}\`;
            prevSlideNavBtn.disabled = currentSlideIndex === 0;
            nextSlideNavBtn.disabled = currentSlideIndex === slides.length - 1;
        }
    };
    
    const changeSlide = (newIndex) => {
        if (newIndex < 0 || newIndex >= slides.length) return;

        if (!isSlideViewMode) {
            isSlideViewMode = true;
            document.body.classList.add('pc-slide-view-active');
        }

        slides.forEach((slide, idx) => {
            slide.classList.toggle('pc-active-slide', idx === newIndex);
        });

        currentSlideIndex = newIndex;
        updateSlideCounter();
    };
    
    const scrollToSlideForPresentation = (index) => {
        if (index >= 0 && index < slides.length) {
            slides.forEach((slide, idx) => {
                const isActive = idx === index;
                slide.classList.toggle('pc-active-presentation-slide', isActive);
                if (isActive) {
                    const slideWidth = slide.offsetWidth;
                    const slideHeight = slide.offsetHeight;
                    const viewportWidth = window.innerWidth;
                    const viewportHeight = window.innerHeight;
                    
                    const scaleX = viewportWidth / slideWidth;
                    const scaleY = viewportHeight / slideHeight;
                    const scale = Math.min(scaleX, scaleY) * 0.95; 

                    slide.style.setProperty('--slide-scale', scale);
                }
            });
            currentSlideIndex = index;
        }
    };
    
    const exitPresentationMode = () => {
        isPresentationMode = false;
        document.documentElement.classList.remove('pc-presentation-active');
        document.body.classList.remove('pc-presentation-active');
        slides.forEach(slide => {
            slide.classList.remove('pc-active-presentation-slide');
            slide.style.removeProperty('--slide-scale');
        });
        window.removeEventListener('keydown', handlePresentationKeys);
    };

    const handlePresentationKeys = (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            scrollToSlideForPresentation(currentSlideIndex + 1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollToSlideForPresentation(currentSlideIndex - 1);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            exitPresentationMode();
        }
    };
    
    const enterPresentationMode = () => {
        if (slides.length < 1) return;

        if (isSlideViewMode) {
            isSlideViewMode = false;
            document.body.classList.remove('pc-slide-view-active');
            slides.forEach(s => s.classList.remove('pc-active-slide'));
        }

        isPresentationMode = true;
        document.documentElement.classList.add('pc-presentation-active');
        document.body.classList.add('pc-presentation-active');
        
        let startingSlideIndex = currentSlideIndex;
        if (!document.body.classList.contains('pc-slide-view-active')) {
            let maxVisibility = -1;
            slides.forEach((slide, index) => {
                const rect = slide.getBoundingClientRect();
                const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
                if (visibleHeight > maxVisibility) {
                    maxVisibility = visibleHeight;
                    startingSlideIndex = index;
                }
            });
        }
        
        scrollToSlideForPresentation(startingSlideIndex);
        window.addEventListener('keydown', handlePresentationKeys);
    };

    const setupSlideControls = () => {
        slides = getSlides();
        if (slides.length > 1) {
            presentationGroup.style.display = 'flex';
            slideNavGroup.style.display = 'flex';
            slideControlsSeparator.style.display = 'block';
            updateSlideCounter();
        } else {
            presentationGroup.style.display = 'none';
            slideNavGroup.style.display = 'none';
            slideControlsSeparator.style.display = 'none';
        }
    };

    // --- EVENT LISTENERS ---
    desktopBtn.addEventListener('click', () => resizeWindow(1440, 900));
    tabletBtn.addEventListener('click', () => resizeWindow(768, 1024));
    mobileBtn.addEventListener('click', () => resizeWindow(375, 812));

    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => console.error('Fullscreen request failed:', err));
        } else {
            document.exitFullscreen();
        }
    });

    document.addEventListener('fullscreenchange', () => {
        const isFullscreen = !!document.fullscreenElement;
        fullscreenEnterIcon.style.display = isFullscreen ? 'none' : 'block';
        fullscreenExitIcon.style.display = isFullscreen ? 'block' : 'none';
    });

    printBtn.addEventListener('click', () => window.print());

    prevSlideNavBtn.addEventListener('click', () => changeSlide(currentSlideIndex - 1));
    nextSlideNavBtn.addEventListener('click', () => changeSlide(currentSlideIndex + 1));

    presentationBtn.addEventListener('click', enterPresentationMode);
    exitPresentationBtn.addEventListener('click', exitPresentationMode);
    prevSlideBtn.addEventListener('click', () => scrollToSlideForPresentation(currentSlideIndex - 1));
    nextSlideBtn.addEventListener('click', () => scrollToSlideForPresentation(currentSlideIndex + 1));
    
    // --- INITIAL SETUP ---
    setupSlideControls();
    
    const observer = new MutationObserver(setupSlideControls);
    observer.observe(document.body, { childList: true, subtree: true });
});
`,Bg=({htmlCode:c,cssCode:p,jsCode:u,blobUrlMap:r,pageWidth:v,pageHeight:f})=>{const g=()=>{var $,K,I,W,B;const m=new DOMParser().parseFromString(c,"text/html");m.querySelectorAll('img[src^="blob:"]').forEach(ae=>{const V=ae,k=r[V.src];k?V.src=k:console.warn(`Could not find a base64 replacement for blob URL: ${V.src}`)}),m.querySelectorAll('[style*="blob:"]').forEach(ae=>{const V=ae;let k=V.getAttribute("style");k&&((k.match(/blob:[^"';)]+/g)||[]).forEach(F=>{const re=r[F];re&&(k=k.replace(F,re))}),V.setAttribute("style",k))});let T=m.querySelector('meta[name="viewport"]');T||(T=document.createElement("meta"),T.setAttribute("name","viewport"),T.setAttribute("content","width=device-width, initial-scale=1.0"),m.head.prepend(T));let b=m.querySelector("meta[charset]");b||(b=document.createElement("meta"),b.setAttribute("charset","UTF-8"),m.head.prepend(b));const C=`${p}


        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        .anim-fade-in { animation-name: fadeIn; animation-fill-mode: forwards; animation-timing-function: ease-out; }
        .anim-slide-up { animation-name: slideUp; animation-fill-mode: forwards; animation-timing-function: ease-out; }
        .anim-slide-in-left { animation-name: slideInLeft; animation-fill-mode: forwards; animation-timing-function: ease-out; }
    `;if(C.trim()){const ae=document.createElement("style");ae.textContent=C,m.head.appendChild(ae)}if(u.trim()){const ae=document.createElement("script");ae.textContent=u,m.body.appendChild(ae)}m.querySelectorAll(".selected-element-highlight").forEach(ae=>ae.classList.remove("selected-element-highlight")),($=m.getElementById("editor-script"))==null||$.remove(),(K=m.getElementById("editor-style"))==null||K.remove(),(I=m.getElementById("global-text-visibility-style"))==null||I.remove(),(W=m.getElementById("user-styles"))==null||W.remove(),(B=m.getElementById("user-script"))==null||B.remove();const M=m.createElement("style");M.id="preview-controls-style",M.textContent=Hg,m.head.appendChild(M),m.body.insertAdjacentHTML("beforeend",kg);const L=m.createElement("script");return L.id="preview-controls-script",L.textContent=Rg,m.body.appendChild(L),`<!DOCTYPE html>
${m.documentElement.outerHTML}`};return{handleOpenInNewWindow:()=>{const y=g(),T=new DOMParser().parseFromString(y,"text/html"),b=T.createElement("style");b.textContent=`
      /* Enable scrolling for new tab preview */
      html, body {
        overflow: auto !important;
        height: auto !important;
      }
    `,T.head.appendChild(b);const E=`<!DOCTYPE html>
${T.documentElement.outerHTML}`,C=new Blob([E],{type:"text/html;charset=utf-8"}),M=URL.createObjectURL(C),L=v,$=f,K=(window.screen.width-L)/2,I=(window.screen.height-$)/2,W=`width=${L},height=${$},top=${I},left=${K},scrollbars=yes,resizable=yes`;window.open(M,"_blank",W)}}},Og=["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"],_g=["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"],Ug=["https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.min.js","https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.min.js"],qg=["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"],Fg=["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js","https://cdn.jsdelivr.net/npm/pdfjs-dist@2.16.105/build/pdf.min.js"],Yg=["https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"],Xg={header:{title:"라이브 HTML 스튜디오",languageChange:"언어 변경",languageToggleTooltip:"영어/한국어 전환",manual:"설명서",layers:"레이어",extractText:"문자추출",newFile:"새 파일",import:"불러오기",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"미리보기 크기 조정",previewScale:"미리보기 확대/축소",editControls:"편집",showAllText:"모든 텍스트 표시",hideAllText:"모든 텍스트 숨기기",splitView:"HTML + 미리보기",editorView:"HTML",previewView:"미리보기",newTabView:"새탭미리보기",download:"다운로드",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX 다운로드 (로딩 중...)",downloadPptxError:"PPTX 다운로드 (오류)",downloadPdfLoading:"PDF 다운로드 (로딩 중...)",downloadPdfError:"PDF 다운로드 (오류)"},controls:{history:{title:"작업 내역",undo:"실행 취소",redo:"다시 실행"},pageSize:{title:"페이지 크기",width:"W",height:"H",apply:"적용"},insert:{title:"삽입",layoutBox:"레이아웃 박스",text:"텍스트",button:"기본 버튼",loginForm:"로그인 폼",table:"표",chart:"차트",image:"이미지",video:"동영상",icon:"아이콘",shape:"도형"},interaction:{title:"인터랙션",hoverEdit:"호버 효과 편집"},alignment:{title:"정렬",left:"왼쪽 맞춤",center:"가운데 맞춤",right:"오른쪽 맞춤"},layout:{title:"레이아웃",zIndex:"Z-Index",position:"위치 기준",positions:{static:"기본",relative:"맞춤",absolute:"자유형",fixed:"고정",sticky:"스티키"}},format:{title:"서식",font:"글꼴",fontSize:"글꼴 크기",selectFontSize:"글꼴 크기 선택",color:"글자 색",bold:"굵게",italic:"기울임꼴",underline:"밑줄",strikethrough:"취소선",link:"링크 삽입/편집",alignLeft:"왼쪽 정렬",alignCenter:"가운데 정렬",alignRight:"오른쪽 정렬",alignTop:"위쪽 정렬",alignMiddle:"중간 정렬",alignBottom:"아래쪽 정렬",lineHeight:"줄 간격"},background:{title:"배경",elementBg:"요소 배경색",pageBg:"페이지 배경색"},multiSelect:{title:"다중 선택",mode:"다중 선택 모드"},spacing:{title:"간격",marginPadding:"여백 편집"},effects:{title:"크기 및 효과"},style:{title:"꾸미기",border:"테두리:",corner:"모서리:",borderColor:"테두리 색",borderStyles:{solid:"실선",dashed:"파선",dotted:"점선",double:"이중선",groove:"홈 파인",ridge:"융기",inset:"안쪽",outset:"바깥쪽",none:"없음"}},buttonStyle:{title:"버튼 스타일",presets:{basic:"기본",outline:"외곽선",text:"텍스트"}},shadow:{title:"그림자",presets:{none:"없음",sm:"작게",md:"중간",lg:"크게"}},animation:{title:"애니메이션",presets:{fadeIn:"나타나기",slideUp:"올라오기",slideInLeft:"왼쪽에서",slideDown:"위쪽에서",slideInRight:"오른쪽에서",remove:"애니메이션 제거"}},speed:{title:"속도",duration:"애니메이션 속도 (초)",slower:"더 느리게",faster:"더 빠르게"},distance:{title:"진입 거리",pixels:"픽셀",more:"더 멀리",less:"더 가깝게"}},editor:{clearCode:"전체 {{tab}} 코드 삭제",clearCodeShort:"전체코드삭제"},layers:{title:"레이어",show:"보이기",hide:"숨기기",empty:"표시할 레이어가 없습니다."},adLoading:{titleDownload:"작업 처리 중",titleImport:"파일 변환 중",preparing:"다운로드 준비 중...",generating:"{{fileType}} 파일 생성 중...",finalizing:"최종 확인 중... 잠시만 기다려 주세요.",almostDone:"거의 완료되었습니다!",downloadComplete:"변환 완료되어 다운로드완료 되었습니다.",footerDownload:"광고가 표시되는 동안 다운로드가 백그라운드에서 준비됩니다.",footerImport:"광고가 표시되는 동안 파일 변환이 백그라운드에서 준비됩니다."},importLoading:{complete:"변환이 완료 되었습니다."},loading:{pdf:"PDF 파일 변환 중...",pptx:"PPTX 파일 변환 중...",imageImport:"이미지 파일 불러오는 중...",pdfAnalysis:"PDF 파일을 분석하는 중...",pdfPage:"페이지 {{current}}/{{total}} 변환 중...",pptxAnalysis:"PPTX 파일 분석 중...",pptxGenerate:"PPTX 파일 생성 중...",pdfGenerate:"PDF 파일 생성 중...",imageGenerate:"이미지 생성 중..."},errors:{unknown:"알 수 없는 오류가 발생했습니다.",pdfLibrary:"PDF 라이브러리를 로드할 수 없습니다. 잠시 후 다시 시도해주세요.",pdfProcess:"PDF 처리 실패: {{message}}",pptxProcess:"PPTX 처리 실패: {{message}}",pptxGenerate:`PPTX 생성에 실패했습니다:
{{message}}`,pdfGenerate:`PDF 생성에 실패했습니다:
{{message}}`,imageLibrary:"Image generation library not loaded.",imageDownload:"이미지 다운로드에 실패했습니다.",imageProcessError:"이미지 파일 처리 중 오류가 발생했습니다.",slideElementNotFound:"PPTX로 변환할 슬라이드 요소를 찾을 수 없습니다. (예: <div class='slide-1'>, <div class='slide-item'>, 또는 <div class='slide-container'>)",ocrPreviewError:"미리보기 내용을 찾을 수 없어 텍스트를 추출할 수 없습니다.",ocrLibraryError:"텍스트 추출 라이브러리(Tesseract, Canvas)를 로드하지 못했습니다.",ocrProcessError:"텍스트 추출 과정에서 오류가 발생했습니다."},ocr:{title:"텍스트 추출 결과",loading:"이미지에서 텍스트를 추출하는 중입니다...",copy:"클립보드로 복사",copied:"복사됨!",noTextFound:"추출할 수 있는 텍스트를 찾지 못했습니다."},pptxConverter:{slideProcess:"슬라이드 {{current}}/{{total}} 변환 중..."},manual:{title:"라이브 HTML 편집기 사용 설명서",intro:"소개",layout:"화면 구성",gettingStarted:"시작하기",coreFeatures:"핵심 편집 기능",controlsGuide:"컨트롤 패널 상세 가이드",advanced:"고급 기능",shortcuts:"단축키"},newFilePopover:{title:"템플릿으로 시작하기",customSize:"사용자 지정 크기",create:"생성"},templates:{blankCanvas:{name:"빈 캔버스",description:"1280x720px",content:'<h1 style="font-family: sans-serif; color: #333;">여기에 콘텐츠를 추가하세요</h1>'},presentation:{name:"프레젠테이션 (16:9)",description:"1280x720px",content:'<div style="width: 90%; text-align: center;"><h1 style="font-family: sans-serif; font-size: 48px; color: #333;">제목 슬라이드</h1><p style="font-family: sans-serif; font-size: 24px; color: #666;">부제목을 입력하세요</p></div>'},a4:{name:"A4 문서 (세로)",description:"794x1123px",content:'<div style="width: 90%; padding: 40px; box-sizing: border-box; text-align: left; font-family: serif;"><h1 style="font-size: 28px;">문서 제목</h1><p style="line-height: 1.6;">문서 내용을 여기에 작성하세요.</p></div>'},mobile:{name:"모바일 화면 (세로)",description:"375x667px",content:'<div style="width: 100%; height: 100%; display: flex; flex-direction: column; font-family: sans-serif; background: #f8f9fa;"><div style="padding: 16px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center; font-weight: 500;">헤더</div><div style="flex-grow: 1; padding: 16px;">콘텐츠 영역</div></div>'},social:{name:"소셜 미디어 (1:1)",description:"1080x1080px",content:'<div style="text-align: center;"><h2 style="font-family: sans-serif; font-size: 80px; color: #333;">주목받는 콘텐츠</h2><p style="font-family: sans-serif; font-size: 32px; color: #666;">#해시태그 #라이브에디터</p></div>'},banner:{name:"웹 배너 (가로)",description:"728x90px",content:'<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: space-around; font-family: sans-serif; background: #e9ecef;"><strong style="font-size: 20px;">놀라운 제품!</strong><button style="padding: 8px 16px; font-size: 14px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">더 알아보기</button></div>'},custom:{name:"사용자 지정",description:"{{width}}x{{height}}px",content:'<h1 style="font-family: sans-serif; color: #333;">사용자 지정 캔버스</h1>'}},colorPicker:{custom:"사용자 지정..."},interactionPopover:{title:"호버 (Hover) 스타일",hoverTextColor:"Hover 글자 색",hoverBgColor:"Hover 배경 색"},linkPopover:{title:"링크 편집",urlLabel:"URL",targetLabel:"열기 방식",currentTab:"현재 탭",newTab:"새 탭",parentFrame:"부모 프레임",topFrame:"최상위 프레임",remove:"링크 제거",apply:"적용"},effectsPopover:{size:"크기",width:"너비",height:"높이",effects:"효과",opacity:"투명도",reset:"효과 초기화"},iconPopover:{search:"아이콘 검색..."},imagePopover:{title:"이미지 URL로 삽입",insert:"삽입",or:"또는",upload:"로컬 파일에서 업로드"},videoPopover:{title:"동영상 URL로 삽입",placeholder:"Youtube, Vimeo, .mp4 URL",insert:"삽입",or:"또는",upload:"로컬 파일에서 업로드"},tablePopover:{title:"표 크기 설정",rows:"행 (Rows)",cols:"열 (Columns)",insert:"삽입"},shapePopover:{title:"도형 삽입",rectangle:"사각형",circle:"원",oval:"타원",triangle:"삼각형",line:"선"},layoutPresetPopover:{title:"레이아웃 프리셋",singleBox:"단일 박스",twoCol:"2단 (50/50)",threeCol:"3단",contentSidebar:"콘텐츠+사이드바",headerFooter:"헤더/푸터",imageText:"이미지+텍스트",custom:"사용자 지정",rows:"행",cols:"열",gap:"간격",create:"생성"},chartPopover:{title:"차트 삽입",bar:"막대",line:"선",pie:"파이",doughnut:"도넛",chartTitle:"차트 제목",chartTitlePlaceholder:"예: 월별 매출",dataLabels:"데이터 라벨 (쉼표로 구분)",dataLabelsPlaceholder:"예: 1월, 2월, 3월",datasets:"데이터 계열",seriesName:"계열 {{index}} 이름",dataValues:"데이터 값",addSeries:"+ 데이터 계열 추가",removeSeries:"계열 삭제",colorTheme:"색상 테마",customColors:"사용자 지정 색상",insert:"삽입",themes:{vivid:"선명하게",pastel:"파스텔",office:"오피스",black:"블랙",primary:"원색",simple:"심플",custom:"사용자 지정"},colorN:"색상 {{index}}"},lineHeightPopover:{title:"줄 간격",default:"기본값으로"}},Na={header:{title:"Live HTML Studio",languageChange:"Language",languageToggleTooltip:"Switch to English/Korean",manual:"Manual",layers:"Layers",extractText:"OCR",newFile:"New File",import:"Import",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Adjust Preview Size",previewScale:"Preview Zoom",editControls:"Edit",showAllText:"Show All Text",hideAllText:"Hide All Text",splitView:"HTML + Preview",editorView:"HTML",previewView:"Preview",newTabView:"Preview in New Tab",download:"Download",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Download PPTX (Loading...)",downloadPptxError:"Download PPTX (Error)",downloadPdfLoading:"Download PDF (Loading...)",downloadPdfError:"Download PDF (Error)"},controls:{history:{title:"History",undo:"Undo",redo:"Redo"},pageSize:{title:"Page Size",width:"W",height:"H",apply:"Apply"},insert:{title:"Insert",layoutBox:"Layout Box",text:"Text",button:"Button",loginForm:"Login Form",table:"Table",chart:"Chart",image:"Image",video:"Video",icon:"Icon",shape:"Shape"},interaction:{title:"Interaction",hoverEdit:"Edit Hover Effects"},alignment:{title:"Alignment",left:"Align Left",center:"Align Center",right:"Align Right"},layout:{title:"Layout",zIndex:"Z-Index",position:"Position",positions:{static:"Static",relative:"Relative",absolute:"Absolute",fixed:"Fixed",sticky:"Sticky"}},format:{title:"Format",font:"Font",fontSize:"Font Size",selectFontSize:"Select Font Size",color:"Text Color",bold:"Bold",italic:"Italic",underline:"Underline",strikethrough:"Strikethrough",link:"Insert/Edit Link",alignLeft:"Align Left",alignCenter:"Align Center",alignRight:"Align Right",alignTop:"Align Top",alignMiddle:"Align Middle",alignBottom:"Align Bottom",lineHeight:"Line Height"},background:{title:"Background",elementBg:"Element Background",pageBg:"Page Background"},multiSelect:{title:"Multi-Select",mode:"Multi-Select Mode"},spacing:{title:"Spacing",marginPadding:"Edit Spacing"},effects:{title:"Size & Effects"},style:{title:"Style",border:"Border:",corner:"Corner:",borderColor:"Border Color",borderStyles:{solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Groove",ridge:"Ridge",inset:"Inset",outset:"Outset",none:"None"}},buttonStyle:{title:"Button Style",presets:{basic:"Basic",outline:"Outline",text:"Text"}},shadow:{title:"Shadow",presets:{none:"None",sm:"Small",md:"Medium",lg:"Large"}},animation:{title:"Animation",presets:{fadeIn:"Fade In",slideUp:"Slide Up",slideInLeft:"Slide In Left",slideDown:"Slide Down",slideInRight:"Slide In Right",remove:"Remove Animation"}},speed:{title:"Speed",duration:"Animation Duration (s)",slower:"Slower",faster:"Faster"},distance:{title:"Entry Distance",pixels:"pixels",more:"More",less:"Less"}},editor:{clearCode:"Clear all {{tab}} code",clearCodeShort:"Clear All"},layers:{title:"Layers",show:"Show",hide:"Hide",empty:"No layers to display."},adLoading:{titleDownload:"Processing Task",titleImport:"Converting File",preparing:"Preparing download...",generating:"Generating {{fileType}} file...",finalizing:"Finalizing... please wait.",almostDone:"Almost done!",downloadComplete:"Conversion and download complete.",footerDownload:"Download is being prepared in the background while the ad is displayed.",footerImport:"File conversion is being prepared in the background while the ad is displayed."},importLoading:{complete:"Conversion is complete."},loading:{pdf:"Converting PDF file...",pptx:"Converting PPTX file...",imageImport:"Importing image file...",pdfAnalysis:"Analyzing PDF file...",pdfPage:"Converting page {{current}}/{{total}}...",pptxAnalysis:"Analyzing PPTX file...",pptxGenerate:"Generating PPTX file...",pdfGenerate:"Generating PDF file...",imageGenerate:"Generating image..."},errors:{unknown:"An unknown error occurred.",pdfLibrary:"Could not load the PDF library. Please try again later.",pdfProcess:"PDF processing failed: {{message}}",pptxProcess:"PPTX processing failed: {{message}}",pptxGenerate:`Failed to generate PPTX:
{{message}}`,pdfGenerate:`Failed to generate PDF:
{{message}}`,imageLibrary:"Image generation library not loaded.",imageDownload:"Failed to download image.",imageProcessError:"An error occurred while processing the image file.",slideElementNotFound:"Could not find slide elements to convert to PPTX. (e.g., <div class='slide-1'>, <div class='slide-item'>, or <div class='slide-container'>)",ocrPreviewError:"Cannot extract text because the preview content could not be found.",ocrLibraryError:"Failed to load text extraction libraries (Tesseract, Canvas).",ocrProcessError:"An error occurred during the text extraction process."},ocr:{title:"Text Extraction Result",loading:"Extracting text from image...",copy:"Copy to Clipboard",copied:"Copied!",noTextFound:"Could not find any text to extract."},pptxConverter:{slideProcess:"Converting slide {{current}}/{{total}}..."},manual:{title:"Live HTML Editor Manual",intro:"Introduction",layout:"Screen Layout",gettingStarted:"Getting Started",coreFeatures:"Core Editing Features",controlsGuide:"Controls Panel Guide",advanced:"Advanced Features",shortcuts:"Keyboard Shortcuts"},newFilePopover:{title:"Start with a Template",customSize:"Custom Size",create:"Create"},templates:{blankCanvas:{name:"Blank Canvas",description:"1280x720px",content:'<h1 style="font-family: sans-serif; color: #333;">Add your content here</h1>'},presentation:{name:"Presentation (16:9)",description:"1280x720px",content:'<div style="width: 90%; text-align: center;"><h1 style="font-family: sans-serif; font-size: 48px; color: #333;">Title Slide</h1><p style="font-family: sans-serif; font-size: 24px; color: #666;">Enter your subtitle</p></div>'},a4:{name:"A4 Document (Portrait)",description:"794x1123px",content:'<div style="width: 90%; padding: 40px; box-sizing: border-box; text-align: left; font-family: serif;"><h1 style="font-size: 28px;">Document Title</h1><p style="line-height: 1.6;">Start writing your document here.</p></div>'},mobile:{name:"Mobile Screen (Portrait)",description:"375x667px",content:'<div style="width: 100%; height: 100%; display: flex; flex-direction: column; font-family: sans-serif; background: #f8f9fa;"><div style="padding: 16px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center; font-weight: 500;">Header</div><div style="flex-grow: 1; padding: 16px;">Content Area</div></div>'},social:{name:"Social Media (1:1)",description:"1080x1080px",content:'<div style="text-align: center;"><h2 style="font-family: sans-serif; font-size: 80px; color: #333;">Engaging Content</h2><p style="font-family: sans-serif; font-size: 32px; color: #666;">#hashtag #liveeditor</p></div>'},banner:{name:"Web Banner (Landscape)",description:"728x90px",content:'<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: space-around; font-family: sans-serif; background: #e9ecef;"><strong style="font-size: 20px;">Amazing Product!</strong><button style="padding: 8px 16px; font-size: 14px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Learn More</button></div>'},custom:{name:"Custom Size",description:"{{width}}x{{height}}px",content:'<h1 style="font-family: sans-serif; color: #333;">Custom Canvas</h1>'}},colorPicker:{custom:"Custom..."},interactionPopover:{title:"Hover Styles",hoverTextColor:"Hover Text Color",hoverBgColor:"Hover Background Color"},linkPopover:{title:"Edit Link",urlLabel:"URL",targetLabel:"Target",currentTab:"Current Tab",newTab:"New Tab",parentFrame:"Parent Frame",topFrame:"Top Frame",remove:"Remove Link",apply:"Apply"},effectsPopover:{size:"Size",width:"Width",height:"Height",effects:"Effects",opacity:"Opacity",reset:"Reset Effects"},iconPopover:{search:"Search icons..."},imagePopover:{title:"Insert Image by URL",insert:"Insert",or:"or",upload:"Upload from local file"},videoPopover:{title:"Insert Video by URL",placeholder:"Youtube, Vimeo, .mp4 URL",insert:"Insert",or:"or",upload:"Upload from local file"},tablePopover:{title:"Set Table Size",rows:"Rows",cols:"Columns",insert:"Insert"},shapePopover:{title:"Insert Shape",rectangle:"Rectangle",circle:"Circle",oval:"Oval",triangle:"Triangle",line:"Line"},layoutPresetPopover:{title:"Layout Presets",singleBox:"Single Box",twoCol:"2-Col (50/50)",threeCol:"3-Col",contentSidebar:"Content+Sidebar",headerFooter:"Header/Footer",imageText:"Image+Text",custom:"Custom Grid",rows:"Rows",cols:"Cols",gap:"Gap",create:"Create"},chartPopover:{title:"Insert Chart",bar:"Bar",line:"Line",pie:"Pie",doughnut:"Doughnut",chartTitle:"Chart Title",chartTitlePlaceholder:"e.g., Monthly Sales",dataLabels:"Data Labels (comma-separated)",dataLabelsPlaceholder:"e.g., Jan, Feb, Mar",datasets:"Data Series",seriesName:"Series {{index}} Name",dataValues:"Data Values",addSeries:"+ Add Data Series",removeSeries:"Remove Series",colorTheme:"Color Theme",customColors:"Custom Colors",insert:"Insert",themes:{vivid:"Vivid",pastel:"Pastel",office:"Office",black:"Black",primary:"Primary",simple:"Simple",custom:"Custom"},colorN:"Color {{index}}"},lineHeightPopover:{title:"Line Height",default:"Reset to Default"}},$r={ko:Xg,en:Na,ja:{...Na,header:{title:"ライブHTMLスタジオ",languageChange:"言語",languageToggleTooltip:"言語切替",manual:"マニュアル",layers:"レイヤー",extractText:"文字抽出",newFile:"新規ファイル",import:"インポート",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"プレビューサイズ調整",previewScale:"プレビュー拡大/縮小",editControls:"編集",showAllText:"すべてのテキストを表示",hideAllText:"すべてのテキストを非表示",splitView:"HTML + プレビュー",editorView:"HTML",previewView:"プレビュー",newTabView:"新しいタブでプレビュー",download:"ダウンロード",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX ダウンロード (読み込み中...)",downloadPptxError:"PPTX ダウンロード (エラー)",downloadPdfLoading:"PDF ダウンロード (読み込み中...)",downloadPdfError:"PDF ダウンロード (エラー)"}},zh:{...Na,header:{title:"在线 HTML 编辑器",languageChange:"语言",languageToggleTooltip:"切换语言",manual:"说明书",layers:"图层",extractText:"文字提取",newFile:"新建文件",import:"导入",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"调整预览大小",previewScale:"预览缩放",editControls:"编辑",showAllText:"显示所有文本",hideAllText:"隐藏所有文本",splitView:"HTML + 预览",editorView:"HTML",previewView:"预览",newTabView:"新标签页预览",download:"下载",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"下载 PPTX (加载中...)",downloadPptxError:"下载 PPTX (错误)",downloadPdfLoading:"下载 PDF (加载中...)",downloadPdfError:"下载 PDF (错误)"}},es:{...Na,header:{title:"Estudio HTML en vivo",languageChange:"Idioma",languageToggleTooltip:"Cambiar idioma",manual:"Manual",layers:"Capas",extractText:"Extraer texto",newFile:"Nuevo archivo",import:"Importar",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Ajustar tamaño de vista previa",previewScale:"Zoom de vista previa",editControls:"Editar",showAllText:"Mostrar todo el texto",hideAllText:"Ocultar todo el texto",splitView:"HTML + Vista previa",editorView:"HTML",previewView:"Vista previa",newTabView:"Vista previa en nueva pestaña",download:"Descargar",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Descargar PPTX (Cargando...)",downloadPptxError:"Descargar PPTX (Error)",downloadPdfLoading:"Descargar PDF (Cargando...)",downloadPdfError:"Descargar PDF (Error)"}},fr:{...Na,header:{title:"Studio HTML en direct",languageChange:"Langue",languageToggleTooltip:"Changer de langue",manual:"Manuel",layers:"Calques",extractText:"Extraire le texte",newFile:"Nouveau fichier",import:"Importer",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Ajuster la taille de l'aperçu",previewScale:"Zoom de l'aperçu",editControls:"Modifier",showAllText:"Afficher tout le texte",hideAllText:"Masquer tout le texte",splitView:"HTML + Aperçu",editorView:"HTML",previewView:"Aperçu",newTabView:"Aperçu dans un nouvel onglet",download:"Télécharger",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Télécharger PPTX (Chargement...)",downloadPptxError:"Télécharger PPTX (Erreur)",downloadPdfLoading:"Télécharger PDF (Chargement...)",downloadPdfError:"Télécharger PDF (Erreur)"}},de:{...Na,header:{title:"Live-HTML-Studio",languageChange:"Sprache",languageToggleTooltip:"Sprache wechseln",manual:"Handbuch",layers:"Ebenen",extractText:"Text extrahieren",newFile:"Neue Datei",import:"Importieren",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Vorschaugröße anpassen",previewScale:"Vorschau-Zoom",editControls:"Bearbeiten",showAllText:"Alle Texte anzeigen",hideAllText:"Alle Texte ausblenden",splitView:"HTML + Vorschau",editorView:"HTML",previewView:"Vorschau",newTabView:"Vorschau in neuem Tab",download:"Herunterladen",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX herunterladen (Lädt...)",downloadPptxError:"PPTX herunterladen (Fehler)",downloadPdfLoading:"PDF herunterladen (Lädt...)",downloadPdfError:"PDF herunterladen (Fehler)"}}},nh=(c,p)=>p.split(".").reduce((u,r)=>u&&u[r],c),Gg=()=>{const c=()=>{const g=new URLSearchParams(window.location.search).get("lang");if(g&&["ko","en","ja","zh","es","fr","de"].includes(g))return g;const A=localStorage.getItem("editor-language");return A&&["ko","en","ja","zh","es","fr","de"].includes(A)?A:"ko"},[p,u]=N.useState(c()),r=N.useCallback(f=>{u(f)},[]);N.useEffect(()=>{localStorage.setItem("editor-language",p)},[p]),N.useEffect(()=>{const f=g=>{if(g.data&&g.data.type==="changeLanguage"){const A=g.data.language;["ko","en","ja","zh","es","fr","de"].includes(A)&&u(A)}};return window.addEventListener("message",f),()=>window.removeEventListener("message",f)},[]);const v=N.useCallback((f,g)=>{const A=$r[p]||$r.en,y=$r.en;let m=nh(A,f);return m||(m=nh(y,f)),m?(g&&Object.keys(g).forEach(T=>{const b=new RegExp(`{{${T}}}`,"g");m=m.replace(b,String(g[T]))}),m):(console.warn(`Translation not found for key: ${f}`),f)},[p]);return{language:p,setLanguage:r,t:v}},Vg=({progress:c})=>{const p=Math.min(100,Math.max(0,c));return o.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2.5",children:o.jsx("div",{className:"bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out",style:{width:`${p}%`}})})},Pg=({isLoading:c,progress:p,message:u,onClose:r,operationType:v,t:f})=>{const[g]=N.useState({w:300,h:250});N.useEffect(()=>{if(!c)return;const I="https://t1.daumcdn.net/kas/static/ba.min.js";if(!document.querySelector(`script[src="${I}"]`)){const B=document.createElement("script");B.async=!0,B.src=I,document.body.appendChild(B)}},[c]);const[A,y]=N.useState(0);N.useEffect(()=>{c&&y(I=>I+1)},[c]);const m=N.useMemo(()=>`${A}-${g.w}x${g.h}`,[A,g]),T=N.useRef(null);if(N.useEffect(()=>{var V;const I=()=>{try{return window.kakaoadfit=window.kakaoadfit||{},window.kakaoadfit.cmd=window.kakaoadfit.cmd||[],window.kakaoadfit.cmd}catch{return[]}},W=()=>{try{if(T.current)for(;T.current.firstChild;)T.current.removeChild(T.current.firstChild)}catch{}};if(!c){W();return}W();try{const k=document.createElement("ins");k.className="kakao_ad_area",k.style.display="block",k.style.width=`${g.w}px`,k.style.height=`${g.h}px`,k.setAttribute("data-ad-unit","DAN-vp72ZOLWoPvVx4NP"),k.setAttribute("data-ad-width",String(g.w)),k.setAttribute("data-ad-height",String(g.h)),(V=T.current)==null||V.appendChild(k)}catch{}const B=I(),ae=setTimeout(()=>{try{console.info("[AdFit] display request",{adSize:g}),B.push(function(){try{const k=window.kakaoadfit||window.adfit;k&&k.display&&k.display()}catch(k){console.warn("[AdFit] display error",k)}})}catch{}},0);return()=>clearTimeout(ae)},[c,g,A]),!c)return null;const b=32,E=24,C=Math.max(420,g.w+b*2),M=140,L=g.h+8,K=M+L+18+E*2;return o.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm",children:o.jsxs("div",{className:"bg-white rounded-lg p-6 flex flex-col items-center shadow-2xl text-center justify-between",style:{width:`${C}px`,height:`${K}px`},children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-xl font-semibold text-gray-800 mb-2",children:f(v==="Import"?"adLoading.titleImport":"adLoading.titleDownload")}),o.jsx("p",{className:"text-md font-medium text-gray-600 mb-4 min-h-[24px]",children:u}),o.jsxs("div",{className:"w-full flex items-center gap-2",children:[o.jsx("div",{className:"flex-grow",children:o.jsx(Vg,{progress:p})}),o.jsx("span",{className:"text-sm font-semibold text-gray-700 w-10 text-right",children:`${Math.round(p)}%`})]})]}),o.jsx("div",{className:"w-full rounded-md flex items-center justify-center overflow-hidden",style:{height:g.h+8},children:o.jsx("div",{ref:T,style:{width:g.w,height:g.h}})},m),p<100&&o.jsx("p",{className:"text-xs text-gray-400",children:f(v==="Import"?"adLoading.footerImport":"adLoading.footerDownload")})]})})},Zg=()=>{const[c,p]=N.useState({}),[u,r]=N.useState([]),[v,f]=N.useState("loading"),[g,A]=N.useState("#f9f9f9"),[y,m]=N.useState(1280),[T,b]=N.useState(720),[E,C]=N.useState(!1),[M,L]=N.useState(!1),[$,K]=N.useState(null),[I,W]=N.useState(null),[B,ae]=N.useState(!0),[V,k]=N.useState(!1),[te,F]=N.useState(""),[re,Se]=N.useState(!1),[xe,Y]=N.useState({isLoading:!1,progress:0,message:"",operationType:null,fileType:null}),{language:P,setLanguage:Ee,t:x}=Gg(),le=N.useRef(null),{setHistory:se,present:q,setHtmlCode:_,setCssCode:h,setJsCode:S,handleClearCode:z,canUndo:U,canRedo:Z,handleUndo:ne,handleRedo:ie}=gg(P),he=N.useCallback(ve=>{z(ve),(ve==="html"||ve==="css")&&(b(150),m(1280))},[z,b,m]),{html:ue,css:Me,js:pe}=q,{view:Te,setView:oe,isControlsVisible:de,setIsControlsVisible:be,isPreviewSizerOpen:ce,setIsPreviewSizerOpen:je,previewScale:Ge,setPreviewScale:Ue,isGlobalTextHidden:Ke,setIsGlobalTextHidden:at,isMultiSelectMode:bt,setIsMultiSelectMode:Ie,previewSizerRef:Be}=xg(),{updateHtmlDOM:Ve,handleDeleteElement:tt,handleDuplicateElement:it,handleInsertElement:ut,handleUpdateText:fl,handleStylesUpdate:kt,handleMultipleStylesUpdate:hl,handleNumericStyleChange:vt,handleGenericStyleChange:Xt,handleTextAlignChange:ot,handleVerticalAlignChange:Mt,handleTextStyleToggle:De,handleTextColorChange:Ct,handleBgChange:Ht,handlePageSizeChange:xl,handleLinkUpdate:At,handleApplyStylePreset:el,handleAlignmentChange:Gt,handleToggleElementVisibility:Vt,handleApplyAnimation:jl,handleElementDrop:yl,handleHoverStyleChange:vn}=bg({setHistory:se,present:q,selectedElements:u,setSelectedElements:r,setBodyBgColor:A,previewIframeRef:le,pageWidth:y,pageHeight:T,setPageWidth:m,setPageHeight:b,lastActiveSlideSelector:I}),{fileInputRef:wn,handleFileOpen:$e,handleOpenClick:Lt}=Cg({setHistory:se,setSelectedElements:r,setAdLoadingState:Y,setPreviewScale:Ue,setBlobUrlMap:p,t:x}),{handleDownloadHTML:xt,handleDownloadPPTX:Fn,handleDownloadPDF:Yn,handleDownloadImage:Xn}=Lg({htmlCode:ue,cssCode:Me,jsCode:pe,previewIframeRef:le,setAdLoadingState:Y,blobUrlMap:c,t:x}),{handleOpenInNewWindow:Nl}=Bg({htmlCode:ue,cssCode:Me,jsCode:pe,blobUrlMap:c,pageWidth:y,pageHeight:T});Dg({handleUpdateText:fl,handleStylesUpdate:kt,handleMultipleStylesUpdate:hl,updateHtmlDOM:Ve,handleDuplicateElement:it,handleDeleteElement:tt,handleUndo:ne,handleRedo:ie,setSelectedElements:r,setBodyBgColor:A,setIsControlsVisible:be,setPageWidth:m,setPageHeight:b,setScrollToLine:K,setLastActiveSlideSelector:W,handleElementDrop:yl,setIsPageSizeDefined:ae}),N.useEffect(()=>{var ve,Fe;(Fe=(ve=le.current)==null?void 0:ve.contentWindow)==null||Fe.postMessage({type:"toggle-global-text",payload:{isHidden:Ke}},"*")},[Ke]),N.useEffect(()=>{var ve,Fe;(Fe=(ve=le.current)==null?void 0:ve.contentWindow)==null||Fe.postMessage({type:"set-multi-select-mode",payload:{enabled:bt}},"*")},[bt]),N.useEffect(()=>{Promise.all([ja(Og),ja(_g),ja(qg),ja(Fg),ja(Yg)]).then(()=>ja(Ug)).then(()=>{const ve=window.pdfjsLib;ve&&(ve.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js"),f("loaded")}).catch(ve=>{console.error("외부 라이브러리 로딩 최종 실패:",ve),f("error")})},[]),N.useEffect(()=>()=>{Object.keys(c).forEach(ve=>URL.revokeObjectURL(ve))},[c]),N.useEffect(()=>{const ve=Fe=>{const Bt=Fe.target;if(Bt.tagName==="INPUT"||Bt.tagName==="TEXTAREA")return;const Pl=navigator.platform.toUpperCase().includes("MAC"),vl=Pl?Fe.metaKey:Fe.ctrlKey;if(vl&&Fe.key.toLowerCase()==="z"){Fe.preventDefault(),Fe.shiftKey?ie():ne();return}!Pl&&vl&&Fe.key.toLowerCase()==="y"&&(Fe.preventDefault(),ie()),Fe.key==="Escape"&&u.length>0&&(Fe.preventDefault(),r([]))};return document.addEventListener("keydown",ve),()=>{document.removeEventListener("keydown",ve)}},[ne,ie,u]);const X=ve=>{var Fe,Bt;(Bt=(Fe=le.current)==null?void 0:Fe.contentWindow)==null||Bt.postMessage({type:"select-element-by-selector",payload:{selector:ve}},"*")},we=N.useCallback(()=>{K(null)},[]),Rt=ve=>{console.log("Creating new file from template:",ve.name,`(${ve.width}x${ve.height})`),se({past:[],present:{html:ve.html,css:ve.css||"",js:""},future:[]}),r([]),m(ve.width),b(ve.height)},Pt=N.useCallback(()=>{var ve,Fe;(Fe=(ve=le.current)==null?void 0:ve.contentWindow)==null||Fe.postMessage({type:"get-content-size"},"*")},[le]),nt=async()=>{var ve,Fe;if(!re){if(k(!0),Se(!0),F(""),!((Fe=(ve=le.current)==null?void 0:ve.contentDocument)!=null&&Fe.body)){F(x("errors.ocrPreviewError")),Se(!1);return}try{await Ho(le.current);const Bt=window.html2canvas,Pl=window.Tesseract;if(!Bt||!Pl)throw new Error(x("errors.ocrLibraryError"));const vl=le.current.contentDocument.body,za=await Bt(vl,{scale:2,useCORS:!0,allowTaint:!0,logging:!1}),El=await Pl.createWorker("kor+eng",1,{logger:Sn=>{Sn.status}}),{data:{text:Zl}}=await El.recognize(za);await El.terminate(),F(Zl||x("ocr.noTextFound"))}catch(Bt){console.error("OCR process failed:",Bt),F(Bt instanceof Error?Bt.message:x("errors.ocrProcessError"))}finally{Se(!1)}}},ft=o.jsx("div",{className:"h-full flex flex-col",children:o.jsx(Mm,{htmlCode:ue,cssCode:Me,jsCode:pe,onHtmlChange:_,onCssChange:h,onJsChange:S,onClearCode:he,scrollToLine:$,onScrollComplete:we,t:x})}),tl=o.jsx("div",{className:"w-full h-full flex flex-col",children:o.jsx(Bm,{ref:le,htmlCode:ue,cssCode:Me,jsCode:pe,selectedElementIds:u.map(ve=>ve.id)})});return o.jsxs("div",{className:"bg-gray-100 min-h-screen text-gray-800 flex flex-col h-screen overflow-hidden",children:[o.jsx(Pg,{isLoading:xe.isLoading,progress:xe.progress,message:xe.message,onClose:()=>Y(ve=>({...ve,isLoading:!1})),operationType:xe.operationType,t:x}),o.jsx(fg,{isOpen:E,onClose:()=>C(!1),t:x}),o.jsx(hg,{isOpen:V,onClose:()=>k(!1),extractedText:te,isLoading:re,t:x}),o.jsx(dg,{view:Te,setView:oe,isPreviewSizerOpen:ce,setIsPreviewSizerOpen:je,previewSizerRef:Be,previewScale:Ge,setPreviewScale:Ue,isControlsVisible:de,setIsControlsVisible:be,isGlobalTextHidden:Ke,setIsGlobalTextHidden:at,fileInputRef:wn,handleFileOpen:$e,handleOpenClick:Lt,isDownloading:xe.isLoading,libsLoadingState:v,handleDownloadHTML:xt,handleDownloadPPTX:Fn,handleDownloadPDF:Yn,handleDownloadImage:Xn,handleOpenInNewTab:Nl,setSelectedElements:r,setIsManualOpen:C,isLayersPanelOpen:M,onToggleLayersPanel:()=>L(ve=>!ve),onNewFile:Rt,onExtractText:nt,isOcrLoading:re,language:P,setLanguage:Ee,t:x}),de&&o.jsx(sg,{selectedElements:u,setSelectedElements:r,onNumericStyleChange:vt,onGenericStyleChange:Xt,onTextAlignChange:ot,onVerticalAlignChange:Mt,onTextStyleToggle:De,onTextColorChange:Ct,onBgChange:Ht,onUndo:ne,onRedo:ie,canUndo:U,canRedo:Z,onInsertElement:ut,bodyBgColor:g,pageWidth:y,pageHeight:T,onPageSizeChange:xl,isMultiSelectMode:bt,setIsMultiSelectMode:Ie,setBlobUrlMap:p,onLinkUpdate:At,onApplyStylePreset:el,onAlignmentChange:Gt,onApplyAnimation:jl,onAutoResize:Pt,isPageSizeDefined:B,onHoverStyleChange:vn,cssCode:Me,t:x}),o.jsx(ug,{view:Te,editorPane:ft,previewPane:tl,previewScale:Ge,pageWidth:y,pageHeight:T}),o.jsx(mg,{isOpen:M,onClose:()=>L(!1),htmlCode:ue,selectedElementIds:u.map(ve=>ve.id),onSelectElement:X,onToggleVisibility:Vt,t:x})]})},sh=document.getElementById("root");if(!sh)throw new Error("Could not find root element to mount to");const Qg=zm.createRoot(sh);Qg.render(o.jsx(vm.StrictMode,{children:o.jsx(Zg,{})}));
