const dom = {
  search: {
    form: document.querySelector("#location-form"),
    input: document.querySelector("#location-input"),
  },
  units: {
    selector: document.querySelector("#weather-units-selector"),
  },
  weather: {
    location: document.querySelector("#location"),
    temperature: document.querySelector("#temperature"),
    conditions: document.querySelector("#conditions"),
    windspeed: document.querySelector("#windspeed"),
    humidity: document.querySelector("#humidity"),
    feelslike: document.querySelector("#feelslike"),
  },
  containers: {
    currentConditions: document.querySelector("#current-conditions-container"),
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
    ? `${Math.round(data.temperature)}${tempUnit}`
    : "--";

  dom.weather.windspeed.textContent = Number.isFinite(data.windspeed)
    ? `${Math.round(data.windspeed)} ${speedUnit}`
    : "--";

  dom.containers.currentConditions.hidden = false;
}

function renderActiveWeatherUnits(currentWeatherUnits) {
  const buttons = dom.units.selector.querySelectorAll("[data-units]");
  buttons.forEach((button) => {
    const isSelected = button.dataset.units === currentWeatherUnits;
    button.classList.toggle("active", isSelected);
  });
}

export { bindEvents, renderWeatherData, renderActiveWeatherUnits };
