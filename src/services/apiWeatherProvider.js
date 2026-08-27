const WEATHER = {
    0: "Sunny",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Cloudy",
    45: "Fog",
    51: "Drizzle",
    61: "Rain",
    71: "Snow"
};

async function getWeather(location) {
    const geocodeUrl =
        `https://geocoding-api.open-meteo.com/v1/search` +
        `?name=${encodeURIComponent(location)}` +
        `&count=1` +
        `&language=ja` +
        `&format=json`;

    const geocodeResponse = await fetch(geocodeUrl);

    if (!geocodeResponse.ok) {
        throw new Error("Geocoding API request failed");
    }

    const geocodeJson = await geocodeResponse.json();
    const place = geocodeJson.results?.[0];

    if (!place) {
        return null;
    }

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${place.latitude}` +
        `&longitude=${place.longitude}` +
        `&current=temperature_2m,weather_code`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Weather API request failed");
    }

    const json = await response.json();

    return {
        location,
        weather: WEATHER[json.current.weather_code] ?? "Unknown",
        temperature: json.current.temperature_2m
    };
}

module.exports = {
    getWeather
};
