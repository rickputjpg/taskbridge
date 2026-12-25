# Task Bridge — Homey Pro + Google Tasks

Releasekandidaat 0.1.3 heeft een vernieuwd brug-en-vinkje, een expliciete Google Tasks-identiteit en opnieuw ontworpen instellingen. Google beoordeelt de Tasks-toegang; er is geen Test- of Live-release uitgebracht. Onafhankelijke community-integratie van Rick Putter, niet uitgegeven door Google of Athom. Ontwerp en beeldherkomst: [docs/brand/README.md](docs/brand/README.md).

## Gebruik

Open de instellingen van Task Bridge, koppel je Google-account en geef toegang tot Google Tasks. Kies daarna je takenlijst in de Flow-kaarten. Eindgebruikers hoeven geen Cloud-project, clientgegevens of eigen server in te stellen.

De app biedt 4 triggers, 2 voorwaarden en 7 acties. Taken kunnen worden aangemaakt, voltooid, heropend en verwijderd. De actie ‘Taak klaarzetten zonder duplicaat’ laat een open taak met dezelfde titel staan, heropent anders één voltooide match, of maakt een taak aan. Spaties aan het begin en einde van de ingevoerde titel worden verwijderd; de verdere vergelijking is exact en hoofdlettergevoelig. Bestaande dubbele taken worden niet samengevoegd.

## Voorbeeldflows

Zie [zes voorbeeldflows](docs/VOORBEELDFLOWS.md) om dagelijkse taken en afvaltaken klaar te zetten, via Homey aan openstaande taken te herinneren en op taakwijzigingen of een lage batterij te reageren. Elk voorbeeld bevat de Als-, En- en Dan-kaarten met concrete invulling.

## Grenzen

- Eén Google-account per installatie, meerdere takenlijsten; alleen Homey Pro, geen Homey Cloud of dashboardwidget.
- Controle ongeveer iedere minuut, geen realtime push. Veranderingen tussen controles kunnen worden gemist. Verwijderingen zijn geen Flow-trigger.
- De eerste geslaagde synchronisatie importeert bestaande taken zonder Flows te starten. Een mislukte scan vervangt de vorige momentopname niet.
- Acties die zelf taken wijzigen kunnen bij de volgende controle ook triggers veroorzaken. Voorkom ongewenste lussen in je Flows.
- Een herinnering met een tijdstip in Google Tasks instellen of uitlezen via een Flow is niet mogelijk. De Google Tasks-API bewaart bij `due` alleen de datum en verwijdert het tijdgedeelte. Een Flow kan wel op een gekozen tijdstip een taak klaarzetten of via Homey een pushmelding sturen; dit stelt geen Google Tasks-herinnering in. Zie de [officiële API-documentatie](https://developers.google.com/workspace/tasks/reference/rest/v1/tasks#Task).
- Een datumtag bevat alleen de datum. Herhalende taken en wijzigingen die uitsluitend in de Google-interface bestaan worden niet als aparte functies beheerd.
- Tokens en een momentopname van taken staan in Homey-appinstellingen. Ontkoppelen wist die lokale appgegevens, maar niet kopieën in Flows of back-ups. Google-toestemming kan afzonderlijk worden ingetrokken in het Google-account.
- Na vastgestelde ingetrokken Google-toegang toont de app dat opnieuw koppelen nodig is, ook na een herstart. Ze stopt dan met herhaalde mislukte aanvragen. Opnieuw koppelen of de lokale verbinding wissen blijft beschikbaar.

## Ontwikkelen

Op een tweede computer verderwerken? Zie [LAPTOP.md](LAPTOP.md) voor klonen, Codex, synchroniseren en lokale configuratie.

Node.js 24 of nieuwer is vereist voor de vastgezette Homey CLI 4.8.0. De app heeft geen npm-runtimeafhankelijkheden. De opgegeven minimumfirmware is 12.9.0; fysieke tests zijn tot nu toe uitgevoerd op Homey Pro Early 2023 met firmware 13.7.

    npm ci
    npm test
    npm run validate
    npm run release:check

Gebruik voor een eigen ontwikkelproject een lokaal, genegeerd env.json op basis van env.example.json. De standaard callback is de Athom-callback; met GOOGLE_REDIRECT_URI kan de toegestane eigen callback worden geselecteerd. Productiegegevens staan buiten deze repository en worden niet weergegeven of opgenomen in bronarchieven.

    npm run homey:login
    npm run homey:run

Installeer een gewijzigde app niet zonder nadenken over bestaande Flows en de gekoppelde OAuth-client. De werkende huishoudelijke installatie gebruikt nog de ontwikkelclient. Productietests gebruiken de aparte app nl.rickputter.taskbridge.productiontest. Een andere OAuth-client vereist opnieuw koppelen; vervang de huidige gebruikersconfiguratie niet stilzwijgend.

## Releasevoorbereiding

    npm run release:prepare

Dit voert tests, Homey-validatie en een pakketcontrole uit en maakt een nieuwe lokale kandidaat in de naastgelegen map TaskBridge-release/<versie>. Bestaande kandidaten worden niet overschreven. De kandidaat krijgt productie-env.json uit TaskBridge-secrets; deze vertrouwelijke map blijft buiten Git. Homey CLI behandelt Homey.env afzonderlijk; env.json hoort niet in het appbronarchief. Het commando installeert, uploadt of publiceert niets.

Met npm run release:package wordt de reeds gebouwde kandidaat nogmaals gecontroleerd en lokaal als .tgz met een SHA-256-bestandsrapport opgeslagen. Dit archief bevat geen env.json. Ook dit commando uploadt niets.

Zie docs/RELEASE-CHECKLIST.md voor blokkades en acceptatietests en docs/ATHOM-REVIEW.md voor de reviewer-instructies. README.txt en README.nl.txt zijn de korte App Store-teksten; dit Markdown-bestand is voor ontwikkelaars.

## Contact en documentatie

- Website: https://taskbridge.rputter.nl
- Privacy: https://taskbridge.rputter.nl/privacy
- Support: https://taskbridge.rputter.nl/support
- Contact: rickputter1991@gmail.com
- Homey-richtlijnen: https://apps.developer.homey.app/app-store/guidelines
- Google Tasks API: https://developers.google.com/workspace/tasks/reference/rest

Het project staat in de privérepository https://github.com/rickputjpg/taskbridge voor ontwikkeling op desktop en laptop. De broncode is niet openbaar gepubliceerd en er is geen opensourcelicentie gekozen. Maak de repository niet openbaar als onderdeel van de App Store-voorbereiding.
