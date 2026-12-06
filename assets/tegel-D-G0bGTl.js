import{b as a}from"./brand-Ck-wqBeP.js";import{m as o,j as n,s as l,t as s,f as d,p as t,c as r,r as c,l as g,q as k,I as u}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const i=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-regular);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-mute-variant);
		--text-color: var(--fink-color-text);
	}
	/* Tegel-Negative #ff2340 trägt hellen Text nur mit 3,3:1 — Danger-Button schemaabhängig dunkel. */
	${e}--danger {
		--text-color: light-dark(var(--fink-color-ink), var(--fink-color-light));
	}
}`,h=o(l,n(u,k("var(--fink-radius-md)")+r("md")),{GLOBAL:d,"KOL-LINK":g("always"),"KOL-INPUT-CHECKBOX":c(),"KOL-BUTTON":i(".kol-button")+r("md"),"KOL-LINK-BUTTON":i(".kol-link")+r("md"),"KOL-TABLE-STATELESS":t("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":t("var(--fink-color-mute)"),"KOL-ALERT":`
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
		box-shadow: var(--fink-elevation-1);
	}
}`,"KOL-BADGE":`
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
}`}),p={primary:{light:"#0F3263",dark:"#4A89F3",$description:"cta → blue-700 / gespiegelte Skalenposition blue-300 für Dark"},"primary-variant":{light:"#041E42",dark:"#87AFE8",$description:"blue-800 / blue-200, gespiegelte Skalenpositionen"},secondary:{light:"#EDEFF3",dark:"#15181D",$description:"grey-100 / grey-900"},success:{light:"#1DAB8B",dark:"#1DAB8B",$description:"positive; Dark-Variante nicht definiert"},warning:{light:"#F1C21B",dark:"#F1C21B",$description:"warning; Dark-Variante nicht definiert"},danger:{light:"#FF2340",dark:"#FF2340",$description:"negative; Dark-Variante nicht definiert"},info:{light:"#2A6ECF",dark:"#87AFE8",$description:"information → blue-400 / blue-200"},text:{light:"#0B0C0F",dark:"#FFFFFF",$description:"grey-950 / Weiß"},subtle:{light:"rgb(0 0 0 / 0.58)",dark:"rgb(255 255 255 / 0.48)",$description:"black-Alpha 0.48 → 0.58 (abgeleitet), Sekundärtext auf grey-50 ≥4,5:1"},ink:{light:"#000000",dark:"#FFFFFF",$description:"black-100 / white-100"},surface:{light:"#FFFFFF",dark:"#0B0C0F",$description:"grey-00 / grey-950"},light:{light:"#FFFFFF",dark:"#15181D",$description:"grey-00 / grey-900"},overlay:{light:"#FFFFFF",dark:"#15181D",$description:"grey-00 / grey-900"},mute:{light:"#F6F7F9",dark:"#1C222B",$description:"grey-50 / grey-850"},"mute-variant":{light:"#D1D7E0",dark:"#3A4554",$description:"grey-200 / grey-700"},edge:{light:"transparent",dark:"#3A4554",$description:"Kante statt Schatten im Dark Mode"},visited:{light:"#2A6ECF",dark:"#87AFE8",$description:"Tegel dokumentiert keine Visited-Stufe; Links folgen Info"},shadow:{light:"rgb(11 12 15 / 0.14)",dark:"transparent",$description:"neutraler Schatten auf Grauton; Tegel definiert Schatten nicht in dieser Quelle"},backdrop:{light:"rgb(0 0 0 / 0.35)",dark:"rgb(0 0 0 / 0.6)",$description:"aus dem Fink-Raster"},focus:{$description:"Fokus folgt dem CTA-Blau; dark abgeleitet auf #4A89F3 (helle Dark-Stufe der Primary) — sichtbarer Fokus auf dunkler Fläche",light:"#0F3263",dark:"#4A89F3"}},m={sm:{value:"2px",$description:"component/-focus/ring/radius/small (semantic 2)"},md:{value:"4px",$description:"component/button/border/radius-default = scania.unit.4"},lg:{value:"5px",$description:"component/-focus/ring/radius/extra-large (semantic 5)"},pill:{value:"9999px",$description:"radius-full"}},F={"height-md":{value:"3rem",$description:"48px — $btn-md-height (button.scss, Tegel-Default-Größe)"}},f={color:p,radius:m,control:F},L=a("tegel",f,h);export{L as default};
