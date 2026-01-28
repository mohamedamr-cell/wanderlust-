/**
 * ============================================================
 * SIDEBAR MODULE
 * ============================================================
 * Handles sidebar toggle, mobile menu, and overlay interactions
 */

export function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  
  // Toggle sidebar on mobile
  mobileMenuBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('hidden');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close sidebar when clicking overlay
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  });
  
  // Close sidebar on window resize to desktop size
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      sidebar.classList.remove('active');
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });
  
  console.log('✅ Sidebar module initialized');
}
