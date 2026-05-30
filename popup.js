const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function setUI(enabled) {
  toggle.checked = enabled;
  status.textContent = enabled ? "● FOCUS MODE ACTIVE" : "○ FOCUS MODE OFF";
  status.className = "status " + (enabled ? "on" : "off");
}

// Get current state from active tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  if (!tab) return;
  chrome.tabs.sendMessage(tab.id, { type: "GET_ENABLED" }, (res) => {
    const enabled = res ? res.enabled : true;
    setUI(enabled);
  });
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  setUI(enabled);
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { type: "SET_ENABLED", value: enabled });
    }
  });
});
