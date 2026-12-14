# Aktuel projektstatus — 14. december 2026

Dette er den lokale opdatering til Tobias' leverede projektkontekst. Den store historiske kontekst i Downloads er bevaret. Seneste brugerbeskeder gælder fortsat.

## Seneste: desktop-mockups, scroll-animationer, SEO og intro-demo

Tobias har bekræftet domænet `tobiasalstrup.dk`. Konfigurationen bruger `https://tobiasalstrup.dk/` i canonical, Open Graph, sitemap og JSON-LD. Domæneadgang/HTTPS på det færdige webhotel skal stadig kontrolleres. Intet er publiceret eller pushet.

VoksenCraps tre webapp-billeder er zoomet ud i desktop-billedbokse på 610 px med mørke mobilrammer. Mobilens layout er uændret. Projektoversigten har nu h2 på kortene efter h1; øvrigt design og semantik er bevaret. Om mig bruger ordet videoredigering som en naturlig præcisering af klipning.

Alle sider har diskrete Intersection Observer/CSS-scroll-animationer med reduceret bevægelse og synligt indhold uden JavaScript. Alle syv sider har unikke sidetitler og beskrivelser, Open Graph/JPEG-previews, canonical, JSON-LD og fælles sitemap/robots. Ingen personlige fakta, kundeerfaring eller rolleoplysninger er opfundet. Generering: npm run metadata; produktionspakning medtager også SEO-filerne.

Efter yderligere ønske er der en “Se kameraintro igen”-knap i forsidens footer. Den afspiller det eksisterende kamera igen på brugerens initiativ. Den automatiske start ved et nyt besøg og skip/fallback bevares. Knappen er skjult ved reduceret bevægelse.

Faktiske kontroller og kendte begrænsninger står i testnoter. Næste trin er fortsat Tobias' gennemgang, relevant målgruppebrugertest, præcise casebidrag og uploadkontrol på webhotellet.

## Seneste: opdateret Figma og automatisk kameraintro

Alle syv sider er videreudviklet efter den nyeste filmiske Figma-version, læst på desktop og mobil samt style tile. Forsiden hedder nu Tobias Alstrup med den nye introduktion. “VoksenCrap på film” og den tidligere ekstra reel er samlet i én sektion: “Min demoreel”, med den eksisterende lokale MP4, native kontroller, Figma-beskrivelse og projektlink. VoksenCrap-kortet og begge indlejrede casefilm er bevaret. Navigationen er Projekter, Kontakt, Om mig i header og footer på alle sider.

Om mig har den nye tekst, “Det tilbyder jeg”, projektknappen under første afsnit og en silhuet, der når baggrundens bund uden at blive strakt eller få hovedet klippet af. Mailen er bevaret; Figma har stadig en forældet pladsholder. Skarpere projektbilleder og Figma-mockups er hentet lokalt, og de beskårne browser-/telefonrammer er bygget i CSS.

Introknappen er fjernet efter Tobias' seneste ønske. Det oprindelige kamera og lyset er bevaret. Animationen starter én gang fra indlæsningsfunktionen, når model, LCD-tekstur, poster og fonte er klar. Fejl og timeout åbner forsiden automatisk. Skip, reduceret bevægelse, session og fokusstyring virker fortsat. LCD-previews er opdateret til den nye forside.

Se de seneste tekniske kontroller i testnoterne. Ingen ny målgruppebrugertest, publicering eller push er udført.

## Tidligere: oprindeligt kamera og rettet responsivitet

Tobias har bedt om at gå tilbage til det oprindelige kamera. Aktiv model er igen `camera_obj_web.glb` med oprindelig LCD-kalibrering og den diskrete overfladestruktur. EOS R8-varianterne er bevaret men er ikke aktive. Animation, Åbn portfolio, indlejret video og mail er bevaret.

Tobias observerede en lys stribe under footeren. Sidewrapperen har nu mindst viewportens højde og fordeler pladsen med Flexbox, så footeren når bunden. Tabletvisningen holder film/projektkort i én kolonne indtil 1024 px, og projektoverskrifterne er rettet. Alle syv sider er kontrolleret ved ni størrelser samt fire størrelser med 200% tekst.

