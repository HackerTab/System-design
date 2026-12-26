const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusEl = document.getElementById("status");
const cardEl = document.getElementById("weather-card");

const locationNameEl = document.getElementById("location-name");
const conditionEl = document.getElementById("weather-condition");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  95: "Thunderstorm",
};

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
}

async function geocodeCity(city, signal) {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", city);
  url.searchParams.set("count", "1");

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Geocoding failed (HTTP ${res.status})`);

  const data = await res.json();
  if (!data.results?.length) {
    throw new Error(`No city found matching "${city}".`);
  }
  return data.results[0];
}

async function fetchForecast(lat, lon, signal) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m"
  );

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Forecast failed (HTTP ${res.status})`);

  return res.json();
}

function renderWeather(place, forecast) {
  const current = forecast.current;
  const region = [place.admin1, place.country].filter(Boolean).join(", ");

  locationNameEl.textContent = region ? `${place.name}, ${region}` : place.name;
  conditionEl.textContent = WEATHER_CODES[current.weather_code] ?? "Conditions unavailable";
  temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
  feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.textContent = `${Math.round(current.wind_speed_10m)} km/h`;

  cardEl.classList.remove("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  const signal = AbortSignal.timeout(8000);
  setStatus("Loading weather...");

  try {
    const place = await geocodeCity(city, signal);
    const forecast = await fetchForecast(place.latitude, place.longitude, signal);
    renderWeather(place, forecast);
    setStatus("");
  } catch (error) {
    cardEl.classList.add("hidden");
    const message =
      error?.name === "TimeoutError"
        ? "Request timed out. Try again."
        : error.message || "Could not load weather data.";
    setStatus(message, true);
  }
});