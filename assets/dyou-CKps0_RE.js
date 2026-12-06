import{b as t}from"./brand-Ck-wqBeP.js";import{m as a,j as o,s as n,t as s,f as d,p as e,r as l,q as c,I as u}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const r=i=>`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
	}
	${i}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
}`,k=a(n,o(u,c("var(--fink-radius-md)")),{GLOBAL:d,"KOL-INPUT-CHECKBOX":l(),"KOL-BUTTON":r(".kol-button"),"KOL-LINK-BUTTON":r(".kol-link"),"KOL-TABLE-STATELESS":e("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":e("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${s}`,"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
	.kol-card {
		border-color: transparent;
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
}`}),f={primary:{light:"#068227",dark:"#96F5AF",$description:"primary-40 als text-sicheres Grün / Mint Beam als dunkle Akzentstufe"},"primary-variant":{light:"#068227",dark:"#96F5AF",$description:"keine separate Hover-Stufe im PR dokumentiert"},secondary:{light:"color-mix(in srgb, #96f5af 30%, #ffffff)",dark:"color-mix(in srgb, #068227 30%, #1d1d1e)",$description:"Mint als getönte Fläche (30 %) statt Vollfläche, damit Text in Markenfarbe ≥4,5:1 erreicht"},success:{light:"#068227",dark:"#96F5AF",$description:"Feedback folgt der Mint-Palette"},warning:{light:"#5A5959",dark:"#ffe08a",$description:"im Original nicht definiert; abgeleitete helle Tönung"},danger:{light:"#5A5959",dark:"#ffb3ab",$description:"im Original nicht definiert; abgeleitete helle Tönung für den Dunkelmodus"},info:{light:"#5A5959",dark:"#b3d9ff",$description:"im Original nicht definiert; abgeleitete helle Tönung"},text:{light:"#1D1D1E",dark:"#F4F4F4",$description:"color-scheme.css: light-dark(#1d1d1e, #f4f4f4)"},subtle:{light:"#5A5959",dark:"#a9a8a9",$description:"Sekundärgrau; im Dunkel aufgehellt (#a9a8a9), da #5a5959 auf dunkler Fläche nur 2,4:1 erreicht"},ink:{light:"#1D1D1E",dark:"#F4F4F4"},surface:{light:"#FFFFFF",dark:"#1D1D1E",$description:"color-scheme.css: light-dark(#ffffff, #1d1d1e)"},light:{light:"#F4F4F4",dark:"#1D1D1E",$description:"SURFACE_CONTAINER #f4f4f4; Dark entspricht der Textfläche"},overlay:{light:"#FFFFFF",dark:"#1D1D1E",$description:"Fläche der Modals"},mute:{light:"#F4F4F4",dark:"#1D1D1E",$description:"SURFACE_CONTAINER"},"mute-variant":{light:"#5A5959",dark:"#5A5959",$description:"Sekundärgrau als Linienfarbe"},edge:{light:"transparent",dark:"#5A5959",$description:"Kante statt Schatten im Dark Mode"},visited:{light:"#068227",dark:"#96F5AF",$description:"Links folgen Primary"},shadow:{light:"rgb(29 29 30 / 0.2)",dark:"transparent",$description:"kol-shadow-Basis rgb(29 29 30 / 0.2) aus elevation.scss"},backdrop:{light:"rgb(29 29 30 / 0.35)",dark:"rgb(0 0 0 / 0.6)",$description:"aus dem Fink-Raster"},focus:{value:"#068227",$description:"Fokus folgt Primary; dark abgeleitet auf #96F5AF (primary dark (Mint Beam)) — sichtbarer Fokus auf dunkler Fläche",light:"#068227",dark:"#96F5AF"}},h={color:{value:"#068227",$description:"Ring-Pfad gespiegelt von color.focus — Fokus folgt Primary; dark abgeleitet auf #96F5AF (primary dark (Mint Beam)) — sichtbarer Fokus auf dunkler Fläche",light:"#068227",dark:"#96F5AF"}},g={sm:{value:"8px",$description:"halbe Kartenstufe, abgeleitet; im PR nur 16/24 dokumentiert"},md:{value:"16px",$description:"Karten-Radius aus dem PR (--kolibri-border-radius-card)"},lg:{value:"24px",$description:"Modal-Radius aus dem PR"}},m={"switch-track":{value:"999px",$description:"Switch pillenförmig (Strategie-Beleg #6: Dyou pill; volle Rundung statt Karten-Radius)"}},p={color:f,focus:h,radius:g,control:m},O=t("dyou",p,k);export{O as default};
