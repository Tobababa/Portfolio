# Testnoter — opdateret 14. december 2026

## Seneste: langsommere scroll-animationer

Animationerne er kontrolleret i Chrome ved 390 og 1440 px. Faktisk CSS-varighed: 1200 ms. Første startpause: 120 ms; projektkortenes forsinkelser er 120/320/520 ms. Begyndelsen har opacity 0 og translateY 44 px. Efter 300 ms er opacity ca. 0,594 og translateY ca. 17,85 px, hvilket bekræfter en gradvis overgang. Mobil-/desktopbilleder af denne fase er visuelt gennemgået. Kun transform og opacity animeres; dokumenthøjden ændres ikke. Gentagen scroll starter ikke nye animationer. Fokus viser kortet straks og efterlader det synligt, når fokus flyttes videre. Manglende/defekt observer, ingen JavaScript og reduceret bevægelse kontrolleres fortsat. Kameraets kode og øvrige layout er uændret i denne rettelse.

## Seneste billedrettelse efter Tobias' feedback

Filmstill og Premiere Pro-felt har samme grå baggrund som app-felterne. Filmstill og appens nabofelt har identisk højde på desktop. Begge Premiere-eksempler er synlige som større udsnit uden dokumentets hvide margener; visuel kontrol afslørede først en konflikt med den gamle max-height-regel, som er rettet med en mere præcis selector. Originalbilledet er bevaret. Afprøvet ved 320, 390, 768, 1024 og 1440 px uden vandret overflow eller JavaScript-exceptions. Visuelt gennemgået på mobil og desktop. Den eksisterende HTML/CSS/JS-kontrol består; kamera og video er ikke ændret i denne rettelse.

## 14. december: scroll, SEO, desktop-mockups og demo-knap

- HTML/CSS/JavaScript og lokale filreferencer består den eksisterende kontrol for alle syv sider.
- `npm run test:seo`: unikke titler og beskrivelser, lang/viewport, én canonical, Open Graph-adresser, 1200 × 630 JPEG-previews, JSON-LD-syntaks og typer, ét h1/logisk h2/h3, syv sitemap-URL'er og robots tilladelse. Baseadresse: https://tobiasalstrup.dk/. En alternativ undermappe kontrolleres også uden at ændre produktionens adresse.
- `npm run test:scroll`: faktisk CSS-animationstart måles ved 390 og 1440 px. Projektkort animeres én gang med 0/90/180 ms forsinkelse. Op/ned-scroll gentager ikke animationen. Dokumenthøjden er uændret. Reduceret bevægelse stopper effekter; ingen JavaScript, manglende observer og en observer, som kaster en fejl, efterlader kortene synlige.
- VoksenCrap: desktop-boksens højde er 610 px, billedindholdets bredde 266 px ved 1440 px og object-fit contain; billedets naturlige proportioner er bevaret. Mobilen bruger fortsat det tidligere 350 × 350 cover-felt ved 390 px. Screenshots er visuelt gennemgået. De tre skærmbilleder viser nu markant mere af appen på desktop.
- Den fulde browsertest består 35 side-/breddekombinationer, navigation, mail, native demoreel-afspilning/pause/søgning og introens normal-/fejlforløb. Automatisk model/LCD-overgang og to efterfølgende demo-afspilninger ved både 390 og 1440 px består. Ekstra klik starter ikke parallelle scener; canvas frigives, og fokus/scroll/inert genskabes efter hver afspilning. Normal navigation gentager fortsat ikke introen.
- Seneste axe-kørsel rapporterede ingen overtrædelser i de syv testede sider. Tidligere dokumenterede fejl inde i YouTubes afspillere kan variere med deres indlæsning og version; dette er ikke en fuld WCAG-audit.
- Ingen lokale HTTP-fejl eller uafklarede JavaScript-exceptions i den fulde browsertest. SEO-testen er en lokal kodekontrol, ikke en ekstern Schema.org-/Google-validering eller en bekræftelse på indeksering.
- Den brede responsive test består 63 kombinationer af syv sider og ni viewportstørrelser (320 × 568 til 2560 × 1440 inklusive liggende mobil). Ingen vandret overflow, delte korttitler eller footer, der ikke når bunden. Produktionspakken er genereret og HTML-/SEO-kontrolleret efter pakning.

Offentlig HTTPS-adgang til domænet kunne ikke verificeres via webværktøjet. Liveindlæsning, sitemap/robots, sociale previews, canonical-svar og videoer skal kontrolleres på webhotellet efter upload. Der er ikke udført en ny målgruppebrugertest eller publicering.

