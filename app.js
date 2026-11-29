import { fetchCoordinates, fetchWeather } from "./api.js";

const WMO_LABELS = {
  0: '☀️ Ciel dégagé',
  1: '🌤️ Peu nuageux',
  2: '⛅ Partiellement nuageux',
  3: '☁️ Couvert',
  45: '🌫️ Brouillard',
  48: '🌫️ Brouillard givrant',
  51: '🌦️ Bruine légère',
  53: '🌦️ Bruine modérée',
  55: '🌧️ Bruine dense',
  56: '🌧️ Bruine verglaçante',
  57: '🌧️ Forte bruine verglaçante',
  61: '🌧️ Pluie faible',
  63: '🌧️ Pluie modérée',
  65: '🌧️ Pluie forte',
  66: '🌧️ Pluie verglaçante',
  67: '🌧️ Forte pluie verglaçante',
  71: '❄️ Neige faible',
  73: '❄️ Neige modérée',
  75: '❄️ Neige forte',
  77: '❄️ Grains de neige',
  80: '🌦️ Averses faibles',
  81: '🌧️ Averses modérées',
  82: '⛈️ Averses violentes',
  85: '🌨️ Averses de neige',
  86: '🌨️ Fortes averses de neige',
  95: '⛈️ Orage',
  96: '⛈️ Orage et grêle',
  99: '⛈️ Orage violent',
};

const dayFormatter = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });

// ------
const form = document.querySelector('#search-form');
const input = document.querySelector('#city-input');
const submitBtn = document.querySelector('#submit-btn');
const statusMsg = document.querySelector('#status-msg');
const resultsSection = document.querySelector('#weather-result');

const locationEl = document.querySelector('#location-name');
const currentTempEl = document.querySelector('#current-temp');
const currentDescEl = document.querySelector('#current-desc');
const currentMetaEl = document.querySelector('#current-meta');
const forecastListEl = document.querySelector('#forecast-list');

function getWeatherLabel(code) {
    return WMO_LABELS[code] ?? `🌡️ Code météo ${code}`;
}

function createForecastCard(day) {
    const card = document.createElement('article');
    card.className = 'forecast-card';

    const dateTitle = document.createElement('strong');
    dateTitle.textContent = dayFormatter.format(new Date(`${day.date}T12:00:00`));

    const iconDesc = document.createElement('p');
    iconDesc.textContent = getWeatherLabel(day.code);

    const temps = document.createElement('p');
    temps.textContent = `${day.min}°C / ${day.max}°C`;

    card.append(dateTitle, iconDesc, temps);
    return card;
}

function renderWeather(place, weather) {
    locationEl.textContent = [place.name, place.country].filter(Boolean).join(', ');
    currentTempEl.textContent = `${weather.current.temp}°C`;
    currentDescEl.textContent = getWeatherLabel(weather.current.code);
    currentMetaEl.textContent = `Humidité : ${weather.current.humidity}% | Vent : ${weather.current.wind} km/h`;

    const cards = weather.forecast.map(createForecastCard);
    forecastListEl.replaceChildren(...cards);
    resultsSection.hidden = false;
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const city = input.value.trim();
    if (!city) return;

    submitBtn.disabled = true;
    statusMsg.textContent = 'Recherche des coordonnées...';
    statusMsg.style.color = '#475569';

    try {
        const place = await fetchCoordinates(city);
        const weather = await fetchWeather(place.latitude, place.longitude);

        statusMsg.textContent = '';
        renderWeather(place, weather);
    } catch (error) {
        resultsSection.hidden = true;
        statusMsg.style.color = '#dc2626';
        statusMsg.textContent = error.message || 'Impossible de récupérer la météo.';
    } finally {
        submitBtn.disabled = false;
    }
});