# Weather App

Application web légère en HTML, CSS et JavaScript vanilla permettant de consulter la météo actuelle et les prévisions sur 5 jours pour n'importe quelle ville, en utilisant les API gratuites d'[Open-Meteo](https://open-meteo.com/) (sans clé API requise).

## Aperçu

![Aperçu de Weather App](./assets/screenshot.png)

## Fonctionnalités

- **Recherche par ville** : conversion du nom de la ville en coordonnées géographiques via l'API de géocodage Open-Meteo.
- **Météo actuelle** : affichage de la température (°C), de la condition météo (codes WMO traduits en français avec icônes), du taux d'humidité (%) et de la vitesse du vent (km/h).
- **Prévisions sur 5 jours** : affichage pour les 5 prochains jours de la date, des conditions météo et des températures minimale et maximale.
- **Gestion des erreurs** : retour utilisateur en cas de ville introuvable ou d'erreur réseau/API.

## Structure du projet

```text
weather-app/
├── index.html            # Structure HTML, styles CSS intégrés et chargement du module principal
├── app.js                # Gestion du formulaire, mapping des codes météo WMO et affichage dans le DOM
├── api.js                # Appels aux API Open-Meteo (géocodage et prévisions météo)
└── assets/
    └── screenshot.png    # Capture d'écran de l'application
```

## Utilisation

Le projet ne nécessite aucune installation de dépendances ni étape de build. Cependant, comme `index.html` charge les scripts en tant que modules ES (`type="module"`), il doit être servi par un serveur HTTP local (l'ouverture directe via `file://` est bloquée par la politique CORS des navigateurs).

Par exemple, avec Python :

```bash
python3 -m http.server 8000
```

Ou avec Node.js :

```bash
npx serve .
```

Puis ouvrez `http://localhost:8000` (ou l'adresse indiquée par votre serveur) dans votre navigateur.

## API utilisées

- **Geocoding API (Open-Meteo)** : `https://geocoding-api.open-meteo.com/v1/search` — récupère les coordonnées (`latitude`, `longitude`) et le pays correspondant à la ville saisie.
- **Weather Forecast API (Open-Meteo)** : `https://api.open-meteo.com/v1/forecast` — récupère les données météo actuelles (`temperature_2m`, `relative_humidity_2m`, `wind_speed_10m`, `weather_code`) et les prévisions journalières (`weather_code`, `temperature_2m_min`, `temperature_2m_max`).
