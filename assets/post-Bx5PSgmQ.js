import{b as i}from"./brand-Ck-wqBeP.js";import{m as o,j as n,s as a,t as s,f as d,p as r,r as l,l as c,q as g,I as k}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const t=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: var(--fink-color-mute);
		--text-border-color: var(--fink-color-mute);
		--text-color: var(--fink-color-text);
	}
	/* Postgelb trägt weder hellen noch dunklen Text in beiden Schemata: hell → Tinte, dunkel →
	   der dunkle Light-Token (Sandgrau). light-dark() macht den Button-Text schemaabhängig. */
	${e}--primary {
		--text-color: light-dark(var(--fink-color-ink), var(--fink-color-light));
	}
}`,p=o(a,n(k,g("var(--fink-radius-md)")),{GLOBAL:d,"KOL-LINK":c("always"),"KOL-INPUT-CHECKBOX":l(),"KOL-BUTTON":t(".kol-button"),"KOL-LINK-BUTTON":t(".kol-link"),"KOL-TABLE-STATELESS":r("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":r("var(--fink-color-mute)"),"KOL-ALERT":`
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
}`}),h={primary:{light:"#FFCC00",dark:"#FFCC00",$description:"postyellow; eine Dark-Variante ist im Token-Export nicht definiert"},"primary-variant":{light:"#FFCC00",dark:"#FFCC00",$description:"keine dokumentierte Hover-Stufe; KoliBri-Hover bleibt auf der Markenfarbe"},secondary:{light:"#F0EFED",dark:"#373632",$description:"sandgrey.006 / sandgrey.080"},success:{light:"#107800",dark:"#55E543",$description:"notification green / night"},warning:{light:"#D93D00",dark:"#FF8D13",$description:"notification orange / night"},danger:{light:"#B20000",dark:"#FF7575",$description:"notification red / night"},info:{light:"#0050A1",dark:"#D6EDFF",$description:"notification blue / night"},text:{light:"#050400",dark:"#FFFFFF",$description:"body fg: sandgrey.100 / brand.white"},subtle:{light:"#373632",dark:"#CDCCC8",$description:"sandgrey.080 / sandgrey.020, gespiegelte Skalenpositionen"},ink:{light:"#000000",dark:"#FFFFFF"},surface:{light:"#FAFAFA",dark:"#373632",$description:"body bg: sandgrey.002 / sandgrey.080"},light:{light:"#FFFFFF",dark:"#1E1D19",$description:"Komponentenfläche: white / sandgrey.090"},overlay:{light:"#FFFFFF",dark:"#1E1D19",$description:"white / sandgrey.090"},mute:{light:"#F0EFED",dark:"#1E1D19",$description:"sandgrey.006 / sandgrey.090"},"mute-variant":{light:"#CDCCC8",dark:"#373632",$description:"sandgrey.020 / sandgrey.080 als Linienfarbe"},edge:{light:"transparent",dark:"#373632",$description:"Kante statt Schatten im Dark Mode"},visited:{light:"#0050A1",dark:"#D6EDFF",$description:"Post dokumentiert keine Visited-Stufe; Links folgen Info"},shadow:{light:"rgb(0 0 0 / 0.2)",dark:"transparent",$description:"Elevation-Tokens der Post liegen zwischen rgba(0,0,0,0.16) und 0.24"},backdrop:{light:"rgb(5 4 0 / 0.5)",dark:"rgb(5 4 0 / 0.6)",$description:"darksand-Alpha-Skala"},focus:{light:"#050400",dark:"#ffffff",$description:"Postgelb dokumentiert keinen Fokus; neutraler Dunkelton mit ausreichendem Kontrast"}},u={color:{value:"#050400",$description:"Ring-Pfad gespiegelt von color.focus (neutraler Dunkelton)"}},f={"weight-medium":{value:"700",$description:"Post kennt 400/700/900; die mittlere Rolle ist 700"},"weight-bold":{value:"900"}},m={1:{value:"0 1px 2px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)",$description:"post.core.elevation/1 (boxShadow 0 1 2 0 + 0 0 2 0, Schwarz 16 %)"},2:{value:"0 2px 4px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)",$description:"post.core.elevation/2 (0 2 4 0 + 0 0 2 0, Schwarz 16 %)"},3:{value:"0 4px 8px rgba(0, 0, 0, 0.16), 0 0 2px rgba(0, 0, 0, 0.16)",$description:"post.core.elevation/3 (0 4 8 0 + 0 0 2 0, Schwarz 16 %)"}},F={color:h,focus:u,"type-scale":{lg:{value:"1.125rem",$description:"Typo-Stufe 18"}},font:f,elevation:m},x=i("post",F,p);export{x as default};
