# Udviklingslog — opdateret 14. december 2026

## 15. december – ny demoreel

Forsiden bruger den nye YouTube-version fra Tobias. Videoen indlæses i en afspiller på siden, og det direkte YouTube-link giver en ekstra vej til videoen. Den tidligere MP4 er bevaret som kilde.

## 15. december: egne bidrag i Tattooshop og Vibe-N

Tobias bekræftede, at han bidrog til designet og kodede Vibe-N-siden, og at han var med til at udvikle Tattooshop-konceptet og skrev al koden til hjemmesiden. Bidragene står nu i de to cases og i deres strukturerede data. Formuleringerne om uafklarede roller og webversionen er fjernet fra portfolioen.

## 14. december: langsommere, tydeligere scroll-animationer

Tobias oplevede, at de korte animationer lignede lag. Varigheden er derfor ændret fra 620 til 1200 ms, bevægelsen fra 10–14 til 38–44 px og kurven til en blød ease-out. Fade går fortsat hele vejen fra 0 til 1. Startpausen er 120 ms, og forskydningen mellem projektkort og sideordnede galleri-/tekstfelter er 200 ms. Ingen kamera-, billed- eller layoutsider er ændret.

Indhold under folden klargøres nu først af en fungerende observer og får sin skjulte starttilstand før indgang i vinduet. Det fjerner blinket fra synligt indhold til begyndelsen af fade-animationen. Indholdet i første viewport og heroen klargøres ikke. Ved manglende JavaScript/observer eller initialiseringsfejl er indholdet synligt. Fokus fjerner animationstilstanden permanent for elementet, og reduceret bevægelse afbryder effekterne.

Chrome-kontrol ved 390 og 1440 px viste en faktisk varighed på 1200 ms, 120 ms startpause, opacity 0 og 44 px ved start. Efter 300 ms var opacity ca. 0,594 og forskydningen ca. 17,85 px. Tastaturfokus forblev synligt efter at fokus flyttedes videre. Scroll-testen kontrollerer også én afspilning, 120/320/520 ms start på kortene, uændret dokumenthøjde og fallback/reduceret bevægelse. Dette er teknisk afprøvning efter Tobias' feedback, ikke en ny målgruppebrugertest.

## 14. december: ens billedbaggrund og tydeligere Premiere Pro

Efter Tobias' visuelle feedback har filmstill-billedet fået samme grå farve (#e8dad0) som app-mockupperne. Desktopfladen har samme højde som nabofeltet, så billedteksterne flugter. På mobil har filmstill-billedet en mindre grå ramme og bevarer sine proportioner.

Premiere Pro blev tidligere vist som en hel A4-side med store hvide margener. De to faktiske skærmbilleder vises nu som større CSS-udsnit af den samme kildefil, ved siden af hinanden på desktop og stablet på mindre skærme. Originalen er uændret, og begge eksempler er bevaret. Visuelt kontrolleret ved 390/1440 px; kontrol ved 320, 390, 768, 1024 og 1440 px fandt ingen vandret overflow eller JavaScript-fejl. HTML/CSS/JS-kontrollen består.

## 14. december: webapp-mockups, scroll, metadata og intro-demo

Tobias bad om mindre zoom på VoksenCraps desktop-skærmbilleder, diskrete scroll-animationer, individuelle metadata samt SEO/GEO. Codex læste den eksisterende kode, Git-status, Figma-desktop/mobil og style tile. Mobilvisningen af app-billederne er bevaret. Fra 64rem får de tre app-skærme 610 px høje flader med smallere, proportionelle mobilrammer. Det viser langt mere af designet end tidligere full-width cover-beskæring.

Scroll bygger på Intersection Observer og CSS. Indholdet skjules ikke på forhånd; en kort fade/14 px bevægelse starter ved indgang i vinduet. Billeder bruger en næsten umærkelig skalaændring. 620 ms og 0/90/180 ms kortforsinkelse holder effekten afdæmpet. WeakSet og unobserve forhindrer gentagelse. Reduceret bevægelse, manglende/defekt observer og ingen JavaScript efterlader indholdet synligt. Projektoversigtens kort har nu h2 efter sidens h1, med genbrug af de eksisterende kortstyles. “Videoredigering” præciserer ét sted det eksisterende ord “klipning” på Om mig.