## 11. december: Figma-opdatering og automatisk kamera

`npm run check` består for alle syv sider: HTML-validering, CSS-/JS-syntaks og lokale filreferencer. Chrome-browsertesten består 35 side-/breddekombinationer ved 320, 390, 768, 1024 og 1440 px. Billeder indlæses, hver side har ét h1, navigationen har den nye rækkefølge i header/footer, og mailto findes på Om mig og Kontakt. Ingen lokale HTTP-fejl eller JavaScript-exceptions i de afprøvede flows.

Demoreel: eksisterende MP4, 1920 × 1080, 44,842 sekunder. Ingen autoplay. Afspilning, pause og søgning til 20 sekunder består. Forsiden har én native reel og ingen YouTube-iframe. VoksenCrap har fortsat de to indlejrede casefilm.

Automatisk intro er afprøvet ved 390 og 1440 px. Modeldownload og LCD-billede blev holdt tilbage hver for sig: tilstanden forbliver loading, indtil begge er frigivet. Derefter starter orbit/LCD-overgangen uden klik. Én canvas, ingen startknap, korrekt inert/fokus, Tab på spring-over, resize under bevægelsen og fungerende indhold efter afslutning. Hjem-link, reload og et nyt besøg på index uden hash i samme session gentager ikke introen.

Afbrudt modeldownload, spring-over under indlæsning, faktisk 12-sekunders timeout, utilgængelig WebGL, tab af WebGL-kontekst under animation, blokeret sessionStorage og ingen JavaScript er afprøvet. Alle giver adgang til indhold og navigation. Reduceret bevægelse springer introen over og holder heroen stille.

Seneste axe-kørsel: ingen rapporterede fejl i portfolioens egne elementer. Tre fejltyper findes inde i de eksterne YouTube-afspillere på VoksenCrap: aria-allowed-attr, aria-prohibited-attr og button-name. De varierer med YouTubes afspillerversion. Der påstås ikke fuld WCAG-overholdelse.

Desktop-/mobilscreenshots er sammenlignet med Figma for hero, reel, projektkort, cases og Om mig. Silhuetproportioner og kontaktmail er bevaret. Genererede screenshots og rapporter ligger i tmp; udvalgte beviser gemmes i docs/testbilleder. Det er lokale Chrome-tests, ikke fysisk enhedstest eller målgruppebrugertest. Webhotellet er ikke testet.

Den særskilte responsive kontrol er gentaget efter de sidste layoutrettelser: 63 kombinationer ved ni viewportstørrelser, 320 × 568 til 2560 × 1440, inklusive liggende mobil. Ingen vandret overflow eller delte korttitler ved normal tekst. Footeren har fuld bredde og når vinduets bund ved sidens slutning.

Alle syv sider er desuden kontrolleret igen ved 320 px med 200% tekst: ingen vandret overflow. Produktionsfilerne er kopieret til dist med den eksisterende pakkekommando.

## Seneste efterkontrol: footer og responsivitet

Fejlen med lys baggrund under footeren blev reproduceret før rettelsen. Efter rettelsen er alle syv sider kontrolleret ved 320 × 568, 390 × 844, 568 × 320, 768 × 1024, 820 × 1180, 1024 × 768, 1440 × 900, 1920 × 1080 og 2560 × 1440: 63 kombinationer. Ingen vandret overflow. Footerens venstre/højre kant matcher sidebredden, og dens underkant når vinduets bund ved sidens slutning (tolerance under 1 px). Ingen projektkorttitler deles ved normal tekststørrelse.

Alle syv sider er også kontrolleret med 200% tekst ved 320 × 568, 568 × 320, 768 × 1024 og 1440 × 900: 28 kombinationer uden vandret overflow eller manglende footerbaggrund. Skip-link og fokus fungerer. Originalkameraets knap og LCD-overgang er afprøvet ved 320 × 568 og 568 × 320 uden browserfejl; knappen er inden for skærmen.

Gentag layoutkontrollen med `npm run test:responsive`, mens serveren kører. Før-/efterbilleder af Kontakt og tabletvisningens projektoversigt er gemt i docs/testbilleder. Det er Chrome-tests på lokale viewportstørrelser, ikke fysisk enhedstest eller en ny brugertest.

## Tidligere efterkontrol: teksturer fra EOSR8.blend

Den aktive GLB indeholder de to originale billedtyper fra Blender: farve og normal map. Begge blev kontrolleret til 2048 × 2048 pixels som indlejrede JPEG-data; ingen eksterne teksturfiler kræves. Kildens normalstyrke 0 er bevaret. Front, side og bagside blev visuelt gennemgået med synlige kilde-logoer og mærker.

