/**
 * ============================================================
 * EVENTS MODULE
 * ============================================================
 * Handles events display and save functionality
 */

import { savePlan } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';
import { generateEvents } from '../data/mockData.js';

export function initEvents() {
  addEventSaveListeners();
  
  // Load initial events
  loadEventsForCity();
  
  // Export to window for dashboard to call
  window.loadEventsForCity = loadEventsForCity;
  
  console.log('✅ Events module initialized');
}

/**
 * Load and render events for the selected city
 */
export function loadEventsForCity() {
  const city = window.appState.selectedCity;
  const country = window.appState.selectedCountry.name;
  
  if (!city) {
    showEmptyState('No city selected. Please select a city to view events.');
    return;
  }
  
  // Generate events
  const events = generateEvents(city, country);
  
  // Render events
  renderEvents(events);
}

/**
 * Render events to the DOM
 */
function renderEvents(events) {
  const eventsContent = document.getElementById('events-content');
  if (!eventsContent) return;
  
  if (events.length === 0) {
    showEmptyState('No events found for this city.');
    return;
  }
  
  eventsContent.innerHTML = events.map(event => `
    <div class="event-card">
      <div class="event-card-image">
        <img src="${event.image}" alt="${event.name}">
        <span class="event-card-category">${event.category}</span>
        <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
      </div>
      <div class="event-card-body">
        <h3>${event.name}</h3>
        <div class="event-card-info">
          <div><i class="fa-regular fa-calendar"></i>${event.dateTime}</div>
          <div><i class="fa-solid fa-location-dot"></i>${event.venue}</div>
        </div>
        <div class="event-card-footer">
          <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
          <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
        </div>
      </div>
    </div>
  `).join('');
}

function showEmptyState(message) {
  const eventsContent = document.getElementById('events-content');
  if (eventsContent) {
    eventsContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-ticket"></i></div>
        <h3>No Events Found</h3>
        <p>${message}</p>
      </div>
    `;
  }
}

function addEventSaveListeners() {
  const eventsContent = document.getElementById('events-content');
  
  if (eventsContent) {
    eventsContent.addEventListener('click', (e) => {
      // Check for both save button and card save button
      const btn = e.target.closest('.btn-event') || e.target.closest('.event-card-save');
      if (btn) {
        const card = btn.closest('.event-card');
        saveEventFromCard(card, btn);
        e.preventDefault();
      }
    });
  }
}

function saveEventFromCard(card, btn) {
  if (!card) return;
  
  const title = card.querySelector('h3')?.textContent;
  const category = card.querySelector('.event-card-category')?.textContent;
  const dateInfo = card.querySelector('.event-card-info div:first-child')?.textContent.replace(/\s+/g, ' ').trim();
  const location = card.querySelector('.event-card-info div:last-child')?.textContent.replace(/\s+/g, ' ').trim();
  const image = card.querySelector('.event-card-image img')?.src;
  
  const event = {
    type: 'event',
    title: title,
    category: category,
    date: dateInfo,
    location: location,
    image: image,
    city: window.appState.selectedCity,
    country: window.appState.selectedCountry.name
  };
  
  // Check if already saved
  const exists = window.appState.savedPlans.some(p => 
    p.type === 'event' && p.title === event.title && p.date === event.date
  );
  
  if (exists) {
    showToast('This event is already saved!', 'info');
    return;
  }
  
  // Save the plan
  savePlan(event);
  
  // Visual feedback
  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
    btn.classList.add('saved');
  }
  
  showToast(`Saved: ${title}`, 'success');
}
