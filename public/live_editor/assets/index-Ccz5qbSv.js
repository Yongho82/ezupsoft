(function(){const p=document.createElement("link").relList;if(p&&p.supports&&p.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))r(v);new MutationObserver(v=>{for(const f of v)if(f.type==="childList")for(const b of f.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&r(b)}).observe(document,{childList:!0,subtree:!0});function u(v){const f={};return v.integrity&&(f.integrity=v.integrity),v.referrerPolicy&&(f.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?f.credentials="include":v.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(v){if(v.ep)return;v.ep=!0;const f=u(v);fetch(v.href,f)}})();function ah(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var Yr={exports:{}},mi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xf;function bm(){if(Xf)return mi;Xf=1;var c=Symbol.for("react.transitional.element"),p=Symbol.for("react.fragment");function u(r,v,f){var b=null;if(f!==void 0&&(b=""+f),v.key!==void 0&&(b=""+v.key),"key"in v){f={};for(var A in v)A!=="key"&&(f[A]=v[A])}else f=v;return v=f.ref,{$$typeof:c,type:r,key:b,ref:v!==void 0?v:null,props:f}}return mi.Fragment=p,mi.jsx=u,mi.jsxs=u,mi}var Gf;function xm(){return Gf||(Gf=1,Yr.exports=bm()),Yr.exports}var o=xm(),Xr={exports:{}},Ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vf;function ym(){if(Vf)return Ne;Vf=1;var c=Symbol.for("react.transitional.element"),p=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),b=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),E=Symbol.iterator;function j(h){return h===null||typeof h!="object"?null:(h=E&&h[E]||h["@@iterator"],typeof h=="function"?h:null)}var z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,W={};function I(h,w,L){this.props=h,this.context=w,this.refs=W,this.updater=L||z}I.prototype.isReactComponent={},I.prototype.setState=function(h,w){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,w,"setState")},I.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function ie(){}ie.prototype=I.prototype;function te(h,w,L){this.props=h,this.context=w,this.refs=W,this.updater=L||z}var G=te.prototype=new ie;G.constructor=te,M(G,I.prototype),G.isPureReactComponent=!0;var oe=Array.isArray;function H(){}var k={H:null,A:null,T:null,S:null},le=Object.prototype.hasOwnProperty;function O(h,w,L){var U=L.ref;return{$$typeof:c,type:h,key:w,ref:U!==void 0?U:null,props:L}}function se(h,w){return O(h.type,w,h.props)}function pe(h){return typeof h=="object"&&h!==null&&h.$$typeof===c}function we(h){var w={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(L){return w[L]})}var F=/\/+/g;function P(h,w){return typeof h=="object"&&h!==null&&h.key!=null?we(""+h.key):w.toString(36)}function je(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(H,H):(h.status="pending",h.then(function(w){h.status==="pending"&&(h.status="fulfilled",h.value=w)},function(w){h.status==="pending"&&(h.status="rejected",h.reason=w)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function y(h,w,L,U,J){var $=typeof h;($==="undefined"||$==="boolean")&&(h=null);var ne=!1;if(h===null)ne=!0;else switch($){case"bigint":case"string":case"number":ne=!0;break;case"object":switch(h.$$typeof){case c:case p:ne=!0;break;case C:return ne=h._init,y(ne(h._payload),w,L,U,J)}}if(ne)return J=J(h),ne=U===""?"."+P(h,0):U,oe(J)?(L="",ne!=null&&(L=ne.replace(F,"$&/")+"/"),y(J,w,L,"",function(Me){return Me})):J!=null&&(pe(J)&&(J=se(J,L+(J.key==null||h&&h.key===J.key?"":(""+J.key).replace(F,"$&/")+"/")+ne)),w.push(J)),1;ne=0;var de=U===""?".":U+":";if(oe(h))for(var ue=0;ue<h.length;ue++)U=h[ue],$=de+P(U,ue),ne+=y(U,w,L,$,J);else if(ue=j(h),typeof ue=="function")for(h=ue.call(h),ue=0;!(U=h.next()).done;)U=U.value,$=de+P(U,ue++),ne+=y(U,w,L,$,J);else if($==="object"){if(typeof h.then=="function")return y(je(h),w,L,U,J);throw w=String(h),Error("Objects are not valid as a React child (found: "+(w==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":w)+"). If you meant to render a collection of children, use an array instead.")}return ne}function ee(h,w,L){if(h==null)return h;var U=[],J=0;return y(h,U,"","",function($){return w.call(L,$,J++)}),U}function re(h){if(h._status===-1){var w=h._result;w=w(),w.then(function(L){(h._status===0||h._status===-1)&&(h._status=1,h._result=L)},function(L){(h._status===0||h._status===-1)&&(h._status=2,h._result=L)}),h._status===-1&&(h._status=0,h._result=w)}if(h._status===1)return h._result.default;throw h._result}var Y=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var w=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(w))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},q={map:ee,forEach:function(h,w,L){ee(h,function(){w.apply(this,arguments)},L)},count:function(h){var w=0;return ee(h,function(){w++}),w},toArray:function(h){return ee(h,function(w){return w})||[]},only:function(h){if(!pe(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return Ne.Activity=g,Ne.Children=q,Ne.Component=I,Ne.Fragment=u,Ne.Profiler=v,Ne.PureComponent=te,Ne.StrictMode=r,Ne.Suspense=x,Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,Ne.__COMPILER_RUNTIME={__proto__:null,c:function(h){return k.H.useMemoCache(h)}},Ne.cache=function(h){return function(){return h.apply(null,arguments)}},Ne.cacheSignal=function(){return null},Ne.cloneElement=function(h,w,L){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var U=M({},h.props),J=h.key;if(w!=null)for($ in w.key!==void 0&&(J=""+w.key),w)!le.call(w,$)||$==="key"||$==="__self"||$==="__source"||$==="ref"&&w.ref===void 0||(U[$]=w[$]);var $=arguments.length-2;if($===1)U.children=L;else if(1<$){for(var ne=Array($),de=0;de<$;de++)ne[de]=arguments[de+2];U.children=ne}return O(h.type,J,U)},Ne.createContext=function(h){return h={$$typeof:b,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:f,_context:h},h},Ne.createElement=function(h,w,L){var U,J={},$=null;if(w!=null)for(U in w.key!==void 0&&($=""+w.key),w)le.call(w,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(J[U]=w[U]);var ne=arguments.length-2;if(ne===1)J.children=L;else if(1<ne){for(var de=Array(ne),ue=0;ue<ne;ue++)de[ue]=arguments[ue+2];J.children=de}if(h&&h.defaultProps)for(U in ne=h.defaultProps,ne)J[U]===void 0&&(J[U]=ne[U]);return O(h,$,J)},Ne.createRef=function(){return{current:null}},Ne.forwardRef=function(h){return{$$typeof:A,render:h}},Ne.isValidElement=pe,Ne.lazy=function(h){return{$$typeof:C,_payload:{_status:-1,_result:h},_init:re}},Ne.memo=function(h,w){return{$$typeof:m,type:h,compare:w===void 0?null:w}},Ne.startTransition=function(h){var w=k.T,L={};k.T=L;try{var U=h(),J=k.S;J!==null&&J(L,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(H,Y)}catch($){Y($)}finally{w!==null&&L.types!==null&&(w.types=L.types),k.T=w}},Ne.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},Ne.use=function(h){return k.H.use(h)},Ne.useActionState=function(h,w,L){return k.H.useActionState(h,w,L)},Ne.useCallback=function(h,w){return k.H.useCallback(h,w)},Ne.useContext=function(h){return k.H.useContext(h)},Ne.useDebugValue=function(){},Ne.useDeferredValue=function(h,w){return k.H.useDeferredValue(h,w)},Ne.useEffect=function(h,w){return k.H.useEffect(h,w)},Ne.useEffectEvent=function(h){return k.H.useEffectEvent(h)},Ne.useId=function(){return k.H.useId()},Ne.useImperativeHandle=function(h,w,L){return k.H.useImperativeHandle(h,w,L)},Ne.useInsertionEffect=function(h,w){return k.H.useInsertionEffect(h,w)},Ne.useLayoutEffect=function(h,w){return k.H.useLayoutEffect(h,w)},Ne.useMemo=function(h,w){return k.H.useMemo(h,w)},Ne.useOptimistic=function(h,w){return k.H.useOptimistic(h,w)},Ne.useReducer=function(h,w,L){return k.H.useReducer(h,w,L)},Ne.useRef=function(h){return k.H.useRef(h)},Ne.useState=function(h){return k.H.useState(h)},Ne.useSyncExternalStore=function(h,w,L){return k.H.useSyncExternalStore(h,w,L)},Ne.useTransition=function(){return k.H.useTransition()},Ne.version="19.2.0",Ne}var Pf;function Ir(){return Pf||(Pf=1,Xr.exports=ym()),Xr.exports}var T=Ir();const vm=ah(T);var Gr={exports:{}},gi={},Vr={exports:{}},Pr={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zf;function wm(){return Zf||(Zf=1,(function(c){function p(y,ee){var re=y.length;y.push(ee);e:for(;0<re;){var Y=re-1>>>1,q=y[Y];if(0<v(q,ee))y[Y]=ee,y[re]=q,re=Y;else break e}}function u(y){return y.length===0?null:y[0]}function r(y){if(y.length===0)return null;var ee=y[0],re=y.pop();if(re!==ee){y[0]=re;e:for(var Y=0,q=y.length,h=q>>>1;Y<h;){var w=2*(Y+1)-1,L=y[w],U=w+1,J=y[U];if(0>v(L,re))U<q&&0>v(J,L)?(y[Y]=J,y[U]=re,Y=U):(y[Y]=L,y[w]=re,Y=w);else if(U<q&&0>v(J,re))y[Y]=J,y[U]=re,Y=U;else break e}}return ee}function v(y,ee){var re=y.sortIndex-ee.sortIndex;return re!==0?re:y.id-ee.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;c.unstable_now=function(){return f.now()}}else{var b=Date,A=b.now();c.unstable_now=function(){return b.now()-A}}var x=[],m=[],C=1,g=null,E=3,j=!1,z=!1,M=!1,W=!1,I=typeof setTimeout=="function"?setTimeout:null,ie=typeof clearTimeout=="function"?clearTimeout:null,te=typeof setImmediate<"u"?setImmediate:null;function G(y){for(var ee=u(m);ee!==null;){if(ee.callback===null)r(m);else if(ee.startTime<=y)r(m),ee.sortIndex=ee.expirationTime,p(x,ee);else break;ee=u(m)}}function oe(y){if(M=!1,G(y),!z)if(u(x)!==null)z=!0,H||(H=!0,we());else{var ee=u(m);ee!==null&&je(oe,ee.startTime-y)}}var H=!1,k=-1,le=5,O=-1;function se(){return W?!0:!(c.unstable_now()-O<le)}function pe(){if(W=!1,H){var y=c.unstable_now();O=y;var ee=!0;try{e:{z=!1,M&&(M=!1,ie(k),k=-1),j=!0;var re=E;try{t:{for(G(y),g=u(x);g!==null&&!(g.expirationTime>y&&se());){var Y=g.callback;if(typeof Y=="function"){g.callback=null,E=g.priorityLevel;var q=Y(g.expirationTime<=y);if(y=c.unstable_now(),typeof q=="function"){g.callback=q,G(y),ee=!0;break t}g===u(x)&&r(x),G(y)}else r(x);g=u(x)}if(g!==null)ee=!0;else{var h=u(m);h!==null&&je(oe,h.startTime-y),ee=!1}}break e}finally{g=null,E=re,j=!1}ee=void 0}}finally{ee?we():H=!1}}}var we;if(typeof te=="function")we=function(){te(pe)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,P=F.port2;F.port1.onmessage=pe,we=function(){P.postMessage(null)}}else we=function(){I(pe,0)};function je(y,ee){k=I(function(){y(c.unstable_now())},ee)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(y){y.callback=null},c.unstable_forceFrameRate=function(y){0>y||125<y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):le=0<y?Math.floor(1e3/y):5},c.unstable_getCurrentPriorityLevel=function(){return E},c.unstable_next=function(y){switch(E){case 1:case 2:case 3:var ee=3;break;default:ee=E}var re=E;E=ee;try{return y()}finally{E=re}},c.unstable_requestPaint=function(){W=!0},c.unstable_runWithPriority=function(y,ee){switch(y){case 1:case 2:case 3:case 4:case 5:break;default:y=3}var re=E;E=y;try{return ee()}finally{E=re}},c.unstable_scheduleCallback=function(y,ee,re){var Y=c.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?Y+re:Y):re=Y,y){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=re+q,y={id:C++,callback:ee,priorityLevel:y,startTime:re,expirationTime:q,sortIndex:-1},re>Y?(y.sortIndex=re,p(m,y),u(x)===null&&y===u(m)&&(M?(ie(k),k=-1):M=!0,je(oe,re-Y))):(y.sortIndex=q,p(x,y),z||j||(z=!0,H||(H=!0,we()))),y},c.unstable_shouldYield=se,c.unstable_wrapCallback=function(y){var ee=E;return function(){var re=E;E=ee;try{return y.apply(this,arguments)}finally{E=re}}}})(Pr)),Pr}var Qf;function Sm(){return Qf||(Qf=1,Vr.exports=wm()),Vr.exports}var Zr={exports:{}},zt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kf;function Cm(){if(Kf)return zt;Kf=1;var c=Ir();function p(x){var m="https://react.dev/errors/"+x;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var C=2;C<arguments.length;C++)m+="&args[]="+encodeURIComponent(arguments[C])}return"Minified React error #"+x+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var r={d:{f:u,r:function(){throw Error(p(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},v=Symbol.for("react.portal");function f(x,m,C){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:v,key:g==null?null:""+g,children:x,containerInfo:m,implementation:C}}var b=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function A(x,m){if(x==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zt.createPortal=function(x,m){var C=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(p(299));return f(x,m,null,C)},zt.flushSync=function(x){var m=b.T,C=r.p;try{if(b.T=null,r.p=2,x)return x()}finally{b.T=m,r.p=C,r.d.f()}},zt.preconnect=function(x,m){typeof x=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(x,m))},zt.prefetchDNS=function(x){typeof x=="string"&&r.d.D(x)},zt.preinit=function(x,m){if(typeof x=="string"&&m&&typeof m.as=="string"){var C=m.as,g=A(C,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,j=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;C==="style"?r.d.S(x,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:g,integrity:E,fetchPriority:j}):C==="script"&&r.d.X(x,{crossOrigin:g,integrity:E,fetchPriority:j,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zt.preinitModule=function(x,m){if(typeof x=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var C=A(m.as,m.crossOrigin);r.d.M(x,{crossOrigin:C,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(x)},zt.preload=function(x,m){if(typeof x=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var C=m.as,g=A(C,m.crossOrigin);r.d.L(x,C,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zt.preloadModule=function(x,m){if(typeof x=="string")if(m){var C=A(m.as,m.crossOrigin);r.d.m(x,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:C,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(x)},zt.requestFormReset=function(x){r.d.r(x)},zt.unstable_batchedUpdates=function(x,m){return x(m)},zt.useFormState=function(x,m,C){return b.H.useFormState(x,m,C)},zt.useFormStatus=function(){return b.H.useHostTransitionStatus()},zt.version="19.2.0",zt}var Wf;function Tm(){if(Wf)return Zr.exports;Wf=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(p){console.error(p)}}return c(),Zr.exports=Cm(),Zr.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $f;function jm(){if($f)return gi;$f=1;var c=Sm(),p=Ir(),u=Tm();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function v(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function b(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function A(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(f(e)!==e)throw Error(r(188))}function m(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(r(188));return t!==e?null:e}for(var l=e,n=t;;){var a=l.return;if(a===null)break;var i=a.alternate;if(i===null){if(n=a.return,n!==null){l=n;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===l)return x(a),e;if(i===n)return x(a),t;i=i.sibling}throw Error(r(188))}if(l.return!==n.return)l=a,n=i;else{for(var s=!1,d=a.child;d;){if(d===l){s=!0,l=a,n=i;break}if(d===n){s=!0,n=a,l=i;break}d=d.sibling}if(!s){for(d=i.child;d;){if(d===l){s=!0,l=i,n=a;break}if(d===n){s=!0,n=i,l=a;break}d=d.sibling}if(!s)throw Error(r(189))}}if(l.alternate!==n)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?e:t}function C(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=C(e),t!==null)return t;e=e.sibling}return null}var g=Object.assign,E=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),I=Symbol.for("react.profiler"),ie=Symbol.for("react.consumer"),te=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),oe=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),k=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),O=Symbol.for("react.activity"),se=Symbol.for("react.memo_cache_sentinel"),pe=Symbol.iterator;function we(e){return e===null||typeof e!="object"?null:(e=pe&&e[pe]||e["@@iterator"],typeof e=="function"?e:null)}var F=Symbol.for("react.client.reference");function P(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===F?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case M:return"Fragment";case I:return"Profiler";case W:return"StrictMode";case oe:return"Suspense";case H:return"SuspenseList";case O:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case z:return"Portal";case te:return e.displayName||"Context";case ie:return(e._context.displayName||"Context")+".Consumer";case G:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case k:return t=e.displayName||null,t!==null?t:P(e.type)||"Memo";case le:t=e._payload,e=e._init;try{return P(e(t))}catch{}}return null}var je=Array.isArray,y=p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},Y=[],q=-1;function h(e){return{current:e}}function w(e){0>q||(e.current=Y[q],Y[q]=null,q--)}function L(e,t){q++,Y[q]=e.current,e.current=t}var U=h(null),J=h(null),$=h(null),ne=h(null);function de(e,t){switch(L($,t),L(J,e),L(U,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ff(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ff(t),e=hf(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}w(U),L(U,e)}function ue(){w(U),w(J),w($)}function Me(e){e.memoizedState!==null&&L(ne,e);var t=U.current,l=hf(t,e.type);t!==l&&(L(J,e),L(U,l))}function Te(e){J.current===e&&(w(U),w(J)),ne.current===e&&(w(ne),ui._currentValue=re)}var ge,ae;function ce(e){if(ge===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);ge=t&&t[1]||"",ae=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ge+e+ae}var be=!1;function xe(e,t){if(!e||be)return"";be=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var K=function(){throw Error()};if(Object.defineProperty(K.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(K,[])}catch(X){var _=X}Reflect.construct(e,[],K)}else{try{K.call()}catch(X){_=X}e.call(K.prototype)}}else{try{throw Error()}catch(X){_=X}(K=e())&&typeof K.catch=="function"&&K.catch(function(){})}}catch(X){if(X&&_&&typeof X.stack=="string")return[X.stack,_.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),s=i[0],d=i[1];if(s&&d){var S=s.split(`
`),B=d.split(`
`);for(a=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;a<B.length&&!B[a].includes("DetermineComponentFrameRoot");)a++;if(n===S.length||a===B.length)for(n=S.length-1,a=B.length-1;1<=n&&0<=a&&S[n]!==B[a];)a--;for(;1<=n&&0<=a;n--,a--)if(S[n]!==B[a]){if(n!==1||a!==1)do if(n--,a--,0>a||S[n]!==B[a]){var Z=`
`+S[n].replace(" at new "," at ");return e.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",e.displayName)),Z}while(1<=n&&0<=a);break}}}finally{be=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?ce(l):""}function Se(e,t){switch(e.tag){case 26:case 27:case 5:return ce(e.type);case 16:return ce("Lazy");case 13:return e.child!==t&&t!==null?ce("Suspense Fallback"):ce("Suspense");case 19:return ce("SuspenseList");case 0:case 15:return xe(e.type,!1);case 11:return xe(e.type.render,!1);case 1:return xe(e.type,!0);case 31:return ce("Activity");default:return""}}function Ae(e){try{var t="",l=null;do t+=Se(e,l),l=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ue=Object.prototype.hasOwnProperty,Oe=c.unstable_scheduleCallback,at=c.unstable_cancelCallback,yt=c.unstable_shouldYield,$e=c.unstable_requestPaint,_e=c.unstable_now,Ve=c.unstable_getCurrentPriorityLevel,Ye=c.unstable_ImmediatePriority,it=c.unstable_UserBlockingPriority,ft=c.unstable_NormalPriority,fl=c.unstable_LowPriority,Ht=c.unstable_IdlePriority,hl=c.log,wt=c.unstable_setDisableYieldValue,Xt=null,ot=null;function Mt(e){if(typeof hl=="function"&&wt(e),ot&&typeof ot.setStrictMode=="function")try{ot.setStrictMode(Xt,e)}catch{}}var ke=Math.clz32?Math.clz32:vl,Ct=Math.log,Rt=Math.LN2;function vl(e){return e>>>=0,e===0?32:31-(Ct(e)/Rt|0)|0}var At=256,el=262144,Gt=4194304;function Vt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function El(e,t,l){var n=e.pendingLanes;if(n===0)return 0;var a=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var d=n&134217727;return d!==0?(n=d&~i,n!==0?a=Vt(n):(s&=d,s!==0?a=Vt(s):l||(l=d&~e,l!==0&&(a=Vt(l))))):(d=n&~i,d!==0?a=Vt(d):s!==0?a=Vt(s):l||(l=n&~e,l!==0&&(a=Vt(l)))),a===0?0:t!==0&&t!==a&&(t&i)===0&&(i=a&-a,l=t&-t,i>=l||i===32&&(l&4194048)!==0)?t:a}function wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function wn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sn(){var e=Gt;return Gt<<=1,(Gt&62914560)===0&&(Gt=4194304),e}function Je(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function Lt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ea(e,t,l,n,a,i){var s=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var d=e.entanglements,S=e.expirationTimes,B=e.hiddenUpdates;for(l=s&~l;0<l;){var Z=31-ke(l),K=1<<Z;d[Z]=0,S[Z]=-1;var _=B[Z];if(_!==null)for(B[Z]=null,Z=0;Z<_.length;Z++){var X=_[Z];X!==null&&(X.lane&=-536870913)}l&=~K}n!==0&&Yn(e,n,0),i!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~t))}function Yn(e,t,l){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-ke(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|l&261930}function Xn(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var n=31-ke(l),a=1<<n;a&t|e[n]&t&&(e[n]|=t),l&=~a}}function Pl(e,t){var l=t&-t;return l=(l&42)!==0?1:V(l),(l&(e.suspendedLanes|t))!==0?0:l}function V(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ce(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function tl(){var e=ee.p;return e!==0?e:(e=window.event,e===void 0?32:Bf(e.type))}function Cn(e,t){var l=ee.p;try{return ee.p=e,t()}finally{ee.p=l}}var Bt=Math.random().toString(36).slice(2),nt="__reactFiber$"+Bt,ht="__reactProps$"+Bt,pl="__reactContainer$"+Bt,Zl="__reactEvents$"+Bt,Ho="__reactListeners$"+Bt,ye="__reactHandles$"+Bt,Xe="__reactResources$"+Bt,ct="__reactMarker$"+Bt;function ml(e){delete e[nt],delete e[ht],delete e[Zl],delete e[Ho],delete e[ye]}function Pt(e){var t=e[nt];if(t)return t;for(var l=e.parentNode;l;){if(t=l[pl]||l[nt]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=vf(e);e!==null;){if(l=e[nt])return l;e=vf(e)}return t}e=l,l=e.parentNode}return null}function Sl(e){if(e=e[nt]||e[pl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ql(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function Kl(e){var t=e[Xe];return t||(t=e[Xe]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pt(e){e[ct]=!0}var Jr=new Set,ec={};function Tn(e,t){Gn(e,t),Gn(e+"Capture",t)}function Gn(e,t){for(ec[e]=t,e=0;e<t.length;e++)Jr.add(t[e])}var rh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tc={},lc={};function ch(e){return Ue.call(lc,e)?!0:Ue.call(tc,e)?!1:rh.test(e)?lc[e]=!0:(tc[e]=!0,!1)}function bi(e,t,l){if(ch(t))if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+l)}}function xi(e,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+l)}}function zl(e,t,l,n){if(n===null)e.removeAttribute(l);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(t,l,""+n)}}function ll(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function nc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function dh(e,t,l){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(s){l=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return l},setValue:function(s){l=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ro(e){if(!e._valueTracker){var t=nc(e)?"checked":"value";e._valueTracker=dh(e,t,""+e[t])}}function ac(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),n="";return e&&(n=nc(e)?e.checked?"true":"false":e.value),e=n,e!==l?(t.setValue(e),!0):!1}function yi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var uh=/[\n"\\]/g;function nl(e){return e.replace(uh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Bo(e,t,l,n,a,i,s,d){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),t!=null?s==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ll(t)):e.value!==""+ll(t)&&(e.value=""+ll(t)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),t!=null?Oo(e,s,ll(t)):l!=null?Oo(e,s,ll(l)):n!=null&&e.removeAttribute("value"),a==null&&i!=null&&(e.defaultChecked=!!i),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+ll(d):e.removeAttribute("name")}function ic(e,t,l,n,a,i,s,d){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Ro(e);return}l=l!=null?""+ll(l):"",t=t!=null?""+ll(t):l,d||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=d?e.checked:!!n,e.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Ro(e)}function Oo(e,t,l){t==="number"&&yi(e.ownerDocument)===e||e.defaultValue===""+l||(e.defaultValue=""+l)}function Vn(e,t,l,n){if(e=e.options,t){t={};for(var a=0;a<l.length;a++)t["$"+l[a]]=!0;for(l=0;l<e.length;l++)a=t.hasOwnProperty("$"+e[l].value),e[l].selected!==a&&(e[l].selected=a),a&&n&&(e[l].defaultSelected=!0)}else{for(l=""+ll(l),t=null,a=0;a<e.length;a++){if(e[a].value===l){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function oc(e,t,l){if(t!=null&&(t=""+ll(t),t!==e.value&&(e.value=t),l==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=l!=null?""+ll(l):""}function sc(e,t,l,n){if(t==null){if(n!=null){if(l!=null)throw Error(r(92));if(je(n)){if(1<n.length)throw Error(r(93));n=n[0]}l=n}l==null&&(l=""),t=l}l=ll(t),e.defaultValue=l,n=e.textContent,n===l&&n!==""&&n!==null&&(e.value=n),Ro(e)}function Pn(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var fh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rc(e,t,l){var n=t.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,l):typeof l!="number"||l===0||fh.has(t)?t==="float"?e.cssFloat=l:e[t]=(""+l).trim():e[t]=l+"px"}function cc(e,t,l){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,l!=null){for(var n in l)!l.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&l[a]!==n&&rc(e,a,n)}else for(var i in t)t.hasOwnProperty(i)&&rc(e,i,t[i])}function _o(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ph=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vi(e){return ph.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ml(){}var Uo=null;function qo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zn=null,Qn=null;function dc(e){var t=Sl(e);if(t&&(e=t.stateNode)){var l=e[ht]||null;e:switch(e=t.stateNode,t.type){case"input":if(Bo(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+nl(""+t)+'"][type="radio"]'),t=0;t<l.length;t++){var n=l[t];if(n!==e&&n.form===e.form){var a=n[ht]||null;if(!a)throw Error(r(90));Bo(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<l.length;t++)n=l[t],n.form===e.form&&ac(n)}break e;case"textarea":oc(e,l.value,l.defaultValue);break e;case"select":t=l.value,t!=null&&Vn(e,!!l.multiple,t,!1)}}}var Fo=!1;function uc(e,t,l){if(Fo)return e(t,l);Fo=!0;try{var n=e(t);return n}finally{if(Fo=!1,(Zn!==null||Qn!==null)&&(so(),Zn&&(t=Zn,e=Qn,Qn=Zn=null,dc(t),e)))for(t=0;t<e.length;t++)dc(e[t])}}function za(e,t){var l=e.stateNode;if(l===null)return null;var n=l[ht]||null;if(n===null)return null;l=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(r(231,t,typeof l));return l}var Al=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yo=!1;if(Al)try{var Ma={};Object.defineProperty(Ma,"passive",{get:function(){Yo=!0}}),window.addEventListener("test",Ma,Ma),window.removeEventListener("test",Ma,Ma)}catch{Yo=!1}var Wl=null,Xo=null,wi=null;function fc(){if(wi)return wi;var e,t=Xo,l=t.length,n,a="value"in Wl?Wl.value:Wl.textContent,i=a.length;for(e=0;e<l&&t[e]===a[e];e++);var s=l-e;for(n=1;n<=s&&t[l-n]===a[i-n];n++);return wi=a.slice(e,1<n?1-n:void 0)}function Si(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ci(){return!0}function hc(){return!1}function Ot(e){function t(l,n,a,i,s){this._reactName=l,this._targetInst=a,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(l=e[d],this[d]=l?l(i):i[d]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ci:hc,this.isPropagationStopped=hc,this}return g(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Ci)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Ci)},persist:function(){},isPersistent:Ci}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ti=Ot(jn),Aa=g({},jn,{view:0,detail:0}),mh=Ot(Aa),Go,Vo,La,ji=g({},Aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==La&&(La&&e.type==="mousemove"?(Go=e.screenX-La.screenX,Vo=e.screenY-La.screenY):Vo=Go=0,La=e),Go)},movementY:function(e){return"movementY"in e?e.movementY:Vo}}),pc=Ot(ji),gh=g({},ji,{dataTransfer:0}),bh=Ot(gh),xh=g({},Aa,{relatedTarget:0}),Po=Ot(xh),yh=g({},jn,{animationName:0,elapsedTime:0,pseudoElement:0}),vh=Ot(yh),wh=g({},jn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Sh=Ot(wh),Ch=g({},jn,{data:0}),mc=Ot(Ch),Th={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Eh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Nh[e])?!!t[e]:!1}function Zo(){return Eh}var zh=g({},Aa,{key:function(e){if(e.key){var t=Th[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Si(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zo,charCode:function(e){return e.type==="keypress"?Si(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Si(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Mh=Ot(zh),Ah=g({},ji,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gc=Ot(Ah),Lh=g({},Aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zo}),Dh=Ot(Lh),kh=g({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hh=Ot(kh),Rh=g({},ji,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Bh=Ot(Rh),Oh=g({},jn,{newState:0,oldState:0}),_h=Ot(Oh),Uh=[9,13,27,32],Qo=Al&&"CompositionEvent"in window,Da=null;Al&&"documentMode"in document&&(Da=document.documentMode);var qh=Al&&"TextEvent"in window&&!Da,bc=Al&&(!Qo||Da&&8<Da&&11>=Da),xc=" ",yc=!1;function vc(e,t){switch(e){case"keyup":return Uh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Kn=!1;function Fh(e,t){switch(e){case"compositionend":return wc(t);case"keypress":return t.which!==32?null:(yc=!0,xc);case"textInput":return e=t.data,e===xc&&yc?null:e;default:return null}}function Yh(e,t){if(Kn)return e==="compositionend"||!Qo&&vc(e,t)?(e=fc(),wi=Xo=Wl=null,Kn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return bc&&t.locale!=="ko"?null:t.data;default:return null}}var Xh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Xh[e.type]:t==="textarea"}function Cc(e,t,l,n){Zn?Qn?Qn.push(n):Qn=[n]:Zn=n,t=mo(t,"onChange"),0<t.length&&(l=new Ti("onChange","change",null,l,n),e.push({event:l,listeners:t}))}var ka=null,Ha=null;function Gh(e){of(e,0)}function Ni(e){var t=Ql(e);if(ac(t))return e}function Tc(e,t){if(e==="change")return t}var jc=!1;if(Al){var Ko;if(Al){var Wo="oninput"in document;if(!Wo){var Nc=document.createElement("div");Nc.setAttribute("oninput","return;"),Wo=typeof Nc.oninput=="function"}Ko=Wo}else Ko=!1;jc=Ko&&(!document.documentMode||9<document.documentMode)}function Ec(){ka&&(ka.detachEvent("onpropertychange",zc),Ha=ka=null)}function zc(e){if(e.propertyName==="value"&&Ni(Ha)){var t=[];Cc(t,Ha,e,qo(e)),uc(Gh,t)}}function Vh(e,t,l){e==="focusin"?(Ec(),ka=t,Ha=l,ka.attachEvent("onpropertychange",zc)):e==="focusout"&&Ec()}function Ph(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ni(Ha)}function Zh(e,t){if(e==="click")return Ni(t)}function Qh(e,t){if(e==="input"||e==="change")return Ni(t)}function Kh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zt=typeof Object.is=="function"?Object.is:Kh;function Ra(e,t){if(Zt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),n=Object.keys(t);if(l.length!==n.length)return!1;for(n=0;n<l.length;n++){var a=l[n];if(!Ue.call(t,a)||!Zt(e[a],t[a]))return!1}return!0}function Mc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ac(e,t){var l=Mc(e);e=0;for(var n;l;){if(l.nodeType===3){if(n=e+l.textContent.length,e<=t&&n>=t)return{node:l,offset:t-e};e=n}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Mc(l)}}function Lc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Dc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=yi(e.document);t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=yi(e.document)}return t}function $o(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Wh=Al&&"documentMode"in document&&11>=document.documentMode,Wn=null,Io=null,Ba=null,Jo=!1;function kc(e,t,l){var n=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Jo||Wn==null||Wn!==yi(n)||(n=Wn,"selectionStart"in n&&$o(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ba&&Ra(Ba,n)||(Ba=n,n=mo(Io,"onSelect"),0<n.length&&(t=new Ti("onSelect","select",null,t,l),e.push({event:t,listeners:n}),t.target=Wn)))}function Nn(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var $n={animationend:Nn("Animation","AnimationEnd"),animationiteration:Nn("Animation","AnimationIteration"),animationstart:Nn("Animation","AnimationStart"),transitionrun:Nn("Transition","TransitionRun"),transitionstart:Nn("Transition","TransitionStart"),transitioncancel:Nn("Transition","TransitionCancel"),transitionend:Nn("Transition","TransitionEnd")},es={},Hc={};Al&&(Hc=document.createElement("div").style,"AnimationEvent"in window||(delete $n.animationend.animation,delete $n.animationiteration.animation,delete $n.animationstart.animation),"TransitionEvent"in window||delete $n.transitionend.transition);function En(e){if(es[e])return es[e];if(!$n[e])return e;var t=$n[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in Hc)return es[e]=t[l];return e}var Rc=En("animationend"),Bc=En("animationiteration"),Oc=En("animationstart"),$h=En("transitionrun"),Ih=En("transitionstart"),Jh=En("transitioncancel"),_c=En("transitionend"),Uc=new Map,ts="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ts.push("scrollEnd");function gl(e,t){Uc.set(e,t),Tn(t,[e])}var Ei=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},al=[],In=0,ls=0;function zi(){for(var e=In,t=ls=In=0;t<e;){var l=al[t];al[t++]=null;var n=al[t];al[t++]=null;var a=al[t];al[t++]=null;var i=al[t];if(al[t++]=null,n!==null&&a!==null){var s=n.pending;s===null?a.next=a:(a.next=s.next,s.next=a),n.pending=a}i!==0&&qc(l,a,i)}}function Mi(e,t,l,n){al[In++]=e,al[In++]=t,al[In++]=l,al[In++]=n,ls|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ns(e,t,l,n){return Mi(e,t,l,n),Ai(e)}function zn(e,t){return Mi(e,null,null,t),Ai(e)}function qc(e,t,l){e.lanes|=l;var n=e.alternate;n!==null&&(n.lanes|=l);for(var a=!1,i=e.return;i!==null;)i.childLanes|=l,n=i.alternate,n!==null&&(n.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(a=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,a&&t!==null&&(a=31-ke(l),e=i.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=l|536870912),i):null}function Ai(e){if(50<ai)throw ai=0,fr=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Jn={};function ep(e,t,l,n){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qt(e,t,l,n){return new ep(e,t,l,n)}function as(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ll(e,t){var l=e.alternate;return l===null?(l=Qt(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&65011712,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function Fc(e,t){e.flags&=65011714;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Li(e,t,l,n,a,i){var s=0;if(n=e,typeof e=="function")as(e)&&(s=1);else if(typeof e=="string")s=im(e,l,U.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case O:return e=Qt(31,l,t,a),e.elementType=O,e.lanes=i,e;case M:return Mn(l.children,a,i,t);case W:s=8,a|=24;break;case I:return e=Qt(12,l,t,a|2),e.elementType=I,e.lanes=i,e;case oe:return e=Qt(13,l,t,a),e.elementType=oe,e.lanes=i,e;case H:return e=Qt(19,l,t,a),e.elementType=H,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case te:s=10;break e;case ie:s=9;break e;case G:s=11;break e;case k:s=14;break e;case le:s=16,n=null;break e}s=29,l=Error(r(130,e===null?"null":typeof e,"")),n=null}return t=Qt(s,l,t,a),t.elementType=e,t.type=n,t.lanes=i,t}function Mn(e,t,l,n){return e=Qt(7,e,n,t),e.lanes=l,e}function is(e,t,l){return e=Qt(6,e,null,t),e.lanes=l,e}function Yc(e){var t=Qt(18,null,null,0);return t.stateNode=e,t}function os(e,t,l){return t=Qt(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xc=new WeakMap;function il(e,t){if(typeof e=="object"&&e!==null){var l=Xc.get(e);return l!==void 0?l:(t={value:e,source:t,stack:Ae(t)},Xc.set(e,t),t)}return{value:e,source:t,stack:Ae(t)}}var ea=[],ta=0,Di=null,Oa=0,ol=[],sl=0,$l=null,Cl=1,Tl="";function Dl(e,t){ea[ta++]=Oa,ea[ta++]=Di,Di=e,Oa=t}function Gc(e,t,l){ol[sl++]=Cl,ol[sl++]=Tl,ol[sl++]=$l,$l=e;var n=Cl;e=Tl;var a=32-ke(n)-1;n&=~(1<<a),l+=1;var i=32-ke(t)+a;if(30<i){var s=a-a%5;i=(n&(1<<s)-1).toString(32),n>>=s,a-=s,Cl=1<<32-ke(t)+a|l<<a|n,Tl=i+e}else Cl=1<<i|l<<a|n,Tl=e}function ss(e){e.return!==null&&(Dl(e,1),Gc(e,1,0))}function rs(e){for(;e===Di;)Di=ea[--ta],ea[ta]=null,Oa=ea[--ta],ea[ta]=null;for(;e===$l;)$l=ol[--sl],ol[sl]=null,Tl=ol[--sl],ol[sl]=null,Cl=ol[--sl],ol[sl]=null}function Vc(e,t){ol[sl++]=Cl,ol[sl++]=Tl,ol[sl++]=$l,Cl=t.id,Tl=t.overflow,$l=e}var Tt=null,et=null,Be=!1,Il=null,rl=!1,cs=Error(r(519));function Jl(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _a(il(t,e)),cs}function Pc(e){var t=e.stateNode,l=e.type,n=e.memoizedProps;switch(t[nt]=e,t[ht]=n,l){case"dialog":De("cancel",t),De("close",t);break;case"iframe":case"object":case"embed":De("load",t);break;case"video":case"audio":for(l=0;l<oi.length;l++)De(oi[l],t);break;case"source":De("error",t);break;case"img":case"image":case"link":De("error",t),De("load",t);break;case"details":De("toggle",t);break;case"input":De("invalid",t),ic(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":De("invalid",t);break;case"textarea":De("invalid",t),sc(t,n.value,n.defaultValue,n.children)}l=n.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||t.textContent===""+l||n.suppressHydrationWarning===!0||df(t.textContent,l)?(n.popover!=null&&(De("beforetoggle",t),De("toggle",t)),n.onScroll!=null&&De("scroll",t),n.onScrollEnd!=null&&De("scrollend",t),n.onClick!=null&&(t.onclick=Ml),t=!0):t=!1,t||Jl(e,!0)}function Zc(e){for(Tt=e.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:rl=!1;return;case 27:case 3:rl=!0;return;default:Tt=Tt.return}}function la(e){if(e!==Tt)return!1;if(!Be)return Zc(e),Be=!0,!1;var t=e.tag,l;if((l=t!==3&&t!==27)&&((l=t===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||Er(e.type,e.memoizedProps)),l=!l),l&&et&&Jl(e),Zc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));et=yf(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));et=yf(e)}else t===27?(t=et,pn(e.type)?(e=Dr,Dr=null,et=e):et=t):et=Tt?dl(e.stateNode.nextSibling):null;return!0}function An(){et=Tt=null,Be=!1}function ds(){var e=Il;return e!==null&&(Ft===null?Ft=e:Ft.push.apply(Ft,e),Il=null),e}function _a(e){Il===null?Il=[e]:Il.push(e)}var us=h(null),Ln=null,kl=null;function en(e,t,l){L(us,t._currentValue),t._currentValue=l}function Hl(e){e._currentValue=us.current,w(us)}function fs(e,t,l){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===l)break;e=e.return}}function hs(e,t,l,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var i=a.dependencies;if(i!==null){var s=a.child;i=i.firstContext;e:for(;i!==null;){var d=i;i=a;for(var S=0;S<t.length;S++)if(d.context===t[S]){i.lanes|=l,d=i.alternate,d!==null&&(d.lanes|=l),fs(i.return,l,e),n||(s=null);break e}i=d.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(r(341));s.lanes|=l,i=s.alternate,i!==null&&(i.lanes|=l),fs(s,l,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function na(e,t,l,n){e=null;for(var a=t,i=!1;a!==null;){if(!i){if((a.flags&524288)!==0)i=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(r(387));if(s=s.memoizedProps,s!==null){var d=a.type;Zt(a.pendingProps.value,s.value)||(e!==null?e.push(d):e=[d])}}else if(a===ne.current){if(s=a.alternate,s===null)throw Error(r(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ui):e=[ui])}a=a.return}e!==null&&hs(t,e,l,n),t.flags|=262144}function ki(e){for(e=e.firstContext;e!==null;){if(!Zt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Dn(e){Ln=e,kl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function jt(e){return Qc(Ln,e)}function Hi(e,t){return Ln===null&&Dn(e),Qc(e,t)}function Qc(e,t){var l=t._currentValue;if(t={context:t,memoizedValue:l,next:null},kl===null){if(e===null)throw Error(r(308));kl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else kl=kl.next=t;return l}var tp=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(l,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(l){return l()})}},lp=c.unstable_scheduleCallback,np=c.unstable_NormalPriority,mt={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ps(){return{controller:new tp,data:new Map,refCount:0}}function Ua(e){e.refCount--,e.refCount===0&&lp(np,function(){e.controller.abort()})}var qa=null,ms=0,aa=0,ia=null;function ap(e,t){if(qa===null){var l=qa=[];ms=0,aa=xr(),ia={status:"pending",value:void 0,then:function(n){l.push(n)}}}return ms++,t.then(Kc,Kc),t}function Kc(){if(--ms===0&&qa!==null){ia!==null&&(ia.status="fulfilled");var e=qa;qa=null,aa=0,ia=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ip(e,t){var l=[],n={status:"pending",value:null,reason:null,then:function(a){l.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<l.length;a++)(0,l[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<l.length;a++)(0,l[a])(void 0)}),n}var Wc=y.S;y.S=function(e,t){ku=_e(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ap(e,t),Wc!==null&&Wc(e,t)};var kn=h(null);function gs(){var e=kn.current;return e!==null?e:Ie.pooledCache}function Ri(e,t){t===null?L(kn,kn.current):L(kn,t.pool)}function $c(){var e=gs();return e===null?null:{parent:mt._currentValue,pool:e}}var oa=Error(r(460)),bs=Error(r(474)),Bi=Error(r(542)),Oi={then:function(){}};function Ic(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jc(e,t,l){switch(l=e[l],l===void 0?e.push(t):l!==t&&(t.then(Ml,Ml),t=l),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,td(e),e;default:if(typeof t.status=="string")t.then(Ml,Ml);else{if(e=Ie,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,td(e),e}throw Rn=t,oa}}function Hn(e){try{var t=e._init;return t(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Rn=l,oa):l}}var Rn=null;function ed(){if(Rn===null)throw Error(r(459));var e=Rn;return Rn=null,e}function td(e){if(e===oa||e===Bi)throw Error(r(483))}var sa=null,Fa=0;function _i(e){var t=Fa;return Fa+=1,sa===null&&(sa=[]),Jc(sa,e,t)}function Ya(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ui(e,t){throw t.$$typeof===E?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ld(e){function t(D,N){if(e){var R=D.deletions;R===null?(D.deletions=[N],D.flags|=16):R.push(N)}}function l(D,N){if(!e)return null;for(;N!==null;)t(D,N),N=N.sibling;return null}function n(D){for(var N=new Map;D!==null;)D.key!==null?N.set(D.key,D):N.set(D.index,D),D=D.sibling;return N}function a(D,N){return D=Ll(D,N),D.index=0,D.sibling=null,D}function i(D,N,R){return D.index=R,e?(R=D.alternate,R!==null?(R=R.index,R<N?(D.flags|=67108866,N):R):(D.flags|=67108866,N)):(D.flags|=1048576,N)}function s(D){return e&&D.alternate===null&&(D.flags|=67108866),D}function d(D,N,R,Q){return N===null||N.tag!==6?(N=is(R,D.mode,Q),N.return=D,N):(N=a(N,R),N.return=D,N)}function S(D,N,R,Q){var me=R.type;return me===M?Z(D,N,R.props.children,Q,R.key):N!==null&&(N.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===le&&Hn(me)===N.type)?(N=a(N,R.props),Ya(N,R),N.return=D,N):(N=Li(R.type,R.key,R.props,null,D.mode,Q),Ya(N,R),N.return=D,N)}function B(D,N,R,Q){return N===null||N.tag!==4||N.stateNode.containerInfo!==R.containerInfo||N.stateNode.implementation!==R.implementation?(N=os(R,D.mode,Q),N.return=D,N):(N=a(N,R.children||[]),N.return=D,N)}function Z(D,N,R,Q,me){return N===null||N.tag!==7?(N=Mn(R,D.mode,Q,me),N.return=D,N):(N=a(N,R),N.return=D,N)}function K(D,N,R){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=is(""+N,D.mode,R),N.return=D,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case j:return R=Li(N.type,N.key,N.props,null,D.mode,R),Ya(R,N),R.return=D,R;case z:return N=os(N,D.mode,R),N.return=D,N;case le:return N=Hn(N),K(D,N,R)}if(je(N)||we(N))return N=Mn(N,D.mode,R,null),N.return=D,N;if(typeof N.then=="function")return K(D,_i(N),R);if(N.$$typeof===te)return K(D,Hi(D,N),R);Ui(D,N)}return null}function _(D,N,R,Q){var me=N!==null?N.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return me!==null?null:d(D,N,""+R,Q);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case j:return R.key===me?S(D,N,R,Q):null;case z:return R.key===me?B(D,N,R,Q):null;case le:return R=Hn(R),_(D,N,R,Q)}if(je(R)||we(R))return me!==null?null:Z(D,N,R,Q,null);if(typeof R.then=="function")return _(D,N,_i(R),Q);if(R.$$typeof===te)return _(D,N,Hi(D,R),Q);Ui(D,R)}return null}function X(D,N,R,Q,me){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return D=D.get(R)||null,d(N,D,""+Q,me);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case j:return D=D.get(Q.key===null?R:Q.key)||null,S(N,D,Q,me);case z:return D=D.get(Q.key===null?R:Q.key)||null,B(N,D,Q,me);case le:return Q=Hn(Q),X(D,N,R,Q,me)}if(je(Q)||we(Q))return D=D.get(R)||null,Z(N,D,Q,me,null);if(typeof Q.then=="function")return X(D,N,R,_i(Q),me);if(Q.$$typeof===te)return X(D,N,R,Hi(N,Q),me);Ui(N,Q)}return null}function fe(D,N,R,Q){for(var me=null,qe=null,he=N,ze=N=0,Re=null;he!==null&&ze<R.length;ze++){he.index>ze?(Re=he,he=null):Re=he.sibling;var Fe=_(D,he,R[ze],Q);if(Fe===null){he===null&&(he=Re);break}e&&he&&Fe.alternate===null&&t(D,he),N=i(Fe,N,ze),qe===null?me=Fe:qe.sibling=Fe,qe=Fe,he=Re}if(ze===R.length)return l(D,he),Be&&Dl(D,ze),me;if(he===null){for(;ze<R.length;ze++)he=K(D,R[ze],Q),he!==null&&(N=i(he,N,ze),qe===null?me=he:qe.sibling=he,qe=he);return Be&&Dl(D,ze),me}for(he=n(he);ze<R.length;ze++)Re=X(he,D,ze,R[ze],Q),Re!==null&&(e&&Re.alternate!==null&&he.delete(Re.key===null?ze:Re.key),N=i(Re,N,ze),qe===null?me=Re:qe.sibling=Re,qe=Re);return e&&he.forEach(function(yn){return t(D,yn)}),Be&&Dl(D,ze),me}function ve(D,N,R,Q){if(R==null)throw Error(r(151));for(var me=null,qe=null,he=N,ze=N=0,Re=null,Fe=R.next();he!==null&&!Fe.done;ze++,Fe=R.next()){he.index>ze?(Re=he,he=null):Re=he.sibling;var yn=_(D,he,Fe.value,Q);if(yn===null){he===null&&(he=Re);break}e&&he&&yn.alternate===null&&t(D,he),N=i(yn,N,ze),qe===null?me=yn:qe.sibling=yn,qe=yn,he=Re}if(Fe.done)return l(D,he),Be&&Dl(D,ze),me;if(he===null){for(;!Fe.done;ze++,Fe=R.next())Fe=K(D,Fe.value,Q),Fe!==null&&(N=i(Fe,N,ze),qe===null?me=Fe:qe.sibling=Fe,qe=Fe);return Be&&Dl(D,ze),me}for(he=n(he);!Fe.done;ze++,Fe=R.next())Fe=X(he,D,ze,Fe.value,Q),Fe!==null&&(e&&Fe.alternate!==null&&he.delete(Fe.key===null?ze:Fe.key),N=i(Fe,N,ze),qe===null?me=Fe:qe.sibling=Fe,qe=Fe);return e&&he.forEach(function(gm){return t(D,gm)}),Be&&Dl(D,ze),me}function We(D,N,R,Q){if(typeof R=="object"&&R!==null&&R.type===M&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case j:e:{for(var me=R.key;N!==null;){if(N.key===me){if(me=R.type,me===M){if(N.tag===7){l(D,N.sibling),Q=a(N,R.props.children),Q.return=D,D=Q;break e}}else if(N.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===le&&Hn(me)===N.type){l(D,N.sibling),Q=a(N,R.props),Ya(Q,R),Q.return=D,D=Q;break e}l(D,N);break}else t(D,N);N=N.sibling}R.type===M?(Q=Mn(R.props.children,D.mode,Q,R.key),Q.return=D,D=Q):(Q=Li(R.type,R.key,R.props,null,D.mode,Q),Ya(Q,R),Q.return=D,D=Q)}return s(D);case z:e:{for(me=R.key;N!==null;){if(N.key===me)if(N.tag===4&&N.stateNode.containerInfo===R.containerInfo&&N.stateNode.implementation===R.implementation){l(D,N.sibling),Q=a(N,R.children||[]),Q.return=D,D=Q;break e}else{l(D,N);break}else t(D,N);N=N.sibling}Q=os(R,D.mode,Q),Q.return=D,D=Q}return s(D);case le:return R=Hn(R),We(D,N,R,Q)}if(je(R))return fe(D,N,R,Q);if(we(R)){if(me=we(R),typeof me!="function")throw Error(r(150));return R=me.call(R),ve(D,N,R,Q)}if(typeof R.then=="function")return We(D,N,_i(R),Q);if(R.$$typeof===te)return We(D,N,Hi(D,R),Q);Ui(D,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,N!==null&&N.tag===6?(l(D,N.sibling),Q=a(N,R),Q.return=D,D=Q):(l(D,N),Q=is(R,D.mode,Q),Q.return=D,D=Q),s(D)):l(D,N)}return function(D,N,R,Q){try{Fa=0;var me=We(D,N,R,Q);return sa=null,me}catch(he){if(he===oa||he===Bi)throw he;var qe=Qt(29,he,null,D.mode);return qe.lanes=Q,qe.return=D,qe}finally{}}}var Bn=ld(!0),nd=ld(!1),tn=!1;function xs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ys(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ln(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function nn(e,t,l){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Ge&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=Ai(e),qc(e,null,l),t}return Mi(e,n,t,l),Ai(e)}function Xa(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Xn(e,l)}}function vs(e,t){var l=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,l===n)){var a=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var s={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?a=i=s:i=i.next=s,l=l.next}while(l!==null);i===null?a=i=t:i=i.next=t}else a=i=t;l={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}var ws=!1;function Ga(){if(ws){var e=ia;if(e!==null)throw e}}function Va(e,t,l,n){ws=!1;var a=e.updateQueue;tn=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,d=a.shared.pending;if(d!==null){a.shared.pending=null;var S=d,B=S.next;S.next=null,s===null?i=B:s.next=B,s=S;var Z=e.alternate;Z!==null&&(Z=Z.updateQueue,d=Z.lastBaseUpdate,d!==s&&(d===null?Z.firstBaseUpdate=B:d.next=B,Z.lastBaseUpdate=S))}if(i!==null){var K=a.baseState;s=0,Z=B=S=null,d=i;do{var _=d.lane&-536870913,X=_!==d.lane;if(X?(He&_)===_:(n&_)===_){_!==0&&_===aa&&(ws=!0),Z!==null&&(Z=Z.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var fe=e,ve=d;_=t;var We=l;switch(ve.tag){case 1:if(fe=ve.payload,typeof fe=="function"){K=fe.call(We,K,_);break e}K=fe;break e;case 3:fe.flags=fe.flags&-65537|128;case 0:if(fe=ve.payload,_=typeof fe=="function"?fe.call(We,K,_):fe,_==null)break e;K=g({},K,_);break e;case 2:tn=!0}}_=d.callback,_!==null&&(e.flags|=64,X&&(e.flags|=8192),X=a.callbacks,X===null?a.callbacks=[_]:X.push(_))}else X={lane:_,tag:d.tag,payload:d.payload,callback:d.callback,next:null},Z===null?(B=Z=X,S=K):Z=Z.next=X,s|=_;if(d=d.next,d===null){if(d=a.shared.pending,d===null)break;X=d,d=X.next,X.next=null,a.lastBaseUpdate=X,a.shared.pending=null}}while(!0);Z===null&&(S=K),a.baseState=S,a.firstBaseUpdate=B,a.lastBaseUpdate=Z,i===null&&(a.shared.lanes=0),cn|=s,e.lanes=s,e.memoizedState=K}}function ad(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function id(e,t){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)ad(l[e],t)}var ra=h(null),qi=h(0);function od(e,t){e=Xl,L(qi,e),L(ra,t),Xl=e|t.baseLanes}function Ss(){L(qi,Xl),L(ra,ra.current)}function Cs(){Xl=qi.current,w(ra),w(qi)}var Kt=h(null),cl=null;function an(e){var t=e.alternate;L(dt,dt.current&1),L(Kt,e),cl===null&&(t===null||ra.current!==null||t.memoizedState!==null)&&(cl=e)}function Ts(e){L(dt,dt.current),L(Kt,e),cl===null&&(cl=e)}function sd(e){e.tag===22?(L(dt,dt.current),L(Kt,e),cl===null&&(cl=e)):on()}function on(){L(dt,dt.current),L(Kt,Kt.current)}function Wt(e){w(Kt),cl===e&&(cl=null),w(dt)}var dt=h(0);function Fi(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Ar(l)||Lr(l)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rl=0,Ee=null,Qe=null,gt=null,Yi=!1,ca=!1,On=!1,Xi=0,Pa=0,da=null,op=0;function st(){throw Error(r(321))}function js(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!Zt(e[l],t[l]))return!1;return!0}function Ns(e,t,l,n,a,i){return Rl=i,Ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,y.H=e===null||e.memoizedState===null?Gd:Fs,On=!1,i=l(n,a),On=!1,ca&&(i=cd(t,l,n,a)),rd(e),i}function rd(e){y.H=Ka;var t=Qe!==null&&Qe.next!==null;if(Rl=0,gt=Qe=Ee=null,Yi=!1,Pa=0,da=null,t)throw Error(r(300));e===null||bt||(e=e.dependencies,e!==null&&ki(e)&&(bt=!0))}function cd(e,t,l,n){Ee=e;var a=0;do{if(ca&&(da=null),Pa=0,ca=!1,25<=a)throw Error(r(301));if(a+=1,gt=Qe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}y.H=Vd,i=t(l,n)}while(ca);return i}function sp(){var e=y.H,t=e.useState()[0];return t=typeof t.then=="function"?Za(t):t,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(Ee.flags|=1024),t}function Es(){var e=Xi!==0;return Xi=0,e}function zs(e,t,l){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l}function Ms(e){if(Yi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yi=!1}Rl=0,gt=Qe=Ee=null,ca=!1,Pa=Xi=0,da=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gt===null?Ee.memoizedState=gt=e:gt=gt.next=e,gt}function ut(){if(Qe===null){var e=Ee.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var t=gt===null?Ee.memoizedState:gt.next;if(t!==null)gt=t,Qe=e;else{if(e===null)throw Ee.alternate===null?Error(r(467)):Error(r(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},gt===null?Ee.memoizedState=gt=e:gt=gt.next=e}return gt}function Gi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Za(e){var t=Pa;return Pa+=1,da===null&&(da=[]),e=Jc(da,e,t),t=Ee,(gt===null?t.memoizedState:gt.next)===null&&(t=t.alternate,y.H=t===null||t.memoizedState===null?Gd:Fs),e}function Vi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Za(e);if(e.$$typeof===te)return jt(e)}throw Error(r(438,String(e)))}function As(e){var t=null,l=Ee.updateQueue;if(l!==null&&(t=l.memoCache),t==null){var n=Ee.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),l===null&&(l=Gi(),Ee.updateQueue=l),l.memoCache=t,l=t.data[t.index],l===void 0)for(l=t.data[t.index]=Array(e),n=0;n<e;n++)l[n]=se;return t.index++,l}function Bl(e,t){return typeof t=="function"?t(e):t}function Pi(e){var t=ut();return Ls(t,Qe,e)}function Ls(e,t,l){var n=e.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=l;var a=e.baseQueue,i=n.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}t.baseQueue=a=i,n.pending=null}if(i=e.baseState,a===null)e.memoizedState=i;else{t=a.next;var d=s=null,S=null,B=t,Z=!1;do{var K=B.lane&-536870913;if(K!==B.lane?(He&K)===K:(Rl&K)===K){var _=B.revertLane;if(_===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),K===aa&&(Z=!0);else if((Rl&_)===_){B=B.next,_===aa&&(Z=!0);continue}else K={lane:0,revertLane:B.revertLane,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},S===null?(d=S=K,s=i):S=S.next=K,Ee.lanes|=_,cn|=_;K=B.action,On&&l(i,K),i=B.hasEagerState?B.eagerState:l(i,K)}else _={lane:K,revertLane:B.revertLane,gesture:B.gesture,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},S===null?(d=S=_,s=i):S=S.next=_,Ee.lanes|=K,cn|=K;B=B.next}while(B!==null&&B!==t);if(S===null?s=i:S.next=d,!Zt(i,e.memoizedState)&&(bt=!0,Z&&(l=ia,l!==null)))throw l;e.memoizedState=i,e.baseState=s,e.baseQueue=S,n.lastRenderedState=i}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ds(e){var t=ut(),l=t.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=e;var n=l.dispatch,a=l.pending,i=t.memoizedState;if(a!==null){l.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);Zt(i,t.memoizedState)||(bt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),l.lastRenderedState=i}return[i,n]}function dd(e,t,l){var n=Ee,a=ut(),i=Be;if(i){if(l===void 0)throw Error(r(407));l=l()}else l=t();var s=!Zt((Qe||a).memoizedState,l);if(s&&(a.memoizedState=l,bt=!0),a=a.queue,Rs(hd.bind(null,n,a,e),[e]),a.getSnapshot!==t||s||gt!==null&&gt.memoizedState.tag&1){if(n.flags|=2048,ua(9,{destroy:void 0},fd.bind(null,n,a,l,t),null),Ie===null)throw Error(r(349));i||(Rl&127)!==0||ud(n,t,l)}return l}function ud(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=Ee.updateQueue,t===null?(t=Gi(),Ee.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function fd(e,t,l,n){t.value=l,t.getSnapshot=n,pd(t)&&md(e)}function hd(e,t,l){return l(function(){pd(t)&&md(e)})}function pd(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!Zt(e,l)}catch{return!0}}function md(e){var t=zn(e,2);t!==null&&Yt(t,e,2)}function ks(e){var t=Dt();if(typeof e=="function"){var l=e;if(e=l(),On){Mt(!0);try{l()}finally{Mt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:e},t}function gd(e,t,l,n){return e.baseState=l,Ls(e,Qe,typeof n=="function"?n:Bl)}function rp(e,t,l,n,a){if(Ki(e))throw Error(r(485));if(e=t.action,e!==null){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};y.T!==null?l(!0):i.isTransition=!1,n(i),l=t.pending,l===null?(i.next=t.pending=i,bd(t,i)):(i.next=l.next,t.pending=l.next=i)}}function bd(e,t){var l=t.action,n=t.payload,a=e.state;if(t.isTransition){var i=y.T,s={};y.T=s;try{var d=l(a,n),S=y.S;S!==null&&S(s,d),xd(e,t,d)}catch(B){Hs(e,t,B)}finally{i!==null&&s.types!==null&&(i.types=s.types),y.T=i}}else try{i=l(a,n),xd(e,t,i)}catch(B){Hs(e,t,B)}}function xd(e,t,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(n){yd(e,t,n)},function(n){return Hs(e,t,n)}):yd(e,t,l)}function yd(e,t,l){t.status="fulfilled",t.value=l,vd(t),e.state=l,t=e.pending,t!==null&&(l=t.next,l===t?e.pending=null:(l=l.next,t.next=l,bd(e,l)))}function Hs(e,t,l){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=l,vd(t),t=t.next;while(t!==n)}e.action=null}function vd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wd(e,t){return t}function Sd(e,t){if(Be){var l=Ie.formState;if(l!==null){e:{var n=Ee;if(Be){if(et){t:{for(var a=et,i=rl;a.nodeType!==8;){if(!i){a=null;break t}if(a=dl(a.nextSibling),a===null){a=null;break t}}i=a.data,a=i==="F!"||i==="F"?a:null}if(a){et=dl(a.nextSibling),n=a.data==="F!";break e}}Jl(n)}n=!1}n&&(t=l[0])}}return l=Dt(),l.memoizedState=l.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wd,lastRenderedState:t},l.queue=n,l=Fd.bind(null,Ee,n),n.dispatch=l,n=ks(!1),i=qs.bind(null,Ee,!1,n.queue),n=Dt(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,l=rp.bind(null,Ee,a,i,l),a.dispatch=l,n.memoizedState=e,[t,l,!1]}function Cd(e){var t=ut();return Td(t,Qe,e)}function Td(e,t,l){if(t=Ls(e,t,wd)[0],e=Pi(Bl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Za(t)}catch(s){throw s===oa?Bi:s}else n=t;t=ut();var a=t.queue,i=a.dispatch;return l!==t.memoizedState&&(Ee.flags|=2048,ua(9,{destroy:void 0},cp.bind(null,a,l),null)),[n,i,e]}function cp(e,t){e.action=t}function jd(e){var t=ut(),l=Qe;if(l!==null)return Td(t,l,e);ut(),t=t.memoizedState,l=ut();var n=l.queue.dispatch;return l.memoizedState=e,[t,n,!1]}function ua(e,t,l,n){return e={tag:e,create:l,deps:n,inst:t,next:null},t=Ee.updateQueue,t===null&&(t=Gi(),Ee.updateQueue=t),l=t.lastEffect,l===null?t.lastEffect=e.next=e:(n=l.next,l.next=e,e.next=n,t.lastEffect=e),e}function Nd(){return ut().memoizedState}function Zi(e,t,l,n){var a=Dt();Ee.flags|=e,a.memoizedState=ua(1|t,{destroy:void 0},l,n===void 0?null:n)}function Qi(e,t,l,n){var a=ut();n=n===void 0?null:n;var i=a.memoizedState.inst;Qe!==null&&n!==null&&js(n,Qe.memoizedState.deps)?a.memoizedState=ua(t,i,l,n):(Ee.flags|=e,a.memoizedState=ua(1|t,i,l,n))}function Ed(e,t){Zi(8390656,8,e,t)}function Rs(e,t){Qi(2048,8,e,t)}function dp(e){Ee.flags|=4;var t=Ee.updateQueue;if(t===null)t=Gi(),Ee.updateQueue=t,t.events=[e];else{var l=t.events;l===null?t.events=[e]:l.push(e)}}function zd(e){var t=ut().memoizedState;return dp({ref:t,nextImpl:e}),function(){if((Ge&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Md(e,t){return Qi(4,2,e,t)}function Ad(e,t){return Qi(4,4,e,t)}function Ld(e,t){if(typeof t=="function"){e=e();var l=t(e);return function(){typeof l=="function"?l():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Dd(e,t,l){l=l!=null?l.concat([e]):null,Qi(4,4,Ld.bind(null,t,e),l)}function Bs(){}function kd(e,t){var l=ut();t=t===void 0?null:t;var n=l.memoizedState;return t!==null&&js(t,n[1])?n[0]:(l.memoizedState=[e,t],e)}function Hd(e,t){var l=ut();t=t===void 0?null:t;var n=l.memoizedState;if(t!==null&&js(t,n[1]))return n[0];if(n=e(),On){Mt(!0);try{e()}finally{Mt(!1)}}return l.memoizedState=[n,t],n}function Os(e,t,l){return l===void 0||(Rl&1073741824)!==0&&(He&261930)===0?e.memoizedState=t:(e.memoizedState=l,e=Ru(),Ee.lanes|=e,cn|=e,l)}function Rd(e,t,l,n){return Zt(l,t)?l:ra.current!==null?(e=Os(e,l,n),Zt(e,t)||(bt=!0),e):(Rl&42)===0||(Rl&1073741824)!==0&&(He&261930)===0?(bt=!0,e.memoizedState=l):(e=Ru(),Ee.lanes|=e,cn|=e,t)}function Bd(e,t,l,n,a){var i=ee.p;ee.p=i!==0&&8>i?i:8;var s=y.T,d={};y.T=d,qs(e,!1,t,l);try{var S=a(),B=y.S;if(B!==null&&B(d,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var Z=ip(S,n);Qa(e,t,Z,Jt(e))}else Qa(e,t,n,Jt(e))}catch(K){Qa(e,t,{then:function(){},status:"rejected",reason:K},Jt())}finally{ee.p=i,s!==null&&d.types!==null&&(s.types=d.types),y.T=s}}function up(){}function _s(e,t,l,n){if(e.tag!==5)throw Error(r(476));var a=Od(e).queue;Bd(e,a,t,re,l===null?up:function(){return _d(e),l(n)})}function Od(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:re},next:null};var l={};return t.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bl,lastRenderedState:l},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _d(e){var t=Od(e);t.next===null&&(t=e.alternate.memoizedState),Qa(e,t.next.queue,{},Jt())}function Us(){return jt(ui)}function Ud(){return ut().memoizedState}function qd(){return ut().memoizedState}function fp(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var l=Jt();e=ln(l);var n=nn(t,e,l);n!==null&&(Yt(n,t,l),Xa(n,t,l)),t={cache:ps()},e.payload=t;return}t=t.return}}function hp(e,t,l){var n=Jt();l={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ki(e)?Yd(t,l):(l=ns(e,t,l,n),l!==null&&(Yt(l,e,n),Xd(l,t,n)))}function Fd(e,t,l){var n=Jt();Qa(e,t,l,n)}function Qa(e,t,l,n){var a={lane:n,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Ki(e))Yd(t,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,d=i(s,l);if(a.hasEagerState=!0,a.eagerState=d,Zt(d,s))return Mi(e,t,a,0),Ie===null&&zi(),!1}catch{}finally{}if(l=ns(e,t,a,n),l!==null)return Yt(l,e,n),Xd(l,t,n),!0}return!1}function qs(e,t,l,n){if(n={lane:2,revertLane:xr(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ki(e)){if(t)throw Error(r(479))}else t=ns(e,l,n,2),t!==null&&Yt(t,e,2)}function Ki(e){var t=e.alternate;return e===Ee||t!==null&&t===Ee}function Yd(e,t){ca=Yi=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function Xd(e,t,l){if((l&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,Xn(e,l)}}var Ka={readContext:jt,use:Vi,useCallback:st,useContext:st,useEffect:st,useImperativeHandle:st,useLayoutEffect:st,useInsertionEffect:st,useMemo:st,useReducer:st,useRef:st,useState:st,useDebugValue:st,useDeferredValue:st,useTransition:st,useSyncExternalStore:st,useId:st,useHostTransitionStatus:st,useFormState:st,useActionState:st,useOptimistic:st,useMemoCache:st,useCacheRefresh:st};Ka.useEffectEvent=st;var Gd={readContext:jt,use:Vi,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:jt,useEffect:Ed,useImperativeHandle:function(e,t,l){l=l!=null?l.concat([e]):null,Zi(4194308,4,Ld.bind(null,t,e),l)},useLayoutEffect:function(e,t){return Zi(4194308,4,e,t)},useInsertionEffect:function(e,t){Zi(4,2,e,t)},useMemo:function(e,t){var l=Dt();t=t===void 0?null:t;var n=e();if(On){Mt(!0);try{e()}finally{Mt(!1)}}return l.memoizedState=[n,t],n},useReducer:function(e,t,l){var n=Dt();if(l!==void 0){var a=l(t);if(On){Mt(!0);try{l(t)}finally{Mt(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=hp.bind(null,Ee,e),[n.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=ks(e);var t=e.queue,l=Fd.bind(null,Ee,t);return t.dispatch=l,[e.memoizedState,l]},useDebugValue:Bs,useDeferredValue:function(e,t){var l=Dt();return Os(l,e,t)},useTransition:function(){var e=ks(!1);return e=Bd.bind(null,Ee,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,l){var n=Ee,a=Dt();if(Be){if(l===void 0)throw Error(r(407));l=l()}else{if(l=t(),Ie===null)throw Error(r(349));(He&127)!==0||ud(n,t,l)}a.memoizedState=l;var i={value:l,getSnapshot:t};return a.queue=i,Ed(hd.bind(null,n,i,e),[e]),n.flags|=2048,ua(9,{destroy:void 0},fd.bind(null,n,i,l,t),null),l},useId:function(){var e=Dt(),t=Ie.identifierPrefix;if(Be){var l=Tl,n=Cl;l=(n&~(1<<32-ke(n)-1)).toString(32)+l,t="_"+t+"R_"+l,l=Xi++,0<l&&(t+="H"+l.toString(32)),t+="_"}else l=op++,t="_"+t+"r_"+l.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Us,useFormState:Sd,useActionState:Sd,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=l,t=qs.bind(null,Ee,!0,l),l.dispatch=t,[e,t]},useMemoCache:As,useCacheRefresh:function(){return Dt().memoizedState=fp.bind(null,Ee)},useEffectEvent:function(e){var t=Dt(),l={impl:e};return t.memoizedState=l,function(){if((Ge&2)!==0)throw Error(r(440));return l.impl.apply(void 0,arguments)}}},Fs={readContext:jt,use:Vi,useCallback:kd,useContext:jt,useEffect:Rs,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ad,useMemo:Hd,useReducer:Pi,useRef:Nd,useState:function(){return Pi(Bl)},useDebugValue:Bs,useDeferredValue:function(e,t){var l=ut();return Rd(l,Qe.memoizedState,e,t)},useTransition:function(){var e=Pi(Bl)[0],t=ut().memoizedState;return[typeof e=="boolean"?e:Za(e),t]},useSyncExternalStore:dd,useId:Ud,useHostTransitionStatus:Us,useFormState:Cd,useActionState:Cd,useOptimistic:function(e,t){var l=ut();return gd(l,Qe,e,t)},useMemoCache:As,useCacheRefresh:qd};Fs.useEffectEvent=zd;var Vd={readContext:jt,use:Vi,useCallback:kd,useContext:jt,useEffect:Rs,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ad,useMemo:Hd,useReducer:Ds,useRef:Nd,useState:function(){return Ds(Bl)},useDebugValue:Bs,useDeferredValue:function(e,t){var l=ut();return Qe===null?Os(l,e,t):Rd(l,Qe.memoizedState,e,t)},useTransition:function(){var e=Ds(Bl)[0],t=ut().memoizedState;return[typeof e=="boolean"?e:Za(e),t]},useSyncExternalStore:dd,useId:Ud,useHostTransitionStatus:Us,useFormState:jd,useActionState:jd,useOptimistic:function(e,t){var l=ut();return Qe!==null?gd(l,Qe,e,t):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:As,useCacheRefresh:qd};Vd.useEffectEvent=zd;function Ys(e,t,l,n){t=e.memoizedState,l=l(n,t),l=l==null?t:g({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var Xs={enqueueSetState:function(e,t,l){e=e._reactInternals;var n=Jt(),a=ln(n);a.payload=t,l!=null&&(a.callback=l),t=nn(e,a,n),t!==null&&(Yt(t,e,n),Xa(t,e,n))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var n=Jt(),a=ln(n);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=nn(e,a,n),t!==null&&(Yt(t,e,n),Xa(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=Jt(),n=ln(l);n.tag=2,t!=null&&(n.callback=t),t=nn(e,n,l),t!==null&&(Yt(t,e,l),Xa(t,e,l))}};function Pd(e,t,l,n,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!Ra(l,n)||!Ra(a,i):!0}function Zd(e,t,l,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,n),t.state!==e&&Xs.enqueueReplaceState(t,t.state,null)}function _n(e,t){var l=t;if("ref"in t){l={};for(var n in t)n!=="ref"&&(l[n]=t[n])}if(e=e.defaultProps){l===t&&(l=g({},l));for(var a in e)l[a]===void 0&&(l[a]=e[a])}return l}function Qd(e){Ei(e)}function Kd(e){console.error(e)}function Wd(e){Ei(e)}function Wi(e,t){try{var l=e.onUncaughtError;l(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function $d(e,t,l){try{var n=e.onCaughtError;n(l.value,{componentStack:l.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Gs(e,t,l){return l=ln(l),l.tag=3,l.payload={element:null},l.callback=function(){Wi(e,t)},l}function Id(e){return e=ln(e),e.tag=3,e}function Jd(e,t,l,n){var a=l.type.getDerivedStateFromError;if(typeof a=="function"){var i=n.value;e.payload=function(){return a(i)},e.callback=function(){$d(t,l,n)}}var s=l.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){$d(t,l,n),typeof a!="function"&&(dn===null?dn=new Set([this]):dn.add(this));var d=n.stack;this.componentDidCatch(n.value,{componentStack:d!==null?d:""})})}function pp(e,t,l,n,a){if(l.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=l.alternate,t!==null&&na(t,l,a,!0),l=Kt.current,l!==null){switch(l.tag){case 31:case 13:return cl===null?ro():l.alternate===null&&rt===0&&(rt=3),l.flags&=-257,l.flags|=65536,l.lanes=a,n===Oi?l.flags|=16384:(t=l.updateQueue,t===null?l.updateQueue=new Set([n]):t.add(n),mr(e,n,a)),!1;case 22:return l.flags|=65536,n===Oi?l.flags|=16384:(t=l.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},l.updateQueue=t):(l=t.retryQueue,l===null?t.retryQueue=new Set([n]):l.add(n)),mr(e,n,a)),!1}throw Error(r(435,l.tag))}return mr(e,n,a),ro(),!1}if(Be)return t=Kt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==cs&&(e=Error(r(422),{cause:n}),_a(il(e,l)))):(n!==cs&&(t=Error(r(423),{cause:n}),_a(il(t,l))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=il(n,l),a=Gs(e.stateNode,n,a),vs(e,a),rt!==4&&(rt=2)),!1;var i=Error(r(520),{cause:n});if(i=il(i,l),ni===null?ni=[i]:ni.push(i),rt!==4&&(rt=2),t===null)return!0;n=il(n,l),l=t;do{switch(l.tag){case 3:return l.flags|=65536,e=a&-a,l.lanes|=e,e=Gs(l.stateNode,n,e),vs(l,e),!1;case 1:if(t=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(dn===null||!dn.has(i))))return l.flags|=65536,a&=-a,l.lanes|=a,a=Id(a),Jd(a,e,l,n),vs(l,a),!1}l=l.return}while(l!==null);return!1}var Vs=Error(r(461)),bt=!1;function Nt(e,t,l,n){t.child=e===null?nd(t,null,l,n):Bn(t,e.child,l,n)}function eu(e,t,l,n,a){l=l.render;var i=t.ref;if("ref"in n){var s={};for(var d in n)d!=="ref"&&(s[d]=n[d])}else s=n;return Dn(t),n=Ns(e,t,l,s,i,a),d=Es(),e!==null&&!bt?(zs(e,t,a),Ol(e,t,a)):(Be&&d&&ss(t),t.flags|=1,Nt(e,t,n,a),t.child)}function tu(e,t,l,n,a){if(e===null){var i=l.type;return typeof i=="function"&&!as(i)&&i.defaultProps===void 0&&l.compare===null?(t.tag=15,t.type=i,lu(e,t,i,n,a)):(e=Li(l.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!Js(e,a)){var s=i.memoizedProps;if(l=l.compare,l=l!==null?l:Ra,l(s,n)&&e.ref===t.ref)return Ol(e,t,a)}return t.flags|=1,e=Ll(i,n),e.ref=t.ref,e.return=t,t.child=e}function lu(e,t,l,n,a){if(e!==null){var i=e.memoizedProps;if(Ra(i,n)&&e.ref===t.ref)if(bt=!1,t.pendingProps=n=i,Js(e,a))(e.flags&131072)!==0&&(bt=!0);else return t.lanes=e.lanes,Ol(e,t,a)}return Ps(e,t,l,n,a)}function nu(e,t,l,n){var a=n.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~i}else n=0,t.child=null;return au(e,t,i,l,n)}if((l&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ri(t,i!==null?i.cachePool:null),i!==null?od(t,i):Ss(),sd(t);else return n=t.lanes=536870912,au(e,t,i!==null?i.baseLanes|l:l,l,n)}else i!==null?(Ri(t,i.cachePool),od(t,i),on(),t.memoizedState=null):(e!==null&&Ri(t,null),Ss(),on());return Nt(e,t,a,l),t.child}function Wa(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function au(e,t,l,n,a){var i=gs();return i=i===null?null:{parent:mt._currentValue,pool:i},t.memoizedState={baseLanes:l,cachePool:i},e!==null&&Ri(t,null),Ss(),sd(t),e!==null&&na(e,t,n,!0),t.childLanes=a,null}function $i(e,t){return t=Ji({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function iu(e,t,l){return Bn(t,e.child,null,l),e=$i(t,t.pendingProps),e.flags|=2,Wt(t),t.memoizedState=null,e}function mp(e,t,l){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Be){if(n.mode==="hidden")return e=$i(t,n),t.lanes=536870912,Wa(null,e);if(Ts(t),(e=et)?(e=xf(e,rl),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$l!==null?{id:Cl,overflow:Tl}:null,retryLane:536870912,hydrationErrors:null},l=Yc(e),l.return=t,t.child=l,Tt=t,et=null)):e=null,e===null)throw Jl(t);return t.lanes=536870912,null}return $i(t,n)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(Ts(t),a)if(t.flags&256)t.flags&=-257,t=iu(e,t,l);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(bt||na(e,t,l,!1),a=(l&e.childLanes)!==0,bt||a){if(n=Ie,n!==null&&(s=Pl(n,l),s!==0&&s!==i.retryLane))throw i.retryLane=s,zn(e,s),Yt(n,e,s),Vs;ro(),t=iu(e,t,l)}else e=i.treeContext,et=dl(s.nextSibling),Tt=t,Be=!0,Il=null,rl=!1,e!==null&&Vc(t,e),t=$i(t,n),t.flags|=4096;return t}return e=Ll(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ii(e,t){var l=t.ref;if(l===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(e===null||e.ref!==l)&&(t.flags|=4194816)}}function Ps(e,t,l,n,a){return Dn(t),l=Ns(e,t,l,n,void 0,a),n=Es(),e!==null&&!bt?(zs(e,t,a),Ol(e,t,a)):(Be&&n&&ss(t),t.flags|=1,Nt(e,t,l,a),t.child)}function ou(e,t,l,n,a,i){return Dn(t),t.updateQueue=null,l=cd(t,n,l,a),rd(e),n=Es(),e!==null&&!bt?(zs(e,t,i),Ol(e,t,i)):(Be&&n&&ss(t),t.flags|=1,Nt(e,t,l,i),t.child)}function su(e,t,l,n,a){if(Dn(t),t.stateNode===null){var i=Jn,s=l.contextType;typeof s=="object"&&s!==null&&(i=jt(s)),i=new l(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Xs,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},xs(t),s=l.contextType,i.context=typeof s=="object"&&s!==null?jt(s):Jn,i.state=t.memoizedState,s=l.getDerivedStateFromProps,typeof s=="function"&&(Ys(t,l,s,n),i.state=t.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&Xs.enqueueReplaceState(i,i.state,null),Va(t,n,i,a),Ga(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var d=t.memoizedProps,S=_n(l,d);i.props=S;var B=i.context,Z=l.contextType;s=Jn,typeof Z=="object"&&Z!==null&&(s=jt(Z));var K=l.getDerivedStateFromProps;Z=typeof K=="function"||typeof i.getSnapshotBeforeUpdate=="function",d=t.pendingProps!==d,Z||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d||B!==s)&&Zd(t,i,n,s),tn=!1;var _=t.memoizedState;i.state=_,Va(t,n,i,a),Ga(),B=t.memoizedState,d||_!==B||tn?(typeof K=="function"&&(Ys(t,l,K,n),B=t.memoizedState),(S=tn||Pd(t,l,S,n,_,B,s))?(Z||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=B),i.props=n,i.state=B,i.context=s,n=S):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,ys(e,t),s=t.memoizedProps,Z=_n(l,s),i.props=Z,K=t.pendingProps,_=i.context,B=l.contextType,S=Jn,typeof B=="object"&&B!==null&&(S=jt(B)),d=l.getDerivedStateFromProps,(B=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==K||_!==S)&&Zd(t,i,n,S),tn=!1,_=t.memoizedState,i.state=_,Va(t,n,i,a),Ga();var X=t.memoizedState;s!==K||_!==X||tn||e!==null&&e.dependencies!==null&&ki(e.dependencies)?(typeof d=="function"&&(Ys(t,l,d,n),X=t.memoizedState),(Z=tn||Pd(t,l,Z,n,_,X,S)||e!==null&&e.dependencies!==null&&ki(e.dependencies))?(B||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,X,S),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,X,S)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=X),i.props=n,i.state=X,i.context=S,n=Z):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Ii(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,l=n&&typeof l.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=Bn(t,e.child,null,a),t.child=Bn(t,null,l,a)):Nt(e,t,l,a),t.memoizedState=i.state,e=t.child):e=Ol(e,t,a),e}function ru(e,t,l,n){return An(),t.flags|=256,Nt(e,t,l,n),t.child}var Zs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qs(e){return{baseLanes:e,cachePool:$c()}}function Ks(e,t,l){return e=e!==null?e.childLanes&~l:0,t&&(e|=It),e}function cu(e,t,l){var n=t.pendingProps,a=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(dt.current&2)!==0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!==0,t.flags&=-33,e===null){if(Be){if(a?an(t):on(),(e=et)?(e=xf(e,rl),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$l!==null?{id:Cl,overflow:Tl}:null,retryLane:536870912,hydrationErrors:null},l=Yc(e),l.return=t,t.child=l,Tt=t,et=null)):e=null,e===null)throw Jl(t);return Lr(e)?t.lanes=32:t.lanes=536870912,null}var d=n.children;return n=n.fallback,a?(on(),a=t.mode,d=Ji({mode:"hidden",children:d},a),n=Mn(n,a,l,null),d.return=t,n.return=t,d.sibling=n,t.child=d,n=t.child,n.memoizedState=Qs(l),n.childLanes=Ks(e,s,l),t.memoizedState=Zs,Wa(null,n)):(an(t),Ws(t,d))}var S=e.memoizedState;if(S!==null&&(d=S.dehydrated,d!==null)){if(i)t.flags&256?(an(t),t.flags&=-257,t=$s(e,t,l)):t.memoizedState!==null?(on(),t.child=e.child,t.flags|=128,t=null):(on(),d=n.fallback,a=t.mode,n=Ji({mode:"visible",children:n.children},a),d=Mn(d,a,l,null),d.flags|=2,n.return=t,d.return=t,n.sibling=d,t.child=n,Bn(t,e.child,null,l),n=t.child,n.memoizedState=Qs(l),n.childLanes=Ks(e,s,l),t.memoizedState=Zs,t=Wa(null,n));else if(an(t),Lr(d)){if(s=d.nextSibling&&d.nextSibling.dataset,s)var B=s.dgst;s=B,n=Error(r(419)),n.stack="",n.digest=s,_a({value:n,source:null,stack:null}),t=$s(e,t,l)}else if(bt||na(e,t,l,!1),s=(l&e.childLanes)!==0,bt||s){if(s=Ie,s!==null&&(n=Pl(s,l),n!==0&&n!==S.retryLane))throw S.retryLane=n,zn(e,n),Yt(s,e,n),Vs;Ar(d)||ro(),t=$s(e,t,l)}else Ar(d)?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,et=dl(d.nextSibling),Tt=t,Be=!0,Il=null,rl=!1,e!==null&&Vc(t,e),t=Ws(t,n.children),t.flags|=4096);return t}return a?(on(),d=n.fallback,a=t.mode,S=e.child,B=S.sibling,n=Ll(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,B!==null?d=Ll(B,d):(d=Mn(d,a,l,null),d.flags|=2),d.return=t,n.return=t,n.sibling=d,t.child=n,Wa(null,n),n=t.child,d=e.child.memoizedState,d===null?d=Qs(l):(a=d.cachePool,a!==null?(S=mt._currentValue,a=a.parent!==S?{parent:S,pool:S}:a):a=$c(),d={baseLanes:d.baseLanes|l,cachePool:a}),n.memoizedState=d,n.childLanes=Ks(e,s,l),t.memoizedState=Zs,Wa(e.child,n)):(an(t),l=e.child,e=l.sibling,l=Ll(l,{mode:"visible",children:n.children}),l.return=t,l.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=l,t.memoizedState=null,l)}function Ws(e,t){return t=Ji({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ji(e,t){return e=Qt(22,e,null,t),e.lanes=0,e}function $s(e,t,l){return Bn(t,e.child,null,l),e=Ws(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function du(e,t,l){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),fs(e.return,t,l)}function Is(e,t,l,n,a,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:l,tailMode:a,treeForkCount:i}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=l,s.tailMode=a,s.treeForkCount=i)}function uu(e,t,l){var n=t.pendingProps,a=n.revealOrder,i=n.tail;n=n.children;var s=dt.current,d=(s&2)!==0;if(d?(s=s&1|2,t.flags|=128):s&=1,L(dt,s),Nt(e,t,n,l),n=Be?Oa:0,!d&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&du(e,l,t);else if(e.tag===19)du(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(l=t.child,a=null;l!==null;)e=l.alternate,e!==null&&Fi(e)===null&&(a=l),l=l.sibling;l=a,l===null?(a=t.child,t.child=null):(a=l.sibling,l.sibling=null),Is(t,!1,a,l,i,n);break;case"backwards":case"unstable_legacy-backwards":for(l=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Fi(e)===null){t.child=a;break}e=a.sibling,a.sibling=l,l=a,a=e}Is(t,!0,l,null,i,n);break;case"together":Is(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ol(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),cn|=t.lanes,(l&t.childLanes)===0)if(e!==null){if(na(e,t,l,!1),(l&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,l=Ll(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=Ll(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function Js(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ki(e)))}function gp(e,t,l){switch(t.tag){case 3:de(t,t.stateNode.containerInfo),en(t,mt,e.memoizedState.cache),An();break;case 27:case 5:Me(t);break;case 4:de(t,t.stateNode.containerInfo);break;case 10:en(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ts(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(an(t),t.flags|=128,null):(l&t.child.childLanes)!==0?cu(e,t,l):(an(t),e=Ol(e,t,l),e!==null?e.sibling:null);an(t);break;case 19:var a=(e.flags&128)!==0;if(n=(l&t.childLanes)!==0,n||(na(e,t,l,!1),n=(l&t.childLanes)!==0),a){if(n)return uu(e,t,l);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),L(dt,dt.current),n)break;return null;case 22:return t.lanes=0,nu(e,t,l,t.pendingProps);case 24:en(t,mt,e.memoizedState.cache)}return Ol(e,t,l)}function fu(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps)bt=!0;else{if(!Js(e,l)&&(t.flags&128)===0)return bt=!1,gp(e,t,l);bt=(e.flags&131072)!==0}else bt=!1,Be&&(t.flags&1048576)!==0&&Gc(t,Oa,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Hn(t.elementType),t.type=e,typeof e=="function")as(e)?(n=_n(e,n),t.tag=1,t=su(null,t,e,n,l)):(t.tag=0,t=Ps(null,t,e,n,l));else{if(e!=null){var a=e.$$typeof;if(a===G){t.tag=11,t=eu(null,t,e,n,l);break e}else if(a===k){t.tag=14,t=tu(null,t,e,n,l);break e}}throw t=P(e)||e,Error(r(306,t,""))}}return t;case 0:return Ps(e,t,t.type,t.pendingProps,l);case 1:return n=t.type,a=_n(n,t.pendingProps),su(e,t,n,a,l);case 3:e:{if(de(t,t.stateNode.containerInfo),e===null)throw Error(r(387));n=t.pendingProps;var i=t.memoizedState;a=i.element,ys(e,t),Va(t,n,null,l);var s=t.memoizedState;if(n=s.cache,en(t,mt,n),n!==i.cache&&hs(t,[mt],l,!0),Ga(),n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=ru(e,t,n,l);break e}else if(n!==a){a=il(Error(r(424)),t),_a(a),t=ru(e,t,n,l);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(et=dl(e.firstChild),Tt=t,Be=!0,Il=null,rl=!0,l=nd(t,null,n,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(An(),n===a){t=Ol(e,t,l);break e}Nt(e,t,n,l)}t=t.child}return t;case 26:return Ii(e,t),e===null?(l=Tf(t.type,null,t.pendingProps,null))?t.memoizedState=l:Be||(l=t.type,e=t.pendingProps,n=go($.current).createElement(l),n[nt]=t,n[ht]=e,Et(n,l,e),pt(n),t.stateNode=n):t.memoizedState=Tf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Me(t),e===null&&Be&&(n=t.stateNode=wf(t.type,t.pendingProps,$.current),Tt=t,rl=!0,a=et,pn(t.type)?(Dr=a,et=dl(n.firstChild)):et=a),Nt(e,t,t.pendingProps.children,l),Ii(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Be&&((a=n=et)&&(n=Pp(n,t.type,t.pendingProps,rl),n!==null?(t.stateNode=n,Tt=t,et=dl(n.firstChild),rl=!1,a=!0):a=!1),a||Jl(t)),Me(t),a=t.type,i=t.pendingProps,s=e!==null?e.memoizedProps:null,n=i.children,Er(a,i)?n=null:s!==null&&Er(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Ns(e,t,sp,null,null,l),ui._currentValue=a),Ii(e,t),Nt(e,t,n,l),t.child;case 6:return e===null&&Be&&((e=l=et)&&(l=Zp(l,t.pendingProps,rl),l!==null?(t.stateNode=l,Tt=t,et=null,e=!0):e=!1),e||Jl(t)),null;case 13:return cu(e,t,l);case 4:return de(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Bn(t,null,n,l):Nt(e,t,n,l),t.child;case 11:return eu(e,t,t.type,t.pendingProps,l);case 7:return Nt(e,t,t.pendingProps,l),t.child;case 8:return Nt(e,t,t.pendingProps.children,l),t.child;case 12:return Nt(e,t,t.pendingProps.children,l),t.child;case 10:return n=t.pendingProps,en(t,t.type,n.value),Nt(e,t,n.children,l),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,Dn(t),a=jt(a),n=n(a),t.flags|=1,Nt(e,t,n,l),t.child;case 14:return tu(e,t,t.type,t.pendingProps,l);case 15:return lu(e,t,t.type,t.pendingProps,l);case 19:return uu(e,t,l);case 31:return mp(e,t,l);case 22:return nu(e,t,l,t.pendingProps);case 24:return Dn(t),n=jt(mt),e===null?(a=gs(),a===null&&(a=Ie,i=ps(),a.pooledCache=i,i.refCount++,i!==null&&(a.pooledCacheLanes|=l),a=i),t.memoizedState={parent:n,cache:a},xs(t),en(t,mt,a)):((e.lanes&l)!==0&&(ys(e,t),Va(t,null,null,l),Ga()),a=e.memoizedState,i=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),en(t,mt,n)):(n=i.cache,en(t,mt,n),n!==a.cache&&hs(t,[mt],l,!0))),Nt(e,t,t.pendingProps.children,l),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function _l(e){e.flags|=4}function er(e,t,l,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Uu())e.flags|=8192;else throw Rn=Oi,bs}else e.flags&=-16777217}function hu(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Mf(t))if(Uu())e.flags|=8192;else throw Rn=Oi,bs}function eo(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Sn():536870912,e.lanes|=t,ma|=t)}function $a(e,t){if(!Be)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var n=null;l!==null;)l.alternate!==null&&(n=l),l=l.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function tt(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,n=0;if(t)for(var a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)l|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=l,t}function bp(e,t,l){var n=t.pendingProps;switch(rs(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tt(t),null;case 1:return tt(t),null;case 3:return l=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Hl(mt),ue(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(la(t)?_l(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ds())),tt(t),null;case 26:var a=t.type,i=t.memoizedState;return e===null?(_l(t),i!==null?(tt(t),hu(t,i)):(tt(t),er(t,a,null,n,l))):i?i!==e.memoizedState?(_l(t),tt(t),hu(t,i)):(tt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&_l(t),tt(t),er(t,a,e,n,l)),null;case 27:if(Te(t),l=$.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return tt(t),null}e=U.current,la(t)?Pc(t):(e=wf(a,n,l),t.stateNode=e,_l(t))}return tt(t),null;case 5:if(Te(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return tt(t),null}if(i=U.current,la(t))Pc(t);else{var s=go($.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?s.createElement(a,{is:n.is}):s.createElement(a)}}i[nt]=t,i[ht]=n;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break e;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=i;e:switch(Et(i,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&_l(t)}}return tt(t),er(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,l),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&_l(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(r(166));if(e=$.current,la(t)){if(e=t.stateNode,l=t.memoizedProps,n=null,a=Tt,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[nt]=t,e=!!(e.nodeValue===l||n!==null&&n.suppressHydrationWarning===!0||df(e.nodeValue,l)),e||Jl(t,!0)}else e=go(e).createTextNode(n),e[nt]=t,t.stateNode=e}return tt(t),null;case 31:if(l=t.memoizedState,e===null||e.memoizedState!==null){if(n=la(t),l!==null){if(e===null){if(!n)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[nt]=t}else An(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;tt(t),e=!1}else l=ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return t.flags&256?(Wt(t),t):(Wt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return tt(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=la(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));a[nt]=t}else An(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;tt(t),a=!1}else a=ds(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Wt(t),t):(Wt(t),null)}return Wt(t),(t.flags&128)!==0?(t.lanes=l,t):(l=n!==null,e=e!==null&&e.memoizedState!==null,l&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==a&&(n.flags|=2048)),l!==e&&l&&(t.child.flags|=8192),eo(t,t.updateQueue),tt(t),null);case 4:return ue(),e===null&&Sr(t.stateNode.containerInfo),tt(t),null;case 10:return Hl(t.type),tt(t),null;case 19:if(w(dt),n=t.memoizedState,n===null)return tt(t),null;if(a=(t.flags&128)!==0,i=n.rendering,i===null)if(a)$a(n,!1);else{if(rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=Fi(e),i!==null){for(t.flags|=128,$a(n,!1),e=i.updateQueue,t.updateQueue=e,eo(t,e),t.subtreeFlags=0,e=l,l=t.child;l!==null;)Fc(l,e),l=l.sibling;return L(dt,dt.current&1|2),Be&&Dl(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&_e()>io&&(t.flags|=128,a=!0,$a(n,!1),t.lanes=4194304)}else{if(!a)if(e=Fi(i),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,eo(t,e),$a(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!Be)return tt(t),null}else 2*_e()-n.renderingStartTime>io&&l!==536870912&&(t.flags|=128,a=!0,$a(n,!1),t.lanes=4194304);n.isBackwards?(i.sibling=t.child,t.child=i):(e=n.last,e!==null?e.sibling=i:t.child=i,n.last=i)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=_e(),e.sibling=null,l=dt.current,L(dt,a?l&1|2:l&1),Be&&Dl(t,n.treeForkCount),e):(tt(t),null);case 22:case 23:return Wt(t),Cs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(l&536870912)!==0&&(t.flags&128)===0&&(tt(t),t.subtreeFlags&6&&(t.flags|=8192)):tt(t),l=t.updateQueue,l!==null&&eo(t,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==l&&(t.flags|=2048),e!==null&&w(kn),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Hl(mt),tt(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function xp(e,t){switch(rs(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Hl(mt),ue(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Te(t),null;case 31:if(t.memoizedState!==null){if(Wt(t),t.alternate===null)throw Error(r(340));An()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Wt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));An()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return w(dt),null;case 4:return ue(),null;case 10:return Hl(t.type),null;case 22:case 23:return Wt(t),Cs(),e!==null&&w(kn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Hl(mt),null;case 25:return null;default:return null}}function pu(e,t){switch(rs(t),t.tag){case 3:Hl(mt),ue();break;case 26:case 27:case 5:Te(t);break;case 4:ue();break;case 31:t.memoizedState!==null&&Wt(t);break;case 13:Wt(t);break;case 19:w(dt);break;case 10:Hl(t.type);break;case 22:case 23:Wt(t),Cs(),e!==null&&w(kn);break;case 24:Hl(mt)}}function Ia(e,t){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var a=n.next;l=a;do{if((l.tag&e)===e){n=void 0;var i=l.create,s=l.inst;n=i(),s.destroy=n}l=l.next}while(l!==a)}}catch(d){Ze(t,t.return,d)}}function sn(e,t,l){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){var s=n.inst,d=s.destroy;if(d!==void 0){s.destroy=void 0,a=t;var S=l,B=d;try{B()}catch(Z){Ze(a,S,Z)}}}n=n.next}while(n!==i)}}catch(Z){Ze(t,t.return,Z)}}function mu(e){var t=e.updateQueue;if(t!==null){var l=e.stateNode;try{id(t,l)}catch(n){Ze(e,e.return,n)}}}function gu(e,t,l){l.props=_n(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(n){Ze(e,t,n)}}function Ja(e,t){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof l=="function"?e.refCleanup=l(n):l.current=n}}catch(a){Ze(e,t,a)}}function jl(e,t){var l=e.ref,n=e.refCleanup;if(l!==null)if(typeof n=="function")try{n()}catch(a){Ze(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(a){Ze(e,t,a)}else l.current=null}function bu(e){var t=e.type,l=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break e;case"img":l.src?n.src=l.src:l.srcSet&&(n.srcset=l.srcSet)}}catch(a){Ze(e,e.return,a)}}function tr(e,t,l){try{var n=e.stateNode;qp(n,e.type,l,t),n[ht]=t}catch(a){Ze(e,e.return,a)}}function xu(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pn(e.type)||e.tag===4}function lr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||xu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function nr(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(e,t):(t=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,t.appendChild(e),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=Ml));else if(n!==4&&(n===27&&pn(e.type)&&(l=e.stateNode,t=null),e=e.child,e!==null))for(nr(e,t,l),e=e.sibling;e!==null;)nr(e,t,l),e=e.sibling}function to(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(n!==4&&(n===27&&pn(e.type)&&(l=e.stateNode),e=e.child,e!==null))for(to(e,t,l),e=e.sibling;e!==null;)to(e,t,l),e=e.sibling}function yu(e){var t=e.stateNode,l=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Et(t,n,l),t[nt]=e,t[ht]=l}catch(i){Ze(e,e.return,i)}}var Ul=!1,xt=!1,ar=!1,vu=typeof WeakSet=="function"?WeakSet:Set,St=null;function yp(e,t){if(e=e.containerInfo,jr=Co,e=Dc(e),$o(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var a=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var s=0,d=-1,S=-1,B=0,Z=0,K=e,_=null;t:for(;;){for(var X;K!==l||a!==0&&K.nodeType!==3||(d=s+a),K!==i||n!==0&&K.nodeType!==3||(S=s+n),K.nodeType===3&&(s+=K.nodeValue.length),(X=K.firstChild)!==null;)_=K,K=X;for(;;){if(K===e)break t;if(_===l&&++B===a&&(d=s),_===i&&++Z===n&&(S=s),(X=K.nextSibling)!==null)break;K=_,_=K.parentNode}K=X}l=d===-1||S===-1?null:{start:d,end:S}}else l=null}l=l||{start:0,end:0}}else l=null;for(Nr={focusedElem:e,selectionRange:l},Co=!1,St=t;St!==null;)if(t=St,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,St=e;else for(;St!==null;){switch(t=St,i=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(l=0;l<e.length;l++)a=e[l],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,l=t,a=i.memoizedProps,i=i.memoizedState,n=l.stateNode;try{var fe=_n(l.type,a);e=n.getSnapshotBeforeUpdate(fe,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(ve){Ze(l,l.return,ve)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,l=e.nodeType,l===9)Mr(e);else if(l===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Mr(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,St=e;break}St=t.return}}function wu(e,t,l){var n=l.flags;switch(l.tag){case 0:case 11:case 15:Fl(e,l),n&4&&Ia(5,l);break;case 1:if(Fl(e,l),n&4)if(e=l.stateNode,t===null)try{e.componentDidMount()}catch(s){Ze(l,l.return,s)}else{var a=_n(l.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Ze(l,l.return,s)}}n&64&&mu(l),n&512&&Ja(l,l.return);break;case 3:if(Fl(e,l),n&64&&(e=l.updateQueue,e!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=l.child.stateNode;break;case 1:t=l.child.stateNode}try{id(e,t)}catch(s){Ze(l,l.return,s)}}break;case 27:t===null&&n&4&&yu(l);case 26:case 5:Fl(e,l),t===null&&n&4&&bu(l),n&512&&Ja(l,l.return);break;case 12:Fl(e,l);break;case 31:Fl(e,l),n&4&&Tu(e,l);break;case 13:Fl(e,l),n&4&&ju(e,l),n&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=zp.bind(null,l),Qp(e,l))));break;case 22:if(n=l.memoizedState!==null||Ul,!n){t=t!==null&&t.memoizedState!==null||xt,a=Ul;var i=xt;Ul=n,(xt=t)&&!i?Yl(e,l,(l.subtreeFlags&8772)!==0):Fl(e,l),Ul=a,xt=i}break;case 30:break;default:Fl(e,l)}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&ml(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var lt=null,_t=!1;function ql(e,t,l){for(l=l.child;l!==null;)Cu(e,t,l),l=l.sibling}function Cu(e,t,l){if(ot&&typeof ot.onCommitFiberUnmount=="function")try{ot.onCommitFiberUnmount(Xt,l)}catch{}switch(l.tag){case 26:xt||jl(l,t),ql(e,t,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:xt||jl(l,t);var n=lt,a=_t;pn(l.type)&&(lt=l.stateNode,_t=!1),ql(e,t,l),ri(l.stateNode),lt=n,_t=a;break;case 5:xt||jl(l,t);case 6:if(n=lt,a=_t,lt=null,ql(e,t,l),lt=n,_t=a,lt!==null)if(_t)try{(lt.nodeType===9?lt.body:lt.nodeName==="HTML"?lt.ownerDocument.body:lt).removeChild(l.stateNode)}catch(i){Ze(l,t,i)}else try{lt.removeChild(l.stateNode)}catch(i){Ze(l,t,i)}break;case 18:lt!==null&&(_t?(e=lt,gf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),Ca(e)):gf(lt,l.stateNode));break;case 4:n=lt,a=_t,lt=l.stateNode.containerInfo,_t=!0,ql(e,t,l),lt=n,_t=a;break;case 0:case 11:case 14:case 15:sn(2,l,t),xt||sn(4,l,t),ql(e,t,l);break;case 1:xt||(jl(l,t),n=l.stateNode,typeof n.componentWillUnmount=="function"&&gu(l,t,n)),ql(e,t,l);break;case 21:ql(e,t,l);break;case 22:xt=(n=xt)||l.memoizedState!==null,ql(e,t,l),xt=n;break;default:ql(e,t,l)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ca(e)}catch(l){Ze(t,t.return,l)}}}function ju(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ca(e)}catch(l){Ze(t,t.return,l)}}function vp(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new vu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new vu),t;default:throw Error(r(435,e.tag))}}function lo(e,t){var l=vp(e);t.forEach(function(n){if(!l.has(n)){l.add(n);var a=Mp.bind(null,e,n);n.then(a,a)}})}function Ut(e,t){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var a=l[n],i=e,s=t,d=s;e:for(;d!==null;){switch(d.tag){case 27:if(pn(d.type)){lt=d.stateNode,_t=!1;break e}break;case 5:lt=d.stateNode,_t=!1;break e;case 3:case 4:lt=d.stateNode.containerInfo,_t=!0;break e}d=d.return}if(lt===null)throw Error(r(160));Cu(i,s,a),lt=null,_t=!1,i=a.alternate,i!==null&&(i.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Nu(t,e),t=t.sibling}var bl=null;function Nu(e,t){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Ut(t,e),qt(e),n&4&&(sn(3,e,e.return),Ia(3,e),sn(5,e,e.return));break;case 1:Ut(t,e),qt(e),n&512&&(xt||l===null||jl(l,l.return)),n&64&&Ul&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?n:l.concat(n))));break;case 26:var a=bl;if(Ut(t,e),qt(e),n&512&&(xt||l===null||jl(l,l.return)),n&4){var i=l!==null?l.memoizedState:null;if(n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null){e:{n=e.type,l=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":i=a.getElementsByTagName("title")[0],(!i||i[ct]||i[nt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(n),a.head.insertBefore(i,a.querySelector("head > title"))),Et(i,n,l),i[nt]=e,pt(i),n=i;break e;case"link":var s=Ef("link","href",a).get(n+(l.href||""));if(s){for(var d=0;d<s.length;d++)if(i=s[d],i.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&i.getAttribute("rel")===(l.rel==null?null:l.rel)&&i.getAttribute("title")===(l.title==null?null:l.title)&&i.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){s.splice(d,1);break t}}i=a.createElement(n),Et(i,n,l),a.head.appendChild(i);break;case"meta":if(s=Ef("meta","content",a).get(n+(l.content||""))){for(d=0;d<s.length;d++)if(i=s[d],i.getAttribute("content")===(l.content==null?null:""+l.content)&&i.getAttribute("name")===(l.name==null?null:l.name)&&i.getAttribute("property")===(l.property==null?null:l.property)&&i.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute("charset")===(l.charSet==null?null:l.charSet)){s.splice(d,1);break t}}i=a.createElement(n),Et(i,n,l),a.head.appendChild(i);break;default:throw Error(r(468,n))}i[nt]=e,pt(i),n=i}e.stateNode=n}else zf(a,e.type,e.stateNode);else e.stateNode=Nf(a,n,e.memoizedProps);else i!==n?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,n===null?zf(a,e.type,e.stateNode):Nf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&tr(e,e.memoizedProps,l.memoizedProps)}break;case 27:Ut(t,e),qt(e),n&512&&(xt||l===null||jl(l,l.return)),l!==null&&n&4&&tr(e,e.memoizedProps,l.memoizedProps);break;case 5:if(Ut(t,e),qt(e),n&512&&(xt||l===null||jl(l,l.return)),e.flags&32){a=e.stateNode;try{Pn(a,"")}catch(fe){Ze(e,e.return,fe)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,tr(e,a,l!==null?l.memoizedProps:a)),n&1024&&(ar=!0);break;case 6:if(Ut(t,e),qt(e),n&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,l=e.stateNode;try{l.nodeValue=n}catch(fe){Ze(e,e.return,fe)}}break;case 3:if(yo=null,a=bl,bl=bo(t.containerInfo),Ut(t,e),bl=a,qt(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Ca(t.containerInfo)}catch(fe){Ze(e,e.return,fe)}ar&&(ar=!1,Eu(e));break;case 4:n=bl,bl=bo(e.stateNode.containerInfo),Ut(t,e),qt(e),bl=n;break;case 12:Ut(t,e),qt(e);break;case 31:Ut(t,e),qt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,lo(e,n)));break;case 13:Ut(t,e),qt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(ao=_e()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,lo(e,n)));break;case 22:a=e.memoizedState!==null;var S=l!==null&&l.memoizedState!==null,B=Ul,Z=xt;if(Ul=B||a,xt=Z||S,Ut(t,e),xt=Z,Ul=B,qt(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(l===null||S||Ul||xt||Un(e)),l=null,t=e;;){if(t.tag===5||t.tag===26){if(l===null){S=l=t;try{if(i=S.stateNode,a)s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{d=S.stateNode;var K=S.memoizedProps.style,_=K!=null&&K.hasOwnProperty("display")?K.display:null;d.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(fe){Ze(S,S.return,fe)}}}else if(t.tag===6){if(l===null){S=t;try{S.stateNode.nodeValue=a?"":S.memoizedProps}catch(fe){Ze(S,S.return,fe)}}}else if(t.tag===18){if(l===null){S=t;try{var X=S.stateNode;a?bf(X,!0):bf(S.stateNode,!1)}catch(fe){Ze(S,S.return,fe)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;l===t&&(l=null),t=t.return}l===t&&(l=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(l=n.retryQueue,l!==null&&(n.retryQueue=null,lo(e,l))));break;case 19:Ut(t,e),qt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,lo(e,n)));break;case 30:break;case 21:break;default:Ut(t,e),qt(e)}}function qt(e){var t=e.flags;if(t&2){try{for(var l,n=e.return;n!==null;){if(xu(n)){l=n;break}n=n.return}if(l==null)throw Error(r(160));switch(l.tag){case 27:var a=l.stateNode,i=lr(e);to(e,i,a);break;case 5:var s=l.stateNode;l.flags&32&&(Pn(s,""),l.flags&=-33);var d=lr(e);to(e,d,s);break;case 3:case 4:var S=l.stateNode.containerInfo,B=lr(e);nr(e,B,S);break;default:throw Error(r(161))}}catch(Z){Ze(e,e.return,Z)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Eu(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Fl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)wu(e,t.alternate,t),t=t.sibling}function Un(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:sn(4,t,t.return),Un(t);break;case 1:jl(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&gu(t,t.return,l),Un(t);break;case 27:ri(t.stateNode);case 26:case 5:jl(t,t.return),Un(t);break;case 22:t.memoizedState===null&&Un(t);break;case 30:Un(t);break;default:Un(t)}e=e.sibling}}function Yl(e,t,l){for(l=l&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,i=t,s=i.flags;switch(i.tag){case 0:case 11:case 15:Yl(a,i,l),Ia(4,i);break;case 1:if(Yl(a,i,l),n=i,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(B){Ze(n,n.return,B)}if(n=i,a=n.updateQueue,a!==null){var d=n.stateNode;try{var S=a.shared.hiddenCallbacks;if(S!==null)for(a.shared.hiddenCallbacks=null,a=0;a<S.length;a++)ad(S[a],d)}catch(B){Ze(n,n.return,B)}}l&&s&64&&mu(i),Ja(i,i.return);break;case 27:yu(i);case 26:case 5:Yl(a,i,l),l&&n===null&&s&4&&bu(i),Ja(i,i.return);break;case 12:Yl(a,i,l);break;case 31:Yl(a,i,l),l&&s&4&&Tu(a,i);break;case 13:Yl(a,i,l),l&&s&4&&ju(a,i);break;case 22:i.memoizedState===null&&Yl(a,i,l),Ja(i,i.return);break;case 30:break;default:Yl(a,i,l)}t=t.sibling}}function ir(e,t){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Ua(l))}function or(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ua(e))}function xl(e,t,l,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zu(e,t,l,n),t=t.sibling}function zu(e,t,l,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:xl(e,t,l,n),a&2048&&Ia(9,t);break;case 1:xl(e,t,l,n);break;case 3:xl(e,t,l,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ua(e)));break;case 12:if(a&2048){xl(e,t,l,n),e=t.stateNode;try{var i=t.memoizedProps,s=i.id,d=i.onPostCommit;typeof d=="function"&&d(s,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){Ze(t,t.return,S)}}else xl(e,t,l,n);break;case 31:xl(e,t,l,n);break;case 13:xl(e,t,l,n);break;case 23:break;case 22:i=t.stateNode,s=t.alternate,t.memoizedState!==null?i._visibility&2?xl(e,t,l,n):ei(e,t):i._visibility&2?xl(e,t,l,n):(i._visibility|=2,fa(e,t,l,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&ir(s,t);break;case 24:xl(e,t,l,n),a&2048&&or(t.alternate,t);break;default:xl(e,t,l,n)}}function fa(e,t,l,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,s=t,d=l,S=n,B=s.flags;switch(s.tag){case 0:case 11:case 15:fa(i,s,d,S,a),Ia(8,s);break;case 23:break;case 22:var Z=s.stateNode;s.memoizedState!==null?Z._visibility&2?fa(i,s,d,S,a):ei(i,s):(Z._visibility|=2,fa(i,s,d,S,a)),a&&B&2048&&ir(s.alternate,s);break;case 24:fa(i,s,d,S,a),a&&B&2048&&or(s.alternate,s);break;default:fa(i,s,d,S,a)}t=t.sibling}}function ei(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var l=e,n=t,a=n.flags;switch(n.tag){case 22:ei(l,n),a&2048&&ir(n.alternate,n);break;case 24:ei(l,n),a&2048&&or(n.alternate,n);break;default:ei(l,n)}t=t.sibling}}var ti=8192;function ha(e,t,l){if(e.subtreeFlags&ti)for(e=e.child;e!==null;)Mu(e,t,l),e=e.sibling}function Mu(e,t,l){switch(e.tag){case 26:ha(e,t,l),e.flags&ti&&e.memoizedState!==null&&om(l,bl,e.memoizedState,e.memoizedProps);break;case 5:ha(e,t,l);break;case 3:case 4:var n=bl;bl=bo(e.stateNode.containerInfo),ha(e,t,l),bl=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ti,ti=16777216,ha(e,t,l),ti=n):ha(e,t,l));break;default:ha(e,t,l)}}function Au(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function li(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];St=n,Du(n,e)}Au(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Lu(e),e=e.sibling}function Lu(e){switch(e.tag){case 0:case 11:case 15:li(e),e.flags&2048&&sn(9,e,e.return);break;case 3:li(e);break;case 12:li(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,no(e)):li(e);break;default:li(e)}}function no(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];St=n,Du(n,e)}Au(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:sn(8,t,t.return),no(t);break;case 22:l=t.stateNode,l._visibility&2&&(l._visibility&=-3,no(t));break;default:no(t)}e=e.sibling}}function Du(e,t){for(;St!==null;){var l=St;switch(l.tag){case 0:case 11:case 15:sn(8,l,t);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var n=l.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Ua(l.memoizedState.cache)}if(n=l.child,n!==null)n.return=l,St=n;else e:for(l=e;St!==null;){n=St;var a=n.sibling,i=n.return;if(Su(n),n===l){St=null;break e}if(a!==null){a.return=i,St=a;break e}St=i}}}var wp={getCacheForType:function(e){var t=jt(mt),l=t.data.get(e);return l===void 0&&(l=e(),t.data.set(e,l)),l},cacheSignal:function(){return jt(mt).controller.signal}},Sp=typeof WeakMap=="function"?WeakMap:Map,Ge=0,Ie=null,Le=null,He=0,Pe=0,$t=null,rn=!1,pa=!1,sr=!1,Xl=0,rt=0,cn=0,qn=0,rr=0,It=0,ma=0,ni=null,Ft=null,cr=!1,ao=0,ku=0,io=1/0,oo=null,dn=null,vt=0,un=null,ga=null,Gl=0,dr=0,ur=null,Hu=null,ai=0,fr=null;function Jt(){return(Ge&2)!==0&&He!==0?He&-He:y.T!==null?xr():tl()}function Ru(){if(It===0)if((He&536870912)===0||Be){var e=el;el<<=1,(el&3932160)===0&&(el=262144),It=e}else It=536870912;return e=Kt.current,e!==null&&(e.flags|=32),It}function Yt(e,t,l){(e===Ie&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)&&(ba(e,0),fn(e,He,It,!1)),Lt(e,l),((Ge&2)===0||e!==Ie)&&(e===Ie&&((Ge&2)===0&&(qn|=l),rt===4&&fn(e,He,It,!1)),Nl(e))}function Bu(e,t,l){if((Ge&6)!==0)throw Error(r(327));var n=!l&&(t&127)===0&&(t&e.expiredLanes)===0||wl(e,t),a=n?jp(e,t):pr(e,t,!0),i=n;do{if(a===0){pa&&!n&&fn(e,t,0,!1);break}else{if(l=e.current.alternate,i&&!Cp(l)){a=pr(e,t,!1),i=!1;continue}if(a===2){if(i=t,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){t=s;e:{var d=e;a=ni;var S=d.current.memoizedState.isDehydrated;if(S&&(ba(d,s).flags|=256),s=pr(d,s,!1),s!==2){if(sr&&!S){d.errorRecoveryDisabledLanes|=i,qn|=i,a=4;break e}i=Ft,Ft=a,i!==null&&(Ft===null?Ft=i:Ft.push.apply(Ft,i))}a=s}if(i=!1,a!==2)continue}}if(a===1){ba(e,0),fn(e,t,0,!0);break}e:{switch(n=e,i=a,i){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:fn(n,t,It,!rn);break e;case 2:Ft=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=ao+300-_e(),10<a)){if(fn(n,t,It,!rn),El(n,0,!0)!==0)break e;Gl=t,n.timeoutHandle=pf(Ou.bind(null,n,l,Ft,oo,cr,t,It,qn,ma,rn,i,"Throttled",-0,0),a);break e}Ou(n,l,Ft,oo,cr,t,It,qn,ma,rn,i,null,-0,0)}}break}while(!0);Nl(e)}function Ou(e,t,l,n,a,i,s,d,S,B,Z,K,_,X){if(e.timeoutHandle=-1,K=t.subtreeFlags,K&8192||(K&16785408)===16785408){K={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ml},Mu(t,i,K);var fe=(i&62914560)===i?ao-_e():(i&4194048)===i?ku-_e():0;if(fe=sm(K,fe),fe!==null){Gl=i,e.cancelPendingCommit=fe(Vu.bind(null,e,t,i,l,n,a,s,d,S,Z,K,null,_,X)),fn(e,i,s,!B);return}}Vu(e,t,i,l,n,a,s,d,S)}function Cp(e){for(var t=e;;){var l=t.tag;if((l===0||l===11||l===15)&&t.flags&16384&&(l=t.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var n=0;n<l.length;n++){var a=l[n],i=a.getSnapshot;a=a.value;try{if(!Zt(i(),a))return!1}catch{return!1}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fn(e,t,l,n){t&=~rr,t&=~qn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var i=31-ke(a),s=1<<i;n[i]=-1,a&=~s}l!==0&&Yn(e,l,t)}function so(){return(Ge&6)===0?(ii(0),!1):!0}function hr(){if(Le!==null){if(Pe===0)var e=Le.return;else e=Le,kl=Ln=null,Ms(e),sa=null,Fa=0,e=Le;for(;e!==null;)pu(e.alternate,e),e=e.return;Le=null}}function ba(e,t){var l=e.timeoutHandle;l!==-1&&(e.timeoutHandle=-1,Xp(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),Gl=0,hr(),Ie=e,Le=l=Ll(e.current,null),He=t,Pe=0,$t=null,rn=!1,pa=wl(e,t),sr=!1,ma=It=rr=qn=cn=rt=0,Ft=ni=null,cr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-ke(n),i=1<<a;t|=e[a],n&=~i}return Xl=t,zi(),l}function _u(e,t){Ee=null,y.H=Ka,t===oa||t===Bi?(t=ed(),Pe=3):t===bs?(t=ed(),Pe=4):Pe=t===Vs?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$t=t,Le===null&&(rt=1,Wi(e,il(t,e.current)))}function Uu(){var e=Kt.current;return e===null?!0:(He&4194048)===He?cl===null:(He&62914560)===He||(He&536870912)!==0?e===cl:!1}function qu(){var e=y.H;return y.H=Ka,e===null?Ka:e}function Fu(){var e=y.A;return y.A=wp,e}function ro(){rt=4,rn||(He&4194048)!==He&&Kt.current!==null||(pa=!0),(cn&134217727)===0&&(qn&134217727)===0||Ie===null||fn(Ie,He,It,!1)}function pr(e,t,l){var n=Ge;Ge|=2;var a=qu(),i=Fu();(Ie!==e||He!==t)&&(oo=null,ba(e,t)),t=!1;var s=rt;e:do try{if(Pe!==0&&Le!==null){var d=Le,S=$t;switch(Pe){case 8:hr(),s=6;break e;case 3:case 2:case 9:case 6:Kt.current===null&&(t=!0);var B=Pe;if(Pe=0,$t=null,xa(e,d,S,B),l&&pa){s=0;break e}break;default:B=Pe,Pe=0,$t=null,xa(e,d,S,B)}}Tp(),s=rt;break}catch(Z){_u(e,Z)}while(!0);return t&&e.shellSuspendCounter++,kl=Ln=null,Ge=n,y.H=a,y.A=i,Le===null&&(Ie=null,He=0,zi()),s}function Tp(){for(;Le!==null;)Yu(Le)}function jp(e,t){var l=Ge;Ge|=2;var n=qu(),a=Fu();Ie!==e||He!==t?(oo=null,io=_e()+500,ba(e,t)):pa=wl(e,t);e:do try{if(Pe!==0&&Le!==null){t=Le;var i=$t;t:switch(Pe){case 1:Pe=0,$t=null,xa(e,t,i,1);break;case 2:case 9:if(Ic(i)){Pe=0,$t=null,Xu(t);break}t=function(){Pe!==2&&Pe!==9||Ie!==e||(Pe=7),Nl(e)},i.then(t,t);break e;case 3:Pe=7;break e;case 4:Pe=5;break e;case 7:Ic(i)?(Pe=0,$t=null,Xu(t)):(Pe=0,$t=null,xa(e,t,i,7));break;case 5:var s=null;switch(Le.tag){case 26:s=Le.memoizedState;case 5:case 27:var d=Le;if(s?Mf(s):d.stateNode.complete){Pe=0,$t=null;var S=d.sibling;if(S!==null)Le=S;else{var B=d.return;B!==null?(Le=B,co(B)):Le=null}break t}}Pe=0,$t=null,xa(e,t,i,5);break;case 6:Pe=0,$t=null,xa(e,t,i,6);break;case 8:hr(),rt=6;break e;default:throw Error(r(462))}}Np();break}catch(Z){_u(e,Z)}while(!0);return kl=Ln=null,y.H=n,y.A=a,Ge=l,Le!==null?0:(Ie=null,He=0,zi(),rt)}function Np(){for(;Le!==null&&!yt();)Yu(Le)}function Yu(e){var t=fu(e.alternate,e,Xl);e.memoizedProps=e.pendingProps,t===null?co(e):Le=t}function Xu(e){var t=e,l=t.alternate;switch(t.tag){case 15:case 0:t=ou(l,t,t.pendingProps,t.type,void 0,He);break;case 11:t=ou(l,t,t.pendingProps,t.type.render,t.ref,He);break;case 5:Ms(t);default:pu(l,t),t=Le=Fc(t,Xl),t=fu(l,t,Xl)}e.memoizedProps=e.pendingProps,t===null?co(e):Le=t}function xa(e,t,l,n){kl=Ln=null,Ms(t),sa=null,Fa=0;var a=t.return;try{if(pp(e,a,t,l,He)){rt=1,Wi(e,il(l,e.current)),Le=null;return}}catch(i){if(a!==null)throw Le=a,i;rt=1,Wi(e,il(l,e.current)),Le=null;return}t.flags&32768?(Be||n===1?e=!0:pa||(He&536870912)!==0?e=!1:(rn=e=!0,(n===2||n===9||n===3||n===6)&&(n=Kt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Gu(t,e)):co(t)}function co(e){var t=e;do{if((t.flags&32768)!==0){Gu(t,rn);return}e=t.return;var l=bp(t.alternate,t,Xl);if(l!==null){Le=l;return}if(t=t.sibling,t!==null){Le=t;return}Le=t=e}while(t!==null);rt===0&&(rt=5)}function Gu(e,t){do{var l=xp(e.alternate,e);if(l!==null){l.flags&=32767,Le=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!t&&(e=e.sibling,e!==null)){Le=e;return}Le=e=l}while(e!==null);rt=6,Le=null}function Vu(e,t,l,n,a,i,s,d,S){e.cancelPendingCommit=null;do uo();while(vt!==0);if((Ge&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(i=t.lanes|t.childLanes,i|=ls,Ea(e,l,i,s,d,S),e===Ie&&(Le=Ie=null,He=0),ga=t,un=e,Gl=l,dr=i,ur=a,Hu=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ap(ft,function(){return Wu(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=y.T,y.T=null,a=ee.p,ee.p=2,s=Ge,Ge|=4;try{yp(e,t,l)}finally{Ge=s,ee.p=a,y.T=n}}vt=1,Pu(),Zu(),Qu()}}function Pu(){if(vt===1){vt=0;var e=un,t=ga,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=y.T,y.T=null;var n=ee.p;ee.p=2;var a=Ge;Ge|=4;try{Nu(t,e);var i=Nr,s=Dc(e.containerInfo),d=i.focusedElem,S=i.selectionRange;if(s!==d&&d&&d.ownerDocument&&Lc(d.ownerDocument.documentElement,d)){if(S!==null&&$o(d)){var B=S.start,Z=S.end;if(Z===void 0&&(Z=B),"selectionStart"in d)d.selectionStart=B,d.selectionEnd=Math.min(Z,d.value.length);else{var K=d.ownerDocument||document,_=K&&K.defaultView||window;if(_.getSelection){var X=_.getSelection(),fe=d.textContent.length,ve=Math.min(S.start,fe),We=S.end===void 0?ve:Math.min(S.end,fe);!X.extend&&ve>We&&(s=We,We=ve,ve=s);var D=Ac(d,ve),N=Ac(d,We);if(D&&N&&(X.rangeCount!==1||X.anchorNode!==D.node||X.anchorOffset!==D.offset||X.focusNode!==N.node||X.focusOffset!==N.offset)){var R=K.createRange();R.setStart(D.node,D.offset),X.removeAllRanges(),ve>We?(X.addRange(R),X.extend(N.node,N.offset)):(R.setEnd(N.node,N.offset),X.addRange(R))}}}}for(K=[],X=d;X=X.parentNode;)X.nodeType===1&&K.push({element:X,left:X.scrollLeft,top:X.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<K.length;d++){var Q=K[d];Q.element.scrollLeft=Q.left,Q.element.scrollTop=Q.top}}Co=!!jr,Nr=jr=null}finally{Ge=a,ee.p=n,y.T=l}}e.current=t,vt=2}}function Zu(){if(vt===2){vt=0;var e=un,t=ga,l=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||l){l=y.T,y.T=null;var n=ee.p;ee.p=2;var a=Ge;Ge|=4;try{wu(e,t.alternate,t)}finally{Ge=a,ee.p=n,y.T=l}}vt=3}}function Qu(){if(vt===4||vt===3){vt=0,$e();var e=un,t=ga,l=Gl,n=Hu;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?vt=5:(vt=0,ga=un=null,Ku(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(dn=null),Ce(l),t=t.stateNode,ot&&typeof ot.onCommitFiberRoot=="function")try{ot.onCommitFiberRoot(Xt,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=y.T,a=ee.p,ee.p=2,y.T=null;try{for(var i=e.onRecoverableError,s=0;s<n.length;s++){var d=n[s];i(d.value,{componentStack:d.stack})}}finally{y.T=t,ee.p=a}}(Gl&3)!==0&&uo(),Nl(e),a=e.pendingLanes,(l&261930)!==0&&(a&42)!==0?e===fr?ai++:(ai=0,fr=e):ai=0,ii(0)}}function Ku(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ua(t)))}function uo(){return Pu(),Zu(),Qu(),Wu()}function Wu(){if(vt!==5)return!1;var e=un,t=dr;dr=0;var l=Ce(Gl),n=y.T,a=ee.p;try{ee.p=32>l?32:l,y.T=null,l=ur,ur=null;var i=un,s=Gl;if(vt=0,ga=un=null,Gl=0,(Ge&6)!==0)throw Error(r(331));var d=Ge;if(Ge|=4,Lu(i.current),zu(i,i.current,s,l),Ge=d,ii(0,!1),ot&&typeof ot.onPostCommitFiberRoot=="function")try{ot.onPostCommitFiberRoot(Xt,i)}catch{}return!0}finally{ee.p=a,y.T=n,Ku(e,t)}}function $u(e,t,l){t=il(l,t),t=Gs(e.stateNode,t,2),e=nn(e,t,2),e!==null&&(Lt(e,2),Nl(e))}function Ze(e,t,l){if(e.tag===3)$u(e,e,l);else for(;t!==null;){if(t.tag===3){$u(t,e,l);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(dn===null||!dn.has(n))){e=il(l,e),l=Id(2),n=nn(t,l,2),n!==null&&(Jd(l,n,t,e),Lt(n,2),Nl(n));break}}t=t.return}}function mr(e,t,l){var n=e.pingCache;if(n===null){n=e.pingCache=new Sp;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(l)||(sr=!0,a.add(l),e=Ep.bind(null,e,t,l),t.then(e,e))}function Ep(e,t,l){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,Ie===e&&(He&l)===l&&(rt===4||rt===3&&(He&62914560)===He&&300>_e()-ao?(Ge&2)===0&&ba(e,0):rr|=l,ma===He&&(ma=0)),Nl(e)}function Iu(e,t){t===0&&(t=Sn()),e=zn(e,t),e!==null&&(Lt(e,t),Nl(e))}function zp(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),Iu(e,l)}function Mp(e,t){var l=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(l=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(r(314))}n!==null&&n.delete(t),Iu(e,l)}function Ap(e,t){return Oe(e,t)}var fo=null,ya=null,gr=!1,ho=!1,br=!1,hn=0;function Nl(e){e!==ya&&e.next===null&&(ya===null?fo=ya=e:ya=ya.next=e),ho=!0,gr||(gr=!0,Dp())}function ii(e,t){if(!br&&ho){br=!0;do for(var l=!1,n=fo;n!==null;){if(e!==0){var a=n.pendingLanes;if(a===0)var i=0;else{var s=n.suspendedLanes,d=n.pingedLanes;i=(1<<31-ke(42|e)+1)-1,i&=a&~(s&~d),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,lf(n,i))}else i=He,i=El(n,n===Ie?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||wl(n,i)||(l=!0,lf(n,i));n=n.next}while(l);br=!1}}function Lp(){Ju()}function Ju(){ho=gr=!1;var e=0;hn!==0&&Yp()&&(e=hn);for(var t=_e(),l=null,n=fo;n!==null;){var a=n.next,i=ef(n,t);i===0?(n.next=null,l===null?fo=a:l.next=a,a===null&&(ya=l)):(l=n,(e!==0||(i&3)!==0)&&(ho=!0)),n=a}vt!==0&&vt!==5||ii(e),hn!==0&&(hn=0)}function ef(e,t){for(var l=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-ke(i),d=1<<s,S=a[s];S===-1?((d&l)===0||(d&n)!==0)&&(a[s]=wn(d,t)):S<=t&&(e.expiredLanes|=d),i&=~d}if(t=Ie,l=He,l=El(e,e===t?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,l===0||e===t&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&at(n),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||wl(e,l)){if(t=l&-l,t===e.callbackPriority)return t;switch(n!==null&&at(n),Ce(l)){case 2:case 8:l=it;break;case 32:l=ft;break;case 268435456:l=Ht;break;default:l=ft}return n=tf.bind(null,e),l=Oe(l,n),e.callbackPriority=t,e.callbackNode=l,t}return n!==null&&n!==null&&at(n),e.callbackPriority=2,e.callbackNode=null,2}function tf(e,t){if(vt!==0&&vt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(uo()&&e.callbackNode!==l)return null;var n=He;return n=El(e,e===Ie?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Bu(e,n,t),ef(e,_e()),e.callbackNode!=null&&e.callbackNode===l?tf.bind(null,e):null)}function lf(e,t){if(uo())return null;Bu(e,t,!0)}function Dp(){Gp(function(){(Ge&6)!==0?Oe(Ye,Lp):Ju()})}function xr(){if(hn===0){var e=aa;e===0&&(e=At,At<<=1,(At&261888)===0&&(At=256)),hn=e}return hn}function nf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:vi(""+e)}function af(e,t){var l=t.ownerDocument.createElement("input");return l.name=t.name,l.value=t.value,e.id&&l.setAttribute("form",e.id),t.parentNode.insertBefore(l,t),e=new FormData(e),l.parentNode.removeChild(l),e}function kp(e,t,l,n,a){if(t==="submit"&&l&&l.stateNode===a){var i=nf((a[ht]||null).action),s=n.submitter;s&&(t=(t=s[ht]||null)?nf(t.formAction):s.getAttribute("formAction"),t!==null&&(i=t,s=null));var d=new Ti("action","action",null,n,a);e.push({event:d,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(hn!==0){var S=s?af(a,s):new FormData(a);_s(l,{pending:!0,data:S,method:a.method,action:i},null,S)}}else typeof i=="function"&&(d.preventDefault(),S=s?af(a,s):new FormData(a),_s(l,{pending:!0,data:S,method:a.method,action:i},i,S))},currentTarget:a}]})}}for(var yr=0;yr<ts.length;yr++){var vr=ts[yr],Hp=vr.toLowerCase(),Rp=vr[0].toUpperCase()+vr.slice(1);gl(Hp,"on"+Rp)}gl(Rc,"onAnimationEnd"),gl(Bc,"onAnimationIteration"),gl(Oc,"onAnimationStart"),gl("dblclick","onDoubleClick"),gl("focusin","onFocus"),gl("focusout","onBlur"),gl($h,"onTransitionRun"),gl(Ih,"onTransitionStart"),gl(Jh,"onTransitionCancel"),gl(_c,"onTransitionEnd"),Gn("onMouseEnter",["mouseout","mouseover"]),Gn("onMouseLeave",["mouseout","mouseover"]),Gn("onPointerEnter",["pointerout","pointerover"]),Gn("onPointerLeave",["pointerout","pointerover"]),Tn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Tn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Tn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Tn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Tn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Tn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oi));function of(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var n=e[l],a=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var d=n[s],S=d.instance,B=d.currentTarget;if(d=d.listener,S!==i&&a.isPropagationStopped())break e;i=d,a.currentTarget=B;try{i(a)}catch(Z){Ei(Z)}a.currentTarget=null,i=S}else for(s=0;s<n.length;s++){if(d=n[s],S=d.instance,B=d.currentTarget,d=d.listener,S!==i&&a.isPropagationStopped())break e;i=d,a.currentTarget=B;try{i(a)}catch(Z){Ei(Z)}a.currentTarget=null,i=S}}}}function De(e,t){var l=t[Zl];l===void 0&&(l=t[Zl]=new Set);var n=e+"__bubble";l.has(n)||(sf(t,e,2,!1),l.add(n))}function wr(e,t,l){var n=0;t&&(n|=4),sf(l,e,n,t)}var po="_reactListening"+Math.random().toString(36).slice(2);function Sr(e){if(!e[po]){e[po]=!0,Jr.forEach(function(l){l!=="selectionchange"&&(Bp.has(l)||wr(l,!1,e),wr(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[po]||(t[po]=!0,wr("selectionchange",!1,t))}}function sf(e,t,l,n){switch(Bf(t)){case 2:var a=dm;break;case 8:a=um;break;default:a=Or}l=a.bind(null,t,l,e),a=void 0,!Yo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,l,{capture:!0,passive:a}):e.addEventListener(t,l,!0):a!==void 0?e.addEventListener(t,l,{passive:a}):e.addEventListener(t,l,!1)}function Cr(e,t,l,n,a){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var d=n.stateNode.containerInfo;if(d===a)break;if(s===4)for(s=n.return;s!==null;){var S=s.tag;if((S===3||S===4)&&s.stateNode.containerInfo===a)return;s=s.return}for(;d!==null;){if(s=Pt(d),s===null)return;if(S=s.tag,S===5||S===6||S===26||S===27){n=i=s;continue e}d=d.parentNode}}n=n.return}uc(function(){var B=i,Z=qo(l),K=[];e:{var _=Uc.get(e);if(_!==void 0){var X=Ti,fe=e;switch(e){case"keypress":if(Si(l)===0)break e;case"keydown":case"keyup":X=Mh;break;case"focusin":fe="focus",X=Po;break;case"focusout":fe="blur",X=Po;break;case"beforeblur":case"afterblur":X=Po;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":X=pc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":X=bh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":X=Dh;break;case Rc:case Bc:case Oc:X=vh;break;case _c:X=Hh;break;case"scroll":case"scrollend":X=mh;break;case"wheel":X=Bh;break;case"copy":case"cut":case"paste":X=Sh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":X=gc;break;case"toggle":case"beforetoggle":X=_h}var ve=(t&4)!==0,We=!ve&&(e==="scroll"||e==="scrollend"),D=ve?_!==null?_+"Capture":null:_;ve=[];for(var N=B,R;N!==null;){var Q=N;if(R=Q.stateNode,Q=Q.tag,Q!==5&&Q!==26&&Q!==27||R===null||D===null||(Q=za(N,D),Q!=null&&ve.push(si(N,Q,R))),We)break;N=N.return}0<ve.length&&(_=new X(_,fe,null,l,Z),K.push({event:_,listeners:ve}))}}if((t&7)===0){e:{if(_=e==="mouseover"||e==="pointerover",X=e==="mouseout"||e==="pointerout",_&&l!==Uo&&(fe=l.relatedTarget||l.fromElement)&&(Pt(fe)||fe[pl]))break e;if((X||_)&&(_=Z.window===Z?Z:(_=Z.ownerDocument)?_.defaultView||_.parentWindow:window,X?(fe=l.relatedTarget||l.toElement,X=B,fe=fe?Pt(fe):null,fe!==null&&(We=f(fe),ve=fe.tag,fe!==We||ve!==5&&ve!==27&&ve!==6)&&(fe=null)):(X=null,fe=B),X!==fe)){if(ve=pc,Q="onMouseLeave",D="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(ve=gc,Q="onPointerLeave",D="onPointerEnter",N="pointer"),We=X==null?_:Ql(X),R=fe==null?_:Ql(fe),_=new ve(Q,N+"leave",X,l,Z),_.target=We,_.relatedTarget=R,Q=null,Pt(Z)===B&&(ve=new ve(D,N+"enter",fe,l,Z),ve.target=R,ve.relatedTarget=We,Q=ve),We=Q,X&&fe)t:{for(ve=Op,D=X,N=fe,R=0,Q=D;Q;Q=ve(Q))R++;Q=0;for(var me=N;me;me=ve(me))Q++;for(;0<R-Q;)D=ve(D),R--;for(;0<Q-R;)N=ve(N),Q--;for(;R--;){if(D===N||N!==null&&D===N.alternate){ve=D;break t}D=ve(D),N=ve(N)}ve=null}else ve=null;X!==null&&rf(K,_,X,ve,!1),fe!==null&&We!==null&&rf(K,We,fe,ve,!0)}}e:{if(_=B?Ql(B):window,X=_.nodeName&&_.nodeName.toLowerCase(),X==="select"||X==="input"&&_.type==="file")var qe=Tc;else if(Sc(_))if(jc)qe=Qh;else{qe=Ph;var he=Vh}else X=_.nodeName,!X||X.toLowerCase()!=="input"||_.type!=="checkbox"&&_.type!=="radio"?B&&_o(B.elementType)&&(qe=Tc):qe=Zh;if(qe&&(qe=qe(e,B))){Cc(K,qe,l,Z);break e}he&&he(e,_,B),e==="focusout"&&B&&_.type==="number"&&B.memoizedProps.value!=null&&Oo(_,"number",_.value)}switch(he=B?Ql(B):window,e){case"focusin":(Sc(he)||he.contentEditable==="true")&&(Wn=he,Io=B,Ba=null);break;case"focusout":Ba=Io=Wn=null;break;case"mousedown":Jo=!0;break;case"contextmenu":case"mouseup":case"dragend":Jo=!1,kc(K,l,Z);break;case"selectionchange":if(Wh)break;case"keydown":case"keyup":kc(K,l,Z)}var ze;if(Qo)e:{switch(e){case"compositionstart":var Re="onCompositionStart";break e;case"compositionend":Re="onCompositionEnd";break e;case"compositionupdate":Re="onCompositionUpdate";break e}Re=void 0}else Kn?vc(e,l)&&(Re="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(Re="onCompositionStart");Re&&(bc&&l.locale!=="ko"&&(Kn||Re!=="onCompositionStart"?Re==="onCompositionEnd"&&Kn&&(ze=fc()):(Wl=Z,Xo="value"in Wl?Wl.value:Wl.textContent,Kn=!0)),he=mo(B,Re),0<he.length&&(Re=new mc(Re,e,null,l,Z),K.push({event:Re,listeners:he}),ze?Re.data=ze:(ze=wc(l),ze!==null&&(Re.data=ze)))),(ze=qh?Fh(e,l):Yh(e,l))&&(Re=mo(B,"onBeforeInput"),0<Re.length&&(he=new mc("onBeforeInput","beforeinput",null,l,Z),K.push({event:he,listeners:Re}),he.data=ze)),kp(K,e,B,l,Z)}of(K,t)})}function si(e,t,l){return{instance:e,listener:t,currentTarget:l}}function mo(e,t){for(var l=t+"Capture",n=[];e!==null;){var a=e,i=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||i===null||(a=za(e,l),a!=null&&n.unshift(si(e,a,i)),a=za(e,t),a!=null&&n.push(si(e,a,i))),e.tag===3)return n;e=e.return}return[]}function Op(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function rf(e,t,l,n,a){for(var i=t._reactName,s=[];l!==null&&l!==n;){var d=l,S=d.alternate,B=d.stateNode;if(d=d.tag,S!==null&&S===n)break;d!==5&&d!==26&&d!==27||B===null||(S=B,a?(B=za(l,i),B!=null&&s.unshift(si(l,B,S))):a||(B=za(l,i),B!=null&&s.push(si(l,B,S)))),l=l.return}s.length!==0&&e.push({event:t,listeners:s})}var _p=/\r\n?/g,Up=/\u0000|\uFFFD/g;function cf(e){return(typeof e=="string"?e:""+e).replace(_p,`
`).replace(Up,"")}function df(e,t){return t=cf(t),cf(e)===t}function Ke(e,t,l,n,a,i){switch(l){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Pn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Pn(e,""+n);break;case"className":xi(e,"class",n);break;case"tabIndex":xi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":xi(e,l,n);break;case"style":cc(e,n,i);break;case"data":if(t!=="object"){xi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||l!=="href")){e.removeAttribute(l);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=vi(""+n),e.setAttribute(l,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(t!=="input"&&Ke(e,t,"name",a.name,a,null),Ke(e,t,"formEncType",a.formEncType,a,null),Ke(e,t,"formMethod",a.formMethod,a,null),Ke(e,t,"formTarget",a.formTarget,a,null)):(Ke(e,t,"encType",a.encType,a,null),Ke(e,t,"method",a.method,a,null),Ke(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(l);break}n=vi(""+n),e.setAttribute(l,n);break;case"onClick":n!=null&&(e.onclick=Ml);break;case"onScroll":n!=null&&De("scroll",e);break;case"onScrollEnd":n!=null&&De("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}l=vi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""+n):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":n===!0?e.setAttribute(l,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(l,n):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(l,n):e.removeAttribute(l);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(l):e.setAttribute(l,n);break;case"popover":De("beforetoggle",e),De("toggle",e),bi(e,"popover",n);break;case"xlinkActuate":zl(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":zl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":zl(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":zl(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":zl(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":zl(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":zl(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":zl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":zl(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":bi(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=hh.get(l)||l,bi(e,l,n))}}function Tr(e,t,l,n,a,i){switch(l){case"style":cc(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(l=n.__html,l!=null){if(a.children!=null)throw Error(r(60));e.innerHTML=l}}break;case"children":typeof n=="string"?Pn(e,n):(typeof n=="number"||typeof n=="bigint")&&Pn(e,""+n);break;case"onScroll":n!=null&&De("scroll",e);break;case"onScrollEnd":n!=null&&De("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Ml);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ec.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(a=l.endsWith("Capture"),t=l.slice(2,a?l.length-7:void 0),i=e[ht]||null,i=i!=null?i[l]:null,typeof i=="function"&&e.removeEventListener(t,i,a),typeof n=="function")){typeof i!="function"&&i!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(t,n,a);break e}l in e?e[l]=n:n===!0?e.setAttribute(l,""):bi(e,l,n)}}}function Et(e,t,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",e),De("load",e);var n=!1,a=!1,i;for(i in l)if(l.hasOwnProperty(i)){var s=l[i];if(s!=null)switch(i){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ke(e,t,i,s,l,null)}}a&&Ke(e,t,"srcSet",l.srcSet,l,null),n&&Ke(e,t,"src",l.src,l,null);return;case"input":De("invalid",e);var d=i=s=a=null,S=null,B=null;for(n in l)if(l.hasOwnProperty(n)){var Z=l[n];if(Z!=null)switch(n){case"name":a=Z;break;case"type":s=Z;break;case"checked":S=Z;break;case"defaultChecked":B=Z;break;case"value":i=Z;break;case"defaultValue":d=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,t));break;default:Ke(e,t,n,Z,l,null)}}ic(e,i,d,S,B,s,a,!1);return;case"select":De("invalid",e),n=s=i=null;for(a in l)if(l.hasOwnProperty(a)&&(d=l[a],d!=null))switch(a){case"value":i=d;break;case"defaultValue":s=d;break;case"multiple":n=d;default:Ke(e,t,a,d,l,null)}t=i,l=s,e.multiple=!!n,t!=null?Vn(e,!!n,t,!1):l!=null&&Vn(e,!!n,l,!0);return;case"textarea":De("invalid",e),i=a=n=null;for(s in l)if(l.hasOwnProperty(s)&&(d=l[s],d!=null))switch(s){case"value":n=d;break;case"defaultValue":a=d;break;case"children":i=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(r(91));break;default:Ke(e,t,s,d,l,null)}sc(e,n,a,i);return;case"option":for(S in l)if(l.hasOwnProperty(S)&&(n=l[S],n!=null))switch(S){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Ke(e,t,S,n,l,null)}return;case"dialog":De("beforetoggle",e),De("toggle",e),De("cancel",e),De("close",e);break;case"iframe":case"object":De("load",e);break;case"video":case"audio":for(n=0;n<oi.length;n++)De(oi[n],e);break;case"image":De("error",e),De("load",e);break;case"details":De("toggle",e);break;case"embed":case"source":case"link":De("error",e),De("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(n=l[B],n!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ke(e,t,B,n,l,null)}return;default:if(_o(t)){for(Z in l)l.hasOwnProperty(Z)&&(n=l[Z],n!==void 0&&Tr(e,t,Z,n,l,void 0));return}}for(d in l)l.hasOwnProperty(d)&&(n=l[d],n!=null&&Ke(e,t,d,n,l,null))}function qp(e,t,l,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,s=null,d=null,S=null,B=null,Z=null;for(X in l){var K=l[X];if(l.hasOwnProperty(X)&&K!=null)switch(X){case"checked":break;case"value":break;case"defaultValue":S=K;default:n.hasOwnProperty(X)||Ke(e,t,X,null,n,K)}}for(var _ in n){var X=n[_];if(K=l[_],n.hasOwnProperty(_)&&(X!=null||K!=null))switch(_){case"type":i=X;break;case"name":a=X;break;case"checked":B=X;break;case"defaultChecked":Z=X;break;case"value":s=X;break;case"defaultValue":d=X;break;case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(r(137,t));break;default:X!==K&&Ke(e,t,_,X,n,K)}}Bo(e,s,d,S,B,Z,i,a);return;case"select":X=s=d=_=null;for(i in l)if(S=l[i],l.hasOwnProperty(i)&&S!=null)switch(i){case"value":break;case"multiple":X=S;default:n.hasOwnProperty(i)||Ke(e,t,i,null,n,S)}for(a in n)if(i=n[a],S=l[a],n.hasOwnProperty(a)&&(i!=null||S!=null))switch(a){case"value":_=i;break;case"defaultValue":d=i;break;case"multiple":s=i;default:i!==S&&Ke(e,t,a,i,n,S)}t=d,l=s,n=X,_!=null?Vn(e,!!l,_,!1):!!n!=!!l&&(t!=null?Vn(e,!!l,t,!0):Vn(e,!!l,l?[]:"",!1));return;case"textarea":X=_=null;for(d in l)if(a=l[d],l.hasOwnProperty(d)&&a!=null&&!n.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:Ke(e,t,d,null,n,a)}for(s in n)if(a=n[s],i=l[s],n.hasOwnProperty(s)&&(a!=null||i!=null))switch(s){case"value":_=a;break;case"defaultValue":X=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(r(91));break;default:a!==i&&Ke(e,t,s,a,n,i)}oc(e,_,X);return;case"option":for(var fe in l)if(_=l[fe],l.hasOwnProperty(fe)&&_!=null&&!n.hasOwnProperty(fe))switch(fe){case"selected":e.selected=!1;break;default:Ke(e,t,fe,null,n,_)}for(S in n)if(_=n[S],X=l[S],n.hasOwnProperty(S)&&_!==X&&(_!=null||X!=null))switch(S){case"selected":e.selected=_&&typeof _!="function"&&typeof _!="symbol";break;default:Ke(e,t,S,_,n,X)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ve in l)_=l[ve],l.hasOwnProperty(ve)&&_!=null&&!n.hasOwnProperty(ve)&&Ke(e,t,ve,null,n,_);for(B in n)if(_=n[B],X=l[B],n.hasOwnProperty(B)&&_!==X&&(_!=null||X!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(r(137,t));break;default:Ke(e,t,B,_,n,X)}return;default:if(_o(t)){for(var We in l)_=l[We],l.hasOwnProperty(We)&&_!==void 0&&!n.hasOwnProperty(We)&&Tr(e,t,We,void 0,n,_);for(Z in n)_=n[Z],X=l[Z],!n.hasOwnProperty(Z)||_===X||_===void 0&&X===void 0||Tr(e,t,Z,_,n,X);return}}for(var D in l)_=l[D],l.hasOwnProperty(D)&&_!=null&&!n.hasOwnProperty(D)&&Ke(e,t,D,null,n,_);for(K in n)_=n[K],X=l[K],!n.hasOwnProperty(K)||_===X||_==null&&X==null||Ke(e,t,K,_,n,X)}function uf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Fp(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,l=performance.getEntriesByType("resource"),n=0;n<l.length;n++){var a=l[n],i=a.transferSize,s=a.initiatorType,d=a.duration;if(i&&d&&uf(s)){for(s=0,d=a.responseEnd,n+=1;n<l.length;n++){var S=l[n],B=S.startTime;if(B>d)break;var Z=S.transferSize,K=S.initiatorType;Z&&uf(K)&&(S=S.responseEnd,s+=Z*(S<d?1:(d-B)/(S-B)))}if(--n,t+=8*(i+s)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var jr=null,Nr=null;function go(e){return e.nodeType===9?e:e.ownerDocument}function ff(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hf(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Er(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zr=null;function Yp(){var e=window.event;return e&&e.type==="popstate"?e===zr?!1:(zr=e,!0):(zr=null,!1)}var pf=typeof setTimeout=="function"?setTimeout:void 0,Xp=typeof clearTimeout=="function"?clearTimeout:void 0,mf=typeof Promise=="function"?Promise:void 0,Gp=typeof queueMicrotask=="function"?queueMicrotask:typeof mf<"u"?function(e){return mf.resolve(null).then(e).catch(Vp)}:pf;function Vp(e){setTimeout(function(){throw e})}function pn(e){return e==="head"}function gf(e,t){var l=t,n=0;do{var a=l.nextSibling;if(e.removeChild(l),a&&a.nodeType===8)if(l=a.data,l==="/$"||l==="/&"){if(n===0){e.removeChild(a),Ca(t);return}n--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")n++;else if(l==="html")ri(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,ri(l);for(var i=l.firstChild;i;){var s=i.nextSibling,d=i.nodeName;i[ct]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=s}}else l==="body"&&ri(e.ownerDocument.body);l=a}while(l);Ca(t)}function bf(e,t){var l=e;e=0;do{var n=l.nextSibling;if(l.nodeType===1?t?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(t?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),n&&n.nodeType===8)if(l=n.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=n}while(l)}function Mr(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var l=t;switch(t=t.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Mr(l),ml(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function Pp(e,t,l,n){for(;e.nodeType===1;){var a=l;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[ct])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=dl(e.nextSibling),e===null)break}return null}function Zp(e,t,l){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=dl(e.nextSibling),e===null))return null;return e}function xf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=dl(e.nextSibling),e===null))return null;return e}function Ar(e){return e.data==="$?"||e.data==="$~"}function Lr(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qp(e,t){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||l.readyState!=="loading")t();else{var n=function(){t(),l.removeEventListener("DOMContentLoaded",n)};l.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function dl(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Dr=null;function yf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(t===0)return dl(e.nextSibling);t--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||t++}e=e.nextSibling}return null}function vf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(t===0)return e;t--}else l!=="/$"&&l!=="/&"||t++}e=e.previousSibling}return null}function wf(e,t,l){switch(t=go(l),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ri(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ml(e)}var ul=new Map,Sf=new Set;function bo(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Vl=ee.d;ee.d={f:Kp,r:Wp,D:$p,C:Ip,L:Jp,m:em,X:lm,S:tm,M:nm};function Kp(){var e=Vl.f(),t=so();return e||t}function Wp(e){var t=Sl(e);t!==null&&t.tag===5&&t.type==="form"?_d(t):Vl.r(e)}var va=typeof document>"u"?null:document;function Cf(e,t,l){var n=va;if(n&&typeof t=="string"&&t){var a=nl(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof l=="string"&&(a+='[crossorigin="'+l+'"]'),Sf.has(a)||(Sf.add(a),e={rel:e,crossOrigin:l,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),Et(t,"link",e),pt(t),n.head.appendChild(t)))}}function $p(e){Vl.D(e),Cf("dns-prefetch",e,null)}function Ip(e,t){Vl.C(e,t),Cf("preconnect",e,t)}function Jp(e,t,l){Vl.L(e,t,l);var n=va;if(n&&e&&t){var a='link[rel="preload"][as="'+nl(t)+'"]';t==="image"&&l&&l.imageSrcSet?(a+='[imagesrcset="'+nl(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(a+='[imagesizes="'+nl(l.imageSizes)+'"]')):a+='[href="'+nl(e)+'"]';var i=a;switch(t){case"style":i=wa(e);break;case"script":i=Sa(e)}ul.has(i)||(e=g({rel:"preload",href:t==="image"&&l&&l.imageSrcSet?void 0:e,as:t},l),ul.set(i,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(ci(i))||t==="script"&&n.querySelector(di(i))||(t=n.createElement("link"),Et(t,"link",e),pt(t),n.head.appendChild(t)))}}function em(e,t){Vl.m(e,t);var l=va;if(l&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+nl(n)+'"][href="'+nl(e)+'"]',i=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Sa(e)}if(!ul.has(i)&&(e=g({rel:"modulepreload",href:e},t),ul.set(i,e),l.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(di(i)))return}n=l.createElement("link"),Et(n,"link",e),pt(n),l.head.appendChild(n)}}}function tm(e,t,l){Vl.S(e,t,l);var n=va;if(n&&e){var a=Kl(n).hoistableStyles,i=wa(e);t=t||"default";var s=a.get(i);if(!s){var d={loading:0,preload:null};if(s=n.querySelector(ci(i)))d.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":t},l),(l=ul.get(i))&&kr(e,l);var S=s=n.createElement("link");pt(S),Et(S,"link",e),S._p=new Promise(function(B,Z){S.onload=B,S.onerror=Z}),S.addEventListener("load",function(){d.loading|=1}),S.addEventListener("error",function(){d.loading|=2}),d.loading|=4,xo(s,t,n)}s={type:"stylesheet",instance:s,count:1,state:d},a.set(i,s)}}}function lm(e,t){Vl.X(e,t);var l=va;if(l&&e){var n=Kl(l).hoistableScripts,a=Sa(e),i=n.get(a);i||(i=l.querySelector(di(a)),i||(e=g({src:e,async:!0},t),(t=ul.get(a))&&Hr(e,t),i=l.createElement("script"),pt(i),Et(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function nm(e,t){Vl.M(e,t);var l=va;if(l&&e){var n=Kl(l).hoistableScripts,a=Sa(e),i=n.get(a);i||(i=l.querySelector(di(a)),i||(e=g({src:e,async:!0,type:"module"},t),(t=ul.get(a))&&Hr(e,t),i=l.createElement("script"),pt(i),Et(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(a,i))}}function Tf(e,t,l,n){var a=(a=$.current)?bo(a):null;if(!a)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(t=wa(l.href),l=Kl(a).hoistableStyles,n=l.get(t),n||(n={type:"style",instance:null,count:0,state:null},l.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=wa(l.href);var i=Kl(a).hoistableStyles,s=i.get(e);if(s||(a=a.ownerDocument||a,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=a.querySelector(ci(e)))&&!i._p&&(s.instance=i,s.state.loading=5),ul.has(e)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},ul.set(e,l),i||am(a,e,l,s.state))),t&&n===null)throw Error(r(528,""));return s}if(t&&n!==null)throw Error(r(529,""));return null;case"script":return t=l.async,l=l.src,typeof l=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Sa(l),l=Kl(a).hoistableScripts,n=l.get(t),n||(n={type:"script",instance:null,count:0,state:null},l.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function wa(e){return'href="'+nl(e)+'"'}function ci(e){return'link[rel="stylesheet"]['+e+"]"}function jf(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function am(e,t,l,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Et(t,"link",l),pt(t),e.head.appendChild(t))}function Sa(e){return'[src="'+nl(e)+'"]'}function di(e){return"script[async]"+e}function Nf(e,t,l){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+nl(l.href)+'"]');if(n)return t.instance=n,pt(n),n;var a=g({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),pt(n),Et(n,"style",a),xo(n,l.precedence,e),t.instance=n;case"stylesheet":a=wa(l.href);var i=e.querySelector(ci(a));if(i)return t.state.loading|=4,t.instance=i,pt(i),i;n=jf(l),(a=ul.get(a))&&kr(n,a),i=(e.ownerDocument||e).createElement("link"),pt(i);var s=i;return s._p=new Promise(function(d,S){s.onload=d,s.onerror=S}),Et(i,"link",n),t.state.loading|=4,xo(i,l.precedence,e),t.instance=i;case"script":return i=Sa(l.src),(a=e.querySelector(di(i)))?(t.instance=a,pt(a),a):(n=l,(a=ul.get(i))&&(n=g({},l),Hr(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),pt(a),Et(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,xo(n,l.precedence,e));return t.instance}function xo(e,t,l){for(var n=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,i=a,s=0;s<n.length;s++){var d=n[s];if(d.dataset.precedence===t)i=d;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=l.nodeType===9?l.head:l,t.insertBefore(e,t.firstChild))}function kr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hr(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var yo=null;function Ef(e,t,l){if(yo===null){var n=new Map,a=yo=new Map;a.set(l,n)}else a=yo,n=a.get(l),n||(n=new Map,a.set(l,n));if(n.has(e))return n;for(n.set(e,null),l=l.getElementsByTagName(e),a=0;a<l.length;a++){var i=l[a];if(!(i[ct]||i[nt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(t)||"";s=e+s;var d=n.get(s);d?d.push(i):n.set(s,[i])}}return n}function zf(e,t,l){e=e.ownerDocument||e,e.head.insertBefore(l,t==="title"?e.querySelector("head > title"):null)}function im(e,t,l){if(l===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Mf(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function om(e,t,l,n){if(l.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var a=wa(n.href),i=t.querySelector(ci(a));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=vo.bind(e),t.then(e,e)),l.state.loading|=4,l.instance=i,pt(i);return}i=t.ownerDocument||t,n=jf(n),(a=ul.get(a))&&kr(n,a),i=i.createElement("link"),pt(i);var s=i;s._p=new Promise(function(d,S){s.onload=d,s.onerror=S}),Et(i,"link",n),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,t),(t=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=vo.bind(e),t.addEventListener("load",l),t.addEventListener("error",l))}}var Rr=0;function sm(e,t){return e.stylesheets&&e.count===0&&So(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var n=setTimeout(function(){if(e.stylesheets&&So(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&Rr===0&&(Rr=62500*Fp());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&So(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Rr?50:800)+t);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function vo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)So(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var wo=null;function So(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wo=new Map,t.forEach(rm,e),wo=null,vo.call(e))}function rm(e,t){if(!(t.state.loading&4)){var l=wo.get(e);if(l)var n=l.get(null);else{l=new Map,wo.set(e,l);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var s=a[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(l.set(s.dataset.precedence,s),n=s)}n&&l.set(null,n)}a=t.instance,s=a.getAttribute("data-precedence"),i=l.get(s)||n,i===n&&l.set(null,a),l.set(s,a),this.count++,n=vo.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),i?i.parentNode.insertBefore(a,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ui={$$typeof:te,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function cm(e,t,l,n,a,i,s,d,S){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Je(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Je(0),this.hiddenUpdates=Je(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function Af(e,t,l,n,a,i,s,d,S,B,Z,K){return e=new cm(e,t,l,s,S,B,Z,K,d),t=1,i===!0&&(t|=24),i=Qt(3,null,null,t),e.current=i,i.stateNode=e,t=ps(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:l,cache:t},xs(i),e}function Lf(e){return e?(e=Jn,e):Jn}function Df(e,t,l,n,a,i){a=Lf(a),n.context===null?n.context=a:n.pendingContext=a,n=ln(t),n.payload={element:l},i=i===void 0?null:i,i!==null&&(n.callback=i),l=nn(e,n,t),l!==null&&(Yt(l,e,t),Xa(l,e,t))}function kf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function Br(e,t){kf(e,t),(e=e.alternate)&&kf(e,t)}function Hf(e){if(e.tag===13||e.tag===31){var t=zn(e,67108864);t!==null&&Yt(t,e,67108864),Br(e,67108864)}}function Rf(e){if(e.tag===13||e.tag===31){var t=Jt();t=V(t);var l=zn(e,t);l!==null&&Yt(l,e,t),Br(e,t)}}var Co=!0;function dm(e,t,l,n){var a=y.T;y.T=null;var i=ee.p;try{ee.p=2,Or(e,t,l,n)}finally{ee.p=i,y.T=a}}function um(e,t,l,n){var a=y.T;y.T=null;var i=ee.p;try{ee.p=8,Or(e,t,l,n)}finally{ee.p=i,y.T=a}}function Or(e,t,l,n){if(Co){var a=_r(n);if(a===null)Cr(e,t,n,To,l),Of(e,n);else if(hm(a,e,t,l,n))n.stopPropagation();else if(Of(e,n),t&4&&-1<fm.indexOf(e)){for(;a!==null;){var i=Sl(a);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=Vt(i.pendingLanes);if(s!==0){var d=i;for(d.pendingLanes|=2,d.entangledLanes|=2;s;){var S=1<<31-ke(s);d.entanglements[1]|=S,s&=~S}Nl(i),(Ge&6)===0&&(io=_e()+500,ii(0))}}break;case 31:case 13:d=zn(i,2),d!==null&&Yt(d,i,2),so(),Br(i,2)}if(i=_r(n),i===null&&Cr(e,t,n,To,l),i===a)break;a=i}a!==null&&n.stopPropagation()}else Cr(e,t,n,null,l)}}function _r(e){return e=qo(e),Ur(e)}var To=null;function Ur(e){if(To=null,e=Pt(e),e!==null){var t=f(e);if(t===null)e=null;else{var l=t.tag;if(l===13){if(e=b(t),e!==null)return e;e=null}else if(l===31){if(e=A(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return To=e,null}function Bf(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ve()){case Ye:return 2;case it:return 8;case ft:case fl:return 32;case Ht:return 268435456;default:return 32}default:return 32}}var qr=!1,mn=null,gn=null,bn=null,fi=new Map,hi=new Map,xn=[],fm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Of(e,t){switch(e){case"focusin":case"focusout":mn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":bn=null;break;case"pointerover":case"pointerout":fi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hi.delete(t.pointerId)}}function pi(e,t,l,n,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:l,eventSystemFlags:n,nativeEvent:i,targetContainers:[a]},t!==null&&(t=Sl(t),t!==null&&Hf(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function hm(e,t,l,n,a){switch(t){case"focusin":return mn=pi(mn,e,t,l,n,a),!0;case"dragenter":return gn=pi(gn,e,t,l,n,a),!0;case"mouseover":return bn=pi(bn,e,t,l,n,a),!0;case"pointerover":var i=a.pointerId;return fi.set(i,pi(fi.get(i)||null,e,t,l,n,a)),!0;case"gotpointercapture":return i=a.pointerId,hi.set(i,pi(hi.get(i)||null,e,t,l,n,a)),!0}return!1}function _f(e){var t=Pt(e.target);if(t!==null){var l=f(t);if(l!==null){if(t=l.tag,t===13){if(t=b(l),t!==null){e.blockedOn=t,Cn(e.priority,function(){Rf(l)});return}}else if(t===31){if(t=A(l),t!==null){e.blockedOn=t,Cn(e.priority,function(){Rf(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=_r(e.nativeEvent);if(l===null){l=e.nativeEvent;var n=new l.constructor(l.type,l);Uo=n,l.target.dispatchEvent(n),Uo=null}else return t=Sl(l),t!==null&&Hf(t),e.blockedOn=l,!1;t.shift()}return!0}function Uf(e,t,l){jo(e)&&l.delete(t)}function pm(){qr=!1,mn!==null&&jo(mn)&&(mn=null),gn!==null&&jo(gn)&&(gn=null),bn!==null&&jo(bn)&&(bn=null),fi.forEach(Uf),hi.forEach(Uf)}function No(e,t){e.blockedOn===t&&(e.blockedOn=null,qr||(qr=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,pm)))}var Eo=null;function qf(e){Eo!==e&&(Eo=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){Eo===e&&(Eo=null);for(var t=0;t<e.length;t+=3){var l=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(Ur(n||l)===null)continue;break}var i=Sl(l);i!==null&&(e.splice(t,3),t-=3,_s(i,{pending:!0,data:a,method:l.method,action:n},n,a))}}))}function Ca(e){function t(S){return No(S,e)}mn!==null&&No(mn,e),gn!==null&&No(gn,e),bn!==null&&No(bn,e),fi.forEach(t),hi.forEach(t);for(var l=0;l<xn.length;l++){var n=xn[l];n.blockedOn===e&&(n.blockedOn=null)}for(;0<xn.length&&(l=xn[0],l.blockedOn===null);)_f(l),l.blockedOn===null&&xn.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(n=0;n<l.length;n+=3){var a=l[n],i=l[n+1],s=a[ht]||null;if(typeof i=="function")s||qf(l);else if(s){var d=null;if(i&&i.hasAttribute("formAction")){if(a=i,s=i[ht]||null)d=s.formAction;else if(Ur(a)!==null)continue}else d=s.action;typeof d=="function"?l[n+1]=d:(l.splice(n,3),n-=3),qf(l)}}}function Ff(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return a=s})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(l,20)}function l(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(l,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Fr(e){this._internalRoot=e}zo.prototype.render=Fr.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var l=t.current,n=Jt();Df(l,n,e,t,null,null)},zo.prototype.unmount=Fr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Df(e.current,2,null,e,null,null),so(),t[pl]=null}};function zo(e){this._internalRoot=e}zo.prototype.unstable_scheduleHydration=function(e){if(e){var t=tl();e={blockedOn:null,target:e,priority:t};for(var l=0;l<xn.length&&t!==0&&t<xn[l].priority;l++);xn.splice(l,0,e),l===0&&_f(e)}};var Yf=p.version;if(Yf!=="19.2.0")throw Error(r(527,Yf,"19.2.0"));ee.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(t),e=e!==null?C(e):null,e=e===null?null:e.stateNode,e};var mm={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:y,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Mo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mo.isDisabled&&Mo.supportsFiber)try{Xt=Mo.inject(mm),ot=Mo}catch{}}return gi.createRoot=function(e,t){if(!v(e))throw Error(r(299));var l=!1,n="",a=Qd,i=Kd,s=Wd;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=Af(e,1,!1,null,null,l,n,null,a,i,s,Ff),e[pl]=t.current,Sr(e),new Fr(t)},gi.hydrateRoot=function(e,t,l){if(!v(e))throw Error(r(299));var n=!1,a="",i=Qd,s=Kd,d=Wd,S=null;return l!=null&&(l.unstable_strictMode===!0&&(n=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(s=l.onCaughtError),l.onRecoverableError!==void 0&&(d=l.onRecoverableError),l.formState!==void 0&&(S=l.formState)),t=Af(e,1,!0,t,l??null,n,a,S,i,s,d,Ff),t.context=Lf(null),l=t.current,n=Jt(),n=V(n),a=ln(n),a.callback=null,nn(l,a,n),l=n,t.current.lanes=l,Lt(t,l),Nl(t),e[pl]=t.current,Sr(e),new zo(t)},gi.version="19.2.0",gi}var If;function Nm(){if(If)return Gr.exports;If=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(p){console.error(p)}}return c(),Gr.exports=jm(),Gr.exports}var Em=Nm();const zm=ah(Em),Mm=({htmlCode:c,cssCode:p,jsCode:u,onHtmlChange:r,onCssChange:v,onJsChange:f,onClearCode:b,scrollToLine:A,onScrollComplete:x,t:m})=>{const C=T.useRef(null),g=T.useRef(null),E=T.useRef(!1),[j,z]=T.useState("html"),M={html:c,css:p,js:u},W={html:"htmlmixed",css:"css",js:"javascript"},I=T.useRef(j),ie=T.useRef(r),te=T.useRef(v),G=T.useRef(f);T.useEffect(()=>{I.current=j},[j]),T.useEffect(()=>{ie.current=r},[r]),T.useEffect(()=>{te.current=v},[v]),T.useEffect(()=>{G.current=f},[f]),T.useEffect(()=>{if(!C.current)return;let H;const k=setInterval(()=>{typeof CodeMirror<"u"&&(clearInterval(k),H=CodeMirror(C.current,{lineNumbers:!0,theme:"material-darker",mode:W[I.current],value:M[I.current],lineWrapping:!1}),g.current=H,H.on("change",le=>{if(E.current)return;const O=le.getValue(),se=I.current;(se==="html"?ie.current:se==="css"?te.current:G.current)(O)}))},100);return()=>{if(clearInterval(k),g.current){const le=g.current.getWrapperElement();le!=null&&le.parentNode&&le.parentNode.removeChild(le),g.current=null}}},[]),T.useEffect(()=>{const H=g.current;if(!H)return;const k=M[j],le=W[j];if(H.getOption("mode")!==le&&H.setOption("mode",le),H.getValue()!==k){E.current=!0;const O=H.getCursor();H.setValue(k),H.setCursor(O),setTimeout(()=>{E.current=!1},20)}},[j,c,p,u,M,W]),T.useEffect(()=>{const H=g.current;if(H&&A&&j==="html"){const k=A-1;H.scrollIntoView({line:k,ch:0},100),H.addLineClass(k,"background","cm-line-highlight"),setTimeout(()=>{H.getLineHandle(k)&&H.removeLineClass(k,"background","cm-line-highlight")},1500),x()}},[A,j,x]);const oe=({tab:H,label:k})=>o.jsx("button",{onClick:()=>z(H),className:`px-4 py-2 text-sm font-medium transition-colors ${j===H?"text-white bg-[#282c34]":"text-gray-400 hover:text-white"}`,children:k});return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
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
      `}),o.jsxs("div",{className:"flex flex-col h-full bg-[#282c34] rounded-lg shadow-inner",children:[o.jsxs("div",{className:"bg-gray-700 text-white px-2 rounded-t-lg font-medium flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center",children:[o.jsx(oe,{tab:"html",label:"HTML"}),o.jsx(oe,{tab:"css",label:"CSS"}),o.jsx(oe,{tab:"js",label:"JavaScript"})]}),o.jsxs("button",{onClick:()=>b(j),title:m("editor.clearCode",{tab:j.toUpperCase()}),className:"text-gray-400 hover:text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 transition-colors",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"})}),m("editor.clearCodeShort")]})]}),o.jsx("div",{ref:C,className:"flex-grow w-full rounded-b-lg overflow-hidden relative"})]})]})},Am=`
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

                  // Get size from computed styles (e.g. from chrome.css) if inline styles are missing
                  if (!detectedWidth || !detectedHeight) {
                      const comp = window.getComputedStyle(slideContainer);
                      const compW = parseFloat(comp.width);
                      const compH = parseFloat(comp.height);
                      if (compW && compW > 0 && comp.width && comp.width.indexOf('px') !== -1) {
                          detectedWidth = compW;
                      }
                      if (compH && compH > 0 && comp.height && comp.height.indexOf('px') !== -1) {
                          detectedHeight = compH;
                      }
                  }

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
`).map((r,v)=>{const f=v+1;return r.replace(/(^\s*<([a-zA-Z1-6]+))/g,(b,A,x)=>["!DOCTYPE","html","head","body","script","style","meta","link","title"].includes(x.toLowerCase())?b:`${A} data-line-number="${f}"`)}).join(`
`),Hm=`
/* ── Slide container ─────────────────────────────────────── */
.slide-container {
  position: relative;
  width: 1440px;
  height: 810px;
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
`,Rm=(c,p,u)=>{const r=km(c),f=new DOMParser().parseFromString(r,"text/html");Dm(f);const b=Array.from(f.querySelectorAll('link[rel="stylesheet"]')).filter(z=>{const M=z.getAttribute("href")||"";return M.startsWith("../")||M.startsWith("./assets/")||M.includes("chrome.css")});if(b.length>0&&(b.forEach(z=>z.remove()),!p.trim())){const z=f.createElement("style");z.id="chrome-css-fallback",z.textContent=Hm,f.head.insertBefore(z,f.head.firstChild)}const A=f.createElement("link");A.rel="preconnect",A.href="https://fonts.googleapis.com",f.head.appendChild(A);const x=f.createElement("link");x.rel="preconnect",x.href="https://fonts.gstatic.com",x.setAttribute("crossorigin",""),f.head.appendChild(x);const m=f.createElement("link");m.rel="stylesheet",m.href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Gowun+Dodum&family=Google+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500&family=Lato:wght@400;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;500;700&family=Nanum+Gothic&family=Nanum+Myeongjo&family=Noto+Sans+KR:wght@400;500;700&family=Open+Sans:wght@400;700&family=Oswald:wght@400;500;700&family=Playfair+Display:wght@400;700&family=Poppins:wght@400;500;700&family=Roboto:wght@400;500;700&family=Source+Sans+Pro:wght@400;700&display=swap",f.head.appendChild(m);const C=f.createElement("style");C.id="editor-style",C.textContent=Am,f.head.appendChild(C);const g=f.createElement("style");g.id="user-styles",g.textContent=p,f.head.appendChild(g);const E=f.createElement("script");E.id="editor-script",E.textContent=Lm,f.body.appendChild(E);const j=f.createElement("script");return j.id="user-script",j.textContent=u,f.body.appendChild(j),`<!DOCTYPE html>
${f.documentElement.outerHTML}`},Bm=T.forwardRef(({htmlCode:c,cssCode:p,jsCode:u,selectedElementIds:r},v)=>{const f=T.useRef(null);T.useImperativeHandle(v,()=>f.current);const b=T.useRef({x:0,y:0}),A=T.useRef(!0),x=T.useCallback(()=>{const m=f.current;m&&m.contentWindow&&(A.current||setTimeout(()=>{var C;(C=m.contentWindow)==null||C.scrollTo({top:b.current.y,left:b.current.x,behavior:"instant"})},50),A.current=!1)},[]);return T.useEffect(()=>{const m=f.current;if(m){m.contentWindow&&(b.current={x:m.contentWindow.scrollX,y:m.contentWindow.scrollY});const C=Rm(c,p,u);m.srcdoc=C}},[c,p,u]),T.useEffect(()=>{const m=f.current;m!=null&&m.contentWindow&&m.contentWindow.postMessage({type:"highlight-element",payload:{ids:r}},"*")},[r]),o.jsx("iframe",{ref:f,title:"HTML Preview",className:"w-full h-full bg-white shadow-lg border-none",sandbox:"allow-scripts allow-same-origin",onLoad:x})}),Om=["transparent","#000000","#495057","#ced4da","#f1f3f5","#ffffff","#fa5252","#e64980","#be4bdb","#7950f2","#4c6ef5","#228be6","#15aabf","#12b886","#40c057","#82c91e","#f59f00","#f76707"],Jf=({color:c})=>c==="transparent"?o.jsx("div",{title:"Transparent",className:"w-full h-full bg-white relative",children:o.jsx("div",{className:"absolute w-[150%] h-[1.5px] bg-red-500 top-1/2 left-1/2",style:{transform:"translate(-50%, -50%) rotate(-45deg)"}})}):o.jsx("div",{style:{backgroundColor:c},className:"w-full h-full"}),Na=({value:c,onChange:p,disabled:u,title:r,t:v})=>{const[f,b]=T.useState(!1),A=T.useRef(null),x=T.useRef(null),[m,C]=T.useState(c||"#000000");return T.useEffect(()=>{const g=E=>{A.current&&!A.current.contains(E.target)&&b(!1)};return document.addEventListener("click",g),()=>{document.removeEventListener("click",g)}},[]),T.useEffect(()=>{f&&C(c||"#000000")},[f,c]),o.jsxs("div",{ref:A,className:"relative",children:[o.jsx("button",{type:"button",onClick:()=>b(g=>!g),disabled:u,title:r,className:"w-7 h-7 p-0.5 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed",children:o.jsx("div",{className:"w-full h-full rounded-[3px] border border-gray-200 overflow-hidden",children:o.jsx(Jf,{color:c})})}),f&&o.jsxs("div",{className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-md shadow-lg z-50 ring-1 ring-black ring-opacity-5",onMouseDown:g=>g.stopPropagation(),children:[o.jsx("div",{className:"grid grid-cols-5 gap-2 p-2",children:Om.map(g=>o.jsx("button",{type:"button",onClick:()=>{C(g)},className:`w-full h-7 rounded border hover:scale-110 transition-transform overflow-hidden ${m===g?"border-blue-500 ring-2 ring-blue-300":"border-gray-200"}`,title:g,children:o.jsx(Jf,{color:g})},g))}),o.jsxs("div",{className:"border-t border-gray-200 p-2 space-y-2",children:[o.jsx("button",{type:"button",onClick:()=>{var g;return(g=x.current)==null?void 0:g.click()},className:"w-full text-sm text-center px-2 py-1.5 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500",children:v("colorPicker.custom")}),o.jsx("input",{ref:x,type:"color",value:m==="transparent"?"#ffffff":m,onChange:g=>C(g.target.value),className:"opacity-0 w-0 h-0 absolute"}),o.jsx("button",{type:"button",onClick:()=>{p(m),b(!1)},className:"w-full text-sm text-center px-2 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500",children:v("colorPicker.confirm")})]})]})]})},eh=(c,p)=>{let u=null;return(...r)=>{u&&clearTimeout(u),u=setTimeout(()=>c(...r),p)}},Ta=c=>new Promise((p,u)=>{const r=v=>{if(v>=c.length){u(new Error("Failed to load script from all provided sources."));return}const f=c[v],b=document.createElement("script");b.src=f,b.async=!0,b.crossOrigin="anonymous",b.onload=()=>p(!0),b.onerror=A=>{console.warn(`Failed to load script from ${f}, trying next fallback. Error:`,A),b.remove(),r(v+1)},document.body.appendChild(b)};r(0)}),ko=async c=>{var A;if(!((A=c==null?void 0:c.contentWindow)!=null&&A.document))return;const p=c.contentWindow.document,u=c.contentWindow,r=[];if(Array.from(p.getElementsByTagName("img")).forEach(x=>{x.complete||r.push(new Promise(m=>{x.onload=m,x.onerror=()=>{console.warn(`Failed to load image: ${x.src}`),m(null)}}))}),Array.from(p.scripts).find(x=>x.src.includes("fontawesome"))&&r.push(new Promise(x=>{let g=0;const E=setInterval(()=>{p.documentElement.dataset.faI2svg!==void 0?(clearInterval(E),setTimeout(()=>x(null),250)):g>=5e3&&(clearInterval(E),console.warn("Font Awesome SVG replacement timed out."),x(null)),g+=100},100)})),c.contentWindow.document.fonts)try{r.push(c.contentWindow.document.fonts.ready)}catch(x){console.warn("Error waiting for iframe fonts to be ready:",x)}const b=Array.from(p.getElementsByTagName("canvas")).filter(x=>{var m;return(m=x.parentElement)==null?void 0:m.classList.contains("chart-container")});b.length>0&&u.Chart&&b.forEach(x=>{r.push(new Promise(m=>{let E=0;const j=setInterval(()=>{const z=u.Chart.getChart(x);z&&!z.animating?(clearInterval(j),m(null)):E>=3e3&&(clearInterval(j),console.warn("Chart rendering timed out for canvas:",x.id),m(null)),E+=100},100)}))}),await Promise.all(r),await new Promise(x=>setTimeout(x,300))},Fn=c=>{if(typeof c!="string")if(Array.isArray(c)&&c.length>0&&typeof c[0]=="string")c=c[0];else return"000000";if(!c||c==="transparent")return"000000";if(c.startsWith("#"))return c.substring(1);const p=document.createElement("div");p.style.color=c,document.body.appendChild(p);const u=window.getComputedStyle(p).color;document.body.removeChild(p);const r=u.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);if(r){const v=f=>("0"+parseInt(f,10).toString(16)).slice(-2);return`${v(r[1])}${v(r[2])}${v(r[3])}`}return"000000"},Do=c=>{if(!c||c==="transparent")return"transparent";const p=c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);if(!p)return"#ffffff";if((p[4]?parseFloat(p[4]):1)<.1)return"transparent";const r=v=>("0"+parseInt(v,10).toString(16)).slice(-2);return`#${r(p[1])}${r(p[2])}${r(p[3])}`},ih=(c,p=1280,u=.85)=>new Promise((r,v)=>{const f=new Image,b=URL.createObjectURL(c);f.onload=()=>{URL.revokeObjectURL(b);const A=document.createElement("canvas");let{width:x,height:m}=f;x>m?x>p&&(m*=p/x,x=p):m>p&&(x*=p/m,m=p),A.width=Math.round(x),A.height=Math.round(m);const C=A.getContext("2d");if(!C)return v(new Error("Could not get canvas context"));C.drawImage(f,0,0,A.width,A.height);const g=c.type==="image/png"?"image/png":"image/jpeg";r(A.toDataURL(g,u))},f.onerror=A=>{URL.revokeObjectURL(b),v(A)},f.src=b});function _m(c){if(!(c instanceof Element))return"";const p=[];for(;c&&c.nodeType===Node.ELEMENT_NODE;){let u=c.nodeName.toLowerCase();if(c.id){u="#"+c.id,p.unshift(u);break}else{let r=c,v=1;for(;r=r.previousElementSibling;)r.nodeName.toLowerCase()===u&&v++;v!==1&&(u+=`:nth-of-type(${v})`)}if(p.unshift(u),!c.parentNode||c.parentNode.nodeType!==Node.ELEMENT_NODE)break;c=c.parentNode}return p.join(" > ")}const Um=({onInsert:c,onClose:p,setBlobUrlMap:u,t:r})=>{const[v,f]=T.useState(""),b=T.useRef(null),A=T.useRef(null);T.useEffect(()=>{const C=g=>{b.current&&!b.current.contains(g.target)&&p()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]);const x=()=>{v.trim()&&(c(`<div class="image-wrapper" style="width: 300px; height: 200px; overflow: hidden;"><img src="${v}" alt="사용자 이미지" style="display: block; width: 100%; height: 100%; object-fit: cover;" /></div>`),p())},m=async C=>{var E;const g=(E=C.target.files)==null?void 0:E[0];if(g)try{const j=URL.createObjectURL(g),z=await ih(g);u(M=>({...M,[j]:z})),c(`<div class="image-wrapper" style="width: 300px; height: 200px; overflow: hidden;"><img src="${j}" alt="${g.name}" style="display: block; width: 100%; height: 100%; object-fit: cover;" /></div>`),p()}catch(j){console.error("Image processing failed:",j),alert("이미지 처리 중 오류가 발생했습니다. 다른 파일을 시도해주세요.")}};return o.jsxs("div",{ref:b,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2",children:r("imagePopover.title")}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("input",{type:"text",value:v,onChange:C=>f(C.target.value),placeholder:"https://...",className:"flex-grow text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",onKeyDown:C=>C.key==="Enter"&&x()}),o.jsx("button",{onClick:x,className:"text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:r("imagePopover.insert")})]}),o.jsxs("div",{className:"relative my-3 flex items-center",children:[o.jsx("div",{className:"flex-grow border-t border-gray-200"}),o.jsx("span",{className:"flex-shrink mx-2 text-xs text-gray-400",children:r("imagePopover.or")}),o.jsx("div",{className:"flex-grow border-t border-gray-200"})]}),o.jsx("input",{type:"file",ref:A,onChange:m,accept:"image/*",className:"hidden"}),o.jsxs("button",{onClick:()=>{var C;return(C=A.current)==null?void 0:C.click()},className:"w-full text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center gap-2",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})}),r("imagePopover.upload")]})]})},qm=({onInsert:c,onClose:p,t:u})=>{const[r,v]=T.useState(""),f=T.useRef(null),b=T.useRef(null),A=C=>{let g,E=C.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);return E&&E[1]?(g=E[1],{type:"iframe",url:`https://www.youtube.com/embed/${g}`}):(E=C.match(/(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|)(\d+)/),E&&E[1]?(g=E[1],{type:"iframe",url:`https://player.vimeo.com/video/${g}`}):C.match(/\.(mp4|webm|ogv)$/i)?{type:"video",url:C}:null)};T.useEffect(()=>{const C=g=>{f.current&&!f.current.contains(g.target)&&p()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]);const x=()=>{if(!r.trim())return;const C=A(r);C&&(C.type==="iframe"?c(`<div class="video-wrapper" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 560px; background: #000; border-radius: 8px;">
                            <iframe src="${C.url}" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position: absolute; top: 2%; left: 2%; width: 96%; height: 96%; border-radius: 6px;"></iframe>
                          </div>`):c(`<div class="video-wrapper" style="width: 560px; height: 315px; background: #000; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            <video controls src="${C.url}" style="width: calc(100% - 20px); height: calc(100% - 20px); border-radius: 6px;"></video>
                          </div>`),p())},m=C=>{var E;const g=(E=C.target.files)==null?void 0:E[0];if(g&&g.type.startsWith("video/")){const j=new FileReader;j.onload=z=>{var W;const M=(W=z.target)==null?void 0:W.result;M&&(c(`<div class="video-wrapper" style="width: 560px; height: 315px; background: #000; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                                <video controls src="${M}" style="width: calc(100% - 20px); height: calc(100% - 20px); border-radius: 6px;"></video>
                              </div>`),p())},j.readAsDataURL(g)}};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2",children:u("videoPopover.title")}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("input",{type:"text",value:r,onChange:C=>v(C.target.value),placeholder:u("videoPopover.placeholder"),className:"flex-grow text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",onKeyDown:C=>C.key==="Enter"&&x()}),o.jsx("button",{onClick:x,className:"text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:u("videoPopover.insert")})]}),o.jsxs("div",{className:"relative my-3 flex items-center",children:[o.jsx("div",{className:"flex-grow border-t border-gray-200"}),o.jsx("span",{className:"flex-shrink mx-2 text-xs text-gray-400",children:u("videoPopover.or")}),o.jsx("div",{className:"flex-grow border-t border-gray-200"})]}),o.jsx("input",{type:"file",ref:b,onChange:m,accept:"video/*",className:"hidden"}),o.jsxs("button",{onClick:()=>{var C;return(C=b.current)==null?void 0:C.click()},className:"w-full text-sm bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center justify-center gap-2",children:[o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})}),u("videoPopover.upload")]})]})},Fm=["fas fa-star","fas fa-heart","fas fa-user","fas fa-check","fas fa-times","fas fa-cog","fas fa-home","fas fa-envelope","fas fa-phone","fas fa-search","fas fa-link","fas fa-cloud","fas fa-arrow-right","fas fa-arrow-left","fas fa-arrow-up","fas fa-arrow-down","fas fa-play","fas fa-pause","fas fa-stop","fas fa-edit","fas fa-trash","fas fa-plus","fas fa-minus","fas fa-info-circle","fas fa-question-circle","fas fa-exclamation-triangle","fas fa-calendar-alt","fas fa-clock","fas fa-camera","fas fa-image","fas fa-video","fas fa-music","fas fa-file","fas fa-folder","fas fa-map-marker-alt","fas fa-lightbulb","fas fa-comment","fas fa-thumbs-up","fas fa-thumbs-down","fas fa-gift","fas fa-shopping-cart","fas fa-credit-card","fas fa-globe"],Ym=({onInsert:c,onClose:p,t:u})=>{const[r,v]=T.useState(""),f=T.useRef(null);T.useEffect(()=>{const x=m=>{f.current&&!f.current.contains(m.target)&&p()};return document.addEventListener("mousedown",x),()=>document.removeEventListener("mousedown",x)},[p]);const b=Fm.filter(x=>x.includes(r.toLowerCase())),A=x=>{c(`<i class="${x}" style="font-size: 24px;"></i>`),p()};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("input",{type:"text",value:r,onChange:x=>v(x.target.value),placeholder:u("iconPopover.search"),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"}),o.jsx("div",{className:"max-h-48 overflow-y-auto grid grid-cols-6 gap-2",children:b.map(x=>o.jsx("button",{title:x.replace("fas fa-",""),onClick:()=>A(x),className:"flex items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black",children:o.jsx("i",{className:x,style:{fontSize:"20px"}})},x))})]})},Xm=({onInsert:c,onClose:p,t:u})=>{const[r,v]=T.useState(3),[f,b]=T.useState(3),A=T.useRef(null);T.useEffect(()=>{const C=g=>{A.current&&!A.current.contains(g.target)&&p()};return document.addEventListener("mousedown",C),()=>document.removeEventListener("mousedown",C)},[p]);const x=(C,g)=>{let E='<table style="width: 400px; border-collapse: collapse; border: 1px solid #dee2e6;">';if(C>0){E+="<thead><tr>";for(let j=0;j<g;j++)E+=`<th style="border: 1px solid #dee2e6; padding: 12px; text-align: left; background-color: #f8f9fa;">헤더 ${j+1}</th>`;E+="</tr></thead>"}if(C>1){E+="<tbody>";for(let j=0;j<C-1;j++){E+="<tr>";for(let z=0;z<g;z++)E+='<td style="border: 1px solid #dee2e6; padding: 12px;">내용</td>';E+="</tr>"}E+="</tbody>"}return E+="</table>",E},m=()=>{const C=x(r,f);c(C),p()};return o.jsxs("div",{ref:A,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-3",children:u("tablePopover.title")}),o.jsxs("div",{className:"flex items-center justify-between gap-4 mb-4",children:[o.jsxs("div",{className:"flex-1",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("tablePopover.rows")}),o.jsx("input",{type:"number",value:r,onChange:C=>v(Math.max(1,parseInt(C.target.value,10)||1)),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",min:"1"})]}),o.jsxs("div",{className:"flex-1",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("tablePopover.cols")}),o.jsx("input",{type:"number",value:f,onChange:C=>b(Math.max(1,parseInt(C.target.value,10)||1)),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",min:"1"})]})]}),o.jsx("button",{onClick:m,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:u("tablePopover.insert")})]})},Gm=({onInsert:c,onClose:p,t:u})=>{const r=T.useRef(null);T.useEffect(()=>{const b=A=>{r.current&&!r.current.contains(A.target)&&p()};return document.addEventListener("mousedown",b),()=>document.removeEventListener("mousedown",b)},[p]);const v={rectangle:{name:u("shapePopover.rectangle"),html:'<div data-shape-type="rectangle" style="width: 150px; height: 100px; background-color: #4c6ef5; border-radius: 8px;"></div>',preview:o.jsx("div",{className:"w-10 h-7 bg-blue-500 rounded"})},circle:{name:u("shapePopover.circle"),html:'<div data-shape-type="circle" style="width: 100px; height: 100px; background-color: #12b886; border-radius: 50%;"></div>',preview:o.jsx("div",{className:"w-8 h-8 bg-green-500 rounded-full"})},oval:{name:u("shapePopover.oval"),html:'<div data-shape-type="oval" style="width: 150px; height: 80px; background-color: #be4bdb; border-radius: 50%;"></div>',preview:o.jsx("div",{className:"w-12 h-8 bg-purple-500 rounded-full"})},triangle:{name:u("shapePopover.triangle"),html:'<div data-shape-type="triangle" style="width: 0; height: 0; border-left: 50px solid transparent; border-right: 50px solid transparent; border-bottom: 100px solid #f76707;"></div>',preview:o.jsx("div",{style:{width:0,height:0,borderLeft:"16px solid transparent",borderRight:"16px solid transparent",borderBottom:"28px solid #f76707"}})},line:{name:u("shapePopover.line"),html:'<div data-shape-type="line" style="width: 150px; height: 4px; background-color: #495057; border-radius: 2px;"></div>',preview:o.jsx("div",{className:"w-10 h-1 bg-gray-700 rounded-full"})}},f=b=>{c(b),p()};return o.jsxs("div",{ref:r,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:u("shapePopover.title")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Object.values(v).map(b=>o.jsxs("button",{title:b.name,onClick:()=>f(b.html),className:"flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black gap-2 h-20",children:[b.preview,o.jsx("span",{className:"text-xs text-gray-600",children:b.name})]},b.name))})]})},Vm=c=>[{value:"bar",label:c("chartPopover.bar")},{value:"line",label:c("chartPopover.line")},{value:"pie",label:c("chartPopover.pie")},{value:"doughnut",label:c("chartPopover.doughnut")}],th={vivid:{background:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40"],border:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40"]},pastel:{background:["#FFB6C1","#ADD8E6","#FFFFE0","#98FB98","#E6E6FA","#FFDAB9"],border:["#FFB6C1","#ADD8E6","#FFFFE0","#98FB98","#E6E6FA","#FFDAB9"]},office:{background:["#4A698A","#8A9A8A","#C3996B","#666666","#9985A8","#7794AD"],border:["#4A698A","#8A9A8A","#C3996B","#666666","#9985A8","#7794AD"]},black:{background:["#00FFFF","#FF00FF","#FFFF00","#00FF00","#FFA500","#BF00FF"],border:["#00FFFF","#FF00FF","#FFFF00","#00FF00","#FFA500","#BF00FF"]},primary:{background:["#FF0000","#0000FF","#FFFF00","#008000","#FFA500","#800080"],border:["#FF0000","#0000FF","#FFFF00","#008000","#FFA500","#800080"]},simple:{background:["#696969","#708090","#778899","#A9A9A9","#C0C0C0","#D3D3D3"],border:["#696969","#708090","#778899","#A9A9A9","#C0C0C0","#D3D3D3"]}},lh=c=>({vivid:c("chartPopover.themes.vivid"),pastel:c("chartPopover.themes.pastel"),office:c("chartPopover.themes.office"),black:c("chartPopover.themes.black"),primary:c("chartPopover.themes.primary"),simple:c("chartPopover.themes.simple"),custom:c("chartPopover.themes.custom")}),Pm=({onInsert:c,onClose:p,t:u})=>{const r=T.useRef(null),[v,f]=T.useState("bar"),[b,A]=T.useState(u("chartPopover.chartTitlePlaceholder")),[x,m]=T.useState("1월, 2월, 3월, 4월, 5월, 6월"),[C,g]=T.useState([{seriesLabel:"매출액 (백만원)",data:"65, 59, 80, 81, 56, 55"}]),[E,j]=T.useState("vivid"),[z,M]=T.useState(th.vivid.background);T.useEffect(()=>{const H=k=>{r.current&&!r.current.contains(k.target)&&p()};return document.addEventListener("mousedown",H),()=>document.removeEventListener("mousedown",H)},[p]);const W=(H,k)=>{M(le=>{const O=[...le];return O[H]=k,O})},I=(H,k,le)=>{g(O=>{const se=[...O];return se[H]={...se[H],[k]:le},se})},ie=()=>{g(H=>[...H,{seriesLabel:`데이터 ${H.length+1}`,data:""}])},te=H=>{g(k=>k.filter((le,O)=>O!==H))},G=()=>{const H=`chart-canvas-${Date.now()}-${Math.random().toString(36).substring(2,7)}`,k=`<div class="chart-container" style="width: 450px; height: 300px;"><canvas id="${H}"></canvas></div>`,le=x.split(",").map(P=>P.trim()),O=E==="custom"?{background:z,border:z}:th[E],se=v==="pie"||v==="doughnut",pe={type:v,data:{labels:le,datasets:C.map((P,je)=>({label:P.seriesLabel,data:P.data.split(",").map(y=>parseFloat(y.trim())||0),backgroundColor:se?O.background:O.background[je%O.background.length],borderColor:se?O.border:O.border[je%O.border.length],borderWidth:1}))},options:{responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!!b.trim(),text:b.trim()},legend:{position:"top"}}}},we=`chartInstance_${H.replace(/-/g,"_")}`,F=`
document.addEventListener('DOMContentLoaded', function() {
    const canvasEl = document.getElementById('${H}');
    if (canvasEl) {
        const ctx = canvasEl.getContext('2d');
        const ${we} = new Chart(ctx, ${JSON.stringify(pe,null,2)});
    }
});
`;c(k,F),p()},oe=({label:H,value:k,onChange:le,placeholder:O})=>o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:H}),o.jsx("input",{type:"text",value:k,onChange:se=>le(se.target.value),placeholder:O,className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]});return o.jsxs("div",{ref:r,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4 max-h-[80vh] flex flex-col",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-3 flex-shrink-0",children:u("chartPopover.title")}),o.jsxs("div",{className:"space-y-3 overflow-y-auto pr-2 flex-grow",children:[o.jsx("div",{className:"flex items-center justify-between gap-2",children:Vm(u).map(H=>o.jsx("button",{onClick:()=>f(H.value),className:`flex-1 text-sm py-1 rounded ${v===H.value?"bg-blue-600 text-white":"bg-gray-200 text-gray-700 hover:bg-gray-300"}`,children:H.label},H.value))}),o.jsx(oe,{label:u("chartPopover.chartTitle"),value:b,onChange:A,placeholder:u("chartPopover.chartTitlePlaceholder")}),o.jsx(oe,{label:u("chartPopover.dataLabels"),value:x,onChange:m,placeholder:u("chartPopover.dataLabelsPlaceholder")}),o.jsxs("div",{className:"space-y-2 border-t border-gray-200 pt-3 mt-3",children:[o.jsx("label",{className:"block text-xs text-gray-600",children:u("chartPopover.datasets")}),C.map((H,k)=>o.jsxs("div",{className:"p-2 border border-gray-200 rounded-md space-y-2 relative",children:[o.jsx(oe,{label:u("chartPopover.seriesName",{index:k+1}),value:H.seriesLabel,onChange:le=>I(k,"seriesLabel",le)}),o.jsx(oe,{label:u("chartPopover.dataValues"),value:H.data,onChange:le=>I(k,"data",le)}),C.length>1&&o.jsx("button",{onClick:()=>te(k),className:"absolute top-1 right-1 text-gray-400 hover:text-red-500 p-1",title:u("chartPopover.removeSeries"),children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-4 w-4",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]},k)),o.jsx("button",{onClick:ie,className:"w-full text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md",children:u("chartPopover.addSeries")})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("chartPopover.colorTheme")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Object.keys(lh(u)).map(H=>o.jsx("button",{onClick:()=>j(H),className:`text-sm py-1 rounded ${E===H?"bg-blue-600 text-white":"bg-gray-200 text-gray-700 hover:bg-gray-300"}`,children:lh(u)[H]},H))})]}),E==="custom"&&o.jsxs("div",{className:"mt-3",children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:u("chartPopover.customColors")}),o.jsx("div",{className:"grid grid-cols-6 gap-2 bg-gray-50 p-2 rounded-md",children:z.map((H,k)=>o.jsx(Na,{value:H,onChange:le=>W(k,le),title:u("chartPopover.colorN",{index:k+1}),t:u},k))})]})]}),o.jsx("button",{onClick:G,className:"mt-4 w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex-shrink-0",children:u("chartPopover.insert")})]})},Zm=({selectedElement:c,onClose:p,onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:v})=>{const f=T.useRef(null),[b,A]=T.useState({marginTop:c.marginTop,marginRight:c.marginRight,marginBottom:c.marginBottom,marginLeft:c.marginLeft,paddingTop:c.paddingTop,paddingRight:c.paddingRight,paddingBottom:c.paddingBottom,paddingLeft:c.paddingLeft});T.useEffect(()=>{A({marginTop:c.marginTop,marginRight:c.marginRight,marginBottom:c.marginBottom,marginLeft:c.marginLeft,paddingTop:c.paddingTop,paddingRight:c.paddingRight,paddingBottom:c.paddingBottom,paddingLeft:c.paddingLeft})},[c]);const x=(j,z)=>{A(M=>({...M,[j]:z})),u(j,z)};T.useEffect(()=>{const j=z=>{f.current&&!f.current.contains(z.target)&&v.current&&!v.current.contains(z.target)&&p()};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[p,v]);const m=()=>{x("marginTop",0),x("marginRight",0),x("marginBottom",0),x("marginLeft",0)},C=()=>{x("paddingTop",0),x("paddingRight",0),x("paddingBottom",0),x("paddingLeft",0)},g=({label1:j,value1:z,onChange1:M,label2:W,value2:I,onChange2:ie})=>{const te=({label:G,value:oe,onChange:H})=>o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm text-gray-600 w-12",children:G}),o.jsx("input",{type:"range",min:-50,max:150,value:oe,onChange:k=>H(parseInt(k.target.value,10)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsx("div",{className:"relative w-16",children:o.jsx("input",{type:"number",value:oe,onChange:k=>H(parseInt(k.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})})]});return o.jsxs("div",{className:"grid grid-cols-2 gap-x-6 gap-y-2",children:[o.jsx(te,{label:j,value:z,onChange:M}),o.jsx(te,{label:W,value:I,onChange:ie})]})},E=c.id.length>40?`...${c.id.slice(-37)}`:c.id;return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"flex justify-between items-center mb-4",children:o.jsx("p",{className:"text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded",title:c.id,children:E})}),o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:"Margin"}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(g,{label1:"Top",value1:b.marginTop,onChange1:j=>x("marginTop",j),label2:"Right",value2:b.marginRight,onChange2:j=>x("marginRight",j)}),o.jsx(g,{label1:"Bottom",value1:b.marginBottom,onChange1:j=>x("marginBottom",j),label2:"Left",value2:b.marginLeft,onChange2:j=>x("marginLeft",j)})]})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:"Padding"}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(g,{label1:"Top",value1:b.paddingTop,onChange1:j=>x("paddingTop",j),label2:"Right",value2:b.paddingRight,onChange2:j=>x("paddingRight",j)}),o.jsx(g,{label1:"Bottom",value1:b.paddingBottom,onChange1:j=>x("paddingBottom",j),label2:"Left",value2:b.paddingLeft,onChange2:j=>x("paddingLeft",j)})]})]})]}),o.jsxs("div",{className:"flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200",children:[o.jsx("button",{onClick:m,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:"Reset Margin"}),o.jsx("button",{onClick:C,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:"Reset Padding"})]})]})},Qm=({selectedElement:c,onClose:p,onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:v,t:f})=>{const b=T.useRef(null),[A,x]=T.useState({currentWidth:c.currentWidth,currentHeight:c.currentHeight,opacity:c.opacity});T.useEffect(()=>{x({currentWidth:c.currentWidth,currentHeight:c.currentHeight,opacity:c.opacity})},[c]);const m=(z,M)=>{x(W=>({...W,[z]:M})),u(z,M)},C=z=>{const M=z/100;x(W=>({...W,opacity:M})),r("opacity",M)};T.useEffect(()=>{const z=M=>{b.current&&!b.current.contains(M.target)&&v.current&&!v.current.contains(M.target)&&p()};return document.addEventListener("mousedown",z),()=>document.removeEventListener("mousedown",z)},[p,v]);const g=()=>{C(100)},E=({label:z,value:M,onChange:W,min:I,max:ie,unit:te})=>o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm text-gray-600 w-12",children:z}),o.jsx("input",{type:"range",min:I,max:ie,value:M,onChange:G=>W(parseInt(G.target.value,10)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsxs("div",{className:"relative w-20",children:[o.jsx("input",{type:"number",value:M,onChange:G=>W(parseInt(G.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("span",{className:"absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400",children:te})]})]}),j=c.id.length>40?`...${c.id.slice(-37)}`:c.id;return o.jsxs("div",{ref:b,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[400px] bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"flex justify-between items-center mb-4",children:o.jsx("p",{className:"text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded",title:c.id,children:j})}),o.jsxs("div",{className:"space-y-4",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:f("effectsPopover.size")}),o.jsxs("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:[o.jsx(E,{label:f("effectsPopover.width"),value:A.currentWidth,onChange:z=>m("currentWidth",z),min:10,max:1280,unit:"px"}),o.jsx(E,{label:f("effectsPopover.height"),value:A.currentHeight,onChange:z=>m("currentHeight",z),min:10,max:1080,unit:"px"})]})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:f("effectsPopover.effects")}),o.jsx("div",{className:"space-y-3 bg-gray-50 p-3 rounded-md",children:o.jsx(E,{label:f("effectsPopover.opacity"),value:Math.round(A.opacity*100),onChange:C,min:0,max:100,unit:"%"})})]})]}),o.jsx("div",{className:"flex justify-end gap-2 mt-4 pt-4 border-t border-gray-200",children:o.jsx("button",{onClick:g,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:f("effectsPopover.reset")})})]})},Km=({selectedElement:c,onClose:p,onUpdate:u,triggerRef:r,t:v})=>{const f=T.useRef(null),[b,A]=T.useState(""),[x,m]=T.useState("_self");T.useEffect(()=>{c!=null&&c.isLink?(A(c.linkHref),m(c.linkTarget||"_self")):(A(""),m("_self"))},[c]),T.useEffect(()=>{const E=j=>{f.current&&!f.current.contains(j.target)&&r.current&&!r.current.contains(j.target)&&p()};return document.addEventListener("mousedown",E),()=>document.removeEventListener("mousedown",E)},[p,r]);const C=()=>{let E=b.trim();E&&(/^(https?:\/\/|mailto:|tel:)/i.test(E)||(E=`http://${E}`),u(E,x),p())},g=()=>{u("","",!0),p()};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-3",children:v("linkPopover.title")}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{children:[o.jsx("label",{htmlFor:"link-url",className:"block text-xs text-gray-600 mb-1",children:v("linkPopover.urlLabel")}),o.jsx("input",{id:"link-url",type:"text",value:b,onChange:E=>A(E.target.value),placeholder:"https://example.com",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{htmlFor:"link-target",className:"block text-xs text-gray-600 mb-1",children:v("linkPopover.targetLabel")}),o.jsxs("select",{id:"link-target",value:x,onChange:E=>m(E.target.value),className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white",children:[o.jsx("option",{value:"_self",children:v("linkPopover.currentTab")}),o.jsx("option",{value:"_blank",children:v("linkPopover.newTab")}),o.jsx("option",{value:"_parent",children:v("linkPopover.parentFrame")}),o.jsx("option",{value:"_top",children:v("linkPopover.topFrame")})]})]})]}),o.jsxs("div",{className:"flex justify-between items-center mt-4 pt-4 border-t border-gray-200",children:[o.jsx("button",{onClick:g,disabled:!(c!=null&&c.isLink),className:"text-sm text-red-600 hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed",children:v("linkPopover.remove")}),o.jsx("button",{onClick:C,className:"text-sm bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:v("linkPopover.apply")})]})]})},Wm=c=>[{name:c("layoutPresetPopover.singleBox"),html:'<div style="width: 300px; padding: 20px; border: 1px dashed #ccc; min-height: 100px; background-color: #f9f9f9; border-radius: 8px;">새로운 레이아웃 박스</div>',preview:o.jsx("div",{className:"w-full h-full bg-gray-200 border border-dashed border-gray-400 rounded-sm"})},{name:c("layoutPresetPopover.twoCol"),html:`<div style="display: flex; gap: 20px; width: 500px; padding: 20px; border: 1px dashed #ccc; min-height: 200px; background-color: #f9f9f9; border-radius: 8px;">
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
</div>`,preview:o.jsxs("div",{className:"w-full h-full flex items-center gap-1 p-0.5",children:[o.jsx("div",{className:"w-1/2 h-full bg-gray-200 border border-dashed border-gray-400 rounded-sm"}),o.jsxs("div",{className:"w-1/2 h-full flex flex-col gap-1",children:[o.jsx("div",{className:"h-2 w-3/4 bg-gray-200 rounded-sm"}),o.jsx("div",{className:"h-1 w-full bg-gray-200 rounded-sm"}),o.jsx("div",{className:"h-1 w-full bg-gray-200 rounded-sm"})]})]})}],$m=({onInsert:c,onClose:p,triggerRef:u,t:r})=>{const v=T.useRef(null),[f,b]=T.useState(1),[A,x]=T.useState(2),[m,C]=T.useState(20);T.useEffect(()=>{const j=z=>{v.current&&!v.current.contains(z.target)&&u.current&&!u.current.contains(z.target)&&p()};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[p,u]);const g=j=>{c(j),p()},E=()=>{const j=Math.max(1,Math.min(12,f)),z=Math.max(1,Math.min(12,A)),M=Math.max(0,m),W='<div style="flex: 1; min-height: 50px; border: 1px dashed #aaa; border-radius: 4px;"></div>',I=`<div style="display: flex; flex: 1; gap: ${M}px;">
            ${Array.from({length:z},()=>W).join(`
            `)}
        </div>`,ie=Array.from({length:j},()=>I).join(`
    `),te=`<div style="display: flex; flex-direction: column; gap: ${M}px; width: 600px; padding: 20px; border: 1px dashed #ccc; min-height: 200px; background-color: #f9f9f9; border-radius: 8px;">
    ${ie}
</div>`;g(te)};return o.jsxs("div",{ref:v,className:"absolute top-full left-0 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:r("layoutPresetPopover.title")}),o.jsx("div",{className:"grid grid-cols-3 gap-2",children:Wm(r).map(j=>o.jsxs("button",{title:j.name,onClick:()=>g(j.html),className:"flex flex-col items-center justify-center p-2 rounded-md hover:bg-gray-100 text-black gap-2 h-20 group",children:[o.jsx("div",{className:"h-8 w-12",children:j.preview}),o.jsx("span",{className:"text-xs text-gray-600 group-hover:text-gray-800",children:j.name})]},j.name))}),o.jsxs("div",{className:"border-t border-gray-200 mt-3 pt-3",children:[o.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2 px-1",children:r("layoutPresetPopover.custom")}),o.jsxs("div",{className:"grid grid-cols-3 gap-3 px-1 mb-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.rows")}),o.jsx("input",{type:"number",value:f,onChange:j=>b(parseInt(j.target.value,10)||1),min:"1",max:"12",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.cols")}),o.jsx("input",{type:"number",value:A,onChange:j=>x(parseInt(j.target.value,10)||1),min:"1",max:"12",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs text-gray-600 mb-1",children:r("layoutPresetPopover.gap")}),o.jsx("input",{type:"number",value:m,onChange:j=>C(parseInt(j.target.value,10)||0),min:"0",step:"5",className:"w-full text-sm p-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})]})]}),o.jsx("button",{onClick:E,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:r("layoutPresetPopover.create")})]})]})},Im=({onClose:c,onHoverStyleChange:p,triggerRef:u,initialColor:r,initialBackgroundColor:v,t:f})=>{const b=T.useRef(null),[A,x]=T.useState(r||"transparent"),[m,C]=T.useState(v||"transparent");T.useEffect(()=>{x(r||"transparent"),C(v||"transparent")},[r,v]),T.useEffect(()=>{const j=z=>{b.current&&!b.current.contains(z.target)&&u.current&&!u.current.contains(z.target)&&c()};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[c,u]);const g=j=>{x(j),p("color",j)},E=j=>{C(j),p("backgroundColor",j)};return o.jsxs("div",{ref:b,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-3",children:f("interactionPopover.title")}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm text-gray-600",children:f("interactionPopover.hoverTextColor")}),o.jsx(Na,{value:A,onChange:g,title:f("interactionPopover.hoverTextColor"),t:f})]}),o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm text-gray-600",children:f("interactionPopover.hoverBgColor")}),o.jsx(Na,{value:m,onChange:E,title:f("interactionPopover.hoverBgColor"),t:f})]})]})]})},Jm=[1,1.5,2,3],eg=({selectedElement:c,onClose:p,onGenericStyleChange:u,triggerRef:r,t:v})=>{const f=T.useRef(null),[b,A]=T.useState(c.lineHeight||1.5);T.useEffect(()=>{A(c.lineHeight||1.5)},[c.lineHeight]),T.useEffect(()=>{const E=j=>{f.current&&!f.current.contains(j.target)&&r.current&&!r.current.contains(j.target)&&p()};return document.addEventListener("mousedown",E),()=>document.removeEventListener("mousedown",E)},[p,r]);const x=E=>{const j=Math.max(.5,Math.round(E*10)/10);A(j),u("lineHeight",j)},m=()=>{x(1.5)},C=E=>{x(E)},g=E=>{const j="flex-1 px-2 py-1 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400";return Math.abs(b-E)<.05?`${j} bg-blue-600 text-white`:`${j} bg-gray-200 hover:bg-gray-300 text-gray-800`};return o.jsxs("div",{ref:f,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-2xl z-40 ring-1 ring-black ring-opacity-5 p-4 animate-fade-in-down",children:[o.jsx("div",{className:"mb-4",children:o.jsx("p",{className:"text-sm font-semibold text-gray-800",children:v("lineHeightPopover.title")})}),o.jsx("div",{className:"flex items-center justify-between gap-2 mb-4",children:Jm.map(E=>o.jsx("button",{onClick:()=>C(E),className:g(E),children:E.toFixed(1)},E))}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"range",min:"0.5",max:"3",step:"0.1",value:b,onChange:E=>x(parseFloat(E.target.value)),className:"w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"}),o.jsx("div",{className:"relative w-20",children:o.jsx("input",{type:"number",step:"0.1",value:b.toFixed(1),onChange:E=>x(parseFloat(E.target.value)||1.5),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"})})]}),o.jsx("div",{className:"flex justify-end mt-4 pt-4 border-t border-gray-200",children:o.jsx("button",{onClick:m,className:"text-xs bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",children:v("lineHeightPopover.default")})})]})},tg=c=>({[c("controls.shadow.presets.none")]:"none",[c("controls.shadow.presets.sm")]:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",[c("controls.shadow.presets.md")]:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",[c("controls.shadow.presets.lg")]:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"}),lg=c=>({[c("controls.buttonStyle.presets.basic")]:{backgroundColor:"#3b82f6",color:"#ffffff",border:"1px solid transparent",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"},[c("controls.buttonStyle.presets.outline")]:{backgroundColor:"transparent",color:"#3b82f6",border:"1px solid #3b82f6",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"},[c("controls.buttonStyle.presets.text")]:{backgroundColor:"transparent",color:"#3b82f6",border:"none",padding:"8px 16px",borderRadius:"6px",cursor:"pointer"}}),ng=c=>[{value:"solid",label:c("controls.style.borderStyles.solid")},{value:"dashed",label:c("controls.style.borderStyles.dashed")},{value:"dotted",label:c("controls.style.borderStyles.dotted")},{value:"double",label:c("controls.style.borderStyles.double")},{value:"groove",label:c("controls.style.borderStyles.groove")},{value:"ridge",label:c("controls.style.borderStyles.ridge")},{value:"inset",label:c("controls.style.borderStyles.inset")},{value:"outset",label:c("controls.style.borderStyles.outset")},{value:"none",label:c("controls.style.borderStyles.none")}],ag=["Noto Sans KR","Nanum Gothic","Nanum Myeongjo","Gowun Dodum","Google Sans","Roboto","Poppins","Montserrat","Open Sans","Lato","Source Sans Pro","Merriweather","Oswald","Playfair Display","JetBrains Mono","Courier New","Arial","Helvetica","Verdana","Tahoma","Trebuchet MS","Times New Roman","Georgia","Garamond","Brush Script MT"],ig=[8,9,10,11,12,14,16,18,20,24,30,36,48,60,72],og=`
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
`,kt=({title:c,children:p,className:u})=>o.jsxs("div",{className:`flex items-center gap-1 ${u}`,children:[c&&o.jsx("label",{className:"text-xs whitespace-nowrap break-keep font-medium text-gray-700 w-16 text-right flex-shrink-0",children:c}),o.jsx("div",{className:"flex items-center gap-1 flex-wrap",children:p})]}),sg=({selectedElements:c,setSelectedElements:p,onNumericStyleChange:u,onGenericStyleChange:r,onTextAlignChange:v,onVerticalAlignChange:f,onTextStyleToggle:b,onTextColorChange:A,onBgChange:x,onUndo:m,onRedo:C,canUndo:g,canRedo:E,onInsertElement:j,bodyBgColor:z,pageWidth:M,pageHeight:W,onPageSizeChange:I,isMultiSelectMode:ie,setIsMultiSelectMode:te,setBlobUrlMap:G,onLinkUpdate:oe,onApplyStylePreset:H,onAlignmentChange:k,onApplyAnimation:le,onAutoResize:O,isPageSizeDefined:se,onHoverStyleChange:pe,cssCode:we,t:F})=>{const P=c.length===0,je=c.length>1,y=c[0]||null,ee=T.useMemo(()=>{if(!y||!we)return{color:"",backgroundColor:""};const Ce=y.id.replace(/([.*+?^${}()|[\]\/\\])/g,"\\$1"),tl=new RegExp(`${Ce}\\s*:\\s*hover\\b[^\\{]*\\{([\\s\\S]*?)\\}`,"i"),Cn=we.match(tl);if(!Cn)return{color:"",backgroundColor:""};const Bt=Cn[1],nt=Bt.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i),ht=Bt.match(/(?:^|;)\s*background-color\s*:\s*([^;]+)/i)||Bt.match(/(?:^|;)\s*background\s*:\s*([^;]+)/i),pl=Zl=>Zl?Zl.replace(/!important/i,"").trim():"";return{color:pl(nt==null?void 0:nt[1]),backgroundColor:pl(ht==null?void 0:ht[1])}},[we,y]),[re,Y]=T.useState(!1),[q,h]=T.useState(!1),[w,L]=T.useState(!1),[U,J]=T.useState(!1),[$,ne]=T.useState(!1),[de,ue]=T.useState(!1),[Me,Te]=T.useState(!1),[ge,ae]=T.useState(!1),[ce,be]=T.useState(!1),[xe,Se]=T.useState(!1),[Ae,Ue]=T.useState(!1),[Oe,at]=T.useState(!1),[yt,$e]=T.useState(!1),_e=T.useRef(null),Ve=T.useRef(null),Ye=T.useRef(null),it=T.useRef(null),ft=T.useRef(null),fl=T.useRef(null),Ht=T.useRef(null),[hl,wt]=T.useState(M),[Xt,ot]=T.useState(W),[Mt,ke]=T.useState(""),[Ct,Rt]=T.useState(""),[vl,At]=T.useState("");T.useEffect(()=>{if(c.length===1){ke(c[0].currentFontSize);const V=parseFloat(c[0].animationDuration);!isNaN(V)&&V>0?Rt(V.toFixed(1)):Rt("");const Ce=c[0].animDistance;if(Ce&&typeof Ce=="string"){const tl=parseFloat(Ce);At(isNaN(tl)?"":tl)}else At("")}else ke(""),Rt(""),At("")},[c]);const el=V=>{if(P||!(y!=null&&y.animationDuration))return;const Ce=Math.max(.1,V),tl=`${Ce.toFixed(1)}s`;Rt(Ce.toFixed(1)),r("animationDuration",tl)},Gt=V=>{if(P)return;const Ce=Math.max(0,V);At(Ce),r("animDistance",`${Ce}px`)};T.useEffect(()=>{const V=Ce=>{it.current&&!it.current.contains(Ce.target)&&Se(!1)};return document.addEventListener("click",V),()=>document.removeEventListener("click",V)},[]);const Vt=V=>{ke(V),u("currentFontSize",V),Se(!1)},El=()=>{const V=parseInt(String(Mt),10);!isNaN(V)&&V>0?u("currentFontSize",V):c.length===1?ke(c[0].currentFontSize):ke("")};T.useEffect(()=>{wt(M)},[M]),T.useEffect(()=>{ot(W)},[W]);const wl=(V,Ce)=>{(V==="width"?wt:ot)(Ce)},wn=()=>{const V=parseInt(String(hl),10);!isNaN(V)&&V>0&&V!==M&&I("width",V);const Ce=parseInt(String(Xt),10);!isNaN(Ce)&&Ce>0&&Ce!==W&&I("height",Ce)},Sn=()=>{if(P)return;const V=parseFloat(String(Ct));if(!isNaN(V)&&V>0)el(V);else if(y){const Ce=parseFloat(y.animationDuration);Rt(isNaN(Ce)?"":Ce.toFixed(1))}else Rt("")},Je=V=>{const Ce="p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed";return V?`${Ce} bg-blue-100 text-blue-700`:`${Ce} hover:bg-gray-200`},Lt=V=>{const Ce="px-2 py-1 text-xs rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed";return V?`${Ce} bg-blue-100 text-blue-700`:`${Ce} bg-gray-200 hover:bg-gray-300`},Ea=[{value:"static",label:F("controls.layout.positions.static")},{value:"relative",label:F("controls.layout.positions.relative")},{value:"absolute",label:F("controls.layout.positions.absolute")},{value:"fixed",label:F("controls.layout.positions.fixed")},{value:"sticky",label:F("controls.layout.positions.sticky")}],Yn=()=>{const V=!ie;te(V),!V&&c.length>1&&p([])},Xn=()=>y?y.backgroundColor:z??"#ffffff",Pl=V=>y?y.flexDirection==="column"?y.justifyContent===V:y.alignItems===V:!1;return o.jsxs(o.Fragment,{children:[o.jsx("style",{children:`
        @keyframes fade-in-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-down { animation: fade-in-down 0.2s ease-out forwards; }
        .control-separator { height: auto; align-self: stretch; width: 1px; background-color: #e5e7eb; margin: 0 0.5rem; }
        .control-separator-sm { height: 1.5rem; width: 1px; background-color: #d1d5db; margin: 0 0.25rem; }
      `}),o.jsx("div",{className:"bg-white/95 p-2 shadow-md z-10 border-b border-gray-200 animate-fade-in-down flex-shrink-0",children:o.jsxs("div",{className:"max-w-full mx-auto flex flex-col gap-y-2 px-2",children:[o.jsxs("div",{className:"flex flex-wrap items-center gap-x-1.5 gap-y-1",children:[o.jsx(kt,{title:F("controls.history.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsx("button",{title:F("controls.history.undo"),onClick:m,className:"p-1.5 rounded hover:bg-gray-200 disabled:opacity-50",disabled:!g,children:o.jsx("i",{className:"fas fa-undo-alt"})}),o.jsx("button",{title:F("controls.history.redo"),onClick:C,className:"p-1.5 rounded hover:bg-gray-200 disabled:opacity-50",disabled:!E,children:o.jsx("i",{className:"fas fa-redo-alt"})})]})}),o.jsxs(kt,{title:F("controls.pageSize.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:hl,onChange:V=>wl("width",V.target.value),onKeyDown:V=>V.key==="Enter"&&wn(),className:"w-20 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:F("controls.pageSize.width")})]}),o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:Xt,onChange:V=>wl("height",V.target.value),onKeyDown:V=>V.key==="Enter"&&wn(),className:"w-20 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:F("controls.pageSize.height")})]}),o.jsx("button",{onClick:wn,className:"text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",title:F("controls.pageSize.title")+" "+F("controls.pageSize.apply"),children:F("controls.pageSize.apply")})]}),o.jsx(kt,{title:F("controls.insert.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:ft,title:F("controls.insert.layoutBox"),onClick:()=>Ue(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-th-large text-blue-500"})}),Ae&&o.jsx($m,{onInsert:j,onClose:()=>Ue(!1),triggerRef:ft,t:F})]}),o.jsx("button",{title:F("controls.insert.text"),onClick:()=>j('<p style="width: 250px; padding: 10px; font-size: 16px; border: 1px dashed #ccc; cursor: text;">새로운 텍스트 박스</p>'),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-font text-gray-700"})}),o.jsx("button",{title:F("controls.insert.button"),onClick:()=>j('<button style="padding: 10px 20px; font-size: 16px; border-radius: 5px; border: 1px solid #ccc; background-color: #f0f0f0; cursor: pointer;">클릭하세요</button>'),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"far fa-square-check text-gray-700"})}),o.jsx("button",{title:F("controls.insert.loginForm"),onClick:()=>j(og),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-right-to-bracket text-gray-700"})}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.table"),onClick:()=>J(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-table text-green-600"})}),U&&o.jsx(Xm,{onInsert:j,onClose:()=>J(!1),t:F})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.chart"),onClick:()=>ue(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-chart-pie text-purple-600"})}),de&&o.jsx(Pm,{onInsert:j,onClose:()=>ue(!1),t:F})]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.image"),onClick:()=>Y(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-image text-orange-500"})}),re&&o.jsx(Um,{onInsert:j,onClose:()=>Y(!1),setBlobUrlMap:G,t:F})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.video"),onClick:()=>h(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-video text-red-600"})}),q&&o.jsx(qm,{onInsert:j,onClose:()=>h(!1),t:F})]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.icon"),onClick:()=>L(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-star text-yellow-500"})}),w&&o.jsx(Ym,{onInsert:j,onClose:()=>L(!1),t:F})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{title:F("controls.insert.shape"),onClick:()=>ne(V=>!V),className:"p-1.5 rounded hover:bg-gray-200",children:o.jsx("i",{className:"fas fa-shapes text-indigo-500"})}),$&&o.jsx(Gm,{onInsert:j,onClose:()=>ne(!1),t:F})]})]})}),o.jsx(kt,{title:F("controls.alignment.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5",children:[o.jsx("button",{title:F("controls.alignment.left"),onClick:()=>k("left"),disabled:P,className:Je(!1),children:o.jsx("i",{className:"fas fa-align-left"})}),o.jsx("button",{title:F("controls.alignment.center"),onClick:()=>k("center"),disabled:P,className:Je(!1),children:o.jsx("i",{className:"fas fa-align-center"})}),o.jsx("button",{title:F("controls.alignment.right"),onClick:()=>k("right"),disabled:P,className:Je(!1),children:o.jsx("i",{className:"fas fa-align-right"})})]})}),o.jsxs(kt,{title:F("controls.layout.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",title:F("controls.layout.zIndex"),value:(y==null?void 0:y.zIndex)??0,onChange:V=>r("zIndex",parseInt(V.target.value,10)||0),disabled:P,className:"w-16 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:F("controls.layout.zIndex")})]}),o.jsxs("div",{className:"relative",children:[o.jsx("select",{title:F("controls.layout.position"),value:(y==null?void 0:y.position)??"static",onChange:V=>r("position",V.target.value),disabled:P,className:"w-28 text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 bg-white",children:Ea.map(V=>o.jsx("option",{value:V.value,children:V.label},V.value))}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:F("controls.layout.position")})]})]}),o.jsxs(kt,{title:F("controls.format.title"),children:[o.jsx("select",{value:(y==null?void 0:y.fontFamily)??"Arial",onChange:V=>r("fontFamily",V.target.value),disabled:P,title:F("controls.format.font"),className:"w-32 text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 bg-white",children:ag.map(V=>o.jsx("option",{value:V,children:V},V))}),o.jsxs("div",{ref:it,className:"relative",onMouseDown:V=>V.stopPropagation(),children:[o.jsxs("div",{className:"flex items-center border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-blue-500 bg-white",children:[o.jsx("input",{type:"number",value:Mt,onChange:V=>{ke(V.target.value);const Ce=parseInt(V.target.value,10);!isNaN(Ce)&&Ce>0&&u("currentFontSize",Ce)},onBlur:El,onKeyDown:V=>{V.key==="Enter"&&(El(),V.target.blur())},disabled:P,title:F("controls.format.fontSize"),placeholder:je?"...":"",className:"w-16 text-sm p-1 border-none rounded-l-md focus:outline-none disabled:bg-gray-100 text-center"}),o.jsx("span",{className:"text-xs text-gray-400 pr-1 select-none",children:"px"}),o.jsx("button",{onClick:()=>Se(V=>!V),disabled:P,className:"p-1 border-l border-gray-300 text-gray-500 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border-r-0 border-t-0 border-b-0",style:{height:"14px"},title:F("controls.format.selectFontSize"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]}),xe&&o.jsx("ul",{className:"absolute top-full mt-1 w-full bg-white rounded-md shadow-lg z-50 max-h-48 overflow-y-auto ring-1 ring-black ring-opacity-5",children:ig.map(V=>o.jsx("li",{onClick:()=>Vt(V),className:"px-3 py-1.5 text-sm text-center hover:bg-blue-100 cursor-pointer",children:V},V))})]}),o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:[o.jsx(Na,{value:(y==null?void 0:y.color)??"#000000",onChange:A,disabled:P,title:F("controls.format.color"),t:F}),o.jsx("button",{title:F("controls.format.bold"),onClick:()=>b("fontWeight","bold"),className:Je((y==null?void 0:y.fontWeight)==="bold"||parseInt((y==null?void 0:y.fontWeight)??"400")>=700),disabled:P,children:o.jsx("i",{className:"fas fa-bold"})}),o.jsx("button",{title:F("controls.format.italic"),onClick:()=>b("fontStyle","italic"),className:Je((y==null?void 0:y.fontStyle)==="italic"),disabled:P,children:o.jsx("i",{className:"fas fa-italic"})}),o.jsx("button",{title:F("controls.format.underline"),onClick:()=>b("textDecoration","underline"),className:Je((y==null?void 0:y.textDecoration.includes("underline"))??!1),disabled:P,children:o.jsx("i",{className:"fas fa-underline"})}),o.jsx("button",{title:F("controls.format.strikethrough"),onClick:()=>b("textDecoration","line-through"),className:Je((y==null?void 0:y.textDecoration.includes("line-through"))??!1),disabled:P,children:o.jsx("i",{className:"fas fa-strikethrough"})}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:Ye,title:F("controls.format.link"),onClick:()=>be(V=>!V),className:Je((y==null?void 0:y.isLink)??!1),disabled:P||je,children:o.jsx("i",{className:"fas fa-link"})}),ce&&o.jsx(Km,{selectedElement:y,onClose:()=>be(!1),onUpdate:oe,triggerRef:Ye,t:F})]}),o.jsx("button",{title:F("controls.format.alignLeft"),onClick:()=>v("left"),className:Je((y==null?void 0:y.textAlign)==="left"),disabled:P,children:o.jsx("i",{className:"fas fa-align-left"})}),o.jsx("button",{title:F("controls.format.alignCenter"),onClick:()=>v("center"),className:Je((y==null?void 0:y.textAlign)==="center"),disabled:P,children:o.jsx("i",{className:"fas fa-align-center"})}),o.jsx("button",{title:F("controls.format.alignRight"),onClick:()=>v("right"),className:Je((y==null?void 0:y.textAlign)==="right"),disabled:P,children:o.jsx("i",{className:"fas fa-align-right"})}),o.jsx("div",{className:"control-separator-sm"}),o.jsx("button",{title:F("controls.format.alignTop"),onClick:()=>f("flex-start"),className:Je(Pl("flex-start")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 2.6665H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 6.6665H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 10.6665H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("button",{title:F("controls.format.alignMiddle"),onClick:()=>f("center"),className:Je(Pl("center")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 8H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 4H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 12H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("button",{title:F("controls.format.alignBottom"),onClick:()=>f("flex-end"),className:Je(Pl("flex-end")),disabled:P,children:o.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"w-4 h-4",children:[o.jsx("path",{d:"M2 13.3335H14",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 5.3335H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),o.jsx("path",{d:"M5.33333 9.3335H10.6667",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:Ht,title:F("controls.format.lineHeight"),onClick:()=>$e(V=>!V),className:`${Je(yt)} flex items-center gap-1 px-2`,disabled:P||je,children:[o.jsx("i",{className:"fas fa-mouse-pointer"}),o.jsx("span",{className:"text-sm",children:F("controls.format.lineHeight")})]}),yt&&o.jsx(eg,{selectedElement:y,onClose:()=>$e(!1),onGenericStyleChange:r,triggerRef:Ht,t:F})]})]})]}),o.jsx(kt,{title:F("controls.background.title"),children:o.jsx(Na,{value:Xn(),onChange:x,disabled:P,title:F(y?"controls.background.elementBg":"controls.background.pageBg"),t:F})}),o.jsx(kt,{title:F("controls.multiSelect.title"),children:o.jsx("button",{title:F("controls.multiSelect.mode"),onClick:Yn,className:Je(ie),children:o.jsx("i",{className:"far fa-square"})})})]}),o.jsx("div",{className:"w-full h-px bg-gray-200"}),o.jsxs("div",{className:`flex items-center flex-wrap gap-x-3 gap-y-2 w-full transition-opacity duration-200 ${P?"opacity-40 pointer-events-none":""}`,children:[o.jsxs(kt,{title:F("controls.spacing.title"),children:[o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:_e,title:F("controls.spacing.marginPadding"),onClick:()=>Te(V=>!V),className:Je(Me),disabled:P||je,children:o.jsx("i",{className:"fas fa-ruler-combined"})}),Me&&y&&o.jsx(Zm,{selectedElement:y,onClose:()=>Te(!1),onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:_e})]}),o.jsxs("div",{className:"relative",children:[o.jsx("button",{ref:Ve,title:F("controls.effects.title"),onClick:()=>ae(V=>!V),className:Je(ge),disabled:P||je,children:o.jsx("i",{className:"fas fa-vector-square"})}),ge&&y&&o.jsx(Qm,{selectedElement:y,onClose:()=>ae(!1),onNumericStyleChange:u,onGenericStyleChange:r,triggerRef:Ve,t:F})]})]}),o.jsxs(kt,{title:F("controls.style.title"),children:[o.jsx("span",{className:"text-xs font-medium text-gray-500",children:F("controls.style.border")}),o.jsx("input",{type:"number",value:(y==null?void 0:y.borderWidth)??0,onChange:V=>u("borderWidth",parseInt(V.target.value,10)),disabled:P,className:"w-14 text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"}),o.jsx("select",{value:(y==null?void 0:y.borderStyle)??"none",onChange:V=>r("borderStyle",V.target.value),disabled:P,className:"text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100",children:ng(F).map(V=>o.jsx("option",{value:V.value,children:V.label},V.value))}),o.jsx(Na,{value:(y==null?void 0:y.borderColor)??"#000000",onChange:V=>r("borderColor",V),disabled:P,title:F("controls.style.borderColor"),t:F}),o.jsx("div",{className:"control-separator-sm"}),o.jsx("span",{className:"text-xs font-medium text-gray-500",children:F("controls.style.corner")}),o.jsx("input",{type:"range",min:"0",max:"100",value:(y==null?void 0:y.borderRadius)??0,onChange:V=>u("borderRadius",parseInt(V.target.value,10)),className:"w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer",disabled:P}),o.jsxs("span",{className:"text-sm text-gray-600 w-12 text-left",children:[(y==null?void 0:y.borderRadius)??0,"px"]}),o.jsx("div",{className:"control-separator-sm"}),o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:fl,title:F("controls.interaction.hoverEdit"),onClick:()=>at(V=>!V),className:`${Je(Oe)} flex items-center gap-1 px-2`,disabled:P||je,children:[o.jsx("i",{className:"fas fa-mouse-pointer"}),o.jsx("span",{className:"text-sm",children:F("controls.interaction.hoverEdit")})]}),Oe&&o.jsx(Im,{onClose:()=>at(!1),onHoverStyleChange:pe,triggerRef:fl,initialColor:ee.color,initialBackgroundColor:ee.backgroundColor,t:F})]})]}),o.jsx(kt,{title:F("controls.buttonStyle.title"),children:o.jsx("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:Object.entries(lg(F)).map(([V,Ce])=>o.jsx("button",{title:V,onClick:()=>H(Ce),className:Lt(!1),disabled:P,children:V},V))})}),o.jsx(kt,{title:F("controls.shadow.title"),children:o.jsx("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:Object.entries(tg(F)).map(([V,Ce])=>o.jsx("button",{title:V,onClick:()=>r("boxShadow",Ce),className:Lt((y==null?void 0:y.boxShadow)===Ce),disabled:P,children:V},V))})}),o.jsx(kt,{title:F("controls.animation.title"),children:o.jsxs("div",{className:"flex items-center rounded-md bg-gray-100 p-0.5 gap-0.5",children:[o.jsx("button",{title:F("controls.animation.presets.fadeIn"),onClick:()=>le("anim-fade-in"),className:Lt(!1),disabled:P,children:F("controls.animation.presets.fadeIn")}),o.jsx("button",{title:F("controls.animation.presets.slideUp"),onClick:()=>le("anim-slide-up"),className:Lt(!1),disabled:P,children:F("controls.animation.presets.slideUp")}),o.jsx("button",{title:F("controls.animation.presets.slideInLeft"),onClick:()=>le("anim-slide-in-left"),className:Lt(!1),disabled:P,children:F("controls.animation.presets.slideInLeft")}),o.jsx("button",{title:F("controls.animation.presets.slideDown"),onClick:()=>le("anim-slide-down"),className:Lt(!1),disabled:P,children:F("controls.animation.presets.slideDown")}),o.jsx("button",{title:F("controls.animation.presets.slideInRight"),onClick:()=>le("anim-slide-in-right"),className:Lt(!1),disabled:P,children:F("controls.animation.presets.slideInRight")}),o.jsx("button",{title:F("controls.animation.presets.remove"),onClick:()=>le(""),className:Je(!1),disabled:P,children:o.jsx("i",{className:"fas fa-ban"})})]})}),o.jsx(kt,{title:F("controls.speed.title"),children:o.jsxs("div",{className:"flex items-center",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",step:"0.1",value:Ct,onChange:V=>Rt(V.target.value),onBlur:Sn,onKeyDown:V=>{V.key==="Enter"&&(Sn(),V.target.blur())},disabled:P||!(y!=null&&y.animationDuration),title:F("controls.speed.duration"),placeholder:"...",className:"w-16 h-8 text-sm p-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 text-center pr-5"}),o.jsx("span",{className:"absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 select-none pointer-events-none",children:"s"})]}),o.jsxs("div",{className:"flex flex-col -ml-px",children:[o.jsx("button",{onClick:()=>el(Number(Ct||"0.7")+.1),disabled:P||!(y!=null&&y.animationDuration),className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-tr-md border-b-0 border-l-0",style:{height:"16px",lineHeight:"14px"},title:F("controls.speed.slower"),children:o.jsx("i",{className:"fas fa-chevron-up text-xs"})}),o.jsx("button",{onClick:()=>el(Number(Ct||"0.7")-.1),disabled:P||!(y!=null&&y.animationDuration),className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-br-md border-l-0",style:{height:"16px",lineHeight:"14px"},title:F("controls.speed.faster"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]})]})}),o.jsx(kt,{title:F("controls.distance.title"),children:o.jsxs("div",{className:"flex items-center",children:[o.jsxs("div",{className:"relative",children:[o.jsx("input",{type:"number",value:vl,onChange:V=>At(V.target.value),onBlur:()=>{const V=parseFloat(String(vl));isNaN(V)||Gt(V)},onKeyDown:V=>{if(V.key==="Enter"){const Ce=parseFloat(String(vl));isNaN(Ce)||(Gt(Ce),V.target.blur())}},disabled:P,title:F("controls.distance.pixels"),placeholder:"...",className:"w-16 h-8 text-sm p-1 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 text-center pr-5"}),o.jsx("span",{className:"absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 select-none pointer-events-none",children:"px"})]}),o.jsxs("div",{className:"flex flex-col -ml-px",children:[o.jsx("button",{onClick:()=>Gt(Number(vl||"20")+5),disabled:P,className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-tr-md border-b-0 border-l-0",style:{height:"16px",lineHeight:"14px"},title:F("controls.distance.more"),children:o.jsx("i",{className:"fas fa-chevron-up text-xs"})}),o.jsx("button",{onClick:()=>Gt(Math.max(0,Number(vl||"20")-5)),disabled:P,className:"px-1.5 text-gray-600 hover:bg-gray-100 focus:outline-none disabled:opacity-50 border border-gray-300 rounded-br-md border-l-0",style:{height:"16px",lineHeight:"14px"},title:F("controls.distance.less"),children:o.jsx("i",{className:"fas fa-chevron-down text-xs"})})]})]})})]})]})})]})},vn=(c,p,u)=>`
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
`.trim(),rg=c=>[{name:c("templates.blankCanvas.name"),description:c("templates.blankCanvas.description"),icon:"fas fa-file",width:1280,height:720,html:vn(1280,720,c("templates.blankCanvas.content"))},{name:c("templates.presentation.name"),description:c("templates.presentation.description"),icon:"fas fa-desktop",width:1280,height:720,html:vn(1280,720,c("templates.presentation.content"))},{name:c("templates.a4.name"),description:c("templates.a4.description"),icon:"fas fa-file-alt",width:794,height:1123,html:vn(794,1123,c("templates.a4.content"))},{name:c("templates.mobile.name"),description:c("templates.mobile.description"),icon:"fas fa-mobile-alt",width:375,height:667,html:vn(375,667,c("templates.mobile.content"))},{name:c("templates.social.name"),description:c("templates.social.description"),icon:"fab fa-instagram",width:1080,height:1080,html:vn(1080,1080,c("templates.social.content"))},{name:c("templates.banner.name"),description:c("templates.banner.description"),icon:"fas fa-ad",width:728,height:90,html:vn(728,90,c("templates.banner.content"))}],cg=({onSelect:c,onClose:p,triggerRef:u,t:r})=>{const v=T.useRef(null),[f,b]=T.useState(1280),[A,x]=T.useState(720),m=rg(r);T.useEffect(()=>{const g=E=>{v.current&&!v.current.contains(E.target)&&u.current&&!u.current.contains(E.target)&&p()};return document.addEventListener("mousedown",g),()=>document.removeEventListener("mousedown",g)},[p,u]);const C=()=>{console.log(`[Debug] Creating custom template with size: ${f}x${A}`);const g={name:r("templates.custom.name"),description:r("templates.custom.description",{width:f,height:A}),icon:"fas fa-ruler-combined",width:f,height:A,html:vn(f,A,r("templates.custom.content"))};c(g)};return o.jsxs("div",{ref:v,className:"absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-2 animate-fade-in-down",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2 px-2 pt-1",children:r("newFilePopover.title")}),o.jsx("div",{className:"grid grid-cols-2 gap-2",children:m.map(g=>o.jsxs("button",{onClick:()=>c(g),className:"flex flex-col items-center justify-center text-center p-3 rounded-lg hover:bg-gray-100 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500",children:[o.jsx("i",{className:`${g.icon} fa-2x text-gray-600 mb-2`}),o.jsx("span",{className:"text-sm font-medium text-gray-800",children:g.name}),o.jsx("span",{className:"text-xs text-gray-500",children:g.description})]},g.name))}),o.jsxs("div",{className:"border-t border-gray-200 mt-2 pt-2 px-2",children:[o.jsx("p",{className:"text-sm font-semibold text-gray-800 mb-2",children:r("newFilePopover.customSize")}),o.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[o.jsxs("div",{className:"relative flex-1",children:[o.jsx("input",{type:"number",value:f,onChange:g=>b(parseInt(g.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:"W"})]}),o.jsxs("div",{className:"relative flex-1",children:[o.jsx("input",{type:"number",value:A,onChange:g=>x(parseInt(g.target.value,10)||0),className:"w-full text-center text-sm p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"}),o.jsx("label",{className:"absolute -top-2 left-2 bg-white px-1 text-xs text-gray-500",children:"H"})]})]}),o.jsx("button",{onClick:C,className:"w-full text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:r("newFilePopover.create")})]})]})},dg=({view:c,setView:p,isPreviewSizerOpen:u,setIsPreviewSizerOpen:r,previewSizerRef:v,previewScale:f,setPreviewScale:b,isControlsVisible:A,setIsControlsVisible:x,isGlobalTextHidden:m,setIsGlobalTextHidden:C,fileInputRef:g,handleFileOpen:E,handleOpenClick:j,isDownloading:z,libsLoadingState:M,handleDownloadHTML:W,handleDownloadPPTX:I,handleDownloadPDF:ie,handleDownloadImage:te,handleOpenInNewTab:G,setSelectedElements:oe,setIsManualOpen:H,isLayersPanelOpen:k,onToggleLayersPanel:le,onNewFile:O,onExtractText:se,isOcrLoading:pe,language:we,setLanguage:F,t:P,onAutoFit:je})=>{const[y,ee]=T.useState(!1),re=T.useRef(null),Y=$=>{const ne="px-3 py-1 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150";return c===$?`${ne} bg-blue-600 text-white`:`${ne} bg-white text-gray-700 hover:bg-gray-100`},q="px-3 py-1.5 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150 bg-white text-gray-700 hover:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed disabled:bg-gray-50",h="flex flex-col items-center justify-center w-12 py-2 text-gray-700 hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors duration-150",w=()=>{if(z)return P("header.downloadPptx");switch(M){case"loading":return P("header.downloadPptxLoading");case"error":return P("header.downloadPptxError");case"loaded":default:return P("header.downloadPptx")}},L=()=>{if(z)return P("header.downloadPdf");switch(M){case"loading":return P("header.downloadPdfLoading");case"error":return P("header.downloadPdfError");case"loaded":default:return P("header.downloadPdf")}},U=async $=>{oe([]),await new Promise(ne=>setTimeout(ne,100)),$()},J=()=>{F($=>$==="ko"?"en":"ko")};return o.jsxs("header",{className:"bg-white shadow-sm px-4 py-1 flex justify-between items-center flex-shrink-0 z-20",children:[o.jsx("h1",{className:"text-2xl font-bold text-gray-700 flex items-center",children:P("header.title")}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.languageChange")}),o.jsx("button",{onClick:J,title:P("header.languageToggleTooltip"),className:q,children:we==="ko"?"EN":"KO"})]}),o.jsx("div",{className:"h-6 w-px bg-gray-300 mx-1"})," ",o.jsxs("button",{onClick:()=>H(!0),className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150",title:P("header.manual"),children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.manual")})]}),o.jsxs("button",{title:P("header.layers"),onClick:le,className:`flex flex-col items-center justify-center w-16 py-1 text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150 ${k?"bg-blue-100 text-blue-700":"bg-white hover:bg-gray-100"}`,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",viewBox:"0 0 20 20",fill:"currentColor",children:o.jsx("path",{fillRule:"evenodd",d:"M3 5a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm2-1a1 1 0 00-1 1v2h12V5a1 1 0 00-1-1H5zM4 9v6a1 1 0 001 1h10a1 1 0 001-1V9H4z",clipRule:"evenodd"})})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.layers")})]}),o.jsxs("button",{title:P("header.extractText"),onClick:se,disabled:pe||M!=="loaded",className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150 disabled:cursor-wait disabled:bg-gray-50",children:[o.jsx("div",{className:"h-6 flex items-center",children:pe?o.jsxs("svg",{className:"animate-spin h-5 w-5 text-blue-600",xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",children:[o.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),o.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}):o.jsx("i",{className:"fas fa-spell-check fa-lg text-teal-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.extractText")})]}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsxs("div",{className:"relative",children:[o.jsxs("button",{ref:re,onClick:()=>ee($=>!$),title:P("header.newFile"),className:"flex flex-col items-center justify-center w-16 py-1 text-gray-700 bg-white hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 transition-colors duration-150",children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-circle-plus fa-lg text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.newFile")})]}),y&&o.jsx(cg,{onSelect:$=>{O($),ee(!1)},onClose:()=>ee(!1),triggerRef:re,t:P})]}),o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.import")}),o.jsxs("div",{className:"flex items-center gap-0",children:[o.jsx("input",{type:"file",ref:g,onChange:E,accept:".html,.htm,.pdf,.pptx,image/*",style:{display:"none"}}),o.jsxs("button",{onClick:()=>j(".html,.htm"),title:P("header.import")+" HTML",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-code fa-xl text-blue-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importHtml")})]}),o.jsxs("button",{onClick:()=>j(".pdf"),title:P("header.import")+" PDF",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-pdf fa-xl text-red-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importPdf")})]}),o.jsxs("button",{onClick:()=>j(".pptx"),title:P("header.import")+" PPTX",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-powerpoint fa-xl text-orange-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importPptx")})]}),o.jsxs("button",{onClick:()=>j("image/*"),title:P("header.import")+" IMG",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-image fa-xl text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.importImg")})]})]})]}),o.jsxs("div",{className:"relative",ref:v,children:[o.jsx("button",{onClick:()=>r($=>!$),className:q,title:P("header.previewSize"),children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5 text-gray-600",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"})})}),u&&o.jsxs("div",{className:"absolute left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 p-4 origin-top",children:[o.jsx("label",{htmlFor:"preview-scale",className:"block text-sm font-medium text-gray-700 mb-2",children:P("header.previewScale")}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{id:"preview-scale",type:"range",min:"25",max:"200",step:"5",value:f,onChange:$=>b(parseInt($.target.value,10)),className:"w-full"}),o.jsxs("span",{className:"text-sm text-gray-600 w-12 text-right",children:[f,"%"]})]}),je&&o.jsx("button",{onClick:je,className:"mt-3 w-full text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold py-2 rounded-lg transition-colors border border-blue-200/50",children:"화면에 맞추기 (Fit to screen)"})]})]}),o.jsx("button",{onClick:()=>x($=>!$),className:q,children:P("header.editControls")}),o.jsx("button",{onClick:()=>C($=>!$),className:q,children:P(m?"header.showAllText":"header.hideAllText")}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsx("button",{onClick:()=>p("split"),className:Y("split"),children:P("header.splitView")}),o.jsx("button",{onClick:()=>p("editor"),className:Y("editor"),children:P("header.editorView")}),o.jsx("button",{onClick:()=>p("preview"),className:Y("preview"),children:P("header.previewView")}),o.jsx("button",{onClick:G,title:"새 탭에서 미리보기 열기",className:q,children:P("header.newTabView")})]}),o.jsxs("div",{className:"flex items-center gap-2 border-l border-gray-300 pl-2",children:[o.jsx("span",{className:"text-sm font-medium text-gray-700",children:P("header.download")}),o.jsxs("div",{className:"flex items-center gap-0",children:[o.jsxs("button",{onClick:()=>U(W),disabled:z,title:P("header.download")+" HTML",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-code fa-xl text-blue-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadHtml")})]}),o.jsxs("button",{onClick:()=>U(ie),title:L(),disabled:z||M!=="loaded",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-pdf fa-xl text-red-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadPdf")})]}),o.jsxs("button",{onClick:()=>U(I),title:w(),disabled:z||M!=="loaded",className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-powerpoint fa-xl text-orange-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadPptx")})]}),o.jsxs("button",{onClick:()=>U(te),disabled:z,title:P("header.download")+" "+P("header.downloadImage"),className:h,children:[o.jsx("div",{className:"h-6 flex items-center",children:o.jsx("i",{className:"fas fa-file-image fa-xl text-green-600"})}),o.jsx("span",{className:"text-xs font-medium",children:P("header.downloadImage")})]})]})]})]})]})},ug=({view:c,editorPane:p,previewPane:u,previewScale:r,pageWidth:v,pageHeight:f,previewContainerRef:b})=>{const[A,x]=T.useState(30),[m,C]=T.useState(!1),g=M=>{M.preventDefault(),C(!0)},E=T.useCallback(()=>{C(!1)},[]),j=T.useCallback(M=>{if(!m)return;const W=M.clientX/window.innerWidth*100;W>10&&W<90&&x(W)},[m]);T.useEffect(()=>(m&&(window.addEventListener("mousemove",j),window.addEventListener("mouseup",E)),()=>{window.removeEventListener("mousemove",j),window.removeEventListener("mouseup",E)}),[m,j,E]);const z=o.jsx("div",{style:{width:`${v*(r/100)}px`,height:`${f*(r/100)}px`,flexShrink:0},children:o.jsx("div",{style:{width:`${v}px`,height:`${f}px`,transform:`scale(${r/100})`,transformOrigin:"top left"},children:u})});return o.jsxs("main",{className:"flex-grow flex flex-row p-4 overflow-hidden min-h-0",children:[c==="editor"&&o.jsx("div",{className:"w-full h-full",children:p}),c==="preview"&&o.jsx("div",{ref:b,className:"w-full h-full overflow-auto bg-gray-200 flex items-start justify-center p-8",children:z}),c==="split"&&o.jsxs(o.Fragment,{children:[o.jsx("div",{className:`h-full ${m?"pointer-events-none":""}`,style:{width:`calc(${A}% - 4px)`},children:p}),o.jsx("div",{className:"w-2 cursor-col-resize bg-gray-300 hover:bg-blue-500 transition-colors rounded-full",onMouseDown:g}),o.jsx("div",{ref:b,className:`h-full overflow-auto bg-gray-200 flex items-start justify-center p-8 ${m?"pointer-events-none":""}`,style:{width:`calc(${100-A}% - 4px)`},children:z})]})]})},fg=({isOpen:c,onClose:p,t:u})=>{const r=T.useRef(null);T.useEffect(()=>{const A=x=>{x.key==="Escape"&&p()};return c&&document.addEventListener("keydown",A),()=>{document.removeEventListener("keydown",A)}},[c,p]);const v=A=>{r.current&&!r.current.contains(A.target)&&p()};if(!c)return null;const f=({title:A,children:x})=>o.jsxs("div",{className:"mb-6",children:[o.jsx("h3",{className:"text-xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-3",children:A}),o.jsx("div",{className:"text-gray-600 space-y-2 text-base leading-relaxed",children:x})]}),b=({children:A})=>o.jsx("kbd",{className:"px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md",children:A});return o.jsxs("div",{className:"fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",onClick:v,children:[o.jsxs("div",{ref:r,className:"bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in-down",style:{animation:"fade-in-down 0.3s ease-out forwards"},children:[o.jsxs("header",{className:"flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-lg z-10",children:[o.jsxs("h2",{className:"text-2xl font-bold text-gray-800",children:[o.jsx("i",{className:"fas fa-book-open text-blue-500 mr-3"}),u("manual.title")]}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600 transition-colors",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-7 w-7",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsxs("main",{className:"p-6 overflow-y-auto",children:[o.jsx(f,{title:u("manual.intro"),children:o.jsx("p",{children:"라이브 HTML 편집기에 오신 것을 환영합니다! 이 강력한 도구는 코딩과 디자인의 경계를 허물어줍니다. 코드를 직접 편집하고, 실시간 미리보기에서 요소를 시각적으로 조작하며, 다양한 스타일을 적용하여 웹 페이지, 프레젠테이션, 문서 등을 손쉽게 제작할 수 있습니다. 또한, PDF나 PPTX 파일을 불러와 편집 가능한 웹 콘텐츠로 변환하는 혁신적인 기능도 제공합니다."})}),o.jsxs(f,{title:u("manual.layout"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"1. 헤더:"})," 화면 상단에는 파일 관리(새 파일, 불러오기, 내보내기), 보기 모드 변경, 미리보기 제어, 레이어 패널 열기 등 핵심 기능 버튼들이 위치합니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"2. 코드 편집기:"})," 좌측(분할 모드 시)에는 HTML, CSS, JavaScript 코드를 작성할 수 있는 탭 기반 편집기가 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"3. 실시간 미리보기:"})," 우측(분할 모드 시)에는 코드 변경 사항이 즉시 반영되는 미리보기 화면이 표시됩니다. 이 화면에서 직접 요소를 클릭하여 선택하고 편집할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"4. 컨트롤 패널:"})," '편집' 버튼을 클릭하면 나타나는 패널로, 선택된 요소의 스타일(글꼴, 색상, 레이아웃 등)을 상세하게 조정할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"5. 레이어 패널:"})," 문서의 전체 구조를 트리 형태로 확인하고, 복잡한 요소들을 쉽게 선택하고 관리할 수 있습니다."]})]}),o.jsxs(f,{title:u("manual.gettingStarted"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"새 파일 만들기:"})," 헤더의 '새 파일' 버튼을 클릭하세요. '빈 캔버스', '프레젠테이션' 등 다양한 템플릿을 선택하거나, '사용자 지정 크기'에 너비와 높이를 직접 입력하여 새 작업을 시작할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"파일 불러오기:"})," 헤더의 '불러오기' 섹션에서 원하는 파일 형식 버튼을 클릭하여 기존 파일을 가져올 수 있습니다.",o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"HTML:"})," 기존 웹 페이지를 그대로 불러와 편집을 계속할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"PDF:"})," 정적인 PDF를 분석하여 배경과 텍스트, 이미지가 분리된 편집 가능한 HTML로 변환합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"PPTX:"})," 파워포인트 파일을 분석하여 각 슬라이드를 HTML 요소로 변환하여 웹 콘텐츠로 재활용할 수 있습니다."]})]})]})]}),o.jsxs(f,{title:u("manual.coreFeatures"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"미리보기 화면 조작:"}),o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4 space-y-1",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"선택:"})," 편집할 요소를 클릭하여 선택합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"다중 선택:"})," ",o.jsx(b,{children:"Shift"})," 키를 누른 채 여러 요소를 클릭하거나, 컨트롤 패널의 '다중 선택' 모드를 활성화한 후 드래그하여 여러 요소를 한 번에 선택할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"텍스트 수정:"})," 텍스트 요소를 더블 클릭하면 내용을 직접 수정할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"이동 & 크기 조절:"})," `position: absolute` 스타일이 적용된 요소는 드래그하여 위치를 자유롭게 옮길 수 있습니다. 요소를 선택하면 나타나는 핸들을 드래그하여 크기를 조절할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"요소 복제 & 삭제:"})," 요소를 선택하면 좌측 상단에 나타나는 미니 툴바의 아이콘을 클릭하여 복제하거나 삭제할 수 있습니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"드래그 앤 드롭:"})," 일반적인 요소(absolute가 아닌)를 드래그하여 다른 컨테이너 박스로 옮기거나 순서를 변경할 수 있습니다."]})]})]}),o.jsxs("p",{children:[o.jsx("strong",{children:"코드 에디터 사용:"})," 좌측의 에디터에서 HTML, CSS, JavaScript 코드를 직접 수정할 수 있습니다. 변경사항은 즉시 우측 미리보기 화면에 반영됩니다."]})]}),o.jsxs(f,{title:u("manual.controlsGuide"),children:[o.jsx("p",{children:"컨트롤 패널은 선택된 요소에 따라 활성화되며, 다음과 같은 다양한 스타일을 시각적으로 제어할 수 있습니다."}),o.jsxs("ul",{className:"list-disc list-inside mt-2 ml-4 space-y-1",children:[o.jsxs("li",{children:[o.jsx("strong",{children:"작업 내역:"})," 실행 취소(",o.jsx(b,{children:"Ctrl+Z"}),") 및 다시 실행(",o.jsx(b,{children:"Ctrl+Y"}),")."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"페이지 크기:"})," 전체 문서/슬라이드의 크기 조절 및 배경색 지정."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"삽입:"})," 텍스트, 버튼, 레이아웃 박스부터 표, 차트, 이미지, 비디오, 아이콘, 도형 등 다양한 요소를 페이지에 추가합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"인터랙션:"})," 요소에 마우스를 올렸을 때(Hover)의 글자색, 배경색 등 동적인 효과를 설정합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"정렬 & 레이아웃:"})," 선택된 요소의 정렬, 위치 기준(`position`), 쌓임 순서(`z-index`) 등을 제어합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"서식:"})," 글꼴, 크기, 색상, 굵기/기울임 등의 텍스트 스타일과 링크를 설정합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"간격 & 효과:"})," Margin, Padding 등 외부/내부 여백과 요소의 크기, 투명도를 조절합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"꾸미기:"})," 테두리, 모서리 둥글기, 그림자 효과, 미리 정의된 버튼 스타일을 적용합니다."]}),o.jsxs("li",{children:[o.jsx("strong",{children:"애니메이션:"})," 나타나기, 올라오기 등 간단한 CSS 애니메이션 효과와 속도를 조절합니다."]})]})]}),o.jsxs(f,{title:u("manual.advanced"),children:[o.jsxs("p",{children:[o.jsx("strong",{children:"레이어 패널:"})," 복잡하게 겹쳐있거나 찾기 힘든 요소를 트리 구조에서 쉽게 찾아 선택하거나 숨김/표시 처리할 수 있습니다. 패널 자체를 드래그하여 원하는 위치로 이동시킬 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"내보내기:"})," 작업물을 웹 표준 ",o.jsx("strong",{children:"HTML"})," 파일, 인쇄용 ",o.jsx("strong",{children:"PDF"}),", 발표용 ",o.jsx("strong",{children:"PPTX"}),", 그리고 ",o.jsx("strong",{children:"이미지(PNG)"})," 파일로 저장할 수 있습니다."]}),o.jsxs("p",{children:[o.jsx("strong",{children:"새 탭에서 미리보기:"})," 실제 웹 환경과 유사한 새 탭에서 결과물을 확인합니다. 슬라이드 구조가 있을 경우 프레젠테이션 컨트롤러가 함께 제공되어 발표 모드로 활용할 수 있습니다."]})]}),o.jsx(f,{title:u("manual.shortcuts"),children:o.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[o.jsxs("li",{children:[o.jsx(b,{children:"Ctrl"})," / ",o.jsx(b,{children:"Cmd"})," + ",o.jsx(b,{children:"Z"})," : 실행 취소"]}),o.jsxs("li",{children:[o.jsx(b,{children:"Ctrl"})," / ",o.jsx(b,{children:"Cmd"})," + ",o.jsx(b,{children:"Shift"})," + ",o.jsx(b,{children:"Z"})," (또는 ",o.jsx(b,{children:"Ctrl"})," + ",o.jsx(b,{children:"Y"}),") : 다시 실행"]}),o.jsxs("li",{children:[o.jsx(b,{children:"Delete"})," / ",o.jsx(b,{children:"Backspace"})," : 선택된 요소 삭제"]}),o.jsxs("li",{children:[o.jsx(b,{children:"Escape"})," : 요소 선택 해제"]}),o.jsxs("li",{children:[o.jsx(b,{children:"Shift"})," + 클릭 : 다중 요소 선택/해제"]})]})})]})]}),o.jsx("style",{children:`
        @keyframes fade-in-down { 
          from { opacity: 0; transform: translateY(-20px) scale(0.98); } 
          to { opacity: 1; transform: translateY(0) scale(1); } 
        }
      `})]})},hg=({isOpen:c,onClose:p,extractedText:u,isLoading:r,t:v})=>{const[f,b]=T.useState(v("ocr.copy")),A=T.useRef(null);T.useEffect(()=>{c&&b(v("ocr.copy"))},[c,v]);const x=()=>{u&&navigator.clipboard.writeText(u).then(()=>{b(v("ocr.copied")),setTimeout(()=>b(v("ocr.copy")),2e3)}).catch(C=>{console.error("Failed to copy text: ",C),alert("Failed to copy text.")})},m=C=>{A.current&&!A.current.contains(C.target)&&p()};return c?o.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",onClick:m,children:o.jsxs("div",{ref:A,className:"bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col",children:[o.jsxs("header",{className:"flex items-center justify-between p-4 border-b border-gray-200",children:[o.jsx("h2",{className:"text-xl font-bold text-gray-800",children:v("ocr.title")}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("main",{className:"p-6 overflow-y-auto bg-gray-50 flex-grow min-h-[200px]",children:r?o.jsxs("div",{className:"flex flex-col items-center justify-center h-full text-center",children:[o.jsxs("svg",{className:"animate-spin h-8 w-8 text-blue-500 mb-4",xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",children:[o.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),o.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"})]}),o.jsx("p",{className:"text-md font-medium text-gray-700",children:v("ocr.loading")})]}):o.jsx("pre",{className:"whitespace-pre-wrap font-sans text-sm text-gray-800 p-2 bg-white border border-gray-200 rounded-md",children:u})}),o.jsx("footer",{className:"p-4 border-t border-gray-200 bg-white rounded-b-lg flex justify-end",children:o.jsx("button",{onClick:x,disabled:r||!u||u===v("ocr.noTextFound"),className:"px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",children:f})})]})}):null},pg=c=>{const u=new DOMParser().parseFromString(c,"text/html"),r=f=>{var m;const b=f.tagName.toLowerCase();if(["script","style","head","meta","link","title"].includes(b))return null;const A=_m(f);if(!A)return null;const x=Array.from(f.children).map(C=>r(C)).filter(C=>C!==null);return{tagName:b,selector:A,children:x,contentSample:((m=f.textContent)==null?void 0:m.trim().substring(0,30))||"",isHidden:f.style.display==="none"}};return Array.from(u.body.children).map(f=>r(f)).filter(Boolean)},oh=({node:c,selectedElementIds:p,onSelect:u,onToggleVisibility:r,level:v,t:f})=>{const b=p.includes(c.selector);return o.jsxs("div",{children:[o.jsxs("div",{onClick:A=>{A.stopPropagation(),u(c.selector)},className:`flex items-center justify-between py-1.5 pr-2 rounded cursor-pointer transition-colors ${b?"bg-blue-100":"hover:bg-gray-100"}`,style:{paddingLeft:`${v*16+8}px`},children:[o.jsxs("div",{className:"flex items-center gap-2 overflow-hidden",children:[o.jsx("span",{className:"font-mono text-xs text-blue-600 flex-shrink-0",children:c.tagName}),c.contentSample&&o.jsx("span",{className:"text-xs text-gray-500 truncate",children:c.contentSample})]}),o.jsx("div",{className:"flex items-center gap-2 flex-shrink-0",children:o.jsx("button",{onClick:A=>{A.stopPropagation(),r(c.selector)},className:`p-1 rounded-full text-xs ${c.isHidden?"text-gray-400":"text-gray-700"} hover:bg-gray-200`,title:c.isHidden?f("layers.show"):f("layers.hide"),children:o.jsx("i",{className:`fas ${c.isHidden?"fa-eye-slash":"fa-eye"}`})})})]}),c.children.length>0&&o.jsx("div",{className:"border-l border-gray-200",children:c.children.map(A=>o.jsx(oh,{node:A,selectedElementIds:p,onSelect:u,onToggleVisibility:r,level:v+1,t:f},A.selector))})]})},mg=({isOpen:c,onClose:p,htmlCode:u,selectedElementIds:r,onSelectElement:v,onToggleVisibility:f,t:b})=>{const A=T.useRef(null),[x,m]=T.useState({x:window.innerWidth-420,y:150}),[C,g]=T.useState(!1),E=T.useRef({x:0,y:0}),j=T.useMemo(()=>pg(u),[u]),z=I=>{g(!0),E.current={x:I.clientX-x.x,y:I.clientY-x.y}},M=I=>{C&&m({x:I.clientX-E.current.x,y:I.clientY-E.current.y})},W=()=>{g(!1)};return T.useEffect(()=>(C&&(document.addEventListener("mousemove",M),document.addEventListener("mouseup",W)),()=>{document.removeEventListener("mousemove",M),document.removeEventListener("mouseup",W)}),[C]),c?o.jsxs("div",{ref:A,className:"fixed bg-white rounded-lg shadow-2xl w-[400px] h-[600px] flex flex-col z-40 border border-gray-200",style:{top:`${x.y}px`,left:`${x.x}px`},onMouseDown:I=>I.stopPropagation(),children:[o.jsxs("header",{onMouseDown:z,className:"flex items-center justify-between p-3 border-b border-gray-200 cursor-move bg-gray-50 rounded-t-lg",children:[o.jsxs("h3",{className:"text-base font-semibold text-gray-800",children:[o.jsx("i",{className:"fas fa-layer-group text-blue-500 mr-2"}),b("layers.title")]}),o.jsx("button",{onClick:p,className:"text-gray-400 hover:text-gray-600 transition-colors",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("main",{className:"p-1 overflow-y-auto flex-grow",children:j.length>0?j.map(I=>o.jsx(oh,{node:I,selectedElementIds:r,onSelect:v,onToggleVisibility:f,level:0,t:b},I.selector)):o.jsx("div",{className:"flex items-center justify-center h-full text-sm text-gray-400",children:b("layers.empty")})})]}):null},Qr=`<!DOCTYPE html>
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
`,gg=c=>{const[p,u]=T.useState({past:[],present:{html:c==="ko"?Qr:Kr,css:"",js:""},future:[]});T.useEffect(()=>{u(M=>{const W=M.present.html.trim(),I=Qr.trim(),ie=Kr.trim();if(W===I&&c==="en"){const te={...M.present,html:Kr};return{...M,present:te}}if(W===ie&&c==="ko"){const te={...M.present,html:Qr};return{...M,present:te}}return M})},[c]);const{past:r,present:v,future:f}=p,b=T.useCallback((M,W=!0)=>{u(I=>{const{past:ie,present:te}=I,G={...te,...M};return G.html===te.html&&G.css===te.css&&G.js===te.js?I:W?{past:[...ie,te],present:G,future:[]}:{...I,present:G}})},[]),A=M=>b({html:M}),x=M=>b({css:M}),m=M=>b({js:M}),C=M=>{switch(M){case"html":A("<!DOCTYPE html><html><head></head><body></body></html>");break;case"css":x("");break;case"js":m("");break}},g=r.length>0,E=f.length>0,j=T.useCallback(()=>{u(M=>{if(M.past.length===0)return M;const W=M.past[M.past.length-1];return{past:M.past.slice(0,M.past.length-1),present:W,future:[M.present,...M.future]}})},[]),z=T.useCallback(()=>{u(M=>{if(M.future.length===0)return M;const W=M.future[0],I=M.future.slice(1);return{past:[...M.past,M.present],present:W,future:I}})},[]);return{history:p,setHistory:u,present:v,setHtmlCode:A,setCssCode:x,setJsCode:m,handleClearCode:C,canUndo:g,canRedo:E,handleUndo:j,handleRedo:z}},bg=({setHistory:c,present:p,selectedElements:u,setSelectedElements:r,setBodyBgColor:v,previewIframeRef:f,pageWidth:b,pageHeight:A,setPageWidth:x,setPageHeight:m,lastActiveSlideSelector:C})=>{const g=T.useCallback((Y,q=!0)=>{c(h=>{const L=new DOMParser().parseFromString(h.present.html,"text/html");Y(L);const U=`<!DOCTYPE html>
${L.documentElement.outerHTML}`;if(U===h.present.html)return h;const J={...h.present,html:U};return q?{past:[...h.past,h.present],present:J,future:[]}:{...h,present:J}})},[c]),E=T.useCallback(()=>{if(u.length===0)return;const Y=u.map(q=>q.id);g(q=>{Y.forEach(h=>{const w=q.querySelector(h);if(w&&w.parentNode&&w.tagName.toLowerCase()!=="body"&&!w.classList.contains("slide-container")){const L=w.dataset.liveEditorId;if(L){const U=q.querySelector(`[data-placeholder-for="${L}"]`);U==null||U.remove()}w.parentNode.removeChild(w)}})}),r([])},[u,g,r]),j=T.useCallback((Y,q)=>{Y&&(g(h=>{var Me;const w=h.querySelector(Y);if(!w||!w.parentNode)return;const L=w.cloneNode(!0);L.removeAttribute("id");let U=0,J=0;if((Me=f.current)!=null&&Me.contentWindow){const Te=f.current.contentWindow;U=Te.scrollY,J=Te.scrollX}const $=q.top+U+20,ne=q.left+J+20;L.style.position="absolute",L.style.top=`${$}px`,L.style.left=`${ne}px`;const de=parseInt(L.style.zIndex||"0");L.style.zIndex=isNaN(de)?"100":String(Math.max(de,100)+1);const ue=h.querySelector(".slide-container");if(ue){const Te=ue.style.position;(!Te||Te==="static")&&(ue.style.position="relative"),ue.appendChild(L)}else h.body.appendChild(L)}),r([]))},[g,f,r]),z=T.useCallback((Y,q)=>{c(h=>{const L=new DOMParser().parseFromString(h.present.html,"text/html"),U=L.createElement("div");U.innerHTML=Y.trim();const J=U.firstChild;if(!J)return h;J.style.position="absolute",J.style.top="50%",J.style.left="50%",J.style.transform="translate(-50%, -50%)",J.style.zIndex="100";let $=null;if(C)try{$=L.querySelector(C)}catch(Me){console.error("Invalid selector for last active slide:",C,Me),$=null}if(!$){const Me=L.querySelectorAll('.slide-item, [class*="slide-"]');$=Array.from(Me).find(Te=>!Te.classList.contains("slide-container"))}$||($=L.querySelector(".slide-container")||L.body);const ne=$.style.position;if((!ne||ne==="static")&&($.style.position="relative"),$.appendChild(J),q){const Me=L.createElement("script");Me.textContent=q,L.body.appendChild(Me)}const de=`<!DOCTYPE html>
${L.documentElement.outerHTML}`,ue={...h.present,html:de};return ue.html===h.present.html?h:{past:[...h.past,h.present],present:ue,future:[]}})},[c,C]),M=T.useCallback((Y,q)=>{Y&&(g(h=>{const w=h.querySelector(Y);w&&(w.innerHTML=q)}),r([]))},[g,r]),W=T.useCallback((Y,q)=>{g(h=>{const w=h.querySelector(Y);if(w){Object.assign(w.style,q);const L=w.dataset.liveEditorId;if(L){const U=h.querySelector(`[data-placeholder-for="${L}"]`);U&&(q.width&&(U.style.width=q.width),q.height&&(U.style.height=q.height))}}}),r(h=>h.map(w=>{if(w.id!==Y)return w;const L={...w};return q.width&&(L.currentWidth=parseInt(q.width,10)),q.height&&(L.currentHeight=parseInt(q.height,10)),q.marginLeft&&(L.marginLeft=parseInt(q.marginLeft,10)),q.marginTop&&(L.marginTop=parseInt(q.marginTop,10)),L}))},[g,r]),I=T.useCallback(Y=>{Y.length!==0&&g(q=>{Y.forEach(({selector:h,styles:w})=>{if(h)try{const L=q.querySelector(h);L&&Object.keys(w).forEach(U=>{L.style[U]=w[U]})}catch(L){console.error(`Failed to apply styles to selector: ${h}`,L)}})})},[g]),ie=T.useCallback(eh((Y,q)=>{g(h=>{Y.forEach(w=>{const L=h.querySelector(w);if(L){Object.entries(q).forEach(([J,$])=>{L.style[J]=$});const U=L.dataset.liveEditorId;if(U){const J=h.querySelector(`[data-placeholder-for="${U}"]`);J&&(q.width&&(J.style.width=q.width),q.height&&(J.style.height=q.height))}}})})},300),[g]),te=T.useCallback((Y,q)=>{if(u.length===0)return;const h=Y==="position"&&q==="absolute",w=Y==="position"&&q!=="absolute",L=Y==="animDistance",U=$=>{const ne={},ue=typeof q=="number"&&!["opacity","zIndex","lineHeight"].includes(Y)?`${q}px`:String(q);return L||(ne[Y]=ue),Y==="zIndex"&&$.position==="static"&&(ne.position="relative"),h&&(ne.width=`${$.currentWidth}px`,ne.height=`${$.currentHeight}px`,ne.top=`${$.currentTop}px`,ne.left=`${$.currentLeft}px`,ne.transform="none",ne.margin="0"),ne},J=u.map($=>({selector:$.id,styles:U($)}));r($=>$.map(ne=>{const de={[Y]:q};return Y==="zIndex"&&ne.position==="static"&&(de.position="relative"),{...ne,...de}})),L||J.forEach(({selector:$,styles:ne})=>{Object.entries(ne).forEach(([de,ue])=>{var Me,Te;(Te=(Me=f.current)==null?void 0:Me.contentWindow)==null||Te.postMessage({type:"apply-style",payload:{selector:$,property:de,value:ue}},"*")})}),g($=>{if(u.forEach(ne=>{var Me;const de=$.querySelector(ne.id);if(!de)return;if(h){const Te=de.dataset.liveEditorId||`le-${Date.now()}-${Math.random().toString(36).substr(2,9)}`;if(de.dataset.liveEditorId=Te,!$.querySelector(`[data-placeholder-for="${Te}"]`)){const ge=$.createElement("div");ge.dataset.placeholderFor=Te,ge.setAttribute("aria-hidden","true"),ge.style.cssText=`
                            width: ${ne.currentWidth}px;
                            height: ${ne.currentHeight}px;
                            margin-top: ${ne.marginTop}px;
                            margin-right: ${ne.marginRight}px;
                            margin-bottom: ${ne.marginBottom}px;
                            margin-left: ${ne.marginLeft}px;
                            flex-shrink: 0;
                            visibility: hidden;
                            pointer-events: none;
                        `,(Me=de.parentNode)==null||Me.insertBefore(ge,de)}}if(w){const Te=de.dataset.liveEditorId;if(Te){const ge=$.querySelector(`[data-placeholder-for="${Te}"]`);ge==null||ge.remove()}}const ue=U(ne);if(ue&&Object.assign(de.style,ue),L){const ge=typeof q=="number"?`${q}px`:String(q);de.style.setProperty("--anim-distance",ge)}}),h){const ne=$.querySelector(".slide-container");if(ne){const de=ne.style.position;(!de||de==="static")&&(ne.style.position="relative")}}})},[u,g,f,r]),G=T.useCallback((Y,q,h="px")=>{if(u.length===0)return;const L={currentFontSize:"fontSize",currentWidth:"width",currentHeight:"height"}[Y]||Y,U=`${q}${h}`,J=u.map(de=>{const ue={[Y]:q};return Y==="borderWidth"&&q>0&&de.borderStyle==="none"&&(ue.borderStyle="solid"),{...de,...ue}});r(J);const $=u.map(de=>de.id);$.forEach((de,ue)=>{const Me={[L]:U};Y==="borderWidth"&&q>0&&u[ue].borderStyle==="none"&&(Me.borderStyle="solid"),Object.entries(Me).forEach(([Te,ge])=>{var ae,ce;(ce=(ae=f.current)==null?void 0:ae.contentWindow)==null||ce.postMessage({type:"apply-style",payload:{selector:de,property:Te,value:ge}},"*")})});const ne={[L]:U};Y==="borderWidth"&&q>0&&u.some(de=>de.borderStyle==="none")&&(ne.borderStyle="solid"),ie($,ne)},[u,r,f,ie]),oe=T.useCallback(Y=>{te("textAlign",Y)},[te]),H=T.useCallback(Y=>{if(u.length!==1)return;const q=u.map(w=>{const L={display:"flex"};return w.flexDirection==="column"?L.justifyContent=Y:L.alignItems=Y,{selector:w.id,styles:L}}),h=u.map(w=>{const L={display:"flex"};return w.flexDirection==="column"?L.justifyContent=Y:L.alignItems=Y,{...w,...L}});r(h),g(w=>{q.forEach(({selector:L,styles:U})=>{const J=w.querySelector(L);J&&Object.assign(J.style,U)})}),q.forEach(({selector:w,styles:L})=>{Object.entries(L).forEach(([U,J])=>{var $,ne;(ne=($=f.current)==null?void 0:$.contentWindow)==null||ne.postMessage({type:"apply-style",payload:{selector:w,property:U,value:J}},"*")})})},[u,g,f,r]),k=T.useCallback((Y,q)=>{if(u.length===0)return;const h=u[0];let w;if(Y==="fontWeight")w=h.fontWeight==="bold"||parseInt(h.fontWeight)>=700?"normal":"bold";else if(Y==="fontStyle")w=h.fontStyle==="italic"?"normal":"italic";else{const L=h.textDecoration.split(" ").filter(J=>J&&J!=="none"),U=String(q);L.includes(U)?w=L.filter(J=>J!==U).join(" ")||"none":w=[...L,U].join(" ")}te(Y,w)},[u,te]),le=T.useCallback(Y=>{te("color",Y)},[te]),O=T.useCallback(Y=>{var h,w;if(u.length>0)te("backgroundColor",Y);else{const L=Y==="transparent"?"#ffffff":Y;v(L),(w=(h=f.current)==null?void 0:h.contentWindow)==null||w.postMessage({type:"apply-style",payload:{selector:"body",property:"backgroundColor",value:L}},"*"),g(U=>{const J=U.querySelector("body");J&&(J.style.backgroundColor=L)})}},[u,te,v,g,f]),se=T.useCallback((Y,q)=>{if(u.length!==1)return;const h=u[0].id;if(!h)return;const w=Y==="backgroundColor"?"background-color":Y;c(L=>{let U=L.present.css;const J=h.replace(/([.*+?^${}()|[\]\/\\])/g,"\\$1"),$=new RegExp(`${J}\\s*:\\s*hover\\s*\\{([^}]*)\\}`,"im"),ne=U.match($);let de;if(ne){const Me=ne[1],Te=new Map;if(Me.split(";").forEach(ae=>{if(ae.trim()){const ce=ae.indexOf(":");if(ce>-1){const be=ae.substring(0,ce).trim(),xe=ae.substring(ce+1).trim();be&&Te.set(be,xe)}}}),q==="transparent"||q===""?Te.delete(w):Te.set(w,`${q} !important`),Array.from(Te.keys()).filter(ae=>ae!=="transition").length===0)de=U.replace($,"");else{Te.has("transition")||Te.set("transition","background-color 0.3s ease, color 0.3s ease");const ae=Array.from(Te.entries()).map(([be,xe])=>`  ${be}: ${xe};`).join(`
`),ce=`${h}:hover {
${ae}
}`;de=U.replace($,ce)}}else if(q!=="transparent"&&q!==""){const Me=`
${h}:hover {
  ${w}: ${q} !important;
  transition: background-color 0.3s ease, color 0.3s ease;
}
`;de=U+Me}else return L;if(de.trim()===U.trim())return L;const ue={...L.present,css:de};return{past:[...L.past,L.present],present:ue,future:[]}}),r(L=>L.map(U=>U.id!==h?U:Y==="color"?{...U,hoverColor:q==="transparent"?"":q}:{...U,hoverBackgroundColor:q==="transparent"?"":q}))},[u,c]),pe=T.useCallback(eh((Y,q)=>{g(h=>{const w=h.querySelector(".slide-container");w&&(w.style[Y]=`${q}px`)})},300),[g]),we=T.useCallback((Y,q)=>{var L,U;const h=Y==="width"?q:b,w=Y==="height"?q:A;Y==="width"&&x(q),Y==="height"&&m(q),(U=(L=f.current)==null?void 0:L.contentWindow)==null||U.postMessage({type:"page-size-update",payload:{width:h,height:w}},"*"),pe(Y,q)},[b,A,x,m,f,pe]),F=T.useCallback((Y,q,h=!1)=>{if(u.length===0)return;const w=u[0].id;g(L=>{var $;const U=L.querySelector(w);if(!U)return;const J=U.closest("a");if(h){if(J&&J.parentNode){for(;J.firstChild;)J.parentNode.insertBefore(J.firstChild,J);J.parentNode.removeChild(J)}}else if(J)J.href=Y,J.target=q;else{const ne=L.createElement("a");ne.href=Y,ne.target=q,($=U.parentNode)==null||$.insertBefore(ne,U),ne.appendChild(U)}})},[u,g]),P=T.useCallback(Y=>{u.length!==0&&g(q=>{u.forEach(h=>{const w=q.querySelector(h.id);w&&(w.style.border="",w.style.backgroundColor="",w.style.color="",w.style.padding="",w.style.borderRadius="",Object.entries(Y).forEach(([L,U])=>{w.style[L]=U}))})})},[u,g]),je=T.useCallback(Y=>{if(u.length!==1)return;const q=u[0],h=q.id,w={};if(q.position==="absolute"){switch(Y){case"left":w.left="0px",w.transform="translateX(0%)";break;case"center":w.left="50%",w.transform="translateX(-50%)";break;case"right":w.left="100%",w.transform="translateX(-100%)";break}w.marginLeft="",w.marginRight=""}else{switch(Y){case"left":w.marginLeft="0",w.marginRight="auto";break;case"center":w.marginLeft="auto",w.marginRight="auto";break;case"right":w.marginLeft="auto",w.marginRight="0";break}w.left="",w.transform=""}g(L=>{const U=L.querySelector(h);U&&Object.assign(U.style,w)})},[u,g]),y=T.useCallback(Y=>{g(q=>{const h=q.querySelector(Y);if(!h)return;h.style.display==="none"?(h.style.display="",h.style.length===0&&h.removeAttribute("style")):h.style.display="none"})},[g]),ee=T.useCallback(Y=>{u.length!==0&&g(q=>{u.forEach(h=>{const w=q.querySelector(h.id);if(w){const L=Array.from(w.classList).filter(U=>U.startsWith("anim-"));w.classList.remove(...L),Y?(w.classList.add(Y),(!w.style.animationDuration||w.style.animationDuration==="0s")&&(w.style.animationDuration="0.7s")):w.style.animationDuration=""}})})},[u,g]),re=T.useCallback((Y,q,h)=>{g(w=>{const L=w.querySelector(Y),U=w.querySelector(q);if(!L||!U){console.error("Drop failed: element or container not found.");return}L.style.position="",L.style.top="",L.style.left="",L.style.transform="";const J=["width","height","color","background-color","font-size","font-family"];for(const ue of J)if(L.style.getPropertyValue(ue))break;L.style.cssText.split(";").map(ue=>ue.trim()).filter(ue=>ue&&!ue.startsWith("position")&&!ue.startsWith("top")&&!ue.startsWith("left")&&!ue.startsWith("transform")).length===0&&L.removeAttribute("style");const ne=L.dataset.liveEditorId;if(ne){const ue=w.querySelector(`[data-placeholder-for="${ne}"]`);ue==null||ue.remove(),delete L.dataset.liveEditorId}const de=U.children[h];U.insertBefore(L,de||null)}),r([])},[g,r]);return{updateHtmlDOM:g,handleDeleteElement:E,handleDuplicateElement:j,handleInsertElement:z,handleUpdateText:M,handleStylesUpdate:W,handleMultipleStylesUpdate:I,handleNumericStyleChange:G,handleGenericStyleChange:te,handleTextAlignChange:oe,handleVerticalAlignChange:H,handleTextStyleToggle:k,handleTextColorChange:le,handleBgChange:O,handlePageSizeChange:we,handleLinkUpdate:F,handleApplyStylePreset:P,handleAlignmentChange:je,handleToggleElementVisibility:y,handleApplyAnimation:ee,handleElementDrop:re,handleHoverStyleChange:se}},xg=()=>{const[c,p]=T.useState("split"),[u,r]=T.useState(!0),[v,f]=T.useState(!1),[b,A]=T.useState(100),[x,m]=T.useState(!1),[C,g]=T.useState(!1),E=T.useRef(null);return T.useEffect(()=>{const j=z=>{E.current&&!E.current.contains(z.target)&&f(!1)};return document.addEventListener("mousedown",j),()=>document.removeEventListener("mousedown",j)},[]),{view:c,setView:p,isControlsVisible:u,setIsControlsVisible:r,isPreviewSizerOpen:v,setIsPreviewSizerOpen:f,previewScale:b,setPreviewScale:A,isGlobalTextHidden:x,setIsGlobalTextHidden:m,isMultiSelectMode:C,setIsMultiSelectMode:g,previewSizerRef:E}},yg=9525,yl=c=>Math.round(c/yg);function vg(c){var p=`
`,u="  ",r="";return c.split(/(<[^>]*>)/).filter(Boolean).forEach(function(v){const f=v.trim();f&&(f.match(/^<\//)&&(p=p.slice(0,-u.length)),r+=p+f,f.match(/^<[^\/]/)&&!f.match(/\/$/)&&!f.match(/<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)/)&&(p+=u))}),r.replace(/^\n+/,"")}class wg{constructor(p,u,r){this.themeColors={},this.chartScripts=[],this.chartCount=0,this.blobMap={},this.NS={p:"http://schemas.openxmlformats.org/presentationml/2006/main",a:"http://schemas.openxmlformats.org/drawingml/2006/main",r:"http://schemas.openxmlformats.org/officeDocument/2006/relationships",c:"http://schemas.openxmlformats.org/drawingml/2006/chart"},this.zip=p,this.updateMessage=u,this.t=r}_get(p,u,r){if(!p)return null;const v=p.getElementsByTagNameNS(r,u);return v.length>0?v[0]:null}_getAll(p,u,r){return p?Array.from(p.getElementsByTagNameNS(r,u)):[]}async getXml(p){const u=this.zip.file(p);if(!u)throw new Error(`${p} not found in zip`);const r=await u.async("string"),v=new DOMParser().parseFromString(r,"application/xml"),f=v.querySelector("parsererror");if(f)throw console.error(`Error parsing XML for ${p}:`,f.textContent),new Error(`XML parsing error in ${p}`);return v}_resolveRelPath(p){return p?p.startsWith("/")||p.startsWith("ppt/")?p.replace(/^\//,""):p.startsWith("../")?`ppt/${p.substring(3)}`:p.startsWith("slides/")?`ppt/${p}`:`ppt/slides/${p}`:""}async parseTheme(){try{const p=await this.getXml("ppt/theme/theme1.xml"),u=this._get(p.documentElement,"clrScheme",this.NS.a);if(!u)return;const r={};for(const v of Array.from(u.children)){if(v.namespaceURI!==this.NS.a)continue;const f=v.localName,b=this._get(v,"srgbClr",this.NS.a);b&&(r[f]=`#${b.getAttribute("val")}`)}this.themeColors=r}catch(p){console.warn("Could not parse theme file. Using default colors.",p)}}parseColor(p,u="transparent"){if(!p)return u;const r=this._get(p,"srgbClr",this.NS.a);if(r)return`#${r.getAttribute("val")}`;const v=this._get(p,"schemeClr",this.NS.a);if(v){const f=v.getAttribute("val"),b=this.themeColors[f];if(b)return b}return u}parseFill(p){if(!p)return"";const u=this._get(p,"solidFill",this.NS.a);return u?`background-color: ${this.parseColor(u,"transparent")};`:this._get(p,"noFill",this.NS.a)?"background-color: transparent;":""}parseTxBody(p){var v;if(!p)return"";let u="";const r=this._getAll(p,"p",this.NS.a);for(const f of r){const b=this._get(f,"pPr",this.NS.a),A=(b==null?void 0:b.getAttribute("algn"))||"left";u+=`<div style="text-align: ${A};">`;const x=this._getAll(f,"r",this.NS.a);for(const m of x){const C=this._get(m,"rPr",this.NS.a),g=((v=this._get(m,"t",this.NS.a))==null?void 0:v.textContent)||"";let E="";if(C){const j=C.getAttribute("sz");j&&(E+=`font-size: ${Math.round(parseInt(j,10)/100)+2}px;`),C.getAttribute("b")==="1"&&(E+="font-weight: bold;"),C.getAttribute("i")==="1"&&(E+="font-style: italic;");const z=this._get(C,"solidFill",this.NS.a);z&&(E+=`color: ${this.parseColor(z,"#000000")};`)}u+=`<span style="${E}">${g.replace(/ /g,"&nbsp;")}</span>`}u+="</div>"}return u}async parseShape(p,u){const r=this._get(p,"spPr",this.NS.p)||this._get(p,"picPr",this.NS.p);if(!r)return"";const v=this._get(r,"xfrm",this.NS.a);if(!v)return"";const f=this._get(v,"off",this.NS.a),b=this._get(v,"ext",this.NS.a);if(!f||!b)return"";const A=yl(parseInt(f.getAttribute("x")||"0",10)),x=yl(parseInt(f.getAttribute("y")||"0",10)),m=yl(parseInt(b.getAttribute("cx")||"0",10)),C=yl(parseInt(b.getAttribute("cy")||"0",10));let g=`position: absolute; left: ${A}px; top: ${x}px; width: ${m}px; height: ${C}px;`;g+=this.parseFill(r);const E=this._get(r,"ln",this.NS.a);if(E){const I=yl(parseInt(E.getAttribute("w")||"0",10));if(I>0){const ie=this._get(E,"solidFill",this.NS.a);g+=`border: ${I}px solid ${this.parseColor(ie,"#000000")};`}}const j=this._get(r,"prstGeom",this.NS.a);if(j){const I=j.getAttribute("prst");I==="roundRect"&&(g+="border-radius: 8px;"),I==="oval"&&(g+="border-radius: 50%;")}let z="";const M=this._get(p,"blipFill",this.NS.p);if(M){const I=this._get(M,"blip",this.NS.a),ie=I==null?void 0:I.getAttribute("r:embed");if(ie&&u){const te=u.querySelector(`Relationship[Id="${ie}"]`);if(te){const G=this._resolveRelPath(te.getAttribute("Target")),oe=this.zip.file(G);if(oe){const H=await this._createImageAssets(oe,G);H&&(z=`<img src="${H}" style="width: 100%; height: 100%; object-fit: cover;" />`,g+="overflow: hidden;")}}}}const W=this._get(p,"txBody",this.NS.p);if(W){const I=this._get(W,"bodyPr",this.NS.a);let ie="";if(I){const G=I.getAttribute("anchor");G==="ctr"&&(ie="display: flex; flex-direction: column; justify-content: center;"),G==="b"&&(ie="display: flex; flex-direction: column; justify-content: flex-end;")}const te=this.parseTxBody(W);z+=`<div style="height: 100%; ${ie}">${te}</div>`}return`<div style="${g}">${z}</div>`}async parseGraphicFrame(p,u){const r=this._get(p,"xfrm",this.NS.p);if(!r)return"";const v=this._get(r,"off",this.NS.a),f=this._get(r,"ext",this.NS.a),b=yl(parseInt((v==null?void 0:v.getAttribute("x"))||"0",10)),A=yl(parseInt((v==null?void 0:v.getAttribute("y"))||"0",10)),x=yl(parseInt((f==null?void 0:f.getAttribute("cx"))||"0",10)),m=yl(parseInt((f==null?void 0:f.getAttribute("cy"))||"0",10));let C=`position: absolute; left: ${b}px; top: ${A}px; width: ${x}px; height: ${m}px;`;const g=this._get(p,"graphic",this.NS.a),E=this._get(g,"graphicData",this.NS.a);if((E==null?void 0:E.getAttribute("uri"))==="http://schemas.openxmlformats.org/drawingml/2006/chart")return this._parseChart(E,C,u);const j=this._get(E,"tbl",this.NS.a);return j?this.parseTable(j,C):`<div style="${C} border: 1px dashed grey;"><p style="text-align: center; color: grey; font-size: 12px; padding-top: 45%;">지원되지 않는 차트/다이어그램 레이아웃입니다.</p></div>`}async _parseChart(p,u,r){this.chartCount++;const v=`chart-canvas-${this.chartCount}`,f=this._get(p,"chart",this.NS.c),b=f==null?void 0:f.getAttribute("r:id");if(!b||!r)return`<div style="${u}">[차트 데이터를 찾을 수 없습니다]</div>`;const A=r.querySelector(`Relationship[Id="${b}"]`);if(!A)return`<div style="${u}">[차트 관계를 찾을 수 없습니다]</div>`;const x=this._resolveRelPath(A.getAttribute("Target")),m=await this.getXml(x),C=this._get(m,"plotArea",this.NS.c);if(!C)return`<div style="${u}">[차트 영역을 찾을 수 없습니다]</div>`;const g={barChart:"bar",bar3DChart:"bar",lineChart:"line",line3DChart:"line",pieChart:"pie",pie3DChart:"pie",doughnutChart:"doughnut",areaChart:"line"};let E=null,j=null;for(const G of Array.from(C.children))if(G.namespaceURI===this.NS.c&&g[G.localName]){E=G,j=g[G.localName];break}if(!E)return`<div style="${u} border: 1px dashed grey;"><p style="text-align: center; color: grey; font-size: 12px; padding-top: 45%;">지원되지 않는 차트 종류입니다.</p></div>`;const z={labels:[],datasets:[]},M=this._getAll(E,"ser",this.NS.c);if(M.length===0)return`<div style="${u}">[차트 시리즈 데이터 없음]</div>`;const W=this._get(M[0],"cat",this.NS.c),I=this._get(W,"strRef",this.NS.c)||this._get(W,"numRef",this.NS.c);if(I){const G=this._getAll(I,"pt",this.NS.c);z.labels=G.map(oe=>{var H;return((H=this._get(oe,"v",this.NS.c))==null?void 0:H.textContent)||""})}M.forEach(G=>{var le;const oe=((le=this._get(this._get(G,"tx",this.NS.c),"v",this.NS.c))==null?void 0:le.textContent)||"Series",H=this._get(G,"val",this.NS.c),k=this._get(H,"numRef",this.NS.c);if(k){const se=this._getAll(k,"pt",this.NS.c).map(P=>{var je;return parseFloat(((je=this._get(P,"v",this.NS.c))==null?void 0:je.textContent)||"0")}),pe=this._get(G,"spPr",this.NS.c),we=this._get(pe,"solidFill",this.NS.a),F=this.parseColor(we,"#4c6ef5");z.datasets.push({label:oe,data:se,backgroundColor:F})}}),j==="line"&&E.localName==="areaChart"&&z.datasets.forEach(G=>{G.fill="start"});const ie={responsive:!0,maintainAspectRatio:!1},te=`new Chart(document.getElementById('${v}'), { type: '${j}', data: ${JSON.stringify(z)}, options: ${JSON.stringify(ie)} });`;return this.chartScripts.push(te),`<div class="chart-container" style="${u}"><canvas id="${v}"></canvas></div>`}parseTable(p,u){let r='<table style="width: 100%; height: 100%; border-collapse: collapse;">';const v=this._getAll(p,"tr",this.NS.a);for(const f of v){r+="<tr>";const b=this._getAll(f,"tc",this.NS.a);for(const A of b){const x=this._get(A,"txBody",this.NS.a),m=this._get(A,"tcPr",this.NS.a);let C="padding: 8px; border: 1px solid #ccc;";m&&(C+=this.parseFill(m));const g=this.parseTxBody(x);r+=`<td style="${C}">${g}</td>`}r+="</tr>"}return r+="</table>",`<div style="${u}">${r}</div>`}async parseBackground(p,u){const r=this._get(p.documentElement,"cSld",this.NS.p),v=this._get(r,"bg",this.NS.p);if(!v)return"";const f=this._get(v,"bgPr",this.NS.p);if(!f)return"";const b=this._get(f,"solidFill",this.NS.a);if(b)return`background-color: ${this.parseColor(b,"transparent")};`;const A=this._get(f,"blipFill",this.NS.a);if(A){const x=this._get(A,"blip",this.NS.a),m=x==null?void 0:x.getAttribute("r:embed");if(m&&u){const C=u.querySelector(`Relationship[Id="${m}"]`);if(C){const g=this._resolveRelPath(C.getAttribute("Target")),E=this.zip.file(g);if(E){const j=await this._createImageAssets(E,g);if(j)return`background-image: url(${j}); background-size: cover;`}}}}return""}async _createImageAssets(p,u){try{const r=this.getMimeType(u),v=await p.async("blob"),f=new File([v],p.name,{type:r}),b=URL.createObjectURL(f),A=await ih(f);return this.blobMap[b]=A,b}catch(r){return console.error("Failed to process image from PPTX",r),""}}getMimeType(p){switch(p.split(".").pop().toLowerCase()){case"png":return"image/png";case"jpg":case"jpeg":return"image/jpeg";case"gif":return"image/gif";case"svg":return"image/svg+xml";default:return"application/octet-stream"}}async convert(){await this.parseTheme();const p=await this.getXml("ppt/presentation.xml"),u=this._get(p.documentElement,"sldSz",this.NS.p),r=yl(parseInt((u==null?void 0:u.getAttribute("cx"))||"12192000",10)),v=yl(parseInt((u==null?void 0:u.getAttribute("cy"))||"6858000",10)),f=this._get(p.documentElement,"sldIdLst",this.NS.p),b=this._getAll(f,"sldId",this.NS.p).map(C=>C.getAttribute("r:id")),A=await this.getXml("ppt/_rels/presentation.xml.rels");let x="";for(const[C,g]of b.entries())try{this.updateMessage(this.t("pptxConverter.slideProcess",{current:C+1,total:b.length}));const E=A.querySelector(`Relationship[Id="${g}"]`);if(!E)continue;const j=this._resolveRelPath(E.getAttribute("Target")),z=await this.getXml(j),M=`ppt/slides/_rels/${j.split("/").pop()}.rels`;let W=null;this.zip.file(M)&&(W=await this.getXml(M));const I=await this.parseBackground(z,W);let ie="";const te=this._get(z.documentElement,"spTree",this.NS.p);if(te)for(const G of Array.from(te.children)){const oe=G.localName;oe==="sp"||oe==="pic"?ie+=await this.parseShape(G,W):oe==="graphicFrame"&&(ie+=await this.parseGraphicFrame(G,W))}x+=`<div class="slide-item" style="width: ${r}px; height: ${v}px; ${I}">${ie}</div>`}catch(E){console.error(`슬라이드 rId=${g} 처리 중 오류 발생:`,E),x+=`<div class="slide-item" style="width: ${r}px; height: ${v}px; background-color: #FFF0F0; border: 2px solid #D9534F;"><p style="text-align:center; padding-top: 45%; color: #D9534F; font-weight: bold;">슬라이드 ${C+1} 변환에 실패했습니다.</p></div>`}let m=`<!DOCTYPE html>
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
        ${x}
    </div>`;if(this.chartScripts.length>0){const C=`
                <script>
                    document.addEventListener('DOMContentLoaded', function() {
                        ${this.chartScripts.join(`
`)}
                    });
                <\/script>
            `;m+=C}return m+="</body></html>",m}}async function Sg(c,p,u){const r=window.JSZip;if(!r)throw new Error("JSZip 라이브러리가 로드되지 않았습니다.");const v=await r.loadAsync(c),f=new wg(v,p,u),b=await f.convert();return{html:vg(b),blobMap:f.blobMap}}const Cg=({setHistory:c,setSelectedElements:p,setAdLoadingState:u,setPreviewScale:r,setBlobUrlMap:v,t:f,present:b})=>{const A=T.useRef(null),x=(z,M)=>async()=>{const I=Date.now();u({isLoading:!0,progress:0,message:f("adLoading.preparing"),operationType:"Import",fileType:M});let ie=!1,te=null,G=null,oe=null,H=0;z((O,se)=>{u(pe=>({...pe,message:O,progress:se?Math.min(90,se):pe.progress}))}).then(O=>{te=O}).catch(O=>{oe=O}).finally(()=>{ie=!0,H=Date.now(),u(O=>({...O,progress:Math.max(O.progress,90),message:f("adLoading.finalizing")}))});const le=new Promise(O=>setTimeout(O,1e4));G=window.setInterval(()=>{if(ie){const O=I+1e4-H;if(O>0){const se=Date.now()-H,we=90+Math.min(1,se/O)*9;u(F=>({...F,progress:Math.min(99,we)}))}else u(se=>({...se,progress:99}))}else{const O=Date.now()-I,se=Math.min(90,O/1e4*100);u(pe=>({...pe,progress:Math.max(pe.progress,se)}))}},100);try{if(await le,await new Promise(O=>{const se=()=>{ie?O():setTimeout(se,100)};se()}),G&&clearInterval(G),oe)throw console.error(`${M} import failed:`,oe),alert(oe.message),oe;return u(O=>({...O,progress:100,message:f("importLoading.complete")})),setTimeout(()=>{u({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})},2e3),te}catch{return G&&clearInterval(G),u({isLoading:!1,progress:0,message:"",operationType:null,fileType:null}),null}},m=async z=>{const I=await x(ie=>new Promise(async(te,G)=>{const oe=window.pdfjsLib;if(!oe)return G(new Error(f("errors.pdfLibrary")));ie(f("loading.pdfAnalysis"));const H=new FileReader;H.onload=async k=>{var le;try{const O=new Uint8Array((le=k.target)==null?void 0:le.result),se=await oe.getDocument({data:O}).promise,pe=96/72;let we="";for(let P=1;P<=se.numPages;P++){const je=P/se.numPages*90;ie(f("loading.pdfPage",{current:P,total:se.numPages}),je);const y=await se.getPage(P),ee=2,re=y.getViewport({scale:ee}),Y=y.getViewport({scale:1}),q=document.createElement("canvas"),h=q.getContext("2d");q.height=re.height,q.width=re.width,await y.render({canvasContext:h,viewport:re}).promise;const w=await y.getTextContent();h.globalCompositeOperation="destination-out",w.items.forEach(ge=>{if(!ge.str.trim())return;const ae=ge.transform,ce=ae[4]*ee,be=re.height-ae[5]*ee,xe=ge.width*ee,Se=ge.height*ee,Ae=1*ee;h.fillRect(ce-Ae,be-Se-Ae,xe+Ae*2,Se+Ae*2)}),h.globalCompositeOperation="source-over";const L=q.toDataURL("image/png"),U=w.styles;let J="";const $=new Map,ne=2;w.items.forEach(ge=>{if(!ge.str.trim())return;const ae=Math.round(ge.transform[5]/ne)*ne;$.has(ae)||$.set(ae,[]),$.get(ae).push(ge)}),Array.from($.values()).sort((ge,ae)=>ae[0].transform[5]-ge[0].transform[5]).forEach(ge=>{if(ge.length===0)return;ge.sort((Se,Ae)=>Se.transform[4]-Ae.transform[4]);const ce=ge.map(Se=>Se.height).reduce((Se,Ae)=>{const Ue=Math.round(Ae);return Se[Ue]=(Se[Ue]||0)+1,Se},{}),be=parseFloat(Object.keys(ce).reduce((Se,Ae)=>ce[parseInt(Se)]>ce[parseInt(Ae)]?Se:Ae,"10")),xe=[];if(ge.length>0){let Se={...ge[0]};for(let Ae=1;Ae<ge.length;Ae++){const Ue=ge[Ae-1],Oe=ge[Ae],at=Ue.transform[4]+Ue.width,yt=Oe.transform[4]-at,$e=Ue.fontName===Oe.fontName,_e=be*.3,Ve=be*1;if($e&&yt>-5&&yt<Ve){const Ye=yt>_e?" ":"";Se.str+=Ye+Oe.str,Se.width=Oe.transform[4]+Oe.width-Se.transform[4]}else xe.push(Se),Se={...Oe}}xe.push(Se)}xe.forEach(Se=>{const Ae=U[Se.fontName],Ue=Se.transform,Oe=Ue[4]*pe,at=(Y.height-Ue[5]-Se.height)*pe,yt=Se.height*pe,$e=Se.width*pe,_e=`position: absolute; background-color: transparent; left: ${Oe}px; top: ${at}px; width: ${$e}px; font-size: ${yt}px; font-family: "${(Ae==null?void 0:Ae.fontFamily)||"sans-serif"}", sans-serif; line-height: 1.0;`,Ve=Se.str.replace(/ /g,"&nbsp;");J+=`<div style="${_e}">${Ve}</div>`})});const ue=Y.width*pe,Me=Y.height*pe,Te=`
                            <div class="slide-item" style="position: relative; width: ${ue}px; height: ${Me}px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); background-color: white; overflow: hidden; flex-shrink: 0;">
                                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: url(${L}); background-size: cover;"></div>
                                ${J}
                            </div>`;we+=Te}const F=`<!DOCTYPE html><html><head><meta charset="UTF-8" /><style>body { margin: 0; }.slide-container {display: flex; flex-direction: column; align-items: center; gap: 2rem; padding: 2rem 0; margin: 0 auto; width: fit-content;}</style></head><body><div class="slide-container">${we}</div></body></html>`;te(F)}catch(O){const se=O instanceof Error?O.message:f("errors.unknown");G(new Error(f("errors.pdfProcess",{message:se})))}},H.readAsArrayBuffer(z)}),"PDF")();I&&(c({past:[],present:{html:I,css:"",js:""},future:[]}),p([]),r(100))},C=async z=>{const I=await x(ie=>Sg(z,ie,f),"PPTX")();if(I){const{html:ie,blobMap:te}=I;c({past:[],present:{html:ie,css:"",js:""},future:[]}),v(G=>({...G,...te})),p([]),r(100)}},g=async z=>{const I=await x(ie=>new Promise(async(te,G)=>{ie(f("loading.imageImport"),20);try{const oe=new Image,H=URL.createObjectURL(z);oe.onload=async()=>{ie(f("loading.imageImport"),50);const{naturalWidth:k,naturalHeight:le}=oe,O=await new Promise((F,P)=>{const je=new FileReader;je.onload=()=>F(je.result),je.onerror=P,je.readAsDataURL(z)}),se={[H]:O},pe=`<img src="${H}" alt="${z.name}" style="display: block; max-width: 100%; max-height: 100%; box-shadow: 0 10px 30px rgba(0,0,0,0.15); border-radius: 8px;" />`,we=vn(k,le,pe);ie(f("loading.imageImport"),90),te({html:we,blobMap:se})},oe.onerror=k=>{URL.revokeObjectURL(H),G(new Error(f("errors.imageProcessError")))},oe.src=H}catch(oe){G(oe)}}),"Image")();if(I){const{html:ie,blobMap:te}=I;c({past:[],present:{html:ie,css:"",js:""},future:[]}),v(G=>({...G,...te})),p([]),r(100)}};return{fileInputRef:A,handleFileOpen:z=>{var W;const M=(W=z.target.files)==null?void 0:W[0];M&&(M.type.startsWith("text/html")?x(te=>new Promise((G,oe)=>{try{te(f("loading.htmlImport"),30);const H=new FileReader;H.onload=k=>{var O;const le=(O=k.target)==null?void 0:O.result;if(typeof le=="string"){const pe=new DOMParser().parseFromString(le,"text/html"),we=pe.querySelectorAll("style");let F="";we.forEach(Y=>{F+=Y.textContent+`
`,Y.remove()});const P=F.trim()||b.css||"";let je="";pe.querySelectorAll("script").forEach(Y=>{Y.getAttribute("src")||(je+=Y.textContent+`
`,Y.remove())});const ee=je.trim()||b.js||"",re=pe.documentElement.outerHTML||le;c({past:[],present:{html:re,css:P,js:ee},future:[]}),p([]),te(f("loading.htmlImport"),90),G()}else oe(new Error("파일 내용을 읽을 수 없습니다."))},H.onerror=()=>oe(new Error("파일을 읽는 중 오류가 발생했습니다.")),H.readAsText(M)}catch(H){oe(H)}}),"PDF")():M.type==="application/pdf"?m(M):M.name.endsWith(".pptx")?C(M):M.type.startsWith("image/")?g(M):console.error("지원하지 않는 파일 형식입니다."),z.target.value="")},handleOpenClick:z=>{A.current&&(A.current.accept=z,A.current.click())}}},Tg=c=>new Promise(p=>{const u=()=>{console.warn(`Direct image load failed for ${c}. Trying a CORS proxy fallback.`);const v=`https://corsproxy.io/?${encodeURIComponent(c)}`,f=new Image;f.crossOrigin="Anonymous",f.onload=()=>{const b=document.createElement("canvas");b.width=f.naturalWidth,b.height=f.naturalHeight;const A=b.getContext("2d");if(!A){console.error("Could not get canvas context for proxied image."),p("");return}A.drawImage(f,0,0);try{const x=b.toDataURL("image/png");p(x)}catch(x){console.error(`Canvas tainted for proxied URL ${v}.`,x),p("")}},f.onerror=()=>{console.error(`CORS proxy also failed for ${c}. The image will be captured from the screen, which may have lower quality.`),p("")},f.src=v},r=new Image;r.crossOrigin="Anonymous",r.onload=()=>{const v=document.createElement("canvas");v.width=r.naturalWidth,v.height=r.naturalHeight;const f=v.getContext("2d");if(!f){console.error("Could not get canvas context for image conversion."),p("");return}f.drawImage(r,0,0);try{const b=v.toDataURL("image/png");p(b)}catch(b){console.warn(`Canvas may be tainted for ${c} despite crossOrigin attribute. This usually means the server does not send correct CORS headers.`,b),u()}},r.onerror=()=>{u()},r.src=c}),jg=async(c,p,u)=>{var m,C,g;if(!((C=(m=c.current)==null?void 0:m.contentDocument)!=null&&C.body))throw new Error("미리보기를 분석할 수 없습니다.");const r=1.13,v=96,f=c.current.contentDocument,b=c.current.contentWindow,A=f.createElement("style");A.textContent=`
    *:hover { outline: none !important; }
    .selected-element-highlight { outline: none !important; box-shadow: none !important; }
    i[class*="fa-"], svg.svg-inline--fa {
      transform: translateY(-9px);
    }
  `,f.head.appendChild(A);const x=E=>{const j=["Noto Sans KR","Nanum Gothic","Nanum Myeongjo","Gowun Dodum","Malgun Gothic"],z=E.split(",").map(W=>W.trim().replace(/['"]/g,"")),M=z.find(W=>j.some(I=>W.toLowerCase()===I.toLowerCase()));return M||z[0]||"Arial"};try{await ko(c.current);const E=window.html2canvas,j=window.PptxGenJS;if(!E||!j)throw new Error("PPTX 생성에 필요한 라이브러리가 로드되지 않았습니다.");const z=new j;let M=[];const W=H=>{const k=Array.from(H.classList).find(le=>/^slide-\d+$/.test(le));return k?parseInt(k.split("-")[1],10):1/0},I=Array.from(f.querySelectorAll('.slide-item, div[class*="slide-"]')).filter(H=>Array.from(H.classList).some(k=>k==="slide-item"||/^slide-\d+$/.test(k)));if(I.length>0)M=I.sort((H,k)=>W(H)-W(k));else{const H=f.querySelector(".slide-container");H&&H.offsetWidth>0&&H.offsetHeight>0&&(M=[H])}if(M.length===0&&(M=Array.from(f.body.children).filter(H=>H instanceof HTMLElement&&H.tagName.toLowerCase()!=="script"&&H.tagName.toLowerCase()!=="style"&&!["mini-toolbar","resizer-handle","page-resize-handle"].includes(H.id)&&!H.querySelector("parsererror"))),M.length===0&&f.body.innerHTML.trim()!==""){const H=f.body.cloneNode(!0);H.querySelectorAll("script, style, #mini-toolbar, #resizer-handle, #page-resize-handle").forEach(k=>k.remove()),H.innerHTML.trim()!==""&&(M=[f.body])}if(M.length===0)throw new Error(u("errors.slideElementNotFound"));const ie=M.find(H=>H.offsetWidth>0&&H.offsetHeight>0),te="AISTUDIO_CUSTOM_LAYOUT";if(ie){const H=ie.offsetWidth,k=ie.offsetHeight;z.defineLayout({name:te,width:H*r/96,height:k*r/96})}else console.warn("No visible slides found, using default 1280x720 presentation size."),z.defineLayout({name:te,width:1280*r/96,height:720*r/96});z.layout=te;const G=H=>{if(!H)return!1;let k=H;for(;k&&k.nodeName.toLowerCase()!=="body";){const le=b.getComputedStyle(k);if(le.display==="none"||le.visibility==="hidden"||parseFloat(le.opacity)<.1)return!1;k=k.parentElement}return!0},oe=H=>["left","right","center","justify"].includes(H)?H:H==="start"?"left":H==="end"?"right":"left";for(let H=0;H<M.length;H++){const k=M[H],le=10+H/M.length*70;if(p(u("pptxConverter.slideProcess",{current:H+1,total:M.length}),le),k.offsetWidth<=0||k.offsetHeight<=0)continue;const O=k.getBoundingClientRect(),se=[],pe=[],we=[],F=[],P=[],je=[],y=[],ee=[],re=[],Y=new Set;try{const h=Array.from(k.querySelectorAll("img")).map(async ae=>{if(G(ae)){const ce=ae.getBoundingClientRect();if(ce.width>0&&ce.height>0&&ae.src&&!ae.src.startsWith("data:image/gif")){const be=ae.src.startsWith("data:")?ae.src:await Tg(ae.src);if(be){F.push({data:be,x:`${(ce.left-O.left)/O.width*100}%`,y:`${(ce.top-O.top)/O.height*100}%`,w:`${ce.width/O.width*100}%`,h:`${ce.height/O.height*100}%`});const xe=ae.style.visibility;ae.style.visibility="hidden",re.push({element:ae,visibility:xe}),Y.add(ae)}}}});await Promise.all(h);const w=[],L=f.createTreeWalker(k,NodeFilter.SHOW_TEXT,null);let U;for(;U=L.nextNode();){if(!((g=U.nodeValue)!=null&&g.trim()))continue;const ae=U.parentElement;if(!ae||["SCRIPT","STYLE"].includes(ae.tagName)||ae.closest("svg, table, canvas")||!G(ae))continue;const ce=f.createRange();ce.selectNode(U);const be=ce.getBoundingClientRect();if(be.width<1||be.height<1)continue;const xe=b.getComputedStyle(ae);w.push({text:U.nodeValue.trim(),rect:be,style:xe,node:U})}w.forEach(ae=>{const ce=f.createElement("span");ce.style.visibility="hidden",ae.node.parentNode.insertBefore(ce,ae.node),ce.appendChild(ae.node),se.push(ce)});const J=b.Chart;J&&Array.from(k.querySelectorAll("canvas")).forEach(ce=>{var xe,Se,Ae,Ue,Oe,at,yt;const be=J.getChart(ce);if(be&&G(ce)){const $e=ce.getBoundingClientRect(),_e=be.config,Ye={bar:z.ChartType.bar,line:z.ChartType.line,pie:z.ChartType.pie,doughnut:z.ChartType.doughnut,radar:z.ChartType.radar}[_e.type];if(Ye){const it=_e.data.datasets.map(wt=>({name:wt.label||"Series",labels:_e.data.labels,values:wt.data}));let ft;const fl=_e.type;if(fl==="pie"||fl==="doughnut"){const wt=(xe=_e.data.datasets[0])==null?void 0:xe.backgroundColor;Array.isArray(wt)&&(ft=wt.map(Xt=>Fn(Xt)))}else ft=_e.data.datasets.map(wt=>Fn(wt.backgroundColor||"#4A90E2"));const Ht={x:($e.left-O.left)*r/v,y:($e.top-O.top)*r/v,w:$e.width*r/v,h:$e.height*r/v,chartColors:ft,showLegend:((Ue=(Ae=(Se=_e.options)==null?void 0:Se.plugins)==null?void 0:Ae.legend)==null?void 0:Ue.display)!==!1,title:(yt=(at=(Oe=_e.options)==null?void 0:Oe.plugins)==null?void 0:at.title)==null?void 0:yt.text};pe.push({type:Ye,data:it,options:Ht});const hl=ce.style.display;ce.style.display="none",ee.push({element:ce,display:hl})}}});const $=Array.from(k.querySelectorAll("table"));for(const ae of $){if(!G(ae))continue;const ce=ae.getBoundingClientRect(),be=[],xe=Array.from(ae.querySelectorAll("tr"));for(const Ue of xe){const Oe=[],at=Array.from(Ue.querySelectorAll("th, td"));for(const yt of at){const $e=yt,Ve=Array.from($e.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa')).map(async ke=>{if(Y.has(ke)||!G(ke))return;const Ct=ke.getBoundingClientRect();if(!(Ct.width<1||Ct.height<1))try{const At=(await E(ke,{backgroundColor:null,useCORS:!0,scale:2,logging:!1,width:Ct.width,height:Ct.height+22,x:0,y:-11,scrollX:0,scrollY:0})).toDataURL("image/png");if(At){const el=Ct.height+22,Gt=Ct.top-11;y.push({data:At,x:`${(Ct.left-O.left)/O.width*100}%`,y:`${(Gt-O.top)/O.height*100}%`,w:`${Ct.width/O.width*100}%`,h:`${el/O.height*100}%`});const Vt=ke.style.visibility;ke.style.visibility="hidden",re.push({element:ke,visibility:Vt}),Y.add(ke)}}catch(Rt){console.warn("테이블 셀의 아이콘을 이미지로 캡처하지 못했습니다:",ke,Rt)}});await Promise.all(Ve);const Ye=$e.cloneNode(!0);Ye.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa').forEach(ke=>ke.remove());const it=b.getComputedStyle($e),ft=parseFloat(it.fontSize),fl=isNaN(ft)?Math.round(12*r):Math.max(1,Math.round(ft*.75*r)+1),Ht=it.backgroundColor;let hl;const wt=Ht.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);!wt||wt[4]&&parseFloat(wt[4])<.1||Ht==="transparent"||Ht==="rgba(0, 0, 0, 0)"||(hl={color:Fn(Ht)});const ot=Ye.innerText.trim().split(`
`).map(ke=>({text:ke||" ",options:{paraSpaceBefore:0,paraSpaceAfter:0}}));ot.length===0&&ot.push({text:" ",options:{paraSpaceBefore:0,paraSpaceAfter:0}});const Mt={margin:[4,0,4,0],align:oe(it.textAlign),valign:it.verticalAlign||"middle",bold:parseInt(it.fontWeight,10)>=600,italic:it.fontStyle==="italic",fontFace:x(it.fontFamily),fontSize:fl,color:Fn(it.color),fill:hl,colspan:$e.colSpan>1?$e.colSpan:void 0,rowspan:$e.rowSpan>1?$e.rowSpan:void 0};Oe.push({text:ot,options:Mt})}be.push(Oe)}const Se={x:`${(ce.left-O.left)/O.width*100}%`,y:`${(ce.top-O.top)/O.height*100}%`,w:`${ce.width/O.width*100}%`};we.push({rows:be,options:Se});const Ae=ae.style.visibility;ae.style.visibility="hidden",re.push({element:ae,visibility:Ae}),Y.add(ae)}const de=Array.from(k.querySelectorAll('i[class*="fa-"], svg.svg-inline--fa')).map(async ae=>{if(Y.has(ae)||!G(ae)||ae.closest("table"))return;const ce=ae.getBoundingClientRect();if(!(ce.width<1||ce.height<1))try{const Se=(await E(ae,{backgroundColor:null,useCORS:!0,scale:2,logging:!1,width:ce.width,height:ce.height+22,x:0,y:-11,scrollX:0,scrollY:0})).toDataURL("image/png");if(Se){const Ae=ce.height+22,Ue=ce.top-11;y.push({data:Se,x:`${(ce.left-O.left)/O.width*100}%`,y:`${(Ue-O.top)/O.height*100}%`,w:`${ce.width/O.width*100}%`,h:`${Ae/O.height*100}%`});const Oe=ae.style.visibility;ae.style.visibility="hidden",re.push({element:ae,visibility:Oe}),Y.add(ae)}}catch(be){console.warn("Failed to capture icon as image:",ae,be)}});await Promise.all(de);const ue=Array.from(k.querySelectorAll("div, span, section, header, footer, main, article"));for(const ae of ue){if(Y.has(ae)||!G(ae)||ae.closest("table, canvas, img"))continue;const ce=ae,be=b.getComputedStyle(ce),xe=ce.getBoundingClientRect();if(xe.width<1||xe.height<1)continue;const Se=O.width*O.height;if(xe.width*xe.height>Se*.25)continue;const Ue=be.backgroundColor&&be.backgroundColor!=="rgba(0, 0, 0, 0)"&&be.backgroundColor!=="transparent",Oe=be.borderWidth&&parseFloat(be.borderWidth)>0;if(!Ue&&!Oe)continue;const at=Ve=>{const Ye=Ve.style.visibility;Ve.style.visibility="hidden",re.push({element:Ve,visibility:Ye}),Y.add(Ve)},yt=Array.from(ce.children).some(Ve=>{const Ye=Ve;return Ye.style.visibility!=="hidden"&&getComputedStyle(Ye).display!=="none"}),$e=Array.from(ce.childNodes).some(Ve=>Ve.nodeType===3&&Ve.textContent.trim().length>0);if(!yt&&!$e){const Ve={x:`${(xe.left-O.left)/O.width*100}%`,y:`${(xe.top-O.top)/O.height*100}%`,w:`${xe.width/O.width*100}%`,h:`${xe.height/O.height*100}%`,fill:Ue?{color:Fn(be.backgroundColor)}:void 0};Oe&&(Ve.line={color:Fn(be.borderColor),width:Math.max(.75,parseFloat(be.borderWidth)*.75)});const Ye=parseFloat(be.borderRadius);let ft=be.borderRadius==="50%"||Ye>=Math.min(xe.width,xe.height)/2-1?z.shapes.OVAL:z.shapes.RECTANGLE;ft===z.shapes.RECTANGLE&&Ye>0&&(ft=z.shapes.ROUNDED_RECTANGLE,Ve.rectRadius=Math.min(.5,Ye/Math.min(xe.width,xe.height))),je.push({type:ft,options:Ve}),at(ce)}else try{const Ye=(await E(ce,{backgroundColor:null,useCORS:!0,allowTaint:!0,logging:!1,scale:2})).toDataURL("image/png");P.push({data:Ye,x:`${(xe.left-O.left)/O.width*100}%`,y:`${(xe.top-O.top)/O.height*100}%`,w:`${xe.width/O.width*100}%`,h:`${xe.height/O.height*100}%`}),at(ce),ce.querySelectorAll("*").forEach(it=>Y.add(it))}catch(Ve){console.error("복합 도형 캡처 실패:",ae,Ve)}}const Te=(await E(k,{useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,backgroundColor:null,scale:2,width:O.width,height:O.height,x:0,y:0,scrollX:0,scrollY:0})).toDataURL("image/jpeg",.92),ge=z.addSlide();ge.addImage({data:Te,x:0,y:0,w:"100%",h:"100%"}),je.forEach(ae=>ge.addShape(ae.type,ae.options)),P.forEach(ae=>ge.addImage(ae)),F.forEach(ae=>ge.addImage(ae)),y.forEach(ae=>ge.addImage(ae)),we.forEach(ae=>ge.addTable(ae.rows,ae.options)),pe.forEach(ae=>ge.addChart(ae.type,ae.data,ae.options)),w.forEach(ae=>{const{text:ce,rect:be,style:xe}=ae;if(be.width<=1||be.height<=1)return;const Se=parseFloat(xe.fontSize);if(isNaN(Se)||Se<=0)return;const Ae=parseInt(xe.fontWeight,10)>=600;let Ue=be.width*1.05;Ae&&(Ue*=1.4);const Oe=be.height*1.4;ge.addText(ce,{x:`${(be.left-O.left)/O.width*100}%`,y:`${(be.top-O.top)/O.height*100}%`,w:`${Ue/O.width*100}%`,h:`${Oe/O.height*100}%`,fontSize:Math.max(1,Math.round(Se*.75*r)),fontFace:x(xe.fontFamily),color:Fn(xe.color),align:oe(xe.textAlign),valign:"middle",bold:Ae,italic:xe.fontStyle==="italic"})})}finally{se.forEach(q=>{var h;q.firstChild&&((h=q.parentNode)==null||h.insertBefore(q.firstChild,q)),q.remove()}),ee.forEach(q=>{q.element.style.display=q.display}),re.forEach(q=>{q.element.style.visibility=q.visibility})}}return z.write("blob")}finally{A.parentNode&&f.head.removeChild(A)}},Ng=async(c,p,u)=>{var f,b;if(!((b=(f=c.current)==null?void 0:f.contentDocument)!=null&&b.body))throw new Error("미리보기를 분석할 수 없습니다.");const r=c.current.contentDocument,v=r.createElement("style");v.textContent=`
      *:hover { outline: none !important; }
      .selected-element-highlight { outline: none !important; box-shadow: none !important; }
      i[class*="fa-"], svg.svg-inline--fa {
        transform: translateY(-6px);
      }
    `,r.head.appendChild(v);try{await ko(c.current);const{jsPDF:A}=window.jspdf,x=window.html2canvas;if(!A||!x)throw new Error("PDF 생성에 필요한 라이브러리가 로드되지 않았습니다.");const m=g=>{const E=Array.from(g.classList).find(j=>/^slide-\d+$/.test(j));return E?parseInt(E.split("-")[1],10):1/0},C=Array.from(r.querySelectorAll('.slide-item, div[class*="slide-"]')).filter(g=>Array.from(g.classList).some(E=>E==="slide-item"||/^slide-\d+$/.test(E))).sort((g,E)=>m(g)-m(E));if(C.length>1){const g=C[0],E=g.offsetWidth,j=g.offsetHeight,z=new A({orientation:E>j?"l":"p",unit:"px",format:[E,j],hotfixes:["px_scaling"]});for(let M=0;M<C.length;M++){const W=C[M],I=10+M/C.length*70;p(u("pptxConverter.slideProcess",{current:M+1,total:C.length}),I);const te=(await x(W,{scale:3,useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:W.offsetWidth,height:W.offsetHeight})).toDataURL("image/jpeg",.9);M>0&&z.addPage([W.offsetWidth,W.offsetHeight],W.offsetWidth>W.offsetHeight?"l":"p"),z.addImage(te,"JPEG",0,0,W.offsetWidth,W.offsetHeight)}return z.output("blob")}else{p(u("adLoading.generating",{fileType:"PDF"}),30);const g=r.body,E=await x(g,{scale:3,useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:g.scrollWidth,height:g.scrollHeight});p(u("adLoading.generating",{fileType:"PDF"}),70);const j=E.toDataURL("image/jpeg",.9),z=g.scrollWidth,M=g.scrollHeight,W=new A({orientation:z>M?"l":"p",unit:"px",format:[z,M],hotfixes:["px_scaling"]});return W.addImage(j,"JPEG",0,0,z,M),W.output("blob")}}finally{v.parentNode&&r.head.removeChild(v)}},Eg=()=>{try{return localStorage.getItem("editor-language")==="en"?"en":"ko"}catch{return"ko"}},zg=()=>Eg()==="en"?"BKSOFTEditor":"이지업에디터",Ao=c=>String(c).padStart(2,"0"),Mg=()=>{const c=new Date;return`${c.getFullYear()}${Ao(c.getMonth()+1)}${Ao(c.getDate())}_${Ao(c.getHours())}${Ao(c.getMinutes())}`},Lo=c=>`${zg()}_${Mg()}.${c}`,Ag=(c,p)=>{const u=c instanceof Blob?URL.createObjectURL(c):c,r=document.createElement("a");r.href=u,r.download=p,document.body.appendChild(r),r.click(),document.body.removeChild(r),c instanceof Blob&&URL.revokeObjectURL(u)},Lg=({htmlCode:c,cssCode:p,jsCode:u,previewIframeRef:r,setAdLoadingState:v,blobUrlMap:f,t:b})=>{const A=(j,z,M)=>async()=>{const I=Date.now();v({isLoading:!0,progress:0,message:b("adLoading.preparing"),operationType:"Download",fileType:z});let ie=!1,te=null,G=null,oe=null,H=0;j((O,se)=>{v(pe=>({...pe,message:O,progress:se?Math.min(90,se):pe.progress}))}).then(O=>{te=O}).catch(O=>{oe=O}).finally(()=>{ie=!0,H=Date.now(),v(O=>({...O,progress:Math.max(O.progress,90),message:b("adLoading.finalizing")}))});const le=new Promise(O=>setTimeout(O,1e4));G=window.setInterval(()=>{if(ie){const O=I+1e4-H;if(O>0){const se=Date.now()-H,we=90+Math.min(1,se/O)*9;v(F=>({...F,progress:Math.min(99,we)}))}else v(se=>({...se,progress:99}))}else{const O=Date.now()-I,se=Math.min(90,O/1e4*100);v(pe=>({...pe,progress:Math.max(pe.progress,se)}))}},100);try{if(await le,await new Promise(O=>{const se=()=>{ie?O():setTimeout(se,100)};se()}),G&&clearInterval(G),oe)throw console.error(`${z} generation failed:`,oe),alert(oe.message),oe;te&&Ag(te,M),v(O=>({...O,progress:100,message:b("adLoading.downloadComplete")})),setTimeout(()=>{v({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})},2e3)}catch{G&&clearInterval(G),v({isLoading:!1,progress:0,message:"",operationType:null,fileType:null})}},x=()=>{var te,G,oe,H,k;const z=new DOMParser().parseFromString(c,"text/html");z.querySelectorAll('img[src^="blob:"]').forEach(le=>{const O=le,se=f[O.src];se?O.src=se:console.warn(`Could not find a base64 replacement for blob URL: ${O.src}`)}),z.querySelectorAll('[style*="blob:"]').forEach(le=>{const O=le;let se=O.getAttribute("style");se&&((se.match(/blob:[^"';)]+/g)||[]).forEach(we=>{const F=f[we];F&&(se=se.replace(we,F))}),O.setAttribute("style",se))});let M=z.querySelector('meta[name="viewport"]');M||(M=document.createElement("meta"),M.setAttribute("name","viewport"),M.setAttribute("content","width=device-width, initial-scale=1.0"),z.head.prepend(M));let W=z.querySelector("meta[charset]");W||(W=document.createElement("meta"),W.setAttribute("charset","UTF-8"),z.head.prepend(W));const ie=`${p}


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
    `;if(ie.trim()){const le=document.createElement("style");le.textContent=ie,z.head.appendChild(le)}if(u.trim()){const le=document.createElement("script");le.textContent=u,z.body.appendChild(le)}return z.querySelectorAll(".selected-element-highlight").forEach(le=>le.classList.remove("selected-element-highlight")),(te=z.getElementById("editor-script"))==null||te.remove(),(G=z.getElementById("editor-style"))==null||G.remove(),(oe=z.getElementById("global-text-visibility-style"))==null||oe.remove(),(H=z.getElementById("user-styles"))==null||H.remove(),(k=z.getElementById("user-script"))==null||k.remove(),`<!DOCTYPE html>
${z.documentElement.outerHTML}`},m=A(async j=>{j(b("adLoading.generating",{fileType:"HTML"}),30);const z=x(),M=new Blob([z],{type:"text/html;charset=utf-8"});return j(b("adLoading.generating",{fileType:"HTML"}),80),M},"HTML",Lo("html")),C=A(async j=>await jg(r,(z,M)=>j(z,M),b),"PPTX",Lo("pptx")),g=A(async j=>await Ng(r,(z,M)=>j(z,M),b),"PDF",Lo("pdf")),E=A(async j=>{var W,I;if(!((I=(W=r.current)==null?void 0:W.contentDocument)!=null&&I.body))throw new Error("미리보기를 분석할 수 없습니다.");j(b("adLoading.generating",{fileType:"Image"}),20);const z=r.current.contentDocument,M=z.createElement("style");M.textContent=`
      *:hover { outline: none !important; }
      .selected-element-highlight { outline: none !important; box-shadow: none !important; }
      i[class*="fa-"], svg.svg-inline--fa {
        transform: translateY(-7px);
      }
    `;try{z.head.appendChild(M),await ko(r.current);const ie=window.html2canvas;if(!ie)throw new Error(b("errors.imageLibrary"));j(b("adLoading.generating",{fileType:"Image"}),50);const te=r.current.contentDocument.body,G=await ie(te,{useCORS:!0,allowTaint:!0,logging:!1,letterRendering:!0,width:te.scrollWidth,height:te.scrollHeight});return j(b("adLoading.generating",{fileType:"Image"}),80),G.toDataURL("image/png")}finally{M.parentNode&&z.head.removeChild(M)}},"Image",Lo("png"));return{handleDownloadHTML:m,handleDownloadPPTX:C,handleDownloadPDF:g,handleDownloadImage:E}},Wr=c=>{if(!c)return null;const p={...c};return p.backgroundColor=Do(c.backgroundColor),p.color=Do(c.color),p.borderColor=Do(c.borderColor),c.fontFamily&&(p.fontFamily=c.fontFamily.split(",")[0].replace(/['"]/g,"").trim()),p},Dg=({handleUpdateText:c,handleStylesUpdate:p,handleMultipleStylesUpdate:u,updateHtmlDOM:r,handleDuplicateElement:v,handleDeleteElement:f,handleUndo:b,handleRedo:A,setSelectedElements:x,setBodyBgColor:m,setIsControlsVisible:C,setPageWidth:g,setPageHeight:E,setScrollToLine:j,setLastActiveSlideSelector:z,handleElementDrop:M,setIsPageSizeDefined:W})=>{T.useEffect(()=>{const I=ie=>{const{type:te,payload:G}=ie.data;switch(te){case"element-select":{const k=Wr(G.info);x(k?[k]:[]),G.slideSelector&&z(G.slideSelector),k!=null&&k.lineNumber?j(k.lineNumber):j(null),k&&C(!0),G.bodyBg&&m(Do(G.bodyBg));break}case"elements-multiselect":{const k=G.infos.map(Wr).filter(Boolean);x(k),k.length>0&&C(!0);break}case"element-toggle-select":{const k=Wr(G.info);if(!k)break;G.slideSelector&&z(G.slideSelector),x(le=>{const O=le.findIndex(se=>se.id===k.id);return O>-1?[...le.slice(0,O),...le.slice(O+1)]:[...le,k]});break}case"element-text-update":c(G.selector,G.newHtml);break;case"element-styles-update":p(G.selector,G.styles);break;case"elements-styles-update":u(G.updates);break;case"page-dimensions-init":typeof G.width=="number"&&g(G.width),typeof G.height=="number"&&E(G.height);break;case"page-resize-end":const{width:oe,height:H}=G;g(oe),E(H),r(k=>{const le=k.querySelector(".slide-container");le&&(le.style.width=`${oe}px`,le.style.height=`${H}px`)});break;case"duplicate-element":v(G.selector,G.rect);break;case"delete-element":f();break;case"element-drop":M(G.draggedSelector,G.targetContainerSelector,G.dropIndex);break;case"undo":b();break;case"redo":A();break;case"force-deselect":x([]);break;case"page-info":W(G.isSizeDefined);break;case"content-size-response":typeof G.width=="number"&&G.width>0&&g(G.width),typeof G.height=="number"&&G.height>0&&E(G.height);break}};return window.addEventListener("message",I),()=>window.removeEventListener("message",I)},[c,p,u,r,v,f,b,A,x,m,C,g,E,j,z,M,W])},kg=`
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
`,Bg=({htmlCode:c,cssCode:p,jsCode:u,blobUrlMap:r,pageWidth:v,pageHeight:f})=>{const b=()=>{var W,I,ie,te,G;const m=new DOMParser().parseFromString(c,"text/html");m.querySelectorAll('img[src^="blob:"]').forEach(oe=>{const H=oe,k=r[H.src];k?H.src=k:console.warn(`Could not find a base64 replacement for blob URL: ${H.src}`)}),m.querySelectorAll('[style*="blob:"]').forEach(oe=>{const H=oe;let k=H.getAttribute("style");k&&((k.match(/blob:[^"';)]+/g)||[]).forEach(O=>{const se=r[O];se&&(k=k.replace(O,se))}),H.setAttribute("style",k))});let C=m.querySelector('meta[name="viewport"]');C||(C=document.createElement("meta"),C.setAttribute("name","viewport"),C.setAttribute("content","width=device-width, initial-scale=1.0"),m.head.prepend(C));let g=m.querySelector("meta[charset]");g||(g=document.createElement("meta"),g.setAttribute("charset","UTF-8"),m.head.prepend(g));const j=`${p}


        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        .anim-fade-in { animation-name: fadeIn; animation-fill-mode: forwards; animation-timing-function: ease-out; }
        .anim-slide-up { animation-name: slideUp; animation-fill-mode: forwards; animation-timing-function: ease-out; }
        .anim-slide-in-left { animation-name: slideInLeft; animation-fill-mode: forwards; animation-timing-function: ease-out; }
    `;if(j.trim()){const oe=document.createElement("style");oe.textContent=j,m.head.appendChild(oe)}if(u.trim()){const oe=document.createElement("script");oe.textContent=u,m.body.appendChild(oe)}m.querySelectorAll(".selected-element-highlight").forEach(oe=>oe.classList.remove("selected-element-highlight")),(W=m.getElementById("editor-script"))==null||W.remove(),(I=m.getElementById("editor-style"))==null||I.remove(),(ie=m.getElementById("global-text-visibility-style"))==null||ie.remove(),(te=m.getElementById("user-styles"))==null||te.remove(),(G=m.getElementById("user-script"))==null||G.remove();const z=m.createElement("style");z.id="preview-controls-style",z.textContent=Hg,m.head.appendChild(z),m.body.insertAdjacentHTML("beforeend",kg);const M=m.createElement("script");return M.id="preview-controls-script",M.textContent=Rg,m.body.appendChild(M),`<!DOCTYPE html>
${m.documentElement.outerHTML}`};return{handleOpenInNewWindow:()=>{const x=b(),C=new DOMParser().parseFromString(x,"text/html"),g=C.createElement("style");g.textContent=`
      /* Enable scrolling for new tab preview */
      html, body {
        overflow: auto !important;
        height: auto !important;
      }
    `,C.head.appendChild(g);const E=`<!DOCTYPE html>
${C.documentElement.outerHTML}`,j=new Blob([E],{type:"text/html;charset=utf-8"}),z=URL.createObjectURL(j),M=v,W=f,I=(window.screen.width-M)/2,ie=(window.screen.height-W)/2,te=`width=${M},height=${W},top=${ie},left=${I},scrollbars=yes,resizable=yes`;window.open(z,"_blank",te)}}},Og=["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"],_g=["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"],Ug=["https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.min.js","https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.min.js"],qg=["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"],Fg=["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js","https://cdn.jsdelivr.net/npm/pdfjs-dist@2.16.105/build/pdf.min.js"],Yg=["https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"],Xg={header:{title:"라이브 HTML 스튜디오",languageChange:"언어 변경",languageToggleTooltip:"영어/한국어 전환",manual:"설명서",layers:"레이어",extractText:"문자추출",newFile:"새 파일",import:"불러오기",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"미리보기 크기 조정",previewScale:"미리보기 확대/축소",editControls:"편집",showAllText:"모든 텍스트 표시",hideAllText:"모든 텍스트 숨기기",splitView:"HTML + 미리보기",editorView:"HTML",previewView:"미리보기",newTabView:"새탭미리보기",download:"다운로드",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX 다운로드 (로딩 중...)",downloadPptxError:"PPTX 다운로드 (오류)",downloadPdfLoading:"PDF 다운로드 (로딩 중...)",downloadPdfError:"PDF 다운로드 (오류)"},controls:{history:{title:"작업 내역",undo:"실행 취소",redo:"다시 실행"},pageSize:{title:"페이지 크기",width:"W",height:"H",apply:"적용"},insert:{title:"삽입",layoutBox:"레이아웃 박스",text:"텍스트",button:"기본 버튼",loginForm:"로그인 폼",table:"표",chart:"차트",image:"이미지",video:"동영상",icon:"아이콘",shape:"도형"},interaction:{title:"인터랙션",hoverEdit:"호버 효과 편집"},alignment:{title:"정렬",left:"왼쪽 맞춤",center:"가운데 맞춤",right:"오른쪽 맞춤"},layout:{title:"레이아웃",zIndex:"Z-Index",position:"위치 기준",positions:{static:"기본",relative:"맞춤",absolute:"자유형",fixed:"고정",sticky:"스티키"}},format:{title:"서식",font:"글꼴",fontSize:"글꼴 크기",selectFontSize:"글꼴 크기 선택",color:"글자 색",bold:"굵게",italic:"기울임꼴",underline:"밑줄",strikethrough:"취소선",link:"링크 삽입/편집",alignLeft:"왼쪽 정렬",alignCenter:"가운데 정렬",alignRight:"오른쪽 정렬",alignTop:"위쪽 정렬",alignMiddle:"중간 정렬",alignBottom:"아래쪽 정렬",lineHeight:"줄 간격"},background:{title:"배경",elementBg:"요소 배경색",pageBg:"페이지 배경색"},multiSelect:{title:"다중 선택",mode:"다중 선택 모드"},spacing:{title:"간격",marginPadding:"여백 편집"},effects:{title:"크기 및 효과"},style:{title:"꾸미기",border:"테두리:",corner:"모서리:",borderColor:"테두리 색",borderStyles:{solid:"실선",dashed:"파선",dotted:"점선",double:"이중선",groove:"홈 파인",ridge:"융기",inset:"안쪽",outset:"바깥쪽",none:"없음"}},buttonStyle:{title:"버튼 스타일",presets:{basic:"기본",outline:"외곽선",text:"텍스트"}},shadow:{title:"그림자",presets:{none:"없음",sm:"작게",md:"중간",lg:"크게"}},animation:{title:"애니메이션",presets:{fadeIn:"나타나기",slideUp:"올라오기",slideInLeft:"왼쪽에서",slideDown:"위쪽에서",slideInRight:"오른쪽에서",remove:"애니메이션 제거"}},speed:{title:"속도",duration:"애니메이션 속도 (초)",slower:"더 느리게",faster:"더 빠르게"},distance:{title:"진입 거리",pixels:"픽셀",more:"더 멀리",less:"더 가깝게"}},editor:{clearCode:"전체 {{tab}} 코드 삭제",clearCodeShort:"전체코드삭제"},layers:{title:"레이어",show:"보이기",hide:"숨기기",empty:"표시할 레이어가 없습니다."},adLoading:{titleDownload:"작업 처리 중",titleImport:"파일 변환 중",preparing:"다운로드 준비 중...",generating:"{{fileType}} 파일 생성 중...",finalizing:"최종 확인 중... 잠시만 기다려 주세요.",almostDone:"거의 완료되었습니다!",downloadComplete:"변환 완료되어 다운로드완료 되었습니다.",footerDownload:"광고가 표시되는 동안 다운로드가 백그라운드에서 준비됩니다.",footerImport:"광고가 표시되는 동안 파일 변환이 백그라운드에서 준비됩니다."},importLoading:{complete:"변환이 완료 되었습니다."},loading:{pdf:"PDF 파일 변환 중...",pptx:"PPTX 파일 변환 중...",imageImport:"이미지 파일 불러오는 중...",pdfAnalysis:"PDF 파일을 분석하는 중...",pdfPage:"페이지 {{current}}/{{total}} 변환 중...",pptxAnalysis:"PPTX 파일 분석 중...",pptxGenerate:"PPTX 파일 생성 중...",pdfGenerate:"PDF 파일 생성 중...",imageGenerate:"이미지 생성 중..."},errors:{unknown:"알 수 없는 오류가 발생했습니다.",pdfLibrary:"PDF 라이브러리를 로드할 수 없습니다. 잠시 후 다시 시도해주세요.",pdfProcess:"PDF 처리 실패: {{message}}",pptxProcess:"PPTX 처리 실패: {{message}}",pptxGenerate:`PPTX 생성에 실패했습니다:
{{message}}`,pdfGenerate:`PDF 생성에 실패했습니다:
{{message}}`,imageLibrary:"Image generation library not loaded.",imageDownload:"이미지 다운로드에 실패했습니다.",imageProcessError:"이미지 파일 처리 중 오류가 발생했습니다.",slideElementNotFound:"PPTX로 변환할 슬라이드 요소를 찾을 수 없습니다. (예: <div class='slide-1'>, <div class='slide-item'>, 또는 <div class='slide-container'>)",ocrPreviewError:"미리보기 내용을 찾을 수 없어 텍스트를 추출할 수 없습니다.",ocrLibraryError:"텍스트 추출 라이브러리(Tesseract, Canvas)를 로드하지 못했습니다.",ocrProcessError:"텍스트 추출 과정에서 오류가 발생했습니다."},ocr:{title:"텍스트 추출 결과",loading:"이미지에서 텍스트를 추출하는 중입니다...",copy:"클립보드로 복사",copied:"복사됨!",noTextFound:"추출할 수 있는 텍스트를 찾지 못했습니다."},pptxConverter:{slideProcess:"슬라이드 {{current}}/{{total}} 변환 중..."},manual:{title:"라이브 HTML 편집기 사용 설명서",intro:"소개",layout:"화면 구성",gettingStarted:"시작하기",coreFeatures:"핵심 편집 기능",controlsGuide:"컨트롤 패널 상세 가이드",advanced:"고급 기능",shortcuts:"단축키"},newFilePopover:{title:"템플릿으로 시작하기",customSize:"사용자 지정 크기",create:"생성"},templates:{blankCanvas:{name:"빈 캔버스",description:"1280x720px",content:'<h1 style="font-family: sans-serif; color: #333;">여기에 콘텐츠를 추가하세요</h1>'},presentation:{name:"프레젠테이션 (16:9)",description:"1280x720px",content:'<div style="width: 90%; text-align: center;"><h1 style="font-family: sans-serif; font-size: 48px; color: #333;">제목 슬라이드</h1><p style="font-family: sans-serif; font-size: 24px; color: #666;">부제목을 입력하세요</p></div>'},a4:{name:"A4 문서 (세로)",description:"794x1123px",content:'<div style="width: 90%; padding: 40px; box-sizing: border-box; text-align: left; font-family: serif;"><h1 style="font-size: 28px;">문서 제목</h1><p style="line-height: 1.6;">문서 내용을 여기에 작성하세요.</p></div>'},mobile:{name:"모바일 화면 (세로)",description:"375x667px",content:'<div style="width: 100%; height: 100%; display: flex; flex-direction: column; font-family: sans-serif; background: #f8f9fa;"><div style="padding: 16px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center; font-weight: 500;">헤더</div><div style="flex-grow: 1; padding: 16px;">콘텐츠 영역</div></div>'},social:{name:"소셜 미디어 (1:1)",description:"1080x1080px",content:'<div style="text-align: center;"><h2 style="font-family: sans-serif; font-size: 80px; color: #333;">주목받는 콘텐츠</h2><p style="font-family: sans-serif; font-size: 32px; color: #666;">#해시태그 #라이브에디터</p></div>'},banner:{name:"웹 배너 (가로)",description:"728x90px",content:'<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: space-around; font-family: sans-serif; background: #e9ecef;"><strong style="font-size: 20px;">놀라운 제품!</strong><button style="padding: 8px 16px; font-size: 14px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">더 알아보기</button></div>'},custom:{name:"사용자 지정",description:"{{width}}x{{height}}px",content:'<h1 style="font-family: sans-serif; color: #333;">사용자 지정 캔버스</h1>'}},colorPicker:{custom:"사용자 지정..."},interactionPopover:{title:"호버 (Hover) 스타일",hoverTextColor:"Hover 글자 색",hoverBgColor:"Hover 배경 색"},linkPopover:{title:"링크 편집",urlLabel:"URL",targetLabel:"열기 방식",currentTab:"현재 탭",newTab:"새 탭",parentFrame:"부모 프레임",topFrame:"최상위 프레임",remove:"링크 제거",apply:"적용"},effectsPopover:{size:"크기",width:"너비",height:"높이",effects:"효과",opacity:"투명도",reset:"효과 초기화"},iconPopover:{search:"아이콘 검색..."},imagePopover:{title:"이미지 URL로 삽입",insert:"삽입",or:"또는",upload:"로컬 파일에서 업로드"},videoPopover:{title:"동영상 URL로 삽입",placeholder:"Youtube, Vimeo, .mp4 URL",insert:"삽입",or:"또는",upload:"로컬 파일에서 업로드"},tablePopover:{title:"표 크기 설정",rows:"행 (Rows)",cols:"열 (Columns)",insert:"삽입"},shapePopover:{title:"도형 삽입",rectangle:"사각형",circle:"원",oval:"타원",triangle:"삼각형",line:"선"},layoutPresetPopover:{title:"레이아웃 프리셋",singleBox:"단일 박스",twoCol:"2단 (50/50)",threeCol:"3단",contentSidebar:"콘텐츠+사이드바",headerFooter:"헤더/푸터",imageText:"이미지+텍스트",custom:"사용자 지정",rows:"행",cols:"열",gap:"간격",create:"생성"},chartPopover:{title:"차트 삽입",bar:"막대",line:"선",pie:"파이",doughnut:"도넛",chartTitle:"차트 제목",chartTitlePlaceholder:"예: 월별 매출",dataLabels:"데이터 라벨 (쉼표로 구분)",dataLabelsPlaceholder:"예: 1월, 2월, 3월",datasets:"데이터 계열",seriesName:"계열 {{index}} 이름",dataValues:"데이터 값",addSeries:"+ 데이터 계열 추가",removeSeries:"계열 삭제",colorTheme:"색상 테마",customColors:"사용자 지정 색상",insert:"삽입",themes:{vivid:"선명하게",pastel:"파스텔",office:"오피스",black:"블랙",primary:"원색",simple:"심플",custom:"사용자 지정"},colorN:"색상 {{index}}"},lineHeightPopover:{title:"줄 간격",default:"기본값으로"}},ja={header:{title:"Live HTML Studio",languageChange:"Language",languageToggleTooltip:"Switch to English/Korean",manual:"Manual",layers:"Layers",extractText:"OCR",newFile:"New File",import:"Import",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Adjust Preview Size",previewScale:"Preview Zoom",editControls:"Edit",showAllText:"Show All Text",hideAllText:"Hide All Text",splitView:"HTML + Preview",editorView:"HTML",previewView:"Preview",newTabView:"Preview in New Tab",download:"Download",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Download PPTX (Loading...)",downloadPptxError:"Download PPTX (Error)",downloadPdfLoading:"Download PDF (Loading...)",downloadPdfError:"Download PDF (Error)"},controls:{history:{title:"History",undo:"Undo",redo:"Redo"},pageSize:{title:"Page Size",width:"W",height:"H",apply:"Apply"},insert:{title:"Insert",layoutBox:"Layout Box",text:"Text",button:"Button",loginForm:"Login Form",table:"Table",chart:"Chart",image:"Image",video:"Video",icon:"Icon",shape:"Shape"},interaction:{title:"Interaction",hoverEdit:"Edit Hover Effects"},alignment:{title:"Alignment",left:"Align Left",center:"Align Center",right:"Align Right"},layout:{title:"Layout",zIndex:"Z-Index",position:"Position",positions:{static:"Static",relative:"Relative",absolute:"Absolute",fixed:"Fixed",sticky:"Sticky"}},format:{title:"Format",font:"Font",fontSize:"Font Size",selectFontSize:"Select Font Size",color:"Text Color",bold:"Bold",italic:"Italic",underline:"Underline",strikethrough:"Strikethrough",link:"Insert/Edit Link",alignLeft:"Align Left",alignCenter:"Align Center",alignRight:"Align Right",alignTop:"Align Top",alignMiddle:"Align Middle",alignBottom:"Align Bottom",lineHeight:"Line Height"},background:{title:"Background",elementBg:"Element Background",pageBg:"Page Background"},multiSelect:{title:"Multi-Select",mode:"Multi-Select Mode"},spacing:{title:"Spacing",marginPadding:"Edit Spacing"},effects:{title:"Size & Effects"},style:{title:"Style",border:"Border:",corner:"Corner:",borderColor:"Border Color",borderStyles:{solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double",groove:"Groove",ridge:"Ridge",inset:"Inset",outset:"Outset",none:"None"}},buttonStyle:{title:"Button Style",presets:{basic:"Basic",outline:"Outline",text:"Text"}},shadow:{title:"Shadow",presets:{none:"None",sm:"Small",md:"Medium",lg:"Large"}},animation:{title:"Animation",presets:{fadeIn:"Fade In",slideUp:"Slide Up",slideInLeft:"Slide In Left",slideDown:"Slide Down",slideInRight:"Slide In Right",remove:"Remove Animation"}},speed:{title:"Speed",duration:"Animation Duration (s)",slower:"Slower",faster:"Faster"},distance:{title:"Entry Distance",pixels:"pixels",more:"More",less:"Less"}},editor:{clearCode:"Clear all {{tab}} code",clearCodeShort:"Clear All"},layers:{title:"Layers",show:"Show",hide:"Hide",empty:"No layers to display."},adLoading:{titleDownload:"Processing Task",titleImport:"Converting File",preparing:"Preparing download...",generating:"Generating {{fileType}} file...",finalizing:"Finalizing... please wait.",almostDone:"Almost done!",downloadComplete:"Conversion and download complete.",footerDownload:"Download is being prepared in the background while the ad is displayed.",footerImport:"File conversion is being prepared in the background while the ad is displayed."},importLoading:{complete:"Conversion is complete."},loading:{pdf:"Converting PDF file...",pptx:"Converting PPTX file...",imageImport:"Importing image file...",pdfAnalysis:"Analyzing PDF file...",pdfPage:"Converting page {{current}}/{{total}}...",pptxAnalysis:"Analyzing PPTX file...",pptxGenerate:"Generating PPTX file...",pdfGenerate:"Generating PDF file...",imageGenerate:"Generating image..."},errors:{unknown:"An unknown error occurred.",pdfLibrary:"Could not load the PDF library. Please try again later.",pdfProcess:"PDF processing failed: {{message}}",pptxProcess:"PPTX processing failed: {{message}}",pptxGenerate:`Failed to generate PPTX:
{{message}}`,pdfGenerate:`Failed to generate PDF:
{{message}}`,imageLibrary:"Image generation library not loaded.",imageDownload:"Failed to download image.",imageProcessError:"An error occurred while processing the image file.",slideElementNotFound:"Could not find slide elements to convert to PPTX. (e.g., <div class='slide-1'>, <div class='slide-item'>, or <div class='slide-container'>)",ocrPreviewError:"Cannot extract text because the preview content could not be found.",ocrLibraryError:"Failed to load text extraction libraries (Tesseract, Canvas).",ocrProcessError:"An error occurred during the text extraction process."},ocr:{title:"Text Extraction Result",loading:"Extracting text from image...",copy:"Copy to Clipboard",copied:"Copied!",noTextFound:"Could not find any text to extract."},pptxConverter:{slideProcess:"Converting slide {{current}}/{{total}}..."},manual:{title:"Live HTML Editor Manual",intro:"Introduction",layout:"Screen Layout",gettingStarted:"Getting Started",coreFeatures:"Core Editing Features",controlsGuide:"Controls Panel Guide",advanced:"Advanced Features",shortcuts:"Keyboard Shortcuts"},newFilePopover:{title:"Start with a Template",customSize:"Custom Size",create:"Create"},templates:{blankCanvas:{name:"Blank Canvas",description:"1280x720px",content:'<h1 style="font-family: sans-serif; color: #333;">Add your content here</h1>'},presentation:{name:"Presentation (16:9)",description:"1280x720px",content:'<div style="width: 90%; text-align: center;"><h1 style="font-family: sans-serif; font-size: 48px; color: #333;">Title Slide</h1><p style="font-family: sans-serif; font-size: 24px; color: #666;">Enter your subtitle</p></div>'},a4:{name:"A4 Document (Portrait)",description:"794x1123px",content:'<div style="width: 90%; padding: 40px; box-sizing: border-box; text-align: left; font-family: serif;"><h1 style="font-size: 28px;">Document Title</h1><p style="line-height: 1.6;">Start writing your document here.</p></div>'},mobile:{name:"Mobile Screen (Portrait)",description:"375x667px",content:'<div style="width: 100%; height: 100%; display: flex; flex-direction: column; font-family: sans-serif; background: #f8f9fa;"><div style="padding: 16px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); text-align: center; font-weight: 500;">Header</div><div style="flex-grow: 1; padding: 16px;">Content Area</div></div>'},social:{name:"Social Media (1:1)",description:"1080x1080px",content:'<div style="text-align: center;"><h2 style="font-family: sans-serif; font-size: 80px; color: #333;">Engaging Content</h2><p style="font-family: sans-serif; font-size: 32px; color: #666;">#hashtag #liveeditor</p></div>'},banner:{name:"Web Banner (Landscape)",description:"728x90px",content:'<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: space-around; font-family: sans-serif; background: #e9ecef;"><strong style="font-size: 20px;">Amazing Product!</strong><button style="padding: 8px 16px; font-size: 14px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Learn More</button></div>'},custom:{name:"Custom Size",description:"{{width}}x{{height}}px",content:'<h1 style="font-family: sans-serif; color: #333;">Custom Canvas</h1>'}},colorPicker:{custom:"Custom..."},interactionPopover:{title:"Hover Styles",hoverTextColor:"Hover Text Color",hoverBgColor:"Hover Background Color"},linkPopover:{title:"Edit Link",urlLabel:"URL",targetLabel:"Target",currentTab:"Current Tab",newTab:"New Tab",parentFrame:"Parent Frame",topFrame:"Top Frame",remove:"Remove Link",apply:"Apply"},effectsPopover:{size:"Size",width:"Width",height:"Height",effects:"Effects",opacity:"Opacity",reset:"Reset Effects"},iconPopover:{search:"Search icons..."},imagePopover:{title:"Insert Image by URL",insert:"Insert",or:"or",upload:"Upload from local file"},videoPopover:{title:"Insert Video by URL",placeholder:"Youtube, Vimeo, .mp4 URL",insert:"Insert",or:"or",upload:"Upload from local file"},tablePopover:{title:"Set Table Size",rows:"Rows",cols:"Columns",insert:"Insert"},shapePopover:{title:"Insert Shape",rectangle:"Rectangle",circle:"Circle",oval:"Oval",triangle:"Triangle",line:"Line"},layoutPresetPopover:{title:"Layout Presets",singleBox:"Single Box",twoCol:"2-Col (50/50)",threeCol:"3-Col",contentSidebar:"Content+Sidebar",headerFooter:"Header/Footer",imageText:"Image+Text",custom:"Custom Grid",rows:"Rows",cols:"Cols",gap:"Gap",create:"Create"},chartPopover:{title:"Insert Chart",bar:"Bar",line:"Line",pie:"Pie",doughnut:"Doughnut",chartTitle:"Chart Title",chartTitlePlaceholder:"e.g., Monthly Sales",dataLabels:"Data Labels (comma-separated)",dataLabelsPlaceholder:"e.g., Jan, Feb, Mar",datasets:"Data Series",seriesName:"Series {{index}} Name",dataValues:"Data Values",addSeries:"+ Add Data Series",removeSeries:"Remove Series",colorTheme:"Color Theme",customColors:"Custom Colors",insert:"Insert",themes:{vivid:"Vivid",pastel:"Pastel",office:"Office",black:"Black",primary:"Primary",simple:"Simple",custom:"Custom"},colorN:"Color {{index}}"},lineHeightPopover:{title:"Line Height",default:"Reset to Default"}},$r={ko:Xg,en:ja,ja:{...ja,header:{title:"ライブHTMLスタジオ",languageChange:"言語",languageToggleTooltip:"言語切替",manual:"マニュアル",layers:"レイヤー",extractText:"文字抽出",newFile:"新規ファイル",import:"インポート",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"プレビューサイズ調整",previewScale:"プレビュー拡大/縮小",editControls:"編集",showAllText:"すべてのテキストを表示",hideAllText:"すべてのテキストを非表示",splitView:"HTML + プレビュー",editorView:"HTML",previewView:"プレビュー",newTabView:"新しいタブでプレビュー",download:"ダウンロード",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX ダウンロード (読み込み中...)",downloadPptxError:"PPTX ダウンロード (エラー)",downloadPdfLoading:"PDF ダウンロード (読み込み中...)",downloadPdfError:"PDF ダウンロード (エラー)"}},zh:{...ja,header:{title:"在线 HTML 编辑器",languageChange:"语言",languageToggleTooltip:"切换语言",manual:"说明书",layers:"图层",extractText:"文字提取",newFile:"新建文件",import:"导入",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"调整预览大小",previewScale:"预览缩放",editControls:"编辑",showAllText:"显示所有文本",hideAllText:"隐藏所有文本",splitView:"HTML + 预览",editorView:"HTML",previewView:"预览",newTabView:"新标签页预览",download:"下载",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"下载 PPTX (加载中...)",downloadPptxError:"下载 PPTX (错误)",downloadPdfLoading:"下载 PDF (加载中...)",downloadPdfError:"下载 PDF (错误)"}},es:{...ja,header:{title:"Estudio HTML en vivo",languageChange:"Idioma",languageToggleTooltip:"Cambiar idioma",manual:"Manual",layers:"Capas",extractText:"Extraer texto",newFile:"Nuevo archivo",import:"Importar",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Ajustar tamaño de vista previa",previewScale:"Zoom de vista previa",editControls:"Editar",showAllText:"Mostrar todo el texto",hideAllText:"Ocultar todo el texto",splitView:"HTML + Vista previa",editorView:"HTML",previewView:"Vista previa",newTabView:"Vista previa en nueva pestaña",download:"Descargar",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Descargar PPTX (Cargando...)",downloadPptxError:"Descargar PPTX (Error)",downloadPdfLoading:"Descargar PDF (Cargando...)",downloadPdfError:"Descargar PDF (Error)"}},fr:{...ja,header:{title:"Studio HTML en direct",languageChange:"Langue",languageToggleTooltip:"Changer de langue",manual:"Manuel",layers:"Calques",extractText:"Extraire le texte",newFile:"Nouveau fichier",import:"Importer",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Ajuster la taille de l'aperçu",previewScale:"Zoom de l'aperçu",editControls:"Modifier",showAllText:"Afficher tout le texte",hideAllText:"Masquer tout le texte",splitView:"HTML + Aperçu",editorView:"HTML",previewView:"Aperçu",newTabView:"Aperçu dans un nouvel onglet",download:"Télécharger",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"Télécharger PPTX (Chargement...)",downloadPptxError:"Télécharger PPTX (Erreur)",downloadPdfLoading:"Télécharger PDF (Chargement...)",downloadPdfError:"Télécharger PDF (Erreur)"}},de:{...ja,header:{title:"Live-HTML-Studio",languageChange:"Sprache",languageToggleTooltip:"Sprache wechseln",manual:"Handbuch",layers:"Ebenen",extractText:"Text extrahieren",newFile:"Neue Datei",import:"Importieren",importHtml:"html",importPdf:"pdf",importPptx:"pptx",importImg:"img",previewSize:"Vorschaugröße anpassen",previewScale:"Vorschau-Zoom",editControls:"Bearbeiten",showAllText:"Alle Texte anzeigen",hideAllText:"Alle Texte ausblenden",splitView:"HTML + Vorschau",editorView:"HTML",previewView:"Vorschau",newTabView:"Vorschau in neuem Tab",download:"Herunterladen",downloadHtml:"html",downloadPdf:"pdf",downloadPptx:"pptx",downloadImage:"img",downloadPptxLoading:"PPTX herunterladen (Lädt...)",downloadPptxError:"PPTX herunterladen (Fehler)",downloadPdfLoading:"PDF herunterladen (Lädt...)",downloadPdfError:"PDF herunterladen (Fehler)"}}},nh=(c,p)=>p.split(".").reduce((u,r)=>u&&u[r],c),Gg=()=>{const c=()=>{const b=new URLSearchParams(window.location.search).get("lang");if(b&&["ko","en","ja","zh","es","fr","de"].includes(b))return b;const A=localStorage.getItem("editor-language");return A&&["ko","en","ja","zh","es","fr","de"].includes(A)?A:"ko"},[p,u]=T.useState(c()),r=T.useCallback(f=>{u(f)},[]);T.useEffect(()=>{localStorage.setItem("editor-language",p)},[p]),T.useEffect(()=>{const f=b=>{if(b.data&&b.data.type==="changeLanguage"){const A=b.data.language;["ko","en","ja","zh","es","fr","de"].includes(A)&&u(A)}};return window.addEventListener("message",f),()=>window.removeEventListener("message",f)},[]);const v=T.useCallback((f,b)=>{const A=$r[p]||$r.en,x=$r.en;let m=nh(A,f);return m||(m=nh(x,f)),m?(b&&Object.keys(b).forEach(C=>{const g=new RegExp(`{{${C}}}`,"g");m=m.replace(g,String(b[C]))}),m):(console.warn(`Translation not found for key: ${f}`),f)},[p]);return{language:p,setLanguage:r,t:v}},Vg=({progress:c})=>{const p=Math.min(100,Math.max(0,c));return o.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2.5",children:o.jsx("div",{className:"bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out",style:{width:`${p}%`}})})},Pg=({isLoading:c,progress:p,message:u,onClose:r,operationType:v,t:f})=>{const[b]=T.useState({w:300,h:250});T.useEffect(()=>{if(!c)return;const ie="https://t1.daumcdn.net/kas/static/ba.min.js";if(!document.querySelector(`script[src="${ie}"]`)){const G=document.createElement("script");G.async=!0,G.src=ie,document.body.appendChild(G)}},[c]);const[A,x]=T.useState(0);T.useEffect(()=>{c&&x(ie=>ie+1)},[c]);const m=T.useMemo(()=>`${A}-${b.w}x${b.h}`,[A,b]),C=T.useRef(null);if(T.useEffect(()=>{var H;const ie=()=>{try{return window.kakaoadfit=window.kakaoadfit||{},window.kakaoadfit.cmd=window.kakaoadfit.cmd||[],window.kakaoadfit.cmd}catch{return[]}},te=()=>{try{if(C.current)for(;C.current.firstChild;)C.current.removeChild(C.current.firstChild)}catch{}};if(!c){te();return}te();try{const k=document.createElement("ins");k.className="kakao_ad_area",k.style.display="block",k.style.width=`${b.w}px`,k.style.height=`${b.h}px`,k.setAttribute("data-ad-unit","DAN-vp72ZOLWoPvVx4NP"),k.setAttribute("data-ad-width",String(b.w)),k.setAttribute("data-ad-height",String(b.h)),(H=C.current)==null||H.appendChild(k)}catch{}const G=ie(),oe=setTimeout(()=>{try{console.info("[AdFit] display request",{adSize:b}),G.push(function(){try{const k=window.kakaoadfit||window.adfit;k&&k.display&&k.display()}catch(k){console.warn("[AdFit] display error",k)}})}catch{}},0);return()=>clearTimeout(oe)},[c,b,A]),!c)return null;const g=32,E=24,j=Math.max(420,b.w+g*2),z=140,M=b.h+8,I=z+M+18+E*2;return o.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 backdrop-blur-sm",children:o.jsxs("div",{className:"bg-white rounded-lg p-6 flex flex-col items-center shadow-2xl text-center justify-between",style:{width:`${j}px`,height:`${I}px`},children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-xl font-semibold text-gray-800 mb-2",children:f(v==="Import"?"adLoading.titleImport":"adLoading.titleDownload")}),o.jsx("p",{className:"text-md font-medium text-gray-600 mb-4 min-h-[24px]",children:u}),o.jsxs("div",{className:"w-full flex items-center gap-2",children:[o.jsx("div",{className:"flex-grow",children:o.jsx(Vg,{progress:p})}),o.jsx("span",{className:"text-sm font-semibold text-gray-700 w-10 text-right",children:`${Math.round(p)}%`})]})]}),o.jsx("div",{className:"w-full rounded-md flex items-center justify-center overflow-hidden",style:{height:b.h+8},children:o.jsx("div",{ref:C,style:{width:b.w,height:b.h}})},m),p<100&&o.jsx("p",{className:"text-xs text-gray-400",children:f(v==="Import"?"adLoading.footerImport":"adLoading.footerDownload")})]})})},Zg=()=>{const[c,p]=T.useState({}),[u,r]=T.useState([]),[v,f]=T.useState("loading"),[b,A]=T.useState("#f9f9f9"),[x,m]=T.useState(1280),[C,g]=T.useState(720),[E,j]=T.useState(!1),[z,M]=T.useState(!1),[W,I]=T.useState(null),[ie,te]=T.useState(null),[G,oe]=T.useState(!0),[H,k]=T.useState(!1),[le,O]=T.useState(""),[se,pe]=T.useState(!1),[we,F]=T.useState({isLoading:!1,progress:0,message:"",operationType:null,fileType:null}),{language:P,setLanguage:je,t:y}=Gg(),ee=T.useRef(null),re=T.useRef(null),{setHistory:Y,present:q,setHtmlCode:h,setCssCode:w,setJsCode:L,handleClearCode:U,canUndo:J,canRedo:$,handleUndo:ne,handleRedo:de}=gg(P),ue=T.useCallback(ye=>{U(ye),(ye==="html"||ye==="css")&&(g(150),m(1280))},[U,g,m]),{html:Me,css:Te,js:ge}=q,{view:ae,setView:ce,isControlsVisible:be,setIsControlsVisible:xe,isPreviewSizerOpen:Se,setIsPreviewSizerOpen:Ae,previewScale:Ue,setPreviewScale:Oe,isGlobalTextHidden:at,setIsGlobalTextHidden:yt,isMultiSelectMode:$e,setIsMultiSelectMode:_e,previewSizerRef:Ve}=xg(),Ye=T.useCallback(()=>{const ye=re.current;if(ye){const Xe=ye.clientWidth-64,ct=ye.clientHeight-64;if(Xe>0&&ct>0){const ml=Xe/x,Pt=ct/C,Sl=Math.min(ml,Pt)*100;Oe(Math.max(20,Math.min(150,Math.floor(Sl))))}}},[x,C,Oe]);T.useEffect(()=>{const ye=setTimeout(Ye,150);return()=>clearTimeout(ye)},[x,C,Ye]),T.useEffect(()=>(window.addEventListener("resize",Ye),()=>window.removeEventListener("resize",Ye)),[Ye]);const{updateHtmlDOM:it,handleDeleteElement:ft,handleDuplicateElement:fl,handleInsertElement:Ht,handleUpdateText:hl,handleStylesUpdate:wt,handleMultipleStylesUpdate:Xt,handleNumericStyleChange:ot,handleGenericStyleChange:Mt,handleTextAlignChange:ke,handleVerticalAlignChange:Ct,handleTextStyleToggle:Rt,handleTextColorChange:vl,handleBgChange:At,handlePageSizeChange:el,handleLinkUpdate:Gt,handleApplyStylePreset:Vt,handleAlignmentChange:El,handleToggleElementVisibility:wl,handleApplyAnimation:wn,handleElementDrop:Sn,handleHoverStyleChange:Je}=bg({setHistory:Y,present:q,selectedElements:u,setSelectedElements:r,setBodyBgColor:A,previewIframeRef:ee,pageWidth:x,pageHeight:C,setPageWidth:m,setPageHeight:g,lastActiveSlideSelector:ie}),{fileInputRef:Lt,handleFileOpen:Ea,handleOpenClick:Yn}=Cg({setHistory:Y,setSelectedElements:r,setAdLoadingState:F,setPreviewScale:Oe,setBlobUrlMap:p,t:y,present:q}),{handleDownloadHTML:Xn,handleDownloadPPTX:Pl,handleDownloadPDF:V,handleDownloadImage:Ce}=Lg({htmlCode:Me,cssCode:Te,jsCode:ge,previewIframeRef:ee,setAdLoadingState:F,blobUrlMap:c,t:y}),{handleOpenInNewWindow:tl}=Bg({htmlCode:Me,cssCode:Te,jsCode:ge,blobUrlMap:c,pageWidth:x,pageHeight:C});Dg({handleUpdateText:hl,handleStylesUpdate:wt,handleMultipleStylesUpdate:Xt,updateHtmlDOM:it,handleDuplicateElement:fl,handleDeleteElement:ft,handleUndo:ne,handleRedo:de,setSelectedElements:r,setBodyBgColor:A,setIsControlsVisible:xe,setPageWidth:m,setPageHeight:g,setScrollToLine:I,setLastActiveSlideSelector:te,handleElementDrop:Sn,setIsPageSizeDefined:oe}),T.useEffect(()=>{var ye,Xe;(Xe=(ye=ee.current)==null?void 0:ye.contentWindow)==null||Xe.postMessage({type:"toggle-global-text",payload:{isHidden:at}},"*")},[at]),T.useEffect(()=>{var ye,Xe;(Xe=(ye=ee.current)==null?void 0:ye.contentWindow)==null||Xe.postMessage({type:"set-multi-select-mode",payload:{enabled:$e}},"*")},[$e]),T.useEffect(()=>{Promise.all([Ta(Og),Ta(_g),Ta(qg),Ta(Fg),Ta(Yg)]).then(()=>Ta(Ug)).then(()=>{const ye=window.pdfjsLib;ye&&(ye.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js"),f("loaded")}).catch(ye=>{console.error("외부 라이브러리 로딩 최종 실패:",ye),f("error")})},[]),T.useEffect(()=>()=>{Object.keys(c).forEach(ye=>URL.revokeObjectURL(ye))},[c]),T.useEffect(()=>{const ye=Xe=>{const ct=Xe.target;if(ct.tagName==="INPUT"||ct.tagName==="TEXTAREA")return;const ml=navigator.platform.toUpperCase().includes("MAC"),Pt=ml?Xe.metaKey:Xe.ctrlKey;if(Pt&&Xe.key.toLowerCase()==="z"){Xe.preventDefault(),Xe.shiftKey?de():ne();return}!ml&&Pt&&Xe.key.toLowerCase()==="y"&&(Xe.preventDefault(),de()),Xe.key==="Escape"&&u.length>0&&(Xe.preventDefault(),r([]))};return document.addEventListener("keydown",ye),()=>{document.removeEventListener("keydown",ye)}},[ne,de,u]);const Cn=ye=>{var Xe,ct;(ct=(Xe=ee.current)==null?void 0:Xe.contentWindow)==null||ct.postMessage({type:"select-element-by-selector",payload:{selector:ye}},"*")},Bt=T.useCallback(()=>{I(null)},[]),nt=ye=>{console.log("Creating new file from template:",ye.name,`(${ye.width}x${ye.height})`),Y({past:[],present:{html:ye.html,css:ye.css||"",js:""},future:[]}),r([]),m(ye.width),g(ye.height)},ht=T.useCallback(()=>{var ye,Xe;(Xe=(ye=ee.current)==null?void 0:ye.contentWindow)==null||Xe.postMessage({type:"get-content-size"},"*")},[ee]),pl=async()=>{var ye,Xe;if(!se){if(k(!0),pe(!0),O(""),!((Xe=(ye=ee.current)==null?void 0:ye.contentDocument)!=null&&Xe.body)){O(y("errors.ocrPreviewError")),pe(!1);return}try{await ko(ee.current);const ct=window.html2canvas,ml=window.Tesseract;if(!ct||!ml)throw new Error(y("errors.ocrLibraryError"));const Pt=ee.current.contentDocument.body,Sl=await ct(Pt,{scale:2,useCORS:!0,allowTaint:!0,logging:!1}),Ql=await ml.createWorker("kor+eng",1,{logger:pt=>{pt.status}}),{data:{text:Kl}}=await Ql.recognize(Sl);await Ql.terminate(),O(Kl||y("ocr.noTextFound"))}catch(ct){console.error("OCR process failed:",ct),O(ct instanceof Error?ct.message:y("errors.ocrProcessError"))}finally{pe(!1)}}},Zl=o.jsx("div",{className:"h-full flex flex-col",children:o.jsx(Mm,{htmlCode:Me,cssCode:Te,jsCode:ge,onHtmlChange:h,onCssChange:w,onJsChange:L,onClearCode:ue,scrollToLine:W,onScrollComplete:Bt,t:y})}),Ho=o.jsx("div",{className:"w-full h-full flex flex-col",children:o.jsx(Bm,{ref:ee,htmlCode:Me,cssCode:Te,jsCode:ge,selectedElementIds:u.map(ye=>ye.id)})});return o.jsxs("div",{className:"bg-gray-100 min-h-screen text-gray-800 flex flex-col h-screen overflow-hidden",children:[o.jsx(Pg,{isLoading:we.isLoading,progress:we.progress,message:we.message,onClose:()=>F(ye=>({...ye,isLoading:!1})),operationType:we.operationType,t:y}),o.jsx(fg,{isOpen:E,onClose:()=>j(!1),t:y}),o.jsx(hg,{isOpen:H,onClose:()=>k(!1),extractedText:le,isLoading:se,t:y}),o.jsx(dg,{view:ae,setView:ce,isPreviewSizerOpen:Se,setIsPreviewSizerOpen:Ae,previewSizerRef:Ve,previewScale:Ue,setPreviewScale:Oe,isControlsVisible:be,setIsControlsVisible:xe,isGlobalTextHidden:at,setIsGlobalTextHidden:yt,fileInputRef:Lt,handleFileOpen:Ea,handleOpenClick:Yn,isDownloading:we.isLoading,libsLoadingState:v,handleDownloadHTML:Xn,handleDownloadPPTX:Pl,handleDownloadPDF:V,handleDownloadImage:Ce,handleOpenInNewTab:tl,setSelectedElements:r,setIsManualOpen:j,isLayersPanelOpen:z,onToggleLayersPanel:()=>M(ye=>!ye),onNewFile:nt,onExtractText:pl,isOcrLoading:se,language:P,setLanguage:je,t:y,onAutoFit:Ye}),be&&o.jsx(sg,{selectedElements:u,setSelectedElements:r,onNumericStyleChange:ot,onGenericStyleChange:Mt,onTextAlignChange:ke,onVerticalAlignChange:Ct,onTextStyleToggle:Rt,onTextColorChange:vl,onBgChange:At,onUndo:ne,onRedo:de,canUndo:J,canRedo:$,onInsertElement:Ht,bodyBgColor:b,pageWidth:x,pageHeight:C,onPageSizeChange:el,isMultiSelectMode:$e,setIsMultiSelectMode:_e,setBlobUrlMap:p,onLinkUpdate:Gt,onApplyStylePreset:Vt,onAlignmentChange:El,onApplyAnimation:wn,onAutoResize:ht,isPageSizeDefined:G,onHoverStyleChange:Je,cssCode:Te,t:y}),o.jsx(ug,{view:ae,editorPane:Zl,previewPane:Ho,previewScale:Ue,pageWidth:x,pageHeight:C,previewContainerRef:re}),o.jsx(mg,{isOpen:z,onClose:()=>M(!1),htmlCode:Me,selectedElementIds:u.map(ye=>ye.id),onSelectElement:Cn,onToggleVisibility:wl,t:y})]})},sh=document.getElementById("root");if(!sh)throw new Error("Could not find root element to mount to");const Qg=zm.createRoot(sh);Qg.render(o.jsx(vm.StrictMode,{children:o.jsx(Zg,{})}));
