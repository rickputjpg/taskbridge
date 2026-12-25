# Task Bridge — visuele identiteit 0.1.3

De nieuwe identiteit maakt de verbinding met Google Tasks letterlijk zichtbaar: een brug met een vinkje als eigen appmerk, en het aparte Google Tasks-beeldmerk als bestemming. De naam Task Bridge en app-ID blijven behouden.

## Bestanden

| Onderdeel | Bestand |
| --- | --- |
| Homey-icoon | ../../assets/icon.svg — monochroom, transparant, 960 × 960 |
| Eigen kleurmerk | ../../assets/brand/taskbridge-mark.svg — blauw brugdek, groen vinkje |
| Google Tasks-referentie | ../../assets/brand/google-tasks.svg — ongewijzigd officieel producticoon |
| App Store-afbeeldingen | ../../assets/images/store-small.png, store-large.png, store-xlarge.png |
| Nieuw beeldorigineel | store-cover-bridge-original.png |
| Instellingen | ../../settings/index.html en style.css |

Hoofdkleur #2563EB; aanvullende accentkleur #14B8A6. De interface gebruikt systeemlettertypen, rustige vlakken, afgeronde kaarten, een tekstuele status met kleuraccent en afzonderlijke acties voor synchroniseren, account wijzigen en ontkoppelen. De schematische route van huis via eigen brug naar Google Tasks verduidelijkt het doel zonder te suggereren dat dit een officiële Google-app is.

## Homey en toegankelijkheid

De echte Homey-webinstellingen passen in donkere modus een invert/hue-filter op het iframe toe. Daarom gebruikt de ingebedde pagina een lichte basis en laat ze de host de donkere weergave verzorgen, in plaats van daarnaast een tweede donker thema toe te passen. Knopstijlen zijn expliciet begrensd tot #app, zodat legacy SDK-knopregels het contrast en de afmetingen niet overschrijven. De primaire knop heeft een lichtblauwe basis met donkere tekst, die ook onder het hostfilter leesbaar blijft.

Tekstlabels, statusmeldingen, aria-live-status, zichtbare toetsenbordfocus, minimaal 44px hoge hoofdknoppen en reduced-motion-ondersteuning blijven beschikbaar. Toelichting over Google-toegang, lokale opslag en de pollingbeperking blijft in de interface. De verbonden NL-weergave en synchronisatie zijn op de echte aparte Homey-testapp gecontroleerd; 35 lokale tests omvatten ook EN en de herstelstatus. Geen volledige fysieke telefoontest of aparte lichte Homey-sessie uitgevoerd.

## Herkomst en beeldbewerking

Het eigen merk is een nieuw project-native SVG, met overeenkomstige geometrie in de interface. Het Google Tasks-icoon is op 25 december 2026 opgehaald uit Google's officiële productpagina: https://workspace.google.com/products/tasks/ . Asset-URL: https://www.gstatic.com/images/branding/productlogos/tasks_2026/v2/web/192px.svg . Het Google-merk blijft los van het eigen logo. De App Store-afbeelding is AI-gegenereerde fotografie van een miniatuurscène, geen echte productfoto of echte Google-interface-opname. Er wordt geen officiële samenwerking geclaimd.

De ingebouwde image_gen-tool is gebruikt; geen CLI-fallback, externe generator of API-sleutel. De twee referenties staan in deze map: google-tasks-reference.png en taskbridge-mark-reference.png. Het gekozen origineel is naar de projectmap gekopieerd. De reeds goedgekeurde Sharp-werkwijze is gebruikt voor de drie App Store-formaten 250 × 175, 500 × 350 en 1000 × 700. De vorige beelden staan in de genegeerde back-upmap backups/design-0.1.3/. Git bevat daarnaast de oude versies in de geschiedenis.

### Definitieve generatieprompt

Use case: photorealistic-natural / product-mockup. Asset type: premium Homey App Store lifestyle cover for the independent app Task Bridge. Create ONE exceptionally polished, genuinely photographic still-life, horizontal 10:7 composition, tightly composed so the concept reads clearly at 250px wide. Main idea: a physical bridge from a smart home to Google Tasks. On a softly textured warm off-white tabletop in a real sunlit contemporary interior, a beautiful small cobalt-blue architectural arch bridge physically connects a small matte white ceramic house on the left to a slim upright smartphone on the right. The bridge should be the central visual, spanning the space and clearly recognizable as a bridge, not a random swoosh. A narrow paper checklist runs naturally over its deck toward the phone. Phone screen is clean white with the EXACT Google Tasks blue check-circle icon from reference image 1 and the readable words 'Google Tasks', and a few very simple tidy checklist rows beneath. Reference image 1 is only the Google Tasks identity reference. Reference image 2 is the new independent Task Bridge bridge-and-check logo; subtly echo its arch shape in the physical bridge, without copying its mark as a flat overlay. Excellent realistic ceramic, matte painted metal, glass and paper materials, small natural imperfections, delicate contact shadows, refined editorial product photography, daylight from upper left, restrained blue / warm ivory palette, shallow but usable depth of field. No humans, no busy desk clutter, no oversized lettering over the photo, no flat infographic, no generic clay illustration or 3D cartoon aesthetic. Absolutely no Homey name, Homey logo or Homey hardware in the image. No misleading official partnership lockup. Bridge, house and entire phone remain fully visible with safe margins. High quality, crisp, understated, approachable.

## Publicatie

Deze nieuwe vormgeving is een 0.1.3-kandidaat. De huishoudelijke app en Flows worden niet bijgewerkt door een ontwerpcommit of Draft-upload. Google OAuth-branding, publieke website en de lopende Google-verificatie zijn in deze ontwerpstap niet aangepast. Athom bepaalt uiteindelijk of App Store-materialen worden goedgekeurd.
