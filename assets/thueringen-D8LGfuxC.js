import{b as a}from"./brand-Ck-wqBeP.js";import{m as i,j as o,s as n,t as l,f as d,p as r,r as s,n as c,l as g,h,q as u,I as f}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-DzeMwG5b.js";import"./preload-helper-PPVm8Dsz.js";const t=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--primary {
		--text-background-color: var(--fink-color-primary);
		--text-border-color: var(--fink-color-primary);
		--text-color: var(--fink-color-light);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: var(--fink-color-secondary);
		--text-border-color: var(--fink-color-secondary);
		--text-color: var(--fink-color-text);
	}
	${e}--danger {
		--text-background-color: var(--fink-color-danger);
		--text-border-color: var(--fink-color-danger);
		--text-color: var(--fink-color-light);
	}
}`,k=i(n,o(f,u("var(--fink-radius-md)")),{GLOBAL:`${d}${h({width:"2px",style:"dashed",offset:"2px"})}`,"KOL-BUTTON":t(".kol-button"),"KOL-LINK-BUTTON":t(".kol-link"),"KOL-LINK":g("always"),"KOL-NAV":c("var(--fink-color-primary)"),"KOL-INPUT-CHECKBOX":s(),"KOL-TABLE-STATELESS":r("var(--fink-color-mute)"),"KOL-TABLE-STATEFUL":r("var(--fink-color-mute)"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${l}`,"KOL-CARD":`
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
}`}),m={primary:{light:"#00668f",dark:"#a1d2e6",$description:"Petrol: --th-primary / btn-primary-Fläche; dark abgeleitet auf --th-color-blue-light für ≥4,5:1 auf dunkler Fläche"},"primary-variant":{light:"#004866",dark:"#c8e1eb",$description:"--th-color-blue-xdark als Hover/aktiv; dark abgeleitet auf --th-color-blue-xlight"},secondary:{light:"#e4eef2",dark:"#173041",$description:"btn-secondary-Fläche --th-color-blue-xxlight (schwarze Schrift darauf: 17:1); dark abgeleitet dunkler Petrolton"},success:{light:"#326400",dark:"#6ab023",$description:"--th-color-green1-xdark (Original-Basis green1 #6ab023 / green1-dark #418000): Erfolgstext steht im Showcase auch auf der getönten Erfolgfläche — #418000 hätte dort nur 3,44:1, #326400 ≥4,5:1; dark abgeleitet auf green1"},warning:{light:"#a66100",dark:"#ffa324",$description:"--th-color-orange-dark (Original-Basis orange #f18c00 hat nur 2,5:1 als Textfarbe — abgeleitet auf die dunkle Stufe); dark auf orange-light"},danger:{light:"#be2c13",dark:"#ff6247",$description:"--th-color-red-dark = zugleich die Original-Fokus-Farbe; die Signal-Koralle #e53517 hat nur 3,3:1 als Textfarbe (abgeleitet auf die dunkle Stufe); dark auf red-light"},info:{light:"#0089c1",dark:"#a1d2e6",$description:"--th-color-blue; dark abgeleitet auf blue-light"},text:{light:"#000000",dark:"#ecebf5",$description:"--th-body-color Schwarz; dark abgeleitet"},subtle:{light:"#525252",dark:"#a9a7bd",$description:"abgeleitet von gray-xdark #666 abgedunkelt (#525252 kommt im Original-CSS vor): Sekundärtext steht im Showcase auch auf der gedämpften Fläche (#d7d7d7), dort wären 3,98:1 — ≥4,5:1 erforderlich"},ink:{light:"#000000",dark:"#ecebf5",$description:"--th-black; dark abgeleitet"},surface:{light:"#ebebeb",dark:"#121120",$description:"--th-body-bg: die Seitenfläche ist grau, Komponenten liegen weiß darauf; dark abgeleitet"},light:{light:"#ffffff",dark:"#1b1a2c",$description:"Komponentenfläche weiß auf grauer Seite; dark abgeleitet"},overlay:{light:"#ffffff",dark:"#24233a",$description:"Dialoge wie Komponenten weiß; dark abgeleitet"},mute:{light:"#d7d7d7",dark:"#25243a",$description:"--th-color-gray-xlight als gedämpfte Fläche; dark abgeleitet"},"mute-variant":{light:"#c5c5c5",dark:"#3f3d57",$description:"--th-color-gray-light als Rahmenton; dark abgeleitet"},edge:{light:"transparent",dark:"#4b4966",$description:"keine Kanten im hellen Original; dark abgeleitet"},visited:{light:"#000000",dark:"#a9a7bd",$description:"--th-color-link-visited-fg: besuchte Links sind im Original schwarz; dark abgeleitet"},focus:{light:"#be2c13",dark:"#ffe800",$description:"--th-color-focus = red-dark, als gestrichelte 2px-Kontur (siehe focusForm); auf dunklen Petrolflächen schaltet das Original auf Gelb (--th-color-yellow2 #ffe800) — abgeleitet aufs Dark übertragen"},shadow:{light:"rgb(0 0 0 / 0.14)",dark:"transparent",$description:"abgeleitet; das Original arbeitet fast nur mit Rahmen, kaum Schatten"},backdrop:{light:"rgb(0 0 0 / 0.5)",dark:"rgb(0 0 0 / 0.6)",$description:"abgeleitet"}},b={family:{value:'"Source Sans 3", "Source Sans Pro", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif',$description:"Original lädt Source Sans Pro (OFL) als drei eigene Familiennamen je Schriftschnitt (Regular/Bold/Italic); hier zur einen Familie zusammengeführt, Source Sans 3 ist der aktuelle Name derselben Schrift"},"weight-regular":{value:"400",$description:"--th-body-font-weight"},"weight-medium":{value:"700",$description:"das Original kennt 400/700/900; Tasten und Kopfzeilen nutzen den Bold-Schnitt — medium = bold = 700 (abgeleitet)"},"weight-bold":{value:"700",$description:"siehe weight-medium (abgeleitet)"}},p={sm:{value:"2px",$description:"dominanter Radius des Originals (35 Deklarationen border-radius:2px)"},md:{value:"2px",$description:"wie sm — das Original rundet Bedienelemente nur minimal"},lg:{value:"1rem",$description:"große Boxen/Karten"},pill:{value:"999px",$description:"50rem im Original für Rundsiegel/Kreise"}},v={"switch-track":{value:"2px",$description:"abgeleitet — das Original kennt keine Switch; Track folgt der 2px-Formensprache"},"switch-thumb":{value:"999px",$description:"abgeleitet — Knob bleibt Kreis"}},$={color:m,font:b,radius:p,control:v},K=a("thueringen",$,k);export{K as default};
