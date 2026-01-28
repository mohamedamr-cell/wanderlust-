/**
 * ============================================================
 * NAVIGATION MODULE
 * ============================================================
 * Handles view switching and navigation state
 */

export function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  
  // View titles and subtitles
  const viewConfig = {
    'dashboard': {
      title: 'Dashboard',
      subtitle: 'Welcome back! Ready to plan your next adventure?'
    },
    'holidays': {
      title: 'Public Holidays',
      subtitle: 'Browse holidays for Egypt and plan your trips'
    },
    'events': {
      title: 'Events',
      subtitle: 'Discover upcoming events in Cairo'
    },
    'weather': {
      title: 'Weather Forecast',
      subtitle: '7-day weather forecast for Cairo'
    },
    'long-weekends': {
      title: 'Long Weekends',
      subtitle: 'Find perfect mini-trip opportunities'
    },
    'currency': {
      title: 'Currency Converter',
      subtitle: 'Convert currencies with live rates'
    },
    'sun-times': {
      title: 'Sunrise & Sunset',
      subtitle: 'Plan your activities around golden hour'
    },
    'my-plans': {
      title: 'My Saved Plans',
      subtitle: 'Your saved holidays, events, and trip ideas'
    }
  };
  
  // Switch view function
  function switchView(viewName) {
    // Update active nav item
    navItems.forEach(item => {
      if (item.dataset.view === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
    
    // Update active view
    views.forEach(view => {
      if (view.id === `${viewName}-view`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });
    
    // Update page title
    const config = viewConfig[viewName];
    if (config) {
      pageTitle.textContent = config.title;
      pageSubtitle.textContent = config.subtitle;
    }
    
    // Update app state
    window.appState.currentView = viewName;
    
    // Close mobile sidebar
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('active');
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // Add click listeners to nav items
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const viewName = item.dataset.view;
      switchView(viewName);
    });
  });
  
  // Export for use in other modules
  window.switchView = switchView;
  
  console.log('✅ Navigation module initialized');
}