Publiceringsadressen manglede i projektet. Codex spurgte efter den; Tobias svarede først med et ekstra ønske om en demo-knap og bekræftede derefter tobiasalstrup.dk. `site.config.json` bruger nu https://tobiasalstrup.dk/. Generatoren skriver syv unikke titler/beskrivelser, canonical, Open Graph, JSON-LD, sitemap og robots i de statiske filer før upload. Der er intet runtime-kald til metadata eller Figma. Open Graph-billeder er særskilte JPEG-udgaver af eksisterende materiale; ingen nye motiver eller personlige oplysninger er opfundet. Person, WebSite og CreativeWork beskriver kun kendte oplysninger; gruppeprojekter får ikke Tobias tilskrevet som eneforfatter. Opdatering af metadata og pakning fungerer også med en senere undermappe i den fælles adresse.

“Se kameraintro igen” i forsidens footer genbruger den eksisterende indlæsning og scene. Knappen omgår kun sessionens gentagelsesstop ved brugerens udtrykkelige klik. Events registreres én gang, canvas ryddes mellem afspilninger, og et forløbsnummer beskytter imod sene callbacks. Demoen skjules ved reduceret bevægelse; skip, fokus og almindelig navigation bevares. Originalmodel, lys og orbit/LCD-geometri er uændret.

Lokale tests er udvidet med metadata-/SEO-kontrol, scroll-once/stagger/fallback og to gentagne demoafspilninger ved både 390 og 1440 px. Den visuelle kontrol fandt ingen strækning af app-billederne. Tekniske testresultater står i testnoter. Det er ikke en målgruppebrugertest. Offentlig domæneadgang kunne ikke bekræftes i webværktøjet; upload og efterkontrol er ikke foretaget. Der gives ingen garanti for søgeresultater eller AI-omtale.

## 11. december: seneste Figma og automatisk intro

Tobias bad om at videreudvikle den eksisterende kode efter de nye danske formuleringer og mockups i Figma. Codex læste de syv indholdssider på både desktop og mobil, style tile og prototypelinks. Eksisterende HTML, fælles styles og Three.js-scene er bevaret som udgangspunkt.

Før: “Videoproduktion og webdesign”, VoksenCrap-filmsektion og en ekstra reel. Efter: “Tobias Alstrup”, den præcise nye introduktion og én “Min demoreel”-sektion med lokal 44,842 sekunders MP4, native kontroller og Figma-tekst. Casefilmene er fortsat på VoksenCrap. Navigationen er omlagt i alle 14 menuer.

Alle caseafsnit, projektbeskrivelser, Om mig og Kontakt er opdateret. Bekræftet mail og ærlige oplysninger om uafklarede roller er bevaret, selvom de ikke står sådan i Figma. Silhuettens fil har syv gennemsigtige pixels forneden; en lille placering i en beskåret baggrund fjerner mellemrummet uden at ændre proportioner. Visuel kontrol fandt et beskåret hoved i den første mobiludgave; billedets højde følger nu fladen, så hele personen er synlig.

Skarpere Figma-fills er gemt i nye WebP-filer. Flere mockup-eksporter fra MCP var tomme, og andre gav en lys rektangulær baggrund omkring enhederne. Problemerne blev meldt via Figma MCP. I stedet bruges de originale projektbilleder med CSS-rammer og beskæring efter Figma. Ingen hele webskærme er brugt som erstatning for HTML. Billedkilder og node-id'er står i asset-listen.

Før startede kameraet ved klik. Nu startes animationen fra det eksisterende async-indlæsningsforløb, efter at model, LCD-billede, poster og fonte er klar. requestAnimationFrame lader frontvisningen tegnes før bevægelsen. Tilstandskontrollen blokerer gentagelser. Optag-/Åbn-knap og tilhørende projektion/styling er fjernet; originalmodel, lys og LCD-mål er bevaret. Fejl/timeout frigiver siden direkte. Opdaterede LCD-previews viser den nye HTML-forside.

Der er udført tekniske tests og visuel sammenligning; det er ikke feedback fra en målgruppebrugertest. Se testnoter for konkrete resultater og begrænsninger. Brugeren har valgt indhold og retning; Codex har implementeret og kontrolleret ændringerne.

