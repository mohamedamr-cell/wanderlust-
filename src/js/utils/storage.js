/**
 * ============================================================
 * STORAGE UTILITY
 * ============================================================
 * Manages localStorage for saved plans
 */

import { renderPlans } from '../modules/myPlans.js';
import { showToast } from './toast.js';

const STORAGE_KEY = 'wanderlust_saved_plans';

/**
 * Load saved plans from localStorage
 */
export function loadSavedPlans() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading saved plans:', error);
    return [];
  }
}

/**
 * Save plans to localStorage
 */
function savePlansToStorage(plans) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  } catch (error) {
    console.error('Error saving plans:', error);
    showToast('Error saving plans', 'error');
  }
}

/**
 * Save a new plan
 */
export function savePlan(plan) {
  const newPlan = {
    ...plan,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    savedAt: new Date().toISOString()
  };
  
  window.appState.savedPlans.push(newPlan);
  savePlansToStorage(window.appState.savedPlans);
  updateAllCounts();
  
  // Update My Plans view if it's active
  if (window.appState.currentView === 'my-plans') {
    renderPlans();
  }
}

/**
 * Remove a plan by ID
 */
export function removePlan(planId) {
  window.appState.savedPlans = window.appState.savedPlans.filter(p => p.id !== planId);
  savePlansToStorage(window.appState.savedPlans);
  updateAllCounts();
  showToast('Plan removed', 'success');
}

/**
 * Clear all plans
 */
export function clearAllPlans() {
  window.appState.savedPlans = [];
  savePlansToStorage([]);
  updateAllCounts();
  renderPlans();
  showToast('All plans cleared', 'success');
}

/**
 * Update all counters in the UI
 */
export function updateAllCounts() {
  const plans = window.appState.savedPlans;
  const totalCount = plans.length;
  
  // Update stat card
  const statSaved = document.getElementById('stat-saved');
  if (statSaved) {
    statSaved.textContent = totalCount;
  }
  
  // Update sidebar badge
  const plansCountBadge = document.getElementById('plans-count');
  if (plansCountBadge) {
    if (totalCount > 0) {
      plansCountBadge.textContent = totalCount;
      plansCountBadge.classList.remove('hidden');
    } else {
      plansCountBadge.classList.add('hidden');
    }
  }
  
  // Update filter counts in My Plans view
  const filterAllCount = document.getElementById('filter-all-count');
  const filterHolidayCount = document.getElementById('filter-holiday-count');
  const filterEventCount = document.getElementById('filter-event-count');
  const filterLwCount = document.getElementById('filter-lw-count');
  
  if (filterAllCount) filterAllCount.textContent = totalCount;
  if (filterHolidayCount) filterHolidayCount.textContent = plans.filter(p => p.type === 'holiday').length;
  if (filterEventCount) filterEventCount.textContent = plans.filter(p => p.type === 'event').length;
  if (filterLwCount) filterLwCount.textContent = plans.filter(p => p.type === 'longweekend').length;
}
