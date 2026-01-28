/**
 * ============================================================
 * DASHBOARD MODULE
 * ============================================================
 * Handles country/city selection and dashboard interactions
 */

import { showToast } from '../utils/toast.js';
import { countries } from '../data/countries.js';

export function initDashboard() {
  const countrySelect = document.getElementById('global-country');
  const citySelect = document.getElementById('global-city');
  const yearSelect = document.getElementById('global-year');
  const searchBtn = document.getElementById('global-search-btn');
  const clearBtn = document.getElementById('clear-selection-btn');
  const startExploringBtn = document.getElementById('start-exploring-btn');
  
  // Populate country dropdown
  populateCountries();
  
  // Handle country selection change
  countrySelect?.addEventListener('change', (e) => {
    const countryCode = e.target.value;
    if (countryCode) {
      const country = countries.find(c => c.code === countryCode);
      if (country) {
        populateCities(country.cities);
        updateCountryDisplay(country);
      }
    }
  });
  
  // Handle search/explore button
  searchBtn?.addEventListener('click', () => {
    const countryCode = countrySelect.value;
    const city = citySelect.value;
    const year = yearSelect.value;
    
    if (!countryCode) {
      showToast('Please select a country', 'error');
      return;
    }
    
    const country = countries.find(c => c.code === countryCode);
    
    // Update global state
    window.appState.selectedCountry = {
      code: country.code,
      name: country.name,
      flag: country.flag
    };
    window.appState.selectedCity = city;
    window.appState.selectedYear = parseInt(year);
    
    // Update display
    updateSelectedDestination(country, city);
    updateCountryInfo(country);
    updateStats(country);
    
    // Update all view headers with new selection
    updateAllViewHeaders(country, city, year);
    
    // Trigger data reload in all modules
    reloadAllModuleData();
    
    showToast(`Exploring ${country.name}${city ? ' - ' + city : ''}`, 'success');
  });
  
  // Handle clear selection
  clearBtn?.addEventListener('click', () => {
    // Reset to Egypt default
    countrySelect.value = 'EG';
    citySelect.value = 'Cairo';
    const egypt = countries.find(c => c.code === 'EG');
    updateCountryDisplay(egypt);
    updateCountryInfo(egypt);
  });
  
  // Handle start exploring button (from My Plans empty state)
  startExploringBtn?.addEventListener('click', () => {
    window.switchView('dashboard');
  });
  
  console.log('✅ Dashboard module initialized');
}

function populateCountries() {
  const select = document.getElementById('global-country');
  if (!select) return;
  
  // Clear existing options except first
  select.innerHTML = '<option value="">Select Country</option>';
  
  countries.forEach(country => {
    const option = document.createElement('option');
    option.value = country.code;
    option.textContent = `${country.flag} ${country.name}`;
    if (country.code === 'EG') option.selected = true;
    select.appendChild(option);
  });
}

function populateCities(cities) {
  const select = document.getElementById('global-city');
  if (!select || !cities) return;
  
  select.innerHTML = '';
  cities.forEach(city => {
    const option = document.createElement('option');
    option.value = city;
    option.textContent = city;
    select.appendChild(option);
  });
}

function updateCountryDisplay(country) {
  const flag = document.getElementById('selected-country-flag');
  const name = document.getElementById('selected-country-name');
  const cityName = document.getElementById('selected-city-name');
  
  if (flag) flag.src = country.flag;
  if (name) name.textContent = country.name;
  
  const citySelect = document.getElementById('global-city');
  if (cityName && citySelect) {
    cityName.textContent = citySelect.value ? `• ${citySelect.value}` : '';
  }
}

function updateSelectedDestination(country, city) {
  const container = document.getElementById('selected-destination');
  const flag = document.getElementById('selected-country-flag');
  const name = document.getElementById('selected-country-name');
  const cityName = document.getElementById('selected-city-name');
  
  if (flag) flag.src = country.flag;
  if (name) name.textContent = country.name;
  if (cityName) cityName.textContent = city ? `• ${city}` : '';
  if (container) container.style.display = 'flex';
}

