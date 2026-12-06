import{b as a}from"./brand-Da-izZCe.js";import{m as i,j as o,s as n,t as l,f as d,p as r,r as s,q as c,I as f}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-BET4qSNh.js";import"./preload-helper-PPVm8Dsz.js";const t=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-regular);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--primary {
		--text-background-color: var(--fink-color-text);
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-light);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
	/* Danger #d30c2e trägt hellen Text in beiden Schemata (4,6:1). */
	${e}--danger {
		--text-color: light-dark(var(--fink-color-light), var(--fink-color-text));
	}
}`,u=i(n,o(f,c("var(--fink-radius-md)")),{GLOBAL:d,"KOL-INPUT-CHECKBOX":s(),"KOL-BUTTON":t(".kol-button"),"KOL-LINK-BUTTON":t(".kol-link"),"KOL-LINK":`
@layer kol-theme-component {
	a {
		color: light-dark(var(--fink-color-primary), var(--fink-color-primary));
	}
}`,"KOL-TABLE-STATELESS":r("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":r("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${l}`,"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-card {
		border-color: var(--fink-color-mute-variant);
		box-shadow: none;
	}
}`,"KOL-BADGE":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`,"KOL-MODAL":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`,"KOL-DRAWER":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}`}),k={primary:{light:"#005ba9",dark:"#005ba9",$description:"Gent-Blau (Link- und Aktionsfarbe aus dem kompilierten CSS)"},"primary-variant":{light:"#004685",dark:"#004685",$description:"abgeleitet: Gent-Blau abgedunkelt (Hover)"},secondary:{light:"#f0f0f0",dark:"color-mix(in srgb, #001823 40%, #1d1d1e)",$description:"getönte Fläche (abgeleitet)"},success:{light:"#246420",dark:"#67c85e",$description:"Gent-Grün (#246420 / #67c85e aus dem CSS)"},warning:{light:"#8a6b00",dark:"#ffdb5a",$description:"Gelb #ffdb5a als Text auf hellen Flächen 1,7:1 — light abgeleitet (#8a6b00), dark das dokumentierte Gelb"},danger:{light:"#d30c2e",dark:"#d30c2e",$description:"button-alert #d30c2e"},info:{light:"#005ba9",dark:"#7ed9ff",$description:"Gent-Blau / hellblau #7ed9ff aus dem CSS"},text:{light:"#001823",dark:"#ffffff",$description:"Gent-Dunkelblau #001823"},subtle:{light:"#5d666c",dark:"#a5adb2",$description:"Gent-Grau #687278 abgedunkelt (abgeleitet #5d666c) — Sekundärtext auf getönten Flächen ≥4,5:1"},ink:{light:"#000000",dark:"#ffffff"},surface:{light:"#ffffff",dark:"#001823",$description:"dunkle Fläche im Gent-Dunkelblau (abgeleitet)"},light:{light:"#ffffff",dark:"#0d2233",$description:"Komponentenfläche (dunkel abgeleitet)"},overlay:{light:"#ffffff",dark:"#0d2233",$description:"dunkel abgeleitet"},mute:{light:"#f0f0f0",dark:"#0d2233",$description:"abgeleitet"},"mute-variant":{light:"#cfcfcf",dark:"#3d5568",$description:"abgeleitet aus der Grau-/Blauwelt"},edge:{light:"transparent",dark:"#3d5568",$description:"Kante statt Schatten im Dunkelmodus"},visited:{light:"#005ba9",dark:"#7ed9ff",$description:"Gent dokumentiert keine Visited-Farbe; Links folgen Blau"},focus:{value:"#005ba9",$description:"Gent-Blau — Outline-Pfad gespiegelt von focus.color (PR C: beide Fokus-Pfade je Original)"},shadow:{light:"rgb(0 24 35 / 0.14)",dark:"transparent"},backdrop:{light:"rgb(0 24 35 / 0.35)",dark:"rgb(0 0 0 / 0.6)"}},m={color:{value:"#005ba9",$description:"Fokus folgt Gent-Blau"}},g={family:{value:"'Fira Sans', Arial, sans-serif",$description:"Fira Sans — im kompilierten CSS des Originals verankert, frei verfügbar"},"weight-regular":{value:"400"},"weight-medium":{value:"400"},"weight-bold":{value:"700"}},h={sm:{value:"0",$description:"Buttons im kompilierten CSS ohne border-radius (eckig)"},md:{value:"0",$description:"eckig"},lg:{value:"0",$description:"eckig"},pill:{value:"999px"}},p={color:k,focus:m,font:g,"type-scale":{xs:{value:"0.75rem"},sm:{value:"0.875rem"},md:{value:"1.125rem",$description:"Gent-Fließtext (18 px auf 20 px Wurzel)"},lg:{value:"1.375rem"},xl:{value:"1.75rem"},"2xl":{value:"2.25rem"},"3xl":{value:"3rem"}},radius:h},L=a("gent",p,u);export{L as default};
