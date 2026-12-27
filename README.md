<p align="center"><img src="docs/brand/logo-preview.png" alt="Task Bridge-logo: een brug met een vinkje" width="96"></p>

# Task Bridge — Google Tasks voor Homey Pro

**De brug tussen je slimme huis en je takenlijst.** Laat Homey Flows taken klaarzetten in Google Tasks, vink ze zelf af en gebruik taakwijzigingen in je automatiseringen.

[Website](https://taskbridge.rputter.nl/) · [Voorbeeldflows](docs/VOORBEELDFLOWS.md) · [Support](https://taskbridge.rputter.nl/support) · [Alle apps van Rick](https://apps.rputter.nl/)

![Een blauwe brug verbindt een huisje met Google Tasks](assets/images/store-large.png)

## Beschikbaarheid en voortgang

Task Bridge wordt voorbereid voor de **Homey App Store** en is nog niet openbaar beschikbaar om te installeren. De broncode in deze repository kun je wel bekijken.

| Onderdeel | Laatst vastgelegde stand |
| --- | --- |
| Releasekandidaat | **0.1.3** met vernieuwd bruglogo, App Store-afbeeldingen en NL/EN-instellingen |
| Homey App Store | Draft build 3; nog geen openbare Test- of Live-release |
| Google OAuth | Branding goedgekeurd; beoordeling van Google Tasks-toegang aangevraagd, nog geen goedkeuring vastgelegd |
| Controles | 35 automatische tests geslaagd; Homey-validatie op publicatieniveau geslaagd |
| Hardware | Getest op een aparte installatie op Homey Pro Early 2023; zie [testdekking en beperkingen](docs/RELEASE-CHECKLIST.md) |
| Website | Vernieuwd met uitleg, veelgestelde vragen en verwijzing naar Flow Studio |
| Gepland | Duits en Frans voor een toekomstige versie; nu Nederlands en Engels |

Openbare broncode is geen aankondiging dat de app al door Google of Athom is goedgekeurd. De status hierboven is het laatst gedocumenteerde resultaat, geen live koppeling met de beoordelingsportalen. Zie het [publicatieplan](PUBLICATIEPLAN.md).

## Wat kun je ermee?

- Taken aanmaken, met of zonder notities, afvinken, heropenen en verwijderen.
- **Taak klaarzetten zonder duplicaat:** een open taak met dezelfde titel behouden, één voltooide match heropenen of een nieuwe taak maken.
- Een Flow starten als een taak wordt aangemaakt, gewijzigd, voltooid of heropend.
- Controleren of een lijst openstaande taken heeft of een geselecteerde taak voltooid is.
- Eén Google-account koppelen en meerdere takenlijsten gebruiken.

De app biedt **4 triggers, 2 voorwaarden en 7 acties**. Je koppelt je account in de appinstellingen en kiest daarna de lijst in de Flow-kaarten. Eindgebruikers hoeven geen eigen Google Cloud-project, clientgegevens of server in te stellen.

## Voorbeeldflows

De [zes voorbeelden met Als / En / Dan](docs/VOORBEELDFLOWS.md) laten zien hoe je:

1. Iedere ochtend een huishoudelijke taak klaarzet.
2. Met een afvalkalender een taak voor de bak aanmaakt.
3. Op een vast tijdstip een Homey-pushmelding stuurt als een specifieke taak nog openstaat.
4. Aan openstaande taken in een lijst herinnert.
5. Reageert op het afvinken van een taak in Google Tasks.
6. Een vervangtaak klaarzet bij een lage batterij van een apparaat.

## Websites en andere projecten

| Project | Wat vind je er? | Link |
| --- | --- | --- |
| Apps van Rick Putter | Overzicht van mijn apps en projecten | [apps.rputter.nl](https://apps.rputter.nl/) |
| Task Bridge | Google Tasks koppelen aan Homey Pro Flows | [taskbridge.rputter.nl](https://taskbridge.rputter.nl/) |
| Flow Studio voor Homey | Een aparte Android-app in ontwikkeling voor Homey Pro Advanced Flows | [flowstudio.rputter.nl](https://flowstudio.rputter.nl/) |
| GitHub | Mijn GitHub-profiel | [rickputjpg](https://github.com/rickputjpg) |

Flow Studio is geen vereiste voor Task Bridge. Er is nog geen openbare Google Play-downloadlink vastgelegd; de Flow Studio-website geeft meer informatie.

## Doneer een kopje koffie

Vind je mijn projecten handig en wil je de ontwikkeling steunen? Een vrijwillige bijdrage via PayPal wordt gewaardeerd.

<a href="https://paypal.me/rickputter"><img src="docs/brand/donate-coffee.svg" alt="Doneer een kopje koffie via PayPal" width="272" height="48"></a>

Een donatie is vrijwillig en geeft geen extra functies, voorrang of gegarandeerde ondersteuning.

## Grenzen en privacy

- **Homey Pro vereist.** Geen Homey Cloud-app of dashboardwidget.
- Wijzigingen worden ongeveer iedere minuut gecontroleerd. Dit is geen realtime push; snelle tussenliggende wijzigingen kunnen worden gemist. Verwijderingen zijn geen Flow-trigger.
- De eerste geslaagde synchronisatie leest bestaande taken in zonder Flows te starten. Een mislukte scan vervangt de vorige momentopname niet.
- **Een Google Tasks-herinnering met tijd instellen of uitlezen via een Flow kan niet.** De Tasks-API bewaart bij due alleen de datum. Een tijdgestuurde Flow kan wel een taak klaarzetten of een Homey-pushmelding sturen. [Google Tasks API](https://developers.google.com/workspace/tasks/reference/rest/v1/tasks#Task)
- De huidige aanmaakkaarten stellen geen datum of herinneringstijd in. Een datumtag bevat alleen de datum; Google-herhalingsschema's worden niet beheerd.
- Duplicaatpreventie vergelijkt titels exact en hoofdlettergevoelig, na verwijderen van spaties rond de invoer. Bestaande dubbele taken worden niet samengevoegd.
- Acties kunnen bij de volgende controle ook triggers veroorzaken: voorkom lussen in je Flows.
- Tokens en een momentopname van taken staan in Homey-appinstellingen. Ontkoppelen wist die lokale appgegevens, niet kopieën in Flows of back-ups. Je kunt Google-toestemming afzonderlijk intrekken.
- Na vastgestelde ingetrokken toegang vraagt de app om opnieuw koppelen en stopt ze herhaalde mislukte aanvragen. Opnieuw koppelen of de lokale verbinding wissen blijft mogelijk.

Lees de [privacyverklaring](https://taskbridge.rputter.nl/privacy) voor de gegevensstroom en betrokken diensten.

## Documentatie en ontwikkeling

- [Ontwikkelen en releasevoorbereiding](docs/DEVELOPMENT.md)
- [Werken op desktop en laptop](LAPTOP.md)
- [Publicatieplan](PUBLICATIEPLAN.md) en [releasechecklist](docs/RELEASE-CHECKLIST.md)
- [Reviewer-instructies](docs/ATHOM-REVIEW.md)
- [Ontwerp, beeldherkomst en generatieprompt](docs/brand/README.md)
- [Website en publicatie](docs/WEBSITE.md)

Credentials, tokens, lokale configuratie en back-ups horen niet in Git. Zelf installeren vanuit de bron is een ontwikkelaarsworkflow en vereist een eigen lokale configuratie; het is geen vervanging van de toekomstige App Store-installatie.

## Contact

Vragen of een probleem melden? Zie [support](https://taskbridge.rputter.nl/support) of mail [rickputter1991@gmail.com](mailto:rickputter1991@gmail.com). Deel geen wachtwoorden, tokens, client secrets of onnodige persoonlijke taakinhoud.

Een onafhankelijk communityproject van **Rick Putter**, niet uitgegeven door Google of Athom. Google Tasks en Homey zijn merken van hun respectieve eigenaren. Er is nog geen opensourcelicentie gekozen; openbaar inzien betekent niet dat automatisch een gebruiks- of herdistributielicentie wordt verleend.
