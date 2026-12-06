import{b as a}from"./brand-Da-izZCe.js";import{m as t,j as i,s,t as n,f as c,p as o,r as l,q as d,I as f}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-BET4qSNh.js";import"./preload-helper-PPVm8Dsz.js";const e=r=>`
@layer kol-theme-component {
	${r}__text {
		font-weight: var(--fink-font-weight-regular);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${r}--secondary,
	${r}--tertiary {
		--text-background-color: var(--fink-color-mute);
		--text-border-color: var(--fink-color-mute);
		--text-color: var(--fink-color-text);
	}
	${r}--normal {
		--text-border-color: var(--fink-color-mute-variant);
	}
}`,p=t(s,i(f,d("var(--fink-radius-md)")),{GLOBAL:c,"KOL-INPUT-CHECKBOX":l(),"KOL-TABLE-STATELESS":o("var(--color-surface-current)"),"KOL-TABLE-STATEFUL":o("var(--color-surface-current)"),"KOL-BUTTON":e(".kol-button"),"KOL-LINK-BUTTON":e(".kol-link"),"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: transparent;
		background-color: var(--fink-color-mute);
		box-shadow: none;
	}
}`,"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}
${n}`,"KOL-BADGE":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
	}
}`,"KOL-MODAL":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`,"KOL-DRAWER":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}`}),u={primary:{light:"#010205",dark:"#fafbff",$description:"--p-color-primary"},"primary-variant":{light:"#444447",dark:"#c0c0c3",$description:"--p-color-contrast-higher (Hover)"},secondary:{light:"#f1f1f4",dark:"#19191a",$description:"--p-color-surface"},success:{light:"#18770f",dark:"#10c47f",$description:"--p-color-success; light angepasst #197e10 → #18770f (4,5:1 auf getönter Fläche)"},warning:{light:"#a44d02",dark:"#f4882a",$description:"--p-color-warning; light angepasst #ac5102 → #a44d02 (4,5:1 auf getönter Fläche)"},danger:{light:"#ba171f",dark:"#fc5454",$description:"--p-color-error; dark angepasst #fc4040 → #fc5454 (4,5:1 auf getönter Fläche)"},info:{light:"#1a44ea",dark:"#2994ff",$description:"--p-color-info; dark angepasst #178bff → #2994ff (4,5:1 auf getönter Fläche)"},text:{light:"#010205",dark:"#fafbff",$description:"--p-color-primary"},subtle:{light:"#5f5f62",dark:"#a5a6a8",$description:"--p-color-contrast-high"},ink:{light:"#000000",dark:"#ffffff"},surface:{light:"#ffffff",dark:"#010205",$description:"--p-color-canvas"},light:{light:"#ffffff",dark:"#19191a",$description:"Komponentenfläche, --p-color-surface im Dunkelmodus"},overlay:{light:"#ffffff",dark:"#222224"},mute:{light:"#f1f1f4",dark:"#222224",$description:"--p-color-surface"},"mute-variant":{light:"#c6c6c9",dark:"#3a3b3e",$description:"--p-color-contrast-lower"},edge:{light:"transparent",dark:"#3a3b3e"},visited:{light:"#444447",dark:"#c0c0c3",$description:"PDS unterscheidet besuchte Links nicht farblich"},focus:{light:"#1a44ea",dark:"#5a78f2",$description:"--p-color-focus; dunkel #1a44ea → #5a78f2 (3:1 zur Fläche)"},shadow:{light:"rgb(0 0 0 / 0.16)",dark:"transparent"},backdrop:{light:"hsl(240 5.3% 14.9% / 0.5)",dark:"hsl(240 5.3% 14.9% / 0.5)",$description:"--p-color-backdrop"}},h={color:{value:"#1a44ea",$description:"Ring-Pfad gespiegelt von color.focus (--p-color-focus)"}},g={family:{value:'"Arial Narrow", "Roboto Condensed", "Helvetica Neue", Arial, sans-serif',$description:"Systemschrift ähnlich dem Vorbild (schmal, sachlich)"},"weight-medium":{value:"600",$description:"--p-font-weight-semibold"},"weight-bold":{value:"700"}},k={sm:{value:"4px",$description:"--p-radius-sm"},md:{value:"12px",$description:"--p-radius-xl: interaktive Elemente"},lg:{value:"24px",$description:"--p-radius-3xl: Karten, Dialoge"},pill:{value:"999px"}},m={"switch-track":{value:"999px",$description:"Switch pillenförmig (Strategie-Beleg #6: Porsche radiusFull)"}},v={1:{value:"0 3px 8px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--p-shadow-sm"},2:{value:"0 4px 16px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--p-shadow-md"},3:{value:"0 8px 40px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--p-shadow-lg"}},$={"duration-fast":{value:"250ms",$description:"--p-duration-sm"},"duration-base":{value:"400ms",$description:"--p-duration-md"},easing:{value:"cubic-bezier(0.25, 0.1, 0.25, 1)",$description:"--p-ease-in-out"}},b={color:u,focus:h,font:g,radius:k,control:m,elevation:v,motion:$},T=a("porsche",b,p);export{T as default};
