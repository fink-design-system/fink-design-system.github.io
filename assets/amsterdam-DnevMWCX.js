import{b as a}from"./brand-Ck-wqBeP.js";import{m as i,t as o,f as n,p as r,r as d,l as s,j as l,q as c,I as m,s as u}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const t=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: light-dark(var(--fink-color-primary), var(--fink-color-text));
		--text-color: light-dark(var(--fink-color-primary), var(--fink-color-text));
	}
	/* Primär/Danger: weißer Text in beiden Schemata (Amsterdam-Blau und -Rot sind dunkel genug). */
	${e}--primary,
	${e}--danger {
		--text-color: light-dark(var(--fink-color-light), var(--fink-color-text));
	}
}`,f=i(u,l(m,c("var(--fink-radius-md)")),{GLOBAL:n,"KOL-LINK":s("always"),"KOL-INPUT-CHECKBOX":d(),"KOL-BUTTON":t(".kol-button"),"KOL-LINK-BUTTON":t(".kol-link"),"KOL-TABLE-STATELESS":r("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":r("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${o}`,"KOL-CARD":`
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
		--border-radius: var(--fink-radius-pill);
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
}`}),k={primary:{light:"#004699",dark:"#004699",$description:"interactive.default — Button-/Linkfarbe; Dark-Variante im Original nicht definiert"},"primary-variant":{light:"#003677",dark:"#003677",$description:"interactive.hover"},secondary:{light:"color-mix(in srgb, #004699 10%, #ffffff)",dark:"color-mix(in srgb, #004699 30%, #202020)",$description:"getönte Fläche aus interactive.default (abgeleitet)"},success:{light:"#00893c",dark:"#00893c",$description:"feedback.success"},warning:{light:"#ff9100",dark:"#ff9100",$description:"feedback.warning"},danger:{light:"#ec0000",dark:"#ec0000",$description:"feedback.error — das Amsterdam-Rot"},info:{light:"#009de6",dark:"#009de6",$description:"feedback.info"},text:{light:"#202020",dark:"#ffffff",$description:"text.default / text.inverse"},subtle:{light:"#696969",dark:"#a7a7a7",$description:"text.secondary (#767676) abgedunkelt (abgeleitet #696969) — Sekundärtext auf getönten Flächen ≥4,5:1"},ink:{light:"#000000",dark:"#ffffff"},surface:{light:"#ffffff",dark:"#202020",$description:"background.body; dunkle Fläche abgeleitet"},light:{light:"#ffffff",dark:"#2a2a2a",$description:"Komponentenfläche; dunkler Wert abgeleitet"},overlay:{light:"#ffffff",dark:"#2a2a2a",$description:"dunkler Wert abgeleitet"},mute:{light:"#f0f0f0",dark:"#2e2e2e",$description:"abgeleitete neutrale getönte Fläche"},"mute-variant":{light:"#d1d1d1",dark:"#4d4d4d",$description:"color.separator"},edge:{light:"transparent",dark:"#4d4d4d",$description:"Kante statt Schatten im Dunkelmodus"},visited:{light:"#004699",dark:"#004699",$description:"Amsterdam dokumentiert keine Visited-Farbe; Links folgen interactive"},focus:{value:"#004699",$description:"interactive.default — Outline-Pfad gespiegelt von focus.color (PR C: beide Fokus-Pfade je Original)"},shadow:{light:"rgb(0 0 0 / 0.14)",dark:"transparent"},backdrop:{light:"rgb(0 0 0 / 0.35)",dark:"rgb(0 0 0 / 0.6)"}},p={color:{value:"#004699",$description:"interactive.default; Amsterdam dokumentiert nur outline-offset 0.25rem"}},g={family:{value:"'Amsterdam Sans', Arial, sans-serif",$description:"Original-Schrift; lokal wird der Fallback-Stack benutzt"},"weight-regular":{value:"400"},"weight-medium":{value:"400",$description:"Amsterdam nutzt 400 als Button-/Standardgewicht"},"weight-bold":{value:"700"}},v={1:{value:"0.25rem",$description:"space.xs"},2:{value:"0.5rem",$description:"space.s"},3:{value:"1rem",$description:"space.m (Minimum)"},4:{value:"1rem",$description:"space.m"},5:{value:"1.5rem",$description:"space.m (Maximum) / l (Minimum)"},6:{value:"2rem",$description:"space.l"},7:{value:"3rem",$description:"space.xl"},8:{value:"4.5rem",$description:"space.2xl (Minimum)"},base:{value:"0.25rem",$description:"kleinste Space-Stufe (xs-Minimum)"}},h={sm:{value:"0",$description:"border.radius = 0 — Amsterdam arbeitet eckig"},md:{value:"0",$description:"button.border-radius = 0"},lg:{value:"0",$description:"modal/alert border-radius = 0"},pill:{value:"999px"}},b={width:{value:"0.125rem",$description:"button.border-width = 2 px"}},$={color:k,focus:p,font:g,"type-scale":{xs:{value:"0.75rem"},sm:{value:"0.875rem"},md:{value:"clamp(1.125rem, 1.0893rem + 0.1786vw, 1.25rem)",$description:"body-text font-size (fluid)"},lg:{value:"1.5rem"},xl:{value:"2rem"},"2xl":{value:"2.5rem"},"3xl":{value:"3rem"}},space:v,radius:h,border:b},w=a("amsterdam",$,f);export{w as default};
