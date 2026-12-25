# Voorbeeldflows voor Task Bridge

Deze voorbeelden kun je zelf nabouwen in Homey Flow. Het zijn recepten, geen geïnstalleerde Flows of importbestanden. Ze gebruiken de bestaande Task Bridge-kaarten van versie 0.1.3. Er is geen HomeyScript nodig. Kies je eigen takenlijsten, tijdstippen en apparaten.

## Voorbereiding

1. Koppel Google Tasks via de instellingen van Task Bridge.
2. Maak in Google Tasks bijvoorbeeld de lijsten **Huishouden** en **Afval** aan. Kies de lijst vervolgens in elke Task Bridge-kaart.
3. Voor een voorwaarde met een specifieke taak moet die taak al bestaan. Maak de taak eerst aan, kies de lijst en selecteer daarna de taak in de kaart. Een gelijknamige nieuwe taak heeft een andere ID: selecteer die opnieuw als je de oude verwijdert.

De vetgedrukte Task Bridge-kaartnamen hieronder komen overeen met de app. Tijd-, logica-, push- en apparaatkaarten komen van Homey of een andere geïnstalleerde app; de precieze benaming kan verschillen. Een streep bij **En** betekent dat geen voorwaarde nodig is. De voorbeelden zijn ook als gewone Flow op te bouwen.

## 1. Iedere ochtend een huishoudelijke taak klaarzetten

| Stap | Kaart en invulling |
| --- | --- |
| Als | Homey tijdtrigger: iedere dag om 09:00 |
| En | — |
| Dan | Task Bridge → **Taak klaarzetten zonder duplicaat**; lijst **Huishouden**, titel **Keuken opruimen** |

Een open taak blijft staan. Is de taak voltooid, dan wordt één bestaande match heropend; anders wordt een nieuwe taak aangemaakt. Je vinkt de taak zelf af in Google Tasks. Dit is een dagelijks Homey-schema, geen Google Tasks-herhalingsschema. De titelvergelijking is hoofdlettergevoelig; spaties rond de ingevoerde titel worden verwijderd. Bestaande dubbele taken worden niet samengevoegd.

## 2. Afval buitenzetten op basis van de afvalapp

Vereist een werkende afvalkalender, bijvoorbeeld Afval Herinnering 2.0 met jouw adres en afvaltypen.

| Stap | Kaart en invulling |
| --- | --- |
| Als | Homey tijdtrigger: iedere dag om 10:00 |
| En | Afvalapp: GFT wordt over 1 dag opgehaald |
| Dan | Task Bridge → **Taak klaarzetten zonder duplicaat**; lijst **Afval**, titel **GFT-bak buitenzetten** |

Maak zo nodig aparte Flows voor papier, restafval of PMD, met passende ophaaldagen en tijden. Gebruik de afvaltypebenaming van je eigen kalender. Laat taken handmatig afvinken; het aanmaken van een taak bewijst niet dat de bak buiten staat. Dit is een algemeen voorbeeld en geen volledige kopie van de bestaande DAR-flow met zijn eigen combinatiebehandeling.

## 3. Om 19:00 herinneren als één specifieke taak nog niet voltooid is

Maak **GFT-bak buitenzetten** eerst aan in **Afval** en selecteer die bestaande taak in de voorwaarde.

| Stap | Kaart en invulling |
| --- | --- |
| Als | Homey tijdtrigger: iedere dag om 19:00 |
| En | Task Bridge → **Taak is voltooid**; lijst **Afval**, taak **GFT-bak buitenzetten**; keer de voorwaarde om naar **niet voltooid** |
| Dan | Homey pushmelding naar jezelf: **De GFT-bak moet nog naar buiten.** |

Deze Flow herinnert iedere avond zolang de geselecteerde taak niet voltooid is, ook buiten de ophaaldag. Voeg de afvalvoorwaarde uit voorbeeld 2 toe als je alleen op de avond vóór inzameling wilt herinneren. Een verwijderde taak geeft een fout bij het opvragen; dat is geen openstaande taak. Een fout hoort geen herinnering te starten.

