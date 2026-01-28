/**
 * ============================================================
 * MY PLANS MODULE
 * ============================================================
 * Handles saved plans display, filtering, and removal
 */

import { removePlan, clearAllPlans } from '../utils/storage.js';
import { showConfirm } from '../utils/modal.js';

let currentFilter = 'all';

export function initMyPlans() {
  const clearAllBtn = document.getElementById('clear-all-plans-btn');
  const filterButtons = document.querySelectorAll('.plan-filter');
  const plansContent = document.getElementById('plans-content');
  
  // Clear all plans
  clearAllBtn?.addEventListener('click', async () => {
    const confirmed = await showConfirm(
      'Clear All Plans',
      'Are you sure you want to clear all saved plans? This action cannot be undone.'
    );
    
    if (confirmed) {
      clearAllPlans();
      renderPlans();
    }
  });
  
  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Get filter value
      currentFilter = btn.dataset.filter;
      
      // Render filtered plans
      renderPlans();
    });
  });
  
  // Remove plan buttons (event delegation)
  plansContent?.addEventListener('click', async (e) => {
    const removeBtn = e.target.closest('.plan-remove-btn');
    if (removeBtn) {
      const planId = removeBtn.dataset.planId;
      const plan = window.appState.savedPlans.find(p => p.id === planId);
      
      if (plan) {
        const confirmed = await showConfirm(
          'Remove Plan',
          `Are you sure you want to remove "${plan.title}"?`
        );
        
        if (confirmed) {
          removePlan(planId);
          renderPlans();
        }
      }
    }
  });
  
  // Initial render
  renderPlans();
  
  console.log('✅ My Plans module initialized');
}

export function renderPlans() {
  const plansContent = document.getElementById('plans-content');
  const savedPlans = window.appState.savedPlans;
  
  if (!plansContent) return;
  
  // Filter plans
  let filteredPlans = savedPlans;
  if (currentFilter !== 'all') {
    filteredPlans = savedPlans.filter(p => p.type === currentFilter);
  }
  
  // Update filter counts
  updateFilterCounts();
  
  // Empty state
  if (filteredPlans.length === 0) {
    plansContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        <h3>No ${currentFilter === 'all' ? '' : currentFilter.charAt(0).toUpperCase() + currentFilter.slice(1)} Plans Yet</h3>
        <p>Start exploring and save ${currentFilter === 'all' ? 'holidays, events, or long weekends' : currentFilter + 's'} you like!</p>
        <button class="btn-primary" onclick="window.switchView('dashboard')">
          <i class="fa-solid fa-compass"></i> Start Exploring
        </button>
      </div>
    `;
    return;
  }
  
  // Render plans
  plansContent.innerHTML = filteredPlans.map(plan => renderPlanCard(plan)).join('');
}

function renderPlanCard(plan) {
  const icons = {
    holiday: 'fa-calendar-check',
    event: 'fa-ticket',
    longweekend: 'fa-umbrella-beach'
  };
  
  const colors = {
    holiday: 'success',
    event: 'purple',
    longweekend: 'orange'
  };
  
  return `
    <div class="plan-card plan-${plan.type}">
      <div class="plan-card-header">
        <div class="plan-icon ${colors[plan.type]}">
          <i class="fa-solid ${icons[plan.type]}"></i>
        </div>
        <button class="plan-remove-btn" data-plan-id="${plan.id}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
      <div class="plan-card-body">
        <h3>${plan.title}</h3>
        ${plan.name ? `<p class="plan-subtitle">${plan.name}</p>` : ''}
        <div class="plan-details">
          ${plan.date ? `<span><i class="fa-regular fa-calendar"></i> ${plan.date}</span>` : ''}
          ${plan.dates ? `<span><i class="fa-regular fa-calendar"></i> ${plan.dates}</span>` : ''}
          ${plan.location ? `<span><i class="fa-solid fa-location-dot"></i> ${plan.location}</span>` : ''}
          ${plan.country ? `<span><i class="fa-solid fa-flag"></i> ${plan.country}</span>` : ''}
          ${plan.category ? `<span class="plan-category">${plan.category}</span>` : ''}
        </div>
        ${plan.info ? `<div class="plan-info-box">${plan.info}</div>` : ''}
      </div>
    </div>
  `;
}

function updateFilterCounts() {
  const plans = window.appState.savedPlans;
  
  document.getElementById('filter-all-count').textContent = plans.length;
  document.getElementById('filter-holiday-count').textContent = 
    plans.filter(p => p.type === 'holiday').length;
  document.getElementById('filter-event-count').textContent = 
    plans.filter(p => p.type === 'event').length;
  document.getElementById('filter-lw-count').textContent = 
    plans.filter(p => p.type === 'longweekend').length;
}
