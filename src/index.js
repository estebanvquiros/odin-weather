import "../styles/reset.css";
import "../styles/global.css";
import "../styles/header.css";
import "../styles/loading.css";
import "../styles/current-conditions.css";
import "../styles/dailyForecast.css";
import { bindEvents } from "./view/weatherView.js";
import { onSearch, onUnitsChange } from "./controller/weatherController.js";

function initApp() {
  bindEvents({
    onSearch: onSearch,
    onUnitsChange: onUnitsChange,
  });
}

document.addEventListener("DOMContentLoaded", initApp);
