import { fetchWeatherData } from "../api/weatherApi.js";

async function getWeatherData(location) {
  const jsonData = await fetchWeatherData(location);

  if (!jsonData?.currentConditions) {
    throw new Error("Incomplete weather data received.");
  }
  console.log(jsonData.days);

  const dailyForecast = Array.isArray(jsonData.days)
    ? jsonData.days.slice(1, 6).map((day) => ({
        date: day.datetime ?? null,
        icon: day.icon ?? null,
        tempMax: day.tempmax ?? null,
        tempMin: day.tempmin ?? null,
      }))
    : [];

  console.log(dailyForecast);

  return {
    location: jsonData.resolvedAddress ?? null,
    temperature: jsonData.currentConditions?.temp ?? null,
    temperatureMax: jsonData.days?.[0]?.tempmax ?? null,
    temperatureMin: jsonData.days?.[0]?.tempmin ?? null,
    feelslike: jsonData.currentConditions?.feelslike ?? null,
    conditions: jsonData.currentConditions?.conditions ?? null,
    humidity: jsonData.currentConditions?.humidity ?? null,
    windspeed: jsonData.currentConditions?.windspeed ?? null,
    pressure: jsonData.currentConditions?.pressure ?? null,
    icon: jsonData.currentConditions?.icon ?? null,
    dailyForecast: dailyForecast,
  };
}

export { getWeatherData };
