import{a0 as n,y as s,t as a,L as r,B as c,a1 as d,$ as y,a2 as m,a3 as p,a4 as u,D as g,a5 as v,S as L,a6 as f}from"./theme-store-DroJsU6S-CNdF9au3-E-8ekCSP.js";import{i as b,r as h}from"./dev.utils-BgFDROtc-DvTVGlRQ-CPS5lH-B.js";import"./index-BRhwXJmY.js";const B=()=>{let t=c().KoliBri;return t===void 0&&(t={},Object.defineProperty(c(),"KoliBri",{value:t,writable:!1})),t};function i(t,e){try{Object.defineProperty(B(),t,{get:function(){return e}})}catch{r.debug(`KoliBri property ${t} is already bind.`)}}const l=(t,e)=>r.debug(`${t} ${e?"":"not "}activated`),A=()=>{if(b(),n()&&(h(),i("a11yColorContrast",d),i("querySelector",y),i("querySelectorAll",m),i("querySelectorColors",p),i("utils",function(){return u}),i("parseJson",g),i("stringifyJson",v),l("Development mode",n()),l("Experimental mode",L()),l("Color contrast analysis",f()),setTimeout(()=>{try{const t=s(),e=t?.body;if(t&&e&&typeof t.createElement=="function"){const o=t.createElement(a("svg"));o.setAttribute("aria-label","KoliBri-DevTools"),o.setAttribute("xmlns","http://www.w3.org/2000/svg"),o.setAttribute("role","toolbar"),o.setAttribute("style","position: fixed;color: black;font-size: 200%;bottom: 0.25rem;right: 0.25rem;"),o.innerHTML=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="50"
  height="50"
  viewBox="0 0 600 600"
>
  <path d="M353 322L213 304V434L353 322Z" fill="#047" />
  <path d="M209 564V304L149 434L209 564Z" fill="#047" />
  <path d="M357 316L417 250L361 210L275 244L357 316Z" fill="#047" />
  <path d="M353 318L35 36L213 300L353 318Z" fill="#047" />
  <path d="M329 218L237 92L250 222L272 241L329 218Z" fill="#047" />
  <path d="M391 286L565 272L421 252L391 286Z" fill="#047" />
</svg>`,e.appendChild(o)}}catch(t){r.debug(["Could not initialize DevTools UI (likely in SSR/test environment):",t])}},100),f())){const t=setTimeout(()=>{clearTimeout(t);try{const e=s(),o=e?.body;e&&o&&typeof e.createElement=="function"&&setInterval(()=>{u.queryHtmlElementColors(e.createElement(a("div")),d(o),!1,!1)},1e4)}catch(e){r.debug(["Could not initialize color contrast analysis:",e])}},2500)}};export{A as initialize};
