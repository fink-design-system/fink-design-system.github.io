import{b as t}from"./brand-Ck-wqBeP.js";import{m as o,j as n,s as a,t as s,f as d,p as e,r as l,q as c,I as k}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const i=r=>`
@layer kol-theme-component {
	${r}__text {
		font-weight: var(--fink-font-weight-regular);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${r}--secondary,
	${r}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-mute-variant);
		--text-color: var(--fink-color-text);
	}
	/* #2196f3 trägt weißen Text nur mit 3,1:1 — Primär-Button schemaabhängig dunkel. */
	${r}--primary {
		--text-color: light-dark(var(--fink-color-ink), var(--fink-color-light));
	}
}`,u=o(a,n(k,c("var(--fink-radius-md)")),{GLOBAL:d,"KOL-INPUT-CHECKBOX":l(),"KOL-BUTTON":i(".kol-button"),"KOL-LINK-BUTTON":i(".kol-link"),"KOL-TABLE-STATELESS":e("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":e("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${s}`,"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: none;
	}
}`,"KOL-BADGE":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-sm);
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
}`}),m={primary:{light:"#2196F3",dark:"#2196F3",$description:"action-500; eine Dark-Variante ist nicht definiert"},"primary-variant":{light:"#1F87E5",dark:"#1F87E5",$description:"action-600 als dunklere Stufe"},secondary:{light:"#F6F6F6",dark:"#262626",$description:"web-rock-100 / web-rock-900"},success:{light:"#58D200",dark:"#58D200",$description:"success-600; Dark-Variante nicht definiert"},warning:{light:"#F2B72C",dark:"#F2B72C",$description:"warning-700; Dark-Variante nicht definiert"},danger:{light:"#C52C0F",dark:"#ffb3a8",$description:"danger-800; im Dunkel abgeleitet aufgehellt (#ffb3a8) — Button-Text ist der dunkle light-Token"},info:{light:"#2196F3",dark:"#2196F3",$description:"keine Info-Stufe definiert; Action übernimmt"},text:{light:"#262626",dark:"#FFFFFF",$description:"web-rock-900 / Weiß"},subtle:{light:"#4d4d4d",dark:"#C3C3C3",$description:"web-rock-600 abgedunkelt (abgeleitet #4d4d4d), damit Sekundärtext auf clay-50 ≥4,5:1 erreicht"},ink:{light:"#000000",dark:"#FFFFFF"},surface:{light:"#FFFFFF",dark:"#262626",$description:"Weiß / web-rock-900; ein Dark-Theme ist bei SIX nicht dokumentiert"},light:{light:"#FFFFFF",dark:"#262626",$description:"Weiß / web-rock-900"},overlay:{light:"#FFFFFF",dark:"#262626",$description:"Panels/Overlays nutzen web-rock-900 als dunkle Fläche"},mute:{light:"#EBE8E7",dark:"#262626",$description:"clay-50 / web-rock-900"},"mute-variant":{light:"#C3C3C3",dark:"#7B7B7B",$description:"Input-Border web-rock-400 / web-rock-600"},edge:{light:"transparent",dark:"#7B7B7B",$description:"Kante statt Schatten im Dark Mode"},visited:{light:"#1F87E5",dark:"#1F87E5",$description:"SIX dokumentiert keine Visited-Stufe; Links folgen Action"},shadow:{light:"rgb(0 0 0 / 0.14)",dark:"transparent",$description:"neutraler Schatten; SIX definiert Schatten nicht in dieser Quelle"},backdrop:{light:"rgb(38 38 38 / 0.35)",dark:"rgb(0 0 0 / 0.6)",$description:"aus dem Fink-Raster"},focus:{value:"#1F87E5",$description:"--six-focus-ring-color: var(--six-color-action-600)"}},f={color:{value:"#1F87E5",$description:"Ring-Pfad gespiegelt von color.focus (--six-focus-ring-color)"}},g={sm:{value:"0rem",$description:"small/medium sind 0 – SIX arbeitet rahmenlos"},md:{value:"0rem",$description:"small/medium sind 0"},lg:{value:"0.5rem",$description:"large"},pill:{value:"9999px",$description:"pill"}},h={family:{value:"'Noto Sans', sans-serif",$description:"frei verfügbar, im Original verankert (--six-font-family)"}},p={color:m,focus:f,radius:g,font:h},x=t("six",p,u);export{x as default};
