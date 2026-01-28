/**
 * ============================================================
 * WANDERLUST - Main Application Entry Point
 * ============================================================
 * This is the main JavaScript file that initializes the application
 * and coordinates all modules.
 */

// ==================== IMPORTS ====================
import { initSidebar } from './modules/sidebar.js';
import { initNavigation } from './modules/navigation.js';
import { initDashboard } from './modules/dashboard.js';
import { initHolidays } from './modules/holidays.js';
import { initEvents } from './modules/events.js';
import { initWeather } from './modules/weather.js';
import { initLongWeekends } from './modules/longWeekends.js';
import { initCurrency } from './modules/currency.js';
import { initSunTimes } from './modules/sunTimes.js';
import { initMyPlans } from './modules/myPlans.js';
import { updateDateTime } from './utils/datetime.js';
import { loadSavedPlans, updateAllCounts } from './utils/storage.js';

// ==================== GLOBAL STATE ====================
window.appState = {
  currentView: 'dashboard',
  selectedCountry: {
    code: 'EG',
    name: 'Egypt',
    flag: 'https://flagcdn.com/w80/eg.png'
  },
  selectedCity: 'Cairo',
  selectedYear: 2026,
  savedPlans: []
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🌍 Wanderlust App Starting...');
  
  try {
    // Load saved plans from localStorage
    window.appState.savedPlans = loadSavedPlans();
    
    // Initialize all modules
    initSidebar();
    initNavigation();
    initDashboard();
    initHolidays();
    initEvents();
    initWeather();
    initLongWeekends();
    initCurrency();
    initSunTimes();
    initMyPlans();
    
    // Update datetime display every second
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Update all counters
    updateAllCounts();
    
    console.log('✅ Wanderlust App Initialized Successfully');
  } catch (error) {
    console.error('❌ Error initializing app:', error);
  }
});

// ==================== GLOBAL ERROR HANDLER ====================
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
});

// ==================== EXPORT FOR DEBUGGING ====================
window.getAppState = () => window.appState;