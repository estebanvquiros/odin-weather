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
  },
  containers: {
    currentConditions: document.querySelector("#current-conditions-container"),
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

function renderActiveWeatherUnits(currentWeatherUnits) {
  const buttons = dom.units.selector.querySelectorAll("[data-units]");
  buttons.forEach((button) => {
    const isSelected = button.dataset.units === currentWeatherUnits;
    button.classList.toggle("active", isSelected);
  });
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
