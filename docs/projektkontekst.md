# Aktuel projektstatus — 10. december 2026

Dette er den lokale opdatering til Tobias' leverede projektkontekst. Den store historiske kontekst i Downloads er bevaret. Seneste brugerbeskeder gælder fortsat.

## Seneste beslutning: EOS R8 med Blender-filens teksturer

Tobias har nu leveret `EOSR8.blend` og bedt om versionen med teksturer. Aktiv model er `eos-r8-textured.glb`, eksporteret fra den synlige R8-model med de to originale, pakkede teksturer. Begge 8K-kilder er lavet til særskilte 2K-webudgaver. Den oprindelige Blender-fil er bevaret uændret. Orbit, zoom, Åbn portfolio, indlejret video og fravær af det tidligere Figma-flash er bevaret. Den tidligere syntetiske bump-tekstur bruges ikke.

Kontaktmailen er bekræftet som `toa004@edu.zealand.dk` og findes som klikbart mailto-link på Om mig og Kontakt. Kontaktpladsholderen er fjernet.

## Lavet

- Syv statiske indholdssider i HTML, ekstern CSS og almindelig JavaScript: Forside, Projekter, VoksenCrap, Tattooshop, Vibe-N, Om mig og Kontakt.
- Kameraoverlay med den leverede GLB, HTML-kontroller, front → orbit → rigtig LCD-flade → HTML-forside. Ét nødvendigt klik, skip, fokusstyring, reduceret bevægelse, session og fallback.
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
