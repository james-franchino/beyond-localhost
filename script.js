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

// Gallery filtering and accessible screenshot lightbox
function initializeGallery() {
  const gallery = document.querySelector(".gallery-grid");
  const filters = document.getElementById("gallery-filters");
  const count = document.getElementById("gallery-count");
  const lightbox = document.getElementById("gallery-lightbox");

  // Only initialize on the Gallery page.
  if (!gallery || !filters || !count || !lightbox) {
    return;
  }

  const cards = Array.from(gallery.querySelectorAll(".gallery-card"));

  const filterButtons = Array.from(filters.querySelectorAll(".gallery-filter"));

  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCount = document.getElementById("lightbox-count");
  const originalLink = document.getElementById("lightbox-original");
  const closeButton = document.getElementById("lightbox-close");
  const previousButton = document.getElementById("lightbox-previous");
  const nextButton = document.getElementById("lightbox-next");

  let visibleCards = [...cards];
  let currentIndex = 0;
  let lastFocusedLink = null;

  // Filter screenshots by their assigned category.
  function filterGallery(category) {
    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;

      card.hidden = !matches;
    });

    visibleCards = cards.filter((card) => !card.hidden);

    filterButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category),
      );
    });

    const total = visibleCards.length;

    count.textContent = `Showing ${total} ${total === 1 ? "screenshot" : "screenshots"}`;
  }

  // Update the lightbox with the selected screenshot.
  function showScreenshot(index) {
    if (index < 0 || index >= visibleCards.length) {
      return;
    }

    currentIndex = index;

    const card = visibleCards[currentIndex];
    const image = card.querySelector("img");
    const link = card.querySelector(".gallery-image");
    const title = card.querySelector("h3");
    const caption = card.querySelector("figcaption > p:last-child");

    lightboxImage.src = link.href;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = title.textContent;
    lightboxCaption.textContent = caption.textContent;
    originalLink.href = link.href;

    lightboxCount.textContent = `${currentIndex + 1} of ${visibleCards.length}`;

    previousButton.disabled = currentIndex === 0;

    nextButton.disabled = currentIndex === visibleCards.length - 1;
  }

  // Open the selected screenshot in the modal dialog.
  function openLightbox(card, link) {
    const index = visibleCards.indexOf(card);

    if (index === -1) {
      return;
    }

    lastFocusedLink = link;

    showScreenshot(index);
    lightbox.showModal();

    document.body.classList.add("lightbox-open");
  }

  // Category filter controls.
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterGallery(button.dataset.filter);
    });
  });

  // Preserve normal image links when modal dialogs are unsupported.
  if (typeof lightbox.showModal === "function") {
    cards.forEach((card) => {
      const link = card.querySelector(".gallery-image");

      link.addEventListener("click", (event) => {
        // Preserve modified clicks and normal browser shortcuts.
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
          return;
        }

        event.preventDefault();
        openLightbox(card, link);
      });
    });
  }

  // Lightbox navigation controls.
  previousButton.addEventListener("click", () => {
    showScreenshot(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showScreenshot(currentIndex + 1);
  });

  closeButton.addEventListener("click", () => {
    lightbox.close();
  });

  // Keyboard navigation within the open lightbox.
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showScreenshot(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showScreenshot(currentIndex + 1);
    }
  });

  // Close when clicking outside the dialog content.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  // Restore scrolling and keyboard focus when closed.
  lightbox.addEventListener("close", () => {
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");

    if (lastFocusedLink) {
      lastFocusedLink.focus();
    }
  });

  // Reveal filters only when JavaScript is available.
  filterGallery("all");
  filters.hidden = false;
}

initializeGallery();
