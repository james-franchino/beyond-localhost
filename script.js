/*
    Beyond Localhost
    Author: James Franchino
    Course: CIS133DA
    Date: November 29, 2026

    Filename: script.js
*/

// ========================================
// 01. Mobile Navigation
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-navigation");

if (menuToggle && primaryNav) {
  document.documentElement.classList.add("js");

  // Update the menu and its accessibility state
  function setMenuState(isOpen) {
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  // Toggle the mobile navigation
  menuToggle.addEventListener("click", function () {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    setMenuState(!isOpen);
  });

  // Close the menu when Escape is pressed
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuState(false);

      if (menuToggle.offsetWidth > 0) {
        menuToggle.focus();
      }
    }
  });

  // Reset the mobile menu when switching to desktop
  const mobileViewport = window.matchMedia("(max-width: 768px)");

  mobileViewport.addEventListener("change", function (event) {
    if (!event.matches) {
      setMenuState(false);
    }
  });
}

/* ========================================
   Application Catalog
   ======================================== */

// Initialize the catalog only on the Applications page.
function initializeApplicationCatalog() {
  const filterForm = document.getElementById("catalog-filters");

  if (!filterForm) {
    return;
  }

  // Collect the catalog controls and application cards.
  const searchInput = document.getElementById("application-search");
  const categoryFilter = document.getElementById("category-filter");
  const serverFilter = document.getElementById("server-filter");
  const resultCount = document.getElementById("catalog-count");
  const emptyState = document.getElementById("catalog-empty");
  const emptyReset = document.getElementById("empty-reset");

  const applicationCards = document.querySelectorAll(".application-card");

  const totalApplications = applicationCards.length;

  // Display applications that match all active filters.
  function filterApplications() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedServer = serverFilter.value;

    let visibleApplications = 0;

    applicationCards.forEach(function (card) {
      // Search the application name, description, and use case.
      const applicationText = card.textContent.toLowerCase();

      // Retrieve the category and server data attributes.
      const category = card.dataset.category;
      const servers = card.dataset.servers.split(/\s+/);

      // Determine whether the card matches each filter.
      const matchesSearch = applicationText.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "all" || category === selectedCategory;

      const matchesServer =
        selectedServer === "all" || servers.includes(selectedServer);

      // All three conditions must be satisfied.
      const isVisible = matchesSearch && matchesCategory && matchesServer;

      card.hidden = !isVisible;

      if (isVisible) {
        visibleApplications++;
      }
    });

    // Update the visible application count.
    resultCount.textContent =
      `Showing ${visibleApplications} of ` +
      `${totalApplications} applications`;

    // Display the empty state when no cards match.
    emptyState.hidden = visibleApplications !== 0;
  }

  // Update results whenever a filter changes.
  searchInput.addEventListener("input", filterApplications);
  categoryFilter.addEventListener("change", filterApplications);
  serverFilter.addEventListener("change", filterApplications);

  // Prevent the form from submitting or reloading the page.
  filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  // Wait until the browser has restored the default values.
  filterForm.addEventListener("reset", function () {
    requestAnimationFrame(filterApplications);
  });

  // Allow filters to be reset from the empty-results message.
  emptyReset.addEventListener("click", function () {
    filterForm.reset();
    searchInput.focus();
  });

  // Reveal the controls only after initialization succeeds.
  filterApplications();
  filterForm.hidden = false;
}

// Initialize the application catalog.
initializeApplicationCatalog();
