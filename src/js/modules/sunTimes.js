/**
 * ============================================================
 * SUN TIMES MODULE
 * ============================================================
 * Handles sunrise/sunset times display (now with dynamic mock data)
 */

import { generateSunTimes } from '../data/mockData.js';

export function initSunTimes() {
  // Load initial sun times
  loadSunTimesForCity();
  
  // Export to window for dashboard to call
  window.loadSunTimesForCity = loadSunTimesForCity;
  
  console.log('✅ Sun Times module initialized');
}

/**
 * Load and render sun times for the selected city
 */
export function loadSunTimesForCity() {
  const city = window.appState.selectedCity;
  
  if (!city) {
    showEmptyState('No city selected. Please select a city to view sun times.');
    return;
  }
  
  // Generate sun times
  const sunTimes = generateSunTimes(city);
  
  // Render sun times
  renderSunTimes(sunTimes);
}

/**
 * Render sun times to the DOM
 */
function renderSunTimes(sunTimes) {
  const sunTimesContent = document.getElementById('sun-times-content');
  if (!sunTimesContent) return;
  
  sunTimesContent.innerHTML = `
    <div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location">
          <h2><i class="fa-solid fa-location-dot"></i> ${sunTimes.city}</h2>
          <p>Sun times for your selected location</p>
        </div>
        <div class="sun-date-display">
          <div class="date">${sunTimes.date}</div>
          <div class="day">${sunTimes.dayOfWeek}</div>
        </div>
      </div>
      
      <div class="sun-times-grid">
        <div class="sun-time-card dawn">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dawn</div>
          <div class="time">${sunTimes.dawn}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card sunrise">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunrise</div>
          <div class="time">${sunTimes.sunrise}</div>
          <div class="sub-label">Golden Hour Start</div>
        </div>
        <div class="sun-time-card noon">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Solar Noon</div>
          <div class="time">${sunTimes.solarNoon}</div>
          <div class="sub-label">Sun at Highest</div>
        </div>
        <div class="sun-time-card sunset">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunset</div>
          <div class="time">${sunTimes.sunset}</div>
          <div class="sub-label">Golden Hour End</div>
        </div>
        <div class="sun-time-card dusk">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dusk</div>
          <div class="time">${sunTimes.dusk}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        <div class="sun-time-card daylight">
          <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="label">Day Length</div>
          <div class="time">${sunTimes.dayLength}</div>
          <div class="sub-label">Total Daylight</div>
        </div>
      </div>
    </div>
    
    <div class="day-length-card">
      <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
      <div class="day-progress">
        <div class="day-progress-bar">
          <div class="day-progress-fill" style="width: ${sunTimes.daylightPercentage}%"></div>
        </div>
      </div>
      <div class="day-length-stats">
        <div class="day-stat">
          <div class="value">${sunTimes.dayLength}</div>
          <div class="label">Daylight</div>
        </div>
        <div class="day-stat">
          <div class="value">${sunTimes.daylightPercentage}%</div>
          <div class="label">of 24 Hours</div>
        </div>
        <div class="day-stat">
          <div class="value">${sunTimes.darknessLength}</div>
          <div class="label">Darkness</div>
        </div>
      </div>
    </div>
  `;
}

function showEmptyState(message) {
  const sunTimesContent = document.getElementById('sun-times-content');
  if (sunTimesContent) {
    sunTimesContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-sun"></i></div>
        <h3>No Sun Times Data</h3>
        <p>${message}</p>
      </div>
    `;
  }
}
