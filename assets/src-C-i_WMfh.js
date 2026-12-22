import{t as e}from"./info-kUT91P8-.js";var t=e=>`
@layer kol-theme-component {
	${e}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
	${e}--secondary,
	${e}--normal {
		--text-background-color: transparent;
		--text-border-color: var(--fink-color-primary);
		--text-color: var(--fink-color-primary);
	}
}`,n=e=>{let{INPUT_COMPONENTS:n,focusColor:r,forComponents:i,linkStyle:a,mergeOverrides:o,neutralTableHeader:s,sharedOverrides:c,slimInputs:l,switchShape:u,tintedAlert:d}=e;return o(c,i(n,l(`var(--fink-radius-md)`)),{GLOBAL:r,"KOL-LINK":a(`hover`),"KOL-INPUT-CHECKBOX":u(),"KOL-BUTTON":t(`.kol-button`),"KOL-LINK-BUTTON":t(`.kol-link`),"KOL-TABLE-STATELESS":s(`var(--fink-color-mute)`),"KOL-TABLE-STATEFUL":s(`var(--fink-color-mute)`),"KOL-ALERT":`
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
		box-shadow: var(--fink-elevation-2);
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
}`})},r={color:{primary:{light:`#0A8276`,dark:`#4fc0b3`,$description:`Ocean500; im Dunkel abgeleitet aufgehellt (#4fc0b3), weil Ocean als Text auf Schwarz nur 4,0:1 erreicht`},"primary-variant":{light:`#08665C`,dark:`#7ad4c9`,$description:`Hover: light Ocean600, dark abgeleitet heller`},secondary:{light:`#F7F7F7`,dark:`#3C3A39`,$description:`Engineering100 / Engineering600`},success:{light:`#4CA460`,dark:`#4CA460`,$description:`Green500; Dark-Variante nicht definiert`},warning:{light:`#E16B25`,dark:`#E16B25`,$description:`Orange500; Dark-Variante nicht definiert`},danger:{light:`#CD002F`,dark:`#ff92a0`,$description:`Red500; im Dunkel abgeleitet aufgehellt (#ff92a0) für Text-Kontrast`},info:{light:`#0A8276`,dark:`#0A8276`,$description:`keine Info-Stufe definiert; Ocean übernimmt`},text:{light:`#1D1D1D`,dark:`#FFFFFF`,$description:`black/white`},subtle:{light:`#6e6a68`,dark:`#BFBBBB`,$description:`Engineering500 (#8d8786) abgedunkelt (abgeleitet #6e6a68) für ≥4,5:1 auf Engineering100`},ink:{light:`#000000`,dark:`#FFFFFF`},surface:{light:`#FFFFFF`,dark:`#3C3A39`,$description:`white / Engineering600`},light:{light:`#FFFFFF`,dark:`#3C3A39`,$description:`white / Engineering600; die Engineering-Skala trennt keine höheren Ebenen`},overlay:{light:`#FFFFFF`,dark:`#3C3A39`,$description:`white / Engineering600`},mute:{light:`#F7F7F7`,dark:`#3C3A39`,$description:`Engineering100 / Engineering600`},"mute-variant":{light:`#BFBBBB`,dark:`#8D8786`,$description:`Engineering300 / Engineering400`},edge:{light:`transparent`,dark:`#8D8786`,$description:`Kante statt Schatten im Dark Mode`},visited:{light:`#08665C`,dark:`#0A8276`,$description:`Infineon dokumentiert keine Visited-Stufe; Links folgen Ocean`},shadow:{light:`rgb(29 29 29 / 0.12)`,dark:`transparent`,$description:`ifxShadow100-Farbe rgba(29,29,29,0.12)`},backdrop:{light:`rgb(29 29 29 / 0.2)`,dark:`rgb(0 0 0 / 0.6)`,$description:`Overlay-Tokens light rgba(29,29,29,0.2)`},focus:{value:`#0A8276`,$description:`Fokus folgt Ocean; dark abgeleitet auf #4fc0b3 (primary dark (Ocean aufgehellt)) — sichtbarer Fokus auf dunkler Fläche`,light:`#0A8276`,dark:`#4fc0b3`}},focus:{color:{value:`#0A8276`,$description:`Ring-Pfad gespiegelt von color.focus — Fokus folgt Ocean; dark abgeleitet auf #4fc0b3 (primary dark (Ocean aufgehellt)) — sichtbarer Fokus auf dunkler Fläche`,light:`#0A8276`,dark:`#4fc0b3`}},space:{base:{value:`0.5rem`,$description:`$ifxBase = 8px, an KoliBri --kolibri-spacing übergeben`}},radius:{sm:{value:`4px`,$description:`ifxRadius50`},md:{value:`8px`,$description:`ifxRadius100`},pill:{value:`9999px`,$description:`ifxRadiusRound`}},elevation:{1:{value:`0 1px 4px var(--fink-color-shadow)`,$description:`abgeleitet aus ifxShadow100`},2:{value:`0 4px 16px var(--fink-color-shadow)`,$description:`$ifxShadow100: 0 4px 16px 0 rgba(29,29,29,0.12)`},3:{value:`0 8px 24px var(--fink-color-shadow)`,$description:`abgeleitet aus ifxShadow100`}},font:{family:{value:`"Source Sans 3", Arial, sans-serif`,$description:`frei verfügbar, im Original verankert`},"weight-medium":{value:`600`,$description:`Semibold, über @font-face definiert`},"weight-bold":{value:`600`}}},i=(t=>t.defineFinkTheme({...e,base:`kolibri`,tokens:r,overrides:n(t)}));export{i as default};