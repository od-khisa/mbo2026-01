const weatherService = require("../services/weatherService");

async function handleWeather(location, provider = "api") {
  if (!location) {
    throw new Error("location is required");
  }

  const weather = await weatherService.getWeather(
    provider,
    location
  );

  if (!weather) {
    throw new Error("Location not found");
  }

  return weather;
}

module.exports = {
  handleWeather,
};
