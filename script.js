
// =====================================================
// MATIR PUTUL CAFE
// Responsive Website JavaScript
// =====================================================


// ================= MOBILE NAVIGATION =================

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {

  // Open and close mobile navigation
  toggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    toggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    toggle.textContent = isOpen ? "✕" : "☰";

  });


  // Close menu after clicking a navigation link
  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");

      toggle.textContent = "☰";

    });

  });


  // Close menu when switching to desktop screen size
  window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

      nav.classList.remove("open");

      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");

      toggle.textContent = "☰";

    }

  });

}


// ================= MENU FILTERING =================

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".menu-card");

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    // Update active tab
    tabs.forEach(item => {

      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");

    });

    tab.classList.add("active");
    tab.setAttribute("aria-pressed", "true");


    // Get selected category
    const category = tab.dataset.category;


    // Filter menu cards
    cards.forEach(card => {

      const cardCategory = card.dataset.type;

      if (category === "all" || cardCategory === category) {

        card.hidden = false;

      } else {

        card.hidden = true;

      }

    });

  });

});


// ================= COPYRIGHT YEAR =================

const yearElement = document.getElementById("current-year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}
