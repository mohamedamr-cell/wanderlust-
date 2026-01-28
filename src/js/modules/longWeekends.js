/**
 * ============================================================
 * LONG WEEKENDS MODULE
 * ============================================================
 * Handles long weekends display and save functionality
 */

import { savePlan } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';
import { generateHolidays, calculateLongWeekends } from '../data/mockData.js';

export function initLongWeekends() {
  addLongWeekendSaveListeners();
  
  // Load initial long weekends
  loadLongWeekendsForCountry();
  
  // Export to window for dashboard to call
  window.loadLongWeekendsForCountry = loadLongWeekendsForCountry;
  
  console.log('✅ Long Weekends module initialized');
}

/**
 * Load and render long weekends for the selected country
 */
export function loadLongWeekendsForCountry() {
  const countryCode = window.appState.selectedCountry.code;
  const year = window.appState.selectedYear;
  
  // Generate holidays first
  const holidays = generateHolidays(countryCode, year);
  
  // Calculate long weekends from holidays
  const longWeekends = calculateLongWeekends(holidays, year);
  
  // Render long weekends
  renderLongWeekends(longWeekends);
}

/**
 * Render long weekends to the DOM
 */
function renderLongWeekends(longWeekends) {
  const lwContent = document.getElementById('lw-content');
  if (!lwContent) return;
  
  if (longWeekends.length === 0) {
    lwContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-umbrella-beach"></i></div>
        <h3>No Long Weekends Found</h3>
        <p>No long weekend opportunities found for this country and year.</p>
      </div>
    `;
    return;
  }
  
  lwContent.innerHTML = longWeekends.map(lw => `
    <div class="lw-card">
      <div class="lw-card-header">
        <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${lw.duration}</span>
        <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
      </div>
      <h3>${lw.title}</h3>
      <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${lw.dates}</div>
      <div class="lw-info-box ${lw.requiresBridgeDay ? 'warning' : 'success'}">
        <i class="fa-solid ${lw.requiresBridgeDay ? 'fa-info-circle' : 'fa-check-circle'}"></i> 
        ${lw.info}
      </div>
      <div class="lw-days-visual">
        ${lw.days.map(day => `
          <div class="lw-day ${day.isWeekend ? 'weekend' : ''}">
            <span class="name">${day.name}</span>
            <span class="num">${day.num}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function addLongWeekendSaveListeners() {
  const lwContent = document.getElementById('lw-content');
  
  if (lwContent) {
    lwContent.addEventListener('click', (e) => {
      const btn = e.target.closest('.holiday-action-btn');
      if (btn) {
        const card = btn.closest('.lw-card');
        saveLongWeekendFromCard(card, btn);
      }
    });
  }
}

function saveLongWeekendFromCard(card, btn) {
  if (!card) return;
  
  const title = card.querySelector('h3')?.textContent;
  const badge = card.querySelector('.lw-badge')?.textContent.replace(/\s+/g, ' ').trim();
  const dates = card.querySelector('.lw-dates')?.textContent.replace(/\s+/g, ' ').trim();
  const info = card.querySelector('.lw-info-box')?.textContent.replace(/\s+/g, ' ').trim();
  
  const longWeekend = {
    type: 'longweekend',
    title: title,
    duration: badge,
    dates: dates,
    info: info,
    country: window.appState.selectedCountry.name,
    year: window.appState.selectedYear
  };
  
  // Check if already saved
  const exists = window.appState.savedPlans.some(p => 
    p.type === 'longweekend' && p.title === longWeekend.title && p.dates === longWeekend.dates
  );
  
  if (exists) {
    showToast('This long weekend is already saved!', 'info');
    return;
  }
  
  // Save the plan
  savePlan(longWeekend);
  
  // Visual feedback
  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    btn.classList.add('saved');
  }
  
  showToast(`Saved: ${title}`, 'success');
}
