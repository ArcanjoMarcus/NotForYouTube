(function() {
  const ENABLED_KEY = "ytfocus_enabled";

  function getEnabled() {
    return localStorage.getItem(ENABLED_KEY) !== "false";
  }

  function applyState(enabled) {
    document.documentElement.setAttribute("data-ytfocus", enabled ? "on" : "off");
  }

  // Apply immediately before page renders
  applyState(getEnabled());

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "SET_ENABLED") {
      localStorage.setItem(ENABLED_KEY, msg.value);
      applyState(msg.value);
    }
    if (msg.type === "GET_ENABLED") {
      return Promise.resolve({ enabled: getEnabled() });
    }
  });
})();
