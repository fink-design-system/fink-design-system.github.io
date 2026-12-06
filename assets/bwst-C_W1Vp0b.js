import{t as en}from"./catalog-BET4qSNh.js";import{e as tn}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./preload-helper-PPVm8Dsz.js";var I={};const G=["development","production","test"];let D="production";const rn=n=>{try{if(G.includes(n))D=n;else throw new Error(`Invalid NODE_ENV value: ${n}. Expected one of ${G.join(", ")}.`)}catch{D="production"}},an=()=>{try{return typeof process<"u"&&I?"production":void 0}catch{return}},ln=()=>{const n=an();return n&&G.includes(n)?n:"production"};rn(ln());var M={exports:{}},cn=M.exports,V;function sn(){return V||(V=1,(function(n){(function(l,t){n.exports?n.exports=t():l.log=t()})(cn,function(){var l=function(){},t="undefined",r=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],c={},k=null;function w(m,p){var s=m[p];if(typeof s.bind=="function")return s.bind(m);try{return Function.prototype.bind.call(s,m)}catch{return function(){return Function.prototype.apply.apply(s,[m,arguments])}}}function F(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function z(m){return m==="debug"&&(m="log"),typeof console===t?!1:m==="trace"&&r?F:console[m]!==void 0?w(console,m):console.log!==void 0?w(console,"log"):l}function T(){for(var m=this.getLevel(),p=0;p<i.length;p++){var s=i[p];this[s]=p<m?l:this.methodFactory(s,m,this.name)}if(this.log=this.debug,typeof console===t&&m<this.levels.SILENT)return"No console available for logging"}function N(m){return function(){typeof console!==t&&(T.call(this),this[m].apply(this,arguments))}}function _(m,p,s){return z(m)||N.apply(this,arguments)}function L(m,p){var s=this,o,e,f,d="loglevel";typeof m=="string"?d+=":"+m:typeof m=="symbol"&&(d=void 0);function u(v){var x=(i[v]||"silent").toUpperCase();if(!(typeof window===t||!d)){try{window.localStorage[d]=x;return}catch{}try{window.document.cookie=encodeURIComponent(d)+"="+x+";"}catch{}}}function h(){var v;if(!(typeof window===t||!d)){try{v=window.localStorage[d]}catch{}if(typeof v===t)try{var x=window.document.cookie,O=encodeURIComponent(d),j=x.indexOf(O+"=");j!==-1&&(v=/^([^;]+)/.exec(x.slice(j+O.length+1))[1])}catch{}return s.levels[v]===void 0&&(v=void 0),v}}function B(){if(!(typeof window===t||!d)){try{window.localStorage.removeItem(d)}catch{}try{window.document.cookie=encodeURIComponent(d)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function C(v){var x=v;if(typeof x=="string"&&s.levels[x.toUpperCase()]!==void 0&&(x=s.levels[x.toUpperCase()]),typeof x=="number"&&x>=0&&x<=s.levels.SILENT)return x;throw new TypeError("log.setLevel() called with invalid level: "+v)}s.name=m,s.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},s.methodFactory=p||_,s.getLevel=function(){return f??e??o},s.setLevel=function(v,x){return f=C(v),x!==!1&&u(f),T.call(s)},s.setDefaultLevel=function(v){e=C(v),h()||s.setLevel(v,!1)},s.resetLevel=function(){f=null,B(),T.call(s)},s.enableAll=function(v){s.setLevel(s.levels.TRACE,v)},s.disableAll=function(v){s.setLevel(s.levels.SILENT,v)},s.rebuild=function(){if(k!==s&&(o=C(k.getLevel())),T.call(s),k===s)for(var v in c)c[v].rebuild()},o=C(k?k.getLevel():"WARN");var $=h();$!=null&&(f=C($)),T.call(s)}k=new L,k.getLogger=function(p){if(typeof p!="symbol"&&typeof p!="string"||p==="")throw new TypeError("You must supply a name when creating a logger.");var s=c[p];return s||(s=c[p]=new L(p,k.methodFactory)),s};var U=typeof window!==t?window.log:void 0;return k.noConflict=function(){return typeof window!==t&&window.log===k&&(window.log=U),k},k.getLoggers=function(){return c},k.default=k,k})})(M)),M.exports}sn();const dn=(n,l)=>t=>t(n,l),bn=(n,l,t)=>r=>r(n,l,{append:!1},t),fn=()=>{const n=typeof process<"u"&&I?I:{},l=n.NODE_ENV==="test",t="VITEST"in n,r="JEST_WORKER_ID"in n,i="PLAYWRIGHT_TEST_BASE_URL"in n,c=n.CI==="true",k=n.TEST==="true"||n.IS_TEST==="true",w=typeof navigator<"u"&&navigator.webdriver===!0,F=typeof navigator<"u"&&/playwright|puppeteer|webdriver|selenium|testcafe/i.test(navigator.userAgent);return l||t||r||i||c||k||w||F},y={A11yUi:{CSS_STYLE_CACHE:new Map,FEATURES:{},IS_TEST_ENVIRONMENT:fn(),PERFORMANCE_MEASURES:new Map,STYLING_TASK_QUEUE:new Map,THEMES:new Map,THEME_FEATURES:{},showAverageTimes:()=>{const n={};for(const[t,r]of y.A11yUi.PERFORMANCE_MEASURES.entries())n[t]=[r.totalTime/r.count,r.count];const l=Object.entries(n).sort((t,r)=>r[1][0]-t[1][0]);return console.table(Object.fromEntries(l.map(([t,[r,i]])=>[t,{"avg (ms)":parseFloat(r.toFixed(2)),count:i}]))),n}}},K=new Set,Y=new Map,kn=/--[^;]+/g,un=/:/,mn=typeof MutationObserver<"u";let nn=()=>{Math.min(25+Math.log2(y.A11yUi.STYLING_TASK_QUEUE.size+1)*20,250)};const vn=(n,l)=>{let t=l.match(kn);if(Array.isArray(t)){t=t.filter(i=>un.test(i));const r=document.createElement("style");r.innerHTML=`.${n} {${t.join(";")}}`,document.querySelector("head")?.appendChild(r)}K.add(n)},P=(n,l)=>{const t=y.A11yUi.THEMES.get(n);if(t instanceof Map){const r=t.get(l);if(r!==void 0)return r}return""},hn=n=>{const l=n.firstChild;if(!(!(l instanceof HTMLStyleElement)||l.dataset.themingFallback!==void 0))for(const t of Array.from(n.childNodes))if(t instanceof HTMLStyleElement&&t.tagName==="STYLE"&&t.dataset.themingFallback===void 0)n.removeChild(t);else break},pn=(n,l)=>{try{if(y.A11yUi.Theme?.mode==="ssr")throw new Error("SSR");const t=l.filter(r=>typeof r=="string"&&r.length>0).map(r=>{let i=Y.get(r);return i||(i=new CSSStyleSheet,i.replaceSync(r),Y.set(r,i)),i});n.adoptedStyleSheets=t}catch{for(let t=l.length-1;t>=0;t--){const r=l[t];if(typeof r!="string"||r.length===0)continue;const i=l.length-1-t,c=document.createElement("style");switch(c.dataset.themingFallback="",i){case 4:c.dataset.themingBaseA11y="";break;case 3:c.dataset.themingBaseGlobal="";break;case 2:c.dataset.themingBaseComponent="";break;case 1:c.dataset.themingCustomGlobal="";break;case 0:c.dataset.themingCustomComponent="";break;default:c.dataset.themingUnknown="";break}c.innerHTML=r,n.insertBefore(c,n.firstChild)}}},_n=(n,l,t)=>{if(t===!1||t?.mode!=="before"&&t?.mode!=="after")return;const r=Array.from(n.childNodes).filter(c=>c instanceof HTMLStyleElement&&c.tagName==="STYLE");let i;try{i=Array.from(n.adoptedStyleSheets)}catch{i=[]}if(!(r.length===0&&i.length===0))if(t.mode==="before"){const c=[...i.map(k=>Array.from(k.cssRules).map(w=>w.cssText).join("")),...r.map(k=>k.innerHTML)];l.unshift(...c)}else r.forEach(c=>l.push(c.innerHTML)),i.forEach(c=>l.push(Array.from(c.cssRules).map(k=>k.cssText).join("")))},gn=(n,l,t)=>{const r=l.name||"default";let i;try{if(n.shadowRoot===null)throw new Error("ShadowRoot is null");i=n.shadowRoot}catch{i=n}const c=y.A11yUi.CSS_STYLE_CACHE.get(r)?.get(n.tagName);if(c)H(n,i,c,t);else{const k=P(r,"PROPERTIES"),w=P(r,"GLOBAL"),F=P(r,n.tagName);K.has(r)===!1&&vn(r,w);const z=[k,w,F];if(_n(i,z,l.encroachCss),l.cache===!0){let T=y.A11yUi.CSS_STYLE_CACHE.get(r);T||(T=new Map,y.A11yUi.CSS_STYLE_CACHE.set(r,T)),T.set(n.tagName,z)}H(n,i,z,t)}},H=(n,l,t,r)=>{const i=y.A11yUi.Theme?.loglevel==="debug",c=i?performance.now():0;if(hn(l),pn(l,t),zn(n),requestAnimationFrame(r),i){const k=performance.now()-c,w=y.A11yUi.PERFORMANCE_MEASURES.get(n.tagName);w?(w.count+=1,w.totalTime+=k):y.A11yUi.PERFORMANCE_MEASURES.set(n.tagName,{count:1,totalTime:k})}},xn=n=>{const l=y.A11yUi.STYLING_TASK_QUEUE.get(n);if(l){const{resetCss:t,themeDetails:r}=l;gn(n,r,t)}},yn={attributes:!0,attributeFilter:[],childList:!1,subtree:!1},wn=mn?new MutationObserver((n,l)=>{const t=[];for(const r of n){const i=r.target;i.classList.contains("hydrated")&&y.A11yUi.STYLING_TASK_QUEUE.has(i)&&(xn(i),t.push(i))}for(const r of t)l.observe(r,yn)}):null;wn&&(nn=()=>{});y.A11yUi.IS_TEST_ENVIRONMENT;const zn=n=>{y.A11yUi.STYLING_TASK_QUEUE.delete(n),nn()};class Tn{Prefix;Key;Tag;createTheme=(l,t,r)=>bn(l,t,r);createTranslation=(l,t)=>dn(l,t);constructor(l,t,r){this.Prefix=l,this.Key=Object.getOwnPropertyNames(t),this.Tag=Object.getOwnPropertyNames(r)}}const q=(n,l)=>{var t,r,i;const c=(t=(i=globalThis).KoliBriGlobals)!==null&&t!==void 0?t:i.KoliBriGlobals={};return(r=c[n])!==null&&r!==void 0||(c[n]=l()),c[n]};q("i18n",()=>({}));const Bn=()=>{y.A11yUi=q("themes",()=>y.A11yUi)};q("tag-transformer",()=>({}));q("bootstrap",()=>({}));Bn();q("location",()=>({subscribers:[]}));var X;(function(n){n.blur="blur",n.cancel="cancel",n.change="change",n.changeHeaderCells="changeheadercells",n.changePage="changepage",n.changePageSize="changepagesize",n.click="click",n.close="close",n.create="create",n.error="error",n.focus="focus",n.input="input",n.keydown="keydown",n.load="load",n.mousedown="mousedown",n.reset="reset",n.select="select",n.selectionChange="selectionchange",n.sortChange="sortchange",n.sort="sort",n.submit="submit",n.toggle="toggle"})(X||(X={}));q("tooltips",()=>({open:0}));var A={exports:{}},J;function Sn(){if(J)return A.exports;J=1,A.exports=n,A.exports.arr=n,A.exports.obj=l,A.exports.css=t,A.exports.hex=r,A.exports.num=i;function n(o){var e=c(o);return e.length==3?e.concat(255):(e[3]=Math.round(e[3]),e)}function l(o){var e=c(o);return{r:e[0],g:e[1],b:e[2],a:e.length==3?255:Math.round(e[3])}}function t(o){var e=c(o);return e.length==3&&e.push(255),e[3]==255?"rgb("+e[0]+", "+e[1]+", "+e[2]+")":e[3]==0?"rgba("+e[0]+", "+e[1]+", "+e[2]+", 0)":"rgba("+e[0]+", "+e[1]+", "+e[2]+", "+String(e[3]/255).substr(1)+")"}function r(o){var h=c(o);h.length==3&&h.push(255);var e=h[3]==255,f=k(h[0]),d=k(h[1]),u=k(h[2]),h=k(Math.round(h[3])),B=w(f,d,u,h);return e?B?"#"+f.charAt(0)+d.charAt(0)+u.charAt(0):"#"+f+d+u:B?"#"+f.charAt(0)+d.charAt(0)+u.charAt(0)+h.charAt(0):"#"+f+d+u+h}function i(o){var e=c(o);return e.length==3?e.push(255):e[3]=Math.round(e[3]),(e[3]<<24>>>0|e[0]<<16|e[1]<<8|e[2])>>>0}function c(o){return typeof o=="string"?(o=o.toLowerCase(),F(o)||T(o)||N(o)||p(o)||s(o)||[0,0,0,255]):L(o)||U(o)||m(o)||[0,0,0,255]}function k(o){var e=o.toString(16);return e.length==1?"0"+e:e}function w(o,e,f,d){var u=["ff","00","11","22","33","44","55","66","77","88","99","aa","bb","cc","dd","ee"];return u.indexOf(o)!=-1&&u.indexOf(e)!=-1&&u.indexOf(f)!=-1&&u.indexOf(d)!=-1}function F(o){if(o=="red")return[255,0,0];if(o=="green")return[0,255,0];if(o=="blue")return[0,0,255];if(o=="black")return[0,0,0];if(o=="white")return[255,255,255];if(o=="cyan")return[0,255,255];if(o=="gray")return[128,128,128];if(o=="grey")return[128,128,128];if(o=="magenta")return[255,0,255];if(o=="pink")return[255,0,255];if(o=="yellow")return[255,255,0]}function z(o){return o.length==1?parseInt(o+o,16):parseInt(o,16)}function T(o){var e=o.replace(/^#/,""),f=e.length;if(f==3||f==4){var d=z(e[0]),u=z(e[1]),h=z(e[2]),B=f==3?255:z(e[3]);return isNaN(d)||isNaN(u)||isNaN(h)||isNaN(B)?void 0:[d,u,h,B]}}function N(o){var e=o.replace(/^#/,""),f=e.length;if(f==6||f==8){var d=z(e.slice(0,2)),u=z(e.slice(2,4)),h=z(e.slice(4,6)),B=f==6?255:z(e.slice(6,8));return isNaN(d)||isNaN(u)||isNaN(h)||isNaN(B)?void 0:[d,u,h,B]}}function _(o,e){return typeof o!="number"||e===!0&&Math.floor(o)!==o?-1:o>=0&&o<=255?o:-1}function L(o){if(Object.prototype.toString.call(o)==="[object Object]"&&Object.getPrototypeOf(o)===Object.getPrototypeOf({})){var e=_(o.r!=null?o.r:o.red!=null?o.red:0,!0),f=_(o.g!=null?o.g:o.green!=null?o.green:0,!0),d=_(o.b!=null?o.b:o.blue!=null?o.blue:0,!0),u=_(o.a!=null?o.a:o.alpha!=null?o.alpha:255,!0);if(e!=-1&&f!=-1&&d!=-1&&u!=-1)return[e,f,d,u]}}function U(o){if(Array.isArray(o)&&(o.length==3||o.length==4)){var e=_(o[0],!0),f=_(o[1],!0),d=_(o[2],!0),u=_(o[3]!=null?o[3]:255,!0);if(e!=-1&&f!=-1&&d!=-1&&u!=-1)return[e,f,d,u]}}function m(o){if(typeof o=="number"&&Math.floor(o)==o&&o<=4294967295&&o>=0){var e=o>>24&255,f=o>>16&255,d=o>>8&255,u=o&255;return[f,d,u,e]}}function p(o){if(o.substr(0,4)=="rgb("){o=o.match(/^rgb\(([^)]+)\)/)[1];var e=o.split(/ *, */).map(Number),f=_(e[0],!0),d=_(e[1],!0),u=_(e[2],!0);if(f!=-1&&d!=-1&&u!=-1)return[f,d,u,255]}}function s(o){if(o.substr(0,5)=="rgba("){o=o.match(/^rgba\(([^)]+)\)/)[1];var e=o.split(/ *, */).map(Number),f=_(e[0],!0),d=_(e[1],!0),u=_(e[2],!0),h=_(e[3]*255);if(f!=-1&&d!=-1&&u!=-1&&h!=-1)return[f,d,u,h]}}return A.exports}Sn();var W;(function(n){n[n["action-done"]=0]="action-done",n[n["action-running"]=1]="action-running",n[n["avatar-alt"]=2]="avatar-alt",n[n["character-counter-current"]=3]="character-counter-current",n[n["character-counter-current-of-max"]=4]="character-counter-current-of-max",n[n["character-counter-current-of-max-aria"]=5]="character-counter-current-of-max-aria",n[n["character-counter-max-aria"]=6]="character-counter-max-aria",n[n["character-limit-exceeded"]=7]="character-limit-exceeded",n[n["character-limit-hint"]=8]="character-limit-hint",n[n["character-limit-remaining"]=9]="character-limit-remaining",n[n["clear-search"]=10]="clear-search",n[n.close=11]="close",n[n["close-alert"]=12]="close-alert",n[n["data-browse-text"]=13]="data-browse-text",n[n["delete-selection"]=14]="delete-selection",n[n["entries-per-site"]=15]="entries-per-site",n[n.error=16]="error",n[n["error-list"]=17]="error-list",n[n["error-list-message"]=18]="error-list-message",n[n["filename-text"]=19]="filename-text",n[n["form-description"]=20]="form-description",n[n["hide-password"]=21]="hide-password",n[n.info=22]="info",n[n["kolibri-logo"]=23]="kolibri-logo",n[n["live-value"]=24]="live-value",n[n["live-value-bounded"]=25]="live-value-bounded",n[n.message=26]="message",n[n["meter-state-critical"]=27]="meter-state-critical",n[n["meter-state-optimum"]=28]="meter-state-optimum",n[n["meter-state-suboptimal"]=29]="meter-state-suboptimal",n[n["nav-maximize"]=30]="nav-maximize",n[n["nav-minimize"]=31]="nav-minimize",n[n.new=32]="new",n[n["no-entries"]=33]="no-entries",n[n["no-results-message"]=34]="no-results-message",n[n["open-link-in-tab"]=35]="open-link-in-tab",n[n.page=36]="page",n[n["page-back"]=37]="page-back",n[n["page-first"]=38]="page-first",n[n["page-last"]=39]="page-last",n[n["page-next"]=40]="page-next",n[n.pagination=41]="pagination",n[n["pagination-position-bottom"]=42]="pagination-position-bottom",n[n["pagination-position-top"]=43]="pagination-position-top",n[n.progress=44]="progress",n[n.readonly=45]="readonly",n[n["show-password"]=46]="show-password",n[n["show-suggestions"]=47]="show-suggestions",n[n.sort=48]="sort",n[n["split-button-dropdown-label-open"]=49]="split-button-dropdown-label-open",n[n.success=50]="success",n[n["table-data-loading"]=51]="table-data-loading",n[n["table-data-loaded"]=52]="table-data-loaded",n[n["table-pagination-label"]=53]="table-pagination-label",n[n["table-selection"]=54]="table-selection",n[n["table-selection-all"]=55]="table-selection-all",n[n["table-selection-indeterminate"]=56]="table-selection-indeterminate",n[n["table-selection-none"]=57]="table-selection-none",n[n["table-settings"]=58]="table-settings",n[n["table-settings-apply"]=59]="table-settings-apply",n[n["table-settings-cancel"]=60]="table-settings-cancel",n[n["table-settings-column-hidable"]=61]="table-settings-column-hidable",n[n["table-settings-column-not-hidable"]=62]="table-settings-column-not-hidable",n[n["table-settings-column-width"]=63]="table-settings-column-width",n[n["table-settings-error-all-invisible"]=64]="table-settings-error-all-invisible",n[n["table-settings-move-down"]=65]="table-settings-move-down",n[n["table-settings-move-up"]=66]="table-settings-move-up",n[n["table-settings-not-move"]=67]="table-settings-not-move",n[n["table-sort-order"]=68]="table-sort-order",n[n["table-visible-range"]=69]="table-visible-range",n[n.version=70]="version",n[n.warning=71]="warning"})(W||(W={}));var R;(function(n){n[n.abbr=0]="abbr",n[n.accordion=1]="accordion",n[n.alert=2]="alert",n[n.avatar=3]="avatar",n[n.badge=4]="badge",n[n.breadcrumb=5]="breadcrumb",n[n.button=6]="button",n[n["button-link"]=7]="button-link",n[n.card=8]="card",n[n.combobox=9]="combobox",n[n.details=10]="details",n[n.dialog=11]="dialog",n[n.drawer=12]="drawer",n[n.form=13]="form",n[n.heading=14]="heading",n[n.icon=15]="icon",n[n.image=16]="image",n[n["input-checkbox"]=17]="input-checkbox",n[n["input-color"]=18]="input-color",n[n["input-date"]=19]="input-date",n[n["input-email"]=20]="input-email",n[n["input-file"]=21]="input-file",n[n["input-number"]=22]="input-number",n[n["input-password"]=23]="input-password",n[n["input-radio"]=24]="input-radio",n[n["input-range"]=25]="input-range",n[n["input-text"]=26]="input-text",n[n.kolibri=27]="kolibri",n[n.link=28]="link",n[n["link-button"]=29]="link-button",n[n.logo=30]="logo",n[n.meter=31]="meter",n[n.modal=32]="modal",n[n.nav=33]="nav",n[n.pagination=34]="pagination",n[n["popover-button"]=35]="popover-button",n[n.progress=36]="progress",n[n.quote=37]="quote",n[n.select=38]="select",n[n["single-select"]=39]="single-select",n[n["skip-nav"]=40]="skip-nav",n[n.spin=41]="spin",n[n["split-button"]=42]="split-button",n[n.symbol=43]="symbol",n[n.table=44]="table",n[n["table-stateful"]=45]="table-stateful",n[n["table-stateless"]=46]="table-stateless",n[n.tabs=47]="tabs",n[n.textarea=48]="textarea",n[n.toolbar=49]="toolbar",n[n.tooltip=50]="tooltip",n[n.tree=51]="tree",n[n["tree-item"]=52]="tree-item",n[n.version=53]="version"})(R||(R={}));const An=new Tn("kol",W,R);var g;(function(n){n["Die Bundesregierung"]="BReg",n["Bundesministerium der Finanzen"]="BMF",n["Bundesministerium des Innern, für Bau und Heimat"]="BMI",n["Auswärtiges Amt"]="AA",n["Bundesministerium für Wirtschaft und Energie"]="BMWi",n["Bundesministerium der Justiz und für Verbraucherschutz"]="BMJV",n["Bundesministerium für Arbeit und Soziales"]="BMAS",n["Bundesministerium der Verteidigung"]="BMVg",n["Bundesministerium für Ernährung und Landwirtschaft"]="BMEL",n["Bundesministerium für Familie, Senioren, Frauen und Jugend"]="BMFSFJ",n["Bundesministerium für Gesundheit"]="BMG",n["Bundesministerium für Verkehr und digitale Infrastruktur"]="BMVI",n["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"]="BMU",n["Bundesministerium für Bildung und Forschung"]="BMBF",n["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"]="BMZ"})(g||(g={}));var b;(function(n){n["Beschaffungsamt des Bundesministeriums des Innern"]="BeschA",n["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"]="BAAINBw",n["Bundesamt für äußere Restitutionen"]="BAR",n["Bundesamt für Bauwesen und Raumordnung"]="BBR",n["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"]="BBK",n["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"]="BAFzA",n["Bundesamt für Güterverkehr"]="BAG",n["Bundesamt für Justiz"]="BfJ",n["Bundesamt für Kartographie und Geodäsie"]="BKG",n["Bundesamt für kerntechnische Entsorgungssicherheit"]="BASE",n["Bundesamt für Migration und Flüchtlinge"]="BAMF",n["Bundesamt für Sicherheit in der Informationstechnik"]="BSI",n["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"]="BVL",n["Bundesamt für Verfassungsschutz"]="BfV",n["Bundesamt für Wirtschaft und Ausfuhrkontrolle"]="BAFA",n["Bundesamt für zentrale Dienste und offene Vermögensfragen"]="BADV",n["Bundesanstalt für Verwaltungsdienstleistungen"]="BAV",n.Bundesarchiv="BArch",n["Bundesaufsichtsamt für Flugsicherung"]="BAF",n.Bundesausgleichsamt="BAA",n.Bundeskartellamt="BKartA",n.Bundeskriminalamt="BKA",n.Bundesnachrichtendienst="BND",n["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"]="BNetzA",n.Bundespolizeipräsidium="BPOLP",n["Bundesprüfstelle für jugendgefährdende Medien"]="BPjM",n.Bundessortenamt="BSA",n.Bundessprachenamt="BSprA",n["Bundesamt für Soziale Sicherung"]="BAS",n.Bundesverwaltungsamt="BVA",n["Bundeszentralamt für Steuern"]="BZSt",n["Deutsches Patent- und Markenamt"]="DPMA",n["Eisenbahn-Bundesamt"]="EBA",n.Generalzolldirektion="GZD",n["Militärischer Abschirmdienst"]="MAD",n["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"]="ZITiS"})(b||(b={}));var S;(function(n){n["Informationstechnikzentrum Bund"]="ITZBund",n["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"]="BDBOS",n["Bundesanstalt für Landwirtschaft und Ernährung"]="BLE",n["Bundesanstalt Technisches Hilfswerk"]="THW",n["Bundesinstitut für Arzneimittel und Medizinprodukte"]="BfArM",n["Bundesinstitut für Bevölkerungsforschung"]="BiB",n["Bundesinstitut für Sportwissenschaft"]="BISp"})(S||(S={}));const a=new Map;a.set(g["Die Bundesregierung"],["Die","Bundesregierung"]);a.set(g["Bundesministerium der Finanzen"],["Bundesministerium","der Finanzen"]);a.set(g["Bundesministerium des Innern, für Bau und Heimat"],["Bundesministerium","des Inneren, für Bau","und Heimat"]);a.set(g["Auswärtiges Amt"],["Auswärtiges Amt"]);a.set(g["Bundesministerium für Wirtschaft und Energie"],["Bundesministerium","für Wirtschaft","und Energie"]);a.set(g["Bundesministerium der Justiz und für Verbraucherschutz"],["Bundesministerium","der Justiz und","für Verbraucherschutz"]);a.set(g["Bundesministerium für Arbeit und Soziales"],["Bundesministerium","für Arbeit und Soziales"]);a.set(g["Bundesministerium der Verteidigung"],["Bundesministerium","der Verteidigung"]);a.set(g["Bundesministerium für Bildung und Forschung"],["Bundesministerium","für Bildung","und Forschung"]);a.set(g["Bundesministerium für Ernährung und Landwirtschaft"],["Bundesministerium","für Ernährung","und Landwirtschaft"]);a.set(g["Bundesministerium für Familie, Senioren, Frauen und Jugend"],["Bundesministerium","für Familie, Senioren, Frauen","und Jugend"]);a.set(g["Bundesministerium für Gesundheit"],["Bundesministerium","für Gesundheit"]);a.set(g["Bundesministerium für Umwelt, Naturschutz und nukleare Sicherheit"],["Bundesministerium","für Umwelt, Naturschutz","und nukleare Sicherheit"]);a.set(g["Bundesministerium für Verkehr und digitale Infrastruktur"],["Bundesministerium","für Verkehr und","digitale Infrastruktur"]);a.set(g["Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung"],["Bundesministerium","für wirtschaftliche Zusammenarbeit","und Entwicklung"]);a.set(b["Beschaffungsamt des Bundesministeriums des Innern"],["Beschaffungsamt","des Bundesministeriums","des Innern"]);a.set(b["Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr"],[]);a.set(b["Bundesamt für äußere Restitutionen"],[]);a.set(b["Bundesamt für Bauwesen und Raumordnung"],[]);a.set(b["Bundesamt für Bevölkerungsschutz und Katastrophenhilfe"],["Bundesamt","für Bevölkerungsschutz","und Katastrophenhilfe"]);a.set(b["Bundesamt für Familie und zivilgesellschaftliche Aufgaben"],["Bundesamt","für Familie und","zivilgesellschaftliche Aufgaben"]);a.set(b["Bundesamt für Güterverkehr"],["Bundesamt","für Güterverkehr"]);a.set(b["Bundesamt für Justiz"],["Bundesamt für","Justiz"]);a.set(b["Bundesamt für Kartographie und Geodäsie"],["Bundesamt für","Kartographie und Geodäsie"]);a.set(b["Bundesamt für kerntechnische Entsorgungssicherheit"],["Bundesamt für","kerntechnische","Entsorgungssicherheit"]);a.set(b["Bundesamt für Migration und Flüchtlinge"],["Bundesamt","für Migration","und Flüchtlinge"]);a.set(b["Bundesamt für Sicherheit in der Informationstechnik"],["Bundesamt","für Sicherheit in der","Informationstechnik"]);a.set(b["Bundesamt für Verbraucherschutz und Lebensmittelsicherheit"],["Bundesamt für","Verbraucherschutz und","Lebensmittelsicherheit"]);a.set(b["Bundesamt für Verfassungsschutz"],["Bundesamt für","Verfassungsschutz"]);a.set(b["Bundesamt für Wirtschaft und Ausfuhrkontrolle"],["Bundesamt","für Wirtschaft","Ausfuhrkontrolle"]);a.set(b["Bundesamt für zentrale Dienste und offene Vermögensfragen"],["Bundesamt","für zentrale Dienste und","offene Vermögensfragen"]);a.set(b["Bundesanstalt für Verwaltungsdienstleistungen"],["Bundesanstalt","für Verwaltungsdienstleistungen"]);a.set(b.Bundesarchiv,["Das","Bundesarchiv"]);a.set(b["Bundesaufsichtsamt für Flugsicherung"],["Bundesaufsichtsamt","für Flugsicherung"]);a.set(b.Bundesausgleichsamt,["Bundesausgleichsamt"]);a.set(b.Bundeskartellamt,["Bundeskartellamt"]);a.set(b.Bundeskriminalamt,["Bundeskriminalamt"]);a.set(b.Bundesnachrichtendienst,["Bundesnachrichtendienst"]);a.set(b["Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"],["Bundesnetzagentur"]);a.set(b.Bundespolizeipräsidium,["Bundespolizeipräsidium"]);a.set(b["Bundesprüfstelle für jugendgefährdende Medien"],["Bundesprüfstelle","für jugendgefährdende","Medien"]);a.set(b.Bundessortenamt,["Bundessortenamt"]);a.set(b.Bundessprachenamt,["Bundessprachenamt"]);a.set(b["Bundesamt für Soziale Sicherung"],["Bundesamt","für Soziale Sicherung"]);a.set(b.Bundesverwaltungsamt,["Bundesverwaltungsamt"]);a.set(b["Bundeszentralamt für Steuern"],["Bundeszentralamt","für Steuern"]);a.set(b["Deutsches Patent- und Markenamt"],["Deutsches","Patent- und Markenamt"]);a.set(b["Eisenbahn-Bundesamt"],["Eisenbahn-Bundesamt"]);a.set(b.Generalzolldirektion,["Generalzolldirektion"]);a.set(b["Militärischer Abschirmdienst"],["Bundesamt für den","Militärischen Abschirmdienst"]);a.set(b["Zentrale Stelle für Informationstechnik im Sicherheitsbereich"],["Zentrale Stelle","für Informationstechnik","im Sicherheitsbereich"]);a.set(S["Informationstechnikzentrum Bund"],["Informations","Technik","Zentrum Bund"]);a.set(S["Bundesanstalt für den Digitalfunk der Behörden und Organisationen mit Sicherheitsaufgaben"],["Bundesanstalt","für den Digitalfunk der Behörden und","Organisationen mit Sicherheitsaufgaben"]);a.set(S["Bundesanstalt für Landwirtschaft und Ernährung"],["Bundesanstalt für","Landwirtschaft und Ernährung"]);a.set(S["Bundesanstalt Technisches Hilfswerk"],["Bundesanstalt","Technisches Hilfswerk"]);a.set(S["Bundesinstitut für Arzneimittel und Medizinprodukte"],["Bundesinstitut","für Arzneimittel","und Medizinprodukte"]);a.set(S["Bundesinstitut für Bevölkerungsforschung"],["Bundesinstitut","für Bevölkerungsforschung"]);a.set(S["Bundesinstitut für Sportwissenschaft"],["Bundesinstitut","für Sportwissenschaft"]);var Fn=`@charset "UTF-8";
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
}`,qn=`@charset "UTF-8";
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
  .kol-accordion {
    border-radius: var(--border-radius);
    display: grid;
    width: 100%;
    height: 100%;
  }
  .kol-accordion:not(.kol-accordion--disabled):has(:focus-visible) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-accordion {
    /*		&:focus-within {
    	@include focus-outline;
    }*/
  }
  .kol-accordion__content {
    padding-top: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding-bottom: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    padding-left: 2.25em;
    border-bottom: 1px solid var(--color-mute-variant);
  }
  .kol-accordion__heading {
    display: flex;
    /* The row floor used to come from the a11y min-height of the inner button, which sat inside
       this border; the summary carries border and floor in one box, so the border is added
       back. The former \`to-rem(35.2)\` sat on the button wrapper and never bound. */
    min-height: calc(var(--a11y-min-size) + 1px);
    margin: 0;
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    /* The component layer gives the summary a baseline \`::before\`; as a flex item its line box
       sets the row height. With this theme's font the inherited \`normal\` resolves to 22px and
       would overrule the 19.8px label box, growing every row by 2px. */
    line-height: 1.1;
    border-top: 1px solid var(--color-mute-variant);
    /* \`:hover\` matches disabled elements too, so an unguarded rule flashes the disabled
       summary light blue on tap. \`aria-disabled\` is the summary's disabled marker. */
  }
  .kol-accordion__heading:not([aria-disabled=true]) {
    cursor: pointer;
  }
  .kol-accordion__heading:not([aria-disabled=true]):hover {
    background-color: var(--color-secondary);
  }
  .kol-accordion__heading {
    /* The ring is drawn by the block's focus rule. */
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
}`,Cn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,Ln=`@charset "UTF-8";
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
}`,On=`@charset "UTF-8";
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
}`,Mn=`@charset "UTF-8";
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
    color: var(--color-visited);
  }
  .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--text-outline);
    border-radius: var(--text-border-radius);
  }
  .kol-button__interactive-element:is(:focus, :hover):not([aria-disabled], [disabled]) .kol-button__text .kol-span__label {
    text-decoration-thickness: 0.25em;
  }
}`,Nn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
}`,Un=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-card .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-card .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-card .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-card {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
  .kol-card__header {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
}`,Pn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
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
}`,In=`@charset "UTF-8";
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
    margin: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0 0 calc(10.4 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0 calc(18 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details__heading {
    /* The row floor used to come from the a11y min-height of the inner button, which sat inside
       this padding and border; the summary carries floor, padding and border in one box, so
       both are added back. */
    min-height: calc(var(--a11y-min-size) + calc(8 * 1rem / var(--kolibri-root-font-size, 16)) + 1px);
    margin: 0;
    border-top: 1px solid var(--color-mute-variant);
    padding-block: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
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
    border-bottom-width: 0;
  }
  .kol-details__heading .kol-span .kol-icon {
    color: var(--color-primary);
  }
  .kol-details__heading:not([aria-disabled=true]):focus-visible {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    cursor: pointer;
  }
  .kol-details__wrapper {
    border-bottom: 1px solid var(--color-mute-variant);
    padding-block: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-details {
    /* A closed \`<details>\` drops its content subtree from layout, and the wrapper's own box goes
       with it. The predecessor kept that box — 4px padding above and below plus the rule, 9px in
       total — below a collapsed summary, so it is restored on the block itself. */
  }
  .kol-details:not(.kol-details--open) {
    padding-bottom: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-bottom: 1px solid var(--color-mute-variant);
  }
}`,Z=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-card .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-card .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-card .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-card {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
  .kol-card__header {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px color-mix(in srgb, black 80%, var(--color-subtle));
  }
}`,Gn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-card .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-card .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-card .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-card {
    background-color: var(--color-light);
    border-radius: 0;
    width: 100%;
    height: 100%;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
  .kol-card__header {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-drawer__wrapper {
    box-shadow: 0 0 4px var(--color-subtle);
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
}`,Wn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
}`,Rn=`@charset "UTF-8";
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
}`,$n=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  :host {
    --theme-visibility-delay: 0.5s;
  }
  .kol-form-field--disabled .kol-form-field__input {
    outline: none;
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
    font-weight: 200;
  }
  .kol-field-control__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-field-control__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-field-control__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-field-control__label {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--required .kol-field-control__label-text::after {
    padding-left: 0.125em;
  }
  .kol-field-control--required .kol-field-control__tooltip .span-label::after {
    padding-left: 0.125em;
  }
  .kol-field-control .kol-span.kol-field-control__label-text {
    flex-flow: row;
    font-weight: normal;
  }
  .kol-field-control--disabled .kol-field-control__label {
    opacity: 0.5;
  }
  /**{
     font-weight: normal;
   }*/
  .kol-field-control--label-align-left:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
    padding-right: calc(6.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--label-align-right:not(.kol-input-checkbox__field-control--variant-button) .kol-field-control__label {
    padding-left: calc(6.4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-checkbox .kol-input {
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    background-color: white;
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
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
    width: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
    min-width: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(6 * 4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-checkbox--variant-default .kol-icon {
    color: var(--color-light);
  }
  .kol-checkbox--variant-switch .kol-icon {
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
    background-color: white;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--color-primary-variant);
  }
  .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__label {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0);
  }
  .kol-input-checkbox__field-control--variant-button:is(:active, :hover):not(.kol-field-control--disabled):not(.kol-field-control--hide-label) .kol-field-control__input {
    clip-path: inset(calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) 0 calc(-10 * 1rem / var(--kolibri-root-font-size, 16)) calc(-10 * 1rem / var(--kolibri-root-font-size, 16)));
  }
  .kol-input-checkbox__field-control--variant-button:focus-within {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,jn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,Dn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,Vn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,Yn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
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
}`,Hn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-input-number .kol-input-number__step-button:focus-visible {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-number .kol-input-number__step-button:not([class*="--disabled"]):not(:has(:disabled, [aria-disabled=true])):hover {
    color: var(--color-light);
    background-color: var(--color-primary);
  }
  .kol-input-number .kol-input {
    min-width: calc(3 * var(--a11y-min-size) + 8px);
  }
}`,Xn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,Jn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-field-control__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-field-control__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-button--hide-label .kol-field-control__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-field-control__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-field-control__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-field-control__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-field-control__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-field-control__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-field-control__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-field-control__label {
    display: flex;
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-field-control--required .kol-field-control__label-text::after {
    padding-left: 0.125em;
  }
  .kol-field-control--required .kol-field-control__tooltip .span-label::after {
    padding-left: 0.125em;
  }
  .kol-field-control .kol-span.kol-field-control__label-text {
    flex-flow: row;
    font-weight: normal;
  }
  .kol-field-control--disabled .kol-field-control__label {
    opacity: 0.5;
  }
  /**{
     font-weight: normal;
   }*/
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
  .kol-form-field__label {
    display: inline-block;
    padding: 0;
  }
  .kol-form-field__input {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__input--orientation-horizontal {
    margin-top: calc(var(--spacing) / 2);
    gap: var(--spacing) calc(var(--spacing) * 2);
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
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
}`,Zn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-input-range__input:focus-visible {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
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
  .kol-input-range__input--range {
    background: lightgray;
    border-radius: var(--border-radius);
    height: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    padding: 0;
    border-width: 0;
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
    outline: 0;
    --thumb-outline-width: 2px;
  }
  .kol-input-range__input--range:hover {
    --thumb-outline-width: 2px;
  }
}`,Qn=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,En=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-link {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-link__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-link--hide-label .kol-link__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-link__interactive-element:focus-visible .kol-link__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
}`,Kn=`@layer kol-theme-component {
  .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-link__interactive-element {
    color: var(--color-primary);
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
  .kol-link {
    line-height: 1;
  }
}`,no=`@charset "UTF-8";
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
    /* The link skeleton renders a \`.kol-link\` wrapper inside the entry element — it must
       fill the entry so the row (padding, border-left) spans the full width like the
       former anchor-as-root did. */
    flex: 1 1 auto;
    align-items: center;
    text-decoration: none;
  }
  .kol-nav__entry .kol-link__interactive-element:focus-visible,
  .kol-nav__entry .kol-button__interactive-element:focus-visible {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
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
    font-weight: 200;
  }
  .kol-nav__compact .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-nav__compact .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-nav__compact .kol-button--hide-label .kol-nav__compact .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-nav__compact .kol-button--hide-label .kol-nav__compact .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-nav__compact .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-nav__compact .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-nav__compact .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-nav__compact .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-nav__compact .kol-button--hide-label .kol-button__text {
    padding: 0;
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
}`,oo=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-pagination .kol-select {
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select:not([multiple]) .kol-pagination .kol-select__option {
    padding: 0.5em;
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button {
    /* The class carrier is a wrapper: \`:focus\` has to be read off the interactive element inside
       it, and \`:not(:disabled)\` would always be true on the wrapper, so the element inside is
       asked instead. */
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button:is(:active, :hover):not(:has(:disabled)) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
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
  .kol-pagination__page-size-select .kol-form-field-select {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,eo=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-popover-button__popover--styled {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
    border: var(--border-width) solid var(--color-subtle);
  }
}`,to=`@charset "UTF-8";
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
  .kol-progress__bar-background {
    outline-width: 0;
    fill: var(--color-mute);
    stroke: transparent;
  }
  .kol-progress__bar-progress {
    fill: var(--color-primary-variant);
  }
  .kol-progress__cycle-background {
    stroke: var(--color-mute-variant);
  }
  .kol-progress__cycle-progress {
    stroke: var(--color-primary-variant);
  }
}`,ro=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-input-container--error:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline-color: var(--color-danger);
  }
}
@layer kol-theme-component {
  .kol-select {
    border: none;
  }
  .kol-select:focus {
    outline: none;
  }
  .kol-select[multiple] {
    overflow: auto;
  }
  .kol-select__option {
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-select__option:active:not(:disabled), .kol-select__option:checked:not(:disabled), .kol-select__option:focus:not(:disabled), .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-select:not([multiple]) .kol-select__option {
    padding: 0.5em;
  }
  .kol-select[multiple][size="1"], .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-select[multiple] .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-input-container:has(:not(.kol-select[multiple])) {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-input-container:has(:not(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
}`,ao=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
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
}`,lo=`@charset "UTF-8";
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
}`,io=`@charset "UTF-8";
/*
 * Guards an interaction rule (\`:hover\`, \`:active\`, \`:focus…\`) against the disabled state.
 *
 * Two shapes are needed because the disabled marker sits on different elements: a native control
 * carries \`disabled\`, an anchor or summary carries \`aria-disabled\`, and a BEM wrapper carries a
 * \`--disabled\` modifier while its inner control carries the attribute.
 */
