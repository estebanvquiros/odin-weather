import { getWeatherData } from "../service/weatherService.js";
import {
  getCurrentWeatherData,
  getCurrentWeatherUnits,
  setCurrentWeatherData,
  setCurrentWeatherUnits,
} from "../state/appState.js";
import { convertToImperial } from "../utils/weatherUnitsConverter.js";
import {
  renderActiveWeatherUnits,
  renderWeatherData,
  showErrorMessage,
} from "../view/weatherView.js";

async function onSearch(location) {
  if (!location) return;

  try {
    const weatherData = await getWeatherData(location);
    setCurrentWeatherData(weatherData);
    updateWeatherView(weatherData);
  } catch (error) {
    showErrorMessage(error.message);
  }
}

function onUnitsChange(newWeatherUnits) {
  setCurrentWeatherUnits(newWeatherUnits);

  const currentWeatherUnits = getCurrentWeatherUnits();
  renderActiveWeatherUnits(currentWeatherUnits);

  const currentWeatherData = getCurrentWeatherData();
  updateWeatherView(currentWeatherData);
}

function updateWeatherView(weatherData) {
  if (!weatherData) return;
  const currentWeatherUnits = getCurrentWeatherUnits();
  const displayData =
    currentWeatherUnits === "imperial"
      ? convertToImperial(weatherData)
      : weatherData;

  renderWeatherData(displayData, currentWeatherUnits);
}

export { onSearch, onUnitsChange };
