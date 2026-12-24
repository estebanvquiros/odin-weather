const dom = {
  search: {
    form: document.querySelector("#location-form"),
    input: document.querySelector("#location-input"),
    button: document.querySelector("#search-button"),
  },
  units: {
    selector: document.querySelector("#weather-units-selector"),
    buttons: document.querySelectorAll("[data-units"),
  },
  weather: {
    location: document.querySelector("#location"),
    temperature: document.querySelector("#temperature"),
    conditions: document.querySelector("#conditions"),
    windspeed: document.querySelector("#windspeed"),
    humidity: document.querySelector("#humidity"),
    feelslike: document.querySelector("#feelslike"),
    icon: document.querySelector("#weather-icon-box"),
    temperatureMax: document.querySelector("#temperature-max"),
    temperatureMin: document.querySelector("#temperature-min"),
    dailyForecast: document.querySelector("#daily-forecast"),
  },
  containers: {
    currentConditions: document.querySelector("#current-conditions-container"),
    dailyForecast: document.querySelector("#daily-forecast-container"),
  },
  error: {
    container: document.querySelector("#error-container"),
    message: document.querySelector("#error-message"),
  },
  loading: {
    container: document.querySelector("#loading-container"),
    spinner: document.querySelector("#spinner"),
  },
};

function bindEvents({ onSearch, onUnitsChange }) {
  dom.search.form.addEventListener("submit", (e) => {
    e.preventDefault();
    onSearch(dom.search.input.value);
  });
  dom.units.selector.addEventListener("click", (e) => {
    const button = e.target.closest("[data-units]");
    if (!button || !dom.units.selector.contains(button)) return;
    if (button.classList.contains("active")) return;
    onUnitsChange(button.dataset.units);
  });
}

function renderWeatherData(data, units) {
  // Weather units
  const isMetric = units === "metric";
  const tempUnit = isMetric ? "°C" : "°F";
  const speedUnit = isMetric ? "km/h" : "mph";

  // Elements that don't require unit conversion
  dom.weather.location.textContent = data.location;
  dom.weather.conditions.textContent = data.conditions;

  dom.weather.humidity.textContent = Number.isFinite(data.humidity)
    ? `${Math.round(data.humidity)}%`
    : "--";

  // Elements that require unit conversion
  dom.weather.temperature.textContent = Number.isFinite(data.temperature)
    ? `${Math.round(data.temperature)}${tempUnit}`
    : "--";

  dom.weather.feelslike.textContent = Number.isFinite(data.feelslike)
    ? `${Math.round(data.feelslike)}${tempUnit}`
    : "--";

  dom.weather.windspeed.textContent = Number.isFinite(data.windspeed)
    ? `${Math.round(data.windspeed)} ${speedUnit}`
    : "--";

  dom.weather.temperatureMax.textContent = Number.isFinite(data.temperatureMax)
    ? `${Math.round(data.temperatureMax)}${tempUnit}`
    : "--";

  dom.weather.temperatureMin.textContent = Number.isFinite(data.temperatureMin)
    ? `${Math.round(data.temperatureMin)}${tempUnit}`
    : "--";

  // Helpers
  hideErrorMessage();
  dom.containers.currentConditions.hidden = false;
  renderWeatherIcon(data.icon);
  renderDailyForecast(data.dailyForecast);
}

async function renderWeatherIcon(iconName) {
  try {
    const iconModule = await import(`../assets/icons/${iconName}.svg`);
    console.log(iconModule.default);

    const iconElement = document.createElement("img");
    iconElement.src = iconModule.default;
    dom.weather.icon.replaceChildren(iconElement);

    console.log(iconElement);
  } catch {
    console.error("Cannot find a icon for current weather conditions");
    dom.weather.icon.replaceChildren();
  }
}

async function getWeatherConditionsIconItem(iconName) {
  if (!iconName) return null;
  try {
    const iconModule = await import(`../assets/icons/${iconName}.svg`);

    const iconItem = document.createElement("img");
    iconItem.src = iconModule.default;

    return iconItem;
  } catch {
    console.error(`Cannot find a icon for ${iconName}.svg`);
    return null;
  }
}

function renderActiveWeatherUnits(currentWeatherUnits) {
  const buttons = dom.units.selector.querySelectorAll("[data-units]");
  buttons.forEach((button) => {
    const isSelected = button.dataset.units === currentWeatherUnits;
    button.classList.toggle("active", isSelected);
  });
}

async function renderDailyForecast(forecast) {
  const dailyForecast = dom.weather.dailyForecast;
  dailyForecast.replaceChildren();

  if (!Array.isArray(forecast) || forecast.length === 0) {
    dom.containers.dailyForecast.hidden = true;
    return;
  }

  dom.containers.dailyForecast.hidden = false;

  for (const day of forecast) {
    const forecastItem = document.createElement("div");
    forecastItem.classList.add("daily-forecast-item");

    const dayLabel = document.createElement("p");
    dayLabel.classList.add("daily-forecast-day");
    dayLabel.textContent = formatDayName(day.date);

    const icon = await getWeatherConditionsIconItem(day.icon);

    const temps = document.createElement("div");
    temps.classList.add("daily-forecast-temps");

    const maxTemp = document.createElement("p");
    maxTemp.classList.add("daily-forecast-max-temp");
    maxTemp.textContent = Number.isFinite(day.tempMax)
      ? `${Math.round(day.tempMax)}°`
      : "--";

    const minTemp = document.createElement("p");
    minTemp.textContent = Number.isFinite(day.tempMin)
      ? `${Math.round(day.tempMin)}°`
      : "--";

    temps.append(maxTemp, minTemp);
    forecastItem.append(dayLabel, icon, temps);
    dailyForecast.appendChild(forecastItem);
  }
}

function formatDayName(dateString) {
  if (!dateString) return "--";

  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

function showErrorMessage(message) {
  dom.containers.currentConditions.hidden = true;
  dom.error.message.textContent = message;
  dom.error.container.hidden = false;
}

function hideErrorMessage() {
  dom.error.container.hidden = true;
}

function setLoadingStatus(isLoading) {
  dom.search.input.disabled = isLoading;
  dom.search.button.disabled = isLoading;
  dom.units.buttons.forEach((button) => (button.disabled = isLoading));

  if (isLoading) {
    hideErrorMessage();
    dom.containers.currentConditions.hidden = true;
    dom.containers.dailyForecast.hidden = true;
    dom.loading.container.hidden = false;
    dom;
  } else {
    dom.loading.container.hidden = true;
  }
}

export {
  bindEvents,
  renderWeatherData,
  renderActiveWeatherUnits,
  showErrorMessage,
  setLoadingStatus,
};
