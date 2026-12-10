# Assets og kilder

Alle viste projekter og filmstills kommer fra Tobias' materialer eller hans aktuelle Figma-fil. Moodboardets inspirationsbilleder bruges ikke som egne produktioner. Figma-frames er ikke brugt som færdige websider.

## Webmedier

| Fil i `assets/` | Kilde | Anvendelse |
| --- | --- | --- |
| `models/camera_obj_web.glb` | Downloads/camera_obj_web.glb, leveret af Tobias | Aktiv originalmodel igen; uændret, ca. 1,17 MB |
| `images/camera-front.webp` | Billedlag i Figma, kameraindgang 1:8 | Tidligere loading/fallback; arkiveret og ikke længere brugt i introen |
| `images/camera-front-mobile.webp` | Billedlag i Figma, kameraindgang 1:279 | Tidligere mobil-fallback; bevaret og ikke længere vist |
| `images/hero-poster.webp` | Heroens stillbillede i Figma 1:286 | Hero uden bevægelse og demoreel-poster |
| `videos/hero-loop.mp4` | Downloads/voksencrap-loop (3).gif | Lydløst 10-sekunders loop, 560 × 314; 1,55 MB |
| `videos/demoreel.mp4` | Downloads/Tobias-Alstrup-Demoreel.mp4 | 1080p H.264/AAC, 44,842 sekunder; 37,44 MB |
| `images/voksencrap-reklame.webp` | Figma 1:104, `b7f451b9207e6668` | Casebanner, projektkort og link til reklamen |
| `images/voksencrap-guide.webp` | Figma 1:104, `8c6651efd93b120b` | Guide-still og link til opvaskerfilmen |
| `images/voksencrap-forside.webp` | Figma 1:104, `88e5790471e69490` | Webappens dukkehus |
| `images/voksencrap-koekken.webp` | Figma 1:104, `14645a92dd012240` | Webappens køkken |
| `images/voksencrap-guidevisning.webp` | Figma 1:104, `192a76c0d8bd7140` | Søgning efter guides; filnavnet følger den oprindelige slot |
| `images/premiere-pro-dokumentation.webp` | VoksenCrap (1).pdf, side 13 | De faktiske Premiere-eksempler fra gruppedokumentationen |
| `images/tattooshop-hero.webp` | Figma 1:149, `b69d3ac54e27948c` | Projektkort og casebanner |
| `images/tattooshop-proces.webp` | Figma 1:149, `bf6c67cc7d27e402` | Beskrivelse af bookingprocessen |
| `images/tattooshop-booking.webp` | Figma 1:149, `0a860994e55e333b` | Formularens design, ikke en aktiv portfolioformular |
| `images/tattooshop-kvittering.webp` | Figma 1:149, `932a1795f44614ac` | Design af kvitteringen |
| `images/vibe-n-forside.webp` | Figma 1:188, `26f2350ac62e5d91` | Projektkort, casebanner og galleri |
| `images/vibe-n-festuge.webp` | Figma 1:188, `6b24d39766bc8eb5` | Banner og galleri |
| `images/vibe-n-kultur.webp` | Figma 1:188, `3c745ff19eba85dc` | Galleri med kulturtilbud |
| `images/vibe-n-tilbud.webp` | Figma 1:188, `e7fb241068819e9b` | Galleri med endnu et tilbud |
| `images/silhuet.webp` | Figma 1:231, `3e4d0a359e985b0f` | Den eksisterende silhuet fra Tobias' eget still; ingen pistol |
| `images/lcd-desktop.webp`, `lcd-mobile.webp` | Screenshots af den kodede forside med poster | Kun preview på kameramodellens LCD |
| `fonts/inter-400/600/700/900.woff2` | `@fontsource/inter` 5.2.5 | Regular, Semi Bold, Bold og Black; OFL-licens medfølger |
| `vendor/three.module.js`, `GLTFLoader.js`, `BufferGeometryUtils.js` | Three.js 0.170.0 | Lokale produktionsmoduler; MIT-licens medfølger |

