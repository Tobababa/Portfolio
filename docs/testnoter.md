# Testnoter — 10. december 2026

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
| Automatiske tilgængelighedsregler | axe-core med WCAG 2 A/AA, 2.1 AA og 2.2 AA-tags: ingen rapporterede overtrædelser på de syv sider. Det er ikke en fuld audit. |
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
- Kontaktmailen mangler. Kontaktsiden siger dette ærligt, men er endnu ikke en brugbar kontaktmulighed.
- To cases mangler præcist individuelt bidrag. Tattooshops endelige leverance skal bekræftes.
- LCD-preview er optaget i to faste formater og bruger cover ved andre proportioner. Overgangen er afprøvet ved desktop, mobil og resize; beskæringen kan stadig finjusteres efter Tobias' egen gennemgang.
- Modellicens og kildeophav skal bekræftes.

## Plan til rigtig tænke-højt-test — endnu ikke udført

Vælg mindst én person, der er relevant for portfolioens modtager, helst en producer, klipper eller en person, der vælger video-/kommunikationshjælp. Fortæl, at det er siden og ikke personen, der testes. Giv opgaverne én ad gangen uden at udpege knapperne.

1. Åbn siden og fortæl med egne ord, hvem Tobias er, og hvilke opgaver han kan bidrage til.
2. Find et projekt, som viser klipning, lyd eller effekter. Forklar, hvad Tobias selv lavede, og hvad gruppen lavede.
3. Find ud af, hvordan du ville kontakte Tobias om et samarbejde. Denne opgave skal køres, efter den rigtige mail er indsat.

Notér personens faktiske ord, klik, tøven, fejl og eventuel hjælp. Spørg til sidst, om noget vigtigt manglede. Undgå at nøjes med “kan du lide designet?”.

| Dato og relevant modtager | Opgave | Faktisk observation/citat | Beslutning og konkret ændring | Efterkontrol |
| --- | --- | --- | --- | --- |
| Ikke udført endnu | | | | |

Gem mindst ét før-/eftereksempel af en ændring, som en rigtig observation fører til. VoksenCrap-rapportens tidligere test handlede om webappen i den case og tæller ikke som en test af denne portfolio.

## Kontrol efter upload

Åbn det offentlige link uden login, også på en fysisk mobil. Afprøv intro, spring-over, direkte caselinks, browserens tilbageknap, kontaktmail, hero-pause, demoreelens lyd/søgning/fuldskærm og begge YouTube-links. Kontrollér serverens MIME-typer og MP4 Range-svar. Notér URL, dato, enhed og de faktiske resultater her. Ingen uploadkontrol er udført endnu.