/* Wrapper variant: asks the interactive element inside, which is where the attribute lives. */
@layer kol-theme-component {
  .kol-spin__spinner {
    --kol-theme-spin-color: var(--color-primary-variant);
  }
  .kol-spin__spinner--cycle {
    --kol-spin-size: 96;
  }
  .kol-spin__spinner--cycle .kol-spin__loader {
    animation: rotation 1.5s linear infinite;
  }
  .kol-spin__spinner--cycle .kol-spin__loader:before {
    border-color: var(--color-secondary) var(--color-primary-variant) var(--color-primary-variant) var(--color-primary-variant);
    border-style: solid;
    border-radius: 50%;
    display: inline-block;
    box-sizing: border-box;
    border-width: 10px;
    animation-duration: 1.5s;
  }
  @keyframes growingCircle {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
}`,co=`@charset "UTF-8";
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
    background-color: var(--color-light);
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
    font-weight: 200;
  }
  .kol-split-button .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-split-button .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-split-button .kol-button--hide-label .kol-split-button .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-split-button .kol-button--hide-label .kol-split-button .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-split-button .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-split-button .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-split-button .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-split-button .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-split-button .kol-button--hide-label .kol-button__text {
    padding: 0;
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
}`,so=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-card .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-card .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-card .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-card {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
  .kol-card__header {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px color-mix(in srgb, black 80%, var(--color-subtle));
  }
  .kol-table-settings {
    top: 0;
    right: calc(5 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  @media (min-width: 1024px) {
    .kol-table-stateful__pagination, .kol-table-stateful__pagination-wrapper {
      gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-pagination .kol-select {
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select:not([multiple]) .kol-pagination .kol-select__option {
    padding: 0.5em;
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button {
    /* The class carrier is a wrapper: \`:focus\` has to be read off the interactive element inside
       it, and \`:not(:disabled)\` would always be true on the wrapper, so the element inside is
       asked instead. */
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button:is(:active, :hover):not(:has(:disabled)) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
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
    max-height: 80vh;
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
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 0;
    border-bottom-width: var(--border-width);
    /*			&::before {
    	background-color: white;
    	display: block;
    	position: absolute;
    	top: 0;
    	right: 0;
    	left: 0;
    	height: to-rem(8);

    	content: '';
    }*/
  }
  .kol-table__cell::after {
    background-color: white;
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    bottom: -1px;
    width: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell--header {
    color: var(--color-text);
    background-color: var(--color-light);
    font-weight: bold;
  }
  .kol-table__cell--header .kol-button__interactive-element:focus {
    outline-color: var(--color-mute-variant);
  }
  .kol-table__cell--header .kol-button__text {
    font-weight: bold;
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
  .kol-table__cell--sticky-left:nth-last-child(1 of .kol-table__cell--sticky-left) {
    border-right: 2px solid black;
  }
  .kol-table__cell--sticky-right:nth-child(1 of .kol-table__cell--sticky-right) {
    border-left: 2px solid black;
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
    font-weight: 200;
  }
  .kol-table__cell-actions .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-table__cell-actions .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-table__cell-actions .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-primary);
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
    --kol-selection-input-hover-color: rgb(8, 35, 48, 0.24);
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
    --kol-selection-input-hover-color: rgb(255, 255, 255, 0.24);
    --kol-selection-input-icon-color: var(--color-primary);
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
  .kol-table tbody tr:nth-child(odd) {
    background-color: var(--color-mute);
  }
  .kol-table tbody tr:nth-child(odd) th {
    background-color: var(--color-light);
  }
}`,bo=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-card .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-card .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-card .kol-button--hide-label .kol-card .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-card .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-card .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-card .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-card .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-card .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-card {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    width: 100%;
    height: 100%;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-subtle);
  }
  .kol-card__header {
    display: block;
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16)) calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.75;
  }
  .kol-card__content {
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-dialog,
  .kol-modal {
    border-radius: var(--border-radius);
  }
  .kol-dialog__card,
  .kol-modal__card {
    box-shadow: 0 0 4px color-mix(in srgb, black 80%, var(--color-subtle));
  }
  .kol-table-settings {
    top: 0;
    right: calc(5 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  @media (min-width: 1024px) {
    .kol-table-stateful__pagination, .kol-table-stateful__pagination-wrapper {
      gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    }
  }
  .kol-pagination .kol-select {
    border: none;
  }
  .kol-pagination .kol-select:focus {
    outline: none;
  }
  .kol-pagination .kol-select[multiple] {
    overflow: auto;
  }
  .kol-pagination .kol-select__option {
    border-radius: var(--border-radius);
    margin: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) 0;
  }
  .kol-pagination .kol-select__option:active:not(:disabled), .kol-pagination .kol-select__option:checked:not(:disabled), .kol-pagination .kol-select__option:focus:not(:disabled), .kol-pagination .kol-select__option:hover:not(:disabled) {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
  }
  .kol-pagination .kol-select:not([multiple]) .kol-pagination .kol-select__option {
    padding: 0.5em;
  }
  .kol-pagination .kol-select[multiple][size="1"], .kol-pagination .kol-select:not([multiple], [size]) {
    height: calc(40 * 1rem / var(--kolibri-root-font-size, 16));
    padding-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-select[multiple] .kol-pagination .kol-select__option::before {
    margin-right: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]),
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) {
    padding: 0;
    gap: 0;
    grid-template-columns: auto max-content min-content;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment {
    position: absolute;
    top: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
    bottom: calc(-2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start {
    left: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--start > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--start > .kol-icon {
    margin-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end {
    right: 0;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-input-container__adornment--end > .kol-icon,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-input-container__adornment--end > .kol-icon {
    margin-right: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])) .kol-select {
    border-left: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
    border-right: calc(10 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--start:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--start:not(:empty)) .kol-select {
    border-left-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end:not(:empty)) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end:not(:empty)) .kol-select {
    border-right-width: calc(38 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-input-container:has(.kol-select[multiple][size="1"]):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select,
  .kol-pagination .kol-input-container:has(:not(.kol-select[multiple])):has(.kol-input-container__adornment--end .kol-input-container__smart-button + .kol-input-container__icon) .kol-select {
    border-right-width: calc(76 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination {
    gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination__navigation-list {
    gap: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-pagination .kol-button {
    /* The class carrier is a wrapper: \`:focus\` has to be read off the interactive element inside
       it, and \`:not(:disabled)\` would always be true on the wrapper, so the element inside is
       asked instead. */
  }
  .kol-pagination .kol-button__interactive-element:focus .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
  }
  .kol-pagination .kol-button:is(:active, :hover):not(:has(:disabled)) .kol-button__text {
    color: var(--color-light);
    background-color: var(--color-primary-variant);
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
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
    max-height: 80vh;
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
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 0;
    border-bottom-width: var(--border-width);
    /*			&::before {
    	background-color: white;
    	display: block;
    	position: absolute;
    	top: 0;
    	right: 0;
    	left: 0;
    	height: to-rem(8);

    	content: '';
    }*/
  }
  .kol-table__cell::after {
    background-color: white;
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    bottom: -1px;
    width: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
  }
  .kol-table__cell--header {
    color: var(--color-text);
    background-color: var(--color-light);
    font-weight: bold;
  }
  .kol-table__cell--header .kol-button__interactive-element:focus {
    outline-color: var(--color-mute-variant);
  }
  .kol-table__cell--header .kol-button__text {
    font-weight: bold;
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
  .kol-table__cell--sticky-left:nth-last-child(1 of .kol-table__cell--sticky-left) {
    border-right: 2px solid black;
  }
  .kol-table__cell--sticky-right:nth-child(1 of .kol-table__cell--sticky-right) {
    border-left: 2px solid black;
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
    font-weight: 200;
  }
  .kol-table__cell-actions .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-table__cell-actions .kol-button--hide-label .kol-table__cell-actions .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-table__cell-actions .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-table__cell-actions .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-table__cell-actions .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-table__cell-actions .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-table__cell-actions .kol-link {
    font-weight: 400;
    font-style: normal;
  }
  .kol-table__cell-actions .kol-link__interactive-element {
    color: var(--color-primary);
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
    --kol-selection-input-hover-color: rgb(8, 35, 48, 0.24);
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
    --kol-selection-input-hover-color: rgb(255, 255, 255, 0.24);
    --kol-selection-input-icon-color: var(--color-primary);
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
  .kol-table tbody tr:nth-child(odd) {
    background-color: var(--color-mute);
  }
  .kol-table tbody tr:nth-child(odd) th {
    background-color: var(--color-light);
  }
}`,fo=`@charset "UTF-8";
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
  .kol-tabs {
    grid-template-columns: var(--grid-template-columns);
    grid-template-rows: var(--grid-template-rows);
    --kol-tabs-sticky-top: 0;
    --kol-tabs-sticky-bottom: auto;
  }
  .kol-tabs--align-right {
    --button-group-order: 1;
  }
  .kol-tabs--align-left {
    --button-group-order: 0;
  }
  .kol-tabs--align-bottom {
    --button-group-gap: calc(32 * 1rem / var(--kolibri-root-font-size, 16));
    --button-group-order: 1;
    --kol-tabs-sticky-top: auto;
    --kol-tabs-sticky-bottom: 0;
  }
  .kol-tabs--align-top {
    --button-group-gap: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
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
    border-bottom: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid var(--color-primary);
  }
  .kol-tabs__tablist {
    gap: var(--button-group-gap);
    flex-wrap: wrap;
  }
  .kol-tabs .kol-button {
    color: var(--color-subtle);
    background-color: transparent;
    border-radius: var(--border-radius);
    position: relative;
    top: 1px;
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: normal;
    font-style: normal;
  }
  .kol-tabs .kol-button .kol-button__interactive-element {
    border-radius: var(--border-radius);
    min-width: var(--a11y-min-size);
    min-height: var(--a11y-min-size);
    padding: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.2;
    border: calc(1 * 1rem / var(--kolibri-root-font-size, 16)) solid transparent;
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
  .kol-tabs .kol-button.selected .kol-button__interactive-element {
    border-color: var(--color-primary);
    border-radius: calc(4 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) 0 0;
    border-bottom-color: var(--color-light);
    position: relative;
  }
  .kol-tabs .kol-button.selected .kol-button__interactive-element::before {
    background-color: var(--color-primary);
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    content: "";
    border-top-left-radius: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
    border-top-right-radius: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tabs .kol-button.selected .kol-button__interactive-element::after {
    background-color: var(--color-light);
    position: absolute;
    bottom: calc(-7 * 1rem / var(--kolibri-root-font-size, 16));
    left: calc(-6 * 1rem / var(--kolibri-root-font-size, 16));
    width: calc(100% + 12 * 1rem / var(--kolibri-root-font-size, 16));
    height: calc(6 * 1rem / var(--kolibri-root-font-size, 16));
    content: " ";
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
}`,ko=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-alert .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-alert .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-alert .kol-button--hide-label .kol-alert .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-alert .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-alert .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-alert .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-alert .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-alert .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-alert {
    background-color: var(--color-light);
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
    background-color: var(--alert-accent-color);
    filter: drop-shadow(0 calc(2 * 1rem / var(--kolibri-root-font-size, 16)) calc(4 * 1rem / var(--kolibri-root-font-size, 16)) rgba(8, 35, 48, 0.24));
    border-radius: var(--border-radius);
    gap: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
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
       row-gap + row heights exceed it (22 + 4 + 22 = 48px instead of 44px). The
       \`variant-card\` closer must NOT get this: its grid area is the header row only, and it
       is meant to stretch to that row's real height. */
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
    background-color: var(--color-light);
    border-radius: 0 0 var(--inner-border-radius) var(--inner-border-radius);
    padding: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field {
    gap: calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) {
    padding-left: calc(16 * 1rem / var(--kolibri-root-font-size, 16));
    border-left: 3px solid var(--color-danger);
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg.kol-alert--type-error {
    color: var(--color-danger);
    font-weight: 700;
  }
  .kol-form-field--error:not(.kol-form-field--hide-msg) .kol-form-field__msg .kol-alert__content {
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field--required .kol-span__label::after {
    padding-left: 0.125em;
  }
  .kol-form-field--disabled .kol-form-field__label, .kol-form-field--disabled .kol-form-field__hint {
    opacity: 0.5;
  }
  .kol-form-field__hint {
    font-size: calc(14.4 * 1rem / var(--kolibri-root-font-size, 16));
    font-style: italic;
    order: 4;
  }
  .kol-form-field__counter--exceeded {
    color: var(--color-danger);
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
    font-weight: 200;
  }
  .kol-form-field__label .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-form-field__label .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-button--hide-label .kol-form-field__label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-form-field__label .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-form-field__label .kol-button__interactive-element:is(:disabled, [aria-disabled=true]):hover .kol-form-field__label .kol-button__text {
    color: var(--text-color);
    background-color: var(--text-background-color);
    box-shadow: none;
    border-color: var(--text-border-color);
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
  .kol-form-field__label .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button--inline {
    margin: 0 calc(4 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-form-field__label .kol-popover-button--inline .kol-button__text {
    padding: 0;
  }
  .kol-form-field__label .kol-popover-button__popover--styled {
    background-color: var(--color-light);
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
    font-size: calc(14 * 1rem / var(--kolibri-root-font-size, 16));
    font-weight: bold;
  }
  .kol-form-field__label--legend {
    float: left;
  }
  .kol-form-field__label-text {
    gap: 0;
  }
  .kol-form-field__msg {
    order: 1;
  }
  .kol-form-field__input {
    order: 3;
  }
  .kol-form-field__label[hidden] ~ .kol-form-field__msg {
    margin-bottom: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-input-container {
    background-color: var(--color-light);
    border-color: var(--color-subtle);
    border-style: solid;
    border-radius: var(--border-radius);
    padding: 0 calc(8 * 1rem / var(--kolibri-root-font-size, 16));
    border-width: 1px;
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
    color: var(--color-text);
    background-color: var(--color-mute);
    cursor: not-allowed;
  }
  .kol-input-container:not(.kol-input-container--disabled, .kol-input-container:has(.kol-input--readonly)):hover {
    border-color: var(--color-primary);
  }
  .kol-input-container:has(.kol-input:focus, .kol-select:focus, .kol-textarea:focus) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
}`,uo=`@charset "UTF-8";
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
    font-weight: 200;
  }
  .kol-button {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-button__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-button--hide-label .kol-button__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-button--hide-label .kol-button__text .kol-span__label {
    display: none;
  }
  .kol-button__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-button__interactive-element:focus-visible .kol-button__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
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
    font-weight: 200;
  }
  .kol-link {
    /* The skeleton renders the focusable interactive element inside the wrapper — the wrapper
       itself is never focused. */
  }
  .kol-link__interactive-element:focus {
    outline: none;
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
    box-shadow: 0 2px 8px 2px rgba(8, 35, 48, 0.24);
    border-color: var(--text-border-color);
  }
  .kol-link--hide-label .kol-link__text {
    padding: calc(12 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-link--hide-label .kol-link__text .kol-span__label {
    display: none;
  }
  .kol-link__interactive-element:focus-visible {
    outline: none;
    border-radius: var(--border-radius);
  }
  .kol-link__interactive-element:focus-visible .kol-link__text {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
  .kol-button--hide-label .kol-button__text {
    padding: 0;
  }
  .kol-toolbar {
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
  .kol-toolbar {
    /* The text box carries the group's corners, square between the buttons, while the focus ring keeps
       the round button corners. The class carrier around the interactive element draws the ring: it is
       a plain element with the button's box, so it survives Firefox's page color override like the ring
       of the shared button styles. */
  }
  .kol-toolbar .kol-toolbar__item .kol-button:has(> .kol-button__interactive-element:focus-visible),
  .kol-toolbar .kol-toolbar__item .kol-link:has(> .kol-link__interactive-element:focus-visible) {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    border-radius: var(--border-radius);
    outline-offset: var(--kol-focus-outline-offset, 2px);
    transition: 200ms outline-offset linear;
    position: relative;
  }
  .kol-toolbar .kol-toolbar__item .kol-button__interactive-element:focus-visible .kol-button__text,
  .kol-toolbar .kol-toolbar__item .kol-link__interactive-element:focus-visible .kol-link__text {
    outline: none;
  }
  .kol-toolbar hr {
    border-color: var(--color-text);
    border-style: solid;
  }
}`,mo=`@charset "UTF-8";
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
    --tree-item-indentation: calc(20 * 1rem / var(--kolibri-root-font-size, 16));
  }
  .kol-tree-item__link {
    display: block;
    border: 1px solid transparent;
  }
  .kol-tree-item__link .kol-link {
    color: var(--color-text);
    text-align: left;
  }
  .kol-tree-item__link:hover, .kol-tree-item__link:focus-within {
    background-color: var(--color-primary-variant);
    border: 1px solid var(--color-primary);
  }
  .kol-tree-item__link:hover .kol-link, .kol-tree-item__link:focus-within .kol-link {
    color: var(--color-light);
    outline-offset: 0;
  }
  .kol-tree-item__link:hover, .kol-tree-item__link:focus-within {
    /* The focus outline sits on the anchor inside the skeleton wrapper — offset 0 makes
       it cover the row border exactly like the former anchor-as-root did. */
  }
  .kol-tree-item__link:hover .kol-link__interactive-element, .kol-tree-item__link:focus-within .kol-link__interactive-element {
    outline-offset: 0;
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
}`,vo=`@charset "UTF-8";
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
}`,ho=`@charset "UTF-8";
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
}`,po=`@charset "UTF-8";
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
 * Font Awesome is a peer dependency of this package. The font files are no longer bundled: the
 * glyph classes below style the icons inside the shadow roots, while the \`@font-face\`
 * declarations come from the peer dependency's CSS that the application imports once at
 * document level (see BREAKING_CHANGES.v5.md).
 */
@layer kol-theme-global {
  :host {
    --border-radius: var(--kolibri-border-radius, calc(4 * 1rem / var(--kolibri-root-font-size, 16)));
    /*
     * \`Noto Sans\` is a peer dependency (@fontsource/noto-sans). The application imports its
     * CSS at document level; without it the font family falls back to Arial.
     */
    --font-family: var(--kolibri-font-family, 'Noto Sans', Arial, helvetica, sans-serif);
    --font-size: var(--kolibri-font-size, calc(16 * 1rem / var(--kolibri-root-font-size, 16)));
    --spacing: var(--kolibri-spacing, calc(4 * 1rem / var(--kolibri-root-font-size, 16)));
    --border-width: var(--kolibri-border-width, 1px);
    --color-primary: var(--kolibri-color-primary, #156570);
    --color-primary-variant: var(--kolibri-color-primary-variant, #207a8b);
    --color-secondary: var(--kolibri-color-secondary, #ccebf7);
    --color-danger: var(--kolibri-color-danger, #ca0101);
    --color-warning: var(--kolibri-color-warning, #c44931);
    --color-success: var(--kolibri-color-success, #005c45);
    --color-subtle: var(--kolibri-color-subtle, #576164);
    --color-light: var(--kolibri-color-light, #ffffff);
    --color-text: var(--kolibri-color-text, #202020);
    --color-mute: var(--kolibri-color-mute, #f2f3f4);
    --color-mute-variant: var(--kolibri-color-mute-variant, #bec5c9);
    --color-visited: var(
    	--kolibri-color-visited,
    	#551a8b
    );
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
  *[tabindex]:not([role=tabpanel]):focus,
  .kol-input:not(.checkbox, .radio) .input:focus-within,
  .kol-input:is(.checkbox, .radio) input:focus,
  summary:focus {
    outline-color: var(--color-primary-variant);
    outline-style: solid;
    outline-width: calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    outline-offset: calc(2 * 1rem / var(--kolibri-root-font-size, 16));
    transition: outline-offset 0.2s linear;
  }
  *[tabindex][role=tabpanel] {
    position: relative;
    top: -4px;
  }
  *[tabindex][role=tabpanel]:focus {
    outline-color: var(--color-primary-variant);
    outline-style: solid;
    outline-width: calc(3 * 1rem / var(--kolibri-root-font-size, 16));
    outline-offset: 0;
  }
  /*
   * The abbreviation with its tooltip is a plain tab stop: it draws the same ring as the
   * interactive elements of this theme.
   */
  .kol-abbr[tabindex]:focus {
    outline: var(--color-primary-variant) solid calc(2 * 1rem / var(--kolibri-root-font-size, 16));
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
    background-color: var(--color-light);
    border: var(--border-width) solid var(--color-subtle);
  }
  .kol-tooltip__content {
    background-color: var(--color-light);
    border-radius: var(--border-radius);
    padding: calc(8 * 1rem / var(--kolibri-root-font-size, 16)) calc(12 * 1rem / var(--kolibri-root-font-size, 16));
    line-height: 1.5;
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
}`,Q;(function(n){n.Primary="primary",n.Secondary="secondary",n.Tertiary="tertiary",n.Danger="danger",n.Ghost="ghost",n.Normal="normal"})(Q||(Q={}));var E;(function(n){n.Sticky="sticky"})(E||(E={}));const _o=An.createTheme("bwst",{GLOBAL:po,"KOL-ABBR":Fn,"KOL-ACCORDION":qn,"KOL-ALERT":Cn,"KOL-BADGE":Ln,"KOL-BREADCRUMB":On,"KOL-BUTTON":Nn,"KOL-BUTTON-LINK":Mn,"KOL-CARD":Un,"KOL-COMBOBOX":Pn,"KOL-DETAILS":In,"KOL-DIALOG":Z,"KOL-DRAWER":Gn,"KOL-FORM":Wn,"KOL-HEADING":Rn,"KOL-INPUT-CHECKBOX":$n,"KOL-INPUT-COLOR":jn,"KOL-INPUT-DATE":Dn,"KOL-INPUT-EMAIL":Vn,"KOL-INPUT-FILE":Yn,"KOL-INPUT-NUMBER":Hn,"KOL-INPUT-PASSWORD":Xn,"KOL-INPUT-RADIO":Jn,"KOL-INPUT-RANGE":Zn,"KOL-INPUT-TEXT":Qn,"KOL-LINK":Kn,"KOL-LINK-BUTTON":En,"KOL-MODAL":Z,"KOL-NAV":no,"KOL-PAGINATION":oo,"KOL-POPOVER-BUTTON":eo,"KOL-PROGRESS":to,"KOL-SELECT":ro,"KOL-SINGLE-SELECT":ao,"KOL-SKIP-NAV":lo,"KOL-SPIN":io,"KOL-SPLIT-BUTTON":co,"KOL-TABLE-STATEFUL":so,"KOL-TABLE-STATELESS":bo,"KOL-TABS":fo,"KOL-TEXTAREA":ko,"KOL-TOOLBAR":uo,"KOL-TREE":vo,"KOL-TREE-ITEM":mo,"KOL-VERSION":ho}),zo=tn({...en("bwst"),base:_o});export{zo as default};
