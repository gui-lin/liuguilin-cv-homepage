import{g as L,L as mr}from"./motion-Bo0v6RgN.js";import{M as cs,O as vr,B as Ba,F as Wo,S as Lt,U as Ga,V as ct,W as Ea,H as ka,N as _r,C as Mn,a as It,b as nt,A as Ya,c as br,R as yr,d as wr,e as xr,L as Mr,f as Tr,g as Cr,h as Tn,i as Sr,j as Pr,k as Ar,l as Cn,m as Sn,P as Pn,n as An,G as lo,o as Er,p as kr,q as Xs,r as co,s as Rr,t as ha,u as Lr,v as $r,w as Dr,x as Ir,y as Ka,z as Or,D as zr,E as Fr,I as En,J as kn}from"./three-0NYHSrTs.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=a(o);fetch(o.href,n)}})();function Nr(t,e){for(var a=0;a<e.length;a++){var s=e[a];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(t,s.key,s)}}function Br(t,e,a){return e&&Nr(t.prototype,e),t}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var je,Ra,ut,Jt,Zt,Es,Rn,us,ks,Ln,Wt,Ct,$n,Dn=function(){return je||typeof window<"u"&&(je=window.gsap)&&je.registerPlugin&&je},In=1,As=[],W=[],Ot=[],qs=Date.now,uo=function(e,a){return a},Gr=function(){var e=ks.core,a=e.bridge||{},s=e._scrollers,o=e._proxies;s.push.apply(s,W),o.push.apply(o,Ot),W=s,Ot=o,uo=function(r,i){return a[r](i)}},es=function(e,a){return~Ot.indexOf(e)&&Ot[Ot.indexOf(e)+1][a]},Ks=function(e){return!!~Ln.indexOf(e)},et=function(e,a,s,o,n){return e.addEventListener(a,s,{passive:o!==!1,capture:!!n})},Ze=function(e,a,s,o){return e.removeEventListener(a,s,!!o)},ga="scrollLeft",ma="scrollTop",po=function(){return Wt&&Wt.isPressed||W.cache++},Wa=function(e,a){var s=function o(n){if(n||n===0){In&&ut.history.scrollRestoration!=="manual"&&(ut.history.scrollRestoration="manual");var r=Wt&&Wt.isPressed;n=o.v=Math.round(n)||(Wt&&Wt.iOS?1:0),e(n),o.cacheID=W.cache,r&&uo("ss",n)}else(a||W.cache!==o.cacheID||uo("ref"))&&(o.cacheID=W.cache,o.v=e());return o.v+o.offset};return s.offset=0,e&&s},rt={s:ga,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Wa(function(t){return arguments.length?ut.scrollTo(t,Oe.sc()):ut.pageXOffset||Jt[ga]||Zt[ga]||Es[ga]||0})},Oe={s:ma,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:rt,sc:Wa(function(t){return arguments.length?ut.scrollTo(rt.sc(),t):ut.pageYOffset||Jt[ma]||Zt[ma]||Es[ma]||0})},lt=function(e,a){return(a&&a._ctx&&a._ctx.selector||je.utils.toArray)(e)[0]||(typeof e=="string"&&je.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Wr=function(e,a){for(var s=a.length;s--;)if(a[s]===e||a[s].contains(e))return!0;return!1},ss=function(e,a){var s=a.s,o=a.sc;Ks(e)&&(e=Jt.scrollingElement||Zt);var n=W.indexOf(e),r=o===Oe.sc?1:2;!~n&&(n=W.push(e)-1),W[n+r]||et(e,"scroll",po);var i=W[n+r],l=i||(W[n+r]=Wa(es(e,s),!0)||(Ks(e)?o:Wa(function(g){return arguments.length?e[s]=g:e[s]})));return l.target=e,i||(l.smooth=je.getProperty(e,"scrollBehavior")==="smooth"),l},fo=function(e,a,s){var o=e,n=e,r=qs(),i=r,l=a||50,g=Math.max(500,l*3),p=function(m,y){var x=qs();y||x-r>l?(n=o,o=m,i=r,r=x):s?o+=m:o=n+(m-n)/(x-i)*(r-i)},h=function(){n=o=s?0:o,i=r=0},d=function(m){var y=i,x=n,E=qs();return(m||m===0)&&m!==o&&p(m),r===i||E-i>g?0:(o+(s?x:-x))/((s?E:r)-y)*1e3};return{update:p,reset:h,getVelocity:d}},Bs=function(e,a){return a&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Uo=function(e){var a=Math.max.apply(Math,e),s=Math.min.apply(Math,e);return Math.abs(a)>=Math.abs(s)?a:s},On=function(){ks=je.core.globals().ScrollTrigger,ks&&ks.core&&Gr()},zn=function(e){return je=e||Dn(),!Ra&&je&&typeof document<"u"&&document.body&&(ut=window,Jt=document,Zt=Jt.documentElement,Es=Jt.body,Ln=[ut,Jt,Zt,Es],je.utils.clamp,$n=je.core.context||function(){},us="onpointerenter"in Es?"pointer":"mouse",Rn=Ee.isTouch=ut.matchMedia&&ut.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ut||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ct=Ee.eventTypes=("ontouchstart"in Zt?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Zt?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return In=0},500),Ra=1),ks||On(),Ra};rt.op=Oe;W.cache=0;var Ee=function(){function t(a){this.init(a)}var e=t.prototype;return e.init=function(s){Ra||zn(je)||console.warn("Please gsap.registerPlugin(Observer)"),ks||On();var o=s.tolerance,n=s.dragMinimum,r=s.type,i=s.target,l=s.lineHeight,g=s.debounce,p=s.preventDefault,h=s.onStop,d=s.onStopDelay,c=s.ignore,m=s.wheelSpeed,y=s.event,x=s.onDragStart,E=s.onDragEnd,A=s.onDrag,K=s.onPress,M=s.onRelease,de=s.onRight,Q=s.onLeft,C=s.onUp,ee=s.onDown,we=s.onChangeX,w=s.onChangeY,le=s.onChange,T=s.onToggleX,Ve=s.onToggleY,R=s.onHover,U=s.onHoverEnd,ve=s.onMove,j=s.ignoreCheck,te=s.isNormalizer,_=s.onGestureStart,u=s.onGestureEnd,Y=s.onWheel,Te=s.onEnable,F=s.onDisable,se=s.onClick,pe=s.scrollSpeed,ce=s.capture,J=s.allowClicks,Ce=s.lockAxis,_e=s.onLockAxis;this.target=i=lt(i)||Zt,this.vars=s,c&&(c=je.utils.toArray(c)),o=o||1e-9,n=n||0,m=m||1,pe=pe||1,r=r||"wheel,touch,pointer",g=g!==!1,l||(l=parseFloat(ut.getComputedStyle(Es).lineHeight)||22);var fe,X,ie,z,q,Se,$e,f=this,ke=0,bt=0,St=s.passive||!p&&s.passive!==!1,xe=ss(i,rt),zt=ss(i,Oe),Vt=xe(),os=zt(),ze=~r.indexOf("touch")&&!~r.indexOf("pointer")&&Ct[0]==="pointerdown",Yt=Ks(i),Pe=i.ownerDocument||Jt,yt=[0,0,0],gt=[0,0,0],Ft=0,Os=function(){return Ft=qs()},Re=function(k,Z){return(f.event=k)&&c&&Wr(k.target,c)||Z&&ze&&k.pointerType!=="touch"||j&&j(k,Z)},da=function(){f._vx.reset(),f._vy.reset(),X.pause(),h&&h(f)},Nt=function(){var k=f.deltaX=Uo(yt),Z=f.deltaY=Uo(gt),v=Math.abs(k)>=o,D=Math.abs(Z)>=o;le&&(v||D)&&le(f,k,Z,yt,gt),v&&(de&&f.deltaX>0&&de(f),Q&&f.deltaX<0&&Q(f),we&&we(f),T&&f.deltaX<0!=ke<0&&T(f),ke=f.deltaX,yt[0]=yt[1]=yt[2]=0),D&&(ee&&f.deltaY>0&&ee(f),C&&f.deltaY<0&&C(f),w&&w(f),Ve&&f.deltaY<0!=bt<0&&Ve(f),bt=f.deltaY,gt[0]=gt[1]=gt[2]=0),(z||ie)&&(ve&&ve(f),ie&&(x&&ie===1&&x(f),A&&A(f),ie=0),z=!1),Se&&!(Se=!1)&&_e&&_e(f),q&&(Y(f),q=!1),fe=0},ys=function(k,Z,v){yt[v]+=k,gt[v]+=Z,f._vx.update(k),f._vy.update(Z),g?fe||(fe=requestAnimationFrame(Nt)):Nt()},ws=function(k,Z){Ce&&!$e&&(f.axis=$e=Math.abs(k)>Math.abs(Z)?"x":"y",Se=!0),$e!=="y"&&(yt[2]+=k,f._vx.update(k,!0)),$e!=="x"&&(gt[2]+=Z,f._vy.update(Z,!0)),g?fe||(fe=requestAnimationFrame(Nt)):Nt()},Xt=function(k){if(!Re(k,1)){k=Bs(k,p);var Z=k.clientX,v=k.clientY,D=Z-f.x,P=v-f.y,I=f.isDragging;f.x=Z,f.y=v,(I||(D||P)&&(Math.abs(f.startX-Z)>=n||Math.abs(f.startY-v)>=n))&&(ie||(ie=I?2:1),I||(f.isDragging=!0),ws(D,P))}},ns=f.onPress=function(O){Re(O,1)||O&&O.button||(f.axis=$e=null,X.pause(),f.isPressed=!0,O=Bs(O),ke=bt=0,f.startX=f.x=O.clientX,f.startY=f.y=O.clientY,f._vx.reset(),f._vy.reset(),et(te?i:Pe,Ct[1],Xt,St,!0),f.deltaX=f.deltaY=0,K&&K(f))},H=f.onRelease=function(O){if(!Re(O,1)){Ze(te?i:Pe,Ct[1],Xt,!0);var k=!isNaN(f.y-f.startY),Z=f.isDragging,v=Z&&(Math.abs(f.x-f.startX)>3||Math.abs(f.y-f.startY)>3),D=Bs(O);!v&&k&&(f._vx.reset(),f._vy.reset(),p&&J&&je.delayedCall(.08,function(){if(qs()-Ft>300&&!O.defaultPrevented){if(O.target.click)O.target.click();else if(Pe.createEvent){var P=Pe.createEvent("MouseEvents");P.initMouseEvent("click",!0,!0,ut,1,D.screenX,D.screenY,D.clientX,D.clientY,!1,!1,!1,!1,0,null),O.target.dispatchEvent(P)}}})),f.isDragging=f.isGesturing=f.isPressed=!1,h&&Z&&!te&&X.restart(!0),ie&&Nt(),E&&Z&&E(f),M&&M(f,v)}},rs=function(k){return k.touches&&k.touches.length>1&&(f.isGesturing=!0)&&_(k,f.isDragging)},wt=function(){return(f.isGesturing=!1)||u(f)},xt=function(k){if(!Re(k)){var Z=xe(),v=zt();ys((Z-Vt)*pe,(v-os)*pe,1),Vt=Z,os=v,h&&X.restart(!0)}},Mt=function(k){if(!Re(k)){k=Bs(k,p),Y&&(q=!0);var Z=(k.deltaMode===1?l:k.deltaMode===2?ut.innerHeight:1)*m;ys(k.deltaX*Z,k.deltaY*Z,0),h&&!te&&X.restart(!0)}},is=function(k){if(!Re(k)){var Z=k.clientX,v=k.clientY,D=Z-f.x,P=v-f.y;f.x=Z,f.y=v,z=!0,h&&X.restart(!0),(D||P)&&ws(D,P)}},xs=function(k){f.event=k,R(f)},Bt=function(k){f.event=k,U(f)},zs=function(k){return Re(k)||Bs(k,p)&&se(f)};X=f._dc=je.delayedCall(d||.25,da).pause(),f.deltaX=f.deltaY=0,f._vx=fo(0,50,!0),f._vy=fo(0,50,!0),f.scrollX=xe,f.scrollY=zt,f.isDragging=f.isGesturing=f.isPressed=!1,$n(this),f.enable=function(O){return f.isEnabled||(et(Yt?Pe:i,"scroll",po),r.indexOf("scroll")>=0&&et(Yt?Pe:i,"scroll",xt,St,ce),r.indexOf("wheel")>=0&&et(i,"wheel",Mt,St,ce),(r.indexOf("touch")>=0&&Rn||r.indexOf("pointer")>=0)&&(et(i,Ct[0],ns,St,ce),et(Pe,Ct[2],H),et(Pe,Ct[3],H),J&&et(i,"click",Os,!0,!0),se&&et(i,"click",zs),_&&et(Pe,"gesturestart",rs),u&&et(Pe,"gestureend",wt),R&&et(i,us+"enter",xs),U&&et(i,us+"leave",Bt),ve&&et(i,us+"move",is)),f.isEnabled=!0,f.isDragging=f.isGesturing=f.isPressed=z=ie=!1,f._vx.reset(),f._vy.reset(),Vt=xe(),os=zt(),O&&O.type&&ns(O),Te&&Te(f)),f},f.disable=function(){f.isEnabled&&(As.filter(function(O){return O!==f&&Ks(O.target)}).length||Ze(Yt?Pe:i,"scroll",po),f.isPressed&&(f._vx.reset(),f._vy.reset(),Ze(te?i:Pe,Ct[1],Xt,!0)),Ze(Yt?Pe:i,"scroll",xt,ce),Ze(i,"wheel",Mt,ce),Ze(i,Ct[0],ns,ce),Ze(Pe,Ct[2],H),Ze(Pe,Ct[3],H),Ze(i,"click",Os,!0),Ze(i,"click",zs),Ze(Pe,"gesturestart",rs),Ze(Pe,"gestureend",wt),Ze(i,us+"enter",xs),Ze(i,us+"leave",Bt),Ze(i,us+"move",is),f.isEnabled=f.isPressed=f.isDragging=!1,F&&F(f))},f.kill=f.revert=function(){f.disable();var O=As.indexOf(f);O>=0&&As.splice(O,1),Wt===f&&(Wt=0)},As.push(f),te&&Ks(i)&&(Wt=f),f.enable(y)},Br(t,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),t}();Ee.version="3.15.1";Ee.create=function(t){return new Ee(t)};Ee.register=zn;Ee.getAll=function(){return As.slice()};Ee.getById=function(t){return As.filter(function(e){return e.vars.id===t})[0]};Dn()&&je.registerPlugin(Ee);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var b,Ss,G,ne,ht,ae,So,Ua,ra,Qs,Us,va,Ke,Xa,ho,at,Ho,jo,Ps,Fn,Qa,Nn,st,go,Bn,Gn,Kt,mo,Po,Rs,Ao,ts,vo,Ja,_a=1,Qe=Date.now,Za=Qe(),_t=0,Hs=0,Vo=function(e,a,s){var o=ft(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return s["_"+a+"Clamp"]=o,o?e.substr(6,e.length-7):e},Yo=function(e,a){return a&&(!ft(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ur=function t(){return Hs&&requestAnimationFrame(t)},Xo=function(){return Xa=1},qo=function(){return Xa=0},kt=function(e){return e},js=function(e){return Math.round(e*1e5)/1e5||0},Wn=function(){return typeof window<"u"},Un=function(){return b||Wn()&&(b=window.gsap)&&b.registerPlugin&&b},ms=function(e){return!!~So.indexOf(e)},Hn=function(e){return(e==="Height"?Ao:G["inner"+e])||ht["client"+e]||ae["client"+e]},jn=function(e){return es(e,"getBoundingClientRect")||(ms(e)?function(){return Oa.width=G.innerWidth,Oa.height=Ao,Oa}:function(){return Gt(e)})},Hr=function(e,a,s){var o=s.d,n=s.d2,r=s.a;return(r=es(e,"getBoundingClientRect"))?function(){return r()[o]}:function(){return(a?Hn(n):e["client"+n])||0}},jr=function(e,a){return!a||~Ot.indexOf(e)?jn(e):function(){return Oa}},$t=function(e,a){var s=a.s,o=a.d2,n=a.d,r=a.a;return Math.max(0,(s="scroll"+o)&&(r=es(e,s))?r()-jn(e)()[n]:ms(e)?(ht[s]||ae[s])-Hn(o):e[s]-e["offset"+o])},ba=function(e,a){for(var s=0;s<Ps.length;s+=3)(!a||~a.indexOf(Ps[s+1]))&&e(Ps[s],Ps[s+1],Ps[s+2])},ft=function(e){return typeof e=="string"},Je=function(e){return typeof e=="function"},Vs=function(e){return typeof e=="number"},ds=function(e){return typeof e=="object"},Gs=function(e,a,s){return e&&e.progress(a?0:1)&&s&&e.pause()},Ms=function(e,a,s){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return a(e,s)}):a(e,s);o&&o.totalTime&&(e.callbackAnimation=o)}},Ts=Math.abs,Vn="left",Yn="top",Eo="right",ko="bottom",fs="width",hs="height",Js="Right",Zs="Left",ea="Top",ta="Bottom",Le="padding",mt="margin",$s="Width",Ro="Height",Ie="px",vt=function(e){return G.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Vr=function(e){var a=vt(e).position;e.style.position=a==="absolute"||a==="fixed"?a:"relative"},Ko=function(e,a){for(var s in a)s in e||(e[s]=a[s]);return e},Gt=function(e,a){var s=a&&vt(e)[ho]!=="matrix(1, 0, 0, 1, 0, 0)"&&b.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return s&&s.progress(0).kill(),o},Ha=function(e,a){var s=a.d2;return e["offset"+s]||e["client"+s]||0},Xn=function(e){var a=[],s=e.labels,o=e.duration(),n;for(n in s)a.push(s[n]/o);return a},Yr=function(e){return function(a){return b.utils.snap(Xn(e),a)}},Lo=function(e){var a=b.utils.snap(e),s=Array.isArray(e)&&e.slice(0).sort(function(o,n){return o-n});return s?function(o,n,r){r===void 0&&(r=.001);var i;if(!n)return a(o);if(n>0){for(o-=r,i=0;i<s.length;i++)if(s[i]>=o)return s[i];return s[i-1]}else for(i=s.length,o+=r;i--;)if(s[i]<=o)return s[i];return s[0]}:function(o,n,r){r===void 0&&(r=.001);var i=a(o);return!n||Math.abs(i-o)<r||i-o<0==n<0?i:a(n<0?o-e:o+e)}},Xr=function(e){return function(a,s){return Lo(Xn(e))(a,s.direction)}},ya=function(e,a,s,o){return s.split(",").forEach(function(n){return e(a,n,o)})},Be=function(e,a,s,o,n){return e.addEventListener(a,s,{passive:!o,capture:!!n})},Ne=function(e,a,s,o){return e.removeEventListener(a,s,!!o)},wa=function(e,a,s){s=s&&s.wheelHandler,s&&(e(a,"wheel",s),e(a,"touchmove",s))},Qo={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},xa={toggleActions:"play",anticipatePin:0},ja={top:0,left:0,center:.5,bottom:1,right:1},La=function(e,a){if(ft(e)){var s=e.indexOf("="),o=~s?+(e.charAt(s-1)+1)*parseFloat(e.substr(s+1)):0;~s&&(e.indexOf("%")>s&&(o*=a/100),e=e.substr(0,s-1)),e=o+(e in ja?ja[e]*a:~e.indexOf("%")?parseFloat(e)*a/100:parseFloat(e)||0)}return e},Ma=function(e,a,s,o,n,r,i,l){var g=n.startColor,p=n.endColor,h=n.fontSize,d=n.indent,c=n.fontWeight,m=ne.createElement("div"),y=ms(s)||es(s,"pinType")==="fixed",x=e.indexOf("scroller")!==-1,E=y?ae:s.tagName==="IFRAME"?s.contentDocument.body:s,A=e.indexOf("start")!==-1,K=A?g:p,M="border-color:"+K+";font-size:"+h+";color:"+K+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((x||l)&&y?"fixed;":"absolute;"),(x||l||!y)&&(M+=(o===Oe?Eo:ko)+":"+(r+parseFloat(d))+"px;"),i&&(M+="box-sizing:border-box;text-align:left;width:"+i.offsetWidth+"px;"),m._isStart=A,m.setAttribute("class","gsap-marker-"+e+(a?" marker-"+a:"")),m.style.cssText=M,m.innerText=a||a===0?e+"-"+a:e,E.children[0]?E.insertBefore(m,E.children[0]):E.appendChild(m),m._offset=m["offset"+o.op.d2],$a(m,0,o,A),m},$a=function(e,a,s,o){var n={display:"block"},r=s[o?"os2":"p2"],i=s[o?"p2":"os2"];e._isFlipped=o,n[s.a+"Percent"]=o?-100:0,n[s.a]=o?"1px":0,n["border"+r+$s]=1,n["border"+i+$s]=0,n[s.p]=a+"px",b.set(e,n)},B=[],_o={},ia,Jo=function(){return Qe()-_t>34&&(ia||(ia=requestAnimationFrame(Ht)))},Cs=function(){(!st||!st.isPressed||st.startX>ae.clientWidth)&&(W.cache++,st?ia||(ia=requestAnimationFrame(Ht)):Ht(),_t||_s("scrollStart"),_t=Qe())},eo=function(){Gn=G.innerWidth,Bn=G.innerHeight},Ys=function(e){W.cache++,(e===!0||!Ke&&!Nn&&!ne.fullscreenElement&&!ne.webkitFullscreenElement&&(!go||Gn!==G.innerWidth||Math.abs(G.innerHeight-Bn)>G.innerHeight*.25))&&Ua.restart(!0)},vs={},qr=[],qn=function t(){return Ne($,"scrollEnd",t)||ps(!0)},_s=function(e){return vs[e]&&vs[e].map(function(a){return a()})||qr},pt=[],Kn=function(e){for(var a=0;a<pt.length;a+=5)(!e||pt[a+4]&&pt[a+4].query===e)&&(pt[a].style.cssText=pt[a+1],pt[a].getBBox&&pt[a].setAttribute("transform",pt[a+2]||""),pt[a+3].uncache=1)},Qn=function(){W.cache++,W.forEach(function(e){return Je(e)&&(e.rec=e())})},$o=function(e,a){var s;for(at=0;at<B.length;at++)s=B[at],s&&(!a||s._ctx===a)&&(e?s.kill(1):s.revert(!0,!0));ts=!0,a&&Kn(a),a||_s("revert")},Jn=function(e,a){W.cache++,(a||!ot)&&W.forEach(function(s){return Je(s)&&s.cacheID++&&(s.rec=0)}),ft(e)&&(Po=e,G.history.scrollRestoration!==e&&(G.history.scrollRestoration=e))},ot,gs=0,Zo,Kr=function(){if(Zo!==gs){var e=Zo=gs;requestAnimationFrame(function(){return e===gs&&ps(!0)})}},Zn=function(){ae.appendChild(Rs),Ao=!st&&Rs.offsetHeight||G.innerHeight,ae.removeChild(Rs)},en=function(e){return ra(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(a){return a.style.display=e?"none":"block"})},ps=function(e,a){if(ht=ne.documentElement,ae=ne.body,So=[G,ne,ht,ae],_t&&!e&&!ts){Be($,"scrollEnd",qn);return}Zn(),ot=$.isRefreshing=!0,ts||Qn();var s=_s("refreshInit");Fn&&$.sort(),a||$o(),W.forEach(function(o){Je(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),B.slice(0).forEach(function(o){return o.refresh()}),ts=!1,B.forEach(function(o){if(o._subPinOffset&&o.pin){var n=o.vars.horizontal?"offsetWidth":"offsetHeight",r=o.pin[n];o.revert(!0,1),o.adjustPinSpacing(o.pin[n]-r),o.refresh()}}),vo=1,en(!0),B.forEach(function(o){var n=$t(o.scroller,o._dir),r=o.vars.end==="max"||o._endClamp&&o.end>n,i=o._startClamp&&o.start>=n;(r||i)&&o.setPositions(i?n-1:o.start,r?Math.max(i?n:o.start+1,n):o.end,!0)}),en(!1),vo=0,s.forEach(function(o){return o&&o.render&&o.render(-1)}),W.forEach(function(o){Je(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),Jn(Po,1),Ua.pause(),gs++,ot=2,Ht(2),B.forEach(function(o){return Je(o.vars.onRefresh)&&o.vars.onRefresh(o)}),ot=$.isRefreshing=!1,_s("refresh")},bo=0,Da=1,sa,Ht=function(e){if(e===2||!ot&&!ts){$.isUpdating=!0,sa&&sa.update(0);var a=B.length,s=Qe(),o=s-Za>=50,n=a&&B[0].scroll();if(Da=bo>n?-1:1,ot||(bo=n),o&&(_t&&!Xa&&s-_t>200&&(_t=0,_s("scrollEnd")),Us=Za,Za=s),Da<0){for(at=a;at-- >0;)B[at]&&B[at].update(0,o);Da=1}else for(at=0;at<a;at++)B[at]&&B[at].update(0,o);$.isUpdating=!1}ia=0},yo=[Vn,Yn,ko,Eo,mt+ta,mt+Js,mt+ea,mt+Zs,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ia=yo.concat([fs,hs,"boxSizing","max"+$s,"max"+Ro,"position",mt,Le,Le+ea,Le+Js,Le+ta,Le+Zs]),Qr=function(e,a,s){Ls(s);var o=e._gsap;if(o.spacerIsNative)Ls(o.spacerState);else if(e._gsap.swappedIn){var n=a.parentNode;n&&(n.insertBefore(e,a),n.removeChild(a))}e._gsap.swappedIn=!1},to=function(e,a,s,o){if(!e._gsap.swappedIn){for(var n=yo.length,r=a.style,i=e.style,l;n--;)l=yo[n],r[l]=s[l];r.position=s.position==="absolute"?"absolute":"relative",s.display==="inline"&&(r.display="inline-block"),i[ko]=i[Eo]="auto",r.flexBasis=s.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[fs]=Ha(e,rt)+Ie,r[hs]=Ha(e,Oe)+Ie,r[Le]=i[mt]=i[Yn]=i[Vn]="0",Ls(o),i[fs]=i["max"+$s]=s[fs],i[hs]=i["max"+Ro]=s[hs],i[Le]=s[Le],e.parentNode!==a&&(e.parentNode.insertBefore(a,e),a.appendChild(e)),e._gsap.swappedIn=!0}},Jr=/([A-Z])/g,Ls=function(e){if(e){var a=e.t.style,s=e.length,o=0,n,r;for((e.t._gsap||b.core.getCache(e.t)).uncache=1;o<s;o+=2)r=e[o+1],n=e[o],r?a[n]=r:a[n]&&a.removeProperty(n.replace(Jr,"-$1").toLowerCase())}},Ta=function(e){for(var a=Ia.length,s=e.style,o=[],n=0;n<a;n++)o.push(Ia[n],s[Ia[n]]);return o.t=e,o},Zr=function(e,a,s){for(var o=[],n=e.length,r=s?8:0,i;r<n;r+=2)i=e[r],o.push(i,i in a?a[i]:e[r+1]);return o.t=e.t,o},Oa={left:0,top:0},tn=function(e,a,s,o,n,r,i,l,g,p,h,d,c,m){Je(e)&&(e=e(l)),ft(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?La("0"+e.substr(3),s):0));var y=c?c.time():0,x,E,A;if(c&&c.seek(0),isNaN(e)||(e=+e),Vs(e))c&&(e=b.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,d,e)),i&&$a(i,s,o,!0);else{Je(a)&&(a=a(l));var K=(e||"0").split(" "),M,de,Q,C;A=lt(a,l)||ae,M=Gt(A)||{},(!M||!M.left&&!M.top)&&vt(A).display==="none"&&(C=A.style.display,A.style.display="block",M=Gt(A),C?A.style.display=C:A.style.removeProperty("display")),de=La(K[0],M[o.d]),Q=La(K[1]||"0",s),e=M[o.p]-g[o.p]-p+de+n-Q,i&&$a(i,Q,o,s-Q<20||i._isStart&&Q>20),s-=s-Q}if(m&&(l[m]=e||-.001,e<0&&(e=0)),r){var ee=e+s,we=r._isStart;x="scroll"+o.d2,$a(r,ee,o,we&&ee>20||!we&&(h?Math.max(ae[x],ht[x]):r.parentNode[x])<=ee+1),h&&(g=Gt(i),h&&(r.style[o.op.p]=g[o.op.p]-o.op.m-r._offset+Ie))}return c&&A&&(x=Gt(A),c.seek(d),E=Gt(A),c._caScrollDist=x[o.p]-E[o.p],e=e/c._caScrollDist*d),c&&c.seek(y),c?e:Math.round(e)},ei=/(webkit|moz|length|cssText|inset)/i,sn=function(e,a,s,o){if(e.parentNode!==a){var n=e.style,r,i;if(a===ae){e._stOrig=n.cssText,i=vt(e);for(r in i)!+r&&!ei.test(r)&&i[r]&&typeof n[r]=="string"&&r!=="0"&&(n[r]=i[r]);n.top=s,n.left=o}else n.cssText=e._stOrig;b.core.getCache(e).uncache=1,a.appendChild(e)}},er=function(e,a,s){var o=a,n=o;return function(r){var i=Math.round(e());return i!==o&&i!==n&&Math.abs(i-o)>3&&Math.abs(i-n)>3&&(r=i,s&&s()),n=o,o=Math.round(r),o}},Ca=function(e,a,s){var o={};o[a.p]="+="+s,b.set(e,o)},an=function(e,a){var s=ss(e,a),o="_scroll"+a.p2,n=function r(i,l,g,p,h){var d=r.tween,c=l.onComplete,m={};g=g||s();var y=er(s,g,function(){d.kill(),r.tween=0});return h=p&&h||0,p=p||i-g,d&&d.kill(),l[o]=i,l.inherit=!1,l.modifiers=m,m[o]=function(){return y(g+p*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){W.cache++,r.tween&&Ht()},l.onComplete=function(){r.tween=0,c&&c.call(d)},d=r.tween=b.to(e,l),d};return e[o]=s,s.wheelHandler=function(){return n.tween&&n.tween.kill()&&(n.tween=0)},Be(e,"wheel",s.wheelHandler),$.isTouch&&Be(e,"touchmove",s.wheelHandler),n},$=function(){function t(a,s){Ss||t.register(b)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),mo(this),this.init(a,s)}var e=t.prototype;return e.init=function(s,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Hs){this.update=this.refresh=this.kill=kt;return}s=Ko(ft(s)||Vs(s)||s.nodeType?{trigger:s}:s,xa);var n=s,r=n.onUpdate,i=n.toggleClass,l=n.id,g=n.onToggle,p=n.onRefresh,h=n.scrub,d=n.trigger,c=n.pin,m=n.pinSpacing,y=n.invalidateOnRefresh,x=n.anticipatePin,E=n.onScrubComplete,A=n.onSnapComplete,K=n.once,M=n.snap,de=n.pinReparent,Q=n.pinSpacer,C=n.containerAnimation,ee=n.fastScrollEnd,we=n.preventOverlaps,w=s.horizontal||s.containerAnimation&&s.horizontal!==!1?rt:Oe,le=!h&&h!==0,T=lt(s.scroller||G),Ve=b.core.getCache(T),R=ms(T),U=("pinType"in s?s.pinType:es(T,"pinType")||R&&"fixed")==="fixed",ve=[s.onEnter,s.onLeave,s.onEnterBack,s.onLeaveBack],j=le&&s.toggleActions.split(" "),te="markers"in s?s.markers:xa.markers,_=R?0:parseFloat(vt(T)["border"+w.p2+$s])||0,u=this,Y=s.onRefreshInit&&function(){return s.onRefreshInit(u)},Te=Hr(T,R,w),F=jr(T,R),se=0,pe=0,ce=0,J=ss(T,w),Ce,_e,fe,X,ie,z,q,Se,$e,f,ke,bt,St,xe,zt,Vt,os,ze,Yt,Pe,yt,gt,Ft,Os,Re,da,Nt,ys,ws,Xt,ns,H,rs,wt,xt,Mt,is,xs,Bt;if(u._startClamp=u._endClamp=!1,u._dir=w,x*=45,u.scroller=T,u.scroll=C?C.time.bind(C):J,X=J(),ts&&J.rec==null&&(J.rec=X),u.vars=s,o=o||s.animation,"refreshPriority"in s&&(Fn=1,s.refreshPriority===-9999&&(sa=u)),Ve.tweenScroll=Ve.tweenScroll||{top:an(T,Oe),left:an(T,rt)},u.tweenTo=Ce=Ve.tweenScroll[w.p],u.scrubDuration=function(v){rs=Vs(v)&&v,rs?H?H.duration(v):H=b.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:rs,paused:!0,onComplete:function(){return E&&E(u)}}):(H&&H.progress(1).kill(),H=0)},o&&(o.vars.lazy=!1,o._initted&&!u.isReverted||o.vars.immediateRender!==!1&&s.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),u.animation=o.pause(),o.scrollTrigger=u,u.scrubDuration(h),Xt=0,l||(l=o.vars.id)),M&&((!ds(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in ae.style&&b.set(R?[ae,ht]:T,{scrollBehavior:"auto"}),W.forEach(function(v){return Je(v)&&v.target===(R?ne.scrollingElement||ht:T)&&(v.smooth=!1)}),fe=Je(M.snapTo)?M.snapTo:M.snapTo==="labels"?Yr(o):M.snapTo==="labelsDirectional"?Xr(o):M.directional!==!1?function(v,D){return Lo(M.snapTo)(v,Qe()-pe<500?0:D.direction)}:b.utils.snap(M.snapTo),wt=M.duration||{min:.1,max:2},wt=ds(wt)?Qs(wt.min,wt.max):Qs(wt,wt),xt=b.delayedCall(M.delay||rs/2||.1,function(){var v=J(),D=Qe()-pe<500,P=Ce.tween;if((D||Math.abs(u.getVelocity())<10)&&!P&&!Xa&&se!==v){var I=(v-z)/xe,Fe=o&&!le?o.totalProgress():I,V=D?0:(Fe-ns)/(Qe()-Us)*1e3||0,Ae=b.utils.clamp(-I,1-I,Ts(V/2)*V/.185),Ye=I+(M.inertia===!1?0:Ae),Me,ge,ue=M,Tt=ue.onStart,be=ue.onInterrupt,dt=ue.onComplete;if(Me=fe(Ye,u),Vs(Me)||(Me=Ye),ge=Math.max(0,Math.round(z+Me*xe)),v<=q&&v>=z&&ge!==v){if(P&&!P._initted&&P.data<=Ts(ge-v))return;M.inertia===!1&&(Ae=Me-I),Ce(ge,{duration:wt(Ts(Math.max(Ts(Ye-Fe),Ts(Me-Fe))*.185/V/.05||0)),ease:M.ease||"power3",data:Ts(ge-v),onInterrupt:function(){return xt.restart(!0)&&be&&Ms(u,be)},onComplete:function(){u.update(),se=J(),o&&!le&&(H?H.resetTo("totalProgress",Me,o._tTime/o._tDur):o.progress(Me)),Xt=ns=o&&!le?o.totalProgress():u.progress,A&&A(u),dt&&Ms(u,dt)}},v,Ae*xe,ge-v-Ae*xe),Tt&&Ms(u,Tt,Ce.tween)}}else u.isActive&&se!==v&&xt.restart(!0)}).pause()),l&&(_o[l]=u),d=u.trigger=lt(d||c!==!0&&c),Bt=d&&d._gsap&&d._gsap.stRevert,Bt&&(Bt=Bt(u)),c=c===!0?d:lt(c),ft(i)&&(i={targets:d,className:i}),c&&(m===!1||m===mt||(m=!m&&c.parentNode&&c.parentNode.style&&vt(c.parentNode).display==="flex"?!1:Le),u.pin=c,_e=b.core.getCache(c),_e.spacer?zt=_e.pinState:(Q&&(Q=lt(Q),Q&&!Q.nodeType&&(Q=Q.current||Q.nativeElement),_e.spacerIsNative=!!Q,Q&&(_e.spacerState=Ta(Q))),_e.spacer=ze=Q||ne.createElement("div"),ze.classList.add("pin-spacer"),l&&ze.classList.add("pin-spacer-"+l),_e.pinState=zt=Ta(c)),s.force3D!==!1&&b.set(c,{force3D:!0}),u.spacer=ze=_e.spacer,ws=vt(c),Os=ws[m+w.os2],Pe=b.getProperty(c),yt=b.quickSetter(c,w.a,Ie),to(c,ze,ws),os=Ta(c)),te){bt=ds(te)?Ko(te,Qo):Qo,f=Ma("scroller-start",l,T,w,bt,0),ke=Ma("scroller-end",l,T,w,bt,0,f),Yt=f["offset"+w.op.d2];var zs=lt(es(T,"content")||T);Se=this.markerStart=Ma("start",l,zs,w,bt,Yt,0,C),$e=this.markerEnd=Ma("end",l,zs,w,bt,Yt,0,C),C&&(xs=b.quickSetter([Se,$e],w.a,Ie)),!U&&!(Ot.length&&es(T,"fixedMarkers")===!0)&&(Vr(R?ae:T),b.set([f,ke],{force3D:!0}),da=b.quickSetter(f,w.a,Ie),ys=b.quickSetter(ke,w.a,Ie))}if(C){var O=C.vars.onUpdate,k=C.vars.onUpdateParams;C.eventCallback("onUpdate",function(){u.update(0,0,1),O&&O.apply(C,k||[])})}if(u.previous=function(){return B[B.indexOf(u)-1]},u.next=function(){return B[B.indexOf(u)+1]},u.revert=function(v,D){if(!D)return u.kill(!0);var P=v!==!1||!u.enabled,I=Ke;P!==u.isReverted&&(P&&(Mt=Math.max(J(),u.scroll.rec||0),ce=u.progress,is=o&&o.progress()),Se&&[Se,$e,f,ke].forEach(function(Fe){return Fe.style.display=P?"none":"block"}),P&&(Ke=u,u.update(P)),c&&(!de||!u.isActive)&&(P?Qr(c,ze,zt):to(c,ze,vt(c),Re)),P||u.update(P),Ke=I,u.isReverted=P)},u.refresh=function(v,D,P,I){if(!((Ke||!u.enabled)&&!D)){if(c&&v&&_t){Be(t,"scrollEnd",qn);return}!ot&&Y&&Y(u),Ke=u,Ce.tween&&!P&&(Ce.tween.kill(),Ce.tween=0),H&&H.pause(),y&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(qt){return qt.vars.immediateRender&&qt.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),u.isReverted||u.revert(!0,!0),u._subPinOffset=!1;var Fe=Te(),V=F(),Ae=C?C.duration():$t(T,w),Ye=xe<=.01||!xe,Me=0,ge=I||0,ue=ds(P)?P.end:s.end,Tt=s.endTrigger||d,be=ds(P)?P.start:s.start||(s.start===0||!d?0:c?"0 0":"0 100%"),dt=u.pinnedContainer=s.pinnedContainer&&lt(s.pinnedContainer,u),Pt=d&&Math.max(0,B.indexOf(u))||0,We=Pt,Ue,Xe,ls,pa,qe,De,At,qa,Go,Fs,Et,Ns,fa;for(te&&ds(P)&&(Ns=b.getProperty(f,w.p),fa=b.getProperty(ke,w.p));We-- >0;)De=B[We],De.end||De.refresh(0,1)||(Ke=u),At=De.pin,At&&(At===d||At===c||At===dt)&&!De.isReverted&&(Fs||(Fs=[]),Fs.unshift(De),De.revert(!0,!0)),De!==B[We]&&(Pt--,We--);for(Je(be)&&(be=be(u)),be=Vo(be,"start",u),z=tn(be,d,Fe,w,J(),Se,f,u,V,_,U,Ae,C,u._startClamp&&"_startClamp")||(c?-.001:0),Je(ue)&&(ue=ue(u)),ft(ue)&&!ue.indexOf("+=")&&(~ue.indexOf(" ")?ue=(ft(be)?be.split(" ")[0]:"")+ue:(Me=La(ue.substr(2),Fe),ue=ft(be)?be:(C?b.utils.mapRange(0,C.duration(),C.scrollTrigger.start,C.scrollTrigger.end,z):z)+Me,Tt=d)),ue=Vo(ue,"end",u),q=Math.max(z,tn(ue||(Tt?"100% 0":Ae),Tt,Fe,w,J()+Me,$e,ke,u,V,_,U,Ae,C,u._endClamp&&"_endClamp"))||-.001,Me=0,We=Pt;We--;)De=B[We]||{},At=De.pin,At&&De.start-De._pinPush<=z&&!C&&De.end>0&&(Ue=De.end-(u._startClamp?Math.max(0,De.start):De.start),(At===d&&De.start-De._pinPush<z||At===dt)&&isNaN(be)&&(Me+=Ue*(1-De.progress)),At===c&&(ge+=Ue));if(z+=Me,q+=Me,u._startClamp&&(u._startClamp+=Me),u._endClamp&&!ot&&(u._endClamp=q||-.001,q=Math.min(q,$t(T,w))),xe=q-z||(z-=.01)&&.001,Ye&&(ce=b.utils.clamp(0,1,b.utils.normalize(z,q,Mt))),u._pinPush=ge,Se&&Me&&(Ue={},Ue[w.a]="+="+Me,dt&&(Ue[w.p]="-="+J()),b.set([Se,$e],Ue)),c&&!(vo&&u.end>=$t(T,w)))Ue=vt(c),pa=w===Oe,ls=J(),gt=parseFloat(Pe(w.a))+ge,!Ae&&q>1&&(Et=(R?ne.scrollingElement||ht:T).style,Et={style:Et,value:Et["overflow"+w.a.toUpperCase()]},R&&vt(ae)["overflow"+w.a.toUpperCase()]!=="scroll"&&(Et.style["overflow"+w.a.toUpperCase()]="scroll")),to(c,ze,Ue),os=Ta(c),Xe=Gt(c,!0),qa=U&&ss(T,pa?rt:Oe)(),m?(Re=[m+w.os2,xe+ge+Ie],Re.t=ze,We=m===Le?Ha(c,w)+xe+ge:0,We&&(Re.push(w.d,We+Ie),ze.style.flexBasis!=="auto"&&(ze.style.flexBasis=We+Ie)),Ls(Re),dt&&B.forEach(function(qt){qt.pin===dt&&qt.vars.pinSpacing!==!1&&(qt._subPinOffset=!0)}),U&&J(Mt)):(We=Ha(c,w),We&&ze.style.flexBasis!=="auto"&&(ze.style.flexBasis=We+Ie)),U&&(qe={top:Xe.top+(pa?ls-z:qa)+Ie,left:Xe.left+(pa?qa:ls-z)+Ie,boxSizing:"border-box",position:"fixed"},qe[fs]=qe["max"+$s]=Math.ceil(Xe.width)+Ie,qe[hs]=qe["max"+Ro]=Math.ceil(Xe.height)+Ie,qe[mt]=qe[mt+ea]=qe[mt+Js]=qe[mt+ta]=qe[mt+Zs]="0",qe[Le]=Ue[Le],qe[Le+ea]=Ue[Le+ea],qe[Le+Js]=Ue[Le+Js],qe[Le+ta]=Ue[Le+ta],qe[Le+Zs]=Ue[Le+Zs],Vt=Zr(zt,qe,de),ot&&J(0)),o?(Go=o._initted,Qa(1),o.render(o.duration(),!0,!0),Ft=Pe(w.a)-gt+xe+ge,Nt=Math.abs(xe-Ft)>1,U&&Nt&&Vt.splice(Vt.length-2,2),o.render(0,!0,!0),Go||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),Qa(0)):Ft=xe,Et&&(Et.value?Et.style["overflow"+w.a.toUpperCase()]=Et.value:Et.style.removeProperty("overflow-"+w.a));else if(d&&J()&&!C)for(Xe=d.parentNode;Xe&&Xe!==ae;)Xe._pinOffset&&(z-=Xe._pinOffset,q-=Xe._pinOffset),Xe=Xe.parentNode;Fs&&Fs.forEach(function(qt){return qt.revert(!1,!0)}),u.start=z,u.end=q,X=ie=ot?Mt:J(),!C&&!ot&&!ts&&(X<Mt&&J(Mt),u.scroll.rec=0),u.revert(!1,!0),pe=Qe(),xt&&(se=-1,xt.restart(!0)),Ke=0,o&&le&&(o._initted||is)&&o.progress()!==is&&o.progress(is||0,!0).render(o.time(),!0,!0),(Ye||ce!==u.progress||C||y||o&&!o._initted)&&(o&&!le&&(o._initted||ce||o.vars.immediateRender!==!1)&&o.totalProgress(C&&z<-.001&&!ce?b.utils.normalize(z,q,0):ce,!0),u.progress=Ye||(X-z)/xe===ce?0:ce),c&&m&&(ze._pinOffset=Math.round(u.progress*Ft)),H&&H.invalidate(),isNaN(Ns)||(Ns-=b.getProperty(f,w.p),fa-=b.getProperty(ke,w.p),Ca(f,w,Ns),Ca(Se,w,Ns-(I||0)),Ca(ke,w,fa),Ca($e,w,fa-(I||0))),Ye&&!ot&&u.update(),p&&!ot&&!St&&(St=!0,p(u),St=!1)}},u.getVelocity=function(){return(J()-ie)/(Qe()-Us)*1e3||0},u.endAnimation=function(){Gs(u.callbackAnimation),o&&(H?H.progress(1):o.paused()?le||Gs(o,u.direction<0,1):Gs(o,o.reversed()))},u.labelToScroll=function(v){return o&&o.labels&&(z||u.refresh()||z)+o.labels[v]/o.duration()*xe||0},u.getTrailing=function(v){var D=B.indexOf(u),P=u.direction>0?B.slice(0,D).reverse():B.slice(D+1);return(ft(v)?P.filter(function(I){return I.vars.preventOverlaps===v}):P).filter(function(I){return u.direction>0?I.end<=z:I.start>=q})},u.update=function(v,D,P){if(!(C&&!P&&!v)){var I=ot===!0?Mt:u.scroll(),Fe=v?0:(I-z)/xe,V=Fe<0?0:Fe>1?1:Fe||0,Ae=u.progress,Ye,Me,ge,ue,Tt,be,dt,Pt;if(D&&(ie=X,X=C?J():I,M&&(ns=Xt,Xt=o&&!le?o.totalProgress():V)),x&&c&&!Ke&&!_a&&_t&&(!V&&z<I+(I-ie)/(Qe()-Us)*x?V=1e-4:V===1&&q>I+(I-ie)/(Qe()-Us)*x&&(V=.9999)),V!==Ae&&u.enabled){if(Ye=u.isActive=!!V&&V<1,Me=!!Ae&&Ae<1,be=Ye!==Me,Tt=be||!!V!=!!Ae,u.direction=V>Ae?1:-1,u.progress=V,Tt&&!Ke&&(ge=V&&!Ae?0:V===1?1:Ae===1?2:3,le&&(ue=!be&&j[ge+1]!=="none"&&j[ge+1]||j[ge],Pt=o&&(ue==="complete"||ue==="reset"||ue in o))),we&&(be||Pt)&&(Pt||h||!o)&&(Je(we)?we(u):u.getTrailing(we).forEach(function(ls){return ls.endAnimation()})),le||(H&&!Ke&&!_a?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",V,o._tTime/o._tDur):(H.vars.totalProgress=V,H.invalidate().restart())):o&&o.totalProgress(V,!!(Ke&&(pe||v)))),c){if(v&&m&&(ze.style[m+w.os2]=Os),!U)yt(js(gt+Ft*V));else if(Tt){if(dt=!v&&V>Ae&&q+1>I&&I+1>=$t(T,w),de)if(!v&&(Ye||dt)){var We=Gt(c,!0),Ue=I-z;sn(c,ae,We.top+(w===Oe?Ue:0)+Ie,We.left+(w===Oe?0:Ue)+Ie)}else sn(c,ze);Ls(Ye||dt?Vt:os),Nt&&V<1&&Ye||yt(gt+(V===1&&!dt?Ft:0))}}M&&!Ce.tween&&!Ke&&!_a&&xt.restart(!0),i&&(be||K&&V&&(V<1||!Ja))&&ra(i.targets).forEach(function(ls){return ls.classList[Ye||K?"add":"remove"](i.className)}),r&&!le&&!v&&r(u),Tt&&!Ke?(le&&(Pt&&(ue==="complete"?o.pause().totalProgress(1):ue==="reset"?o.restart(!0).pause():ue==="restart"?o.restart(!0):o[ue]()),r&&r(u)),(be||!Ja)&&(g&&be&&Ms(u,g),ve[ge]&&Ms(u,ve[ge]),K&&(V===1?u.kill(!1,1):ve[ge]=0),be||(ge=V===1?1:3,ve[ge]&&Ms(u,ve[ge]))),ee&&!Ye&&Math.abs(u.getVelocity())>(Vs(ee)?ee:2500)&&(Gs(u.callbackAnimation),H?H.progress(1):Gs(o,ue==="reverse"?1:!V,1))):le&&r&&!Ke&&r(u)}if(ys){var Xe=C?I/C.duration()*(C._caScrollDist||0):I;da(Xe+(f._isFlipped?1:0)),ys(Xe)}xs&&xs(-I/C.duration()*(C._caScrollDist||0))}},u.enable=function(v,D){u.enabled||(u.enabled=!0,Be(T,"resize",Ys),R||Be(T,"scroll",Cs),Y&&Be(t,"refreshInit",Y),v!==!1&&(u.progress=ce=0,X=ie=se=J()),D!==!1&&u.refresh())},u.getTween=function(v){return v&&Ce?Ce.tween:H},u.setPositions=function(v,D,P,I){if(C){var Fe=C.scrollTrigger,V=C.duration(),Ae=Fe.end-Fe.start;v=Fe.start+Ae*v/V,D=Fe.start+Ae*D/V}u.refresh(!1,!1,{start:Yo(v,P&&!!u._startClamp),end:Yo(D,P&&!!u._endClamp)},I),u.update()},u.adjustPinSpacing=function(v){if(Re&&v){var D=Re.indexOf(w.d)+1;Re[D]=parseFloat(Re[D])+v+Ie,Re[1]=parseFloat(Re[1])+v+Ie,Ls(Re)}},u.disable=function(v,D){if(v!==!1&&u.revert(!0,!0),u.enabled&&(u.enabled=u.isActive=!1,D||H&&H.pause(),Mt=0,_e&&(_e.uncache=1),Y&&Ne(t,"refreshInit",Y),xt&&(xt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!R)){for(var P=B.length;P--;)if(B[P].scroller===T&&B[P]!==u)return;Ne(T,"resize",Ys),R||Ne(T,"scroll",Cs)}},u.kill=function(v,D){u.disable(v,D),H&&!D&&H.kill(),l&&delete _o[l];var P=B.indexOf(u);P>=0&&B.splice(P,1),P===at&&Da>0&&at--,P=0,B.forEach(function(I){return I.scroller===u.scroller&&(P=1)}),P||ot||ts||(u.scroll.rec=0),o&&(o.scrollTrigger=null,v&&o.revert({kill:!1}),D||o.kill()),Se&&[Se,$e,f,ke].forEach(function(I){return I.parentNode&&I.parentNode.removeChild(I)}),sa===u&&(sa=0),c&&(_e&&(_e.uncache=1),P=0,B.forEach(function(I){return I.pin===c&&P++}),P||(_e.spacer=0)),s.onKill&&s.onKill(u)},B.push(u),u.enable(!1,!1),Bt&&Bt(u),o&&o.add&&!xe){var Z=u.update;u.update=function(){u.update=Z,W.cache++,z||q||u.refresh()},b.delayedCall(.01,u.update),xe=.01,z=q=0}else u.refresh();c&&Kr()},t.register=function(s){return Ss||(b=s||Un(),Wn()&&window.document&&t.enable(),Ss=Hs),Ss},t.defaults=function(s){if(s)for(var o in s)xa[o]=s[o];return xa},t.disable=function(s,o){Hs=0,B.forEach(function(r){return r[o?"kill":"disable"](s)}),Ne(G,"wheel",Cs),Ne(ne,"scroll",Cs),clearInterval(va),Ne(ne,"touchcancel",kt),Ne(ae,"touchstart",kt),ya(Ne,ne,"pointerdown,touchstart,mousedown",Xo),ya(Ne,ne,"pointerup,touchend,mouseup",qo),Ua.kill(),ba(Ne);for(var n=0;n<W.length;n+=3)wa(Ne,W[n],W[n+1]),wa(Ne,W[n],W[n+2])},t.enable=function(){if(G=window,ne=document,ht=ne.documentElement,ae=ne.body,b){if(ra=b.utils.toArray,Qs=b.utils.clamp,mo=b.core.context||kt,Qa=b.core.suppressOverwrites||kt,Po=G.history.scrollRestoration||"auto",bo=G.pageYOffset||0,b.core.globals("ScrollTrigger",t),ae){Hs=1,Rs=document.createElement("div"),Rs.style.height="100vh",Rs.style.position="absolute",Zn(),Ur(),Ee.register(b),t.isTouch=Ee.isTouch,Kt=Ee.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),go=Ee.isTouch===1,Be(G,"wheel",Cs),So=[G,ne,ht,ae],b.matchMedia?(t.matchMedia=function(p){var h=b.matchMedia(),d;for(d in p)h.add(d,p[d]);return h},b.addEventListener("matchMediaInit",function(){Qn(),$o()}),b.addEventListener("matchMediaRevert",function(){return Kn()}),b.addEventListener("matchMedia",function(){ps(0,1),_s("matchMedia")}),b.matchMedia().add("(orientation: portrait)",function(){return eo(),eo})):console.warn("Requires GSAP 3.11.0 or later"),eo(),Be(ne,"scroll",Cs);var s=ae.hasAttribute("style"),o=ae.style,n=o.borderTopStyle,r=b.core.Animation.prototype,i,l;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",i=Gt(ae),Oe.m=Math.round(i.top+Oe.sc())||0,rt.m=Math.round(i.left+rt.sc())||0,n?o.borderTopStyle=n:o.removeProperty("border-top-style"),s||(ae.setAttribute("style",""),ae.removeAttribute("style")),va=setInterval(Jo,250),b.delayedCall(.5,function(){return _a=0}),Be(ne,"touchcancel",kt),Be(ae,"touchstart",kt),ya(Be,ne,"pointerdown,touchstart,mousedown",Xo),ya(Be,ne,"pointerup,touchend,mouseup",qo),ho=b.utils.checkPrefix("transform"),Ia.push(ho),Ss=Qe(),Ua=b.delayedCall(.2,ps).pause(),Ps=[ne,"visibilitychange",function(){var p=G.innerWidth,h=G.innerHeight;ne.hidden?(Ho=p,jo=h):(Ho!==p||jo!==h)&&Ys()},ne,"DOMContentLoaded",ps,G,"load",ps,G,"resize",Ys],ba(Be),B.forEach(function(p){return p.enable(0,1)}),l=0;l<W.length;l+=3)wa(Ne,W[l],W[l+1]),wa(Ne,W[l],W[l+2])}else if(ne){var g=function p(){t.enable(),ne.removeEventListener("DOMContentLoaded",p)};ne.addEventListener("DOMContentLoaded",g)}}},t.config=function(s){"limitCallbacks"in s&&(Ja=!!s.limitCallbacks);var o=s.syncInterval;o&&clearInterval(va)||(va=o)&&setInterval(Jo,o),"ignoreMobileResize"in s&&(go=t.isTouch===1&&s.ignoreMobileResize),"autoRefreshEvents"in s&&(ba(Ne)||ba(Be,s.autoRefreshEvents||"none"),Nn=(s.autoRefreshEvents+"").indexOf("resize")===-1)},t.scrollerProxy=function(s,o){var n=lt(s),r=W.indexOf(n),i=ms(n);~r&&W.splice(r,i?6:2),o&&(i?Ot.unshift(G,o,ae,o,ht,o):Ot.unshift(n,o))},t.clearMatchMedia=function(s){B.forEach(function(o){return o._ctx&&o._ctx.query===s&&o._ctx.kill(!0,!0)})},t.isInViewport=function(s,o,n){var r=(ft(s)?lt(s):s).getBoundingClientRect(),i=r[n?fs:hs]*o||0;return n?r.right-i>0&&r.left+i<G.innerWidth:r.bottom-i>0&&r.top+i<G.innerHeight},t.positionInViewport=function(s,o,n){ft(s)&&(s=lt(s));var r=s.getBoundingClientRect(),i=r[n?fs:hs],l=o==null?i/2:o in ja?ja[o]*i:~o.indexOf("%")?parseFloat(o)*i/100:parseFloat(o)||0;return n?(r.left+l)/G.innerWidth:(r.top+l)/G.innerHeight},t.killAll=function(s){if(B.slice(0).forEach(function(n){return n.vars.id!=="ScrollSmoother"&&n.kill()}),s!==!0){var o=vs.killAll||[];vs={},o.forEach(function(n){return n()})}},t}();$.version="3.15.1";$.saveStyles=function(t){return t?ra(t).forEach(function(e){if(e&&e.style){var a=pt.indexOf(e);a>=0&&pt.splice(a,5),pt.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),b.core.getCache(e),mo())}}):pt};$.revert=function(t,e){return $o(!t,e)};$.create=function(t,e){return new $(t,e)};$.refresh=function(t){return t?Ys(!0):(Ss||$.register())&&ps(!0)};$.update=function(t){return++W.cache&&Ht(t===!0?2:0)};$.clearScrollMemory=Jn;$.maxScroll=function(t,e){return $t(t,e?rt:Oe)};$.getScrollFunc=function(t,e){return ss(lt(t),e?rt:Oe)};$.getById=function(t){return _o[t]};$.getAll=function(){return B.filter(function(t){return t.vars.id!=="ScrollSmoother"})};$.isScrolling=function(){return!!_t};$.snapDirectional=Lo;$.addEventListener=function(t,e){var a=vs[t]||(vs[t]=[]);~a.indexOf(e)||a.push(e)};$.removeEventListener=function(t,e){var a=vs[t],s=a&&a.indexOf(e);s>=0&&a.splice(s,1)};$.batch=function(t,e){var a=[],s={},o=e.interval||.016,n=e.batchMax||1e9,r=function(g,p){var h=[],d=[],c=b.delayedCall(o,function(){p(h,d),h=[],d=[]}).pause();return function(m){h.length||c.restart(!0),h.push(m.trigger),d.push(m),n<=h.length&&c.progress(1)}},i;for(i in e)s[i]=i.substr(0,2)==="on"&&Je(e[i])&&i!=="onRefreshInit"?r(i,e[i]):e[i];return Je(n)&&(n=n(),Be($,"refresh",function(){return n=e.batchMax()})),ra(t).forEach(function(l){var g={};for(i in s)g[i]=s[i];g.trigger=l,a.push($.create(g))}),a};var on=function(e,a,s,o){return a>o?e(o):a<0&&e(0),s>o?(o-a)/(s-a):s<0?a/(a-s):1},so=function t(e,a){a===!0?e.style.removeProperty("touch-action"):e.style.touchAction=a===!0?"auto":a?"pan-"+a+(Ee.isTouch?" pinch-zoom":""):"none",e===ht&&t(ae,a)},Sa={auto:1,scroll:1},ti=function(e){var a=e.event,s=e.target,o=e.axis,n=(a.changedTouches?a.changedTouches[0]:a).target,r=n._gsap||b.core.getCache(n),i=Qe(),l;if(!r._isScrollT||i-r._isScrollT>2e3){for(;n&&n!==ae&&(n.scrollHeight<=n.clientHeight&&n.scrollWidth<=n.clientWidth||!(Sa[(l=vt(n)).overflowY]||Sa[l.overflowX]));)n=n.parentNode;r._isScroll=n&&n!==s&&!ms(n)&&(Sa[(l=vt(n)).overflowY]||Sa[l.overflowX]),r._isScrollT=i}(r._isScroll||o==="x")&&(a.stopPropagation(),a._gsapAllow=!0)},tr=function(e,a,s,o){return Ee.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:a,onWheel:o=o&&ti,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return s&&Be(ne,Ee.eventTypes[0],rn,!1,!0)},onDisable:function(){return Ne(ne,Ee.eventTypes[0],rn,!0)}})},si=/(input|label|select|textarea)/i,nn,rn=function(e){var a=si.test(e.target.tagName);(a||nn)&&(e._gsapAllow=!0,nn=a)},ai=function(e){ds(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var a=e,s=a.normalizeScrollX,o=a.momentum,n=a.allowNestedScroll,r=a.onRelease,i,l,g=lt(e.target)||ht,p=b.core.globals().ScrollSmoother,h=p&&p.get(),d=Kt&&(e.content&&lt(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),c=ss(g,Oe),m=ss(g,rt),y=1,x=(Ee.isTouch&&G.visualViewport?G.visualViewport.scale*G.visualViewport.width:G.outerWidth)/G.innerWidth,E=0,A=Je(o)?function(){return o(i)}:function(){return o||2.8},K,M,de=tr(g,e.type,!0,n),Q=function(){return M=!1},C=kt,ee=kt,we=function(){l=$t(g,Oe),ee=Qs(Kt?1:0,l),s&&(C=Qs(0,$t(g,rt))),K=gs},w=function(){d._gsap.y=js(parseFloat(d._gsap.y)+c.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},le=function(){if(M){requestAnimationFrame(Q);var te=js(i.deltaY/2),_=ee(c.v-te);if(d&&_!==c.v+c.offset){c.offset=_-c.v;var u=js((parseFloat(d&&d._gsap.y)||0)-c.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+u+", 0, 1)",d._gsap.y=u+"px",c.cacheID=W.cache,Ht()}return!0}c.offset&&w(),M=!0},T,Ve,R,U,ve=function(){we(),T.isActive()&&T.vars.scrollY>l&&(c()>l?T.progress(1)&&c(l):T.resetTo("scrollY",l))};return d&&b.set(d,{y:"+=0"}),e.ignoreCheck=function(j){return Kt&&j.type==="touchmove"&&le()||y>1.05&&j.type!=="touchstart"||i.isGesturing||j.touches&&j.touches.length>1},e.onPress=function(){M=!1;var j=y;y=js((G.visualViewport&&G.visualViewport.scale||1)/x),T.pause(),j!==y&&so(g,y>1.01?!0:s?!1:"x"),Ve=m(),R=c(),we(),K=gs},e.onRelease=e.onGestureStart=function(j,te){if(c.offset&&w(),!te)U.restart(!0);else{W.cache++;var _=A(),u,Y;s&&(u=m(),Y=u+_*.05*-j.velocityX/.227,_*=on(m,u,Y,$t(g,rt)),T.vars.scrollX=C(Y)),u=c(),Y=u+_*.05*-j.velocityY/.227,_*=on(c,u,Y,$t(g,Oe)),T.vars.scrollY=ee(Y),T.invalidate().duration(_).play(.01),(Kt&&T.vars.scrollY>=l||u>=l-1)&&b.to({},{onUpdate:ve,duration:_})}r&&r(j)},e.onWheel=function(){T._ts&&T.pause(),Qe()-E>1e3&&(K=0,E=Qe())},e.onChange=function(j,te,_,u,Y){if(gs!==K&&we(),te&&s&&m(C(u[2]===te?Ve+(j.startX-j.x):m()+te-u[1])),_){c.offset&&w();var Te=Y[2]===_,F=Te?R+j.startY-j.y:c()+_-Y[1],se=ee(F);Te&&F!==se&&(R+=se-F),c(se)}(_||te)&&Ht()},e.onEnable=function(){so(g,s?!1:"x"),$.addEventListener("refresh",ve),Be(G,"resize",ve),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=m.smooth=!1),de.enable()},e.onDisable=function(){so(g,!0),Ne(G,"resize",ve),$.removeEventListener("refresh",ve),de.kill()},e.lockAxis=e.lockAxis!==!1,i=new Ee(e),i.iOS=Kt,Kt&&!c()&&c(1),Kt&&b.ticker.add(kt),U=i._dc,T=b.to(i,{ease:"power4",paused:!0,inherit:!1,scrollX:s?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:er(c,c(),function(){return T.pause()})},onUpdate:Ht,onComplete:U.vars.onComplete}),i};$.sort=function(t){if(Je(t))return B.sort(t);var e=G.pageYOffset||0;return $.getAll().forEach(function(a){return a._sortY=a.trigger?e+a.trigger.getBoundingClientRect().top:a.start+G.innerHeight}),B.sort(t||function(a,s){return(a.vars.refreshPriority||0)*-1e6+(a.vars.containerAnimation?1e6:a._sortY)-((s.vars.containerAnimation?1e6:s._sortY)+(s.vars.refreshPriority||0)*-1e6)})};$.observe=function(t){return new Ee(t)};$.normalizeScroll=function(t){if(typeof t>"u")return st;if(t===!0&&st)return st.enable();if(t===!1){st&&st.kill(),st=t;return}var e=t instanceof Ee?t:ai(t);return st&&st.target===e.target&&st.kill(),ms(e.target)&&(st=e),e};$.core={_getVelocityProp:fo,_inputObserver:tr,_scrollers:W,_proxies:Ot,bridge:{ss:function(){_t||_s("scrollStart"),_t=Qe()},ref:function(){return Ke}}};Un()&&b.registerPlugin($);const oe={brand:"一苇工作室",brandEn:"YI WEI",role:"AI-Native 全栈独立开发者 · 商业技术解决方案架构师",location:"中国 · 远程 / 全国可接",phone:"15552400507",wechat:"15552400507",email:"liuguilin_zq@163.com",metrics:[{value:"7+",unit:"年",label:"全栈与企业级架构实战"},{value:"20+",unit:"个",label:"商业定制 / 央国企 / 科研落地项目"},{value:"3D",unit:"WebGL",label:"Three.js 工业级可视化硬核实力"},{value:"10x",unit:"AI",label:"ChatGPT / Codex / Gemini 驱动交付"}]},sr=[{id:"enterprise",icon:"layers",badge:"核心主打",accent:"cyan",title:"企业级管理系统定制",subtitle:"ERP / CRM / OA / 审批流 / 多角色业务中台",desc:"针对企业真实业务痛点量身定制，涵盖项目全流程管控、多级权限 RBAC、表单/文件版本管理、批量上传与数据导出，PC + 移动端双端流畅可用。",tags:["Vue 3 / React","NestJS / Node","PostgreSQL","权限与日志闭环"],deliverable:"原型确认 → 前后端全栈 → 私有化部署交付"},{id:"website",icon:"globe",badge:"高转化设计",accent:"indigo",title:"品牌官网 & 跨境独立站",subtitle:"3D 交互视觉 / 出海独立站 / 产品展示站",desc:"拒绝千篇一律的套模板！融合 Three.js 实时 3D 动效、高级暗黑/极简美学与极致加载性能，让你的客户打开网页的第一秒就被专业感折服，直接拉高询盘转化率。",tags:["Three.js / WebGL","响应式适配","SEO 架构","动效交互"],deliverable:"视觉定制 → 动效开发 → 域名上线一条龙"},{id:"ai-agent",icon:"sparkles",badge:"降本增效利器",accent:"emerald",title:"AI Agent 与行业工作流",subtitle:"大模型业务接入 / 智能生图 / 知识库 / 自动化报表",desc:"把企业资深专家的经验沉淀为可执行 AI 工作流。深度驾驭 ChatGPT、OpenAI Codex、Google Gemini、Claude，落地 CAD/文档解析、方案自动生成、智能客服与 PPT 汇报闭环。",tags:["ChatGPT / GPT-5","Codex / Gemini","Multi-Agent","私有知识库"],deliverable:"业务拆解 → 7天 POC 验证 → 生产级系统上线"},{id:"miniprogram",icon:"smartphone",badge:"全端触达",accent:"cyan",title:"微信小程序 / H5 / 小游戏",subtitle:"微信生态 / 企业微信免登 / Uni-app / 互动小游戏",desc:"深耕微信生态 7 年，覆盖电商下单、微信支付、企业微信客户端集成、无信号离线/弱网场景优化，以及 Godot / Canvas 像素风微信小游戏开发。",tags:["微信小程序","企业微信 API","Uni-app / Mpx","微信支付 & 小游戏"],deliverable:"提审上线全流程护航 · 兼容主流机型"},{id:"webgl-3d",icon:"box",badge:"技术护城河",accent:"indigo",title:"工业 / 科研级 2D/3D 可视化",subtitle:"Three.js / WebGL / 数字孪生 / ECharts 实时大屏",desc:"具备真实能源与地球物理领域三维软件研发经验：百万级数据点渲染、三维空间建模、复杂几何算法前端计算、实时态势监测与交互式科学绘图大屏。",tags:["Three.js","WebGL Shader","ECharts 6","高性能图形算法"],deliverable:"60FPS 丝滑渲染 · 复杂业务图表零卡顿"},{id:"chatgpt-topup",icon:"zap",badge:"人气爆款福利",accent:"gold",title:"ChatGPT Plus / Pro 低价代充",subtitle:"正规稳定渠道 · 极速到账 · 远低于官方直充",desc:"不仅能帮你用 AI 写系统，更直接帮你搞定顶级 AI 生产力工具！提供正规渠道 ChatGPT Plus / Team / Pro 低价代充与环境配置指导，稳定防封、个人与企业团队均可。",tags:["低价优惠","正规稳定","极速充值","全程售后保障"],deliverable:"加微信直接办理 · 5分钟搞定满血 AI",isSpecial:!0}],oi=[{name:"ChatGPT / OpenAI",role:"复杂架构推演 · 多模态方案 · 商业逻辑梳理",level:99,tag:"GPT-5 / o3"},{name:"OpenAI Codex",role:"自动化全栈编码 · 自动化重构 · 单元测试流水线",level:97,tag:"Autonomous Agent"},{name:"Google Gemini",role:"超长上下文代码审查 · 多模态视觉解析 · 创意交互",level:98,tag:"Gemini Pro / Ultra"},{name:"Claude Code & Cursor",role:"高精度复杂工程协作 · 多模块联调 · 零妥协代码品质",level:98,tag:"AI IDE Workflow"},{name:"Three.js & WebGL",role:"3D 实时交互场景 · 着色器特效 · 三维科研可视化",level:95,tag:"3D Graphics"},{name:"Vue 3 / TS / NestJS / PG",role:"高并发企业级前后端全栈 · 私有化部署与数据安全",level:96,tag:"Full-Stack Core"}],Do={enterprise:{label:"企业管理系统",cmd:"yiwei init --type enterprise-erp --ai-pipeline codex+gemini",lines:[{type:"info",text:"[01/05] 拆解业务流程：角色权限 RBAC + 审批状态机 + PostgreSQL 数据契约冻结"},{type:"ai",text:"[02/05] 调用 Codex + Claude Code 同步构建 Vue 3 桌面/移动双端界面与 NestJS 接口"},{type:"ok",text:"[03/05] 集成对象存储断点续传、操作日志审计、Excel 一键导出与数据防呆校验"},{type:"ok",text:"[04/05] 自动化 Playwright 端到端冒烟验证完成 · 0 阻塞缺陷"},{type:"result",text:">> 交付结果：传统外包 3 个月周期 → AI-Native 工作室 2~4 周高质落地！"}]},website:{label:"3D 品牌独立站",cmd:"yiwei deploy --type brand-3d-site --engine threejs+vite",lines:[{type:"info",text:"[01/05] 定制高级视觉基因：深空暗黑质感 + 品牌主色 + 响应式断点网格"},{type:"ai",text:"[02/05] 注入 Three.js 实时 WebGL 3D 主视觉与鼠标物理惯性交互"},{type:"ok",text:"[03/05] 优化首屏渲染、资源分包与 SEO 结构化元数据，移动端同样丝滑 60FPS"},{type:"ok",text:"[04/05] 接入在线估价器 / 一键咨询转化漏斗，访问即留资"},{type:"result",text:">> 交付结果：打开即惊艳的「品牌门面」，甩给客户直接签单！"}]},agent:{label:"行业 AI Agent",cmd:"yiwei orchestrate --agent workflow --models gpt+gemini+codex",lines:[{type:"info",text:"[01/05] 沉淀行业专家规则库：将老师傅/设计师经验结构化为可执行 Schema"},{type:"ai",text:"[02/05] 搭建多模型编排管线：解析原始图纸/文档 → 推演多套差异化方案"},{type:"ok",text:"[03/05] 双轨结果输出：精准矢量/结构化数据 + 客户汇报 PPT 与销售讲解话术"},{type:"ok",text:"[04/05] 7天快速出 POC 样板，用真实业务数据直接验证提效 70%–80%"},{type:"result",text:">> 交付结果：让 AI 成为企业 24 小时在线的金牌业务员与助理！"}]},dataviz:{label:"3D / 大屏可视化",cmd:"yiwei render --type industrial-3d --stack threejs+echarts6",lines:[{type:"info",text:"[01/05] 接入实时传感器 / 业务流 / 空间网格数据，前端计算与渲染解耦"},{type:"ai",text:"[02/05] 构建 WebGL 三维空间视口 + ECharts 6 多维动态联动指标驾驶舱"},{type:"ok",text:"[03/05] 支持剖面交互、图层显隐、高精度标注与异常指标实时预警"},{type:"ok",text:"[04/05] 历经能源科研级百万级点云与多工区并发考验，稳定流畅"},{type:"result",text:">> 交付结果：汇报演示、展厅大屏、指挥调度直接拉满科技压迫感！"}]}},ni=[{id:"all",label:"全部精选",count:11},{id:"indie",label:"独立开发定制",count:4},{id:"industrial",label:"工业与3D可视化",count:4},{id:"enterprise",label:"央国企标杆项目",count:3}],aa=[{id:"eatn-shushidejia",category:"indie",categoryLabel:"独立开发 · 商业定制",visualKey:"erp",year:"2026",featured:!0,title:"「舒适的家」整案家装全流程业务中台",subtitle:"销售 · 设计 · 交付三态闭环全栈系统",summary:"独立承接并全栈主导的整案家装企业核心业务系统。围绕「客户采集 → 设计委托 → 交付落地」打通销售、总监与设计师多角色协同，实现 PC 与手机双端高效办公。",highlights:["全栈自主研发：Vue 3 响应式前端 + NestJS 服务端 + PostgreSQL 关系型数据库架构","精细化审批与指派流：销售提交 → 销售总监审核 → 设计项目池 → 设计总监指派设计师完整状态机","多角色 RBAC 权限体系与审计日志，支持八大系统无限层级供应商树与异业合作资源库","坚持需求契约驱动与自动化独立验收，确保每一字段保存、清空、回显与权限零差错"],tech:["Vue 3","NestJS","PostgreSQL","RBAC","PC+移动适配"],role:"独立全栈架构与开发",impact:"帮助整案家装公司摆脱微信群与零散表格混乱，项目进度与资料一目了然"},{id:"home-design-ai-agent",category:"indie",categoryLabel:"独立开发 · AI Agent",visualKey:"ai-floorplan",year:"2026",featured:!0,title:"家装整案 AI 平面改图与汇报工作流系统",subtitle:"户型图/CAD 解析 → 多版方案 → 汇报 PPT 闭环",summary:"将老板与资深设计师的改图经验、动线收纳规则与案例库沉淀为可执行 AI Agent 工作流，让销售快速拿多套方案谈单，AI 承担 70%–80% 前期出稿工作。",highlights:["打通「量房原始户型/DXF 解析 + 业主家庭需求 → 多版差异化平面改图方案」完整推理链","创新双轨出图架构：精准矢量 SVG/DXF 尺寸硬约束 + 概念彩平视觉表现兼得","自动生成「方案调整理由 + 业主汇报 PPT + 销售谈单话术」，直接赋能一线成交","面向未来平滑演进：支持私有案例库沉淀、SketchUp 粗模衔接与供应链按房间报价"],tech:["AI Agent","ChatGPT / Gemini","CAD/DXF解析","SVG 双轨出图","自动PPT"],role:"AI 工作流架构师 & 独立开发",impact:"将传统数天的户型初案与汇报准备压缩至分钟级，显著提升整案签单效率"},{id:"agri-manure-platform",category:"indie",categoryLabel:"独立开发 · 政企农牧",visualKey:"agri-data",year:"2026",featured:!0,title:"农业粪肥全链路资料与监管平台",subtitle:"总分多账号管控 · 凭证净重核验 · 批量图库上传",summary:"面向政企与现代农牧监管场景的高信息密度桌面端系统，实现总账号统筹监管 20+ 作业子账号的合同台账、运输凭证与地块撒施全流程留痕。",highlights:["基于 Vue 3 + TypeScript + Vite 打造专属自定义设计系统，高密度表格与弹窗操作极速流畅","严谨业务防呆规则：运输凭证毛重/皮重联动自动核算净重（防负数篡改）+ 固定 4 图留痕","针对海量现场照片设计对象存储批量上传队列，支持成功/失败/处理中状态追踪与单项重试","内置缩略图懒加载画廊审阅、严格角色隔离与标准 Excel 一键汇总导出"],tech:["Vue 3","TypeScript","Vite","自定义设计系统","对象存储队列"],role:"独立产品设计与开发",impact:"规范 20+ 下属主体日常台账上报与核查流程，监管审计效率大幅提升"},{id:"demon-castle-game",category:"indie",categoryLabel:"独立开发 · 游戏与小游戏",visualKey:"pixel-game",year:"2026",featured:!1,title:"《魔王城》像素风模拟经营 RPG & 微信小游戏",subtitle:"Godot 引擎 + AI 美术管线 + 微信小游戏双端",summary:"独立自研的像素风单机与微信小游戏：「白天经营魔王城，夜晚率队出击」，融合剧情对话、动作战斗、契令策略与自动化素材工程管线。",highlights:["完整游戏系统：序章剧本引擎、实时动作战斗（攻击/闪避/狂化）、独立存档与自动化无头回归测试","自研 Python 剧本编译器与立绘映射管线 + GLSL 绿幕抠像 Shader，大幅加速 AI 美术素材落地","同步推进微信小游戏适配版本，展现从商业软件跨界到游戏引擎与交互渲染的极强技术驾驭力"],tech:["Godot Engine","GLSL Shader","微信小游戏","Python 工具链","AI 美术管线"],role:"独立制作人 & 全栈程序",impact:"验证了「AI + 自动化管线」单人全栈完成跨端独立游戏研发的可行性"},{id:"seisweb-3d-platform",category:"industrial",categoryLabel:"工业科研 · Three.js 3D",visualKey:"seismic-3d",year:"2024–2026",featured:!0,title:"井震一体化三维地震解释与可视化平台",subtitle:"Three.js + WebGL 三维地质建模与核心几何算法",summary:"能源地球物理领域高难度 Web 端专业解释软件，将传统桌面级重型 3D 地质建模搬上浏览器，覆盖地震剖面交互、三维层位断层展示与复杂几何闭合计算。",highlights:["深度应用 Three.js + GeoToolkit3D + TypeScript + gRPC-Web 实现高精度三维地下构造与地震剖面渲染","独立攻克「层位断层闭合」核心纯计算算法：支持 Inline/Crossline 双向推演、断层截断补齐与工区边界延伸","支持当前剖面 / 多边形选区 / 全工区 8 路并发加载重试与实时黄/紫差异叠加预览，不阻塞用户交互","建立完整自动化算法单测套件，保证每条客户地质规则精准无误"],tech:["Three.js","TypeScript","WebGL","gRPC-Web","核心几何算法"],role:"核心前端 & 3D 算法工程师",impact:"突破浏览器端重型科研软件性能与几何算法瓶颈，稳定服务大型油气勘探业务"},{id:"ccus-decision-platform",category:"industrial",categoryLabel:"工业科研 · 能源双碳大屏",visualKey:"ccus-dashboard",year:"2025",featured:!1,title:"CO₂ 驱油与封存（CCUS）一体化优化决策平台",subtitle:"双碳能源数据驾驶舱 · 气窜预警 · 动态调控",summary:"面向国家双碳战略的 CO₂ 驱油与地质封存综合决策 Web 平台，集成多区块实时监测、驱油封存优化、气窜风险分析与动态调控驾驶舱。",highlights:["采用 Vue 3 + Vite 7 + ECharts 6 + Element Plus 构建现代高性能数据可视化前端架构","涵盖总览驾驶舱、驱油封存、气窜监测、动态调控、智能决策与政策管理 6 大业务模块","多维图表联动与大屏指标卡片，直观呈现区块数、注气井、累注气量等核心工业 KPI"],tech:["Vue 3","Vite","ECharts 6","Element Plus","数据驾驶舱"],role:"前端核心开发",impact:"顺利支撑 CCUS 能源项目验收交付，实现复杂工业数据的一屏掌控"},{id:"mineralweb-ai-platform",category:"industrial",categoryLabel:"工业科研 · AI 视觉分析",visualKey:"mineral-ai",year:"2025–2026",featured:!1,title:"碎屑岩薄片岩矿 AI 智能鉴定分析平台",subtitle:"高精度显微影像标注 · 大视域颗粒占比统计",summary:"面向地质岩心薄片分析的 AI 智能鉴定 Web 平台，结合计算机视觉半监督识别成果，为专家提供大视域颗粒统计、多边形标注与井深样本管理能力。",highlights:["构建井号/深度分级样本树与大视域矿物面积占比定量统计视图，精准对齐后端科学计算口径","融合 GeoToolkit 高分辨影像渲染与 ECharts 多维组分图表，支持颗粒查询与矿物含量双向切换状态保持","配套自动化文件整理工具链，大幅提升科研人员批量薄片数据预处理与标注效率"],tech:["Vue","GeoToolkit","ECharts","AI 视觉标注","科学统计"],role:"前端主力开发",impact:"赋能岩矿薄片智能鉴定场景顺利上线并交付用户手册与验收材料"},{id:"huitu-and-scgl",category:"industrial",categoryLabel:"工业科研 · 科学绘图 & OA",visualKey:"geo-charts",year:"2025–2026",featured:!1,title:"地化专业图版智能绘图 & 院级科研项目管理系统",subtitle:"Excel 一键出专业科学图版 + 科研全生命周期管理",summary:"包含两大实用科研工程系统：支持五大地球化学专业图版解析标注的 Web 绘图工具，以及集成私有云盘的科研院所项目申报审批管理系统。",highlights:["地化绘图工具（Vue 3 + ECharts 6 + SheetJS）：零门槛导入 Excel 模板，一键渲染范氏图、5α 甾烷三角图、热解 IH–Tmax 图等并支持交互式文本标注","院级科研管理系统：覆盖项目立项、分类管理、步骤审批、人员选择、批量导入、统计报表与 KodCloud 私有云盘深度免登集成"],tech:["Vue 3","ECharts 6","SheetJS / XLSX","KodCloud 集成","审批管理"],role:"前端主程",impact:"替代繁琐手工制图与线下纸质审批，极大提升科研院所日常生产力"},{id:"aerospace-procurement",category:"enterprise",categoryLabel:"央企标杆 · 中国航天科技",visualKey:"aerospace",year:"2019–2023",featured:!0,title:"中国航天科技集团 · 航天电子采购平台（PC + 移动）",subtitle:"央企集团级统一电商采购平台 · 企业微信深度集成",summary:"服务中国航天科技集团及全下属单位的大型统一电子采购平台，对接多家主流电商，覆盖从选品下单、多级审批到开票结算的全业务闭环。",highlights:["独自完成航天电子采购平台移动端从 0 到 1 架构与开发，并带领团队同事协同推进多条业务线","深度打通微信公众号与企业微信客户端跳转免登体系，全链路覆盖下单、审批、发票、售后与资金账户","攻克多端浏览器与主流移动设备兼容性难题，保障高规格央企平台长达 4 年稳定迭代运行"],tech:["Vue","企业微信 API","微信公众号","H5 / PC 双端","电商交易闭环"],role:"移动端独立负责人 & 前端骨干",impact:"服务航天科技集团海量采购单位，成为公司核心标杆交付案例"},{id:"cnnc-and-ui-platform",category:"enterprise",categoryLabel:"央企标杆 · 中核集团",visualKey:"middle-platform",year:"2019–2020",featured:!1,title:"中核集团电子采购商城 & 企业级电商标准版中台",subtitle:"中台组件库沉淀 · 支撑多家央国企快速复制落地",summary:"提炼航天与多家大型政企采购共性需求，主导沉淀电子超市标准版模板与统一中台组件库，并基于该底座高效交付中核集团电子采购商城。",highlights:["基于 Vue + iView 深度二次封装全局表格、上传、区块模板与图标规范，沉淀企业级中台组件库","在电子超市标准版底座上为中核集团定制开发合同管理、询比价等复杂招采核心业务模块","显著消除跨项目重复造轮子成本，让团队同类大型政企电商项目交付效率翻倍"],tech:["Vue","中台组件库","标准模板架构","招采合同 / 询比价"],role:"核心架构与开发成员",impact:"一套中台底座复用多个央国企招采平台，成为内部研发提效样板"},{id:"apstar-satellite-wx",category:"enterprise",categoryLabel:"特种通信 · 卫星宽带",visualKey:"satellite",year:"2019",featured:!1,title:"亚太星通卫星宽带微信小程序 & 航空海事 H5",subtitle:"海上 / 飞机无地面信号场景 · 微信支付全链路",summary:"为卫星宽带终端用户打造的数据与流量管理平台，覆盖海上航行、高空飞行等极端无信号环境下连接卫星 WiFi 的在线业务办理体验。",highlights:["采用 Mpx 框架结合微信小程序原生 API 实现组件化、全局状态管理、图片上传、懒加载与微信支付闭环","完整落地流量包订购、余量余额查询、充值记录、账单与账号重置功能，兼顾弱网高可用体验"],tech:["微信小程序","Mpx","微信支付 API","Vue H5","Vuex"],role:"核心前端开发",impact:"保障海事与航空卫星宽带用户流畅办理上网与充值业务"}],ri=[{id:"plus",name:"ChatGPT Plus 代充",badge:"最受欢迎",tag:"个人效率首选",highlight:"远低于官方直充价",desc:"畅享最新 GPT 旗舰模型、联网搜索、代码解释器、高清生图与语音对话，独立成品号或自有号正规代充均可。",features:["正规渠道稳定续费，拒绝黑卡防封号","支持自有账号代充 / 独享成品号","极速响应，下单后通常 5–10 分钟到账","附赠使用与网络环境避坑指导"]},{id:"pro-team",name:"ChatGPT Team / Pro / Codex",badge:"开发者 & 企业强推",tag:"高额度深度编程",highlight:"团队批量更优惠",desc:"面向独立开发者、程序员、设计与企业团队的高配方案，满血驱动 Codex 编程、超长推理与高并发办公。",features:["更高消息额度与更强推理算力支持","开发者 Coding / 自动化工作流黄金搭档","支持企业多人席位统一代办与售后维护","可搭配企业 AI 工作流定制咨询打包优惠"]},{id:"ai-bundle",name:"AI 全家桶咨询 & 环境配置",badge:"一站式省心",tag:"新手零门槛上手",highlight:"技术大牛亲自护航",desc:"不止 ChatGPT，围绕 Gemini、Claude、Codex、AI 编程工具提供选型建议、环境排错与工作流提效指导。",features:["按真实业务场景推荐最具性价比的 AI 组合","解决账号注册、支付受阻与客户端配置难题","1 对 1 微信响应，真实开发者靠谱售后","老客户享长期续费专属折扣"]}],ii=[{period:"2025 — 至今",tag:"独立全栈工作室",title:"AI-Native 全栈独立开发者 & 商业技术顾问",org:"独立工作室 · 一人研发",desc:"全面开启商业定制与独立产品之路，深度整合 ChatGPT、Codex、Gemini、Claude 等 AI 工程流，独立交付整案家装全栈 ERP、家装 AI 平面改图 Agent、政企农牧监管系统、跨端像素风小游戏，并为客户提供高性价比 ChatGPT 代充与 AI 落地服务。",highlights:["全栈闭环交付","AI Agent 工程化","商业定制 & 代充服务"]},{period:"2024 — 2026",tag:"工业与科研 3D",title:"高级前端 / WebGL 三维可视化工程师",org:"能源与地球物理科研软件研发",desc:"深耕高门槛能源科研 Web 平台，主导或核心参与井震一体化 Three.js 三维地震解释系统（攻克层位断层闭合几何算法）、CCUS 双碳优化决策大屏、碎屑岩薄片 AI 智能鉴定平台、地化专业图版绘图工具及院级科研管理系统。",highlights:["Three.js / WebGL","几何计算算法","能源科研大数据"]},{period:"2019.02 — 2023.11",tag:"央企级大型项目",title:"前端开发工程师 / 移动端负责人",org:"北京天源迪科网络科技有限公司",desc:"5年大型政企与央企项目锤炼：独立完成中国航天科技集团电子采购平台移动端并带队攻坚；沉淀企业级标准电商模板与中台组件库支撑中核集团商城落地；打造亚太星通卫星宽带微信小程序及航空海事 H5。",highlights:["中国航天科技集团","中核集团商城","微信生态全链路"]}],as={types:[{id:"erp",label:"企业管理系统 (ERP/CRM/OA)",days:"2–5 周",complexity:"全栈前后端 + 权限 + 部署",base:"企业定制"},{id:"site",label:"炫酷官网 / 跨境独立站",days:"5–14 天",complexity:"3D 动效 + 响应式 + SEO",base:"品牌门面"},{id:"mini",label:"微信小程序 / H5 / 小游戏",days:"1–4 周",complexity:"微信生态 + 支付/免登 + 上线",base:"移动触达"},{id:"agent",label:"AI Agent / 智能工作流",days:"7天POC起",complexity:"大模型编排 + 知识库 + 业务闭环",base:"AI 提效"},{id:"viz3d",label:"Three.js 3D / 数据大屏",days:"2–4 周",complexity:"WebGL 3D 交互 + 实时图表",base:"硬核视觉"},{id:"topup",label:"ChatGPT Plus/Pro 低价代充",days:"5–10 分钟",complexity:"正规稳定渠道 · 极速到账",base:"立即办理"}],addons:[{id:"ui",label:"含高端 UI/UX 定制设计"},{id:"mobile",label:"PC + 手机双端完美适配"},{id:"ai",label:"接入 ChatGPT / Gemini AI 能力"},{id:"deploy",label:"含服务器私有化部署与运维指导"},{id:"urgent",label:"加急极速交付（AI 加速管线）"}]},S=(t="")=>String(t).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),jt=t=>String(t).padStart(2,"0"),bs='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="M5 19 19 5M8 5h11v11"/></svg>',la='<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/></svg>',li='<svg class="star" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"/></svg>',ci={enterprise:"erp",website:"site","ai-agent":"agent",miniprogram:"mini","webgl-3d":"viz3d","chatgpt-topup":"topup"},ui=["eatn-shushidejia","home-design-ai-agent","seisweb-3d-platform","demon-castle-game","agri-manure-platform","aerospace-procurement"],wo={"demon-castle-game":"./img/game-title.jpg"};function ar(t,e=""){return wo[t.id]?`<div class="media ${e}"><img src="${wo[t.id]}" alt="${S(t.title)}" loading="lazy" /></div>`:`<div class="media ${e}"><canvas data-art="${t.visualKey}"></canvas></div>`}const di=(t,e="")=>`<div class="marquee ${e}"><div class="marquee__track">${[0,1].map(()=>`<div class="marquee__group">${t.map(a=>`<span>${a}</span>${li}`).join("")}</div>`).join("")}</div></div>`;function pi(){const t=[["#services","服务"],["#work","案例"],["#chatgpt","GPT 代充"],["#arsenal","AI 武器库"],["#journey","履历"]];return`
  <header class="nav" id="nav">
    <a href="#top" class="nav__logo" data-cursor="回到顶部">
      <span class="nav__mark">苇</span><span class="nav__brand">${oe.brandEn.replace(" ","<i>.</i>")}</span>
    </a>
    <nav class="nav__links">
      ${t.map(([e,a],s)=>`<a href="${e}" class="nav__link"><sup>${jt(s+1)}</sup><span data-hover-text="${a}">${a}</span></a>`).join("")}
    </nav>
    <div class="nav__right">
      <span class="nav__status"><i class="dot"></i>档期开放</span>
      <button class="btn btn--acid btn--sm magnetic" data-copy="${oe.wechat}" data-cursor="复制">
        <span>加微信咨询</span>
      </button>
      <button class="nav__burger" aria-label="菜单" id="burger"><span></span><span></span></button>
    </div>
  </header>
  <div class="menu" id="menu">
    <div class="menu__inner">
      ${t.map(([e,a],s)=>`<a href="${e}" class="menu__link"><sup>${jt(s+1)}</sup>${a}</a>`).join("")}
      <a href="#contact" class="menu__link"><sup>06</sup>联系</a>
      <div class="menu__foot">
        <a href="tel:${oe.phone}">☎ ${oe.phone}</a>
        <a href="mailto:${oe.email}">${oe.email}</a>
      </div>
    </div>
  </div>`}const fi={enterprise:"企业管理系统",website:"品牌官网 · 独立站","ai-agent":"AI Agent 工作流",miniprogram:"小程序 · 小游戏","webgl-3d":"3D 可视化 · 大屏","chatgpt-topup":"ChatGPT 代充"};function hi(){return`
  <section class="hero" id="top">
    <div class="hero__meta container">
      <span class="mono">( ${oe.brandEn} — AI-NATIVE STUDIO )</span>
      <span class="mono hide-sm">BASED IN CHINA · REMOTE WORLDWIDE</span>
      <span class="mono hide-sm">EST. 2019 — ${new Date().getFullYear()}</span>
    </div>
    <div class="hero__center container">
      <p class="hero__eyebrow mono"><i class="dot"></i>${S(oe.role)}</p>
      <h1 class="hero__title">
        <span class="line"><span class="split">一个人，</span></span>
        <span class="line"><span class="split">就是一支</span></span>
        <span class="line"><span class="split acid">研发团队<em>.</em></span></span>
      </h1>
      <div class="hero__bottom">
        <p class="hero__sub reveal-up">
          7 年央企级平台 &amp; 工业 3D 科研系统实战。企业系统、品牌官网、小程序、AI Agent、3D 可视化——
          <b>ChatGPT · Codex · Gemini · Claude</b> 全线驱动，把复杂想法<b>直接交付成能赚钱的产品</b>。
        </p>
        <div class="hero__cta reveal-up">
          <a href="#contact" class="btn btn--acid btn--lg magnetic" data-cursor="开聊"><span>立即咨询项目</span>${bs}</a>
          <a href="#chatgpt" class="btn btn--ghost btn--lg magnetic" data-cursor="代充"><i class="dot dot--live"></i><span>ChatGPT 低价代充</span></a>
        </div>
      </div>
    </div>
    <div class="hero__stats container">
      ${oe.metrics.map(t=>`<div class="hero__stat reveal-up"><b>${S(t.value)}<small>${S(t.unit)}</small></b><span>${S(t.label)}</span></div>`).join("")}
    </div>
    <div class="hero__scroll mono"><span>SCROLL</span><i></i></div>
  </section>
  <section class="orbit" aria-label="能做什么">
    <canvas class="orbit__gl" aria-hidden="true"></canvas>
    <div class="orbit__head">
      <p class="mono">( 能做什么 )</p>
      <h2>六条产品线，<br />围着一个核心转</h2>
      <small>一个人，从需求做到上线</small>
    </div>
    <ul class="orbit__list">
      ${sr.map((t,e)=>`
      <li class="orb${t.isSpecial?" orb--hot":""}" style="--k:${e}">
        <a href="${t.id==="chatgpt-topup"?"#chatgpt":"#services"}" data-cursor="${t.isSpecial?"代充":"了解"}">
          <span class="orb__no mono">${jt(e+1)}</span>
          <span class="orb__body">
            <b class="orb__title" data-scramble>${S(fi[t.id]||t.title)}</b>
            <span class="orb__sub">${S(t.subtitle)}</span>
          </span>
        </a>
      </li>`).join("")}
    </ul>
  </section>`}const gi=[{no:"01",tag:"工业科研 · 三维地质",title:["把地下的地层与断层，","搬进浏览器。"],sub:"地震数据、层位、断层、井轨迹在网页里实时三维联动——几何算法全部自研。",project:"seisweb-3d-platform"},{no:"02",tag:"独立开发 · AI Agent",title:["一张户型图进去，","几版方案出来。"],sub:"户型图与 CAD 自动解析，AI 出多版平面改造方案，汇报 PPT 一并生成。",project:"home-design-ai-agent"},{no:"03",tag:"独立开发 · 游戏",title:["白天经营魔王城，","夜晚率队出击。"],sub:"像素风模拟经营 RPG：引擎、玩法、AI 美术管线到微信小游戏，一人做完。",project:"demon-castle-game"},{no:"04",tag:"下一个项目",title:["下一个形状，","由你的需求决定。"],sub:"三维、AI、系统、游戏——你说想法，我交付能用的产品。",contact:!0}];function mi(){return`
  <section class="theater" id="showreel" aria-label="代表作">
    ${gi.map((t,e)=>`
    <div class="act act--${e%2?"right":"left"}">
      <div class="act__box container">
        <p class="act__tag mono"><span>( ${t.no} / 04 )</span>${S(t.tag)}</p>
        <h2 class="act__title">${t.title.map(a=>`<span>${S(a)}</span>`).join("")}</h2>
        <p class="act__sub">${S(t.sub)}</p>
        ${t.contact?`<a href="#contact" class="btn btn--acid magnetic" data-cursor="开聊"><span>聊聊你的项目</span>${bs}</a>`:`<button class="btn btn--ghost magnetic" data-project="${t.project}" data-cursor="查看"><span>看这个项目</span>${bs}</button>`}
      </div>
    </div>`).join("")}
  </section>`}function vi(){return`
  <section class="manifesto" id="about">
    <div class="container">
      <p class="label mono"><span>( 01 )</span> 关于工作室 — ABOUT</p>
      <p class="manifesto__text" data-scrub-words>
        我不做模板，也不做“差不多”。7 年航天、中核级央企平台与能源地球物理 3D 软件的硬仗，
        如今全部压进一个 <span class="hl">AI-Native 一人工作室</span>：需求拆解、UI 设计、前后端、部署上线，
        一个人一条龙——<span class="hl">外包团队 3 个月的活，我 2–4 周交付</span>。
      </p>
      <div class="manifesto__grid">
        <div class="mcard reveal-up">
          <span class="mono">A / 企业级底子</span>
          <h4>央企平台 4 年稳定迭代</h4>
          <p>中国航天科技集团电子采购平台移动端从 0 到 1，中核集团商城中台组件库沉淀。</p>
        </div>
        <div class="mcard reveal-up">
          <span class="mono">B / 硬核图形学</span>
          <h4>浏览器里跑重型 3D 科研软件</h4>
          <p>Three.js 三维地震解释平台，独立攻克层位断层闭合几何算法，8 路并发加载。</p>
        </div>
        <div class="mcard reveal-up">
          <span class="mono">C / AI 原生交付</span>
          <h4>1 人 = 1 支研发团队</h4>
          <p>ChatGPT、Codex、Gemini、Claude 多模型 Agent 工程流，速度 10x，品质不打折。</p>
        </div>
      </div>
    </div>
  </section>`}function _i(){return`
  <section class="services" id="services">
    <div class="container">
      <div class="sec-head">
        <p class="label mono"><span>( 02 )</span> 服务范围 — CAPABILITIES</p>
        <h2 class="sec-title"><span class="line"><span class="split">你能想到的，</span></span><span class="line"><span class="split outline">我都能做。</span></span></h2>
      </div>
      <div class="svc-list">
        ${sr.map((t,e)=>`
          <a href="#contact" class="svc ${t.isSpecial?"svc--hot":""}" data-preset="${ci[t.id]}" data-cursor="${t.isSpecial?"马上办":"估价"}">
            <span class="svc__fill"></span>
            <span class="svc__no mono">${jt(e+1)}</span>
            <span class="svc__main">
              <span class="svc__title">${S(t.title)}${t.isSpecial?'<em class="tag-hot">HOT</em>':""}</span>
              <span class="svc__sub">${S(t.subtitle)}</span>
            </span>
            <span class="svc__desc">${S(t.desc)}</span>
            <span class="svc__tags">${t.tags.map(a=>`<i>${S(a)}</i>`).join("")}</span>
            <span class="svc__arrow">${bs}</span>
          </a>`).join("")}
      </div>
    </div>
  </section>`}function bi(){const t=ui.map(e=>aa.find(a=>a.id===e)).filter(Boolean);return`
  <section class="work" id="work">
    <div class="work__pin">
      <div class="work__head container">
        <div>
          <p class="label mono"><span>( 03 )</span> 精选案例 — SELECTED WORK</p>
          <h2 class="sec-title sec-title--sm"><span class="line"><span class="split">真实项目，</span></span><span class="line"><span class="split acid">真实交付。</span></span></h2>
        </div>
        <div class="work__progress mono"><span class="work__count">01</span> / ${jt(t.length)}<i><b></b></i></div>
      </div>
      <div class="work__track">
        ${t.map((e,a)=>`
          <article class="wcard" data-project="${e.id}" data-cursor="查看详情">
            <div class="wcard__media">${ar(e)}
              <span class="wcard__idx mono">${jt(a+1)}</span>
              <span class="wcard__year mono">${S(e.year)}</span>
            </div>
            <div class="wcard__body">
              <span class="wcard__cat mono">${S(e.categoryLabel)}</span>
              <h3 class="wcard__title">${S(e.title)}</h3>
              <p class="wcard__sum">${S(e.summary)}</p>
              <div class="chips">${e.tech.map(s=>`<i>${S(s)}</i>`).join("")}</div>
            </div>
          </article>`).join("")}
        <a href="#index" class="wcard wcard--end" data-cursor="全部">
          <span class="mono">+ ${aa.length-t.length} MORE</span>
          <b>查看全部<br/>${aa.length} 个项目</b>
          ${bs}
        </a>
      </div>
    </div>
  </section>`}function yi(){return`
  <section class="pindex" id="index">
    <div class="container">
      <div class="sec-head sec-head--row">
        <div>
          <p class="label mono"><span>( 04 )</span> 项目索引 — INDEX</p>
          <h2 class="sec-title sec-title--sm"><span class="line"><span class="split">全部项目</span></span></h2>
        </div>
        <div class="filters">
          ${ni.map((t,e)=>`<button class="filter ${e===0?"is-active":""}" data-filter="${t.id}">${S(t.label)}<sup>${t.count}</sup></button>`).join("")}
        </div>
      </div>
      <div class="plist">
        <div class="plist__row plist__row--head mono"><span>NO.</span><span>项目</span><span class="hide-sm">类别</span><span class="hide-sm">角色</span><span>年份</span></div>
        ${aa.map((t,e)=>`
          <button class="plist__row" data-project="${t.id}" data-cat="${t.category}" data-visual="${t.visualKey}" data-cursor="查看">
            <span class="mono">${jt(e+1)}</span>
            <span class="plist__title">${S(t.title)}<small>${S(t.subtitle)}</small></span>
            <span class="hide-sm">${S(t.categoryLabel)}</span>
            <span class="hide-sm">${S(t.role)}</span>
            <span class="mono">${S(t.year)}</span>
          </button>`).join("")}
      </div>
    </div>
    <div class="ppreview" id="ppreview"><canvas></canvas><img alt="" /></div>
  </section>`}function wi(){return`
  <section class="gpt" id="chatgpt">
    ${di(["CHATGPT PLUS","PRO","TEAM","CODEX","低价代充","极速到账"],"marquee--gpt")}
    <div class="container gpt__inner">
      <div class="gpt__head">
        <p class="label mono label--dark"><span>( 05 )</span> 爆款福利 — CHATGPT TOP-UP</p>
        <h2 class="gpt__title"><span class="line"><span class="split">满血 GPT，</span></span><span class="line"><span class="split">低价拿下。</span></span></h2>
        <div class="gpt__pts">
          <div><b>5–10<small>min</small></b><span>下单极速到账</span></div>
          <div><b>正规</b><span>稳定渠道 · 拒绝黑卡</span></div>
          <div><b>低于</b><span>官方直充价格</span></div>
          <div><b>售后</b><span>真实开发者全程保障</span></div>
        </div>
      </div>
      <div class="plans">
        ${ri.map((t,e)=>`
          <div class="plan ${e===0?"plan--main":""} tilt">
            <div class="plan__top"><span class="plan__badge">${S(t.badge)}</span><span class="mono">${jt(e+1)}</span></div>
            <h3>${S(t.name)}</h3>
            <p class="plan__tag mono">${S(t.tag)} · ${S(t.highlight)}</p>
            <p class="plan__desc">${S(t.desc)}</p>
            <ul>${t.features.map(a=>`<li>${S(a)}</li>`).join("")}</ul>
            <button class="btn ${e===0?"btn--acid":"btn--line"} btn--block" data-copy="${oe.wechat}" data-cursor="复制">
              <span>微信询价 · 立即办理</span>${la}
            </button>
          </div>`).join("")}
      </div>
      <button class="gpt__cta magnetic" data-copy="${oe.wechat}" data-cursor="复制微信">
        <span class="mono">WECHAT / 微信同号 — 点击复制</span>
        <b>${oe.wechat}</b>
        ${la}
      </button>
    </div>
  </section>`}function xi(){return`
  <section class="arsenal" id="arsenal">
    <div class="container">
      <div class="sec-head">
        <p class="label mono"><span>( 06 )</span> AI 武器库 — ARSENAL</p>
        <h2 class="sec-title"><span class="line"><span class="split">顶级 AI 引擎，</span></span><span class="line"><span class="split outline">全部为你所用。</span></span></h2>
      </div>
      <div class="arsenal__grid">
        <div class="term reveal-up">
          <div class="term__bar">
            <span class="term__dots"><i></i><i></i><i></i></span>
            <div class="term__tabs">
              ${Object.entries(Do).map(([e,a],s)=>`<button class="term__tab ${s===0?"is-active":""}" data-scenario="${e}">${S(a.label)}</button>`).join("")}
            </div>
          </div>
          <div class="term__body mono" id="termBody"></div>
        </div>
        <ul class="tools">
          ${oi.map((e,a)=>`
            <li class="tool reveal-up">
              <span class="tool__no mono">${jt(a+1)}</span>
              <div class="tool__main">
                <div class="tool__row"><b>${S(e.name)}</b><span class="mono">${S(e.tag)}</span></div>
                <p>${S(e.role)}</p>
                <div class="tool__bar"><i data-level="${e.level}"></i></div>
              </div>
              <span class="tool__lv mono" data-count="${e.level}">0</span>
            </li>`).join("")}
        </ul>
      </div>
    </div>
  </section>`}function Mi(){return`
  <section class="journey" id="journey">
    <div class="container">
      <div class="sec-head">
        <p class="label mono"><span>( 07 )</span> 履历 — JOURNEY</p>
        <h2 class="sec-title"><span class="line"><span class="split">7 年，</span></span><span class="line"><span class="split acid">每一步都是硬仗。</span></span></h2>
      </div>
      <div class="tl">
        <div class="tl__line"><i></i></div>
        ${ii.map(t=>`
          <div class="tl__item">
            <div class="tl__period"><span class="mono">${S(t.tag)}</span><b>${S(t.period)}</b></div>
            <div class="tl__body reveal-up">
              <h3>${S(t.title)}</h3>
              <p class="tl__org mono">${S(t.org)}</p>
              <p>${S(t.desc)}</p>
              <div class="chips">${t.highlights.map(e=>`<i>${S(e)}</i>`).join("")}</div>
            </div>
          </div>`).join("")}
      </div>
    </div>
  </section>`}function Ti(){return`
  <section class="contact" id="contact">
    <div class="container">
      <div class="sec-head">
        <p class="label mono"><span>( 08 )</span> 开始合作 — START A PROJECT</p>
        <h2 class="sec-title"><span class="line"><span class="split">30 秒，</span></span><span class="line"><span class="split outline">说说你的想法。</span></span></h2>
      </div>
      <div class="est">
        <div class="est__form">
          <p class="est__step mono">01 — 你想做什么？</p>
          <div class="opts" id="estTypes">
            ${as.types.map((t,e)=>`<button class="opt ${e===0?"is-active":""}" data-type="${t.id}">${S(t.label)}</button>`).join("")}
          </div>
          <p class="est__step mono">02 — 需要哪些加项？（可多选）</p>
          <div class="opts" id="estAddons">
            ${as.addons.map(t=>`<button class="opt opt--check" data-addon="${t.id}">${S(t.label)}</button>`).join("")}
          </div>
          <p class="est__step mono">03 — 一句话描述（选填）</p>
          <textarea id="estNote" rows="3" placeholder="例如：想做一个带 3D 效果的公司官网，下个月上线……"></textarea>
        </div>
        <div class="est__result">
          <span class="mono">ESTIMATE / 初步评估</span>
          <div class="est__kv"><span>项目类型</span><b id="estBase">—</b></div>
          <div class="est__kv"><span>参考周期</span><b id="estDays" class="acid">—</b></div>
          <div class="est__kv"><span>技术范围</span><b id="estCx">—</b></div>
          <div class="est__kv"><span>已选加项</span><b id="estAdd">无</b></div>
          <button class="btn btn--acid btn--block btn--lg magnetic" id="estSend" data-cursor="复制">
            <span>复制需求 · 加微信发我</span>${la}
          </button>
          <p class="est__hint">点击后自动复制需求摘要和微信号，打开微信粘贴即可，通常 10 分钟内回复。</p>
        </div>
      </div>
    </div>
  </section>`}function Ci(){return`
  <footer class="footer">
    <div class="container">
      <p class="label mono"><span>( 09 )</span> 联系 — CONTACT</p>
      <a href="#contact" class="footer__big" data-cursor="开聊">
        <span class="line"><span class="split">LET'S</span></span>
        <span class="line"><span class="split acid">BUILD<em>.</em></span></span>
      </a>
      <div class="footer__grid">
        <button class="fcell" data-copy="${oe.wechat}" data-cursor="复制"><span class="mono">微信 / WECHAT</span><b>${oe.wechat}</b>${la}</button>
        <a class="fcell" href="tel:${oe.phone}" data-cursor="拨打"><span class="mono">电话 / PHONE</span><b>${oe.phone}</b>${bs}</a>
        <a class="fcell" href="mailto:${oe.email}" data-cursor="写信"><span class="mono">邮箱 / EMAIL</span><b>${oe.email}</b>${bs}</a>
      </div>
      <div class="footer__bar mono">
        <span>© ${new Date().getFullYear()} ${oe.brand} · ${oe.brandEn}</span>
        <span>${S(oe.location)}</span>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </div>
  </footer>`}function Si(){return`
  <div class="modal" id="modal" aria-hidden="true">
    <div class="modal__backdrop" data-close></div>
    <aside class="modal__panel" data-lenis-prevent>
      <button class="modal__close" data-close data-cursor="关闭">✕</button>
      <div class="modal__content" id="modalContent"></div>
    </aside>
  </div>`}function Pi(t){return`
    <div class="md__media">${ar(t,"media--modal")}</div>
    <div class="md__body">
      <span class="mono acid">${S(t.categoryLabel)} · ${S(t.year)}</span>
      <h3>${S(t.title)}</h3>
      <p class="md__sub">${S(t.subtitle)}</p>
      <p class="md__sum">${S(t.summary)}</p>
      <div class="md__kv">
        <div><span class="mono">ROLE / 角色</span><b>${S(t.role)}</b></div>
        <div><span class="mono">IMPACT / 成果</span><b>${S(t.impact)}</b></div>
      </div>
      <p class="mono md__h">KEY HIGHLIGHTS / 技术亮点</p>
      <ol class="md__list">${t.highlights.map(e=>`<li>${S(e)}</li>`).join("")}</ol>
      <div class="chips">${t.tech.map(e=>`<i>${S(e)}</i>`).join("")}</div>
      <button class="btn btn--acid btn--lg btn--block" data-copy="${oe.wechat}"><span>想做类似项目？复制微信详聊</span>${la}</button>
    </div>`}function Ai(){return`
  <canvas class="webgl" id="webgl"></canvas>
  <div class="grain"></div>
  <div class="cursor" id="cursor"><span class="cursor__label"></span></div>
  ${pi()}
  <main id="main">
    ${hi()}
    ${mi()}
    ${vi()}
    ${_i()}
    ${bi()}
    ${yi()}
    ${wi()}
    ${xi()}
    ${Mi()}
    ${Ti()}
  </main>
  ${Ci()}
  ${Si()}
  <div class="mbar">
    <button data-copy="${oe.wechat}">复制微信</button>
    <a href="tel:${oe.phone}">一键拨号</a>
    <a href="#chatgpt" class="mbar__hot">GPT 代充</a>
  </div>
  <div class="toast" id="toast"></div>`}typeof CanvasRenderingContext2D<"u"&&!CanvasRenderingContext2D.prototype.roundRect&&(CanvasRenderingContext2D.prototype.roundRect=function(t,e,a,s,o){o=Math.min(o,a/2,s/2),this.moveTo(t+o,e),this.arcTo(t+a,e,t+a,e+s,o),this.arcTo(t+a,e+s,t,e+s,o),this.arcTo(t,e+s,t,e,o),this.arcTo(t,e,t+a,e,o),this.closePath()});const Ge="#c6ff3a",or="#7c5cff",Ei="rgba(255,255,255,0.12)",Io="rgba(255,255,255,0.28)";function ca(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function ua(t,e,a,s=32){t.strokeStyle="rgba(255,255,255,0.045)",t.lineWidth=1,t.beginPath();for(let o=0;o<e;o+=s)t.moveTo(o+.5,0),t.lineTo(o+.5,a);for(let o=0;o<a;o+=s)t.moveTo(0,o+.5),t.lineTo(e,o+.5);t.stroke()}function ki(t,e,a,s){ua(t,e,a,40);const o=26;for(let i=0;i<o;i++){const l=a/(o+1)*(i+1),g=i===9||i===17;t.strokeStyle=g?Ge:i%4===0?"rgba(124,92,255,0.7)":Io,t.lineWidth=g?2:1,t.beginPath();for(let p=0;p<=e;p+=4){const h=p>e*.56?18+Math.sin(i)*4:0,d=l+h+Math.sin(p*.012+i*.6+s*.6)*(8+i*.4)+Math.sin(p*.045+i+s*1.4)*2.5+Math.sin(p*.004+s*.2)*22;p===0?t.moveTo(p,d):t.lineTo(p,d)}t.stroke()}t.strokeStyle="rgba(255,255,255,0.8)",t.setLineDash([6,6]),t.lineDashOffset=-s*20,t.beginPath(),t.moveTo(e*.53,0),t.lineTo(e*.6,a),t.stroke(),t.setLineDash([]);const n=s*.12%1*e,r=t.createLinearGradient(n-80,0,n,0);r.addColorStop(0,"rgba(198,255,58,0)"),r.addColorStop(1,"rgba(198,255,58,0.22)"),t.fillStyle=r,t.fillRect(n-80,0,80,a)}function Ri(t,e,a,s){ua(t,e,a,24);const o=Math.min(e,a)*.12,n=e-o*2,r=a-o*2,i=[[0,0,.42,.55,"客厅"],[.42,0,.3,.38,"主卧"],[.72,0,.28,.38,"次卧"],[.42,.38,.22,.27,"卫"],[.64,.38,.36,.27,"书房"],[0,.55,.3,.45,"厨房"],[.3,.55,.7,.45,"餐厅 · 收纳"]],l=s*.22%1.4;i.forEach((d,c)=>{const m=Math.max(0,Math.min(1,l*i.length*.9-c)),y=o+d[0]*n,x=o+d[1]*r,E=d[2]*n,A=d[3]*r,K=2*(E+A);t.strokeStyle=c===Math.floor(l*i.length*.9)%i.length?Ge:"rgba(255,255,255,0.75)",t.lineWidth=2,t.setLineDash([K*m,K]),t.strokeRect(y,x,E,A),t.setLineDash([]),m>.95&&(t.fillStyle="rgba(198,255,58,0.06)",t.fillRect(y,x,E,A),t.fillStyle="rgba(255,255,255,0.55)",t.font=`${Math.max(10,Math.min(e,a)*.035)}px ui-monospace, Menlo, monospace`,t.fillText(d[4],y+8,x+18))});const g=s*.9,p=o+n*(.5+Math.cos(g)*.32),h=o+r*(.5+Math.sin(g*1.3)*.3);t.strokeStyle=Ge,t.lineWidth=1,t.beginPath(),t.arc(p,h,10+Math.sin(s*4)*2,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(p-18,h),t.lineTo(p+18,h),t.moveTo(p,h-18),t.lineTo(p,h+18),t.stroke(),t.fillStyle=Ge,t.font="11px ui-monospace, Menlo, monospace",t.fillText("AI · 方案 v"+(1+Math.floor(s*.22)%4),p+14,h-14)}function Li(t,e,a,s,o=7){ua(t,e,a,32);const r=["客户采集","销售提交","总监审核","设计项目池","指派设计师","方案交付"].map((p,h)=>{const d=h%3,c=Math.floor(h/3);return{x:e*(.18+d*.32),y:a*(.32+c*.38)+(d===1?(c?-1:1)*a*.06:0),l:p}}),i=[r[0],r[1],r[2],r[5],r[4],r[3]];t.strokeStyle=Io,t.lineWidth=1,t.beginPath(),i.forEach((p,h)=>h?t.lineTo(p.x,p.y):t.moveTo(p.x,p.y)),t.stroke();for(let p=0;p<3;p++){const h=(s*.18+p/3)%1*(i.length-1),d=Math.floor(h),c=h-d,m=i[d],y=i[d+1],x=m.x+(y.x-m.x)*c,E=m.y+(y.y-m.y)*c;t.fillStyle=Ge,t.shadowColor=Ge,t.shadowBlur=14,t.beginPath(),t.arc(x,E,4,0,Math.PI*2),t.fill(),t.shadowBlur=0}const l=Math.floor(s*.18*(i.length-1)%(i.length-1)),g=Math.max(10,Math.min(e,a)*.034);i.forEach((p,h)=>{const d=h===l||h===l+1,c=g*6.4,m=g*2.4;t.fillStyle=d?"rgba(198,255,58,0.12)":"rgba(255,255,255,0.03)",t.strokeStyle=d?Ge:"rgba(255,255,255,0.3)",t.lineWidth=1,t.beginPath(),t.roundRect(p.x-c/2,p.y-m/2,c,m,6),t.fill(),t.stroke(),t.fillStyle=d?Ge:"rgba(255,255,255,0.75)",t.font=`${g}px -apple-system, "PingFang SC", sans-serif`,t.textAlign="center",t.fillText(p.l,p.x,p.y+g*.35),t.textAlign="left"})}function Va(t,e,a,s,o=3){ua(t,e,a,28);const n=ca(o),r=e*.08,i=18,l=(e-r*2)/i,g=a*.86;for(let m=0;m<i;m++){const x=(.25+n()*.5+Math.sin(s*1.2+m*.5)*.08)*a*.5;t.fillStyle=m===i-4?Ge:"rgba(255,255,255,0.12)",t.fillRect(r+m*l+3,g-x,l-6,x)}t.strokeStyle=or,t.lineWidth=2,t.beginPath();for(let m=0;m<=60;m++){const y=r+(e-r*2)/60*m,x=a*.34+Math.sin(m*.25+s)*a*.06+Math.sin(m*.07+o)*a*.08;m?t.lineTo(y,x):t.moveTo(y,x)}t.stroke();const p=Math.max(10,a*.05);t.font=`600 ${p*1.6}px ui-monospace, Menlo, monospace`,t.fillStyle="#fff",t.fillText((1280+Math.floor(Math.sin(s)*40)).toLocaleString(),r,a*.16),t.font=`${p*.7}px ui-monospace, Menlo, monospace`,t.fillStyle=Ge,t.fillText("▲ LIVE  "+(12.4+Math.sin(s*.7)*.6).toFixed(1)+"%",r,a*.16+p);const h=e-r-a*.12,d=a*.17,c=a*.09;t.lineWidth=6,t.strokeStyle="rgba(255,255,255,0.12)",t.beginPath(),t.arc(h,d,c,0,Math.PI*2),t.stroke(),t.strokeStyle=Ge,t.beginPath(),t.arc(h,d,c,-Math.PI/2,-Math.PI/2+Math.PI*2*(.62+Math.sin(s*.8)*.08)),t.stroke()}function $i(t,e,a,s,o=11){ua(t,e,a,28);const n=ca(o),r=Math.min(e,a)*.7,i=e/2,l=a/2+r*.08,g=[i,l-r*.5],p=[i-r*.58,l+r*.5],h=[i+r*.58,l+r*.5];t.strokeStyle="rgba(255,255,255,0.6)",t.lineWidth=1.5,t.beginPath(),t.moveTo(...g),t.lineTo(...p),t.lineTo(...h),t.closePath(),t.stroke(),t.strokeStyle=Ei;for(let d=1;d<5;d++){const c=d/5;t.beginPath(),t.moveTo(g[0]+(p[0]-g[0])*c,g[1]+(p[1]-g[1])*c),t.lineTo(g[0]+(h[0]-g[0])*c,g[1]+(h[1]-g[1])*c),t.stroke()}for(let d=0;d<80;d++){let c=n(),m=n()*(1-c);const y=1-c-m,x=g[0]*c+p[0]*m+h[0]*y,E=g[1]*c+p[1]*m+h[1]*y,A=.5+.5*Math.sin(s*2+d);t.fillStyle=d%7===0?Ge:d%3===0?or:"rgba(255,255,255,0.7)",t.globalAlpha=.4+A*.6,t.beginPath(),t.arc(x,E,d%7===0?3.5:2,0,Math.PI*2),t.fill()}t.globalAlpha=1}function Di(t,e,a,s,o=5){const n=ca(o),r=[];for(let l=0;l<46;l++)r.push([n()*e,n()*a,14+n()*Math.min(e,a)*.09,n()]);r.forEach(([l,g,p,h],d)=>{t.beginPath();const c=6+Math.floor(h*4);for(let y=0;y<=c;y++){const x=y/c*Math.PI*2,E=p*(.75+.25*Math.sin(x*3+h*10)),A=l+Math.cos(x)*E,K=g+Math.sin(x)*E;y?t.lineTo(A,K):t.moveTo(A,K)}t.closePath();const m=Math.floor(s*.8)%46===d||d*7%46===Math.floor(s*.8)%46;t.fillStyle=h>.7?"rgba(124,92,255,0.22)":h>.4?"rgba(255,255,255,0.06)":"rgba(198,255,58,0.08)",t.fill(),t.strokeStyle=m?Ge:"rgba(255,255,255,0.25)",t.lineWidth=m?2:1,t.stroke(),m&&(t.fillStyle=Ge,t.font="11px ui-monospace, Menlo, monospace",t.fillText(["石英 Qz","长石 Fs","岩屑 Rf"][d%3]+" "+(h*40+10).toFixed(1)+"%",l+p,g-p*.6))});const i=s*.15%1*a;t.fillStyle="rgba(198,255,58,0.5)",t.fillRect(0,i,e,1)}function ln(t,e,a,s,o=2){const n=e*.5,r=a*.55,i=Math.min(e,a)*.26,l=ca(o);for(let g=0;g<420;g++){const p=Math.acos(2*l()-1)-Math.PI/2,h=l()*Math.PI*2+s*.2,d=Math.cos(p)*Math.sin(h),c=Math.cos(p)*Math.cos(h),m=Math.sin(p);c<0||(t.fillStyle=`rgba(255,255,255,${.15+c*.6})`,t.fillRect(n+d*i,r+m*i,1.6,1.6))}for(let g=0;g<3;g++){const p=i*(1.5+g*.38),h=i*(.42+g*.1),d=-.35+g*.32;t.save(),t.translate(n,r),t.rotate(d),t.strokeStyle=g===1?"rgba(198,255,58,0.6)":Io,t.lineWidth=1,t.beginPath(),t.ellipse(0,0,p,h,0,0,Math.PI*2),t.stroke();const c=s*(.5-g*.12)+g*2,m=Math.cos(c)*p,y=Math.sin(c)*h;t.fillStyle=g===1?Ge:"#fff",t.shadowColor=Ge,t.shadowBlur=g===1?16:0,t.fillRect(m-4,y-4,8,8),t.shadowBlur=0,g===1&&(t.strokeStyle="rgba(198,255,58,0.35)",t.setLineDash([3,5]),t.beginPath(),t.moveTo(m,y),t.lineTo(0,0),t.stroke(),t.setLineDash([])),t.restore()}}function Ii(t,e,a,s,o=9){const n=ca(o),r=8,i=5,l=8,g=(e-l*(r+1))/r,p=(a-l*(i+1))/i,h=Math.floor(s*3);for(let d=0;d<i;d++)for(let c=0;c<r;c++){const m=d*r+c,y=n()>.82?2:1;if(c+y>r)continue;const x=(m*13+h)%17===0;t.fillStyle=x?"rgba(198,255,58,0.18)":"rgba(255,255,255,0.035)",t.strokeStyle=x?Ge:"rgba(255,255,255,0.12)",t.beginPath(),t.roundRect(l+c*(g+l),l+d*(p+l),g*y+l*(y-1),p,6),t.fill(),t.stroke(),t.fillStyle=x?Ge:"rgba(255,255,255,0.2)",t.fillRect(l+c*(g+l)+10,l+d*(p+l)+12,g*.4,3),t.fillRect(l+c*(g+l)+10,l+d*(p+l)+20,g*.25,3),y===2&&c++}}const cn={erp:Li,"ai-floorplan":Ri,"agri-data":(t,e,a,s)=>Va(t,e,a,s,4),"seismic-3d":ki,"ccus-dashboard":(t,e,a,s)=>Va(t,e,a,s,21),"mineral-ai":Di,"geo-charts":$i,aerospace:(t,e,a,s)=>ln(t,e,a,s,3),"middle-platform":Ii,satellite:(t,e,a,s)=>ln(t,e,a,s,8)},Oo=new Set;let xo=0;const ao=typeof IntersectionObserver<"u"?new IntersectionObserver(t=>{t.forEach(e=>{const a=e.target.__art;a&&(a.visible=e.isIntersecting)})},{rootMargin:"100px"}):null;function nr(t){xo=requestAnimationFrame(nr);const e=t/1e3;Oo.forEach(a=>{!a.visible||document.hidden||a.draw(e)})}function zo(t,e){const a=cn[e]||Va,s=t.getContext("2d"),o={key:e,visible:!ao,w:0,h:0,fn:a,resize(){const n=t.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,2);o.w=Math.max(1,n.width),o.h=Math.max(1,n.height),t.width=o.w*r,t.height=o.h*r,s.setTransform(r,0,0,r,0,0)},draw(n){o.w||o.resize(),s.clearRect(0,0,o.w,o.h),o.fn(s,o.w,o.h,n)},setKey(n){o.fn=cn[n]||Va}};return t.__art=o,Oo.add(o),ao&&ao.observe(t),xo||(xo=requestAnimationFrame(nr)),o}function Oi(){Oo.forEach(t=>t.resize())}const za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zi=new vr(-1,1,1,-1,0,1);class Fi extends Ba{constructor(){super(),this.setAttribute("position",new Wo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wo([0,2,0,0,2,0],2))}}const Ni=new Fi;class Fo{constructor(e){this._mesh=new cs(Ni,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zi)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bi extends Is{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ga.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fo(this.material)}render(e,a,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class un extends Is{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,s){const o=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,i;this.inverse?(r=0,i=1):(r=1,i=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),n.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),n.buffers.stencil.setClear(i),n.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(o.EQUAL,1,4294967295),n.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),n.buffers.stencil.setLocked(!0)}}class Gi extends Is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Wi{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const s=e.getSize(new ct);this._width=s.width,this._height=s.height,a=new Ea(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ka}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bi(za),this.copyPass.material.blending=_r,this.clock=new Mn}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let s=!1;for(let o=0,n=this.passes.length;o<n;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),r.needsSwap){if(s){const i=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}un!==void 0&&(r instanceof un?s=!0:r instanceof Gi&&(s=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ui extends Is{constructor(e,a,s=null,o=null,n=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(e,a,s){const o=e.autoClear;e.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Hi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ds extends Is{constructor(e,a=1,s,o){super(),this.strength=a,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new ct(e.x,e.y):new ct(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ea(n,r,{type:ka}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const h=new Ea(n,r,{type:ka});h.texture.name="UnrealBloomPass.h"+p,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ea(n,r,{type:ka});d.texture.name="UnrealBloomPass.v"+p,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),n=Math.round(n/2),r=Math.round(r/2)}const i=Hi;this.highPassUniforms=Ga.clone(i.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new ct(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new nt(1,1,1),new nt(1,1,1),new nt(1,1,1),new nt(1,1,1),new nt(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(za.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:Ya,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new br,this._fsQuad=new Fo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let s=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(s,o);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(s,o),this.renderTargetsVertical[n].setSize(s,o),this.separableBlurMaterials[n].uniforms.invSize.value=new ct(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,a,s,o,n){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let i=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=i.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ds.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ds.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),i=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const a=[];for(let s=0;s<e;s++)a.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ds.BlurDirectionX=new ct(1,0);Ds.BlurDirectionY=new ct(0,1);const Pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ji extends Is{constructor(){super(),this.uniforms=Ga.clone(Pa.uniforms),this.material=new yr({name:Pa.name,uniforms:this.uniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new Fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wr.getTransfer(this._outputColorSpace)===xr&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ar&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Vi=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,Yi=`
uniform float uTime;
uniform float uStage;
uniform float uSize;
uniform float uPixelRatio;
uniform vec3 uMouse;
uniform float uMouseStrength;
uniform float uIntro;
uniform float uCollapse;
uniform float uCollapseK;
attribute vec3 aS1;
attribute vec3 aS2;
attribute vec3 aS3;
attribute vec3 aS4;
attribute float aRand;
varying float vNoise;
varying float vRand;
varying float vDepth;
varying vec3 vTint;
varying float vFade;
varying float vTintW;
${Vi}
vec3 shapeAt(float k){ return k < 0.5 ? position : k < 1.5 ? aS1 : k < 2.5 ? aS2 : k < 3.5 ? aS3 : aS4; }
void main(){
  float st = floor(min(uStage, 3.999));
  float f = clamp(uStage - st, 0.0, 1.0);
  // 每个点错开出发，像一股流从一个形状流向下一个
  float e = smoothstep(aRand * 0.45, aRand * 0.45 + 0.55, f);
  vec3 a = shapeAt(st);
  vec3 b = shapeAt(min(st + 1.0, 4.0));
  vec3 swirl = vec3(sin(aRand * 40.0), cos(aRand * 31.0), sin(aRand * 17.0)) * 1.1 * sin(e * 3.1416);
  vec3 p = mix(a, b, e) + swirl;
  p *= mix(3.2 + aRand * 4.0, 1.0, uIntro);
  float t = uTime * 0.12;
  float n1 = snoise(p * 0.55 + vec3(t, t * 0.6, 0.0));
  float n2 = snoise(p * 0.55 + vec3(17.1, t, 4.2));
  float n3 = snoise(p * 0.55 + vec3(3.3, 9.1, t));
  float shaped = clamp(uStage, 0.0, 1.0);
  p += vec3(n1, n2, n3) * mix(0.3, 0.025, shaped);
  p *= 1.0 + 0.035 * (1.0 - shaped) * sin(uTime * 0.9 + length(p) * 2.2);
  // 往下滑：粒子太阳向内收拢，正好落在下一屏写实太阳的位置和大小
  p *= mix(1.0, uCollapseK * (0.92 + aRand * 0.16), smoothstep(aRand * 0.3, aRand * 0.3 + 0.7, uCollapse));
  vec4 world = modelMatrix * vec4(p, 1.0);
  vec3 d = world.xyz - uMouse;
  float fm = smoothstep(1.6, 0.0, length(d)) * uMouseStrength;
  world.xyz += normalize(d + 0.0001) * fm * 0.9;
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * mix(1.0, 1.25, shaped) * (0.35 + aRand * aRand * 1.4) * uPixelRatio / -mv.z;
  vNoise = n1 * 0.5 + 0.5;
  vRand = aRand;
  vDepth = fm;
  // 每个形状自己的配色：地层按深浅分带，户型墙体发白，城堡由紫到绿
  // 首屏：粒子太阳，核心发白、外壳橙、外围尘埃偏红
  float w0 = clamp(1.0 - uStage, 0.0, 1.0);
  float r0 = length(position);
  vec3 sunCol = mix(vec3(1.0, 0.93, 0.72), vec3(1.0, 0.5, 0.1), smoothstep(0.4, 2.0, r0));
  sunCol = mix(sunCol, vec3(1.0, 0.72, 0.3), (n1 * 0.5 + 0.5) * 0.5);
  if (r0 > 2.5) sunCol = vec3(1.0, 0.36, 0.08);
  float w1 = clamp(1.0 - abs(uStage - 1.0), 0.0, 1.0);
  float w2 = clamp(1.0 - abs(uStage - 2.0), 0.0, 1.0);
  float w3 = clamp(1.0 - abs(uStage - 3.0), 0.0, 1.0);
  vec3 acid = vec3(0.776, 1.0, 0.227), violet = vec3(0.42, 0.30, 1.0);
  vec3 strata = mix(violet, acid, smoothstep(-1.6, 1.8, aS1.y));
  if (aRand > 0.955) strata = vec3(1.0);
  vec3 plan = aS2.y < -0.8 ? violet * 0.7 : vec3(0.95, 1.0, 0.85);
  vec3 castle = mix(violet, acid, smoothstep(-1.4, 2.4, aS3.y));
  vTint = sunCol * w0 + strata * w1 + plan * w2 + castle * w3;
  vTintW = w0 + w1 + w2 + w3;
  vFade = mix(1.0, 0.36, shaped);
}
`,Xi=`
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uOpacity;
varying float vNoise;
varying float vRand;
varying float vDepth;
varying vec3 vTint;
varying float vFade;
varying float vTintW;
void main(){
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float a = pow(smoothstep(0.5, 0.0, d), 1.6);
  vec3 col = mix(uColorB, uColorA, smoothstep(0.35, 0.8, vNoise));
  col = mix(col, uColorC, step(0.965, vRand));
  col = mix(col, vTint, clamp(vTintW, 0.0, 1.0));
  col += vDepth * 0.6;
  gl_FragColor = vec4(col, a * uOpacity * vFade * (0.45 + vRand * 0.55));
}
`,ye=Math.random,oa=(t,e)=>t+ye()*(e-t),He=.7;function dn(t){if(t%23===0){const r=[[-3,-1],[1.5,2],[3.5,-2]][t%3];return[(r[0]+(ye()-.5)*.04)*He,oa(-2.8,3.2)*He,(r[1]+(ye()-.5)*.04)*He]}const e=t%9,a=oa(-6,6),s=oa(-4,4),o=a>.8+s*.25?-.7:0,n=2.4-e*.55+.45*Math.sin(a*.6+e*.4)*Math.cos(s*.5)+o+(ye()-.5)*.03;return[a*He,n*He,s*He]}const rr=[[-5,-3.5,5,-3.5],[5,-3.5,5,3.5],[5,3.5,-5,3.5],[-5,3.5,-5,-3.5],[-1,-3.5,-1,.5],[-5,.5,1.2,.5],[2.6,.5,5,.5],[1.5,-3.5,1.5,-1.2],[1.5,-.2,1.5,.5],[-1,2,-1,3.5]],Fa=rr.map(t=>Math.hypot(t[2]-t[0],t[3]-t[1])),qi=Fa.reduce((t,e)=>t+e);function pn(t){if(t%5===0)return[oa(-5,5)*He,-1.2*He,oa(-3.5,3.5)*He];let e=ye()*qi,a=0;for(;e>Fa[a];)e-=Fa[a++];const s=rr[a],o=e/Fa[a];return[(s[0]+(s[2]-s[0])*o+(ye()-.5)*.08)*He,(-1.2+ye()*1.6)*He,(s[1]+(s[3]-s[1])*o+(ye()-.5)*.08)*He]}const Mo=[];(()=>{const t=(e,a,s)=>Mo.push([e,a,s]);for(let e=-8;e<=8;e++)for(let a=-5;a<=5;a++)for(let s=0;s<5;s++)(Math.abs(e)===8||Math.abs(a)===5)&&!(s===4&&(e+a)%2)&&t(e,s,a);for(const[e,a]of[[-8,-5],[8,-5],[-8,5],[8,5]])for(let s=0;s<9;s++)for(let o=0;o<12;o++){const n=o/12*Math.PI*2;(s<8||o%2)&&t(e+1.6*Math.cos(n),s,a+1.6*Math.sin(n))}for(let e=-3;e<=3;e++)for(let a=-2;a<=2;a++)for(let s=0;s<11;s++)(Math.abs(e)===3||Math.abs(a)===2||s===10)&&t(e,s,a);for(let e=11;e<16;e++){const a=Math.max(0,(15-e)*.6);for(let s=0;s<16;s++){const o=s/16*Math.PI*2;t(a*Math.cos(o),e,a*Math.sin(o))}}})();function fn(t){const e=Mo[t%Mo.length],a=.34*He;return[e[0]*a+(ye()-.5)*.3*a,e[1]*a-2.2*He+(ye()-.5)*.3*a,e[2]*a+(ye()-.5)*.3*a]}function hn(t){const e=ye()*Math.PI*2,a=ye()*Math.PI*2,s=.25+ye()*.9*(t%7===0?2:.3);return[(4+s*Math.cos(a))*Math.cos(e)*He,s*Math.sin(a)*He,(4+s*Math.cos(a))*Math.sin(e)*He]}function Ki(t){const e=new Float32Array(t*3),a=[dn,pn,fn,hn].map(()=>new Float32Array(t*3)),s=new Float32Array(t),o=Math.PI*(3-Math.sqrt(5));for(let r=0;r<t;r++){const i=ye();let l,g,p;if(i<.82){const h=1-r/(t-1)*2,d=Math.sqrt(1-h*h),c=o*r,m=2.1+(ye()-.5)*.35;l=Math.cos(c)*d*m,g=h*m,p=Math.sin(c)*d*m}else if(i<.92){const h=Math.pow(ye(),.6)*1.1,d=ye()*Math.PI*2,c=Math.acos(2*ye()-1);l=h*Math.sin(c)*Math.cos(d),g=h*Math.sin(c)*Math.sin(d),p=h*Math.cos(c)}else{const h=2.6+ye()*3.2,d=ye()*Math.PI*2,c=Math.acos(2*ye()-1);l=h*Math.sin(c)*Math.cos(d),g=h*Math.sin(c)*Math.sin(d)*.6,p=h*Math.cos(c)}e.set([l,g,p],r*3),[dn,pn,fn,hn].forEach((h,d)=>a[d].set(h(r),r*3)),s[r]=ye()}const n=new Ba;return n.setAttribute("position",new Xs(e,3)),a.forEach((r,i)=>n.setAttribute("aS"+(i+1),new Xs(r,3))),n.setAttribute("aRand",new Xs(s,1)),n}const gn=[[0,0,9],[5.2,4,9.6],[0,10.5,4.5],[-6,2.6,9.6],[0,3.5,10.5]],oo=[0,3.4,-3.4,3.4,-3.4];function Qi(t){const e=window.matchMedia("(max-width: 820px)").matches||/Mobi|Android/i.test(navigator.userAgent);let a;try{a=new Cn({canvas:t,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return t.style.display="none",{setProgress(){},setActive(){},setOpacity(){},setCollapse(){},intro(){},destroy(){}}}const s=Math.min(window.devicePixelRatio||1,e?1.5:1.75);a.setPixelRatio(s),a.setClearColor(0,0);const o=new Sn,n=new Pn(42,1,.1,100);n.position.set(0,0,9);const i=Ki(e?3e4:56e3),l={uTime:{value:0},uStage:{value:0},uSize:{value:e?48:58},uPixelRatio:{value:s},uMouse:{value:new nt(99,99,99)},uMouseStrength:{value:0},uIntro:{value:0},uCollapse:{value:0},uCollapseK:{value:.33},uOpacity:{value:1},uColorA:{value:new It("#c6ff3a")},uColorB:{value:new It("#6b4dff")},uColorC:{value:new It("#ffffff")}},g=new Lt({vertexShader:Yi,fragmentShader:Xi,uniforms:l,transparent:!0,depthWrite:!1,blending:Ya}),p=new An(i,g),h=new lo;h.add(p),h.rotation.z=.25,o.add(h);let d=null,c=null;e||(d=new Wi(a),d.addPass(new Ui(o,n)),c=new Ds(new ct(1,1),.42,.5,.12),d.addPass(c),d.addPass(new ji));const m=()=>{const R=t.clientWidth||window.innerWidth,U=t.clientHeight||window.innerHeight;a.setSize(R,U,!1),n.aspect=R/U,n.updateProjectionMatrix(),d&&(d.setSize(R,U),c.resolution.set(R*.5,U*.5))};m(),window.addEventListener("resize",m);const y=new ct(10,10),x=new ct(0,0),E=new Er,A=new kr(new nt(0,0,1),0),K=new nt;let M=!1;const de=R=>{const U=R.touches?R.touches[0]:R;y.x=U.clientX/window.innerWidth*2-1,y.y=-(U.clientY/window.innerHeight)*2+1,x.set(y.x,y.y),M=!0};window.addEventListener("pointermove",de,{passive:!0}),document.addEventListener("pointerleave",()=>M=!1);let Q=0,C=!0,ee=0;const we=new Mn,w=new ct,le=new nt(0,0,9);let T=0;const Ve=()=>{if(ee=requestAnimationFrame(Ve),!C||document.hidden)return;const R=Math.min(we.getDelta(),.05);l.uTime.value+=R,T+=(Q-T)*(1-Math.exp(-R*3.2)),l.uStage.value=T;const U=Math.min(Math.floor(T),3),ve=T-U,j=ve*ve*(3-2*ve),te=gn[U],_=gn[U+1],u=e||n.aspect<1?0:oo[U]+(oo[U+1]-oo[U])*j;h.rotation.y+=R*(T>3.4?.2:.06),h.rotation.z=co.lerp(.25,0,Math.min(T,1)),h.position.x+=(u-h.position.x)*.08,le.set(te[0]+(_[0]-te[0])*j,te[1]+(_[1]-te[1])*j,te[2]+(_[2]-te[2])*j),n.aspect<1&&le.multiplyScalar(1.35),w.x+=(x.x*.6-w.x)*.04,w.y+=(x.y*.4-w.y)*.04,n.position.set(le.x+w.x,le.y+w.y,le.z),n.lookAt(0,0,0),E.setFromCamera(y,n),E.ray.intersectPlane(A,K),K&&l.uMouse.value.lerp(K,.18),l.uMouseStrength.value+=((M?1:0)-l.uMouseStrength.value)*.05,d?d.render():a.render(o,n)};return Ve(),{setProgress(R){Q=Math.max(0,Math.min(4,R))},setActive(R){C=R,R&&we.getDelta()},setOpacity(R){l.uOpacity.value=R},setCollapse(R,U){l.uCollapse.value=R,U&&(l.uCollapseK.value=U)},intro(R){R.to(l.uIntro,{value:1,duration:2.8,ease:"expo.out"})},destroy(){cancelAnimationFrame(ee),window.removeEventListener("resize",m),window.removeEventListener("pointermove",de),a.dispose()}}}const Ji=(t,e,a)=>{let s=Math.imul(t,374761393)^Math.imul(e,668265263)^Math.imul(a,1274126177);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296},Na=t=>t*t*(3-2*t);function ir(t,e,a){const s=Math.floor(t),o=Math.floor(e),n=Math.floor(a),r=Na(t-s),i=Na(e-o),l=Na(a-n),g=(h,d,c)=>h+(d-h)*c,p=(h,d,c)=>Ji(s+h,o+d,n+c);return g(g(g(p(0,0,0),p(1,0,0),r),g(p(0,1,0),p(1,1,0),r),i),g(g(p(0,0,1),p(1,0,1),r),g(p(0,1,1),p(1,1,1),r),i),l)}function it(t,e,a,s=5){let o=0,n=.5,r=1,i=0;for(let l=0;l<s;l++)o+=n*ir(t*r,e*r,a*r),i+=n,n*=.5,r*=2.03;return o/i}const no=(t,e,a)=>t+(e-t)*a,tt=(t,e,a)=>[no(t[0],e[0],a),no(t[1],e[1],a),no(t[2],e[2],a)],he=t=>[t>>16&255,t>>8&255,t&255],Zi=t=>Math.min(Math.max(t,0),1),Rt=(t,e,a)=>{const s=Zi((a-t)/(e-t));return s*s*(3-2*s)};function mn(t,e,a,s=!1){const o=document.createElement("canvas");o.width=t,o.height=e;const n=o.getContext("2d"),r=n.createImageData(t,e),i=r.data;for(let g=0;g<e;g++){const p=Math.PI/2-(g+.5)/e*Math.PI,h=Math.cos(p),d=Math.sin(p);for(let c=0;c<t;c++){const m=(c+.5)/t*Math.PI*2,y=h*Math.cos(m),x=h*Math.sin(m),E=a(y,d,x,p,m),A=(g*t+c)*4;i[A]=E[0],i[A+1]=E[1],i[A+2]=E[2],i[A+3]=s?E[3]:255}}n.putImageData(r,0,0);const l=new En(o);return l.colorSpace=kn,l.anisotropy=4,l}const lr=[];let ro=!1;function el(){if(ro)return;ro=!0;const t=()=>{const e=lr.shift();if(!e)return ro=!1;e(),setTimeout(t,80)};setTimeout(t,80)}function vn(t,e,a,s,o=!1){t.map=mn(Math.max(e>>3,16),Math.max(a>>3,8),s,o),lr.push(()=>{const n=mn(e,a,s,o);t.map.dispose(),t.map=n,t.needsUpdate=!0})}const tl={rocky:(t,e,a)=>{const s=it(t*3+7,e*3,a*3),o=it(t*1.4+3,e*1.4+9,a*1.4),n=it(t*14,e*14,a*14,3);let r=tt(he(7219732),he(13793861),s);return r=tt(r,he(3873296),Rt(.5,.68,o)*.7),r=r.map(i=>i*(.82+n*.36)),tt(r,he(15854050),Rt(.86,.93,Math.abs(e)+(s-.5)*.15))},earth:(t,e,a)=>{const s=it(t*2.1+11,e*2.1,a*2.1,6),o=it(t*4+2,e*4,a*4),n=Rt(.8,.88,Math.abs(e)+(s-.5)*.3);let r;if(s>.52){const i=Rt(.52,.72,s);r=tt(he(3104042),he(8022590),i),r=tt(r,he(13150314),Rt(.55,.75,o)*(1-Math.abs(e))*.9)}else r=tt(he(400452),he(1792668),Rt(.25,.52,s));return tt(r,he(16054523),n)},jupiter:(t,e,a,s,o)=>{const n=it(t*2.2,e*9,a*2.2)-.5,r=e*9+n*2.4,i=[he(15326403),he(12157786),he(15919317),he(10116668),he(14202767)],l=(r%i.length+i.length)%i.length,g=Math.floor(l);let p=tt(i[g],i[(g+1)%i.length],Na(l-g));p=p.map(m=>m*(.9+it(t*18,e*30,a*18,3)*.2));const h=s+.38,d=Math.atan2(Math.sin(o-1.4),Math.cos(o-1.4)),c=Math.exp(-(h*h)/.006-d*d/.03);return tt(p,he(11814954),c*.85)},ice:(t,e,a)=>{const s=it(t*3+4,e*3,a*3),o=Math.abs(it(t*6,e*6+3,a*6)-.5);let n=tt(he(10471124),he(15792122),s);return tt(n,he(5931670),(1-Rt(0,.03,o))*.75)},neptune:(t,e,a,s,o)=>{const n=it(t*2,e*5,a*2)-.5,r=.5+.5*Math.sin(e*7+n*3);let i=tt(he(2764700),he(7174386),r*.7+it(t*3,e*3,a*3)*.3);const l=s-.3,g=Math.atan2(Math.sin(o-4),Math.cos(o-4));return tt(i,he(1317468),Math.exp(-(l*l)/.004-g*g/.02)*.8)},saturn:(t,e,a)=>{const s=it(t*2,e*8,a*2)-.5,o=.5+.5*Math.sin(e*16+s*1.6);return tt(he(13214822),he(15852475),o).map(n=>n*(.92+it(t*20,e*40,a*20,2)*.16))}};function sl(){const t=document.createElement("canvas");t.width=512,t.height=4;const e=t.getContext("2d"),a=e.createImageData(512,4),s=a.data;for(let n=0;n<512;n++){const r=n/511,i=.55+.45*Math.sin(r*90+ir(r*40,1,1)*6),l=1-Math.exp(-Math.pow((r-.62)/.025,2))*.92,g=Rt(0,.08,r)*(1-Rt(.9,1,r))*i*l,p=tt(he(12098154),he(15984324),i);for(let h=0;h<4;h++){const d=(h*512+n)*4;s[d]=p[0],s[d+1]=p[1],s[d+2]=p[2],s[d+3]=g*235}}e.putImageData(a,0,0);const o=new En(t);return o.colorSpace=kn,o}const al=`
float h3(vec3 p){ p = fract(p*0.3183099 + .1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y), f.z); }
float fbm3(vec3 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.03; a*=0.5; } return s; }`,ol=()=>new Lt({uniforms:{uT:{value:0}},vertexShader:`varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform float uT; varying vec3 vP; varying vec3 vN; varying vec3 vV; ${al}
      void main(){
        vec3 p = normalize(vP);
        float g = fbm3(p*3.0 + vec3(0.0, uT*0.05, uT*0.03));
        float cells = fbm3(p*14.0 + g*2.0 + uT*0.08);
        float n = g*0.55 + cells*0.45;
        vec3 col = mix(vec3(0.95,0.32,0.03), vec3(1.0,0.86,0.45), smoothstep(0.3,0.75,n));
        col = mix(col, vec3(1.0,0.97,0.85), smoothstep(0.68,0.85,cells)*0.6);
        float mu = clamp(dot(vN, vV), 0.0, 1.0);
        col *= 0.45 + 0.75*pow(mu, 0.45);           // 临边昏暗
        gl_FragColor = vec4(col*1.25, 1.0);
      }`}),nl=(t,e=3,a=1.2)=>new Lt({uniforms:{uSun:{value:new nt},uColor:{value:new It(t)},uS:{value:a}},vertexShader:`varying vec3 vN; varying vec3 vPos;
      void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vPos = mv.xyz; gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform vec3 uSun; uniform vec3 uColor; uniform float uS; varying vec3 vN; varying vec3 vPos;
      void main(){
        float fr = pow(1.0 - clamp(dot(vN, normalize(-vPos)), 0.0, 1.0), ${e.toFixed(1)});
        float lit = 0.15 + 0.85*clamp(dot(vN, normalize(uSun - vPos)) + 0.25, 0.0, 1.0);
        gl_FragColor = vec4(uColor, fr*lit*uS);
      }`,transparent:!0,depthWrite:!1,blending:Ya}),rl=[{kind:"rocky",size:.3,tilt:.1,spin:.25},{kind:"earth",size:.38,tilt:.41,spin:.35,clouds:!0,atmo:6269183},{kind:"jupiter",size:.66,tilt:.05,spin:.5},{kind:"ice",size:.24,tilt:.2,spin:.2},{kind:"neptune",size:.44,tilt:.5,spin:.4,atmo:8162559},{kind:"saturn",size:.48,tilt:.47,spin:.45,ring:!0}];function il(t,e){let a;try{a=new Cn({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return{focus(){}}}const s=window.innerWidth<820;a.setPixelRatio(Math.min(window.devicePixelRatio,s?1.5:2)),a.toneMapping=Tn,a.setClearColor(328965,1);const o=new Sn,n=new Pn(40,1,.1,500);{const u=new Float32Array(10500),Y=new Float32Array(3500*3),Te=new nt,F=new It;for(let pe=0;pe<3500;pe++){Te.randomDirection().multiplyScalar(160).toArray(u,pe*3);const ce=Math.pow(Math.random(),2.2);F.setHSL(Math.random()<.2?.08:.62,.3,.35+ce*.6).toArray(Y,pe*3)}const se=new Ba;se.setAttribute("position",new Xs(u,3)),se.setAttribute("color",new Xs(Y,3)),o.add(new An(se,new Rr({size:1.4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})))}const r=1.7,i=ol(),l=new cs(new ha(r,96,64),i);o.add(l);const g=[],p=(_,u,Y,Te,F)=>{const se=new Lt({uniforms:{uC:{value:new It(Te)},uP:{value:F}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 uC; uniform float uP; varying vec2 vUv;
        void main(){ float d = length(vUv-0.5)*2.0;
          float a = exp(-max(d-${u.toFixed(3)},0.0)/${(1-u).toFixed(3)}*${Y.toFixed(1)}) * (1.0-smoothstep(0.85,1.0,d));
          gl_FragColor = vec4(uC, a*uP); }`,transparent:!0,depthWrite:!1,blending:Ya}),pe=new cs(new Fr(_,_),se);return o.add(pe),g.push(pe),se};p(r*4,.5,6,16754768,.9);const h=p(r*14,.14,6,16742960,.35);o.add(new Lr(16773340,3.2,0,0)),o.add(new $r(8949936,.22));const d=4.4,c=1.32,m=new nt,y=[],x=rl.map((_,u)=>{const Y=d+u*c,Te=[];for(let fe=0;fe<256;fe++){const X=fe/256*Math.PI*2;Te.push(new nt(Math.cos(X)*Y,0,Math.sin(X)*Y))}const F=new Dr(new Ba().setFromPoints(Te),new Ir({color:16777215,transparent:!0,opacity:.12}));o.add(F);const se=new lo;o.add(se);const pe=new lo;pe.rotation.z=_.tilt,se.add(pe);const ce=s?_.size>.4?[384,192]:[256,128]:_.size>.4?[512,256]:[384,192],J=new Ka({roughness:_.kind==="earth"?.75:.95,metalness:0});vn(J,ce[0],ce[1],tl[_.kind]);const Ce=new cs(new ha(_.size,64,48),J);pe.add(Ce);let _e=null;if(_.clouds){const fe=new Ka({transparent:!0,depthWrite:!1,roughness:1}),X=s?[384,192]:[512,256];vn(fe,X[0],X[1],(ie,z,q)=>{const Se=it(ie*3+20,z*3.6,q*3+5,6);return[255,255,255,Rt(.5,.72,Se)*235]},!0),_e=new cs(new ha(_.size*1.015,64,48),fe),pe.add(_e)}if(_.atmo){const fe=nl(_.atmo),X=new cs(new ha(_.size*1.1,48,32),fe);pe.add(X),y.push(fe)}if(_.ring){const fe=_.size*1.35,X=_.size*2.35,ie=new Or(fe,X,128,1),z=ie.attributes.uv,q=ie.attributes.position,Se=new nt;for(let f=0;f<z.count;f++)Se.fromBufferAttribute(q,f),z.setXY(f,(Se.length()-fe)/(X-fe),.5);const $e=new cs(ie,new Ka({map:sl(),transparent:!0,side:zr,depthWrite:!1,roughness:1}));$e.rotation.x=-Math.PI/2,pe.add($e)}return{r:Y,reach:_.size*(_.ring?2.35:1.1),holder:se,body:Ce,clouds:_e,orbit:F,spin:_.spin,phase:u/6*Math.PI*2+.5,h:0}}),E=()=>setTimeout(el,2600);document.readyState==="complete"?E():window.addEventListener("load",E,{once:!0});const A=document.createElement("div");A.className="orbit__tags",A.setAttribute("aria-hidden","true");const K=e.map((_,u)=>{const Y=document.createElement("span"),Te=_.querySelector(".orb__title");return Y.className="orbit__tag"+(_.classList.contains("orb--hot")?" is-hot":""),Y.textContent=Te&&(Te.dataset.final||Te.textContent)||"",A.appendChild(Y),Y});t.after(A);let M=1,de=1;const Q=()=>{M=t.clientWidth||1,de=t.clientHeight||1,a.setSize(M,de,!1),A.style.top=t.offsetTop+"px",A.style.height=de+"px",n.aspect=M/de,n.updateProjectionMatrix()};Q(),window.addEventListener("resize",Q);let C=!1;new IntersectionObserver(([_])=>{const u=C;C=_.isIntersecting,C&&!u&&(Q(),ve=performance.now(),j=requestAnimationFrame(te))}).observe(t);const ee={x:0,y:0,sx:0,sy:0};window.addEventListener("pointermove",_=>{ee.x=_.clientX/window.innerWidth-.5,ee.y=_.clientY/window.innerHeight-.5},{passive:!0});let we=null,w=1,le=0;const T=_=>_*_*(3-2*_),Ve=new nt;let R=0,U=1,ve=performance.now(),j=0;function te(_){if(!C)return;const u=Math.min((_-ve)/1e3,.05);ve=_,U+=((we===null?1:0)-U)*(1-Math.exp(-u*4)),R+=u*U,i.uniforms.uT.value=_/1e3,l.rotation.y+=u*.04,h.uniforms.uP.value=.35+Math.sin(_/1800)*.04,ee.sx+=(ee.x-ee.sx)*.04,ee.sy+=(ee.y-ee.sy)*.04,M/de<1.3?(n.position.set(ee.sx*2,30,20),n.lookAt(0,0,0)):(n.position.set(ee.sx*4,10.5-ee.sy*3,21),n.lookAt(0,0,0)),n.updateMatrixWorld(),g.forEach(F=>F.quaternion.copy(n.quaternion)),m.set(0,0,0).applyMatrix4(n.matrixWorldInverse),y.forEach(F=>F.uniforms.uSun.value.copy(m));const Te=window.innerWidth>820;x.forEach((F,se)=>{const pe=F.phase+R*.1+.16*Math.sin(R*.05+se),ce=T(w),J=T(le),Ce=pe-(1-ce)*2.4,_e=F.r*(.2+.8*ce)*(1+2.4*J);F.holder.position.set(Math.cos(Ce)*_e,J*J*(se%2?1:-1)*(2+se*.8),Math.sin(Ce)*_e),F.orbit.scale.setScalar((.2+.8*ce)*(1+2.4*J)),F.body.rotation.y+=u*F.spin,F.clouds&&(F.clouds.rotation.y+=u*F.spin*1.25);const fe=we===se;F.h+=((fe?1:0)-F.h)*.1,F.holder.scale.setScalar(Math.max((1+F.h*.25)*ce,1e-4)),F.orbit.material.opacity+=((fe?.7:we!==null?.05:.12)*ce*(1-J)-F.orbit.material.opacity)*.2,F.orbit.material.color.set(fe?13041466:16777215);const X=Te?e[se]:K[se];if(!X)return;Ve.copy(F.holder.position).project(n);const ie=(Ve.x*.5+.5)*M,z=(-Ve.y*.5+.5)*de,q=X.offsetWidth,Se=n.position.distanceTo(F.holder.position),$e=F.reach*F.holder.scale.x*de/(2*Se*Math.tan(co.degToRad(n.fov/2)));if(!Te){const St=Math.min(Math.max(ie-q/2,6),M-q-6);X.style.transform=`translate3d(${St}px, ${z+$e*.75+4}px, 0)`;return}const f=14+$e;let ke=ie<M/2;!ke&&ie+f+q>M-16&&(ke=!0),ke&&ie-f-q<16&&(ke=!1);const bt=Math.min(Math.max(ke?ie-f-q:ie+f,8),M-q-8);X.style.transform=`translate3d(${bt}px, ${z-22}px, 0)`,X.classList.toggle("is-left",ke)}),a.render(o,n),j=requestAnimationFrame(te)}return{setPhase(_,u){w=_,le=u},sunFrac(){const _=M/de<1.3?Math.hypot(30,20):Math.hypot(10.5,21);return r/(_*Math.tan(co.degToRad(n.fov/2)))},focus(_){we=_}}}L.registerPlugin($);const N=(t,e=document)=>e.querySelector(t),re=(t,e=document)=>[...e.querySelectorAll(t)],No=window.matchMedia("(hover: none), (pointer: coarse)").matches,ll=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.querySelector("#app").innerHTML=Ai();document.documentElement.classList.add(No?"is-touch":"is-pointer");let me=null;ll||(me=new mr({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:!0}),me.on("scroll",$.update),L.ticker.add(t=>me.raf(t*1e3)),L.ticker.lagSmoothing(0),me.stop());const cl=(t,e={})=>{var a;me?me.scrollTo(t,{offset:0,duration:1.4,...e}):(a=typeof t=="string"?N(t):t)==null||a.scrollIntoView({behavior:"smooth"})};function cr(t,e="ch"){const a=s=>{[...s.childNodes].forEach(o=>{if(o.nodeType===3){const n=document.createDocumentFragment();for(const r of o.textContent){if(/\s/.test(r)){n.appendChild(document.createTextNode(r));continue}const i=document.createElement("span");i.className=e,i.textContent=r,n.appendChild(i)}o.replaceWith(n)}else o.nodeType===1&&a(o)})};return a(t),re("."+e,t)}re(".split").forEach(t=>cr(t));const To=N("[data-scrub-words]"),_n=To?cr(To,"w"):[],Ut=Qi(N("#webgl"));re("canvas[data-art]").forEach(t=>zo(t,t.dataset.art));const ur=re(".hero__title .ch");L.set(ur,{yPercent:115,rotate:6});L.set(".hero .reveal-up, .hero__meta, .hero__eyebrow, .hero__scroll",{autoAlpha:0,y:30});function ul(){L.timeline({defaults:{ease:"expo.out"}}).to("#loader",{yPercent:-100,duration:1.1,ease:"expo.inOut"}).add(()=>Ut.intro(L),"-=0.7").to(ur,{yPercent:0,rotate:0,duration:1.4,stagger:.045},"-=0.5").to(".hero__meta, .hero__eyebrow",{autoAlpha:1,y:0,duration:1,stagger:.1},"-=1.1").to(".hero .reveal-up",{autoAlpha:1,y:0,duration:1.1,stagger:.07},"-=1").to(".hero__scroll",{autoAlpha:1,y:0,duration:1},"-=0.8").add(()=>{N("#loader").style.display="none",me&&me.start(),$.refresh()},"-=1.2")}(()=>{const t=N("#loaderNum"),e=N("#loaderBar"),a={v:window.__loader?window.__loader.stop():0};let s=document.readyState==="complete";window.addEventListener("load",()=>s=!0),L.to(a,{v:100,duration:.6,ease:"power2.inOut",onUpdate:()=>{const o=Math.round(a.v);t.textContent=o,e.style.transform=`scaleX(${o/100})`},onComplete:()=>{const o=()=>s?ul():setTimeout(o,100);setTimeout(o,150)}})})();(()=>{const t=N(".orbit");if(!t)return;const e=re(".orb",t),a=il(N(".orbit__gl",t),e),s="01<>/#*+=_[]{}",o=d=>{const c=d.dataset.final||(d.dataset.final=d.textContent),m=[...c],y=performance.now(),x=E=>{const A=Math.min((E-y)/650,1),K=Math.floor(A*m.length);d.textContent=m.map((M,de)=>de<K||M===" "?M:s[Math.random()*s.length|0]).join(""),A<1?requestAnimationFrame(x):d.textContent=c};requestAnimationFrame(x)};let n=!1;const r=()=>{n||(n=!0,t.classList.add("is-in"),re("[data-scramble]",t).forEach((d,c)=>setTimeout(()=>o(d),120+c*80)))};e.forEach((d,c)=>{const m=N("a",d);m.addEventListener("mouseenter",()=>{window.innerWidth<=820||(o(N("[data-scramble]",m)),d.classList.add("is-on"),t.classList.add("is-focus"),a.focus(c))}),m.addEventListener("mouseleave",()=>{d.classList.remove("is-on"),t.classList.remove("is-focus"),a.focus(null)})});const i=N("#webgl"),l=N(".orbit__gl",t),g=d=>{i.style.opacity=d,Ut.setActive(d>.01)},p=d=>Math.min(Math.max(d,0),1),h=d=>(d=p(d),d*d*(3-2*d));L.matchMedia().add({desktop:"(min-width: 821px)",mobile:"(max-width: 820px)"},({conditions:d})=>{if(d.mobile){$.create({trigger:t,start:"top 70%",once:!0,onEnter:r}),$.create({trigger:t,start:"top 80%",end:"bottom 20%",onUpdate:({progress:m})=>g(m<.375?1-m/.375:m>.625?(m-.625)/.375:0),onLeaveBack:()=>g(1),onLeave:()=>g(1)});return}const c=m=>{const y=h(m/.2),x=h((m-.1)/.2),E=h((m-.74)/.26),A=a.sunFrac()*9*Math.tan(21*Math.PI/180)/2.1;Ut.setCollapse(E>0?0:y,A),Ut.setProgress(E*.6),g(m<.5?1-h((m-.12)/.1):h((E-.25)/.75)),l.style.opacity=h((m-.06)/.12)*(1-h((E-.35)/.65)),a.setPhase(x,E),t.style.setProperty("--ui",h((m-.24)/.08)*(1-h(E/.3))),m>.26&&r()};return c(0),$.create({trigger:t,start:"top top",end:"+=260%",pin:!0,onUpdate:m=>c(m.progress),onLeaveBack:()=>c(0),onLeave:()=>c(1)}),()=>{t.style.removeProperty("--ui"),l.style.opacity="",Ut.setCollapse(0),a.setPhase(1,0),g(1)}})})();$.create({trigger:".theater",start:"top bottom",end:"bottom bottom",onUpdate:t=>Ut.setProgress(Math.max(t.progress*4,.6))});$.create({trigger:".theater",start:"bottom bottom",end:"bottom top",onUpdate:t=>Ut.setOpacity(1-t.progress),onLeave:()=>Ut.setActive(!1),onEnterBack:()=>Ut.setActive(!0)});re(".act__box").forEach(t=>{L.fromTo(t.children,{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:t,start:"top 75%",toggleActions:"play none none reverse"}})});L.to(".hero__center, .hero__stats",{yPercent:-18,autoAlpha:0,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom 20%",scrub:!0}});re(".sec-title, .gpt__title, .footer__big").forEach(t=>{const e=re(".ch",t);L.from(e,{yPercent:115,rotate:5,duration:1.2,ease:"expo.out",stagger:.03,scrollTrigger:{trigger:t,start:"top 85%"}})});$.batch(re(".reveal-up").filter(t=>!t.closest(".hero")),{start:"top 88%",onEnter:t=>L.fromTo(t,{autoAlpha:0,y:50},{autoAlpha:1,y:0,duration:1.1,ease:"expo.out",stagger:.08,overwrite:!0})});L.set(re(".reveal-up").filter(t=>!t.closest(".hero")),{autoAlpha:0,y:50});_n.length&&L.fromTo(_n,{opacity:.12},{opacity:1,ease:"none",stagger:.02,scrollTrigger:{trigger:To,start:"top 80%",end:"bottom 45%",scrub:.6}});re(".svc").forEach(t=>{L.from(t,{autoAlpha:0,y:40,duration:1,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 92%"}})});const dl=L.matchMedia();dl.add("(min-width: 821px)",()=>{const t=N(".work__track"),e=N(".work__count"),a=N(".work__progress b"),s=re(".wcard",t),o=()=>t.scrollWidth-window.innerWidth+48,n=L.to(t,{x:()=>-o(),ease:"none",scrollTrigger:{trigger:".work",start:"top top",end:()=>"+="+o(),pin:!0,scrub:.8,invalidateOnRefresh:!0,onUpdate:r=>{a.style.transform=`scaleX(${r.progress})`;const i=Math.min(s.length-1,Math.floor(r.progress*(s.length-.01)));e.textContent=String(Math.min(i+1,s.length-1)).padStart(2,"0")}}});return re(".wcard .media > *",t).forEach(r=>{L.fromTo(r,{xPercent:-8},{xPercent:8,ease:"none",scrollTrigger:{trigger:r.closest(".wcard"),containerAnimation:n,start:"left right",end:"right left",scrub:!0}})}),()=>L.set(t,{x:0})});re(".tool").forEach(t=>{const e=N(".tool__bar i",t),a=N(".tool__lv",t);$.create({trigger:t,start:"top 85%",once:!0,onEnter:()=>{L.to(e,{scaleX:+e.dataset.level/100,duration:1.6,ease:"expo.out",delay:.2});const s={v:0};L.to(s,{v:+a.dataset.count,duration:1.6,ease:"expo.out",delay:.2,onUpdate:()=>a.textContent=Math.round(s.v)})}})});L.fromTo(".tl__line i",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".tl",start:"top 70%",end:"bottom 60%",scrub:!0}});re(".tl__period").forEach(t=>{L.from(t,{autoAlpha:0,x:-30,duration:1,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 85%"}})});L.from(".plan",{y:80,autoAlpha:0,duration:1.2,ease:"expo.out",stagger:.12,scrollTrigger:{trigger:".plans",start:"top 85%"}});L.from(".gpt__pts > div",{y:30,autoAlpha:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:".gpt__pts",start:"top 90%"}});if(me){const t=re(".marquee__track");let e=0;me.on("scroll",({velocity:a})=>{e=L.utils.clamp(-12,12,a*.35)}),L.ticker.add(()=>{t.forEach(a=>a.style.transform=`skewX(${-e}deg)`),e*=.9})}const bn=N("#nav");let yn=0;const wn=t=>{bn.classList.toggle("is-solid",t>window.innerHeight*.6),bn.classList.toggle("is-hidden",t>yn&&t>window.innerHeight&&!document.body.classList.contains("menu-open")),yn=t};me?me.on("scroll",({scroll:t})=>wn(t)):window.addEventListener("scroll",()=>wn(window.scrollY),{passive:!0});const pl=N("#burger");pl.addEventListener("click",()=>{document.body.classList.toggle("menu-open"),document.body.classList.contains("menu-open")?(me&&me.stop(),L.fromTo(".menu__link",{yPercent:100,autoAlpha:0},{yPercent:0,autoAlpha:1,stagger:.05,duration:.8,ease:"expo.out",delay:.15})):me&&me.start()});document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#"]');if(!e)return;const a=e.getAttribute("href");if(a.length<2)return;const s=N(a);s&&(t.preventDefault(),document.body.classList.contains("menu-open")&&(document.body.classList.remove("menu-open"),me&&me.start()),e.dataset.preset&&gr(e.dataset.preset),cl(a==="#top"?0:s))});const io=N("#toast");let xn;function dr(t){io.innerHTML=t,io.classList.add("is-show"),clearTimeout(xn),xn=setTimeout(()=>io.classList.remove("is-show"),3200)}async function pr(t){try{return await navigator.clipboard.writeText(t),!0}catch{const e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.cssText="position:fixed;opacity:0;top:0;left:0",document.body.appendChild(e),e.select(),e.setSelectionRange(0,t.length);let a=!1;try{a=document.execCommand("copy")}catch{}return e.remove(),a}}document.addEventListener("click",async t=>{const e=t.target.closest("[data-copy]");if(!e)return;t.preventDefault();const a=await pr(e.dataset.copy);dr(a?`<b>已复制微信号 ${oe.wechat}</b><span>打开微信 → 添加朋友 → 粘贴，备注「官网」优先通过</span>`:`<b>微信 / 电话：${oe.wechat}</b><span>请长按号码手动复制</span>`)});const na=N("#modal"),Co=N("#modalContent");function fl(t){Qt();const e=aa.find(s=>s.id===t);if(!e)return;Co.innerHTML=Pi(e);const a=N("canvas[data-art]",Co);a&&zo(a,a.dataset.art),na.classList.add("is-open"),na.setAttribute("aria-hidden","false"),me&&me.stop(),N(".modal__panel").scrollTop=0,L.fromTo(".modal__panel",{xPercent:100},{xPercent:0,duration:.9,ease:"expo.out"}),L.fromTo(".modal__backdrop",{opacity:0},{opacity:1,duration:.6}),L.fromTo(".md__body > *",{y:30,autoAlpha:0},{y:0,autoAlpha:1,stagger:.05,duration:.8,ease:"expo.out",delay:.2})}function fr(){na.classList.contains("is-open")&&(L.to(".modal__panel",{xPercent:100,duration:.6,ease:"expo.in"}),L.to(".modal__backdrop",{opacity:0,duration:.6,onComplete:()=>{na.classList.remove("is-open"),na.setAttribute("aria-hidden","true"),Co.innerHTML=""}}),me&&me.start())}document.addEventListener("click",t=>{if(t.target.closest("[data-close]"))return fr();const e=t.target.closest("[data-project]");e&&!t.target.closest("[data-copy]")&&fl(e.dataset.project)});document.addEventListener("keydown",t=>t.key==="Escape"&&fr());re(".filter").forEach(t=>t.addEventListener("click",()=>{re(".filter").forEach(s=>s.classList.toggle("is-active",s===t));const e=t.dataset.filter,a=re(".plist__row[data-cat]");a.forEach(s=>s.style.display=e==="all"||s.dataset.cat===e?"":"none"),L.fromTo(a.filter(s=>s.style.display!=="none"),{autoAlpha:0,y:16},{autoAlpha:1,y:0,stagger:.04,duration:.6,ease:"expo.out"}),$.refresh()}));let Qt=()=>{};if(!No){const t=N("#ppreview"),e=N("canvas",t),a=N("img",t),s=zo(e,"erp"),o=L.quickTo(t,"x",{duration:.5,ease:"power3"}),n=L.quickTo(t,"y",{duration:.5,ease:"power3"}),r=N(".plist");let i=!1;Qt=()=>{i&&(i=!1,s.visible=!1,L.to(t,{autoAlpha:0,scale:.85,duration:.22,ease:"power2.out",overwrite:!0}))},r.addEventListener("mousemove",l=>{i&&(o(l.clientX+24),n(l.clientY-110))}),re(".plist__row[data-project]").forEach(l=>{l.addEventListener("mouseenter",g=>{const p=wo[l.dataset.project];t.classList.toggle("has-img",!!p),p?a.src=p:s.setKey(l.dataset.visual),i||L.set(t,{x:g.clientX+24,y:g.clientY-110}),i=!0,s.visible=!0,s.resize(),L.to(t,{autoAlpha:1,scale:1,duration:.35,ease:"power3",overwrite:!0})})}),r.addEventListener("mouseleave",Qt),document.addEventListener("pointerleave",Qt),window.addEventListener("blur",Qt),window.addEventListener("wheel",Qt,{passive:!0}),me?me.on("scroll",Qt):window.addEventListener("scroll",Qt,{passive:!0})}const Ws=N("#termBody");let Aa=0;async function hr(t){var r;const e=++Aa,a=Do[t],s=i=>new Promise(l=>setTimeout(l,i));Ws.innerHTML='<div class="tline tline--cmd"><span class="acid">➜</span> <span class="violet">~/studio</span> <span class="cmd"></span><i class="caret"></i></div>';const o=N(".cmd",Ws);for(const i of a.cmd){if(e!==Aa)return;o.textContent+=i,await s(14+Math.random()*22)}(r=N(".caret",Ws))==null||r.remove();for(const i of a.lines){if(await s(380),e!==Aa)return;const l=document.createElement("div");l.className=`tline tline--${i.type}`,l.textContent=i.text,Ws.appendChild(l),L.from(l,{autoAlpha:0,x:-10,duration:.4})}if(await s(300),e!==Aa)return;const n=document.createElement("div");n.className="tline tline--cmd",n.innerHTML='<span class="acid">➜</span> <span class="violet">~/studio</span> <i class="caret"></i>',Ws.appendChild(n)}re(".term__tab").forEach(t=>t.addEventListener("click",()=>{re(".term__tab").forEach(e=>e.classList.toggle("is-active",e===t)),hr(t.dataset.scenario)}));$.create({trigger:".term",start:"top 80%",once:!0,onEnter:()=>hr(Object.keys(Do)[0])});const Dt={type:as.types[0].id,addons:new Set};function Bo(){const t=as.types.find(a=>a.id===Dt.type);N("#estBase").textContent=t.base+" · "+t.label,N("#estDays").textContent=t.days,N("#estCx").textContent=t.complexity;const e=as.addons.filter(a=>Dt.addons.has(a.id)).map(a=>a.label);N("#estAdd").textContent=e.length?e.join(" / "):"无",re("#estTypes .opt").forEach(a=>a.classList.toggle("is-active",a.dataset.type===Dt.type)),re("#estAddons .opt").forEach(a=>a.classList.toggle("is-active",Dt.addons.has(a.dataset.addon))),L.fromTo(".est__kv b",{autoAlpha:.2},{autoAlpha:1,duration:.5,stagger:.04})}function gr(t){as.types.some(e=>e.id===t)&&(Dt.type=t,Bo())}re("#estTypes .opt").forEach(t=>t.addEventListener("click",()=>gr(t.dataset.type)));re("#estAddons .opt").forEach(t=>t.addEventListener("click",()=>{const e=t.dataset.addon;Dt.addons.has(e)?Dt.addons.delete(e):Dt.addons.add(e),Bo()}));N("#estSend").addEventListener("click",async()=>{const t=as.types.find(n=>n.id===Dt.type),e=as.addons.filter(n=>Dt.addons.has(n.id)).map(n=>n.label),a=N("#estNote").value.trim(),s=`【官网咨询】
项目类型：${t.label}
加项：${e.length?e.join("、"):"无"}
需求描述：${a||"（待沟通）"}
——
${oe.brand} 微信/电话：${oe.wechat}`,o=await pr(s);dr(o?`<b>需求已复制 ✓</b><span>添加微信 ${oe.wechat} 后直接粘贴发送即可</span>`:`<b>请添加微信 ${oe.wechat}</b><span>并告诉我你的需求</span>`)});Bo();if(!No){const t=N("#cursor"),e=N(".cursor__label",t),a=L.quickTo(t,"x",{duration:.35,ease:"power3"}),s=L.quickTo(t,"y",{duration:.35,ease:"power3"});window.addEventListener("pointermove",o=>{a(o.clientX),s(o.clientY)}),document.addEventListener("pointerover",o=>{const n=o.target.closest("[data-cursor]");n?(e.textContent=n.dataset.cursor,t.classList.add("is-label")):o.target.closest("a, button, textarea")&&t.classList.add("is-hover")}),document.addEventListener("pointerout",o=>{const n=o.target.closest("[data-cursor], a, button, textarea");n&&!n.contains(o.relatedTarget)&&t.classList.remove("is-label","is-hover")}),re(".magnetic").forEach(o=>{const n=L.quickTo(o,"x",{duration:.6,ease:"elastic.out(1, 0.4)"}),r=L.quickTo(o,"y",{duration:.6,ease:"elastic.out(1, 0.4)"});o.addEventListener("pointermove",i=>{const l=o.getBoundingClientRect();n((i.clientX-l.left-l.width/2)*.35),r((i.clientY-l.top-l.height/2)*.45)}),o.addEventListener("pointerleave",()=>{n(0),r(0)})}),re(".tilt").forEach(o=>{o.addEventListener("pointermove",n=>{const r=o.getBoundingClientRect(),i=(n.clientX-r.left)/r.width-.5,l=(n.clientY-r.top)/r.height-.5;L.to(o,{rotateY:i*10,rotateX:-l*10,duration:.5,ease:"power3",transformPerspective:900}),o.style.setProperty("--mx",`${(i+.5)*100}%`),o.style.setProperty("--my",`${(l+.5)*100}%`)}),o.addEventListener("pointerleave",()=>L.to(o,{rotateY:0,rotateX:0,duration:.8,ease:"elastic.out(1,0.5)"}))})}window.addEventListener("resize",()=>{Oi()});