function updateCountryInfo(country) {
  const section = document.getElementById('dashboard-country-info-section');
  const container = document.getElementById('dashboard-country-info');
  
  if (!container) return;
  
  container.innerHTML = `
    <div class="dashboard-country-header">
      <img src="${country.flag.replace('w80', 'w160')}" alt="${country.name}" class="dashboard-country-flag">
      <div class="dashboard-country-title">
        <h3>${country.name}</h3>
        <p class="official-name">${country.officialName || country.name}</p>
        <span class="region"><i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion}</span>
      </div>
    </div>
    
    <div class="dashboard-local-time">
      <div class="local-time-display">
        <i class="fa-solid fa-clock"></i>
        <span class="local-time-value" id="country-local-time">--:--:-- --</span>
        <span class="local-time-zone">${country.timezone || 'UTC'}</span>
      </div>
    </div>
    
    <div class="dashboard-country-grid">
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-building-columns"></i>
        <span class="label">Capital</span>
        <span class="value">${country.capital}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-users"></i>
        <span class="label">Population</span>
        <span class="value">${country.population?.toLocaleString() || 'N/A'}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-ruler-combined"></i>
        <span class="label">Area</span>
        <span class="value">${country.area?.toLocaleString() || 'N/A'} km²</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-globe"></i>
        <span class="label">Continent</span>
        <span class="value">${country.region}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-phone"></i>
        <span class="label">Calling Code</span>
        <span class="value">+${country.callingCode || 'N/A'}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-car"></i>
        <span class="label">Driving Side</span>
        <span class="value">${country.drivingSide || 'Right'}</span>
      </div>
      <div class="dashboard-country-detail">
        <i class="fa-solid fa-calendar-week"></i>
        <span class="label">Week Starts</span>
        <span class="value">${country.weekStart || 'Monday'}</span>
      </div>
    </div>
    
    <div class="dashboard-country-extras">
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-coins"></i> Currency</h4>
        <div class="extra-tags">
          ${country.currencies?.map(c => `<span class="extra-tag">${c}</span>`).join('') || '<span class="extra-tag">N/A</span>'}
        </div>
      </div>
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-language"></i> Languages</h4>
        <div class="extra-tags">
          ${country.languages?.map(l => `<span class="extra-tag">${l}</span>`).join('') || '<span class="extra-tag">N/A</span>'}
        </div>
      </div>
      <div class="dashboard-country-extra">
        <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
        <div class="extra-tags">
          ${country.borders?.map(b => `<span class="extra-tag border-tag">${b}</span>`).join('') || '<span class="extra-tag">None</span>'}
        </div>
      </div>
    </div>
    
    <div class="dashboard-country-actions">
      <a href="https://www.google.com/maps/place/${encodeURIComponent(country.name)}" target="_blank" class="btn-map-link">
        <i class="fa-solid fa-map"></i> View on Google Maps
      </a>
    </div>
  `;
  
  if (section) section.style.display = 'block';
  
  // Update local time
  updateCountryLocalTime(country);
}

function updateCountryLocalTime(country) {
  const timeElement = document.getElementById('country-local-time');
  if (!timeElement) return;
  
  setInterval(() => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
    timeElement.textContent = timeString;
  }, 1000);
}

function updateStats(country) {
  // This would be updated with real API data
  document.getElementById('stat-countries').textContent = '90+';
  document.getElementById('stat-holidays').textContent = '17';
  document.getElementById('stat-events').textContent = '500+';
}

function updateAllViewHeaders(country, city, year) {
  // Update Holidays view header
  const holidaysSelection = document.querySelector('#holidays-view .current-selection-badge');
  if (holidaysSelection) {
    holidaysSelection.innerHTML = `
      <img src="${country.flag.replace('w80', 'w40')}" alt="${country.name}" class="selection-flag">
      <span>${country.name}</span>
      <span class="selection-year">${year}</span>
    `;
  }
  
  // Update Events view header
  const eventsSelection = document.querySelector('#events-view .current-selection-badge');
  if (eventsSelection) {
    eventsSelection.innerHTML = `
      <img src="${country.flag.replace('w80', 'w40')}" alt="${country.name}" class="selection-flag">
      <span>${country.name}</span>
      ${city ? `<span class="selection-city">• ${city}</span>` : ''}
    `;
  }
  
  // Update Weather view header
  const weatherSelection = document.querySelector('#weather-view .current-selection-badge');
  if (weatherSelection) {
    weatherSelection.innerHTML = `
      <img src="${country.flag.replace('w80', 'w40')}" alt="${country.name}" class="selection-flag">
      <span>${country.name}</span>
      ${city ? `<span class="selection-city">• ${city}</span>` : ''}
    `;
  }
  
  // Update weather location text
  const weatherLocation = document.querySelector('#weather-view .weather-location span:first-of-type');
  if (weatherLocation && city) {
    weatherLocation.textContent = city;
  }
  
  // Update Long Weekends view header
  const lwSelection = document.querySelector('#long-weekends-view .current-selection-badge');
  if (lwSelection) {
    lwSelection.innerHTML = `
      <img src="${country.flag.replace('w80', 'w40')}" alt="${country.name}" class="selection-flag">
      <span>${country.name}</span>
      <span class="selection-year">${year}</span>
    `;
  }
  
  // Update Sun Times view header
  const sunTimesSelection = document.querySelector('#sun-times-view .current-selection-badge');
  if (sunTimesSelection) {
    sunTimesSelection.innerHTML = `
      <img src="${country.flag.replace('w80', 'w40')}" alt="${country.name}" class="selection-flag">
      <span>${country.name}</span>
      ${city ? `<span class="selection-city">• ${city}</span>` : ''}
    `;
  }
  
  // Update sun times location text
  const sunLocation = document.querySelector('#sun-times-view .sun-location h2');
  if (sunLocation && city) {
    sunLocation.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${city}`;
  }
}

/**
 * Reload data in all modules when country/city changes
 */
function reloadAllModuleData() {
  // Import and call reload functions from modules
  // These are available on window if exported
  if (window.loadHolidaysForCountry) {
    window.loadHolidaysForCountry();
  }
  if (window.loadEventsForCity) {
    window.loadEventsForCity();
  }
  if (window.loadWeatherForCity) {
    window.loadWeatherForCity();
  }
  if (window.loadLongWeekendsForCountry) {
    window.loadLongWeekendsForCountry();
  }
  if (window.loadSunTimesForCity) {
    window.loadSunTimesForCity();
  }
}
