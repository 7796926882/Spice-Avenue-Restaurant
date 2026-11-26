
// ===================================
// 1. NAVBAR MOBILE MENU
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ===================================
// 2. MENU CATEGORY FILTER
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        foodCards.forEach(function(card) {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


// ===================================
// 3. FOOD ORDER BUTTON
// ===================================

document.querySelectorAll(".order-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const foodName = button
            .closest(".food-card")
            .querySelector("h3").textContent;

        alert("You selected: " + foodName);

    });

});


// ===================================
// 4. BOOKING FORM VALIDATION
// ===================================

const bookingForm = document.getElementById("bookingForm");

const bookingDate = document.getElementById("bookingDate");

const bookingMessage = document.getElementById("bookingMessage");


// Set today's date as minimum date

if (bookingDate) {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localDate;

}


// Booking Form Submit

if (bookingForm && bookingMessage) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Check all required fields

        if (!bookingForm.checkValidity()) {

            bookingForm.reportValidity();

            return;

        }

        // Get Customer Name

        const customerName =
            document.getElementById("customerName").value.trim();


        // Show Success Message

        bookingMessage.textContent =
            "Thank you, " + customerName +
            "! Your demo booking request is ready.";

        bookingMessage.style.display = "block";


        // Reset Form

        bookingForm.reset();

    });

}


// ===================================
// 5. CONSOLE MESSAGE
// ===================================

console.log("Spice Avenue Restaurant Website Loaded Successfully!");

// SCROLL TO TOP BUTTON

// SCROLL TO TOP BUTTON

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {

  window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
      scrollTopBtn.style.display = "flex";
    } else {
      scrollTopBtn.style.display = "none";
    }

  });

  scrollTopBtn.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}

// WEBSITE LOADER

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(function () {
      loader.classList.add("hide");
    }, 1500);
  }
});

