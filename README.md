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

## Dependencies

De applicatie is gebouwd met onder andere de volgende libraries en tools:

- **React** – Frontend library
- **React Router DOM** – Client-side routing
- **Vite** – Development server & build tool
- **Motion (Framer Motion)** – Animaties en scroll-effecten
- **Axios** – HTTP requests
- **jwt-decode** – Verwerken van JSON Web Tokens
- **ESLint** – Codekwaliteit en linting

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

---

## Environment variables (`.env`)

Voor dit project wordt gebruikgemaakt van een `.env` bestand.

### Vereiste keys

```env
VITE_APP_API_PERSONAL_ID=persoonlijke_id_van_de_student_db
VITE_APP_API_BASE_URL=https://novi-backend-api-wgsgz.ondigitalocean.app