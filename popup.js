// Load saved settings
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggleSwitch');
  const status = document.getElementById('status');

  // Load current state
  chrome.storage.sync.get(['enabled'], (result) => {
    toggle.checked = result.enabled !== false; // Default to true
    updateStatus(toggle.checked);
  });

  // Handle toggle change
  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;

    // Save state
    chrome.storage.sync.set({ enabled }, () => {
      updateStatus(enabled);

      // Notify content script to re-run detection
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, { action: 'toggle' });
        }
      });
    });
  });

  function updateStatus(enabled) {
    if (enabled) {
      status.textContent = 'Detection is active';
      status.style.background = '#e8f5e9';
      status.style.color = '#2e7d32';
    } else {
      status.textContent = 'Detection is paused';
      status.style.background = '#ffebee';
      status.style.color = '#c62828';
    }
  }
});
