# TSmartLabs — proefversie voor GitHub Pages

Dit is een statische versie van de TSmartLabs-website. Het bestand `index.html` staat meteen in de hoofdmap van dit pakket; de map `assets/` en alle overige mappen moeten op dezelfde plaats blijven.

## Website online zetten

1. Pak `TSmartLabs-GitHub-Pages.zip` volledig uit op je computer.
2. Maak op GitHub een repository aan voor de website. Upload **de inhoud** van de uitgepakte map naar de hoofdmap (root) van die repository — niet alleen het ZIP-bestand en niet een extra map `voltlab`.
3. In de repository: open **Settings → Pages**. Kies bij **Build and deployment** voor **Deploy from a branch**, selecteer de branch waarop je bestanden staan (meestal `main`) en kies de map **/(root)**. Sla op.
4. Wacht tot GitHub Pages de site publiceert en open de URL die op de Pages-instellingen verschijnt. `index.html` hoort direct in de repository-root te staan.

Je kunt de bestanden later bijwerken door de aangepaste websitebestanden opnieuw naar dezelfde repository te sturen. Er is geen buildcommando, Node.js of eigen server nodig: GitHub Pages serveert deze bestanden rechtstreeks.

## Eerst lokaal proberen (optioneel)

Pak het ZIP-bestand uit en start in die map een eenvoudige lokale webserver:

- Windows: `py -m http.server 8000`
- macOS/Linux: `python3 -m http.server 8000`

Open daarna `http://localhost:8000/` in je browser. Open de pagina liever via deze server dan door `index.html` rechtstreeks als lokaal bestand te openen.

## Goed om te weten

- Dit is een proefpakket van een statische website; er is geen gebruikersaccount of centrale database. Voortgang en aanpassingen worden lokaal in de browser opgeslagen en worden niet automatisch gedeeld tussen toestellen.
- GitHub Pages is webhosting: bezoekers kunnen de gepubliceerde website en bestanden bekijken. Controleer daarom vóór publicatie of je toestemming hebt om alle meegeleverde cursus-PDF’s, afbeeldingen en andere bronmaterialen openbaar online te zetten. De originele map `uploads/` met bronbestanden is niet apart opgenomen; benodigde websitebestanden staan onder `assets/`.
- Verwijder `.nojekyll` niet: dit bestand laat GitHub Pages de statische mapstructuur rechtstreeks publiceren.
