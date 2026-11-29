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
