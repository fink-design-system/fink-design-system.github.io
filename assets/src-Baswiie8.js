import{t as e}from"./info-7lGGjJOt.js";var t=e=>`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-pill);
	}
	${e}__text {
		font-weight: var(--fink-font-weight-medium);
		transition: background-color var(--fink-motion-duration-fast) var(--fink-motion-easing), box-shadow var(--fink-motion-duration-fast) var(--fink-motion-easing);
	}
}`,n=e=>{let{INPUT_COMPONENTS:n,focusColor:r,forComponents:i,mergeOverrides:a,neutralTableHeader:o,sharedOverrides:s,slimInputs:c,switchShape:l,tintedAlert:u}=e;return a(s,i(n,c(`var(--fink-radius-md)`)),{GLOBAL:r,"KOL-INPUT-CHECKBOX":l(),"KOL-BUTTON":t(`.kol-button`),"KOL-LINK-BUTTON":t(`.kol-link`),"KOL-TABLE-STATELESS":o(`var(--fink-color-mute)`),"KOL-TABLE-STATEFUL":o(`var(--fink-color-mute)`),"KOL-ALERT":`
@layer kol-theme-component {
	:host {
		--border-radius: var(--fink-radius-md);
	}
}
${u}`,"KOL-CARD":`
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
}`})},r={color:{primary:{light:`#068227`,dark:`#96F5AF`,$description:`primary-40 als text-sicheres Grün / Mint Beam als dunkle Akzentstufe`},"primary-variant":{light:`#068227`,dark:`#96F5AF`,$description:`keine separate Hover-Stufe im PR dokumentiert`},secondary:{light:`color-mix(in srgb, #96f5af 30%, #ffffff)`,dark:`color-mix(in srgb, #068227 30%, #1d1d1e)`,$description:`Mint als getönte Fläche (30 %) statt Vollfläche, damit Text in Markenfarbe ≥4,5:1 erreicht`},success:{light:`#068227`,dark:`#96F5AF`,$description:`Feedback folgt der Mint-Palette`},warning:{light:`#5A5959`,dark:`#ffe08a`,$description:`im Original nicht definiert; abgeleitete helle Tönung`},danger:{light:`#5A5959`,dark:`#ffb3ab`,$description:`im Original nicht definiert; abgeleitete helle Tönung für den Dunkelmodus`},info:{light:`#5A5959`,dark:`#b3d9ff`,$description:`im Original nicht definiert; abgeleitete helle Tönung`},text:{light:`#1D1D1E`,dark:`#F4F4F4`,$description:`color-scheme.css: light-dark(#1d1d1e, #f4f4f4)`},subtle:{light:`#5A5959`,dark:`#a9a8a9`,$description:`Sekundärgrau; im Dunkel aufgehellt (#a9a8a9), da #5a5959 auf dunkler Fläche nur 2,4:1 erreicht`},ink:{light:`#1D1D1E`,dark:`#F4F4F4`},surface:{light:`#FFFFFF`,dark:`#1D1D1E`,$description:`color-scheme.css: light-dark(#ffffff, #1d1d1e)`},light:{light:`#F4F4F4`,dark:`#1D1D1E`,$description:`SURFACE_CONTAINER #f4f4f4; Dark entspricht der Textfläche`},overlay:{light:`#FFFFFF`,dark:`#1D1D1E`,$description:`Fläche der Modals`},mute:{light:`#F4F4F4`,dark:`#1D1D1E`,$description:`SURFACE_CONTAINER`},"mute-variant":{light:`#5A5959`,dark:`#5A5959`,$description:`Sekundärgrau als Linienfarbe`},edge:{light:`transparent`,dark:`#5A5959`,$description:`Kante statt Schatten im Dark Mode`},visited:{light:`#068227`,dark:`#96F5AF`,$description:`Links folgen Primary`},shadow:{light:`rgb(29 29 30 / 0.2)`,dark:`transparent`,$description:`kol-shadow-Basis rgb(29 29 30 / 0.2) aus elevation.scss`},backdrop:{light:`rgb(29 29 30 / 0.35)`,dark:`rgb(0 0 0 / 0.6)`,$description:`aus dem Fink-Raster`},focus:{value:`#068227`,$description:`Fokus folgt Primary; dark abgeleitet auf #96F5AF (primary dark (Mint Beam)) — sichtbarer Fokus auf dunkler Fläche`,light:`#068227`,dark:`#96F5AF`}},focus:{color:{value:`#068227`,$description:`Ring-Pfad gespiegelt von color.focus — Fokus folgt Primary; dark abgeleitet auf #96F5AF (primary dark (Mint Beam)) — sichtbarer Fokus auf dunkler Fläche`,light:`#068227`,dark:`#96F5AF`}},radius:{sm:{value:`8px`,$description:`halbe Kartenstufe, abgeleitet; im PR nur 16/24 dokumentiert`},md:{value:`16px`,$description:`Karten-Radius aus dem PR (--kolibri-border-radius-card)`},lg:{value:`24px`,$description:`Modal-Radius aus dem PR`}},control:{"switch-track":{value:`999px`,$description:`Switch pillenförmig (Strategie-Beleg #6: Dyou pill; volle Rundung statt Karten-Radius)`}}},i=(t=>t.defineFinkTheme({...e,base:`kolibri`,tokens:r,overrides:n(t)}));export{i as default};