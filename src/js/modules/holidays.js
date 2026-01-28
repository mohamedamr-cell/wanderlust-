/**
 * ============================================================
 * HOLIDAYS MODULE
 * ============================================================
 * Handles holiday display and save functionality
 */

import { savePlan } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';
import { generateHolidays } from '../data/mockData.js';

export function initHolidays() {
  // Add event listeners to all holiday save buttons
  addHolidaySaveListeners();
  
  // Load initial holidays for default country
  loadHolidaysForCountry();
  
  // Export to window for dashboard to call
  window.loadHolidaysForCountry = loadHolidaysForCountry;
  
  console.log('✅ Holidays module initialized');
}

/**
 * Load and render holidays for the selected country
 */
export function loadHolidaysForCountry() {
  const countryCode = window.appState.selectedCountry.code;
  const year = window.appState.selectedYear;
  
  // Generate holidays
  const holidays = generateHolidays(countryCode, year);
  
  // Render holidays
  renderHolidays(holidays);
}

/**
 * Render holidays to the DOM
 */
function renderHolidays(holidays) {
  const holidaysContent = document.getElementById('holidays-content');
  if (!holidaysContent) return;
  
  if (holidays.length === 0) {
    holidaysContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-calendar-xmark"></i></div>
        <h3>No Holidays Found</h3>
        <p>No public holidays available for this country and year.</p>
      </div>
    `;
    return;
  }
  
  holidaysContent.innerHTML = holidays.map(holiday => `
    <div class="holiday-card">
      <div class="holiday-card-header">
        <div class="holiday-date-box">
          <span class="day">${holiday.day}</span>
          <span class="month">${holiday.month}</span>
        </div>
        <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
      </div>
      <h3>${holiday.name}</h3>
      <p class="holiday-name">${holiday.localName}</p>
      <div class="holiday-card-footer">
        <span class="holiday-day-badge">
          <i class="fa-regular fa-calendar"></i> ${holiday.dayOfWeek}
        </span>
        <span class="holiday-type-badge">${holiday.type}</span>
      </div>
    </div>
  `).join('');
}

function addHolidaySaveListeners() {
  const holidaysContent = document.getElementById('holidays-content');
  
  if (holidaysContent) {
    holidaysContent.addEventListener('click', (e) => {
      const btn = e.target.closest('.holiday-action-btn');
      if (btn) {
        const card = btn.closest('.holiday-card');
        saveHolidayFromCard(card, btn);
      }
    });
  }
}

function saveHolidayFromCard(card, btn) {
  if (!card) return;
  
  const dateBox = card.querySelector('.holiday-date-box');
  const day = dateBox?.querySelector('.day')?.textContent;
  const month = dateBox?.querySelector('.month')?.textContent;
  const title = card.querySelector('h3')?.textContent;
  const name = card.querySelector('.holiday-name')?.textContent;
  const dayBadge = card.querySelector('.holiday-day-badge')?.textContent.replace(/\s+/g, ' ').trim();
  const type = card.querySelector('.holiday-type-badge')?.textContent;
  
  const holiday = {
    type: 'holiday',
    title: title,
    name: name,
    date: `${month} ${day}`,
    day: dayBadge,
    category: type,
    country: window.appState.selectedCountry.name,
    year: window.appState.selectedYear
  };
  
  // Check if already saved
  const exists = window.appState.savedPlans.some(p => 
    p.type === 'holiday' && p.title === holiday.title && p.date === holiday.date
  );
  
  if (exists) {
    showToast('This holiday is already saved!', 'info');
    return;
  }
  
  // Save the plan
  savePlan(holiday);
  
  // Visual feedback
  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    btn.classList.add('saved');
  }
  
  showToast(`Saved: ${title}`, 'success');
}
