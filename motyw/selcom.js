// Polskie etykiety elementów, których mdBook nie tłumaczy.
(() => {
  const labels = {
    "mdbook-sidebar-toggle": "Pokaż lub ukryj menu",
    "mdbook-theme-toggle": "Zmień motyw",
    "mdbook-search-toggle": "Szukaj"
  };
  for (const [id, text] of Object.entries(labels)) {
    const element = document.getElementById(id);
    if (element) {
      element.title = text;
      element.setAttribute("aria-label", text);
    }
  }
  const search = document.getElementById("mdbook-searchbar");
  if (search) search.placeholder = "Szukaj w dokumentacji...";
})();
