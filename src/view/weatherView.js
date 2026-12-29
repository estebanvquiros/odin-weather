import FALLBACK_ICON from "../assets/icons/cloudy.svg";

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
    hourlyForecast: document.querySelector("#hourly-forecast"),
  },
  containers: {
    currentConditions: document.querySelector("#current-conditions-container"),
    dailyForecast: document.querySelector("#daily-forecast-container"),
    hourlyForecast: document.querySelector("#hourly-forecast-container"),
    footer: document.querySelector("#footer"),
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
  dom.search.input.addEventListener("input", clearErrorState);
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
  clearErrorState();
  dom.containers.footer.hidden = false;
  dom.containers.currentConditions.hidden = false;
  renderWeatherIcon(data.icon, data.conditions);
  renderHourlyForecast(data.hourlyForecast);
  renderDailyForecast(data.dailyForecast);
}

async function renderWeatherIcon(iconName, conditions) {
  const iconItem = await getWeatherConditionsIconItem(iconName, conditions);
  dom.weather.icon.replaceChildren(iconItem);
}

async function getWeatherConditionsIconItem(iconName, conditions) {
  const iconItem = document.createElement("img");
  try {
    const iconModule = await import(`../assets/icons/${iconName}.svg`);
    iconItem.src = iconModule.default;
  } catch {
    iconItem.src = FALLBACK_ICON;
  }

  const iconDescription = conditions || iconName;
  if (iconDescription) {
    iconItem.title = iconDescription;
    iconItem.alt = iconDescription;
  }

  return iconItem;
}

function renderActiveWeatherUnits(currentWeatherUnits) {
  const buttons = dom.units.selector.querySelectorAll("[data-units]");
  buttons.forEach((button) => {
    const isSelected = button.dataset.units === currentWeatherUnits;
    button.classList.toggle("active", isSelected);
  });
}

async function renderHourlyForecast(forecast) {
  const hourlyForecast = dom.weather.hourlyForecast;
  hourlyForecast.replaceChildren();

  if (!Array.isArray(forecast) || forecast.length === 0) {
    dom.containers.hourlyForecast.hidden = true;
    return;
  }

  dom.containers.hourlyForecast.hidden = false;

  for (const hour of forecast) {
    const forecastItem = document.createElement("div");
    forecastItem.classList.add("forecast-item");

    const hourLabel = document.createElement("p");
    hourLabel.classList.add("forecast-item-label");
    hourLabel.textContent = formatHour(hour.hour);

    const icon = await getWeatherConditionsIconItem(hour.icon, hour.conditions);

    const details = document.createElement("div");
    details.classList.add("forecast-item-details");

    const temp = document.createElement("p");
    temp.classList.add("hourly-forecast-temp");
    temp.textContent = Number.isFinite(hour.temperature)
      ? `${Math.round(hour.temperature)}°`
      : "--";

    const rainProbability = document.createElement("p");
    rainProbability.classList.add("hourly-forecast-rain-probability");
    rainProbability.textContent = Number.isFinite(hour.rainprob)
      ? `${Math.round(hour.rainprob)}%`
      : "--";

    details.append(temp, rainProbability);
    forecastItem.append(hourLabel, icon, details);
    hourlyForecast.appendChild(forecastItem);
  }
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
    forecastItem.classList.add("forecast-item");

    const dayLabel = document.createElement("p");
    dayLabel.classList.add("forecast-item-label");
    dayLabel.textContent = formatDayName(day.date);

    const icon = await getWeatherConditionsIconItem(day.icon, day.conditions);

    const temps = document.createElement("div");
    temps.classList.add("forecast-item-details");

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

function formatHour(timeString) {
  if (typeof timeString !== "string") return "--";

  const hour24 = Number(timeString.split(":")[0]);
  if (Number.isNaN(hour24)) return "--";

  const ampm = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12} ${ampm}`;
}

function formatDayName(dateString) {
  if (!dateString) return "--";

  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
}

function setErrorState(message, isInputError = false) {
  // Hide all content
  dom.containers.currentConditions.hidden = true;
  dom.containers.hourlyForecast.hidden = true;
  dom.containers.dailyForecast.hidden = true;
  dom.containers.footer.hidden = true;

  // Show the error message
  dom.error.message.textContent = message;
  dom.error.container.hidden = false;

  // Highlight the input field
  dom.search.input.classList.toggle("input-error", isInputError);
  if (isInputError) {
    dom.search.input.focus();
  }
}

function clearErrorState() {
  dom.error.container.hidden = true;
  dom.search.input.classList.remove("input-error");
}

function clearInputField() {
  dom.search.input.value = "";
}

function setLoadingState(isLoading) {
  dom.search.input.disabled = isLoading;
  dom.search.button.disabled = isLoading;
  dom.units.buttons.forEach((button) => (button.disabled = isLoading));

  if (isLoading) {
    clearErrorState();
    dom.containers.footer.hidden = true;
    dom.containers.hourlyForecast.hidden = true;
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
  setErrorState,
  setLoadingState,
  clearInputField,
};