Kontaktmailen er bekræftet som `toa004@edu.zealand.dk` og findes som klikbart mailto-link på Om mig og Kontakt. Kontaktpladsholderen er fjernet.

## Lavet

- Syv statiske indholdssider i HTML, ekstern CSS og almindelig JavaScript: Forside, Projekter, VoksenCrap, Tattooshop, Vibe-N, Om mig og Kontakt.
- Automatisk kameraoverlay med den leverede GLB, front → orbit → rigtig LCD-flade → HTML-forside. Skip, fokusstyring, reduceret bevægelse, session og direkte fallback.
- Filmisk design og nye tekster hentet fra alle 16 aktive Figma-frames samt style tile og koncept. Egne billeder og midlertidig silhuet er bevaret.
- Hero-loop og afspilbar lokal demoreel som særskilte komprimerede webfiler. Reklame og opvaskerfilm bruger Tobias' YouTube-links. Ingen fraklip i casegalleriet.
- Lokal server, kontrolscripts, browsertests og en kopikommando til produktionsfiler.
- README, udviklingslog, asset-liste, testnoter og enkel kodeforklaring til eksamen.

## Kørsel og placering

Projekt: `C:/Software/dev/Portfolio`.

`npm start` → `http://127.0.0.1:8080`. `npm run check` kontrollerer koden. `npm test` afprøver siden med Chrome, mens serveren kører. `npm run package` klargør `dist/` til upload. Se README for detaljer.

[Filmisk Figma](https://www.figma.com/design/diGAwps9E3XkzzpGK0MHKf) er arbejdsgrundlag. [GitHub-remote](https://github.com/Tobababa/Portfolio) var allerede konfigureret. Ingen publicering eller push er udført.

## Stadig åbent før aflevering

1. Præcis egen indsats i Tattooshop og Vibe-N samt Tattooshops endelige leverance skal bekræftes. De tre cases er vist, men treprojektkravet kan ikke erklæres afklaret endnu.
2. Rigtig brugertest med relevant modtager, faktiske observationer og mindst én ændring ud fra testen.
3. Undertekster/transskription til væsentlig tale, modellicens og eventuelt eget portræt.
4. Upload til eget webhotel, offentligt portfoliolink og efterfølgende kontrol af links, medier og mobilvisning uden login.
5. Synopsis og litteraturliste efter opgavearket. Ingen synopsis er skrevet i denne kodningsopgave.

## Næste chat

Start med denne status, README og testnoterne. Bevar brugerens eksisterende ændringer og Git-status. Mailen er bekræftet og indsat. Indsæt præcise roller, når Tobias leverer dem. Gennemgå siden sammen med Tobias, gennemfør den rigtige tænke-højt-test, og dokumentér den ændring, observationerne giver anledning til. Publicér kun efter Tobias' konkrete instruktion.

Eksamensopgave (1).pdf er gennemgået. Aflevering: 18. december kl. 12. Mundtlig eksamen: 11. januar. Synopsen må højst fylde to normalsider á 2.400 tegn, i punktform og uden problemformulering. Brug rigtigt pensum, aldrig opdigtede kilder eller testresultater.

## Tidligere opfølgning — EOS R8-forsøg

EOSR8.obj erstatter den tidligere kameramodel i introen via en konverteret webudgave, `assets/models/eos-r8-web.glb`. Orbit, målrettet LCD-zoom og overgang til HTML er bevaret og tilpasset den nye geometri. Originalens front peger mod +X; webudgaven drejes, så fronten peger mod +Z. LCD-ankeret er genmålt.

Figma-kamerabilledet er fjernet fra introens HTML og preloads, så det ikke længere flasher ved åbning. Loading og fallback bruger mørk baggrund, status og fungerende kontroller. Den første CTA hedder nu “Åbn portfolio”. Reklamefilmen og opvaskerguiden er indlejret på siderne i stedet for at åbne YouTube. Demoreelen forbliver native MP4. De øvrige åbne indholdsoplysninger er uændrede.
