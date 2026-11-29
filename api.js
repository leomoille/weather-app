const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchCoordinates(city) {
    const url = new URL(GEO_URL);
    url.searchParams.set('name', city);
    url.searchParams.set('count', 1);
    url.searchParams.set('language', 'fr');

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erreur service géocodage (HTTP ${response.status})`);
    }

    const data = await response.json();
    if (!data.results?.length) {
        throw new Error(`Aucune coordonnée trouvée pour la ville "${city}"`);
    }

    const {name, country, latitude, longitude} = data.results[0];
    return {name, country, latitude, longitude};
}

export async function fetchWeather(latitude, longitude) {
    const url = new URL(WEATHER_URL);
    url.searchParams.set('latitude', latitude);
    url.searchParams.set('longitude', longitude);
    url.searchParams.set('current', "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code");
    url.searchParams.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min');
    url.searchParams.set('timezone', 'auto');
    url.searchParams.set('forecast_days', 6);

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erreur service météo (HTTP ${response.status})`);
    }

    const data = await response.json();
    
    const forecast = data.daily.time.slice(1, 6).map((date, index) => {
        const i = index + 1;
        return {
            date,
            code: data.daily.weather_code[i],
            min: Math.round(data.daily.temperature_2m_min[i]),
            max: Math.round(data.daily.temperature_2m_max[i]),
        };
    });

    return {
        current: {
            temp: Math.round(data.current.temperature_2m),
            humidity: data.current.relative_humidity_2m,
            wind: Math.round(data.current.wind_speed_10m),
            code: data.current.weather_code,
        },
        forecast,
    };
}