## Seneste rettelse: gammelt kamera og footer/responsivitet

Tobias bad om det oprindelige kamera igen og rapporterede, at footerens baggrund ikke nåede bunden. Originalmodellen og dens LCD-/grebsankre er genaktiveret med den tidligere fine bump-tekstur. EOS R8-filerne er bevaret som historik.

Fejlen blev reproduceret på Kontakt før rettelsen. Der var ca. 37 px lys stribe ved 390 × 844, 152 px ved 768 × 1024, 19 px ved 1440 × 900 og 172 px ved 1920 × 1080. Årsagen var en side, der ikke fyldte viewporten, og kontaktsektionens vilkårlige minimumshøjde på 65svh.

`#site-content` bruger nu en lodret Flexbox med min-height 100vh/100dvh. Main vokser med flex: 1 0 auto, og header/footer bevarer deres indholdshøjde. Body har samme mørke baggrund som footeren. Kontaktsektionens særlige minimumshøjde er fjernet. Footerens faktisk målte underkant når nu viewportens bund ved sidens slutning; rettelsen består altså af layout, ikke kun en baggrundsfarve.

Tabletvisningen afslørede desuden en forkert selector: `.project-card:first-child h3` matchede alle kort på projektoversigten, fordi hvert link er første barn i sit article. Hovedkortets selector er nu afgrænset, og titler bruger clamp(). Filmsektion, projektgrid, brede gallerier og casevideoer får først sidekolonner fra 64rem. Det løser den delte Tattooshop-titel og meget smalle videotekst ved 768/820 px. Introknappen har også fået maksimal bredde.

Browserkontrol: 63 kombinationer af syv sider og ni viewportstørrelser, alle med footer i fuld bredde til bunden og uden vandret overflow. 28 yderligere kombinationer med 200% tekst bestod samme kontrol. Ingen delte projektkorttitler i normal tekststørrelse. Skip-link og originalkameraets intro blev afprøvet i stående og liggende mobilformat. Dette er teknisk efterkontrol efter Tobias' egen observation, ikke en ny målgruppebrugertest.

## Tidligere rettelse: tekstureret EOS R8 fra Blender

Tobias leverede `EOSR8.blend` og bad udtrykkeligt om versionen med teksturer. Filen blev åbnet lokalt i en midlertidig portabel Blender 5.1.2 med autoexec slået fra. Den indeholder ét synligt kameramesh, R8, med 147.792 vertices og 290.811 polygoner. Materialet har koblet farvetekstur og normal map, begge pakket ind i filen som én UV-tile (1001) i 8192 × 8192 pixels. Dermed var de rigtige kildebilleder tilgængelige.

`scripts/export-textured-camera.py` udtrækker de pakkede billeder til tmp og erstatter kun billederne i hukommelsen med 2048 × 2048 webudgaver. De oprindelige UV-koordinater, geometri og materialeværdier bevares. Normal-map-styrken er 0 i kildens materiale og er bevaret. Kilden gemmes ikke om. GLB-eksporten indeholder to JPEG-billeder uden eksterne billedstier og fylder 9.446.072 byte. Der bruges ingen syntetisk bump-tekstur på denne udgave.

Front, side og bagside blev visuelt kontrolleret før integration. Efter centrering har modellen grænser ca. X ±1,5, Y ±1,00001 og Z ±1,14634. De fem raycasts på skærmpanelet bekræftede den tidligere R8-kalibrering. Modellen viser bagsiden af den lukkede skærm; portfolioens visning tilføjes på en plane over dette panel ved (0,36; −0,345; −0,925), 1,64 × 0,90. Der er ikke modelleret en åbning af den fysiske skærm.

Begge indlejrede billeder blev kontrolleret direkte i GLB: 2048 × 2048. Browseren blev kontrolleret på desktop og mobil: teksturerne er synlige med logoer, mærker og grebets overflade, og orbit/LCD-overgangen afsluttes uden browserfejl. Fallback ved afbrudt modeldownload og direkte adgang ved reduceret bevægelse virker. Teksturer og ImageBitmap-data frigives efter afslutning.

## Tidligere rettelse: oprindeligt kamera og bekræftet mail

