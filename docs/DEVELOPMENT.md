# Ontwikkelen

Node.js 24 of nieuwer is vereist. De Homey CLI is vastgezet in package-lock.json; de app heeft geen npm-runtimeafhankelijkheden.

    npm ci
    npm test
    npm run validate
    npm run release:check

De unit-tests gebruiken fictieve gegevens en hebben geen Homey- of Google-credentials nodig. De pakketcontrole controleert dat alleen toegestane appbestanden worden verspreid.

## Een eigen ontwikkelinstallatie

Maak voor een eigen ontwikkelproject een lokaal env.json op basis van [env.example.json](../env.example.json). Vul uitsluitend je eigen OAuth-client in en houd het bestand buiten Git. GOOGLE_REDIRECT_URI is optioneel; zonder deze instelling gebruikt de app de Athom-callback. Lees de [Homey OAuth-documentatie](https://apps.developer.homey.app/cloud/oauth2) voor de registratie.

Test uitsluitend op een eigen aparte testapp. De standaard app-ID in de bron kan bij een bestaande installatie horen. Een installatie kan die app vervangen; wijzig de testidentiteit bewust en controleer je doel voordat je installeert. Een andere OAuth-client vereist opnieuw koppelen.

De npm-scripts homey:login en homey:run zijn ontwikkelcommando's. Start ze alleen als je de juiste app-identiteit en Homey hebt gecontroleerd. De openbare repository bevat geen productieconfiguratie, persoonlijke hardwarehelpers, beheerlogs of interne releasebestanden.

## Bijdragen en documentatie

- [Desktop en laptop](../LAPTOP.md)
- [Voorbeeldflows](VOORBEELDFLOWS.md)
- [Testdekking](TESTING.md)
- [Publicatie en toekomstige functies](ROADMAP.md)

README.txt en README.nl.txt zijn de korte App Store-teksten. De website/ en callback/ bevatten de publieke website en OAuth-callbackimplementatie; credentials horen daar niet in. Raadpleeg de eventuele licentiebestanden voor gebruiksvoorwaarden.

Persoonlijke releasehelpers worden niet verspreid. De publieke controles hierboven zijn voldoende om wijzigingen lokaal te beoordelen.
