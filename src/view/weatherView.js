const dom = {
  search: {
    form: document.querySelector("#location-form"),
    input: document.querySelector("#location-input"),
  },
  units: {
    selector: document.querySelector("#weather-units-selector"),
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
    onUnitsChange(button.dataset.units);
  });
}

export { bindEvents };
