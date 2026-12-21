const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MovieDetailPage-DQVGhQp4.js","assets/jsx-runtime-BJlj-rJB.js","assets/arrow-left-Bfx1pwpc.js","assets/award-CAIE7yWD.js","assets/check-CK_SabCW.js","assets/chevron-up-DyxoYs3x.js","assets/ShareBar-DrZo-KgL.js","assets/send-V9PFlt7Y.js","assets/share-2-EbSzenyP.js","assets/eye-DaevcD_J.js","assets/ticket-CcTwih5-.js","assets/message-square-DhpEeirl.js","assets/recommendations-KKct1Aoo.js","assets/users-B03tHirw.js","assets/critics-4cnQKOgv.js","assets/galleries-CgkhC8jY.js","assets/reviews-B8t8xOC9.js","assets/VideoPlayerModal-DzfZjyYN.js","assets/SeriesDetailPage-CD05fpYs.js","assets/EpisodeDetailPage-BtXARTST.js","assets/GameDetailPage-DgHKsZKV.js","assets/shopping-bag-8aXYacwr.js","assets/BookDetailPage-eys9289g.js","assets/SportsDetailPage-DXs0M6j8.js","assets/ReleaseMonthDetailPage-SCWJGw0O.js","assets/SearchModal-D4p80uD9.js","assets/ReleaseCalendarView-ASue0u6u.js","assets/UpcomingMoviesView-CgCTsqSb.js","assets/CriticReviewsHub-W6DDTsmQ.js","assets/RemarksGuidePage-ZunWjCCY.js","assets/CriticProfilePage-hgjG6w1x.js","assets/circle-check-C12hOSBu.js","assets/map-pin-CvVkicNz.js","assets/sliders-horizontal-C6CPMqRp.js","assets/CriticReviewDetailPage-CT8lklh_.js","assets/SeriesHub-C6ydRHut.js","assets/SportsHub-BF__odTU.js","assets/GamesAndBooksHub-H5I47-HJ.js","assets/NewsHub-h5qex2Fo.js","assets/EmergencyHub-CdfZTYr9.js","assets/triangle-alert-Bb00fuTN.js","assets/emergencies-BEeI-YX6.js","assets/EmergencyDetailPage-CVM9MOC_.js","assets/MusicHub-CYUyAArG.js","assets/TrailersHub-C_KN6lrR.js","assets/video-Df3ujtM9.js","assets/EventsHub-DV2iCd-S.js","assets/BlogHub-Dsk_7eF5.js","assets/GalleriesHub-CsY9mEc-.js","assets/BookmarksDrawer-DQU5SGfW.js","assets/CareersPage-DO_tP5VU.js","assets/AuthModal-D5OKIUGQ.js","assets/firebase-C3O8FmAO.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,r,t as i}from"./jsx-runtime-BJlj-rJB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var a=t((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ae());else{var t=n(l);t!==null&&ce(x,t.startTime-e)}}}var ee=!1,S=-1,te=5,ne=-1;function re(){return g?!0:!(e.unstable_now()-ne<te)}function ie(){if(g=!1,ee){var t=e.unstable_now();ne=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():ee=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ce(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ae()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),o=t(((e,t)=>{t.exports=a()})),s=t((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`);function s(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return s(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=a.p;try{if(c.T=null,a.p=2,e)return e()}finally{c.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.2.8`})),c=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=t((e=>{var t=o(),n=r(),i=c();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(a(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return f(i),e;if(o===r)return f(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=o;break}if(c===r){s=!0,r=i,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=i;break}if(c===r){s=!0,r=o,n=i;break}c=c.sibling}if(!s)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),te=Symbol.for(`react.forward_ref`),ne=Symbol.for(`react.suspense`),re=Symbol.for(`react.suspense_list`),ie=Symbol.for(`react.memo`),ae=Symbol.for(`react.lazy`),oe=Symbol.for(`react.activity`),se=Symbol.for(`react.memo_cache_sentinel`),ce=Symbol.iterator;function le(e){return typeof e!=`object`||!e?null:(e=ce&&e[ce]||e[`@@iterator`],typeof e==`function`?e:null)}var ue=Symbol.for(`react.client.reference`);function de(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ue?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ne:return`Suspense`;case re:return`SuspenseList`;case oe:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case te:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ie:return t=e.displayName||null,t===null?de(e.type)||`Memo`:t;case ae:t=e._payload,e=e._init;try{return de(e(t))}catch{}}return null}var fe=Array.isArray,C=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},me=[],he=-1;function ge(e){return{current:e}}function T(e){0>he||(e.current=me[he],me[he]=null,he--)}function E(e,t){he++,me[he]=e.current,e.current=t}var _e=ge(null),ve=ge(null),ye=ge(null),be=ge(null);function xe(e,t){switch(E(ye,t),E(ve,e),E(_e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}T(_e),E(_e,e)}function Se(){T(_e),T(ve),T(ye)}function Ce(e){e.memoizedState!==null&&E(be,e);var t=_e.current,n=Hd(t,e.type);t!==n&&(E(ve,e),E(_e,n))}function D(e){ve.current===e&&(T(_e),T(ve)),be.current===e&&(T(be),Qf._currentValue=pe)}var O,we;function k(e){if(O===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);O=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+O+e+we}var Te=!1;function Ee(e,t){if(!e||Te)return``;Te=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Te=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?k(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return k(e.type);case 16:return k(`Lazy`);case 13:return e.child!==t&&t!==null?k(`Suspense Fallback`):k(`Suspense`);case 19:return k(`SuspenseList`);case 0:case 15:return Ee(e.type,!1);case 11:return Ee(e.type.render,!1);case 1:return Ee(e.type,!0);case 31:return k(`Activity`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,A=t.unstable_cancelCallback,je=t.unstable_shouldYield,Me=t.unstable_requestPaint,j=t.unstable_now,Ne=t.unstable_getCurrentPriorityLevel,Pe=t.unstable_ImmediatePriority,Fe=t.unstable_UserBlockingPriority,Ie=t.unstable_NormalPriority,Le=t.unstable_LowPriority,Re=t.unstable_IdlePriority,ze=t.log,Be=t.unstable_setDisableYieldValue,Ve=null,He=null;function Ue(e){if(typeof ze==`function`&&Be(e),He&&typeof He.setStrictMode==`function`)try{He.setStrictMode(Ve,e)}catch{}}var We=Math.clz32?Math.clz32:qe,Ge=Math.log,Ke=Math.LN2;function qe(e){return e>>>=0,e===0?32:31-(Ge(e)/Ke|0)|0}var Je=256,M=262144,Ye=4194304;function N(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function P(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=N(n))):i=N(o):i=N(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=N(n))):i=N(o)):i=N(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function Xe(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ze(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function F(){var e=Ye;return Ye<<=1,!(Ye&62914560)&&(Ye=4194304),e}function Qe(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function $e(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function et(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-We(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&tt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function tt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-We(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function nt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-We(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function I(e,t){var n=t&-t;return n=n&42?1:rt(n),(n&(e.suspendedLanes|t))===0?n:0}function rt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function it(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function at(){var e=w.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ot(e,t){var n=w.p;try{return w.p=e,t()}finally{w.p=n}}var st=Math.random().toString(36).slice(2),ct=`__reactFiber$`+st,lt=`__reactProps$`+st,ut=`__reactContainer$`+st,dt=`__reactEvents$`+st,ft=`__reactListeners$`+st,pt=`__reactHandles$`+st,mt=`__reactResources$`+st,ht=`__reactMarker$`+st;function gt(e){delete e[ct],delete e[lt],delete e[dt],delete e[ft],delete e[pt]}function _t(e){var t=e[ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ut]||n[ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ct])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function vt(e){if(e=e[ct]||e[ut]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function yt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function bt(e){var t=e[mt];return t||=e[mt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function xt(e){e[ht]=!0}var St=new Set,Ct={};function wt(e,t){Tt(e,t),Tt(e+`Capture`,t)}function Tt(e,t){for(Ct[e]=t,e=0;e<t.length;e++)St.add(t[e])}var Et=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Dt={},Ot={};function kt(e){return ke.call(Ot,e)?!0:ke.call(Dt,e)?!1:Et.test(e)?Ot[e]=!0:(Dt[e]=!0,!1)}function At(e,t,n){if(kt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function jt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Mt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Nt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Pt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ft(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function It(e){if(!e._valueTracker){var t=Pt(e)?`checked`:`value`;e._valueTracker=Ft(e,t,``+e[t])}}function Lt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Pt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}function Rt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var zt=/[\n"\\]/g;function Bt(e){return e.replace(zt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Vt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Nt(t)):e.value!==``+Nt(t)&&(e.value=``+Nt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Ut(e,o,Nt(n)):Ut(e,o,Nt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Nt(s):e.removeAttribute(`name`)}function Ht(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){It(e);return}n=n==null?``:``+Nt(n),t=t==null?n:``+Nt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),It(e)}function Ut(e,t,n){t===`number`&&Rt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Wt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Nt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Gt(e,t,n){if(t!=null&&(t=``+Nt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Nt(n)}function Kt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(fe(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}n??=``,t=n}n=Nt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),It(e)}function qt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Jt=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Yt(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Jt.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Xt(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&Yt(e,i,r)}else for(var o in t)t.hasOwnProperty(o)&&Yt(e,o,t[o])}function Zt(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Qt=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),$t=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function L(e){return $t.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function en(){}var tn=null;function nn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rn=null,an=null;function on(e){var t=vt(e);if(t&&(e=t.stateNode)){var n=e[lt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Vt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Bt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[lt]||null;if(!i)throw Error(a(90));Vt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Lt(r)}break a;case`textarea`:Gt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Wt(e,!!n.multiple,t,!1)}}}var sn=!1;function cn(e,t,n){if(sn)return e(t,n);sn=!0;try{return e(t)}finally{if(sn=!1,(rn!==null||an!==null)&&(bu(),rn&&(t=rn,e=an,an=rn=null,on(t),e)))for(t=0;t<e.length;t++)on(e[t])}}function ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[lt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var R=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),un=!1;if(R)try{var dn={};Object.defineProperty(dn,"passive",{get:function(){un=!0}}),window.addEventListener(`test`,dn,dn),window.removeEventListener(`test`,dn,dn)}catch{un=!1}var fn=null,pn=null,mn=null;function hn(){if(mn)return mn;var e,t=pn,n=t.length,r,i=`value`in fn?fn.value:fn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return mn=i.slice(e,1<r?1-r:void 0)}function gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _n(){return!0}function vn(){return!1}function yn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?_n:vn,this.isPropagationStopped=vn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=_n)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=_n)},persist:function(){},isPersistent:_n}),t}var z={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},B=yn(z),bn=h({},z,{view:0,detail:0}),xn=yn(bn),Sn,Cn,wn,Tn=h({},bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:In,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==wn&&(wn&&e.type===`mousemove`?(Sn=e.screenX-wn.screenX,Cn=e.screenY-wn.screenY):Cn=Sn=0,wn=e),Sn)},movementY:function(e){return`movementY`in e?e.movementY:Cn}}),En=yn(Tn),Dn=yn(h({},Tn,{dataTransfer:0})),On=yn(h({},bn,{relatedTarget:0})),kn=yn(h({},z,{animationName:0,elapsedTime:0,pseudoElement:0})),An=yn(h({},z,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),jn=yn(h({},z,{data:0})),Mn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Nn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Pn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Fn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Pn[e])?!!t[e]:!1}function In(){return Fn}var Ln=yn(h({},bn,{key:function(e){if(e.key){var t=Mn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Nn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:In,charCode:function(e){return e.type===`keypress`?gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Rn=yn(h({},Tn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),zn=yn(h({},bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:In})),Bn=yn(h({},z,{propertyName:0,elapsedTime:0,pseudoElement:0})),Vn=yn(h({},Tn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Hn=yn(h({},z,{newState:0,oldState:0})),Un=[9,13,27,32],Wn=R&&`CompositionEvent`in window,Gn=null;R&&`documentMode`in document&&(Gn=document.documentMode);var Kn=R&&`TextEvent`in window&&!Gn,qn=R&&(!Wn||Gn&&8<Gn&&11>=Gn),Jn=` `,Yn=!1;function Xn(e,t){switch(e){case`keyup`:return Un.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Zn(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Qn=!1;function $n(e,t){switch(e){case`compositionend`:return Zn(t);case`keypress`:return t.which===32?(Yn=!0,Jn):null;case`textInput`:return e=t.data,e===Jn&&Yn?null:e;default:return null}}function er(e,t){if(Qn)return e===`compositionend`||!Wn&&Xn(e,t)?(e=hn(),mn=pn=fn=null,Qn=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return qn&&t.locale!==`ko`?null:t.data;default:return null}}var tr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!tr[e.type]:t===`textarea`}function rr(e,t,n,r){rn?an?an.push(r):an=[r]:rn=r,t=Ed(t,`onChange`),0<t.length&&(n=new B(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ir=null,ar=null;function or(e){yd(e,0)}function sr(e){if(Lt(yt(e)))return e}function cr(e,t){if(e===`change`)return t}var lr=!1;if(R){var ur;if(R){var dr=`oninput`in document;if(!dr){var fr=document.createElement(`div`);fr.setAttribute(`oninput`,`return;`),dr=typeof fr.oninput==`function`}ur=dr}else ur=!1;lr=ur&&(!document.documentMode||9<document.documentMode)}function pr(){ir&&(ir.detachEvent(`onpropertychange`,mr),ar=ir=null)}function mr(e){if(e.propertyName===`value`&&sr(ar)){var t=[];rr(t,ar,e,nn(e)),cn(or,t)}}function hr(e,t,n){e===`focusin`?(pr(),ir=t,ar=n,ir.attachEvent(`onpropertychange`,mr)):e===`focusout`&&pr()}function gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return sr(ar)}function _r(e,t){if(e===`click`)return sr(t)}function vr(e,t){if(e===`input`||e===`change`)return sr(t)}function yr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var br=typeof Object.is==`function`?Object.is:yr;function xr(e,t){if(br(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!br(e[i],t[i]))return!1}return!0}function Sr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cr(e,t){var n=Sr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Sr(n)}}function wr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?wr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Rt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rt(e.document)}return t}function Er(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Dr=R&&`documentMode`in document&&11>=document.documentMode,Or=null,kr=null,Ar=null,jr=!1;function Mr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jr||Or==null||Or!==Rt(r)||(r=Or,`selectionStart`in r&&Er(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ar&&xr(Ar,r)||(Ar=r,r=Ed(kr,`onSelect`),0<r.length&&(t=new B(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Or)))}function Nr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Pr={animationend:Nr(`Animation`,`AnimationEnd`),animationiteration:Nr(`Animation`,`AnimationIteration`),animationstart:Nr(`Animation`,`AnimationStart`),transitionrun:Nr(`Transition`,`TransitionRun`),transitionstart:Nr(`Transition`,`TransitionStart`),transitioncancel:Nr(`Transition`,`TransitionCancel`),transitionend:Nr(`Transition`,`TransitionEnd`)},Fr={},Ir={};R&&(Ir=document.createElement(`div`).style,`AnimationEvent`in window||(delete Pr.animationend.animation,delete Pr.animationiteration.animation,delete Pr.animationstart.animation),`TransitionEvent`in window||delete Pr.transitionend.transition);function Lr(e){if(Fr[e])return Fr[e];if(!Pr[e])return e;var t=Pr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ir)return Fr[e]=t[n];return e}var Rr=Lr(`animationend`),zr=Lr(`animationiteration`),Br=Lr(`animationstart`),Vr=Lr(`transitionrun`),Hr=Lr(`transitionstart`),Ur=Lr(`transitioncancel`),Wr=Lr(`transitionend`),Gr=new Map,Kr=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Kr.push(`scrollEnd`);function qr(e,t){Gr.set(e,t),wt(t,[e])}var Jr=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Yr=[],Xr=0,Zr=0;function Qr(){for(var e=Xr,t=Zr=Xr=0;t<e;){var n=Yr[t];Yr[t++]=null;var r=Yr[t];Yr[t++]=null;var i=Yr[t];Yr[t++]=null;var a=Yr[t];if(Yr[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ni(n,i,a)}}function $r(e,t,n,r){Yr[Xr++]=e,Yr[Xr++]=t,Yr[Xr++]=n,Yr[Xr++]=r,Zr|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ei(e,t,n,r){return $r(e,t,n,r),ri(e)}function ti(e,t){return $r(e,null,null,t),ri(e)}function ni(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-We(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ri(e){if(50<du)throw du=0,fu=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ii={};function ai(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(e,t,n,r){return new ai(e,t,n,r)}function si(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ci(e,t){var n=e.alternate;return n===null?(n=oi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function li(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,n,r,i,o){var s=0;if(r=e,typeof e==`function`)si(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,_e.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case oe:return e=oi(31,n,t,i),e.elementType=oe,e.lanes=o,e;case y:return di(n.children,i,o,t);case b:s=8,i|=24;break;case x:return e=oi(12,n,t,i|2),e.elementType=x,e.lanes=o,e;case ne:return e=oi(13,n,t,i),e.elementType=ne,e.lanes=o,e;case re:return e=oi(19,n,t,i),e.elementType=re,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case te:s=11;break a;case ie:s=14;break a;case ae:s=16,r=null;break a}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=oi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function di(e,t,n,r){return e=oi(7,e,r,t),e.lanes=n,e}function fi(e,t,n){return e=oi(6,e,null,t),e.lanes=n,e}function pi(e){var t=oi(18,null,null,0);return t.stateNode=e,t}function mi(e,t,n){return t=oi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hi=new WeakMap;function gi(e,t){if(typeof e==`object`&&e){var n=hi.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},hi.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var _i=[],vi=0,yi=null,bi=0,xi=[],Si=0,Ci=null,wi=1,Ti=``;function Ei(e,t){_i[vi++]=bi,_i[vi++]=yi,yi=e,bi=t}function Di(e,t,n){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,Ci=e;var r=wi;e=Ti;var i=32-We(r)-1;r&=~(1<<i),n+=1;var a=32-We(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,wi=1<<32-We(t)+i|n<<i|r,Ti=a+e}else wi=1<<a|n<<i|r,Ti=e}function Oi(e){e.return!==null&&(Ei(e,1),Di(e,1,0))}function ki(e){for(;e===yi;)yi=_i[--vi],_i[vi]=null,bi=_i[--vi],_i[vi]=null;for(;e===Ci;)Ci=xi[--Si],xi[Si]=null,Ti=xi[--Si],xi[Si]=null,wi=xi[--Si],xi[Si]=null}function Ai(e,t){xi[Si++]=wi,xi[Si++]=Ti,xi[Si++]=Ci,wi=t.id,Ti=t.overflow,Ci=e}var ji=null,V=null,H=!1,Mi=null,Ni=!1,Pi=Error(a(519));function Fi(e){throw Vi(gi(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Pi}function Ii(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ct]=e,t[lt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Ht(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Kt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=en),t=!0):t=!1,t||Fi(e,!0)}function Li(e){for(ji=e.return;ji;)switch(ji.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:ji=ji.return}}function Ri(e){if(e!==ji)return!1;if(!H)return Li(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||Ud(e.type,e.memoizedProps)),n=!n),n&&V&&Fi(e),Li(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));V=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(317));V=uf(e)}else t===27?(t=V,Zd(e.type)?(e=lf,lf=null,V=e):V=t):V=ji?cf(e.stateNode.nextSibling):null;return!0}function zi(){V=ji=null,H=!1}function Bi(){var e=Mi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Mi=null),e}function Vi(e){Mi===null?Mi=[e]:Mi.push(e)}var Hi=ge(null),Ui=null,Wi=null;function Gi(e,t,n){E(Hi,t._currentValue),t._currentValue=n}function Ki(e){e._currentValue=Hi.current,T(Hi)}function qi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ji(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),qi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(a(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),qi(s,n,e),s=null}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function Yi(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if(s=s.memoizedProps,s!==null){var c=i.type;br(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===be.current){if(s=i.alternate,s===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}i=i.return}e!==null&&Ji(t,e,n,r),t.flags|=262144}function Xi(e){for(e=e.firstContext;e!==null;){if(!br(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Zi(e){Ui=e,Wi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qi(e){return ea(Ui,e)}function $i(e,t){return Ui===null&&Zi(e),ea(e,t)}function ea(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Wi===null){if(e===null)throw Error(a(308));Wi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Wi=Wi.next=t;return n}var ta=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},na=t.unstable_scheduleCallback,ra=t.unstable_NormalPriority,ia={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function aa(){return{controller:new ta,data:new Map,refCount:0}}function oa(e){e.refCount--,e.refCount===0&&na(ra,function(){e.controller.abort()})}var sa=null,ca=0,la=0,ua=null;function da(e,t){if(sa===null){var n=sa=[];ca=0,la=dd(),ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ca++,t.then(fa,fa),t}function fa(){if(--ca===0&&sa!==null){ua!==null&&(ua.status=`fulfilled`);var e=sa;sa=null,la=0,ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ma=C.S;C.S=function(e,t){eu=j(),typeof t==`object`&&t&&typeof t.then==`function`&&da(e,t),ma!==null&&ma(e,t)};var ha=ge(null);function ga(){var e=ha.current;return e===null?q.pooledCache:e}function _a(e,t){t===null?E(ha,ha.current):E(ha,t.pool)}function va(){var e=ga();return e===null?null:{parent:ia._currentValue,pool:e}}var ya=Error(a(460)),ba=Error(a(474)),xa=Error(a(542)),Sa={then:function(){}};function Ca(e){return e=e.status,e===`fulfilled`||e===`rejected`}function wa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(en,en),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e;default:if(typeof t.status==`string`)t.then(en,en);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Oa(e),e}throw Ea=t,ya}}function Ta(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ea=e,ya):e}}var Ea=null;function Da(){if(Ea===null)throw Error(a(459));var e=Ea;return Ea=null,e}function Oa(e){if(e===ya||e===xa)throw Error(a(483))}var ka=null,Aa=0;function ja(e){var t=Aa;return Aa+=1,ka===null&&(ka=[]),wa(ka,e,t)}function Ma(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Na(e,t){throw t.$$typeof===g?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Pa(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=ci(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=fi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ae&&Ta(a)===t.type)?(t=i(t,n.props),Ma(t,n),t.return=e,t):(t=ui(n.type,n.key,n.props,null,e.mode,r),Ma(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=mi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=di(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=ui(t.type,t.key,t.props,null,e.mode,n),Ma(n,t),n.return=e,n;case v:return t=mi(t,e.mode,n),t.return=e,t;case ae:return t=Ta(t),f(e,t,n)}if(fe(t)||le(t))return t=di(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ja(t),n);if(t.$$typeof===S)return f(e,$i(e,t),n);Na(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case ae:return n=Ta(n),p(e,t,n,r)}if(fe(n)||le(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ja(n),r);if(n.$$typeof===S)return p(e,t,$i(e,n),r);Na(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ae:return r=Ta(r),m(e,t,n,r,i)}if(fe(r)||le(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ja(r),i);if(r.$$typeof===S)return m(e,t,n,$i(t,r),i);Na(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&Ei(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&Ei(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&Ei(i,h),l}function g(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),H&&Ei(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&Ei(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),H&&Ei(i,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=i(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ae&&Ta(l)===r.type){n(e,r.sibling),c=i(r,o.props),Ma(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===y?(c=di(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=ui(o.type,o.key,o.props,null,e.mode,c),Ma(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=i(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=mi(o,e.mode,c),c.return=e,e=c}return s(e);case ae:return o=Ta(o),b(e,r,o,c)}if(fe(o))return h(e,r,o,c);if(le(o)){if(l=le(o),typeof l!=`function`)throw Error(a(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,ja(o),c);if(o.$$typeof===S)return b(e,r,$i(e,o),c);Na(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,o),c.return=e,e=c):(n(e,r),c=fi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Aa=0;var i=b(e,t,n,r);return ka=null,i}catch(t){if(t===ya||t===xa)throw t;var a=oi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Fa=Pa(!0),Ia=Pa(!1),La=!1;function Ra(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function za(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Va(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ri(e),ni(e,null,n),t}return $r(e,r,t,n),ri(e)}function Ha(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,nt(e,n)}}function Ua(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Wa=!1;function Ga(){if(Wa){var e=ua;if(e!==null)throw e}}function Ka(e,t,n,r){Wa=!1;var i=e.updateQueue;La=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===la&&(Wa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:La=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function qa(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function Ja(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)qa(n[e],t)}var Ya=ge(null),Xa=ge(0);function Za(e,t){e=Ul,E(Xa,e),E(Ya,t),Ul=e|t.baseLanes}function Qa(){E(Xa,Ul),E(Ya,Ya.current)}function $a(){Ul=Xa.current,T(Ya),T(Xa)}var eo=ge(null),to=null;function no(e){var t=e.alternate;E(so,so.current&1),E(eo,e),to===null&&(t===null||Ya.current!==null||t.memoizedState!==null)&&(to=e)}function ro(e){E(so,so.current),E(eo,e),to===null&&(to=e)}function io(e){e.tag===22?(E(so,so.current),E(eo,e),to===null&&(to=e)):ao(e)}function ao(){E(so,so.current),E(eo,eo.current)}function oo(e){T(eo),to===e&&(to=null),T(so)}var so=ge(0);function co(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var lo=0,U=null,W=null,uo=null,fo=!1,po=!1,mo=!1,ho=0,go=0,_o=null,vo=0;function yo(){throw Error(a(321))}function bo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!br(e[n],t[n]))return!1;return!0}function xo(e,t,n,r,i,a){return lo=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Rs:zs,mo=!1,a=n(r,i),mo=!1,po&&(a=Co(t,n,r,i)),So(e),a}function So(e){C.H=Ls;var t=W!==null&&W.next!==null;if(lo=0,uo=W=U=null,fo=!1,go=0,_o=null,t)throw Error(a(300));e===null||nc||(e=e.dependencies,e!==null&&Xi(e)&&(nc=!0))}function Co(e,t,n,r){U=e;var i=0;do{if(po&&(_o=null),go=0,po=!1,25<=i)throw Error(a(301));if(i+=1,uo=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}C.H=Bs,o=t(n,r)}while(po);return o}function wo(){var e=C.H,t=e.useState()[0];return t=typeof t.then==`function`?jo(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function To(){var e=ho!==0;return ho=0,e}function Eo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Do(e){if(fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fo=!1}lo=0,uo=W=U=null,po=!1,go=ho=0,_o=null}function Oo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return uo===null?U.memoizedState=uo=e:uo=uo.next=e,uo}function ko(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=uo===null?U.memoizedState:uo.next;if(t!==null)uo=t,W=e;else{if(e===null)throw U.alternate===null?Error(a(467)):Error(a(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},uo===null?U.memoizedState=uo=e:uo=uo.next=e}return uo}function Ao(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var t=go;return go+=1,_o===null&&(_o=[]),e=wa(_o,e,t),t=U,(uo===null?t.memoizedState:uo.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Rs:zs),e}function Mo(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return jo(e);if(e.$$typeof===S)return Qi(e)}throw Error(a(438,String(e)))}function No(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Ao(),U.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=se;return t.index++,n}function Po(e,t){return typeof t==`function`?t(e):t}function Fo(e){return Io(ko(),W,e)}function Io(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(lo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===la&&(d=!0);else if((lo&p)===p){u=u.next,p===la&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,Gl|=p;f=u.action,mo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!br(o,e.memoizedState)&&(nc=!0,d&&(n=ua,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Lo(e){var t=ko(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);br(o,t.memoizedState)||(nc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ro(e,t,n){var r=U,i=ko(),o=H;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!br((W||i).memoizedState,n);if(s&&(i.memoizedState=n,nc=!0),i=i.queue,ls(Vo.bind(null,r,i,e),[e]),i.getSnapshot!==t||s||uo!==null&&uo.memoizedState.tag&1){if(r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,i,n,t),null),q===null)throw Error(a(349));o||lo&127||zo(r,t,n)}return n}function zo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t=Ao(),U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bo(e,t,n,r){t.value=n,t.getSnapshot=r,Ho(t)&&Uo(e)}function Vo(e,t,n){return n(function(){Ho(t)&&Uo(e)})}function Ho(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!br(e,n)}catch{return!0}}function Uo(e){var t=ti(e,2);t!==null&&hu(t,e,2)}function Wo(e){var t=Oo();if(typeof e==`function`){var n=e;if(e=n(),mo){Ue(!0);try{n()}finally{Ue(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t}function Go(e,t,n,r){return e.baseState=n,Io(e,W,typeof r==`function`?r:Po)}function Ko(e,t,n,r,i){if(Ps(e))throw Error(a(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};C.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,qo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function qo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=C.T,o={};C.T=o;try{var s=n(i,r),c=C.S;c!==null&&c(o,s),Jo(e,t,s)}catch(n){Xo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),C.T=a}}else try{a=n(i,r),Jo(e,t,a)}catch(n){Xo(e,t,n)}}function Jo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Yo(e,t,n)},function(n){return Xo(e,t,n)}):Yo(e,t,n)}function Yo(e,t,n){t.status=`fulfilled`,t.value=n,Zo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,qo(e,n)))}function Xo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Zo(t),t=t.next;while(t!==r)}e.action=null}function Zo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qo(e,t){return t}function $o(e,t){if(H){var n=q.formState;if(n!==null){a:{var r=U;if(H){if(V){b:{for(var i=V,a=Ni;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){V=cf(i.nextSibling),r=i.data===`F!`;break a}}Fi(r)}r=!1}r&&(t=n[0])}}return n=Oo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qo,lastRenderedState:t},n.queue=r,n=js.bind(null,U,r),r.dispatch=n,r=Wo(!1),a=Ns.bind(null,U,!1,r.queue),r=Oo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ko.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function es(e){return ts(ko(),W,e)}function ts(e,t,n){if(t=Io(e,t,Qo)[0],e=Fo(Po)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=jo(t)}catch(e){throw e===ya?xa:e}else r=t;t=ko();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,is(9,{destroy:void 0},ns.bind(null,i,n),null)),[r,a,e]}function ns(e,t){e.action=t}function rs(e){var t=ko(),n=W;if(n!==null)return ts(t,n,e);ko(),t=t.memoizedState,n=ko();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function is(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=U.updateQueue,t===null&&(t=Ao(),U.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function as(){return ko().memoizedState}function os(e,t,n,r){var i=Oo();U.flags|=e,i.memoizedState=is(1|t,{destroy:void 0},n,r===void 0?null:r)}function ss(e,t,n,r){var i=ko();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&bo(r,W.memoizedState.deps)?i.memoizedState=is(t,a,n,r):(U.flags|=e,i.memoizedState=is(1|t,a,n,r))}function cs(e,t){os(8390656,8,e,t)}function ls(e,t){ss(2048,8,e,t)}function us(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=Ao(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ds(e){var t=ko().memoizedState;return us({ref:t,nextImpl:e}),function(){if(K&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function fs(e,t){return ss(4,2,e,t)}function ps(e,t){return ss(4,4,e,t)}function ms(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hs(e,t,n){n=n==null?null:n.concat([e]),ss(4,4,ms.bind(null,t,e),n)}function gs(){}function _s(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&bo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function vs(e,t){var n=ko();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&bo(t,r[1]))return r[0];if(r=e(),mo){Ue(!0);try{e()}finally{Ue(!1)}}return n.memoizedState=[r,t],r}function ys(e,t,n){return n===void 0||lo&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),U.lanes|=e,Gl|=e,n)}function bs(e,t,n,r){return br(n,t)?n:Ya.current===null?!(lo&42)||lo&1073741824&&!(Y&261930)?(nc=!0,e.memoizedState=n):(e=mu(),U.lanes|=e,Gl|=e,t):(e=ys(e,n,r),br(e,t)||(nc=!0),e)}function xs(e,t,n,r,i){var a=w.p;w.p=a!==0&&8>a?a:8;var o=C.T,s={};C.T=s,Ns(e,!1,t,n);try{var c=i(),l=C.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ms(e,t,pa(c,r),pu(e)):Ms(e,t,r,pu(e))}catch(n){Ms(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{w.p=a,o!==null&&s.types!==null&&(o.types=s.types),C.T=o}}function Ss(){}function Cs(e,t,n,r){if(e.tag!==5)throw Error(a(476));var i=ws(e).queue;xs(e,i,t,pe,n===null?Ss:function(){return Ts(e),n(r)})}function ws(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:pe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ts(e){var t=ws(e);t.next===null&&(t=e.alternate.memoizedState),Ms(e,t.next.queue,{},pu())}function Es(){return Qi(Qf)}function Ds(){return ko().memoizedState}function Os(){return ko().memoizedState}function ks(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ba(n);var r=Va(t,e,n);r!==null&&(hu(r,t,n),Ha(r,t,n)),t={cache:aa()},e.payload=t;return}t=t.return}}function As(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ps(e)?Fs(t,n):(n=ei(e,t,n,r),n!==null&&(hu(n,e,r),Is(n,t,r)))}function js(e,t,n){Ms(e,t,n,pu())}function Ms(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ps(e))Fs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,br(s,o))return $r(e,t,i,0),q===null&&Qr(),!1}catch{}if(n=ei(e,t,i,r),n!==null)return hu(n,e,r),Is(n,t,r),!0}return!1}function Ns(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ps(e)){if(t)throw Error(a(479))}else t=ei(e,n,r,2),t!==null&&hu(t,e,2)}function Ps(e){var t=e.alternate;return e===U||t!==null&&t===U}function Fs(e,t){po=fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Is(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,nt(e,n)}}var Ls={readContext:Qi,use:Mo,useCallback:yo,useContext:yo,useEffect:yo,useImperativeHandle:yo,useLayoutEffect:yo,useInsertionEffect:yo,useMemo:yo,useReducer:yo,useRef:yo,useState:yo,useDebugValue:yo,useDeferredValue:yo,useTransition:yo,useSyncExternalStore:yo,useId:yo,useHostTransitionStatus:yo,useFormState:yo,useActionState:yo,useOptimistic:yo,useMemoCache:yo,useCacheRefresh:yo};Ls.useEffectEvent=yo;var Rs={readContext:Qi,use:Mo,useCallback:function(e,t){return Oo().memoizedState=[e,t===void 0?null:t],e},useContext:Qi,useEffect:cs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),os(4194308,4,ms.bind(null,t,e),n)},useLayoutEffect:function(e,t){return os(4194308,4,e,t)},useInsertionEffect:function(e,t){os(4,2,e,t)},useMemo:function(e,t){var n=Oo();t=t===void 0?null:t;var r=e();if(mo){Ue(!0);try{e()}finally{Ue(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Oo();if(n!==void 0){var i=n(t);if(mo){Ue(!0);try{n(t)}finally{Ue(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=As.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=Oo();return e={current:e},t.memoizedState=e},useState:function(e){e=Wo(e);var t=e.queue,n=js.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gs,useDeferredValue:function(e,t){return ys(Oo(),e,t)},useTransition:function(){var e=Wo(!1);return e=xs.bind(null,U,e.queue,!0,!1),Oo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,i=Oo();if(H){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),q===null)throw Error(a(349));Y&127||zo(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,cs(Vo.bind(null,r,o,e),[e]),r.flags|=2048,is(9,{destroy:void 0},Bo.bind(null,r,o,n,t),null),n},useId:function(){var e=Oo(),t=q.identifierPrefix;if(H){var n=Ti,r=wi;n=(r&~(1<<32-We(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=ho++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Es,useFormState:$o,useActionState:$o,useOptimistic:function(e){var t=Oo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ns.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:No,useCacheRefresh:function(){return Oo().memoizedState=ks.bind(null,U)},useEffectEvent:function(e){var t=Oo(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},zs={readContext:Qi,use:Mo,useCallback:_s,useContext:Qi,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Fo,useRef:as,useState:function(){return Fo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){return bs(ko(),W.memoizedState,e,t)},useTransition:function(){var e=Fo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:es,useActionState:es,useOptimistic:function(e,t){return Go(ko(),W,e,t)},useMemoCache:No,useCacheRefresh:Os};zs.useEffectEvent=ds;var Bs={readContext:Qi,use:Mo,useCallback:_s,useContext:Qi,useEffect:ls,useImperativeHandle:hs,useInsertionEffect:fs,useLayoutEffect:ps,useMemo:vs,useReducer:Lo,useRef:as,useState:function(){return Lo(Po)},useDebugValue:gs,useDeferredValue:function(e,t){var n=ko();return W===null?ys(n,e,t):bs(n,W.memoizedState,e,t)},useTransition:function(){var e=Lo(Po)[0],t=ko().memoizedState;return[typeof e==`boolean`?e:jo(e),t]},useSyncExternalStore:Ro,useId:Ds,useHostTransitionStatus:Es,useFormState:rs,useActionState:rs,useOptimistic:function(e,t){var n=ko();return W===null?(n.baseState=e,[e,n.queue.dispatch]):Go(n,W,e,t)},useMemoCache:No,useCacheRefresh:Os};Bs.useEffectEvent=ds;function Vs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hs={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ba(r);i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(hu(t,e,r),Ha(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ba(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Va(e,i,r),t!==null&&(hu(t,e,r),Ha(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ba(n);r.tag=2,t!=null&&(r.callback=t),t=Va(e,r,n),t!==null&&(hu(t,e,n),Ha(t,e,n))}};function Us(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xr(n,r)||!xr(i,a):!0}function Ws(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hs.enqueueReplaceState(t,t.state,null)}function Gs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ks(e){Jr(e)}function qs(e){console.error(e)}function Js(e){Jr(e)}function Ys(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Xs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){return n=Ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Ys(e,t)},n}function Qs(e){return e=Ba(e),e.tag=3,e}function $s(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Xs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Xs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ec(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Yi(t,n,i,!0),n=eo.current,n!==null){switch(n.tag){case 31:case 13:return to===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,i)),!1;case 22:return n.flags|=65536,r===Sa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,i)),!1}throw Error(a(435,n.tag))}return Gu(e,r,i),Du(),!1}if(H)return t=eo.current,t===null?(r!==Pi&&(t=Error(a(423),{cause:r}),Vi(gi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=gi(r,n),i=Zs(e.stateNode,r,i),Ua(e,i),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==Pi&&(e=Error(a(422),{cause:r}),Vi(gi(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=gi(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Zs(n.stateNode,r,e),Ua(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Qs(i),$s(i,e,n,r),Ua(n,i),!1}n=n.return}while(n!==null);return!1}var tc=Error(a(461)),nc=!1;function rc(e,t,n,r){t.child=e===null?Ia(t,null,n,r):Fa(t,e.child,n,r)}function ic(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Zi(t),r=xo(e,t,n,o,a,i),s=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(H&&s&&Oi(t),t.flags|=1,rc(e,t,r,i),t.child)}function ac(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!si(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,oc(e,t,a,r,i)):(e=ui(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!kc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xr:n,n(o,r)&&e.ref===t.ref)return Oc(e,t,i)}return t.flags|=1,e=ci(a,r),e.ref=t.ref,e.return=t,t.child=e}function oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xr(a,r)&&e.ref===t.ref){if(nc=!1,t.pendingProps=r=a,kc(e,i))e.flags&131072&&(nc=!0);else return t.lanes=e.lanes,Oc(e,t,i)}}return mc(e,t,n,r,i)}function sc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return lc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_a(t,a===null?null:a.cachePool),a===null?Qa():Za(t,a),io(t);else return r=t.lanes=536870912,lc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_a(t,null),Qa(),ao(t)):(_a(t,a.cachePool),Za(t,a),ao(t),t.memoizedState=null);return rc(e,t,i,n),t.child}function cc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function lc(e,t,n,r,i){var a=ga();return a=a===null?null:{parent:ia._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_a(t,null),Qa(),io(t),e!==null&&Yi(e,t,r,!0),t.childLanes=i,null}function uc(e,t){return t=Cc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function dc(e,t,n){return Fa(t,e.child,null,n),e=uc(t,t.pendingProps),e.flags|=2,oo(t),t.memoizedState=null,e}function fc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=uc(t,r),t.lanes=536870912,cc(null,e);if(ro(t),(e=V)?(e=rf(e,Ni),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,V=null)):e=null,e===null)throw Fi(t);return t.lanes=536870912,null}return uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ro(t),i){if(t.flags&256)t.flags&=-257,t=dc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(nc||Yi(e,t,n,!1),i=(n&e.childLanes)!==0,nc||i){if(r=q,r!==null&&(s=I(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ti(e,s),hu(r,e,s),tc;Du(),t=dc(e,t,n)}else e=o.treeContext,V=cf(s.nextSibling),ji=t,H=!0,Mi=null,Ni=!1,e!==null&&Ai(t,e),t=uc(t,r),t.flags|=4096;return t}return e=ci(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function pc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function mc(e,t,n,r,i){return Zi(t),n=xo(e,t,n,r,void 0,i),r=To(),e!==null&&!nc?(Eo(e,t,i),Oc(e,t,i)):(H&&r&&Oi(t),t.flags|=1,rc(e,t,n,i),t.child)}function hc(e,t,n,r,i,a){return Zi(t),t.updateQueue=null,n=Co(t,r,n,i),So(e),r=To(),e!==null&&!nc?(Eo(e,t,a),Oc(e,t,a)):(H&&r&&Oi(t),t.flags|=1,rc(e,t,n,a),t.child)}function gc(e,t,n,r,i){if(Zi(t),t.stateNode===null){var a=ii,o=n.contextType;typeof o==`object`&&o&&(a=Qi(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Hs,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ra(t),o=n.contextType,a.context=typeof o==`object`&&o?Qi(o):ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Vs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Hs.enqueueReplaceState(a,a.state,null),Ka(t,r,a,i),Ga(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Gs(n,s);a.props=c;var l=a.context,u=n.contextType;o=ii,typeof u==`object`&&u&&(o=Qi(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ws(t,a,r,o),La=!1;var f=t.memoizedState;a.state=f,Ka(t,r,a,i),Ga(),l=t.memoizedState,s||f!==l||La?(typeof d==`function`&&(Vs(t,n,d,r),l=t.memoizedState),(c=La||Us(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,za(e,t),o=t.memoizedProps,u=Gs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ii,typeof l==`object`&&l&&(c=Qi(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ws(t,a,r,c),La=!1,f=t.memoizedState,a.state=f,Ka(t,r,a,i),Ga();var p=t.memoizedState;o!==d||f!==p||La||e!==null&&e.dependencies!==null&&Xi(e.dependencies)?(typeof s==`function`&&(Vs(t,n,s,r),p=t.memoizedState),(u=La||Us(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Xi(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,pc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Fa(t,e.child,null,i),t.child=Fa(t,null,n,i)):rc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Oc(e,t,i),e}function _c(e,t,n,r){return zi(),t.flags|=256,rc(e,t,n,r),t.child}var vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(e){return{baseLanes:e,cachePool:va()}}function bc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function xc(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(so.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(i?no(t):ao(t),(e=V)?(e=rf(e,Ni),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ci===null?null:{id:wi,overflow:Ti},retryLane:536870912,hydrationErrors:null},n=pi(e),n.return=t,t.child=n,ji=t,V=null)):e=null,e===null)throw Fi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,i?(ao(t),i=t.mode,c=Cc({mode:`hidden`,children:c},i),r=di(r,i,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(null,r)):(no(t),Sc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(no(t),t.flags&=-257,t=wc(e,t,n)):t.memoizedState===null?(ao(t),c=r.fallback,i=t.mode,r=Cc({mode:`visible`,children:r.children},i),c=di(c,i,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Fa(t,e.child,null,n),r=t.child,r.memoizedState=yc(n),r.childLanes=bc(e,s,n),t.memoizedState=vc,t=cc(null,r)):(ao(t),t.child=e.child,t.flags|=128,t=null);else if(no(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(a(419)),r.stack=``,r.digest=s,Vi({value:r,source:null,stack:null}),t=wc(e,t,n)}else if(nc||Yi(e,t,n,!1),s=(n&e.childLanes)!==0,nc||s){if(s=q,s!==null&&(r=I(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ti(e,r),hu(s,e,r),tc;af(c)||Du(),t=wc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,V=cf(c.nextSibling),ji=t,H=!0,Mi=null,Ni=!1,e!==null&&Ai(t,e),t=Sc(t,r.children),t.flags|=4096);return t}return i?(ao(t),c=r.fallback,i=t.mode,l=e.child,u=l.sibling,r=ci(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=di(c,i,n,null),c.flags|=2):c=ci(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,cc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=yc(n):(i=c.cachePool,i===null?i=va():(l=ia._currentValue,i=i.parent===l?i:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:i}),r.memoizedState=c,r.childLanes=bc(e,s,n),t.memoizedState=vc,cc(e.child,r)):(no(t),n=e.child,e=n.sibling,n=ci(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Sc(e,t){return t=Cc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Cc(e,t){return e=oi(22,e,null,t),e.lanes=0,e}function wc(e,t,n){return Fa(t,e.child,null,n),e=Sc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),qi(e.return,t,n)}function Ec(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Dc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=so.current,s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,E(so,o),rc(e,t,r,n),r=H?bi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tc(e,n,t);else if(e.tag===19)Tc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&co(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ec(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&co(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ec(t,!0,n,null,a,r);break;case`together`:Ec(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Oc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Yi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=ci(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ci(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function kc(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Xi(e)))}function Ac(e,t,n){switch(t.tag){case 3:xe(t,t.stateNode.containerInfo),Gi(t,ia,e.memoizedState.cache),zi();break;case 27:case 5:Ce(t);break;case 4:xe(t,t.stateNode.containerInfo);break;case 10:Gi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ro(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(no(t),e=Oc(e,t,n),e===null?null:e.sibling):xc(e,t,n):(no(t),t.flags|=128,null);no(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(Yi(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Dc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),E(so,so.current),r)break;return null;case 22:return t.lanes=0,sc(e,t,n,t.pendingProps);case 24:Gi(t,ia,e.memoizedState.cache)}return Oc(e,t,n)}function jc(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)nc=!0;else{if(!kc(e,n)&&!(t.flags&128))return nc=!1,Ac(e,t,n);nc=!!(e.flags&131072)}}else nc=!1,H&&t.flags&1048576&&Di(t,bi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ta(t.elementType),t.type=e,typeof e==`function`)si(e)?(r=Gs(e,r),t.tag=1,t=gc(null,t,e,r,n)):(t.tag=0,t=mc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===te){t.tag=11,t=ic(null,t,e,r,n);break a}if(i===ie){t.tag=14,t=ac(null,t,e,r,n);break a}}throw t=de(e)||e,Error(a(306,t,``))}}return t;case 0:return mc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Gs(r,t.pendingProps),gc(e,t,r,i,n);case 3:a:{if(xe(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,za(e,t),Ka(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Gi(t,ia,r),r!==o.cache&&Ji(t,[ia],n,!0),Ga(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=_c(e,t,r,n);break a}if(r!==i){i=gi(Error(a(424)),t),Vi(i),t=_c(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(V=cf(e.firstChild),ji=t,H=!0,Mi=null,Ni=!0,n=Ia(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(zi(),r===i){t=Oc(e,t,n);break a}rc(e,t,r,n)}t=t.child}return t;case 26:return pc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(n=t.type,e=t.pendingProps,r=Bd(ye.current).createElement(n),r[ct]=t,r[lt]=e,Pd(r,n,e),xt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ce(t),e===null&&H&&(r=t.stateNode=ff(t.type,t.pendingProps,ye.current),ji=t,Ni=!0,i=V,Zd(t.type)?(lf=i,V=cf(r.firstChild)):V=i),rc(e,t,t.pendingProps.children,n),pc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((i=r=V)&&(r=tf(r,t.type,t.pendingProps,Ni),r===null?i=!1:(t.stateNode=r,ji=t,V=cf(r.firstChild),Ni=!1,i=!0)),i||Fi(t)),Ce(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(i,o)?r=null:s!==null&&Ud(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=xo(e,t,wo,null,null,n),Qf._currentValue=i),pc(e,t),rc(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=V)&&(n=nf(n,t.pendingProps,Ni),n===null?e=!1:(t.stateNode=n,ji=t,V=null,e=!0)),e||Fi(t)),null;case 13:return xc(e,t,n);case 4:return xe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Fa(t,null,r,n):rc(e,t,r,n),t.child;case 11:return ic(e,t,t.type,t.pendingProps,n);case 7:return rc(e,t,t.pendingProps,n),t.child;case 8:return rc(e,t,t.pendingProps.children,n),t.child;case 12:return rc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Gi(t,t.type,r.value),rc(e,t,r.children,n),t.child;case 9:return i=t.type._context,r=t.pendingProps.children,Zi(t),i=Qi(i),r=r(i),t.flags|=1,rc(e,t,r,n),t.child;case 14:return ac(e,t,t.type,t.pendingProps,n);case 15:return oc(e,t,t.type,t.pendingProps,n);case 19:return Dc(e,t,n);case 31:return fc(e,t,n);case 22:return sc(e,t,n,t.pendingProps);case 24:return Zi(t),r=Qi(ia),e===null?(i=ga(),i===null&&(i=q,o=aa(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},Ra(t),Gi(t,ia,i)):((e.lanes&n)!==0&&(za(e,t),Ka(t,null,null,n),Ga()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,Gi(t,ia,r),r!==i.cache&&Ji(t,[ia],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Gi(t,ia,r))),rc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function Mc(e){e.flags|=4}function Nc(e,t,n,r,i){if((t=!!(e.mode&32))&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ea=Sa,ba}}else e.flags&=-16777217}function Pc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t)){if(wu())e.flags|=8192;else throw Ea=Sa,ba}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:F(),e.lanes|=t,Yl|=t)}function Ic(e,t){if(!H)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function G(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Lc(e,t,n){var r=t.pendingProps;switch(ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return G(t),null;case 1:return G(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ki(ia),Se(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?Mc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Bi())),G(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(Mc(t),o===null?(G(t),Nc(t,i,null,r,n)):(G(t),Pc(t,o))):o?o===e.memoizedState?(G(t),t.flags&=-16777217):(Mc(t),G(t),Pc(t,o)):(e=e.memoizedProps,e!==r&&Mc(t),G(t),Nc(t,i,e,r,n)),null;case 27:if(D(t),n=ye.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return G(t),null}e=_e.current,Ri(t)?Ii(t,e):(e=ff(i,r,n),t.stateNode=e,Mc(t))}return G(t),null;case 5:if(D(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return G(t),null}if(o=_e.current,Ri(t))Ii(t,o);else{var s=Bd(ye.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[ct]=t,o[lt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Mc(t)}}return G(t),Nc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Mc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=ye.current,Ri(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=ji,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[ct]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Fi(t,!0)}else e=Bd(e).createTextNode(r),e[ct]=t,t.stateNode=e}return G(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ri(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(a(557));e[ct]=t}else zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),e=!1}else n=Bi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(oo(t),t):(oo(t),null);if(t.flags&128)throw Error(a(558))}return G(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=Ri(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(a(317));i[ct]=t}else zi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;G(t),i=!1}else i=Bi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(oo(t),t):(oo(t),null)}return oo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),G(t),null);case 4:return Se(),e===null&&Sd(t.stateNode.containerInfo),G(t),null;case 10:return Ki(t.type),G(t),null;case 19:if(T(so),r=t.memoizedState,r===null)return G(t),null;if(i=!!(t.flags&128),o=r.rendering,o===null){if(i)Ic(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=co(e),o!==null){for(t.flags|=128,Ic(r,!1),e=o.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)li(n,e),n=n.sibling;return E(so,so.current&1|2),H&&Ei(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&j()>tu&&(t.flags|=128,i=!0,Ic(r,!1),t.lanes=4194304)}}else{if(!i){if(e=co(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Ic(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!H)return G(t),null}else 2*j()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,i=!0,Ic(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(G(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=j(),e.sibling=null,n=so.current,E(so,i?n&1|2:n&1),H&&Ei(t,r.treeForkCount),e);case 22:case 23:return oo(t),$a(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(G(t),t.subtreeFlags&6&&(t.flags|=8192)):G(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&T(ha),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ki(ia),G(t),null;case 25:return null;case 30:return null}throw Error(a(156,t.tag))}function Rc(e,t){switch(ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ki(ia),Se(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return D(t),null;case 31:if(t.memoizedState!==null){if(oo(t),t.alternate===null)throw Error(a(340));zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(oo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));zi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return T(so),null;case 4:return Se(),null;case 10:return Ki(t.type),null;case 22:case 23:return oo(t),$a(),e!==null&&T(ha),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ki(ia),null;case 25:return null;default:return null}}function zc(e,t){switch(ki(t),t.tag){case 3:Ki(ia),Se();break;case 26:case 27:case 5:D(t);break;case 4:Se();break;case 31:t.memoizedState!==null&&oo(t);break;case 13:oo(t);break;case 19:T(so);break;case 10:Ki(t.type);break;case 22:case 23:oo(t),$a(),e!==null&&T(ha);break;case 24:Ki(ia)}}function Bc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Vc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Hc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ja(t,n)}catch(t){Z(e,e.return,t)}}}function Uc(e,t,n){n.props=Gs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Wc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Gc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Kc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function qc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[lt]=t}catch(t){Z(e,e.return,t)}}function Jc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Yc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Jc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=en));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Xc(e,t,n),e=e.sibling;e!==null;)Xc(e,t,n),e=e.sibling}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ct]=e,t[lt]=n}catch(t){Z(e,e.return,t)}}var $c=!1,el=!1,tl=!1,nl=typeof WeakSet==`function`?WeakSet:Set,rl=null;function il(e,t){if(e=e.containerInfo,Rd=sp,e=Tr(e),Er(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||i!==0&&f.nodeType!==3||(c=s+i),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===i&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,rl=t;rl!==null;)if(t=rl,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,rl=e;else for(;rl!==null;){switch(t=rl,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Gs(n.type,i);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(a(163))}if(e=t.sibling,e!==null){e.return=t.return,rl=e;break}rl=t.return}}function al(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Bc(5,n);break;case 1:if(bl(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Gs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Hc(n),r&512&&Wc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ja(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Qc(n);case 26:case 5:bl(e,n),t===null&&r&4&&Kc(n),r&512&&Wc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||$c,!r){t=t!==null&&t.memoizedState!==null||el,i=$c;var a=el;$c=r,(el=t)&&!a?Sl(e,n,!!(n.subtreeFlags&8772)):bl(e,n),$c=i,el=a}break;case 30:break;default:bl(e,n)}}function ol(e){var t=e.alternate;t!==null&&(e.alternate=null,ol(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&gt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sl=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(He&&typeof He.onCommitFiberUnmount==`function`)try{He.onCommitFiberUnmount(Ve,n)}catch{}switch(n.tag){case 26:el||Gc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:el||Gc(n,t);var r=sl,i=cl;Zd(n.type)&&(sl=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),sl=r,cl=i;break;case 5:el||Gc(n,t);case 6:if(r=sl,i=cl,sl=null,ll(e,t,n),sl=r,cl=i,sl!==null){if(cl)try{(sl.nodeType===9?sl.body:sl.nodeName===`HTML`?sl.ownerDocument.body:sl).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{sl.removeChild(n.stateNode)}catch(e){Z(n,t,e)}}break;case 18:sl!==null&&(cl?(e=sl,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(sl,n.stateNode));break;case 4:r=sl,i=cl,sl=n.stateNode.containerInfo,cl=!0,ll(e,t,n),sl=r,cl=i;break;case 0:case 11:case 14:case 15:Vc(2,n,t),el||Vc(4,n,t),ll(e,t,n);break;case 1:el||(Gc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Uc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:el=(r=el)||n.memoizedState!==null,ll(e,t,n),el=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new nl),t;default:throw Error(a(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){sl=c.stateNode,cl=!1;break a}break;case 5:sl=c.stateNode,cl=!1;break a;case 3:case 4:sl=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(sl===null)throw Error(a(160));ul(o,s,i),sl=null,cl=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Vc(3,e,e.return),Bc(3,e),Vc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&64&&$c&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var i=gl;if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,i=i.ownerDocument||i;b:switch(r){case`title`:o=i.getElementsByTagName(`title`)[0],(!o||o[ht]||o[ct]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=i.createElement(r),i.head.insertBefore(o,i.querySelector(`head > title`))),Pd(o,r,n),o[ct]=e,xt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,i).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=i.createElement(r),Pd(o,r,n),i.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,i).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=i.createElement(r),Pd(o,r,n),i.head.appendChild(o);break;default:throw Error(a(468,r))}o[ct]=e,xt(o),r=o}e.stateNode=r}else Hf(i,e.type,e.stateNode)}else e.stateNode=If(i,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&qc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(i,e.type,e.stateNode):If(i,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),n!==null&&r&4&&qc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(el||n===null||Gc(n,n.return)),e.flags&32){i=e.stateNode;try{qt(i,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(i=e.memoizedProps,qc(e,i,n===null?i:n.memoizedProps)),r&1024&&(tl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(a(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,i=gl,gl=gf(t.containerInfo),hl(t,e),gl=i,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}tl&&(tl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=j()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:i=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=$c,d=el;if($c=u||i,el=d||l,hl(t,e),el=d,$c=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||l||$c||el||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,i)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=i?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;i?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Jc(r)){n=r;break}r=r.return}if(n==null)throw Error(a(160));switch(n.tag){case 27:var i=n.stateNode;Zc(e,Yc(e),i);break;case 5:var o=n.stateNode;n.flags&32&&(qt(o,``),n.flags&=-33),Zc(e,Yc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Xc(e,Yc(e),s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)al(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vc(4,t,t.return),xl(t);break;case 1:Gc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Uc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Gc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Bc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)qa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Hc(a),Wc(a,a.return);break;case 27:Qc(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&Kc(a),Wc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Wc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&oa(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Bc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&oa(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,!!(t.subtreeFlags&10256)||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Bc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Vc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rl=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;rl!==null;){var n=rl;switch(n.tag){case 0:case 11:case 15:Vc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:oa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,rl=r;else a:for(n=e;rl!==null;){r=rl;var i=r.sibling,a=r.return;if(ol(r),r===n){rl=null;break a}if(i!==null){i.return=a,rl=i;break a}rl=a}}}var Ll={getCacheForType:function(e){var t=Qi(ia),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Qi(ia).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:C.T===null?at():dd()}function mu(){if(Jl===0){if(!(Y&536870912)||H){var e=M;M<<=1,!(M&3932160)&&(M=262144),Jl=e}else Jl=536870912}return e=eo.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),$e(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||Xe(e,t),i=r?Au(e,t):Ou(e,t,!0),o=r;do{if(i===0){Vl&&!r&&yu(e,t,0,!1);break}if(n=e.current.alternate,o&&!vu(n)){i=Ou(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;i=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,i=4;break a}o=Zl,Zl=i,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=i,o){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=$l+300-j(),10<i)){if(yu(r,t,Jl,!Bl),P(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),i);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:en},jl(t,a,d);var m=(a&62914560)===a?$l-j():(a&4194048)===a?eu-j():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!br(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-We(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&tt(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Wi=Ui=null,Do(e),ka=null,Aa=0,e=J;for(;e!==null;)zc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=ci(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=Xe(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-We(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,Qr(),n}function Cu(e,t){U=null,C.H=Ls,t===ya||t===xa?(t=Da(),X=3):t===ba?(t=Da(),X=4):X=t===tc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Ys(e,gi(t,e.current)))}function wu(){var e=eo.current;return e===null?!0:(Y&4194048)===Y?to===null:(Y&62914560)===Y||Y&536870912?e===to:!1}function Tu(){var e=C.H;return C.H=Ls,e===null?Ls:e}function Eu(){var e=C.A;return C.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&eo.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:eo.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Wi=Ui=null,K=r,C.H=i,C.A=a,J===null&&(q=null,Y=0,Qr()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),i=Eu();q!==e||Y!==t?(nu=null,tu=j()+500,Su(e,t)):Vl=Xe(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(Ca(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:Ca(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(a(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Wi=Ui=null,C.H=r,C.A=i,K=n,J===null?(q=null,Y=0,Qr(),Wl):0}function ju(){for(;J!==null&&!je();)Mu(J)}function Mu(e){var t=jc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=hc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:Do(t);default:zc(n,t),t=J=li(t,Ul),t=jc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Wi=Ui=null,Do(t),ka=null,Aa=0;var i=t.return;try{if(ec(e,i,t,n,Y)){Wl=1,Ys(e,gi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Ys(e,gi(n,e.current)),J=null;return}t.flags&32768?(H||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=eo.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Lc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=Rc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,i,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));if(o=t.lanes|t.childLanes,o|=Zr,et(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=i,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Ie,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=C.T,C.T=null,i=w.p,w.p=2,s=K,K|=4;try{il(e,t,n)}finally{K=s,w.p=i,C.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=Tr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&wr(s.ownerDocument.documentElement,s)){if(c!==null&&Er(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Cr(s,h),v=Cr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,w.p=r,C.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=C.T,C.T=null;var r=w.p;w.p=2;var i=K;K|=4;try{al(e,t.alternate,t)}finally{K=i,w.p=r,C.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Me();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),it(n),t=t.stateNode,He&&typeof He.onCommitFiberRoot==`function`)try{He.onCommitFiberRoot(Ve,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=C.T,i=w.p,w.p=2,C.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{C.T=t,w.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,oa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=it(su),r=C.T,i=w.p;try{w.p=32>n?32:n,C.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(a(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),He&&typeof He.onPostCommitFiberRoot==`function`)try{He.onPostCommitFiberRoot(Ve,o)}catch{}return!0}finally{w.p=i,C.T=r,Vu(e,t)}}function Wu(e,t,n){t=gi(n,t),t=Zs(e.stateNode,t,2),e=Va(e,t,2),e!==null&&($e(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=gi(n,e),n=Qs(2),r=Va(t,n,2),r!==null&&($s(n,r,t,e),$e(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>j()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=F()),e=ti(e,t),e!==null&&($e(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ae(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-We(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=P(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||Xe(r,a)||(n=!0,ld(r,a))}r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=j(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-We(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=Ze(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=P(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&A(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Xe(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&A(r),it(n)){case 2:case 8:n=Fe;break;case 32:n=Ie;break;case 268435456:n=Re;break;default:n=Ie}return r=cd.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&A(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=P(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,j()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?Ae(Pe,ad):od()})}function dd(){if(nd===0){var e=la;e===0&&(e=Je,Je<<=1,!(Je&261888)&&(Je=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:L(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[lt]||null).action),o=r.submitter;o&&(t=(t=o[lt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new B(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Cs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Cs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<Kr.length;hd++){var gd=Kr[hd];qr(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}qr(Rr,`onAnimationEnd`),qr(zr,`onAnimationIteration`),qr(Br,`onAnimationStart`),qr(`dblclick`,`onDoubleClick`),qr(`focusin`,`onFocus`),qr(`focusout`,`onBlur`),qr(Vr,`onTransitionRun`),qr(Hr,`onTransitionStart`),qr(Ur,`onTransitionCancel`),qr(Wr,`onTransitionEnd`),Tt(`onMouseEnter`,[`mouseout`,`mouseover`]),Tt(`onMouseLeave`,[`mouseout`,`mouseover`]),Tt(`onPointerEnter`,[`pointerout`,`pointerover`]),Tt(`onPointerLeave`,[`pointerout`,`pointerover`]),wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Jr(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[dt];n===void 0&&(n=t[dt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,St.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!un||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=_t(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue a}s=s.parentNode}}r=r.return}cn(function(){var r=a,i=nn(n),o=[];a:{var s=Gr.get(e);if(s!==void 0){var c=B,u=e;switch(e){case`keypress`:if(gn(n)===0)break a;case`keydown`:case`keyup`:c=Ln;break;case`focusin`:u=`focus`,c=On;break;case`focusout`:u=`blur`,c=On;break;case`beforeblur`:case`afterblur`:c=On;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=En;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Dn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=zn;break;case Rr:case zr:case Br:c=kn;break;case Wr:c=Bn;break;case`scroll`:case`scrollend`:c=xn;break;case`wheel`:c=Vn;break;case`copy`:case`cut`:case`paste`:c=An;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Rn;break;case`toggle`:case`beforetoggle`:c=Hn}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=ln(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){a:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&n!==tn&&(u=n.relatedTarget||n.fromElement)&&(_t(u)||u[ut]))break a;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(u=n.relatedTarget||n.toElement,c=r,u=u?_t(u):null,u!==null&&(f=l(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(c=null,u=r),c!==u)){if(d=En,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Rn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?s:yt(c),h=u==null?s:yt(u),s=new d(g,m+`leave`,c,n,i),s.target=f,s.relatedTarget=h,g=null,_t(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,c&&u)b:{for(d=Dd,p=c,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;c!==null&&Od(o,s,c,d,!1),u!==null&&f!==null&&Od(o,f,u,d,!0)}}a:{if(s=r?yt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var v=cr;else if(nr(s)){if(lr)v=vr;else{v=gr;var y=hr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&Zt(r.elementType)&&(v=cr):v=_r;if(v&&=v(e,r)){rr(o,v,n,i);break a}y&&y(e,s,r),e===`focusout`&&r&&s.type===`number`&&r.memoizedProps.value!=null&&Ut(s,`number`,s.value)}switch(y=r?yt(r):window,e){case`focusin`:(nr(y)||y.contentEditable===`true`)&&(Or=y,kr=r,Ar=null);break;case`focusout`:Ar=kr=Or=null;break;case`mousedown`:jr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:jr=!1,Mr(o,n,i);break;case`selectionchange`:if(Dr)break;case`keydown`:case`keyup`:Mr(o,n,i)}var b;if(Wn)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else Qn?Xn(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(qn&&n.locale!==`ko`&&(Qn||x!==`onCompositionStart`?x===`onCompositionEnd`&&Qn&&(b=hn()):(fn=i,pn=`value`in fn?fn.value:fn.textContent,Qn=!0)),y=Ed(r,x),0<y.length&&(x=new jn(x,e,null,n,i),o.push({event:x,listeners:y}),b?x.data=b:(b=Zn(n),b!==null&&(x.data=b)))),(b=Kn?$n(e,n):er(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new jn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:y,listeners:x}),y.data=b)),md(o,e,r,n,i)}yd(o,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=ln(e,n),i!=null&&r.unshift(Td(e,i,a)),i=ln(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ln(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=ln(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&qt(e,``+r);break;case`className`:jt(e,`class`,r);break;case`tabIndex`:jt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:jt(e,n,r);break;case`style`:Xt(e,r,o);break;case`data`:if(t!==`object`){jt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=L(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=L(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=en);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=L(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),At(e,`popover`,r);break;case`xlinkActuate`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Mt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Mt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:At(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Qt.get(n)||n,At(e,n,r))}}function Nd(e,t,n,r,i,o){switch(n){case`style`:Xt(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(a(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&qt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=en);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Ct.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),t=n.slice(2,i?n.length-7:void 0),o=e[lt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,i),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,i);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):At(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}Ht(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Wt(e,!!r,n,!0):Wt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}Kt(e,r,i,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(Zt(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:i=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Vt(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Wt(e,!!n,n?[]:``,!1):Wt(e,!!n,t,!0)):Wt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:p=i;break;case`defaultValue`:m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}Gt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Zt(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e!==Wd&&(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ht]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body)}n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),gt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ht])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(a(452));return e;case`head`:if(e=t.head,!e)throw Error(a(453));return e;case`body`:if(e=t.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);gt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=w.d;w.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=vt(e);t!==null&&t.tag===5&&t.type===`form`?Ts(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Bt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),xt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Bt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Bt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Bt(n.imageSizes)+`"]`)):i+=`[href="`+Bt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),xt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Bt(r)+`"][href="`+Bt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),xt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=bt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);xt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=bt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),xt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=bt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),xt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var i=(i=ye.current)?gf(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=bt(i).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=bt(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(i,e,n,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=bt(i).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Af(e){return`href="`+Bt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),xt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Bt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Bt(n.href)+`"]`);if(r)return t.instance=r,xt(r),r;var i=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),xt(r),Pd(r,`style`,i),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Af(n.href);var o=e.querySelector(jf(i));if(o)return t.state.loading|=4,t.instance=o,xt(o),o;r=Mf(n),(i=mf.get(i))&&Rf(r,i),o=(e.ownerDocument||e).createElement(`link`),xt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(i=e.querySelector(Ff(o)))?(t.instance=i,xt(i),i):(r=n,(i=mf.get(o))&&(r=h({},n),zf(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),xt(i),Pd(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ht]||a[ct]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,xt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),xt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qe(0),this.hiddenUpdates=Qe(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=oi(3,null,null,t),e.current=a,a.stateNode=e,t=aa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ra(a),e}function tp(e){return e?(e=ii,e):ii}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ba(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Va(e,r,t),n!==null&&(hu(n,e,t),Ha(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ti(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=rt(t);var n=ti(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=2,up(e,t,n,r)}finally{w.p=a,C.T=i}}function lp(e,t,n,r){var i=C.T;C.T=null;var a=w.p;try{w.p=8,up(e,t,n,r)}finally{w.p=a,C.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=vt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=N(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-We(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=j()+500,id(0,!1))}}break;case 31:case 13:s=ti(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=nn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=_t(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ne()){case Pe:return 2;case Fe:return 8;case Ie:case Le:return 32;case Re:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=vt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=_t(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,ot(e.priority,function(){op(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,ot(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);tn=r,n.target.dispatchEvent(r),tn=null}else return t=vt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=vt(n);a!==null&&(e.splice(t,3),t-=3,Cs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[lt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[lt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[ut]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=at();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.8`)throw Error(a(527,Lp,`19.2.8`));w.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.8`,rendererPackageName:`react-dom`,currentDispatcherRef:C,reconcilerVersion:`19.2.8`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ve=zp.inject(Rp),He=zp}catch{}}e.createRoot=function(e,t){if(!s(e))throw Error(a(299));var n=!1,r=``,i=Ks,o=qs,c=Js;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,i,o,c,Pp),e[ut]=t.current,Sd(e),new Fp(t)}})),u=t(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=l()})),d=n(`arrow-down`,[[`path`,{d:`M12 5v14`,key:`s699le`}],[`path`,{d:`m19 12-7 7-7-7`,key:`1idqje`}]]),f=n(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),p=n(`book-open`,[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]),m=n(`bookmark`,[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]),h=n(`calendar`,[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]),g=n(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),_=n(`chevron-left`,[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]),v=n(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),y=n(`circle-alert`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]]),b=n(`clapperboard`,[[`path`,{d:`m12.296 3.464 3.02 3.956`,key:`qash78`}],[`path`,{d:`M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z`,key:`1h7j8b`}],[`path`,{d:`M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`4lm6w1`}],[`path`,{d:`m6.18 5.276 3.1 3.899`,key:`zjj9t3`}]]),x=n(`clock`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]),ee=n(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),S=n(`film`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M7 3v18`,key:`bbkbws`}],[`path`,{d:`M3 7.5h4`,key:`zfgn84`}],[`path`,{d:`M3 12h18`,key:`1i2n21`}],[`path`,{d:`M3 16.5h4`,key:`1230mu`}],[`path`,{d:`M17 3v18`,key:`in4fa5`}],[`path`,{d:`M17 7.5h4`,key:`myr1c1`}],[`path`,{d:`M17 16.5h4`,key:`go4c1d`}]]),te=n(`gamepad-2`,[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`,key:`1gktln`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`,key:`qnk9ow`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`,key:`krot7o`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`,key:`1lcuu1`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z`,key:`mfqc10`}]]),ne=n(`globe`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]),re=n(`image`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]),ie=n(`info`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]),ae=n(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),oe=n(`log-out`,[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]),se=n(`mail`,[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]),ce=n(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),le=n(`menu`,[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]),ue=n(`monitor-play`,[[`path`,{d:`M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z`,key:`vbtd3f`}],[`path`,{d:`M12 17v4`,key:`1riwvh`}],[`path`,{d:`M8 21h8`,key:`1ev6f3`}],[`rect`,{x:`2`,y:`3`,width:`20`,height:`14`,rx:`2`,key:`x3v2xh`}]]),de=n(`moon`,[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]),fe=n(`music`,[[`path`,{d:`M9 18V5l12-2v13`,key:`1jmyc2`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}],[`circle`,{cx:`18`,cy:`16`,r:`3`,key:`1hluhg`}]]),C=n(`newspaper`,[[`path`,{d:`M15 18h-5`,key:`95g1m2`}],[`path`,{d:`M18 14h-8`,key:`sponae`}],[`path`,{d:`M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2`,key:`39pd36`}],[`rect`,{width:`8`,height:`4`,x:`10`,y:`6`,rx:`1`,key:`aywv1n`}]]),w=n(`play`,[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]),pe=n(`refresh-cw`,[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]),me=n(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),he=n(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),ge=n(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),T=n(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),E=n(`star`,[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]),_e=n(`sun`,[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]),ve=n(`trending-up`,[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]),ye=n(`trophy`,[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`,key:`pwuv1l`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`,key:`1y54w1`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`,key:`e30mpu`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`,key:`i0yafy`}]]),be=n(`tv`,[[`path`,{d:`m17 2-5 5-5-5`,key:`16satq`}],[`rect`,{width:`20`,height:`15`,x:`2`,y:`7`,rx:`2`,key:`1e6viu`}]]),xe=n(`user`,[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]),Se=n(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),Ce=e(u(),1),D=e(r(),1),O=i();function we({isOpen:e,onClose:t}){return e?(0,O.jsx)(`div`,{className:`policy-modal-backdrop animate-fade-in`,onClick:t,children:(0,O.jsxs)(`div`,{className:`policy-modal-dialog glass-panel`,onClick:e=>e.stopPropagation(),children:[(0,O.jsx)(`button`,{className:`policy-close-btn`,onClick:t,"aria-label":`Close`,children:(0,O.jsx)(Se,{size:20})}),(0,O.jsxs)(`div`,{className:`policy-header`,children:[(0,O.jsx)(`div`,{className:`policy-icon-wrap`,children:(0,O.jsx)(ge,{size:28,className:`text-gold`})}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`h2`,{className:`policy-title`,children:`Copyright & Intellectual Property Policy`}),(0,O.jsx)(`span`,{className:`policy-subtitle`,children:`Official OakShow Content & Takedown Guidelines`})]})]}),(0,O.jsxs)(`div`,{className:`policy-body`,children:[(0,O.jsxs)(`div`,{className:`policy-notice-box`,children:[(0,O.jsx)(y,{size:20,className:`text-gold flex-shrink-0`}),(0,O.jsx)(`p`,{children:`To the best of our knowledge, OakShow never intends to upload or distribute copyrighted content without authorization. All movie posters, trailers, logos, and promotional trademarks belong strictly to their respective production studios, artists, and distributors.`})]}),(0,O.jsxs)(`div`,{className:`policy-section`,children:[(0,O.jsx)(`h3`,{children:`Our Commitment to Content Rights`}),(0,O.jsx)(`p`,{children:`OakShow is a cinema criticism, cataloging, and ratings directory. We respect the intellectual property of original content creators. If you believe any page, review banner, or media asset violates your copyright policies, please contact us with the relevant verification details.`})]}),(0,O.jsxs)(`div`,{className:`policy-section`,children:[(0,O.jsx)(`h3`,{children:`Expedited Notice & Takedown Procedure`}),(0,O.jsx)(`p`,{children:`Upon receiving a valid copyright notification, our editorial and legal team will review the claim, immediately take down the disputed material, and restrict access until full compliance with your rights has been verified.`})]}),(0,O.jsxs)(`div`,{className:`policy-contact-box`,children:[(0,O.jsxs)(`h4`,{children:[(0,O.jsx)(se,{size:16,className:`text-red inline-icon me-1`}),` Submit a Copyright Notice or Takedown Request`]}),(0,O.jsx)(`p`,{children:`Email our designated compliance desk directly with the affected link and proof of ownership:`}),(0,O.jsx)(`a`,{href:`mailto:oakshow0@gmail.com?subject=Copyright%20Inquiry%20-%20OakShow`,className:`policy-email-btn`,children:(0,O.jsx)(`span`,{children:`Contact Compliance Desk: oakshow0@gmail.com`})})]})]}),(0,O.jsx)(`div`,{className:`policy-footer`,children:(0,O.jsx)(`button`,{className:`btn btn-secondary`,onClick:t,children:`Close Notice`})})]})}):null}function k({activeTab:e,setActiveTab:t,openSearch:n,bookmarkCount:r,onOpenBookmarks:i,totalMoviesCount:a,theme:o,onToggleTheme:s,currentUser:c,onOpenAuth:l,onLogout:u}){let[d,f]=(0,D.useState)(!1),[_,v]=(0,D.useState)(!1),[y,ee]=(0,D.useState)(!1),[ie,se]=(0,D.useState)(!1),[ce,pe]=(0,D.useState)(!1),[ve,Ce]=(0,D.useState)(()=>{try{if(typeof document<`u`){let e=document.documentElement.getAttribute(`data-theme`);if(e)return e}let e=typeof window<`u`&&(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768);return localStorage.getItem(`oakshow_theme_v3`)||localStorage.getItem(`oakshow_theme_v2`)||localStorage.getItem(`oakshow_theme`)||(e?`dark`:`light`)}catch{return`light`}}),k=(0,D.useRef)(null);(0,D.useEffect)(()=>{if(o)Ce(o);else if(typeof document<`u`){let e=new MutationObserver(()=>{let e=document.documentElement.getAttribute(`data-theme`);e&&Ce(e)});return e.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),()=>e.disconnect()}},[o]);let Te=()=>{if(s)s();else{let e=ve===`dark`?`light`:`dark`;Ce(e);try{localStorage.setItem(`oakshow_theme_v3`,e),localStorage.setItem(`oakshow_theme_v2`,e),localStorage.setItem(`oakshow_theme`,e),document.documentElement.setAttribute(`data-theme`,e),document.documentElement.style.colorScheme=e;let t=e===`dark`?`#030813`:`#ffffff`,n=document.getElementById(`theme-color-meta`)||document.querySelector(`meta[name="theme-color"]`);n&&n.setAttribute(`content`,t)}catch(e){console.error(e)}}};(0,D.useEffect)(()=>{let e=()=>{f(window.scrollY>20)};return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]),(0,D.useEffect)(()=>{if(_){document.body.style.overflow=`hidden`;let e=e=>{e.key===`Escape`&&v(!1)};return window.addEventListener(`keydown`,e),()=>{document.body.style.overflow=``,window.removeEventListener(`keydown`,e)}}document.body.style.overflow=``},[_]),(0,D.useEffect)(()=>{let e=()=>{window.innerWidth>1080&&v(!1)};return window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[]),(0,D.useEffect)(()=>{let e=e=>{k.current&&!k.current.contains(e.target)&&ee(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]);let Ee=[{id:`indian`,label:`Indian Cinema`,icon:ne,badge:`Indian Cinema`,desc:`Bollywood, Tollywood, Kollywood & Mollywood movies and ratings`},{id:`hollywood`,label:`Hollywood`,icon:b,badge:`Hollywood`,desc:`Hollywood studio blockbusters, franchises & classics`},{id:`releases`,label:`Movies Released`,icon:h,badge:`Calendar Matrix`,desc:`Theatrical releases, premiere dates & monthly calendar matrix (2015–2022+)`},{id:`upcoming`,label:`Upcoming Movies`,icon:x,badge:`In Theaters Soon`,desc:`Anticipated theatrical premieres, upcoming blockbusters & release countdowns`},{id:`reviews`,label:`Critic Reviews`,icon:E,badge:`Certified Reviews`,desc:`OakShow certified critic profiles, review matrix & remark ratings`},{id:`sports`,label:`Sports`,icon:ye,badge:`Tournaments`,desc:`2018 FIFA World Cup, Kerala Blasters & sports tournament coverage`},{id:`games-books`,label:`Games & Books`,icon:te,badge:`Gaming & Literature`,desc:`PlayStation, Xbox, PC game vault & literary book recommendations`},{id:`news`,label:`News & Reports`,icon:C,badge:`Editorial`,desc:`Cinema news, box office data & verified investigative reports`},{id:`emergencies`,label:`Emergencies`,icon:he,badge:`Crisis Relief`,desc:`Public safety hotlines, Kerala floods & COVID-19 relief archives`},{id:`international`,label:`International Cinema`,icon:T,badge:`World Cinema`,desc:`Foreign cinema, multilingual releases & global classics`},{id:`ott`,label:`OTT Releases`,icon:ue,badge:`Streaming`,desc:`Movies streaming online on Netflix, Prime Video, Sun NXT, Hotstar, SonyLIV & more`},{id:`blog`,label:`OakShow Blogs`,icon:p,badge:`Essays`,desc:`Exclusive cinema essays, curated watchlists & editorial features`},{id:`music`,label:`Music & Scores`,icon:fe,badge:`Audio Scores`,desc:`Soundtracks, album launch news & original audio jukebox`},{id:`trailers`,label:`Trailers & Teasers`,icon:w,badge:`Video Vault`,desc:`High-definition teasers, official promos & first looks`},{id:`galleries`,label:`Galleries & Stills`,icon:re,badge:`HD Wallpapers`,desc:`Official movie posters, photoshoot stills & high-res wallpapers`},{id:`events`,label:`Events & Galas`,icon:T,badge:`Festivals`,desc:`Film festivals, audio launches & industry award ceremonies`},{id:`copyright-policy`,label:`Copyright Policies`,icon:ge,badge:`Compliance`,desc:`Content rights, DMCA policy & official takedown procedures`}],De=[{id:`discover`,label:`Discover`,icon:S},{id:`releases`,label:`Movies Released`,icon:h},{id:`ott`,label:`OTT`,icon:ue},{id:`series`,label:`Series`,icon:be}],Oe=e=>{ee(!1),v(!1),e.id===`copyright-policy`?se(!0):(t(e.id),window.scrollTo({top:0,behavior:`smooth`}))};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`header`,{className:`navbar-root ${d?`navbar-scrolled`:``} ${_?`drawer-is-open`:``}`,children:(0,O.jsxs)(`div`,{className:`container navbar-container`,children:[(0,O.jsx)(`button`,{className:`mobile-header-hamburger-btn mobile-only-control`,onClick:()=>v(!0),"aria-label":`Open navigation menu`,title:`Navigation Menu`,children:(0,O.jsx)(le,{size:22})}),(0,O.jsxs)(`div`,{className:`brand-group`,onClick:()=>{t(`discover`),window.scrollTo({top:0,behavior:`smooth`})},children:[(0,O.jsx)(`div`,{className:`brand-icon-wrap`,children:(0,O.jsx)(`img`,{src:`/OakShowLogo.png`,alt:`OakShow Logo`,className:`brand-favicon-logo`})}),(0,O.jsxs)(`div`,{className:`brand-text`,children:[(0,O.jsxs)(`span`,{className:`brand-name`,children:[`OAK`,(0,O.jsx)(`span`,{className:`brand-accent`,children:`SHOW`})]}),(0,O.jsx)(`span`,{className:`brand-tagline`,children:`Shortlisting Everything`})]})]}),(0,O.jsx)(`nav`,{className:`desktop-nav`,children:De.map(n=>{let r=n.icon,i=e===n.id;return(0,O.jsxs)(`button`,{className:`nav-link ${i?`nav-link-active`:``}`,onClick:()=>t(n.id),children:[(0,O.jsx)(r,{size:16}),(0,O.jsx)(`span`,{children:n.label})]},n.id)})}),(0,O.jsxs)(`div`,{className:`nav-actions`,children:[(0,O.jsxs)(`div`,{className:`nav-dropdown-wrapper`,ref:k,children:[(0,O.jsxs)(`button`,{className:`nav-sections-trigger-btn ${y?`active`:``}`,onClick:()=>ee(!y),"aria-expanded":y,title:`Browse all specialty sections & channels`,children:[(0,O.jsx)(ae,{size:15,className:`text-gold`}),(0,O.jsx)(`span`,{children:`All Sections`}),(0,O.jsx)(g,{size:14,className:`chevron-icon ${y?`rotate-180`:``}`})]}),y&&(0,O.jsxs)(`div`,{className:`top-sections-dropdown-menu glass-panel animate-scale-in`,children:[(0,O.jsxs)(`div`,{className:`dropdown-menu-header`,children:[(0,O.jsxs)(`div`,{className:`dm-title-group`,children:[(0,O.jsx)(ae,{size:16,className:`text-gold`}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`h4`,{children:`OakShow All Sections & Specialty Hubs`}),(0,O.jsx)(`span`,{className:`text-muted`,children:`Direct access to all channels`})]})]}),(0,O.jsxs)(`span`,{className:`dm-count-badge`,children:[Ee.length,` Portals`]})]}),(0,O.jsx)(`div`,{className:`dropdown-sections-grid`,children:Ee.map(e=>{let t=e.icon,n=e.id===`emergencies`,r=e.id===`copyright-policy`,i=e.id===`international`;return(0,O.jsxs)(`div`,{className:`dropdown-section-item ${n?`item-emergency`:r?`item-policy`:i?`item-international`:``}`,onClick:()=>Oe(e),children:[(0,O.jsx)(`div`,{className:`ds-icon-wrap`,children:(0,O.jsx)(t,{size:18})}),(0,O.jsxs)(`div`,{className:`ds-info`,children:[(0,O.jsxs)(`div`,{className:`ds-top-row`,children:[(0,O.jsx)(`span`,{className:`ds-title`,children:e.label}),(0,O.jsx)(`span`,{className:`ds-badge`,children:e.badge})]}),(0,O.jsx)(`p`,{className:`ds-desc`,children:e.desc})]})]},e.id)})}),(0,O.jsxs)(`div`,{className:`dropdown-menu-footer`,children:[(0,O.jsx)(`span`,{children:`Explore ratings, verified reviews & archives across all entertainment media.`}),(0,O.jsx)(`button`,{className:`dm-close-btn`,onClick:()=>ee(!1),children:`Close`})]})]})]}),(0,O.jsxs)(`button`,{className:`search-trigger-btn`,onClick:n,title:`Search (Ctrl + K)`,children:[(0,O.jsx)(me,{size:18,className:`search-icon`}),(0,O.jsxs)(`span`,{className:`search-placeholder`,children:[`Search `,a||`1,200+`,` titles...`]}),(0,O.jsx)(`kbd`,{className:`search-kbd`,children:`⌘K`})]}),(0,O.jsx)(`button`,{className:`theme-toggle-btn desktop-only-control`,onClick:Te,title:ve===`light`?`Light Mode (Click for Dark Mode)`:`Dark Mode (Click for Light Mode)`,"aria-label":`Toggle theme`,children:ve===`light`?(0,O.jsx)(_e,{size:18,className:`theme-icon text-gold`}):(0,O.jsx)(de,{size:18,className:`theme-icon text-accent`})}),(0,O.jsxs)(`button`,{className:`bookmarks-btn desktop-only-control`,onClick:i,title:`Saved Movies`,children:[(0,O.jsx)(m,{size:18}),r>0&&(0,O.jsx)(`span`,{className:`bookmark-badge`,children:r})]}),(0,O.jsx)(`div`,{className:`user-nav-control`,style:{position:`relative`},children:c?(0,O.jsxs)(`div`,{className:`user-dropdown-anchor`,children:[(0,O.jsxs)(`button`,{type:`button`,className:`user-profile-pill`,onClick:()=>pe(!ce),title:c.displayName||c.email||`Your Account`,"aria-label":`User Account`,children:[c.photoURL?(0,O.jsx)(`img`,{src:c.photoURL,alt:`Avatar`,className:`user-nav-avatar`}):(0,O.jsx)(`span`,{className:`user-nav-letter`,children:(c.displayName||c.email||`U`).charAt(0).toUpperCase()}),(0,O.jsx)(`span`,{className:`user-nav-name desktop-only-control`,children:c.displayName?c.displayName.split(` `)[0]:`Account`}),(0,O.jsx)(g,{size:14,className:`dropdown-arrow desktop-only-control ${ce?`is-open`:``}`})]}),ce&&(0,O.jsxs)(`div`,{className:`user-nav-menu glass-panel animate-fade-in`,children:[(0,O.jsxs)(`div`,{className:`unm-user-info`,children:[(0,O.jsx)(`strong`,{className:`unm-name`,children:c.displayName||`OakShow Member`}),(0,O.jsx)(`span`,{className:`unm-email`,children:c.email})]}),(0,O.jsx)(`div`,{className:`unm-divider`}),(0,O.jsxs)(`button`,{type:`button`,className:`unm-item`,onClick:()=>{pe(!1),i()},children:[(0,O.jsx)(m,{size:15,className:`text-gold`}),(0,O.jsxs)(`span`,{children:[`Cloud Watchlist (`,r,`)`]})]}),(0,O.jsx)(`div`,{className:`unm-divider`}),(0,O.jsxs)(`button`,{type:`button`,className:`unm-item unm-logout`,onClick:()=>{pe(!1),u&&u()},children:[(0,O.jsx)(oe,{size:15}),(0,O.jsx)(`span`,{children:`Sign Out`})]})]})]}):(0,O.jsxs)(`button`,{type:`button`,className:`user-signin-btn`,onClick:()=>l&&l(`signin`),title:`Sign In or Register`,"aria-label":`Sign In`,children:[(0,O.jsx)(xe,{size:16}),(0,O.jsx)(`span`,{className:`desktop-only-control`,children:`Sign In`})]})})]})]})}),_&&(0,O.jsxs)(`div`,{className:`mobile-nav-overlay ${_?`is-open`:``}`,"aria-hidden":!_,children:[(0,O.jsx)(`div`,{className:`mobile-nav-backdrop`,onClick:()=>v(!1)}),(0,O.jsxs)(`div`,{className:`mobile-nav-sheet`,children:[(0,O.jsxs)(`div`,{className:`mobile-nav-sheet-header`,children:[(0,O.jsxs)(`div`,{className:`brand-group`,onClick:()=>{t(`discover`),v(!1),window.scrollTo({top:0,behavior:`smooth`})},children:[(0,O.jsx)(`div`,{className:`brand-icon-wrap`,children:(0,O.jsx)(`img`,{src:`/OakShowLogo.png`,alt:`OakShow Logo`,className:`brand-favicon-logo`})}),(0,O.jsxs)(`div`,{className:`brand-text`,children:[(0,O.jsxs)(`span`,{className:`brand-name`,children:[`OAK`,(0,O.jsx)(`span`,{className:`brand-accent`,children:`SHOW`})]}),(0,O.jsx)(`span`,{className:`brand-tagline`,children:`Shortlisting Everything`})]})]}),(0,O.jsx)(`button`,{className:`mobile-nav-close-btn`,onClick:()=>v(!1),"aria-label":`Close navigation`,title:`Close menu`,children:(0,O.jsx)(Se,{size:20})})]}),(0,O.jsx)(`div`,{className:`mobile-nav-search-wrap`,children:(0,O.jsxs)(`button`,{className:`mobile-drawer-search-btn`,onClick:()=>{v(!1),n()},children:[(0,O.jsx)(me,{size:18,className:`search-pill-icon text-gold`}),(0,O.jsxs)(`span`,{className:`search-pill-text`,children:[`Search `,a||`1,200+`,` movies, series & stars...`]}),(0,O.jsx)(`span`,{className:`search-pill-action`,children:`Search`})]})}),(0,O.jsxs)(`div`,{className:`mobile-nav-scroll-area`,children:[(0,O.jsxs)(`div`,{className:`mobile-primary-nav-block`,children:[(0,O.jsxs)(`div`,{className:`mobile-section-header-wrap`,children:[(0,O.jsx)(`span`,{className:`mobile-section-header`,children:`Main Channels`}),(0,O.jsx)(`span`,{className:`mobile-count-pill`,children:`Core Hubs`})]}),(0,O.jsx)(`div`,{className:`mobile-primary-grid`,children:De.map(n=>{let r=n.icon,i=e===n.id;return(0,O.jsxs)(`button`,{className:`mobile-primary-item ${i?`mobile-primary-item-active`:``}`,onClick:()=>{t(n.id),v(!1),window.scrollTo({top:0,behavior:`smooth`})},children:[(0,O.jsx)(`div`,{className:`mpi-icon-wrap`,children:(0,O.jsx)(r,{size:17})}),(0,O.jsx)(`span`,{className:`mpi-label`,children:n.label}),i&&(0,O.jsx)(`span`,{className:`mpi-active-indicator`})]},n.id)})})]}),(0,O.jsx)(`div`,{className:`mobile-user-auth-section`,children:c?(0,O.jsxs)(`div`,{className:`mobile-user-profile-box glass-panel`,children:[(0,O.jsxs)(`div`,{className:`mup-left`,children:[c.photoURL?(0,O.jsx)(`img`,{src:c.photoURL,alt:`Avatar`,className:`mup-avatar`}):(0,O.jsx)(`div`,{className:`mup-letter`,children:(c.displayName||c.email||`U`).charAt(0).toUpperCase()}),(0,O.jsxs)(`div`,{className:`mup-details`,children:[(0,O.jsx)(`strong`,{children:c.displayName||`OakShow Member`}),(0,O.jsx)(`span`,{children:c.email})]})]}),(0,O.jsxs)(`button`,{type:`button`,className:`btn btn-sm btn-outline-custom mup-signout-btn`,onClick:()=>{v(!1),u&&u()},children:[(0,O.jsx)(oe,{size:13,className:`me-1`}),(0,O.jsx)(`span`,{children:`Sign Out`})]})]}):(0,O.jsxs)(`button`,{type:`button`,className:`mobile-auth-cta-btn btn btn-primary`,onClick:()=>{v(!1),l&&l(`signin`)},children:[(0,O.jsx)(xe,{size:16}),(0,O.jsx)(`span`,{children:`Sign In / Create Free Account`})]})}),(0,O.jsxs)(`div`,{className:`mobile-quick-functions-block`,children:[(0,O.jsx)(`div`,{className:`mobile-section-header-wrap`,children:(0,O.jsx)(`span`,{className:`mobile-section-header`,children:`Controls & Preferences`})}),(0,O.jsxs)(`div`,{className:`mobile-controls-row`,children:[(0,O.jsxs)(`button`,{className:`mobile-control-card`,onClick:()=>{v(!1),i()},children:[(0,O.jsxs)(`div`,{className:`mc-left`,children:[(0,O.jsx)(`div`,{className:`mc-icon-pill mc-icon-gold`,children:(0,O.jsx)(m,{size:16})}),(0,O.jsxs)(`div`,{className:`mc-text-col`,children:[(0,O.jsx)(`span`,{className:`mc-title`,children:`Saved Watchlist`}),(0,O.jsxs)(`span`,{className:`mc-subtitle`,children:[r,` titles saved`]})]})]}),(0,O.jsx)(`span`,{className:`mc-badge-gold`,children:r})]}),(0,O.jsxs)(`button`,{className:`mobile-control-card`,onClick:Te,children:[(0,O.jsxs)(`div`,{className:`mc-left`,children:[(0,O.jsx)(`div`,{className:`mc-icon-pill mc-icon-theme`,children:ve===`light`?(0,O.jsx)(_e,{size:16,className:`text-gold`}):(0,O.jsx)(de,{size:16,className:`text-accent`})}),(0,O.jsxs)(`div`,{className:`mc-text-col`,children:[(0,O.jsx)(`span`,{className:`mc-title`,children:`Appearance`}),(0,O.jsx)(`span`,{className:`mc-subtitle`,children:ve===`light`?`Light Mode`:`Dark Mode`})]})]}),(0,O.jsx)(`span`,{className:`mc-badge-accent`,children:ve===`light`?`Light`:`Dark`})]})]})]}),(0,O.jsxs)(`div`,{className:`mobile-specialty-block`,children:[(0,O.jsxs)(`div`,{className:`mobile-specialty-header-row`,children:[(0,O.jsx)(`span`,{className:`mobile-section-header`,children:`All Sections & Matrix Portals`}),(0,O.jsxs)(`span`,{className:`mobile-count-pill`,children:[Ee.length,` Portals`]})]}),(0,O.jsx)(`div`,{className:`mobile-specialty-grid`,children:Ee.map(t=>{let n=t.icon,r=t.id===`emergencies`,i=t.id===`copyright-policy`,a=t.id===`international`,o=e===t.id;return(0,O.jsxs)(`button`,{className:`mobile-spec-item ${o?`mobile-spec-item-active`:``} ${r?`item-emergency`:i?`item-policy`:a?`item-international`:``}`,onClick:()=>Oe(t),children:[(0,O.jsx)(`div`,{className:`ms-icon-wrap`,children:(0,O.jsx)(n,{size:17})}),(0,O.jsxs)(`div`,{className:`ms-text-wrap`,children:[(0,O.jsx)(`span`,{className:`ms-label`,children:t.label}),(0,O.jsx)(`span`,{className:`ms-badge`,children:t.badge})]})]},t.id)})})]}),(0,O.jsxs)(`div`,{className:`mobile-drawer-footer`,children:[(0,O.jsxs)(`div`,{className:`mdf-brand-row`,children:[(0,O.jsx)(`span`,{className:`mdf-name`,children:`OAKSHOW`}),(0,O.jsx)(`span`,{className:`mdf-dot`,children:`•`}),(0,O.jsx)(`span`,{className:`mdf-tagline`,children:`Shortlisting Everything`})]}),(0,O.jsx)(`p`,{className:`mdf-subtext`,children:`Theatrical records, certified remarks & comprehensive cinema database.`}),(0,O.jsx)(`div`,{className:`mdf-actions`,children:(0,O.jsxs)(`button`,{className:`mdf-policy-btn`,onClick:()=>{v(!1),se(!0)},children:[(0,O.jsx)(ge,{size:14,className:`text-accent`}),(0,O.jsx)(`span`,{children:`DMCA & Copyright Compliance`})]})})]})]})]})]}),(0,O.jsx)(we,{isOpen:ie,onClose:()=>se(!1)}),(0,O.jsx)(`style`,{children:`
        .navbar-root {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 900;
          background: var(--bg-glass-strong);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-subtle);
          transition: all var(--transition-normal);
          padding-top: env(safe-area-inset-top, 0px);
        }
        html[data-theme="dark"] .navbar-root {
          background: rgba(4, 14, 28, 0.98) !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
        }
        .navbar-scrolled {
          background: var(--bg-surface);
          box-shadow: var(--shadow-md);
          border-bottom-color: var(--border-focus);
        }
        html[data-theme="dark"] .navbar-scrolled {
          background: #030813 !important;
          border-bottom-color: rgba(56, 189, 248, 0.25) !important;
        }

        /* Main Navbar layout */
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
          gap: 16px;
        }
        .brand-group {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          user-select: none;
          flex-shrink: 0;
        }
        .brand-icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--logo-cerulean) 0%, var(--logo-navy-deep) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
          transition: transform var(--transition-bounce);
        }
        .brand-favicon-logo {
          width: 120%;
          height: 120%;
          object-fit: contain;
          animation: film-roll-spin 12s linear infinite;
        }
        .brand-group:hover .brand-icon-wrap {
          transform: scale(1.08) rotate(-4deg);
        }
        .brand-text {
          display: flex;
          flex-direction: column;
        }
        .brand-name {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          line-height: 1;
          color: var(--text-heading);
        }
        .brand-accent {
          color: var(--accent-primary);
        }
        .brand-tagline {
          font-size: 0.68rem;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 600;
          margin-top: 2px;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .desktop-nav::-webkit-scrollbar {
          display: none;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          color: var(--text-muted);
          font-size: 0.88rem;
          font-weight: 600;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
          white-space: nowrap;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .nav-link:hover {
          color: var(--accent-primary);
          background: rgba(2, 132, 199, 0.08);
        }
        .nav-link-active {
          color: var(--accent-primary) !important;
          background: rgba(2, 132, 199, 0.14);
          font-weight: 700;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        /* All Sections Dropdown Button */
        .nav-dropdown-wrapper {
          position: relative;
        }
        .nav-sections-trigger-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, rgba(2, 132, 199, 0.12) 0%, rgba(255, 184, 0, 0.12) 100%);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }
        .nav-sections-trigger-btn:hover,
        .nav-sections-trigger-btn.active {
          background: linear-gradient(135deg, var(--logo-cerulean) 0%, var(--logo-navy-deep) 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
          border-color: transparent;
        }
        .chevron-icon {
          transition: transform 0.25s ease;
        }
        .rotate-180 {
          transform: rotate(180deg);
        }

        /* 13-SECTION MEGA DROPDOWN PANEL */
        .top-sections-dropdown-menu {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 680px;
          max-width: 95vw;
          border-radius: var(--radius-xl);
          background: var(--bg-surface);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-lg);
          z-index: 1000;
          overflow: hidden;
          padding: 0;
        }
        .dropdown-menu-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: var(--bg-surface-elevated);
          border-bottom: 1px solid var(--border-subtle);
        }
        .dm-title-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .dm-title-group h4 {
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--text-heading);
          margin: 0;
        }
        .dm-title-group span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .dm-count-badge {
          font-size: 0.72rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--accent-primary);
          color: #ffffff;
        }
        .dropdown-sections-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          padding: 16px;
          max-height: 480px;
          overflow-y: auto;
        }
        .dropdown-section-item {
          display: flex;
          gap: 12px;
          padding: 12px 14px;
          border-radius: var(--radius-lg);
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .dropdown-section-item:hover {
          background: var(--bg-surface-elevated);
          border-color: var(--accent-primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-sm);
        }
        .item-emergency:hover {
          background: rgba(225, 29, 72, 0.08);
          border-color: var(--accent-red);
        }
        .item-policy:hover {
          background: rgba(2, 132, 199, 0.08);
          border-color: var(--accent-primary);
        }
        .item-international:hover {
          background: rgba(124, 58, 237, 0.08);
          border-color: var(--accent-purple);
        }
        .ds-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }
        .dropdown-section-item:hover .ds-icon-wrap {
          background: var(--accent-primary);
          color: #ffffff;
        }
        .item-emergency .ds-icon-wrap {
          color: var(--accent-red);
        }
        .item-emergency:hover .ds-icon-wrap {
          background: var(--accent-red);
          color: #ffffff;
        }
        .item-international .ds-icon-wrap {
          color: var(--accent-purple);
        }
        .item-international:hover .ds-icon-wrap {
          background: var(--accent-purple);
          color: #ffffff;
        }
        .ds-info {
          flex-grow: 1;
        }
        .ds-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 3px;
        }
        .ds-title {
          font-size: 0.88rem;
          font-weight: 800;
          color: var(--text-heading);
        }
        .ds-badge {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: var(--radius-full);
          background: var(--bg-surface-elevated);
          color: var(--text-muted);
        }
        .ds-desc {
          font-size: 0.74rem;
          color: var(--text-muted);
          line-height: 1.35;
          margin: 0;
        }
        .dropdown-menu-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 20px;
          background: var(--bg-surface-elevated);
          border-top: 1px solid var(--border-subtle);
          font-size: 0.74rem;
          color: var(--text-dim);
        }
        .dm-close-btn {
          background: transparent;
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
          padding: 4px 10px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-size: 0.72rem;
          font-weight: 700;
        }
        .dm-close-btn:hover {
          color: var(--text-main);
          border-color: var(--border-focus);
        }

        /* Search & Actions */
        .search-trigger-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .search-trigger-btn:hover {
          background: var(--bg-surface);
          border-color: var(--accent-primary);
          color: var(--text-main);
          box-shadow: var(--shadow-sm);
        }
        .search-placeholder {
          display: none;
        }
        @media (min-width: 1200px) {
          .search-placeholder {
            display: inline;
          }
        }
        .search-kbd {
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          padding: 1px 5px;
          border-radius: 4px;
          font-size: 0.7rem;
          color: var(--text-dim);
        }

        /* Theme Toggle Button */
        .theme-toggle-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .theme-toggle-btn:hover {
          background: rgba(2, 132, 199, 0.12);
          border-color: var(--accent-primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-sm);
        }
        .text-accent {
          color: var(--accent-primary);
        }

        .bookmarks-btn {
          position: relative;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .bookmarks-btn:hover {
          color: var(--accent-gold);
          border-color: var(--accent-gold);
          background: rgba(217, 119, 6, 0.1);
          transform: translateY(-2px);
        }
        .bookmark-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: var(--accent-gold);
          color: #ffffff;
          font-size: 0.7rem;
          font-weight: 800;
          width: 18px;
          height: 18px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
        .mobile-only-control {
          display: none !important;
        }

        /* Rotten Tomatoes Mobile Header Hamburger Button (Left-aligned) */
        .mobile-header-hamburger-btn {
          display: none;
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          cursor: pointer;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          padding: 0;
          flex-shrink: 0;
        }
        .mobile-header-hamburger-btn:hover,
        .mobile-header-hamburger-btn:active {
          background: var(--bg-surface);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .mobile-toggle-btn {
          display: none;
        }

        /* Mobile Header Breakpoint (Rotten Tomatoes layout <= 1080px): Left Hamburger, Centered Logo, Right Search & Profile */
        @media (max-width: 1080px) {
          .navbar-root {
            height: 56px;
          }
          .navbar-container {
            height: 56px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            position: relative !important;
            padding: 0 12px !important;
            gap: 0 !important;
          }
          .mobile-only-control {
            display: flex !important;
          }
          .mobile-header-hamburger-btn {
            display: flex !important;
            order: 1;
            z-index: 2;
          }
          .navbar-container > .brand-group {
            order: 2;
            position: absolute !important;
            left: 50% !important;
            top: 50% !important;
            transform: translate(-50%, -50%) !important;
            margin: 0 !important;
            gap: 8px !important;
            z-index: 1;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .navbar-container > .brand-group .brand-icon-wrap {
            width: 32px !important;
            height: 32px !important;
          }
          .navbar-container > .brand-group .brand-favicon-logo {
            width: 120% !important;
            height: 120% !important;
          }
          .navbar-container > .brand-group .brand-name {
            font-size: 1.18rem !important;
          }
          .navbar-container > .brand-group .brand-tagline {
            display: none !important;
          }

          /* Ensure Drawer Header & Footer logos are completely unaffected */
          .mobile-nav-sheet-header .brand-group,
          footer .brand-group,
          .footer-root .brand-group {
            position: static !important;
            transform: none !important;
            left: auto !important;
            top: auto !important;
            margin: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: flex-start !important;
            z-index: auto !important;
          }
          .mobile-nav-sheet-header .brand-icon-wrap {
            width: 36px !important;
            height: 36px !important;
          }
          .mobile-nav-sheet-header .brand-favicon-logo {
            width: 120% !important;
            height: 120% !important;
          }
          .mobile-nav-sheet-header .brand-name {
            font-size: 1.25rem !important;
          }
          .mobile-nav-sheet-header .brand-tagline {
            display: block !important;
            font-size: 0.65rem !important;
          }
          .desktop-nav {
            display: none !important;
          }
          .desktop-only-control {
            display: none !important;
          }
          .nav-dropdown-wrapper {
            display: none !important;
          }
          .nav-actions {
            order: 3;
            display: flex !important;
            align-items: center;
            gap: 8px !important;
            margin-left: auto;
            z-index: 2;
          }
          .search-placeholder,
          .search-kbd {
            display: none !important;
          }
          .search-trigger-btn {
            width: 38px !important;
            height: 38px !important;
            padding: 0 !important;
            justify-content: center !important;
            border-radius: var(--radius-md) !important;
          }
          .user-nav-control {
            display: flex !important;
          }
          .user-signin-btn {
            width: 38px !important;
            height: 38px !important;
            padding: 0 !important;
            justify-content: center !important;
            border-radius: var(--radius-md) !important;
          }
          .user-profile-pill {
            padding: 2px !important;
            border-radius: var(--radius-md) !important;
            border: 1px solid var(--border-subtle) !important;
          }
          .user-nav-avatar,
          .user-nav-letter {
            width: 32px !important;
            height: 32px !important;
          }
          .user-nav-menu {
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            min-width: 210px;
          }
          /* Hide underlying navbar items when mobile drawer is expanded to prevent bleed-through */
          .navbar-root.drawer-is-open .navbar-container {
            opacity: 0;
            pointer-events: none;
            visibility: hidden;
          }
        }

        /* ==========================================================================
           IMDb-STYLE MOBILE NAVIGATION OVERLAY & SLIDE-DOWN DRAWER
           Optimized for mobile viewing with fluid motion, no page layout shifts.
           ========================================================================== */
        .mobile-nav-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999 !important;
          display: none;
          flex-direction: column;
          justify-content: flex-start;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mobile-nav-overlay.is-open {
          display: flex !important;
          pointer-events: auto;
          opacity: 1;
          visibility: visible;
        }

        /* Backdrop with rich blur */
        .mobile-nav-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 1;
          transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Sliding Sheet */
        .mobile-nav-sheet {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          width: 100%;
          max-height: 90vh;
          max-height: 90dvh;
          background: var(--bg-surface);
          border-bottom-left-radius: 24px;
          border-bottom-right-radius: 24px;
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: 0 24px 48px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px var(--border-subtle);
          transform: translateY(-100%);
          transition: transform 0.36s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }
        .mobile-nav-overlay.is-open .mobile-nav-sheet {
          transform: translateY(0);
        }

        /* Sheet Top Header */
        .mobile-nav-sheet-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          background: var(--bg-surface-elevated);
          border-bottom: 1px solid var(--border-subtle);
          flex-shrink: 0;
        }
        .mobile-nav-close-btn {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-full);
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .mobile-nav-close-btn:hover,
        .mobile-nav-close-btn:active {
          background: var(--accent-primary);
          color: #ffffff;
          transform: scale(1.06);
          border-color: transparent;
        }

        /* Search Pill inside Drawer */
        .mobile-nav-search-wrap {
          padding: 12px 20px 8px;
          background: var(--bg-surface);
          flex-shrink: 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }
        .mobile-drawer-search-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-size: 0.84rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }
        .mobile-drawer-search-btn:hover,
        .mobile-drawer-search-btn:active {
          border-color: var(--accent-primary);
          background: var(--bg-primary);
          color: var(--text-main);
          box-shadow: 0 4px 12px rgba(2, 132, 199, 0.15);
        }
        .search-pill-icon {
          flex-shrink: 0;
        }
        .search-pill-text {
          flex-grow: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .search-pill-action {
          font-size: 0.72rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: rgba(2, 132, 199, 0.15);
          color: var(--accent-primary);
          flex-shrink: 0;
        }

        /* Scroll Area with iOS-grade touch scrolling */
        .mobile-nav-scroll-area {
          flex: 1 1 auto;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          padding-bottom: 24px;
        }
        .mobile-nav-scroll-area::-webkit-scrollbar {
          width: 4px;
        }
        .mobile-nav-scroll-area::-webkit-scrollbar-thumb {
          background: var(--border-subtle);
          border-radius: 4px;
        }

        /* Section 1: Main Channels */
        .mobile-primary-nav-block {
          padding: 16px 20px 14px;
          border-bottom: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.012);
        }
        .mobile-section-header-wrap {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .mobile-section-header {
          display: block;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-primary);
        }
        .mobile-count-pill {
          font-size: 0.68rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--bg-surface-elevated);
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
        }
        .mobile-primary-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .mobile-primary-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          font-size: 0.86rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
          position: relative;
        }
        .mobile-primary-item:hover,
        .mobile-primary-item-active {
          background: rgba(2, 132, 199, 0.12) !important;
          border-color: var(--accent-primary) !important;
          color: var(--accent-primary) !important;
        }
        .mpi-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }
        .mobile-primary-item:hover .mpi-icon-wrap,
        .mobile-primary-item-active .mpi-icon-wrap {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: transparent;
        }
        .mpi-label {
          flex-grow: 1;
          font-size: 0.84rem;
          font-weight: 700;
        }
        .mpi-active-indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-primary);
          box-shadow: 0 0 8px var(--accent-primary);
        }

        /* Section 2: Quick Preferences */
        .mobile-quick-functions-block {
          padding: 14px 20px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .mobile-controls-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .mobile-control-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .mobile-control-card:hover,
        .mobile-control-card:active {
          border-color: var(--accent-primary);
          background: var(--bg-surface);
          transform: translateY(-1px);
        }
        .mc-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .mc-icon-pill {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .mc-icon-gold {
          background: rgba(217, 119, 6, 0.15);
          color: var(--accent-gold);
          border: 1px solid rgba(217, 119, 6, 0.3);
        }
        .mc-icon-theme {
          background: rgba(2, 132, 199, 0.15);
          color: var(--accent-primary);
          border: 1px solid rgba(2, 132, 199, 0.3);
        }
        .mc-text-col {
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .mc-title {
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--text-heading);
          line-height: 1.2;
        }
        .mc-subtitle {
          font-size: 0.68rem;
          color: var(--text-muted);
        }
        .mc-badge-gold {
          font-size: 0.7rem;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: var(--radius-full);
          background: rgba(217, 119, 6, 0.18);
          color: var(--accent-gold);
          border: 1px solid rgba(217, 119, 6, 0.35);
        }
        .mc-badge-accent {
          font-size: 0.7rem;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: var(--radius-full);
          background: rgba(2, 132, 199, 0.18);
          color: var(--accent-primary);
          border: 1px solid rgba(2, 132, 199, 0.35);
        }

        /* Section 3: All 13 Specialty Matrix Portals */
        .mobile-specialty-block {
          padding: 16px 20px 20px;
        }
        .mobile-specialty-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .mobile-specialty-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .mobile-spec-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 11px;
          border-radius: var(--radius-md);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-heading);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }
        .mobile-spec-item:hover,
        .mobile-spec-item:active,
        .mobile-spec-item-active {
          background: var(--bg-surface) !important;
          border-color: var(--accent-primary) !important;
          box-shadow: var(--shadow-sm);
        }
        .item-emergency:hover,
        .item-emergency:active {
          border-color: var(--accent-red) !important;
          background: rgba(225, 29, 72, 0.08) !important;
        }
        .item-international:hover,
        .item-international:active {
          border-color: var(--accent-purple) !important;
          background: rgba(124, 58, 237, 0.08) !important;
        }
        .ms-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }
        .mobile-spec-item:hover .ms-icon-wrap,
        .mobile-spec-item-active .ms-icon-wrap {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: transparent;
        }
        .item-emergency .ms-icon-wrap {
          color: var(--accent-red);
        }
        .item-emergency:hover .ms-icon-wrap {
          background: var(--accent-red);
          color: #ffffff;
        }
        .item-international .ms-icon-wrap {
          color: var(--accent-purple);
        }
        .item-international:hover .ms-icon-wrap {
          background: var(--accent-purple);
          color: #ffffff;
        }
        .ms-text-wrap {
          display: flex;
          flex-direction: column;
          gap: 1px;
          overflow: hidden;
        }
        .ms-label {
          font-size: 0.81rem;
          font-weight: 700;
          color: var(--text-heading);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        .ms-badge {
          font-size: 0.65rem;
          color: var(--text-muted);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        /* Footer in Mobile Drawer */
        .mobile-drawer-footer {
          padding: 16px 20px;
          background: var(--bg-surface-elevated);
          border-top: 1px solid var(--border-subtle);
          text-align: center;
        }
        .mdf-brand-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 800;
          color: var(--text-heading);
          margin-bottom: 4px;
        }
        .mdf-dot {
          color: var(--accent-primary);
        }
        .mdf-tagline {
          font-size: 0.72rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        .mdf-subtext {
          font-size: 0.72rem;
          color: var(--text-dim);
          line-height: 1.4;
          margin: 0 0 10px;
        }
        .mdf-actions {
          display: flex;
          justify-content: center;
        }
        .mdf-policy-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          color: var(--text-muted);
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .mdf-policy-btn:hover {
          color: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        /* User Profile & Auth Nav Controls */
        .user-signin-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          background: rgba(2, 132, 199, 0.1);
          border: 1px solid rgba(2, 132, 199, 0.28);
          color: var(--accent-primary);
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .user-signin-btn:hover {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
          transform: translateY(-1px);
        }

        .user-profile-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 4px 10px 4px 4px;
          border-radius: var(--radius-full);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          color: var(--text-main);
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .user-profile-pill:hover {
          border-color: var(--accent-primary);
          background: var(--bg-surface);
        }

        .user-nav-avatar {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          object-fit: cover;
        }

        .user-nav-letter {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--accent-primary);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-nav-menu {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 240px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 10px;
          box-shadow: var(--shadow-lg);
          z-index: 1000;
        }

        .unm-user-info {
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .unm-name {
          font-size: 0.88rem;
          color: var(--text-heading);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .unm-email {
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .unm-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: 6px 0;
        }

        .unm-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 10px;
          border-radius: var(--radius-md);
          background: none;
          border: none;
          color: var(--text-main);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .unm-item:hover {
          background: var(--bg-surface-elevated);
          color: var(--accent-primary);
        }

        .unm-logout {
          color: var(--accent-red);
        }

        .unm-logout:hover {
          background: rgba(225, 29, 72, 0.08);
          color: var(--accent-red);
        }

        /* Mobile Auth Drawer */
        .mobile-user-auth-section {
          margin-bottom: 20px;
        }

        .mobile-auth-cta-btn {
          width: 100%;
          padding: 12px 18px;
          border-radius: var(--radius-md);
          font-size: 0.92rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .mobile-user-profile-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          border-radius: var(--radius-md);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          gap: 12px;
        }

        .mup-left {
          display: flex;
          align-items: center;
          gap: 10px;
          overflow: hidden;
        }

        .mup-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .mup-letter {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--accent-primary);
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .mup-details {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .mup-details strong {
          font-size: 0.88rem;
          color: var(--text-heading);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mup-details span {
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mup-signout-btn {
          flex-shrink: 0;
          font-size: 0.78rem;
          padding: 6px 10px;
        }

        @media (min-width: 1081px) {
          .mobile-nav-overlay {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          .mobile-primary-grid,
          .mobile-controls-row,
          .mobile-specialty-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 680px) {
          .top-sections-dropdown-menu {
            width: 95vw;
            right: -10px;
          }
          .dropdown-sections-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}var Te={MUST_WATCH:{key:`must-watch`,title:`Shielded / Must Watch`,shortLabel:`Must Watch`,range:`80% – 100%`,minPercentage:80,maxPercentage:100,icon:`/pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png`,badgeClass:`verdict-must-watch`,color:`#ffb800`,meaning:`Shielded/Must Watch, OakShow gives this verdict to every movies/series/games/books which were able to get a minimum of 80% of the maximum ratings. By giving this verdict OakShow is saying that anyone could watch/read/play and enjoy it.`},SAFE_TO_WATCH:{key:`safe-to-watch`,title:`Safe To Watch`,shortLabel:`Safe to Watch`,range:`60% – 79%`,minPercentage:60,maxPercentage:79,icon:`/pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-safe.png`,badgeClass:`verdict-safe`,color:`#00d26a`,meaning:`Safe To Watch, Every movies/series/games/books which falls under the category of acquiring 60% to 79% of the total ratings will get this verdict. Giving this verdict OakShow says that you can watch/read/play it without fear but not everyone might be able to enjoy it to the core.`},ABOVE_AVERAGE:{key:`above-average`,title:`Average / Above Average`,shortLabel:`Above Average`,range:`50% – 59%`,minPercentage:50,maxPercentage:59,icon:`/pics/RatingSiteLogos/OakShowCertificates/oakshow-says-this-one-is-above-average.png`,badgeClass:`verdict-above`,color:`#38bdf8`,meaning:`Average/Above Average, Movies/Series/Games/Books with a minimum of 50% to 59% gets this verdict, and they probably are 1 time watchers/readers.`},WATCH_AT_RISK:{key:`watch-at-risk`,title:`Watch it at Your Risk`,shortLabel:`Watch at Risk`,range:`0% – 49%`,minPercentage:0,maxPercentage:49,icon:`/pics/RatingSiteLogos/OakShowCertificates/oakshow-says-to-watch-it-at-your-own-risk.png`,badgeClass:`verdict-risk`,color:`#ff4d58`,meaning:`Watch it at Your Risk, Those which scores 49% and below gets this verdict.`}},Ee=[Te.MUST_WATCH,Te.SAFE_TO_WATCH,Te.ABOVE_AVERAGE,Te.WATCH_AT_RISK];function De(e){if(e==null)return 75;if(typeof e==`number`)return e<=5?e/5*100:e<=10?e/10*100:Math.min(100,Math.max(0,e));let t=e.toString().trim();if(t.includes(`%`)){let e=parseFloat(t);return isNaN(e)?75:Math.min(100,Math.max(0,e))}if(t.includes(`/10`)){let e=parseFloat(t.split(`/`)[0])||7;return Math.min(100,Math.max(0,e/10*100))}if(t.includes(`/5`)){let e=parseFloat(t.split(`/`)[0])||3.5;return Math.min(100,Math.max(0,e/5*100))}if(t.includes(`/100`)){let e=parseFloat(t.split(`/`)[0])||70;return Math.min(100,Math.max(0,e))}let n=parseFloat(t);return isNaN(n)?75:n<=5?n/5*100:n<=10?n/10*100:Math.min(100,Math.max(0,n))}function Oe(e){if(!e)return Te.SAFE_TO_WATCH;if(typeof e==`string`){let t=e.toLowerCase().trim();if(t.includes(`must`)||t.includes(`shield`))return Te.MUST_WATCH;if(t.includes(`safe`))return Te.SAFE_TO_WATCH;if(t.includes(`above`)||t.includes(`average`)&&!t.includes(`safe`)&&!t.includes(`risk`))return Te.ABOVE_AVERAGE;if(t.includes(`risk`))return Te.WATCH_AT_RISK}let t=De(e);return t>=80?Te.MUST_WATCH:t>=60?Te.SAFE_TO_WATCH:t>=50?Te.ABOVE_AVERAGE:Te.WATCH_AT_RISK}var ke=[{match:/roger\s*ebert/i,name:`Roger Ebert`},{match:/common\s*[sa]ense\s*media|commonsense/i,name:`Common Sense Media`},{match:/rolling\s*stone|rollingstone/i,name:`Rolling Stone`},{match:/den\s*of\s*geek|denofgeek/i,name:`Den of Geek`},{match:/digital\s*spy/i,name:`Digital Spy`},{match:/deccan\s*chronicle|deccanchronicle/i,name:`Deccan Chronicle`},{match:/news\s*18|news18/i,name:`News18`},{match:/book\s*my\s*show|bookmyshow/i,name:`BookMyShow`},{match:/independent(\.ie)?|indipendent/i,name:`The Independent`},{match:/telegraph/i,name:`The Telegraph`},{match:/the\s*guardian|guardian/i,name:`The Guardian`},{match:/the\s*indian\s*express|indian\s*express/i,name:`The Indian Express`},{match:/times\s*of\s*india/i,name:`Times of India`},{match:/hindustan\s*times/i,name:`Hindustan Times`},{match:/india\s*today/i,name:`India Today`},{match:/bollywood\s*hungama/i,name:`Bollywood Hungama`},{match:/firstpost/i,name:`Firstpost`},{match:/ndtv/i,name:`NDTV`},{match:/rediff/i,name:`Rediff`},{match:/behindwoods/i,name:`Behindwoods`},{match:/times\s*now/i,name:`Times Now`},{match:/mid[\s-]*day/i,name:`Mid-Day`},{match:/dna\s*india/i,name:`DNA India`},{match:/\bnme\b/i,name:`NME`},{match:/\bvox\b/i,name:`Vox`},{match:/\bew\b|entertainment\s*weekly/i,name:`Entertainment Weekly`},{match:/\bign\b/i,name:`IGN`},{match:/indiewire/i,name:`IndieWire`},{match:/slashfilm/i,name:`SlashFilm`},{match:/avclub/i,name:`The A.V. Club`},{match:/empireonline|empire/i,name:`Empire`},{match:/screenrant/i,name:`Screen Rant`},{match:/cinemablend/i,name:`CinemaBlend`},{match:/tribute/i,name:`Tribute.ca`},{match:/kidzworld/i,name:`Kidzworld`},{match:/letterboxd/i,name:`Letterboxd`},{match:/koimoi/i,name:`Koimoi`},{match:/123telugu/i,name:`123telugu`},{match:/mirchi9/i,name:`Mirchi9`},{match:/telugu360/i,name:`Telugu360`},{match:/pocketgamer/i,name:`Pocket Gamer`},{match:/goodreads/i,name:`Goodreads`},{match:/tvguide/i,name:`TV Guide`},{match:/tv\.com/i,name:`TV.com`},{match:/rotten\s*tomatoes/i,name:`Rotten Tomatoes`},{match:/metacritic/i,name:`Metacritic`},{match:/imdb/i,name:`IMDb`},{match:/oakshow/i,name:`OakShow`}];function Ae(e){if(!e)return e;for(let t of ke)if(t.match.test(e))return t.name;return e.replace(/^\W+/,``).trim()}function A(e){if(!e||typeof e!=`string`)return``;let t=e.replace(/^[/\\]+/,``),n=Math.max(t.lastIndexOf(`/`),t.lastIndexOf(`\\`));return n===-1?``:t.substring(0,n)}function je(e){if(!e)return``;if(e.folder)return e.folder.replace(/^[/\\]+/,``).replace(/[/\\]+$/,``);if(e.poster){let t=A(e.poster);if(t)return t}return e.type===`series`||e.episodes?`pics/Serieses/${e.slug||e.id}`:e.type===`book`||e.author?`pics/Books/${(e.moreLink||e.id||``).replace(/\.html$/,``)}`:e.type===`game`?`pics/Games/${(e.moreLink||e.id||``).replace(/\.html$/,``)}`:e.id?`pics/Films/${e.id}`:``}function Me(e){if(!e)return`/favicon.png`;if(e.poster&&/(?:^|[/\\])1\.(?:jpg|jpeg|png)$/i.test(e.poster))return e.poster.startsWith(`/`)?e.poster:`/${e.poster}`;if(Array.isArray(e.gallery)){let t=e.gallery.find(e=>e.src&&/(?:^|[/\\])1\.(?:jpg|jpeg|png)$/i.test(e.src));if(t)return t.src.startsWith(`/`)?t.src:`/${t.src}`}let t=je(e);return t?`/${t}/1.jpg`:e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:`/favicon.png`}function j(e){if(!e)return``;if(e.banner&&/(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(e.banner))return e.banner.startsWith(`/`)?e.banner:`/${e.banner}`;if(Array.isArray(e.gallery)){let t=e.gallery.find(e=>e.src&&/(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(e.src));if(t)return t.src.startsWith(`/`)?t.src:`/${t.src}`}let t=je(e);return t?`/${t}/2.jpg`:e.banner?e.banner.startsWith(`/`)?e.banner:`/${e.banner}`:e.poster?e.poster.startsWith(`/`)?e.poster:`/${e.poster}`:``}function Ne(e){if(!e)return`${window.location.origin}/favicon.png`;let t=``;if(e.poster&&/(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(e.poster))t=e.poster;else if(Array.isArray(e.gallery)){let n=e.gallery.find(e=>e.src&&/(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(e.src));n&&(t=n.src)}if(!t){let n=je(e);n?t=`${n}/2.jpg`:e.poster&&(t=e.poster)}if(!t)return`${window.location.origin}/favicon.png`;let n=t.startsWith(`/`)?t:`/${t}`;return`${window.location.origin}${n}`}function Pe(e,t=``){let n=window.location.origin;return e?e.filename?`${n}/${e.filename.replace(/^\/+/,``)}`:e.slug?`${n}/${e.slug.replace(/^\/+/,``)}.html`:e.id?`${n}/${e.id.replace(/^\/+/,``)}.html`:n:t?`${n}/${t.replace(/^\/+/,``)}`:n}function Fe(e,t=null){let n=e.currentTarget||e.target;if(!n)return;n.style.opacity=`1`;let r=n.src||``;if(!n.dataset.triedCdn&&!r.includes(`cdn.jsdelivr.net`)){n.dataset.triedCdn=`true`;try{let e=new URL(r,window.location.origin).pathname.replace(/^\/+/,``);if(e.startsWith(`pics/`)){n.src=`https://cdn.jsdelivr.net/gh/jithinjprasad/OakShow@main/public/${e}`;return}}catch{}}if(r.endsWith(`/1.jpg`)){n.src=r.replace(/\/1\.jpg$/,`/1.JPG`);return}if(r.endsWith(`/1.JPG`)){n.src=r.replace(/\/1\.JPG$/,`/2.jpg`);return}if(r.endsWith(`/2.jpg`)){n.src=r.replace(/\/2\.jpg$/,`/2.JPG`);return}if(!n.dataset.triedFallback&&t){n.dataset.triedFallback=`true`;let e=t.startsWith(`/`)?t:`/${t}`;if(!r.endsWith(e)){n.src=e;return}}r.endsWith(`/favicon.png`)||(n.src=`/favicon.png`)}var Ie={bookmyshow:`/pics/BookngWebSiteLogos/book-my-show.png`,"book my show":`/pics/BookngWebSiteLogos/book-my-show.png`,district:`/pics/BookngWebSiteLogos/district.png`,"district app":`/pics/BookngWebSiteLogos/district.png`,paytm:`/pics/BookngWebSiteLogos/paytm.png`,"paytm insider":`/pics/BookngWebSiteLogos/district.png`,insider:`/pics/BookngWebSiteLogos/district.png`,pvr:`/pics/BookngWebSiteLogos/pvr.png`,"pvr cinemas":`/pics/BookngWebSiteLogos/pvr.png`,cinepolis:`/pics/BookngWebSiteLogos/cinepolisindia.png`,cinepolisindia:`/pics/BookngWebSiteLogos/cinepolisindia.png`,fandango:`/pics/BookngWebSiteLogos/fandango.png`,ticketnew:`/pics/BookngWebSiteLogos/ticket-new.png`,"ticket new":`/pics/BookngWebSiteLogos/ticket-new.png`,cineworld:`/pics/BookngWebSiteLogos/cineworld.png`,odeon:`/pics/BookngWebSiteLogos/odeon.png`,eventbrite:`/pics/BookngWebSiteLogos/eventbrite.png`,movietickets:`/pics/BookngWebSiteLogos/movie-tickets.png`},Le={netflix:`/pics/WatchOnline/netflix.png`,"amazon prime":`/pics/WatchOnline/amazon-prime.png`,"prime video":`/pics/WatchOnline/amazon-prime.png`,amazon:`/pics/WatchOnline/amazon-prime.png`,hotstar:`/pics/WatchOnline/hotstar.png`,disney:`/pics/WatchOnline/hotstar.png`,"disney+ hotstar":`/pics/WatchOnline/hotstar.png`,apple:`/pics/WatchOnline/apple.png`,"apple tv":`/pics/WatchOnline/apple.png`,itunes:`/pics/WatchOnline/apple.png`,"hbo max":`/pics/WatchOnline/hbo-max.png`,hbo:`/pics/WatchOnline/hbo-max.png`,max:`/pics/WatchOnline/hbo-max.png`,hulu:`/pics/WatchOnline/hulu.png`,youtube:`/pics/WatchOnline/youtube.png`,"youtube movies":`/pics/WatchOnline/youtube.png`,zee5:`/pics/WatchOnline/zee5.png`,sonyliv:`/pics/WatchOnline/sony-liv.png`,"sony liv":`/pics/WatchOnline/sony-liv.png`,aha:`/pics/WatchOnline/aha.png`,"sun nxt":`/pics/WatchOnline/sun-nxt.png`,sunnxt:`/pics/WatchOnline/sun-nxt.png`,voot:`/pics/WatchOnline/voot.png`,jiocinema:`/pics/WatchOnline/voot.png`,"jio cinema":`/pics/WatchOnline/voot.png`,jiosaavn:`/pics/WatchOnline/hotstar.png`,"jio saavn":`/pics/WatchOnline/hotstar.png`,saavn:`/pics/WatchOnline/hotstar.png`,"mx player":`/pics/WatchOnline/mx-player.png`,mxplayer:`/pics/WatchOnline/mx-player.png`,"airtel xstream":`/pics/WatchOnline/airtel-xstream.png`,airtel:`/pics/WatchOnline/airtel-xstream.png`,altbalaji:`/pics/WatchOnline/alt-balaji.png`,"alt balaji":`/pics/WatchOnline/alt-balaji.png`,"eros now":`/pics/WatchOnline/eros-now.png`,erosnow:`/pics/WatchOnline/eros-now.png`,"google play":`/pics/WatchOnline/google-play.png`,"adult swim":`/pics/WatchOnline/adult-swim.png`,"cw tv":`/pics/WatchOnline/cw-tv.png`,"the cw":`/pics/WatchOnline/cw-tv.png`,ullu:`/pics/WatchOnline/ullu.png`,kooku:`/pics/WatchOnline/kooku.png`,reddit:`/pics/WatchOnline/reddit.png`};function Re(e){if(!e)return{provider:`Ticketing Partner`,icon:null,themeClass:`bp-theme-emerald`};let t=(e.provider||``).trim(),n=t.toLowerCase(),r=t,i=`bp-theme-emerald`;/district\s*app|district/i.test(t)?(r=`District App`,i=`bp-theme-cyan`):/paytm\s*insider/i.test(t)?(r=`District (Paytm Insider)`,i=`bp-theme-cyan`):/book\s*my\s*show/i.test(t)?(r=`BookMyShow`,i=`bp-theme-red`):/pvr/i.test(t)?(r=`PVR Cinemas`,i=`bp-theme-gold`):/cinepolis/i.test(t)?(r=`Cinepolis`,i=`bp-theme-blue`):/paytm/i.test(t)?(r=`Paytm`,i=`bp-theme-cyan`):/fandango/i.test(t)?(r=`Fandango`,i=`bp-theme-orange`):/ticket\s*new/i.test(t)?(r=`TicketNew`,i=`bp-theme-purple`):/cineworld/i.test(t)?(r=`Cineworld`,i=`bp-theme-orange`):/odeon/i.test(t)?(r=`ODEON`,i=`bp-theme-cyan`):/eventbrite/i.test(t)&&(r=`Eventbrite`,i=`bp-theme-orange`);let a=null,o=Object.keys(Ie).find(e=>n.includes(e));return o?a=Ie[o]:e.icon&&e.icon.trim()&&!e.icon.includes(`hbo-max`)&&!e.icon.includes(`firstpost`)&&(a=e.icon.startsWith(`/`)?e.icon:`/${e.icon}`),{provider:r,icon:a,themeClass:i}}function ze(e){if(!e)return{provider:`OTT Streaming`,icon:null};let t=(e.provider||e.platform||``).trim(),n=t.toLowerCase(),r=t;/netflix/i.test(t)?r=`Netflix`:/amazon|prime\s*video/i.test(t)?r=`Amazon Prime Video`:/disney|hotstar/i.test(t)?r=`Disney+ Hotstar`:/apple\s*tv|itunes/i.test(t)?r=`Apple TV`:/hbo|max/i.test(t)?r=`HBO Max`:/hulu/i.test(t)?r=`Hulu`:/youtube/i.test(t)?r=`YouTube Movies`:/zee5/i.test(t)?r=`ZEE5`:/sony\s*liv|sonyliv/i.test(t)?r=`SonyLIV`:/aha/i.test(t)?r=`Aha`:/sun\s*nxt|sunnxt/i.test(t)?r=`Sun NXT`:/voot/i.test(t)?r=`Voot`:/jiocinema|jio\s*cinema/i.test(t)?r=`JioCinema`:/jio\s*saavn|saavn/i.test(t)?r=`JioSaavn`:/spotify/i.test(t)?r=`Spotify`:/gaana/i.test(t)?r=`Gaana`:/wynk/i.test(t)?r=`Wynk Music`:/mx\s*player|mxplayer/i.test(t)?r=`MX Player`:/airtel/i.test(t)?r=`Airtel Xstream`:/alt\s*balaji|altbalaji/i.test(t)?r=`ALTBalaji`:/eros\s*now|erosnow/i.test(t)?r=`Eros Now`:/google\s*play/i.test(t)?r=`Google Play Movies`:/adult\s*swim/i.test(t)?r=`Adult Swim`:/cw\s*tv|the\s*cw/i.test(t)?r=`The CW`:/ullu/i.test(t)?r=`ULLU Originals`:/kooku/i.test(t)?r=`Kooku`:/book\s*my\s*show|bms/i.test(t)?r=`BookMyShow Stream`:/crunchyroll/i.test(t)?r=`Crunchyroll`:/reddit/i.test(t)&&(r=`Reddit`);let i=null,a=Object.keys(Le).find(e=>n.includes(e));if(a)i=Le[a];else if(e.icon&&e.icon.trim()){let t=e.icon.replace(`hot-star.png`,`hotstar.png`).replace(`you-tube.png`,`youtube.png`);i=t.startsWith(`/`)?t:`/${t}`}return{provider:r,icon:i}}function Be(e){if(!e)return``;if(typeof e==`string`){let t=e.match(/(?:embed\/|v=|youtu\.be\/|\/v\/|\/e\/|watch\?v=|\?v=)([a-zA-Z0-9_-]{11})/i);return t?t[1]:``}if(e.youtubeId)return e.youtubeId;let t=(e.embedUrl||e.url||``).match(/(?:embed\/|v=|youtu\.be\/|\/v\/|\/e\/|watch\?v=|\?v=)([a-zA-Z0-9_-]{11})/i);return t?t[1]:``}function Ve({movies:e,onSelectMovie:t,onPlayTrailer:n}){let r=D.useMemo(()=>{if(!e||e.length===0)return[];let t=[],n=t.map(t=>e.find(e=>e.id===t)).filter(Boolean),r=[...e].filter(e=>e.poster&&e.ratings&&e.ratings.length>0&&!t.includes(e.id)).sort((e,t)=>{let n=parseInt(e.year||`0`,10),r=parseInt(t.year||`0`,10);if(r!==n)return r-n;let i=new Date(e.releaseDate||`1970-01-01`).getTime()||0;return(new Date(t.releaseDate||`1970-01-01`).getTime()||0)-i});return[...n,...r].slice(0,10)},[e]),[i,a]=(0,D.useState)(0);if((0,D.useEffect)(()=>{if(r.length<=1)return;let e=setInterval(()=>{a(e=>(e+1)%r.length)},7e3);return()=>clearInterval(e)},[r.length]),!r||r.length===0)return null;let o=r[i],s=o.ratings?.find(e=>e.source===`OakShow`)?.score,c=o.ratings?.find(e=>e.source===`IMDb`)?.score,l=o.ratings?.find(e=>e.source===`Rotten Tomatoes`)?.score,u=o.ratings?.find(e=>e.source===`Metacritic`)?.score,d=Ne(o);return(0,O.jsxs)(`div`,{className:`hero-spotlight-root`,children:[(0,O.jsx)(`div`,{className:`hero-backdrop`,style:{backgroundImage:`url(${d})`},children:(0,O.jsx)(`div`,{className:`hero-gradient-overlay`})}),(0,O.jsxs)(`div`,{className:`container hero-content-container`,children:[(0,O.jsxs)(`div`,{className:`hero-badge-row`,children:[(0,O.jsxs)(`span`,{className:`badge badge-gold`,children:[(0,O.jsx)(T,{size:13}),o.status===`upcoming`?`UPCOMING PREMIERE`:`LATEST RELEASE`]}),o.language&&(0,O.jsx)(`span`,{className:`badge badge-cyan`,children:o.language}),o.genre&&(0,O.jsx)(`span`,{className:`badge badge-red`,children:o.genre})]}),(0,O.jsx)(`h1`,{className:`hero-title`,children:o.title}),(0,O.jsxs)(`div`,{className:`hero-meta-row`,children:[s&&(()=>{let e=Oe(s);return(0,O.jsxs)(`div`,{className:`rating-pill oakshow-hero-pill ${e.badgeClass}`,title:`OakShow Verdict: ${e.title} (${e.meaning})`,children:[(0,O.jsx)(`img`,{src:e.icon,alt:e.title,className:`oakshow-cert-icon-inline`,onError:e=>{e.target.style.display=`none`}}),(0,O.jsxs)(`span`,{children:[`OakShow `,s,` • `,e.shortLabel]})]})})(),c&&(0,O.jsx)(`div`,{className:`rating-pill hero-imdb-pill`,children:(0,O.jsxs)(`span`,{children:[`IMDb `,c]})}),l&&(0,O.jsx)(`div`,{className:`rating-pill hero-rt-pill`,children:(0,O.jsxs)(`span`,{children:[`🍅 `,l]})}),u&&(0,O.jsx)(`div`,{className:`rating-pill hero-meta-pill`,children:(0,O.jsxs)(`span`,{children:[`Metacritic `,u]})}),o.duration&&o.duration!==`N/A`&&(0,O.jsx)(`span`,{className:`hero-duration`,children:o.duration}),o.releaseDate&&(0,O.jsx)(`span`,{className:`hero-release-date`,children:o.releaseDate})]}),(0,O.jsx)(`p`,{className:`hero-description`,children:o.description||o.plot||`An epic entertainment experience featuring blockbuster action, star performances, and thrilling drama.`}),(0,O.jsxs)(`div`,{className:`hero-buttons-row`,children:[o.videos&&o.videos.length>0?(0,O.jsxs)(`button`,{className:`btn-primary hero-btn`,onClick:()=>n(o.videos[0]),children:[(0,O.jsx)(w,{size:18,fill:`#ffffff`}),(0,O.jsx)(`span`,{children:`Watch Trailer`})]}):(0,O.jsxs)(`button`,{className:`btn-gold hero-btn`,onClick:()=>t(o),children:[(0,O.jsx)(w,{size:18,fill:`#0b0d14`}),(0,O.jsx)(`span`,{children:`View Trailer`})]}),(0,O.jsxs)(`a`,{href:o.filename?o.filename.startsWith(`/`)?o.filename:`/${o.filename}`:`/${o.id}.html`,className:`btn-secondary hero-btn`,style:{textDecoration:`none`},onClick:e=>{e.metaKey||e.ctrlKey||e.shiftKey||e.button===1||(e.preventDefault(),t(o))},children:[(0,O.jsx)(ie,{size:18}),(0,O.jsx)(`span`,{children:`Full Details & Ratings`})]})]}),(0,O.jsxs)(`div`,{className:`hero-controls-row`,children:[(0,O.jsx)(`div`,{className:`hero-dots`,children:r.map((e,t)=>(0,O.jsx)(`button`,{className:`hero-dot ${t===i?`hero-dot-active`:``}`,onClick:()=>a(t),"aria-label":`Slide ${t+1}`},t))}),(0,O.jsxs)(`div`,{className:`hero-arrows`,children:[(0,O.jsx)(`button`,{className:`hero-arrow-btn`,onClick:e=>{e.stopPropagation(),a(e=>(e-1+r.length)%r.length)},"aria-label":`Previous`,children:(0,O.jsx)(_,{size:20})}),(0,O.jsx)(`button`,{className:`hero-arrow-btn`,onClick:e=>{e.stopPropagation(),a(e=>(e+1)%r.length)},"aria-label":`Next`,children:(0,O.jsx)(v,{size:20})})]})]})]}),(0,O.jsx)(`style`,{children:`
        .hero-spotlight-root {
          position: relative;
          min-height: 560px;
          display: flex;
          align-items: flex-end;
          padding: 80px 0 40px;
          margin-bottom: 30px;
          overflow: hidden;
        }
        .hero-backdrop {
          position: absolute;
          inset: -10px;
          background-size: cover;
          background-position: center 25%;
          filter: brightness(0.92) contrast(1.05);
          transform: scale(1.05);
          transition: background-image 0.8s ease-in-out;
        }
        .hero-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(3, 8, 19, 0.84) 0%,
            rgba(3, 8, 19, 0.58) 46%,
            rgba(3, 8, 19, 0.15) 100%
          ),
          linear-gradient(
            to top,
            var(--bg-dark) 0%,
            rgba(3, 8, 19, 0.35) 40%,
            transparent 75%
          );
        }
        .hero-content-container {
          position: relative;
          z-index: 10;
          max-width: 900px;
        }
        .hero-badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 14px;
        }
        .hero-title {
          font-size: 3.2rem;
          font-weight: 900;
          letter-spacing: -0.03em;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.8);
          margin-bottom: 14px;
          color: #ffffff;
        }
        .hero-meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .hero-duration, .hero-release-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 0.82rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }
        .hero-description {
          font-size: 1.05rem;
          color: #cbd5e1;
          line-height: 1.65;
          margin-bottom: 24px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          max-width: 750px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
        }
        .hero-buttons-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 30px;
        }
        .hero-btn {
          padding: 12px 26px;
          font-size: 1rem;
        }
        .hero-controls-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .hero-dots {
          display: flex;
          gap: 8px;
        }
        .hero-dot {
          width: 28px;
          height: 5px;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.25);
          transition: all var(--transition-fast);
        }
        .hero-dot-active {
          width: 44px;
          background: var(--accent-gold);
          box-shadow: 0 0 10px rgba(255, 184, 0, 0.6);
        }
        .hero-arrows {
          display: flex;
          gap: 8px;
        }
        .hero-arrow-btn {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-fast);
        }
        .hero-arrow-btn:hover {
          background: rgba(255, 184, 0, 0.2);
          color: var(--accent-gold);
          border-color: rgba(255, 184, 0, 0.4);
        }
        .hero-imdb-pill {
          border-color: #f5c518;
          color: #f5c518;
        }
        .hero-rt-pill {
          border-color: #fa320a;
          color: #ff6347;
        }
        .hero-meta-pill {
          border-color: #3399cc;
          color: #3399cc;
        }

        /* Light Mode High-Contrast Rules: Deep, bold, non-bright text and softened glare */
        html[data-theme="light"] .hero-backdrop,
        [data-theme="light"] .hero-backdrop {
          filter: brightness(0.88) contrast(1.02) !important;
        }
        html[data-theme="light"] .hero-title,
        [data-theme="light"] .hero-title {
          color: #0f172a !important;
          text-shadow: none !important;
        }
        html[data-theme="light"] .hero-description,
        [data-theme="light"] .hero-description {
          color: #334155 !important;
          font-weight: 500 !important;
          text-shadow: none !important;
        }
        html[data-theme="light"] .hero-duration,
        html[data-theme="light"] .hero-release-date,
        [data-theme="light"] .hero-duration,
        [data-theme="light"] .hero-release-date {
          color: #1e293b !important;
          font-weight: 700 !important;
          background: rgba(15, 23, 42, 0.07) !important;
          border: 1px solid rgba(15, 23, 42, 0.18) !important;
        }
        html[data-theme="light"] .hero-imdb-pill,
        [data-theme="light"] .hero-imdb-pill {
          background: #fef3c7 !important;
          border-color: #f59e0b !important;
          color: #92400e !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-rt-pill,
        [data-theme="light"] .hero-rt-pill {
          background: #ffe4e6 !important;
          border-color: #f43f5e !important;
          color: #9f1239 !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-meta-pill,
        [data-theme="light"] .hero-meta-pill {
          background: #e0f2fe !important;
          border-color: #38bdf8 !important;
          color: #0369a1 !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-badge-row .badge-gold,
        [data-theme="light"] .hero-badge-row .badge-gold {
          background: #fef3c7 !important;
          border-color: #fcd34d !important;
          color: #92400e !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-badge-row .badge-cyan,
        [data-theme="light"] .hero-badge-row .badge-cyan {
          background: #e0f2fe !important;
          border-color: #7dd3fc !important;
          color: #0369a1 !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-badge-row .badge-red,
        [data-theme="light"] .hero-badge-row .badge-red {
          background: #ffe4e6 !important;
          border-color: #fecdd3 !important;
          color: #9f1239 !important;
          font-weight: 800 !important;
        }
        html[data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-must-watch,
        [data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-must-watch {
          background: #fef3c7 !important;
          color: #92400e !important;
          border: 1px solid #fcd34d !important;
        }
        html[data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-safe,
        [data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-safe {
          background: #dcfce7 !important;
          color: #166534 !important;
          border: 1px solid #86efac !important;
        }
        html[data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-above,
        [data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-above {
          background: #e0f2fe !important;
          color: #0369a1 !important;
          border: 1px solid #7dd3fc !important;
        }
        html[data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-risk,
        [data-theme="light"] .hero-meta-row .oakshow-hero-pill.verdict-risk {
          background: #ffe4e6 !important;
          color: #9f1239 !important;
          border: 1px solid #fecdd3 !important;
        }
        html[data-theme="light"] .hero-gradient-overlay,
        [data-theme="light"] .hero-gradient-overlay {
          background: linear-gradient(
            to right,
            rgba(238, 242, 246, 0.94) 0%,
            rgba(238, 242, 246, 0.82) 48%,
            rgba(238, 242, 246, 0.38) 100%
          ),
          linear-gradient(
            to top,
            rgba(248, 250, 252, 0.98) 0%,
            rgba(248, 250, 252, 0.40) 40%,
            transparent 75%
          ) !important;
        }
        html[data-theme="light"] .hero-arrow-btn,
        [data-theme="light"] .hero-arrow-btn {
          color: #0f172a !important;
          background: rgba(15, 23, 42, 0.08) !important;
          border-color: rgba(15, 23, 42, 0.2) !important;
        }
        html[data-theme="light"] .hero-dot,
        [data-theme="light"] .hero-dot {
          background: rgba(15, 23, 42, 0.25) !important;
        }

        @media (max-width: 768px) {
          .hero-spotlight-root {
            min-height: 480px;
            padding: 40px 0 20px;
          }
          .hero-title {
            font-size: 2.1rem;
          }
          .hero-description {
            font-size: 0.92rem;
            -webkit-line-clamp: 2;
          }
        }
      `})]})}function He({movie:e,onSelect:t,onPlayTrailer:n,isBookmarked:r,onToggleBookmark:i}){let a=e.ratings?.find(e=>e.source===`OakShow`)?.score,o=e.ratings?.find(e=>e.source===`IMDb`)?.score,s=a||o,c=a?Oe(a):null,l=Me(e),[u,d]=(0,D.useState)(!1),f=(0,D.useRef)(null);(0,D.useEffect)(()=>{f.current&&f.current.complete&&d(!0)},[l]);let p=e.filename?e.filename.startsWith(`/`)?e.filename:`/${e.filename}`:e.id?`/${e.id}.html`:`#`;return(0,O.jsxs)(`a`,{href:p,className:`movie-card-root`,onClick:n=>{n.metaKey||n.ctrlKey||n.shiftKey||n.button===1||(n.preventDefault(),t&&t(e))},children:[(0,O.jsxs)(`div`,{className:`poster-container`,children:[l?(0,O.jsx)(`img`,{ref:f,src:l,alt:e.title,className:`poster-image ${u?`poster-loaded`:``}`,loading:`lazy`,onLoad:()=>d(!0),onError:t=>{d(!0),Fe(t,e.poster)}}):(0,O.jsxs)(`div`,{className:`poster-fallback`,children:[(0,O.jsx)(S,{size:36,className:`fallback-icon`}),(0,O.jsx)(`span`,{className:`fallback-title`,children:e.title})]}),s&&(0,O.jsxs)(`div`,{className:`card-rating-badge ${c?`badge-oak-${c.key}`:``}`,title:c?`OakShow Verdict: ${c.title} (${a})`:`Rating: ${s}`,children:[c?(0,O.jsx)(`img`,{src:c.icon,alt:c.title,className:`card-cert-icon`,onError:e=>{e.target.style.display=`none`}}):(0,O.jsx)(E,{size:12,fill:`#ffb800`,color:`#ffb800`}),(0,O.jsx)(`span`,{children:s})]}),(0,O.jsx)(`button`,{className:`card-bookmark-btn ${r?`bookmarked`:``}`,onClick:t=>{t.preventDefault(),t.stopPropagation(),i(e)},title:r?`Remove from Saved`:`Save to Watchlist`,"aria-label":`Bookmark`,children:(0,O.jsx)(m,{size:15,fill:r?`#ffb800`:`none`,color:r?`#ffb800`:`#ffffff`})}),(0,O.jsxs)(`div`,{className:`card-hover-overlay`,children:[(0,O.jsx)(`button`,{className:`card-quick-play-btn`,onClick:r=>{r.preventDefault(),r.stopPropagation(),e.videos&&e.videos.length>0?n(e.videos[0]):t&&t(e)},title:`Play Trailer`,children:(0,O.jsx)(w,{size:20,fill:`#ffffff`})}),(0,O.jsxs)(`div`,{className:`card-hover-ratings`,children:[a&&(0,O.jsxs)(`span`,{className:`hover-rating-tag oak`,children:[`OakShow `,a]}),o&&(0,O.jsxs)(`span`,{className:`hover-rating-tag imdb`,children:[`IMDb `,o]}),e.ratings?.find(e=>e.source===`Rotten Tomatoes`)?.score&&(0,O.jsxs)(`span`,{className:`hover-rating-tag rt`,children:[`🍅 `,e.ratings.find(e=>e.source===`Rotten Tomatoes`).score]})]}),(0,O.jsx)(`span`,{className:`card-hover-prompt`,children:`Click for Details`})]})]}),(0,O.jsxs)(`div`,{className:`card-info`,children:[(0,O.jsx)(`h4`,{className:`card-title`,title:e.title,children:e.title}),(0,O.jsxs)(`div`,{className:`card-tags-row`,children:[e.year&&(0,O.jsxs)(`span`,{className:`card-tag`,children:[(0,O.jsx)(h,{size:11}),e.year]}),e.language&&(0,O.jsx)(`span`,{className:`card-tag card-tag-lang`,children:e.language.split(` `)[0]}),e.genre&&(0,O.jsx)(`span`,{className:`card-tag card-tag-genre`,children:e.genre.split(`,`)[0]}),e.watchOnline&&Array.isArray(e.watchOnline)&&e.watchOnline.some(e=>e.url&&e.url.trim()&&e.url!==`#`)&&(0,O.jsx)(`span`,{className:`card-tag card-tag-ott`,title:`Streaming on ${e.watchOnline.map(e=>e.platform).filter(Boolean).join(`, `)}`,children:`OTT`})]})]}),(0,O.jsx)(`style`,{children:`
        .movie-card-root {
          text-decoration: none;
          color: inherit;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: transform var(--transition-normal), border-color var(--transition-normal), box-shadow var(--transition-normal);
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .movie-card-root:visited,
        .movie-card-root:hover,
        .movie-card-root:active,
        .movie-card-root:focus {
          text-decoration: none;
          color: inherit;
        }
        .movie-card-root:hover {
          transform: translateY(-6px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-md);
        }
        .poster-container {
          position: relative;
          width: 100%;
          padding-top: 145%; /* Aspect ratio ~ 1:1.45 */
          background: var(--bg-surface-elevated);
          overflow: hidden;
        }
        .poster-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 1;
          transition: opacity 0.3s ease, transform var(--transition-normal);
        }
        .poster-loaded {
          opacity: 1;
        }
        .movie-card-root:hover .poster-image {
          transform: scale(1.06);
        }
        .poster-fallback {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 16px;
          text-align: center;
          background: var(--bg-surface-elevated);
          color: var(--text-dim);
          gap: 8px;
        }
        .fallback-title {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-muted);
          line-clamp: 2;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .card-rating-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(3, 8, 19, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 184, 0, 0.4);
          padding: 3px 7px;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-gold);
          z-index: 2;
        }
        .card-bookmark-btn {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 30px;
          height: 30px;
          border-radius: var(--radius-full);
          background: rgba(3, 8, 19, 0.75);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          transition: transform var(--transition-fast), background var(--transition-fast);
        }
        .card-bookmark-btn:hover {
          transform: scale(1.15);
          background: rgba(255, 184, 0, 0.25);
        }
        .card-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(3, 8, 19, 0.8);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          opacity: 0;
          backdrop-filter: blur(3px);
          transition: opacity var(--transition-fast);
          z-index: 1;
        }
        .movie-card-root:hover .card-hover-overlay {
          opacity: 1;
        }
        .card-quick-play-btn {
          width: 46px;
          height: 46px;
          border-radius: var(--radius-full);
          background: linear-gradient(135deg, var(--logo-cerulean) 0%, var(--logo-navy-deep) 100%);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 16px rgba(2, 132, 199, 0.5);
          transition: transform var(--transition-bounce);
        }
        .card-quick-play-btn:hover {
          transform: scale(1.15);
        }
        .card-hover-ratings {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 4px;
          padding: 0 6px;
        }
        .hover-rating-tag {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(4px);
        }
        .hover-rating-tag.oak {
          color: #ffb800;
          border: 1px solid rgba(255, 184, 0, 0.5);
        }
        .hover-rating-tag.imdb {
          color: #f5c518;
          border: 1px solid rgba(245, 197, 24, 0.5);
        }
        .hover-rating-tag.rt {
          color: #ff6347;
          border: 1px solid rgba(255, 99, 71, 0.5);
        }
        .card-hover-prompt {
          font-size: 0.78rem;
          font-weight: 600;
          color: #ffffff;
          letter-spacing: 0.02em;
        }
        .card-info {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }
        .card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.3;
        }
        .card-tags-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
        }
        .card-tag {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .card-tag-lang {
          background: rgba(2, 132, 199, 0.1);
          color: var(--accent-primary);
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 600;
        }
        .card-tag-genre {
          color: var(--text-muted);
        }
        .card-tag-ott {
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 1px 5px;
          border-radius: 4px;
          font-weight: 700;
          font-size: 0.65rem;
          letter-spacing: 0.04em;
        }
      `})]})}function Ue(e){return e?e.trim().replace(/^#\/?/,``).replace(/^\/+/,``).replace(/^(movies|movie|series|episode|sports|game|book|emergency|dbs|blog|news|galleries|review|reviews|profiles\/criticprofiles|profiles\/reports\/[^\/]+|profiles\/reports|profiles)\//i,``).replace(/\.html$/i,``):``}function We(e,t=``){if(!e)return{type:`discover`,id:null,raw:t};if(e.toLowerCase().includes(`profiles/criticprofiles/`)){let n=e.split(`/`),r=n.findIndex(e=>e.toLowerCase()===`criticprofiles`)+1;if(r>0&&r<n.length){let e=n[r].toLowerCase();return e.endsWith(`.html`)&&(e=e.replace(/\.html$/i,``)),{type:`critic`,id:e,raw:t}}}let n=Ue(e),r=n.toLowerCase();return!n||r===`index`||r===`legacy_index`||r===`discover`||r===`home`?{type:`discover`,id:null,raw:t}:r===`im-game`||r===`imgame`?{type:`legacy`,id:`ImGame`,filename:`ImGame.html`,raw:t}:r===`gail-daughtry-and-the-celebrity-sex-pass`||r===`gaildaughtryandthecelebritysexpass`?{type:`legacy`,id:`GailDaughtryandtheCelebritySexPass`,filename:`GailDaughtryandtheCelebritySexPass.html`,raw:t}:r===`digger`?{type:`legacy`,id:`Digger`,filename:`Digger.html`,raw:t}:r===`careers`||r===`career`||r===`become-a-critic`||r===`critic-jobs`?{type:`careers`,id:null,raw:t}:r===`oakshownews`||r===`news`||r===`newsroom`?{type:`news`,id:null,raw:t}:r===`oakshowgalleries`||r===`galleries`||r===`gallery`?{type:`galleries`,id:null,raw:t}:r===`oakshowreviews`||r===`oakshowrevirews`||r===`oakshowreviews2018`||r===`oakshowreviews2019`||r===`oakshowreviews2020`||r===`reviews`||r===`reciews`?{type:`reviews`,id:null,raw:t}:r===`critics`||r===`criticprofiles`?{type:`reviews`,tab:`critics`,id:null,raw:t}:r===`oakshowblogs`||r===`oakshowblog`||r===`blog`||r===`blogs`?{type:`blog`,id:null,raw:t}:r.includes(`feel-good`)||r.includes(`lockdown`)||r===`30-feel-good-films-to-watch-during-lockdown`?{type:`blog`,id:`30-feel-good-films-to-watch-during-lockdown`,raw:t}:r===`oakshowemergency`||r===`emergencies`||r===`emergency`?{type:`emergencies`,id:null,raw:t}:r===`music`?{type:`music`,id:null,raw:t}:r===`trailers`||r===`videos`?{type:`trailers`,id:null,raw:t}:r===`events`?{type:`events`,id:null,raw:t}:r===`games`?{type:`games-books`,subTab:`games`,id:null,raw:t}:r===`books`?{type:`games-books`,subTab:`books`,id:null,raw:t}:r===`games-books`?{type:`games-books`,id:null,raw:t}:r===`sports`||r===`sports-hub`?{type:`sports-hub`,id:null,raw:t}:r===`remarks`||r===`remarksatoakshow`?{type:`remarks`,id:null,raw:t}:r===`releases`||r===`movies-released`||r===`moviesreleased`?{type:`releases`,id:null,raw:t}:r===`upcoming`||r===`upcoming-movies`||r===`upcomingmovies`||r===`upcoming2`||r===`upcoming3`?{type:`upcoming`,id:null,raw:t}:r===`series`||r===`series-hub`||r===`webseries`||r===`tv`||r===`oakshowseries`||r===`shows`?{type:`series-hub`,id:null,raw:t}:r===`indian`||r===`hollywood`||r===`international`?{type:r,id:null,raw:t}:r===`ott`||r===`ott-movies`||r===`watch-online`||r===`streaming`||r===`ottmovies`?{type:`ott`,id:null,raw:t}:r===`watchlist`||r===`bookmarks`?{type:`watchlist`,id:null,raw:t}:r===`copyrightpolicy`||r===`copyright-policy`||r===`privacypolicy`||r===`policy`?{type:`copyright-policy`,id:null,raw:t}:[`keralafloods`,`keralafloods2019`,`coronavirusoutbreak`].includes(r)?{type:`emergency-detail`,id:n,raw:t}:r.startsWith(`galleries-`)||r.startsWith(`galleries/`)||r.includes(`posters`)||r.includes(`stills`)||r.includes(`wallpapers`)?{type:`gallery`,id:n,filename:`${n}.html`,raw:t}:r.startsWith(`dbsepisode`)||/[sS]\d+[eE]\d+/i.test(n)||r.includes(`episode`)&&!r.includes(`tvseries`)&&!r.includes(`series`)?{type:`episode`,id:n,raw:t}:r.startsWith(`critic/`)||r.startsWith(`criticprofile/`)?{type:`critic`,id:n.split(`/`)[1],raw:t}:[`abhijithag`,`jithinjprasad`,`achuthankarnnan`,`manojaswin`,`vishnupc`,`msmroakshow`,`abhijith-a-g`,`jithin-j-prasad`,`achuthan-karnnan`,`manoj-aswin`,`vishnu-pc`,`ms-mr-oakshow`].includes(r)?{type:`critic`,id:n,raw:t}:r.includes(`-review-by-`)||r.endsWith(`-review`)||r.includes(`-review-`)?{type:`critic-review`,id:n,filename:`${n}.html`,raw:t}:r.startsWith(`indianreleases`)||r.startsWith(`hollywoodreleases`)||r.startsWith(`releases20`)?{type:`releases`,id:n,raw:t}:r.includes(`fifaworldcup`)||r.includes(`womenshockey`)||r===`isl2018`?{type:`sports`,id:n,raw:t}:{type:`legacy`,id:n,filename:`${n}.html`,raw:t}}function Ge(){let e=window.location.hash||``,t=window.location.pathname||``,n=window.location.search||``,r=new URLSearchParams(n);if(r.get(`movie`))return{type:`movie`,id:r.get(`movie`),raw:t};if(r.get(`series`)){let e=r.get(`series`);return e&&e!==`true`&&e!==`all`?{type:`series`,id:e,raw:t}:{type:`series-hub`,id:null,raw:t}}if(r.get(`game`))return{type:`game`,id:r.get(`game`),raw:t};if(r.get(`book`))return{type:`book`,id:r.get(`book`),raw:t};if(r.get(`sports`))return{type:`sports`,id:r.get(`sports`),raw:t};if(r.get(`news`))return{type:`news`,id:r.get(`news`),raw:t};if(r.get(`gallery`)||r.get(`galleries`))return{type:`galleries`,id:r.get(`gallery`)||r.get(`galleries`),raw:t};if(r.get(`review`)||r.get(`reviews`))return{type:`reviews`,id:r.get(`review`)||r.get(`reviews`),raw:t};if(e.startsWith(`#`)){let t=Ue(e);if(t){let n=We(t,e),r=`/${t}.html`;n.type===`discover`?r=`/`:[`indian`,`hollywood`,`international`,`ott`,`series-hub`,`releases`,`upcoming`,`reviews`,`sports-hub`,`games-books`,`emergencies`,`news`,`blog`,`galleries`,`music`,`trailers`,`events`,`remarks`,`watchlist`].includes(t.toLowerCase())&&(r=`/${t}`);try{window.history.replaceState(null,``,r)}catch{}return n}}let i=t.replace(/^\/+/,``).trim();if(i&&!i.toLowerCase().startsWith(`index`)){let e=We(i,t),n=Ue(i),r=n.toLowerCase(),a=[`indian`,`hollywood`,`international`,`ott`,`series-hub`,`releases`,`sports-hub`,`games-books`,`emergencies`,`news`,`galleries`,`music`,`trailers`,`events`,`remarks`,`watchlist`],o=`/`;if(o=r===`reviews`||r===`oakshowreviews`?`/OakShowReviews.html`:r===`upcoming`||r===`upcoming-movies`||r===`upcomingmovies`?`/Upcoming.html`:r===`blog`||r===`oakshowblog`||r===`blogs`?`/OakShowBlog.html`:r===`im-game`?`/ImGame.html`:r===`gail-daughtry-and-the-celebrity-sex-pass`?`/GailDaughtryandtheCelebritySexPass.html`:r===`careers`?`/Careers.html`:a.includes(r)?`/${n}`:n?`/${n}.html`:`/`,t!==o&&!t.endsWith(o))try{window.history.replaceState(null,``,o)}catch{}return e}return{type:`discover`,id:null,raw:t}}function Ke(e,t=!1){if(!e||e===`/`||e===`discover`||e===`home`){t?window.history.replaceState(null,``,`/`):window.history.pushState(null,``,`/`),window.dispatchEvent(new PopStateEvent(`popstate`));return}let n=Ue(e),r=n.toLowerCase(),i=[`indian`,`hollywood`,`international`,`ott`,`series-hub`,`releases`,`sports-hub`,`games-books`,`emergencies`,`news`,`galleries`,`music`,`trailers`,`events`,`remarks`,`watchlist`],a=``;if(a=r===`reviews`||r===`oakshowreviews`?`/OakShowReviews.html`:r===`upcoming`||r===`upcoming-movies`||r===`upcomingmovies`?`/Upcoming.html`:r===`blog`||r===`oakshowblog`||r===`blogs`?`/OakShowBlog.html`:r===`careers`?`/Careers.html`:i.includes(r)?`/${n}`:`/${n}.html`,n&&!i.includes(r)){let e=n.replace(/([a-z])([A-Z])/g,`$1 $2`).replace(/[-_]/g,` `);document.title=`${e} All Ratings, Reviews and Watch Online — OakShow`}t?window.history.replaceState(null,``,a):window.history.pushState(null,``,a),window.dispatchEvent(new PopStateEvent(`popstate`))}var qe=``,Je=``;function M(e,t,n,r=null,i=`website`,a=null){let o=e||`OakShow-The One Destination For Everything On Entertainment`,s=t||`Unified movie ratings, critic reviews, showtimes, trailers, and ticket bookings across Indian Cinema, Hollywood, and World Entertainment.`;document.title=o,[{rel:`icon`,type:`image/x-icon`,href:`/favicon.ico?v=oakshow3`},{rel:`icon`,type:`image/png`,href:`/favicon.png?v=oakshow3`},{rel:`shortcut icon`,type:`image/x-icon`,href:`/favicon.ico?v=oakshow3`},{rel:`apple-touch-icon`,type:`image/png`,href:`/favicon.png?v=oakshow3`}].forEach(({rel:e,type:t,href:n})=>{let r=document.querySelector(`link[rel="${e}"][href*="favicon"]`);r||(r=document.createElement(`link`),r.setAttribute(`rel`,e),document.head.appendChild(r)),t&&r.setAttribute(`type`,t),r.setAttribute(`href`,n)});let c=(e,t,n)=>{let r=document.querySelector(`meta[${e}="${t}"]`);r||(r=document.createElement(`meta`),r.setAttribute(e,t),document.head.appendChild(r)),r.setAttribute(`content`,n||``)};c(`name`,`description`,s),c(`name`,`robots`,`index, follow`);let l=n?n.startsWith(`http`)?n:`${window.location.origin}${n.startsWith(`/`)?``:`/`}${n}`:`${window.location.origin}/favicon.png`,u=r||window.location.origin+window.location.pathname;c(`property`,`og:title`,o),c(`property`,`og:description`,s),c(`property`,`og:image`,l),c(`property`,`og:url`,u),c(`property`,`og:type`,i||`website`),c(`property`,`og:site_name`,`OakShow`),c(`name`,`twitter:card`,`summary_large_image`),c(`name`,`twitter:title`,o),c(`name`,`twitter:description`,s),c(`name`,`twitter:image`,l),c(`name`,`twitter:site`,`@OakShow`);let d=document.querySelector(`link[rel="canonical"]`);d||(d=document.createElement(`link`),d.setAttribute(`rel`,`canonical`),document.head.appendChild(d)),d.setAttribute(`href`,u);let f=document.getElementById(`oakshow-jsonld`);f||(f=document.createElement(`script`),f.id=`oakshow-jsonld`,f.type=`application/ld+json`,document.head.appendChild(f));let p=a||{"@context":`https://schema.org`,"@type":`WebPage`,name:o,description:s,url:u,image:l,publisher:{"@type":`Organization`,name:`OakShow`,logo:{"@type":`ImageObject`,url:`${window.location.origin}/favicon.png`},sameAs:[`https://www.youtube.com/@OakShow`,`https://www.linkedin.com/company/oakshow`]}};f.textContent=JSON.stringify(p);let m=window.location.pathname||`/`;if(qe!==u||Je!==o){qe=u,Je=o;try{typeof window.gtag==`function`&&(window.gtag(`set`,{page_title:o,page_location:u,page_path:m}),window.gtag(`config`,`UA-77818206-1`,{page_title:o,page_location:u,page_path:m}),window.gtag(`event`,`page_view`,{page_title:o,page_location:u,page_path:m})),typeof window.ga==`function`&&(window.ga(`set`,`page`,m),window.ga(`set`,`title`,o),window.ga(`set`,`location`,u),window.ga(`send`,`pageview`)),window.dataLayer&&Array.isArray(window.dataLayer)&&(window.dataLayer.push({event:`page_view`,page_path:m,page_title:o,page_location:u}),window.dataLayer.push({event:`virtual_pageview`,page_path:m,page_title:o,page_location:u}))}catch{}}}function Ye(){let[e,t]=(0,D.useState)(Ge());return(0,D.useEffect)(()=>{let e=()=>{t(Ge())};return window.addEventListener(`hashchange`,e),window.addEventListener(`popstate`,e),()=>{window.removeEventListener(`hashchange`,e),window.removeEventListener(`popstate`,e)}},[]),{route:e,navigate:(0,D.useCallback)((e,n=!1)=>{Ke(e,n),t(Ge())},[])}}function N({onSelectCategory:e,stats:t}){return(0,O.jsxs)(`footer`,{className:`footer-root`,children:[(0,O.jsxs)(`div`,{className:`container`,children:[(0,O.jsxs)(`div`,{className:`footer-stats-bar glass-panel`,children:[(0,O.jsxs)(`div`,{className:`stat-col`,children:[(0,O.jsx)(`span`,{className:`stat-number`,children:t?.moviesCount||`1,099+`}),(0,O.jsx)(`span`,{className:`stat-label`,children:`Movies Indexed`})]}),(0,O.jsx)(`div`,{className:`stat-divider`}),(0,O.jsxs)(`div`,{className:`stat-col`,children:[(0,O.jsx)(`span`,{className:`stat-number`,children:t?.seriesCount||`50+`}),(0,O.jsx)(`span`,{className:`stat-label`,children:`Web Series`})]}),(0,O.jsx)(`div`,{className:`stat-divider`}),(0,O.jsxs)(`div`,{className:`stat-col`,children:[(0,O.jsx)(`span`,{className:`stat-number`,children:t?.calendarsCount||`126`}),(0,O.jsx)(`span`,{className:`stat-label`,children:`Monthly Calendars`})]}),(0,O.jsx)(`div`,{className:`stat-divider`}),(0,O.jsxs)(`div`,{className:`stat-col`,children:[(0,O.jsx)(`span`,{className:`stat-number`,children:t?.reviewsCount||`50+`}),(0,O.jsx)(`span`,{className:`stat-label`,children:`Critic Reviews`})]})]}),(0,O.jsxs)(`div`,{className:`footer-grid`,children:[(0,O.jsxs)(`div`,{className:`footer-brand-col`,children:[(0,O.jsxs)(`div`,{className:`brand-group`,children:[(0,O.jsx)(`div`,{className:`brand-icon-wrap`,children:(0,O.jsx)(`img`,{src:`/favicon.png`,alt:`OakShow Logo`,className:`brand-favicon-logo`})}),(0,O.jsxs)(`div`,{className:`brand-text`,children:[(0,O.jsxs)(`span`,{className:`brand-name`,children:[`OAK`,(0,O.jsx)(`span`,{className:`brand-accent`,children:`SHOW`})]}),(0,O.jsx)(`span`,{className:`brand-tagline`,children:`The One Destination For Everything On Entertainment`})]})]}),(0,O.jsx)(`p`,{className:`footer-about-text`,children:`OakShow shortlists movies, series, video games, sports, and books with unified ratings, reviews, bookings, and trailers in one place.`}),(0,O.jsxs)(`div`,{className:`footer-social-links`,children:[(0,O.jsx)(`a`,{href:`https://www.youtube.com/@OakShow`,target:`_blank`,rel:`noreferrer`,className:`social-icon-btn social-icon-yt`,"aria-label":`OakShow YouTube Channel`,title:`OakShow YouTube Channel (@OakShow)`,children:(0,O.jsx)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,O.jsx)(`path`,{d:`M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z`})})}),(0,O.jsx)(`a`,{href:`https://www.linkedin.com/company/oakshow`,target:`_blank`,rel:`noreferrer`,className:`social-icon-btn social-icon-li`,"aria-label":`OakShow LinkedIn Page`,title:`OakShow Official LinkedIn`,children:(0,O.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,O.jsx)(`path`,{d:`M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24M5.07 18.5h2.79v-8.37H5.07v8.37z`})})}),(0,O.jsx)(`a`,{href:`https://x.com/oak_show?lang=uk`,target:`_blank`,rel:`noreferrer`,className:`social-icon-btn`,"aria-label":`X (Twitter)`,title:`OakShow on X (@oak_show)`,children:(0,O.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,O.jsx)(`path`,{d:`M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z`})})}),(0,O.jsx)(`a`,{href:`https://www.facebook.com/OakShowReal/`,target:`_blank`,rel:`noreferrer`,className:`social-icon-btn`,"aria-label":`Facebook`,title:`OakShow on Facebook (@OakShowReal)`,children:(0,O.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`currentColor`,children:(0,O.jsx)(`path`,{d:`M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z`})})}),(0,O.jsx)(`a`,{href:`https://www.instagram.com/oak_show/`,target:`_blank`,rel:`noreferrer`,className:`social-icon-btn`,"aria-label":`Instagram`,title:`OakShow on Instagram (@oak_show)`,children:(0,O.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,O.jsx)(`rect`,{width:`20`,height:`20`,x:`2`,y:`2`,rx:`5`,ry:`5`}),(0,O.jsx)(`path`,{d:`M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`}),(0,O.jsx)(`line`,{x1:`17.5`,x2:`17.51`,y1:`6.5`,y2:`6.5`})]})})]})]}),(0,O.jsxs)(`div`,{className:`footer-nav-col`,children:[(0,O.jsx)(`h4`,{className:`footer-heading`,children:`Cinema & Shows`}),(0,O.jsxs)(`ul`,{className:`footer-links-list`,children:[(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`ott`):Ke(`ott`),children:`OTT & Online Movies`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`indian`):Ke(`indian`),children:`Indian Movies`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`hollywood`):Ke(`hollywood`),children:`Hollywood`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`international`):Ke(`international`),children:`International & World Cinema`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`series-hub`):Ke(`series-hub`),children:`Web Series & Television`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`releases`):Ke(`releases`),children:`Movies Released`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`upcoming`):Ke(`upcoming`),children:`Upcoming Movies`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`reviews`):Ke(`reviews`),children:`Critic Reviews & Remarks`})})]})]}),(0,O.jsxs)(`div`,{className:`footer-nav-col`,children:[(0,O.jsx)(`h4`,{className:`footer-heading`,children:`Others`}),(0,O.jsxs)(`ul`,{className:`footer-links-list`,children:[(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`news`):Ke(`news`),children:`News`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`emergencies`):Ke(`emergencies`),children:`🚨 Emergencies, Helplines & Relief`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`remarks`):Ke(`remarks`),children:`OakShow Remarks`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`games-books`):Ke(`games-books`),children:`Video Games`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`blog`):Ke(`blog`),children:`Blogs`})}),(0,O.jsx)(`li`,{children:(0,O.jsxs)(`a`,{href:`/sitemap.xml`,target:`_blank`,rel:`noreferrer`,className:`sitemap-xml-link`,title:`View Full XML Sitemap Index`,children:[(0,O.jsx)(ce,{size:13,className:`inline-icon text-gold`}),(0,O.jsx)(`span`,{children:`Sitemap`}),(0,O.jsx)(ee,{size:11})]})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`button`,{onClick:()=>e?e(`careers`):Ke(`careers`),children:`Careers`})}),(0,O.jsx)(`li`,{children:(0,O.jsx)(`a`,{href:`/PrivacyPolicy.html`,target:`_blank`,rel:`noreferrer`,children:`Privacy and Policy`})})]})]})]}),(0,O.jsxs)(`div`,{className:`footer-bottom-bar`,children:[(0,O.jsxs)(`div`,{className:`footer-copyright-group`,children:[(0,O.jsxs)(`p`,{className:`footer-copy-text`,children:[`© 2016 – 2026 `,(0,O.jsx)(`strong`,{children:`OakShow`}),`. All original movie posters, logos, and trademarks belong to their respective studios and creators.`]}),(0,O.jsxs)(`p`,{className:`footer-dev-credit`,children:[`Designed and Developed by`,` `,(0,O.jsxs)(`a`,{href:`https://jithinjp.com`,target:`_blank`,rel:`noopener noreferrer`,className:`footer-creator-link`,title:`Visit Jithin J Prasad's Official Website (jithinjp.com)`,children:[(0,O.jsx)(`span`,{children:`Jithin J Prasad`}),(0,O.jsx)(ee,{size:12,className:`inline-icon ms-1`})]}),(0,O.jsx)(`span`,{className:`footer-bullet`,children:`•`}),(0,O.jsx)(`span`,{children:`Hosted in`}),(0,O.jsxs)(`a`,{href:`https://scalix.world/`,target:`_blank`,rel:`noopener noreferrer`,className:`footer-creator-link`,title:`Hosted in Scalix (scalix.world)`,children:[(0,O.jsx)(`span`,{children:`Scalix`}),(0,O.jsx)(ee,{size:12,className:`inline-icon ms-1`})]})]})]}),(0,O.jsxs)(`div`,{className:`footer-bottom-links`,children:[(0,O.jsxs)(`a`,{href:`/sitemap.xml`,target:`_blank`,rel:`noreferrer`,className:`footer-bottom-link`,children:[(0,O.jsx)(ce,{size:12,className:`inline-icon`}),(0,O.jsx)(`span`,{children:`sitemap.xml`})]}),(0,O.jsx)(`span`,{className:`footer-bullet`,children:`•`}),(0,O.jsx)(`a`,{href:`https://www.youtube.com/@OakShow`,target:`_blank`,rel:`noreferrer`,className:`footer-bottom-link`,children:`YouTube`}),(0,O.jsx)(`span`,{className:`footer-bullet`,children:`•`}),(0,O.jsx)(`a`,{href:`https://www.linkedin.com/company/oakshow`,target:`_blank`,rel:`noreferrer`,className:`footer-bottom-link`,children:`LinkedIn`}),(0,O.jsx)(`span`,{className:`footer-bullet`,children:`•`}),(0,O.jsx)(`a`,{href:`/PrivacyPolicy.html`,target:`_blank`,rel:`noreferrer`,className:`footer-bottom-link`,children:`Privacy Policy`})]})]})]}),(0,O.jsx)(`style`,{children:`
        .footer-root {
          background: var(--bg-surface);
          border-top: 1px solid var(--border-subtle);
          padding: 48px 0 28px;
          margin-top: 48px;
        }
        .footer-stats-bar {
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 24px;
          margin-bottom: 40px;
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .stat-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .stat-number {
          font-family: var(--font-display);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--accent-primary);
        }
        .stat-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          font-weight: 600;
        }
        .stat-divider {
          width: 1px;
          height: 36px;
          background: var(--border-subtle);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .footer-about-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
          max-width: 420px;
        }
        .footer-social-links {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .social-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          background: var(--bg-surface-elevated);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: all var(--transition-fast);
        }
        .social-icon-btn:hover {
          background: var(--accent-primary);
          color: #ffffff;
          border-color: var(--accent-primary);
          transform: translateY(-2px);
        }
        .social-icon-yt:hover {
          background: #ff0000;
          color: #ffffff;
          border-color: #ff0000;
        }
        .social-icon-li:hover {
          background: #0a66c2;
          color: #ffffff;
          border-color: #0a66c2;
        }
        .footer-heading {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-heading);
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links-list button, .footer-links-list a {
          color: var(--text-muted);
          font-size: 0.88rem;
          transition: color var(--transition-fast);
          text-align: left;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
        }
        .footer-links-list button:hover, .footer-links-list a:hover {
          color: var(--accent-primary);
        }
        .sitemap-xml-link {
          color: var(--accent-primary) !important;
          font-weight: 600;
        }
        .legacy-link {
          color: var(--accent-primary) !important;
          font-weight: 600;
        }
        .footer-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 24px;
          border-top: 1px solid var(--border-subtle);
          font-size: 0.8rem;
          color: var(--text-dim);
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .footer-bottom-link {
          color: var(--text-muted);
          transition: color var(--transition-fast);
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .footer-bottom-link:hover {
          color: var(--accent-gold);
        }
        .footer-bullet {
          color: var(--text-dim);
          font-size: 0.7rem;
        }
        .footer-copyright-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .footer-copy-text {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin: 0;
        }
        .footer-dev-credit {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin: 0;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
        }
        .footer-creator-link {
          color: var(--accent-primary);
          font-weight: 700;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 3px;
          transition: all var(--transition-fast);
        }
        .footer-creator-link:hover {
          color: var(--accent-gold);
          text-decoration: underline;
        }
        .footer-badge-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
          font-size: 0.78rem;
          font-weight: 700;
          text-decoration: none;
          transition: all var(--transition-fast);
        }
        .footer-badge-link:hover {
          color: var(--accent-primary);
        }
        .footer-bottom-badge {
          background: var(--bg-surface-elevated);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-sm);
        }
        @media (max-width: 768px) {
          .footer-stats-bar {
            flex-wrap: wrap;
            gap: 16px;
          }
          .stat-divider {
            display: none;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
      `})]})}var P=`modulepreload`,Xe=function(e){return`/`+e},Ze={},F=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Xe(t,n),t=s(t),t in Ze)return;Ze[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:P,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Qe={0:()=>F(()=>import(`./shard-0-am6VsfXO.js`),[]),1:()=>F(()=>import(`./shard-1-jjmWqz6t.js`),[]),2:()=>F(()=>import(`./shard-2-B-AAo_eS.js`),[]),3:()=>F(()=>import(`./shard-3-GEZ5hmt9.js`),[]),4:()=>F(()=>import(`./shard-4-Ddve31ov.js`),[]),5:()=>F(()=>import(`./shard-5-DEL1pehe.js`),[]),6:()=>F(()=>import(`./shard-6-DnbaZVMp.js`),[]),7:()=>F(()=>import(`./shard-7-W7oYuMzs.js`),[]),8:()=>F(()=>import(`./shard-8-BUVdG1vg.js`),[]),9:()=>F(()=>import(`./shard-9-CB3LQms1.js`),[]),10:()=>F(()=>import(`./shard-10-BIiBgpmE.js`),[]),11:()=>F(()=>import(`./shard-11-wjt5CwyZ.js`),[]),12:()=>F(()=>import(`./shard-12-DMQaJDeP.js`),[]),13:()=>F(()=>import(`./shard-13-CfDjFU8_.js`),[]),14:()=>F(()=>import(`./shard-14-gGkXbj6M.js`),[]),15:()=>F(()=>import(`./shard-15-Of-il2_o.js`),[]),16:()=>F(()=>import(`./shard-16-CrgZfNmI.js`),[]),17:()=>F(()=>import(`./shard-17-CO4qTjgn.js`),[]),18:()=>F(()=>import(`./shard-18-DW7g1s5F.js`),[]),19:()=>F(()=>import(`./shard-19-C-iNTTkQ.js`),[]),20:()=>F(()=>import(`./shard-20-DY-idHH_.js`),[]),21:()=>F(()=>import(`./shard-21-D1gCqQiA.js`),[]),22:()=>F(()=>import(`./shard-22-DWDki3Yg.js`),[]),23:()=>F(()=>import(`./shard-23-BPFApH0U.js`),[]),24:()=>F(()=>import(`./shard-24-DbkxMPdQ.js`),[]),25:()=>F(()=>import(`./shard-25-PbP3cfgj.js`),[]),26:()=>F(()=>import(`./shard-26-Dwiu68lJ.js`),[]),27:()=>F(()=>import(`./shard-27-CykPOsOy.js`),[]),28:()=>F(()=>import(`./shard-28-Bs51Kfwl.js`),[]),29:()=>F(()=>import(`./shard-29-C-ByPvaT.js`),[]),30:()=>F(()=>import(`./shard-30-CVzWTuDj.js`),[]),31:()=>F(()=>import(`./shard-31-BZV76cNI.js`),[])},$e=new Map,et=new Map,tt=new Map;function nt(e,t,n=e=>e){if($e.has(e))return $e.get(e);let r=t().then(t=>{let r=n(t.default===void 0?t:t.default);return et.set(e,r),r});return $e.set(e,r),r}function I(e){return et.get(e)}function rt(){return nt(`homeBootstrap`,()=>F(()=>import(`./homeBootstrap-Cm3w1S4R.js`),[]))}function it(){return nt(`moviesLite`,()=>F(()=>import(`./moviesLite-C4IPw5MK.js`),[]))}function at(){return nt(`movieShardMap`,()=>F(()=>import(`./movieShardMap-ClAi5gyp.js`),[]))}function ot(){return nt(`seriesLite`,()=>F(()=>import(`./seriesLite-BX7lKGhb.js`),[]))}function st(){return nt(`seriesFull`,()=>F(()=>import(`./series-7ZzYvejS.js`),[]),e=>{let t=new Set,n=[];for(let r of e||[]){if(!r)continue;let e=(r.id||``).toLowerCase();t.has(e)||(t.add(e),n.push(r))}return n})}function ct(){return nt(`releases`,()=>F(()=>import(`./releases-BFQdCcz5.js`),[]))}function lt(){return nt(`reviews`,()=>F(()=>import(`./reviews-B8t8xOC9.js`),[]))}function ut(){return nt(`critics`,()=>F(()=>import(`./critics-4cnQKOgv.js`),[]))}function dt(){return nt(`games`,()=>F(()=>import(`./games--m_U3-Wu.js`),[]))}function ft(){return nt(`books`,()=>F(()=>import(`./books-DX9He6XU.js`),[]))}function pt(){return nt(`sports`,()=>F(()=>import(`./sports-FFbtELI1.js`),[]))}function mt(){return nt(`news`,()=>F(()=>import(`./news-nTuEHGYp.js`),[]))}function ht(){return nt(`blogs`,()=>F(()=>import(`./blogs-DhbXQSnK.js`),[]))}function gt(){return nt(`galleries`,()=>F(()=>import(`./galleries-CgkhC8jY.js`),[]))}function _t(){return nt(`emergencies`,()=>F(()=>import(`./emergencies-BEeI-YX6.js`),[]))}function vt(){return nt(`music`,()=>F(()=>import(`./music-DdPa7HUp.js`),[]))}function yt(){return nt(`events`,()=>F(()=>import(`./events-B7mnQa6U.js`),[]))}function bt(){return nt(`trailers`,()=>F(()=>import(`./trailers-De6R_V5Q.js`),[]))}function xt(){return nt(`searchIndex`,()=>F(()=>import(`./search_index-4CqFIfDr.js`),[]))}function St(e,t){if(!Array.isArray(e)||!t)return null;let n=t.replace(/[^a-z0-9]/g,``);return e.find(e=>e.id?.toLowerCase()===t||e.slug?.toLowerCase()===t||e.filename?.toLowerCase().replace(/^\/+/,``).replace(/\.html$/,``)===t||e.fileName?.toLowerCase().replace(/^\/+/,``).replace(/\.html$/,``)===t||e.aliases&&e.aliases.some(e=>String(e).toLowerCase().replace(/^\/+/,``).replace(/\.html$/i,``)===t)||n&&e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n)||null}function Ct(e){if(!e)return null;let t=String(e).toLowerCase().replace(/^\/+/,``).replace(/\.html$/,``),n=et.get(`movieShardMap`);if(!n)return null;let r=t.replace(/[^a-z0-9]/g,``),i=n.byKey?.[t]??n.byTitleKey?.[r];if(i===void 0)return null;let a=tt.get(i);return a?St(a,t):null}async function wt(e){if(!e)return null;let t=String(e).toLowerCase().replace(/^\/+/,``).replace(/\.html$/,``),n=await at(),r=t.replace(/[^a-z0-9]/g,``),i=n.byKey?.[t]??n.byTitleKey?.[r];if(i===void 0)return null;let a=Qe[i];return a?St(await nt(`movieShard:${i}`,a,e=>(tt.set(i,e),e)),t):null}var Tt=(0,D.lazy)(()=>F(()=>import(`./MovieDetailPage-DQVGhQp4.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]))),Et=(0,D.lazy)(()=>F(()=>import(`./SeriesDetailPage-CD05fpYs.js`),__vite__mapDeps([18,1,2,3,6,4,7,8,9,10,11,12,13,16,17]))),Dt=(0,D.lazy)(()=>F(()=>import(`./EpisodeDetailPage-BtXARTST.js`),__vite__mapDeps([19,1,2,6,4,7,8,13]))),Ot=(0,D.lazy)(()=>F(()=>import(`./GameDetailPage-DgHKsZKV.js`),__vite__mapDeps([20,1,2,6,4,7,8,21,17]))),kt=(0,D.lazy)(()=>F(()=>import(`./BookDetailPage-eys9289g.js`),__vite__mapDeps([22,1,2,6,4,7,8,21]))),At=(0,D.lazy)(()=>F(()=>import(`./SportsDetailPage-DXs0M6j8.js`),__vite__mapDeps([23,1,2,6,4,7,8]))),jt=(0,D.lazy)(()=>F(()=>import(`./ReleaseMonthDetailPage-SCWJGw0O.js`),__vite__mapDeps([24,1,2,6,4,7,8]))),Mt=(0,D.lazy)(()=>F(()=>import(`./VideoPlayerModal-DzfZjyYN.js`),__vite__mapDeps([17,1]))),Nt=(0,D.lazy)(()=>F(()=>import(`./SearchModal-D4p80uD9.js`),__vite__mapDeps([25,1]))),Pt=(0,D.lazy)(()=>F(()=>import(`./ReleaseCalendarView-ASue0u6u.js`),__vite__mapDeps([26,1]))),Ft=(0,D.lazy)(()=>F(()=>import(`./UpcomingMoviesView-CgCTsqSb.js`),__vite__mapDeps([27,1,4,10]))),It=(0,D.lazy)(()=>F(()=>import(`./CriticReviewsHub-W6DDTsmQ.js`),__vite__mapDeps([28,1,3,13,14]))),Lt=(0,D.lazy)(()=>F(()=>import(`./RemarksGuidePage-ZunWjCCY.js`),__vite__mapDeps([29,1,3]))),Rt=(0,D.lazy)(()=>F(()=>import(`./CriticProfilePage-hgjG6w1x.js`),__vite__mapDeps([30,1,2,3,31,32,33]))),zt=(0,D.lazy)(()=>F(()=>import(`./CriticReviewDetailPage-CT8lklh_.js`),__vite__mapDeps([34,1,2,3,4,8,14]))),Bt=(0,D.lazy)(()=>F(()=>import(`./SeriesHub-C6ydRHut.js`),__vite__mapDeps([35,1]))),Vt=(0,D.lazy)(()=>F(()=>import(`./SportsHub-BF__odTU.js`),__vite__mapDeps([36,1]))),Ht=(0,D.lazy)(()=>F(()=>import(`./GamesAndBooksHub-H5I47-HJ.js`),__vite__mapDeps([37,1,33]))),Ut=(0,D.lazy)(()=>F(()=>import(`./NewsHub-h5qex2Fo.js`),__vite__mapDeps([38,1,33]))),Wt=(0,D.lazy)(()=>F(()=>import(`./EmergencyHub-CdfZTYr9.js`),__vite__mapDeps([39,1,40,32,41]))),Gt=(0,D.lazy)(()=>F(()=>import(`./EmergencyDetailPage-CVM9MOC_.js`),__vite__mapDeps([42,1,2,5,40,32]))),Kt=(0,D.lazy)(()=>F(()=>import(`./MusicHub-CYUyAArG.js`),__vite__mapDeps([43,1]))),qt=(0,D.lazy)(()=>F(()=>import(`./TrailersHub-C_KN6lrR.js`),__vite__mapDeps([44,1,45]))),Jt=(0,D.lazy)(()=>F(()=>import(`./EventsHub-DV2iCd-S.js`),__vite__mapDeps([46,1,3,32]))),Yt=(0,D.lazy)(()=>F(()=>import(`./BlogHub-Dsk_7eF5.js`),__vite__mapDeps([47,1,2,3,6,4,7,8]))),Xt=(0,D.lazy)(()=>F(()=>import(`./GalleriesHub-CsY9mEc-.js`),__vite__mapDeps([48,1,2,9,33]))),Zt=(0,D.lazy)(()=>F(()=>import(`./BookmarksDrawer-DQU5SGfW.js`),__vite__mapDeps([49,1]))),Qt=(0,D.lazy)(()=>F(()=>import(`./CareersPage-DO_tP5VU.js`),__vite__mapDeps([50,1,2,3,31,11,7,45]))),$t=(0,D.lazy)(()=>F(()=>import(`./AuthModal-D5OKIUGQ.js`),__vite__mapDeps([51,1,31,52])));function L(){return(0,O.jsxs)(`div`,{style:{minHeight:`60vh`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:`14px`,padding:`48px 16px`,color:`var(--text-muted, #94a3b8)`},children:[(0,O.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`50%`,border:`3px solid rgba(255, 184, 0, 0.2)`,borderTopColor:`#ffb800`,animation:`oakshow-spin 0.75s linear infinite`}}),(0,O.jsx)(`style`,{children:`@keyframes oakshow-spin { to { transform: rotate(360deg); } }`})]})}function en(e){return{id:e,title:(e||`Movie Title`).replace(/([A-Z])/g,` $1`).trim(),year:`2018`,language:`Hindi / English`,genre:`Drama, Action`,poster:``,ratings:[{source:`OakShow`,score:`8.0/10`},{source:`IMDb`,score:`7.5/10`}],bookings:[{provider:`BookMyShow`,url:`https://in.bookmyshow.com`,label:`Book Tickets`}],cast:[],videos:[],gallery:[]}}function tn(){let{route:e,navigate:t}=Ye(),[n,r]=(0,D.useState)(!1),[i,a]=(0,D.useState)(null),[o,s]=(0,D.useState)(!1),[c,l]=(0,D.useState)(()=>I(`homeBootstrap`)||null),[u,d]=(0,D.useState)(()=>I(`moviesLite`)||[]),[p,m]=(0,D.useState)(()=>I(`seriesLite`)||[]),[_,v]=(0,D.useState)(()=>I(`seriesFull`)||[]),[y,ee]=(0,D.useState)(()=>I(`releases`)||[]),[S,re]=(0,D.useState)(()=>I(`reviews`)||[]),[ie,ae]=(0,D.useState)(()=>I(`critics`)||[]),[oe,se]=(0,D.useState)(()=>I(`games`)||[]),[ce,le]=(0,D.useState)(()=>I(`books`)||[]),[de,fe]=(0,D.useState)(()=>I(`sports`)||[]),[C,w]=(0,D.useState)(()=>I(`news`)||[]),[pe,me]=(0,D.useState)(()=>I(`blogs`)||[]),[ge,_e]=(0,D.useState)(()=>I(`galleries`)||[]),[xe,Se]=(0,D.useState)(()=>I(`emergencies`)||[]),[Ce,we]=(0,D.useState)(()=>I(`music`)||[]),[Te,Ee]=(0,D.useState)(()=>I(`events`)||[]),[De,Oe]=(0,D.useState)(()=>I(`trailers`)||[]),[ke,Ae]=(0,D.useState)(()=>I(`searchIndex`)||[]),[A,je]=(0,D.useState)(()=>{if((e.type===`movie`||e.type===`legacy`)&&e.id){let t=Ct(e.id);if(t)return{routeId:e.id,kind:`movie`,data:t}}return{routeId:null,kind:null,data:null}}),[Me,j]=(0,D.useState)(!1),[Fe,Ie]=(0,D.useState)(`All`),[Le,Re]=(0,D.useState)(`All`),[ze,Be]=(0,D.useState)(`All`),[Ue,We]=(0,D.useState)(`All`),[Ge,Ke]=(0,D.useState)(`latest-high`),[qe,Je]=(0,D.useState)(24),[P,Xe]=(0,D.useState)(()=>{try{let e=localStorage.getItem(`oakshow_watchlist`);return e?JSON.parse(e):[]}catch{return[]}}),[Ze,Qe]=(0,D.useState)(null),[$e,et]=(0,D.useState)(!1),[tt,nt]=(0,D.useState)(`signin`),at=(0,D.useRef)(null);(0,D.useEffect)(()=>{let e=!0,t=null,n=setTimeout(()=>{F(()=>import(`./firebase-C3O8FmAO.js`).then(n=>{e&&(at.current=n,t=n.onAuthChange(async t=>{if(e&&(Qe(t),t))try{let e=await n.fetchWatchlistFromCloud(t.uid);if(e&&e.length>0)Xe(r=>{let i=new Map;e.forEach(e=>i.set(e.id,e)),r.forEach(e=>i.set(e.id,e));let a=Array.from(i.values());return n.saveWatchlistToCloud(t.uid,a),a});else{let e=localStorage.getItem(`oakshow_watchlist`);if(e){let r=JSON.parse(e);r.length>0&&n.saveWatchlistToCloud(t.uid,r)}}}catch(e){console.warn(`Watchlist sync error:`,e)}}))}),[]).catch(()=>{})},300);return()=>{e=!1,clearTimeout(n),typeof t==`function`&&t()}},[]);let St=(e=`signin`)=>{nt(e),et(!0)},tn=async()=>{try{let e=at.current||await F(()=>import(`./firebase-C3O8FmAO.js`),[]);at.current=e,await e.logoutUser()}catch{}Qe(null)};(0,D.useEffect)(()=>{if(!n||ke.length>0)return;let e=!0;return xt().then(t=>{e&&Ae(t||[])}).catch(()=>{}),()=>{e=!1}},[n,ke.length]),(0,D.useEffect)(()=>{let t=!0,n=e.type,r=e.id;async function i(){if(n===`discover`){if(!I(`homeBootstrap`)){j(!0);let e=await rt();t&&(l(e),j(!1))}return}if([`indian`,`hollywood`,`international`,`ott`,`upcoming`].includes(n)){if(!I(`moviesLite`)){j(!0);let e=await it();t&&(d(e||[]),j(!1))}return}if(n===`series-hub`||n===`series`&&!r){if(!I(`seriesLite`)){j(!0);let e=await ot();t&&(m(e||[]),j(!1))}return}if(n===`series`&&r||n===`episode`){I(`seriesFull`)||j(!0);let e=await st();t&&(v(e||[]),j(!1)),I(`moviesLite`)||it().then(e=>{t&&d(e||[])}).catch(()=>{});return}if(n===`releases`){(!I(`releases`)||!I(`moviesLite`))&&j(!0);let[e,n]=await Promise.all([ct(),it()]);t&&(ee(e||[]),d(n||[]),j(!1));return}if(n===`reviews`){I(`reviews`)||j(!0);let e=await lt();t&&(re(e||[]),j(!1));return}if(n===`critic`||n===`critic-review`||n===`review-detail`){(!I(`reviews`)||!I(`critics`))&&j(!0);let[e,n]=await Promise.all([lt(),ut()]);t&&(re(e||[]),ae(n||[]),j(!1));return}if(n===`sports-hub`||n===`sports`){I(`sports`)||j(!0);let e=await pt();t&&(fe(e||[]),j(!1));return}if([`games-books`,`game`,`book`,`games`,`books`].includes(n)){(!I(`games`)||!I(`books`))&&j(!0);let[e,n]=await Promise.all([dt(),ft()]);t&&(se(e||[]),le(n||[]),j(!1));return}if(n===`news`){I(`news`)||j(!0);let e=await mt();t&&(w(e||[]),j(!1));return}if(n===`blog`){I(`blogs`)||j(!0);let e=await ht();t&&(me(e||[]),j(!1));return}if(n===`galleries`||n===`gallery`){I(`galleries`)||j(!0);let e=await gt();t&&(_e(e||[]),j(!1));return}if(n===`emergencies`||n===`emergency`||n===`emergency-detail`){I(`emergencies`)||j(!0);let e=await _t();t&&(Se(e||[]),j(!1));return}if(n===`music`){I(`music`)||j(!0);let e=await vt();t&&(we(e||[]),j(!1));return}if(n===`trailers`){I(`trailers`)||j(!0);let e=await bt();t&&(Oe(e||[]),j(!1));return}if(n===`events`){I(`events`)||j(!0);let e=await yt();t&&(Ee(e||[]),j(!1));return}if(n===`movie`||n===`legacy`){let e=(r||``).toLowerCase().replace(/\.html$/,``);if(e===`careers`)return;let n=Ct(e),i=e.includes(`posters`)||e.includes(`wallpapers`)||e.includes(`stills`)||e.startsWith(`galleries-`)||e===`30-feel-good-films-to-watch-during-lockdown`;if(n&&!i){je({routeId:r,kind:`movie`,data:n}),j(!1),I(`moviesLite`)||it().then(e=>{t&&d(e||[])}).catch(()=>{}),I(`seriesLite`)||ot().then(e=>{t&&m(e||[])}).catch(()=>{});return}if(j(!0),!i){let n=await wt(e);if(!t)return;if(n){je({routeId:r,kind:`movie`,data:n}),j(!1),I(`moviesLite`)||it().then(e=>{t&&d(e||[])}).catch(()=>{}),I(`seriesLite`)||ot().then(e=>{t&&m(e||[])}).catch(()=>{});return}}let[a,o,s,c,l,u,f,p,h]=await Promise.all([_t(),gt(),ht(),lt(),ct(),pt(),dt(),ft(),st()]);if(!t)return;Se(a||[]),_e(o||[]),me(s||[]),re(c||[]),ee(l||[]),fe(u||[]),se(f||[]),le(p||[]),v(h||[]);let g=e.replace(/[^a-z0-9]/g,``),_=(a||[]).find(t=>{let n=(t.legacyFilename||``).toLowerCase().replace(/^.*\//,``).replace(/\.html$/,``);return t.id?.toLowerCase()===e||t.slug?.toLowerCase()===e||n&&n===e});if(_){je({routeId:r,kind:`emergency`,data:_}),j(!1);return}let y=(o||[]).find(t=>t.id?.toLowerCase()===e||t.filename?.toLowerCase().replace(`.html`,``)===e||t.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===g);if(y||e.includes(`posters`)||e.includes(`wallpapers`)||e.includes(`stills`)){je({routeId:r,kind:`gallery`,data:y||(o||[])[0]}),j(!1);return}let b=(s||[]).find(t=>t.id?.toLowerCase()===e||t.link?.toLowerCase().replace(`.html`,``).endsWith(e));if(b){je({routeId:r,kind:`blog`,data:b}),j(!1);return}let x=(c||[]).find(t=>t.id?.toLowerCase()===e||t.file?.toLowerCase().replace(`.html`,``)===e||t.link?.toLowerCase().replace(`.html`,``)===e||e.endsWith(`-review`)&&t.id?.toLowerCase().includes(e)||t.link&&e.includes(t.link.toLowerCase().replace(`.html`,``)));if(x){je({routeId:r,kind:`review`,data:x}),j(!1);return}let S=(l||[]).find(t=>t.id?.toLowerCase()===e||t.filename?.toLowerCase().replace(`.html`,``)===e);if(S){je({routeId:r,kind:`release`,data:S}),j(!1);return}let te=(u||[]).find(t=>t.id?.toLowerCase()===e||t.filename?.toLowerCase().replace(`.html`,``)===e);if(te){je({routeId:r,kind:`sport`,data:te}),j(!1);return}let ne=(f||[]).find(t=>t.moreLink?.toLowerCase().replace(`.html`,``)===e||t.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===g);if(ne){je({routeId:r,kind:`game`,data:ne}),j(!1);return}let ie=(p||[]).find(t=>t.id?.toLowerCase()===e||t.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===g);if(ie){je({routeId:r,kind:`book`,data:ie}),j(!1);return}let ae=(h||[]).find(t=>t.id?.toLowerCase()===e||t.slug?.toLowerCase()===e||t.filename?.toLowerCase()===`${e}.html`||t.filename?.toLowerCase().replace(/\.html$/,``)===e||t.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===g||e===`scam1992`&&(t.id===`Scam1992S1`||t.id===`Scam1992`)),oe=1;if(!ae)for(let t of h||[]){if(t.episodes&&t.episodes.length>0){let n=t.episodes.find(t=>t.id?.toLowerCase()===e||t.filename?.toLowerCase().replace(/\.html$/,``)===e||`dbsepisode${t.episodeNumber}`===e);if(n){je({routeId:r,kind:`episode`,data:{episode:n,series:t}}),j(!1);return}}if(t.seasonsData&&t.seasonsData.length>0){let n=t.seasonsData.findIndex(t=>t.filename?.toLowerCase().replace(/\.html$/,``)===e||t.seasonId?.toLowerCase()===e||t.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===g);if(n!==-1){ae=t,oe=n+1;break}}}if(ae){je({routeId:r,kind:`series`,data:{series:ae,seasonNum:oe}}),j(!1),I(`moviesLite`)||it().then(e=>{t&&d(e||[])}).catch(()=>{});return}if(i){let n=await wt(e);if(!t)return;if(n){je({routeId:r,kind:`movie`,data:n}),j(!1);return}}je({routeId:r,kind:`movie`,data:en(r)}),j(!1)}}return i().catch(e=>{console.warn(`Route data load error:`,e),t&&j(!1)}),()=>{t=!1}},[e.type,e.id]);let[nn,rn]=(0,D.useState)(()=>{try{if(typeof document<`u`){let e=document.documentElement.getAttribute(`data-theme`);if(e===`dark`||e===`light`)return e}let e=typeof window<`u`&&(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768);if(!localStorage.getItem(`oakshow_theme_v3`)){let t=e?`dark`:`light`;return localStorage.setItem(`oakshow_theme_v3`,t),t}let t=localStorage.getItem(`oakshow_theme_v3`)||localStorage.getItem(`oakshow_theme_v2`)||localStorage.getItem(`oakshow_theme`);return t===`dark`||t===`light`?t:e?`dark`:`light`}catch{return`light`}});(0,D.useEffect)(()=>{try{document.documentElement.setAttribute(`data-theme`,nn),document.documentElement.style.colorScheme=nn,localStorage.setItem(`oakshow_theme_v3`,nn),localStorage.setItem(`oakshow_theme_v2`,nn),localStorage.setItem(`oakshow_theme`,nn);let e=nn===`dark`?`#030813`:`#ffffff`,t=document.getElementById(`theme-color-meta`)||document.querySelector(`meta[name="theme-color"]`);t&&t.setAttribute(`content`,e)}catch(e){console.error(e)}},[nn]);let an=()=>{rn(e=>e===`dark`?`light`:`dark`)};(0,D.useEffect)(()=>{try{localStorage.setItem(`oakshow_watchlist`,JSON.stringify(P)),Ze?.uid&&at.current&&at.current.saveWatchlistToCloud(Ze.uid,P)}catch(e){console.error(e)}},[P,Ze]),(0,D.useEffect)(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),r(e=>!e))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]);let on=(0,D.useRef)(e.type),sn=e=>!e||!([`movie`,`legacy`,`episode`,`series`].includes(e.type)&&(e.id||e.type===`movie`||e.type===`legacy`||e.type===`episode`)||e.id&&[`game`,`book`,`sports`,`critic`,`emergency-detail`,`releases`].includes(e.type)),cn=e=>!e||!e.type?`discover`:e.type,ln=n=>{if(sn(e)){let t=cn(e);try{sessionStorage.setItem(`oakshow_scroll_${t}`,JSON.stringify({scrollY:window.scrollY||window.pageYOffset||0,visibleCount:qe}))}catch{}}t(n)};(0,D.useEffect)(()=>{if(sn(e)){let t=cn(e),n=null;try{let e=sessionStorage.getItem(`oakshow_scroll_${t}`);e&&(n=JSON.parse(e))}catch{}n&&n.scrollY>0?(n.visibleCount&&n.visibleCount>24&&Je(n.visibleCount),requestAnimationFrame(()=>{window.scrollTo({top:n.scrollY,behavior:`instant`})}),setTimeout(()=>{window.scrollTo({top:n.scrollY,behavior:`instant`})},60)):(Je(24),window.scrollTo({top:0,left:0,behavior:`instant`}))}else window.scrollTo({top:0,left:0,behavior:`instant`})},[e.type,e.id]),(0,D.useEffect)(()=>{if(!sn(e))return;let t=cn(e),n=null,r=()=>{n&&clearTimeout(n),n=setTimeout(()=>{try{let e=window.scrollY||window.pageYOffset||0;e>0&&sessionStorage.setItem(`oakshow_scroll_${t}`,JSON.stringify({scrollY:e,visibleCount:qe}))}catch{}},100)};return window.addEventListener(`scroll`,r,{passive:!0}),()=>{n&&clearTimeout(n),window.removeEventListener(`scroll`,r)}},[e.type,qe]),(0,D.useEffect)(()=>{Je(24);let t=cn(e);try{sessionStorage.removeItem(`oakshow_scroll_${t}`)}catch{}},[Fe,Le,ze,Ue,Ge]),(0,D.useEffect)(()=>{if(on.current!==e.type){let t=sn({type:on.current}),n=sn(e);t&&n&&on.current!==e.type&&(Ie(`All`),Re(`All`),Be(`All`),We(`All`)),on.current=e.type}},[e.type]);let R=e=>{Xe(t=>t.some(t=>t.id===e.id)?t.filter(t=>t.id!==e.id):[...t,e])},un=e=>{Xe(t=>t.filter(t=>t.id!==e))},dn=()=>{Xe([])},fn=c?.totalMovies||u.length||1118,{allGenres:pn,allLanguages:mn,allYears:hn,allPlatforms:gn}=(0,D.useMemo)(()=>{let t=new Set,n=new Set,r=new Set,i=new Set,a=u;return e.type===`indian`?a=u.filter(e=>e.category===`Indian`):e.type===`hollywood`?a=u.filter(e=>e.category===`Hollywood`):e.type===`international`?a=u.filter(e=>e.category===`International`):e.type===`ott`&&(a=u.filter(e=>e.watchOnline&&Array.isArray(e.watchOnline)&&e.watchOnline.some(e=>e.url&&e.url.trim()&&e.url!==`#`))),a.forEach(e=>{e.genre&&(/time\s*loop/i.test(e.genre)&&t.add(`Time Loop`),/time\s*travel/i.test(e.genre)&&t.add(`Time Travel`),e.genre.replace(/time\s*loop/gi,``).replace(/time\s*travel/gi,``).split(/[\/, ]+/).forEach(e=>{e.trim()&&e.length>2&&t.add(e.trim())})),e.language&&e.language.split(/[\/, ]+/).forEach(e=>{e.trim()&&e.length>2&&n.add(e.trim())}),e.year&&r.add(e.year),e.watchOnline&&Array.isArray(e.watchOnline)&&e.watchOnline.forEach(e=>{e.platform&&e.platform.trim()&&e.url&&e.url.trim()&&e.url!==`#`&&i.add(e.platform.trim())})}),{allGenres:[`All`,...Array.from(t).sort()],allLanguages:[`All`,...Array.from(n).sort()],allYears:[`All`,...Array.from(r).sort((e,t)=>t.localeCompare(e))],allPlatforms:[`All`,...Array.from(i).sort()]}},[e.type,u]),_n=(0,D.useMemo)(()=>{if(!u.length)return[];let t=[...u];return e.type===`indian`?t=t.filter(e=>e.category===`Indian`):e.type===`hollywood`?t=t.filter(e=>e.category===`Hollywood`):e.type===`international`?t=t.filter(e=>e.category===`International`):e.type===`ott`&&(t=t.filter(e=>e.watchOnline&&Array.isArray(e.watchOnline)&&e.watchOnline.some(e=>e.url&&e.url.trim()&&e.url!==`#`))),Ue!==`All`&&(t=t.filter(e=>e.watchOnline&&Array.isArray(e.watchOnline)&&e.watchOnline.some(e=>e.platform&&e.platform.trim().toLowerCase()===Ue.toLowerCase()&&e.url&&e.url.trim()&&e.url!==`#`))),Fe!==`All`&&(t=t.filter(e=>e.genre&&e.genre.toLowerCase().includes(Fe.toLowerCase()))),Le!==`All`&&(t=t.filter(e=>e.language&&e.language.toLowerCase().includes(Le.toLowerCase()))),ze!==`All`&&(t=t.filter(e=>e.year===ze)),t.sort((e,t)=>{if(Ge===`latest-high`){let n=parseInt(e.year,10)||0,r=parseInt(t.year,10)||0;return r===n?(t.score||0)-(e.score||0):r-n}if(Ge===`newest`){let n=parseInt(e.year,10)||0,r=parseInt(t.year,10)||0;return r===n?(e.title||``).localeCompare(t.title||``):r-n}if(Ge===`oldest`){let n=parseInt(e.year,10)||9999,r=parseInt(t.year,10)||9999;return n===r?(e.title||``).localeCompare(t.title||``):n-r}if(Ge===`rating-high`||Ge===`rating`){let n=typeof e.score==`number`?e.score:parseFloat(e.ratings?.[0]?.score)||0,r=typeof t.score==`number`?t.score:parseFloat(t.ratings?.[0]?.score)||0;if(r!==n)return r-n;let i=parseInt(e.year,10)||0;return(parseInt(t.year,10)||0)-i}if(Ge===`rating-low`){let n=typeof e.score==`number`?e.score:parseFloat(e.ratings?.[0]?.score)||0,r=typeof t.score==`number`?t.score:parseFloat(t.ratings?.[0]?.score)||0;if(n!==r)return n-r;let i=parseInt(e.year,10)||0;return(parseInt(t.year,10)||0)-i}return Ge===`title-desc`?(t.title||``).localeCompare(e.title||``):(e.title||``).localeCompare(t.title||``)}),t},[u,e.type,Fe,Le,ze,Ue,Ge]),vn=e=>{if(r(!1),!e)return;let n=(e.type||``).toLowerCase(),i=e.filename||e.fileName||(e.cleanUrl?e.cleanUrl.replace(/^\/+/,``):``),a=e.id||(i?i.replace(/\.html$/i,``):``)||(e.title?e.title.replace(/[^a-zA-Z0-9]/g,``):``);if(!(!a&&!e.title)){if(n===`careers`||a?.toLowerCase()===`careers`){t(`careers`);return}if(n===`emergency`||n===`emergencies`)t(`emergency/${a}`);else if(n===`music`)t(`music`);else if(n===`trailer`||n===`trailers`)t(`trailers`);else if(n===`event`||n===`events`)t(`events`);else if(n===`movie`){let n=u.find(t=>a&&t.id?.toLowerCase()===a.toLowerCase()||e.title&&t.title?.toLowerCase()===e.title.toLowerCase()||t.aliases&&a&&t.aliases.some(e=>e.toLowerCase().replace(/\.html$/i,``)===a.toLowerCase())),r=n?n.id:a||i.replace(/\.html$/i,``);r&&t(`movie/${r}`)}else if(n===`episode`||a&&a.toLowerCase().startsWith(`dbsepisode`))t(i?i.replace(/\.html$/i,``):`episode/${a}`);else if(n===`series`)t(`series/${a}`);else if(n===`game`)t(`game/${a}`);else if(n===`book`)t(`book/${a}`);else if(n===`sports`)t(`sports/${a}`);else if(n===`review`)t(`reviews`);else{let n=u.find(t=>a&&t.id?.toLowerCase()===a.toLowerCase()||e.title&&t.title?.toLowerCase()===e.title.toLowerCase()),r=n?n.id:a;r&&t(`movie/${r}`)}}},yn=(0,D.useMemo)(()=>[`discover`,`indian`,`hollywood`,`international`,`ott`,`releases`,`upcoming`,`reviews`,`sports-hub`,`games-books`,`news`,`blog`,`galleries`,`emergencies`,`music`,`trailers`,`events`].includes(e.type)?e.type:e.type===`emergency`||e.type===`emergency-detail`?`emergencies`:e.type===`gallery`?`galleries`:e.type===`series`||e.type===`series-hub`||e.type===`episode`?`series`:e.type===`sports`?`sports`:e.type===`game`||e.type===`book`||e.type===`games`||e.type===`books`?`games-books`:(e.type,`discover`),[e.type]),z={setActiveTab:t,openSearch:()=>r(!0),bookmarkCount:P.length,onOpenBookmarks:()=>s(!0),totalMoviesCount:fn,currentUser:Ze,onOpenAuth:St,onLogout:tn,theme:nn,onToggleTheme:an},B=()=>(0,O.jsxs)(O.Fragment,{children:[i&&(0,O.jsx)(D.Suspense,{fallback:null,children:(0,O.jsx)(Mt,{video:i,onClose:()=>a(null)})}),n&&(0,O.jsx)(D.Suspense,{fallback:null,children:(0,O.jsx)(Nt,{isOpen:n,onClose:()=>r(!1),searchIndex:ke,onSelectItem:vn})}),o&&(0,O.jsx)(D.Suspense,{fallback:null,children:(0,O.jsx)(Zt,{isOpen:o,onClose:()=>s(!1),bookmarks:P,onRemoveBookmark:un,onClearAll:dn,onSelectMovie:e=>{s(!1),t(`movie/${e.id}`)},currentUser:Ze,onOpenAuth:St})}),$e&&(0,O.jsx)(D.Suspense,{fallback:null,children:(0,O.jsx)($t,{isOpen:$e,onClose:()=>et(!1),initialMode:tt,onSuccess:e=>Qe(e)})})]});if(e.type===`careers`||(e.type===`legacy`||e.type===`movie`)&&(e.id||``).toLowerCase().replace(/\.html$/,``)===`careers`)return M(`Careers at OakShow | Now Become a Critic`,`Have you ever dreamed to be a movie, series, or game critic? Make that dream a reality with OakShow. Join the OakForce, publish verified reviews, and become a critic on OakShow.`,`/images/become-a-movie-critic.jpg`,`https://oakshow.in/Careers.html`),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Qt,{onNavigate:t,onBack:()=>t(`reviews`)})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});if(e.type===`movie`||e.type===`legacy`){if(!(A.routeId===e.id&&A.kind)||Me)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:yn,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});if(A.kind===`emergency`){let e=A.data;return M(`${e.title} — OakShow Emergency & Disaster Relief Dispatch`,e.summary,e.banner||e.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`emergencies`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Gt,{emergency:e,onNavigate:t,onBack:()=>t(`emergencies`)})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`gallery`){let e=A.data;return e&&M(`${e.title} — OakShow HD Wallpapers & Photo Vault`,e.description,e.coverImage),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`galleries`,...z}),(0,O.jsx)(`div`,{className:`container tab-view`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Xt,{galleriesData:ge,onNavigate:t,onSelectMovie:e=>t(`movie/${e}`)})})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`blog`){let e=A.data,t=e.link.startsWith(`/`)?e.link:`/${e.link}`;if(typeof window<`u`&&!window.location.pathname.endsWith(e.link))return window.location.href=t,null}if(A.kind===`review`){let e=A.data;return M(`${e.title} — OakShow Critic Review`,e.excerpt||e.plot||`Read verified film critic reviews on OakShow.`,e.banner),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(zt,{review:e,allReviews:S,onNavigate:t,bookmarks:P,onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`release`){let e=A.data;return M(e.title?`${e.title} — OakShow Release Matrix`:`Cinema Releases ${e.month} ${e.year} — OakShow`,`Explore all movies released in ${e.month} ${e.year} on OakShow`),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`releases`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(jt,{releaseItem:e,movies:u,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`sport`){let e=A.data;return M(e.metaTitle||`${e.title} Schedule & Results — OakShow Sports`,e.meta?.description,e.meta?.ogImage),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`sports`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(At,{tournament:e,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`game`){let e=A.data;return M(e.metaTitle||`${e.title} Game Ratings & Reviews — OakShow`,e.description,e.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Ot,{game:e,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`book`){let e=A.data;return M(e.metaTitle||`${e.title} Book Review & Overview — OakShow`,e.description,e.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(kt,{book:e,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`episode`){let{episode:e,series:n}=A.data,r=`${n.title} Episode ${e.episodeNumber}: ${e.title} — OakShow`,i=e.thumbnail?e.thumbnail.startsWith(`/`)?e.thumbnail:`/${e.thumbnail}`:Ne(n),a=`https://oakshow.in/${e.filename||`${e.id}.html`}`;return M(r,e.plot||n.description,i,a,`video.episode`),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Dt,{episode:e,series:n,allEpisodes:n.episodes||[],onNavigate:t,isBookmarked:P.some(t=>t.id===e.id||t.id===n.id),onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(A.kind===`series`){let{series:n,seasonNum:r}=A.data,i=n.metaTitle||`${n.title} All Ratings, Episodes & Reviews — OakShow`,a=Pe(n),o=Ne(n),s={"@context":`https://schema.org`,"@type":`TVSeries`,name:n.title,description:n.description,image:o,url:a};return M(i,n.description,o,a,`video.tv_show`,s),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Et,{series:n,allSeries:_,allMovies:u,initialEpisodeId:e.episodeId,initialSeason:r,onNavigate:t,isBookmarked:P.some(e=>e.id===n.id),onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}let n=A.data||en(e.id),r=n.metaTitle||`${n.title}${n.year?` (${n.year})`:``} All Ratings, Reviews, Tickets & Stills — OakShow`,i=Pe(n),a=Ne(n),o={"@context":`https://schema.org`,"@type":`Movie`,name:n.title,description:n.description||n.plot,image:a,url:i,datePublished:n.year||n.releaseDate,director:n.director?{"@type":`Person`,name:n.director}:void 0,aggregateRating:n.ratings&&n.ratings.length>0?{"@type":`AggregateRating`,ratingValue:n.ratings[0].score,bestRating:`10`,ratingCount:`100`}:void 0};return M(r,n.description,a,i,`video.movie`,o),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:yn,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Tt,{movie:n,allMovies:u,allSeries:p,onNavigate:t,isBookmarked:P.some(e=>e.id===n.id),onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`series`&&e.id){if(!_.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase().replace(/\.html$/,``),r=1,i=_.find(e=>e.id?.toLowerCase()===n||e.slug?.toLowerCase()===n||e.filename?.toLowerCase()===`${n}.html`||e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``));if(!i){for(let e of _)if(e.seasonsData&&e.seasonsData.length>0){let t=e.seasonsData.findIndex(e=>e.filename?.toLowerCase().replace(/\.html$/,``)===n||e.seasonId?.toLowerCase()===n||e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``));if(t!==-1){i=e,r=t+1;break}}}!i&&u.length&&(i=u.find(e=>e.id?.toLowerCase()===n||e.slug?.toLowerCase()===n||e.filename?.toLowerCase()===`${n}.html`||e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``))),i||=_[0];let a=i?.metaTitle||`${i?.title} All Ratings, Episodes & Reviews — OakShow`,o=Pe(i),s=Ne(i),c={"@context":`https://schema.org`,"@type":`TVSeries`,name:i?.title,description:i?.description,image:s,url:o};return M(a,i?.description,s,o,`video.tv_show`,c),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Et,{series:i,allSeries:_,allMovies:u,initialEpisodeId:e.episodeId,initialSeason:r,onNavigate:t,isBookmarked:P.some(e=>e.id===i.id),onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`episode`&&e.id){if(!_.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase().replace(/\.html$/,``),r=null,i=null;for(let e of _)if(e.episodes&&e.episodes.length>0){let t=e.episodes.find(e=>e.id?.toLowerCase()===n||e.filename?.toLowerCase().replace(/\.html$/,``)===n||`dbsepisode${e.episodeNumber}`===n);if(t){r=e,i=t;break}}if(!r){r=_.find(e=>e.id===`DragonBallSuperTvSeries`)||_[0];let e=r?.episodes||[];i=e.find(e=>e.id?.toLowerCase()===n||e.filename?.toLowerCase()===`${n}.html`||e.filename?.toLowerCase()===n||e.episodeNumber===parseInt(n.replace(/\D/g,``),10))||e[e.length-1]||e[0]}let a=r?.episodes||[],o=i?.title||`Episode`,s=i?.episodeNumber||``,c=r?.title||`Web Series`,l=`${c} Episode ${s}: ${o} — All Ratings, Air Dates & Plot — OakShow`,u=Pe(i),d=Ne(r),f={"@context":`https://schema.org`,"@type":`TVEpisode`,name:o,episodeNumber:s,partOfSeries:{"@type":`TVSeries`,name:c},description:i?.plot,image:i?.thumbnail?i.thumbnail.startsWith(`/`)?i.thumbnail:`/${i.thumbnail}`:d,url:u};return M(l,i?.plot,d,u,`video.tv_show`,f),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`series`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Dt,{episode:i,series:r,allEpisodes:a,onNavigate:t,isBookmarked:P.some(e=>e.id===r.id),onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`game`&&e.id){if(!oe.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase(),r=oe.find(e=>e.moreLink?.toLowerCase().replace(`.html`,``)===n||e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``))||oe[0];return M(r?.metaTitle||`${r?.title} Game Ratings & Reviews — OakShow`,r?.description,r?.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Ot,{game:r,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`book`&&e.id){if(!ce.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase(),r=ce.find(e=>e.id?.toLowerCase()===n||e.title?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``))||ce[0];return M(r?.metaTitle||`${r?.title} Book Review & Overview — OakShow`,r?.description,r?.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`games-books`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(kt,{book:r,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`sports`&&e.id){if(!de.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`sports`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase(),r=de.find(e=>e.id?.toLowerCase()===n||e.filename?.toLowerCase().replace(`.html`,``)===n)||de[0];return M(r?.metaTitle||`${r?.title} Schedule & Results — OakShow Sports`,r?.meta?.description,r?.meta?.ogImage),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`sports`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(At,{tournament:r,onNavigate:t})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`releases`&&e.id){if(!y.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`releases`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase(),r=y.find(e=>e.id?.toLowerCase()===n||e.filename?.toLowerCase().replace(`.html`,``)===n);if(r)return M(r.title?`${r.title} — OakShow Release Matrix`:`Cinema Releases ${r.month} ${r.year} — OakShow`,`Explore all movies released in ${r.month} ${r.year} on OakShow`),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`releases`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(jt,{releaseItem:r,movies:u,onNavigate:t,onPlayTrailer:a,bookmarks:P,onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if(e.type===`critic`&&e.id){if(!ie.length&&!S.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase(),r=ie.find(e=>e.id.toLowerCase()===n||e.slug?.toLowerCase()===n||e.name?.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``));if(!r){let e=S.find(e=>e.criticId&&e.criticId.toLowerCase()===n||e.author&&e.author.toLowerCase().replace(/[^a-z0-9]/g,``)===n.replace(/[^a-z0-9]/g,``));r=e?{id:e.criticId||n,slug:e.criticId||n,name:e.criticName||e.author,designation:`${e.outlet||e.author} Verified Critic`,location:`National & Global Cinema Editorial`,joiningDate:`August 2023`,avatar:e.criticAvatar||`/favicon.png`,coverImage:e.banner||`pics/Films/Jailer/2.jpeg`,bio:`Verified film critic and editorial coverage by ${e.author}. Published across OakShow Certified Reviews.`,hobbies:`Film Criticism, Indian Cinema, Mass Entertainers`,socials:e.url?[{platform:`Website`,url:e.url}]:[],featuredPosters:[e.banner||`pics/Films/Jailer/1.jpeg`],totalReviews:S.filter(t=>t.criticId===e.criticId||t.author===e.author).length,avgRating:e.score?String(e.score):`3.5`}:ie[0]}return r&&M(`${r.name} — OakShow Certified Critic Profile`,r.bio,r.avatar),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Rt,{critic:r,allReviews:S,onNavigate:t,onBack:()=>t(`reviews`)})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if((e.type===`critic-review`||e.type===`review-detail`)&&e.id){if(!S.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase().replace(`.html`,``).replace(/^\/+/,``),r=S.find(e=>e.id?.toLowerCase()===n||e.link?.toLowerCase().replace(`.html`,``)===n||e.file?.toLowerCase().replace(`.html`,``)===n||n.endsWith(`-review`)&&e.id?.toLowerCase().includes(n)||e.link&&n.includes(e.link.toLowerCase().replace(`.html`,``)))||S[0];return M(r?`${r.title} — OakShow Critic Review`:`OakShow Film Critic Review`,r?.excerpt||r?.plot||`Read verified film critic reviews on OakShow.`,r?.banner),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`reviews`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(zt,{review:r,allReviews:S,onNavigate:t,bookmarks:P,onToggleBookmark:R})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if((e.type===`emergency-detail`||e.type===`emergency`)&&e.id){if(!xe.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`emergencies`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase().replace(/[^a-z0-9]/g,``),r=xe.find(e=>{let t=(e.legacyFilename||``).toLowerCase().replace(/^.*\//,``).replace(/\.html$/,``).replace(/[^a-z0-9]/g,``);return e.id.toLowerCase().replace(/[^a-z0-9]/g,``)===n||e.slug.toLowerCase().replace(/[^a-z0-9]/g,``)===n||t&&t===n})||xe[0];return M(`${r.title} — OakShow Emergency & Disaster Relief Dispatch`,r.summary,r.banner||r.poster),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`emergencies`,...z}),(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Gt,{emergency:r,onNavigate:t,onBack:()=>t(`emergencies`)})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}if((e.type===`gallery`||e.type===`galleries`)&&e.id){if(!ge.length)return(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`galleries`,...z}),(0,O.jsx)(L,{}),(0,O.jsx)(N,{onSelectCategory:t}),B()]});let n=e.id.toLowerCase().replace(/\.html$/i,``),r=ge.find(e=>{let t=(e.id||``).toLowerCase().replace(/\.html$/i,``),r=(e.filename||``).toLowerCase().replace(/\.html$/i,``).replace(/^galleries\//i,``),i=(e.movieSlug||``).toLowerCase();return t===n||r===n||i===n||n.includes(t)||t.includes(n)||e.title&&e.title.toLowerCase().includes(n)});if(r)return M(`${r.title} — OakShow HD Gallery & Posters Vault`,r.description||`Explore ${r.title} official HD posters, photoshoot stills, and wallpapers on OakShow`,r.coverImage),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:`galleries`,...z}),(0,O.jsx)(`div`,{className:`container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Xt,{galleriesData:ge,initialGalleryId:r.id,onNavigate:t,onSelectMovie:e=>t(`movie/${e}`)})})}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}return e.type===`discover`?M(`OakShow-The One Destination For Everything On Entertainment`,`Unified movie ratings, critic reviews, showtimes, trailers and bookings in one place.`):e.type===`indian`?M(`Indian Cinema (Bollywood, Tollywood, Kollywood & Mollywood) — OakShow`,`Browse verified ratings, reviews, streaming providers and bookings for Indian movies.`):e.type===`hollywood`?M(`Hollywood Studio Blockbusters & Classics — OakShow`,`Browse verified ratings, reviews, streaming providers and bookings for Hollywood blockbusters.`):e.type===`international`?M(`International Cinema, Anime & World Movies — OakShow`,`Explore global cinema, Japanese anime, and European releases on OakShow.`):e.type===`ott`?M(`Movies on OTT & Online Streaming Platforms — OakShow`,`Browse movies streaming on Netflix, Amazon Prime Video, Sun NXT, Disney+ Hotstar, SonyLIV, ZEE5, Apple TV, and more.`):e.type===`series-hub`||e.type===`series`?M(`Web Series & Television Shows Vault — OakShow`,`Binge-worthy web series, episode guides, ratings, and streaming platforms.`):e.type===`releases`?M(`Cinema Release Matrix & Monthly Calendars (2015–2022+) — OakShow`,`Complete month-by-month release schedules for Indian and Hollywood films.`):e.type===`upcoming`?M(`Upcoming Movies & Anticipated Premiere Countdown — OakShow`,`Explore anticipated theatrical releases, upcoming blockbusters, trailers, and advance ticket booking alerts for Indian cinema and Hollywood.`):e.type===`reviews`?M(`OakShow Editorial & Critic Reviews — Certified Ratings & Remarks`,`Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.`):e.type===`remarks`?M(`OakShow Remarks & Meaning Guide — 4 Certified Verdicts`,`Understanding OakShow official verdict remarks: Must Watch, Safe to Watch, Above Average, and Warning.`):e.type===`sports-hub`||e.type===`sports`?M(`Sports Tournaments & World Cup Archives — OakShow`,`2018 FIFA World Cup, Women's Hockey World Cup, and football schedules.`):e.type===`games-books`||e.type===`games`||e.type===`books`?M(`Video Games & Recommended Literature Shortlists — OakShow`,`Shortlisted top video games and must-read books.`):e.type===`news`?M(`OakShow News & Current Affairs Reports — Verified Cinema & Box Office Bulletins`,`Verified cinema headlines, box office milestones, and current affairs reports.`):e.type===`galleries`||e.type===`gallery`?M(`OakShow Movie Galleries & Character Posters Vault — HD Wallpapers & Stills`,`High-definition official movie wallpapers, photoshoot stills, character posters, and photo archives.`):e.type===`blog`?M(`OakShow Cinema Perspectives & Editorial Essays`,`In-depth cinema features, retrospectives, and cultural commentary.`):e.type===`emergencies`||e.type===`emergency`?M(`Public Emergencies, Helplines & Disaster Relief — OakShow`,`Official helplines, relief funds, and emergency response portals.`):e.type===`music`?M(`Soundtracks, Scores & Audio Launches — OakShow`,`Explore official movie soundtracks, audio jukeboxes, and background scores.`):e.type===`trailers`?M(`Trailers, Teasers & Video Vault — OakShow`,`High-definition official teasers, promos, and first look trailers.`):e.type===`events`&&M(`Film Festivals, Award Galas & Cinema Events — OakShow`,`Coverage of film awards, galas, and industry festivals.`),(0,O.jsxs)(`div`,{className:`app-root`,children:[(0,O.jsx)(k,{activeTab:yn,...z}),(0,O.jsxs)(`main`,{className:`main-content`,children:[e.type===`discover`&&(c?(0,O.jsxs)(`div`,{className:`tab-view animate-fade-in`,children:[(0,O.jsx)(Ve,{movies:c.heroMovies,onSelectMovie:e=>ln(e.filename?e.filename.replace(/\.html$/,``):`movie/${e.id}`),onPlayTrailer:a}),(0,O.jsxs)(`div`,{className:`container`,children:[(0,O.jsxs)(`div`,{className:`home-quick-hubs glass-panel`,children:[(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`indian`),children:[(0,O.jsx)(ne,{size:18,className:`text-gold`}),(0,O.jsx)(`span`,{children:`Indian Cinema`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`hollywood`),children:[(0,O.jsx)(b,{size:18,className:`text-red`}),(0,O.jsx)(`span`,{children:`Hollywood`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`international`),children:[(0,O.jsx)(T,{size:18,className:`text-cyan`}),(0,O.jsx)(`span`,{children:`International`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`ott`),children:[(0,O.jsx)(ue,{size:18,className:`text-cyan`}),(0,O.jsx)(`span`,{children:`OTT Releases`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`series-hub`),children:[(0,O.jsx)(be,{size:18,className:`text-red`}),(0,O.jsx)(`span`,{children:`Web Series`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`releases`),children:[(0,O.jsx)(h,{size:18,className:`text-cyan`}),(0,O.jsx)(`span`,{children:`Movies Released`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`upcoming`),children:[(0,O.jsx)(x,{size:18,className:`text-gold`}),(0,O.jsx)(`span`,{children:`Upcoming Movies`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`reviews`),children:[(0,O.jsx)(E,{size:18,className:`text-gold`}),(0,O.jsx)(`span`,{children:`Critic Reviews`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`sports-hub`),children:[(0,O.jsx)(ye,{size:18,className:`text-gold`}),(0,O.jsx)(`span`,{children:`Sports`})]}),(0,O.jsxs)(`button`,{className:`hub-chip`,onClick:()=>t(`games-books`),children:[(0,O.jsx)(te,{size:18,className:`text-cyan`}),(0,O.jsx)(`span`,{children:`Games & Books`})]}),(0,O.jsxs)(`button`,{className:`hub-chip emergency-hub-chip`,onClick:()=>t(`emergencies`),children:[(0,O.jsx)(he,{size:18,className:`text-red`}),(0,O.jsx)(`span`,{children:`🚨 Emergencies & Relief`})]})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(ve,{size:22,className:`text-red`}),(0,O.jsx)(`h2`,{children:`Latest & Highest Rated Blockbusters`})]}),(0,O.jsxs)(`span`,{className:`section-badge`,children:[c.totalMovies,`+ Available Titles`]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.latestBlockbusters.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(x,{size:22,className:`text-gold`}),(0,O.jsx)(`h2`,{children:`Upcoming Releases & Premieres`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`upcoming`),children:[(0,O.jsxs)(`span`,{children:[`View All Upcoming (`,c.upcomingTotal,`)`]}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.upcomingTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(e.filename?e.filename.replace(/\.html$/,``):`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(ue,{size:22,className:`text-cyan`}),(0,O.jsx)(`h2`,{children:`Movies Streaming on OTT Platforms`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`ott`),children:[(0,O.jsxs)(`span`,{children:[`View All OTT Releases (`,c.ottTotal,`)`]}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.ottTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(ne,{size:22,className:`text-gold`}),(0,O.jsx)(`h2`,{children:`Indian Cinema Blockbusters`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`indian`),children:[(0,O.jsx)(`span`,{children:`View All Indian Cinema`}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.indianTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(b,{size:22,className:`text-red`}),(0,O.jsx)(`h2`,{children:`Hollywood Studio Blockbusters`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`hollywood`),children:[(0,O.jsx)(`span`,{children:`View All Hollywood`}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.hollywoodTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(T,{size:22,className:`text-cyan`}),(0,O.jsx)(`h2`,{children:`International Cinema, Anime & World Movies`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`international`),children:[(0,O.jsx)(`span`,{children:`View All International`}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.internationalTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]}),(0,O.jsxs)(`section`,{className:`feed-section`,children:[(0,O.jsxs)(`div`,{className:`section-header`,children:[(0,O.jsxs)(`div`,{className:`section-title-group`,children:[(0,O.jsx)(be,{size:22,className:`text-cyan`}),(0,O.jsx)(`h2`,{children:`Binge-Worthy Web Series & Television`})]}),(0,O.jsxs)(`button`,{className:`view-all-link`,onClick:()=>t(`series-hub`),children:[(0,O.jsx)(`span`,{children:`Explore Series Hub`}),(0,O.jsx)(f,{size:14})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:c.seriesTop12.map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`series/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))})]})]})]}):(0,O.jsx)(L,{})),(e.type===`indian`||e.type===`hollywood`||e.type===`international`||e.type===`ott`)&&(u.length?(0,O.jsxs)(`div`,{className:`tab-view animate-fade-in container`,children:[(0,O.jsxs)(`div`,{className:`catalog-header-banner glass-panel`,children:[(0,O.jsx)(`div`,{className:`badge ${e.type===`hollywood`?`badge-red`:e.type===`international`||e.type===`ott`?`badge-cyan`:`badge-gold`}`,children:e.type===`indian`?`INDIAN CINEMA ARCHIVE`:e.type===`hollywood`?`HOLLYWOOD PORTAL`:e.type===`ott`?`OTT & ONLINE STREAMING`:`INTERNATIONAL CINEMA PORTAL`}),(0,O.jsx)(`h2`,{className:`catalog-main-title`,children:e.type===`indian`?`Bollywood, Tollywood, Kollywood & Mollywood`:e.type===`hollywood`?`Hollywood Studio Blockbusters & Classics`:e.type===`ott`?`Movies Streaming on OTT Platforms`:`World Cinema, Japanese Anime, K-Dramas & European Cinema`}),(0,O.jsx)(`p`,{className:`catalog-subtitle`,children:e.type===`ott`?`Browse verified streaming providers, ratings, and direct watch links for ${_n.length} movies available on OTT.`:`Showing verified ratings, reviews, streaming providers and ticket bookings for ${_n.length} titles.`})]}),(0,O.jsxs)(`div`,{className:`catalog-filters-bar glass-panel`,children:[e.type===`ott`&&gn.length>1&&(0,O.jsxs)(`div`,{className:`filter-item`,children:[(0,O.jsx)(`label`,{children:`Streaming Platform`}),(0,O.jsx)(`select`,{value:Ue,onChange:e=>We(e.target.value),children:gn.map(e=>(0,O.jsx)(`option`,{value:e,children:e},e))})]}),(0,O.jsxs)(`div`,{className:`filter-item`,children:[(0,O.jsx)(`label`,{children:`Genre`}),(0,O.jsx)(`select`,{value:Fe,onChange:e=>Ie(e.target.value),children:pn.map(e=>(0,O.jsx)(`option`,{value:e,children:e},e))})]}),(0,O.jsxs)(`div`,{className:`filter-item`,children:[(0,O.jsx)(`label`,{children:`Language`}),(0,O.jsx)(`select`,{value:Le,onChange:e=>Re(e.target.value),children:mn.map(e=>(0,O.jsx)(`option`,{value:e,children:e},e))})]}),(0,O.jsxs)(`div`,{className:`filter-item`,children:[(0,O.jsx)(`label`,{children:`Release Year`}),(0,O.jsx)(`select`,{value:ze,onChange:e=>Be(e.target.value),children:hn.map(e=>(0,O.jsx)(`option`,{value:e,children:e},e))})]}),(0,O.jsxs)(`div`,{className:`filter-item`,children:[(0,O.jsx)(`label`,{children:`Sort By`}),(0,O.jsxs)(`select`,{value:Ge,onChange:e=>Ke(e.target.value),children:[(0,O.jsx)(`option`,{value:`latest-high`,children:`Latest & Highest Rated (Default)`}),(0,O.jsx)(`option`,{value:`newest`,children:`Newest to Oldest (Release Year)`}),(0,O.jsx)(`option`,{value:`oldest`,children:`Oldest to Newest (Earliest Releases)`}),(0,O.jsx)(`option`,{value:`rating-high`,children:`Highest Rated to Lowest`}),(0,O.jsx)(`option`,{value:`rating-low`,children:`Lowest Rated to Highest`}),(0,O.jsx)(`option`,{value:`title-asc`,children:`Title (A to Z)`}),(0,O.jsx)(`option`,{value:`title-desc`,children:`Title (Z to A)`})]})]})]}),(0,O.jsx)(`div`,{className:`grid-movies`,children:_n.slice(0,qe).map(e=>(0,O.jsx)(He,{movie:e,onSelect:e=>ln(`movie/${e.id}`),onPlayTrailer:a,isBookmarked:P.some(t=>t.id===e.id),onToggleBookmark:R},e.id))}),qe<_n.length&&(0,O.jsx)(`div`,{className:`load-more-wrap`,children:(0,O.jsxs)(`button`,{className:`btn btn-secondary load-more-btn`,onClick:()=>Je(e=>e+24),children:[(0,O.jsxs)(`span`,{children:[`Load More Movies (`,_n.length-qe,` remaining)`]}),(0,O.jsx)(g,{size:16})]})})]}):(0,O.jsx)(L,{})),(e.type===`series-hub`||e.type===`series`&&!e.id)&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:p.length?(0,O.jsx)(Bt,{series:p,onSelectSeries:e=>ln(e.filename?e.filename.replace(/\.html$/,``):`series/${e.id}`),onNavigate:ln,onPlayTrailer:a,bookmarkedIds:P.map(e=>e.id),bookmarks:P,onToggleBookmark:R}):(0,O.jsx)(L,{})})}),e.type===`releases`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:y.length?(0,O.jsx)(Pt,{releases:y,movies:u,onSelectMovie:e=>ln(e.filename?e.filename.replace(/\.html$/,``):`movie/${e.id||e.title}`),onPlayTrailer:a,onNavigate:ln,bookmarks:P,onToggleBookmark:R}):(0,O.jsx)(L,{})})}),e.type===`upcoming`&&(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:u.length?(0,O.jsx)(Ft,{movies:u,onSelectMovie:e=>ln(e),onPlayTrailer:a,onNavigate:ln,bookmarks:P,onToggleBookmark:R}):(0,O.jsx)(L,{})}),e.type===`reviews`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:S.length?(0,O.jsx)(It,{reviews:S,onNavigate:t}):(0,O.jsx)(L,{})})}),e.type===`remarks`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Lt,{onNavigate:t})})}),(e.type===`sports-hub`||e.type===`sports`)&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:de.length?(0,O.jsx)(Vt,{sports:de,onNavigate:t}):(0,O.jsx)(L,{})})}),(e.type===`games-books`||e.type===`game`||e.type===`book`||e.type===`games`||e.type===`books`)&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:!oe.length&&!ce.length?(0,O.jsx)(L,{}):(0,O.jsx)(Ht,{games:oe,books:ce,onNavigate:t,initialTab:e.subTab||(e.type===`book`||e.type===`books`?`books`:`games`)})})}),e.type===`music`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:Ce.length?(0,O.jsx)(Kt,{musicData:Ce,onPlayTrack:e=>a(e)}):(0,O.jsx)(L,{})})}),e.type===`trailers`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:De.length?(0,O.jsx)(qt,{trailersData:De,onPlayVideo:e=>a(e),onSelectMovie:e=>t(`movie/${e}`)}):(0,O.jsx)(L,{})})}),e.type===`events`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:Te.length?(0,O.jsx)(Jt,{eventsData:Te,onPlayTrailer:e=>a(e)}):(0,O.jsx)(L,{})})}),e.type===`news`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:C.length?(0,O.jsx)(Ut,{news:C,onNavigate:t}):(0,O.jsx)(L,{})})}),e.type===`blog`&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:pe.length?(0,O.jsx)(Yt,{blogsData:pe,onNavigate:t,initialBlogId:e.id}):(0,O.jsx)(L,{})})}),(e.type===`galleries`||e.type===`gallery`)&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:ge.length?(0,O.jsx)(Xt,{galleriesData:ge,initialGalleryId:e.id,onNavigate:t,onSelectMovie:e=>t(`movie/${e}`)}):(0,O.jsx)(L,{})})}),(e.type===`emergencies`||e.type===`emergency`)&&(0,O.jsx)(`div`,{className:`tab-view animate-fade-in container`,children:(0,O.jsx)(D.Suspense,{fallback:(0,O.jsx)(L,{}),children:(0,O.jsx)(Wt,{onNavigate:t,onSelectEmergency:e=>t(`emergency/${e.id||e.slug}`)})})})]}),(0,O.jsx)(N,{onSelectCategory:t}),B()]})}function nn(){let[e,t]=(0,D.useState)(0),[n,r]=(0,D.useState)(!1),[i,a]=(0,D.useState)(!1),[o,s]=(0,D.useState)(!1),c=(0,D.useRef)(0),l=(0,D.useRef)(0),u=(0,D.useRef)(!1),f=(0,D.useRef)(!1),p=(0,D.useRef)(!1),m=()=>!!(document.querySelector(`.search-modal-overlay`)||document.querySelector(`.search-modal-backdrop`)||document.querySelector(`.bookmarks-drawer`)||document.querySelector(`.auth-modal`)||document.querySelector(`.video-modal`)||document.querySelector(`.modal-backdrop`)||document.body.classList.contains(`modal-open`)||document.body.classList.contains(`overflow-hidden`)||document.documentElement.classList.contains(`modal-open`));if((0,D.useEffect)(()=>{let e=(e,t)=>{i||m()||((window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0)<=2?(u.current=!0,c.current=e,l.current=t,p.current=!1):u.current=!1)},n=(e,n,a)=>{if(!u.current||i)return;let o=e-c.current,d=Math.abs(n-l.current);if(!f.current&&d>Math.abs(o)){u.current=!1;return}if((window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0)>2&&!f.current){u.current=!1;return}if(o>0){let e=Math.min(115,o**.82*1.5);if(e>8){f.current=!0,r(!0),t(e);let n=e>=70;if(s(n),n&&!p.current){p.current=!0;try{navigator.vibrate&&navigator.vibrate(12)}catch{}}else!n&&p.current&&(p.current=!1);a&&a.cancelable&&a.preventDefault()}}else f.current&&(r(!1),f.current=!1,t(0),s(!1))},d=()=>{if(!(!u.current&&!f.current)&&(u.current=!1,f.current)){if(f.current=!1,r(!1),o){a(!0),t(56);try{navigator.vibrate&&navigator.vibrate(20)}catch{}setTimeout(()=>{window.location.reload()},450)}else t(0),s(!1)}},h=t=>{t.touches.length===1&&e(t.touches[0].clientY,t.touches[0].clientX)},g=e=>{e.touches.length===1&&n(e.touches[0].clientY,e.touches[0].clientX,e)},_=()=>{d()},v=()=>{u.current=!1,f.current=!1,r(!1),t(0),s(!1)},y=t=>{window.innerWidth>820||t.button===0&&e(t.clientY,t.clientX)},b=e=>{if(!(!u.current&&!f.current)){if(e.buttons!==1){f.current&&d();return}n(e.clientY,e.clientX,e)}},x=()=>{(u.current||f.current)&&d()};return window.addEventListener(`touchstart`,h,{passive:!0}),window.addEventListener(`touchmove`,g,{passive:!1}),window.addEventListener(`touchend`,_,{passive:!0}),window.addEventListener(`touchcancel`,v,{passive:!0}),window.addEventListener(`mousedown`,y,{passive:!0}),window.addEventListener(`mousemove`,b,{passive:!1}),window.addEventListener(`mouseup`,x,{passive:!0}),()=>{window.removeEventListener(`touchstart`,h),window.removeEventListener(`touchmove`,g),window.removeEventListener(`touchend`,_),window.removeEventListener(`touchcancel`,v),window.removeEventListener(`mousedown`,y),window.removeEventListener(`mousemove`,b),window.removeEventListener(`mouseup`,x)}},[i,o]),e===0&&!i)return null;let h=Math.min(1,e/70),g=o?180:Math.round(h*180),_=Math.min(e,75),v=Math.min(1,e/24);return(0,O.jsx)(`div`,{className:`oak-ptr-container ${i?`is-refreshing`:``} ${o?`is-threshold`:``}`,style:{transform:`translate3d(-50%, ${_}px, 0)`,opacity:i?1:v,transition:n?`none`:`transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.25s ease`},"aria-hidden":`true`,children:(0,O.jsxs)(`div`,{className:`oak-ptr-badge`,children:[(0,O.jsx)(`div`,{className:`oak-ptr-icon-wrap`,children:i?(0,O.jsx)(pe,{size:17,className:`oak-ptr-spinner-icon`}):(0,O.jsx)(d,{size:17,className:`oak-ptr-arrow-icon ${o?`flipped`:``}`,style:{transform:`rotate(${g}deg)`}})}),(0,O.jsx)(`span`,{className:`oak-ptr-label`,children:i?`Refreshing...`:o?`Release to refresh`:`Pull to refresh`})]})})}function rn(){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(nn,{}),(0,O.jsx)(tn,{})]})}`scrollRestoration`in history&&(history.scrollRestoration=`manual`),Ce.createRoot(document.getElementById(`root`)).render((0,O.jsx)(D.StrictMode,{children:(0,O.jsx)(rn,{})}));export{ue as A,b as B,T as C,w as D,me as E,ne as F,h as G,v as H,te as I,f as J,m as K,S as L,ae as M,ie as N,C as O,re as P,ee as R,E as S,he as T,_ as U,y as V,g as W,c as Y,Se as _,He as a,ye as b,Pe as c,ze as d,Be as f,Oe as g,Ae as h,M as i,se as j,fe as k,Me as l,Ee as m,it as n,j as o,Fe as p,p as q,ot as r,Re as s,I as t,Ne as u,xe as v,ge as w,ve as x,be as y,x as z};