Normal intro og LCD-overgang blev afprøvet ved 1440 × 900 og 390 × 844 uden browserfejl. Ingen tidligere kameramodel, syntetisk tekstur eller gammelt Figma-loadingbillede indlæses. Afbrudt modeldownload åbner fungerende fallback. Reduceret bevægelse åbner forsiden uden GLB-download. Dette er teknisk efterkontrol, ikke en ny brugertest.

## Tidligere efterkontrol: oprindeligt kamera og mail

Originalmodellens intro og LCD-overgang er igen afprøvet på desktop og mobil uden browserfejl. Modeldownload og fallback er kontrolleret. Ingen EOS R8-model eller gamle Figma-loadingbilleder hentes. Mailto-linket på Om mig og Kontakt er kontrolleret ved 320, 390, 768 og 1440 px, også med 200% tekst: ingen vandret overflow. Ingen mail blev sendt. Kamerahusets fine bump-tekstur blev visuelt gennemgået i browseren.

## Seneste efterkontrol: EOS R8 og video i siden

- Simuleret forsinket modeldownload: det tidligere Figma-kamerabillede findes ikke i introens DOM og bliver ikke hentet. Mørk baggrund, status, “Åbn portfolio” og spring-over er synlige.
- Ny EOS R8-model og den tilpassede LCD-overgang afprøvet ved 390 og 1440 px; ingen lokale browserfejl i disse forløb.
- Begge casefilm startet i indlejrede afspillere inde på VoksenCrap-siden. Reklamen nåede 0,27 sekunder og guiden 0,40 sekunder med `readyState=4`; pause virkede. Ingen navigation væk fra casen. Opstart krævede buffering fra YouTube.
- Forsiden har én indlejret reklamefilm og den bevarede lokale demoreel. Videolinks, som før åbnede YouTube, er fjernet fra sidernes UI.
- Tidligere noter om statisk kamerabillede som fallback og film, der åbner eksternt, er historik for første version. Aktuel fallback er status/kontroller på mørk baggrund.
- Den gentagne hovedkontrol bestod alle 35 responsive kombinationer, video og introens normal-/fejlforløb uden lokale browserfejl. axe fandt tre typer tilgængelighedsfejl inde i YouTubes eksterne mobilafspiller på forsiden (`aria-allowed-attr`, `aria-prohibited-attr`, `button-name`). De er registreret i rapporten og kan ikke rettes i portfolioens HTML. De øvrige seks sider fik ingen rapporterede axe-fejl i denne kørsel. Der påstås derfor ikke nul tilgængelighedsfejl for den indlejrede tredjepartsafspiller.

## Tekniske kontroller udført af Codex

Miljø: lokal HTTP-server, Google Chrome via Playwright på Windows. Resultaterne gælder denne lokale udviklingsversion. De er ikke en test på webhotellet eller en rigtig brugertest.

| Kontrol | Resultat |
| --- | --- |
| HTML på alle syv sider | `html-validate:recommended` bestået. Ét h1, dansk sprog, metadata, native links/knapper og semantik. |
| CSS og JavaScript | CSS-parsing og `node --check` bestået. Browseren anvender styles uden rapporterede runtimefejl. |
| Lokale filreferencer | Filer i `href`, `src` og `poster` findes. Alle viste billeder blev indlæst i browseren. |
| Responsive layouts | Alle syv sider ved 320, 390, 768, 1024 og 1440 px: ingen vandret overflow, ingen manglende billeder. 35 kombinationer. |
| Visuel kontrol | Screenshots af alle sider ved 390/1440 sammenholdt med Figma. Mobilens portrætrækkefølge og kontaktens tekstflow blev rettet. |
| 200% tekst | Forsiden ved alle fem bredder og alle syv sider ved 320 px. Testen fandt overflow i projektoverskrifter, lange ord, knapper og footer; det blev rettet med tekstombrydning og fleksible bredder. Ingen vandret overflow i efterkontrollen. |
| Automatiske tilgængelighedsregler | Første version uden embeds: ingen rapporterede overtrædelser. Efter indlejring: tre fejltyper inde i YouTubes mobilafspiller; se seneste efterkontrol ovenfor. Ingen fuld audit. |
| Tastatur | Skip-link går til `main`. Optag kan aktiveres med Enter. Tab holdes i introen, mens baggrunden er `inert`. Fokus flyttes tilbage til hovedindholdet efter afslutning. |
| Intro, normal | Front → orbit → LCD → forside gennemført ved 390 og 1440 px. Dobbeltklik starter ikke flere forløb. Resize under animation afprøvet. |
| Intro, navigation | Hjem-link fra projektoversigten og efterfølgende reload gentager ikke introen i samme session. |
| Intro, fejl | Afbrudt modeldownload, WebGL utilgængeligt, langsom model, blokeret sessionStorage og 12-sekunders timeout: indholdet kan fortsat åbnes. |
| Reduceret bevægelse | Ingen stor intro eller automatisk hero-video. Ingen GLB-download. Skift til reduceret bevægelse under en intro åbner forsiden og stopper hero. |
| Uden JavaScript | Introen er skjult. Forside og navigation til projektoversigten virker. |
| Demoreel | 44,842 sekunder, 1920 × 1080. Native kontroller, afspilning, pause, søgning til 20 sekunder og fuldskærm afprøvet. Ingen autoplay med lyd. |
| Eksterne videolinks | Tre YouTube-sider åbnet i frisk browser uden login. Forventede titler og afspillere vist. Hele filmene er ikke gennemset som del af denne kontrol. |
| Langsommere forbindelse | Mobil med 150 ms latenstid, ca. 1,6 Mbit/s og 4× CPU-throttle, reduceret bevægelse: navigation virker. Dette er simulering, ikke måling på en fysisk telefon. |
| Undermappe | Simuleret `/underfolder/`: model, moduler, projektoversigt og caselinks virker med relative stier. |

