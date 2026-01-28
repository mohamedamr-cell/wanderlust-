/**
 * ============================================================
 * WEATHER MODULE
 * ============================================================
 * Handles weather display (now with dynamic mock data)
 */

import { generateWeather } from '../data/mockData.js';

export function initWeather() {
  // Load initial weather
  loadWeatherForCity();
  
  // Export to window for dashboard to call
  window.loadWeatherForCity = loadWeatherForCity;
  
  console.log('✅ Weather module initialized');
}

/**
 * Load and render weather for the selected city
 */
export function loadWeatherForCity() {
  const city = window.appState.selectedCity;
  const country = window.appState.selectedCountry.name;
  
  if (!city) {
    showEmptyState('No city selected. Please select a city to view weather.');
    return;
  }
  
  // Generate weather data
  const weather = generateWeather(city, country);
  
  // Render weather
  renderWeather(weather);
}

/**
 * Render weather to the DOM
 */
function renderWeather(weather) {
  const weatherContent = document.getElementById('weather-content');
  if (!weatherContent) return;
  
  weatherContent.innerHTML = `
    <!-- Current Weather Hero -->
    <div class="weather-hero-card weather-sunny">
      <div class="weather-location">
        <i class="fa-solid fa-location-dot"></i>
        <span>${weather.current.city}</span>
        <span class="weather-time">${weather.current.date}</span>
      </div>
      <div class="weather-hero-main">
        <div class="weather-hero-left">
          <div class="weather-hero-icon"><i class="fa-solid ${weather.current.icon}"></i></div>
          <div class="weather-hero-temp">
            <span class="temp-value">${weather.current.temp}</span>
            <span class="temp-unit">°C</span>
          </div>
        </div>
        <div class="weather-hero-right">
          <div class="weather-condition">${weather.current.condition}</div>
          <div class="weather-feels">Feels like ${weather.current.feelsLike}°C</div>
          <div class="weather-high-low">
            <span class="high"><i class="fa-solid fa-arrow-up"></i> ${weather.current.tempHigh}°</span>
            <span class="low"><i class="fa-solid fa-arrow-down"></i> ${weather.current.tempLow}°</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Weather Details Grid -->
    <div class="weather-details-grid">
      <div class="weather-detail-card">
        <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
        <div class="detail-info">
          <span class="detail-label">Humidity</span>
          <span class="detail-value">${weather.current.humidity}%</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
        <div class="detail-info">
          <span class="detail-label">Wind</span>
          <span class="detail-value">${weather.current.windSpeed} km/h</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
        <div class="detail-info">
          <span class="detail-label">UV Index</span>
          <span class="detail-value">${weather.current.uvIndex}</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
        <div class="detail-info">
          <span class="detail-label">Precipitation</span>
          <span class="detail-value">${weather.current.precipitation}%</span>
        </div>
      </div>
    </div>
    
    <!-- Hourly Forecast -->
    <div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
      <div class="hourly-scroll">
        ${weather.hourly.map((hour, index) => `
          <div class="hourly-item ${index === 0 ? 'now' : ''}">
            <span class="hourly-time">${hour.time}</span>
            <div class="hourly-icon"><i class="fa-solid ${hour.icon}"></i></div>
            <span class="hourly-temp">${hour.temp}°</span>
          </div>
        `).join('')}
      </div>
    </div>
    
    <!-- 7-Day Forecast -->
    <div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
      <div class="forecast-list">
        ${weather.daily.map((day, index) => `
          <div class="forecast-day ${index === 0 ? 'today' : ''}">
            <div class="forecast-day-name">
              <span class="day-label">${day.dayName}</span>
              <span class="day-date">${day.dayDate}</span>
            </div>
            <div class="forecast-icon"><i class="fa-solid ${day.icon}"></i></div>
            <div class="forecast-temps">
              <span class="temp-max">${day.tempHigh}°</span>
              <span class="temp-min">${day.tempLow}°</span>
            </div>
            <div class="forecast-precip">
              ${day.precipitation > 0 ? `<i class="fa-solid fa-droplet"></i><span>${day.precipitation}%</span>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function showEmptyState(message) {
  const weatherContent = document.getElementById('weather-content');
  if (weatherContent) {
    weatherContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-cloud-sun"></i></div>
        <h3>No Weather Data</h3>
        <p>${message}</p>
      </div>
    `;
  }
}
