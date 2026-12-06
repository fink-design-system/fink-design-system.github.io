import{t as eo}from"./catalog-DzeMwG5b.js";import{e as to}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./preload-helper-PPVm8Dsz.js";var N={};const $=["development","production","test"];let V="production";const ro=o=>{try{if($.includes(o))V=o;else throw new Error(`Invalid NODE_ENV value: ${o}. Expected one of ${$.join(", ")}.`)}catch{V="production"}},lo=()=>{try{return typeof process<"u"&&N?"production":void 0}catch{return}},ao=()=>{const o=lo();return o&&$.includes(o)?o:"production"};ro(ao());var F={exports:{}},io=F.exports,H;function co(){return H||(H=1,(function(o){(function(a,t){o.exports?o.exports=t():a.log=t()})(io,function(){var a=function(){},t="undefined",r=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],c={},u=null;function z(v,h){var s=v[h];if(typeof s.bind=="function")return s.bind(v);try{return Function.prototype.bind.call(s,v)}catch{return function(){return Function.prototype.apply.apply(s,[v,arguments])}}}function A(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function y(v){return v==="debug"&&(v="log"),typeof console===t?!1:v==="trace"&&r?A:console[v]!==void 0?z(console,v):console.log!==void 0?z(console,"log"):a}function B(){for(var v=this.getLevel(),h=0;h<i.length;h++){var s=i[h];this[s]=h<v?a:this.methodFactory(s,v,this.name)}if(this.log=this.debug,typeof console===t&&v<this.levels.SILENT)return"No console available for logging"}function D(v){return function(){typeof console!==t&&(B.call(this),this[v].apply(this,arguments))}}function p(v,h,s){return y(v)||D.apply(this,arguments)}function U(v,h){var s=this,n,e,k,d="loglevel";typeof v=="string"?d+=":"+v:typeof v=="symbol"&&(d=void 0);function f(m){var x=(i[m]||"silent").toUpperCase();if(!(typeof window===t||!d)){try{window.localStorage[d]=x;return}catch{}try{window.document.cookie=encodeURIComponent(d)+"="+x+";"}catch{}}}function _(){var m;if(!(typeof window===t||!d)){try{m=window.localStorage[d]}catch{}if(typeof m===t)try{var x=window.document.cookie,C=encodeURIComponent(d),G=x.indexOf(C+"=");G!==-1&&(m=/^([^;]+)/.exec(x.slice(G+C.length+1))[1])}catch{}return s.levels[m]===void 0&&(m=void 0),m}}function S(){if(!(typeof window===t||!d)){try{window.localStorage.removeItem(d)}catch{}try{window.document.cookie=encodeURIComponent(d)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function L(m){var x=m;if(typeof x=="string"&&s.levels[x.toUpperCase()]!==void 0&&(x=s.levels[x.toUpperCase()]),typeof x=="number"&&x>=0&&x<=s.levels.SILENT)return x;throw new TypeError("log.setLevel() called with invalid level: "+m)}s.name=v,s.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},s.methodFactory=h||p,s.getLevel=function(){return k??e??n},s.setLevel=function(m,x){return k=L(m),x!==!1&&f(k),B.call(s)},s.setDefaultLevel=function(m){e=L(m),_()||s.setLevel(m,!1)},s.resetLevel=function(){k=null,S(),B.call(s)},s.enableAll=function(m){s.setLevel(s.levels.TRACE,m)},s.disableAll=function(m){s.setLevel(s.levels.SILENT,m)},s.rebuild=function(){if(u!==s&&(n=L(u.getLevel())),B.call(s),u===s)for(var m in c)c[m].rebuild()},n=L(u?u.getLevel():"WARN");var P=_();P!=null&&(k=L(P)),B.call(s)}u=new U,u.getLogger=function(h){if(typeof h!="symbol"&&typeof h!="string"||h==="")throw new TypeError("You must supply a name when creating a logger.");var s=c[h];return s||(s=c[h]=new U(h,u.methodFactory)),s};var I=typeof window!==t?window.log:void 0;return u.noConflict=function(){return typeof window!==t&&window.log===u&&(window.log=I),u},u.getLoggers=function(){return c},u.default=u,u})})(F)),F.exports}co();const so=(o,a)=>t=>t(o,a),bo=(o,a,t)=>r=>r(o,a,{append:!1},t),ko=()=>{const o=typeof process<"u"&&N?N:{},a=o.NODE_ENV==="test",t="VITEST"in o,r="JEST_WORKER_ID"in o,i="PLAYWRIGHT_TEST_BASE_URL"in o,c=o.CI==="true",u=o.TEST==="true"||o.IS_TEST==="true",z=typeof navigator<"u"&&navigator.webdriver===!0,A=typeof navigator<"u"&&/playwright|puppeteer|webdriver|selenium|testcafe/i.test(navigator.userAgent);return a||t||r||i||c||u||z||A},w={A11yUi:{CSS_STYLE_CACHE:new Map,FEATURES:{},IS_TEST_ENVIRONMENT:ko(),PERFORMANCE_MEASURES:new Map,STYLING_TASK_QUEUE:new Map,THEMES:new Map,THEME_FEATURES:{},showAverageTimes:()=>{const o={};for(const[t,r]of w.A11yUi.PERFORMANCE_MEASURES.entries())o[t]=[r.totalTime/r.count,r.count];const a=Object.entries(o).sort((t,r)=>r[1][0]-t[1][0]);return console.table(Object.fromEntries(a.map(([t,[r,i]])=>[t,{"avg (ms)":parseFloat(r.toFixed(2)),count:i}]))),o}}},E=new Set,X=new Map,uo=/--[^;]+/g,fo=/:/,vo=typeof MutationObserver<"u";let oo=()=>{Math.min(25+Math.log2(w.A11yUi.STYLING_TASK_QUEUE.size+1)*20,250)};const mo=(o,a)=>{let t=a.match(uo);if(Array.isArray(t)){t=t.filter(i=>fo.test(i));const r=document.createElement("style");r.innerHTML=`.${o} {${t.join(";")}}`,document.querySelector("head")?.appendChild(r)}E.add(o)},R=(o,a)=>{const t=w.A11yUi.THEMES.get(o);if(t instanceof Map){const r=t.get(a);if(r!==void 0)return r}return""},_o=o=>{const a=o.firstChild;if(!(!(a instanceof HTMLStyleElement)||a.dataset.themingFallback!==void 0))for(const t of Array.from(o.childNodes))if(t instanceof HTMLStyleElement&&t.tagName==="STYLE"&&t.dataset.themingFallback===void 0)o.removeChild(t);else break},ho=(o,a)=>{try{if(w.A11yUi.Theme?.mode==="ssr")throw new Error("SSR");const t=a.filter(r=>typeof r=="string"&&r.length>0).map(r=>{let i=X.get(r);return i||(i=new CSSStyleSheet,i.replaceSync(r),X.set(r,i)),i});o.adoptedStyleSheets=t}catch{for(let t=a.length-1;t>=0;t--){const r=a[t];if(typeof r!="string"||r.length===0)continue;const i=a.length-1-t,c=document.createElement("style");switch(c.dataset.themingFallback="",i){case 4:c.dataset.themingBaseA11y="";break;case 3:c.dataset.themingBaseGlobal="";break;case 2:c.dataset.themingBaseComponent="";break;case 1:c.dataset.themingCustomGlobal="";break;case 0:c.dataset.themingCustomComponent="";break;default:c.dataset.themingUnknown="";break}c.innerHTML=r,o.insertBefore(c,o.firstChild)}}},po=(o,a,t)=>{if(t===!1||t?.mode!=="before"&&t?.mode!=="after")return;const r=Array.from(o.childNodes).filter(c=>c instanceof HTMLStyleElement&&c.tagName==="STYLE");let i;try{i=Array.from(o.adoptedStyleSheets)}catch{i=[]}if(!(r.length===0&&i.length===0))if(t.mode==="before"){const c=[...i.map(u=>Array.from(u.cssRules).map(z=>z.cssText).join("")),...r.map(u=>u.innerHTML)];a.unshift(...c)}else r.forEach(c=>a.push(c.innerHTML)),i.forEach(c=>a.push(Array.from(c.cssRules).map(u=>u.cssText).join("")))},go=(o,a,t)=>{const r=a.name||"default";let i;try{if(o.shadowRoot===null)throw new Error("ShadowRoot is null");i=o.shadowRoot}catch{i=o}const c=w.A11yUi.CSS_STYLE_CACHE.get(r)?.get(o.tagName);if(c)j(o,i,c,t);else{const u=R(r,"PROPERTIES"),z=R(r,"GLOBAL"),A=R(r,o.tagName);E.has(r)===!1&&mo(r,z);const y=[u,z,A];if(po(i,y,a.encroachCss),a.cache===!0){let B=w.A11yUi.CSS_STYLE_CACHE.get(r);B||(B=new Map,w.A11yUi.CSS_STYLE_CACHE.set(r,B)),B.set(o.tagName,y)}j(o,i,y,t)}},j=(o,a,t,r)=>{const i=w.A11yUi.Theme?.loglevel==="debug",c=i?performance.now():0;if(_o(a),ho(a,t),yo(o),requestAnimationFrame(r),i){const u=performance.now()-c,z=w.A11yUi.PERFORMANCE_MEASURES.get(o.tagName);z?(z.count+=1,z.totalTime+=u):w.A11yUi.PERFORMANCE_MEASURES.set(o.tagName,{count:1,totalTime:u})}},xo=o=>{const a=w.A11yUi.STYLING_TASK_QUEUE.get(o);if(a){const{resetCss:t,themeDetails:r}=a;go(o,r,t)}},wo={attributes:!0,attributeFilter:[],childList:!1,subtree:!1},zo=vo?new MutationObserver((o,a)=>{const t=[];for(const r of o){const i=r.target;i.classList.contains("hydrated")&&w.A11yUi.STYLING_TASK_QUEUE.has(i)&&(xo(i),t.push(i))}for(const r of t)a.observe(r,wo)}):null;zo&&(oo=()=>{});w.A11yUi.IS_TEST_ENVIRONMENT;const yo=o=>{w.A11yUi.STYLING_TASK_QUEUE.delete(o),oo()};class Bo{Prefix;Key;Tag;createTheme=(a,t,r)=>bo(a,t,r);createTranslation=(a,t)=>so(a,t);constructor(a,t,r){this.Prefix=a,this.Key=Object.getOwnPropertyNames(t),this.Tag=Object.getOwnPropertyNames(r)}}const M=(o,a)=>{var t,r,i;const c=(t=(i=globalThis).KoliBriGlobals)!==null&&t!==void 0?t:i.KoliBriGlobals={};return(r=c[o])!==null&&r!==void 0||(c[o]=a()),c[o]};M("i18n",()=>({}));const So=()=>{w.A11yUi=M("themes",()=>w.A11yUi)};M("tag-transformer",()=>({}));M("bootstrap",()=>({}));So();M("location",()=>({subscribers:[]}));var Y;(function(o){o.blur="blur",o.cancel="cancel",o.change="change",o.changeHeaderCells="changeheadercells",o.changePage="changepage",o.changePageSize="changepagesize",o.click="click",o.close="close",o.create="create",o.error="error",o.focus="focus",o.input="input",o.keydown="keydown",o.load="load",o.mousedown="mousedown",o.reset="reset",o.select="select",o.selectionChange="selectionchange",o.sortChange="sortchange",o.sort="sort",o.submit="submit",o.toggle="toggle"})(Y||(Y={}));M("tooltips",()=>({open:0}));var T={exports:{}},Z;function Oo(){if(Z)return T.exports;Z=1,T.exports=o,T.exports.arr=o,T.exports.obj=a,T.exports.css=t,T.exports.hex=r,T.exports.num=i;function o(n){var e=c(n);return e.length==3?e.concat(255):(e[3]=Math.round(e[3]),e)}function a(n){var e=c(n);return{r:e[0],g:e[1],b:e[2],a:e.length==3?255:Math.round(e[3])}}function t(n){var e=c(n);return e.length==3&&e.push(255),e[3]==255?"rgb("+e[0]+", "+e[1]+", "+e[2]+")":e[3]==0?"rgba("+e[0]+", "+e[1]+", "+e[2]+", 0)":"rgba("+e[0]+", "+e[1]+", "+e[2]+", "+String(e[3]/255).substr(1)+")"}function r(n){var _=c(n);_.length==3&&_.push(255);var e=_[3]==255,k=u(_[0]),d=u(_[1]),f=u(_[2]),_=u(Math.round(_[3])),S=z(k,d,f,_);return e?S?"#"+k.charAt(0)+d.charAt(0)+f.charAt(0):"#"+k+d+f:S?"#"+k.charAt(0)+d.charAt(0)+f.charAt(0)+_.charAt(0):"#"+k+d+f+_}function i(n){var e=c(n);return e.length==3?e.push(255):e[3]=Math.round(e[3]),(e[3]<<24>>>0|e[0]<<16|e[1]<<8|e[2])>>>0}function c(n){return typeof n=="string"?(n=n.toLowerCase(),A(n)||B(n)||D(n)||h(n)||s(n)||[0,0,0,255]):U(n)||I(n)||v(n)||[0,0,0,255]}function u(n){var e=n.toString(16);return e.length==1?"0"+e:e}function z(n,e,k,d){var f=["ff","00","11","22","33","44","55","66","77","88","99","aa","bb","cc","dd","ee"];return f.indexOf(n)!=-1&&f.indexOf(e)!=-1&&f.indexOf(k)!=-1&&f.indexOf(d)!=-1}function A(n){if(n=="red")return[255,0,0];if(n=="green")return[0,255,0];if(n=="blue")return[0,0,255];if(n=="black")return[0,0,0];if(n=="white")return[255,255,255];if(n=="cyan")return[0,255,255];if(n=="gray")return[128,128,128];if(n=="grey")return[128,128,128];if(n=="magenta")return[255,0,255];if(n=="pink")return[255,0,255];if(n=="yellow")return[255,255,0]}function y(n){return n.length==1?parseInt(n+n,16):parseInt(n,16)}function B(n){var e=n.replace(/^#/,""),k=e.length;if(k==3||k==4){var d=y(e[0]),f=y(e[1]),_=y(e[2]),S=k==3?255:y(e[3]);return isNaN(d)||isNaN(f)||isNaN(_)||isNaN(S)?void 0:[d,f,_,S]}}function D(n){var e=n.replace(/^#/,""),k=e.length;if(k==6||k==8){var d=y(e.slice(0,2)),f=y(e.slice(2,4)),_=y(e.slice(4,6)),S=k==6?255:y(e.slice(6,8));return isNaN(d)||isNaN(f)||isNaN(_)||isNaN(S)?void 0:[d,f,_,S]}}function p(n,e){return typeof n!="number"||e===!0&&Math.floor(n)!==n?-1:n>=0&&n<=255?n:-1}function U(n){if(Object.prototype.toString.call(n)==="[object Object]"&&Object.getPrototypeOf(n)===Object.getPrototypeOf({})){var e=p(n.r!=null?n.r:n.red!=null?n.red:0,!0),k=p(n.g!=null?n.g:n.green!=null?n.green:0,!0),d=p(n.b!=null?n.b:n.blue!=null?n.blue:0,!0),f=p(n.a!=null?n.a:n.alpha!=null?n.alpha:255,!0);if(e!=-1&&k!=-1&&d!=-1&&f!=-1)return[e,k,d,f]}}function I(n){if(Array.isArray(n)&&(n.length==3||n.length==4)){var e=p(n[0],!0),k=p(n[1],!0),d=p(n[2],!0),f=p(n[3]!=null?n[3]:255,!0);if(e!=-1&&k!=-1&&d!=-1&&f!=-1)return[e,k,d,f]}}function v(n){if(typeof n=="number"&&Math.floor(n)==n&&n<=4294967295&&n>=0){var e=n>>24&255,k=n>>16&255,d=n>>8&255,f=n&255;return[k,d,f,e]}}function h(n){if(n.substr(0,4)=="rgb("){n=n.match(/^rgb\(([^)]+)\)/)[1];var e=n.split(/ *, */).map(Number),k=p(e[0],!0),d=p(e[1],!0),f=p(e[2],!0);if(k!=-1&&d!=-1&&f!=-1)return[k,d,f,255]}}function s(n){if(n.substr(0,5)=="rgba("){n=n.match(/^rgba\(([^)]+)\)/)[1];var e=n.split(/ *, */).map(Number),k=p(e[0],!0),d=p(e[1],!0),f=p(e[2],!0),_=p(e[3]*255);if(k!=-1&&d!=-1&&f!=-1&&_!=-1)return[k,d,f,_]}}return T.exports}Oo();var W;(function(o){o[o["action-done"]=0]="action-done",o[o["action-running"]=1]="action-running",o[o["avatar-alt"]=2]="avatar-alt",o[o["character-counter-current"]=3]="character-counter-current",o[o["character-counter-current-of-max"]=4]="character-counter-current-of-max",o[o["character-counter-current-of-max-aria"]=5]="character-counter-current-of-max-aria",o[o["character-counter-max-aria"]=6]="character-counter-max-aria",o[o["character-limit-exceeded"]=7]="character-limit-exceeded",o[o["character-limit-hint"]=8]="character-limit-hint",o[o["character-limit-remaining"]=9]="character-limit-remaining",o[o["clear-search"]=10]="clear-search",o[o.close=11]="close",o[o["close-alert"]=12]="close-alert",o[o["data-browse-text"]=13]="data-browse-text",o[o["delete-selection"]=14]="delete-selection",o[o["entries-per-site"]=15]="entries-per-site",o[o.error=16]="error",o[o["error-list"]=17]="error-list",o[o["error-list-message"]=18]="error-list-message",o[o["filename-text"]=19]="filename-text",o[o["form-description"]=20]="form-description",o[o["hide-password"]=21]="hide-password",o[o.info=22]="info",o[o["kolibri-logo"]=23]="kolibri-logo",o[o["live-value"]=24]="live-value",o[o["live-value-bounded"]=25]="live-value-bounded",o[o.message=26]="message",o[o["meter-state-critical"]=27]="meter-state-critical",o[o["meter-state-optimum"]=28]="meter-state-optimum",o[o["meter-state-suboptimal"]=29]="meter-state-suboptimal",o[o["nav-maximize"]=30]="nav-maximize",o[o["nav-minimize"]=31]="nav-minimize",o[o.new=32]="new",o[o["no-entries"]=33]="no-entries",o[o["no-results-message"]=34]="no-results-message",o[o["open-link-in-tab"]=35]="open-link-in-tab",o[o.page=36]="page",o[o["page-back"]=37]="page-back",o[o["page-first"]=38]="page-first",o[o["page-last"]=39]="page-last",o[o["page-next"]=40]="page-next",o[o.pagination=41]="pagination",o[o["pagination-position-bottom"]=42]="pagination-position-bottom",o[o["pagination-position-top"]=43]="pagination-position-top",o[o.progress=44]="progress",o[o.readonly=45]="readonly",o[o["show-password"]=46]="show-password",o[o["show-suggestions"]=47]="show-suggestions",o[o.sort=48]="sort",o[o["split-button-dropdown-label-open"]=49]="split-button-dropdown-label-open",o[o.success=50]="success",o[o["table-data-loading"]=51]="table-data-loading",o[o["table-data-loaded"]=52]="table-data-loaded",o[o["table-pagination-label"]=53]="table-pagination-label",o[o["table-selection"]=54]="table-selection",o[o["table-selection-all"]=55]="table-selection-all",o[o["table-selection-indeterminate"]=56]="table-selection-indeterminate",o[o["table-selection-none"]=57]="table-selection-none",o[o["table-settings"]=58]="table-settings",o[o["table-settings-apply"]=59]="table-settings-apply",o[o["table-settings-cancel"]=60]="table-settings-cancel",o[o["table-settings-column-hidable"]=61]="table-settings-column-hidable",o[o["table-settings-column-not-hidable"]=62]="table-settings-column-not-hidable",o[o["table-settings-column-width"]=63]="table-settings-column-width",o[o["table-settings-error-all-invisible"]=64]="table-settings-error-all-invisible",o[o["table-settings-move-down"]=65]="table-settings-move-down",o[o["table-settings-move-up"]=66]="table-settings-move-up",o[o["table-settings-not-move"]=67]="table-settings-not-move",o[o["table-sort-order"]=68]="table-sort-order",o[o["table-visible-range"]=69]="table-visible-range",o[o.version=70]="version",o[o.warning=71]="warning"})(W||(W={}));var q;(function(o){o[o.abbr=0]="abbr",o[o.accordion=1]="accordion",o[o.alert=2]="alert",o[o.avatar=3]="avatar",o[o.badge=4]="badge",o[o.breadcrumb=5]="breadcrumb",o[o.button=6]="button",o[o["button-link"]=7]="button-link",o[o.card=8]="card",o[o.combobox=9]="combobox",o[o.details=10]="details",o[o.dialog=11]="dialog",o[o.drawer=12]="drawer",o[o.form=13]="form",o[o.heading=14]="heading",o[o.icon=15]="icon",o[o.image=16]="image",o[o["input-checkbox"]=17]="input-checkbox",o[o["input-color"]=18]="input-color",o[o["input-date"]=19]="input-date",o[o["input-email"]=20]="input-email",o[o["input-file"]=21]="input-file",o[o["input-number"]=22]="input-number",o[o["input-password"]=23]="input-password",o[o["input-radio"]=24]="input-radio",o[o["input-range"]=25]="input-range",o[o["input-text"]=26]="input-text",o[o.kolibri=27]="kolibri",o[o.link=28]="link",o[o["link-button"]=29]="link-button",o[o.logo=30]="logo",o[o.meter=31]="meter",o[o.modal=32]="modal",o[o.nav=33]="nav",o[o.pagination=34]="pagination",o[o["popover-button"]=35]="popover-button",o[o.progress=36]="progress",o[o.quote=37]="quote",o[o.select=38]="select",o[o["single-select"]=39]="single-select",o[o["skip-nav"]=40]="skip-nav",o[o.spin=41]="spin",o[o["split-button"]=42]="split-button",o[o.symbol=43]="symbol",o[o.table=44]="table",o[o["table-stateful"]=45]="table-stateful",o[o["table-stateless"]=46]="table-stateless",o[o.tabs=47]="tabs",o[o.textarea=48]="textarea",o[o.toolbar=49]="toolbar",o[o.tooltip=50]="tooltip",o[o.tree=51]="tree",o[o["tree-item"]=52]="tree-item",o[o.version=53]="version"})(q||(q={}));const To=new Bo("kol",W,q);var g;(function(o){o["Die Bundesregierung"]="BReg",o["Bundesministerium der Finanzen"]="BMF",o["Bundesministerium des Innern, für Bau und Heimat"]="BMI",o["Auswärtiges Amt"]="AA",o["Bundesministerium für Wirtschaft und Energie"]="BMWi",o["Bundesministerium der Justiz und für Verbraucherschutz"]="BMJV",o["Bundesministerium für Arbeit und Soziales"]="BMAS",o["Bundesministerium der Verteidigung"]="BMVg",o["Bundesministerium für Ernährung und Landwirtschaft"]="BMEL",o["Bundesministerium für Familie, Senioren, Frauen und Jugend"]="BMFSFJ",o["Bundesministerium für Gesundheit"]="BMG",o["Bundesministerium für Verkehr und digitale Infrastruktur"]="BMVI",o["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"]="BMU",o["Bundesministerium für Bildung und Forschung"]="BMBF",o["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"]="BMZ"})(g||(g={}));var b;(function(o){o["Beschaffungsamt des Bundesministeriums des Innern"]="BeschA",o["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"]="BAAINBw",o["Bundesamt für äußere Restitutionen"]="BAR",o["Bundesamt für Bauwesen und Raumordnung"]="BBR",o["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"]="BBK",o["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"]="BAFzA",o["Bundesamt für Güterverkehr"]="BAG",o["Bundesamt für Justiz"]="BfJ",o["Bundesamt für Kartographie und Geodäsie"]="BKG",o["Bundesamt für kerntechnische Entsorgungssicherheit"]="BASE",o["Bundesamt für Migration und Flüchtlinge"]="BAMF",o["Bundesamt für Sicherheit in der Informationstechnik"]="BSI",o["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"]="BVL",o["Bundesamt für Verfassungsschutz"]="BfV",o["Bundesamt für Wirtschaft und Ausfuhrkontrolle"]="BAFA",o["Bundesamt für zentrale Dienste und offene Vermögensfragen"]="BADV",o["Bundesanstalt für Verwaltungsdienstleistungen"]="BAV",o.Bundesarchiv="BArch",o["Bundesaufsichtsamt für Flugsicherung"]="BAF",o.Bundesausgleichsamt="BAA",o.Bundeskartellamt="BKartA",o.Bundeskriminalamt="BKA",o.Bundesnachrichtendienst="BND",o["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"]="BNetzA",o.Bundespolizeipräsidium="BPOLP",o["Bundesprüfstelle für jugendgefährdende Medien"]="BPjM",o.Bundessortenamt="BSA",o.Bundessprachenamt="BSprA",o["Bundesamt für Soziale Sicherung"]="BAS",o.Bundesverwaltungsamt="BVA",o["Bundeszentralamt für Steuern"]="BZSt",o["Deutsches Patent- und Markenamt"]="DPMA",o["Eisenbahn-Bundesamt"]="EBA",o.Generalzolldirektion="GZD",o["Militärischer Abschirmdienst"]="MAD",o["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"]="ZITiS"})(b||(b={}));var O;(function(o){o["Informationstechnikzentrum Bund"]="ITZBund",o["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"]="BDBOS",o["Bundesanstalt für Landwirtschaft und Ernährung"]="BLE",o["Bundesanstalt Technisches Hilfswerk"]="THW",o["Bundesinstitut für Arzneimittel und Medizinprodukte"]="BfArM",o["Bundesinstitut für Bevölkerungsforschung"]="BiB",o["Bundesinstitut für Sportwissenschaft"]="BISp"})(O||(O={}));const l=new Map;l.set(g["Die Bundesregierung"],["Die","Bundesregierung"]);l.set(g["Bundesministerium der Finanzen"],["Bundesministerium","der Finanzen"]);l.set(g["Bundesministerium des Innern, für Bau und Heimat"],["Bundesministerium","des Inneren, für Bau","und Heimat"]);l.set(g["Auswärtiges Amt"],["Auswärtiges Amt"]);l.set(g["Bundesministerium für Wirtschaft und Energie"],["Bundesministerium","für Wirtschaft","und Energie"]);l.set(g["Bundesministerium der Justiz und für Verbraucherschutz"],["Bundesministerium","der Justiz und","für Verbraucherschutz"]);l.set(g["Bundesministerium für Arbeit und Soziales"],["Bundesministerium","für Arbeit und Soziales"]);l.set(g["Bundesministerium der Verteidigung"],["Bundesministerium","der Verteidigung"]);l.set(g["Bundesministerium für Bildung und Forschung"],["Bundesministerium","für Bildung","und Forschung"]);l.set(g["Bundesministerium für Ernährung und Landwirtschaft"],["Bundesministerium","für Ernährung","und Landwirtschaft"]);l.set(g["Bundesministerium für Familie, Senioren, Frauen und Jugend"],["Bundesministerium","für Familie, Senioren, Frauen","und Jugend"]);l.set(g["Bundesministerium für Gesundheit"],["Bundesministerium","für Gesundheit"]);l.set(g["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"],["Bundesministerium","für Umwelt, Naturschutz","und nukleare Sicherheit"]);l.set(g["Bundesministerium für Verkehr und digitale Infrastruktur"],["Bundesministerium","für Verkehr und","digitale Infrastruktur"]);l.set(g["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"],["Bundesministerium","für wirtschaftliche Zusammenarbeit","und Entwicklung"]);l.set(b["Beschaffungsamt des Bundesministeriums des Innern"],["Beschaffungsamt","des Bundesministeriums","des Innern"]);l.set(b["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"],[]);l.set(b["Bundesamt für äußere Restitutionen"],[]);l.set(b["Bundesamt für Bauwesen und Raumordnung"],[]);l.set(b["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"],["Bundesamt","für Bevölkerungsschutz","und Katastrophenhilfe"]);l.set(b["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"],["Bundesamt","für Familie und","zivilgesellschaftliche Aufgaben"]);l.set(b["Bundesamt für Güterverkehr"],["Bundesamt","für Güterverkehr"]);l.set(b["Bundesamt für Justiz"],["Bundesamt für","Justiz"]);l.set(b["Bundesamt für Kartographie und Geodäsie"],["Bundesamt für","Kartographie und Geodäsie"]);l.set(b["Bundesamt für kerntechnische Entsorgungssicherheit"],["Bundesamt für","kerntechnische","Entsorgungssicherheit"]);l.set(b["Bundesamt für Migration und Flüchtlinge"],["Bundesamt","für Migration","und Flüchtlinge"]);l.set(b["Bundesamt für Sicherheit in der Informationstechnik"],["Bundesamt","für Sicherheit in der","Informationstechnik"]);l.set(b["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"],["Bundesamt für","Verbraucherschutz und","Lebensmittelsicherheit"]);l.set(b["Bundesamt für Verfassungsschutz"],["Bundesamt für","Verfassungsschutz"]);l.set(b["Bundesamt für Wirtschaft und Ausfuhrkontrolle"],["Bundesamt","für Wirtschaft","Ausfuhrkontrolle"]);l.set(b["Bundesamt für zentrale Dienste und offene Vermögensfragen"],["Bundesamt","für zentrale Dienste und","offene Vermögensfragen"]);l.set(b["Bundesanstalt für Verwaltungsdienstleistungen"],["Bundesanstalt","für Verwaltungsdienstleistungen"]);l.set(b.Bundesarchiv,["Das","Bundesarchiv"]);l.set(b["Bundesaufsichtsamt für Flugsicherung"],["Bundesaufsichtsamt","für Flugsicherung"]);l.set(b.Bundesausgleichsamt,["Bundesausgleichsamt"]);l.set(b.Bundeskartellamt,["Bundeskartellamt"]);l.set(b.Bundeskriminalamt,["Bundeskriminalamt"]);l.set(b.Bundesnachrichtendienst,["Bundesnachrichtendienst"]);l.set(b["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"],["Bundesnetzagentur"]);l.set(b.Bundespolizeipräsidium,["Bundespolizeipräsidium"]);l.set(b["Bundesprüfstelle für jugendgefährdende Medien"],["Bundesprüfstelle","für jugendgefährdende","Medien"]);l.set(b.Bundessortenamt,["Bundessortenamt"]);l.set(b.Bundessprachenamt,["Bundessprachenamt"]);l.set(b["Bundesamt für Soziale Sicherung"],["Bundesamt","für Soziale Sicherung"]);l.set(b.Bundesverwaltungsamt,["Bundesverwaltungsamt"]);l.set(b["Bundeszentralamt für Steuern"],["Bundeszentralamt","für Steuern"]);l.set(b["Deutsches Patent- und Markenamt"],["Deutsches","Patent- und Markenamt"]);l.set(b["Eisenbahn-Bundesamt"],["Eisenbahn-Bundesamt"]);l.set(b.Generalzolldirektion,["Generalzolldirektion"]);l.set(b["Militärischer Abschirmdienst"],["Bundesamt für den","Militärischen Abschirmdienst"]);l.set(b["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"],["Zentrale Stelle","für Informationstechnik","im Sicherheitsbereich"]);l.set(O["Informationstechnikzentrum Bund"],["Informations","Technik","Zentrum Bund"]);l.set(O["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"],["Bundesanstalt","für den Digitalfunk der Behörden und","Organisationen mit Sicherheitsaufgaben"]);l.set(O["Bundesanstalt für Landwirtschaft und Ernährung"],["Bundesanstalt für","Landwirtschaft und Ernährung"]);l.set(O["Bundesanstalt Technisches Hilfswerk"],["Bundesanstalt","Technisches Hilfswerk"]);l.set(O["Bundesinstitut für Arzneimittel und Medizinprodukte"],["Bundesinstitut","für Arzneimittel","und Medizinprodukte"]);l.set(O["Bundesinstitut für Bevölkerungsforschung"],["Bundesinstitut","für Bevölkerungsforschung"]);l.set(O["Bundesinstitut für Sportwissenschaft"],["Bundesinstitut","für Sportwissenschaft"]);var Ao=`@layer kol-theme-component {
  abbr {
    text-decoration: none;
    border-bottom: dashed var(--color-text) calc(1 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Mo=`@layer kol-theme-component {
  .kol-accordion {
    background: var(--color-white-100);
    border-radius: 6px;
    font-family: var(--font-family);
    border: 1px solid var(--color-dark-blue-40);
  }
  .kol-accordion__content {
    color: var(--color-dark-blue-100);
    box-shadow: inset 3px 0 0 rgba(31, 51, 71, 0.16);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(20 * 1rem / var(--kolibri-root-font-size, 16)) calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border-bottom-left-radius: 2px;
  }
  @media (min-width: 576px) {
    .kol-accordion__content {
      padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(32 * 1rem / var(--kolibri-root-font-size, 16)) calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-accordion {
    /* The decorative bar uses \`::before\`, which overrides the component layer's baseline pseudo. */
  }
  .kol-accordion__heading {
    color: var(--color-dark-blue-100);
    position: relative;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  @media (min-width: 576px) {
    .kol-accordion__heading {
      padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-accordion__heading:not([aria-disabled=true]):focus-visible {
    background: var(--color-blue-20);
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
  }
  .kol-accordion__heading:not([aria-disabled=true]):hover::before, .kol-accordion__heading:not([aria-disabled=true]):active::before {
    border-radius: 6px 0 0 6px;
    display: block;
    position: absolute;
    top: 0;
    bottom: 0;
    left: -1px;
    content: "";
    border-left: 4px solid var(--color-blue-100);
  }
  .kol-accordion__heading:not([aria-disabled=true]):hover {
    background: var(--color-blue-20);
  }
  .kol-accordion__heading:not([aria-disabled=true]):active {
    background: var(--color-blue-30);
  }
  .kol-accordion__heading[aria-disabled=true] {
    color: var(--color-black-60);
  }
  .kol-accordion--open .kol-accordion__heading {
    box-shadow: inset 3px 0 0 rgba(31, 51, 71, 0.16);
    padding-top: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    border-top-left-radius: 2px;
    /* The component layer pins \`font-weight: 400\` on the heading's \`.kol-headline\`, replicating
       the reset the real button used to apply. On the summary alone the open-state weight
       therefore never reaches the label, so it is restated below that reset. */
  }
  .kol-accordion--open .kol-accordion__heading .kol-headline {
    font-weight: 700;
  }
  .kol-accordion .kol-span__container {
    width: 100%;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: row-reverse;
    justify-content: space-between;
  }
  .kol-accordion .kol-icon {
    transform: rotate(90deg);
    color: var(--color-blue-100);
    font-size: calc(22 * 1rem / var(--kolibri-root-font-size, 16));
    transition: 200ms transform cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-accordion--open .kol-icon {
    transform: rotate(180deg);
  }
  .kol-accordion--disabled .kol-icon {
    color: var(--color-black-60);
  }
  .kol-accordion--disabled .kol-accordion__content {
    color: var(--color-black-70);
  }
  .kol-headline {
    margin: 0;
  }
}`,Lo=`@charset "UTF-8";
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
}`,Uo=`@layer kol-theme-component {
  .kol-badge {
    --kol-badge-border-radius: 25px;
    border-radius: var(--kol-badge-border-radius);
    display: flex;
    width: -moz-fit-content;
    width: fit-content;
    align-items: center;
    justify-content: flex-start;
    font-family: var(--font-family);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-badge--has-smart-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-badge__label {
    border-radius: var(--kol-badge-border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-badge__label .kol-span__container {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Co=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-breadcrumb {
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-breadcrumb__list-element-span {
    padding: calc(6 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-breadcrumb .kol-span__label {
    text-decoration: none;
  }
  .kol-breadcrumb__separator {
    color: var(--color-blue-100);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    --kol-icon-alternative: var(--small-chevron-right);
  }
}`,Fo=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-button {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-button {
    /* Interactive element under a variant modifier: \`& .kol-button__interactive-element\` after the button
       skeleton migration, or the modifier element itself when its DOM did not change. */
  }
  .kol-button--small {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-button {
    /* Firefox pins \`line-height: normal\` on the real button, beating the value inherited
       through the wrapper — restore it on the interactive element so the label box keeps
       its pre-migration height. */
  }
  .kol-button__interactive-element {
    line-height: 1.25;
  }
  .kol-button {
    /* The focus ring on __text follows the interactive element: the class carrier itself
       when its DOM did not change, or its inner interactive element when the button skeleton
       migration moved the focusable element into a wrapper. */
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
}`,Do=`@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
}`,Io=`@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-card {
    background-color: var(--color-blue-100-06);
    border-radius: 4px;
    width: 100%;
    height: 100%;
    font-family: var(--font-family);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-card__header {
    color: var(--color-dark-blue-100);
    display: flex;
    margin: 0;
    padding-top: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-start;
    font-size: calc(19.2 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-card__content {
    color: var(--color-dark-blue-100);
    width: 100%;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(32 * 1rem / var(--kolibri-root-font-size, 16)) calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    overflow: hidden;
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1;
  }
  .kol-card__close-button {
    padding-top: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
    align-self: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__image {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }
  .kol-card__link {
    text-decoration: none;
  }
  .kol-card__link:focus {
    outline: 0;
  }
  .kol-card:has(.kol-card__link:hover), .kol-card:has(.kol-card__link:focus) {
    background-color: var(--color-blue-100-09);
    box-shadow: inset 0 calc(-3 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 #2d6f9e;
  }
}`,Ro=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-custom-suggestions-option {
    color: var(--color-dark-blue-100);
    display: flex;
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-custom-suggestions-option[aria-selected] {
    color: var(--color-blue-100);
  }
  .kol-custom-suggestions-option:focus {
    background: var(--color-blue-20);
    box-shadow: inset 3px 0 0 0 var(--color-blue-100);
    outline: 0;
  }
  .kol-custom-suggestions-option mark {
    background-color: transparent;
  }
  .kol-custom-suggestions-options-group {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.1);
    border-radius: 3px;
    max-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16) * 5 + 2 * 1rem / var(--kolibri-root-font-size, 16));
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--border-color);
  }
  .kol-custom-suggestions-toggle {
    color: var(--border-color);
    display: grid;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    flex: 0 0 var(--a11y-min-size);
    place-items: center;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-custom-suggestions-toggle:focus {
    outline: 0;
  }
  .kol-input-container--error .kol-custom-suggestions-toggle:not(:disabled) {
    color: var(--color-blue-100);
  }
  .kol-custom-suggestions-toggle:not(:disabled):hover {
    background: var(--color-blue-100-06);
  }
  :host {
    font-family: var(--font-family);
  }
  .kol-combobox__group {
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-combobox__input {
    position: relative;
    padding: 0;
    flex-grow: 1;
    border: none;
  }
  .kol-combobox .kol-input-container {
    padding-right: 0;
  }
  .kol-combobox__delete.kol-button {
    min-width: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button (to \`--a11y-min-size\`, 40px on the
       surrounding input-container), and the wrapper never receives \`:focus\`. */
  }
  .kol-combobox__delete.kol-button .kol-button__interactive-element {
    min-width: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-combobox__delete.kol-button:hover {
    background-color: var(--color-blue-100-06);
  }
  .kol-combobox__delete.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    outline-offset: 2px;
  }
}`,No=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-details {
    /* The host is an inline-block, so the line box around it is sized from the block's baseline.
       The predecessor took that baseline from the collapsed wrapper: its content was clipped to
       zero height but still laid out a line box, which overflowed and pushed the surrounding line
       box 16px further down. A native closed \`<details>\` renders no content at all, so the baseline
       falls back to the bottom edge. A zero-height line box restores it. */
  }
  .kol-details:not(.kol-details--open)::after {
    display: block;
    height: 0;
    content: "​";
  }
  .kol-details .kol-details__heading {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-details .kol-details__heading:visited {
    color: var(--color-blue-100);
  }
  .kol-details .kol-details__heading:focus {
    outline: none;
  }
  .kol-details .kol-details__heading .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details .kol-details__heading .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details .kol-details__heading:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-details .kol-details__heading:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-details .kol-details__heading:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-details .kol-details__heading {
    /* Interactive element under a variant modifier: \`& .kol-button__interactive-element\` after the button
       skeleton migration, or the modifier element itself when its DOM did not change. */
  }
  .kol-details .kol-details__heading--small {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-details .kol-details__heading {
    /* The focus ring on __text follows the interactive element: the class carrier itself
       when its DOM did not change, or its inner interactive element when the button skeleton
       migration moved the focusable element into a wrapper. */
  }
  .kol-details .kol-details__heading:focus .kol-details__heading__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-details__heading .kol-span__container {
    flex-direction: row-reverse;
  }
  .kol-details__heading .kol-span__label {
    border-bottom: 0;
  }
  .kol-details__heading {
    /* The predecessor's focus signal was the user agent ring of the real \`<button>\`: the link
       mixin's \`outline: none\` and its \`:focus\` colour and underline all sat on the
       non-focusable custom element and never reached it. \`<summary>\` is that same box and
       matches them now, so the ring is handed back and the two text effects are returned to
       their resting state. The mixin is included inside the block, so its rules carry a
       \`.kol-details\` ancestor step; the overrides need the same step to win on specificity. */
  }
  .kol-details .kol-details__heading:not([aria-disabled=true]):focus {
    color: var(--color-blue-100);
    outline: revert;
  }
  .kol-details .kol-details__heading:not([aria-disabled=true]):focus .kol-span__label {
    text-decoration: none;
  }
  .kol-details .kol-icon {
    --kol-icon-alternative: var(--small-chevron-down);
    transition: 200ms transform cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-details--open .kol-icon {
    transform: rotate(180deg);
  }
  .kol-details--disabled .kol-icon {
    color: var(--color-black-60);
  }
  .kol-details--disabled .kol-details__content {
    color: var(--color-black-70);
  }
}`,J=`@layer kol-theme-component {
  .kol-dialog .kol-button,
  .kol-modal .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-dialog .kol-button:focus-within, .kol-dialog .kol-button__interactive-element:focus,
  .kol-modal .kol-button:focus-within,
  .kol-modal .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-dialog .kol-button--destructive, .kol-dialog .kol-button--danger,
  .kol-modal .kol-button--destructive,
  .kol-modal .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-dialog .kol-button--primary,
  .kol-modal .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-dialog .kol-button--primary:active .kol-span::before,
  .kol-modal .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-dialog .kol-button--secondary,
  .kol-modal .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-dialog .kol-button--tertiary,
  .kol-modal .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-dialog .kol-button:has(:disabled),
  .kol-modal .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-dialog .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-dialog .kol-button:focus-within .kol-button__text::before,
  .kol-modal .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before,
  .kol-modal .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-dialog .kol-button__text,
  .kol-modal .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-dialog .kol-button__text::before,
  .kol-modal .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-dialog .kol-button__text.kol-span--hide-label,
  .kol-modal .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-dialog .kol-button__text:not(.kol-span--hide-label),
  .kol-modal .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-dialog .kol-button--hide-label .kol-dialog .kol-button__text .kol-span__label,
  .kol-dialog .kol-button--hide-label .kol-modal .kol-button__text .kol-span__label,
  .kol-modal .kol-button--hide-label .kol-dialog .kol-button__text .kol-span__label,
  .kol-modal .kol-button--hide-label .kol-modal .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-dialog .kol-button:focus-within .kol-dialog .kol-button__text,
  .kol-dialog .kol-button:focus-within .kol-modal .kol-button__text,
  .kol-modal .kol-button:focus-within .kol-dialog .kol-button__text,
  .kol-modal .kol-button:focus-within .kol-modal .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-dialog .kol-button .kol-span__container,
  .kol-modal .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-dialog .kol-button .kol-icon,
  .kol-modal .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-dialog .kol-button .badge-text-hint,
  .kol-modal .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-dialog .kol-button--inline, .kol-dialog .kol-button--inline .kol-span,
  .kol-modal .kol-button--inline,
  .kol-modal .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-dialog .kol-button--inline.kol-span--hide-label, .kol-dialog .kol-button--inline .kol-span.kol-span--hide-label,
  .kol-modal .kol-button--inline.kol-span--hide-label,
  .kol-modal .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-dialog .kol-button--inline .kol-icon, .kol-dialog .kol-button--inline .kol-span .kol-icon,
  .kol-modal .kol-button--inline .kol-icon,
  .kol-modal .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-dialog .kol-close-button .kol-button,
  .kol-modal .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-dialog .kol-card,
  .kol-modal .kol-card {
    background-color: var(--color-blue-100-06);
    border-radius: 4px;
    width: 100%;
    height: 100%;
    font-family: var(--font-family);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-dialog .kol-card__header,
  .kol-modal .kol-card__header {
    color: var(--color-dark-blue-100);
    display: flex;
    margin: 0;
    padding-top: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-start;
    font-size: calc(19.2 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-dialog .kol-card__content,
  .kol-modal .kol-card__content {
    color: var(--color-dark-blue-100);
    width: 100%;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(32 * 1rem / var(--kolibri-root-font-size, 16)) calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    overflow: hidden;
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1;
  }
  .kol-dialog .kol-card__close-button,
  .kol-modal .kol-card__close-button {
    padding-top: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
    align-self: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-dialog .kol-card__image,
  .kol-modal .kol-card__image {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }
  .kol-dialog .kol-card__link,
  .kol-modal .kol-card__link {
    text-decoration: none;
  }
  .kol-dialog .kol-card__link:focus,
  .kol-modal .kol-card__link:focus {
    outline: 0;
  }
  .kol-dialog .kol-card:has(.kol-dialog .kol-card__link:hover,
  .kol-modal .kol-card__link:hover), .kol-dialog .kol-card:has(.kol-dialog .kol-card__link:focus,
  .kol-modal .kol-card__link:focus),
  .kol-modal .kol-card:has(.kol-dialog .kol-card__link:hover,
  .kol-modal .kol-card__link:hover),
  .kol-modal .kol-card:has(.kol-dialog .kol-card__link:focus,
  .kol-modal .kol-card__link:focus) {
    background-color: var(--color-blue-100-09);
    box-shadow: inset 0 calc(-3 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 #2d6f9e;
  }
  .kol-dialog,
  .kol-modal {
    border-radius: 4px;
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 calc(24 * 1rem / var(--kolibri-root-font-size, 16)) calc(60 * 1rem / var(--kolibri-root-font-size, 16)) rgba(0, 0, 0, 0.3), 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) 0 rgba(0, 0, 0, 0.1);
  }
  .kol-dialog__card::backdrop,
  .kol-modal__card::backdrop {
    background-color: rgba(0, 0, 0, 0.3);
  }
  .kol-dialog__card .kol-card,
  .kol-modal__card .kol-card {
    background-color: var(--color-white-100);
  }
}`,$o=`@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-card {
    background-color: var(--color-blue-100-06);
    border-radius: 4px;
    width: 100%;
    height: 100%;
    font-family: var(--font-family);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-card__header {
    color: var(--color-dark-blue-100);
    display: flex;
    margin: 0;
    padding-top: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-start;
    font-size: calc(19.2 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-card__content {
    color: var(--color-dark-blue-100);
    width: 100%;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(32 * 1rem / var(--kolibri-root-font-size, 16)) calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    overflow: hidden;
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1;
  }
  .kol-card__close-button {
    padding-top: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
    align-self: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card__image {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }
  .kol-card__link {
    text-decoration: none;
  }
  .kol-card__link:focus {
    outline: 0;
  }
  .kol-card:has(.kol-card__link:hover), .kol-card:has(.kol-card__link:focus) {
    background-color: var(--color-blue-100-09);
    box-shadow: inset 0 calc(-3 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 #2d6f9e;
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
  .kol-drawer__wrapper .kol-card {
    background-color: var(--color-white-100);
    display: grid;
  }
  .kol-drawer__wrapper .kol-card__close-button .kol-button {
    outline-offset: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-drawer__dialog::backdrop {
    background-color: var(--color-black-100-30);
  }
}
@layer kol-theme-component {
  @keyframes slideInLeft {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(0);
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
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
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
  @keyframes slideInTop {
    from {
      transform: translateY(-100%);
    }
    to {
      transform: translateY(0);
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
  @keyframes slideInBottom {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
  @keyframes slideOutBottom {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(100%);
    }
  }
}`,Wo=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-alert__content ul {
    display: flex;
    margin: 0;
    gap: 8px;
    flex-direction: column;
    list-style-type: decimal;
  }
  .kol-alert__content ul .kol-link .kol-span__label {
    font-weight: bold;
  }
  .kol-alert__content ul {
    /* The list marker sat inside the anchor-as-root before the skeleton migration — it has
       to be attached to the anchor, otherwise it inherits the alert text colour. */
  }
  .kol-alert__content ul .kol-link__interactive-element::before {
    display: inline-block;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    content: "\\ea0e";
    font-family: desy-icons;
    font-weight: 900;
  }
}`,qo=`@layer kol-theme-component {
  .kol-headline {
    margin: 0;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-headline--h1 {
    font-size: calc(28 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-headline--h2 {
    font-size: calc(24.3 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-headline--h3 {
    font-size: calc(21.2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-headline--h4 {
    font-size: calc(18.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-headline--h5 {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-headline--h6 {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  @media (min-width: 768px) {
    .kol-headline--h1 {
      font-size: calc(33.184 * 1rem / var(--kolibri-root-font-size, 16));
    }
    .kol-headline--h2 {
      font-size: calc(27.648 * 1rem / var(--kolibri-root-font-size, 16));
    }
    .kol-headline--h3 {
      font-size: calc(23.04 * 1rem / var(--kolibri-root-font-size, 16));
    }
    .kol-headline--h4 {
      font-size: calc(19.2 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
}`,Po=`@charset "UTF-8";
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-field-control {
    margin: 0 0 calc(12 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-field-control__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-field-control__label .kol-button:focus-within, .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-field-control__label .kol-button--destructive, .kol-field-control__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-field-control__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-field-control__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-field-control__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-field-control__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-field-control__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-field-control__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-field-control__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button:focus-within .kol-field-control__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-field-control__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-field-control__label .kol-button--inline, .kol-field-control__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-field-control__label .kol-button--inline.kol-span--hide-label, .kol-field-control__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-field-control__label .kol-button--inline .kol-icon, .kol-field-control__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-field-control__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-field-control__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
  }
  .kol-field-control__hint {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--disabled .kol-input-radio__input {
    opacity: 0.5;
    background-color: var(--color-black-10);
    border-color: var(--color-black-60);
    cursor: not-allowed;
  }
  .kol-field-control--required .kol-field-control__label-text::after {
    padding-left: 0.125em;
  }
  .kol-field-control--required .kol-field-control__tooltip .span-label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    color: var(--color-dark-blue-100);
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-form-field--disabled .kol-form-field__input {
    outline: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
  }
  .kol-form-field__label-legend {
    margin-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__input {
    display: flex;
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
  }
  .kol-form-field__input--orientation-horizontal {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }
  .kol-form-field__msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --kol-checkbox-main-color: var(--color-blue-100);
  }
  .kol-form-field__msg {
    margin-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__input {
    gap: 0;
  }
  .kol-input-checkbox .kol-input {
    order: 1;
  }
  .kol-input-checkbox .kol-checkbox--disabled {
    opacity: 1;
  }
  .kol-input-checkbox .kol-field-control {
    min-height: unset;
    margin: 0;
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-checkbox .kol-field-control__input, .kol-input-checkbox .kol-field-control__label {
    min-height: unset;
    align-self: flex-start;
  }
  .kol-input-checkbox .kol-field-control .kol-checkbox {
    width: unset;
    min-width: 0;
    height: unset;
    min-height: 0;
  }
  .kol-input-checkbox .kol-field-control--error {
    --kol-checkbox-main-color: var(--color-red-100);
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input {
    background-color: var(--color-white-100);
    border-radius: var(--radius-m);
    position: relative;
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-checkbox-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input::before {
    display: block;
    position: absolute;
    inset: 0;
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input::after {
    display: flex;
    position: absolute;
    top: 2px;
    height: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    justify-content: center;
    content: "";
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input:checked, .kol-input-checkbox--variant-default .kol-checkbox .kol-input:indeterminate {
    background-color: var(--kol-checkbox-main-color);
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input:indeterminate::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7C2 6.30964 2.55964 5.75 3.25 5.75H10.75C11.4404 5.75 12 6.30964 12 7C12 7.69036 11.4404 8.25 10.75 8.25H3.25C2.55964 8.25 2 7.69036 2 7Z" fill="white"/></svg>');
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-input:checked::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.1536 3.08049C11.573 2.66108 12.266 2.66108 12.6854 3.08049C13.1049 3.49989 13.1049 4.19289 12.6854 4.6123L6.27675 11.021C6.07472 11.223 5.79492 11.3378 5.51084 11.3378C5.22676 11.3378 4.94696 11.223 4.74494 11.021L1.31456 7.59061C0.895148 7.17121 0.895148 6.47821 1.31456 6.0588C1.73396 5.63939 2.42696 5.63939 2.84637 6.0588L5.51084 8.72327L11.1536 3.08049Z" fill="white"/></svg>');
  }
  .kol-input-checkbox--variant-default .kol-checkbox .kol-icon {
    display: none;
  }
  .kol-input-checkbox--variant-switch .kol-checkbox .kol-icon {
    display: none;
  }
  .kol-input-checkbox--variant-switch .kol-input {
    background-color: var(--color-white-100);
    /* Visible with forced colors  */
    outline: transparent solid calc(1 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    display: block;
    position: relative;
    width: calc(30 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(18 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--kol-checkbox-main-color);
  }
  .kol-input-checkbox--variant-switch .kol-input:focus {
    border-radius: calc(10 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-checkbox--variant-switch .kol-input::before {
    background-color: transparent;
    border-radius: calc(10 * 1rem / var(--kolibri-root-font-size, 16));
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
    content: "";
  }
  .kol-input-checkbox--variant-switch .kol-input::after {
    background-color: var(--color-white-100);
    border-radius: 50%;
    position: absolute;
    top: -1px;
    left: -1px;
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
    border: 1px solid var(--kol-checkbox-main-color);
  }
  .kol-input-checkbox--variant-switch .kol-input:checked {
    background-color: var(--kol-checkbox-main-color);
  }
  .kol-input-checkbox--variant-switch .kol-input:checked::after {
    transform: translateX(1em);
  }
  .kol-input-checkbox--variant-switch .kol-input:indeterminate::after {
    transform: translateX(0.4em);
  }
  .kol-input-checkbox--variant-switch .kol-input:checked::before, .kol-input-checkbox--variant-switch .kol-input:indeterminate::before {
    transform: translateX(0);
  }
  .kol-input:not(:disabled, :checked, :indeterminate):hover {
    box-shadow: inset 0 0 0 1px var(--kol-checkbox-main-color);
  }
  .kol-input:not(:disabled, :checked, :indeterminate):hover::before {
    background-color: var(--color-blue-100-06);
  }
  .kol-input:not(:disabled):checked:hover, .kol-input:not(:disabled):indeterminate:hover, .kol-input:checked:focus, .kol-input:indeterminate:focus {
    border-color: var(--color-dark-blue-100);
  }
  .kol-input:not(:disabled):checked:hover::before, .kol-input:not(:disabled):indeterminate:hover::before, .kol-input:checked:focus::before, .kol-input:indeterminate:focus::before {
    background-color: var(--color-black-100-12);
  }
  .kol-input:focus {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
  }
  .kol-input:disabled {
    opacity: 1;
    --kol-checkbox-main-color: var(--color-black-60);
  }
}`,Go=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-input-color__input--color {
    background-color: var(--color-light);
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
}`,Vo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
  .kol-input {
    background-color: transparent;
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(42 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
}`,Ho=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
  .kol-input {
    background-color: transparent;
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(42 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
}`,Xo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-input {
    opacity: 0 !important;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    color: var(--color-blue-100);
    margin-left: calc(17 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-button .kol-button__interactive-element {
    padding-left: calc(48 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__container {
    position: relative;
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container .kol-button {
    color: var(--color-blue-100);
    display: flex;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
    white-space: nowrap;
    /* Box (min-size, padding, the divider border), the bold weight and centring belong to
       the interactive element: on the wrapper the a11y min-size layer still pins the inner
       button to 40px and grows the input-container row by 4px, Firefox pins
       \`font-weight: 400\` on the real button (beating the inherited 700 → thinner label), and
       the inner button — not the wrapper — is the flex context that centres the label. */
  }
  .kol-input-container .kol-button .kol-button__interactive-element {
    display: flex;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(17 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(17 * 1rem / var(--kolibri-root-font-size, 16));
    flex: 1;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container .kol-button__text {
    display: flex;
    place-items: center;
  }
  .kol-input-container .kol-button__text .kol-span__label {
    display: inline-flex;
  }
  .kol-input-container__container {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container__filename {
    color: var(--color-dark-blue-100);
  }
  .kol-input-container--is-dragover:not(.kol-input-container--disabled) .kol-button, .kol-input-container:not(.kol-input-container--disabled):hover .kol-button {
    background-color: var(--color-blue-100-06);
  }
  .kol-input-container--disabled .kol-input-container__filename {
    color: var(--color-black-60);
  }
  .kol-input-container--disabled .kol-button {
    opacity: 1;
    color: var(--color-black-60);
  }
}`,jo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
  .kol-input {
    background-color: transparent;
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(42 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
}`,Yo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
  .kol-input {
    background-color: transparent;
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(42 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
}`,Zo=`@charset "UTF-8";
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-field-control {
    margin: 0 0 calc(12 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-field-control__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-field-control__label .kol-button:focus-within, .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-field-control__label .kol-button--destructive, .kol-field-control__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-field-control__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-field-control__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-field-control__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-field-control__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-field-control__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-field-control__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-field-control__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button:focus-within .kol-field-control__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-field-control__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-field-control__label .kol-button--inline, .kol-field-control__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-field-control__label .kol-button--inline.kol-span--hide-label, .kol-field-control__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-field-control__label .kol-button--inline .kol-icon, .kol-field-control__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-field-control__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-field-control__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
  }
  .kol-field-control__hint {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--disabled .kol-input-radio__input {
    opacity: 0.5;
    background-color: var(--color-black-10);
    border-color: var(--color-black-60);
    cursor: not-allowed;
  }
  .kol-field-control--required .kol-field-control__label-text::after {
    padding-left: 0.125em;
  }
  .kol-field-control--required .kol-field-control__tooltip .span-label::after {
    padding-left: 0.125em;
  }
  .kol-form-field {
    color: var(--color-dark-blue-100);
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-form-field--disabled .kol-form-field__input {
    outline: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
  }
  .kol-form-field__label-legend {
    margin-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__input {
    display: flex;
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
  }
  .kol-form-field__input--orientation-horizontal {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }
  .kol-form-field__msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1;
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    --a11y-min-size: to-rem(24);
    --kol-radio-main-color: var(--color-blue-100);
    padding: 0;
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    flex-wrap: wrap;
    align-items: flex-start;
    border: 0;
  }
  .kol-form-field__input {
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input {
    background-color: var(--color-white-100);
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-radio-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input:focus {
    background-color: var(--color-blue-30);
    outline: var(--radius-s) solid var(--color-dark-blue-100);
    border: 1px solid var(--color-dark-blue-100);
    outline-offset: var(--radius-s);
  }
  .kol-input:not(:disabled, :checked):hover {
    background-color: var(--color-blue-30);
    box-shadow: inset 0 0 0 1px var(--kol-radio-main-color);
  }
  .kol-input:not(:disabled):checked:hover {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-input:checked {
    background-color: var(--color-white-100);
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-input:checked::before {
    display: none;
  }
  .kol-input:checked:focus {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-input-radio {
    min-width: 0;
    min-height: 0;
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input--disabled:checked {
    box-shadow: inset 0 0 0 4px var(--color-black-60);
  }
  .kol-field-control {
    margin: 0;
  }
  .kol-field-control--error .kol-input {
    --kol-radio-main-color: var(--color-red-100);
  }
}`,Jo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-input-range {
    --track-border-width: 1px;
    --track-border-color: var(--color-blue-100);
    --track-bg-color: var(--color-white-100);
    --thumb-outline-width: 0;
    height: 100%;
    align-content: center;
  }
  .kol-input-range__inputs-wrapper {
    gap: 1em;
  }
  .kol-input-range .kol-input-container {
    border-width: 0;
  }
  .kol-input-range .kol-input-container:not(:disabled):hover, .kol-input-range .kol-input-container:focus-within {
    --track-border-width: 2px;
    --track-border-color: var(--color-dark-blue-100);
    --track-bg-color: var(--color-blue-100-06);
    box-shadow: none;
    outline-width: 0;
    border-width: 0;
  }
  .kol-input-range .kol-input-container:focus-within {
    --thumb-outline-width: 1px;
    --track-bg-color: var(--color-blue-100-09);
  }
  .kol-input-range__input--range {
    background-color: var(--track-bg-color);
    border-radius: 3px;
    border: solid var(--track-border-width) var(--track-border-color);
  }
  .kol-input-range__input--range::-webkit-slider-thumb {
    background-color: var(--color-white-100);
    outline: solid var(--thumb-outline-width) var(--color-dark-blue-100);
    border: 1px solid var(--color-blue-100);
    outline-offset: 2px;
  }
  .kol-input-range__input--range.kol-input--disabled {
    border-color: var(--color-black-60);
  }
  .kol-input-range__input--range.kol-input--disabled::-webkit-slider-thumb {
    border-color: var(--color-black-60);
  }
}`,Qo=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
  .kol-input {
    background-color: transparent;
    height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: none;
  }
  .kol-input-container {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container__adornment {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container__adornment--start .kol-input-container__smart-button > .kol-icon {
    border-right: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button > .kol-icon {
    border-left: 1px solid var(--border-color);
  }
  .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--start:not(:empty)) .kol-input {
    padding-left: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end:not(:empty)) .kol-input {
    padding-right: calc(42 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__icon + .kol-input-container__smart-button) .kol-input, .kol-input-container:has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-input {
    padding-right: calc(80 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon {
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
  }
}`,Ko=`@layer kol-theme-component {
  .kol-link {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-link:focus-within, .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link--destructive, .kol-link--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-link--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-link--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-link--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-link--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-link:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-link:not(:has(:disabled), .kol-link--disabled):hover .kol-link__text::before, .kol-link:focus-within .kol-link__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-link__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link:focus-within .kol-link__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-link .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-link--inline, .kol-link--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-link--inline.kol-span--hide-label, .kol-link--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-link--inline .kol-icon, .kol-link--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-link {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
}`,Eo=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
}`,on=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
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
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-button {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-button {
    /* Interactive element under a variant modifier: \`& .kol-button__interactive-element\` after the button
       skeleton migration, or the modifier element itself when its DOM did not change. */
  }
  .kol-button--small {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-button {
    /* Firefox pins \`line-height: normal\` on the real button, beating the value inherited
       through the wrapper — restore it on the interactive element so the label box keeps
       its pre-migration height. */
  }
  .kol-button__interactive-element {
    line-height: 1.25;
  }
  .kol-button {
    /* The focus ring on __text follows the interactive element: the class carrier itself
       when its DOM did not change, or its inner interactive element when the button skeleton
       migration moved the focusable element into a wrapper. */
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-nav {
    --kol-nav-item-padding-left: -16;
  }
  .kol-nav__list {
    --kol-nav-nested-padding-left: calc(var(--kol-nav-item-padding-left) + 8);
  }
  .kol-nav__list-item {
    --kol-nav-item-padding-left: calc(var(--kol-nav-nested-padding-left) + 8);
  }
  .kol-nav__navigation {
    padding-bottom: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-nav__entry .kol-button,
  .kol-nav__entry .kol-link {
    display: block;
    height: calc(49 * 1rem / var(--kolibri-root-font-size, 16));
    border-bottom: 1px solid var(--color-dark-blue-100-16);
  }
  .kol-nav__entry .kol-button__text,
  .kol-nav__entry .kol-link__text {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(var(--kol-nav-item-padding-left) * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-nav__entry .kol-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover,
  .kol-nav__entry .kol-link:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover {
    box-shadow: inset 0 -1px 0 var(--color-blue-100);
    border-bottom-color: var(--color-blue-100);
  }
  .kol-nav__entry .kol-button:hover .kol-span__label,
  .kol-nav__entry .kol-button .kol-link__interactive-element:focus .kol-span__label,
  .kol-nav__entry .kol-button .kol-button__interactive-element:focus .kol-span__label,
  .kol-nav__entry .kol-link:hover .kol-span__label,
  .kol-nav__entry .kol-link .kol-link__interactive-element:focus .kol-span__label,
  .kol-nav__entry .kol-link .kol-button__interactive-element:focus .kol-span__label {
    text-decoration: none;
  }
  .kol-nav__entry .kol-link__interactive-element,
  .kol-nav__entry .kol-button__interactive-element {
    width: 100%;
    height: 100%;
  }
}`,nn=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-select {
    color: var(--color-dark-blue-100);
    background: var(--color-white-100);
    line-height: 1.5;
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    border: none;
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple]) {
    padding-right: calc(var(--a11y-min-size) + calc(7 * 1rem / var(--kolibri-root-font-size, 16)));
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-white-100);
    background-color: var(--color-blue-100);
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    padding-top: 1px;
    padding-bottom: 1px;
  }
  .kol-input-container:not(:has(select[multiple])) {
    padding-right: 1px;
    padding-left: 1px;
  }
  .kol-input-container:not(.kol-input-container--error):focus-within {
    --border-color: var(--color-dark-blue-100);
  }
  .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-blue-100);
    border-radius: 0 2px 2px 0;
    display: flex;
    position: absolute;
    top: -1px;
    right: -1px;
    bottom: -1px;
    width: var(--a11y-min-size);
    align-items: center;
    justify-content: center;
    content: var(--big-chevron-down);
    font-family: desy-icons;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    pointer-events: none;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-blue-100-06);
  }
  .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container--disabled .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container--disabled .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-black-60);
  }
  .kol-input-container__adornment {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__separator {
    color: var(--color-dark-blue-100);
  }
  .kol-pagination__separator::before {
    content: "...";
  }
  .kol-pagination .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-pagination .kol-button__text {
    min-width: unset !important;
    font-weight: 400;
  }
  .kol-pagination__button--selected.kol-button {
    --text-color: var(--color-black);
  }
  .kol-pagination .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-form-field-select .kol-input-container {
    --border-color: transparent;
    margin-top: 0;
  }
  .kol-pagination .kol-form-field-select .kol-input-container .kol-select {
    color: var(--color-blue-100);
  }
  .kol-pagination .kol-form-field-select .kol-input-container:hover .kol-select {
    text-decoration: underline;
  }
  .kol-pagination .kol-form-field-select .kol-form-field__label {
    font-weight: 400;
  }
}`,en=`@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
}`,tn=`@layer kol-theme-component {
  .kol-progress__bar {
    -moz-column-gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
         column-gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-progress__bar-value {
    margin-left: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-progress__bar-progress {
    fill: var(--color-blue-100);
  }
  .kol-progress__cycle-background {
    stroke: var(--color-blue-100);
  }
  .kol-progress__cycle-progress {
    stroke: var(--color-blue-100);
  }
}`,rn=`@layer kol-theme-component {
  .kol-quote {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--color-blue-30);
    border-radius: var(--radius-l);
    display: flex;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    flex-direction: column;
    border: var(--border-width-s) solid var(--color-blue-30);
  }
  .kol-quote__blockquote {
    margin: 0;
    padding-right: calc(50 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-quote__figcaption {
    align-self: flex-end;
  }
  .kol-quote__cite {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: normal;
  }
}`,ln=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-select {
    color: var(--color-dark-blue-100);
    background: var(--color-white-100);
    line-height: 1.5;
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    border: none;
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple]) {
    padding-right: calc(var(--a11y-min-size) + calc(7 * 1rem / var(--kolibri-root-font-size, 16)));
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-white-100);
    background-color: var(--color-blue-100);
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    padding-top: 1px;
    padding-bottom: 1px;
  }
  .kol-input-container:not(:has(select[multiple])) {
    padding-right: 1px;
    padding-left: 1px;
  }
  .kol-input-container:not(.kol-input-container--error):focus-within {
    --border-color: var(--color-dark-blue-100);
  }
  .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-blue-100);
    border-radius: 0 2px 2px 0;
    display: flex;
    position: absolute;
    top: -1px;
    right: -1px;
    bottom: -1px;
    width: var(--a11y-min-size);
    align-items: center;
    justify-content: center;
    content: var(--big-chevron-down);
    font-family: desy-icons;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    pointer-events: none;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-blue-100-06);
  }
  .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container--disabled .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container--disabled .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-black-60);
  }
  .kol-input-container__adornment {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,an=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-custom-suggestions-option {
    color: var(--color-dark-blue-100);
    display: flex;
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-custom-suggestions-option[aria-selected] {
    color: var(--color-blue-100);
  }
  .kol-custom-suggestions-option:focus {
    background: var(--color-blue-20);
    box-shadow: inset 3px 0 0 0 var(--color-blue-100);
    outline: 0;
  }
  .kol-custom-suggestions-option mark {
    background-color: transparent;
  }
  .kol-custom-suggestions-options-group {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.1);
    border-radius: 3px;
    max-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16) * 5 + 2 * 1rem / var(--kolibri-root-font-size, 16));
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--border-color);
  }
  .kol-custom-suggestions-toggle {
    color: var(--border-color);
    display: grid;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    flex: 0 0 var(--a11y-min-size);
    place-items: center;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 1px solid var(--border-color);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-custom-suggestions-toggle:focus {
    outline: 0;
  }
  .kol-input-container--error .kol-custom-suggestions-toggle:not(:disabled) {
    color: var(--color-blue-100);
  }
  .kol-custom-suggestions-toggle:not(:disabled):hover {
    background: var(--color-blue-100-06);
  }
  :host {
    font-family: var(--font-family);
  }
  .kol-single-select__group {
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-single-select__input {
    position: relative;
    padding: 0;
    flex-grow: 1;
    border: none;
  }
  .kol-single-select .kol-input-container {
    padding-right: 0;
  }
  .kol-single-select__delete.kol-button {
    min-width: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button (to \`--a11y-min-size\`, 40px on the
       surrounding input-container), and the wrapper never receives \`:focus\`. */
  }
  .kol-single-select__delete.kol-button .kol-button__interactive-element {
    min-width: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-single-select__delete.kol-button:hover {
    background-color: var(--color-blue-100-06);
  }
  .kol-single-select__delete.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    outline-offset: 2px;
  }
  .kol-single-select__delete {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,cn=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
}`,sn=`@charset "UTF-8";
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-button {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-button__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-button {
    /* Interactive element under a variant modifier: \`& .kol-button__interactive-element\` after the button
       skeleton migration, or the modifier element itself when its DOM did not change. */
  }
  .kol-button--small {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-button {
    /* Firefox pins \`line-height: normal\` on the real button, beating the value inherited
       through the wrapper — restore it on the interactive element so the label box keeps
       its pre-migration height. */
  }
  .kol-button__interactive-element {
    line-height: 1.25;
  }
  .kol-button {
    /* The focus ring on __text follows the interactive element: the class carrier itself
       when its DOM did not change, or its inner interactive element when the button skeleton
       migration moved the focusable element into a wrapper. */
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-popover__content {
    border: 0;
  }
  .kol-split-button__root {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-split-button__secondary-button .kol-button {
    min-width: 0;
    /* The a11y min-size layer still pins the inner button to \`--a11y-min-size\` — the
       min-width reset has to reach it too, otherwise the chevron button stays 44px wide
       (+20px, stealing width from the primary button and shifting its label). */
  }
  .kol-split-button__secondary-button .kol-button .kol-button__interactive-element {
    min-width: 0;
  }
}`,dn=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-table-settings {
    top: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings > .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table-settings__error-message {
    display: block;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__columns {
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__actions {
    display: flex;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    justify-content: flex-end;
    border-top: 0.0625em solid #b7bec4;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-select {
    color: var(--color-dark-blue-100);
    background: var(--color-white-100);
    line-height: 1.5;
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    border: none;
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple]) {
    padding-right: calc(var(--a11y-min-size) + calc(7 * 1rem / var(--kolibri-root-font-size, 16)));
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-white-100);
    background-color: var(--color-blue-100);
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    padding-top: 1px;
    padding-bottom: 1px;
  }
  .kol-input-container:not(:has(select[multiple])) {
    padding-right: 1px;
    padding-left: 1px;
  }
  .kol-input-container:not(.kol-input-container--error):focus-within {
    --border-color: var(--color-dark-blue-100);
  }
  .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-blue-100);
    border-radius: 0 2px 2px 0;
    display: flex;
    position: absolute;
    top: -1px;
    right: -1px;
    bottom: -1px;
    width: var(--a11y-min-size);
    align-items: center;
    justify-content: center;
    content: var(--big-chevron-down);
    font-family: desy-icons;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    pointer-events: none;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-blue-100-06);
  }
  .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container--disabled .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container--disabled .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-black-60);
  }
  .kol-input-container__adornment {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__separator {
    color: var(--color-dark-blue-100);
  }
  .kol-pagination__separator::before {
    content: "...";
  }
  .kol-pagination .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-pagination .kol-button__text {
    min-width: unset !important;
    font-weight: 400;
  }
  .kol-pagination__button--selected.kol-button {
    --text-color: var(--color-black);
  }
  .kol-pagination .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-form-field-select .kol-input-container {
    --border-color: transparent;
    margin-top: 0;
  }
  .kol-pagination .kol-form-field-select .kol-input-container .kol-select {
    color: var(--color-blue-100);
  }
  .kol-pagination .kol-form-field-select .kol-input-container:hover .kol-select {
    text-decoration: underline;
  }
  .kol-pagination .kol-form-field-select .kol-form-field__label {
    font-weight: 400;
  }
  .kol-table {
    --kol-table-line-color: var(--color-dark-blue-40);
    --kol-table-faded-bg-color: var(--color-dark-blue-20);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    overflow-x: auto;
    overflow-y: hidden;
    font-family: var(--font-family);
    line-height: 1.25;
    word-break: break-word;
  }
  .kol-table__table {
    border-radius: 6px;
    width: 100%;
    border-bottom-width: 0;
    border: 1px solid var(--kol-table-line-color);
    border-spacing: 0;
  }
  .kol-table__caption {
    color: #6c6c6c;
    min-height: calc(var(--a11y-min-size) + 2px);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
  }
  .kol-table__head-row {
    background-color: var(--kol-table-faded-bg-color);
    font-weight: 700;
  }
  .kol-table__cell {
    color: var(--color-dark-blue-100);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    border-bottom: 1px solid var(--kol-table-line-color);
  }
  .kol-table__cell--subtext {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
  }
  .kol-table__cell--header {
    font-weight: 700;
    transition: box-shadow 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell--header[data-sort] {
    padding: 0;
  }
  .kol-table__cell--header[data-sort] .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell--header[data-sort] .kol-button__text {
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell--header[data-sort]:hover {
    box-shadow: inset 0 -3px 0 var(--color-blue-100);
  }
  .kol-table__cell--header[data-sort][data-sort=sort-ASC], .kol-table__cell--header[data-sort][data-sort=sort-DESC] {
    box-shadow: inset 0 -3px 0 var(--color-blue-100);
  }
  .kol-table__cell--selection {
    --kol-table-selection-col-width: calc(77 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-table__cell-actions .kol-button:focus-within, .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-button--destructive, .kol-table__cell-actions .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-table__cell-actions .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-table__cell-actions .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-table__cell-actions .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-table__cell-actions .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-table__cell-actions .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell-actions .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-table__cell-actions .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button:focus-within .kol-table__cell-actions .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-table__cell-actions .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-table__cell-actions .kol-button--inline, .kol-table__cell-actions .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-table__cell-actions .kol-button--inline.kol-span--hide-label, .kol-table__cell-actions .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-table__cell-actions .kol-button--inline .kol-icon, .kol-table__cell-actions .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-table__cell-actions .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell-actions .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-table__cell-actions .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-table__cell-actions .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-table__cell-states {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__sort {
    display: flex;
    gap: 0;
  }
  .kol-table__sort-button {
    flex: 1;
  }
  .kol-table__spacer-line {
    display: none;
  }
  .kol-table__footer {
    background-color: var(--kol-table-faded-bg-color);
  }
  .kol-table__row--body {
    border-top: 1px solid var(--kol-table-line-color);
  }
  .kol-table .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__selection-input--checkbox {
    --kol-checkbox-main-color: var(--color-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-m);
    position: relative;
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-checkbox-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__selection-input--checkbox::before {
    display: block;
    position: absolute;
    inset: 0;
  }
  .kol-table__selection-input--checkbox::after {
    display: flex;
    position: absolute;
    top: 2px;
    height: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    justify-content: center;
    content: "";
  }
  .kol-table__selection-input--checkbox:checked, .kol-table__selection-input--checkbox:indeterminate {
    background-color: var(--kol-checkbox-main-color);
  }
  .kol-table__selection-input--checkbox:indeterminate::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7C2 6.30964 2.55964 5.75 3.25 5.75H10.75C11.4404 5.75 12 6.30964 12 7C12 7.69036 11.4404 8.25 10.75 8.25H3.25C2.55964 8.25 2 7.69036 2 7Z" fill="white"/></svg>');
  }
  .kol-table__selection-input--checkbox:checked::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.1536 3.08049C11.573 2.66108 12.266 2.66108 12.6854 3.08049C13.1049 3.49989 13.1049 4.19289 12.6854 4.6123L6.27675 11.021C6.07472 11.223 5.79492 11.3378 5.51084 11.3378C5.22676 11.3378 4.94696 11.223 4.74494 11.021L1.31456 7.59061C0.895148 7.17121 0.895148 6.47821 1.31456 6.0588C1.73396 5.63939 2.42696 5.63939 2.84637 6.0588L5.51084 8.72327L11.1536 3.08049Z" fill="white"/></svg>');
  }
  .kol-table__selection-input--checkbox:not(:disabled, :checked, :indeterminate):hover {
    box-shadow: inset 0 0 0 1px var(--kol-checkbox-main-color);
  }
  .kol-table__selection-input--checkbox:not(:disabled, :checked, :indeterminate):hover::before {
    background-color: var(--color-blue-100-06);
  }
  .kol-table__selection-input--checkbox:not(:disabled):checked:hover, .kol-table__selection-input--checkbox:not(:disabled):indeterminate:hover, .kol-table__selection-input--checkbox:checked:focus, .kol-table__selection-input--checkbox:indeterminate:focus {
    border-color: var(--color-dark-blue-100);
  }
  .kol-table__selection-input--checkbox:not(:disabled):checked:hover::before, .kol-table__selection-input--checkbox:not(:disabled):indeterminate:hover::before, .kol-table__selection-input--checkbox:checked:focus::before, .kol-table__selection-input--checkbox:indeterminate:focus::before {
    background-color: var(--color-black-100-12);
  }
  .kol-table__selection-input--checkbox:focus {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
  }
  .kol-table__selection-input--checkbox:disabled {
    opacity: 1;
    --kol-checkbox-main-color: var(--color-black-60);
  }
  .kol-table__selection-input--radio {
    --kol-radio-main-color: var(--color-blue-100);
    background-color: var(--color-white-100);
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-radio-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__selection-input--radio:focus {
    background-color: var(--color-blue-30);
    outline: var(--radius-s) solid var(--color-dark-blue-100);
    border: 1px solid var(--color-dark-blue-100);
    outline-offset: var(--radius-s);
  }
  .kol-table__selection-input--radio:not(:disabled, :checked):hover {
    background-color: var(--color-blue-30);
    box-shadow: inset 0 0 0 1px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:not(:disabled):checked:hover {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:checked {
    background-color: var(--color-white-100);
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:checked::before {
    display: none;
  }
  .kol-table__selection-input--radio:checked:focus {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-icon {
    display: none;
  }
  .kol-table-stateful__pagination {
    font-family: var(--font-family);
    line-height: var(--line-height);
    word-break: break-word;
  }
}`,bn=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
/*
 * Interactive link styles. With $anchor-scoped (default) they attach to the inner
 * kol-link__interactive-element of the skeleton DOM. Otherwise they attach to the class carrier — either
 * the class carrier itself when it is still the interactive element ($interactive-suffix null,
 * e.g. the details heading button, whose DOM did not change), or its inner
 * BLOCK__SUFFIX element when the button skeleton migration moved the interactive element into a
 * wrapper ($interactive-suffix 'button', e.g. kol-button in button-link / nav / split-button).
 */
@layer kol-theme-component {
  .kol-table-settings {
    top: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings > .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table-settings__error-message {
    display: block;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__columns {
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table-settings__actions {
    display: flex;
    margin-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    padding-top: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    justify-content: flex-end;
    border-top: 0.0625em solid #b7bec4;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-select {
    color: var(--color-dark-blue-100);
    background: var(--color-white-100);
    line-height: 1.5;
    -webkit-appearance: none;
       -moz-appearance: none;
            appearance: none;
    border: none;
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple]) {
    padding-right: calc(var(--a11y-min-size) + calc(7 * 1rem / var(--kolibri-root-font-size, 16)));
    padding-left: calc(7 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-white-100);
    background-color: var(--color-blue-100);
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    padding-top: 1px;
    padding-bottom: 1px;
  }
  .kol-input-container:not(:has(select[multiple])) {
    padding-right: 1px;
    padding-left: 1px;
  }
  .kol-input-container:not(.kol-input-container--error):focus-within {
    --border-color: var(--color-dark-blue-100);
  }
  .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-blue-100);
    border-radius: 0 2px 2px 0;
    display: flex;
    position: absolute;
    top: -1px;
    right: -1px;
    bottom: -1px;
    width: var(--a11y-min-size);
    align-items: center;
    justify-content: center;
    content: var(--big-chevron-down);
    font-family: desy-icons;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    pointer-events: none;
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):hover .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-blue-100-06);
  }
  .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container:not(.kol-input-container--disabled):focus-within .kol-input-container__container:not(:has(select[multiple]))::after {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container--disabled .kol-input-container__container:has(select[multiple][size="1"])::after, .kol-input-container--disabled .kol-input-container__container:not(:has(select[multiple]))::after {
    color: var(--color-black-60);
  }
  .kol-input-container__adornment {
    height: calc(34 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__separator {
    color: var(--color-dark-blue-100);
  }
  .kol-pagination__separator::before {
    content: "...";
  }
  .kol-pagination .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-pagination .kol-button__text {
    min-width: unset !important;
    font-weight: 400;
  }
  .kol-pagination__button--selected.kol-button {
    --text-color: var(--color-black);
  }
  .kol-pagination .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-form-field-select .kol-input-container {
    --border-color: transparent;
    margin-top: 0;
  }
  .kol-pagination .kol-form-field-select .kol-input-container .kol-select {
    color: var(--color-blue-100);
  }
  .kol-pagination .kol-form-field-select .kol-input-container:hover .kol-select {
    text-decoration: underline;
  }
  .kol-pagination .kol-form-field-select .kol-form-field__label {
    font-weight: 400;
  }
  .kol-table {
    --kol-table-line-color: var(--color-dark-blue-40);
    --kol-table-faded-bg-color: var(--color-dark-blue-20);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    overflow-x: auto;
    overflow-y: hidden;
    font-family: var(--font-family);
    line-height: 1.25;
    word-break: break-word;
  }
  .kol-table__table {
    border-radius: 6px;
    width: 100%;
    border-bottom-width: 0;
    border: 1px solid var(--kol-table-line-color);
    border-spacing: 0;
  }
  .kol-table__caption {
    color: #6c6c6c;
    min-height: calc(var(--a11y-min-size) + 2px);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
  }
  .kol-table__head-row {
    background-color: var(--kol-table-faded-bg-color);
    font-weight: 700;
  }
  .kol-table__cell {
    color: var(--color-dark-blue-100);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    border-bottom: 1px solid var(--kol-table-line-color);
  }
  .kol-table__cell--subtext {
    color: var(--color-black-70);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
  }
  .kol-table__cell--header {
    font-weight: 700;
    transition: box-shadow 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell--header[data-sort] {
    padding: 0;
  }
  .kol-table__cell--header[data-sort] .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell--header[data-sort] .kol-button__text {
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell--header[data-sort]:hover {
    box-shadow: inset 0 -3px 0 var(--color-blue-100);
  }
  .kol-table__cell--header[data-sort][data-sort=sort-ASC], .kol-table__cell--header[data-sort][data-sort=sort-DESC] {
    box-shadow: inset 0 -3px 0 var(--color-blue-100);
  }
  .kol-table__cell--selection {
    --kol-table-selection-col-width: calc(77 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-table__cell-actions .kol-button:focus-within, .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-button--destructive, .kol-table__cell-actions .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-table__cell-actions .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-table__cell-actions .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-table__cell-actions .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-table__cell-actions .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-table__cell-actions .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell-actions .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-table__cell-actions .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button:focus-within .kol-table__cell-actions .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-table__cell-actions .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-table__cell-actions .kol-button--inline, .kol-table__cell-actions .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-table__cell-actions .kol-button--inline.kol-span--hide-label, .kol-table__cell-actions .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-table__cell-actions .kol-button--inline .kol-icon, .kol-table__cell-actions .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-table__cell-actions .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-table__cell-actions .kol-link {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
    font-style: var(--font-family);
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    /* Selector for the interactive element relative to the current parent. */
    color: var(--color-blue-100);
    text-decoration-line: none;
    transition: color var(--transition);
    transition: 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__cell-actions .kol-link__interactive-element:visited {
    color: var(--color-blue-100);
  }
  .kol-table__cell-actions .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-link__interactive-element:has(.kol-icon) .kol-span__label {
    text-decoration: none;
  }
  .kol-table__cell-actions .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) {
    color: var(--color-dark-blue-100);
  }
  .kol-table__cell-actions .kol-link__interactive-element:not([aria-disabled=true]):is(:focus, :hover, :active) .kol-span__label {
    text-decoration: underline;
  }
  .kol-link--small .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-black-70);
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-link__interactive-element:focus .kol-table__cell-actions .kol-link__text {
    outline: 2px solid var(--color-dark-blue-100);
    border-radius: var(--radius-s);
    outline-offset: 4px;
  }
  .kol-table__cell-states {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__sort {
    display: flex;
    gap: 0;
  }
  .kol-table__sort-button {
    flex: 1;
  }
  .kol-table__spacer-line {
    display: none;
  }
  .kol-table__footer {
    background-color: var(--kol-table-faded-bg-color);
  }
  .kol-table__row--body {
    border-top: 1px solid var(--kol-table-line-color);
  }
  .kol-table .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__selection-input--checkbox {
    --kol-checkbox-main-color: var(--color-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-m);
    position: relative;
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-checkbox-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__selection-input--checkbox::before {
    display: block;
    position: absolute;
    inset: 0;
  }
  .kol-table__selection-input--checkbox::after {
    display: flex;
    position: absolute;
    top: 2px;
    height: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: center;
    justify-content: center;
    content: "";
  }
  .kol-table__selection-input--checkbox:checked, .kol-table__selection-input--checkbox:indeterminate {
    background-color: var(--kol-checkbox-main-color);
  }
  .kol-table__selection-input--checkbox:indeterminate::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7C2 6.30964 2.55964 5.75 3.25 5.75H10.75C11.4404 5.75 12 6.30964 12 7C12 7.69036 11.4404 8.25 10.75 8.25H3.25C2.55964 8.25 2 7.69036 2 7Z" fill="white"/></svg>');
  }
  .kol-table__selection-input--checkbox:checked::after {
    content: url('data:image/svg+xml; utf8, <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.1536 3.08049C11.573 2.66108 12.266 2.66108 12.6854 3.08049C13.1049 3.49989 13.1049 4.19289 12.6854 4.6123L6.27675 11.021C6.07472 11.223 5.79492 11.3378 5.51084 11.3378C5.22676 11.3378 4.94696 11.223 4.74494 11.021L1.31456 7.59061C0.895148 7.17121 0.895148 6.47821 1.31456 6.0588C1.73396 5.63939 2.42696 5.63939 2.84637 6.0588L5.51084 8.72327L11.1536 3.08049Z" fill="white"/></svg>');
  }
  .kol-table__selection-input--checkbox:not(:disabled, :checked, :indeterminate):hover {
    box-shadow: inset 0 0 0 1px var(--kol-checkbox-main-color);
  }
  .kol-table__selection-input--checkbox:not(:disabled, :checked, :indeterminate):hover::before {
    background-color: var(--color-blue-100-06);
  }
  .kol-table__selection-input--checkbox:not(:disabled):checked:hover, .kol-table__selection-input--checkbox:not(:disabled):indeterminate:hover, .kol-table__selection-input--checkbox:checked:focus, .kol-table__selection-input--checkbox:indeterminate:focus {
    border-color: var(--color-dark-blue-100);
  }
  .kol-table__selection-input--checkbox:not(:disabled):checked:hover::before, .kol-table__selection-input--checkbox:not(:disabled):indeterminate:hover::before, .kol-table__selection-input--checkbox:checked:focus::before, .kol-table__selection-input--checkbox:indeterminate:focus::before {
    background-color: var(--color-black-100-12);
  }
  .kol-table__selection-input--checkbox:focus {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
  }
  .kol-table__selection-input--checkbox:disabled {
    opacity: 1;
    --kol-checkbox-main-color: var(--color-black-60);
  }
  .kol-table__selection-input--radio {
    --kol-radio-main-color: var(--color-blue-100);
    background-color: var(--color-white-100);
    width: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: 0;
    height: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: 0;
    margin: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--kol-radio-main-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-table__selection-input--radio:focus {
    background-color: var(--color-blue-30);
    outline: var(--radius-s) solid var(--color-dark-blue-100);
    border: 1px solid var(--color-dark-blue-100);
    outline-offset: var(--radius-s);
  }
  .kol-table__selection-input--radio:not(:disabled, :checked):hover {
    background-color: var(--color-blue-30);
    box-shadow: inset 0 0 0 1px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:not(:disabled):checked:hover {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:checked {
    background-color: var(--color-white-100);
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-input--radio:checked::before {
    display: none;
  }
  .kol-table__selection-input--radio:checked:focus {
    box-shadow: inset 0 0 0 4px var(--kol-radio-main-color);
  }
  .kol-table__selection-icon {
    display: none;
  }
}`,kn=`@charset "UTF-8";
@layer kol-theme-component {
  .kol-tabs {
    --kol-tabs-sticky-top: 0;
    --kol-tabs-sticky-bottom: auto;
    font-family: var(--font-family);
  }
  .kol-tabs__button-group {
    display: flex;
    position: relative;
    margin-bottom: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    gap: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs__button-group::before {
    background-color: var(--color-dark-blue-40);
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 3px;
    content: "";
  }
  .kol-tabs__tablist {
    display: flex;
    gap: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs--sticky .kol-tabs__button-group {
    background-color: var(--color-white-100);
    position: sticky;
    top: var(--kol-tabs-sticky-top);
    bottom: var(--kol-tabs-sticky-bottom);
    height: -moz-min-content;
    height: min-content;
    align-items: start;
  }
  .kol-tabs--align-bottom {
    --kol-tabs-sticky-top: auto;
    --kol-tabs-sticky-bottom: 0;
  }
  .kol-tabs .kol-button {
    color: var(--color-blue-100);
    background: transparent;
    display: flex;
    position: relative;
    min-width: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: stretch;
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* Box (padding, min-size, border), line-height and the focus state belong to the
       interactive element: on the wrapper the padding would stack on top of the inner
       button's a11y min-size (+20px per tab), Firefox pins \`line-height: normal\` on the
       real button (beating any inherited value → +1px label box), and the wrapper never
       receives \`:focus-visible\`. */
  }
  .kol-tabs .kol-button .kol-button__interactive-element {
    display: flex;
    min-width: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    flex: 1;
    align-items: center;
    justify-content: center;
    line-height: 1.25;
    border: none;
  }
  .kol-tabs .kol-button.selected {
    color: var(--color-blue-100);
    box-shadow: inset 0 -3px 0 var(--color-blue-100);
    border-bottom-color: var(--color-white-100);
  }
  .kol-tabs .kol-button {
    /* \`:not(:disabled)\` would always be true on the wrapper — ask the button inside it. */
  }
  .kol-tabs .kol-button:hover:not(:has(:disabled)) {
    color: var(--color-dark-blue-100);
    box-shadow: inset 0 -3px 0 var(--color-dark-blue-100);
  }
  .kol-tabs .kol-button .kol-button__interactive-element:focus-visible {
    color: var(--color-dark-blue-100);
    box-shadow: inset 0 -3px 0 var(--color-dark-blue-100);
    outline-offset: 2px;
  }
  .kol-tabs__content {
    padding-top: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-span__container {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,un=`@charset "UTF-8";
@layer kol-theme-component {
  :host {
    font-family: var(--font-family);
  }
  .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-span .badge-text-hint {
    margin-left: 0.25em;
  }
  .kol-alert__closer {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-alert__closer:focus-within, .kol-alert__closer__interactive-element:focus {
    outline: none;
  }
  .kol-alert__closer--destructive, .kol-alert__closer--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-alert__closer--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-alert__closer--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-alert__closer--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert__closer:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-alert__closer:not(:has(:disabled), .kol-alert__closer--disabled):hover .kol-alert__closer__text::before, .kol-alert__closer:focus-within .kol-alert__closer__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-alert__closer__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-alert__closer__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-alert__closer__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer--hide-label .kol-alert__closer__text .kol-span__label {
    display: none;
  }
  .kol-alert__closer:focus-within .kol-alert__closer__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-alert__closer .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert__closer .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-alert__closer--inline, .kol-alert__closer--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-alert__closer--inline.kol-span--hide-label, .kol-alert__closer--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-alert__closer--inline .kol-icon, .kol-alert__closer--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-alert__closer {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-alert {
    --alert-msg-text-color: var(--alert-accent-color);
    color: var(--color-dark-blue-100);
    background: var(--alert-background-color, #fdfefe);
    position: relative;
    font-family: var(--font-family);
    line-height: 1.25;
  }
  .kol-alert--variant-card {
    box-shadow: inset calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 var(--alert-accent-color);
    border-radius: var(--radius-l);
    max-width: calc(480 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    grid-template-areas: "icon heading close" "icon content content";
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: min-content min-content;
    border: var(--border-width-s) solid var(--alert-accent-color);
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) {
    grid-template-areas: "icon content close";
    grid-template-rows: min-content;
  }
  .kol-alert--variant-card:not(:has(.kol-alert__heading)) .kol-alert__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card:not(:has(.kol-alert__closer)) {
    padding-right: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__heading,
  .kol-alert--variant-card .kol-alert__icon {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-card .kol-alert__closer {
    align-items: flex-start;
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    color: var(--alert-msg-text-color);
    display: block;
  }
  .kol-alert--variant-msg:has(.kol-alert__closer) {
    padding-right: calc(26 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg:has(.kol-alert__icon) {
    padding-left: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg {
    /* The closer renders ButtonFC directly: \`.kol-alert__closer\` and \`kol-button\` sit on the
       same element, so the former \`.kol-button\` box rules now target the closer itself. The
       closer used to inherit \`color\` from \`.kol-alert--variant-msg\` (line above); now that
       \`kol-button\` sits on the same element, \`.kol-close-button:is(.kol-button--normal)\` in
       button.scss sets \`--text-color\` directly on it, which wins over the inherited \`color\`
       at \`.kol-button__text { color: var(--text-color) }\` — both are 2-class selectors, so
       whichever comes later in the compiled stylesheet wins regardless of intent. Re-declare
       \`--text-color\` here (3-class, \`&.kol-button\`) so the accent color wins deterministically. */
  }
  .kol-alert--variant-msg .kol-alert__closer.kol-button {
    --text-color: var(--alert-msg-text-color);
  }
  .kol-alert--variant-msg .kol-alert__closer {
    position: absolute;
    /* \`top\` used to resolve via the element's static position (no explicit \`top\`). With
       a block-display closer that always resolved to 0; the \`display: flex\` ButtonFC
       root resolves its static position differently when preceded by a heading (it
       lands 20px down, matching the heading's height) — pin it explicitly instead of
       relying on the static-position calculation. */
    top: 0;
    right: 0;
    width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    /* The a11y min-size layer still pins the inner button — the 20px closer box has
       to be replicated on the interactive element too. */
  }
  .kol-alert--variant-msg .kol-alert__closer .kol-button__interactive-element {
    min-width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__heading,
  .kol-alert--variant-msg .kol-alert__content {
    display: inline;
    margin-right: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    display: flex;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    align-items: center;
  }
  .kol-alert--variant-msg.kol-alert--type-default {
    padding-left: 0;
  }
  .kol-alert__closer {
    --kol-icon-alternative: '\\ea2a';
  }
  .kol-alert--type-default {
    --alert-accent-color: var(--color-blue-30);
    --alert-background-color: #fcfdfe;
    --alert-msg-text-color: var(--color-dark-blue-100);
  }
  .kol-alert--type-error {
    --alert-accent-color: var(--color-red-100);
  }
  .kol-alert--type-error.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea3a';
  }
  .kol-alert--type-info {
    --alert-accent-color: var(--color-blue-100);
  }
  .kol-alert--type-info.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea51';
  }
  .kol-alert--type-success {
    --alert-accent-color: var(--color-green-100);
  }
  .kol-alert--type-success.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea19';
  }
  .kol-alert--type-warning {
    --alert-accent-color: var(--color-yellow-100);
  }
  .kol-alert--type-warning.kol-alert--variant-msg {
    --kol-icon-alternative: '\\ea03';
  }
  .kol-alert__heading {
    margin: 0;
  }
  .kol-alert__icon {
    color: var(--alert-accent-color);
  }
  .kol-alert--variant-card .kol-alert__icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert--variant-msg .kol-alert__icon::before {
    content: var(--kol-icon-alternative);
  }
  .kol-alert--type-default .kol-alert__icon {
    display: none;
  }
  .kol-form-field__label .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-form-field__label .kol-button:focus-within, .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-form-field__label .kol-button--destructive, .kol-form-field__label .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-form-field__label .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-form-field__label .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-form-field__label .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-form-field__label .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-form-field__label .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-form-field__label .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-form-field__label .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button:focus-within .kol-form-field__label .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-form-field__label .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-form-field__label .kol-button--inline, .kol-form-field__label .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-form-field__label .kol-button--inline.kol-span--hide-label, .kol-form-field__label .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-form-field__label .kol-button--inline .kol-icon, .kol-form-field__label .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-form-field__label .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-form-field__label {
    color: var(--color-dark-blue-100);
    display: flex;
    margin-bottom: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    align-items: flex-end;
    font-weight: 700;
    line-height: 1.25;
  }
  .kol-form-field--read-only .kol-form-field__label {
    color: var(--color-black-70);
  }
  .kol-form-field--disabled .kol-form-field__label {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-form-field__label__read-only {
    display: none;
  }
  .kol-form-field__msg {
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__hint {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field__counter {
    color: var(--color-black-70);
    margin-top: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: 400;
    line-height: 1.25;
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-input {
    color: var(--color-dark-blue-100);
    font-weight: 400;
    border: none;
  }
  .kol-input--readonly {
    color: var(--color-black-70);
  }
  .kol-input:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-input:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-input:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-input:focus {
    outline: none;
  }
  .kol-input-container {
    background: var(--color-white-100);
  }
  .kol-input-container__adornment .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    --a11y-min-size: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    --border-color: var(--color-blue-100);
    border-radius: 3px;
    min-height: 0;
    padding: 0 calc(7 * 1rem / var(--kolibri-root-font-size, 16));
    border: 1px solid var(--border-color);
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-input-container:has(.kol-input-container__smart-button) {
    padding-right: 0;
  }
  .kol-input-container--error {
    --border-color: var(--color-red-100);
  }
  .kol-input-container--disabled {
    --border-color: var(--color-black-60);
    background-color: var(--color-black-10);
  }
  .kol-input-container:has(.kol-input--readonly) {
    background-color: var(--color-black-10);
    border: 2px solid var(--color-black-70);
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    box-shadow: inset 0 0 0 1px var(--border-color);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus, .kol-select:focus-visible) {
    outline: var(--color-dark-blue-100) solid 2px;
    border-color: var(--border-color);
    outline-offset: 2px;
  }
  .kol-input-container__smart-button {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button {
    color: var(--color-blue-100);
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
    /* The root never receives \`:disabled\` or \`:focus\`, and the a11y min-size layer still pins
       the inner button to \`--a11y-min-size\` (40px on the container) — replicate the smaller
       smart-button box and the state styling on the interactive element. */
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element {
    min-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
    min-height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container__smart-button.kol-button:has(:disabled) {
    display: none;
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:not(:disabled):hover {
    background: var(--color-dark-blue-100-06);
  }
  .kol-input-container__smart-button.kol-button .kol-button__interactive-element:focus {
    background: var(--color-dark-blue-100-06);
    outline: var(--color-dark-blue-100) solid 2px;
    border-radius: 3px;
    outline-offset: 2px;
  }
}
@layer kol-theme-component {
  .kol-textarea {
    color: var(--color-dark-blue-100);
    background: transparent;
    display: block;
    padding: calc(7 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    font-weight: 400;
    border: none;
  }
  .kol-textarea--readonly {
    color: var(--color-black-70);
  }
  .kol-textarea:disabled {
    opacity: 1;
    color: var(--color-black-60);
  }
  .kol-textarea:disabled::-moz-placeholder {
    color: var(--color-black-60);
  }
  .kol-textarea:disabled::placeholder {
    color: var(--color-black-60);
  }
  .kol-textarea:focus {
    outline: none;
  }
}`,fn=`@layer kol-theme-component {
  .kol-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-button:focus-within, .kol-button__interactive-element:focus {
    outline: none;
  }
  .kol-button--destructive, .kol-button--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-button--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-button--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-button--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-button--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-button:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-button:not(:has(:disabled), .kol-button--disabled):hover .kol-button__text::before, .kol-button:focus-within .kol-button__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-button__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-button__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button:focus-within .kol-button__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-button .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-button--inline, .kol-button--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-button--inline.kol-span--hide-label, .kol-button--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-button--inline .kol-icon, .kol-button--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-button {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-link {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    --button-main-color: var(--color-blue-100);
    --button-hover-color: var(--color-blue-100-06);
    --text-background-color: transparent;
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
    font-family: var(--font-family);
    /* The skeleton DOM moves the focusable element into the wrapper. Suppress the UA focus
       ring on the real control; the theme ring is drawn on \`__text\` via the \`:focus-within\` rule
       further down. */
  }
  .kol-link:focus-within, .kol-link__interactive-element:focus {
    outline: none;
  }
  .kol-link--destructive, .kol-link--danger {
    --button-main-color: var(--color-red-100);
    --button-hover-color: var(--color-red-100-06);
  }
  .kol-link--primary {
    --text-background-color: var(--button-main-color);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--color-white-100);
    --button-hover-color: var(--color-black-100-12);
  }
  .kol-link--primary:active .kol-span::before {
    background-color: var(--color-black-100-24);
  }
  .kol-link--secondary {
    --text-background-color: var(--color-white-100);
    --text-border-color: var(--button-main-color);
    --text-border-width: var(--border-width-m);
    --text-color: var(--button-main-color);
  }
  .kol-link--tertiary {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-link:has(:disabled) {
    opacity: 1;
    --button-main-color: var(--color-black-60);
  }
  .kol-link:not(:has(:disabled), .kol-link--disabled):hover .kol-link__text::before, .kol-link:focus-within .kol-link__text::before {
    background-color: var(--button-hover-color);
  }
  .kol-link__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    border-color: var(--text-border-color);
    border-style: solid;
    border-radius: var(--radius-m);
    position: relative;
    min-height: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: var(--text-border-width, var(--border-width-m));
    font-weight: 700;
    transition: all 80ms cubic-bezier(0.65, 0, 0.35, 1);
  }
  .kol-link__text::before {
    position: absolute;
    inset: 0;
    content: "";
  }
  .kol-link__text.kol-span--hide-label {
    width: auto;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link__text:not(.kol-span--hide-label) {
    min-width: calc(120 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link:focus-within .kol-link__text {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
    position: relative;
  }
  .kol-link .kol-span__container {
    position: relative;
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link .kol-icon {
    font-size: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link .badge-text-hint {
    color: var(--color-dark-blue-100);
    background-color: var(--color-dark-blue-100-09);
    border-radius: var(--radius-m);
    padding: 0 0.3em;
  }
  .kol-link--inline, .kol-link--inline .kol-span {
    min-width: 0;
    min-height: 0;
  }
  .kol-link--inline.kol-span--hide-label, .kol-link--inline .kol-span.kol-span--hide-label {
    padding: 0;
  }
  .kol-link--inline .kol-icon, .kol-link--inline .kol-span .kol-icon {
    font-size: inherit;
  }
  .kol-close-button .kol-link {
    --text-background-color: transparent;
    --text-border-width: var(--border-width-none);
    --text-color: var(--button-main-color);
  }
  .kol-toolbar {
    background-color: var(--color-white-100);
    border-radius: 3px;
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    border: 1px solid var(--color-blue-100);
  }
  .kol-toolbar .kol-link,
  .kol-toolbar .kol-button {
    min-height: var(--a11y-min-size);
  }
  .kol-toolbar .kol-link__text,
  .kol-toolbar .kol-button__text {
    border: 0;
  }
  .kol-toolbar hr {
    border: 1px solid var(--color-blue-100);
  }
  .kol-toolbar:focus-within {
    outline-color: var(--color-blue-100);
    outline-offset: 0;
  }
  .kol-toolbar--orientation-vertical {
    padding: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-toolbar--orientation-horizontal {
    padding: 0;
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,vn=`@layer kol-theme-component {
  .kol-tree-item__children {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,mn=`@layer kol-theme-component {
  .kol-tree__treeview-navigation {
    border-radius: var(--border-radius);
    border: calc(2 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-tree:focus-within .kol-tree__treeview-navigation {
    border-color: var(--color-primary);
  }
}`,_n=`@layer kol-theme-component {
  .kol-badge {
    --kol-badge-border-radius: 25px;
    border-radius: var(--kol-badge-border-radius);
    display: flex;
    width: -moz-fit-content;
    width: fit-content;
    align-items: center;
    justify-content: flex-start;
    font-family: var(--font-family);
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.25;
  }
  .kol-badge--has-smart-button {
    --a11y-min-size: calc(36 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-badge__label {
    border-radius: var(--kol-badge-border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-badge__label .kol-span__container {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-badge__label {
    color: var(--color-dark-blue-100);
    background-color: #eff9ff;
    box-shadow: inset 0 0 0 1px #2eaeff;
  }
}`,hn=`@charset "UTF-8";
@font-face {
  font-family: "desy-icons";
  src: url("desy-icons.eot?t=1771420665219"); /* IE9*/
  src: url("desy-icons.eot?t=1771420665219#iefix") format("embedded-opentype"), url("desy-icons.woff2?t=1771420665219") format("woff2"), url("desy-icons.woff?t=1771420665219") format("woff"), url("desy-icons.ttf?t=1771420665219") format("truetype"), url("desy-icons.svg?t=1771420665219") format("svg");
}
[class^=desy-], [class*=" desy-"] {
  font-family: "desy-icons" !important;
  font-size: undefined;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.desy-accessibility-a11y::before {
  content: "\\ea01";
}

.desy-add::before {
  content: "\\ea02";
}

.desy-alert-circle-filled::before {
  content: "\\ea03";
}

.desy-alert-circle::before {
  content: "\\ea04";
}

.desy-alert-triangle-filled::before {
  content: "\\ea05";
}

.desy-alert-triangle::before {
  content: "\\ea06";
}

.desy-alert::before {
  content: "\\ea07";
}

.desy-announcement::before {
  content: "\\ea08";
}

.desy-arrow-change::before {
  content: "\\ea09";
}

.desy-arrow-down::before {
  content: "\\ea0a";
}

.desy-arrow-left::before {
  content: "\\ea0b";
}

.desy-arrow-reset::before {
  content: "\\ea0c";
}

.desy-arrow-right::before {
  content: "\\ea0d";
}

.desy-arrow-small-down::before {
  content: "\\ea0e";
}

.desy-arrow-small-left::before {
  content: "\\ea0f";
}

.desy-arrow-small-right::before {
  content: "\\ea10";
}

.desy-arrow-small-up::before {
  content: "\\ea11";
}

.desy-arrow-up::before {
  content: "\\ea12";
}

.desy-backward::before {
  content: "\\ea13";
}

.desy-bell-circle::before {
  content: "\\ea14";
}

.desy-block::before {
  content: "\\ea15";
}

.desy-bookmark-filled::before {
  content: "\\ea16";
}

.desy-bookmark::before {
  content: "\\ea17";
}

.desy-calendar::before {
  content: "\\ea18";
}

.desy-check-circle-filled::before {
  content: "\\ea19";
}

.desy-check-circle::before {
  content: "\\ea1a";
}

.desy-check-small::before {
  content: "\\ea1b";
}

.desy-check::before {
  content: "\\ea1c";
}

.desy-chevron-down::before {
  content: "\\ea1d";
}

.desy-chevron-end::before {
  content: "\\ea1e";
}

.desy-chevron-left::before {
  content: "\\ea1f";
}

.desy-chevron-right-circle::before {
  content: "\\ea20";
}

.desy-chevron-right::before {
  content: "\\ea21";
}

.desy-chevron-small-down::before {
  content: "\\ea22";
}

.desy-chevron-small-left::before {
  content: "\\ea23";
}

.desy-chevron-small-right::before {
  content: "\\ea24";
}

.desy-chevron-small-up::before {
  content: "\\ea25";
}

.desy-chevron-start::before {
  content: "\\ea26";
}

.desy-chevron-up::before {
  content: "\\ea27";
}

.desy-circle-filled::before {
  content: "\\ea28";
}

.desy-circle::before {
  content: "\\ea29";
}

.desy-close::before {
  content: "\\ea2a";
}

.desy-context-menu-horizontal::before {
  content: "\\ea2b";
}

.desy-context-menu-vertical::before {
  content: "\\ea2c";
}

.desy-copy::before {
  content: "\\ea2d";
}

.desy-dark-mode::before {
  content: "\\ea2e";
}

.desy-delete::before {
  content: "\\ea2f";
}

.desy-device-desktop::before {
  content: "\\ea30";
}

.desy-device-phone::before {
  content: "\\ea31";
}

.desy-device-tablet::before {
  content: "\\ea32";
}

.desy-dgs::before {
  content: "\\ea33";
}

.desy-dot::before {
  content: "\\ea34";
}

.desy-download::before {
  content: "\\ea35";
}

.desy-easy-language::before {
  content: "\\ea36";
}

.desy-edit::before {
  content: "\\ea37";
}

.desy-email-stamp::before {
  content: "\\ea38";
}

.desy-email::before {
  content: "\\ea39";
}

.desy-error-circle-filled::before {
  content: "\\ea3a";
}

.desy-error-circle::before {
  content: "\\ea3b";
}

.desy-error-small::before {
  content: "\\ea3c";
}

.desy-file-add::before {
  content: "\\ea3d";
}

.desy-file-change::before {
  content: "\\ea3e";
}

.desy-file-filled::before {
  content: "\\ea3f";
}

.desy-file-submit::before {
  content: "\\ea40";
}

.desy-file::before {
  content: "\\ea41";
}

.desy-filter::before {
  content: "\\ea42";
}

.desy-folder-closed::before {
  content: "\\ea43";
}

.desy-folder-search::before {
  content: "\\ea44";
}

.desy-forward::before {
  content: "\\ea45";
}

.desy-globe-language::before {
  content: "\\ea46";
}

.desy-headset::before {
  content: "\\ea47";
}

.desy-help-circle-filled::before {
  content: "\\ea48";
}

.desy-help-circle::before {
  content: "\\ea49";
}

.desy-help::before {
  content: "\\ea4a";
}

.desy-hide::before {
  content: "\\ea4b";
}

.desy-history::before {
  content: "\\ea4c";
}

.desy-home-filled::before {
  content: "\\ea4d";
}

.desy-home::before {
  content: "\\ea4e";
}

.desy-identity-card::before {
  content: "\\ea4f";
}

.desy-image::before {
  content: "\\ea50";
}

.desy-info-circle-filled::before {
  content: "\\ea51";
}

.desy-info-circle::before {
  content: "\\ea52";
}

.desy-info::before {
  content: "\\ea53";
}

.desy-institution::before {
  content: "\\ea54";
}

.desy-key::before {
  content: "\\ea55";
}

.desy-label::before {
  content: "\\ea56";
}

.desy-layer-group::before {
  content: "\\ea57";
}

.desy-light-mode::before {
  content: "\\ea58";
}

.desy-link-out::before {
  content: "\\ea59";
}

.desy-loading-spinner::before {
  content: "\\ea5a";
}

.desy-lock-closed-circle::before {
  content: "\\ea5b";
}

.desy-lock-closed::before {
  content: "\\ea5c";
}

.desy-lock-open::before {
  content: "\\ea5d";
}

.desy-logout::before {
  content: "\\ea5e";
}

.desy-menu::before {
  content: "\\ea5f";
}

.desy-message-filled::before {
  content: "\\ea60";
}

.desy-message-new::before {
  content: "\\ea61";
}

.desy-message-open::before {
  content: "\\ea62";
}

.desy-message::before {
  content: "\\ea63";
}

.desy-no-connection::before {
  content: "\\ea64";
}

.desy-notification::before {
  content: "\\ea65";
}

.desy-office-authority::before {
  content: "\\ea66";
}

.desy-office::before {
  content: "\\ea67";
}

.desy-paper-plane::before {
  content: "\\ea68";
}

.desy-paperclip::before {
  content: "\\ea69";
}

.desy-paragraph::before {
  content: "\\ea6a";
}

.desy-password-field::before {
  content: "\\ea6b";
}

.desy-paste::before {
  content: "\\ea6c";
}

.desy-pause::before {
  content: "\\ea6d";
}

.desy-permalink::before {
  content: "\\ea6e";
}

.desy-picture::before {
  content: "\\ea6f";
}

.desy-print::before {
  content: "\\ea70";
}

.desy-reset::before {
  content: "\\ea71";
}

.desy-scan-document::before {
  content: "\\ea72";
}

.desy-scan-qr-code::before {
  content: "\\ea73";
}

.desy-search::before {
  content: "\\ea74";
}

.desy-settings::before {
  content: "\\ea75";
}

.desy-shield::before {
  content: "\\ea76";
}

.desy-show::before {
  content: "\\ea77";
}

.desy-smiley-cry::before {
  content: "\\ea78";
}

.desy-smiley-indifferent::before {
  content: "\\ea79";
}

.desy-smiley-laugh::before {
  content: "\\ea7a";
}

.desy-smiley-sad::before {
  content: "\\ea7b";
}

.desy-smiley-smile::before {
  content: "\\ea7c";
}

.desy-sparkle::before {
  content: "\\ea7d";
}

.desy-speech::before {
  content: "\\ea7e";
}

.desy-stamp-filled::before {
  content: "\\ea7f";
}

.desy-stamp-sparkle::before {
  content: "\\ea80";
}

.desy-stamp::before {
  content: "\\ea81";
}

.desy-star-filled::before {
  content: "\\ea82";
}

.desy-star::before {
  content: "\\ea83";
}

.desy-submenu::before {
  content: "\\ea84";
}

.desy-table-sort::before {
  content: "\\ea85";
}

.desy-telephone::before {
  content: "\\ea86";
}

.desy-timer::before {
  content: "\\ea87";
}

.desy-upload::before {
  content: "\\ea88";
}

.desy-user-add::before {
  content: "\\ea89";
}

.desy-user-block::before {
  content: "\\ea8a";
}

.desy-user-check-circle::before {
  content: "\\ea8b";
}

.desy-user-check::before {
  content: "\\ea8c";
}

.desy-user-circle-filled::before {
  content: "\\ea8d";
}

.desy-user-circle::before {
  content: "\\ea8e";
}

.desy-user-error::before {
  content: "\\ea8f";
}

.desy-user-remove::before {
  content: "\\ea90";
}

.desy-user-upgrade::before {
  content: "\\ea91";
}

.desy-user::before {
  content: "\\ea92";
}

.desy-users::before {
  content: "\\ea93";
}

.desy-videoplayer::before {
  content: "\\ea94";
}

/*
 * Codicons are a peer dependency of this package. The font files are no longer bundled: the
 * glyph classes below style the icons inside the shadow roots, while the \`@font-face\`
 * declaration comes from the peer dependency's CSS that the application imports once at
 * document level (see BREAKING_CHANGES.v5.md).
 */
@layer kol-theme-global {
  :host {
    --font-family: 'BundesSans Web', sans-serif;
    --border-width-none: 0;
    --border-width-s: 1px;
    --border-width-m: 2px;
    --border-width-l: 6px;
    --radius-none: 0;
    --radius-s: 2px;
    --radius-m: 3px;
    --radius-l: 6px;
    --radius-xl: 12px;
    --radius-round: 50%;
    --color-blue-100: #2d6f9e;
    --color-blue-100-06: rgb(45, 111, 158, 0.06);
    --color-blue-100-09: rgb(45, 111, 158, 0.09);
    --color-blue-100-12: rgb(45, 111, 158, 0.12);
    --color-blue-40: #dce7ef;
    --color-blue-30: #e9f0f5;
    --color-blue-20: #f5f8fa;
    --color-blue-10: #fbfcfd;
    --color-light-blue-100: #edf8ff;
    --color-light-blue-40: #dcf1ff;
    --color-light-blue-30: #edf8ff;
    --color-dark-blue-100: #1f3347;
    --color-dark-blue-100-06: rgb(31, 51, 71, 0.06);
    --color-dark-blue-100-09: rgb(31, 51, 71, 0.09);
    --color-dark-blue-100-16: rgb(31, 51, 71, 0.16);
    --color-dark-blue-70: #6f7c89;
    --color-dark-blue-60: #b6bcc3;
    --color-dark-blue-40: #dadde0;
    --color-dark-blue-30: #eceeef;
    --color-dark-blue-20: #f5f6f7;
    --color-green-100: #008a27;
    --color-green-20: #f5fbf5;
    --color-green-10: #fcfefc;
    --color-yellow-100: #ff980c;
    --color-yellow-60: #ffdeb0;
    --color-yellow-30: #fff7eb;
    --color-yellow-20: #fffbf5;
    --color-yellow-10: #fffefc;
    --color-red-100: #cd1408;
    --color-red-100-06: rgb(205, 21, 8, 0.06);
    --color-red-20: #fdf5f5;
    --color-red-10: #fffcfc;
    --color-black-100: #000000;
    --color-black-100-12: rgb(0, 0, 0, 0.12);
    --color-black-100-24: rgb(0, 0, 0, 0.24);
    --color-black-100-30: rgb(0, 0, 0, 0.3);
    --color-black-70: #6c6c6c;
    --color-black-60: #b2b2b2;
    --color-black-10: #fcfcfc;
    --color-white-100: #ffffff;
    --color-transparent: transparent;
    --color-text: var(--kolibri-color-text, #202020);
    --color-mute-variant: var(--kolibri-color-mute-variant, #bec5c9);
    --small-chevron-down: '\\ea22';
    --small-chevron-right: '\\ea24';
    --small-chevron-left: '\\ea23';
    --big-chevron-down: '\\ea1d';
  }
}
@layer kol-theme-global {
  .kol-tooltip__floating {
    border-radius: var(--radius-l);
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-tooltip__arrow {
    background-color: var(--color-white-100);
    border: var(--border-width-s) solid var(--color-blue-100);
  }
  .kol-tooltip__content {
    color: var(--color-dark-blue-100);
    background-color: var(--color-white-100);
    border-radius: var(--radius-l);
    max-width: calc(400 * 1rem / var(--kolibri-root-font-size, 16));
    padding: calc(24 * 1rem / var(--kolibri-root-font-size, 16));
    font-family: var(--font-family);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.55;
  }
}
@layer kol-theme-global {
  .badge-text-hint {
    color: var(--color-text);
    background-color: var(--color-mute-variant);
    border-radius: 3px;
    padding: 0 0.3em;
  }
}
@layer kol-theme-global {
  :host {
    --font-family: 'BundesSans Web', Verdana, sans-serif;
    --font-family-serif: 'BundesSerif Web', var(--font-family);
  }
  :host {
    font-family: var(--font-family);
  }
  /*
  * The icon rules ship once in this global sheet instead of in every component sheet. The
  * adopter places this sheet in every shadow root as one shared \`CSSStyleSheet\`, so each root
  * receives the rules either way, while the icon CSS — including the desy icon font — exists
  * once instead of per component. No component rule targets the icon classes, so the rules
  * resolve identically from this lower layer.
  *
  * \`kol-icon\` has no entry in the theme's tag map, so it only ever receives this global sheet,
  * which is exactly where its icon rules live.
  */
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
  [class*=" kolicon-"].kolicon-plus {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-plus::before {
    content: var(--kol-icon-alternative, "\\ea02");
  }
  [class*=" kolicon-"].kolicon-chevron-down {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-down::before {
    content: var(--kol-icon-alternative, "\\ea1d");
  }
  [class*=" kolicon-"].kolicon-chevron-left {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-left::before {
    content: var(--kol-icon-alternative, "\\ea1f");
  }
  [class*=" kolicon-"].kolicon-chevron-right {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-right::before {
    content: var(--kol-icon-alternative, "\\ea21");
  }
  [class*=" kolicon-"].kolicon-chevron-up {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-up::before {
    content: var(--kol-icon-alternative, "\\ea27");
  }
  [class*=" kolicon-"].kolicon-chevron-double-left {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-double-left::before {
    content: var(--kol-icon-alternative, "\\ea26");
  }
  [class*=" kolicon-"].kolicon-chevron-double-right {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-chevron-double-right::before {
    content: var(--kol-icon-alternative, "\\ea1e");
  }
  [class*=" kolicon-"].kolicon-eye-closed {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-eye-closed::before {
    content: var(--kol-icon-alternative, "\\ea4b");
  }
  [class*=" kolicon-"].kolicon-eye {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-eye::before {
    content: var(--kol-icon-alternative, "\\ea77");
  }
  [class*=" kolicon-"].kolicon-house {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-house::before {
    content: var(--kol-icon-alternative, "\\ea4e");
  }
  [class*=" kolicon-"].kolicon-link-external {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-link-external::before {
    content: var(--kol-icon-alternative, "\\ea59");
  }
  [class*=" kolicon-"].kolicon-link {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-link::before {
    content: var(--kol-icon-alternative, "\\ea0d");
  }
  [class*=" kolicon-"].kolicon-alert-error {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-alert-error::before {
    content: var(--kol-icon-alternative, "\\ea3b");
  }
  [class*=" kolicon-"].kolicon-alert-success {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-alert-success::before {
    content: var(--kol-icon-alternative, "\\ea1a");
  }
  [class*=" kolicon-"].kolicon-alert-info {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-alert-info::before {
    content: var(--kol-icon-alternative, "\\ea52");
  }
  [class*=" kolicon-"].kolicon-alert-warning {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-alert-warning::before {
    content: var(--kol-icon-alternative, "\\ea04");
  }
  [class*=" kolicon-"].kolicon-check {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-check::before {
    content: var(--kol-icon-alternative, "\\ea1c");
  }
  [class*=" kolicon-"].kolicon-cross {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-cross::before {
    content: var(--kol-icon-alternative, "\\ea2a");
  }
  [class*=" kolicon-"].kolicon-cogwheel {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-cogwheel::before {
    content: var(--kol-icon-alternative, "\\ea75");
  }
  [class*=" kolicon-"].kolicon-settings {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-settings::before {
    content: var(--kol-icon-alternative, "\\ea75");
  }
  [class*=" kolicon-"].kolicon-up {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-up::before {
    content: var(--kol-icon-alternative, "\\ea88");
  }
  [class*=" kolicon-"].kolicon-sort-asc {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-sort-asc::before {
    content: var(--kol-icon-alternative, "\\ea25");
  }
  [class*=" kolicon-"].kolicon-sort-desc {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-sort-desc::before {
    content: var(--kol-icon-alternative, "\\ea22");
  }
  [class*=" kolicon-"].kolicon-sort-neutral {
    font-family: desy-icons;
  }
  [class*=" kolicon-"].kolicon-sort-neutral::before {
    content: var(--kol-icon-alternative, "\\ea85");
  }
  .kol-icon {
    font-weight: 400;
    line-height: 1em;
  }
  /*
   * The abbreviation with its tooltip is a plain tab stop: it draws the same ring as the
   * interactive elements of this theme.
   */
  .kol-abbr:focus {
    outline: var(--color-dark-blue-100) solid var(--border-width-m);
    border-radius: var(--radius-m);
    outline-offset: 2px;
  }
}`,Q;(function(o){o.Primary="primary",o.Secondary="secondary",o.Tertiary="tertiary",o.Destructive="destructive"})(Q||(Q={}));var K;(function(o){o.Sticky="sticky"})(K||(K={}));const pn=To.createTheme("desy-v11",{GLOBAL:hn,"KOL-ABBR":Ao,"KOL-ACCORDION":Mo,"KOL-ALERT":Lo,"KOL-BADGE":Uo,"KOL-BREADCRUMB":Co,"KOL-BUTTON":Do,"KOL-BUTTON-LINK":Fo,"KOL-CARD":Io,"KOL-COMBOBOX":Ro,"KOL-DETAILS":No,"KOL-DIALOG":J,"KOL-DRAWER":$o,"KOL-FORM":Wo,"KOL-HEADING":qo,"KOL-INPUT-CHECKBOX":Po,"KOL-INPUT-COLOR":Go,"KOL-INPUT-DATE":Vo,"KOL-INPUT-EMAIL":Ho,"KOL-INPUT-FILE":Xo,"KOL-INPUT-NUMBER":jo,"KOL-INPUT-PASSWORD":Yo,"KOL-INPUT-RADIO":Zo,"KOL-INPUT-RANGE":Jo,"KOL-INPUT-TEXT":Qo,"KOL-LINK":Eo,"KOL-LINK-BUTTON":Ko,"KOL-MODAL":J,"KOL-NAV":on,"KOL-PAGINATION":nn,"KOL-POPOVER-BUTTON":en,"KOL-PROGRESS":tn,"KOL-QUOTE":rn,"KOL-SELECT":ln,"KOL-SINGLE-SELECT":an,"KOL-SKIP-NAV":cn,"KOL-SPLIT-BUTTON":sn,"KOL-TABLE-STATEFUL":dn,"KOL-TABLE-STATELESS":bn,"KOL-TABS":kn,"KOL-TEXTAREA":un,"KOL-TOOLBAR":fn,"KOL-TREE":mn,"KOL-TREE-ITEM":vn,"KOL-VERSION":_n},{breadcrumbCurrentPage:"hide",buttonVariantDefault:"secondary"}),yn=to({...eo("desy"),base:pn});export{yn as default};
