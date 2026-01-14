// Hide Google AI Overview - JavaScript Implementation
// Uses MutationObserver to catch dynamically loaded content

(function() {
  'use strict';
  
  // CSS selectors that identify AI Overview elements
  const AI_OVERVIEW_SELECTORS = [
    'div[jscontroller="EYwa3d"]',
    'div.EyBRub.jUja0e',
    'div[jsname="dEwkXc"]',
    'div.hdzaWe:has(div[jscontroller="EYwa3d"])',
    'div[data-attrid="SGEAnswer"]',
    'div[data-sgrd="true"]'
  ];
  
  // Function to hide AI Overview elements
  function hideAIOverview() {
    for (const selector of AI_OVERVIEW_SELECTORS) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        if (el && el.style.display !== 'none') {
          el.style.setProperty('display', 'none', 'important');
          console.log('[Hide AI] Hidden element:', selector);
        }
      });
    }
    
    // Also search by text content as fallback
    const allElements = document.querySelectorAll('*');
    for (const el of allElements) {
      if (el.childNodes.length === 1 && el.textContent === 'AI Overview') {
        // Found the header, walk up to find container
        let parent = el.parentElement;
        for (let i = 0; i < 10 && parent; i++) {
          if (parent.className && (
            parent.className.includes('EyBRub') ||
            parent.className.includes('hdzaWe') ||
            parent.getAttribute('jscontroller') === 'EYwa3d'
          )) {
            parent.style.setProperty('display', 'none', 'important');
            console.log('[Hide AI] Hidden container by text search');
            break;
          }
          parent = parent.parentElement;
        }
        break;
      }
    }
  }
  
  // Run immediately
  hideAIOverview();
  
  // Run on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideAIOverview);
  }
  
  // Run on window load
  window.addEventListener('load', hideAIOverview);
  
  // Use MutationObserver to catch dynamically added content
  const observer = new MutationObserver((mutations) => {
    hideAIOverview();
  });
  
  // Start observing
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  
  // Also run periodically for the first few seconds (fallback for slow loads)
  let checkCount = 0;
  const interval = setInterval(() => {
    hideAIOverview();
    checkCount++;
    if (checkCount >= 20) {
      clearInterval(interval);
    }
  }, 500);
  
  console.log('[Hide AI] Extension loaded successfully');
})();