Kør `npm run check` og, med serveren åben, `npm test` for de gentagelige hovedkontroller. Rapporten ligger i `tmp/browser-report.json`, og nye screenshots ligger i `tmp/screenshots/`. Udvalgte kamerabilleder gemmes i `docs/testbilleder/` som procesbevis. De er dokumentation og indgår ikke i produktion.

## Kendte begrænsninger

- Ikke testet på fysisk iPhone/Android, Safari, Firefox eller webhotellet. Mobilbredder i Chrome er ikke en fuld erstatning for disse tests.
- Automatisk axe-kontrol kan ikke afgøre, om alle alt-tekster og overskrifter er gode, eller om brugeren forstår indholdet. Der er ikke gennemført en fuld WCAG 2.2 AA-audit.
- Undertekster/transskription til væsentlig tale mangler. De skal baseres på de faktiske videoer.
- Kontaktmailen er nu bekræftet og indsat som mailto-link på Om mig og Kontakt. Åbning af en faktisk mailklient afhænger af brugerens enhed; ingen mail er sendt i testen.
- To cases mangler præcist individuelt bidrag. Tattooshops endelige leverance skal bekræftes.
- LCD-preview er optaget i to faste formater og bruger cover ved andre proportioner. Overgangen er afprøvet ved desktop, mobil og resize; beskæringen kan stadig finjusteres efter Tobias' egen gennemgang.
- Modellicens og kildeophav skal bekræftes.

## Plan til rigtig tænke-højt-test — endnu ikke udført

Vælg mindst én person, der er relevant for portfolioens modtager, helst en producer, klipper eller en person, der vælger video-/kommunikationshjælp. Fortæl, at det er siden og ikke personen, der testes. Giv opgaverne én ad gangen uden at udpege knapperne.

1. Åbn siden og fortæl med egne ord, hvem Tobias er, og hvilke opgaver han kan bidrage til.
2. Find et projekt, som viser klipning, lyd eller effekter. Forklar, hvad Tobias selv lavede, og hvad gruppen lavede.
3. Find ud af, hvordan du ville kontakte Tobias om et samarbejde. Den rigtige mail er nu indsat og kan bruges til testen.

Notér personens faktiske ord, klik, tøven, fejl og eventuel hjælp. Spørg til sidst, om noget vigtigt manglede. Undgå at nøjes med “kan du lide designet?”.

| Dato og relevant modtager | Opgave | Faktisk observation/citat | Beslutning og konkret ændring | Efterkontrol |
| --- | --- | --- | --- | --- |
| Ikke udført endnu | | | | |

Gem mindst ét før-/eftereksempel af en ændring, som en rigtig observation fører til. VoksenCrap-rapportens tidligere test handlede om webappen i den case og tæller ikke som en test af denne portfolio.

## Kontrol efter upload

Åbn det offentlige link uden login, også på en fysisk mobil. Afprøv intro, spring-over, direkte caselinks, browserens tilbageknap, kontaktmail, hero-pause, demoreelens lyd/søgning/fuldskærm og begge YouTube-links. Kontrollér serverens MIME-typer og MP4 Range-svar. Notér URL, dato, enhed og de faktiske resultater her. Ingen uploadkontrol er udført endnu.
