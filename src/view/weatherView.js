const dom = {
  search: {
    form: document.querySelector("#location-form"),
    input: document.querySelector("#location-input"),
  },
};

function bindEvents({ onSearch }) {
  dom.search.form.addEventListener("submit", (e) => {
    e.preventDefault();
    onSearch(dom.search.input.value);
  });
}

export { bindEvents };
