# Task Bridge op desktop en laptop

De openbare broncode staat op https://github.com/rickputjpg/taskbridge . Je kunt deze met GitHub Desktop klonen en de lokale projectmap in Codex openen. Gebruik voor pushen een account met schrijfrechten.

1. Kloon de repository naar een gewone lokale map op je computer.
2. Installeer Node.js 24 of nieuwer en voer npm ci uit.
3. Controleer de code met npm test, npm run validate en npm run release:check.
4. Begin een nieuwe werksessie met Fetch/Pull, werk je wijzigingen bij en sluit af met Commit/Push.

Werk bij voorkeur afwisselend op één apparaat. De chatgeschiedenis is geen Git-bestand. Lees in een nieuwe Codex-chat AGENTS.md, README.md en docs/DEVELOPMENT.md. Een push naar GitHub installeert niets op Homey.

## Lokale bestanden

env.json, tokens, Google-clientgegevens, persoonlijke back-ups, node_modules en .homeybuild worden niet gesynchroniseerd. De openbare repository bevat uitsluitend een configuratievoorbeeld. Voor lezen, bewerken en unit-tests zijn geen productiecredentials nodig. Deel benodigde lokale configuratie alleen langs een geschikte private route, nooit via GitHub of een issue.

De hoofdmap bevat het standaard app-ID. Voer Homey-installatiecommando's niet blind uit: gebruik een apart ontwikkelproject en een aparte testapp. Zie docs/DEVELOPMENT.md.

## Een kopie van vóór de privacy-opschoning

De geschiedenis is opgeschoond om interne bestanden te verwijderen. Heb je nog een oudere kloon, bewaar dan eerst ongepushte wijzigingen apart en kloon de repository opnieuw. Voeg wijzigingen daarna alleen als gecontroleerde bestanden toe. Voeg de oude Git-geschiedenis niet samen met de nieuwe en push geen oude branches of tags.
