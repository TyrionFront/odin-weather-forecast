import "./styles.css";
import { fetchWeather } from "./api";
import {
    formatTemp,
    formatDate,
    getWeatherCategory,
    getWeatherEmoji,
} from "./weather";

let currentWeatherData = null;
let currentUnit = "C";

const searchForm = document.getElementById("search-form");
const locationInput = document.getElementById("location-input");
const unitBtn = document.getElementById("unit-btn");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error-msg");
const weatherDisplay = document.getElementById("weather-display");
const welcomeMsg = document.getElementById("welcome-msg");

searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const location = locationInput.value.trim();
    if (!location) return;
    await loadWeather(location);
});

unitBtn.addEventListener("click", () => {
    currentUnit = currentUnit === "C" ? "F" : "C";
    unitBtn.textContent = currentUnit === "C" ? "Switch to °F" : "Switch to °C";
    unitBtn.dataset.unit = currentUnit;
    if (currentWeatherData) {
        renderWeather(currentWeatherData);
    }
});

async function loadWeather(location) {
    showLoading();

    try {
        const data = await fetchWeather(location);
        currentWeatherData = data;
        renderWeather(data);
        showWeather();
    } catch (err) {
        showError(err.message);
    }
}

function renderWeather(data) {
    const category = getWeatherCategory(data.icon);
    applyWeatherTheme(category);

    document.getElementById("location-name").textContent = data.location;
    document.getElementById("weather-desc").textContent = data.description;
    document.getElementById("weather-emoji").textContent = getWeatherEmoji(
        data.icon,
    );
    document.getElementById("current-temp").textContent = formatTemp(
        data.tempC,
        currentUnit,
    );
    document.getElementById("feels-like").textContent = formatTemp(
        data.feelsLikeC,
        currentUnit,
    );
    document.getElementById("high-low").textContent = `${formatTemp(
        data.highC,
        currentUnit,
    )} / ${formatTemp(data.lowC, currentUnit)}`;
    document.getElementById("humidity").textContent = `${Math.round(
        data.humidity,
    )}%`;
    document.getElementById("wind-speed").textContent = `${Math.round(
        data.windSpeed,
    )} km/h`;
    document.getElementById("uv-index").textContent = data.uvIndex;
    document.getElementById("visibility").textContent = `${Math.round(
        data.visibility,
    )} km`;
    document.getElementById("sunrise").textContent = formatTime(data.sunrise);
    document.getElementById("sunset").textContent = formatTime(data.sunset);

    renderForecast(data.forecast);
}

function renderForecast(forecast) {
    const grid = document.getElementById("forecast-grid");
    grid.innerHTML = "";

    forecast.forEach((day) => {
        const card = document.createElement("div");
        card.className = "forecast-card";
        card.innerHTML = `
      <div class="forecast-date">${formatDate(day.date)}</div>
      <span class="forecast-emoji">${getWeatherEmoji(day.icon)}</span>
      <div class="forecast-high">${formatTemp(day.highC, currentUnit)}</div>
      <div class="forecast-low">${formatTemp(day.lowC, currentUnit)}</div>
    `;
        grid.appendChild(card);
    });
}

function applyWeatherTheme(category) {
    document.body.className = "";
    if (category !== "default") {
        document.body.classList.add(`weather-${category}`);
    }
}

function formatTime(timeStr) {
    if (!timeStr) return "—";
    const [hours, minutes] = timeStr.split(":");
    const h = parseInt(hours);
    const ampm = h >= 12 ? "PM" : "AM";
    const displayH = h % 12 || 12;
    return `${displayH}:${minutes} ${ampm}`;
}

function showLoading() {
    loading.classList.remove("hidden");
    errorMsg.classList.add("hidden");
    weatherDisplay.classList.add("hidden");
    welcomeMsg.classList.add("hidden");
}

function showWeather() {
    loading.classList.add("hidden");
    errorMsg.classList.add("hidden");
    weatherDisplay.classList.remove("hidden");
    welcomeMsg.classList.add("hidden");
}

function showError(message) {
    loading.classList.add("hidden");
    errorMsg.classList.remove("hidden");
    errorMsg.textContent = message;
    weatherDisplay.classList.add("hidden");
    welcomeMsg.classList.add("hidden");
}