De eksporterede Figma-billeder er små i originalen, især de lange mobilskærme. WebP bevarer deres indhold; de er ikke opskaleret til opdigtede detaljer. Højere opløsning af casebilleder og et eventuelt HD-hero-loop kan forbedre skarpheden senere.

## Ekstern video

- [Demoreel](https://youtu.be/nTkYLKf66M8): alternativ til den lokale native video.
- [VoksenCrap reklamefilm](https://www.youtube.com/watch?v=ZZOPhWx0slg): bruges på forside og hovedcase.
- [Prep din opvasker](https://www.youtube.com/watch?v=VbH7K8m9RRc): kun på VoksenCrap-casen.

Alle tre er leveret af Tobias og åbnet i browser uden login den 10. december 2026. De viste videoafspillere. Fraklip vises ikke i selve casens galleri. Reelen må indeholde de eksisterende fraklip og Marshal-klip; der er ikke tilføjet nye påstande om rollen i Marshal.

## Mangler og rettigheder

- Kameraets oprindelige ophav/licens skal bekræftes før offentlig brug. GLB-metadata giver ikke en tilstrækkelig licensangivelse.
- Undertekster eller en korrekt gennemgået transskription mangler til væsentlig tale. Der er ikke genereret fiktive replikker.
- Et rigtigt portræt kan erstatte den midlertidige silhuet.
- Konkret individuel rolle i to cases mangler som indholdsoplysning. Kontaktmailen er nu bekræftet og indsat.
- Den lokale demo-webudgave er under 100 MB. Ingen rå kildevideo eller Premiere-/Blender-kilder skal pushes. Originalerne ligger fortsat i Downloads.

## Opfølgning: EOS R8 og video på siden

Tidligere forsøg, nu inaktivt: `models/eos-r8-web.glb`, en særskilt 8,94 MB webudgave af Tobias' nye `Downloads/EOSR8.obj` (28,82 MB). Originalen er bevaret. Den refererede `EOSR8.mtl` var ikke tilgængelig, så et mørkt materiale er sat på. Modellen har objektivdæksel og en let ujævn scannet overflade. Intet tidligere Figma-kamerabillede indlæses som loading/fallback. `images/favicon.svg` er et enkelt mærke i portfolioens eksisterende farver og erstatter det gamle kameraikon.

De to casefilm bruger nu `youtube-nocookie.com/embed/…` på selve hjemmesiden. Demoreelen er fortsat den lokale MP4. De tidligere eksterne videolinks i sidernes UI er fjernet.

## Tidligere: oprindeligt kamera med diskret struktur

`models/camera_obj_web.glb` er igen aktiv. En 256 × 256 bump-tekstur genereres med canvas i `js/camera-materials.js` og anvendes på `cameraBody` via de eksisterende UV-koordinater. Den kræver ingen ekstra billeddownload og påvirker kun overfladens lys, ikke farve, form eller objektiv. EOS R8-filerne er bevaret men bruges ikke af introen.

## Tidligere: tekstureret EOS R8 fra EOSR8.blend

`models/eos-r8-textured.glb` er den aktive model. Kilde: Tobias' `Downloads/EOSR8.blend` (24.453.756 byte), med indlejret farvetekstur og normal map i 8192 × 8192 pixels. Webudgaven er 9.446.072 byte og indeholder begge billeder i 2048 × 2048 pixels. Originalens UV-mapping og materialeværdier er bevaret. Normalbilledets styrke er 0 i kilden. Modellen bruger kildebillederne frem for en genereret overfladetekstur. Originalfilen og de tidligere kamerafiler er bevaret. Ophav/licens skal fortsat bekræftes før offentlig brug.

## Seneste valg: oprindeligt kamera

`models/camera_obj_web.glb` er igen aktiv med den diskrete, lokalt genererede bump-tekstur fra `js/camera-materials.js`. Begge EOS R8-webudgaver er bevaret men indlæses ikke.
