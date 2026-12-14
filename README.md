# Tobias Alstrup — filmisk portfolio

Statisk eksamensportfolio med fokus på videoproduktion, klipning, lyd og effekter. Syv HTML-sider, fælles CSS og vanilla JavaScript. Three.js bruges kun til kameraindgangen. Arbejdsgrundlag: [den filmiske Figma-fil](https://www.figma.com/design/diGAwps9E3XkzzpGK0MHKf), både desktop og mobil.

## Lokal start

Installer Node.js til lokal udvikling. Projektet er afprøvet med Node 24.

```sh
npm ci
npm start
```

Åbn **http://127.0.0.1:8080**. Startkommandoen kan også køres uden først at installere pakker: serveren bruger kun indbyggede Node-moduler. Åbn ikke HTML-filerne med `file://`; 3D-moduler og mediefiler skal leveres over HTTP.

```sh
npm run check
npm run test:seo
npm run test:scroll
npm test
npm run test:responsive
npm run package
```

Browsertesten forudsætter, at den lokale server kører, og at Google Chrome er installeret. Den skriver rapport og screenshots i `tmp/`, som ikke versioneres. `check` kontrollerer HTML, CSS-syntaks, JavaScript-syntaks og lokale filreferencer. Browsertesten kontrollerer bl.a. 35 kombinationer af sider og bredder, introens fejlscenarier og reelens afspilning. Se [de konkrete testnoter](docs/testnoter.md); en bestået automatisk test er ikke en fuld tilgængelighedsaudit.

## Upload til webhotel

Der er ingen nødvendig build. `npm run package` kopierer de syv HTML-filer og mapperne `css/`, `js/` og `assets/` til `dist/`. Upload **indholdet** af den mappe samlet til dit webhotel, enten i roden eller en undermappe. Bevar mappestrukturen og små/store bogstaver. Upload ikke `.git/`, `node_modules/`, `tmp/`, `.idea/` eller de oprindelige kildemedier. 3D, fonts og styles leveres lokalt. Casefilmene indlejres fra YouTube, mens demoreelen ligger lokalt. Webhotellet kræver hverken Node eller PHP.

Kontrollér efter upload, at serveren leverer `.js` som JavaScript, `.glb` som binær model og `.mp4` som video. HTTP Range-forespørgsler til MP4 skal understøttes, så man kan søge i reelen. Test både forsiden og et direkte caselink uden login. Ingen publicering eller push er udført i denne arbejdsgang.

## Filstruktur

| Fil/mappe | Ansvar |
| --- | --- |
| `index.html` | Automatisk kameraoverlay, hero, Min demoreel og udvalgte projekter |
| `projekter.html` | Tre projektkort med rigtige links |
| `voksencrap.html`, `tattooshop.html`, `vibe-n.html` | Selvstændige cases |
| `om-mig.html`, `kontakt.html` | Profil og kontaktområde |
| `css/style.css` | Farver, typografi, mobile first-layout og fælles komponenter |
| `css/camera-intro.css` | Introoverlay og overgangen fra LCD til HTML |
| `js/main.js` | Pause/afspilning og reduceret bevægelse for hero |
| `js/camera-intro.js` | Introens tilstand, spring-over, fokus og session |
| `js/camera-scene.js` | Model, lys, målte ankre, orbit, LCD og frigivelse af GPU |
| `assets/` | Lokale webudgaver af billeder, video, model, font og Three.js |
| `docs/` | Kilder, udviklingslog, test, åbne fakta og eksamensforklaring |

HTML-filerne indeholder deres eget indhold og navigation. Der kræves ikke JavaScript for at læse siderne eller følge links. Fælles styles sikrer ens udtryk. Ved ændring af navigationen skal den opdateres i alle syv HTML-filer.

## Søgemetadata, deling og scroll-animationer

Den bekræftede offentlige adresse er `https://tobiasalstrup.dk/` og står ét sted i `site.config.json`. `npm run metadata` opdaterer sidetitler, unikke beskrivelser, canonical, Open Graph, JSON-LD, `sitemap.xml` og `robots.txt`. Metadata skrives direkte i HTML og kræver ikke JavaScript i browseren. Kør kommandoen igen efter ændring af domæne eller undermappe; metadataindholdet vedligeholdes i `scripts/site-metadata.mjs`. `npm run package` gør det automatisk og kopierer også sitemap/robots til dist. Upload disse to filer sammen med sider og assets. Hvis sitet placeres i en undermappe, skal domænets robots.txt pege på det korrekte sitemap.

Preview-billeder i `assets/images/social/` er 1200 × 630 JPEG-udgaver af de eksisterende originalmotiver. JSON-LD beskriver Person, WebSite, siderne og de tre projekter som CreativeWork. Projekterne bliver ikke tilskrevet Tobias som eneforfatter; uafklarede roller er fortsat markeret. Dette hjælper med at beskrive indholdet, men garanterer ikke placering eller omtale i søgemaskiner/AI-svar.

Genskab delingsbilleder med `npm run images:social`, hvis kildebillederne udskiftes. `npm run test:seo` kontrollerer metadata, JSON-LD-syntaks, overskriftshierarki, sitemap, robots, billedmål og URL'er. Det er en lokal kontrol, ikke en bekræftelse på indeksering eller et resultat fra Googles testværktøjer.

`js/scroll-reveal.js` bruger Intersection Observer og CSS-animationer på 1200 ms: opacity 0–1 og 38–44 px bevægelse opad med en blød ease-out-kurve. Startpausen er 120 ms; projektkort og sideordnede galleri-/tekstfelter forskydes med 200 ms. En fungerende observer klargør kun indhold under folden med en JS-klasse, så det ikke først blinker synligt og derefter forsvinder. Uden JavaScript/observer er HTML synligt, og initialiseringsfejl nulstiller klasserne. Første viewport og hero forbliver rolige. Fokus viser straks elementet, også efter at fokus flyttes videre. Bevægelsen afspilles én gang pr. element og slås fra ved reduceret bevægelse. Der er intet ekstra bibliotek. Kameraintroen er uændret af denne justering.

Faglige referencer: [Googles vejledning om JavaScript og SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Open Graph](https://ogp.me/) og [Schema.org CreativeWork](https://schema.org/CreativeWork). Den offentlige domæneadgang er ikke verificeret endnu; efterkontrol på webhotellet er fortsat nødvendig.

## Kameraet

En ny session viser det oprindelige kamera. Animationen starter automatisk, når GLB, LCD-tekstur, forsidens poster og fonte er indlæst. Ingen startknap eller fast startforsinkelse. Synsvinklen bevæger sig omkring det stationære kamera, retter sig mod LCD'en og kommer tættere på. En kort DOM-overgang udvider skærmens projicerede kanter til viewporten og afslører den allerede renderede HTML-forside. Forløbet varer ca. 3,2 sekunder plus en fade på 0,28 sekunder. Under indlæsning vises mørk baggrund, status og spring-over; det gamle Figma-kamerabillede indlæses ikke.

“Se kameraintro igen” i forsidens footer starter en ny demo, også når sessionen husker det første besøg. Knappen vises først med JavaScript og er skjult ved reduceret bevægelse. Hver afspilning rydder tidligere canvas/overgang og bruger en ny indlæsningscontroller; et forløbsnummer forhindrer gamle callbacks i at påvirke en ny demo. Almindelig navigation starter fortsat ikke introen igen.

Aktiv model er `assets/models/camera_obj_web.glb`, med det oprindelige kameras målte LCD-flade. Den fine overfladestruktur fra `js/camera-materials.js` bruges på kamerahuset. EOS R8-forsøgene er bevaret som historik og indlæses ikke. Lyssætningen er bevaret.

Introen bruger tilstandene `loading`, `ready`, `animating`, `finished` og `fallback`. Spring-over og Escape virker under indlæsning og animation. WebGL-/modelfejl og en indlæsningstimeout på 12 sekunder fører direkte til forsiden. Ved reduceret bevægelse vises indholdet direkte, og hverken modellen eller hero-videoen hentes automatisk. SessionStorage undgår gentagelse; opslag er beskyttet mod blokeret lager. Hjem-links bruger `index.html#forside` og springer også introen over. En frisk session uden dette hash starter forfra.

Mens overlayet er åbent, er indholdet `inert`, og Tab holdes på spring-over-linket. Efter afslutning frigives indholdet og fokus flyttes til `main`. Animation og GPU-ressourcer stoppes efter afslutning.

`assets/images/lcd-desktop.webp` og `lcd-mobile.webp` er komprimerede screenshots af den kodede forside med stillbilledet. De er kun preview på kameraets skærm; den synlige hjemmeside er altid rigtig HTML. Opdatér previews, hvis hero eller navigation ændres. De er optaget ved 1440 × 900 og 390 × 844; ved andre proportioner bruges cover-beskæring i den korte overgang.

## Medier, afhængigheder og licenser

Originalerne i Downloads er bevaret. Heroen er en særskilt 560 × 314 H.264-webudgave af dit GIF-loop: ca. 1,55 MB, uden lyd. Demoreelen er en særskilt 1920 × 1080 H.264/AAC-webudgave: 44,842 sekunder, ca. 37,44 MB, original lyd bevaret. Den hentes med `preload="metadata"`, afspilles efter brugerhandling og har native kontroller. De to casefilm afspilles i indlejrede YouTube-afspillere på hjemmesiden med titler og fuldskærm. Ingen automatisk afspilning med lyd. Fraklip er ikke med i casegalleriet.

Webudgaverne kan genskabes med FFmpeg (originalerne er ikke i repoet):

```sh
ffmpeg -i "voksencrap-loop (3).gif" -movflags +faststart -pix_fmt yuv420p -c:v libx264 -crf 23 -an hero-loop.mp4
ffmpeg -i "Tobias-Alstrup-Demoreel.mp4" -c:v libx264 -preset fast -crf 24 -c:a aac -b:a 160k -movflags +faststart demoreel.mp4
```

Three.js **0.170.0** er fastlåst og kopieret lokalt med GLTFLoader og BufferGeometryUtils; MIT-licens ligger i `assets/vendor/THREE-LICENSE.txt`. Inter leveres som fire lokale WOFF2-filer fra `@fontsource/inter` 5.2.5; OFL-licens ligger i `assets/fonts/INTER-LICENSE.txt`. Andre npm-pakker bruges kun til lokal kontrol og medieforberedelse og er fastlåst i `package-lock.json`. Modellens oprindelige ophav/licens skal Tobias fortsat bekræfte; se asset-listen.

## Åbent før endelig aflevering

- Præcist individuelt bidrag i Tattooshop og Vibe-N samt Tattooshops endelige leverance. Tre kort er vist; eget-bidrag-kravet er endnu ikke afklaret for alle tre.
- Faktisk brugertest med relevant modtager, observationer og mindst én dokumenteret ændring efter testen.
- Undertekster eller en gennemgået transskription til væsentlig tale i videoerne. Der er ikke opdigtet undertekster.
- Eget portræt, hvis silhuetten skal udskiftes. Silhuetten er dit eget eksisterende materiale.
- Modellicens, webhotel, offentligt portfoliolink og kontrol af video/links efter upload.

Se [projektstatus](docs/projektkontekst.md), [asset-listen](docs/asset-liste.md), [udviklingsloggen](docs/udviklingslog.md) og [den enkle kodeforklaring](docs/kodeforklaring.md).

## Tidligere EOS R8-forsøg — ikke aktivt

`EOSR8.obj` er konverteret til en GLB på 8.943.988 byte. Dobbeltforekomster af identiske vertices deles, mens alle 295.588 trekanter bevares. Modellen centreres, skaleres og drejes 90 grader, så objektivdækslet vender mod besøgende. Den tilhørende `EOSR8.mtl` var ikke tilgængelig; webudgaven bruger derfor et mørkt materiale. Kameraets scannede ujævnheder og objektivdæksel er bevaret.

Genskab udgaven uden at ændre originalen:

```sh
node scripts/prepare-eos-model.mjs "C:/Users/Tobab/Downloads/EOSR8.obj"
```

## Bekræftet kontakt

Tobias har oplyst `toa004@edu.zealand.dk`. Adressen er indsat som rigtigt mailto-link på både Om mig og Kontakt. Kontaktpladsholderen er fjernet.

## Tidligere EOS R8 fra Blender — ikke aktivt

`EOSR8.blend` indeholder ét synligt kameramesh (`R8`) med farvetekstur og normal map pakket i filen som en enkelt UV-tile. Begge kildebilleder er 8192 × 8192 pixels. Webudgaven bruger særskilte 2048 × 2048 JPEG-udgaver, indlejret i `assets/models/eos-r8-textured.glb` (9.446.072 byte). UV-mapping, kildegeometri og materialernes eksisterende værdier bevares. Blender-originalen gemmes ikke om. Tidligere kameraudgaver er bevaret som historik.

Eksporten er afprøvet med Blender 5.1.2. Kør fra projektroden, hvis modellen skal genskabes:

```sh
blender --background --factory-startup --disable-autoexec "C:/Users/Tobab/Downloads/EOSR8.blend" --python scripts/export-textured-camera.py
```

Blender er kun nødvendig til at genskabe modellen. Den lokale portable kopi og midlertidigt udtrukne teksturer ligger i `tmp/`, som hverken indgår i Git eller uploadmappen.

## Responsivitet og footer

`#site-content` er en lodret Flexbox med mindst vinduets aktuelle højde (`100dvh` med `100vh` som fallback). Hovedindholdet fylder den ledige plads, så footeren når bunden på korte sider. Footeren følger indholdet på lange sider. Det fjerner den lyse stribe, der tidligere lå under footeren.

Filmsektion, projektkort og større gallerier skifter til sidekolonner fra 64rem (normalt 1024 px), så tabletvisningen har plads til tekst og billeder. Projektoverskrifter skalerer med `clamp()`, og kun hovedkortet får hovedkortets skriftstørrelse. Header og Om mig har fortsat deres egne tilpasninger fra 48rem.

`npm run test:responsive` afprøver alle syv sider ved ni kombinationer af bredde og højde (320–2560 px, inklusive liggende mobil). Kontrollen kræver den lokale server og Chrome. Den kontrollerer blandt andet footerens bredde og placering samt vandret overflow.
