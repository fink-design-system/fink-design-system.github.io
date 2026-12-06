import{b as o}from"./brand-Da-izZCe.js";import{m as i,j as n,s as l,t as d,f as s,p as t,l as k,c as r,r as c,h as u,q as f,I as h}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-BET4qSNh.js";import"./preload-helper-PPVm8Dsz.js";const a=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-regular);
		padding: 0 var(--fink-space-4);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
}`,g=i(l,n(h,f("var(--fink-radius-md)")+r("md")),{GLOBAL:`${s}${u({ring:"0 0 0 2px light-dark(#ffffff, #000000), 0 0 0 4px oklch(56.84% 0.0521 275.8), 0 0 0 6px light-dark(oklch(82.73% 0.0236 275.8), oklch(30.72% 0.0459 276.7))"})}`,"KOL-INPUT-CHECKBOX":c(),"KOL-BUTTON":a(".kol-button")+r("md"),"KOL-LINK-BUTTON":a(".kol-link")+r("md"),"KOL-LINK":k("always","1px"),"KOL-TABLE-STATELESS":t("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":t("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${d}`,"KOL-CARD":`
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
		--border-radius: var(--fink-radius-md);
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
}`}),m={primary:{light:"#1A3DA5",dark:"#8593d6",$description:"kern-color-action-default; im Dunkel abgeleitet aufgehellt (#8593d6) für Text-Kontrast"},"primary-variant":{light:"#1A3DA5",dark:"#aab5ee",$description:"Hover im Dunkel abgeleitet heller statt dunkler"},secondary:{light:"#E0F4FC",dark:"#171A2B",$description:"feedback-info-background / Textton als dunkle Fläche"},success:{light:"#006B51",dark:"#35b28a",$description:"kern-color-feedback-success; im Dunkel abgeleitet aufgehellt (Tonfarbe als Text auf dunkler Fläche ≥4,5:1)"},warning:{light:"#8A4F00",dark:"#d99a2b",$description:"kern-color-feedback-warning; im Dunkel abgeleitet aufgehellt (Tonfarbe als Text auf dunkler Fläche ≥4,5:1)"},danger:{light:"#BD0F09",dark:"#ff6257",$description:"kern-color-feedback-danger; im Dunkel abgeleitet aufgehellt (Tonfarbe als Text auf dunkler Fläche ≥4,5:1)"},info:{light:"#006490",dark:"#4db3d9",$description:"kern-color-feedback-info; im Dunkel abgeleitet aufgehellt (Tonfarbe als Text auf dunkler Fläche ≥4,5:1)"},text:{light:"#171A2B",dark:"#FFFFFF",$description:"kern-color-layout-text-default"},subtle:{light:"#404565",dark:"#A5AAC3",$description:"text-muted / Border-Ton als dunkle Sekundärstufe"},ink:{light:"#000000",dark:"#FFFFFF"},surface:{light:"#FFFFFF",dark:"#171A2B",$description:"layout-background-default; Dark-Modus bei KERN nicht dokumentiert"},light:{light:"#FFFFFF",dark:"#171A2B",$description:"layout-background-default"},overlay:{light:"#FFFFFF",dark:"#171A2B",$description:"layout-background-default"},mute:{light:"#FFFFFF",dark:"#171A2B",$description:"KERN kennt nur default und hued als Flächen; hued ohne aufgelösten Wert"},"mute-variant":{light:"#A5AAC3",dark:"#404565",$description:"kern-color-layout-border"},edge:{light:"transparent",dark:"#404565",$description:"Kante statt Schatten im Dark Mode"},visited:{light:"#1A3DA5",dark:"#1A3DA5",$description:"Visited als eigenes Action-Token referenziert, ohne aufgelösten Wert"},shadow:{light:"rgb(23 26 43 / 0.14)",dark:"transparent",$description:"neutraler Schatten im Textton"},backdrop:{light:"rgb(23 26 43 / 0.35)",dark:"rgb(0 0 0 / 0.6)",$description:"aus dem Fink-Raster"},focus:{value:"#1A3DA5",$description:"KERN setzt den Fokus als dreistufigen Box-Shadow auf Action-Tokens; Fink nutzt einen Fokusring; dark abgeleitet auf #8593d6 (primary dark (action aufgehellt)) — sichtbarer Fokus auf dunkler Fläche",light:"#1A3DA5",dark:"#8593d6"}},p={color:{value:"#1A3DA5",$description:"Ring-Pfad gespiegelt von color.focus — Fokus auf Action-Tokens; dark abgeleitet auf #8593d6 (primary dark (action aufgehellt)) — sichtbarer Fokus auf dunkler Fläche",light:"#1A3DA5",dark:"#8593d6"}},F={sm:{value:"2px",$description:"kern-metric-border-radius-small"},md:{value:"4px",$description:"kern-metric-border-radius-default"},lg:{value:"8px",$description:"kern-metric-border-radius-large"}},b={"height-md":{value:"3rem",$description:"48px — --kern-metric-dimension-x-large (.kern-btn min-height, Fallback im kern.css); Kontrollhöhe des Originals"}},A={family:{value:'"Fira Sans", Arial, sans-serif',$description:"frei verfügbar, im Original verankert; KoliBris theme-kern nutzt @fontsource/fira-sans"}},v={color:m,focus:p,radius:F,control:b,font:A},D=o("kern",v,g);export{D as default};
