(function () {
  var KEY = "otx-theme";
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function parsePreference(value) {
    return value === "light" || value === "dark" ? value : "auto";
  }

  function loadPreference() {
    try {
      return parsePreference(localStorage.getItem(KEY));
    } catch (_) {
      return "auto";
    }
  }

  function storePreference(preference) {
    try {
      localStorage.setItem(KEY, preference === "auto" ? "" : preference);
    } catch (_) {}
  }

  function syncPictures(theme) {
    document.querySelectorAll("source[data-logo-theme], source[data-changelog-theme], source[data-shot-theme]").forEach(function (source) {
      var own = source.getAttribute("data-logo-theme") || source.getAttribute("data-changelog-theme") || source.getAttribute("data-shot-theme");
      source.media = own === theme ? source.getAttribute("data-shot-viewport") || "all" : "not all";
    });
  }

  /** Check the chosen option and repeat its icon and name on the button. */
  function syncPicker(preference) {
    var option = document.querySelector('.theme-select input[value="' + preference + '"]');
    if (!option) return;
    option.checked = true;
    // Opening the menu moves the focus to the chosen option.
    document.querySelectorAll(".theme-select input").forEach(function (input) { input.autofocus = input.checked; });
    document.querySelector(".theme-select__icon path").setAttribute("d", option.parentElement.querySelector("path").getAttribute("d"));
    document.querySelector(".theme-select__label").textContent = option.parentElement.textContent.trim();
  }

  function apply(preference) {
    preference = parsePreference(preference);
    var theme = preference === "auto" ? (system.matches ? "dark" : "light") : preference;
    document.documentElement.dataset.theme = theme;
    storePreference(preference);
    syncPictures(theme);
    syncPicker(preference);
  }

  window.otxTheme = { apply: apply };

  apply(loadPreference());

  var menu = document.getElementById("otx-theme-menu");
  if (menu) {
    menu.addEventListener("change", function (event) { apply(event.target.value); });
    // The arrow keys also click the option they move to, but without a click count, and leave the menu open.
    menu.addEventListener("click", function (event) {
      if (!event.detail) return;
      menu.hidePopover();
      menu.previousElementSibling.focus();
    });
  }

  system.addEventListener("change", function () {
    if (loadPreference() === "auto") apply("auto");
  });
})();
