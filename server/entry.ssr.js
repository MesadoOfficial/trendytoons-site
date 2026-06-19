import{j as y,k as Le,s as je,l as De,F as J,m as Re,c as G,i as E,n as se,o as Ne,p as ae,d as k,_ as w,q as Ae,r as Be,t as Te,v as T,w as Qe,u as X,x as S,y as Oe,S as Ue,z as Fe,A as ge,B as P,C as He,g as _e,D as We,E as fe,a as Je,b as Q,f as me}from"./q-CVBPZnU5.js";const de={manifestHash:"pexrrg",core:"q-DzP_f_Pk.js",preloader:"q-CEO44v2y.js",qwikLoader:"q-naDMFAHy.js",bundleGraphAsset:"assets/C7SMZYFH-bundle-graph.json",injections:[{tag:"link",location:"head",attributes:{rel:"stylesheet",href:"/assets/DK-hf_7E-style.css"}}],mapping:{s_5g1aPHRzx0E:"q-Bmnw1QbN.js",s_mDIwYbNkR00:"q-BJ5o8AZ9.js",s_mTieQQPYorE:"q-DnKAFNd7.js",s_4mVJZra0c0U:"q-dIvQGUdC.js",s_2QVuUn3beoE:"q-o17BgLG_.js",s_CnFhqkqLmT0:"q-CtvGNsbi.js",s_EuYxp01T0I0:"q-Bmnw1QbN.js",s_FBVxrFps0ms:"q-C7HEBqkK.js",s_HXsH09arUxE:"q-C9I2J9B5.js",s_KV06biUefC0:"q-B9tdI4X1.js",s_NCPeP5JtRp4:"q-B9n_EKUe.js",s_OaXxT5ef140:"q-U8tX45Qo.js",s_QRHh7x105KY:"q-DOIm9p3P.js",s_WqFKADxlQpI:"q-Dvbv05A1.js",s_c0LHFjzhhJs:"q-D3caCQ0f.js",s_c0hJwT9Jpi0:"q-CWilvfDy.js",s_kX0SXMRUur8:"q-5bdnnUY3.js",s_l01S04ui0as:"q-DrIdbPn1.js",s_lWPPfVg8meQ:"q-BT1iCCUY.js",s_p9VnhExg0tk:"q-BLiVKLUB.js",s_sRKcwzHgrqo:"q-D3-54ehG.js",s_xSIquBEgS5Q:"q-BJ5o8AZ9.js",s_0sS9hW4hJ18:"q-Bmnw1QbN.js",s_FD410hQq9Lo:"q-C2exEDud.js",s_NyQXsb0dpgE:"q-DJ_7f2Fk.js",s_VKyW100Lz1c:"q-BRbPE4nn.js",s_fQp59XUGFuY:"q-DGhvsKjV.js",s_0501skeZ95o:"q-C9I2J9B5.js",s_Con2HeY39U4:"q-CWilvfDy.js",s_D98v7jOnfzs:"q-BLiVKLUB.js",s_GwQo4GlaSkE:"q-BLiVKLUB.js",s_QGtvrKuDRWI:"q-CWilvfDy.js",s_ReZ5xfGky9k:"q-Bmnw1QbN.js",s_TJU0bf10SfU:"q-C9I2J9B5.js",s_n4nVTgmxkoE:"q-CWilvfDy.js",s_pOYR17GLCWc:"q-Bmnw1QbN.js",s_sGqCwBT35oY:"q-BJ5o8AZ9.js",s_ydXS3kgZeTM:"q-DrIdbPn1.js"}};/**
 * @license
 * @builder.io/qwik/server 1.20.0
 * Copyright Builder.io, Inc. All Rights Reserved.
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/QwikDev/qwik/blob/main/LICENSE
 */var Ge=!1,Ve="",Ke=(t,...e)=>{const n=Ye(Ge,t,...e);debugger;return n},ze=t=>t,Ye=(t,e,...n)=>{const o=e instanceof Error?e:new Error(e);return console.error("%cQWIK ERROR",Ve,o.message,...ze(n),o.stack),o},Xe=(t,...e)=>`Code(${t}) https://github.com/QwikDev/qwik/blob/main/packages/qwik/src/core/error/error.ts#L${8+t}`,Ze=11,Me=(t,...e)=>{const n=Xe(t,...e);return Ke(n,...e)},et="<sync>";function tt(t,e){const n=e==null?void 0:e.mapper,o=t.symbolMapper?t.symbolMapper:(s,i,a)=>{var l;if(n){const f=F(s),c=n[f];if(!c){if(f===et)return[f,""];if((l=globalThis.__qwik_reg_symbols)==null?void 0:l.has(f))return[s,"_"];if(a)return[s,`${a}?qrl=${s}`];console.error("Cannot resolve symbol",s,"in",n,a)}return c}};return{isServer:!0,async importSymbol(s,i,a){var c;const l=F(a),f=(c=globalThis.__qwik_reg_symbols)==null?void 0:c.get(l);if(f)return f;throw Me(Ze,a)},raf:()=>(console.error("server can not rerender"),Promise.resolve()),nextTick:s=>new Promise(i=>{setTimeout(()=>{i(s())})}),chunkForSymbol(s,i,a){return o(s,n,a)}}}async function nt(t,e){const n=tt(t,e);je(n)}var F=t=>{const e=t.lastIndexOf("_");return e>-1?t.slice(e+1):t},rt="q:instance",M={$DEBUG$:!1,$invPreloadProbability$:.65},ot=Date.now(),st=/\.[mc]?js$/,qe=0,at=1,it=2,lt=3,ee,te,ct=(t,e)=>({$name$:t,$state$:st.test(t)?qe:lt,$deps$:$e?e==null?void 0:e.map(n=>({...n,$factor$:1})):e,$inverseProbability$:1,$createdTs$:Date.now(),$waitedMs$:0,$loadedMs$:0}),ut=t=>{const e=new Map;let n=0;for(;n<t.length;){const o=t[n++],r=[];let s,i=1;for(;s=t[n],typeof s=="number";)s<0?i=-s/10:r.push({$name$:t[s],$importProbability$:i,$factor$:1}),n++;e.set(o,r)}return e},we=t=>{let e=ne.get(t);if(!e){let n;if(te){if(n=te.get(t),!n)return;n.length||(n=void 0)}e=ct(t,n),ne.set(t,e)}return e},ft=(t,e)=>{e&&("debug"in e&&(M.$DEBUG$=!!e.debug),typeof e.preloadProbability=="number"&&(M.$invPreloadProbability$=1-e.preloadProbability)),!(ee!=null||!t)&&(ee="",te=ut(t))},ne=new Map,$e,H,Se=0,N=[],mt=(...t)=>{console.log(`Preloader ${Date.now()-ot}ms ${Se}/${N.length} queued>`,...t)},dt=()=>{ne.clear(),H=!1,$e=!0,Se=0,N.length=0},pt=()=>{H&&(N.sort((t,e)=>t.$inverseProbability$-e.$inverseProbability$),H=!1)},ht=()=>{pt();let t=.4;const e=[];for(const n of N){const o=Math.round((1-n.$inverseProbability$)*10);o!==t&&(t=o,e.push(t)),e.push(n.$name$)}return e},Ee=(t,e,n)=>{if(n!=null&&n.has(t))return;const o=t.$inverseProbability$;if(t.$inverseProbability$=e,!(o-t.$inverseProbability$<.01)&&(ee!=null&&t.$state$<it&&(t.$state$===qe&&(t.$state$=at,N.push(t),M.$DEBUG$&&mt(`queued ${Math.round((1-t.$inverseProbability$)*100)}%`,t.$name$)),H=!0),t.$deps$)){n||(n=new Set),n.add(t);const r=1-t.$inverseProbability$;for(const s of t.$deps$){const i=we(s.$name$);if(i.$inverseProbability$===0)continue;let a;if(r===1||r>=.99&&re<100)re++,a=Math.min(.01,1-s.$importProbability$);else{const l=1-s.$importProbability$*r,f=s.$factor$,c=l/f;a=Math.max(.02,i.$inverseProbability$*c),s.$factor$=c}Ee(i,a,n)}}},pe=(t,e)=>{const n=we(t);n&&n.$inverseProbability$>e&&Ee(n,e)},re,bt=(t,e)=>{if(!(t!=null&&t.length))return;re=0;let n=e?1-e:.4;if(Array.isArray(t))for(let o=t.length-1;o>=0;o--){const r=t[o];typeof r=="number"?n=1-r/10:pe(r,n)}else pe(t,n)};function yt(t){const e=[],n=o=>{if(o)for(const r of o)e.includes(r.url)||(e.push(r.url),r.imports&&n(r.imports))};return n(t),e}var vt=t=>{var o;const e=Re(),n=(o=t==null?void 0:t.qrls)==null?void 0:o.map(r=>{var l;const s=r.$refSymbol$||r.$symbol$,i=r.$chunk$,a=e.chunkForSymbol(s,i,(l=r.dev)==null?void 0:l.file);return a?a[1]:i}).filter(Boolean);return[...new Set(n)]};function gt(t,e,n){const o=e.prefetchStrategy;if(o===null)return[];if(!(n!=null&&n.manifest.bundleGraph))return vt(t);if(typeof(o==null?void 0:o.symbolsToPrefetch)=="function")try{const s=o.symbolsToPrefetch({manifest:n.manifest});return yt(s)}catch(s){console.error("getPrefetchUrls, symbolsToPrefetch()",s)}const r=new Set;for(const s of(t==null?void 0:t.qrls)||[]){const i=F(s.$refSymbol$||s.$symbol$);i&&i.length>=10&&r.add(i)}return[...r]}var _t=(t,e)=>{if(!(e!=null&&e.manifest.bundleGraph))return[...new Set(t)];dt();let n=.99;for(const o of t.slice(0,15))bt(o,n),n*=.85;return ht()},oe=(t,e)=>{if(e==null)return null;const n=`${t}${e}`.split("/"),o=[];for(const r of n)r===".."&&o.length>0?o.pop():o.push(r);return o.join("/")},qt=(t,e,n,o,r)=>{var l;const s=oe(t,(l=e==null?void 0:e.manifest)==null?void 0:l.preloader),i="/"+(e==null?void 0:e.manifest.bundleGraphAsset);if(s&&i&&n!==!1){const f=typeof n=="object"?{debug:n.debug,preloadProbability:n.ssrPreloadProbability}:void 0;ft(e==null?void 0:e.manifest.bundleGraph,f);const c=[];n!=null&&n.debug&&c.push("d:1"),n!=null&&n.maxIdlePreloads&&c.push(`P:${n.maxIdlePreloads}`),n!=null&&n.preloadProbability&&c.push(`Q:${n.preloadProbability}`);const u=c.length?`,{${c.join(",")}}`:"",d=`let b=fetch("${i}");import("${s}").then(({l})=>l(${JSON.stringify(t)},b${u}));`;o.push(y("link",{rel:"modulepreload",href:s,nonce:r,crossorigin:"anonymous"}),y("link",{rel:"preload",href:i,as:"fetch",crossorigin:"anonymous",nonce:r}),y("script",{type:"module",async:!0,dangerouslySetInnerHTML:d,nonce:r}))}const a=oe(t,e==null?void 0:e.manifest.core);a&&o.push(y("link",{rel:"modulepreload",href:a,nonce:r}))},wt=(t,e,n,o,r)=>{if(o.length===0||n===!1)return null;const{ssrPreloads:s,ssrPreloadProbability:i}=St(typeof n=="boolean"?void 0:n);let a=s;const l=[],f=[],c=e==null?void 0:e.manifest.manifestHash;if(a){const p=e==null?void 0:e.manifest.preloader,m=e==null?void 0:e.manifest.core,g=_t(o,e);let q=4;const L=i*10;for(const b of g)if(typeof b=="string"){if(q<L)break;if(b===p||b===m)continue;if(f.push(b),--a===0)break}else q=b}const u=oe(t,c&&(e==null?void 0:e.manifest.preloader));let v=f.length?`${JSON.stringify(f)}.map((l,e)=>{e=document.createElement('link');e.rel='modulepreload';e.href=${JSON.stringify(t)}+l;document.head.appendChild(e)});`:"";return u&&(v+=`window.addEventListener('load',f=>{f=_=>import("${u}").then(({p})=>p(${JSON.stringify(o)}));try{requestIdleCallback(f,{timeout:2000})}catch(e){setTimeout(f,200)}})`),v&&l.push(y("script",{type:"module","q:type":"preload",async:!0,dangerouslySetInnerHTML:v,nonce:r})),l.length>0?y(J,{children:l}):null},$t=(t,e,n,o,r)=>{var s;if(n.preloader!==!1){const i=gt(e,n,o);if(i.length>0){const a=wt(t,o,n.preloader,i,(s=n.serverData)==null?void 0:s.nonce);a&&r.push(a)}}};function St(t){return{...Et,...t}}var Et={ssrPreloads:7,ssrPreloadProbability:.5,debug:!1,maxIdlePreloads:25,preloadProbability:.35},kt='const t=document,e=window,n=new Set,o=new Set([t]);let r;const s=(t,e)=>Array.from(t.querySelectorAll(e)),a=t=>{const e=[];return o.forEach(n=>e.push(...s(n,t))),e},i=t=>{w(t),s(t,"[q\\\\:shadowroot]").forEach(t=>{const e=t.shadowRoot;e&&i(e)})},c=t=>t&&"function"==typeof t.then,l=(t,e,n=e.type)=>{a("[on"+t+"\\\\:"+n+"]").forEach(o=>{b(o,t,e,n)})},f=e=>{if(void 0===e._qwikjson_){let n=(e===t.documentElement?t.body:e).lastElementChild;for(;n;){if("SCRIPT"===n.tagName&&"qwik/json"===n.getAttribute("type")){e._qwikjson_=JSON.parse(n.textContent.replace(/\\\\x3C(\\/?script)/gi,"<$1"));break}n=n.previousElementSibling}}},p=(t,e)=>new CustomEvent(t,{detail:e}),b=async(e,n,o,r=o.type)=>{const s="on"+n+":"+r;e.hasAttribute("preventdefault:"+r)&&o.preventDefault(),e.hasAttribute("stoppropagation:"+r)&&o.stopPropagation();const a=e._qc_,i=a&&a.li.filter(t=>t[0]===s);if(i&&i.length>0){for(const t of i){const n=t[1].getFn([e,o],()=>e.isConnected)(o,e),r=o.cancelBubble;c(n)&&await n,r&&o.stopPropagation()}return}const l=e.getAttribute(s);if(l){const n=e.closest("[q\\\\:container]"),r=n.getAttribute("q:base"),s=n.getAttribute("q:version")||"unknown",a=n.getAttribute("q:manifest-hash")||"dev",i=new URL(r,t.baseURI);for(const p of l.split("\\n")){const l=new URL(p,i),b=l.href,h=l.hash.replace(/^#?([^?[|]*).*$/,"$1")||"default",q=performance.now();let _,d,y;const w=p.startsWith("#"),g={qBase:r,qManifest:a,qVersion:s,href:b,symbol:h,element:e,reqTime:q};if(w){const e=n.getAttribute("q:instance");_=(t["qFuncs_"+e]||[])[Number.parseInt(h)],_||(d="sync",y=Error("sym:"+h))}else{u("qsymbol",g);const t=l.href.split("#")[0];try{const e=import(t);f(n),_=(await e)[h],_||(d="no-symbol",y=Error(`${h} not in ${t}`))}catch(t){d||(d="async"),y=t}}if(!_){u("qerror",{importError:d,error:y,...g}),console.error(y);break}const m=t.__q_context__;if(e.isConnected)try{t.__q_context__=[e,o,l];const n=_(o,e);c(n)&&await n}catch(t){u("qerror",{error:t,...g})}finally{t.__q_context__=m}}}},u=(e,n)=>{t.dispatchEvent(p(e,n))},h=t=>t.replace(/([A-Z])/g,t=>"-"+t.toLowerCase()),q=async t=>{let e=h(t.type),n=t.target;for(l("-document",t,e);n&&n.getAttribute;){const o=b(n,"",t,e);let r=t.cancelBubble;c(o)&&await o,r||(r=r||t.cancelBubble||n.hasAttribute("stoppropagation:"+t.type)),n=t.bubbles&&!0!==r?n.parentElement:null}},_=t=>{l("-window",t,h(t.type))},d=()=>{const s=t.readyState;if(!r&&("interactive"==s||"complete"==s)&&(o.forEach(i),r=1,u("qinit"),(e.requestIdleCallback??e.setTimeout).bind(e)(()=>u("qidle")),n.has("qvisible"))){const t=a("[on\\\\:qvisible]"),e=new IntersectionObserver(t=>{for(const n of t)n.isIntersecting&&(e.unobserve(n.target),b(n.target,"",p("qvisible",n)))});t.forEach(t=>e.observe(t))}},y=(t,e,n,o=!1)=>{t.addEventListener(e,n,{capture:o,passive:!1})},w=(...t)=>{for(const r of t)"string"==typeof r?n.has(r)||(o.forEach(t=>y(t,r,q,!0)),y(e,r,_,!0),n.add(r)):o.has(r)||(n.forEach(t=>y(r,t,q,!0)),o.add(r))};if(!("__q_context__"in t)){t.__q_context__=0;const r=e.qwikevents;r&&(Array.isArray(r)?w(...r):w("click","input")),e.qwikevents={events:n,roots:o,push:w},y(t,"readystatechange",d),d()}',Pt=`const doc = document;
const win = window;
const events = /* @__PURE__ */ new Set();
const roots = /* @__PURE__ */ new Set([doc]);
let hasInitialized;
const nativeQuerySelectorAll = (root, selector) => Array.from(root.querySelectorAll(selector));
const querySelectorAll = (query) => {
  const elements = [];
  roots.forEach((root) => elements.push(...nativeQuerySelectorAll(root, query)));
  return elements;
};
const findShadowRoots = (fragment) => {
  processEventOrNode(fragment);
  nativeQuerySelectorAll(fragment, "[q\\\\:shadowroot]").forEach((parent) => {
    const shadowRoot = parent.shadowRoot;
    shadowRoot && findShadowRoots(shadowRoot);
  });
};
const isPromise = (promise) => promise && typeof promise.then === "function";
const broadcast = (infix, ev, type = ev.type) => {
  querySelectorAll("[on" + infix + "\\\\:" + type + "]").forEach((el) => {
    dispatch(el, infix, ev, type);
  });
};
const resolveContainer = (containerEl) => {
  if (containerEl._qwikjson_ === void 0) {
    const parentJSON = containerEl === doc.documentElement ? doc.body : containerEl;
    let script = parentJSON.lastElementChild;
    while (script) {
      if (script.tagName === "SCRIPT" && script.getAttribute("type") === "qwik/json") {
        containerEl._qwikjson_ = JSON.parse(
          script.textContent.replace(/\\\\x3C(\\/?script)/gi, "<$1")
        );
        break;
      }
      script = script.previousElementSibling;
    }
  }
};
const createEvent = (eventName, detail) => new CustomEvent(eventName, {
  detail
});
const dispatch = async (element, onPrefix, ev, eventName = ev.type) => {
  const attrName = "on" + onPrefix + ":" + eventName;
  if (element.hasAttribute("preventdefault:" + eventName)) {
    ev.preventDefault();
  }
  if (element.hasAttribute("stoppropagation:" + eventName)) {
    ev.stopPropagation();
  }
  const ctx = element._qc_;
  const relevantListeners = ctx && ctx.li.filter((li) => li[0] === attrName);
  if (relevantListeners && relevantListeners.length > 0) {
    for (const listener of relevantListeners) {
      const results = listener[1].getFn([element, ev], () => element.isConnected)(ev, element);
      const cancelBubble = ev.cancelBubble;
      if (isPromise(results)) {
        await results;
      }
      if (cancelBubble) {
        ev.stopPropagation();
      }
    }
    return;
  }
  const attrValue = element.getAttribute(attrName);
  if (attrValue) {
    const container = element.closest("[q\\\\:container]");
    const qBase = container.getAttribute("q:base");
    const qVersion = container.getAttribute("q:version") || "unknown";
    const qManifest = container.getAttribute("q:manifest-hash") || "dev";
    const base = new URL(qBase, doc.baseURI);
    for (const qrl of attrValue.split("\\n")) {
      const url = new URL(qrl, base);
      const href = url.href;
      const symbol = url.hash.replace(/^#?([^?[|]*).*$/, "$1") || "default";
      const reqTime = performance.now();
      let handler;
      let importError;
      let error;
      const isSync = qrl.startsWith("#");
      const eventData = {
        qBase,
        qManifest,
        qVersion,
        href,
        symbol,
        element,
        reqTime
      };
      if (isSync) {
        const hash = container.getAttribute("q:instance");
        handler = (doc["qFuncs_" + hash] || [])[Number.parseInt(symbol)];
        if (!handler) {
          importError = "sync";
          error = new Error("sym:" + symbol);
        }
      } else {
        emitEvent("qsymbol", eventData);
        const uri = url.href.split("#")[0];
        try {
          const module = import(
                        uri
          );
          resolveContainer(container);
          handler = (await module)[symbol];
          if (!handler) {
            importError = "no-symbol";
            error = new Error(\`\${symbol} not in \${uri}\`);
          }
        } catch (err) {
          importError || (importError = "async");
          error = err;
        }
      }
      if (!handler) {
        emitEvent("qerror", {
          importError,
          error,
          ...eventData
        });
        console.error(error);
        break;
      }
      const previousCtx = doc.__q_context__;
      if (element.isConnected) {
        try {
          doc.__q_context__ = [element, ev, url];
          const results = handler(ev, element);
          if (isPromise(results)) {
            await results;
          }
        } catch (error2) {
          emitEvent("qerror", { error: error2, ...eventData });
        } finally {
          doc.__q_context__ = previousCtx;
        }
      }
    }
  }
};
const emitEvent = (eventName, detail) => {
  doc.dispatchEvent(createEvent(eventName, detail));
};
const camelToKebab = (str) => str.replace(/([A-Z])/g, (a) => "-" + a.toLowerCase());
const processDocumentEvent = async (ev) => {
  let type = camelToKebab(ev.type);
  let element = ev.target;
  broadcast("-document", ev, type);
  while (element && element.getAttribute) {
    const results = dispatch(element, "", ev, type);
    let cancelBubble = ev.cancelBubble;
    if (isPromise(results)) {
      await results;
    }
    cancelBubble || (cancelBubble = cancelBubble || ev.cancelBubble || element.hasAttribute("stoppropagation:" + ev.type));
    element = ev.bubbles && cancelBubble !== true ? element.parentElement : null;
  }
};
const processWindowEvent = (ev) => {
  broadcast("-window", ev, camelToKebab(ev.type));
};
const processReadyStateChange = () => {
  const readyState = doc.readyState;
  if (!hasInitialized && (readyState == "interactive" || readyState == "complete")) {
    roots.forEach(findShadowRoots);
    hasInitialized = 1;
    emitEvent("qinit");
    const riC = win.requestIdleCallback ?? win.setTimeout;
    riC.bind(win)(() => emitEvent("qidle"));
    if (events.has("qvisible")) {
      const results = querySelectorAll("[on\\\\:qvisible]");
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            dispatch(entry.target, "", createEvent("qvisible", entry));
          }
        }
      });
      results.forEach((el) => observer.observe(el));
    }
  }
};
const addEventListener = (el, eventName, handler, capture = false) => {
  el.addEventListener(eventName, handler, { capture, passive: false });
};
const processEventOrNode = (...eventNames) => {
  for (const eventNameOrNode of eventNames) {
    if (typeof eventNameOrNode === "string") {
      if (!events.has(eventNameOrNode)) {
        roots.forEach(
          (root) => addEventListener(root, eventNameOrNode, processDocumentEvent, true)
        );
        addEventListener(win, eventNameOrNode, processWindowEvent, true);
        events.add(eventNameOrNode);
      }
    } else {
      if (!roots.has(eventNameOrNode)) {
        events.forEach(
          (eventName) => addEventListener(eventNameOrNode, eventName, processDocumentEvent, true)
        );
        roots.add(eventNameOrNode);
      }
    }
  }
};
if (!("__q_context__" in doc)) {
  doc.__q_context__ = 0;
  const qwikevents = win.qwikevents;
  if (qwikevents) {
    if (Array.isArray(qwikevents)) {
      processEventOrNode(...qwikevents);
    } else {
      processEventOrNode("click", "input");
    }
  }
  win.qwikevents = {
    events,
    roots,
    push: processEventOrNode
  };
  addEventListener(doc, "readystatechange", processReadyStateChange);
  processReadyStateChange();
}`;function Ct(t={}){return t.debug?Pt:kt}function Z(){if(typeof performance>"u")return()=>0;const t=performance.now();return()=>(performance.now()-t)/1e6}function xt(t){let e=t.base;return typeof t.base=="function"&&(e=t.base(t)),typeof e=="string"?(e.endsWith("/")||(e+="/"),e):"/build/"}var It="<!DOCTYPE html>";async function Lt(t,e){var ie,le;let n=e.stream,o=0,r=0,s=0,i=0,a="",l;const f=((ie=e.streaming)==null?void 0:ie.inOrder)??{strategy:"auto",maximunInitialChunk:5e4,maximunChunk:3e4},c=e.containerTagName??"html",u=e.containerAttributes??{},d=n,v=Z(),p=xt(e),m=Dt(e.manifest),g=(le=e.serverData)==null?void 0:le.nonce;function q(){a&&(d.write(a),a="",o=0,s++,s===1&&(i=v()))}function L(h){const _=h.length;o+=_,r+=_,a+=h}switch(f.strategy){case"disabled":n={write:L};break;case"direct":n=d;break;case"auto":let h=0,_=!1;const ce=f.maximunChunk??0,Y=f.maximunInitialChunk??0;n={write(j){j==="<!--qkssr-f-->"?_||(_=!0):j==="<!--qkssr-pu-->"?h++:j==="<!--qkssr-po-->"?h--:L(j),h===0&&(_||o>=(s===0?Y:ce))&&(_=!1,q())}};break}c==="html"?n.write(It):n.write("<!--cq-->"),m||console.warn("Missing client manifest, loading symbols in the client might 404. Please ensure the client build has run and generated the manifest for the server build."),await nt(e,m);const b=m==null?void 0:m.manifest.injections,C=b?b.map(h=>y(h.tag,h.attributes??{})):[];let $=e.qwikLoader?typeof e.qwikLoader=="object"?e.qwikLoader.include==="never"?2:0:e.qwikLoader==="inline"?1:e.qwikLoader==="never"?2:0:0;const A=m==null?void 0:m.manifest.qwikLoader;if($===0&&!A&&($=1),$===0)C.unshift(y("link",{rel:"modulepreload",href:`${p}${A}`,nonce:g}),y("script",{type:"module",async:!0,src:`${p}${A}`,nonce:g}));else if($===1){const h=Ct({debug:e.debug});C.unshift(y("script",{id:"qwikloader",type:"module",async:!0,nonce:g,dangerouslySetInnerHTML:h}))}qt(p,m,e.preloader,C,g);const V=Z(),K=[];let B=0,x=0;await Le(t,{stream:n,containerTagName:c,containerAttributes:u,serverData:e.serverData,base:p,beforeContent:C,beforeClose:async(h,_,ce,Y)=>{B=V();const j=Z();l=await De(h,_,void 0,Y);const D=[];$t(p,l,e,m,D);const Ie=JSON.stringify(l.state,void 0,void 0);if(D.push(y("script",{type:"qwik/json",dangerouslySetInnerHTML:Rt(Ie),nonce:g})),l.funcs.length>0){const R=u[rt];D.push(y("script",{"q:func":"qwik/json",dangerouslySetInnerHTML:Bt(R,l.funcs),nonce:g}))}const ue=Array.from(_.$events$,R=>JSON.stringify(R));if(ue.length>0){const R=`(window.qwikevents||(window.qwikevents=[])).push(${ue.join(",")})`;D.push(y("script",{dangerouslySetInnerHTML:R,nonce:g}))}return Nt(K,h),x=j(),y(J,{children:D})},manifestHash:(m==null?void 0:m.manifest.manifestHash)||"dev"+jt()}),c!=="html"&&n.write("<!--/cq-->"),q();const z=l.resources.some(h=>h._cache!==1/0);return{prefetchResources:void 0,snapshotResult:l,flushes:s,manifest:m==null?void 0:m.manifest,size:r,isStatic:!z,timing:{render:B,snapshot:x,firstFlush:i}}}function jt(){return Math.random().toString(36).slice(2)}function Dt(t){const e=t?{...de,...t}:de;if(!e||"mapper"in e)return e;if(e.mapping){const n={};return Object.entries(e.mapping).forEach(([o,r])=>{n[F(o)]=[o,r]}),{mapper:n,manifest:e,injections:e.injections||[]}}}var Rt=t=>t.replace(/<(\/?script)/gi,"\\x3C$1");function Nt(t,e){var n;for(const o of e){const r=(n=o.$componentQrl$)==null?void 0:n.getSymbol();r&&!t.includes(r)&&t.push(r)}}var At='document["qFuncs_HASH"]=';function Bt(t,e){return At.replace("HASH",t)+`[${e.join(`,
`)}]`}const Tt=P("qc-s"),Qt=P("qc-c"),ke=P("qc-ic"),Pe=P("qc-h"),Ce=P("qc-l"),Ot=P("qc-n"),Ut=P("qc-a"),Ft=P("qc-p"),Ht=Fe(He("s_NyQXsb0dpgE")),Wt=()=>{if(!se("containerAttributes"))throw new Error("PrefetchServiceWorker component must be rendered on the server.");Ne();const e=ae(ke);if(e.value&&e.value.length>0){const n=e.value.length;let o=null;for(let r=n-1;r>=0;r--)e.value[r].default&&(o=k(e.value[r].default,{children:o},1,"H7_0"));return k(J,{children:[o,w("script",{"document:onQCInit$":Ht,"document:onQInit$":Ae(()=>{((r,s)=>{var i;if(!r._qcs&&s.scrollRestoration==="manual"){r._qcs=!0;const a=(i=s.state)==null?void 0:i._qCityScroll;a&&r.scrollTo(a.x,a.y),document.dispatchEvent(new Event("qcinit"))}})(window,history)},'()=>{((w,h)=>{if(!w._qcs&&h.scrollRestoration==="manual"){w._qcs=true;const s=h.state?._qCityScroll;if(s){w.scrollTo(s.x,s.y);}document.dispatchEvent(new Event("qcinit"));}})(window,history);}')},null,null,2,"H7_1")]},1,"H7_2")}return Be},Jt=G(E(Wt,"s_lWPPfVg8meQ")),Gt=(t,e)=>new URL(t,e.href),he=(t,e)=>t.origin===e.origin,be=t=>t.endsWith("/")?t:t+"/",Vt=({pathname:t},{pathname:e})=>{const n=Math.abs(t.length-e.length);return n===0?t===e:n===1&&be(t)===be(e)},Kt=(t,e)=>t.search===e.search,W=(t,e)=>Kt(t,e)&&Vt(t,e),zt=t=>t&&typeof t.then=="function",Yt=(t,e,n,o)=>{const r=xe(),i={head:r,withLocale:a=>fe(o,a),resolveValue:a=>{const l=a.__id;if(a.__brand==="server_loader"&&!(l in t.loaders))throw new Error("You can not get the returned data of a loader that has not been executed for this request.");const f=t.loaders[l];if(zt(f))throw new Error("Loaders returning a promise can not be resolved for the head function.");return f},...e};for(let a=n.length-1;a>=0;a--){const l=n[a]&&n[a].head;l&&(typeof l=="function"?ye(r,fe(o,()=>l(i))):typeof l=="object"&&ye(r,l))}return i.head},ye=(t,e)=>{typeof e.title=="string"&&(t.title=e.title),O(t.meta,e.meta),O(t.links,e.links),O(t.styles,e.styles),O(t.scripts,e.scripts),Object.assign(t.frontmatter,e.frontmatter)},O=(t,e)=>{if(Array.isArray(e))for(const n of e){if(typeof n.key=="string"){const o=t.findIndex(r=>r.key===n.key);if(o>-1){t[o]=n;continue}}t.push(n)}},xe=()=>({title:"",meta:[],links:[],styles:[],scripts:[],frontmatter:{}}),Xt=()=>ae(Pe),Zt=()=>ae(Ce),Mt=()=>ge(se("qwikcity")),ve={},U={navCount:0},en=":root{view-transition-name:none}",tn=t=>{},nn=async(t,e)=>{const[n,o,r,s]=_e(),{type:i="link",forceReload:a=t===void 0,replaceState:l=!1,scroll:f=!0}=typeof e=="object"?e:{forceReload:e};U.navCount++;const c=r.value.dest,u=t===void 0?c:typeof t=="number"?t:Gt(t,s.url);if(ve.$cbs$&&(a||typeof u=="number"||!W(u,c)||!he(u,c))){const d=U.navCount,v=await Promise.all([...ve.$cbs$.values()].map(p=>p(u)));if(d!==U.navCount||v.some(Boolean)){d===U.navCount&&i==="popstate"&&history.pushState(null,"",c);return}}if(typeof u!="number"&&he(u,c)){if(!a&&W(u,c)){if(u.href!==s.url.href){const d=new URL(u.href);r.value.dest=d,s.url=d}return}return r.value={type:i,dest:u,forceReload:a,replaceState:l,scroll:f},n.value=void 0,s.isNavigating=!0,new Promise(d=>{o.r=d})}},rn=({track:t})=>{const[e,n,o,r,s,i,a,l,f,c,u]=_e();async function d(){const p=t(c),m=t(e),g=We(""),q=u.url,L=m?"form":p.type;p.replaceState;let b,C,$=null;if(b=new URL(p.dest,u.url),$=s.loadedRoute,C=s.response,$){const[A,V,K,B]=$,x=K,z=x[x.length-1];p.dest.search&&W(b,q)&&(b.search=p.dest.search),W(b,q)||(u.prevUrl=q),u.url=b,u.params={...V},c.untrackedValue={type:L,dest:b};const I=Yt(C,u,x,g);n.headings=z.headings,n.menu=B,o.value=ge(x),r.links=I.links,r.meta=I.meta,r.styles=I.styles,r.scripts=I.scripts,r.title=I.title,r.frontmatter=I.frontmatter}}return d()},on=t=>{Te(E(en,"s_0sS9hW4hJ18"));const e=Mt();if(!(e!=null&&e.params))throw new Error("Missing Qwik City Env Data for help visit https://github.com/QwikDev/qwik/issues/6237");const n=se("url");if(!n)throw new Error("Missing Qwik URL Env Data");if(e.ev.originalUrl.pathname!==e.ev.url.pathname)throw new Error('enableRequestRewrite is an experimental feature and is not enabled. Please enable the feature flag by adding `experimental: ["enableRequestRewrite"]` to your qwikVite plugin options.');const o=new URL(n),r=T({url:o,params:e.params,isNavigating:!1,prevUrl:void 0},{deep:!1}),s={},i=Qe(T(e.response.loaders,{deep:!1})),a=X({type:"initial",dest:o,forceReload:!1,replaceState:!1,scroll:!0}),l=T(xe),f=T({headings:void 0,menu:void 0}),c=X(),u=e.response.action,d=u?e.response.loaders[u]:void 0,v=X(d?{id:u,data:e.response.formData,output:{result:d,status:e.response.status}}:void 0),p=E(tn,"s_ReZ5xfGky9k"),m=E(nn,"s_pOYR17GLCWc",[v,s,a,r]);return S(Qt,f),S(ke,c),S(Pe,l),S(Ce,r),S(Ot,m),S(Tt,i),S(Ut,v),S(Ft,p),Oe(E(rn,"s_5g1aPHRzx0E",[v,f,c,l,e,m,i,s,t,a,r])),k(Ue,null,3,"H7_3")},sn=G(E(on,"s_EuYxp01T0I0")),an=()=>{const t=Xt(),e=Zt();return k(J,{children:[w("title",null,null,t.title,1,null),w("link",null,{rel:"canonical",href:Je(n=>n.url.href,[e],"p0.url.href")},null,3,null),w("meta",null,{name:"viewport",content:"width=device-width, initial-scale=1.0"},null,3,null),w("link",null,{rel:"icon",type:"image/svg+xml",href:"/favicon.svg"},null,3,null),t.meta.map(n=>Q("meta",{...n},null,0,n.key)),t.links.map(n=>Q("link",{...n},null,0,n.key)),t.styles.map(n=>Q("style",{...n.props,get dangerouslySetInnerHTML(){return n.style},dangerouslySetInnerHTML:me(n,"style")},null,0,n.key)),t.scripts.map(n=>Q("script",{...n.props,get dangerouslySetInnerHTML(){return n.script},dangerouslySetInnerHTML:me(n,"script")},null,0,n.key))]},1,"z6_0")},ln=G(E(an,"s_KV06biUefC0")),cn=()=>k(sn,{children:[w("head",null,null,[w("meta",null,{charset:"utf-8"},null,3,null),w("link",null,{rel:"manifest",href:"/manifest.json"},null,3,null),k(ln,null,3,"03_0")],1,null),w("body",null,{lang:"en"},k(Jt,null,3,"03_1"),1,null)]},1,"03_2"),un=G(E(cn,"s_WqFKADxlQpI"));function mn(t){return Lt(k(un,null,3,"Wn_0"),{...t,containerAttributes:{lang:"en-us",...t.containerAttributes}})}export{mn as default};
