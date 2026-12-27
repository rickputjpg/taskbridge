# Task Bridge: werkafspraken

- Lees README.md en docs/DEVELOPMENT.md voor de publieke ontwikkelworkflow. Als een lokaal, genegeerd STATUS.md aanwezig is, lees de laatste secties voordat je hardware of publicatie raakt.
- Controleer bestaande lokale wijzigingen en werk op andere apparaten voordat je bestanden bewerkt. Overschrijf geen gebruikerswerk.
- Node.js 24 of nieuwer is vereist. Gebruik npm test, npm run validate en npm run release:check voor bronwijzigingen.
- De standaard app-ID is de hoofdapp-ID. Installeer, herstart of draai de hoofdapp niet als onderdeel van een codecontrole. Gebruik voor geautoriseerde hardwaretests een aparte testapp met een expliciet gecontroleerde ID.
- Behoud bestaande Flows en huishoudelijke automatiseringen tenzij de gebruiker een concrete wijziging vraagt. Bestaande afvaltaken worden handmatig afgevinkt.
- Credentials, tokens, env.json, persoonlijke back-ups, apparaat-/accountgegevens en interne beheer- en verificatieverslagen blijven buiten Git. Controleer nieuwe bestanden en histories op gevoelige inhoud voordat ze worden gepubliceerd.
- Machinegebonden helpers en interne verslagen zijn lokaal beschikbaar wanneer de beheerder die apart heeft toegevoegd. Ze worden niet met deze openbare repository verspreid.
- Stop geen lopende Homey-CLI of andere gebruikersprocessen om een dependency-installatie af te dwingen. Gebruik bij een vergrendelde dependency zo nodig een gescheiden controlemap.
- Voer geen App Store-uitrol uit zonder concrete opdracht. Controleer de actuele Google- en Athom-beoordeling voordat je uitrol voorbereidt.
- De repository is op verzoek openbaar; kies geen opensourcelicentie zonder afzonderlijke opdracht.
