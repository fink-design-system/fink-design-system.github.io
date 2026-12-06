import{b as t}from"./brand-Da-izZCe.js";import{m as a,j as i,s as n,t as l,f as s,n as d,l as c,p as e,r as f,q as k,I as m}from"./info-DTt110eo-XTRFyYoy-CDFtcf8r.js";import"./index-KQw2tIyE-C-8Oh2Hx.js";import"./catalog-BET4qSNh.js";import"./preload-helper-PPVm8Dsz.js";const r=o=>`
@layer kol-theme-component {
	${o}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-base) var(--fink-motion-easing);
	}
	${o}--secondary,
	${o}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-text);
		--text-color: var(--fink-color-text);
	}
}`,u=a(n,i(m,k("var(--fink-radius-md)")),{GLOBAL:s,"KOL-INPUT-CHECKBOX":f(),"KOL-TABLE-STATELESS":e("var(--color-surface-current)"),"KOL-TABLE-STATEFUL":e("var(--color-surface-current)"),"KOL-BUTTON":r(".kol-button"),"KOL-LINK-BUTTON":r(".kol-link"),"KOL-LINK":c("always"),"KOL-NAV":d("var(--fink-color-primary)","light-dark(color-mix(in srgb, var(--fink-color-primary) 7%, transparent), color-mix(in srgb, var(--fink-color-primary) 14%, transparent))","light-dark(color-mix(in srgb, var(--fink-color-primary) 21%, transparent), color-mix(in srgb, var(--fink-color-primary) 27%, transparent))"),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
}
${l}`,"KOL-CARD":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-lg);
	}
	.kol-card {
		border-color: transparent;
		box-shadow: var(--fink-elevation-1);
	}
}`,"KOL-BADGE":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-sm);
	}
	.kol-badge {
		font-weight: var(--fink-font-weight-medium);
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
}`}),p={primary:{light:"#e20074",dark:"#f61488",$description:"--telekom-color-primary-standard"},"primary-variant":{light:"#c00063",dark:"#ec59a5",$description:"--telekom-color-primary-hovered / text-and-icon-primary-hovered"},secondary:{light:"#ffffff",dark:"#151517",$description:"Sekundäraktion als Kontur-Button wie in Scale"},success:{light:"#00734a",dark:"#00b367",$description:"--telekom-color-text-and-icon-functional-success; light: --telekom-color-text-and-icon-on-subtle-success (#00774b), weiter abgedunkelt #008653 → #00734a für 4,5:1 auf getönter Fläche"},warning:{light:"#b33c00",dark:"#f97012",$description:"--telekom-color-text-and-icon-functional-warning; light angepasst #b63d00 → #b33c00 (4,5:1 auf getönter Fläche)"},danger:{light:"#c30a03",dark:"#f8503b",$description:"--telekom-color-text-and-icon-functional-danger; light: --telekom-color-text-and-icon-on-subtle-danger (#d91308 → #c30a03) für Text auf getönter Fläche; dark angepasst #f84934 → #f8503b (4,5:1 auf getönter Fläche)"},info:{light:"#2238df",dark:"#7d94f9",$description:"--telekom-color-text-and-icon-functional-informational"},text:{light:"#000000",dark:"#ffffff",$description:"--telekom-color-text-and-icon-standard"},subtle:{light:"#595959",dark:"#a9a9aa",$description:"--telekom-color-text-and-icon-additional (65 % deckend)"},ink:{light:"#000000",dark:"#ffffff"},surface:{light:"#fbfbfb",dark:"#000000",$description:"--telekom-color-background-canvas(-subtle)"},light:{light:"#ffffff",dark:"#151517",$description:"--telekom-color-background-surface"},overlay:{light:"#ffffff",dark:"#242426",$description:"--telekom-color-background-surface-subtle (dunkel)"},mute:{light:"#efeff0",dark:"#1c1c1e",$description:"--telekom-color-ui-subtle"},"mute-variant":{light:"#dfdfe1",dark:"#39393c",$description:"--telekom-color-ui-faint"},edge:{light:"transparent",dark:"#39393c"},visited:{light:"#6c3bdb",dark:"#9a75f8",$description:"--telekom-color-text-and-icon-link-visited"},focus:{light:"#2238df",dark:"#7d94f9",$description:"--telekom-color-functional-focus-standard"},shadow:{light:"hsl(0 0% 0% / 0.1)",dark:"transparent"},backdrop:{light:"hsl(0 0% 0% / 0.5)",dark:"hsl(0 0% 0% / 0.65)",$description:"--telekom-color-background-backdrop"}},g={color:{value:"#2238df",$description:"Ring-Pfad gespiegelt von color.focus (--telekom-color-functional-focus-standard)"}},h={family:{value:'"Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif',$description:"Systemschrift ähnlich dem Vorbild (rund, geometrisch)"},"weight-medium":{value:"700"},"weight-bold":{value:"800"}},v={sm:{value:"4px",$description:"--telekom-radius-small"},md:{value:"8px",$description:"--telekom-radius-standard"},lg:{value:"12px",$description:"--telekom-radius-large"},pill:{value:"999px"}},b={1:{value:"0 4px 16px var(--fink-color-shadow), 0 2px 4px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--telekom-shadow-raised-pressed"},2:{value:"0 8px 32px var(--fink-color-shadow), 0 4px 8px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--telekom-shadow-raised-standard"},3:{value:"0 24px 96px var(--fink-color-shadow), 0 12px 24px var(--fink-color-shadow), 0 0 0 1px var(--fink-color-edge)",$description:"--telekom-shadow-overlay"}},x={"duration-fast":{value:"100ms",$description:"--telekom-motion-duration-immediate"},"duration-base":{value:"200ms",$description:"--telekom-motion-duration-transition"},easing:{value:"cubic-bezier(0.4, 0, 0.6, 1)",$description:"--telekom-motion-easing-standard"}},$={color:p,focus:g,font:h,radius:v,elevation:b,motion:x},K=t("telekom",$,u);export{K as default};
