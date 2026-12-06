const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./external-fixes-Cjv8Ouuu-CUq6GqXt-BkW4fTuT.js","./info-DTt110eo-XTRFyYoy-CDFtcf8r.js"])))=>i.map(i=>d[i]);
import{_ as bo}from"./preload-helper-PPVm8Dsz.js";import{F as G,v as fo,m as I,w as ao,x as uo}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import{b as Wn,I as Rn,a as Dn,c as jn,d as $n,e as Vn,f as Hn,h as Yn,j as Zn,y as Xn,g as Jn,k as Qn,i as En,z as Kn,l as oe,n as ne,p as ee,o as te,A as re,s as ae,q as le,r as ie,t as ce,B as de,u as se}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";var W={};const R=["development","production","test"],ko=o=>{try{if(!R.includes(o))throw new Error(`Invalid NODE_ENV value: ${o}. Expected one of ${R.join(", ")}.`)}catch{}},mo=()=>{try{return typeof process<"u"&&W?"production":void 0}catch{return}},vo=()=>{const o=mo();return o&&R.includes(o)?o:"production"};ko(vo());var N={exports:{}},ho=N.exports,Y;function _o(){return Y||(Y=1,(function(o){(function(a,e){o.exports?o.exports=e():a.log=e()})(ho,function(){var a=function(){},e="undefined",r=typeof window!==e&&typeof window.navigator!==e&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],c={},d=null;function _(m,p){var s=m[p];if(typeof s.bind=="function")return s.bind(m);try{return Function.prototype.bind.call(s,m)}catch{return function(){return Function.prototype.apply.apply(s,[m,arguments])}}}function T(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function y(m){return m==="debug"&&(m="log"),typeof console===e?!1:m==="trace"&&r?T:console[m]!==void 0?_(console,m):console.log!==void 0?_(console,"log"):a}function B(){for(var m=this.getLevel(),p=0;p<i.length;p++){var s=i[p];this[s]=p<m?a:this.methodFactory(s,m,this.name)}if(this.log=this.debug,typeof console===e&&m<this.levels.SILENT)return"No console available for logging"}function M(m){return function(){typeof console!==e&&(B.call(this),this[m].apply(this,arguments))}}function g(m,p,s){return y(m)||M.apply(this,arguments)}function O(m,p){var s=this,n,t,u,b="loglevel";typeof m=="string"?b+=":"+m:typeof m=="symbol"&&(b=void 0);function k(v){var w=(i[v]||"silent").toUpperCase();if(!(typeof window===e||!b)){try{window.localStorage[b]=w;return}catch{}try{window.document.cookie=encodeURIComponent(b)+"="+w+";"}catch{}}}function h(){var v;if(!(typeof window===e||!b)){try{v=window.localStorage[b]}catch{}if(typeof v===e)try{var w=window.document.cookie,L=encodeURIComponent(b),H=w.indexOf(L+"=");H!==-1&&(v=/^([^;]+)/.exec(w.slice(H+L.length+1))[1])}catch{}return s.levels[v]===void 0&&(v=void 0),v}}function S(){if(!(typeof window===e||!b)){try{window.localStorage.removeItem(b)}catch{}try{window.document.cookie=encodeURIComponent(b)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function C(v){var w=v;if(typeof w=="string"&&s.levels[w.toUpperCase()]!==void 0&&(w=s.levels[w.toUpperCase()]),typeof w=="number"&&w>=0&&w<=s.levels.SILENT)return w;throw new TypeError("log.setLevel() called with invalid level: "+v)}s.name=m,s.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},s.methodFactory=p||g,s.getLevel=function(){return u??t??n},s.setLevel=function(v,w){return u=C(v),w!==!1&&k(u),B.call(s)},s.setDefaultLevel=function(v){t=C(v),h()||s.setLevel(v,!1)},s.resetLevel=function(){u=null,S(),B.call(s)},s.enableAll=function(v){s.setLevel(s.levels.TRACE,v)},s.disableAll=function(v){s.setLevel(s.levels.SILENT,v)},s.rebuild=function(){if(d!==s&&(n=C(d.getLevel())),B.call(s),d===s)for(var v in c)c[v].rebuild()},n=C(d?d.getLevel():"WARN");var V=h();V!=null&&(u=C(V)),B.call(s)}d=new O,d.getLogger=function(p){if(typeof p!="symbol"&&typeof p!="string"||p==="")throw new TypeError("You must supply a name when creating a logger.");var s=c[p];return s||(s=c[p]=new O(p,d.methodFactory)),s};var P=typeof window!==e?window.log:void 0;return d.noConflict=function(){return typeof window!==e&&window.log===d&&(window.log=P),d},d.getLoggers=function(){return c},d.default=d,d})})(N)),N.exports}_o();const po=(o,a)=>e=>e(o,a),go=(o,a,e)=>r=>r(o,a,{append:!1},e),xo=()=>{const o=typeof process<"u"&&W?W:{},a=o.NODE_ENV==="test",e="VITEST"in o,r="JEST_WORKER_ID"in o,i="PLAYWRIGHT_TEST_BASE_URL"in o,c=o.CI==="true",d=o.TEST==="true"||o.IS_TEST==="true",_=typeof navigator<"u"&&navigator.webdriver===!0,T=typeof navigator<"u"&&/playwright|puppeteer|webdriver|selenium|testcafe/i.test(navigator.userAgent);return a||e||r||i||c||d||_||T},z={A11yUi:{CSS_STYLE_CACHE:new Map,FEATURES:{},IS_TEST_ENVIRONMENT:xo(),PERFORMANCE_MEASURES:new Map,STYLING_TASK_QUEUE:new Map,THEMES:new Map,THEME_FEATURES:{},showAverageTimes:()=>{const o={};for(const[e,r]of z.A11yUi.PERFORMANCE_MEASURES.entries())o[e]=[r.totalTime/r.count,r.count];const a=Object.entries(o).sort((e,r)=>r[1][0]-e[1][0]);return console.table(Object.fromEntries(a.map(([e,[r,i]])=>[e,{"avg (ms)":parseFloat(r.toFixed(2)),count:i}]))),o}}},lo=new Set,Z=new Map,yo=/--[^;]+/g,wo=/:/,zo=typeof MutationObserver<"u";let io=()=>{};const To=(o,a)=>{let e=a.match(yo);if(Array.isArray(e)){e=e.filter(i=>wo.test(i));const r=document.createElement("style");r.innerHTML=`.${o} {${e.join(";")}}`,document.querySelector("head")?.appendChild(r)}lo.add(o)},U=(o,a)=>{const e=z.A11yUi.THEMES.get(o);if(e instanceof Map){const r=e.get(a);if(r!==void 0)return r}return""},Bo=o=>{const a=o.firstChild;if(!(!(a instanceof HTMLStyleElement)||a.dataset.themingFallback!==void 0))for(const e of Array.from(o.childNodes))if(e instanceof HTMLStyleElement&&e.tagName==="STYLE"&&e.dataset.themingFallback===void 0)o.removeChild(e);else break},So=(o,a)=>{try{if(z.A11yUi.Theme?.mode==="ssr")throw new Error("SSR");const e=a.filter(r=>typeof r=="string"&&r.length>0).map(r=>{let i=Z.get(r);return i||(i=new CSSStyleSheet,i.replaceSync(r),Z.set(r,i)),i});o.adoptedStyleSheets=e}catch{for(let e=a.length-1;e>=0;e--){const r=a[e];if(typeof r!="string"||r.length===0)continue;const i=a.length-1-e,c=document.createElement("style");switch(c.dataset.themingFallback="",i){case 4:c.dataset.themingBaseA11y="";break;case 3:c.dataset.themingBaseGlobal="";break;case 2:c.dataset.themingBaseComponent="";break;case 1:c.dataset.themingCustomGlobal="";break;case 0:c.dataset.themingCustomComponent="";break;default:c.dataset.themingUnknown="";break}c.innerHTML=r,o.insertBefore(c,o.firstChild)}}},Ao=(o,a,e)=>{if(e===!1||e?.mode!=="before"&&e?.mode!=="after")return;const r=Array.from(o.childNodes).filter(c=>c instanceof HTMLStyleElement&&c.tagName==="STYLE");let i;try{i=Array.from(o.adoptedStyleSheets)}catch{i=[]}if(!(r.length===0&&i.length===0))if(e.mode==="before"){const c=[...i.map(d=>Array.from(d.cssRules).map(_=>_.cssText).join("")),...r.map(d=>d.innerHTML)];a.unshift(...c)}else r.forEach(c=>a.push(c.innerHTML)),i.forEach(c=>a.push(Array.from(c.cssRules).map(d=>d.cssText).join("")))},Fo=(o,a,e)=>{const r=a.name||"default";let i;try{if(o.shadowRoot===null)throw new Error("ShadowRoot is null");i=o.shadowRoot}catch{i=o}const c=z.A11yUi.CSS_STYLE_CACHE.get(r)?.get(o.tagName);if(c)X(o,i,c,e);else{const d=U(r,"PROPERTIES"),_=U(r,"GLOBAL"),T=U(r,o.tagName);lo.has(r)===!1&&To(r,_);const y=[d,_,T];if(Ao(i,y,a.encroachCss),a.cache===!0){let B=z.A11yUi.CSS_STYLE_CACHE.get(r);B||(B=new Map,z.A11yUi.CSS_STYLE_CACHE.set(r,B)),B.set(o.tagName,y)}X(o,i,y,e)}},X=(o,a,e,r)=>{const i=z.A11yUi.Theme?.loglevel==="debug",c=i?performance.now():0;if(Bo(a),So(a,e),Lo(o),requestAnimationFrame(r),i){const d=performance.now()-c,_=z.A11yUi.PERFORMANCE_MEASURES.get(o.tagName);_?(_.count+=1,_.totalTime+=d):z.A11yUi.PERFORMANCE_MEASURES.set(o.tagName,{count:1,totalTime:d})}},qo=o=>{const a=z.A11yUi.STYLING_TASK_QUEUE.get(o);if(a){const{resetCss:e,themeDetails:r}=a;Fo(o,r,e)}},Co={attributes:!0,attributeFilter:[],childList:!1,subtree:!1},Oo=zo?new MutationObserver((o,a)=>{const e=[];for(const r of o){const i=r.target;i.classList.contains("hydrated")&&z.A11yUi.STYLING_TASK_QUEUE.has(i)&&(qo(i),e.push(i))}for(const r of e)a.observe(r,Co)}):null;Oo&&(io=()=>{});const Lo=o=>{z.A11yUi.STYLING_TASK_QUEUE.delete(o),io()};class No{Prefix;Key;Tag;createTheme=(a,e,r)=>go(a,e,r);createTranslation=(a,e)=>po(a,e);constructor(a,e,r){this.Prefix=a,this.Key=Object.getOwnPropertyNames(e),this.Tag=Object.getOwnPropertyNames(r)}}const q=(o,a)=>{var e,r,i;const c=(e=(i=globalThis).KoliBriGlobals)!==null&&e!==void 0?e:i.KoliBriGlobals={};return(r=c[o])!==null&&r!==void 0||(c[o]=a()),c[o]};q("i18n",()=>({}));const Mo=()=>{z.A11yUi=q("themes",()=>z.A11yUi)};q("tag-transformer",()=>({}));q("bootstrap",()=>({}));Mo();q("location",()=>({subscribers:[]}));var J;(function(o){o.blur="blur",o.cancel="cancel",o.change="change",o.changeHeaderCells="changeheadercells",o.changePage="changepage",o.changePageSize="changepagesize",o.click="click",o.close="close",o.create="create",o.error="error",o.focus="focus",o.input="input",o.keydown="keydown",o.load="load",o.mousedown="mousedown",o.reset="reset",o.select="select",o.selectionChange="selectionchange",o.sortChange="sortchange",o.sort="sort",o.submit="submit",o.toggle="toggle"})(J||(J={}));q("tooltips",()=>({open:0}));var F={exports:{}},Q;function Po(){if(Q)return F.exports;Q=1,F.exports=o,F.exports.arr=o,F.exports.obj=a,F.exports.css=e,F.exports.hex=r,F.exports.num=i;function o(n){var t=c(n);return t.length==3?t.concat(255):(t[3]=Math.round(t[3]),t)}function a(n){var t=c(n);return{r:t[0],g:t[1],b:t[2],a:t.length==3?255:Math.round(t[3])}}function e(n){var t=c(n);return t.length==3&&t.push(255),t[3]==255?"rgb("+t[0]+", "+t[1]+", "+t[2]+")":t[3]==0?"rgba("+t[0]+", "+t[1]+", "+t[2]+", 0)":"rgba("+t[0]+", "+t[1]+", "+t[2]+", "+String(t[3]/255).substr(1)+")"}function r(n){var h=c(n);h.length==3&&h.push(255);var t=h[3]==255,u=d(h[0]),b=d(h[1]),k=d(h[2]),h=d(Math.round(h[3])),S=_(u,b,k,h);return t?S?"#"+u.charAt(0)+b.charAt(0)+k.charAt(0):"#"+u+b+k:S?"#"+u.charAt(0)+b.charAt(0)+k.charAt(0)+h.charAt(0):"#"+u+b+k+h}function i(n){var t=c(n);return t.length==3?t.push(255):t[3]=Math.round(t[3]),(t[3]<<24>>>0|t[0]<<16|t[1]<<8|t[2])>>>0}function c(n){return typeof n=="string"?(n=n.toLowerCase(),T(n)||B(n)||M(n)||p(n)||s(n)||[0,0,0,255]):O(n)||P(n)||m(n)||[0,0,0,255]}function d(n){var t=n.toString(16);return t.length==1?"0"+t:t}function _(n,t,u,b){var k=["ff","00","11","22","33","44","55","66","77","88","99","aa","bb","cc","dd","ee"];return k.indexOf(n)!=-1&&k.indexOf(t)!=-1&&k.indexOf(u)!=-1&&k.indexOf(b)!=-1}function T(n){if(n=="red")return[255,0,0];if(n=="green")return[0,255,0];if(n=="blue")return[0,0,255];if(n=="black")return[0,0,0];if(n=="white")return[255,255,255];if(n=="cyan")return[0,255,255];if(n=="gray")return[128,128,128];if(n=="grey")return[128,128,128];if(n=="magenta")return[255,0,255];if(n=="pink")return[255,0,255];if(n=="yellow")return[255,255,0]}function y(n){return n.length==1?parseInt(n+n,16):parseInt(n,16)}function B(n){var t=n.replace(/^#/,""),u=t.length;if(u==3||u==4){var b=y(t[0]),k=y(t[1]),h=y(t[2]),S=u==3?255:y(t[3]);return isNaN(b)||isNaN(k)||isNaN(h)||isNaN(S)?void 0:[b,k,h,S]}}function M(n){var t=n.replace(/^#/,""),u=t.length;if(u==6||u==8){var b=y(t.slice(0,2)),k=y(t.slice(2,4)),h=y(t.slice(4,6)),S=u==6?255:y(t.slice(6,8));return isNaN(b)||isNaN(k)||isNaN(h)||isNaN(S)?void 0:[b,k,h,S]}}function g(n,t){return typeof n!="number"||t===!0&&Math.floor(n)!==n?-1:n>=0&&n<=255?n:-1}function O(n){if(Object.prototype.toString.call(n)==="[object Object]"&&Object.getPrototypeOf(n)===Object.getPrototypeOf({})){var t=g(n.r!=null?n.r:n.red!=null?n.red:0,!0),u=g(n.g!=null?n.g:n.green!=null?n.green:0,!0),b=g(n.b!=null?n.b:n.blue!=null?n.blue:0,!0),k=g(n.a!=null?n.a:n.alpha!=null?n.alpha:255,!0);if(t!=-1&&u!=-1&&b!=-1&&k!=-1)return[t,u,b,k]}}function P(n){if(Array.isArray(n)&&(n.length==3||n.length==4)){var t=g(n[0],!0),u=g(n[1],!0),b=g(n[2],!0),k=g(n[3]!=null?n[3]:255,!0);if(t!=-1&&u!=-1&&b!=-1&&k!=-1)return[t,u,b,k]}}function m(n){if(typeof n=="number"&&Math.floor(n)==n&&n<=4294967295&&n>=0){var t=n>>24&255,u=n>>16&255,b=n>>8&255,k=n&255;return[u,b,k,t]}}function p(n){if(n.substr(0,4)=="rgb("){n=n.match(/^rgb\(([^)]+)\)/)[1];var t=n.split(/ *, */).map(Number),u=g(t[0],!0),b=g(t[1],!0),k=g(t[2],!0);if(u!=-1&&b!=-1&&k!=-1)return[u,b,k,255]}}function s(n){if(n.substr(0,5)=="rgba("){n=n.match(/^rgba\(([^)]+)\)/)[1];var t=n.split(/ *, */).map(Number),u=g(t[0],!0),b=g(t[1],!0),k=g(t[2],!0),h=g(t[3]*255);if(u!=-1&&b!=-1&&k!=-1&&h!=-1)return[u,b,k,h]}}return F.exports}Po();var D;(function(o){o[o["action-done"]=0]="action-done",o[o["action-running"]=1]="action-running",o[o["avatar-alt"]=2]="avatar-alt",o[o["character-counter-current"]=3]="character-counter-current",o[o["character-counter-current-of-max"]=4]="character-counter-current-of-max",o[o["character-counter-current-of-max-aria"]=5]="character-counter-current-of-max-aria",o[o["character-counter-max-aria"]=6]="character-counter-max-aria",o[o["character-limit-exceeded"]=7]="character-limit-exceeded",o[o["character-limit-hint"]=8]="character-limit-hint",o[o["character-limit-remaining"]=9]="character-limit-remaining",o[o["clear-search"]=10]="clear-search",o[o.close=11]="close",o[o["close-alert"]=12]="close-alert",o[o["data-browse-text"]=13]="data-browse-text",o[o["delete-selection"]=14]="delete-selection",o[o["entries-per-site"]=15]="entries-per-site",o[o.error=16]="error",o[o["error-list"]=17]="error-list",o[o["error-list-message"]=18]="error-list-message",o[o["filename-text"]=19]="filename-text",o[o["form-description"]=20]="form-description",o[o["hide-password"]=21]="hide-password",o[o.info=22]="info",o[o["kolibri-logo"]=23]="kolibri-logo",o[o["live-value"]=24]="live-value",o[o["live-value-bounded"]=25]="live-value-bounded",o[o.message=26]="message",o[o["meter-state-critical"]=27]="meter-state-critical",o[o["meter-state-optimum"]=28]="meter-state-optimum",o[o["meter-state-suboptimal"]=29]="meter-state-suboptimal",o[o["nav-maximize"]=30]="nav-maximize",o[o["nav-minimize"]=31]="nav-minimize",o[o.new=32]="new",o[o["no-entries"]=33]="no-entries",o[o["no-results-message"]=34]="no-results-message",o[o["open-link-in-tab"]=35]="open-link-in-tab",o[o.page=36]="page",o[o["page-back"]=37]="page-back",o[o["page-first"]=38]="page-first",o[o["page-last"]=39]="page-last",o[o["page-next"]=40]="page-next",o[o.pagination=41]="pagination",o[o["pagination-position-bottom"]=42]="pagination-position-bottom",o[o["pagination-position-top"]=43]="pagination-position-top",o[o.progress=44]="progress",o[o.readonly=45]="readonly",o[o["show-password"]=46]="show-password",o[o["show-suggestions"]=47]="show-suggestions",o[o.sort=48]="sort",o[o["split-button-dropdown-label-open"]=49]="split-button-dropdown-label-open",o[o.success=50]="success",o[o["table-data-loading"]=51]="table-data-loading",o[o["table-data-loaded"]=52]="table-data-loaded",o[o["table-pagination-label"]=53]="table-pagination-label",o[o["table-selection"]=54]="table-selection",o[o["table-selection-all"]=55]="table-selection-all",o[o["table-selection-indeterminate"]=56]="table-selection-indeterminate",o[o["table-selection-none"]=57]="table-selection-none",o[o["table-settings"]=58]="table-settings",o[o["table-settings-apply"]=59]="table-settings-apply",o[o["table-settings-cancel"]=60]="table-settings-cancel",o[o["table-settings-column-hidable"]=61]="table-settings-column-hidable",o[o["table-settings-column-not-hidable"]=62]="table-settings-column-not-hidable",o[o["table-settings-column-width"]=63]="table-settings-column-width",o[o["table-settings-error-all-invisible"]=64]="table-settings-error-all-invisible",o[o["table-settings-move-down"]=65]="table-settings-move-down",o[o["table-settings-move-up"]=66]="table-settings-move-up",o[o["table-settings-not-move"]=67]="table-settings-not-move",o[o["table-sort-order"]=68]="table-sort-order",o[o["table-visible-range"]=69]="table-visible-range",o[o.version=70]="version",o[o.warning=71]="warning"})(D||(D={}));var j;(function(o){o[o.abbr=0]="abbr",o[o.accordion=1]="accordion",o[o.alert=2]="alert",o[o.avatar=3]="avatar",o[o.badge=4]="badge",o[o.breadcrumb=5]="breadcrumb",o[o.button=6]="button",o[o["button-link"]=7]="button-link",o[o.card=8]="card",o[o.combobox=9]="combobox",o[o.details=10]="details",o[o.dialog=11]="dialog",o[o.drawer=12]="drawer",o[o.form=13]="form",o[o.heading=14]="heading",o[o.icon=15]="icon",o[o.image=16]="image",o[o["input-checkbox"]=17]="input-checkbox",o[o["input-color"]=18]="input-color",o[o["input-date"]=19]="input-date",o[o["input-email"]=20]="input-email",o[o["input-file"]=21]="input-file",o[o["input-number"]=22]="input-number",o[o["input-password"]=23]="input-password",o[o["input-radio"]=24]="input-radio",o[o["input-range"]=25]="input-range",o[o["input-text"]=26]="input-text",o[o.kolibri=27]="kolibri",o[o.link=28]="link",o[o["link-button"]=29]="link-button",o[o.logo=30]="logo",o[o.meter=31]="meter",o[o.modal=32]="modal",o[o.nav=33]="nav",o[o.pagination=34]="pagination",o[o["popover-button"]=35]="popover-button",o[o.progress=36]="progress",o[o.quote=37]="quote",o[o.select=38]="select",o[o["single-select"]=39]="single-select",o[o["skip-nav"]=40]="skip-nav",o[o.spin=41]="spin",o[o["split-button"]=42]="split-button",o[o.symbol=43]="symbol",o[o.table=44]="table",o[o["table-stateful"]=45]="table-stateful",o[o["table-stateless"]=46]="table-stateless",o[o.tabs=47]="tabs",o[o.textarea=48]="textarea",o[o.toolbar=49]="toolbar",o[o.tooltip=50]="tooltip",o[o.tree=51]="tree",o[o["tree-item"]=52]="tree-item",o[o.version=53]="version"})(j||(j={}));const Io=new No("kol",D,j);var x;(function(o){o["Die Bundesregierung"]="BReg",o["Bundesministerium der Finanzen"]="BMF",o["Bundesministerium des Innern, für Bau und Heimat"]="BMI",o["Auswärtiges Amt"]="AA",o["Bundesministerium für Wirtschaft und Energie"]="BMWi",o["Bundesministerium der Justiz und für Verbraucherschutz"]="BMJV",o["Bundesministerium für Arbeit und Soziales"]="BMAS",o["Bundesministerium der Verteidigung"]="BMVg",o["Bundesministerium für Ernährung und Landwirtschaft"]="BMEL",o["Bundesministerium für Familie, Senioren, Frauen und Jugend"]="BMFSFJ",o["Bundesministerium für Gesundheit"]="BMG",o["Bundesministerium für Verkehr und digitale Infrastruktur"]="BMVI",o["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"]="BMU",o["Bundesministerium für Bildung und Forschung"]="BMBF",o["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"]="BMZ"})(x||(x={}));var f;(function(o){o["Beschaffungsamt des Bundesministeriums des Innern"]="BeschA",o["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"]="BAAINBw",o["Bundesamt für äußere Restitutionen"]="BAR",o["Bundesamt für Bauwesen und Raumordnung"]="BBR",o["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"]="BBK",o["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"]="BAFzA",o["Bundesamt für Güterverkehr"]="BAG",o["Bundesamt für Justiz"]="BfJ",o["Bundesamt für Kartographie und Geodäsie"]="BKG",o["Bundesamt für kerntechnische Entsorgungssicherheit"]="BASE",o["Bundesamt für Migration und Flüchtlinge"]="BAMF",o["Bundesamt für Sicherheit in der Informationstechnik"]="BSI",o["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"]="BVL",o["Bundesamt für Verfassungsschutz"]="BfV",o["Bundesamt für Wirtschaft und Ausfuhrkontrolle"]="BAFA",o["Bundesamt für zentrale Dienste und offene Vermögensfragen"]="BADV",o["Bundesanstalt für Verwaltungsdienstleistungen"]="BAV",o.Bundesarchiv="BArch",o["Bundesaufsichtsamt für Flugsicherung"]="BAF",o.Bundesausgleichsamt="BAA",o.Bundeskartellamt="BKartA",o.Bundeskriminalamt="BKA",o.Bundesnachrichtendienst="BND",o["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"]="BNetzA",o.Bundespolizeipräsidium="BPOLP",o["Bundesprüfstelle für jugendgefährdende Medien"]="BPjM",o.Bundessortenamt="BSA",o.Bundessprachenamt="BSprA",o["Bundesamt für Soziale Sicherung"]="BAS",o.Bundesverwaltungsamt="BVA",o["Bundeszentralamt für Steuern"]="BZSt",o["Deutsches Patent- und Markenamt"]="DPMA",o["Eisenbahn-Bundesamt"]="EBA",o.Generalzolldirektion="GZD",o["Militärischer Abschirmdienst"]="MAD",o["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"]="ZITiS"})(f||(f={}));var A;(function(o){o["Informationstechnikzentrum Bund"]="ITZBund",o["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"]="BDBOS",o["Bundesanstalt für Landwirtschaft und Ernährung"]="BLE",o["Bundesanstalt Technisches Hilfswerk"]="THW",o["Bundesinstitut für Arzneimittel und Medizinprodukte"]="BfArM",o["Bundesinstitut für Bevölkerungsforschung"]="BiB",o["Bundesinstitut für Sportwissenschaft"]="BISp"})(A||(A={}));const l=new Map;l.set(x["Die Bundesregierung"],["Die","Bundesregierung"]);l.set(x["Bundesministerium der Finanzen"],["Bundesministerium","der Finanzen"]);l.set(x["Bundesministerium des Innern, für Bau und Heimat"],["Bundesministerium","des Inneren, für Bau","und Heimat"]);l.set(x["Auswärtiges Amt"],["Auswärtiges Amt"]);l.set(x["Bundesministerium für Wirtschaft und Energie"],["Bundesministerium","für Wirtschaft","und Energie"]);l.set(x["Bundesministerium der Justiz und für Verbraucherschutz"],["Bundesministerium","der Justiz und","für Verbraucherschutz"]);l.set(x["Bundesministerium für Arbeit und Soziales"],["Bundesministerium","für Arbeit und Soziales"]);l.set(x["Bundesministerium der Verteidigung"],["Bundesministerium","der Verteidigung"]);l.set(x["Bundesministerium für Bildung und Forschung"],["Bundesministerium","für Bildung","und Forschung"]);l.set(x["Bundesministerium für Ernährung und Landwirtschaft"],["Bundesministerium","für Ernährung","und Landwirtschaft"]);l.set(x["Bundesministerium für Familie, Senioren, Frauen und Jugend"],["Bundesministerium","für Familie, Senioren, Frauen","und Jugend"]);l.set(x["Bundesministerium für Gesundheit"],["Bundesministerium","für Gesundheit"]);l.set(x["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"],["Bundesministerium","für Umwelt, Naturschutz","und nukleare Sicherheit"]);l.set(x["Bundesministerium für Verkehr und digitale Infrastruktur"],["Bundesministerium","für Verkehr und","digitale Infrastruktur"]);l.set(x["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"],["Bundesministerium","für wirtschaftliche Zusammenarbeit","und Entwicklung"]);l.set(f["Beschaffungsamt des Bundesministeriums des Innern"],["Beschaffungsamt","des Bundesministeriums","des Innern"]);l.set(f["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"],[]);l.set(f["Bundesamt für äußere Restitutionen"],[]);l.set(f["Bundesamt für Bauwesen und Raumordnung"],[]);l.set(f["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"],["Bundesamt","für Bevölkerungsschutz","und Katastrophenhilfe"]);l.set(f["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"],["Bundesamt","für Familie und","zivilgesellschaftliche Aufgaben"]);l.set(f["Bundesamt für Güterverkehr"],["Bundesamt","für Güterverkehr"]);l.set(f["Bundesamt für Justiz"],["Bundesamt für","Justiz"]);l.set(f["Bundesamt für Kartographie und Geodäsie"],["Bundesamt für","Kartographie und Geodäsie"]);l.set(f["Bundesamt für kerntechnische Entsorgungssicherheit"],["Bundesamt für","kerntechnische","Entsorgungssicherheit"]);l.set(f["Bundesamt für Migration und Flüchtlinge"],["Bundesamt","für Migration","und Flüchtlinge"]);l.set(f["Bundesamt für Sicherheit in der Informationstechnik"],["Bundesamt","für Sicherheit in der","Informationstechnik"]);l.set(f["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"],["Bundesamt für","Verbraucherschutz und","Lebensmittelsicherheit"]);l.set(f["Bundesamt für Verfassungsschutz"],["Bundesamt für","Verfassungsschutz"]);l.set(f["Bundesamt für Wirtschaft und Ausfuhrkontrolle"],["Bundesamt","für Wirtschaft","Ausfuhrkontrolle"]);l.set(f["Bundesamt für zentrale Dienste und offene Vermögensfragen"],["Bundesamt","für zentrale Dienste und","offene Vermögensfragen"]);l.set(f["Bundesanstalt für Verwaltungsdienstleistungen"],["Bundesanstalt","für Verwaltungsdienstleistungen"]);l.set(f.Bundesarchiv,["Das","Bundesarchiv"]);l.set(f["Bundesaufsichtsamt für Flugsicherung"],["Bundesaufsichtsamt","für Flugsicherung"]);l.set(f.Bundesausgleichsamt,["Bundesausgleichsamt"]);l.set(f.Bundeskartellamt,["Bundeskartellamt"]);l.set(f.Bundeskriminalamt,["Bundeskriminalamt"]);l.set(f.Bundesnachrichtendienst,["Bundesnachrichtendienst"]);l.set(f["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"],["Bundesnetzagentur"]);l.set(f.Bundespolizeipräsidium,["Bundespolizeipräsidium"]);l.set(f["Bundesprüfstelle für jugendgefährdende Medien"],["Bundesprüfstelle","für jugendgefährdende","Medien"]);l.set(f.Bundessortenamt,["Bundessortenamt"]);l.set(f.Bundessprachenamt,["Bundessprachenamt"]);l.set(f["Bundesamt für Soziale Sicherung"],["Bundesamt","für Soziale Sicherung"]);l.set(f.Bundesverwaltungsamt,["Bundesverwaltungsamt"]);l.set(f["Bundeszentralamt für Steuern"],["Bundeszentralamt","für Steuern"]);l.set(f["Deutsches Patent- und Markenamt"],["Deutsches","Patent- und Markenamt"]);l.set(f["Eisenbahn-Bundesamt"],["Eisenbahn-Bundesamt"]);l.set(f.Generalzolldirektion,["Generalzolldirektion"]);l.set(f["Militärischer Abschirmdienst"],["Bundesamt für den","Militärischen Abschirmdienst"]);l.set(f["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"],["Zentrale Stelle","für Informationstechnik","im Sicherheitsbereich"]);l.set(A["Informationstechnikzentrum Bund"],["Informations","Technik","Zentrum Bund"]);l.set(A["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"],["Bundesanstalt","für den Digitalfunk der Behörden und","Organisationen mit Sicherheitsaufgaben"]);l.set(A["Bundesanstalt für Landwirtschaft und Ernährung"],["Bundesanstalt für","Landwirtschaft und Ernährung"]);l.set(A["Bundesanstalt Technisches Hilfswerk"],["Bundesanstalt","Technisches Hilfswerk"]);l.set(A["Bundesinstitut für Arzneimittel und Medizinprodukte"],["Bundesinstitut","für Arzneimittel","und Medizinprodukte"]);l.set(A["Bundesinstitut für Bevölkerungsforschung"],["Bundesinstitut","für Bevölkerungsforschung"]);l.set(A["Bundesinstitut für Sportwissenschaft"],["Bundesinstitut","für Sportwissenschaft"]);var Uo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  abbr {
    text-decoration: none;
    border-bottom: dashed var(--color-text) calc(1 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Go=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-accordion {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised panel, like a card. Only the dark branch names a surface: painting the (identical)
     * white on the element in light mode changes what the blurred shadow above composites against,
     * which moves a handful of anti-aliased pixels along its edge.
     */
    background-color: var(--color-surface-raised);
    border-radius: var(--border-radius);
    display: grid;
    width: 100%;
    height: 100%;
    /* Belt and braces: the component already keeps a disabled summary from taking focus at all.
       The guard stays so no future focus path can draw a ring on a control that refuses input. */
  }
  .kol-accordion:not(.kol-accordion--disabled):focus-within {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-accordion__content {
    --kol-surface: var(--color-light);
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: 2.25em;
  }
  .kol-accordion__heading {
    display: flex;
    /* The row floor used to come from the a11y min-height of the inner button, which sat inside
       this border; the summary carries border and floor in one box, so the border is added
       back. The former \`to-rem(35.2)\` sat on the button wrapper and never bound. */
    min-height: calc(var(--a11y-min-size) + 1px);
    margin: 0;
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-bottom: 1px solid var(--color-mute-variant);
  }
  .kol-accordion__heading:not([aria-disabled=true]) {
    cursor: pointer;
  }
  .kol-accordion__heading {
    /* The ring is drawn by the block's \`:focus-within\` rule. */
  }
  .kol-accordion__heading:focus {
    outline: none;
  }
  .kol-accordion__heading .kol-span__container {
    display: flex;
    gap: 0.5em;
    font-size: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    line-height: 1.1;
  }
  .kol-accordion__heading .kol-icon {
    color: var(--color-primary);
  }
}`,Wo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Ro=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Badge theme styles for every shadow root that renders \`BadgeFC\` - \`kol-badge\` and \`kol-version\`.
 * Theme sheets are adopted per tag name, so a second consumer needs its own entry that includes
 * these rules (same pattern as \`kol-link\`).
 */
@layer kol-theme-component {
  .kol-badge {
    border-radius: var(--border-radius);
    font-style: normal;
  }
  .kol-badge--has-smart-button {
    align-items: center;
  }
  .kol-badge {
    /* \`kol-badge__smart-button\` sits on the \`.kol-button\` block itself. */
  }
  .kol-badge__smart-button {
    color: inherit;
    /* Box styles and hover belong to the interactive element: on the block the padding
       would stack on top of the inner button's a11y min-size and grow the badge. */
  }
  .kol-badge__smart-button .kol-button__interactive-element {
    padding: calc(3.2 * 1rem / var(--kolibri-root-font-size, 16));
    border-bottom-right-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-badge__smart-button .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-badge__smart-button .kol-button__text {
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-style: normal;
  }
  .kol-badge__label {
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-style: normal;
  }
  .kol-badge__label .kol-span__container {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Do=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-link__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-link__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-link__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-link--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-breadcrumb__list, .kol-breadcrumb__list-element {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-breadcrumb__list-element-span {
    color: var(--color-subtle);
  }
  .kol-breadcrumb__separator {
    color: var(--color-subtle);
    font-weight: 900;
  }
  .kol-link {
    line-height: 1;
  }
}`,jo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-button {
    font-weight: 400;
    font-style: normal;
  }
  .kol-button__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-button__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-button__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-button__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-button--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button {
    color: var(--color-primary);
    font-weight: 400;
    font-style: normal;
  }
  .kol-button__interactive-element:focus {
    outline: none;
    --text-border-radius: var(--border-radius);
    --text-outline: calc(var(--border-width) * 2) solid;
  }
  .kol-button:visited {
    color: var(--visited);
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--text-outline);
    border-radius: var(--text-border-radius);
  }
  .kol-button__interactive-element:is(:focus, :hover):not([aria-disabled], [disabled]) .kol-button__text .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
}`,$o=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
}`,Vo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-card :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-card .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-card .kol-button__interactive-element {
    text-align: center;
  }
  .kol-card .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-card .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-card .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-card .kol-button--primary, .kol-card .kol-button--secondary, .kol-card .kol-button--tertiary, .kol-card .kol-button--normal, .kol-card .kol-button--danger, .kol-card .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-card .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-card .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-card .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-card .kol-close-button:is(.kol-button--normal),
  .kol-card .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised surface by default, and whatever surface the container around it establishes when
     * there is one — a dialog lifts its card to the overlay level this way. \`--kol-card-surface\`
     * exists so the two rules below can hand the resolved value down without a \`var()\` cycle.
     */
    --kol-card-surface: var(--kol-surface, var(--color-light));
    background-color: var(--kol-card-surface);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__header {
    --kol-surface: var(--kol-card-surface);
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
    --kol-surface: var(--kol-card-surface);
    padding: 0 calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__content ::slotted(p:first-child) {
    margin-top: 0;
  }
  .kol-card__content ::slotted(p:last-child) {
    margin-bottom: 0;
  }
  .kol-card__image {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-card__link:focus, .kol-card__link:hover {
    outline: 0;
  }
  .kol-card__link:focus::after, .kol-card__link:hover::after {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
}`,Ho=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-combobox__group {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-combobox__group {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-combobox__group {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-combobox__group {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-custom-suggestions-option {
    display: flex;
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    line-height: 1;
  }
  .kol-custom-suggestions-option[aria-selected] {
    color: var(--color-primary-variant);
  }
  .kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    outline: 0;
  }
  .kol-custom-suggestions-option--disabled:focus, .kol-custom-suggestions-option--disabled:focus * {
    outline: 0;
    cursor: not-allowed;
  }
  .kol-custom-suggestions-options-group {
    background-color: var(--color-overlay);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    max-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16) * 5 + 2 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
  }
  .kol-custom-suggestions-toggle {
    display: grid;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    place-items: center;
  }
  .kol-custom-suggestions-toggle:focus {
    outline: 0;
  }
  .kol-custom-suggestions-toggle--disabled {
    opacity: 0.5;
  }
  .kol-combobox__group {
    display: inline-flex;
    width: 100%;
    align-items: center;
  }
  .kol-combobox__delete {
    margin-top: -2px;
    margin-bottom: -2px;
  }
}`,Yo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-details {
    display: grid;
    width: 100%;
    height: 100%;
  }
  .kol-details__content.indented-text {
    width: 100%;
    margin-left: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(18 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 2px solid var(--color-primary-variant);
    margin: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 calc(10.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details__heading {
    margin: 0;
    /* \`global.scss\` weights every \`.kol-headline\` at 700; the details label stays regular. */
  }
  .kol-details__heading .kol-headline {
    font-weight: 400;
  }
  .kol-details__heading .kol-icon {
    font-size: calc(19.2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details__heading .kol-span__container {
    display: flex;
    gap: 0;
    text-align: left;
  }
  .kol-details__heading .kol-span__label {
    border-bottom: 3px solid var(--color-ink);
  }
  .kol-details__heading:not([aria-disabled=true]):focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    cursor: pointer;
  }
}`,E=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-card :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-card .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-card .kol-button__interactive-element {
    text-align: center;
  }
  .kol-card .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-card .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-card .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-card .kol-button--primary, .kol-card .kol-button--secondary, .kol-card .kol-button--tertiary, .kol-card .kol-button--normal, .kol-card .kol-button--danger, .kol-card .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-card .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-card .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-card .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-card .kol-close-button:is(.kol-button--normal),
  .kol-card .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised surface by default, and whatever surface the container around it establishes when
     * there is one — a dialog lifts its card to the overlay level this way. \`--kol-card-surface\`
     * exists so the two rules below can hand the resolved value down without a \`var()\` cycle.
     */
    --kol-card-surface: var(--kol-surface, var(--color-light));
    background-color: var(--kol-card-surface);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__header {
    --kol-surface: var(--kol-card-surface);
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
    --kol-surface: var(--kol-card-surface);
    padding: 0 calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__content ::slotted(p:first-child) {
    margin-top: 0;
  }
  .kol-card__content ::slotted(p:last-child) {
    margin-bottom: 0;
  }
  .kol-card__image {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-card__link:focus, .kol-card__link:hover {
    outline: 0;
  }
  .kol-card__link:focus::after, .kol-card__link:hover::after {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    /*
     * A dialog floats above everything else, so it takes the highest surface level and hands it to
     * the card it wraps and to everything slotted into it. In light mode the level resolves to
     * white, which is what the user agent paints a \`<dialog>\` with anyway.
     */
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
  }
  .kol-dialog,
  .kol-modal {
    /*
     * The user agent's own backdrop is a barely visible wash — too little separation once the page
     * behind it is dark. This adds a second, translucent layer *over* it rather than replacing it:
     * the user agent sets \`background\`, so overriding only \`background-image\` leaves its
     * \`background-color\` in place, and \`--color-backdrop\` is transparent in light mode. Nothing
     * moves there, in any browser, whatever its default backdrop happens to be.
     */
  }
  .kol-dialog::backdrop,
  .kol-modal::backdrop {
    background-image: linear-gradient(var(--color-backdrop), var(--color-backdrop));
  }
}`,Zo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-card :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-card .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-card .kol-button__interactive-element {
    text-align: center;
  }
  .kol-card .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-card .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-card .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-card .kol-button--primary, .kol-card .kol-button--secondary, .kol-card .kol-button--tertiary, .kol-card .kol-button--normal, .kol-card .kol-button--danger, .kol-card .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-card .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-card .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-card .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-card .kol-close-button:is(.kol-button--normal),
  .kol-card .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised surface by default, and whatever surface the container around it establishes when
     * there is one — a dialog lifts its card to the overlay level this way. \`--kol-card-surface\`
     * exists so the two rules below can hand the resolved value down without a \`var()\` cycle.
     */
    --kol-card-surface: var(--kol-surface, var(--color-light));
    background-color: var(--kol-card-surface);
    border-radius: 0;
    width: 100%;
    height: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__header {
    --kol-surface: var(--kol-card-surface);
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
    --kol-surface: var(--kol-card-surface);
    padding: 0 calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__content ::slotted(p:first-child) {
    margin-top: 0;
  }
  .kol-card__content ::slotted(p:last-child) {
    margin-bottom: 0;
  }
  .kol-card__image {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
  .kol-card__link:focus, .kol-card__link:hover {
    outline: 0;
  }
  .kol-card__link:focus::after, .kol-card__link:hover::after {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-drawer__wrapper {
    /*
     * A drawer slides over the page, so in dark mode its boundary is a hard edge rather than the
     * blurred shadow — see \`mixins/elevation.scss\`. The light branch is unchanged.
     */
    box-shadow: 0 0 4px var(--color-shadow-subtle), 0 0 0 var(--border-width) var(--color-edge);
  }
  .kol-drawer__wrapper--left {
    animation: slideInLeft 0.4s forwards;
  }
  .kol-drawer__wrapper--left.kol-drawer__wrapper--is-closing {
    animation: slideOutLeft 0.4s forwards;
  }
  .kol-drawer__wrapper--right {
    animation: slideInRight 0.4s forwards;
  }
  .kol-drawer__wrapper--right.kol-drawer__wrapper--is-closing {
    animation: slideOutRight 0.4s forwards;
  }
  .kol-drawer__wrapper--top {
    animation: slideInTop 0.4s forwards;
  }
  .kol-drawer__wrapper--top.kol-drawer__wrapper--is-closing {
    animation: slideOutTop 0.4s forwards;
  }
  .kol-drawer__wrapper--bottom {
    animation: slideInBottom 0.4s forwards;
  }
  .kol-drawer__wrapper--bottom.kol-drawer__wrapper--is-closing {
    animation: slideOutBottom 0.4s forwards;
  }
  .kol-drawer__wrapper {
    /* Without the slide animation, the drawer opens in place and closes at once (see \`closeDrawer\`). */
  }
  @media (prefers-reduced-motion: reduce) {
    .kol-drawer__wrapper--left, .kol-drawer__wrapper--left.kol-drawer__wrapper--is-closing, .kol-drawer__wrapper--right, .kol-drawer__wrapper--right.kol-drawer__wrapper--is-closing, .kol-drawer__wrapper--top, .kol-drawer__wrapper--top.kol-drawer__wrapper--is-closing, .kol-drawer__wrapper--bottom, .kol-drawer__wrapper--bottom.kol-drawer__wrapper--is-closing {
      animation: none;
    }
  }
}
@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}
@keyframes slideInRight {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}
@keyframes slideInTop {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}
@keyframes slideInBottom {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
@keyframes slideOutLeft {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100%);
  }
}
@keyframes slideOutRight {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
}
@keyframes slideOutTop {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-100%);
  }
}
@keyframes slideOutBottom {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}`,Xo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-link__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-link__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-link__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-link--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form__link {
    display: inline-block;
  }
  .kol-form__mandatory-fields-hint {
    width: 100%;
    margin-left: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(18 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 2px solid var(--color-primary-variant);
  }
}`,Jo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-headline--h1 {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.667;
  }
  .kol-headline--h2 {
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.4;
  }
  .kol-headline--h3 {
    font-size: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.333;
  }
  .kol-headline--h1, .kol-headline--h2, .kol-headline--h3, .kol-headline--h4, .kol-headline--h5, .kol-headline--h6 {
    color: inherit;
    font-style: normal;
  }
  .kol-headline--h1, .kol-headline--h2, .kol-headline--h3 {
    font-weight: 700;
  }
}`,Qo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-field-control__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-field-control__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-field-control__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-field-control__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-field-control__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-field-control__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-field-control__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-field-control__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-field-control__label .kol-button--primary, .kol-field-control__label .kol-button--secondary, .kol-field-control__label .kol-button--tertiary, .kol-field-control__label .kol-button--normal, .kol-field-control__label .kol-button--danger, .kol-field-control__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-field-control__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-field-control__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-field-control__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-field-control__label .kol-close-button:is(.kol-button--normal),
  .kol-field-control__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-field-control__label {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label-text {
    gap: 0;
  }
  .kol-field-control--disabled .kol-field-control__label {
    opacity: 0.5;
  }
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field--disabled .kol-form-field__input {
    outline: none;
  }
  .kol-field-control--label-align-left:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
    padding-right: calc(6.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
    padding-left: calc(6.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-checkbox .kol-input {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    width: 100%;
    margin: 0;
    border-width: 2px;
    order: 1;
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    transition: 0.5s;
  }
  .kol-checkbox .kol-input:checked, .kol-checkbox .kol-input:indeterminate {
    background-color: var(--color-primary);
    border-color: var(--color-primary);
  }
  .kol-checkbox .kol-input:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-checkbox .kol-input:focus:hover {
    box-shadow: none;
  }
  .kol-checkbox .kol-input:active {
    box-shadow: none;
  }
  .kol-checkbox .kol-input:not(:disabled):hover {
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary);
  }
  .kol-checkbox.kol-checkbox--disabled {
    opacity: 0.5;
  }
  .kol-checkbox--variant-default {
    width: initial;
    min-width: initial;
  }
  .kol-checkbox--variant-default .kol-input {
    border-radius: var(--border-radius);
    /* The box keeps its place; the click area sits as a 44px square centered over it, so the
       region is symmetric around the checkbox whether or not a label adds width. */
    position: relative;
    width: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-checkbox--variant-default .kol-input::after {
    transform: translate(-50%, -50%);
    position: absolute;
    top: 50%;
    left: 50%;
    width: var(--a11y-min-size);
    height: var(--a11y-min-size);
    content: "";
  }
  .kol-checkbox--variant-default .kol-icon {
    color: var(--color-light);
  }
  .kol-checkbox--variant-switch .kol-icon {
    color: var(--color-ink);
    left: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    width: 1.25em;
    height: 1.25em;
  }
  .kol-checkbox--variant-switch .kol-input {
    background-color: var(--color-subtle);
    /* Visible with forced colors  */
    outline: transparent solid calc(1 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: 1.25em;
    display: block;
    position: relative;
    width: 3.5em;
    min-width: 3.5em;
    height: 1.5em;
    border-width: 0;
  }
  .kol-checkbox--variant-switch .kol-input:focus {
    outline-color: var(--color-primary);
    outline-style: solid;
    outline-width: 2px;
    outline-offset: var(--kol-focus-outline-offset, 2px);
    border-radius: 1.25em;
  }
  .kol-checkbox--variant-switch .kol-input:before {
    background-color: var(--color-light);
    border-radius: 1.25em;
    position: absolute;
    top: calc(0.25em - 2 * 1rem / var(--kolibri-root-font-size, 16));
    left: calc(0.25em - 2 * 1rem / var(--kolibri-root-font-size, 16));
    width: 1.25em;
    height: 1.25em;
  }
  .kol-checkbox--variant-switch .kol-input:checked {
    background-color: var(--color-primary);
  }
  .kol-checkbox--variant-switch .kol-input:checked::before {
    transform: translateX(2em);
  }
  .kol-checkbox--variant-switch .kol-input:indeterminate::before {
    transform: translateX(1em);
  }
  .kol-checkbox--variant-switch.kol-checkbox--checked .kol-icon {
    transform: translate(2em, -50%);
  }
  .kol-checkbox--variant-switch.kol-checkbox--indeterminate .kol-icon {
    transform: translate(1em, -50%);
  }
  .kol-input-checkbox__field-control--variant-button .kol-field-control__input, .kol-input-checkbox__field-control--variant-button .kol-field-control__label {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-color: var(--color-primary);
  }
  .kol-input-checkbox__field-control--variant-button .kol-field-control__input {
    border-style: solid none solid solid;
    border-radius: var(--border-radius) 0 0 var(--border-radius);
    height: 100%;
    border-width: 1px 0 1px 1px;
  }
  .kol-input-checkbox__field-control--variant-button .kol-field-control__label {
    border-style: solid solid solid none;
    border-radius: 0 var(--border-radius) var(--border-radius) 0;
    display: flex;
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px 1px 1px 0;
    align-self: stretch;
    justify-self: stretch;
  }
  .kol-input-checkbox__field-control--variant-button .kol-field-control__label-text {
    margin: auto auto;
    font-weight: 700;
  }
  .kol-input-checkbox__field-control--variant-button.kol-input-checkbox__field-control--indeterminate .kol-field-control__input, .kol-input-checkbox__field-control--variant-button.kol-input-checkbox__field-control--indeterminate .kol-field-control__label {
    color: var(--color-primary);
    background-color: var(--color-mute);
    border-color: var(--color-primary);
  }
  .kol-input-checkbox__field-control--variant-button.kol-input-checkbox__field-control--checked .kol-field-control__input, .kol-input-checkbox__field-control--variant-button.kol-input-checkbox__field-control--checked .kol-field-control__label {
    color: var(--color-light);
    background-color: var(--color-primary);
    border-color: var(--color-primary);
  }
  .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled) .kol-field-control__input, .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled) .kol-field-control__label {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary-variant);
  }
  .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__label {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0);
  }
  .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__input {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)));
  }
  .kol-input-checkbox__field-control--variant-button:focus-within {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--label-align-left .kol-field-control__input {
    border-style: solid solid solid none;
    border-radius: 0 var(--border-radius) var(--border-radius) 0;
    border-width: 1px 1px 1px 0;
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--label-align-left .kol-field-control__label {
    border-style: solid none solid solid;
    border-radius: var(--border-radius) 0 0 var(--border-radius);
    border-width: 1px 0 1px 1px;
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--label-align-left:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__label {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)));
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--label-align-left:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__input {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0);
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--hide-label .kol-field-control__input {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: 1px;
  }
  .kol-input-checkbox__field-control--variant-button.kol-field-control--disabled .kol-field-control__input {
    opacity: 0.5;
    outline: none;
  }
}`,Eo=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input-color__input--color {
    min-height: 100%;
    border: 0;
  }
  .kol-input-color__input--color:focus {
    outline: none;
  }
}`,Ko=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  *::-webkit-calendar-picker-indicator {
    outline-color: var(--color-primary-variant);
    border-radius: var(--border-radius);
  }
}`,on=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,nn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input-container__container {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input-container__container {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input-container__container {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input-container__container {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-input-container {
    padding: 0;
    padding-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    gap: initial;
  }
  .kol-input-container__filename {
    color: var(--color-subtle);
  }
  .kol-input-container--is-dragover {
    border-color: var(--color-primary);
  }
  .kol-input-container__button.kol-button {
    /* The 40px override must shrink BOTH elements: the root (pinned to the 44px a11y
       minimum by the button styles) and the interactive element (pinned directly by the
       a11y layer). */
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__button.kol-button .kol-button__interactive-element {
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__button.kol-button .kol-button__text {
    white-space: nowrap;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: calc(var(--border-radius) - 2px);
    border-top-left-radius: 0;
    border-top-right-radius: calc(var(--border-radius) - 2px);
  }
  .kol-input {
    opacity: 0;
  }
}`,en=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-number .kol-input-number__step-button {
    color: var(--color-primary);
    border-radius: var(--border-radius);
    transition-duration: 0.3s;
    transition-property: background-color, color;
  }
  .kol-input-number .kol-input-number__step-button:focus {
    outline: 0;
  }
  .kol-input-number .kol-input-number__step-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover {
    color: var(--color-light);
    background-color: var(--color-primary);
  }
  .kol-input-number .kol-input {
    min-width: calc(3 * var(--a11y-min-size) + 8px);
  }
}`,tn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,rn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-field-control__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-field-control__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-field-control__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-field-control__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-field-control__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-field-control__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-field-control__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-field-control__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-field-control__label .kol-button--primary, .kol-field-control__label .kol-button--secondary, .kol-field-control__label .kol-button--tertiary, .kol-field-control__label .kol-button--normal, .kol-field-control__label .kol-button--danger, .kol-field-control__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-field-control__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-field-control__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-field-control__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-field-control__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-field-control__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-field-control__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-field-control__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-field-control__label .kol-close-button:is(.kol-button--normal),
  .kol-field-control__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-field-control__label {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label-text {
    gap: 0;
  }
  .kol-field-control--disabled .kol-field-control__label {
    opacity: 0.5;
  }
  .kol-form-field {
    display: grid;
    margin: 0;
    padding: 0;
    border: 0;
  }
  .kol-form-field--error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field__input {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__input--orientation-horizontal {
    margin-top: calc(var(--spacing) / 2);
    gap: var(--spacing) calc(var(--spacing) * 2);
  }
  .kol-form-field__msg {
    order: 4;
  }
  .kol-field-control__label {
    padding-top: 0.1em;
  }
  .kol-input-radio__input {
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: 50%;
    border-width: 2px;
    line-height: 1.5;
  }
  .kol-input-radio__input:not(:disabled):hover {
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary);
  }
  .kol-input-radio__input:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    outline-offset: 2px;
    transition: 200ms outline-offset linear;
  }
  .kol-input-radio__input:focus:hover {
    box-shadow: none;
  }
  .kol-input-radio__input:checked:before {
    background-color: var(--color-primary);
  }
  .kol-input-radio__input:disabled {
    opacity: 0.5;
    background-color: var(--color-mute-variant);
  }
  .kol-input--error:focus {
    outline-color: var(--color-danger);
  }
  .kol-field-control__hint,
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-alert--type-error {
    margin-left: -0.25em;
  }
}`,an=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input-container {
    padding: 0;
  }
  .kol-input-range__inputs-wrapper {
    height: 100%;
    padding: 0 calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-range__input--number {
    border-radius: var(--border-radius);
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--color-subtle);
    text-align: right;
  }
  .kol-input-range__input--number:focus {
    outline: none;
  }
  .kol-input-range__input--range {
    background-color: var(--color-light);
    border-color: var(--color-ink);
    border-radius: var(--border-radius);
    height: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-range__input--range::-webkit-slider-thumb {
    background: var(--color-primary-variant);
    outline: solid var(--thumb-outline-width) var(--color-primary-variant);
    -webkit-appearance: none;
    outline-offset: 2px;
  }
  .kol-input-range__input--range::-moz-range-thumb {
    background: var(--color-primary-variant);
    outline: solid var(--thumb-outline-width) var(--color-primary-variant);
    outline-offset: 2px;
  }
  .kol-input-range__input--range:focus {
    outline: none;
    --thumb-outline-width: 2px;
  }
  .kol-input-range__input--range:hover {
    --thumb-outline-width: 2px;
  }
}`,ln=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,cn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-link {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-link__interactive-element {
    text-align: center;
  }
  .kol-link__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-link--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-link--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-link--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-link--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-link--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-link--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-link--primary, .kol-link--secondary, .kol-link--tertiary, .kol-link--normal, .kol-link--danger, .kol-link--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-link--primary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--secondary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--tertiary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--normal .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--ghost .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-link--primary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--secondary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--tertiary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--normal .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--ghost .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text {
    outline-color: var(--color-danger);
  }
  .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-link__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-link--hide-label .kol-link__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-link__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-link__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-link--normal),
  .kol-close-button .kol-link--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
}`,dn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-link__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-link__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-link__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-link--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link {
    line-height: 1;
  }
}`,sn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-meter__bar {
    -moz-column-gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-meter--vertical .kol-meter__bar {
    row-gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-meter {
    /*
     * The base layer paints the meter's trough white with a black border, both hardcoded, so the
     * theme has to restate them to make them follow the color scheme.
     */
    /* Chrome, Safari, Edge (WebKit/Blink) */
  }
  .kol-meter meter::-webkit-meter-bar {
    background: var(--color-light);
    border-color: var(--color-ink);
    border-radius: 6px;
    padding: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-meter meter::-webkit-meter-optimum-value,
  .kol-meter meter::-webkit-meter-suboptimum-value,
  .kol-meter meter::-webkit-meter-even-less-good-value {
    border-radius: 3px;
  }
  .kol-meter {
    /* Firefox */
  }
  @supports (selector(::-moz-meter-bar)) {
    .kol-meter meter {
      background: var(--color-light);
      border-color: var(--color-ink);
      border-radius: 6px;
      padding: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-meter meter::-moz-meter-bar {
    border-radius: 3px;
  }
}`,bn=`@charset "UTF-8";
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/* forward the rem function */
@layer kol-theme-component {
  :host {
    background-color: var(--color-mute);
  }
  .kol-nav {
    --kol-nav-item-padding-left: 0;
    --kol-nav-item-padding-right: 16;
  }
  .kol-nav__list {
    list-style: none;
    --kol-nav-nested-padding-left: calc(var(--kol-nav-item-padding-left) + 8);
  }
  .kol-nav__list-item {
    --kol-nav-item-padding-left: calc(var(--kol-nav-nested-padding-left) + 8);
  }
  .kol-nav__entry--link {
    display: flex;
  }
  .kol-nav__entry .kol-link,
  .kol-nav__entry .kol-button {
    color: var(--color-primary);
    display: flex;
    min-height: var(--a11y-min-size);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    /* The link skeleton renders the entry as \`.kol-link\` wrapper inside the entry element.
       The wrapper must fill the entry so that trailing icons (expand) stay at the row end. */
    flex: 1 1 auto;
    align-items: center;
    text-decoration: none;
  }
  .kol-nav__entry .kol-link__interactive-element,
  .kol-nav__entry .kol-button__interactive-element {
    display: flex;
    height: 100%;
    padding-right: calc(var(--kol-nav-item-padding-right) * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    /* The UA default underline sits on the anchor itself. */
    text-decoration: none;
  }
  .kol-nav__entry .kol-link__interactive-element:focus-visible,
  .kol-nav__entry .kol-button__interactive-element:focus-visible {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-nav__list .kol-nav__entry .kol-link__interactive-element,
  .kol-nav__list .kol-nav__entry .kol-button__interactive-element {
    padding-left: calc(var(--kol-nav-item-padding-left) * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 2px solid transparent;
  }
  .kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link__interactive-element,
  .kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button__interactive-element {
    border-left-color: var(--color-primary);
  }
  .kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-link,
  .kol-nav__list-item--active > .kol-nav__entry-wrapper .kol-nav__entry .kol-button {
    font-weight: bold;
  }
  .kol-nav__entry .kol-link:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover .kol-span__label,
  .kol-nav__entry .kol-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover .kol-span__label {
    text-decoration: underline;
  }
  .kol-nav__compact :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-nav__compact .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-nav__compact .kol-button__interactive-element {
    text-align: center;
  }
  .kol-nav__compact .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-nav__compact .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-nav__compact .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-nav__compact .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-nav__compact .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-nav__compact .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-nav__compact .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-nav__compact .kol-button--primary, .kol-nav__compact .kol-button--secondary, .kol-nav__compact .kol-button--tertiary, .kol-nav__compact .kol-button--normal, .kol-nav__compact .kol-button--danger, .kol-nav__compact .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-nav__compact .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-nav__compact .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-nav__compact .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-nav__compact .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-nav__compact .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-nav__compact .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-nav__compact .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-nav__compact .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-nav__compact .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-nav__compact .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-nav__compact .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-nav__compact .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-nav__compact .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-nav__compact .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-nav__compact .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-nav__compact .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-nav__compact .kol-button--hide-label .kol-nav__compact .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-nav__compact .kol-button--hide-label .kol-nav__compact .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-nav__compact .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-nav__compact .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-nav__compact .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-nav__compact .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-nav__compact .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-nav__compact .kol-close-button:is(.kol-button--normal),
  .kol-nav__compact .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-nav__compact {
    padding-block: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-nav__compact .kol-nav__toggle-button .kol-button__interactive-element {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --text-background-color: var(--color-light);
    --text-color: var(--color-primary);
  }
  .kol-nav__compact .kol-nav__toggle-button .kol-button__interactive-element .kol-button__text {
    height: var(--a11y-min-size);
  }
}`,fn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  @media (min-width: 1024px) {
    .kol-table-stateful__pagination, .kol-table-stateful__pagination-wrapper {
      gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-pagination {
    /*
     * The option list of a native \`<select>\` is painted by the browser from the select's own
     * \`background-color\`. The base layer leaves that \`transparent\`, and a transparent popup composites
     * against white whatever \`color-scheme\` says — which is why the dropdown stayed white in dark mode
     * while the closed control around it was dark.
     *
     * Naming the surface explicitly fixes the popup. The light branch stays the \`transparent\` of the
     * base layer, so nothing moves there, and the dark branch matches the field the popup belongs to.
     */
  }
  .kol-pagination .kol-select {
    background-color: var(--color-surface-raised);
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    background-color: var(--color-surface-raised);
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option {
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container--disabled .kol-select,
  .kol-pagination .kol-input-container--disabled .kol-select__option {
    background-color: var(--color-surface-raised-disabled);
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) {
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button {
    /* State predicates live on the interactive element: on the wrapper \`:not(:disabled)\`
       would always be true. */
  }
  .kol-pagination .kol-button__interactive-element:is(:active, :hover):not(:disabled) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-button:active .kol-button__text {
    color: var(--color-light);
    outline: none;
  }
  .kol-pagination .kol-button__text {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    border: 1px solid var(--color-primary);
    text-align: center;
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-pagination__button--selected.kol-button {
    opacity: 1;
  }
  .kol-pagination__button--selected.kol-button .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary);
    border: 0;
  }
  .kol-pagination__page-size-select .kol-form-field {
    --form-field-grid-column-2: 2;
  }
  .kol-pagination__page-size-select .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,un=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
}`,kn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-progress__bar {
    -moz-column-gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-progress__bar-value {
    margin-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-progress__bar-progress {
    fill: var(--color-primary-variant);
  }
  .kol-progress__bar {
    /*
     * The base layer draws the bar's frame in black on a white body, both hardcoded, so the
     * theme has to restate them to make them follow the color scheme.
     */
  }
  .kol-progress__bar-border {
    stroke: var(--color-ink);
  }
  .kol-progress__bar-background {
    fill: var(--color-light);
    stroke: var(--color-light);
  }
  .kol-progress__cycle-background {
    stroke: var(--color-mute-variant);
  }
  .kol-progress__cycle-progress {
    stroke: var(--color-primary-variant);
  }
  .kol-progress__cycle-border {
    stroke: var(--color-ink);
  }
  .kol-progress__cycle-whitespace {
    stroke: var(--color-light);
  }
  .kol-progress__cycle-text * {
    background-color: var(--color-light);
  }
}`,mn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-quote__cite::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,vn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  /*
   * The option list of a native \`<select>\` is painted by the browser from the select's own
   * \`background-color\`. The base layer leaves that \`transparent\`, and a transparent popup composites
   * against white whatever \`color-scheme\` says — which is why the dropdown stayed white in dark mode
   * while the closed control around it was dark.
   *
   * Naming the surface explicitly fixes the popup. The light branch stays the \`transparent\` of the
   * base layer, so nothing moves there, and the dark branch matches the field the popup belongs to.
   */
  .kol-select {
    background-color: var(--color-surface-raised);
    border: none;
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select[multiple] {
    overflow: auto;
  }
  .kol-select__option {
    background-color: var(--color-surface-raised);
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-select[multiple] .kol-select__option {
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled .kol-select,
  .kol-input-container--disabled .kol-select__option {
    background-color: var(--color-surface-raised-disabled);
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-input-container:not(:has(.kol-select[multiple])) {
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-input-container:not(:has(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,hn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-single-select__group {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-single-select__group {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-single-select__group {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-single-select__group {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-custom-suggestions-option {
    display: flex;
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    line-height: 1;
  }
  .kol-custom-suggestions-option[aria-selected] {
    color: var(--color-primary-variant);
  }
  .kol-custom-suggestions-option:not(.kol-custom-suggestions-option--disabled):focus {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    outline: 0;
  }
  .kol-custom-suggestions-option--disabled:focus, .kol-custom-suggestions-option--disabled:focus * {
    outline: 0;
    cursor: not-allowed;
  }
  .kol-custom-suggestions-options-group {
    background-color: var(--color-overlay);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    max-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16) * 5 + 2 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
  }
  .kol-custom-suggestions-toggle {
    display: grid;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    place-items: center;
  }
  .kol-custom-suggestions-toggle:focus {
    outline: 0;
  }
  .kol-custom-suggestions-toggle--disabled {
    opacity: 0.5;
  }
  .kol-single-select__group {
    display: inline-flex;
    width: 100%;
    align-items: center;
  }
  .kol-single-select__delete {
    margin-top: -2px;
    margin-bottom: -2px;
  }
}`,_n=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-skip-nav .kol-link__interactive-element:focus {
    background-color: var(--color-light);
  }
  .kol-skip-nav .kol-link__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    border-color: var(--color-primary-variant);
    border-style: solid;
    border-radius: var(--a11y-min-size);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--border-width);
    gap: calc(var(--spacing) * 2);
    line-height: 1;
    cursor: pointer;
  }
}`,pn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-split-button {
    border-color: var(--color-primary);
    border-style: solid;
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    border-width: var(--border-width);
  }
  .kol-split-button__button .kol-button .kol-span {
    border-bottom-left-radius: var(--border-radius);
    border-top-left-radius: var(--border-radius);
  }
  .kol-split-button__horizontal-line {
    background-color: var(--color-primary);
    border-radius: 2px;
    width: calc(1 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-split-button__secondary-button {
    height: 100%;
  }
  .kol-split-button__secondary-button .kol-span {
    border-bottom-right-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-split-button .kol-span {
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    text-align: center;
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-split-button .kol-popover__content {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
  }
  .kol-split-button :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-split-button .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-split-button .kol-button__interactive-element {
    text-align: center;
  }
  .kol-split-button .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-split-button .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-split-button .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-split-button .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-split-button .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-split-button .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-split-button .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-split-button .kol-button--primary, .kol-split-button .kol-button--secondary, .kol-split-button .kol-button--tertiary, .kol-split-button .kol-button--normal, .kol-split-button .kol-button--danger, .kol-split-button .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-split-button .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-split-button .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-split-button .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-split-button .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-split-button .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-split-button .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-split-button .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-split-button .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-split-button .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-split-button .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-split-button .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-split-button .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-split-button .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-split-button .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-split-button .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-split-button .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-split-button .kol-button--hide-label .kol-split-button .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-split-button .kol-button--hide-label .kol-split-button .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-split-button .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-split-button .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-split-button .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-split-button .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-split-button .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-split-button .kol-close-button:is(.kol-button--normal),
  .kol-split-button .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-split-button__button .kol-button__text {
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
  }
  .kol-split-button__secondary-button .kol-button__text {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }
  .kol-split-button .kol-button {
    height: 100%;
  }
  .kol-split-button .kol-button__text {
    height: 100%;
    border: none;
  }
}`,gn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-card :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-card .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-card .kol-button__interactive-element {
    text-align: center;
  }
  .kol-card .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-card .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-card .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-card .kol-button--primary, .kol-card .kol-button--secondary, .kol-card .kol-button--tertiary, .kol-card .kol-button--normal, .kol-card .kol-button--danger, .kol-card .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-card .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-card .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-card .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-card .kol-close-button:is(.kol-button--normal),
  .kol-card .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised surface by default, and whatever surface the container around it establishes when
     * there is one — a dialog lifts its card to the overlay level this way. \`--kol-card-surface\`
     * exists so the two rules below can hand the resolved value down without a \`var()\` cycle.
     */
    --kol-card-surface: var(--kol-surface, var(--color-light));
    background-color: var(--kol-card-surface);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__header {
    --kol-surface: var(--kol-card-surface);
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
    --kol-surface: var(--kol-card-surface);
    padding: 0 calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__content ::slotted(p:first-child) {
    margin-top: 0;
  }
  .kol-card__content ::slotted(p:last-child) {
    margin-bottom: 0;
  }
  .kol-card__image {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-card__link:focus, .kol-card__link:hover {
    outline: 0;
  }
  .kol-card__link:focus::after, .kol-card__link:hover::after {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    /*
     * A dialog floats above everything else, so it takes the highest surface level and hands it to
     * the card it wraps and to everything slotted into it. In light mode the level resolves to
     * white, which is what the user agent paints a \`<dialog>\` with anyway.
     */
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
  }
  .kol-dialog,
  .kol-modal {
    /*
     * The user agent's own backdrop is a barely visible wash — too little separation once the page
     * behind it is dark. This adds a second, translucent layer *over* it rather than replacing it:
     * the user agent sets \`background\`, so overriding only \`background-image\` leaves its
     * \`background-color\` in place, and \`--color-backdrop\` is transparent in light mode. Nothing
     * moves there, in any browser, whatever its default backdrop happens to be.
     */
  }
  .kol-dialog::backdrop,
  .kol-modal::backdrop {
    background-image: linear-gradient(var(--color-backdrop), var(--color-backdrop));
  }
  .kol-table-settings {
    top: 0;
    right: calc(5 * 1rem / var(--kolibri-root-font-size, 16));
    /*
     * The popover of the settings button carries no \`--styled\` modifier, so the rule in
     * \`popover-button.scss\` does not reach it and the base layer's white surface and black
     * border would survive.
     */
  }
  .kol-table-settings .kol-popover-button__popover {
    --kol-surface: var(--color-overlay);
    background: var(--color-overlay);
    border-color: var(--color-ink);
  }
  .kol-table-settings__error-message {
    display: block;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__columns {
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__actions {
    display: flex;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    justify-content: flex-end;
    border-top: var(--border-width) solid var(--color-mute-variant);
  }
  .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  @media (min-width: 1024px) {
    .kol-table-stateful__pagination, .kol-table-stateful__pagination-wrapper {
      gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-pagination {
    /*
     * The option list of a native \`<select>\` is painted by the browser from the select's own
     * \`background-color\`. The base layer leaves that \`transparent\`, and a transparent popup composites
     * against white whatever \`color-scheme\` says — which is why the dropdown stayed white in dark mode
     * while the closed control around it was dark.
     *
     * Naming the surface explicitly fixes the popup. The light branch stays the \`transparent\` of the
     * base layer, so nothing moves there, and the dark branch matches the field the popup belongs to.
     */
  }
  .kol-pagination .kol-select {
    background-color: var(--color-surface-raised);
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    background-color: var(--color-surface-raised);
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option {
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container--disabled .kol-select,
  .kol-pagination .kol-input-container--disabled .kol-select__option {
    background-color: var(--color-surface-raised-disabled);
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) {
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button {
    /* State predicates live on the interactive element: on the wrapper \`:not(:disabled)\`
       would always be true. */
  }
  .kol-pagination .kol-button__interactive-element:is(:active, :hover):not(:disabled) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-button:active .kol-button__text {
    color: var(--color-light);
    outline: none;
  }
  .kol-pagination .kol-button__text {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    border: 1px solid var(--color-primary);
    text-align: center;
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-pagination__button--selected.kol-button {
    opacity: 1;
  }
  .kol-pagination__button--selected.kol-button .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary);
    border: 0;
  }
  .kol-pagination__page-size-select .kol-form-field {
    --form-field-grid-column-2: 2;
  }
  .kol-pagination__page-size-select .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  :host {
    display: flex;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
  }
  .kol-table {
    --kol-table-selection-col-width: calc(68 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__table {
    width: 100%;
    border-spacing: 0;
  }
  .kol-table__head {
    position: sticky;
    top: 0;
    z-index: 9;
  }
  .kol-table__caption {
    min-height: calc(var(--a11y-min-size) + 10px);
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__scroll-container {
    max-height: var(--kol-table-max-height, 80vh);
    overflow: auto;
  }
  .kol-table:has(.kol-table__focus-element:focus) .kol-table__scroll-container {
    outline-color: var(--color-primary-variant);
    outline-style: solid;
    outline-width: 3px;
    outline-offset: 2px;
    transition: outline-offset 0.2s linear;
  }
  .kol-table__focus-element {
    outline: none;
  }
  .kol-table__cell {
    border-color: var(--color-primary);
    border-style: solid;
    position: relative;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 0;
    border-bottom-width: calc(var(--border-width) * 2);
  }
  .kol-table__cell::before {
    background-color: var(--color-surface-current);
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell::after {
    background-color: var(--color-surface-current);
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    bottom: -2px;
    width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell--header {
    color: var(--color-light);
    background-color: var(--color-primary);
    font-weight: normal;
  }
  .kol-table__cell--header .kol-button__interactive-element:focus {
    outline-color: var(--color-mute-variant);
  }
  .kol-table__cell--ascending, .kol-table__cell--descending {
    font-weight: 700;
  }
  .kol-table__cell--ascending .kol-button, .kol-table__cell--descending .kol-button {
    font-weight: 700;
  }
  .kol-table__cell--selection {
    width: calc(68 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell {
    /*
     * The base layer paints the selection and sticky cells white. Header cells keep the
     * accent background of \`&--header\` above, hence the exclusion — without it these later
     * rules of equal weight would win over it.
     */
  }
  .kol-table__cell--selection:not(.kol-table__cell--header), .kol-table__cell--sticky-left:not(.kol-table__cell--header), .kol-table__cell--sticky-right:not(.kol-table__cell--header) {
    background-color: var(--color-surface-current);
  }
  .kol-table__cell--sticky-left:nth-last-child(1 of .kol-table__cell--sticky-left) {
    border-right: 2px solid var(--color-ink);
  }
  .kol-table__cell--sticky-right:nth-child(1 of .kol-table__cell--sticky-right) {
    border-left: 2px solid var(--color-ink);
  }
  .kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
    padding-top: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell::before {
    display: none;
  }
  .kol-table__cell-actions {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-table__cell-actions .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-table__cell-actions .kol-button__interactive-element {
    text-align: center;
  }
  .kol-table__cell-actions .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-table__cell-actions .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-table__cell-actions .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-table__cell-actions .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-table__cell-actions .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-table__cell-actions .kol-button--primary, .kol-table__cell-actions .kol-button--secondary, .kol-table__cell-actions .kol-button--tertiary, .kol-table__cell-actions .kol-button--normal, .kol-table__cell-actions .kol-button--danger, .kol-table__cell-actions .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-table__cell-actions .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-table__cell-actions .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-table__cell-actions .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-table__cell-actions .kol-close-button:is(.kol-button--normal),
  .kol-table__cell-actions .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-table__cell-actions .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-table__cell-actions .kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-table__cell-actions .kol-link__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-table__cell-actions .kol-link--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-states {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__spacer {
    display: none;
  }
  .kol-table__selection {
    display: flex;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    grid-template-columns: 1fr auto;
    --kol-selection-input-main-color: var(--color-primary);
    --kol-selection-input-off-color: var(--color-subtle);
    --kol-selection-input-focus-color: var(--color-primary-variant);
    --kol-selection-input-hover-color: var(--color-shadow);
    --kol-selection-input-icon-color: var(--color-light);
  }
  .kol-table__selection-input:not(:disabled):hover {
    box-shadow: 0 2px 8px 2px var(--kol-selection-input-hover-color);
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input:focus {
    outline-color: var(--kol-selection-input-focus-color);
    outline-style: solid;
    outline-width: 3px;
    border-color: var(--kol-selection-input-main-color);
    outline-offset: 2px;
  }
  .kol-table__selection-input:focus:hover {
    box-shadow: none;
  }
  .kol-table__selection-input--checkbox {
    background-color: var(--color-light);
    border-color: var(--kol-selection-input-off-color);
    border-radius: 5px;
  }
  .kol-table__selection-input--checkbox:checked {
    background-color: var(--kol-selection-input-main-color);
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input--radio {
    border-color: var(--kol-selection-input-off-color);
    display: flex;
  }
  .kol-table__selection-input--radio:checked {
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input--radio:checked:before {
    background-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-icon {
    color: var(--kol-selection-input-icon-color);
  }
  .kol-table__head-row .kol-table__selection {
    --kol-selection-input-main-color: var(--color-light);
    --kol-selection-input-off-color: var(--color-mute);
    --kol-selection-input-focus-color: var(--color-mute-variant);
    --kol-selection-input-hover-color: var(--color-shadow-inverse);
    --kol-selection-input-icon-color: var(--color-primary);
  }
  .kol-table__loader--shown {
    background: var(--color-surface-current);
  }
  .kol-table__sort {
    display: inline-flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-table__sort-order {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-radius: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(11 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
}`,xn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Elevation.
 *
 * "A lighter surface sits higher" is the rule the palette follows, and in dark mode the surface
 * scale (\`--color-surface\` < \`--color-light\` < \`--color-overlay\`) carries the depth on its own. A
 * blurred shadow on top of it only softens the boundary it is supposed to draw, so dark mode gets a
 * hard edge instead.
 *
 * \`light-dark()\` is a color function and cannot switch a \`box-shadow\` geometry, so both branches are
 * stated at once and switched by their colors: \`--color-shadow-contrast\` is transparent in dark
 * mode, \`--color-edge\` is transparent in light mode. Neither branch moves a pixel in the other.
 */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-card :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-card .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-card .kol-button__interactive-element {
    text-align: center;
  }
  .kol-card .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-card .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-card .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-card .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-card .kol-button--primary, .kol-card .kol-button--secondary, .kol-card .kol-button--tertiary, .kol-card .kol-button--normal, .kol-card .kol-button--danger, .kol-card .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-card .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-card .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-card .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-card .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-card .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-card .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-card .kol-close-button:is(.kol-button--normal),
  .kol-card .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
    /*
     * A raised surface by default, and whatever surface the container around it establishes when
     * there is one — a dialog lifts its card to the overlay level this way. \`--kol-card-surface\`
     * exists so the two rules below can hand the resolved value down without a \`var()\` cycle.
     */
    --kol-card-surface: var(--kol-surface, var(--color-light));
    background-color: var(--kol-card-surface);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__header {
    --kol-surface: var(--kol-card-surface);
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
    --kol-surface: var(--kol-card-surface);
    padding: 0 calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__content ::slotted(p:first-child) {
    margin-top: 0;
  }
  .kol-card__content ::slotted(p:last-child) {
    margin-bottom: 0;
  }
  .kol-card__image {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-card__link:focus, .kol-card__link:hover {
    outline: 0;
  }
  .kol-card__link:focus::after, .kol-card__link:hover::after {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    /*
     * A dialog floats above everything else, so it takes the highest surface level and hands it to
     * the card it wraps and to everything slotted into it. In light mode the level resolves to
     * white, which is what the user agent paints a \`<dialog>\` with anyway.
     */
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px var(--color-shadow-contrast), 0 0 0 var(--border-width) var(--color-edge);
  }
  .kol-dialog,
  .kol-modal {
    /*
     * The user agent's own backdrop is a barely visible wash — too little separation once the page
     * behind it is dark. This adds a second, translucent layer *over* it rather than replacing it:
     * the user agent sets \`background\`, so overriding only \`background-image\` leaves its
     * \`background-color\` in place, and \`--color-backdrop\` is transparent in light mode. Nothing
     * moves there, in any browser, whatever its default backdrop happens to be.
     */
  }
  .kol-dialog::backdrop,
  .kol-modal::backdrop {
    background-image: linear-gradient(var(--color-backdrop), var(--color-backdrop));
  }
  .kol-table-settings {
    top: 0;
    right: calc(5 * 1rem / var(--kolibri-root-font-size, 16));
    /*
     * The popover of the settings button carries no \`--styled\` modifier, so the rule in
     * \`popover-button.scss\` does not reach it and the base layer's white surface and black
     * border would survive.
     */
  }
  .kol-table-settings .kol-popover-button__popover {
    --kol-surface: var(--color-overlay);
    background: var(--color-overlay);
    border-color: var(--color-ink);
  }
  .kol-table-settings__error-message {
    display: block;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__columns {
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__actions {
    display: flex;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    justify-content: flex-end;
    border-top: var(--border-width) solid var(--color-mute-variant);
  }
  .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  @media (min-width: 1024px) {
    .kol-table-stateful__pagination, .kol-table-stateful__pagination-wrapper {
      gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-pagination {
    /*
     * The option list of a native \`<select>\` is painted by the browser from the select's own
     * \`background-color\`. The base layer leaves that \`transparent\`, and a transparent popup composites
     * against white whatever \`color-scheme\` says — which is why the dropdown stayed white in dark mode
     * while the closed control around it was dark.
     *
     * Naming the surface explicitly fixes the popup. The light branch stays the \`transparent\` of the
     * base layer, so nothing moves there, and the dark branch matches the field the popup belongs to.
     */
  }
  .kol-pagination .kol-select {
    background-color: var(--color-surface-raised);
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    background-color: var(--color-surface-raised);
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option {
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container--disabled .kol-select,
  .kol-pagination .kol-input-container--disabled .kol-select__option {
    background-color: var(--color-surface-raised-disabled);
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) {
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:not(:has(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button {
    /* State predicates live on the interactive element: on the wrapper \`:not(:disabled)\`
       would always be true. */
  }
  .kol-pagination .kol-button__interactive-element:is(:active, :hover):not(:disabled) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-button:active .kol-button__text {
    color: var(--color-light);
    outline: none;
  }
  .kol-pagination .kol-button__text {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    border: 1px solid var(--color-primary);
    text-align: center;
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-pagination__button--selected.kol-button {
    opacity: 1;
  }
  .kol-pagination__button--selected.kol-button .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary);
    border: 0;
  }
  .kol-pagination__page-size-select .kol-form-field {
    --form-field-grid-column-2: 2;
  }
  .kol-pagination__page-size-select .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  :host {
    display: flex;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
  }
  .kol-table {
    --kol-table-selection-col-width: calc(68 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__table {
    width: 100%;
    border-spacing: 0;
  }
  .kol-table__head {
    position: sticky;
    top: 0;
    z-index: 9;
  }
  .kol-table__caption {
    min-height: calc(var(--a11y-min-size) + 10px);
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__scroll-container {
    max-height: var(--kol-table-max-height, 80vh);
    overflow: auto;
  }
  .kol-table:has(.kol-table__focus-element:focus) .kol-table__scroll-container {
    outline-color: var(--color-primary-variant);
    outline-style: solid;
    outline-width: 3px;
    outline-offset: 2px;
    transition: outline-offset 0.2s linear;
  }
  .kol-table__focus-element {
    outline: none;
  }
  .kol-table__cell {
    border-color: var(--color-primary);
    border-style: solid;
    position: relative;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 0;
    border-bottom-width: calc(var(--border-width) * 2);
  }
  .kol-table__cell::before {
    background-color: var(--color-surface-current);
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell::after {
    background-color: var(--color-surface-current);
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    bottom: -2px;
    width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell--header {
    color: var(--color-light);
    background-color: var(--color-primary);
    font-weight: normal;
  }
  .kol-table__cell--header .kol-button__interactive-element:focus {
    outline-color: var(--color-mute-variant);
  }
  .kol-table__cell--ascending, .kol-table__cell--descending {
    font-weight: 700;
  }
  .kol-table__cell--ascending .kol-button, .kol-table__cell--descending .kol-button {
    font-weight: 700;
  }
  .kol-table__cell--selection {
    width: calc(68 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell {
    /*
     * The base layer paints the selection and sticky cells white. Header cells keep the
     * accent background of \`&--header\` above, hence the exclusion — without it these later
     * rules of equal weight would win over it.
     */
  }
  .kol-table__cell--selection:not(.kol-table__cell--header), .kol-table__cell--sticky-left:not(.kol-table__cell--header), .kol-table__cell--sticky-right:not(.kol-table__cell--header) {
    background-color: var(--color-surface-current);
  }
  .kol-table__cell--sticky-left:nth-last-child(1 of .kol-table__cell--sticky-left) {
    border-right: 2px solid var(--color-ink);
  }
  .kol-table__cell--sticky-right:nth-child(1 of .kol-table__cell--sticky-right) {
    border-left: 2px solid var(--color-ink);
  }
  .kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell {
    padding-top: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__head-row:nth-child(1 of .kol-table__head-row) .kol-table__cell::before {
    display: none;
  }
  .kol-table__cell-actions {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-table__cell-actions .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-table__cell-actions .kol-button__interactive-element {
    text-align: center;
  }
  .kol-table__cell-actions .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-table__cell-actions .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-table__cell-actions .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-table__cell-actions .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-table__cell-actions .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-table__cell-actions .kol-button--primary, .kol-table__cell-actions .kol-button--secondary, .kol-table__cell-actions .kol-button--tertiary, .kol-table__cell-actions .kol-button--normal, .kol-table__cell-actions .kol-button--danger, .kol-table__cell-actions .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-table__cell-actions .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-table__cell-actions .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-table__cell-actions .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-table__cell-actions .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-table__cell-actions .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-table__cell-actions .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-table__cell-actions .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-table__cell-actions .kol-close-button:is(.kol-button--normal),
  .kol-table__cell-actions .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-table__cell-actions .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-primary);
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--border-width) solid;
    border-radius: var(--border-radius);
    position: relative;
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus:not([aria-disabled], [disabled]) .kol-span__label, .kol-table__cell-actions .kol-link__interactive-element:hover:not([aria-disabled], [disabled]) .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
  .kol-table__cell-actions .kol-link__interactive-element:visited {
    color: var(--color-visited);
  }
  .kol-table__cell-actions .kol-link--small {
    font-size: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-states {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__spacer {
    display: none;
  }
  .kol-table__selection {
    display: flex;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    grid-template-columns: 1fr auto;
    --kol-selection-input-main-color: var(--color-primary);
    --kol-selection-input-off-color: var(--color-subtle);
    --kol-selection-input-focus-color: var(--color-primary-variant);
    --kol-selection-input-hover-color: var(--color-shadow);
    --kol-selection-input-icon-color: var(--color-light);
  }
  .kol-table__selection-input:not(:disabled):hover {
    box-shadow: 0 2px 8px 2px var(--kol-selection-input-hover-color);
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input:focus {
    outline-color: var(--kol-selection-input-focus-color);
    outline-style: solid;
    outline-width: 3px;
    border-color: var(--kol-selection-input-main-color);
    outline-offset: 2px;
  }
  .kol-table__selection-input:focus:hover {
    box-shadow: none;
  }
  .kol-table__selection-input--checkbox {
    background-color: var(--color-light);
    border-color: var(--kol-selection-input-off-color);
    border-radius: 5px;
  }
  .kol-table__selection-input--checkbox:checked {
    background-color: var(--kol-selection-input-main-color);
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input--radio {
    border-color: var(--kol-selection-input-off-color);
    display: flex;
  }
  .kol-table__selection-input--radio:checked {
    border-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-input--radio:checked:before {
    background-color: var(--kol-selection-input-main-color);
  }
  .kol-table__selection-icon {
    color: var(--kol-selection-input-icon-color);
  }
  .kol-table__head-row .kol-table__selection {
    --kol-selection-input-main-color: var(--color-light);
    --kol-selection-input-off-color: var(--color-mute);
    --kol-selection-input-focus-color: var(--color-mute-variant);
    --kol-selection-input-hover-color: var(--color-shadow-inverse);
    --kol-selection-input-icon-color: var(--color-primary);
  }
  .kol-table__loader--shown {
    background: var(--color-surface-current);
  }
  .kol-table__sort {
    display: inline-flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-table__sort-order {
    color: var(--color-primary);
    background-color: var(--color-light);
    border-radius: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(11 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
}`,yn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  :host {
    container: tabs/inline-size;
  }
  .kol-tabs {
    display: grid;
    grid-template-columns: var(--grid-template-columns);
    grid-template-rows: var(--grid-template-rows);
    --kol-tabs-sticky-top: 0;
    --kol-tabs-sticky-bottom: auto;
  }
  .kol-tabs--align-right {
    --button-group-flex-direction: column;
    --button-group-order: 1;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs--align-left {
    --button-group-flex-direction: column;
    --button-group-order: 0;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs--align-bottom {
    --button-group-flex-direction: row;
    --button-group-gap: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    --button-group-order: 1;
    --kol-tabs-sticky-top: auto;
    --kol-tabs-sticky-bottom: 0;
  }
  .kol-tabs--align-top {
    --button-group-flex-direction: row;
    --button-group-gap: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    --button-group-order: 0;
  }
  .kol-tabs--sticky .kol-tabs__button-group {
    position: sticky;
    top: var(--kol-tabs-sticky-top);
    bottom: var(--kol-tabs-sticky-bottom);
    height: -moz-min-content;
    height: min-content;
    align-items: start;
  }
  .kol-tabs__button-group {
    background-color: var(--kol-a11y-background-color);
    gap: var(--button-group-gap);
    order: var(--button-group-order);
    flex-wrap: wrap;
  }
  .kol-tabs__tablist {
    display: flex;
    gap: var(--button-group-gap);
    flex-wrap: wrap;
  }
  .kol-tabs .kol-button {
    color: var(--color-subtle);
    background-color: transparent;
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: 0;
    font-size: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    line-height: 1.2;
    border: none;
    font-style: normal;
    /* border-radius for outline*/
  }
  .kol-tabs .kol-button .kol-button__interactive-element {
    border-radius: var(--border-radius);
    border: none;
  }
  .kol-tabs .kol-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover {
    color: var(--color-primary);
  }
  .kol-tabs .kol-button.primary, .kol-tabs .kol-button.selected {
    color: var(--color-primary);
  }
  .kol-tabs .kol-button:not(.kol-tabs .kol-button.selected) .kol-span__container {
    padding-bottom: 0.25em;
  }
  .kol-tabs .kol-button.selected .kol-span__container {
    border-bottom: 0.25em solid;
  }
  .kol-tabs .kol-button .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs__content {
    padding: 0.25em 0;
  }
  .kol-tabs__panel {
    height: 100%;
  }
  @container tabs (width < 400px) {
    .kol-tabs {
      --grid-template-columns: 1fr;
      --grid-template-rows: max-content 1fr;
      --button-group-order: 0;
      --button-group-gap: 0;
      --button-group-flex-direction: column;
    }
    .kol-tabs__tablist {
      flex: 1;
    }
  }
}`,wn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-alert :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-alert .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-alert .kol-button__interactive-element {
    text-align: center;
  }
  .kol-alert .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-alert .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-alert .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-alert .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-alert .kol-button--primary, .kol-alert .kol-button--secondary, .kol-alert .kol-button--tertiary, .kol-alert .kol-button--normal, .kol-alert .kol-button--danger, .kol-alert .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-alert .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-alert .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-alert .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-alert .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-alert .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-alert .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-alert .kol-close-button:is(.kol-button--normal),
  .kol-alert .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-alert {
    /*
     * Flat on whatever it was placed on: an error message below an input is not a panel floating
     * above the page. The card variant below lifts itself out of this with its accent frame.
     */
    background-color: var(--color-surface-current);
    width: 100%;
    overflow: unset;
  }
  .kol-alert--variant-msg {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) {
    display: flex;
  }
  .kol-alert--variant-msg:not(:has(.kol-alert__heading)) .kol-alert__closer {
    order: 10; /* damit er immer ganz rechts ist */
  }
  .kol-alert--variant-card {
    --kol-surface: var(--alert-accent-color);
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) var(--color-shadow));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    grid-template-areas: "icon heading close" "content content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width) solid var(--alert-accent-color);
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-subtle);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-danger);
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-primary);
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-success);
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-warning);
  }
  /* The closer renders ButtonFC directly: \`kol-alert__closer\` and \`kol-button\` sit on the same
     element, so the former descendant custom-property rules now target the closer itself. The
     extra \`.kol-button\` compound keeps 3-class specificity (matching the pre-merge descendant
     selector) so these rules still win over \`.kol-close-button:is(.kol-button--normal)\` in
     \`button.scss\`, which is tied at 2 classes otherwise and wins by source order alone. */
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-accent-color);
    /* The closer's grid area spans the icon/heading row and the content row (see
       @shared/_alert.mixin.scss). Without an explicit height, the \`display: flex\` button
       stretches to the combined height of both rows plus the row-gap between them even with
       \`align-self: self-start\` on \`.kol-close-button\` — min-height alone isn't enough once
       row-gap + row heights exceed it. The \`variant-card\` closer must NOT get this: its grid
       area is the header row only, and it is meant to stretch to that row's real height. */
    height: var(--a11y-min-size);
  }
  .kol-alert--variant-card .kol-alert__closer.kol-button {
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    --text-color: var(--color-light);
  }
  .kol-alert--variant-msg .kol-alert__heading {
    color: var(--alert-accent-color);
    padding-top: calc(var(--spacing) / 2);
  }
  .kol-alert--variant-card .kol-alert__heading {
    color: var(--color-light);
    display: flex;
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-alert__icon {
    color: var(--color-light);
    padding: 0;
  }
  .kol-alert--variant-msg .kol-alert__icon {
    color: var(--alert-accent-color);
    align-self: center;
  }
  .kol-alert--variant-card .kol-alert__icon {
    display: flex;
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-size: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    padding-block: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__content {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --form-field-grid-column-1: 1;
    --form-field-grid-column-2: 1;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field__label .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-form-field__label .kol-button__interactive-element {
    text-align: center;
  }
  .kol-form-field__label .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-form-field__label .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-form-field__label .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-form-field__label .kol-button--primary, .kol-form-field__label .kol-button--secondary, .kol-form-field__label .kol-button--tertiary, .kol-form-field__label .kol-button--normal, .kol-form-field__label .kol-button--danger, .kol-form-field__label .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-form-field__label .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-form-field__label .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-form-field__label .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-form-field__label .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-form-field__label .kol-close-button:is(.kol-button--normal),
  .kol-form-field__label .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    --kol-surface: var(--color-overlay);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-form-field__label {
    display: flex;
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    order: 2;
    grid-column: var(--form-field-grid-column-1);
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__input {
    order: 3;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter {
    order: 4;
    grid-column: var(--form-field-grid-column-2);
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
  }
  .kol-form-field__hint {
    order: 5;
    grid-column: var(--form-field-grid-column-2);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    /* The hint keeps its full contrast: unlike the label it is not part of the inactive control and
       can explain why the field is disabled. */
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 0.5;
  }
  .kol-form-field--left {
    --form-field-grid-column-2: 2;
    grid-template-columns: minmax(max-content, 200px) minmax(200px, 1fr);
  }
  .kol-form-field--left .kol-form-field__label {
    align-items: center;
  }
  .kol-input-container {
    --kol-surface: var(--color-light);
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 2px;
    -moz-column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
  }
  .kol-input-container__adornment {
    min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start > .kol-icon:first-child {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end > .kol-icon:last-child {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container--disabled {
    --kol-surface: var(--color-mute);
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container:has(.kol-input--readonly), .kol-input-container:has(.kol-textarea--readonly), .kol-input-container--disabled {
    border-color: var(--color-mute-variant);
    border-width: 1px;
    border-bottom: 2px solid var(--color-subtle);
  }
  .kol-input-container:has(.kol-input--readonly) .kol-input-container__container, .kol-input-container:has(.kol-textarea--readonly) .kol-input-container__container, .kol-input-container--disabled .kol-input-container__container {
    padding-top: 1px;
  }
  .kol-input-container__smart-button .kol-button__interactive-element:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input {
    background-color: transparent;
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-input::placeholder {
    color: var(--color-subtle);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-textarea {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start .kol-input-container__smart-button + .kol-input-container__icon) .kol-textarea {
    padding-left: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-textarea {
    padding-right: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-textarea {
    padding-right: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__label {
    order: 2;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__counter {
    order: 4;
  }
  .kol-form-field__hint {
    order: 5;
  }
  .kol-textarea {
    background-color: transparent;
    display: block;
    height: 100%;
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    overflow: auto;
    line-height: 1.5em;
    border: none;
  }
  .kol-textarea::-moz-placeholder {
    color: var(--color-subtle);
  }
  .kol-textarea::placeholder {
    color: var(--color-subtle);
  }
  .kol-textarea:focus {
    outline: none;
  }
}`,zn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-button {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-button__interactive-element {
    text-align: center;
  }
  .kol-button__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-button--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-button--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-button--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-button--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-button--primary, .kol-button--secondary, .kol-button--tertiary, .kol-button--normal, .kol-button--danger, .kol-button--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-button--primary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--secondary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--tertiary .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--normal .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text, .kol-button--ghost .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-button--danger .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-button__text {
    outline-color: var(--color-danger);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-button__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-button__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-button--normal),
  .kol-close-button .kol-button--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-link {
    /* The shared skeleton mixin sets \`text-align: left\` on the interactive element (copied from
       the anchor case). A real \`<button>\` had the user-agent \`text-align: center\` before the
       migration, so a wrapping label (e.g. a narrow icon-only pill) would otherwise align left
       instead of centred. */
  }
  .kol-link__interactive-element {
    text-align: center;
  }
  .kol-link__text {
    border-style: solid;
    border-radius: var(--border-radius);
    border-width: var(--border-width);
    font-weight: 700;
  }
  .kol-link--primary {
    --text-background-color: var(--color-primary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-light);
  }
  .kol-link--secondary {
    --text-background-color: var(--color-secondary);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-link--tertiary {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-primary);
    --text-color: var(--color-primary);
  }
  .kol-link--normal {
    --text-background-color: var(--color-light);
    --text-border-color: var(--color-text);
    --text-color: var(--color-text);
  }
  .kol-link--danger {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
    --text-color: var(--color-light);
  }
  .kol-link--ghost {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
  }
  .kol-link--primary, .kol-link--secondary, .kol-link--tertiary, .kol-link--normal, .kol-link--danger, .kol-link--ghost {
    /* State predicates live on the interactive element: on the wrapper \`:not([disabled])\`
       would always be true, re-enabling hover styling for disabled buttons. Plain
       descendants, because \`&__interactive-element\` inside a modifier block would expand to
       the dead \`.kol-button--primary__interactive-element\`. The mixin is also included for
       \`kol-link\`: anchors carry no native \`disabled\`, their disabled state is \`aria-disabled\`. */
  }
  .kol-link--primary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--secondary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--tertiary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--normal .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover, .kol-link--ghost .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-primary-variant);
    --text-border-color: var(--color-primary-variant);
    --text-color: var(--color-light);
  }
  .kol-link--primary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--secondary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--tertiary .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--normal .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text, .kol-link--ghost .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover {
    --text-background-color: var(--color-danger);
    --text-border-color: var(--color-danger);
  }
  .kol-link--danger .kol-link__interactive-element:not([disabled], [aria-disabled=true]):hover .kol-link__text {
    outline-color: var(--color-danger);
  }
  .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    transition-duration: 0.5s;
    transition-property: background-color, color, border-color;
  }
  .kol-link__text:hover {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: 0 2px 8px 2px var(--color-shadow);
    border-color: var(--text-border-color);
  }
  .kol-link--hide-label .kol-link__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-link__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
  }
  .kol-link__interactive-element:is(:disabled, [aria-disabled=true]) {
    cursor: not-allowed;
  }
  .kol-close-button {
    align-self: self-start;
    /* The alert renders its closer as \`ButtonFC\` directly, so \`kol-close-button\` and the
       variant class sit on the same element there; the card still keeps the hook on a wrapper
       around the button. Both shapes stay addressed until the hook moves onto the button root
       everywhere. Specificity is 2 classes either way, as before the alert migration. */
  }
  .kol-close-button:is(.kol-link--normal),
  .kol-close-button .kol-link--normal {
    --text-background-color: transparent;
    --text-border-color: transparent;
    --text-color: var(--color-primary);
    --text-box-shadow: none;
    --kol-focus-outline-offset: -2px;
  }
  .kol-toolbar {
    --kol-surface: var(--color-light);
    --kol-toolbar-item-border-radius: 0;
    background-color: var(--color-light);
    border-radius: var(--border-radius);
  }
  .kol-toolbar--orientation-horizontal .kol-toolbar__item .kol-span {
    border-right: 0;
  }
  .kol-toolbar--orientation-horizontal .kol-toolbar__item:first-child .kol-span {
    --kol-toolbar-item-border-radius: var(--border-radius) 0 0 var(--border-radius);
  }
  .kol-toolbar--orientation-horizontal .kol-toolbar__item:last-child .kol-span {
    --kol-toolbar-item-border-radius: 0 var(--border-radius) var(--border-radius) 0;
    border-right: var(--border-width) solid var(--text-border-color);
  }
  .kol-toolbar--orientation-vertical .kol-toolbar__item .kol-span {
    border-bottom: 0;
  }
  .kol-toolbar--orientation-vertical .kol-toolbar__item:first-child .kol-span {
    --kol-toolbar-item-border-radius: var(--border-radius) var(--border-radius) 0 0;
  }
  .kol-toolbar--orientation-vertical .kol-toolbar__item:last-child .kol-span {
    --kol-toolbar-item-border-radius: 0 0 var(--border-radius) var(--border-radius);
    border-bottom: var(--border-width) solid var(--text-border-color);
  }
  .kol-toolbar .kol-toolbar__item .kol-span {
    border-radius: var(--kol-toolbar-item-border-radius);
  }
  .kol-toolbar hr {
    border-color: var(--color-text);
    border-style: solid;
  }
}`,Tn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-tree-item {
    --indentation: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tree-item__link {
    display: block;
    border: 1px solid transparent;
  }
  .kol-tree-item__link .kol-link {
    color: var(--color-text);
    padding-left: max(var(--indentation) * var(--level));
    text-align: left;
  }
  .kol-tree-item__link {
    /* The padding-right lives on the anchor: its focus outline has to reach the row edge
       so that it covers the list frame exactly like the former full-width anchor did. */
  }
  .kol-tree-item__link .kol-link__interactive-element {
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tree-item__link:hover, .kol-tree-item__link:focus-within {
    background-color: var(--color-primary-variant);
    border: 1px solid var(--color-primary);
  }
  .kol-tree-item__link:hover .kol-link__interactive-element, .kol-tree-item__link:focus-within .kol-link__interactive-element {
    color: var(--color-light);
    outline: 0;
  }
  .kol-tree-item__link--active {
    background-color: var(--color-primary);
  }
  .kol-tree-item__link--active .kol-link {
    color: var(--color-light);
  }
  .kol-tree-item__toggle-button:hover .kol-tree-item__toggle-button-icon {
    transform: scale(1.6);
  }
  .kol-tree-item__text {
    text-decoration: none;
  }
}`,Bn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-tree__treeview-navigation {
    border-radius: var(--border-radius);
    border: 2px solid transparent;
  }
  .kol-tree:focus-within {
    outline: 0;
  }
  .kol-tree:focus-within ul {
    border: 2px solid var(--color-primary);
  }
}`,Sn=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Badge theme styles for every shadow root that renders \`BadgeFC\` - \`kol-badge\` and \`kol-version\`.
 * Theme sheets are adopted per tag name, so a second consumer needs its own entry that includes
 * these rules (same pattern as \`kol-link\`).
 */
@layer kol-theme-component {
  /* \`kol-version\` renders \`BadgeFC\` inline, so it needs the badge theme styles in its own sheet. */
  .kol-badge {
    border-radius: var(--border-radius);
    font-style: normal;
  }
  .kol-badge--has-smart-button {
    align-items: center;
  }
  .kol-badge {
    /* \`kol-badge__smart-button\` sits on the \`.kol-button\` block itself. */
  }
  .kol-badge__smart-button {
    color: inherit;
    /* Box styles and hover belong to the interactive element: on the block the padding
       would stack on top of the inner button's a11y min-size and grow the badge. */
  }
  .kol-badge__smart-button .kol-button__interactive-element {
    padding: calc(3.2 * 1rem / var(--kolibri-root-font-size, 16));
    border-bottom-right-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }
  .kol-badge__smart-button .kol-button__interactive-element:not([disabled], [aria-disabled=true]):hover {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-badge__smart-button .kol-button__text {
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-style: normal;
  }
  .kol-badge__label {
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    font-style: normal;
  }
  .kol-badge__label .kol-span__container {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,An=`@charset "UTF-8";
/* forward the rem function */
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
/*
 * Dark counterparts of the theme palette.
 *
 * These are SASS variables on purpose: only the \`--color-*\` tokens declared in \`global.scss\` are a
 * documented customization point. The raw values are resolved at build time so they cannot leak
 * into the global cascade and become an unintended part of the public API.
 *
 * Each value keeps the hue of its light counterpart and mirrors its lightness, with the saturation
 * moderated for a dark canvas. \`--color-light\` is not "white" but "the surface, and the color used
 * *on* an accent" — both roles flip together, so a light-blue primary automatically carries dark
 * text in dark mode and no usage has to be split into a second token.
 */
/*
 * Elevation.
 *
 * The rule is "a lighter surface sits higher". A light palette cannot express it — every surface
 * there is white — so in light mode all three levels collapse onto \`#ffffff\` and depth is carried
 * by the shadow below. In dark mode the surfaces themselves carry it and the shadow is switched
 * off (see \`--color-shadow\` in \`global.scss\`):
 *
 *   0  page canvas, and the host box every component paints behind itself
 *   1  a raised surface: card, input, table cell, drawer
 *   2  a floating one: dialog, popover, tooltip, suggestion list
 *
 * Level 0 is the grey the sample applications paint their page with; keep the two in sync, the
 * page background in \`color-scheme.css\` states the same value literally.
 */
/*
 * The hard edge that replaces the blurred elevation shadow in dark mode. Chosen to clear 3:1
 * against all three surface levels, the highest one included.
 */
/*
 * Maximum contrast foreground. The light branch is pure black on purpose: the base layer of
 * \`@public-ui/components\` hardcodes \`black\` in a handful of places, and the theme neutralizes those
 * with this token without moving a single light-mode pixel.
 */
/*
 * Font Awesome and Codicons are peer dependencies of this package. The font files are no longer
 * bundled: the glyph classes below style the icons inside the shadow roots, while the
 * \`@font-face\` declarations come from the peer dependency's CSS that the application imports
 * once at document level (see BREAKING_CHANGES.v5.md).
 */
@layer kol-theme-global {
  :host {
    /*
     * Every \`light-dark()\` below resolves against \`color-scheme\`, which this theme deliberately
     * does not declare. \`color-scheme\` is an inherited property and inheritance follows the flat
     * tree, so each component picks up whatever the document sets around it. A declaration here
     * would replace that value instead, and the page and the components in it could disagree.
     *
     * The application therefore owns the scheme, in plain CSS: \`:root { color-scheme: light dark }\`
     * to follow the operating system, \`color-scheme: dark\` on any element to force a subtree.
     * \`color-scheme.css\` in this package ships exactly that.
     */
    --border-radius: var(--kolibri-border-radius, 5px);
    --inner-border-radius: var(--kolibri-border-radius, 4px);
    --font-family: var(--kolibri-font-family, Verdana, Arial, Calibri, Helvetica, sans-serif);
    --font-size: var(--kolibri-font-size, calc(16 * 1rem / var(--kolibri-root-font-size, 16)));
    --spacing: var(--kolibri-spacing, calc(4 * 1rem / var(--kolibri-root-font-size, 16)));
    --border-width: var(--kolibri-border-width, 1px);
    --color-primary: var(--kolibri-color-primary, light-dark(#003a5c, #86c5ea));
    --color-primary-variant: var(--kolibri-color-primary-variant, light-dark(#005a8f, #b6dff6));
    --color-secondary: var(--kolibri-color-secondary, light-dark(#ccebf7, #193743));
    --color-danger: var(--kolibri-color-danger, light-dark(#ad003a, #f391b1));
    --color-warning: var(--kolibri-color-warning, light-dark(#c44931, #f29988));
    --color-success: var(--kolibri-color-success, light-dark(#005c45, #69d3b9));
    --color-subtle: var(--kolibri-color-subtle, light-dark(#576164, #a1acaf));
    /*
     * Elevation level 0: the page canvas. This is what the host box of every component paints
     * behind itself, so a component placed straight on the page disappears into it instead of
     * reading as a panel floating on top of it.
     */
    --color-surface: var(--kolibri-color-surface, light-dark(#ffffff, #14181a));
    /*
     * Elevation level 1: a raised surface — card, input, table cell, drawer — and, unchanged, the
     * color used *on* an accent. Both roles flip together, so a light-blue primary automatically
     * carries dark text in dark mode.
     */
    --color-light: var(--kolibri-color-light, light-dark(#ffffff, #1c2021));
    /*
     * Elevation level 2: a surface floating above the rest of the page — dialog, popover, tooltip,
     * suggestion list.
     */
    --color-overlay: var(--kolibri-color-overlay, light-dark(#ffffff, #262c2e));
    --color-text: var(--kolibri-color-text, light-dark(#202020, #e9ebec));
    --color-mute: var(--kolibri-color-mute, light-dark(#f2f3f4, #272c2f));
    --color-mute-variant: var(--kolibri-color-mute-variant, light-dark(#bec5c9, #41494e));
    --color-visited: var(
    	--kolibri-color-visited,
    	light-dark(#551a8b, #c39de7)
    );
    /*
     * Maximum contrast foreground, kept apart from \`--color-text\` because the base layer of
     * \`@public-ui/components\` hardcodes \`black\` in places the theme has to neutralize. The light
     * branch is pure black, so neutralizing them costs no light-mode pixel.
     */
    --color-ink: var(--kolibri-color-ink, light-dark(#000000, #e9ebec));
    /*
     * Depth in dark mode is carried by the surface scale alone: a blurred shadow on a dark canvas
     * only muddies the boundary it is meant to draw, so every shadow token below resolves to
     * \`transparent\` there and \`--color-edge\` takes over with a hard one pixel edge. Both branches
     * are expressed purely as colors — \`light-dark()\` is a color function and cannot switch a
     * \`box-shadow\` geometry — so neither branch moves a pixel in the other.
     *
     * Ambient elevation shadow cast on the page.
     */
    --color-shadow: var(--kolibri-color-shadow, light-dark(rgb(8, 35, 48, 0.24), transparent));
    /*
     * The same shadow for elements sitting *on* an accent surface, whose lightness inverts opposite
     * to the page.
     */
    --color-shadow-inverse: var(--kolibri-color-shadow-inverse, light-dark(rgb(255, 255, 255, 0.24), transparent));
    /*
     * Shadow used as a border: \`--color-subtle\` pushed 80% towards black to keep the 3:1 contrast a
     * card, dialog or accordion outline needs.
     */
    --color-shadow-contrast: var(--kolibri-color-shadow-contrast, light-dark(color-mix(in srgb, black 80%, var(--color-subtle)), transparent));
    /*
     * The hard edge that replaces those shadows in dark mode, drawn as a spread-only ring by the
     * \`kol-elevation-outline\` mixin. Transparent in light mode, where the shadows above draw the
     * boundary instead.
     */
    --color-edge: var(--kolibri-color-edge, light-dark(transparent, #6c767a));
    /*
     * Laid *over* the user agent's own \`::backdrop\`, never replacing it — see \`mixins/dialog.scss\`.
     * Transparent in light mode, so the browser default is all that is painted there.
     */
    --color-backdrop: var(--kolibri-color-backdrop, light-dark(transparent, rgb(0, 0, 0, 0.55)));
    /*
     * Surfaces that only the dark scheme names: in light mode they stay transparent, so what the
     * base layer paints there does not move.
     */
    --color-surface-raised: var(--kolibri-color-surface-raised, light-dark(transparent, var(--color-light)));
    --color-surface-raised-disabled: var(--kolibri-color-surface-raised-disabled, light-dark(transparent, var(--color-mute)));
    /* The blurred drawer shadow of the light scheme; dark mode draws \`--color-edge\` instead. */
    --color-shadow-subtle: var(--kolibri-color-shadow-subtle, light-dark(var(--color-subtle), transparent));
    /*
     * \`kol-a11y\` paints the host box of every component from these two tokens (see \`a11y.scss\` in
     * \`@public-ui/components\`). Overriding the tokens rather than \`color\` / \`background-color\`
     * leaves that layer's intent intact and keeps the light rendering byte identical.
     *
     * \`--kol-surface\` is how a container tells the components placed inside it which surface they
     * are standing on. It is an inherited property and inheritance follows the flat tree, so a
     * declaration on a card's content box reaches the host box of every component slotted into it —
     * a button inside a card matches the card, not the page behind it. Nothing declares it at
     * document level, so a component on the page falls back to level 0.
     *
     * \`--color-surface-current\` reads that same answer back: whichever level the component is
     * standing on, and therefore the color its own host box is painted with. It is what the base
     * layer means wherever it hardcodes \`white\` to make something opaque against the component's
     * own background, such as a sticky table cell.
     */
    --color-surface-current: var(--kol-surface, var(--color-surface));
    --kol-a11y-font-color: var(--color-ink);
    --kol-a11y-background-color: var(--color-surface-current);
  }
  :host {
    font-family: var(--font-family);
    font-size: var(--font-size);
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: 0;
    padding: 0;
  }
  *[tabindex]:focus,
  .kol-input:not(.checkbox, .radio) .input:focus-within,
  .kol-input:is(.checkbox, .radio) input:focus,
  summary:focus {
    outline-color: var(--color-primary-variant);
    outline-style: solid;
    outline-width: 3px;
    outline-offset: 2px;
    transition: outline-offset 0.2s linear;
  }
  /*
   * The abbreviation with its tooltip is a plain tab stop: it draws the same ring as the
   * interactive elements of this theme.
   */
  .kol-abbr:focus {
    outline: var(--color-primary-variant) solid calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-headline {
    font-weight: 700;
  }
  .kol-tooltip__floating {
    border-radius: var(--border-radius);
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-tooltip__arrow {
    color: var(--color-ink);
    background-color: var(--color-overlay);
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-tooltip__content {
    color: var(--color-ink);
    background-color: var(--color-overlay);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
  }
  /*
   * \`kol-spin\` has no entry in the theme's tag map, so it only ever receives this global sheet.
   * The base layer paints the dot ring white and falls back to a different literal per rule in the
   * \`--kol-spin-color\` chain (#000 for the dot, #333 for the cycle ring); the rules below restate
   * exactly those literals in the light branch, so nothing moves, and give the dark branch a
   * visible spinner. The animated arc of the cycle variant is driven by \`@keyframes\` colour stops
   * in the base layer, which read the two \`--kol-theme-spin-color*\` tokens.
   */
  .kol-spin {
    --kol-theme-spin-color: light-dark(#000000, #e9ebec);
    --kol-theme-spin-color-start: light-dark(#ffffff, #1c2021);
  }
  .kol-spin__spinner--dot .kol-spin__spinner-element {
    background-color: var(--kol-spin-color, light-dark(#000000, #e9ebec));
    border-color: var(--color-light);
  }
  .kol-spin__spinner--cycle .kol-spin__loader::before {
    border-color: var(--kol-spin-color, light-dark(#333333, #e9ebec));
  }
  .kol-span,
  .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .badge-text-hint {
    color: var(--color-text);
    background-color: var(--color-mute-variant);
    border-radius: 3px;
    padding: 0 0.3em;
  }
  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  /* A disabled \`fieldset\` only groups its controls, which are dimmed themselves. */
  .disabled label,
  .disabled:focus-within label,
  [aria-disabled=true],
  [aria-disabled=true]:focus,
  [disabled]:where(:not(fieldset)),
  [disabled]:where(:not(fieldset)):focus {
    opacity: 0.5;
  }
  /*
   * The icon font rules ship once in this global sheet instead of in every component sheet. The
   * adopter places this sheet in every shadow root as one shared \`CSSStyleSheet\`, so each root
   * receives the rules either way, while the icon CSS exists once instead of per component. No
   * component rule targets the \`.fa-*\`/\`.codicon-*\` classes, so the rules resolve identically
   * from this lower layer.
   *
   * \`kol-icon\` has no entry in the theme's tag map, so — like \`kol-spin\` — it only ever receives
   * this global sheet, which is exactly where its font rules live.
   */
  /*!
  * Font Awesome Free 6.1.1 by @fontawesome - https://fontawesome.com
  * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
  * Copyright 2022 Fonticons, Inc.
  */
  .fa {
    font-family: var(--fa-style-family, "Font Awesome 6 Free");
    font-weight: var(--fa-style, 900);
  }
  .fa,
  .fas,
  .fa-solid,
  .far,
  .fa-regular,
  .fab,
  .fa-brands {
    font-variant: normal;
    line-height: 1;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    font-style: normal;
    text-rendering: auto;
  }
  .fa-1x {
    font-size: 1em;
  }
  .fa-2x {
    font-size: 2em;
  }
  .fa-3x {
    font-size: 3em;
  }
  .fa-4x {
    font-size: 4em;
  }
  .fa-5x {
    font-size: 5em;
  }
  .fa-6x {
    font-size: 6em;
  }
  .fa-7x {
    font-size: 7em;
  }
  .fa-8x {
    font-size: 8em;
  }
  .fa-9x {
    font-size: 9em;
  }
  .fa-10x {
    font-size: 10em;
  }
  .fa-2xs {
    vertical-align: 0.225em;
    font-size: 0.625em;
    line-height: 0.1em;
  }
  .fa-xs {
    vertical-align: 0.125em;
    font-size: 0.75em;
    line-height: 0.0833em;
  }
  .fa-sm {
    vertical-align: 0.0536em;
    font-size: 0.875em;
    line-height: 0.0714em;
  }
  .fa-lg {
    vertical-align: -0.075em;
    font-size: 1.25em;
    line-height: 0.05em;
  }
  .fa-xl {
    vertical-align: -0.125em;
    font-size: 1.5em;
    line-height: 0.0417em;
  }
  .fa-2xl {
    vertical-align: -0.1875em;
    font-size: 2em;
    line-height: 0.0313em;
  }
  .fa-fw {
    width: 1.25em;
    text-align: center;
  }
  .fa-ul {
    margin-left: var(--fa-li-margin, 2.5em);
    padding-left: 0;
    list-style-type: none;
  }
  .fa-ul > li {
    position: relative;
  }
  .fa-li {
    position: absolute;
    left: calc(var(--fa-li-width, 2em) * -1);
    width: var(--fa-li-width, 2em);
    line-height: inherit;
    text-align: center;
  }
  .fa-border {
    border-color: var(--fa-border-color, #eee);
    border-style: var(--fa-border-style, solid);
    border-radius: var(--fa-border-radius, 0.1em);
    padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
    border-width: var(--fa-border-width, 0.08em);
  }
  .fa-pull-left {
    float: left;
    margin-right: var(--fa-pull-margin, 0.3em);
  }
  .fa-pull-right {
    float: right;
    margin-left: var(--fa-pull-margin, 0.3em);
  }
  .fa-beat {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-beat;
    animation-timing-function: var(--fa-animation-timing, ease-in-out);
  }
  .fa-bounce {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-bounce;
    animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }
  .fa-fade {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-fade;
    animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
  }
  .fa-beat-fade {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-beat-fade;
    animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
  }
  .fa-flip {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-flip;
    animation-timing-function: var(--fa-animation-timing, ease-in-out);
  }
  .fa-shake {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-shake;
    animation-timing-function: var(--fa-animation-timing, linear);
  }
  .fa-spin {
    animation-delay: var(--fa-animation-delay, 0);
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 2s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-spin;
    animation-timing-function: var(--fa-animation-timing, linear);
  }
  .fa-spin-reverse {
    --fa-animation-direction: reverse;
  }
  .fa-pulse,
  .fa-spin-pulse {
    animation-direction: var(--fa-animation-direction, normal);
    animation-duration: var(--fa-animation-duration, 1s);
    animation-iteration-count: var(--fa-animation-iteration-count, infinite);
    animation-name: fa-spin;
    animation-timing-function: var(--fa-animation-timing, steps(8));
  }
  @media (prefers-reduced-motion: reduce) {
    .fa-beat,
    .fa-bounce,
    .fa-fade,
    .fa-beat-fade,
    .fa-flip,
    .fa-pulse,
    .fa-shake,
    .fa-spin,
    .fa-spin-pulse {
      animation-delay: -1ms;
      animation-duration: 1ms;
      animation-iteration-count: 1;
      transition-delay: 0s;
      transition-duration: 0s;
    }
  }
  @keyframes fa-beat {
    0%, 90% {
      transform: scale(1);
    }
    45% {
      transform: scale(var(--fa-beat-scale, 1.25));
    }
  }
  @keyframes fa-beat {
    0%, 90% {
      transform: scale(1);
    }
    45% {
      transform: scale(var(--fa-beat-scale, 1.25));
    }
  }
  @keyframes fa-bounce {
    0% {
      transform: scale(1, 1) translateY(0);
    }
    10% {
      transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
    }
    30% {
      transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
    }
    50% {
      transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
    }
    57% {
      transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
    }
    64% {
      transform: scale(1, 1) translateY(0);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }
  @keyframes fa-bounce {
    0% {
      transform: scale(1, 1) translateY(0);
    }
    10% {
      transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
    }
    30% {
      transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
    }
    50% {
      transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
    }
    57% {
      transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
    }
    64% {
      transform: scale(1, 1) translateY(0);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }
  @keyframes fa-fade {
    50% {
      opacity: var(--fa-fade-opacity, 0.4);
    }
  }
  @keyframes fa-fade {
    50% {
      opacity: var(--fa-fade-opacity, 0.4);
    }
  }
  @keyframes fa-beat-fade {
    0%, 100% {
      opacity: var(--fa-beat-fade-opacity, 0.4);
      transform: scale(1);
    }
    50% {
      opacity: 1;
      transform: scale(var(--fa-beat-fade-scale, 1.125));
    }
  }
  @keyframes fa-beat-fade {
    0%, 100% {
      opacity: var(--fa-beat-fade-opacity, 0.4);
      transform: scale(1);
    }
    50% {
      opacity: 1;
      transform: scale(var(--fa-beat-fade-scale, 1.125));
    }
  }
  @keyframes fa-flip {
    50% {
      transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
    }
  }
  @keyframes fa-flip {
    50% {
      transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
    }
  }
  @keyframes fa-shake {
    0% {
      transform: rotate(-15deg);
    }
    4% {
      transform: rotate(15deg);
    }
    8%, 24% {
      transform: rotate(-18deg);
    }
    12%, 28% {
      transform: rotate(18deg);
    }
    16% {
      transform: rotate(-22deg);
    }
    20% {
      transform: rotate(22deg);
    }
    32% {
      transform: rotate(-12deg);
    }
    36% {
      transform: rotate(12deg);
    }
    40%, 100% {
      transform: rotate(0deg);
    }
  }
  @keyframes fa-shake {
    0% {
      transform: rotate(-15deg);
    }
    4% {
      transform: rotate(15deg);
    }
    8%, 24% {
      transform: rotate(-18deg);
    }
    12%, 28% {
      transform: rotate(18deg);
    }
    16% {
      transform: rotate(-22deg);
    }
    20% {
      transform: rotate(22deg);
    }
    32% {
      transform: rotate(-12deg);
    }
    36% {
      transform: rotate(12deg);
    }
    40%, 100% {
      transform: rotate(0deg);
    }
  }
  @keyframes fa-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  @keyframes fa-spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  .fa-rotate-90 {
    transform: rotate(90deg);
  }
  .fa-rotate-180 {
    transform: rotate(180deg);
  }
  .fa-rotate-270 {
    transform: rotate(270deg);
  }
  .fa-flip-horizontal {
    transform: scale(-1, 1);
  }
  .fa-flip-vertical {
    transform: scale(1, -1);
  }
  .fa-flip-both,
  .fa-flip-horizontal.fa-flip-vertical {
    transform: scale(-1, -1);
  }
  .fa-rotate-by {
    transform: rotate(var(--fa-rotate-angle, none));
  }
  .fa-stack {
    display: inline-block;
    position: relative;
    width: 2.5em;
    height: 2em;
    vertical-align: middle;
    line-height: 2em;
  }
  .fa-stack-1x,
  .fa-stack-2x {
    position: absolute;
    left: 0;
    z-index: var(--fa-stack-z-index, auto);
    width: 100%;
    text-align: center;
  }
  .fa-stack-1x {
    line-height: inherit;
  }
  .fa-stack-2x {
    font-size: 2em;
  }
  .fa-inverse {
    color: var(--fa-inverse, #fff);
  }
  /* Font Awesome uses the Unicode Private Use Area (PUA) to ensure screen
  readers do not read off random characters that represent icons */
  .fa-0::before {
    content: "0";
  }
  .fa-1::before {
    content: "1";
  }
  .fa-2::before {
    content: "2";
  }
  .fa-3::before {
    content: "3";
  }
  .fa-4::before {
    content: "4";
  }
  .fa-5::before {
    content: "5";
  }
  .fa-6::before {
    content: "6";
  }
  .fa-7::before {
    content: "7";
  }
  .fa-8::before {
    content: "8";
  }
  .fa-9::before {
    content: "9";
  }
  .fa-a::before {
    content: "A";
  }
  .fa-address-book::before {
    content: "\\f2b9";
  }
  .fa-contact-book::before {
    content: "\\f2b9";
  }
  .fa-address-card::before {
    content: "\\f2bb";
  }
  .fa-contact-card::before {
    content: "\\f2bb";
  }
  .fa-vcard::before {
    content: "\\f2bb";
  }
  .fa-align-center::before {
    content: "\\f037";
  }
  .fa-align-justify::before {
    content: "\\f039";
  }
  .fa-align-left::before {
    content: "\\f036";
  }
  .fa-align-right::before {
    content: "\\f038";
  }
  .fa-anchor::before {
    content: "\\f13d";
  }
  .fa-anchor-circle-check::before {
    content: "\\e4aa";
  }
  .fa-anchor-circle-exclamation::before {
    content: "\\e4ab";
  }
  .fa-anchor-circle-xmark::before {
    content: "\\e4ac";
  }
  .fa-anchor-lock::before {
    content: "\\e4ad";
  }
  .fa-angle-down::before {
    content: "\\f107";
  }
  .fa-angle-left::before {
    content: "\\f104";
  }
  .fa-angle-right::before {
    content: "\\f105";
  }
  .fa-angle-up::before {
    content: "\\f106";
  }
  .fa-angles-down::before {
    content: "\\f103";
  }
  .fa-angle-double-down::before {
    content: "\\f103";
  }
  .fa-angles-left::before {
    content: "\\f100";
  }
  .fa-angle-double-left::before {
    content: "\\f100";
  }
  .fa-angles-right::before {
    content: "\\f101";
  }
  .fa-angle-double-right::before {
    content: "\\f101";
  }
  .fa-angles-up::before {
    content: "\\f102";
  }
  .fa-angle-double-up::before {
    content: "\\f102";
  }
  .fa-ankh::before {
    content: "\\f644";
  }
  .fa-apple-whole::before {
    content: "\\f5d1";
  }
  .fa-apple-alt::before {
    content: "\\f5d1";
  }
  .fa-archway::before {
    content: "\\f557";
  }
  .fa-arrow-down::before {
    content: "\\f063";
  }
  .fa-arrow-down-1-9::before {
    content: "\\f162";
  }
  .fa-sort-numeric-asc::before {
    content: "\\f162";
  }
  .fa-sort-numeric-down::before {
    content: "\\f162";
  }
  .fa-arrow-down-9-1::before {
    content: "\\f886";
  }
  .fa-sort-numeric-desc::before {
    content: "\\f886";
  }
  .fa-sort-numeric-down-alt::before {
    content: "\\f886";
  }
  .fa-arrow-down-a-z::before {
    content: "\\f15d";
  }
  .fa-sort-alpha-asc::before {
    content: "\\f15d";
  }
  .fa-sort-alpha-down::before {
    content: "\\f15d";
  }
  .fa-arrow-down-long::before {
    content: "\\f175";
  }
  .fa-long-arrow-down::before {
    content: "\\f175";
  }
  .fa-arrow-down-short-wide::before {
    content: "\\f884";
  }
  .fa-sort-amount-desc::before {
    content: "\\f884";
  }
  .fa-sort-amount-down-alt::before {
    content: "\\f884";
  }
  .fa-arrow-down-up-across-line::before {
    content: "\\e4af";
  }
  .fa-arrow-down-up-lock::before {
    content: "\\e4b0";
  }
  .fa-arrow-down-wide-short::before {
    content: "\\f160";
  }
  .fa-sort-amount-asc::before {
    content: "\\f160";
  }
  .fa-sort-amount-down::before {
    content: "\\f160";
  }
  .fa-arrow-down-z-a::before {
    content: "\\f881";
  }
  .fa-sort-alpha-desc::before {
    content: "\\f881";
  }
  .fa-sort-alpha-down-alt::before {
    content: "\\f881";
  }
  .fa-arrow-left::before {
    content: "\\f060";
  }
  .fa-arrow-left-long::before {
    content: "\\f177";
  }
  .fa-long-arrow-left::before {
    content: "\\f177";
  }
  .fa-arrow-pointer::before {
    content: "\\f245";
  }
  .fa-mouse-pointer::before {
    content: "\\f245";
  }
  .fa-arrow-right::before {
    content: "\\f061";
  }
  .fa-arrow-right-arrow-left::before {
    content: "\\f0ec";
  }
  .fa-exchange::before {
    content: "\\f0ec";
  }
  .fa-arrow-right-from-bracket::before {
    content: "\\f08b";
  }
  .fa-sign-out::before {
    content: "\\f08b";
  }
  .fa-arrow-right-long::before {
    content: "\\f178";
  }
  .fa-long-arrow-right::before {
    content: "\\f178";
  }
  .fa-arrow-right-to-bracket::before {
    content: "\\f090";
  }
  .fa-sign-in::before {
    content: "\\f090";
  }
  .fa-arrow-right-to-city::before {
    content: "\\e4b3";
  }
  .fa-arrow-rotate-left::before {
    content: "\\f0e2";
  }
  .fa-arrow-left-rotate::before {
    content: "\\f0e2";
  }
  .fa-arrow-rotate-back::before {
    content: "\\f0e2";
  }
  .fa-arrow-rotate-backward::before {
    content: "\\f0e2";
  }
  .fa-undo::before {
    content: "\\f0e2";
  }
  .fa-arrow-rotate-right::before {
    content: "\\f01e";
  }
  .fa-arrow-right-rotate::before {
    content: "\\f01e";
  }
  .fa-arrow-rotate-forward::before {
    content: "\\f01e";
  }
  .fa-redo::before {
    content: "\\f01e";
  }
  .fa-arrow-trend-down::before {
    content: "\\e097";
  }
  .fa-arrow-trend-up::before {
    content: "\\e098";
  }
  .fa-arrow-turn-down::before {
    content: "\\f149";
  }
  .fa-level-down::before {
    content: "\\f149";
  }
  .fa-arrow-turn-up::before {
    content: "\\f148";
  }
  .fa-level-up::before {
    content: "\\f148";
  }
  .fa-arrow-up::before {
    content: "\\f062";
  }
  .fa-arrow-up-1-9::before {
    content: "\\f163";
  }
  .fa-sort-numeric-up::before {
    content: "\\f163";
  }
  .fa-arrow-up-9-1::before {
    content: "\\f887";
  }
  .fa-sort-numeric-up-alt::before {
    content: "\\f887";
  }
  .fa-arrow-up-a-z::before {
    content: "\\f15e";
  }
  .fa-sort-alpha-up::before {
    content: "\\f15e";
  }
  .fa-arrow-up-from-bracket::before {
    content: "\\e09a";
  }
  .fa-arrow-up-from-ground-water::before {
    content: "\\e4b5";
  }
  .fa-arrow-up-from-water-pump::before {
    content: "\\e4b6";
  }
  .fa-arrow-up-long::before {
    content: "\\f176";
  }
  .fa-long-arrow-up::before {
    content: "\\f176";
  }
  .fa-arrow-up-right-dots::before {
    content: "\\e4b7";
  }
  .fa-arrow-up-right-from-square::before {
    content: "\\f08e";
  }
  .fa-external-link::before {
    content: "\\f08e";
  }
  .fa-arrow-up-short-wide::before {
    content: "\\f885";
  }
  .fa-sort-amount-up-alt::before {
    content: "\\f885";
  }
  .fa-arrow-up-wide-short::before {
    content: "\\f161";
  }
  .fa-sort-amount-up::before {
    content: "\\f161";
  }
  .fa-arrow-up-z-a::before {
    content: "\\f882";
  }
  .fa-sort-alpha-up-alt::before {
    content: "\\f882";
  }
  .fa-arrows-down-to-line::before {
    content: "\\e4b8";
  }
  .fa-arrows-down-to-people::before {
    content: "\\e4b9";
  }
  .fa-arrows-left-right::before {
    content: "\\f07e";
  }
  .fa-arrows-h::before {
    content: "\\f07e";
  }
  .fa-arrows-left-right-to-line::before {
    content: "\\e4ba";
  }
  .fa-arrows-rotate::before {
    content: "\\f021";
  }
  .fa-refresh::before {
    content: "\\f021";
  }
  .fa-sync::before {
    content: "\\f021";
  }
  .fa-arrows-spin::before {
    content: "\\e4bb";
  }
  .fa-arrows-split-up-and-left::before {
    content: "\\e4bc";
  }
  .fa-arrows-to-circle::before {
    content: "\\e4bd";
  }
  .fa-arrows-to-dot::before {
    content: "\\e4be";
  }
  .fa-arrows-to-eye::before {
    content: "\\e4bf";
  }
  .fa-arrows-turn-right::before {
    content: "\\e4c0";
  }
  .fa-arrows-turn-to-dots::before {
    content: "\\e4c1";
  }
  .fa-arrows-up-down::before {
    content: "\\f07d";
  }
  .fa-arrows-v::before {
    content: "\\f07d";
  }
  .fa-arrows-up-down-left-right::before {
    content: "\\f047";
  }
  .fa-arrows::before {
    content: "\\f047";
  }
  .fa-arrows-up-to-line::before {
    content: "\\e4c2";
  }
  .fa-asterisk::before {
    content: "*";
  }
  .fa-at::before {
    content: "@";
  }
  .fa-atom::before {
    content: "\\f5d2";
  }
  .fa-audio-description::before {
    content: "\\f29e";
  }
  .fa-austral-sign::before {
    content: "\\e0a9";
  }
  .fa-award::before {
    content: "\\f559";
  }
  .fa-b::before {
    content: "B";
  }
  .fa-baby::before {
    content: "\\f77c";
  }
  .fa-baby-carriage::before {
    content: "\\f77d";
  }
  .fa-carriage-baby::before {
    content: "\\f77d";
  }
  .fa-backward::before {
    content: "\\f04a";
  }
  .fa-backward-fast::before {
    content: "\\f049";
  }
  .fa-fast-backward::before {
    content: "\\f049";
  }
  .fa-backward-step::before {
    content: "\\f048";
  }
  .fa-step-backward::before {
    content: "\\f048";
  }
  .fa-bacon::before {
    content: "\\f7e5";
  }
  .fa-bacteria::before {
    content: "\\e059";
  }
  .fa-bacterium::before {
    content: "\\e05a";
  }
  .fa-bag-shopping::before {
    content: "\\f290";
  }
  .fa-shopping-bag::before {
    content: "\\f290";
  }
  .fa-bahai::before {
    content: "\\f666";
  }
  .fa-baht-sign::before {
    content: "\\e0ac";
  }
  .fa-ban::before {
    content: "\\f05e";
  }
  .fa-cancel::before {
    content: "\\f05e";
  }
  .fa-ban-smoking::before {
    content: "\\f54d";
  }
  .fa-smoking-ban::before {
    content: "\\f54d";
  }
  .fa-bandage::before {
    content: "\\f462";
  }
  .fa-band-aid::before {
    content: "\\f462";
  }
  .fa-barcode::before {
    content: "\\f02a";
  }
  .fa-bars::before {
    content: "\\f0c9";
  }
  .fa-navicon::before {
    content: "\\f0c9";
  }
  .fa-bars-progress::before {
    content: "\\f828";
  }
  .fa-tasks-alt::before {
    content: "\\f828";
  }
  .fa-bars-staggered::before {
    content: "\\f550";
  }
  .fa-reorder::before {
    content: "\\f550";
  }
  .fa-stream::before {
    content: "\\f550";
  }
  .fa-baseball::before {
    content: "\\f433";
  }
  .fa-baseball-ball::before {
    content: "\\f433";
  }
  .fa-baseball-bat-ball::before {
    content: "\\f432";
  }
  .fa-basket-shopping::before {
    content: "\\f291";
  }
  .fa-shopping-basket::before {
    content: "\\f291";
  }
  .fa-basketball::before {
    content: "\\f434";
  }
  .fa-basketball-ball::before {
    content: "\\f434";
  }
  .fa-bath::before {
    content: "\\f2cd";
  }
  .fa-bathtub::before {
    content: "\\f2cd";
  }
  .fa-battery-empty::before {
    content: "\\f244";
  }
  .fa-battery-0::before {
    content: "\\f244";
  }
  .fa-battery-full::before {
    content: "\\f240";
  }
  .fa-battery::before {
    content: "\\f240";
  }
  .fa-battery-5::before {
    content: "\\f240";
  }
  .fa-battery-half::before {
    content: "\\f242";
  }
  .fa-battery-3::before {
    content: "\\f242";
  }
  .fa-battery-quarter::before {
    content: "\\f243";
  }
  .fa-battery-2::before {
    content: "\\f243";
  }
  .fa-battery-three-quarters::before {
    content: "\\f241";
  }
  .fa-battery-4::before {
    content: "\\f241";
  }
  .fa-bed::before {
    content: "\\f236";
  }
  .fa-bed-pulse::before {
    content: "\\f487";
  }
  .fa-procedures::before {
    content: "\\f487";
  }
  .fa-beer-mug-empty::before {
    content: "\\f0fc";
  }
  .fa-beer::before {
    content: "\\f0fc";
  }
  .fa-bell::before {
    content: "\\f0f3";
  }
  .fa-bell-concierge::before {
    content: "\\f562";
  }
  .fa-concierge-bell::before {
    content: "\\f562";
  }
  .fa-bell-slash::before {
    content: "\\f1f6";
  }
  .fa-bezier-curve::before {
    content: "\\f55b";
  }
  .fa-bicycle::before {
    content: "\\f206";
  }
  .fa-binoculars::before {
    content: "\\f1e5";
  }
  .fa-biohazard::before {
    content: "\\f780";
  }
  .fa-bitcoin-sign::before {
    content: "\\e0b4";
  }
  .fa-blender::before {
    content: "\\f517";
  }
  .fa-blender-phone::before {
    content: "\\f6b6";
  }
  .fa-blog::before {
    content: "\\f781";
  }
  .fa-bold::before {
    content: "\\f032";
  }
  .fa-bolt::before {
    content: "\\f0e7";
  }
  .fa-zap::before {
    content: "\\f0e7";
  }
  .fa-bolt-lightning::before {
    content: "\\e0b7";
  }
  .fa-bomb::before {
    content: "\\f1e2";
  }
  .fa-bone::before {
    content: "\\f5d7";
  }
  .fa-bong::before {
    content: "\\f55c";
  }
  .fa-book::before {
    content: "\\f02d";
  }
  .fa-book-atlas::before {
    content: "\\f558";
  }
  .fa-atlas::before {
    content: "\\f558";
  }
  .fa-book-bible::before {
    content: "\\f647";
  }
  .fa-bible::before {
    content: "\\f647";
  }
  .fa-book-bookmark::before {
    content: "\\e0bb";
  }
  .fa-book-journal-whills::before {
    content: "\\f66a";
  }
  .fa-journal-whills::before {
    content: "\\f66a";
  }
  .fa-book-medical::before {
    content: "\\f7e6";
  }
  .fa-book-open::before {
    content: "\\f518";
  }
  .fa-book-open-reader::before {
    content: "\\f5da";
  }
  .fa-book-reader::before {
    content: "\\f5da";
  }
  .fa-book-quran::before {
    content: "\\f687";
  }
  .fa-quran::before {
    content: "\\f687";
  }
  .fa-book-skull::before {
    content: "\\f6b7";
  }
  .fa-book-dead::before {
    content: "\\f6b7";
  }
  .fa-bookmark::before {
    content: "\\f02e";
  }
  .fa-border-all::before {
    content: "\\f84c";
  }
  .fa-border-none::before {
    content: "\\f850";
  }
  .fa-border-top-left::before {
    content: "\\f853";
  }
  .fa-border-style::before {
    content: "\\f853";
  }
  .fa-bore-hole::before {
    content: "\\e4c3";
  }
  .fa-bottle-droplet::before {
    content: "\\e4c4";
  }
  .fa-bottle-water::before {
    content: "\\e4c5";
  }
  .fa-bowl-food::before {
    content: "\\e4c6";
  }
  .fa-bowl-rice::before {
    content: "\\e2eb";
  }
  .fa-bowling-ball::before {
    content: "\\f436";
  }
  .fa-box::before {
    content: "\\f466";
  }
  .fa-box-archive::before {
    content: "\\f187";
  }
  .fa-archive::before {
    content: "\\f187";
  }
  .fa-box-open::before {
    content: "\\f49e";
  }
  .fa-box-tissue::before {
    content: "\\e05b";
  }
  .fa-boxes-packing::before {
    content: "\\e4c7";
  }
  .fa-boxes-stacked::before {
    content: "\\f468";
  }
  .fa-boxes::before {
    content: "\\f468";
  }
  .fa-boxes-alt::before {
    content: "\\f468";
  }
  .fa-braille::before {
    content: "\\f2a1";
  }
  .fa-brain::before {
    content: "\\f5dc";
  }
  .fa-brazilian-real-sign::before {
    content: "\\e46c";
  }
  .fa-bread-slice::before {
    content: "\\f7ec";
  }
  .fa-bridge::before {
    content: "\\e4c8";
  }
  .fa-bridge-circle-check::before {
    content: "\\e4c9";
  }
  .fa-bridge-circle-exclamation::before {
    content: "\\e4ca";
  }
  .fa-bridge-circle-xmark::before {
    content: "\\e4cb";
  }
  .fa-bridge-lock::before {
    content: "\\e4cc";
  }
  .fa-bridge-water::before {
    content: "\\e4ce";
  }
  .fa-briefcase::before {
    content: "\\f0b1";
  }
  .fa-briefcase-medical::before {
    content: "\\f469";
  }
  .fa-broom::before {
    content: "\\f51a";
  }
  .fa-broom-ball::before {
    content: "\\f458";
  }
  .fa-quidditch::before {
    content: "\\f458";
  }
  .fa-quidditch-broom-ball::before {
    content: "\\f458";
  }
  .fa-brush::before {
    content: "\\f55d";
  }
  .fa-bucket::before {
    content: "\\e4cf";
  }
  .fa-bug::before {
    content: "\\f188";
  }
  .fa-bug-slash::before {
    content: "\\e490";
  }
  .fa-bugs::before {
    content: "\\e4d0";
  }
  .fa-building::before {
    content: "\\f1ad";
  }
  .fa-building-circle-arrow-right::before {
    content: "\\e4d1";
  }
  .fa-building-circle-check::before {
    content: "\\e4d2";
  }
  .fa-building-circle-exclamation::before {
    content: "\\e4d3";
  }
  .fa-building-circle-xmark::before {
    content: "\\e4d4";
  }
  .fa-building-columns::before {
    content: "\\f19c";
  }
  .fa-bank::before {
    content: "\\f19c";
  }
  .fa-institution::before {
    content: "\\f19c";
  }
  .fa-museum::before {
    content: "\\f19c";
  }
  .fa-university::before {
    content: "\\f19c";
  }
  .fa-building-flag::before {
    content: "\\e4d5";
  }
  .fa-building-lock::before {
    content: "\\e4d6";
  }
  .fa-building-ngo::before {
    content: "\\e4d7";
  }
  .fa-building-shield::before {
    content: "\\e4d8";
  }
  .fa-building-un::before {
    content: "\\e4d9";
  }
  .fa-building-user::before {
    content: "\\e4da";
  }
  .fa-building-wheat::before {
    content: "\\e4db";
  }
  .fa-bullhorn::before {
    content: "\\f0a1";
  }
  .fa-bullseye::before {
    content: "\\f140";
  }
  .fa-burger::before {
    content: "\\f805";
  }
  .fa-hamburger::before {
    content: "\\f805";
  }
  .fa-burst::before {
    content: "\\e4dc";
  }
  .fa-bus::before {
    content: "\\f207";
  }
  .fa-bus-simple::before {
    content: "\\f55e";
  }
  .fa-bus-alt::before {
    content: "\\f55e";
  }
  .fa-business-time::before {
    content: "\\f64a";
  }
  .fa-briefcase-clock::before {
    content: "\\f64a";
  }
  .fa-c::before {
    content: "C";
  }
  .fa-cake-candles::before {
    content: "\\f1fd";
  }
  .fa-birthday-cake::before {
    content: "\\f1fd";
  }
  .fa-cake::before {
    content: "\\f1fd";
  }
  .fa-calculator::before {
    content: "\\f1ec";
  }
  .fa-calendar::before {
    content: "\\f133";
  }
  .fa-calendar-check::before {
    content: "\\f274";
  }
  .fa-calendar-day::before {
    content: "\\f783";
  }
  .fa-calendar-days::before {
    content: "\\f073";
  }
  .fa-calendar-alt::before {
    content: "\\f073";
  }
  .fa-calendar-minus::before {
    content: "\\f272";
  }
  .fa-calendar-plus::before {
    content: "\\f271";
  }
  .fa-calendar-week::before {
    content: "\\f784";
  }
  .fa-calendar-xmark::before {
    content: "\\f273";
  }
  .fa-calendar-times::before {
    content: "\\f273";
  }
  .fa-camera::before {
    content: "\\f030";
  }
  .fa-camera-alt::before {
    content: "\\f030";
  }
  .fa-camera-retro::before {
    content: "\\f083";
  }
  .fa-camera-rotate::before {
    content: "\\e0d8";
  }
  .fa-campground::before {
    content: "\\f6bb";
  }
  .fa-candy-cane::before {
    content: "\\f786";
  }
  .fa-cannabis::before {
    content: "\\f55f";
  }
  .fa-capsules::before {
    content: "\\f46b";
  }
  .fa-car::before {
    content: "\\f1b9";
  }
  .fa-automobile::before {
    content: "\\f1b9";
  }
  .fa-car-battery::before {
    content: "\\f5df";
  }
  .fa-battery-car::before {
    content: "\\f5df";
  }
  .fa-car-burst::before {
    content: "\\f5e1";
  }
  .fa-car-crash::before {
    content: "\\f5e1";
  }
  .fa-car-on::before {
    content: "\\e4dd";
  }
  .fa-car-rear::before {
    content: "\\f5de";
  }
  .fa-car-alt::before {
    content: "\\f5de";
  }
  .fa-car-side::before {
    content: "\\f5e4";
  }
  .fa-car-tunnel::before {
    content: "\\e4de";
  }
  .fa-caravan::before {
    content: "\\f8ff";
  }
  .fa-caret-down::before {
    content: "\\f0d7";
  }
  .fa-caret-left::before {
    content: "\\f0d9";
  }
  .fa-caret-right::before {
    content: "\\f0da";
  }
  .fa-caret-up::before {
    content: "\\f0d8";
  }
  .fa-carrot::before {
    content: "\\f787";
  }
  .fa-cart-arrow-down::before {
    content: "\\f218";
  }
  .fa-cart-flatbed::before {
    content: "\\f474";
  }
  .fa-dolly-flatbed::before {
    content: "\\f474";
  }
  .fa-cart-flatbed-suitcase::before {
    content: "\\f59d";
  }
  .fa-luggage-cart::before {
    content: "\\f59d";
  }
  .fa-cart-plus::before {
    content: "\\f217";
  }
  .fa-cart-shopping::before {
    content: "\\f07a";
  }
  .fa-shopping-cart::before {
    content: "\\f07a";
  }
  .fa-cash-register::before {
    content: "\\f788";
  }
  .fa-cat::before {
    content: "\\f6be";
  }
  .fa-cedi-sign::before {
    content: "\\e0df";
  }
  .fa-cent-sign::before {
    content: "\\e3f5";
  }
  .fa-certificate::before {
    content: "\\f0a3";
  }
  .fa-chair::before {
    content: "\\f6c0";
  }
  .fa-chalkboard::before {
    content: "\\f51b";
  }
  .fa-blackboard::before {
    content: "\\f51b";
  }
  .fa-chalkboard-user::before {
    content: "\\f51c";
  }
  .fa-chalkboard-teacher::before {
    content: "\\f51c";
  }
  .fa-champagne-glasses::before {
    content: "\\f79f";
  }
  .fa-glass-cheers::before {
    content: "\\f79f";
  }
  .fa-charging-station::before {
    content: "\\f5e7";
  }
  .fa-chart-area::before {
    content: "\\f1fe";
  }
  .fa-area-chart::before {
    content: "\\f1fe";
  }
  .fa-chart-bar::before {
    content: "\\f080";
  }
  .fa-bar-chart::before {
    content: "\\f080";
  }
  .fa-chart-column::before {
    content: "\\e0e3";
  }
  .fa-chart-gantt::before {
    content: "\\e0e4";
  }
  .fa-chart-line::before {
    content: "\\f201";
  }
  .fa-line-chart::before {
    content: "\\f201";
  }
  .fa-chart-pie::before {
    content: "\\f200";
  }
  .fa-pie-chart::before {
    content: "\\f200";
  }
  .fa-chart-simple::before {
    content: "\\e473";
  }
  .fa-check::before {
    content: "\\f00c";
  }
  .fa-check-double::before {
    content: "\\f560";
  }
  .fa-check-to-slot::before {
    content: "\\f772";
  }
  .fa-vote-yea::before {
    content: "\\f772";
  }
  .fa-cheese::before {
    content: "\\f7ef";
  }
  .fa-chess::before {
    content: "\\f439";
  }
  .fa-chess-bishop::before {
    content: "\\f43a";
  }
  .fa-chess-board::before {
    content: "\\f43c";
  }
  .fa-chess-king::before {
    content: "\\f43f";
  }
  .fa-chess-knight::before {
    content: "\\f441";
  }
  .fa-chess-pawn::before {
    content: "\\f443";
  }
  .fa-chess-queen::before {
    content: "\\f445";
  }
  .fa-chess-rook::before {
    content: "\\f447";
  }
  .fa-chevron-down::before {
    content: "\\f078";
  }
  .fa-chevron-left::before {
    content: "\\f053";
  }
  .fa-chevron-right::before {
    content: "\\f054";
  }
  .fa-chevron-up::before {
    content: "\\f077";
  }
  .fa-child::before {
    content: "\\f1ae";
  }
  .fa-child-dress::before {
    content: "\\e59c";
  }
  .fa-child-reaching::before {
    content: "\\e59d";
  }
  .fa-child-rifle::before {
    content: "\\e4e0";
  }
  .fa-children::before {
    content: "\\e4e1";
  }
  .fa-church::before {
    content: "\\f51d";
  }
  .fa-circle::before {
    content: "\\f111";
  }
  .fa-circle-arrow-down::before {
    content: "\\f0ab";
  }
  .fa-arrow-circle-down::before {
    content: "\\f0ab";
  }
  .fa-circle-arrow-left::before {
    content: "\\f0a8";
  }
  .fa-arrow-circle-left::before {
    content: "\\f0a8";
  }
  .fa-circle-arrow-right::before {
    content: "\\f0a9";
  }
  .fa-arrow-circle-right::before {
    content: "\\f0a9";
  }
  .fa-circle-arrow-up::before {
    content: "\\f0aa";
  }
  .fa-arrow-circle-up::before {
    content: "\\f0aa";
  }
  .fa-circle-check::before {
    content: "\\f058";
  }
  .fa-check-circle::before {
    content: "\\f058";
  }
  .fa-circle-chevron-down::before {
    content: "\\f13a";
  }
  .fa-chevron-circle-down::before {
    content: "\\f13a";
  }
  .fa-circle-chevron-left::before {
    content: "\\f137";
  }
  .fa-chevron-circle-left::before {
    content: "\\f137";
  }
  .fa-circle-chevron-right::before {
    content: "\\f138";
  }
  .fa-chevron-circle-right::before {
    content: "\\f138";
  }
  .fa-circle-chevron-up::before {
    content: "\\f139";
  }
  .fa-chevron-circle-up::before {
    content: "\\f139";
  }
  .fa-circle-dollar-to-slot::before {
    content: "\\f4b9";
  }
  .fa-donate::before {
    content: "\\f4b9";
  }
  .fa-circle-dot::before {
    content: "\\f192";
  }
  .fa-dot-circle::before {
    content: "\\f192";
  }
  .fa-circle-down::before {
    content: "\\f358";
  }
  .fa-arrow-alt-circle-down::before {
    content: "\\f358";
  }
  .fa-circle-exclamation::before {
    content: "\\f06a";
  }
  .fa-exclamation-circle::before {
    content: "\\f06a";
  }
  .fa-circle-h::before {
    content: "\\f47e";
  }
  .fa-hospital-symbol::before {
    content: "\\f47e";
  }
  .fa-circle-half-stroke::before {
    content: "\\f042";
  }
  .fa-adjust::before {
    content: "\\f042";
  }
  .fa-circle-info::before {
    content: "\\f05a";
  }
  .fa-info-circle::before {
    content: "\\f05a";
  }
  .fa-circle-left::before {
    content: "\\f359";
  }
  .fa-arrow-alt-circle-left::before {
    content: "\\f359";
  }
  .fa-circle-minus::before {
    content: "\\f056";
  }
  .fa-minus-circle::before {
    content: "\\f056";
  }
  .fa-circle-nodes::before {
    content: "\\e4e2";
  }
  .fa-circle-notch::before {
    content: "\\f1ce";
  }
  .fa-circle-pause::before {
    content: "\\f28b";
  }
  .fa-pause-circle::before {
    content: "\\f28b";
  }
  .fa-circle-play::before {
    content: "\\f144";
  }
  .fa-play-circle::before {
    content: "\\f144";
  }
  .fa-circle-plus::before {
    content: "\\f055";
  }
  .fa-plus-circle::before {
    content: "\\f055";
  }
  .fa-circle-question::before {
    content: "\\f059";
  }
  .fa-question-circle::before {
    content: "\\f059";
  }
  .fa-circle-radiation::before {
    content: "\\f7ba";
  }
  .fa-radiation-alt::before {
    content: "\\f7ba";
  }
  .fa-circle-right::before {
    content: "\\f35a";
  }
  .fa-arrow-alt-circle-right::before {
    content: "\\f35a";
  }
  .fa-circle-stop::before {
    content: "\\f28d";
  }
  .fa-stop-circle::before {
    content: "\\f28d";
  }
  .fa-circle-up::before {
    content: "\\f35b";
  }
  .fa-arrow-alt-circle-up::before {
    content: "\\f35b";
  }
  .fa-circle-user::before {
    content: "\\f2bd";
  }
  .fa-user-circle::before {
    content: "\\f2bd";
  }
  .fa-circle-xmark::before {
    content: "\\f057";
  }
  .fa-times-circle::before {
    content: "\\f057";
  }
  .fa-xmark-circle::before {
    content: "\\f057";
  }
  .fa-city::before {
    content: "\\f64f";
  }
  .fa-clapperboard::before {
    content: "\\e131";
  }
  .fa-clipboard::before {
    content: "\\f328";
  }
  .fa-clipboard-check::before {
    content: "\\f46c";
  }
  .fa-clipboard-list::before {
    content: "\\f46d";
  }
  .fa-clipboard-question::before {
    content: "\\e4e3";
  }
  .fa-clipboard-user::before {
    content: "\\f7f3";
  }
  .fa-clock::before {
    content: "\\f017";
  }
  .fa-clock-four::before {
    content: "\\f017";
  }
  .fa-clock-rotate-left::before {
    content: "\\f1da";
  }
  .fa-history::before {
    content: "\\f1da";
  }
  .fa-clone::before {
    content: "\\f24d";
  }
  .fa-closed-captioning::before {
    content: "\\f20a";
  }
  .fa-cloud::before {
    content: "\\f0c2";
  }
  .fa-cloud-arrow-down::before {
    content: "\\f0ed";
  }
  .fa-cloud-download::before {
    content: "\\f0ed";
  }
  .fa-cloud-download-alt::before {
    content: "\\f0ed";
  }
  .fa-cloud-arrow-up::before {
    content: "\\f0ee";
  }
  .fa-cloud-upload::before {
    content: "\\f0ee";
  }
  .fa-cloud-upload-alt::before {
    content: "\\f0ee";
  }
  .fa-cloud-bolt::before {
    content: "\\f76c";
  }
  .fa-thunderstorm::before {
    content: "\\f76c";
  }
  .fa-cloud-meatball::before {
    content: "\\f73b";
  }
  .fa-cloud-moon::before {
    content: "\\f6c3";
  }
  .fa-cloud-moon-rain::before {
    content: "\\f73c";
  }
  .fa-cloud-rain::before {
    content: "\\f73d";
  }
  .fa-cloud-showers-heavy::before {
    content: "\\f740";
  }
  .fa-cloud-showers-water::before {
    content: "\\e4e4";
  }
  .fa-cloud-sun::before {
    content: "\\f6c4";
  }
  .fa-cloud-sun-rain::before {
    content: "\\f743";
  }
  .fa-clover::before {
    content: "\\e139";
  }
  .fa-code::before {
    content: "\\f121";
  }
  .fa-code-branch::before {
    content: "\\f126";
  }
  .fa-code-commit::before {
    content: "\\f386";
  }
  .fa-code-compare::before {
    content: "\\e13a";
  }
  .fa-code-fork::before {
    content: "\\e13b";
  }
  .fa-code-merge::before {
    content: "\\f387";
  }
  .fa-code-pull-request::before {
    content: "\\e13c";
  }
  .fa-coins::before {
    content: "\\f51e";
  }
  .fa-colon-sign::before {
    content: "\\e140";
  }
  .fa-comment::before {
    content: "\\f075";
  }
  .fa-comment-dollar::before {
    content: "\\f651";
  }
  .fa-comment-dots::before {
    content: "\\f4ad";
  }
  .fa-commenting::before {
    content: "\\f4ad";
  }
  .fa-comment-medical::before {
    content: "\\f7f5";
  }
  .fa-comment-slash::before {
    content: "\\f4b3";
  }
  .fa-comment-sms::before {
    content: "\\f7cd";
  }
  .fa-sms::before {
    content: "\\f7cd";
  }
  .fa-comments::before {
    content: "\\f086";
  }
  .fa-comments-dollar::before {
    content: "\\f653";
  }
  .fa-compact-disc::before {
    content: "\\f51f";
  }
  .fa-compass::before {
    content: "\\f14e";
  }
  .fa-compass-drafting::before {
    content: "\\f568";
  }
  .fa-drafting-compass::before {
    content: "\\f568";
  }
  .fa-compress::before {
    content: "\\f066";
  }
  .fa-computer::before {
    content: "\\e4e5";
  }
  .fa-computer-mouse::before {
    content: "\\f8cc";
  }
  .fa-mouse::before {
    content: "\\f8cc";
  }
  .fa-cookie::before {
    content: "\\f563";
  }
  .fa-cookie-bite::before {
    content: "\\f564";
  }
  .fa-copy::before {
    content: "\\f0c5";
  }
  .fa-copyright::before {
    content: "\\f1f9";
  }
  .fa-couch::before {
    content: "\\f4b8";
  }
  .fa-cow::before {
    content: "\\f6c8";
  }
  .fa-credit-card::before {
    content: "\\f09d";
  }
  .fa-credit-card-alt::before {
    content: "\\f09d";
  }
  .fa-crop::before {
    content: "\\f125";
  }
  .fa-crop-simple::before {
    content: "\\f565";
  }
  .fa-crop-alt::before {
    content: "\\f565";
  }
  .fa-cross::before {
    content: "\\f654";
  }
  .fa-crosshairs::before {
    content: "\\f05b";
  }
  .fa-crow::before {
    content: "\\f520";
  }
  .fa-crown::before {
    content: "\\f521";
  }
  .fa-crutch::before {
    content: "\\f7f7";
  }
  .fa-cruzeiro-sign::before {
    content: "\\e152";
  }
  .fa-cube::before {
    content: "\\f1b2";
  }
  .fa-cubes::before {
    content: "\\f1b3";
  }
  .fa-cubes-stacked::before {
    content: "\\e4e6";
  }
  .fa-d::before {
    content: "D";
  }
  .fa-database::before {
    content: "\\f1c0";
  }
  .fa-delete-left::before {
    content: "\\f55a";
  }
  .fa-backspace::before {
    content: "\\f55a";
  }
  .fa-democrat::before {
    content: "\\f747";
  }
  .fa-desktop::before {
    content: "\\f390";
  }
  .fa-desktop-alt::before {
    content: "\\f390";
  }
  .fa-dharmachakra::before {
    content: "\\f655";
  }
  .fa-diagram-next::before {
    content: "\\e476";
  }
  .fa-diagram-predecessor::before {
    content: "\\e477";
  }
  .fa-diagram-project::before {
    content: "\\f542";
  }
  .fa-project-diagram::before {
    content: "\\f542";
  }
  .fa-diagram-successor::before {
    content: "\\e47a";
  }
  .fa-diamond::before {
    content: "\\f219";
  }
  .fa-diamond-turn-right::before {
    content: "\\f5eb";
  }
  .fa-directions::before {
    content: "\\f5eb";
  }
  .fa-dice::before {
    content: "\\f522";
  }
  .fa-dice-d20::before {
    content: "\\f6cf";
  }
  .fa-dice-d6::before {
    content: "\\f6d1";
  }
  .fa-dice-five::before {
    content: "\\f523";
  }
  .fa-dice-four::before {
    content: "\\f524";
  }
  .fa-dice-one::before {
    content: "\\f525";
  }
  .fa-dice-six::before {
    content: "\\f526";
  }
  .fa-dice-three::before {
    content: "\\f527";
  }
  .fa-dice-two::before {
    content: "\\f528";
  }
  .fa-disease::before {
    content: "\\f7fa";
  }
  .fa-display::before {
    content: "\\e163";
  }
  .fa-divide::before {
    content: "\\f529";
  }
  .fa-dna::before {
    content: "\\f471";
  }
  .fa-dog::before {
    content: "\\f6d3";
  }
  .fa-dollar-sign::before {
    content: "$";
  }
  .fa-dollar::before {
    content: "$";
  }
  .fa-usd::before {
    content: "$";
  }
  .fa-dolly::before {
    content: "\\f472";
  }
  .fa-dolly-box::before {
    content: "\\f472";
  }
  .fa-dong-sign::before {
    content: "\\e169";
  }
  .fa-door-closed::before {
    content: "\\f52a";
  }
  .fa-door-open::before {
    content: "\\f52b";
  }
  .fa-dove::before {
    content: "\\f4ba";
  }
  .fa-down-left-and-up-right-to-center::before {
    content: "\\f422";
  }
  .fa-compress-alt::before {
    content: "\\f422";
  }
  .fa-down-long::before {
    content: "\\f309";
  }
  .fa-long-arrow-alt-down::before {
    content: "\\f309";
  }
  .fa-download::before {
    content: "\\f019";
  }
  .fa-dragon::before {
    content: "\\f6d5";
  }
  .fa-draw-polygon::before {
    content: "\\f5ee";
  }
  .fa-droplet::before {
    content: "\\f043";
  }
  .fa-tint::before {
    content: "\\f043";
  }
  .fa-droplet-slash::before {
    content: "\\f5c7";
  }
  .fa-tint-slash::before {
    content: "\\f5c7";
  }
  .fa-drum::before {
    content: "\\f569";
  }
  .fa-drum-steelpan::before {
    content: "\\f56a";
  }
  .fa-drumstick-bite::before {
    content: "\\f6d7";
  }
  .fa-dumbbell::before {
    content: "\\f44b";
  }
  .fa-dumpster::before {
    content: "\\f793";
  }
  .fa-dumpster-fire::before {
    content: "\\f794";
  }
  .fa-dungeon::before {
    content: "\\f6d9";
  }
  .fa-e::before {
    content: "E";
  }
  .fa-ear-deaf::before {
    content: "\\f2a4";
  }
  .fa-deaf::before {
    content: "\\f2a4";
  }
  .fa-deafness::before {
    content: "\\f2a4";
  }
  .fa-hard-of-hearing::before {
    content: "\\f2a4";
  }
  .fa-ear-listen::before {
    content: "\\f2a2";
  }
  .fa-assistive-listening-systems::before {
    content: "\\f2a2";
  }
  .fa-earth-africa::before {
    content: "\\f57c";
  }
  .fa-globe-africa::before {
    content: "\\f57c";
  }
  .fa-earth-americas::before {
    content: "\\f57d";
  }
  .fa-earth::before {
    content: "\\f57d";
  }
  .fa-earth-america::before {
    content: "\\f57d";
  }
  .fa-globe-americas::before {
    content: "\\f57d";
  }
  .fa-earth-asia::before {
    content: "\\f57e";
  }
  .fa-globe-asia::before {
    content: "\\f57e";
  }
  .fa-earth-europe::before {
    content: "\\f7a2";
  }
  .fa-globe-europe::before {
    content: "\\f7a2";
  }
  .fa-earth-oceania::before {
    content: "\\e47b";
  }
  .fa-globe-oceania::before {
    content: "\\e47b";
  }
  .fa-egg::before {
    content: "\\f7fb";
  }
  .fa-eject::before {
    content: "\\f052";
  }
  .fa-elevator::before {
    content: "\\e16d";
  }
  .fa-ellipsis::before {
    content: "\\f141";
  }
  .fa-ellipsis-h::before {
    content: "\\f141";
  }
  .fa-ellipsis-vertical::before {
    content: "\\f142";
  }
  .fa-ellipsis-v::before {
    content: "\\f142";
  }
  .fa-envelope::before {
    content: "\\f0e0";
  }
  .fa-envelope-circle-check::before {
    content: "\\e4e8";
  }
  .fa-envelope-open::before {
    content: "\\f2b6";
  }
  .fa-envelope-open-text::before {
    content: "\\f658";
  }
  .fa-envelopes-bulk::before {
    content: "\\f674";
  }
  .fa-mail-bulk::before {
    content: "\\f674";
  }
  .fa-equals::before {
    content: "=";
  }
  .fa-eraser::before {
    content: "\\f12d";
  }
  .fa-ethernet::before {
    content: "\\f796";
  }
  .fa-euro-sign::before {
    content: "\\f153";
  }
  .fa-eur::before {
    content: "\\f153";
  }
  .fa-euro::before {
    content: "\\f153";
  }
  .fa-exclamation::before {
    content: "!";
  }
  .fa-expand::before {
    content: "\\f065";
  }
  .fa-explosion::before {
    content: "\\e4e9";
  }
  .fa-eye::before {
    content: "\\f06e";
  }
  .fa-eye-dropper::before {
    content: "\\f1fb";
  }
  .fa-eye-dropper-empty::before {
    content: "\\f1fb";
  }
  .fa-eyedropper::before {
    content: "\\f1fb";
  }
  .fa-eye-low-vision::before {
    content: "\\f2a8";
  }
  .fa-low-vision::before {
    content: "\\f2a8";
  }
  .fa-eye-slash::before {
    content: "\\f070";
  }
  .fa-f::before {
    content: "F";
  }
  .fa-face-angry::before {
    content: "\\f556";
  }
  .fa-angry::before {
    content: "\\f556";
  }
  .fa-face-dizzy::before {
    content: "\\f567";
  }
  .fa-dizzy::before {
    content: "\\f567";
  }
  .fa-face-flushed::before {
    content: "\\f579";
  }
  .fa-flushed::before {
    content: "\\f579";
  }
  .fa-face-frown::before {
    content: "\\f119";
  }
  .fa-frown::before {
    content: "\\f119";
  }
  .fa-face-frown-open::before {
    content: "\\f57a";
  }
  .fa-frown-open::before {
    content: "\\f57a";
  }
  .fa-face-grimace::before {
    content: "\\f57f";
  }
  .fa-grimace::before {
    content: "\\f57f";
  }
  .fa-face-grin::before {
    content: "\\f580";
  }
  .fa-grin::before {
    content: "\\f580";
  }
  .fa-face-grin-beam::before {
    content: "\\f582";
  }
  .fa-grin-beam::before {
    content: "\\f582";
  }
  .fa-face-grin-beam-sweat::before {
    content: "\\f583";
  }
  .fa-grin-beam-sweat::before {
    content: "\\f583";
  }
  .fa-face-grin-hearts::before {
    content: "\\f584";
  }
  .fa-grin-hearts::before {
    content: "\\f584";
  }
  .fa-face-grin-squint::before {
    content: "\\f585";
  }
  .fa-grin-squint::before {
    content: "\\f585";
  }
  .fa-face-grin-squint-tears::before {
    content: "\\f586";
  }
  .fa-grin-squint-tears::before {
    content: "\\f586";
  }
  .fa-face-grin-stars::before {
    content: "\\f587";
  }
  .fa-grin-stars::before {
    content: "\\f587";
  }
  .fa-face-grin-tears::before {
    content: "\\f588";
  }
  .fa-grin-tears::before {
    content: "\\f588";
  }
  .fa-face-grin-tongue::before {
    content: "\\f589";
  }
  .fa-grin-tongue::before {
    content: "\\f589";
  }
  .fa-face-grin-tongue-squint::before {
    content: "\\f58a";
  }
  .fa-grin-tongue-squint::before {
    content: "\\f58a";
  }
  .fa-face-grin-tongue-wink::before {
    content: "\\f58b";
  }
  .fa-grin-tongue-wink::before {
    content: "\\f58b";
  }
  .fa-face-grin-wide::before {
    content: "\\f581";
  }
  .fa-grin-alt::before {
    content: "\\f581";
  }
  .fa-face-grin-wink::before {
    content: "\\f58c";
  }
  .fa-grin-wink::before {
    content: "\\f58c";
  }
  .fa-face-kiss::before {
    content: "\\f596";
  }
  .fa-kiss::before {
    content: "\\f596";
  }
  .fa-face-kiss-beam::before {
    content: "\\f597";
  }
  .fa-kiss-beam::before {
    content: "\\f597";
  }
  .fa-face-kiss-wink-heart::before {
    content: "\\f598";
  }
  .fa-kiss-wink-heart::before {
    content: "\\f598";
  }
  .fa-face-laugh::before {
    content: "\\f599";
  }
  .fa-laugh::before {
    content: "\\f599";
  }
  .fa-face-laugh-beam::before {
    content: "\\f59a";
  }
  .fa-laugh-beam::before {
    content: "\\f59a";
  }
  .fa-face-laugh-squint::before {
    content: "\\f59b";
  }
  .fa-laugh-squint::before {
    content: "\\f59b";
  }
  .fa-face-laugh-wink::before {
    content: "\\f59c";
  }
  .fa-laugh-wink::before {
    content: "\\f59c";
  }
  .fa-face-meh::before {
    content: "\\f11a";
  }
  .fa-meh::before {
    content: "\\f11a";
  }
  .fa-face-meh-blank::before {
    content: "\\f5a4";
  }
  .fa-meh-blank::before {
    content: "\\f5a4";
  }
  .fa-face-rolling-eyes::before {
    content: "\\f5a5";
  }
  .fa-meh-rolling-eyes::before {
    content: "\\f5a5";
  }
  .fa-face-sad-cry::before {
    content: "\\f5b3";
  }
  .fa-sad-cry::before {
    content: "\\f5b3";
  }
  .fa-face-sad-tear::before {
    content: "\\f5b4";
  }
  .fa-sad-tear::before {
    content: "\\f5b4";
  }
  .fa-face-smile::before {
    content: "\\f118";
  }
  .fa-smile::before {
    content: "\\f118";
  }
  .fa-face-smile-beam::before {
    content: "\\f5b8";
  }
  .fa-smile-beam::before {
    content: "\\f5b8";
  }
  .fa-face-smile-wink::before {
    content: "\\f4da";
  }
  .fa-smile-wink::before {
    content: "\\f4da";
  }
  .fa-face-surprise::before {
    content: "\\f5c2";
  }
  .fa-surprise::before {
    content: "\\f5c2";
  }
  .fa-face-tired::before {
    content: "\\f5c8";
  }
  .fa-tired::before {
    content: "\\f5c8";
  }
  .fa-fan::before {
    content: "\\f863";
  }
  .fa-faucet::before {
    content: "\\e005";
  }
  .fa-faucet-drip::before {
    content: "\\e006";
  }
  .fa-fax::before {
    content: "\\f1ac";
  }
  .fa-feather::before {
    content: "\\f52d";
  }
  .fa-feather-pointed::before {
    content: "\\f56b";
  }
  .fa-feather-alt::before {
    content: "\\f56b";
  }
  .fa-ferry::before {
    content: "\\e4ea";
  }
  .fa-file::before {
    content: "\\f15b";
  }
  .fa-file-arrow-down::before {
    content: "\\f56d";
  }
  .fa-file-download::before {
    content: "\\f56d";
  }
  .fa-file-arrow-up::before {
    content: "\\f574";
  }
  .fa-file-upload::before {
    content: "\\f574";
  }
  .fa-file-audio::before {
    content: "\\f1c7";
  }
  .fa-file-circle-check::before {
    content: "\\e493";
  }
  .fa-file-circle-exclamation::before {
    content: "\\e4eb";
  }
  .fa-file-circle-minus::before {
    content: "\\e4ed";
  }
  .fa-file-circle-plus::before {
    content: "\\e4ee";
  }
  .fa-file-circle-question::before {
    content: "\\e4ef";
  }
  .fa-file-circle-xmark::before {
    content: "\\e494";
  }
  .fa-file-code::before {
    content: "\\f1c9";
  }
  .fa-file-contract::before {
    content: "\\f56c";
  }
  .fa-file-csv::before {
    content: "\\f6dd";
  }
  .fa-file-excel::before {
    content: "\\f1c3";
  }
  .fa-file-export::before {
    content: "\\f56e";
  }
  .fa-arrow-right-from-file::before {
    content: "\\f56e";
  }
  .fa-file-image::before {
    content: "\\f1c5";
  }
  .fa-file-import::before {
    content: "\\f56f";
  }
  .fa-arrow-right-to-file::before {
    content: "\\f56f";
  }
  .fa-file-invoice::before {
    content: "\\f570";
  }
  .fa-file-invoice-dollar::before {
    content: "\\f571";
  }
  .fa-file-lines::before {
    content: "\\f15c";
  }
  .fa-file-alt::before {
    content: "\\f15c";
  }
  .fa-file-text::before {
    content: "\\f15c";
  }
  .fa-file-medical::before {
    content: "\\f477";
  }
  .fa-file-pdf::before {
    content: "\\f1c1";
  }
  .fa-file-pen::before {
    content: "\\f31c";
  }
  .fa-file-edit::before {
    content: "\\f31c";
  }
  .fa-file-powerpoint::before {
    content: "\\f1c4";
  }
  .fa-file-prescription::before {
    content: "\\f572";
  }
  .fa-file-shield::before {
    content: "\\e4f0";
  }
  .fa-file-signature::before {
    content: "\\f573";
  }
  .fa-file-video::before {
    content: "\\f1c8";
  }
  .fa-file-waveform::before {
    content: "\\f478";
  }
  .fa-file-medical-alt::before {
    content: "\\f478";
  }
  .fa-file-word::before {
    content: "\\f1c2";
  }
  .fa-file-zipper::before {
    content: "\\f1c6";
  }
  .fa-file-archive::before {
    content: "\\f1c6";
  }
  .fa-fill::before {
    content: "\\f575";
  }
  .fa-fill-drip::before {
    content: "\\f576";
  }
  .fa-film::before {
    content: "\\f008";
  }
  .fa-filter::before {
    content: "\\f0b0";
  }
  .fa-filter-circle-dollar::before {
    content: "\\f662";
  }
  .fa-funnel-dollar::before {
    content: "\\f662";
  }
  .fa-filter-circle-xmark::before {
    content: "\\e17b";
  }
  .fa-fingerprint::before {
    content: "\\f577";
  }
  .fa-fire::before {
    content: "\\f06d";
  }
  .fa-fire-burner::before {
    content: "\\e4f1";
  }
  .fa-fire-extinguisher::before {
    content: "\\f134";
  }
  .fa-fire-flame-curved::before {
    content: "\\f7e4";
  }
  .fa-fire-alt::before {
    content: "\\f7e4";
  }
  .fa-fire-flame-simple::before {
    content: "\\f46a";
  }
  .fa-burn::before {
    content: "\\f46a";
  }
  .fa-fish::before {
    content: "\\f578";
  }
  .fa-fish-fins::before {
    content: "\\e4f2";
  }
  .fa-flag::before {
    content: "\\f024";
  }
  .fa-flag-checkered::before {
    content: "\\f11e";
  }
  .fa-flag-usa::before {
    content: "\\f74d";
  }
  .fa-flask::before {
    content: "\\f0c3";
  }
  .fa-flask-vial::before {
    content: "\\e4f3";
  }
  .fa-floppy-disk::before {
    content: "\\f0c7";
  }
  .fa-save::before {
    content: "\\f0c7";
  }
  .fa-florin-sign::before {
    content: "\\e184";
  }
  .fa-folder::before {
    content: "\\f07b";
  }
  .fa-folder-blank::before {
    content: "\\f07b";
  }
  .fa-folder-closed::before {
    content: "\\e185";
  }
  .fa-folder-minus::before {
    content: "\\f65d";
  }
  .fa-folder-open::before {
    content: "\\f07c";
  }
  .fa-folder-plus::before {
    content: "\\f65e";
  }
  .fa-folder-tree::before {
    content: "\\f802";
  }
  .fa-font::before {
    content: "\\f031";
  }
  .fa-football::before {
    content: "\\f44e";
  }
  .fa-football-ball::before {
    content: "\\f44e";
  }
  .fa-forward::before {
    content: "\\f04e";
  }
  .fa-forward-fast::before {
    content: "\\f050";
  }
  .fa-fast-forward::before {
    content: "\\f050";
  }
  .fa-forward-step::before {
    content: "\\f051";
  }
  .fa-step-forward::before {
    content: "\\f051";
  }
  .fa-franc-sign::before {
    content: "\\e18f";
  }
  .fa-frog::before {
    content: "\\f52e";
  }
  .fa-futbol::before {
    content: "\\f1e3";
  }
  .fa-futbol-ball::before {
    content: "\\f1e3";
  }
  .fa-soccer-ball::before {
    content: "\\f1e3";
  }
  .fa-g::before {
    content: "G";
  }
  .fa-gamepad::before {
    content: "\\f11b";
  }
  .fa-gas-pump::before {
    content: "\\f52f";
  }
  .fa-gauge::before {
    content: "\\f624";
  }
  .fa-dashboard::before {
    content: "\\f624";
  }
  .fa-gauge-med::before {
    content: "\\f624";
  }
  .fa-tachometer-alt-average::before {
    content: "\\f624";
  }
  .fa-gauge-high::before {
    content: "\\f625";
  }
  .fa-tachometer-alt::before {
    content: "\\f625";
  }
  .fa-tachometer-alt-fast::before {
    content: "\\f625";
  }
  .fa-gauge-simple::before {
    content: "\\f629";
  }
  .fa-gauge-simple-med::before {
    content: "\\f629";
  }
  .fa-tachometer-average::before {
    content: "\\f629";
  }
  .fa-gauge-simple-high::before {
    content: "\\f62a";
  }
  .fa-tachometer::before {
    content: "\\f62a";
  }
  .fa-tachometer-fast::before {
    content: "\\f62a";
  }
  .fa-gavel::before {
    content: "\\f0e3";
  }
  .fa-legal::before {
    content: "\\f0e3";
  }
  .fa-gear::before {
    content: "\\f013";
  }
  .fa-cog::before {
    content: "\\f013";
  }
  .fa-gears::before {
    content: "\\f085";
  }
  .fa-cogs::before {
    content: "\\f085";
  }
  .fa-gem::before {
    content: "\\f3a5";
  }
  .fa-genderless::before {
    content: "\\f22d";
  }
  .fa-ghost::before {
    content: "\\f6e2";
  }
  .fa-gift::before {
    content: "\\f06b";
  }
  .fa-gifts::before {
    content: "\\f79c";
  }
  .fa-glass-water::before {
    content: "\\e4f4";
  }
  .fa-glass-water-droplet::before {
    content: "\\e4f5";
  }
  .fa-glasses::before {
    content: "\\f530";
  }
  .fa-globe::before {
    content: "\\f0ac";
  }
  .fa-golf-ball-tee::before {
    content: "\\f450";
  }
  .fa-golf-ball::before {
    content: "\\f450";
  }
  .fa-gopuram::before {
    content: "\\f664";
  }
  .fa-graduation-cap::before {
    content: "\\f19d";
  }
  .fa-mortar-board::before {
    content: "\\f19d";
  }
  .fa-greater-than::before {
    content: ">";
  }
  .fa-greater-than-equal::before {
    content: "\\f532";
  }
  .fa-grip::before {
    content: "\\f58d";
  }
  .fa-grip-horizontal::before {
    content: "\\f58d";
  }
  .fa-grip-lines::before {
    content: "\\f7a4";
  }
  .fa-grip-lines-vertical::before {
    content: "\\f7a5";
  }
  .fa-grip-vertical::before {
    content: "\\f58e";
  }
  .fa-group-arrows-rotate::before {
    content: "\\e4f6";
  }
  .fa-guarani-sign::before {
    content: "\\e19a";
  }
  .fa-guitar::before {
    content: "\\f7a6";
  }
  .fa-gun::before {
    content: "\\e19b";
  }
  .fa-h::before {
    content: "H";
  }
  .fa-hammer::before {
    content: "\\f6e3";
  }
  .fa-hamsa::before {
    content: "\\f665";
  }
  .fa-hand::before {
    content: "\\f256";
  }
  .fa-hand-paper::before {
    content: "\\f256";
  }
  .fa-hand-back-fist::before {
    content: "\\f255";
  }
  .fa-hand-rock::before {
    content: "\\f255";
  }
  .fa-hand-dots::before {
    content: "\\f461";
  }
  .fa-allergies::before {
    content: "\\f461";
  }
  .fa-hand-fist::before {
    content: "\\f6de";
  }
  .fa-fist-raised::before {
    content: "\\f6de";
  }
  .fa-hand-holding::before {
    content: "\\f4bd";
  }
  .fa-hand-holding-dollar::before {
    content: "\\f4c0";
  }
  .fa-hand-holding-usd::before {
    content: "\\f4c0";
  }
  .fa-hand-holding-droplet::before {
    content: "\\f4c1";
  }
  .fa-hand-holding-water::before {
    content: "\\f4c1";
  }
  .fa-hand-holding-hand::before {
    content: "\\e4f7";
  }
  .fa-hand-holding-heart::before {
    content: "\\f4be";
  }
  .fa-hand-holding-medical::before {
    content: "\\e05c";
  }
  .fa-hand-lizard::before {
    content: "\\f258";
  }
  .fa-hand-middle-finger::before {
    content: "\\f806";
  }
  .fa-hand-peace::before {
    content: "\\f25b";
  }
  .fa-hand-point-down::before {
    content: "\\f0a7";
  }
  .fa-hand-point-left::before {
    content: "\\f0a5";
  }
  .fa-hand-point-right::before {
    content: "\\f0a4";
  }
  .fa-hand-point-up::before {
    content: "\\f0a6";
  }
  .fa-hand-pointer::before {
    content: "\\f25a";
  }
  .fa-hand-scissors::before {
    content: "\\f257";
  }
  .fa-hand-sparkles::before {
    content: "\\e05d";
  }
  .fa-hand-spock::before {
    content: "\\f259";
  }
  .fa-handcuffs::before {
    content: "\\e4f8";
  }
  .fa-hands::before {
    content: "\\f2a7";
  }
  .fa-sign-language::before {
    content: "\\f2a7";
  }
  .fa-signing::before {
    content: "\\f2a7";
  }
  .fa-hands-asl-interpreting::before {
    content: "\\f2a3";
  }
  .fa-american-sign-language-interpreting::before {
    content: "\\f2a3";
  }
  .fa-asl-interpreting::before {
    content: "\\f2a3";
  }
  .fa-hands-american-sign-language-interpreting::before {
    content: "\\f2a3";
  }
  .fa-hands-bound::before {
    content: "\\e4f9";
  }
  .fa-hands-bubbles::before {
    content: "\\e05e";
  }
  .fa-hands-wash::before {
    content: "\\e05e";
  }
  .fa-hands-clapping::before {
    content: "\\e1a8";
  }
  .fa-hands-holding::before {
    content: "\\f4c2";
  }
  .fa-hands-holding-child::before {
    content: "\\e4fa";
  }
  .fa-hands-holding-circle::before {
    content: "\\e4fb";
  }
  .fa-hands-praying::before {
    content: "\\f684";
  }
  .fa-praying-hands::before {
    content: "\\f684";
  }
  .fa-handshake::before {
    content: "\\f2b5";
  }
  .fa-handshake-angle::before {
    content: "\\f4c4";
  }
  .fa-hands-helping::before {
    content: "\\f4c4";
  }
  .fa-handshake-simple::before {
    content: "\\f4c6";
  }
  .fa-handshake-alt::before {
    content: "\\f4c6";
  }
  .fa-handshake-simple-slash::before {
    content: "\\e05f";
  }
  .fa-handshake-alt-slash::before {
    content: "\\e05f";
  }
  .fa-handshake-slash::before {
    content: "\\e060";
  }
  .fa-hanukiah::before {
    content: "\\f6e6";
  }
  .fa-hard-drive::before {
    content: "\\f0a0";
  }
  .fa-hdd::before {
    content: "\\f0a0";
  }
  .fa-hashtag::before {
    content: "#";
  }
  .fa-hat-cowboy::before {
    content: "\\f8c0";
  }
  .fa-hat-cowboy-side::before {
    content: "\\f8c1";
  }
  .fa-hat-wizard::before {
    content: "\\f6e8";
  }
  .fa-head-side-cough::before {
    content: "\\e061";
  }
  .fa-head-side-cough-slash::before {
    content: "\\e062";
  }
  .fa-head-side-mask::before {
    content: "\\e063";
  }
  .fa-head-side-virus::before {
    content: "\\e064";
  }
  .fa-heading::before {
    content: "\\f1dc";
  }
  .fa-header::before {
    content: "\\f1dc";
  }
  .fa-headphones::before {
    content: "\\f025";
  }
  .fa-headphones-simple::before {
    content: "\\f58f";
  }
  .fa-headphones-alt::before {
    content: "\\f58f";
  }
  .fa-headset::before {
    content: "\\f590";
  }
  .fa-heart::before {
    content: "\\f004";
  }
  .fa-heart-circle-bolt::before {
    content: "\\e4fc";
  }
  .fa-heart-circle-check::before {
    content: "\\e4fd";
  }
  .fa-heart-circle-exclamation::before {
    content: "\\e4fe";
  }
  .fa-heart-circle-minus::before {
    content: "\\e4ff";
  }
  .fa-heart-circle-plus::before {
    content: "\\e500";
  }
  .fa-heart-circle-xmark::before {
    content: "\\e501";
  }
  .fa-heart-crack::before {
    content: "\\f7a9";
  }
  .fa-heart-broken::before {
    content: "\\f7a9";
  }
  .fa-heart-pulse::before {
    content: "\\f21e";
  }
  .fa-heartbeat::before {
    content: "\\f21e";
  }
  .fa-helicopter::before {
    content: "\\f533";
  }
  .fa-helicopter-symbol::before {
    content: "\\e502";
  }
  .fa-helmet-safety::before {
    content: "\\f807";
  }
  .fa-hard-hat::before {
    content: "\\f807";
  }
  .fa-hat-hard::before {
    content: "\\f807";
  }
  .fa-helmet-un::before {
    content: "\\e503";
  }
  .fa-highlighter::before {
    content: "\\f591";
  }
  .fa-hill-avalanche::before {
    content: "\\e507";
  }
  .fa-hill-rockslide::before {
    content: "\\e508";
  }
  .fa-hippo::before {
    content: "\\f6ed";
  }
  .fa-hockey-puck::before {
    content: "\\f453";
  }
  .fa-holly-berry::before {
    content: "\\f7aa";
  }
  .fa-horse::before {
    content: "\\f6f0";
  }
  .fa-horse-head::before {
    content: "\\f7ab";
  }
  .fa-hospital::before {
    content: "\\f0f8";
  }
  .fa-hospital-alt::before {
    content: "\\f0f8";
  }
  .fa-hospital-wide::before {
    content: "\\f0f8";
  }
  .fa-hospital-user::before {
    content: "\\f80d";
  }
  .fa-hot-tub-person::before {
    content: "\\f593";
  }
  .fa-hot-tub::before {
    content: "\\f593";
  }
  .fa-hotdog::before {
    content: "\\f80f";
  }
  .fa-hotel::before {
    content: "\\f594";
  }
  .fa-hourglass::before {
    content: "\\f254";
  }
  .fa-hourglass-2::before {
    content: "\\f254";
  }
  .fa-hourglass-half::before {
    content: "\\f254";
  }
  .fa-hourglass-empty::before {
    content: "\\f252";
  }
  .fa-hourglass-end::before {
    content: "\\f253";
  }
  .fa-hourglass-3::before {
    content: "\\f253";
  }
  .fa-hourglass-start::before {
    content: "\\f251";
  }
  .fa-hourglass-1::before {
    content: "\\f251";
  }
  .fa-house::before {
    content: "\\f015";
  }
  .fa-home::before {
    content: "\\f015";
  }
  .fa-home-alt::before {
    content: "\\f015";
  }
  .fa-home-lg-alt::before {
    content: "\\f015";
  }
  .fa-house-chimney::before {
    content: "\\e3af";
  }
  .fa-home-lg::before {
    content: "\\e3af";
  }
  .fa-house-chimney-crack::before {
    content: "\\f6f1";
  }
  .fa-house-damage::before {
    content: "\\f6f1";
  }
  .fa-house-chimney-medical::before {
    content: "\\f7f2";
  }
  .fa-clinic-medical::before {
    content: "\\f7f2";
  }
  .fa-house-chimney-user::before {
    content: "\\e065";
  }
  .fa-house-chimney-window::before {
    content: "\\e00d";
  }
  .fa-house-circle-check::before {
    content: "\\e509";
  }
  .fa-house-circle-exclamation::before {
    content: "\\e50a";
  }
  .fa-house-circle-xmark::before {
    content: "\\e50b";
  }
  .fa-house-crack::before {
    content: "\\e3b1";
  }
  .fa-house-fire::before {
    content: "\\e50c";
  }
  .fa-house-flag::before {
    content: "\\e50d";
  }
  .fa-house-flood-water::before {
    content: "\\e50e";
  }
  .fa-house-flood-water-circle-arrow-right::before {
    content: "\\e50f";
  }
  .fa-house-laptop::before {
    content: "\\e066";
  }
  .fa-laptop-house::before {
    content: "\\e066";
  }
  .fa-house-lock::before {
    content: "\\e510";
  }
  .fa-house-medical::before {
    content: "\\e3b2";
  }
  .fa-house-medical-circle-check::before {
    content: "\\e511";
  }
  .fa-house-medical-circle-exclamation::before {
    content: "\\e512";
  }
  .fa-house-medical-circle-xmark::before {
    content: "\\e513";
  }
  .fa-house-medical-flag::before {
    content: "\\e514";
  }
  .fa-house-signal::before {
    content: "\\e012";
  }
  .fa-house-tsunami::before {
    content: "\\e515";
  }
  .fa-house-user::before {
    content: "\\e1b0";
  }
  .fa-home-user::before {
    content: "\\e1b0";
  }
  .fa-hryvnia-sign::before {
    content: "\\f6f2";
  }
  .fa-hryvnia::before {
    content: "\\f6f2";
  }
  .fa-hurricane::before {
    content: "\\f751";
  }
  .fa-i::before {
    content: "I";
  }
  .fa-i-cursor::before {
    content: "\\f246";
  }
  .fa-ice-cream::before {
    content: "\\f810";
  }
  .fa-icicles::before {
    content: "\\f7ad";
  }
  .fa-icons::before {
    content: "\\f86d";
  }
  .fa-heart-music-camera-bolt::before {
    content: "\\f86d";
  }
  .fa-id-badge::before {
    content: "\\f2c1";
  }
  .fa-id-card::before {
    content: "\\f2c2";
  }
  .fa-drivers-license::before {
    content: "\\f2c2";
  }
  .fa-id-card-clip::before {
    content: "\\f47f";
  }
  .fa-id-card-alt::before {
    content: "\\f47f";
  }
  .fa-igloo::before {
    content: "\\f7ae";
  }
  .fa-image::before {
    content: "\\f03e";
  }
  .fa-image-portrait::before {
    content: "\\f3e0";
  }
  .fa-portrait::before {
    content: "\\f3e0";
  }
  .fa-images::before {
    content: "\\f302";
  }
  .fa-inbox::before {
    content: "\\f01c";
  }
  .fa-indent::before {
    content: "\\f03c";
  }
  .fa-indian-rupee-sign::before {
    content: "\\e1bc";
  }
  .fa-indian-rupee::before {
    content: "\\e1bc";
  }
  .fa-inr::before {
    content: "\\e1bc";
  }
  .fa-industry::before {
    content: "\\f275";
  }
  .fa-infinity::before {
    content: "\\f534";
  }
  .fa-info::before {
    content: "\\f129";
  }
  .fa-italic::before {
    content: "\\f033";
  }
  .fa-j::before {
    content: "J";
  }
  .fa-jar::before {
    content: "\\e516";
  }
  .fa-jar-wheat::before {
    content: "\\e517";
  }
  .fa-jedi::before {
    content: "\\f669";
  }
  .fa-jet-fighter::before {
    content: "\\f0fb";
  }
  .fa-fighter-jet::before {
    content: "\\f0fb";
  }
  .fa-jet-fighter-up::before {
    content: "\\e518";
  }
  .fa-joint::before {
    content: "\\f595";
  }
  .fa-jug-detergent::before {
    content: "\\e519";
  }
  .fa-k::before {
    content: "K";
  }
  .fa-kaaba::before {
    content: "\\f66b";
  }
  .fa-key::before {
    content: "\\f084";
  }
  .fa-keyboard::before {
    content: "\\f11c";
  }
  .fa-khanda::before {
    content: "\\f66d";
  }
  .fa-kip-sign::before {
    content: "\\e1c4";
  }
  .fa-kit-medical::before {
    content: "\\f479";
  }
  .fa-first-aid::before {
    content: "\\f479";
  }
  .fa-kitchen-set::before {
    content: "\\e51a";
  }
  .fa-kiwi-bird::before {
    content: "\\f535";
  }
  .fa-l::before {
    content: "L";
  }
  .fa-land-mine-on::before {
    content: "\\e51b";
  }
  .fa-landmark::before {
    content: "\\f66f";
  }
  .fa-landmark-dome::before {
    content: "\\f752";
  }
  .fa-landmark-alt::before {
    content: "\\f752";
  }
  .fa-landmark-flag::before {
    content: "\\e51c";
  }
  .fa-language::before {
    content: "\\f1ab";
  }
  .fa-laptop::before {
    content: "\\f109";
  }
  .fa-laptop-code::before {
    content: "\\f5fc";
  }
  .fa-laptop-file::before {
    content: "\\e51d";
  }
  .fa-laptop-medical::before {
    content: "\\f812";
  }
  .fa-lari-sign::before {
    content: "\\e1c8";
  }
  .fa-layer-group::before {
    content: "\\f5fd";
  }
  .fa-leaf::before {
    content: "\\f06c";
  }
  .fa-left-long::before {
    content: "\\f30a";
  }
  .fa-long-arrow-alt-left::before {
    content: "\\f30a";
  }
  .fa-left-right::before {
    content: "\\f337";
  }
  .fa-arrows-alt-h::before {
    content: "\\f337";
  }
  .fa-lemon::before {
    content: "\\f094";
  }
  .fa-less-than::before {
    content: "<";
  }
  .fa-less-than-equal::before {
    content: "\\f537";
  }
  .fa-life-ring::before {
    content: "\\f1cd";
  }
  .fa-lightbulb::before {
    content: "\\f0eb";
  }
  .fa-lines-leaning::before {
    content: "\\e51e";
  }
  .fa-link::before {
    content: "\\f0c1";
  }
  .fa-chain::before {
    content: "\\f0c1";
  }
  .fa-link-slash::before {
    content: "\\f127";
  }
  .fa-chain-broken::before {
    content: "\\f127";
  }
  .fa-chain-slash::before {
    content: "\\f127";
  }
  .fa-unlink::before {
    content: "\\f127";
  }
  .fa-lira-sign::before {
    content: "\\f195";
  }
  .fa-list::before {
    content: "\\f03a";
  }
  .fa-list-squares::before {
    content: "\\f03a";
  }
  .fa-list-check::before {
    content: "\\f0ae";
  }
  .fa-tasks::before {
    content: "\\f0ae";
  }
  .fa-list-ol::before {
    content: "\\f0cb";
  }
  .fa-list-1-2::before {
    content: "\\f0cb";
  }
  .fa-list-numeric::before {
    content: "\\f0cb";
  }
  .fa-list-ul::before {
    content: "\\f0ca";
  }
  .fa-list-dots::before {
    content: "\\f0ca";
  }
  .fa-litecoin-sign::before {
    content: "\\e1d3";
  }
  .fa-location-arrow::before {
    content: "\\f124";
  }
  .fa-location-crosshairs::before {
    content: "\\f601";
  }
  .fa-location::before {
    content: "\\f601";
  }
  .fa-location-dot::before {
    content: "\\f3c5";
  }
  .fa-map-marker-alt::before {
    content: "\\f3c5";
  }
  .fa-location-pin::before {
    content: "\\f041";
  }
  .fa-map-marker::before {
    content: "\\f041";
  }
  .fa-location-pin-lock::before {
    content: "\\e51f";
  }
  .fa-lock::before {
    content: "\\f023";
  }
  .fa-lock-open::before {
    content: "\\f3c1";
  }
  .fa-locust::before {
    content: "\\e520";
  }
  .fa-lungs::before {
    content: "\\f604";
  }
  .fa-lungs-virus::before {
    content: "\\e067";
  }
  .fa-m::before {
    content: "M";
  }
  .fa-magnet::before {
    content: "\\f076";
  }
  .fa-magnifying-glass::before {
    content: "\\f002";
  }
  .fa-search::before {
    content: "\\f002";
  }
  .fa-magnifying-glass-arrow-right::before {
    content: "\\e521";
  }
  .fa-magnifying-glass-chart::before {
    content: "\\e522";
  }
  .fa-magnifying-glass-dollar::before {
    content: "\\f688";
  }
  .fa-search-dollar::before {
    content: "\\f688";
  }
  .fa-magnifying-glass-location::before {
    content: "\\f689";
  }
  .fa-search-location::before {
    content: "\\f689";
  }
  .fa-magnifying-glass-minus::before {
    content: "\\f010";
  }
  .fa-search-minus::before {
    content: "\\f010";
  }
  .fa-magnifying-glass-plus::before {
    content: "\\f00e";
  }
  .fa-search-plus::before {
    content: "\\f00e";
  }
  .fa-manat-sign::before {
    content: "\\e1d5";
  }
  .fa-map::before {
    content: "\\f279";
  }
  .fa-map-location::before {
    content: "\\f59f";
  }
  .fa-map-marked::before {
    content: "\\f59f";
  }
  .fa-map-location-dot::before {
    content: "\\f5a0";
  }
  .fa-map-marked-alt::before {
    content: "\\f5a0";
  }
  .fa-map-pin::before {
    content: "\\f276";
  }
  .fa-marker::before {
    content: "\\f5a1";
  }
  .fa-mars::before {
    content: "\\f222";
  }
  .fa-mars-and-venus::before {
    content: "\\f224";
  }
  .fa-mars-and-venus-burst::before {
    content: "\\e523";
  }
  .fa-mars-double::before {
    content: "\\f227";
  }
  .fa-mars-stroke::before {
    content: "\\f229";
  }
  .fa-mars-stroke-right::before {
    content: "\\f22b";
  }
  .fa-mars-stroke-h::before {
    content: "\\f22b";
  }
  .fa-mars-stroke-up::before {
    content: "\\f22a";
  }
  .fa-mars-stroke-v::before {
    content: "\\f22a";
  }
  .fa-martini-glass::before {
    content: "\\f57b";
  }
  .fa-glass-martini-alt::before {
    content: "\\f57b";
  }
  .fa-martini-glass-citrus::before {
    content: "\\f561";
  }
  .fa-cocktail::before {
    content: "\\f561";
  }
  .fa-martini-glass-empty::before {
    content: "\\f000";
  }
  .fa-glass-martini::before {
    content: "\\f000";
  }
  .fa-mask::before {
    content: "\\f6fa";
  }
  .fa-mask-face::before {
    content: "\\e1d7";
  }
  .fa-mask-ventilator::before {
    content: "\\e524";
  }
  .fa-masks-theater::before {
    content: "\\f630";
  }
  .fa-theater-masks::before {
    content: "\\f630";
  }
  .fa-mattress-pillow::before {
    content: "\\e525";
  }
  .fa-maximize::before {
    content: "\\f31e";
  }
  .fa-expand-arrows-alt::before {
    content: "\\f31e";
  }
  .fa-medal::before {
    content: "\\f5a2";
  }
  .fa-memory::before {
    content: "\\f538";
  }
  .fa-menorah::before {
    content: "\\f676";
  }
  .fa-mercury::before {
    content: "\\f223";
  }
  .fa-message::before {
    content: "\\f27a";
  }
  .fa-comment-alt::before {
    content: "\\f27a";
  }
  .fa-meteor::before {
    content: "\\f753";
  }
  .fa-microchip::before {
    content: "\\f2db";
  }
  .fa-microphone::before {
    content: "\\f130";
  }
  .fa-microphone-lines::before {
    content: "\\f3c9";
  }
  .fa-microphone-alt::before {
    content: "\\f3c9";
  }
  .fa-microphone-lines-slash::before {
    content: "\\f539";
  }
  .fa-microphone-alt-slash::before {
    content: "\\f539";
  }
  .fa-microphone-slash::before {
    content: "\\f131";
  }
  .fa-microscope::before {
    content: "\\f610";
  }
  .fa-mill-sign::before {
    content: "\\e1ed";
  }
  .fa-minimize::before {
    content: "\\f78c";
  }
  .fa-compress-arrows-alt::before {
    content: "\\f78c";
  }
  .fa-minus::before {
    content: "\\f068";
  }
  .fa-subtract::before {
    content: "\\f068";
  }
  .fa-mitten::before {
    content: "\\f7b5";
  }
  .fa-mobile::before {
    content: "\\f3ce";
  }
  .fa-mobile-android::before {
    content: "\\f3ce";
  }
  .fa-mobile-phone::before {
    content: "\\f3ce";
  }
  .fa-mobile-button::before {
    content: "\\f10b";
  }
  .fa-mobile-retro::before {
    content: "\\e527";
  }
  .fa-mobile-screen::before {
    content: "\\f3cf";
  }
  .fa-mobile-android-alt::before {
    content: "\\f3cf";
  }
  .fa-mobile-screen-button::before {
    content: "\\f3cd";
  }
  .fa-mobile-alt::before {
    content: "\\f3cd";
  }
  .fa-money-bill::before {
    content: "\\f0d6";
  }
  .fa-money-bill-1::before {
    content: "\\f3d1";
  }
  .fa-money-bill-alt::before {
    content: "\\f3d1";
  }
  .fa-money-bill-1-wave::before {
    content: "\\f53b";
  }
  .fa-money-bill-wave-alt::before {
    content: "\\f53b";
  }
  .fa-money-bill-transfer::before {
    content: "\\e528";
  }
  .fa-money-bill-trend-up::before {
    content: "\\e529";
  }
  .fa-money-bill-wave::before {
    content: "\\f53a";
  }
  .fa-money-bill-wheat::before {
    content: "\\e52a";
  }
  .fa-money-bills::before {
    content: "\\e1f3";
  }
  .fa-money-check::before {
    content: "\\f53c";
  }
  .fa-money-check-dollar::before {
    content: "\\f53d";
  }
  .fa-money-check-alt::before {
    content: "\\f53d";
  }
  .fa-monument::before {
    content: "\\f5a6";
  }
  .fa-moon::before {
    content: "\\f186";
  }
  .fa-mortar-pestle::before {
    content: "\\f5a7";
  }
  .fa-mosque::before {
    content: "\\f678";
  }
  .fa-mosquito::before {
    content: "\\e52b";
  }
  .fa-mosquito-net::before {
    content: "\\e52c";
  }
  .fa-motorcycle::before {
    content: "\\f21c";
  }
  .fa-mound::before {
    content: "\\e52d";
  }
  .fa-mountain::before {
    content: "\\f6fc";
  }
  .fa-mountain-city::before {
    content: "\\e52e";
  }
  .fa-mountain-sun::before {
    content: "\\e52f";
  }
  .fa-mug-hot::before {
    content: "\\f7b6";
  }
  .fa-mug-saucer::before {
    content: "\\f0f4";
  }
  .fa-coffee::before {
    content: "\\f0f4";
  }
  .fa-music::before {
    content: "\\f001";
  }
  .fa-n::before {
    content: "N";
  }
  .fa-naira-sign::before {
    content: "\\e1f6";
  }
  .fa-network-wired::before {
    content: "\\f6ff";
  }
  .fa-neuter::before {
    content: "\\f22c";
  }
  .fa-newspaper::before {
    content: "\\f1ea";
  }
  .fa-not-equal::before {
    content: "\\f53e";
  }
  .fa-note-sticky::before {
    content: "\\f249";
  }
  .fa-sticky-note::before {
    content: "\\f249";
  }
  .fa-notes-medical::before {
    content: "\\f481";
  }
  .fa-o::before {
    content: "O";
  }
  .fa-object-group::before {
    content: "\\f247";
  }
  .fa-object-ungroup::before {
    content: "\\f248";
  }
  .fa-oil-can::before {
    content: "\\f613";
  }
  .fa-oil-well::before {
    content: "\\e532";
  }
  .fa-om::before {
    content: "\\f679";
  }
  .fa-otter::before {
    content: "\\f700";
  }
  .fa-outdent::before {
    content: "\\f03b";
  }
  .fa-dedent::before {
    content: "\\f03b";
  }
  .fa-p::before {
    content: "P";
  }
  .fa-pager::before {
    content: "\\f815";
  }
  .fa-paint-roller::before {
    content: "\\f5aa";
  }
  .fa-paintbrush::before {
    content: "\\f1fc";
  }
  .fa-paint-brush::before {
    content: "\\f1fc";
  }
  .fa-palette::before {
    content: "\\f53f";
  }
  .fa-pallet::before {
    content: "\\f482";
  }
  .fa-panorama::before {
    content: "\\e209";
  }
  .fa-paper-plane::before {
    content: "\\f1d8";
  }
  .fa-paperclip::before {
    content: "\\f0c6";
  }
  .fa-parachute-box::before {
    content: "\\f4cd";
  }
  .fa-paragraph::before {
    content: "\\f1dd";
  }
  .fa-passport::before {
    content: "\\f5ab";
  }
  .fa-paste::before {
    content: "\\f0ea";
  }
  .fa-file-clipboard::before {
    content: "\\f0ea";
  }
  .fa-pause::before {
    content: "\\f04c";
  }
  .fa-paw::before {
    content: "\\f1b0";
  }
  .fa-peace::before {
    content: "\\f67c";
  }
  .fa-pen::before {
    content: "\\f304";
  }
  .fa-pen-clip::before {
    content: "\\f305";
  }
  .fa-pen-alt::before {
    content: "\\f305";
  }
  .fa-pen-fancy::before {
    content: "\\f5ac";
  }
  .fa-pen-nib::before {
    content: "\\f5ad";
  }
  .fa-pen-ruler::before {
    content: "\\f5ae";
  }
  .fa-pencil-ruler::before {
    content: "\\f5ae";
  }
  .fa-pen-to-square::before {
    content: "\\f044";
  }
  .fa-edit::before {
    content: "\\f044";
  }
  .fa-pencil::before {
    content: "\\f303";
  }
  .fa-pencil-alt::before {
    content: "\\f303";
  }
  .fa-people-arrows-left-right::before {
    content: "\\e068";
  }
  .fa-people-arrows::before {
    content: "\\e068";
  }
  .fa-people-carry-box::before {
    content: "\\f4ce";
  }
  .fa-people-carry::before {
    content: "\\f4ce";
  }
  .fa-people-group::before {
    content: "\\e533";
  }
  .fa-people-line::before {
    content: "\\e534";
  }
  .fa-people-pulling::before {
    content: "\\e535";
  }
  .fa-people-robbery::before {
    content: "\\e536";
  }
  .fa-people-roof::before {
    content: "\\e537";
  }
  .fa-pepper-hot::before {
    content: "\\f816";
  }
  .fa-percent::before {
    content: "%";
  }
  .fa-percentage::before {
    content: "%";
  }
  .fa-person::before {
    content: "\\f183";
  }
  .fa-male::before {
    content: "\\f183";
  }
  .fa-person-arrow-down-to-line::before {
    content: "\\e538";
  }
  .fa-person-arrow-up-from-line::before {
    content: "\\e539";
  }
  .fa-person-biking::before {
    content: "\\f84a";
  }
  .fa-biking::before {
    content: "\\f84a";
  }
  .fa-person-booth::before {
    content: "\\f756";
  }
  .fa-person-breastfeeding::before {
    content: "\\e53a";
  }
  .fa-person-burst::before {
    content: "\\e53b";
  }
  .fa-person-cane::before {
    content: "\\e53c";
  }
  .fa-person-chalkboard::before {
    content: "\\e53d";
  }
  .fa-person-circle-check::before {
    content: "\\e53e";
  }
  .fa-person-circle-exclamation::before {
    content: "\\e53f";
  }
  .fa-person-circle-minus::before {
    content: "\\e540";
  }
  .fa-person-circle-plus::before {
    content: "\\e541";
  }
  .fa-person-circle-question::before {
    content: "\\e542";
  }
  .fa-person-circle-xmark::before {
    content: "\\e543";
  }
  .fa-person-digging::before {
    content: "\\f85e";
  }
  .fa-digging::before {
    content: "\\f85e";
  }
  .fa-person-dots-from-line::before {
    content: "\\f470";
  }
  .fa-diagnoses::before {
    content: "\\f470";
  }
  .fa-person-dress::before {
    content: "\\f182";
  }
  .fa-female::before {
    content: "\\f182";
  }
  .fa-person-dress-burst::before {
    content: "\\e544";
  }
  .fa-person-drowning::before {
    content: "\\e545";
  }
  .fa-person-falling::before {
    content: "\\e546";
  }
  .fa-person-falling-burst::before {
    content: "\\e547";
  }
  .fa-person-half-dress::before {
    content: "\\e548";
  }
  .fa-person-harassing::before {
    content: "\\e549";
  }
  .fa-person-hiking::before {
    content: "\\f6ec";
  }
  .fa-hiking::before {
    content: "\\f6ec";
  }
  .fa-person-military-pointing::before {
    content: "\\e54a";
  }
  .fa-person-military-rifle::before {
    content: "\\e54b";
  }
  .fa-person-military-to-person::before {
    content: "\\e54c";
  }
  .fa-person-praying::before {
    content: "\\f683";
  }
  .fa-pray::before {
    content: "\\f683";
  }
  .fa-person-pregnant::before {
    content: "\\e31e";
  }
  .fa-person-rays::before {
    content: "\\e54d";
  }
  .fa-person-rifle::before {
    content: "\\e54e";
  }
  .fa-person-running::before {
    content: "\\f70c";
  }
  .fa-running::before {
    content: "\\f70c";
  }
  .fa-person-shelter::before {
    content: "\\e54f";
  }
  .fa-person-skating::before {
    content: "\\f7c5";
  }
  .fa-skating::before {
    content: "\\f7c5";
  }
  .fa-person-skiing::before {
    content: "\\f7c9";
  }
  .fa-skiing::before {
    content: "\\f7c9";
  }
  .fa-person-skiing-nordic::before {
    content: "\\f7ca";
  }
  .fa-skiing-nordic::before {
    content: "\\f7ca";
  }
  .fa-person-snowboarding::before {
    content: "\\f7ce";
  }
  .fa-snowboarding::before {
    content: "\\f7ce";
  }
  .fa-person-swimming::before {
    content: "\\f5c4";
  }
  .fa-swimmer::before {
    content: "\\f5c4";
  }
  .fa-person-through-window::before {
    content: "\\e433";
  }
  .fa-person-walking::before {
    content: "\\f554";
  }
  .fa-walking::before {
    content: "\\f554";
  }
  .fa-person-walking-arrow-loop-left::before {
    content: "\\e551";
  }
  .fa-person-walking-arrow-right::before {
    content: "\\e552";
  }
  .fa-person-walking-dashed-line-arrow-right::before {
    content: "\\e553";
  }
  .fa-person-walking-luggage::before {
    content: "\\e554";
  }
  .fa-person-walking-with-cane::before {
    content: "\\f29d";
  }
  .fa-blind::before {
    content: "\\f29d";
  }
  .fa-peseta-sign::before {
    content: "\\e221";
  }
  .fa-peso-sign::before {
    content: "\\e222";
  }
  .fa-phone::before {
    content: "\\f095";
  }
  .fa-phone-flip::before {
    content: "\\f879";
  }
  .fa-phone-alt::before {
    content: "\\f879";
  }
  .fa-phone-slash::before {
    content: "\\f3dd";
  }
  .fa-phone-volume::before {
    content: "\\f2a0";
  }
  .fa-volume-control-phone::before {
    content: "\\f2a0";
  }
  .fa-photo-film::before {
    content: "\\f87c";
  }
  .fa-photo-video::before {
    content: "\\f87c";
  }
  .fa-piggy-bank::before {
    content: "\\f4d3";
  }
  .fa-pills::before {
    content: "\\f484";
  }
  .fa-pizza-slice::before {
    content: "\\f818";
  }
  .fa-place-of-worship::before {
    content: "\\f67f";
  }
  .fa-plane::before {
    content: "\\f072";
  }
  .fa-plane-arrival::before {
    content: "\\f5af";
  }
  .fa-plane-circle-check::before {
    content: "\\e555";
  }
  .fa-plane-circle-exclamation::before {
    content: "\\e556";
  }
  .fa-plane-circle-xmark::before {
    content: "\\e557";
  }
  .fa-plane-departure::before {
    content: "\\f5b0";
  }
  .fa-plane-lock::before {
    content: "\\e558";
  }
  .fa-plane-slash::before {
    content: "\\e069";
  }
  .fa-plane-up::before {
    content: "\\e22d";
  }
  .fa-plant-wilt::before {
    content: "\\e43b";
  }
  .fa-plate-wheat::before {
    content: "\\e55a";
  }
  .fa-play::before {
    content: "\\f04b";
  }
  .fa-plug::before {
    content: "\\f1e6";
  }
  .fa-plug-circle-bolt::before {
    content: "\\e55b";
  }
  .fa-plug-circle-check::before {
    content: "\\e55c";
  }
  .fa-plug-circle-exclamation::before {
    content: "\\e55d";
  }
  .fa-plug-circle-minus::before {
    content: "\\e55e";
  }
  .fa-plug-circle-plus::before {
    content: "\\e55f";
  }
  .fa-plug-circle-xmark::before {
    content: "\\e560";
  }
  .fa-plus::before {
    content: "+";
  }
  .fa-add::before {
    content: "+";
  }
  .fa-plus-minus::before {
    content: "\\e43c";
  }
  .fa-podcast::before {
    content: "\\f2ce";
  }
  .fa-poo::before {
    content: "\\f2fe";
  }
  .fa-poo-storm::before {
    content: "\\f75a";
  }
  .fa-poo-bolt::before {
    content: "\\f75a";
  }
  .fa-poop::before {
    content: "\\f619";
  }
  .fa-power-off::before {
    content: "\\f011";
  }
  .fa-prescription::before {
    content: "\\f5b1";
  }
  .fa-prescription-bottle::before {
    content: "\\f485";
  }
  .fa-prescription-bottle-medical::before {
    content: "\\f486";
  }
  .fa-prescription-bottle-alt::before {
    content: "\\f486";
  }
  .fa-print::before {
    content: "\\f02f";
  }
  .fa-pump-medical::before {
    content: "\\e06a";
  }
  .fa-pump-soap::before {
    content: "\\e06b";
  }
  .fa-puzzle-piece::before {
    content: "\\f12e";
  }
  .fa-q::before {
    content: "Q";
  }
  .fa-qrcode::before {
    content: "\\f029";
  }
  .fa-question::before {
    content: "?";
  }
  .fa-quote-left::before {
    content: "\\f10d";
  }
  .fa-quote-left-alt::before {
    content: "\\f10d";
  }
  .fa-quote-right::before {
    content: "\\f10e";
  }
  .fa-quote-right-alt::before {
    content: "\\f10e";
  }
  .fa-r::before {
    content: "R";
  }
  .fa-radiation::before {
    content: "\\f7b9";
  }
  .fa-radio::before {
    content: "\\f8d7";
  }
  .fa-rainbow::before {
    content: "\\f75b";
  }
  .fa-ranking-star::before {
    content: "\\e561";
  }
  .fa-receipt::before {
    content: "\\f543";
  }
  .fa-record-vinyl::before {
    content: "\\f8d9";
  }
  .fa-rectangle-ad::before {
    content: "\\f641";
  }
  .fa-ad::before {
    content: "\\f641";
  }
  .fa-rectangle-list::before {
    content: "\\f022";
  }
  .fa-list-alt::before {
    content: "\\f022";
  }
  .fa-rectangle-xmark::before {
    content: "\\f410";
  }
  .fa-rectangle-times::before {
    content: "\\f410";
  }
  .fa-times-rectangle::before {
    content: "\\f410";
  }
  .fa-window-close::before {
    content: "\\f410";
  }
  .fa-recycle::before {
    content: "\\f1b8";
  }
  .fa-registered::before {
    content: "\\f25d";
  }
  .fa-repeat::before {
    content: "\\f363";
  }
  .fa-reply::before {
    content: "\\f3e5";
  }
  .fa-mail-reply::before {
    content: "\\f3e5";
  }
  .fa-reply-all::before {
    content: "\\f122";
  }
  .fa-mail-reply-all::before {
    content: "\\f122";
  }
  .fa-republican::before {
    content: "\\f75e";
  }
  .fa-restroom::before {
    content: "\\f7bd";
  }
  .fa-retweet::before {
    content: "\\f079";
  }
  .fa-ribbon::before {
    content: "\\f4d6";
  }
  .fa-right-from-bracket::before {
    content: "\\f2f5";
  }
  .fa-sign-out-alt::before {
    content: "\\f2f5";
  }
  .fa-right-left::before {
    content: "\\f362";
  }
  .fa-exchange-alt::before {
    content: "\\f362";
  }
  .fa-right-long::before {
    content: "\\f30b";
  }
  .fa-long-arrow-alt-right::before {
    content: "\\f30b";
  }
  .fa-right-to-bracket::before {
    content: "\\f2f6";
  }
  .fa-sign-in-alt::before {
    content: "\\f2f6";
  }
  .fa-ring::before {
    content: "\\f70b";
  }
  .fa-road::before {
    content: "\\f018";
  }
  .fa-road-barrier::before {
    content: "\\e562";
  }
  .fa-road-bridge::before {
    content: "\\e563";
  }
  .fa-road-circle-check::before {
    content: "\\e564";
  }
  .fa-road-circle-exclamation::before {
    content: "\\e565";
  }
  .fa-road-circle-xmark::before {
    content: "\\e566";
  }
  .fa-road-lock::before {
    content: "\\e567";
  }
  .fa-road-spikes::before {
    content: "\\e568";
  }
  .fa-robot::before {
    content: "\\f544";
  }
  .fa-rocket::before {
    content: "\\f135";
  }
  .fa-rotate::before {
    content: "\\f2f1";
  }
  .fa-sync-alt::before {
    content: "\\f2f1";
  }
  .fa-rotate-left::before {
    content: "\\f2ea";
  }
  .fa-rotate-back::before {
    content: "\\f2ea";
  }
  .fa-rotate-backward::before {
    content: "\\f2ea";
  }
  .fa-undo-alt::before {
    content: "\\f2ea";
  }
  .fa-rotate-right::before {
    content: "\\f2f9";
  }
  .fa-redo-alt::before {
    content: "\\f2f9";
  }
  .fa-rotate-forward::before {
    content: "\\f2f9";
  }
  .fa-route::before {
    content: "\\f4d7";
  }
  .fa-rss::before {
    content: "\\f09e";
  }
  .fa-feed::before {
    content: "\\f09e";
  }
  .fa-ruble-sign::before {
    content: "\\f158";
  }
  .fa-rouble::before {
    content: "\\f158";
  }
  .fa-rub::before {
    content: "\\f158";
  }
  .fa-ruble::before {
    content: "\\f158";
  }
  .fa-rug::before {
    content: "\\e569";
  }
  .fa-ruler::before {
    content: "\\f545";
  }
  .fa-ruler-combined::before {
    content: "\\f546";
  }
  .fa-ruler-horizontal::before {
    content: "\\f547";
  }
  .fa-ruler-vertical::before {
    content: "\\f548";
  }
  .fa-rupee-sign::before {
    content: "\\f156";
  }
  .fa-rupee::before {
    content: "\\f156";
  }
  .fa-rupiah-sign::before {
    content: "\\e23d";
  }
  .fa-s::before {
    content: "S";
  }
  .fa-sack-dollar::before {
    content: "\\f81d";
  }
  .fa-sack-xmark::before {
    content: "\\e56a";
  }
  .fa-sailboat::before {
    content: "\\e445";
  }
  .fa-satellite::before {
    content: "\\f7bf";
  }
  .fa-satellite-dish::before {
    content: "\\f7c0";
  }
  .fa-scale-balanced::before {
    content: "\\f24e";
  }
  .fa-balance-scale::before {
    content: "\\f24e";
  }
  .fa-scale-unbalanced::before {
    content: "\\f515";
  }
  .fa-balance-scale-left::before {
    content: "\\f515";
  }
  .fa-scale-unbalanced-flip::before {
    content: "\\f516";
  }
  .fa-balance-scale-right::before {
    content: "\\f516";
  }
  .fa-school::before {
    content: "\\f549";
  }
  .fa-school-circle-check::before {
    content: "\\e56b";
  }
  .fa-school-circle-exclamation::before {
    content: "\\e56c";
  }
  .fa-school-circle-xmark::before {
    content: "\\e56d";
  }
  .fa-school-flag::before {
    content: "\\e56e";
  }
  .fa-school-lock::before {
    content: "\\e56f";
  }
  .fa-scissors::before {
    content: "\\f0c4";
  }
  .fa-cut::before {
    content: "\\f0c4";
  }
  .fa-screwdriver::before {
    content: "\\f54a";
  }
  .fa-screwdriver-wrench::before {
    content: "\\f7d9";
  }
  .fa-tools::before {
    content: "\\f7d9";
  }
  .fa-scroll::before {
    content: "\\f70e";
  }
  .fa-scroll-torah::before {
    content: "\\f6a0";
  }
  .fa-torah::before {
    content: "\\f6a0";
  }
  .fa-sd-card::before {
    content: "\\f7c2";
  }
  .fa-section::before {
    content: "\\e447";
  }
  .fa-seedling::before {
    content: "\\f4d8";
  }
  .fa-sprout::before {
    content: "\\f4d8";
  }
  .fa-server::before {
    content: "\\f233";
  }
  .fa-shapes::before {
    content: "\\f61f";
  }
  .fa-triangle-circle-square::before {
    content: "\\f61f";
  }
  .fa-share::before {
    content: "\\f064";
  }
  .fa-arrow-turn-right::before {
    content: "\\f064";
  }
  .fa-mail-forward::before {
    content: "\\f064";
  }
  .fa-share-from-square::before {
    content: "\\f14d";
  }
  .fa-share-square::before {
    content: "\\f14d";
  }
  .fa-share-nodes::before {
    content: "\\f1e0";
  }
  .fa-share-alt::before {
    content: "\\f1e0";
  }
  .fa-sheet-plastic::before {
    content: "\\e571";
  }
  .fa-shekel-sign::before {
    content: "\\f20b";
  }
  .fa-ils::before {
    content: "\\f20b";
  }
  .fa-shekel::before {
    content: "\\f20b";
  }
  .fa-sheqel::before {
    content: "\\f20b";
  }
  .fa-sheqel-sign::before {
    content: "\\f20b";
  }
  .fa-shield::before {
    content: "\\f132";
  }
  .fa-shield-blank::before {
    content: "\\f132";
  }
  .fa-shield-cat::before {
    content: "\\e572";
  }
  .fa-shield-dog::before {
    content: "\\e573";
  }
  .fa-shield-halved::before {
    content: "\\f3ed";
  }
  .fa-shield-alt::before {
    content: "\\f3ed";
  }
  .fa-shield-heart::before {
    content: "\\e574";
  }
  .fa-shield-virus::before {
    content: "\\e06c";
  }
  .fa-ship::before {
    content: "\\f21a";
  }
  .fa-shirt::before {
    content: "\\f553";
  }
  .fa-t-shirt::before {
    content: "\\f553";
  }
  .fa-tshirt::before {
    content: "\\f553";
  }
  .fa-shoe-prints::before {
    content: "\\f54b";
  }
  .fa-shop::before {
    content: "\\f54f";
  }
  .fa-store-alt::before {
    content: "\\f54f";
  }
  .fa-shop-lock::before {
    content: "\\e4a5";
  }
  .fa-shop-slash::before {
    content: "\\e070";
  }
  .fa-store-alt-slash::before {
    content: "\\e070";
  }
  .fa-shower::before {
    content: "\\f2cc";
  }
  .fa-shrimp::before {
    content: "\\e448";
  }
  .fa-shuffle::before {
    content: "\\f074";
  }
  .fa-random::before {
    content: "\\f074";
  }
  .fa-shuttle-space::before {
    content: "\\f197";
  }
  .fa-space-shuttle::before {
    content: "\\f197";
  }
  .fa-sign-hanging::before {
    content: "\\f4d9";
  }
  .fa-sign::before {
    content: "\\f4d9";
  }
  .fa-signal::before {
    content: "\\f012";
  }
  .fa-signal-5::before {
    content: "\\f012";
  }
  .fa-signal-perfect::before {
    content: "\\f012";
  }
  .fa-signature::before {
    content: "\\f5b7";
  }
  .fa-signs-post::before {
    content: "\\f277";
  }
  .fa-map-signs::before {
    content: "\\f277";
  }
  .fa-sim-card::before {
    content: "\\f7c4";
  }
  .fa-sink::before {
    content: "\\e06d";
  }
  .fa-sitemap::before {
    content: "\\f0e8";
  }
  .fa-skull::before {
    content: "\\f54c";
  }
  .fa-skull-crossbones::before {
    content: "\\f714";
  }
  .fa-slash::before {
    content: "\\f715";
  }
  .fa-sleigh::before {
    content: "\\f7cc";
  }
  .fa-sliders::before {
    content: "\\f1de";
  }
  .fa-sliders-h::before {
    content: "\\f1de";
  }
  .fa-smog::before {
    content: "\\f75f";
  }
  .fa-smoking::before {
    content: "\\f48d";
  }
  .fa-snowflake::before {
    content: "\\f2dc";
  }
  .fa-snowman::before {
    content: "\\f7d0";
  }
  .fa-snowplow::before {
    content: "\\f7d2";
  }
  .fa-soap::before {
    content: "\\e06e";
  }
  .fa-socks::before {
    content: "\\f696";
  }
  .fa-solar-panel::before {
    content: "\\f5ba";
  }
  .fa-sort::before {
    content: "\\f0dc";
  }
  .fa-unsorted::before {
    content: "\\f0dc";
  }
  .fa-sort-down::before {
    content: "\\f0dd";
  }
  .fa-sort-desc::before {
    content: "\\f0dd";
  }
  .fa-sort-up::before {
    content: "\\f0de";
  }
  .fa-sort-asc::before {
    content: "\\f0de";
  }
  .fa-spa::before {
    content: "\\f5bb";
  }
  .fa-spaghetti-monster-flying::before {
    content: "\\f67b";
  }
  .fa-pastafarianism::before {
    content: "\\f67b";
  }
  .fa-spell-check::before {
    content: "\\f891";
  }
  .fa-spider::before {
    content: "\\f717";
  }
  .fa-spinner::before {
    content: "\\f110";
  }
  .fa-splotch::before {
    content: "\\f5bc";
  }
  .fa-spoon::before {
    content: "\\f2e5";
  }
  .fa-utensil-spoon::before {
    content: "\\f2e5";
  }
  .fa-spray-can::before {
    content: "\\f5bd";
  }
  .fa-spray-can-sparkles::before {
    content: "\\f5d0";
  }
  .fa-air-freshener::before {
    content: "\\f5d0";
  }
  .fa-square::before {
    content: "\\f0c8";
  }
  .fa-square-arrow-up-right::before {
    content: "\\f14c";
  }
  .fa-external-link-square::before {
    content: "\\f14c";
  }
  .fa-square-caret-down::before {
    content: "\\f150";
  }
  .fa-caret-square-down::before {
    content: "\\f150";
  }
  .fa-square-caret-left::before {
    content: "\\f191";
  }
  .fa-caret-square-left::before {
    content: "\\f191";
  }
  .fa-square-caret-right::before {
    content: "\\f152";
  }
  .fa-caret-square-right::before {
    content: "\\f152";
  }
  .fa-square-caret-up::before {
    content: "\\f151";
  }
  .fa-caret-square-up::before {
    content: "\\f151";
  }
  .fa-square-check::before {
    content: "\\f14a";
  }
  .fa-check-square::before {
    content: "\\f14a";
  }
  .fa-square-envelope::before {
    content: "\\f199";
  }
  .fa-envelope-square::before {
    content: "\\f199";
  }
  .fa-square-full::before {
    content: "\\f45c";
  }
  .fa-square-h::before {
    content: "\\f0fd";
  }
  .fa-h-square::before {
    content: "\\f0fd";
  }
  .fa-square-minus::before {
    content: "\\f146";
  }
  .fa-minus-square::before {
    content: "\\f146";
  }
  .fa-square-nfi::before {
    content: "\\e576";
  }
  .fa-square-parking::before {
    content: "\\f540";
  }
  .fa-parking::before {
    content: "\\f540";
  }
  .fa-square-pen::before {
    content: "\\f14b";
  }
  .fa-pen-square::before {
    content: "\\f14b";
  }
  .fa-pencil-square::before {
    content: "\\f14b";
  }
  .fa-square-person-confined::before {
    content: "\\e577";
  }
  .fa-square-phone::before {
    content: "\\f098";
  }
  .fa-phone-square::before {
    content: "\\f098";
  }
  .fa-square-phone-flip::before {
    content: "\\f87b";
  }
  .fa-phone-square-alt::before {
    content: "\\f87b";
  }
  .fa-square-plus::before {
    content: "\\f0fe";
  }
  .fa-plus-square::before {
    content: "\\f0fe";
  }
  .fa-square-poll-horizontal::before {
    content: "\\f682";
  }
  .fa-poll-h::before {
    content: "\\f682";
  }
  .fa-square-poll-vertical::before {
    content: "\\f681";
  }
  .fa-poll::before {
    content: "\\f681";
  }
  .fa-square-root-variable::before {
    content: "\\f698";
  }
  .fa-square-root-alt::before {
    content: "\\f698";
  }
  .fa-square-rss::before {
    content: "\\f143";
  }
  .fa-rss-square::before {
    content: "\\f143";
  }
  .fa-square-share-nodes::before {
    content: "\\f1e1";
  }
  .fa-share-alt-square::before {
    content: "\\f1e1";
  }
  .fa-square-up-right::before {
    content: "\\f360";
  }
  .fa-external-link-square-alt::before {
    content: "\\f360";
  }
  .fa-square-virus::before {
    content: "\\e578";
  }
  .fa-square-xmark::before {
    content: "\\f2d3";
  }
  .fa-times-square::before {
    content: "\\f2d3";
  }
  .fa-xmark-square::before {
    content: "\\f2d3";
  }
  .fa-staff-aesculapius::before {
    content: "\\e579";
  }
  .fa-rod-asclepius::before {
    content: "\\e579";
  }
  .fa-rod-snake::before {
    content: "\\e579";
  }
  .fa-staff-snake::before {
    content: "\\e579";
  }
  .fa-stairs::before {
    content: "\\e289";
  }
  .fa-stamp::before {
    content: "\\f5bf";
  }
  .fa-star::before {
    content: "\\f005";
  }
  .fa-star-and-crescent::before {
    content: "\\f699";
  }
  .fa-star-half::before {
    content: "\\f089";
  }
  .fa-star-half-stroke::before {
    content: "\\f5c0";
  }
  .fa-star-half-alt::before {
    content: "\\f5c0";
  }
  .fa-star-of-david::before {
    content: "\\f69a";
  }
  .fa-star-of-life::before {
    content: "\\f621";
  }
  .fa-sterling-sign::before {
    content: "\\f154";
  }
  .fa-gbp::before {
    content: "\\f154";
  }
  .fa-pound-sign::before {
    content: "\\f154";
  }
  .fa-stethoscope::before {
    content: "\\f0f1";
  }
  .fa-stop::before {
    content: "\\f04d";
  }
  .fa-stopwatch::before {
    content: "\\f2f2";
  }
  .fa-stopwatch-20::before {
    content: "\\e06f";
  }
  .fa-store::before {
    content: "\\f54e";
  }
  .fa-store-slash::before {
    content: "\\e071";
  }
  .fa-street-view::before {
    content: "\\f21d";
  }
  .fa-strikethrough::before {
    content: "\\f0cc";
  }
  .fa-stroopwafel::before {
    content: "\\f551";
  }
  .fa-subscript::before {
    content: "\\f12c";
  }
  .fa-suitcase::before {
    content: "\\f0f2";
  }
  .fa-suitcase-medical::before {
    content: "\\f0fa";
  }
  .fa-medkit::before {
    content: "\\f0fa";
  }
  .fa-suitcase-rolling::before {
    content: "\\f5c1";
  }
  .fa-sun::before {
    content: "\\f185";
  }
  .fa-sun-plant-wilt::before {
    content: "\\e57a";
  }
  .fa-superscript::before {
    content: "\\f12b";
  }
  .fa-swatchbook::before {
    content: "\\f5c3";
  }
  .fa-synagogue::before {
    content: "\\f69b";
  }
  .fa-syringe::before {
    content: "\\f48e";
  }
  .fa-t::before {
    content: "T";
  }
  .fa-table::before {
    content: "\\f0ce";
  }
  .fa-table-cells::before {
    content: "\\f00a";
  }
  .fa-th::before {
    content: "\\f00a";
  }
  .fa-table-cells-large::before {
    content: "\\f009";
  }
  .fa-th-large::before {
    content: "\\f009";
  }
  .fa-table-columns::before {
    content: "\\f0db";
  }
  .fa-columns::before {
    content: "\\f0db";
  }
  .fa-table-list::before {
    content: "\\f00b";
  }
  .fa-th-list::before {
    content: "\\f00b";
  }
  .fa-table-tennis-paddle-ball::before {
    content: "\\f45d";
  }
  .fa-ping-pong-paddle-ball::before {
    content: "\\f45d";
  }
  .fa-table-tennis::before {
    content: "\\f45d";
  }
  .fa-tablet::before {
    content: "\\f3fb";
  }
  .fa-tablet-android::before {
    content: "\\f3fb";
  }
  .fa-tablet-button::before {
    content: "\\f10a";
  }
  .fa-tablet-screen-button::before {
    content: "\\f3fa";
  }
  .fa-tablet-alt::before {
    content: "\\f3fa";
  }
  .fa-tablets::before {
    content: "\\f490";
  }
  .fa-tachograph-digital::before {
    content: "\\f566";
  }
  .fa-digital-tachograph::before {
    content: "\\f566";
  }
  .fa-tag::before {
    content: "\\f02b";
  }
  .fa-tags::before {
    content: "\\f02c";
  }
  .fa-tape::before {
    content: "\\f4db";
  }
  .fa-tarp::before {
    content: "\\e57b";
  }
  .fa-tarp-droplet::before {
    content: "\\e57c";
  }
  .fa-taxi::before {
    content: "\\f1ba";
  }
  .fa-cab::before {
    content: "\\f1ba";
  }
  .fa-teeth::before {
    content: "\\f62e";
  }
  .fa-teeth-open::before {
    content: "\\f62f";
  }
  .fa-temperature-arrow-down::before {
    content: "\\e03f";
  }
  .fa-temperature-down::before {
    content: "\\e03f";
  }
  .fa-temperature-arrow-up::before {
    content: "\\e040";
  }
  .fa-temperature-up::before {
    content: "\\e040";
  }
  .fa-temperature-empty::before {
    content: "\\f2cb";
  }
  .fa-temperature-0::before {
    content: "\\f2cb";
  }
  .fa-thermometer-0::before {
    content: "\\f2cb";
  }
  .fa-thermometer-empty::before {
    content: "\\f2cb";
  }
  .fa-temperature-full::before {
    content: "\\f2c7";
  }
  .fa-temperature-4::before {
    content: "\\f2c7";
  }
  .fa-thermometer-4::before {
    content: "\\f2c7";
  }
  .fa-thermometer-full::before {
    content: "\\f2c7";
  }
  .fa-temperature-half::before {
    content: "\\f2c9";
  }
  .fa-temperature-2::before {
    content: "\\f2c9";
  }
  .fa-thermometer-2::before {
    content: "\\f2c9";
  }
  .fa-thermometer-half::before {
    content: "\\f2c9";
  }
  .fa-temperature-high::before {
    content: "\\f769";
  }
  .fa-temperature-low::before {
    content: "\\f76b";
  }
  .fa-temperature-quarter::before {
    content: "\\f2ca";
  }
  .fa-temperature-1::before {
    content: "\\f2ca";
  }
  .fa-thermometer-1::before {
    content: "\\f2ca";
  }
  .fa-thermometer-quarter::before {
    content: "\\f2ca";
  }
  .fa-temperature-three-quarters::before {
    content: "\\f2c8";
  }
  .fa-temperature-3::before {
    content: "\\f2c8";
  }
  .fa-thermometer-3::before {
    content: "\\f2c8";
  }
  .fa-thermometer-three-quarters::before {
    content: "\\f2c8";
  }
  .fa-tenge-sign::before {
    content: "\\f7d7";
  }
  .fa-tenge::before {
    content: "\\f7d7";
  }
  .fa-tent::before {
    content: "\\e57d";
  }
  .fa-tent-arrow-down-to-line::before {
    content: "\\e57e";
  }
  .fa-tent-arrow-left-right::before {
    content: "\\e57f";
  }
  .fa-tent-arrow-turn-left::before {
    content: "\\e580";
  }
  .fa-tent-arrows-down::before {
    content: "\\e581";
  }
  .fa-tents::before {
    content: "\\e582";
  }
  .fa-terminal::before {
    content: "\\f120";
  }
  .fa-text-height::before {
    content: "\\f034";
  }
  .fa-text-slash::before {
    content: "\\f87d";
  }
  .fa-remove-format::before {
    content: "\\f87d";
  }
  .fa-text-width::before {
    content: "\\f035";
  }
  .fa-thermometer::before {
    content: "\\f491";
  }
  .fa-thumbs-down::before {
    content: "\\f165";
  }
  .fa-thumbs-up::before {
    content: "\\f164";
  }
  .fa-thumbtack::before {
    content: "\\f08d";
  }
  .fa-thumb-tack::before {
    content: "\\f08d";
  }
  .fa-ticket::before {
    content: "\\f145";
  }
  .fa-ticket-simple::before {
    content: "\\f3ff";
  }
  .fa-ticket-alt::before {
    content: "\\f3ff";
  }
  .fa-timeline::before {
    content: "\\e29c";
  }
  .fa-toggle-off::before {
    content: "\\f204";
  }
  .fa-toggle-on::before {
    content: "\\f205";
  }
  .fa-toilet::before {
    content: "\\f7d8";
  }
  .fa-toilet-paper::before {
    content: "\\f71e";
  }
  .fa-toilet-paper-slash::before {
    content: "\\e072";
  }
  .fa-toilet-portable::before {
    content: "\\e583";
  }
  .fa-toilets-portable::before {
    content: "\\e584";
  }
  .fa-toolbox::before {
    content: "\\f552";
  }
  .fa-tooth::before {
    content: "\\f5c9";
  }
  .fa-torii-gate::before {
    content: "\\f6a1";
  }
  .fa-tornado::before {
    content: "\\f76f";
  }
  .fa-tower-broadcast::before {
    content: "\\f519";
  }
  .fa-broadcast-tower::before {
    content: "\\f519";
  }
  .fa-tower-cell::before {
    content: "\\e585";
  }
  .fa-tower-observation::before {
    content: "\\e586";
  }
  .fa-tractor::before {
    content: "\\f722";
  }
  .fa-trademark::before {
    content: "\\f25c";
  }
  .fa-traffic-light::before {
    content: "\\f637";
  }
  .fa-trailer::before {
    content: "\\e041";
  }
  .fa-train::before {
    content: "\\f238";
  }
  .fa-train-subway::before {
    content: "\\f239";
  }
  .fa-subway::before {
    content: "\\f239";
  }
  .fa-train-tram::before {
    content: "\\f7da";
  }
  .fa-tram::before {
    content: "\\f7da";
  }
  .fa-transgender::before {
    content: "\\f225";
  }
  .fa-transgender-alt::before {
    content: "\\f225";
  }
  .fa-trash::before {
    content: "\\f1f8";
  }
  .fa-trash-arrow-up::before {
    content: "\\f829";
  }
  .fa-trash-restore::before {
    content: "\\f829";
  }
  .fa-trash-can::before {
    content: "\\f2ed";
  }
  .fa-trash-alt::before {
    content: "\\f2ed";
  }
  .fa-trash-can-arrow-up::before {
    content: "\\f82a";
  }
  .fa-trash-restore-alt::before {
    content: "\\f82a";
  }
  .fa-tree::before {
    content: "\\f1bb";
  }
  .fa-tree-city::before {
    content: "\\e587";
  }
  .fa-triangle-exclamation::before {
    content: "\\f071";
  }
  .fa-exclamation-triangle::before {
    content: "\\f071";
  }
  .fa-warning::before {
    content: "\\f071";
  }
  .fa-trophy::before {
    content: "\\f091";
  }
  .fa-trowel::before {
    content: "\\e589";
  }
  .fa-trowel-bricks::before {
    content: "\\e58a";
  }
  .fa-truck::before {
    content: "\\f0d1";
  }
  .fa-truck-arrow-right::before {
    content: "\\e58b";
  }
  .fa-truck-droplet::before {
    content: "\\e58c";
  }
  .fa-truck-fast::before {
    content: "\\f48b";
  }
  .fa-shipping-fast::before {
    content: "\\f48b";
  }
  .fa-truck-field::before {
    content: "\\e58d";
  }
  .fa-truck-field-un::before {
    content: "\\e58e";
  }
  .fa-truck-front::before {
    content: "\\e2b7";
  }
  .fa-truck-medical::before {
    content: "\\f0f9";
  }
  .fa-ambulance::before {
    content: "\\f0f9";
  }
  .fa-truck-monster::before {
    content: "\\f63b";
  }
  .fa-truck-moving::before {
    content: "\\f4df";
  }
  .fa-truck-pickup::before {
    content: "\\f63c";
  }
  .fa-truck-plane::before {
    content: "\\e58f";
  }
  .fa-truck-ramp-box::before {
    content: "\\f4de";
  }
  .fa-truck-loading::before {
    content: "\\f4de";
  }
  .fa-tty::before {
    content: "\\f1e4";
  }
  .fa-teletype::before {
    content: "\\f1e4";
  }
  .fa-turkish-lira-sign::before {
    content: "\\e2bb";
  }
  .fa-try::before {
    content: "\\e2bb";
  }
  .fa-turkish-lira::before {
    content: "\\e2bb";
  }
  .fa-turn-down::before {
    content: "\\f3be";
  }
  .fa-level-down-alt::before {
    content: "\\f3be";
  }
  .fa-turn-up::before {
    content: "\\f3bf";
  }
  .fa-level-up-alt::before {
    content: "\\f3bf";
  }
  .fa-tv::before {
    content: "\\f26c";
  }
  .fa-television::before {
    content: "\\f26c";
  }
  .fa-tv-alt::before {
    content: "\\f26c";
  }
  .fa-u::before {
    content: "U";
  }
  .fa-umbrella::before {
    content: "\\f0e9";
  }
  .fa-umbrella-beach::before {
    content: "\\f5ca";
  }
  .fa-underline::before {
    content: "\\f0cd";
  }
  .fa-universal-access::before {
    content: "\\f29a";
  }
  .fa-unlock::before {
    content: "\\f09c";
  }
  .fa-unlock-keyhole::before {
    content: "\\f13e";
  }
  .fa-unlock-alt::before {
    content: "\\f13e";
  }
  .fa-up-down::before {
    content: "\\f338";
  }
  .fa-arrows-alt-v::before {
    content: "\\f338";
  }
  .fa-up-down-left-right::before {
    content: "\\f0b2";
  }
  .fa-arrows-alt::before {
    content: "\\f0b2";
  }
  .fa-up-long::before {
    content: "\\f30c";
  }
  .fa-long-arrow-alt-up::before {
    content: "\\f30c";
  }
  .fa-up-right-and-down-left-from-center::before {
    content: "\\f424";
  }
  .fa-expand-alt::before {
    content: "\\f424";
  }
  .fa-up-right-from-square::before {
    content: "\\f35d";
  }
  .fa-external-link-alt::before {
    content: "\\f35d";
  }
  .fa-upload::before {
    content: "\\f093";
  }
  .fa-user::before {
    content: "\\f007";
  }
  .fa-user-astronaut::before {
    content: "\\f4fb";
  }
  .fa-user-check::before {
    content: "\\f4fc";
  }
  .fa-user-clock::before {
    content: "\\f4fd";
  }
  .fa-user-doctor::before {
    content: "\\f0f0";
  }
  .fa-user-md::before {
    content: "\\f0f0";
  }
  .fa-user-gear::before {
    content: "\\f4fe";
  }
  .fa-user-cog::before {
    content: "\\f4fe";
  }
  .fa-user-graduate::before {
    content: "\\f501";
  }
  .fa-user-group::before {
    content: "\\f500";
  }
  .fa-user-friends::before {
    content: "\\f500";
  }
  .fa-user-injured::before {
    content: "\\f728";
  }
  .fa-user-large::before {
    content: "\\f406";
  }
  .fa-user-alt::before {
    content: "\\f406";
  }
  .fa-user-large-slash::before {
    content: "\\f4fa";
  }
  .fa-user-alt-slash::before {
    content: "\\f4fa";
  }
  .fa-user-lock::before {
    content: "\\f502";
  }
  .fa-user-minus::before {
    content: "\\f503";
  }
  .fa-user-ninja::before {
    content: "\\f504";
  }
  .fa-user-nurse::before {
    content: "\\f82f";
  }
  .fa-user-pen::before {
    content: "\\f4ff";
  }
  .fa-user-edit::before {
    content: "\\f4ff";
  }
  .fa-user-plus::before {
    content: "\\f234";
  }
  .fa-user-secret::before {
    content: "\\f21b";
  }
  .fa-user-shield::before {
    content: "\\f505";
  }
  .fa-user-slash::before {
    content: "\\f506";
  }
  .fa-user-tag::before {
    content: "\\f507";
  }
  .fa-user-tie::before {
    content: "\\f508";
  }
  .fa-user-xmark::before {
    content: "\\f235";
  }
  .fa-user-times::before {
    content: "\\f235";
  }
  .fa-users::before {
    content: "\\f0c0";
  }
  .fa-users-between-lines::before {
    content: "\\e591";
  }
  .fa-users-gear::before {
    content: "\\f509";
  }
  .fa-users-cog::before {
    content: "\\f509";
  }
  .fa-users-line::before {
    content: "\\e592";
  }
  .fa-users-rays::before {
    content: "\\e593";
  }
  .fa-users-rectangle::before {
    content: "\\e594";
  }
  .fa-users-slash::before {
    content: "\\e073";
  }
  .fa-users-viewfinder::before {
    content: "\\e595";
  }
  .fa-utensils::before {
    content: "\\f2e7";
  }
  .fa-cutlery::before {
    content: "\\f2e7";
  }
  .fa-v::before {
    content: "V";
  }
  .fa-van-shuttle::before {
    content: "\\f5b6";
  }
  .fa-shuttle-van::before {
    content: "\\f5b6";
  }
  .fa-vault::before {
    content: "\\e2c5";
  }
  .fa-vector-square::before {
    content: "\\f5cb";
  }
  .fa-venus::before {
    content: "\\f221";
  }
  .fa-venus-double::before {
    content: "\\f226";
  }
  .fa-venus-mars::before {
    content: "\\f228";
  }
  .fa-vest::before {
    content: "\\e085";
  }
  .fa-vest-patches::before {
    content: "\\e086";
  }
  .fa-vial::before {
    content: "\\f492";
  }
  .fa-vial-circle-check::before {
    content: "\\e596";
  }
  .fa-vial-virus::before {
    content: "\\e597";
  }
  .fa-vials::before {
    content: "\\f493";
  }
  .fa-video::before {
    content: "\\f03d";
  }
  .fa-video-camera::before {
    content: "\\f03d";
  }
  .fa-video-slash::before {
    content: "\\f4e2";
  }
  .fa-vihara::before {
    content: "\\f6a7";
  }
  .fa-virus::before {
    content: "\\e074";
  }
  .fa-virus-covid::before {
    content: "\\e4a8";
  }
  .fa-virus-covid-slash::before {
    content: "\\e4a9";
  }
  .fa-virus-slash::before {
    content: "\\e075";
  }
  .fa-viruses::before {
    content: "\\e076";
  }
  .fa-voicemail::before {
    content: "\\f897";
  }
  .fa-volcano::before {
    content: "\\f770";
  }
  .fa-volleyball::before {
    content: "\\f45f";
  }
  .fa-volleyball-ball::before {
    content: "\\f45f";
  }
  .fa-volume-high::before {
    content: "\\f028";
  }
  .fa-volume-up::before {
    content: "\\f028";
  }
  .fa-volume-low::before {
    content: "\\f027";
  }
  .fa-volume-down::before {
    content: "\\f027";
  }
  .fa-volume-off::before {
    content: "\\f026";
  }
  .fa-volume-xmark::before {
    content: "\\f6a9";
  }
  .fa-volume-mute::before {
    content: "\\f6a9";
  }
  .fa-volume-times::before {
    content: "\\f6a9";
  }
  .fa-vr-cardboard::before {
    content: "\\f729";
  }
  .fa-w::before {
    content: "W";
  }
  .fa-walkie-talkie::before {
    content: "\\f8ef";
  }
  .fa-wallet::before {
    content: "\\f555";
  }
  .fa-wand-magic::before {
    content: "\\f0d0";
  }
  .fa-magic::before {
    content: "\\f0d0";
  }
  .fa-wand-magic-sparkles::before {
    content: "\\e2ca";
  }
  .fa-magic-wand-sparkles::before {
    content: "\\e2ca";
  }
  .fa-wand-sparkles::before {
    content: "\\f72b";
  }
  .fa-warehouse::before {
    content: "\\f494";
  }
  .fa-water::before {
    content: "\\f773";
  }
  .fa-water-ladder::before {
    content: "\\f5c5";
  }
  .fa-ladder-water::before {
    content: "\\f5c5";
  }
  .fa-swimming-pool::before {
    content: "\\f5c5";
  }
  .fa-wave-square::before {
    content: "\\f83e";
  }
  .fa-weight-hanging::before {
    content: "\\f5cd";
  }
  .fa-weight-scale::before {
    content: "\\f496";
  }
  .fa-weight::before {
    content: "\\f496";
  }
  .fa-wheat-awn::before {
    content: "\\e2cd";
  }
  .fa-wheat-alt::before {
    content: "\\e2cd";
  }
  .fa-wheat-awn-circle-exclamation::before {
    content: "\\e598";
  }
  .fa-wheelchair::before {
    content: "\\f193";
  }
  .fa-wheelchair-move::before {
    content: "\\e2ce";
  }
  .fa-wheelchair-alt::before {
    content: "\\e2ce";
  }
  .fa-whiskey-glass::before {
    content: "\\f7a0";
  }
  .fa-glass-whiskey::before {
    content: "\\f7a0";
  }
  .fa-wifi::before {
    content: "\\f1eb";
  }
  .fa-wifi-3::before {
    content: "\\f1eb";
  }
  .fa-wifi-strong::before {
    content: "\\f1eb";
  }
  .fa-wind::before {
    content: "\\f72e";
  }
  .fa-window-maximize::before {
    content: "\\f2d0";
  }
  .fa-window-minimize::before {
    content: "\\f2d1";
  }
  .fa-window-restore::before {
    content: "\\f2d2";
  }
  .fa-wine-bottle::before {
    content: "\\f72f";
  }
  .fa-wine-glass::before {
    content: "\\f4e3";
  }
  .fa-wine-glass-empty::before {
    content: "\\f5ce";
  }
  .fa-wine-glass-alt::before {
    content: "\\f5ce";
  }
  .fa-won-sign::before {
    content: "\\f159";
  }
  .fa-krw::before {
    content: "\\f159";
  }
  .fa-won::before {
    content: "\\f159";
  }
  .fa-worm::before {
    content: "\\e599";
  }
  .fa-wrench::before {
    content: "\\f0ad";
  }
  .fa-x::before {
    content: "X";
  }
  .fa-x-ray::before {
    content: "\\f497";
  }
  .fa-xmark::before {
    content: "\\f00d";
  }
  .fa-close::before {
    content: "\\f00d";
  }
  .fa-multiply::before {
    content: "\\f00d";
  }
  .fa-remove::before {
    content: "\\f00d";
  }
  .fa-times::before {
    content: "\\f00d";
  }
  .fa-xmarks-lines::before {
    content: "\\e59a";
  }
  .fa-y::before {
    content: "Y";
  }
  .fa-yen-sign::before {
    content: "\\f157";
  }
  .fa-cny::before {
    content: "\\f157";
  }
  .fa-jpy::before {
    content: "\\f157";
  }
  .fa-rmb::before {
    content: "\\f157";
  }
  .fa-yen::before {
    content: "\\f157";
  }
  .fa-yin-yang::before {
    content: "\\f6ad";
  }
  .fa-z::before {
    content: "Z";
  }
  .sr-only,
  .fa-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border-width: 0;
    overflow: hidden;
    white-space: nowrap;
  }
  .sr-only-focusable:not(:focus),
  .fa-sr-only-focusable:not(:focus) {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border-width: 0;
    overflow: hidden;
    white-space: nowrap;
  }
  :root,
  :host {
    --fa-font-brands: normal 400 1em/1 'Font Awesome 6 Brands';
  }
  .fab,
  .fa-brands {
    font-family: "Font Awesome 6 Brands";
    font-weight: 400;
  }
  .fa-42-group:before {
    content: "\\e080";
  }
  .fa-innosoft:before {
    content: "\\e080";
  }
  .fa-500px:before {
    content: "\\f26e";
  }
  .fa-accessible-icon:before {
    content: "\\f368";
  }
  .fa-accusoft:before {
    content: "\\f369";
  }
  .fa-adn:before {
    content: "\\f170";
  }
  .fa-adversal:before {
    content: "\\f36a";
  }
  .fa-affiliatetheme:before {
    content: "\\f36b";
  }
  .fa-airbnb:before {
    content: "\\f834";
  }
  .fa-algolia:before {
    content: "\\f36c";
  }
  .fa-alipay:before {
    content: "\\f642";
  }
  .fa-amazon:before {
    content: "\\f270";
  }
  .fa-amazon-pay:before {
    content: "\\f42c";
  }
  .fa-amilia:before {
    content: "\\f36d";
  }
  .fa-android:before {
    content: "\\f17b";
  }
  .fa-angellist:before {
    content: "\\f209";
  }
  .fa-angrycreative:before {
    content: "\\f36e";
  }
  .fa-angular:before {
    content: "\\f420";
  }
  .fa-app-store:before {
    content: "\\f36f";
  }
  .fa-app-store-ios:before {
    content: "\\f370";
  }
  .fa-apper:before {
    content: "\\f371";
  }
  .fa-apple:before {
    content: "\\f179";
  }
  .fa-apple-pay:before {
    content: "\\f415";
  }
  .fa-artstation:before {
    content: "\\f77a";
  }
  .fa-asymmetrik:before {
    content: "\\f372";
  }
  .fa-atlassian:before {
    content: "\\f77b";
  }
  .fa-audible:before {
    content: "\\f373";
  }
  .fa-autoprefixer:before {
    content: "\\f41c";
  }
  .fa-avianex:before {
    content: "\\f374";
  }
  .fa-aviato:before {
    content: "\\f421";
  }
  .fa-aws:before {
    content: "\\f375";
  }
  .fa-bandcamp:before {
    content: "\\f2d5";
  }
  .fa-battle-net:before {
    content: "\\f835";
  }
  .fa-behance:before {
    content: "\\f1b4";
  }
  .fa-behance-square:before {
    content: "\\f1b5";
  }
  .fa-bilibili:before {
    content: "\\e3d9";
  }
  .fa-bimobject:before {
    content: "\\f378";
  }
  .fa-bitbucket:before {
    content: "\\f171";
  }
  .fa-bitcoin:before {
    content: "\\f379";
  }
  .fa-bity:before {
    content: "\\f37a";
  }
  .fa-black-tie:before {
    content: "\\f27e";
  }
  .fa-blackberry:before {
    content: "\\f37b";
  }
  .fa-blogger:before {
    content: "\\f37c";
  }
  .fa-blogger-b:before {
    content: "\\f37d";
  }
  .fa-bluetooth:before {
    content: "\\f293";
  }
  .fa-bluetooth-b:before {
    content: "\\f294";
  }
  .fa-bootstrap:before {
    content: "\\f836";
  }
  .fa-bots:before {
    content: "\\e340";
  }
  .fa-btc:before {
    content: "\\f15a";
  }
  .fa-buffer:before {
    content: "\\f837";
  }
  .fa-buromobelexperte:before {
    content: "\\f37f";
  }
  .fa-buy-n-large:before {
    content: "\\f8a6";
  }
  .fa-buysellads:before {
    content: "\\f20d";
  }
  .fa-canadian-maple-leaf:before {
    content: "\\f785";
  }
  .fa-cc-amazon-pay:before {
    content: "\\f42d";
  }
  .fa-cc-amex:before {
    content: "\\f1f3";
  }
  .fa-cc-apple-pay:before {
    content: "\\f416";
  }
  .fa-cc-diners-club:before {
    content: "\\f24c";
  }
  .fa-cc-discover:before {
    content: "\\f1f2";
  }
  .fa-cc-jcb:before {
    content: "\\f24b";
  }
  .fa-cc-mastercard:before {
    content: "\\f1f1";
  }
  .fa-cc-paypal:before {
    content: "\\f1f4";
  }
  .fa-cc-stripe:before {
    content: "\\f1f5";
  }
  .fa-cc-visa:before {
    content: "\\f1f0";
  }
  .fa-centercode:before {
    content: "\\f380";
  }
  .fa-centos:before {
    content: "\\f789";
  }
  .fa-chrome:before {
    content: "\\f268";
  }
  .fa-chromecast:before {
    content: "\\f838";
  }
  .fa-cloudflare:before {
    content: "\\e07d";
  }
  .fa-cloudscale:before {
    content: "\\f383";
  }
  .fa-cloudsmith:before {
    content: "\\f384";
  }
  .fa-cloudversify:before {
    content: "\\f385";
  }
  .fa-cmplid:before {
    content: "\\e360";
  }
  .fa-codepen:before {
    content: "\\f1cb";
  }
  .fa-codiepie:before {
    content: "\\f284";
  }
  .fa-confluence:before {
    content: "\\f78d";
  }
  .fa-connectdevelop:before {
    content: "\\f20e";
  }
  .fa-contao:before {
    content: "\\f26d";
  }
  .fa-cotton-bureau:before {
    content: "\\f89e";
  }
  .fa-cpanel:before {
    content: "\\f388";
  }
  .fa-creative-commons:before {
    content: "\\f25e";
  }
  .fa-creative-commons-by:before {
    content: "\\f4e7";
  }
  .fa-creative-commons-nc:before {
    content: "\\f4e8";
  }
  .fa-creative-commons-nc-eu:before {
    content: "\\f4e9";
  }
  .fa-creative-commons-nc-jp:before {
    content: "\\f4ea";
  }
  .fa-creative-commons-nd:before {
    content: "\\f4eb";
  }
  .fa-creative-commons-pd:before {
    content: "\\f4ec";
  }
  .fa-creative-commons-pd-alt:before {
    content: "\\f4ed";
  }
  .fa-creative-commons-remix:before {
    content: "\\f4ee";
  }
  .fa-creative-commons-sa:before {
    content: "\\f4ef";
  }
  .fa-creative-commons-sampling:before {
    content: "\\f4f0";
  }
  .fa-creative-commons-sampling-plus:before {
    content: "\\f4f1";
  }
  .fa-creative-commons-share:before {
    content: "\\f4f2";
  }
  .fa-creative-commons-zero:before {
    content: "\\f4f3";
  }
  .fa-critical-role:before {
    content: "\\f6c9";
  }
  .fa-css3:before {
    content: "\\f13c";
  }
  .fa-css3-alt:before {
    content: "\\f38b";
  }
  .fa-cuttlefish:before {
    content: "\\f38c";
  }
  .fa-d-and-d:before {
    content: "\\f38d";
  }
  .fa-d-and-d-beyond:before {
    content: "\\f6ca";
  }
  .fa-dailymotion:before {
    content: "\\e052";
  }
  .fa-dashcube:before {
    content: "\\f210";
  }
  .fa-deezer:before {
    content: "\\e077";
  }
  .fa-delicious:before {
    content: "\\f1a5";
  }
  .fa-deploydog:before {
    content: "\\f38e";
  }
  .fa-deskpro:before {
    content: "\\f38f";
  }
  .fa-dev:before {
    content: "\\f6cc";
  }
  .fa-deviantart:before {
    content: "\\f1bd";
  }
  .fa-dhl:before {
    content: "\\f790";
  }
  .fa-diaspora:before {
    content: "\\f791";
  }
  .fa-digg:before {
    content: "\\f1a6";
  }
  .fa-digital-ocean:before {
    content: "\\f391";
  }
  .fa-discord:before {
    content: "\\f392";
  }
  .fa-discourse:before {
    content: "\\f393";
  }
  .fa-dochub:before {
    content: "\\f394";
  }
  .fa-docker:before {
    content: "\\f395";
  }
  .fa-draft2digital:before {
    content: "\\f396";
  }
  .fa-dribbble:before {
    content: "\\f17d";
  }
  .fa-dribbble-square:before {
    content: "\\f397";
  }
  .fa-dropbox:before {
    content: "\\f16b";
  }
  .fa-drupal:before {
    content: "\\f1a9";
  }
  .fa-dyalog:before {
    content: "\\f399";
  }
  .fa-earlybirds:before {
    content: "\\f39a";
  }
  .fa-ebay:before {
    content: "\\f4f4";
  }
  .fa-edge:before {
    content: "\\f282";
  }
  .fa-edge-legacy:before {
    content: "\\e078";
  }
  .fa-elementor:before {
    content: "\\f430";
  }
  .fa-ello:before {
    content: "\\f5f1";
  }
  .fa-ember:before {
    content: "\\f423";
  }
  .fa-empire:before {
    content: "\\f1d1";
  }
  .fa-envira:before {
    content: "\\f299";
  }
  .fa-erlang:before {
    content: "\\f39d";
  }
  .fa-ethereum:before {
    content: "\\f42e";
  }
  .fa-etsy:before {
    content: "\\f2d7";
  }
  .fa-evernote:before {
    content: "\\f839";
  }
  .fa-expeditedssl:before {
    content: "\\f23e";
  }
  .fa-facebook:before {
    content: "\\f09a";
  }
  .fa-facebook-f:before {
    content: "\\f39e";
  }
  .fa-facebook-messenger:before {
    content: "\\f39f";
  }
  .fa-facebook-square:before {
    content: "\\f082";
  }
  .fa-fantasy-flight-games:before {
    content: "\\f6dc";
  }
  .fa-fedex:before {
    content: "\\f797";
  }
  .fa-fedora:before {
    content: "\\f798";
  }
  .fa-figma:before {
    content: "\\f799";
  }
  .fa-firefox:before {
    content: "\\f269";
  }
  .fa-firefox-browser:before {
    content: "\\e007";
  }
  .fa-first-order:before {
    content: "\\f2b0";
  }
  .fa-first-order-alt:before {
    content: "\\f50a";
  }
  .fa-firstdraft:before {
    content: "\\f3a1";
  }
  .fa-flickr:before {
    content: "\\f16e";
  }
  .fa-flipboard:before {
    content: "\\f44d";
  }
  .fa-fly:before {
    content: "\\f417";
  }
  .fa-font-awesome:before {
    content: "\\f2b4";
  }
  .fa-font-awesome-flag:before {
    content: "\\f2b4";
  }
  .fa-font-awesome-logo-full:before {
    content: "\\f2b4";
  }
  .fa-fonticons:before {
    content: "\\f280";
  }
  .fa-fonticons-fi:before {
    content: "\\f3a2";
  }
  .fa-fort-awesome:before {
    content: "\\f286";
  }
  .fa-fort-awesome-alt:before {
    content: "\\f3a3";
  }
  .fa-forumbee:before {
    content: "\\f211";
  }
  .fa-foursquare:before {
    content: "\\f180";
  }
  .fa-free-code-camp:before {
    content: "\\f2c5";
  }
  .fa-freebsd:before {
    content: "\\f3a4";
  }
  .fa-fulcrum:before {
    content: "\\f50b";
  }
  .fa-galactic-republic:before {
    content: "\\f50c";
  }
  .fa-galactic-senate:before {
    content: "\\f50d";
  }
  .fa-get-pocket:before {
    content: "\\f265";
  }
  .fa-gg:before {
    content: "\\f260";
  }
  .fa-gg-circle:before {
    content: "\\f261";
  }
  .fa-git:before {
    content: "\\f1d3";
  }
  .fa-git-alt:before {
    content: "\\f841";
  }
  .fa-git-square:before {
    content: "\\f1d2";
  }
  .fa-github:before {
    content: "\\f09b";
  }
  .fa-github-alt:before {
    content: "\\f113";
  }
  .fa-github-square:before {
    content: "\\f092";
  }
  .fa-gitkraken:before {
    content: "\\f3a6";
  }
  .fa-gitlab:before {
    content: "\\f296";
  }
  .fa-gitter:before {
    content: "\\f426";
  }
  .fa-glide:before {
    content: "\\f2a5";
  }
  .fa-glide-g:before {
    content: "\\f2a6";
  }
  .fa-gofore:before {
    content: "\\f3a7";
  }
  .fa-golang:before {
    content: "\\e40f";
  }
  .fa-goodreads:before {
    content: "\\f3a8";
  }
  .fa-goodreads-g:before {
    content: "\\f3a9";
  }
  .fa-google:before {
    content: "\\f1a0";
  }
  .fa-google-drive:before {
    content: "\\f3aa";
  }
  .fa-google-pay:before {
    content: "\\e079";
  }
  .fa-google-play:before {
    content: "\\f3ab";
  }
  .fa-google-plus:before {
    content: "\\f2b3";
  }
  .fa-google-plus-g:before {
    content: "\\f0d5";
  }
  .fa-google-plus-square:before {
    content: "\\f0d4";
  }
  .fa-google-wallet:before {
    content: "\\f1ee";
  }
  .fa-gratipay:before {
    content: "\\f184";
  }
  .fa-grav:before {
    content: "\\f2d6";
  }
  .fa-gripfire:before {
    content: "\\f3ac";
  }
  .fa-grunt:before {
    content: "\\f3ad";
  }
  .fa-guilded:before {
    content: "\\e07e";
  }
  .fa-gulp:before {
    content: "\\f3ae";
  }
  .fa-hacker-news:before {
    content: "\\f1d4";
  }
  .fa-hacker-news-square:before {
    content: "\\f3af";
  }
  .fa-hackerrank:before {
    content: "\\f5f7";
  }
  .fa-hashnode:before {
    content: "\\e499";
  }
  .fa-hips:before {
    content: "\\f452";
  }
  .fa-hire-a-helper:before {
    content: "\\f3b0";
  }
  .fa-hive:before {
    content: "\\e07f";
  }
  .fa-hooli:before {
    content: "\\f427";
  }
  .fa-hornbill:before {
    content: "\\f592";
  }
  .fa-hotjar:before {
    content: "\\f3b1";
  }
  .fa-houzz:before {
    content: "\\f27c";
  }
  .fa-html5:before {
    content: "\\f13b";
  }
  .fa-hubspot:before {
    content: "\\f3b2";
  }
  .fa-ideal:before {
    content: "\\e013";
  }
  .fa-imdb:before {
    content: "\\f2d8";
  }
  .fa-instagram:before {
    content: "\\f16d";
  }
  .fa-instagram-square:before {
    content: "\\e055";
  }
  .fa-instalod:before {
    content: "\\e081";
  }
  .fa-intercom:before {
    content: "\\f7af";
  }
  .fa-internet-explorer:before {
    content: "\\f26b";
  }
  .fa-invision:before {
    content: "\\f7b0";
  }
  .fa-ioxhost:before {
    content: "\\f208";
  }
  .fa-itch-io:before {
    content: "\\f83a";
  }
  .fa-itunes:before {
    content: "\\f3b4";
  }
  .fa-itunes-note:before {
    content: "\\f3b5";
  }
  .fa-java:before {
    content: "\\f4e4";
  }
  .fa-jedi-order:before {
    content: "\\f50e";
  }
  .fa-jenkins:before {
    content: "\\f3b6";
  }
  .fa-jira:before {
    content: "\\f7b1";
  }
  .fa-joget:before {
    content: "\\f3b7";
  }
  .fa-joomla:before {
    content: "\\f1aa";
  }
  .fa-js:before {
    content: "\\f3b8";
  }
  .fa-js-square:before {
    content: "\\f3b9";
  }
  .fa-jsfiddle:before {
    content: "\\f1cc";
  }
  .fa-kaggle:before {
    content: "\\f5fa";
  }
  .fa-keybase:before {
    content: "\\f4f5";
  }
  .fa-keycdn:before {
    content: "\\f3ba";
  }
  .fa-kickstarter:before {
    content: "\\f3bb";
  }
  .fa-kickstarter-k:before {
    content: "\\f3bc";
  }
  .fa-korvue:before {
    content: "\\f42f";
  }
  .fa-laravel:before {
    content: "\\f3bd";
  }
  .fa-lastfm:before {
    content: "\\f202";
  }
  .fa-lastfm-square:before {
    content: "\\f203";
  }
  .fa-leanpub:before {
    content: "\\f212";
  }
  .fa-less:before {
    content: "\\f41d";
  }
  .fa-line:before {
    content: "\\f3c0";
  }
  .fa-linkedin:before {
    content: "\\f08c";
  }
  .fa-linkedin-in:before {
    content: "\\f0e1";
  }
  .fa-linode:before {
    content: "\\f2b8";
  }
  .fa-linux:before {
    content: "\\f17c";
  }
  .fa-lyft:before {
    content: "\\f3c3";
  }
  .fa-magento:before {
    content: "\\f3c4";
  }
  .fa-mailchimp:before {
    content: "\\f59e";
  }
  .fa-mandalorian:before {
    content: "\\f50f";
  }
  .fa-markdown:before {
    content: "\\f60f";
  }
  .fa-mastodon:before {
    content: "\\f4f6";
  }
  .fa-maxcdn:before {
    content: "\\f136";
  }
  .fa-mdb:before {
    content: "\\f8ca";
  }
  .fa-medapps:before {
    content: "\\f3c6";
  }
  .fa-medium:before {
    content: "\\f23a";
  }
  .fa-medium-m:before {
    content: "\\f23a";
  }
  .fa-medrt:before {
    content: "\\f3c8";
  }
  .fa-meetup:before {
    content: "\\f2e0";
  }
  .fa-megaport:before {
    content: "\\f5a3";
  }
  .fa-mendeley:before {
    content: "\\f7b3";
  }
  .fa-microblog:before {
    content: "\\e01a";
  }
  .fa-microsoft:before {
    content: "\\f3ca";
  }
  .fa-mix:before {
    content: "\\f3cb";
  }
  .fa-mixcloud:before {
    content: "\\f289";
  }
  .fa-mixer:before {
    content: "\\e056";
  }
  .fa-mizuni:before {
    content: "\\f3cc";
  }
  .fa-modx:before {
    content: "\\f285";
  }
  .fa-monero:before {
    content: "\\f3d0";
  }
  .fa-napster:before {
    content: "\\f3d2";
  }
  .fa-neos:before {
    content: "\\f612";
  }
  .fa-nfc-directional:before {
    content: "\\e530";
  }
  .fa-nfc-symbol:before {
    content: "\\e531";
  }
  .fa-nimblr:before {
    content: "\\f5a8";
  }
  .fa-node:before {
    content: "\\f419";
  }
  .fa-node-js:before {
    content: "\\f3d3";
  }
  .fa-npm:before {
    content: "\\f3d4";
  }
  .fa-ns8:before {
    content: "\\f3d5";
  }
  .fa-nutritionix:before {
    content: "\\f3d6";
  }
  .fa-octopus-deploy:before {
    content: "\\e082";
  }
  .fa-odnoklassniki:before {
    content: "\\f263";
  }
  .fa-odnoklassniki-square:before {
    content: "\\f264";
  }
  .fa-old-republic:before {
    content: "\\f510";
  }
  .fa-opencart:before {
    content: "\\f23d";
  }
  .fa-openid:before {
    content: "\\f19b";
  }
  .fa-opera:before {
    content: "\\f26a";
  }
  .fa-optin-monster:before {
    content: "\\f23c";
  }
  .fa-orcid:before {
    content: "\\f8d2";
  }
  .fa-osi:before {
    content: "\\f41a";
  }
  .fa-padlet:before {
    content: "\\e4a0";
  }
  .fa-page4:before {
    content: "\\f3d7";
  }
  .fa-pagelines:before {
    content: "\\f18c";
  }
  .fa-palfed:before {
    content: "\\f3d8";
  }
  .fa-patreon:before {
    content: "\\f3d9";
  }
  .fa-paypal:before {
    content: "\\f1ed";
  }
  .fa-perbyte:before {
    content: "\\e083";
  }
  .fa-periscope:before {
    content: "\\f3da";
  }
  .fa-phabricator:before {
    content: "\\f3db";
  }
  .fa-phoenix-framework:before {
    content: "\\f3dc";
  }
  .fa-phoenix-squadron:before {
    content: "\\f511";
  }
  .fa-php:before {
    content: "\\f457";
  }
  .fa-pied-piper:before {
    content: "\\f2ae";
  }
  .fa-pied-piper-alt:before {
    content: "\\f1a8";
  }
  .fa-pied-piper-hat:before {
    content: "\\f4e5";
  }
  .fa-pied-piper-pp:before {
    content: "\\f1a7";
  }
  .fa-pied-piper-square:before {
    content: "\\e01e";
  }
  .fa-pinterest:before {
    content: "\\f0d2";
  }
  .fa-pinterest-p:before {
    content: "\\f231";
  }
  .fa-pinterest-square:before {
    content: "\\f0d3";
  }
  .fa-pix:before {
    content: "\\e43a";
  }
  .fa-playstation:before {
    content: "\\f3df";
  }
  .fa-product-hunt:before {
    content: "\\f288";
  }
  .fa-pushed:before {
    content: "\\f3e1";
  }
  .fa-python:before {
    content: "\\f3e2";
  }
  .fa-qq:before {
    content: "\\f1d6";
  }
  .fa-quinscape:before {
    content: "\\f459";
  }
  .fa-quora:before {
    content: "\\f2c4";
  }
  .fa-r-project:before {
    content: "\\f4f7";
  }
  .fa-raspberry-pi:before {
    content: "\\f7bb";
  }
  .fa-ravelry:before {
    content: "\\f2d9";
  }
  .fa-react:before {
    content: "\\f41b";
  }
  .fa-reacteurope:before {
    content: "\\f75d";
  }
  .fa-readme:before {
    content: "\\f4d5";
  }
  .fa-rebel:before {
    content: "\\f1d0";
  }
  .fa-red-river:before {
    content: "\\f3e3";
  }
  .fa-reddit:before {
    content: "\\f1a1";
  }
  .fa-reddit-alien:before {
    content: "\\f281";
  }
  .fa-reddit-square:before {
    content: "\\f1a2";
  }
  .fa-redhat:before {
    content: "\\f7bc";
  }
  .fa-renren:before {
    content: "\\f18b";
  }
  .fa-replyd:before {
    content: "\\f3e6";
  }
  .fa-researchgate:before {
    content: "\\f4f8";
  }
  .fa-resolving:before {
    content: "\\f3e7";
  }
  .fa-rev:before {
    content: "\\f5b2";
  }
  .fa-rocketchat:before {
    content: "\\f3e8";
  }
  .fa-rockrms:before {
    content: "\\f3e9";
  }
  .fa-rust:before {
    content: "\\e07a";
  }
  .fa-safari:before {
    content: "\\f267";
  }
  .fa-salesforce:before {
    content: "\\f83b";
  }
  .fa-sass:before {
    content: "\\f41e";
  }
  .fa-schlix:before {
    content: "\\f3ea";
  }
  .fa-screenpal:before {
    content: "\\e570";
  }
  .fa-scribd:before {
    content: "\\f28a";
  }
  .fa-searchengin:before {
    content: "\\f3eb";
  }
  .fa-sellcast:before {
    content: "\\f2da";
  }
  .fa-sellsy:before {
    content: "\\f213";
  }
  .fa-servicestack:before {
    content: "\\f3ec";
  }
  .fa-shirtsinbulk:before {
    content: "\\f214";
  }
  .fa-shopify:before {
    content: "\\e057";
  }
  .fa-shopware:before {
    content: "\\f5b5";
  }
  .fa-simplybuilt:before {
    content: "\\f215";
  }
  .fa-sistrix:before {
    content: "\\f3ee";
  }
  .fa-sith:before {
    content: "\\f512";
  }
  .fa-sitrox:before {
    content: "\\e44a";
  }
  .fa-sketch:before {
    content: "\\f7c6";
  }
  .fa-skyatlas:before {
    content: "\\f216";
  }
  .fa-skype:before {
    content: "\\f17e";
  }
  .fa-slack:before {
    content: "\\f198";
  }
  .fa-slack-hash:before {
    content: "\\f198";
  }
  .fa-slideshare:before {
    content: "\\f1e7";
  }
  .fa-snapchat:before {
    content: "\\f2ab";
  }
  .fa-snapchat-ghost:before {
    content: "\\f2ab";
  }
  .fa-snapchat-square:before {
    content: "\\f2ad";
  }
  .fa-soundcloud:before {
    content: "\\f1be";
  }
  .fa-sourcetree:before {
    content: "\\f7d3";
  }
  .fa-speakap:before {
    content: "\\f3f3";
  }
  .fa-speaker-deck:before {
    content: "\\f83c";
  }
  .fa-spotify:before {
    content: "\\f1bc";
  }
  .fa-square-font-awesome:before {
    content: "\\f425";
  }
  .fa-square-font-awesome-stroke:before {
    content: "\\f35c";
  }
  .fa-font-awesome-alt:before {
    content: "\\f35c";
  }
  .fa-squarespace:before {
    content: "\\f5be";
  }
  .fa-stack-exchange:before {
    content: "\\f18d";
  }
  .fa-stack-overflow:before {
    content: "\\f16c";
  }
  .fa-stackpath:before {
    content: "\\f842";
  }
  .fa-staylinked:before {
    content: "\\f3f5";
  }
  .fa-steam:before {
    content: "\\f1b6";
  }
  .fa-steam-square:before {
    content: "\\f1b7";
  }
  .fa-steam-symbol:before {
    content: "\\f3f6";
  }
  .fa-sticker-mule:before {
    content: "\\f3f7";
  }
  .fa-strava:before {
    content: "\\f428";
  }
  .fa-stripe:before {
    content: "\\f429";
  }
  .fa-stripe-s:before {
    content: "\\f42a";
  }
  .fa-studiovinari:before {
    content: "\\f3f8";
  }
  .fa-stumbleupon:before {
    content: "\\f1a4";
  }
  .fa-stumbleupon-circle:before {
    content: "\\f1a3";
  }
  .fa-superpowers:before {
    content: "\\f2dd";
  }
  .fa-supple:before {
    content: "\\f3f9";
  }
  .fa-suse:before {
    content: "\\f7d6";
  }
  .fa-swift:before {
    content: "\\f8e1";
  }
  .fa-symfony:before {
    content: "\\f83d";
  }
  .fa-teamspeak:before {
    content: "\\f4f9";
  }
  .fa-telegram:before {
    content: "\\f2c6";
  }
  .fa-telegram-plane:before {
    content: "\\f2c6";
  }
  .fa-tencent-weibo:before {
    content: "\\f1d5";
  }
  .fa-the-red-yeti:before {
    content: "\\f69d";
  }
  .fa-themeco:before {
    content: "\\f5c6";
  }
  .fa-themeisle:before {
    content: "\\f2b2";
  }
  .fa-think-peaks:before {
    content: "\\f731";
  }
  .fa-tiktok:before {
    content: "\\e07b";
  }
  .fa-trade-federation:before {
    content: "\\f513";
  }
  .fa-trello:before {
    content: "\\f181";
  }
  .fa-tumblr:before {
    content: "\\f173";
  }
  .fa-tumblr-square:before {
    content: "\\f174";
  }
  .fa-twitch:before {
    content: "\\f1e8";
  }
  .fa-twitter:before {
    content: "\\f099";
  }
  .fa-twitter-square:before {
    content: "\\f081";
  }
  .fa-typo3:before {
    content: "\\f42b";
  }
  .fa-uber:before {
    content: "\\f402";
  }
  .fa-ubuntu:before {
    content: "\\f7df";
  }
  .fa-uikit:before {
    content: "\\f403";
  }
  .fa-umbraco:before {
    content: "\\f8e8";
  }
  .fa-uncharted:before {
    content: "\\e084";
  }
  .fa-uniregistry:before {
    content: "\\f404";
  }
  .fa-unity:before {
    content: "\\e049";
  }
  .fa-unsplash:before {
    content: "\\e07c";
  }
  .fa-untappd:before {
    content: "\\f405";
  }
  .fa-ups:before {
    content: "\\f7e0";
  }
  .fa-usb:before {
    content: "\\f287";
  }
  .fa-usps:before {
    content: "\\f7e1";
  }
  .fa-ussunnah:before {
    content: "\\f407";
  }
  .fa-vaadin:before {
    content: "\\f408";
  }
  .fa-viacoin:before {
    content: "\\f237";
  }
  .fa-viadeo:before {
    content: "\\f2a9";
  }
  .fa-viadeo-square:before {
    content: "\\f2aa";
  }
  .fa-viber:before {
    content: "\\f409";
  }
  .fa-vimeo:before {
    content: "\\f40a";
  }
  .fa-vimeo-square:before {
    content: "\\f194";
  }
  .fa-vimeo-v:before {
    content: "\\f27d";
  }
  .fa-vine:before {
    content: "\\f1ca";
  }
  .fa-vk:before {
    content: "\\f189";
  }
  .fa-vnv:before {
    content: "\\f40b";
  }
  .fa-vuejs:before {
    content: "\\f41f";
  }
  .fa-watchman-monitoring:before {
    content: "\\e087";
  }
  .fa-waze:before {
    content: "\\f83f";
  }
  .fa-weebly:before {
    content: "\\f5cc";
  }
  .fa-weibo:before {
    content: "\\f18a";
  }
  .fa-weixin:before {
    content: "\\f1d7";
  }
  .fa-whatsapp:before {
    content: "\\f232";
  }
  .fa-whatsapp-square:before {
    content: "\\f40c";
  }
  .fa-whmcs:before {
    content: "\\f40d";
  }
  .fa-wikipedia-w:before {
    content: "\\f266";
  }
  .fa-windows:before {
    content: "\\f17a";
  }
  .fa-wirsindhandwerk:before {
    content: "\\e2d0";
  }
  .fa-wsh:before {
    content: "\\e2d0";
  }
  .fa-wix:before {
    content: "\\f5cf";
  }
  .fa-wizards-of-the-coast:before {
    content: "\\f730";
  }
  .fa-wodu:before {
    content: "\\e088";
  }
  .fa-wolf-pack-battalion:before {
    content: "\\f514";
  }
  .fa-wordpress:before {
    content: "\\f19a";
  }
  .fa-wordpress-simple:before {
    content: "\\f411";
  }
  .fa-wpbeginner:before {
    content: "\\f297";
  }
  .fa-wpexplorer:before {
    content: "\\f2de";
  }
  .fa-wpforms:before {
    content: "\\f298";
  }
  .fa-wpressr:before {
    content: "\\f3e4";
  }
  .fa-xbox:before {
    content: "\\f412";
  }
  .fa-xing:before {
    content: "\\f168";
  }
  .fa-xing-square:before {
    content: "\\f169";
  }
  .fa-y-combinator:before {
    content: "\\f23b";
  }
  .fa-yahoo:before {
    content: "\\f19e";
  }
  .fa-yammer:before {
    content: "\\f840";
  }
  .fa-yandex:before {
    content: "\\f413";
  }
  .fa-yandex-international:before {
    content: "\\f414";
  }
  .fa-yarn:before {
    content: "\\f7e3";
  }
  .fa-yelp:before {
    content: "\\f1e9";
  }
  .fa-yoast:before {
    content: "\\f2b1";
  }
  .fa-youtube:before {
    content: "\\f167";
  }
  .fa-youtube-square:before {
    content: "\\f431";
  }
  .fa-zhihu:before {
    content: "\\f63f";
  }
  :root,
  :host {
    --fa-font-regular: normal 400 1em/1 'Font Awesome 6 Free';
  }
  .far,
  .fa-regular {
    font-family: "Font Awesome 6 Free";
    font-weight: 400;
  }
  :root,
  :host {
    --fa-font-solid: normal 900 1em/1 'Font Awesome 6 Free';
  }
  .fas,
  .fa-solid {
    font-family: "Font Awesome 6 Free";
    font-weight: 900;
  }
  /*---------------------------------------------------------------------------------------------
  *  Copyright (c) Microsoft Corporation. All rights reserved.
  *  Licensed under the MIT License. See License.txt in the project root for license information.
  *--------------------------------------------------------------------------------------------*/
  .codicon[class*=codicon-] {
    display: inline-block;
    font: normal normal normal 16px/1 codicon;
    text-decoration: none;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    text-rendering: auto;
    -webkit-user-select: none;
    -moz-user-select: none;
         user-select: none;
  }
  /*---------------------
  *  Modifiers
  *-------------------*/
  @keyframes codicon-spin {
    100% {
      transform: rotate(360deg);
    }
  }
  .codicon-sync.codicon-modifier-spin,
  .codicon-loading.codicon-modifier-spin,
  .codicon-gear.codicon-modifier-spin {
    /* Use steps to throttle FPS to reduce CPU usage */
    animation: codicon-spin 1.5s steps(30) infinite;
  }
  .codicon-modifier-disabled {
    opacity: 0.5;
  }
  .codicon-modifier-hidden {
    opacity: 0;
  }
  /* custom speed & easing for loading icon */
  .codicon-loading {
    animation-duration: 1s !important;
    animation-timing-function: cubic-bezier(0.53, 0.21, 0.29, 0.67) !important;
  }
  /*---------------------
  *  Icons
  *-------------------*/
  .codicon-add:before {
    content: "\\ea60";
  }
  .codicon-plus:before {
    content: "\\ea60";
  }
  .codicon-gist-new:before {
    content: "\\ea60";
  }
  .codicon-repo-create:before {
    content: "\\ea60";
  }
  .codicon-lightbulb:before {
    content: "\\ea61";
  }
  .codicon-light-bulb:before {
    content: "\\ea61";
  }
  .codicon-repo:before {
    content: "\\ea62";
  }
  .codicon-repo-delete:before {
    content: "\\ea62";
  }
  .codicon-gist-fork:before {
    content: "\\ea63";
  }
  .codicon-repo-forked:before {
    content: "\\ea63";
  }
  .codicon-git-pull-request:before {
    content: "\\ea64";
  }
  .codicon-git-pull-request-abandoned:before {
    content: "\\ea64";
  }
  .codicon-record-keys:before {
    content: "\\ea65";
  }
  .codicon-keyboard:before {
    content: "\\ea65";
  }
  .codicon-tag:before {
    content: "\\ea66";
  }
  .codicon-git-pull-request-label:before {
    content: "\\ea66";
  }
  .codicon-tag-add:before {
    content: "\\ea66";
  }
  .codicon-tag-remove:before {
    content: "\\ea66";
  }
  .codicon-person:before {
    content: "\\ea67";
  }
  .codicon-person-follow:before {
    content: "\\ea67";
  }
  .codicon-person-outline:before {
    content: "\\ea67";
  }
  .codicon-person-filled:before {
    content: "\\ea67";
  }
  .codicon-git-branch:before {
    content: "\\ea68";
  }
  .codicon-git-branch-create:before {
    content: "\\ea68";
  }
  .codicon-git-branch-delete:before {
    content: "\\ea68";
  }
  .codicon-source-control:before {
    content: "\\ea68";
  }
  .codicon-mirror:before {
    content: "\\ea69";
  }
  .codicon-mirror-public:before {
    content: "\\ea69";
  }
  .codicon-star:before {
    content: "\\ea6a";
  }
  .codicon-star-add:before {
    content: "\\ea6a";
  }
  .codicon-star-delete:before {
    content: "\\ea6a";
  }
  .codicon-star-empty:before {
    content: "\\ea6a";
  }
  .codicon-comment:before {
    content: "\\ea6b";
  }
  .codicon-comment-add:before {
    content: "\\ea6b";
  }
  .codicon-alert:before {
    content: "\\ea6c";
  }
  .codicon-warning:before {
    content: "\\ea6c";
  }
  .codicon-search:before {
    content: "\\ea6d";
  }
  .codicon-search-save:before {
    content: "\\ea6d";
  }
  .codicon-log-out:before {
    content: "\\ea6e";
  }
  .codicon-sign-out:before {
    content: "\\ea6e";
  }
  .codicon-log-in:before {
    content: "\\ea6f";
  }
  .codicon-sign-in:before {
    content: "\\ea6f";
  }
  .codicon-eye:before {
    content: "\\ea70";
  }
  .codicon-eye-unwatch:before {
    content: "\\ea70";
  }
  .codicon-eye-watch:before {
    content: "\\ea70";
  }
  .codicon-circle-filled:before {
    content: "\\ea71";
  }
  .codicon-primitive-dot:before {
    content: "\\ea71";
  }
  .codicon-close-dirty:before {
    content: "\\ea71";
  }
  .codicon-debug-breakpoint:before {
    content: "\\ea71";
  }
  .codicon-debug-breakpoint-disabled:before {
    content: "\\ea71";
  }
  .codicon-debug-hint:before {
    content: "\\ea71";
  }
  .codicon-terminal-decoration-success:before {
    content: "\\ea71";
  }
  .codicon-primitive-square:before {
    content: "\\ea72";
  }
  .codicon-edit:before {
    content: "\\ea73";
  }
  .codicon-pencil:before {
    content: "\\ea73";
  }
  .codicon-info:before {
    content: "\\ea74";
  }
  .codicon-issue-opened:before {
    content: "\\ea74";
  }
  .codicon-gist-private:before {
    content: "\\ea75";
  }
  .codicon-git-fork-private:before {
    content: "\\ea75";
  }
  .codicon-lock:before {
    content: "\\ea75";
  }
  .codicon-mirror-private:before {
    content: "\\ea75";
  }
  .codicon-close:before {
    content: "\\ea76";
  }
  .codicon-remove-close:before {
    content: "\\ea76";
  }
  .codicon-x:before {
    content: "\\ea76";
  }
  .codicon-repo-sync:before {
    content: "\\ea77";
  }
  .codicon-sync:before {
    content: "\\ea77";
  }
  .codicon-clone:before {
    content: "\\ea78";
  }
  .codicon-desktop-download:before {
    content: "\\ea78";
  }
  .codicon-beaker:before {
    content: "\\ea79";
  }
  .codicon-microscope:before {
    content: "\\ea79";
  }
  .codicon-vm:before {
    content: "\\ea7a";
  }
  .codicon-device-desktop:before {
    content: "\\ea7a";
  }
  .codicon-file:before {
    content: "\\ea7b";
  }
  .codicon-file-text:before {
    content: "\\ea7b";
  }
  .codicon-more:before {
    content: "\\ea7c";
  }
  .codicon-ellipsis:before {
    content: "\\ea7c";
  }
  .codicon-kebab-horizontal:before {
    content: "\\ea7c";
  }
  .codicon-mail-reply:before {
    content: "\\ea7d";
  }
  .codicon-reply:before {
    content: "\\ea7d";
  }
  .codicon-organization:before {
    content: "\\ea7e";
  }
  .codicon-organization-filled:before {
    content: "\\ea7e";
  }
  .codicon-organization-outline:before {
    content: "\\ea7e";
  }
  .codicon-new-file:before {
    content: "\\ea7f";
  }
  .codicon-file-add:before {
    content: "\\ea7f";
  }
  .codicon-new-folder:before {
    content: "\\ea80";
  }
  .codicon-file-directory-create:before {
    content: "\\ea80";
  }
  .codicon-trash:before {
    content: "\\ea81";
  }
  .codicon-trashcan:before {
    content: "\\ea81";
  }
  .codicon-history:before {
    content: "\\ea82";
  }
  .codicon-clock:before {
    content: "\\ea82";
  }
  .codicon-folder:before {
    content: "\\ea83";
  }
  .codicon-file-directory:before {
    content: "\\ea83";
  }
  .codicon-symbol-folder:before {
    content: "\\ea83";
  }
  .codicon-logo-github:before {
    content: "\\ea84";
  }
  .codicon-mark-github:before {
    content: "\\ea84";
  }
  .codicon-github:before {
    content: "\\ea84";
  }
  .codicon-terminal:before {
    content: "\\ea85";
  }
  .codicon-console:before {
    content: "\\ea85";
  }
  .codicon-repl:before {
    content: "\\ea85";
  }
  .codicon-zap:before {
    content: "\\ea86";
  }
  .codicon-symbol-event:before {
    content: "\\ea86";
  }
  .codicon-error:before {
    content: "\\ea87";
  }
  .codicon-stop:before {
    content: "\\ea87";
  }
  .codicon-variable:before {
    content: "\\ea88";
  }
  .codicon-symbol-variable:before {
    content: "\\ea88";
  }
  .codicon-array:before {
    content: "\\ea8a";
  }
  .codicon-symbol-array:before {
    content: "\\ea8a";
  }
  .codicon-symbol-module:before {
    content: "\\ea8b";
  }
  .codicon-symbol-package:before {
    content: "\\ea8b";
  }
  .codicon-symbol-namespace:before {
    content: "\\ea8b";
  }
  .codicon-symbol-object:before {
    content: "\\ea8b";
  }
  .codicon-symbol-method:before {
    content: "\\ea8c";
  }
  .codicon-symbol-function:before {
    content: "\\ea8c";
  }
  .codicon-symbol-constructor:before {
    content: "\\ea8c";
  }
  .codicon-symbol-boolean:before {
    content: "\\ea8f";
  }
  .codicon-symbol-null:before {
    content: "\\ea8f";
  }
  .codicon-symbol-numeric:before {
    content: "\\ea90";
  }
  .codicon-symbol-number:before {
    content: "\\ea90";
  }
  .codicon-symbol-structure:before {
    content: "\\ea91";
  }
  .codicon-symbol-struct:before {
    content: "\\ea91";
  }
  .codicon-symbol-parameter:before {
    content: "\\ea92";
  }
  .codicon-symbol-type-parameter:before {
    content: "\\ea92";
  }
  .codicon-symbol-key:before {
    content: "\\ea93";
  }
  .codicon-symbol-text:before {
    content: "\\ea93";
  }
  .codicon-symbol-reference:before {
    content: "\\ea94";
  }
  .codicon-go-to-file:before {
    content: "\\ea94";
  }
  .codicon-symbol-enum:before {
    content: "\\ea95";
  }
  .codicon-symbol-value:before {
    content: "\\ea95";
  }
  .codicon-symbol-ruler:before {
    content: "\\ea96";
  }
  .codicon-symbol-unit:before {
    content: "\\ea96";
  }
  .codicon-activate-breakpoints:before {
    content: "\\ea97";
  }
  .codicon-archive:before {
    content: "\\ea98";
  }
  .codicon-arrow-both:before {
    content: "\\ea99";
  }
  .codicon-arrow-down:before {
    content: "\\ea9a";
  }
  .codicon-arrow-left:before {
    content: "\\ea9b";
  }
  .codicon-arrow-right:before {
    content: "\\ea9c";
  }
  .codicon-arrow-small-down:before {
    content: "\\ea9d";
  }
  .codicon-arrow-small-left:before {
    content: "\\ea9e";
  }
  .codicon-arrow-small-right:before {
    content: "\\ea9f";
  }
  .codicon-arrow-small-up:before {
    content: "\\eaa0";
  }
  .codicon-arrow-up:before {
    content: "\\eaa1";
  }
  .codicon-bell:before {
    content: "\\eaa2";
  }
  .codicon-bold:before {
    content: "\\eaa3";
  }
  .codicon-book:before {
    content: "\\eaa4";
  }
  .codicon-bookmark:before {
    content: "\\eaa5";
  }
  .codicon-debug-breakpoint-conditional-unverified:before {
    content: "\\eaa6";
  }
  .codicon-debug-breakpoint-conditional:before {
    content: "\\eaa7";
  }
  .codicon-debug-breakpoint-conditional-disabled:before {
    content: "\\eaa7";
  }
  .codicon-debug-breakpoint-data-unverified:before {
    content: "\\eaa8";
  }
  .codicon-debug-breakpoint-data:before {
    content: "\\eaa9";
  }
  .codicon-debug-breakpoint-data-disabled:before {
    content: "\\eaa9";
  }
  .codicon-debug-breakpoint-log-unverified:before {
    content: "\\eaaa";
  }
  .codicon-debug-breakpoint-log:before {
    content: "\\eaab";
  }
  .codicon-debug-breakpoint-log-disabled:before {
    content: "\\eaab";
  }
  .codicon-briefcase:before {
    content: "\\eaac";
  }
  .codicon-broadcast:before {
    content: "\\eaad";
  }
  .codicon-browser:before {
    content: "\\eaae";
  }
  .codicon-bug:before {
    content: "\\eaaf";
  }
  .codicon-calendar:before {
    content: "\\eab0";
  }
  .codicon-case-sensitive:before {
    content: "\\eab1";
  }
  .codicon-check:before {
    content: "\\eab2";
  }
  .codicon-checklist:before {
    content: "\\eab3";
  }
  .codicon-chevron-down:before {
    content: "\\eab4";
  }
  .codicon-chevron-left:before {
    content: "\\eab5";
  }
  .codicon-chevron-right:before {
    content: "\\eab6";
  }
  .codicon-chevron-up:before {
    content: "\\eab7";
  }
  .codicon-chrome-close:before {
    content: "\\eab8";
  }
  .codicon-chrome-maximize:before {
    content: "\\eab9";
  }
  .codicon-chrome-minimize:before {
    content: "\\eaba";
  }
  .codicon-chrome-restore:before {
    content: "\\eabb";
  }
  .codicon-circle-outline:before {
    content: "\\eabc";
  }
  .codicon-circle:before {
    content: "\\eabc";
  }
  .codicon-debug-breakpoint-unverified:before {
    content: "\\eabc";
  }
  .codicon-terminal-decoration-incomplete:before {
    content: "\\eabc";
  }
  .codicon-circle-slash:before {
    content: "\\eabd";
  }
  .codicon-circuit-board:before {
    content: "\\eabe";
  }
  .codicon-clear-all:before {
    content: "\\eabf";
  }
  .codicon-clippy:before {
    content: "\\eac0";
  }
  .codicon-close-all:before {
    content: "\\eac1";
  }
  .codicon-cloud-download:before {
    content: "\\eac2";
  }
  .codicon-cloud-upload:before {
    content: "\\eac3";
  }
  .codicon-code:before {
    content: "\\eac4";
  }
  .codicon-collapse-all:before {
    content: "\\eac5";
  }
  .codicon-color-mode:before {
    content: "\\eac6";
  }
  .codicon-comment-discussion:before {
    content: "\\eac7";
  }
  .codicon-credit-card:before {
    content: "\\eac9";
  }
  .codicon-dash:before {
    content: "\\eacc";
  }
  .codicon-dashboard:before {
    content: "\\eacd";
  }
  .codicon-database:before {
    content: "\\eace";
  }
  .codicon-debug-continue:before {
    content: "\\eacf";
  }
  .codicon-debug-disconnect:before {
    content: "\\ead0";
  }
  .codicon-debug-pause:before {
    content: "\\ead1";
  }
  .codicon-debug-restart:before {
    content: "\\ead2";
  }
  .codicon-debug-start:before {
    content: "\\ead3";
  }
  .codicon-debug-step-into:before {
    content: "\\ead4";
  }
  .codicon-debug-step-out:before {
    content: "\\ead5";
  }
  .codicon-debug-step-over:before {
    content: "\\ead6";
  }
  .codicon-debug-stop:before {
    content: "\\ead7";
  }
  .codicon-debug:before {
    content: "\\ead8";
  }
  .codicon-device-camera-video:before {
    content: "\\ead9";
  }
  .codicon-device-camera:before {
    content: "\\eada";
  }
  .codicon-device-mobile:before {
    content: "\\eadb";
  }
  .codicon-diff-added:before {
    content: "\\eadc";
  }
  .codicon-diff-ignored:before {
    content: "\\eadd";
  }
  .codicon-diff-modified:before {
    content: "\\eade";
  }
  .codicon-diff-removed:before {
    content: "\\eadf";
  }
  .codicon-diff-renamed:before {
    content: "\\eae0";
  }
  .codicon-diff:before {
    content: "\\eae1";
  }
  .codicon-diff-sidebyside:before {
    content: "\\eae1";
  }
  .codicon-discard:before {
    content: "\\eae2";
  }
  .codicon-editor-layout:before {
    content: "\\eae3";
  }
  .codicon-empty-window:before {
    content: "\\eae4";
  }
  .codicon-exclude:before {
    content: "\\eae5";
  }
  .codicon-extensions:before {
    content: "\\eae6";
  }
  .codicon-eye-closed:before {
    content: "\\eae7";
  }
  .codicon-file-binary:before {
    content: "\\eae8";
  }
  .codicon-file-code:before {
    content: "\\eae9";
  }
  .codicon-file-media:before {
    content: "\\eaea";
  }
  .codicon-file-pdf:before {
    content: "\\eaeb";
  }
  .codicon-file-submodule:before {
    content: "\\eaec";
  }
  .codicon-file-symlink-directory:before {
    content: "\\eaed";
  }
  .codicon-file-symlink-file:before {
    content: "\\eaee";
  }
  .codicon-file-zip:before {
    content: "\\eaef";
  }
  .codicon-files:before {
    content: "\\eaf0";
  }
  .codicon-filter:before {
    content: "\\eaf1";
  }
  .codicon-flame:before {
    content: "\\eaf2";
  }
  .codicon-fold-down:before {
    content: "\\eaf3";
  }
  .codicon-fold-up:before {
    content: "\\eaf4";
  }
  .codicon-fold:before {
    content: "\\eaf5";
  }
  .codicon-folder-active:before {
    content: "\\eaf6";
  }
  .codicon-folder-opened:before {
    content: "\\eaf7";
  }
  .codicon-gear:before {
    content: "\\eaf8";
  }
  .codicon-gift:before {
    content: "\\eaf9";
  }
  .codicon-gist-secret:before {
    content: "\\eafa";
  }
  .codicon-gist:before {
    content: "\\eafb";
  }
  .codicon-git-commit:before {
    content: "\\eafc";
  }
  .codicon-git-compare:before {
    content: "\\eafd";
  }
  .codicon-compare-changes:before {
    content: "\\eafd";
  }
  .codicon-git-merge:before {
    content: "\\eafe";
  }
  .codicon-github-action:before {
    content: "\\eaff";
  }
  .codicon-github-alt:before {
    content: "\\eb00";
  }
  .codicon-globe:before {
    content: "\\eb01";
  }
  .codicon-grabber:before {
    content: "\\eb02";
  }
  .codicon-graph:before {
    content: "\\eb03";
  }
  .codicon-gripper:before {
    content: "\\eb04";
  }
  .codicon-heart:before {
    content: "\\eb05";
  }
  .codicon-home:before {
    content: "\\eb06";
  }
  .codicon-horizontal-rule:before {
    content: "\\eb07";
  }
  .codicon-hubot:before {
    content: "\\eb08";
  }
  .codicon-inbox:before {
    content: "\\eb09";
  }
  .codicon-issue-reopened:before {
    content: "\\eb0b";
  }
  .codicon-issues:before {
    content: "\\eb0c";
  }
  .codicon-italic:before {
    content: "\\eb0d";
  }
  .codicon-jersey:before {
    content: "\\eb0e";
  }
  .codicon-json:before {
    content: "\\eb0f";
  }
  .codicon-kebab-vertical:before {
    content: "\\eb10";
  }
  .codicon-key:before {
    content: "\\eb11";
  }
  .codicon-law:before {
    content: "\\eb12";
  }
  .codicon-lightbulb-autofix:before {
    content: "\\eb13";
  }
  .codicon-link-external:before {
    content: "\\eb14";
  }
  .codicon-link:before {
    content: "\\eb15";
  }
  .codicon-list-ordered:before {
    content: "\\eb16";
  }
  .codicon-list-unordered:before {
    content: "\\eb17";
  }
  .codicon-live-share:before {
    content: "\\eb18";
  }
  .codicon-loading:before {
    content: "\\eb19";
  }
  .codicon-location:before {
    content: "\\eb1a";
  }
  .codicon-mail-read:before {
    content: "\\eb1b";
  }
  .codicon-mail:before {
    content: "\\eb1c";
  }
  .codicon-markdown:before {
    content: "\\eb1d";
  }
  .codicon-megaphone:before {
    content: "\\eb1e";
  }
  .codicon-mention:before {
    content: "\\eb1f";
  }
  .codicon-milestone:before {
    content: "\\eb20";
  }
  .codicon-git-pull-request-milestone:before {
    content: "\\eb20";
  }
  .codicon-mortar-board:before {
    content: "\\eb21";
  }
  .codicon-move:before {
    content: "\\eb22";
  }
  .codicon-multiple-windows:before {
    content: "\\eb23";
  }
  .codicon-mute:before {
    content: "\\eb24";
  }
  .codicon-no-newline:before {
    content: "\\eb25";
  }
  .codicon-note:before {
    content: "\\eb26";
  }
  .codicon-octoface:before {
    content: "\\eb27";
  }
  .codicon-open-preview:before {
    content: "\\eb28";
  }
  .codicon-package:before {
    content: "\\eb29";
  }
  .codicon-paintcan:before {
    content: "\\eb2a";
  }
  .codicon-pin:before {
    content: "\\eb2b";
  }
  .codicon-play:before {
    content: "\\eb2c";
  }
  .codicon-run:before {
    content: "\\eb2c";
  }
  .codicon-plug:before {
    content: "\\eb2d";
  }
  .codicon-preserve-case:before {
    content: "\\eb2e";
  }
  .codicon-preview:before {
    content: "\\eb2f";
  }
  .codicon-project:before {
    content: "\\eb30";
  }
  .codicon-pulse:before {
    content: "\\eb31";
  }
  .codicon-question:before {
    content: "\\eb32";
  }
  .codicon-quote:before {
    content: "\\eb33";
  }
  .codicon-radio-tower:before {
    content: "\\eb34";
  }
  .codicon-reactions:before {
    content: "\\eb35";
  }
  .codicon-references:before {
    content: "\\eb36";
  }
  .codicon-refresh:before {
    content: "\\eb37";
  }
  .codicon-regex:before {
    content: "\\eb38";
  }
  .codicon-remote-explorer:before {
    content: "\\eb39";
  }
  .codicon-remote:before {
    content: "\\eb3a";
  }
  .codicon-remove:before {
    content: "\\eb3b";
  }
  .codicon-replace-all:before {
    content: "\\eb3c";
  }
  .codicon-replace:before {
    content: "\\eb3d";
  }
  .codicon-repo-clone:before {
    content: "\\eb3e";
  }
  .codicon-repo-force-push:before {
    content: "\\eb3f";
  }
  .codicon-repo-pull:before {
    content: "\\eb40";
  }
  .codicon-repo-push:before {
    content: "\\eb41";
  }
  .codicon-report:before {
    content: "\\eb42";
  }
  .codicon-request-changes:before {
    content: "\\eb43";
  }
  .codicon-rocket:before {
    content: "\\eb44";
  }
  .codicon-root-folder-opened:before {
    content: "\\eb45";
  }
  .codicon-root-folder:before {
    content: "\\eb46";
  }
  .codicon-rss:before {
    content: "\\eb47";
  }
  .codicon-ruby:before {
    content: "\\eb48";
  }
  .codicon-save-all:before {
    content: "\\eb49";
  }
  .codicon-save-as:before {
    content: "\\eb4a";
  }
  .codicon-save:before {
    content: "\\eb4b";
  }
  .codicon-screen-full:before {
    content: "\\eb4c";
  }
  .codicon-screen-normal:before {
    content: "\\eb4d";
  }
  .codicon-search-stop:before {
    content: "\\eb4e";
  }
  .codicon-server:before {
    content: "\\eb50";
  }
  .codicon-settings-gear:before {
    content: "\\eb51";
  }
  .codicon-settings:before {
    content: "\\eb52";
  }
  .codicon-shield:before {
    content: "\\eb53";
  }
  .codicon-smiley:before {
    content: "\\eb54";
  }
  .codicon-sort-precedence:before {
    content: "\\eb55";
  }
  .codicon-split-horizontal:before {
    content: "\\eb56";
  }
  .codicon-split-vertical:before {
    content: "\\eb57";
  }
  .codicon-squirrel:before {
    content: "\\eb58";
  }
  .codicon-star-full:before {
    content: "\\eb59";
  }
  .codicon-star-half:before {
    content: "\\eb5a";
  }
  .codicon-symbol-class:before {
    content: "\\eb5b";
  }
  .codicon-symbol-color:before {
    content: "\\eb5c";
  }
  .codicon-symbol-constant:before {
    content: "\\eb5d";
  }
  .codicon-symbol-enum-member:before {
    content: "\\eb5e";
  }
  .codicon-symbol-field:before {
    content: "\\eb5f";
  }
  .codicon-symbol-file:before {
    content: "\\eb60";
  }
  .codicon-symbol-interface:before {
    content: "\\eb61";
  }
  .codicon-symbol-keyword:before {
    content: "\\eb62";
  }
  .codicon-symbol-misc:before {
    content: "\\eb63";
  }
  .codicon-symbol-operator:before {
    content: "\\eb64";
  }
  .codicon-symbol-property:before {
    content: "\\eb65";
  }
  .codicon-wrench:before {
    content: "\\eb65";
  }
  .codicon-wrench-subaction:before {
    content: "\\eb65";
  }
  .codicon-symbol-snippet:before {
    content: "\\eb66";
  }
  .codicon-tasklist:before {
    content: "\\eb67";
  }
  .codicon-telescope:before {
    content: "\\eb68";
  }
  .codicon-text-size:before {
    content: "\\eb69";
  }
  .codicon-three-bars:before {
    content: "\\eb6a";
  }
  .codicon-thumbsdown:before {
    content: "\\eb6b";
  }
  .codicon-thumbsup:before {
    content: "\\eb6c";
  }
  .codicon-tools:before {
    content: "\\eb6d";
  }
  .codicon-triangle-down:before {
    content: "\\eb6e";
  }
  .codicon-triangle-left:before {
    content: "\\eb6f";
  }
  .codicon-triangle-right:before {
    content: "\\eb70";
  }
  .codicon-triangle-up:before {
    content: "\\eb71";
  }
  .codicon-twitter:before {
    content: "\\eb72";
  }
  .codicon-unfold:before {
    content: "\\eb73";
  }
  .codicon-unlock:before {
    content: "\\eb74";
  }
  .codicon-unmute:before {
    content: "\\eb75";
  }
  .codicon-unverified:before {
    content: "\\eb76";
  }
  .codicon-verified:before {
    content: "\\eb77";
  }
  .codicon-versions:before {
    content: "\\eb78";
  }
  .codicon-vm-active:before {
    content: "\\eb79";
  }
  .codicon-vm-outline:before {
    content: "\\eb7a";
  }
  .codicon-vm-running:before {
    content: "\\eb7b";
  }
  .codicon-watch:before {
    content: "\\eb7c";
  }
  .codicon-whitespace:before {
    content: "\\eb7d";
  }
  .codicon-whole-word:before {
    content: "\\eb7e";
  }
  .codicon-window:before {
    content: "\\eb7f";
  }
  .codicon-word-wrap:before {
    content: "\\eb80";
  }
  .codicon-zoom-in:before {
    content: "\\eb81";
  }
  .codicon-zoom-out:before {
    content: "\\eb82";
  }
  .codicon-list-filter:before {
    content: "\\eb83";
  }
  .codicon-list-flat:before {
    content: "\\eb84";
  }
  .codicon-list-selection:before {
    content: "\\eb85";
  }
  .codicon-selection:before {
    content: "\\eb85";
  }
  .codicon-list-tree:before {
    content: "\\eb86";
  }
  .codicon-debug-breakpoint-function-unverified:before {
    content: "\\eb87";
  }
  .codicon-debug-breakpoint-function:before {
    content: "\\eb88";
  }
  .codicon-debug-breakpoint-function-disabled:before {
    content: "\\eb88";
  }
  .codicon-debug-stackframe-active:before {
    content: "\\eb89";
  }
  .codicon-circle-small-filled:before {
    content: "\\eb8a";
  }
  .codicon-debug-stackframe-dot:before {
    content: "\\eb8a";
  }
  .codicon-terminal-decoration-mark:before {
    content: "\\eb8a";
  }
  .codicon-debug-stackframe:before {
    content: "\\eb8b";
  }
  .codicon-debug-stackframe-focused:before {
    content: "\\eb8b";
  }
  .codicon-debug-breakpoint-unsupported:before {
    content: "\\eb8c";
  }
  .codicon-symbol-string:before {
    content: "\\eb8d";
  }
  .codicon-debug-reverse-continue:before {
    content: "\\eb8e";
  }
  .codicon-debug-step-back:before {
    content: "\\eb8f";
  }
  .codicon-debug-restart-frame:before {
    content: "\\eb90";
  }
  .codicon-debug-alt:before {
    content: "\\eb91";
  }
  .codicon-call-incoming:before {
    content: "\\eb92";
  }
  .codicon-call-outgoing:before {
    content: "\\eb93";
  }
  .codicon-menu:before {
    content: "\\eb94";
  }
  .codicon-expand-all:before {
    content: "\\eb95";
  }
  .codicon-feedback:before {
    content: "\\eb96";
  }
  .codicon-git-pull-request-reviewer:before {
    content: "\\eb96";
  }
  .codicon-group-by-ref-type:before {
    content: "\\eb97";
  }
  .codicon-ungroup-by-ref-type:before {
    content: "\\eb98";
  }
  .codicon-account:before {
    content: "\\eb99";
  }
  .codicon-git-pull-request-assignee:before {
    content: "\\eb99";
  }
  .codicon-bell-dot:before {
    content: "\\eb9a";
  }
  .codicon-debug-console:before {
    content: "\\eb9b";
  }
  .codicon-library:before {
    content: "\\eb9c";
  }
  .codicon-output:before {
    content: "\\eb9d";
  }
  .codicon-run-all:before {
    content: "\\eb9e";
  }
  .codicon-sync-ignored:before {
    content: "\\eb9f";
  }
  .codicon-pinned:before {
    content: "\\eba0";
  }
  .codicon-github-inverted:before {
    content: "\\eba1";
  }
  .codicon-server-process:before {
    content: "\\eba2";
  }
  .codicon-server-environment:before {
    content: "\\eba3";
  }
  .codicon-pass:before {
    content: "\\eba4";
  }
  .codicon-issue-closed:before {
    content: "\\eba4";
  }
  .codicon-stop-circle:before {
    content: "\\eba5";
  }
  .codicon-play-circle:before {
    content: "\\eba6";
  }
  .codicon-record:before {
    content: "\\eba7";
  }
  .codicon-debug-alt-small:before {
    content: "\\eba8";
  }
  .codicon-vm-connect:before {
    content: "\\eba9";
  }
  .codicon-cloud:before {
    content: "\\ebaa";
  }
  .codicon-merge:before {
    content: "\\ebab";
  }
  .codicon-export:before {
    content: "\\ebac";
  }
  .codicon-graph-left:before {
    content: "\\ebad";
  }
  .codicon-magnet:before {
    content: "\\ebae";
  }
  .codicon-notebook:before {
    content: "\\ebaf";
  }
  .codicon-redo:before {
    content: "\\ebb0";
  }
  .codicon-check-all:before {
    content: "\\ebb1";
  }
  .codicon-pinned-dirty:before {
    content: "\\ebb2";
  }
  .codicon-pass-filled:before {
    content: "\\ebb3";
  }
  .codicon-circle-large-filled:before {
    content: "\\ebb4";
  }
  .codicon-circle-large:before {
    content: "\\ebb5";
  }
  .codicon-circle-large-outline:before {
    content: "\\ebb5";
  }
  .codicon-combine:before {
    content: "\\ebb6";
  }
  .codicon-gather:before {
    content: "\\ebb6";
  }
  .codicon-table:before {
    content: "\\ebb7";
  }
  .codicon-variable-group:before {
    content: "\\ebb8";
  }
  .codicon-type-hierarchy:before {
    content: "\\ebb9";
  }
  .codicon-type-hierarchy-sub:before {
    content: "\\ebba";
  }
  .codicon-type-hierarchy-super:before {
    content: "\\ebbb";
  }
  .codicon-git-pull-request-create:before {
    content: "\\ebbc";
  }
  .codicon-run-above:before {
    content: "\\ebbd";
  }
  .codicon-run-below:before {
    content: "\\ebbe";
  }
  .codicon-notebook-template:before {
    content: "\\ebbf";
  }
  .codicon-debug-rerun:before {
    content: "\\ebc0";
  }
  .codicon-workspace-trusted:before {
    content: "\\ebc1";
  }
  .codicon-workspace-untrusted:before {
    content: "\\ebc2";
  }
  .codicon-workspace-unknown:before {
    content: "\\ebc3";
  }
  .codicon-terminal-cmd:before {
    content: "\\ebc4";
  }
  .codicon-terminal-debian:before {
    content: "\\ebc5";
  }
  .codicon-terminal-linux:before {
    content: "\\ebc6";
  }
  .codicon-terminal-powershell:before {
    content: "\\ebc7";
  }
  .codicon-terminal-tmux:before {
    content: "\\ebc8";
  }
  .codicon-terminal-ubuntu:before {
    content: "\\ebc9";
  }
  .codicon-terminal-bash:before {
    content: "\\ebca";
  }
  .codicon-arrow-swap:before {
    content: "\\ebcb";
  }
  .codicon-copy:before {
    content: "\\ebcc";
  }
  .codicon-person-add:before {
    content: "\\ebcd";
  }
  .codicon-filter-filled:before {
    content: "\\ebce";
  }
  .codicon-wand:before {
    content: "\\ebcf";
  }
  .codicon-debug-line-by-line:before {
    content: "\\ebd0";
  }
  .codicon-inspect:before {
    content: "\\ebd1";
  }
  .codicon-layers:before {
    content: "\\ebd2";
  }
  .codicon-layers-dot:before {
    content: "\\ebd3";
  }
  .codicon-layers-active:before {
    content: "\\ebd4";
  }
  .codicon-compass:before {
    content: "\\ebd5";
  }
  .codicon-compass-dot:before {
    content: "\\ebd6";
  }
  .codicon-compass-active:before {
    content: "\\ebd7";
  }
  .codicon-azure:before {
    content: "\\ebd8";
  }
  .codicon-issue-draft:before {
    content: "\\ebd9";
  }
  .codicon-git-pull-request-closed:before {
    content: "\\ebda";
  }
  .codicon-git-pull-request-draft:before {
    content: "\\ebdb";
  }
  .codicon-debug-all:before {
    content: "\\ebdc";
  }
  .codicon-debug-coverage:before {
    content: "\\ebdd";
  }
  .codicon-run-errors:before {
    content: "\\ebde";
  }
  .codicon-folder-library:before {
    content: "\\ebdf";
  }
  .codicon-debug-continue-small:before {
    content: "\\ebe0";
  }
  .codicon-beaker-stop:before {
    content: "\\ebe1";
  }
  .codicon-graph-line:before {
    content: "\\ebe2";
  }
  .codicon-graph-scatter:before {
    content: "\\ebe3";
  }
  .codicon-pie-chart:before {
    content: "\\ebe4";
  }
  .codicon-bracket:before {
    content: "\\eb0f";
  }
  .codicon-bracket-dot:before {
    content: "\\ebe5";
  }
  .codicon-bracket-error:before {
    content: "\\ebe6";
  }
  .codicon-lock-small:before {
    content: "\\ebe7";
  }
  .codicon-azure-devops:before {
    content: "\\ebe8";
  }
  .codicon-verified-filled:before {
    content: "\\ebe9";
  }
  .codicon-newline:before {
    content: "\\ebea";
  }
  .codicon-layout:before {
    content: "\\ebeb";
  }
  .codicon-layout-activitybar-left:before {
    content: "\\ebec";
  }
  .codicon-layout-activitybar-right:before {
    content: "\\ebed";
  }
  .codicon-layout-panel-left:before {
    content: "\\ebee";
  }
  .codicon-layout-panel-center:before {
    content: "\\ebef";
  }
  .codicon-layout-panel-justify:before {
    content: "\\ebf0";
  }
  .codicon-layout-panel-right:before {
    content: "\\ebf1";
  }
  .codicon-layout-panel:before {
    content: "\\ebf2";
  }
  .codicon-layout-sidebar-left:before {
    content: "\\ebf3";
  }
  .codicon-layout-sidebar-right:before {
    content: "\\ebf4";
  }
  .codicon-layout-statusbar:before {
    content: "\\ebf5";
  }
  .codicon-layout-menubar:before {
    content: "\\ebf6";
  }
  .codicon-layout-centered:before {
    content: "\\ebf7";
  }
  .codicon-target:before {
    content: "\\ebf8";
  }
  .codicon-indent:before {
    content: "\\ebf9";
  }
  .codicon-record-small:before {
    content: "\\ebfa";
  }
  .codicon-error-small:before {
    content: "\\ebfb";
  }
  .codicon-terminal-decoration-error:before {
    content: "\\ebfb";
  }
  .codicon-arrow-circle-down:before {
    content: "\\ebfc";
  }
  .codicon-arrow-circle-left:before {
    content: "\\ebfd";
  }
  .codicon-arrow-circle-right:before {
    content: "\\ebfe";
  }
  .codicon-arrow-circle-up:before {
    content: "\\ebff";
  }
  .codicon-layout-sidebar-right-off:before {
    content: "\\ec00";
  }
  .codicon-layout-panel-off:before {
    content: "\\ec01";
  }
  .codicon-layout-sidebar-left-off:before {
    content: "\\ec02";
  }
  .codicon-blank:before {
    content: "\\ec03";
  }
  .codicon-heart-filled:before {
    content: "\\ec04";
  }
  .codicon-map:before {
    content: "\\ec05";
  }
  .codicon-map-horizontal:before {
    content: "\\ec05";
  }
  .codicon-fold-horizontal:before {
    content: "\\ec05";
  }
  .codicon-map-filled:before {
    content: "\\ec06";
  }
  .codicon-map-horizontal-filled:before {
    content: "\\ec06";
  }
  .codicon-fold-horizontal-filled:before {
    content: "\\ec06";
  }
  .codicon-circle-small:before {
    content: "\\ec07";
  }
  .codicon-bell-slash:before {
    content: "\\ec08";
  }
  .codicon-bell-slash-dot:before {
    content: "\\ec09";
  }
  .codicon-comment-unresolved:before {
    content: "\\ec0a";
  }
  .codicon-git-pull-request-go-to-changes:before {
    content: "\\ec0b";
  }
  .codicon-git-pull-request-new-changes:before {
    content: "\\ec0c";
  }
  .codicon-search-fuzzy:before {
    content: "\\ec0d";
  }
  .codicon-comment-draft:before {
    content: "\\ec0e";
  }
  .codicon-send:before {
    content: "\\ec0f";
  }
  .codicon-sparkle:before {
    content: "\\ec10";
  }
  .codicon-insert:before {
    content: "\\ec11";
  }
  .codicon-mic:before {
    content: "\\ec12";
  }
  .codicon-thumbsdown-filled:before {
    content: "\\ec13";
  }
  .codicon-thumbsup-filled:before {
    content: "\\ec14";
  }
  .codicon-coffee:before {
    content: "\\ec15";
  }
  .codicon-snake:before {
    content: "\\ec16";
  }
  .codicon-game:before {
    content: "\\ec17";
  }
  .codicon-vr:before {
    content: "\\ec18";
  }
  .codicon-chip:before {
    content: "\\ec19";
  }
  .codicon-piano:before {
    content: "\\ec1a";
  }
  .codicon-music:before {
    content: "\\ec1b";
  }
  .codicon-mic-filled:before {
    content: "\\ec1c";
  }
  .codicon-repo-fetch:before {
    content: "\\ec1d";
  }
  .codicon-copilot:before {
    content: "\\ec1e";
  }
  .codicon-lightbulb-sparkle:before {
    content: "\\ec1f";
  }
  .codicon-robot:before {
    content: "\\ec20";
  }
  .codicon-sparkle-filled:before {
    content: "\\ec21";
  }
  .codicon-diff-single:before {
    content: "\\ec22";
  }
  .codicon-diff-multiple:before {
    content: "\\ec23";
  }
  .codicon-surround-with:before {
    content: "\\ec24";
  }
  .codicon-share:before {
    content: "\\ec25";
  }
  .codicon-git-stash:before {
    content: "\\ec26";
  }
  .codicon-git-stash-apply:before {
    content: "\\ec27";
  }
  .codicon-git-stash-pop:before {
    content: "\\ec28";
  }
  .codicon-vscode:before {
    content: "\\ec29";
  }
  .codicon-vscode-insiders:before {
    content: "\\ec2a";
  }
  .codicon-code-oss:before {
    content: "\\ec2b";
  }
  .codicon-run-coverage:before {
    content: "\\ec2c";
  }
  .codicon-run-all-coverage:before {
    content: "\\ec2d";
  }
  .codicon-coverage:before {
    content: "\\ec2e";
  }
  .codicon-github-project:before {
    content: "\\ec2f";
  }
  .codicon-map-vertical:before {
    content: "\\ec30";
  }
  .codicon-fold-vertical:before {
    content: "\\ec30";
  }
  .codicon-map-vertical-filled:before {
    content: "\\ec31";
  }
  .codicon-fold-vertical-filled:before {
    content: "\\ec31";
  }
  .codicon-go-to-search:before {
    content: "\\ec32";
  }
  .codicon-percentage:before {
    content: "\\ec33";
  }
  .codicon-sort-percentage:before {
    content: "\\ec33";
  }
  .codicon-attach:before {
    content: "\\ec34";
  }
  .codicon-go-to-editing-session:before {
    content: "\\ec35";
  }
  .codicon-edit-session:before {
    content: "\\ec36";
  }
  .codicon-code-review:before {
    content: "\\ec37";
  }
  .codicon-copilot-warning:before {
    content: "\\ec38";
  }
  .codicon-python:before {
    content: "\\ec39";
  }
  .codicon-git-fetch:before {
    content: "\\f101";
  }
}`,K;(function(o){o.Primary="primary",o.Secondary="secondary",o.Tertiary="tertiary",o.Danger="danger",o.Ghost="ghost",o.Normal="normal"})(K||(K={}));var oo;(function(o){o.Left="left"})(oo||(oo={}));var no;(function(o){o.Small="small"})(no||(no={}));var eo;(function(o){o.Sticky="sticky"})(eo||(eo={}));const Fn=Io.createTheme("default",{GLOBAL:An,"KOL-ABBR":Uo,"KOL-ACCORDION":Go,"KOL-ALERT":Wo,"KOL-BADGE":Ro,"KOL-BREADCRUMB":Do,"KOL-BUTTON":$o,"KOL-BUTTON-LINK":jo,"KOL-CARD":Vo,"KOL-COMBOBOX":Ho,"KOL-DETAILS":Yo,"KOL-DIALOG":E,"KOL-DRAWER":Zo,"KOL-FORM":Xo,"KOL-HEADING":Jo,"KOL-INPUT-CHECKBOX":Qo,"KOL-INPUT-COLOR":Eo,"KOL-INPUT-DATE":Ko,"KOL-INPUT-EMAIL":on,"KOL-INPUT-FILE":nn,"KOL-INPUT-NUMBER":en,"KOL-INPUT-PASSWORD":tn,"KOL-INPUT-RADIO":rn,"KOL-INPUT-RANGE":an,"KOL-INPUT-TEXT":ln,"KOL-LINK":dn,"KOL-LINK-BUTTON":cn,"KOL-METER":sn,"KOL-MODAL":E,"KOL-NAV":bn,"KOL-PAGINATION":fn,"KOL-POPOVER-BUTTON":un,"KOL-PROGRESS":kn,"KOL-QUOTE":mn,"KOL-SELECT":vn,"KOL-SINGLE-SELECT":hn,"KOL-SKIP-NAV":_n,"KOL-SPLIT-BUTTON":pn,"KOL-TABLE-STATEFUL":gn,"KOL-TABLE-STATELESS":xn,"KOL-TABS":yn,"KOL-TEXTAREA":wn,"KOL-TOOLBAR":zn,"KOL-TREE":Bn,"KOL-TREE-ITEM":Tn,"KOL-VERSION":Sn},{breadcrumbCurrentPage:"show",buttonVariantDefault:"normal",inputNumberButtons:"show"}),to={de:{"kol-action-done":"Aktion abgeschlossen","kol-action-running":"Aktion wird ausgeführt","kol-avatar-alt":"Avatar von {{name}}","kol-character-counter-current":"{{current}} Zeichen","kol-character-counter-current-of-max":"{{current}}/{{max}} Zeichen","kol-character-counter-current-of-max-aria":"{{current}} von {{max}} Zeichen","kol-character-counter-max-aria":"Zeichenlimit erreicht!","kol-character-limit-exceeded":"Es sind {{over}} Zeichen zu viel.","kol-character-limit-hint":"Es können bis zu {{limit}} Zeichen eingegeben werden.","kol-character-limit-remaining":"Es sind noch {{remaining}} Zeichen verfügbar.","kol-clear-search":"Suche löschen","kol-close":"Schließen","kol-close-alert":"Benachrichtigung schließen","kol-data-browse-text":"Datei auswählen","kol-delete-selection":"Auswahl entfernen","kol-entries-per-site":"Einträge pro Seite","kol-error":"Fehler","kol-error-list":"Fehlerliste","kol-error-list-message":"Bitte korrigieren Sie folgende Fehler:","kol-filename-text":"Datei auswählen oder hier ablegen","kol-form-description":"Formular-Felder, die mit einem Sternchen (*) gekennzeichnet sind, sind Pflichtangaben.","kol-hide-password":"Passwort verbergen","kol-info":"Hinweis","kol-kolibri-logo":"Logo von KoliBri","kol-live-value":"{{value}} {{unit}}","kol-live-value-bounded":"{{value}} von {{max}} {{unit}}","kol-message":"Nachricht","kol-meter-state-critical":"Kritisch","kol-meter-state-optimum":"Optimal","kol-meter-state-suboptimal":"Suboptimal","kol-nav-maximize":"Navigation maximieren","kol-nav-minimize":"Navigation minimieren","kol-new":"Neu","kol-no-entries":"Es sind keine Einträge vorhanden.","kol-no-results-message":"Keine Ergebnisse gefunden.","kol-open-link-in-tab":"Öffnet in neuem Tab.","kol-page":"Seite","kol-page-back":"Eine Seite zurück","kol-page-first":"Direkt zur ersten Seite","kol-page-last":"Direkt zur letzten Seite","kol-page-next":"Eine Seite weiter","kol-pagination":"Paginierung","kol-pagination-position-bottom":"unten","kol-pagination-position-top":"oben","kol-progress":"Fortschritt","kol-readonly":"schreibgeschützt","kol-show-password":"Passwort einblenden","kol-show-suggestions":"Vorschläge anzeigen","kol-sort":"sortieren","kol-split-button-dropdown-label-open":"Optionen anzeigen","kol-success":"Erfolg","kol-table-data-loading":"Daten für Tabelle {{caption}} werden geladen.","kol-table-data-loaded":"Daten für Tabelle {{caption}} wurden geladen.","kol-table-pagination-label":"Paginierung für die Tabelle {{label}}","kol-table-selection":"Auswahl","kol-table-selection-all":"Alle auswählen","kol-table-selection-indeterminate":"Alle auswählen bei teilweiser Auswahl","kol-table-selection-none":"Alle abwählen","kol-table-settings":"Tabellenkonfiguration","kol-table-settings-apply":"Übernehmen","kol-table-settings-cancel":"Abbrechen","kol-table-settings-column-hidable":'Spalte "{{column}}" ausblenden.',"kol-table-settings-column-not-hidable":'Spalte "{{column}}" kann nicht ausgeblendet werden.',"kol-table-settings-column-width":'Breite von Spalte "{{column}}" in Pixel.',"kol-table-settings-error-all-invisible":"Mindestens eine Spalte muss sichtbar sein.","kol-table-settings-move-down":'Spalte "{{column}}" nach unten verschieben.',"kol-table-settings-move-up":'Spalte "{{column}}" nach oben verschieben.',"kol-table-settings-not-move":'Spalte "{{column}}" kann nicht verschoben werden.',"kol-table-sort-order":"Priorität {{order}}","kol-table-visible-range":"Einträge {{start}} bis {{end}} von {{total}}","kol-version":"Versionsnummer","kol-warning":"Warnung"},en:{"kol-action-done":"Action done","kol-action-running":"Action is running","kol-avatar-alt":"Avatar of {{name}}","kol-character-counter-current":"{{current}} characters","kol-character-counter-current-of-max":"{{current}}/{{max}} characters","kol-character-counter-current-of-max-aria":"{{current}} of {{max}} characters","kol-character-counter-max-aria":"Character limit reached!","kol-character-limit-exceeded":"You have {{over}} characters too many.","kol-character-limit-hint":"You can enter up to {{limit}} characters","kol-character-limit-remaining":"You have {{remaining}} characters remaining.","kol-clear-search":"Clear search","kol-close":"Close","kol-close-alert":"Close notification","kol-data-browse-text":"Browse","kol-delete-selection":"Delete selection","kol-entries-per-site":"Entries per page","kol-error":"Error","kol-error-list":"Error list","kol-error-list-message":"Please correct the following errors","kol-filename-text":"Choose a file or drop it here","kol-form-description":"Form fields marked with an asterisk (*) are mandatory.","kol-hide-password":"Hide password","kol-info":"Note","kol-kolibri-logo":"KoliBri logo","kol-live-value":"{{value}} {{unit}}","kol-live-value-bounded":"{{value}} of {{max}} {{unit}}","kol-message":"Message","kol-meter-state-critical":"Critical","kol-meter-state-optimum":"Optimum","kol-meter-state-suboptimal":"Suboptimal","kol-nav-maximize":"Maximize navigation","kol-nav-minimize":"Minimize navigation","kol-new":"New","kol-no-entries":"No entries available.","kol-no-results-message":"No results found.","kol-open-link-in-tab":"Opens in new tab.","kol-page":"Page","kol-page-back":"One page back","kol-page-first":"Directly to the first page","kol-page-last":"Directly to the last page","kol-page-next":"One page further","kol-pagination":"Pagination","kol-pagination-position-bottom":"bottom","kol-pagination-position-top":"top","kol-progress":"Progress","kol-readonly":"read-only","kol-show-password":"Show password","kol-show-suggestions":"Show suggestions","kol-sort":"sort","kol-split-button-dropdown-label-open":"Show options","kol-success":"Success","kol-table-data-loading":"Data in table {{caption}} is loading.","kol-table-data-loaded":"Data in table {{caption}} got loaded.","kol-table-pagination-label":"Pagination for table {{label}}","kol-table-selection":"Selection","kol-table-selection-all":"Select all","kol-table-selection-indeterminate":"Select all with partial selection","kol-table-selection-none":"Deselect all","kol-table-settings":"Table configuration","kol-table-settings-apply":"Apply","kol-table-settings-cancel":"Cancel","kol-table-settings-column-hidable":'Hide column "{{column}}".',"kol-table-settings-column-not-hidable":'Column "{{column}}" cannot be hidden.',"kol-table-settings-column-width":'Width of column "{{column}}" in pixel.',"kol-table-settings-error-all-invisible":"At least one column must be visible.","kol-table-settings-move-down":'Move column "{{column}}" down.',"kol-table-settings-move-up":'Move column "{{column}}" up.',"kol-table-settings-not-move":'Column "{{column}}" cannot be moved.',"kol-table-sort-order":"Priority {{order}}","kol-table-visible-range":"Entries {{start}} to {{end}} of {{total}}","kol-version":"Version number","kol-warning":"Warning"}};function co(o,a){const e={...o};for(const[r,i]of Object.entries(a))e[r]=`${e[r]??""}
${i}`;return e}const $=(o,a)=>e=>Fn((r,i,c,d)=>e(o,co(i,a),c,d)),Ln=$(G,ao),qn=(o,a,e)=>r=>o((i,c,d,_)=>r(a,co(c,e),d,_)),Nn=async o=>{const a=[];let e=o;for(;e;){a.unshift(e.overrides);const d=e.info.extends;if(d===void 0||d===G)break;if(e=fo(d),!e)throw new Error(`Fink: Theme „${o.info.name}“ erweitert unbekanntes Theme „${d}“.`)}const r=I(...a),{base:i}=o;if(i===G)return $(o.info.name,I(ao,r));if(i==="kolibri")return $(o.info.name,r);const{externalThemeFixes:c}=await bo(async()=>{const{externalThemeFixes:d}=await import("./external-fixes-Cjv8Ouuu-CUq6GqXt-BkW4fTuT.js");return{externalThemeFixes:d}},__vite__mapDeps([0,1]),import.meta.url);return qn(i,o.info.name,I(c,r))},Mn=(o,a)=>e=>o((r,i,c,d)=>{const _={};for(const[T,y]of Object.entries(i))_[T==="GLOBAL"||T==="PROPERTIES"?T:a(T.toLowerCase()).toUpperCase()]=y;return e(r,_,c,d)}),ro="fink-tokens",Pn=(o=document)=>{if(o.getElementById(ro))return;const a=o.createElement("style");a.id=ro,a.textContent=uo,o.head.prepend(a)},In=[o=>o("de",to.de),o=>o("en",to.en)];export{Ln as FINK,to as FINK_KOLIBRI_TRANSLATIONS,Wn as FINK_THEMES,G as FINK_THEME_NAME,In as FINK_TRANSLATION_PATCHES,Rn as INPUT_COMPONENTS,Dn as addFinkThemes,Nn as buildFinkTheme,jn as controlHeights,$ as createTheme,$n as cssVar,Vn as defineFinkTheme,Hn as focusColor,Yn as focusForm,Zn as forComponents,Xn as getCustomFinkThemes,fo as getDefinedFinkTheme,Jn as getFinkThemes,Qn as hostOverrides,Pn as injectTokens,En as isFinkThemeName,Kn as kolibriHooks,oe as linkStyle,I as mergeOverrides,ne as navStates,ee as neutralTableHeader,te as onFinkThemesChange,re as setFinkThemeRegistrar,ae as sharedOverrides,le as slimInputs,ie as switchShape,ce as tintedAlert,de as tokenDeclarations,se as tokens,Mn as withTagNames};
