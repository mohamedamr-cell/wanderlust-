/**
 * ============================================================
 * MODAL UTILITY
 * ============================================================
 * Shows modal dialogs and confirmations using SweetAlert2
 */

/**
 * Show a confirmation dialog
 * @param {string} title - Dialog title
 * @param {string} message - Dialog message
 * @returns {Promise<boolean>} - Returns true if confirmed
 */
export async function showConfirm(title, message) {
  const result = await Swal.fire({
    title: title,
    text: message,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  });
  
  return result.isConfirmed;
}

/**
 * Show an alert dialog
 * @param {string} title - Dialog title
 * @param {string} message - Dialog message
 * @param {string} icon - Icon type: 'success', 'error', 'warning', 'info'
 */
export async function showAlert(title, message, icon = 'info') {
  await Swal.fire({
    title: title,
    text: message,
    icon: icon,
    confirmButtonColor: '#3b82f6'
  });
}

/**
 * Show loading overlay
 * @param {string} message - Loading message
 */
export function showLoading(message = 'Loading...') {
  const overlay = document.getElementById('loading-overlay');
  const loadingText = document.getElementById('loading-text');
  
  if (overlay) {
    if (loadingText) loadingText.textContent = message;
    overlay.classList.remove('hidden');
  }
}

/**
 * Hide loading overlay
 */
export function hideLoading() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
}
