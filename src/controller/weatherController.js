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
  clearInputField,
  renderActiveWeatherUnits,
  renderWeatherData,
  setLoadingState,
  setErrorState,
} from "../view/weatherView.js";

async function onSearch(location) {
  const cleanLocation = location.trim();
  if (cleanLocation === "") {
    setErrorState("Please enter a city name.", true);
    clearInputField();
    return;
  }

  try {
    setLoadingState(true);
    const weatherData = await getWeatherData(cleanLocation);
    setCurrentWeatherData(weatherData);
    updateWeatherView(weatherData);
  } catch (error) {
    clearCurrentWeatherData();
    setLoadingState(false);
    setErrorState(error.message, Boolean(error.isInputError));
  } finally {
    setLoadingState(false);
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
