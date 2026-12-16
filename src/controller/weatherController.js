import { getWeatherData } from "../service/weatherService.js";

async function onSearch(location) {
  if (!location) return;

  const weatherData = await getWeatherData(location);
  if (!weatherData) return;

  console.log(weatherData);
}

export { onSearch };