Dit is een **Homey-pushmelding**. De Flow stelt geen herinneringstijd in Google Tasks in: de Tasks-API kan die tijd niet lezen of schrijven en bewaart bij de planningsdatum alleen de datum. [Google Tasks API](https://developers.google.com/workspace/tasks/reference/rest/v1/tasks#Task)

## 4. Een melding als er nog huishoudelijke taken openstaan

| Stap | Kaart en invulling |
| --- | --- |
| Als | Homey tijdtrigger: iedere dag om 20:00 |
| En | Task Bridge → **Lijst heeft openstaande taken**; lijst **Huishouden** |
| Dan | Homey pushmelding naar jezelf: **Er staan nog taken open in Huishouden.** |

Dit controleert de hele lijst, niet één bepaalde taak. De kaart levert geen aantal of opsomming van de openstaande taken. Zijn er geen openstaande taken, dan volgt geen melding.

## 5. Reageren wanneer je een taak afvinkt in Google Tasks

| Stap | Kaart en invulling |
| --- | --- |
| Als | Task Bridge → **Een taak is voltooid**; lijst **Huishouden** |
| En | Homey Logica: de lokale trigger-tag **Taaktitel** is gelijk aan **Keuken opruimen** |
| Dan | Homey pushmelding naar jezelf: **Klaar: [Taaktitel]** |

Voeg bij de Dan-kaart de echte lokale tag **Taaktitel** uit de trigger toe; typ de blokhaken niet letterlijk over. Laat de logica-voorwaarde weg als je voor iedere voltooide taak in deze lijst een melding wilt. Je kunt in plaats van een pushmelding ook een andere beschikbare Homey-actie kiezen.

De trigger ziet een statuswijziging, niet wie die veroorzaakte. Ook afvinken door een andere Flow kan hem starten. De eerste synchronisatie start geen Flows voor al voltooide taken. Latere wijzigingen worden ongeveer iedere minuut gecontroleerd; dit is geen directe push vanuit Google.

## 6. Een melding wanneer een apparaat aandacht nodig heeft

Vereist een apparaat of app met een passende trigger, bijvoorbeeld een sensor die een lage batterij meldt.

| Stap | Kaart en invulling |
| --- | --- |
| Als | Apparaat: batterij wordt bijna leeg |
| En | — |
| Dan | Task Bridge → **Taak klaarzetten zonder duplicaat**; lijst **Huishouden**, titel **Batterij deursensor vervangen** |

Gebruik voor ieder apparaat een herkenbare vaste titel, zodat herhaalde meldingen dezelfde open taak hergebruiken. Als je voor iedere gebeurtenis juist een afzonderlijke taak met toelichting wilt, gebruik dan **Taak aanmaken met notities**. Die kaart maakt bij iedere uitvoering een nieuwe taak; ze voorkomt geen duplicaten. Of een batterijtrigger beschikbaar is, hangt af van je apparaatapp.

## Praktische aandachtspunten

- Taakacties kunnen bij de volgende synchronisatie ook Task Bridge-triggers veroorzaken. Laat een aangemaakte of heropende taak niet onvoorwaardelijk weer dezelfde actie starten; voorkom Flow-lussen.
- Triggers zijn gefilterd op de gekozen lijst. Gebruik **Taaktitel** om binnen die lijst verder te filteren, of de lokale tag **Taak-ID** als je een vaste taak exact wilt herkennen. Een hernoemde taak houdt zijn ID; een verwijderde en opnieuw aangemaakte taak niet.
- De trigger-tags **Naam takenlijst**, **Taaktitel**, **Notities**, **Einddatum**, **Status**, **Lijst-ID** en **Taak-ID** zijn gegevens van de gebeurtenis. **Einddatum** bevat alleen een datum en kan leeg zijn. Er is geen herinneringstijd-tag.
- De huidige aanmaakkaarten stellen geen datum of herinneringstijd in. Een Flow-tijdtrigger bepaalt wanneer de actie wordt uitgevoerd.
- Taken worden in deze voorbeelden uitsluitend door jou afgevinkt. Er is geen sensor die vaststelt of een klus is uitgevoerd.

De kaartnamen en argumenten zijn gecontroleerd tegen het appmanifest en de implementatie. De recepten zijn documentatievoorbeelden en zijn niet als nieuwe Flows op de huishoudelijke Homey uitgevoerd.
