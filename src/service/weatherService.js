import { fetchWeatherData } from "../api/weatherApi.js";

async function getWeatherData(location) {
  const jsonData = await fetchWeatherData(location);
  if (!jsonData) return null;

  return {
    location: jsonData.resolvedAddress ?? null,
    temperature: jsonData.currentConditions?.temp ?? null,
    feelslike: jsonData.currentConditions?.feelslike ?? null,
    conditions: jsonData.currentConditions?.conditions ?? null,
    humidity: jsonData.currentConditions?.humidity ?? null,
    windspeed: jsonData.currentConditions?.windspeed ?? null,
    pressure: jsonData.currentConditions?.pressure ?? null,
    icon: jsonData.currentConditions?.icon ?? null,
  };
}

export { getWeatherData };
