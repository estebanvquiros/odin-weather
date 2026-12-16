import "../styles/reset.css";
import "../styles/global.css";
import { bindEvents } from "./view/weatherView.js";
import { onSearch } from "./controller/weatherController.js";

function initApp() {
  bindEvents({
    onSearch: onSearch,
  });
}

document.addEventListener("DOMContentLoaded", initApp);
