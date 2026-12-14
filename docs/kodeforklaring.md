# Koden forklaret enkelt

## HTML og navigation

HTML fortæller, hvad indholdet er. `header` indeholder navn og navigation. `main` er sidens vigtigste indhold. `section` samler en del med sin egen overskrift, og `article` bruges blandt andet til et selvstændigt projekt. `figure` og `figcaption` holder billede og billedtekst sammen. Footeren ligger efter hovedindholdet.

Et link som `<a href="voksencrap.html">` åbner en anden side. Browseren kan derfor bruge tilbageknap og åbne casen direkte. En knap som heroens pauseknap udfører en handling på samme side. `aria-current="page"` fortæller, hvilken hovedside man er på. Skip-linket lader tastaturbrugere springe menuen over. Navigationen er Projekter, Kontakt, Om mig i både header og footer.

## CSS og forskellige skærme

Farverne er samlet i `:root`, for eksempel `--red`. Alle primære knapper bruger den samme `.btn`, så en ændring ikke skal gentages mange steder.

Grundlayoutet passer til mobil. Header og Om mig tilpasses fra 48rem. Filmsektionen og projektoversigten får sidekolonner fra 64rem, når der er plads til teksten. Grid bruges til projektkort og billedgallerier. Flexbox bruges til navigation og knapper på en række. `minmax(0,1fr)` lader en kolonne blive smal uden at presse siden ud over skærmen. `max-width` holder teksten læsbar på store skærme. `clamp()` giver en skriftstørrelse, der kan vokse mellem en minimums- og maksimumsstørrelse.

Sidewrapperen bruger Flexbox i lodret retning og har mindst vinduets højde. `main` vokser ind i den ledige plads. Derfor følger footeren efter indholdet og når bunden, også når siden kun har lidt tekst. `100dvh` følger højden på mobilens synlige vindue.

Heroens billede og mørke gradient ligger bag teksten. De er placeret absolut, fordi de er visuelle lag. Resten af sidens indhold ligger i normalt dokumentflow, så længere tekst skubber det næste indhold ned i stedet for at overlappe det.

## JavaScript og video

`main.js` styrer kun heroens bevægelse. Videoen er lydløs og kan pauses. Hvis brugeren har valgt mindre bevægelse i sit system, bliver stillbilledet stående. Demoreelen bruger browserens egne videokontroller til lyd, pause, søgning og fuldskærm. Almindelig navigation virker uden JavaScript.

## Kameraets faser

1. `loading`: En mørk baggrund og status vises, mens Three.js og modellen hentes. Spring-over virker allerede.
2. `ready`: Model, LCD-tekstur, poster og fonte er indlæst. Frontvisningen tegnes, og animationen startes automatisk fra indlæsningsfunktionen.
3. `animating`: Den virtuelle synsvinkel bevæger sig rundt om kameraet. Modellen står stille. Derefter kommer synsvinklen tættere på bagskærmens målte centrum. Tilstandskontrollen forhindrer dobbelt start.
4. LCD'ens hjørner oversættes til skærmpixels. Et kort preview udvides til hele vinduet og toner over i den rigtige HTML-forside.
5. `finished`: Overlayet skjules, fokus flyttes til hovedindholdet, og 3D-ressourcer frigives.

`fallback` åbner forsiden direkte, hvis 3D fejler eller indlæsningen tager over 12 sekunder. `sessionStorage` husker besøget i fanens session, så kameraet ikke gentages ved normal navigation. Et hjem-link med `#forside` kommer også direkte til indholdet. Ved reduceret bevægelse springes hele introen over.

CSS og de almindelige sider er dine centrale HTML/CSS-eksempler til eksamen. Three.js er et afgrænset hjælpebibliotek til 3D; man behøver ikke forstå hele bibliotekets indre for at forklare, hvad de tre kamerafiler har ansvar for.

De indlejrede casefilm er `iframe`-elementer med hver sin titel og tilladelse til fuldskærm. De viser YouTube-afspilleren inde i portfolioen. Demoreelen bruger fortsat et almindeligt `video`-element med en lokal MP4.

## Scroll og søgemetadata

Intersection Observer giver besked, når en overskrift, tekst eller et kort kommer ind i vinduet. Efter en kort pause på 120 ms animerer CSS opacity fra 0 til 1 og flytter elementet 38–44 px op på plads i 1200 ms. Ease-out-kurven lader bevægelsen lande roligt. Sideordnede elementer har 200 ms mellem deres start. Et WeakSet husker de elementer, som allerede har været vist, og de fjernes fra observeren. Kun en fungerende observer tilføjer klargøringsklassen under folden; uden JavaScript er HTML synligt. Fejl ved klargøring fjerner klasserne igen. Tastaturfokus viser elementet straks og markerer det som vist, så det ikke forsvinder, når fokus flyttes videre. Reduceret bevægelse slår effekterne fra.

Sidens title og description fortæller, hvad netop den side handler om. Open Graph angiver teksten og billedet ved deling. Canonical peger på den foretrukne offentlige adresse. Sitemap lister de syv indholdssider, og robots tillader adgang. De bliver skrevet i filerne før upload, ikke lavet af browser-JavaScript. Publiceringsadressen samles i site.config.json.

JSON-LD er data i et script-element, ikke kode som udføres. Her beskrives Tobias som Person, portfolioet som WebSite og projekterne som CreativeWork. Det supplerer den synlige tekst og giver ikke nye påstande eller en garanti for søgeresultater. Projektgruppernes arbejde må ikke forveksles med Tobias' egne opgaver.

Demo-knappen genbruger initialize-funktionen med et eksplicit replay-flag. Det tillader et nyt forløb trods sessionStorage, mens almindelige hjem-links stadig springer introen over. Hvert forløb har sit eget nummer, så et sent svar fra et tidligere modeldownload ikke kan afslutte den næste demo.
