(function () {
  const tokenNames = [
    "primary",
    "soft",
    "ink",
    "lavender",
    "bg",
    "line",
    "muted",
    "accent",
    "success",
    "danger"
  ];

  function applyFromParent() {
    if (!window.parent || window.parent === window) return;
    const root = document.documentElement;
    tokenNames.forEach((name) => {
      const value = window.parent.document.documentElement.style.getPropertyValue(`--app-${name}`);
      if (value) root.style.setProperty(`--app-${name}`, value.trim());
    });
  }

  window.addEventListener("message", (event) => {
    const msg = event.data;
    if (!msg || msg.type !== "app-colors") return;
    const root = document.documentElement;
    Object.entries(msg.tokens).forEach(([key, value]) => {
      root.style.setProperty(`--app-${key}`, value);
    });
  });

  applyFromParent();
})();
