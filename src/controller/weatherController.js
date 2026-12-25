import { getWeatherData } from "../service/weatherService.js";
import {
  clearCurrentWeatherData,
  getCurrentWeatherData,
  getCurrentWeatherUnits,
  setCurrentWeatherData,
  setCurrentWeatherUnits,
} from "../state/appState.js";
import { convertToImperial } from "../utils/weatherUnitsConverter.js";
import {
  renderActiveWeatherUnits,
  renderWeatherData,
  setLoadingStatus,
  showErrorMessage,
} from "../view/weatherView.js";

async function onSearch(location) {
  if (!location) return;

  try {
    setLoadingStatus(true);
    const weatherData = await getWeatherData(location);
    setCurrentWeatherData(weatherData);
    updateWeatherView(weatherData);
  } catch (error) {
    clearCurrentWeatherData();
    showErrorMessage(error.message);
  } finally {
    setLoadingStatus(false);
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