Tobias fravalgte EOS R8-modellen og bad om det gamle kamera igen. `camera_obj_web.glb` og dets målte LCD-koordinater er genaktiveret; originalfilen er ikke ændret. Grebsankeret er også sat tilbage. Det tidligere Figma-loadingbillede er fortsat fjernet, og knappen hedder stadig Åbn portfolio. Indlejrede videoer er bevaret.

Tobias gav mulighed for at tilføje en tekstur. Den oprindelige model har UV-koordinater fra 0 til 1. En deterministisk 256 × 256 grå støjtekstur genereres lokalt i et lille separat modul og bruges som bumpMap på `cameraBody` med bumpScale 0,008. Det giver en meget fin overfladestruktur uden ændring af farve, geometri eller objektiv. Teksturen frigives ved afslutning af introen. Resultatet er gennemgået visuelt.

Den bekræftede adresse `toa004@edu.zealand.dk` er indsat som mailto-link på både Om mig og Kontakt; kontaktens pladsholder og metabeskrivelse er opdateret. Browserkontrollen omfatter de to sider ved fire bredder og 200% tekst, samt originalmodellens normale intro og fallback. Ingen mail er sendt.

## Seneste rettelse: EOS R8, indlejret video og fjernet flash

Tobias observerede, at det tidligere Figma-kamerabillede flashede ved åbning. Han bad om at fjerne det, ændre CTA-teksten, afspille film på selve siden og erstatte modellen med `EOSR8.obj`, mens animation og zoom bevares. Denne opfølgning erstatter de tidligere beskrivelser af aktiv model, loading-billede og eksterne videolinks nedenfor.

- Kamerabilledets `picture` og begge preloads er fjernet. Loading og fejl viser den mørke baggrund med status og fungerende kontroller. Et langsomt modeldownload blev simuleret: ingen gamle kamerabilleder i DOM eller netværk.
- CTA hedder “Åbn portfolio”. Klasse- og variabelnavne for knappen er bevaret, så ændringen ikke kræver en unødig omskrivning af fokusstyringen.
- Reklamefilm på forside/case og opvaskerguide på casen bruger nu indlejrede YouTube-afspillere med titel, responsivt 16:9-format, native kontroller og fuldskærm. Demoreelen er fortsat lokal MP4. Begge casefilm blev startet inde på hjemmesiden og nåede `readyState=4`; videoernes tid gik frem, og pause blev afprøvet. Casens URL blev ikke ændret.
- `EOSR8.obj` på 28.822.916 byte er bevaret i Downloads. En særskilt GLB på 8.943.988 byte er lavet med `scripts/prepare-eos-model.mjs`. Identiske vertices deles, så der er 168.596 vertices og de oprindelige 295.588 trekanter. Modellen er ikke erstattet med en tegnet form.
- OBJ-filen henviser til `EOSR8.mtl`, som ikke var tilgængelig. Der er derfor sat et mørkt materiale på. Objektivdækslet og den scannede overflade er bevaret.
- Den oprindelige front vender mod +X. Webudgaven drejes −90° om Y, så fronten vender mod +Z. Efter skalering og centrering er grænserne X ±1,5, Y ca. ±1,00002 og Z ca. ±1,14634.
- Bagsiden blev vist og kontrolleret i browseren. Fem raycasts i den indre skærmflade målte bl.a. X ca. −0,45 til 1,18, Y −0,79 til 0,10 og Z omkring −0,90, med overfladenormal mod −Z. Den nye LCD-plane er 1,64 × 0,90 ved (0,36; −0,345; −0,925). Den ligger lidt foran den ujævne skærmflade og holder sig inden for displayområdet. Grebets knapanker er tilpasset modellen.
- Orbit, dolly, LCD-overgang, session, reduceret bevægelse og fallback er bevaret. Normal intro blev afprøvet på desktop og mobil uden browserfejl.

Der er stadig ikke udført en rigtig brugertest; dette er Tobias' egen konkrete feedback og efterfølgende teknisk efterkontrol.

## Grundlag og egne beslutninger

Tobias leverede en samlet udviklingsprompt, projektkontekst og arbejdsregler. Han valgte den filmiske Figma-fil som kodegrundlag, syv separate sider, egne medier, en kameraindgang med ét nødvendigt klik, video som fagligt fokus og webdesign som supplerende styrke. Seneste tekster om humor, kant, teknisk erfaring og personligt udtryk skulle bevares. Ingen kontakt til virksomheder, push eller publicering er bestilt.

