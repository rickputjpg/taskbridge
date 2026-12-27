# Ontwikkelen en releasevoorbereiding

Op een tweede computer verderwerken? Zie [LAPTOP.md](../LAPTOP.md) voor klonen, Codex, synchroniseren en lokale configuratie.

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

Zie RELEASE-CHECKLIST.md voor blokkades en acceptatietests en ATHOM-REVIEW.md voor de reviewer-instructies. README.txt en README.nl.txt zijn de korte App Store-teksten; dit Markdown-bestand is voor ontwikkelaars.

