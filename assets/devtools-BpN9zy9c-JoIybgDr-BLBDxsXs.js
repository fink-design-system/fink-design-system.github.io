import{M as e,_ as t,h as n,o as r,p as i,x as a,y as o}from"./theme-store-CjsKG5C0-DKRQfUom-C7hlw-EU.js";import{a as s,r as c}from"./dev.utils-DgLBXOtE-C1jD-8hI-CCbclIMh.js";import{a as l,c as u,i as d,n as f,o as p,r as m,u as h}from"./prop.validators-DAj-YIt4-B7rSPyvx-DOGaeq83.js";import"./index.m-Cvv8SZKF-BckUhKaY-B1uN0peE.js";var g=()=>{let e=o().KoliBri;return e===void 0&&(e={},Object.defineProperty(o(),"KoliBri",{value:e,writable:!1})),e};function _(e,t){try{Object.defineProperty(g(),e,{get:function(){return t}})}catch{r.debug(`KoliBri property ${e} is already bind.`)}}var v=(e,t)=>r.debug(`${e} ${t?``:`not `}activated`),y=()=>{if(c(),a()&&(s(),_(`a11yColorContrast`,m),_(`querySelector`,d),_(`querySelectorAll`,l),_(`querySelectorColors`,p),_(`utils`,function(){return f}),_(`parseJson`,u),_(`stringifyJson`,h),v(`Development mode`,a()),v(`Experimental mode`,t()),v(`Color contrast analysis`,i()),setTimeout(()=>{try{let t=n(),r=t?.body;if(t&&r&&typeof t.createElement==`function`){let n=t.createElement(e(`svg`));n.setAttribute(`aria-label`,`KoliBri-DevTools`),n.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),n.setAttribute(`role`,`toolbar`),n.setAttribute(`style`,`position: fixed;color: black;font-size: 200%;bottom: 0.25rem;right: 0.25rem;`),n.innerHTML=`<svg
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
</svg>`,r.appendChild(n)}}catch(e){r.debug([`Could not initialize DevTools UI (likely in SSR/test environment):`,e])}},100),i())){let t=setTimeout(()=>{clearTimeout(t);try{let t=n(),r=t?.body;t&&r&&typeof t.createElement==`function`&&setInterval(()=>{f.queryHtmlElementColors(t.createElement(e(`div`)),m(r),!1,!1)},1e4)}catch(e){r.debug([`Could not initialize color contrast analysis:`,e])}},2500)}};export{y as initialize};