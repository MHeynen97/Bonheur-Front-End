# Willemijn Bonheur

Dit project is een **schoolproject** en betreft een website voor **Willemijn Bonheur**.  
De website is **nog niet live** en wordt ontwikkeld in het kader van een opleiding.

Het doel van dit project is het bouwen van een moderne, interactieve frontend waarin
branding, routing, authenticatie en animaties samenkomen.

---

## Projectstatus

🚧 **In ontwikkeling**  
Dit project is nog niet live en wordt momenteel lokaal ontwikkeld en getest.

---

## Contents

1. Inleiding
2. Gebruikte technieken en frameworks
3. Installatie stappenplan
4. Test gebruiker
5. Beschikbare npm‑commando’s
6. Bronnen

---

## 1. Inleiding

In deze installatiehandleiding wordt uitgelegd hoe dit Front-End project gestart kan worden. Om eerst wat meer context
te geven over wat deze applicatie precies inhoudt, wordt er een korte uitleg gegeven van het doel van de applicatie en
welke functionaliteiten erin zitten.

### 1.1 Probleem analyse

Willemijn Bonheur is een bestaande winkel en heeft een bestaande website. Het probleem van deze site is dat het een
statische site is met een verouderd design. De wens is om een website te hebben met meer interactie met de gebruiker om
zo meer binding te creëren. Daarnaast moet het voor de beheerder of winkel eigenaar mogelijk zijn om zelf teksten en
afbeeldingen aan te passen zonder tussenkomst van een ontwikkelaar.

### 1.2 Kernfunctionaliteiten – User stories

1. Ik als beheerder of marketing medewerker kan mij inloggen zodat ik beheertaken kan uitvoeren.
2. Ik als beheerder of marketing medewerker kan afbeeldingen en teksten aanpassen zodat de website blijft aansluiten bij
   de sfeer van de winkel.
3. Ik als klant kan mij aanmelden voor de nieuwsbrief zodat mijn e-mailadres wordt opgeslagen en ik op de hoogte blijf
   van nieuws en aanbiedingen.
4. Ik als klant kan zoeken binnen de website zodat ik kan zien of mijn favoriete merk wordt verkocht.

**Site impressies**

![Impressie van de site niet ingelogd](public/screenshot-site-niet-ingelogd.png)


---

## 2. Gebruikte technieken en frameworks

Deze applicatie is ontwikkeld als een Single Page Application (SPA) met de volgende technieken en concepten:

**React**  
Voor het bouwen van de gebruikersinterface op basis van componenten en state.

**React Router**  
Voor client-side routing, inclusief dynamische routes zoals merkdetailpagina’s en beveiligde routes.

**Context API**  
Voor globale state, met name voor authenticatie zoals inlogstatus, gebruiker en login/logout functionaliteit.

**Custom hooks**  
Voor het scheiden van data-ophaal logica en UI-logica, bijvoorbeeld voor het ophalen van merken en merkafbeeldingen.

**Axios**  
Voor communicatie met externe REST API’s.

**FormData**  
Voor het uploaden van afbeeldingen bij het bewerken van content.

**Environment variables (.env)**  
Voor het configureren van API-instellingen en sleutels zonder deze hard te coderen in de applicatie.

De codebase is modulair opgezet met een duidelijke scheiding tussen pagina’s, componenten, hooks en helperfuncties om
onderhoudbaarheid en schaalbaarheid te waarborgen.

```json
{
  "axios": "^1.13.5",
  "jwt-decode": "^4.0.0",
  "motion": "^12.34.0",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.11.0"
}
```

```env
VITE_APP_API_PERSONAL_ID=b1613c9a-2cbd-4ce0-9778-476a8238eddc
VITE_APP_API_BASE_URL=https://novi-backend-api-wgsgz.ondigitalocean.app
```

---

## 3. Installatie stappenplan

### 3.1 Project clonen

Clone het project uit de repository:  
https://github.com/MHeynen97/Bonheur-Front-End

```bash
git clone https://github.com/MHeynen97/Bonheur-Front-End
cd Bonheur-Front-End
```

### 3.2 Dependencies installeren

Installeer de bovenstaande dependencies met behulp van npm install.
voorbeeld:

```bash
npm install axios
```

### 3.3 omgevingsvariabelen configureren

Maak in de root van het project een .env bestand aan met de volgende inhoud:

```env
VITE_APP_API_PERSONAL_ID=b1613c9a-2cbd-4ce0-9778-476a8238eddc
VITE_APP_API_BASE_URL=https://novi-backend-api-wgsgz.ondigitalocean.app
```

Mocht je zelf gebruik maken van een eigen backend. Gebruik dan de data.json die is ingevoegd in dit project.
En vervang de base url en andere env waardes naar de waardes die nodig zijn voor jouw backend

De data json is te vinden in de assets folder onder src.

### 3.4 Applicatie starten

Start de applicatie met:

```bash
npm run dev
```

De applicatie is vervolgens bereikbaar via:
http://localhost:5173
---

## 4. Test gebruiker

Er is al een test gebruiker om mee in te loggen.

merelheynen@gmail.com

admin1

---

## 5. Beschikbare npm-commando's

Naast npm install en npm run dev zijn de volgende npm‑commando’s beschikbaar:

npm run dev -
Start de applicatie in development mode met hot reload.

npm run build -
Bouwt een productieklare versie van de applicatie in de dist map.

npm run preview -
Start een lokale server om de productiebuild te previewen.

Deze commando’s ondersteunen respectievelijk ontwikkeling, productie‑oplevering en validatie van de build.

---

## 6. Bronnen

AI: Copilot

prompts voor readme:

- Ik snap niet wat ze bedoelen met, Welke andere npm commando’s er nog beschikbaar zijn in deze applicatie en waar deze
  voor dienen. Ik heb zelf geen npm commando’s aangemaakt. Kun je mij hier uitleg voor geven?

- Dit is mijn package.json. Kun je de dependencies in een voor wordt kopieerbaar lijstje zetten?

Prompts voor code:

- Ik wil een edit functionaliteit maken die het mogelijk maakt om afbeeldingen en tekst elementen op mijn homepagina aan
  te passen. Dit kan pas als de gebruiker is ingelogd. Ook moet het element de inhoud weergeven op basis van een get uit
  de API. Ik wil dat je je gedraagd als mijn docent en mij aan de hand neemt om dit te gaan bouwen. Ik wil geen code
  zien! Ik wil puur een plan of attack en sparringspartner.

- Ik krijg een null reference error in mijn console. Ik verwacht dat dit komt door mijn image object. Dit is mijn code:
  (Edit page en edit component. get page element). Mijn afbeelding is in de response van de API een base 64 in dit
  format.
  Ik verwacht dat ik het eerst moet omzetten voordat ik het kan tonen. Maar ik snap niet waarom ik een null reference
  krijg want hij zou iets moeten vinden. ---> bleek een typo te zijn in de element naam die ik ophaalde waardoor dit niet
  te vinden was en ik een 404 kreeg :) classic 1 uur zoeken naar een missend streepje