Codex læste `Agents.md`, alle 16 aktive Figma-frames via MCP, style tile 30:73, koncept 32:73 og prototypens klikdestinationer. Eksamensopgave (1).pdf blev tekstlæst og alle fire sider renderet og gennemgået visuelt. VoksenCrap (1).pdf og Temaprojekt 1 del 2 (1).pdf blev tekstlæst. VoksenCraps side 13 blev renderet til det dokumenterede Premiere-eksempel.

Projektmappen indeholdt ved start kun arbejdsregler og IDE-filer. Git havde et allerede konfigureret remote: `https://github.com/Tobababa/Portfolio.git`. `Agents.md` var allerede delvist staged med brugerændringer; disse blev bevaret. Repoet havde endnu ingen commits.

## Første fungerende indhold

Codex omsatte Figma til syv statiske HTML-filer, fælles CSS og små JS-filer. Normal navigation og indhold kræver ikke JavaScript. Inter og Three.js ligger lokalt. Projektkortene er rigtige links, og aktiv hovedside markeres med `aria-current`. Cases har fælles struktur, men eget faktuelt indhold.

Figma-teksterne blev bevaret, herunder den opdaterede forsideintroduktion, de længere læringsafsnit og Om mig-afsnittet “Det kan jeg bidrage med”. Der blev tilføjet korte faktalinjer om målgruppe, rolle og leverance, baseret på Tobias' oplysninger. Tattooshop og Vibe-N siger udtrykkeligt, at det præcise individuelle bidrag mangler. Kontakt er et ærligt midlertidigt område. Ingen falsk adresse eller formular.

## Dokumenterede tilpasninger fra Figma

- Faste Figma-koordinater er erstattet af normalt dokumentflow, Grid og Flexbox. Det forhindrer overlap ved længere tekst og mellemstørrelser.
- Kontaktframet på desktop har overlap mellem overskrift og brødtekst; webversionen giver begge tekster deres egen plads.
- Om mig viser på mobil overskrift, silhuet og derefter biografi, som i mobilframet.
- Demoreelen er indsat i den eksisterende lyse filmsektion. VoksenCrap-reklamen og de tre projektkort er bevaret.
- Figma-teksten “Guide i webappen” stod ved et screenshot af søgningen. Den er rettet til “Søgning efter guides i webappen”.
- Native afspilningskontroller, pauseknap til hero, skip-link og synligt fokus er tilføjet.
- Kameraets nye orbit og LCD-overgang erstatter prototypens statiske klikskift. Der kræves stadig kun ét klik.

## Medier og filstørrelser

Originalfilerne i Downloads er ikke ændret. Figma-billeder er downloadet og eksporteret som separate WebP-assets; ingen hel Figma-side bruges som hjemmeside.

GIF-loopet på 9.302.132 byte er konverteret til en lydløs MP4 på 1.553.410 byte. Demoreel-originalen på 120.979.349 byte er konverteret til en særskilt MP4 på 37.443.955 byte med H.264, 1080p og AAC-lyd. Browseren aflæste varigheden til 44,842 sekunder. Store rå Premiere-/Blender-filer og demoreel-originalen er ikke lagt i repoet.

YouTube-linkene blev åbnet i en frisk browser uden login: “Tobias Alstrup Demoreel”, “Reklamefilm” og “Prep din opvasker”. Siderne viste deres afspillere. Det er ikke en kontrol af hele filmens afspilning eller alle lande/netværk. Den lokale demoreel blev afprøvet med afspilning, pause og søgning.

## Kamerageometri og overgang

Den originale `camera_obj_web.glb` på 1.172.956 byte er kopieret uændret. Den indeholder to meshes: `cameraBody` og `cameraLens`. Materialerne er Graphite body og Lens. Der findes ikke et særskilt LCD-mesh.

Modellen centreres ud fra sin world bounding box. Efter centrering er grænserne ca. X ±1,26046, Y ±1,05626, Z ±1,48000. Fronten/objektivet vender mod positiv Z; bagsiden vender mod negativ Z. Front, side og bagside blev renderet og visuelt kontrolleret i Chrome før animationen.

