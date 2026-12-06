import{w as f,x as r,y,l as a,n as s,v as n,A as c,C as d,S as u,r as m,D as L,O as b,E as p,f as v,F as h,j as g}from"./dev.utils--0Su2J5f.js";function i(e,o){try{Object.defineProperty((()=>{let t=d().KoliBri;return t===void 0&&(t={},Object.defineProperty(d(),"KoliBri",{value:t,writable:!1})),t})(),e,{get:function(){return o}})}catch{n.debug(`KoliBri property ${e} is already bind.`)}}const l=(e,o)=>n.debug(`${e} ${o?"":"not "}activated`),C=()=>{if(f(),r()&&(y(),i("a11yColorContrast",u),i("querySelector",m),i("querySelectorAll",L),i("querySelectorColors",b),i("utils",(function(){return p})),i("parseJson",v),i("stringifyJson",h),l("Development mode",r()),l("Experimental mode",g()),l("Color contrast analysis",c()),setTimeout((()=>{try{const e=a(),o=e?.body;if(e&&o&&typeof e.createElement=="function"){const t=e.createElement(s("svg"));t.setAttribute("aria-label","KoliBri-DevTools"),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.setAttribute("role","toolbar"),t.setAttribute("style","position: fixed;color: black;font-size: 200%;bottom: 0.25rem;right: 0.25rem;"),t.innerHTML=`<svg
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
</svg>`,o.appendChild(t)}}catch(e){n.debug(["Could not initialize DevTools UI (likely in SSR/test environment):",e])}}),100),c())){const e=setTimeout((()=>{clearTimeout(e);try{const o=a(),t=o?.body;o&&t&&typeof o.createElement=="function"&&setInterval((()=>{p.queryHtmlElementColors(o.createElement(s("div")),u(t),!1,!1)}),1e4)}catch(o){n.debug(["Could not initialize color contrast analysis:",o])}}),2500)}};export{C as initialize};
