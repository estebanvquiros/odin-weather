const VALID_WEATHER_UNITS = ["metric", "imperial"];

const appState = {
  weatherUnits: "metric",
  weatherData: null,
};

function setCurrentWeatherData(currentWeatherData) {
  if (!currentWeatherData) return;
  appState.weatherData = currentWeatherData;
}

function clearCurrentWeatheData() {
  appState.weatherData = null;
}

function getCurrentWeatherData() {
  return appState.weatherData;
}

function setCurrentWeatherUnits(newWeatherUnits) {
  if (!VALID_WEATHER_UNITS.includes(newWeatherUnits)) {
    throw new Error("Invalid weather units");
  }
  if (appState.weatherUnits === newWeatherUnits) return;
  appState.weatherUnits = newWeatherUnits;
  console.log(`Selected units: ${getCurrentWeatherUnits()}`);
}

function getCurrentWeatherUnits() {
  return appState.weatherUnits;
}

export {
  getCurrentWeatherUnits,
  setCurrentWeatherUnits,
  setCurrentWeatherData,
  getCurrentWeatherData,
  clearCurrentWeatheData,
};