Stråler mod bagsiden bekræftede en flad overflade ved Z −1,43043 med normal mod −Z. En sammenhængende gruppe på 195 trekanter gav LCD-fladens grænser:

| Mål | Minimum | Maksimum |
| --- | --- | --- |
| X | 0,03968 | 0,96758 |
| Y | −0,80355 | 0,00067 |
| Z | −1,43043 | −1,43043 |

En plane på 0,90 × 0,78 er lagt ved (0,50363; −0,40144; −1,434), med lidt afstand for at undgå z-fighting og plads til den eksisterende ramme. Den viser et komprimeret screenshot af den kodede forside. Det er en diskret tilføjelse oven på en rigtig LCD-flade, ikke en ny kameramodel.

Optag-knappen er HTML og placeres ved projektion af et anker på grebet. Dens placering begrænses på mobil, så den kan trykkes. Synsvinklen flyttes først i en bue mod negativ Z og derefter vinkelret mod skærmens centrum. Den fysiske model står stille. `smoothstep` giver en rolig start og landing. Skærmens hjørner projiceres til DOM til den sidste korte udvidelse. HTML-forsiden ligger klar under overlayet.

Fallback-billedet vises under indlæsning og ved fejl. Introen kan springes over før modellen er klar. Reduceret bevægelse åbner forsiden direkte og undgår modeldownload. Fokus er begrænset til introens kontroller med `inert` på indholdet. Der er en 12-sekunders load-timeout og sikre opslag i sessionStorage. GPU-ressourcer frigives efter introen.

## Reelle kontroller og iterationer

HTML-validatoren fandt først små bogstaver i DOCTYPE; det blev rettet i alle sider. Browserkontrollen fandt et manglende favicon-kald; et eksisterende lokalt kamerabillede bruges nu som favicon. Den første CSS-kontrol forsøgte at validere `font-display` som en almindelig property; kontrollen er rettet til at behandle `@font-face` som descriptors.

Den visuelle gennemgang førte til korrekt rækkefølge af portrættet på mobil og mere afdæmpet gulv/lys i 3D-scenen. Det er tekniske og visuelle iterationer foretaget af Codex. De kommer ikke fra en brugertest. Se testnoter for afprøvede flows, begrænsninger og næste trin.

En ekstra kontrol ved 200% tekst og 320 px fandt lange ord og brede videoknapper på casesiderne. `overflow-wrap: anywhere`, en maksimal knapbredde og en fleksibel videokolonne rettede problemet. Efterkontrollen af alle syv sider fandt ingen vandret overflow. Mobilens oprindelige kamerabillede blev også hentet fra 1:279 og tilføjet i `picture`, så loading/fallback følger mobilens design.

Første lokale kodecommit: `b5b5664` (“Byg filmisk portfolio med cases, video og kameraintro”). Commit blev afgrænset til implementeringen med `--only`, så Tobias' allerede staged og efterfølgende ændrede `Agents.md` ikke blev taget med eller overskrevet. Dokumentation gemmes separat. Der er ikke pushet.

En afsluttende kodegennemgang fandt, at GPU'en tidligere blev oprettet, mens modeldownload stadig ventede. Modelhentningen er nu flyttet foran renderer-oprettelsen og bruger en AbortController. Spring-over og timeout afbryder download, og eventuelle allerede oprettede GPU-ressourcer bliver frigivet. Intro og timeout blev afprøvet igen efter rettelsen.

## AI-brug til eksamen

Eksempel på Tobias' prompt: “Byg en flersidet, statisk hjemmeside i semantisk HTML5, CSS og almindelig JavaScript” og “Behold de nye tekster fra Figma”. Codex hentede designet, skrev kode, komprimerede særskilte webmedier og gennemførte tekniske kontroller. Tobias' valg af målgruppe, cases, tekst, materialer og filmisk retning er grundlaget. Codex har ikke skabt erhvervserfaring, interviewindsigter eller brugertestobservationer.

Et kodeeksempel til den mundtlige prøve er Grid-layoutet i `.project-grid`: én kolonne på mobil, to kolonner fra 48rem, hvor hovedcasen spænder over to rækker. Et andet er `inert`/fokus før og efter kameraovergangen. De kan forklares ud fra den konkrete kode i stedet for en generel AI-beskrivelse.
