/**
 * ============================================================
 * CURRENCY CONVERTER MODULE
 * ============================================================
 * Handles currency conversion with static exchange rates
 */

import { showToast } from '../utils/toast.js';

// Static exchange rates (base: USD)
const exchangeRates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  EGP: 30.90,
  AED: 3.6725,
  SAR: 3.75,
  JPY: 148.50,
  CAD: 1.35,
  INR: 83.10,
  AUD: 1.52,
  CHF: 0.88,
  CNY: 7.24
};

export function initCurrency() {
  const convertBtn = document.getElementById('convert-btn');
  const swapBtn = document.getElementById('swap-currencies-btn');
  const amountInput = document.getElementById('currency-amount');
  
  // Convert button
  convertBtn?.addEventListener('click', convertCurrency);
  
  // Swap currencies button
  swapBtn?.addEventListener('click', swapCurrencies);
  
  // Enter key to convert
  amountInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      convertCurrency();
    }
  });
  
  console.log('✅ Currency module initialized');
}

function convertCurrency() {
  const amount = parseFloat(document.getElementById('currency-amount')?.value || 0);
  const fromCurrency = document.getElementById('currency-from')?.value;
  const toCurrency = document.getElementById('currency-to')?.value;
  const resultDiv = document.getElementById('currency-result');
  
  if (!amount || amount <= 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }
  
  if (!fromCurrency || !toCurrency) {
    showToast('Please select currencies', 'error');
    return;
  }
  
  // Convert: amount in FROM -> USD -> TO
  const amountInUSD = amount / exchangeRates[fromCurrency];
  const convertedAmount = amountInUSD * exchangeRates[toCurrency];
  const exchangeRate = exchangeRates[toCurrency] / exchangeRates[fromCurrency];
  
  // Update result display
  if (resultDiv) {
    resultDiv.innerHTML = `
      <div class="conversion-display">
        <div class="conversion-from">
          <span class="amount">${amount.toFixed(2)}</span>
          <span class="currency-code">${fromCurrency}</span>
        </div>
        <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
        <div class="conversion-to">
          <span class="amount">${convertedAmount.toFixed(2)}</span>
          <span class="currency-code">${toCurrency}</span>
        </div>
      </div>
      <div class="exchange-rate-info">
        <p>1 ${fromCurrency} = ${exchangeRate.toFixed(4)} ${toCurrency}</p>
        <small>Last updated: ${new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</small>
      </div>
    `;
    resultDiv.style.display = 'block';
  }
  
  showToast('Currency converted successfully', 'success');
}

function swapCurrencies() {
  const fromSelect = document.getElementById('currency-from');
  const toSelect = document.getElementById('currency-to');
  
  if (fromSelect && toSelect) {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    
    // Auto convert if amount is present
    const amount = document.getElementById('currency-amount')?.value;
    if (amount && parseFloat(amount) > 0) {
      convertCurrency();
    }
  }
}
