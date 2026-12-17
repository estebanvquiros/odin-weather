import { getWeatherData } from "../service/weatherService.js";
import {
  getCurrentWeatherData,
  getCurrentWeatherUnits,
  setCurrentWeatherData,
  setCurrentWeatherUnits,
} from "../state/appState.js";
import { convertToImperial } from "../utils/weatherUnitsConverter.js";

async function onSearch(location) {
  if (!location) return;

  const weatherData = await getWeatherData(location);
  setCurrentWeatherData(weatherData);
  updateWeatherView(weatherData);
}

function onUnitsChange(newWeatherUnits) {
  setCurrentWeatherUnits(newWeatherUnits);
  const currentWeatherData = getCurrentWeatherData();
  updateWeatherView(currentWeatherData);
}

function updateWeatherView(weatherData) {
  if (!weatherData) return;
  getCurrentWeatherUnits() === "imperial"
    ? console.log(convertToImperial(weatherData))
    : console.log(weatherData);
}

export { onSearch, onUnitsChange };
