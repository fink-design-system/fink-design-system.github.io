import{x as n,e as s,t as a,L as r,p as c,f as m,y as d}from"./theme-store-CjsKG5C0-Cht_av3C-o7ZtQ4b4.js";import{i as p,r as y}from"./dev.utils-G9CIOhSt-EQx0firn-BcRDrn4p.js";import{a as u,k as g,b,c as v,d as f,p as L,e as h}from"./prop.validators-DAj-YIt4-Dv-16uaK-CiJMU2aQ.js";import"./index.m-Cvv8SZKF-DYxisBB1-Ckj5GDU9.js";import"./preload-helper-PPVm8Dsz.js";const B=()=>{let t=c().KoliBri;return t===void 0&&(t={},Object.defineProperty(c(),"KoliBri",{value:t,writable:!1})),t};function i(t,e){try{Object.defineProperty(B(),t,{get:function(){return e}})}catch{r.debug(`KoliBri property ${t} is already bind.`)}}const l=(t,e)=>r.debug(`${t} ${e?"":"not "}activated`),x=()=>{if(p(),n()&&(y(),i("a11yColorContrast",u),i("querySelector",g),i("querySelectorAll",b),i("querySelectorColors",v),i("utils",function(){return f}),i("parseJson",L),i("stringifyJson",h),l("Development mode",n()),l("Experimental mode",m()),l("Color contrast analysis",d()),setTimeout(()=>{try{const t=s(),e=t?.body;if(t&&e&&typeof t.createElement=="function"){const o=t.createElement(a("svg"));o.setAttribute("aria-label","KoliBri-DevTools"),o.setAttribute("xmlns","http://www.w3.org/2000/svg"),o.setAttribute("role","toolbar"),o.setAttribute("style","position: fixed;color: black;font-size: 200%;bottom: 0.25rem;right: 0.25rem;"),o.innerHTML=`<svg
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
</svg>`,e.appendChild(o)}}catch(t){r.debug(["Could not initialize DevTools UI (likely in SSR/test environment):",t])}},100),d())){const t=setTimeout(()=>{clearTimeout(t);try{const e=s(),o=e?.body;e&&o&&typeof e.createElement=="function"&&setInterval(()=>{f.queryHtmlElementColors(e.createElement(a("div")),u(o),!1,!1)},1e4)}catch(e){r.debug(["Could not initialize color contrast analysis:",e])}},2500)}};export{x as initialize};
