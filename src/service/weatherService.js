import { fetchWeatherData } from "../api/weatherApi.js";

async function getWeatherData(location) {
  const jsonData = await fetchWeatherData(location);

  if (!jsonData?.currentConditions) {
    throw new Error("Incomplete weather data received.");
  }

  return {
    location: jsonData.resolvedAddress || location,
    temperature: jsonData.currentConditions?.temp ?? null,
    temperatureMax: jsonData.days?.[0]?.tempmax ?? null,
    temperatureMin: jsonData.days?.[0]?.tempmin ?? null,
    feelslike: jsonData.currentConditions?.feelslike ?? null,
    conditions: jsonData.currentConditions?.conditions ?? null,
    humidity: jsonData.currentConditions?.humidity ?? null,
    windspeed: jsonData.currentConditions?.windspeed ?? null,
    pressure: jsonData.currentConditions?.pressure ?? null,
    icon: jsonData.currentConditions?.icon ?? null,
    dailyForecast: getDailyForecast(jsonData),
    hourlyForecast: getHourlyForecast(jsonData),
  };
}

function getDailyForecast(jsonData) {
  const daysArr = Array.isArray(jsonData?.days)
    ? jsonData.days.filter((day) => typeof day?.datetime === "string")
    : [];

  return daysArr.length >= 7
    ? daysArr.slice(1, 7).map((day) => ({
        date: day.datetime ?? null,
        icon: day.icon ?? null,
        tempMax: day.tempmax ?? null,
        tempMin: day.tempmin ?? null,
      }))
    : [];
}

function getHourlyForecast(jsonData) {
  const currentTime = jsonData.currentConditions?.datetime;
  if (!currentTime) return [];

  const todayHours = Array.isArray(jsonData.days?.[0]?.hours)
    ? jsonData.days[0].hours.filter((hour) => hour.datetime > currentTime) // Gets only the remaining hours of the day
    : [];

  const tomorrowHours = Array.isArray(jsonData.days?.[1]?.hours)
    ? jsonData.days[1].hours
    : [];

  // The distance between hours forecast
  const hoursDistance = 2;

  return [...todayHours, ...tomorrowHours]
    .filter((_, i) => i % hoursDistance === hoursDistance - 1)
    .slice(0, 6)
    .map((hour) => ({
      hour: hour.datetime ?? null,
      icon: hour.icon ?? null,
      temperature: hour.temp ?? null,
      rainprob: hour.precipprob ?? null,
    }));
}

export { getWeatherData };
