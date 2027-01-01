(function () {
  function detectPilot(pathname) {
    var p = (pathname || "/").toLowerCase();
    if (p.indexOf("/archives") === 0) return "rei";
    if (p.indexOf("/about") === 0) return "shinji";
    if (p.indexOf("/friend") === 0) return "kaworu";
    return "asuka";
  }

  var PILOT_META = {
    asuka: { code: "UNIT-02", name: "ASUKA LANGLEY", color: "#e63926" },
    rei: { code: "UNIT-00", name: "REI AYANAMI", color: "#2b8cd4" },
    shinji: { code: "UNIT-01", name: "SHINJI IKARI", color: "#6b3fa0" },
    kaworu: { code: "UNIT-13", name: "KAWORU NAGISA", color: "#4f63a8" },
  };

  function applyPilot() {
    var pilot = detectPilot(window.location.pathname);
    var root = document.documentElement;
    if (root.getAttribute("data-eva-pilot") !== pilot) {
      root.setAttribute("data-eva-pilot", pilot);
    }
    var meta = PILOT_META[pilot];
    if (meta) {
      root.style.setProperty("--pilot-color", meta.color);
    }
  }

  // Run immediately in <head> to prevent color flash
  applyPilot();

  document.addEventListener("DOMContentLoaded", applyPilot);
  window.addEventListener("popstate", applyPilot);
  document.addEventListener("pjax:complete", applyPilot);
  document.addEventListener("pjax:success", applyPilot);
})();
