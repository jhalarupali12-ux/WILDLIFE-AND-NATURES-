
/*
=========================================================
WILDLIFE & NATURE
IIMB BBA DBE WEBSITE DEVELOPMENT PROJECT

Created by: Rupali Jhala

COPYRIGHT NOTICE:
This JavaScript file is created exclusively for the
IIMB BBA Digital Business & Entrepreneurship Website
Development Project by Rupali Jhala.

No part may be copied, reproduced, modified,
redistributed or reused for another purpose without
prior written permission.
=========================================================
*/


/* =====================================================
   1. MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close the mobile menu after selecting a navigation link

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

            menuToggle.textContent = "☰";

        });

    });

}


/* =====================================================
   2. WELCOME POPUP
===================================================== */

const welcomePopup = document.getElementById("welcomePopup");

const popupClose = document.getElementById("popupClose");

const exploreButton = document.getElementById("exploreButton");


function closeWelcomePopup() {

    if (welcomePopup) {

        welcomePopup.style.display = "none";

    }

}


// Show the welcome popup after the page loads

window.addEventListener("load", function () {

    if (welcomePopup) {

        setTimeout(function () {

            welcomePopup.style.display = "flex";

        }, 900);

    }

});


// Close popup using the close button

if (popupClose) {

    popupClose.addEventListener("click", closeWelcomePopup);

}


// Close popup using the explore button

if (exploreButton) {

    exploreButton.addEventListener("click", closeWelcomePopup);

}


// Close popup by clicking outside the popup content

if (welcomePopup) {

    welcomePopup.addEventListener("click", function (event) {

        if (event.target === welcomePopup) {

            closeWelcomePopup();

        }

    });

}


// Close popup using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeWelcomePopup();

    }

});


/* =====================================================
   3. ENQUIRY FORM
===================================================== */

const enquiryForm = document.getElementById("enquiryForm");


if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const interest = document.getElementById("interest").value;

        const message = document.getElementById("message").value.trim();


        // Basic form validation

        if (!name || !email || !interest || !message) {

            alert("Please complete all required fields.");

            return;

        }


        // Validate email format

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }


        // Display confirmation

        alert(
            "Thank you, " + name +
            "!\n\nYour enquiry has been prepared successfully." +
            "\n\nPlease note: This is a demonstration form for the IIMB DBE website development project. It does not currently send or store enquiries."
        );


        // Reset form fields

        enquiryForm.reset();

    });

}


/* =====================================================
   4. SMOOTH SCROLLING
===================================================== */

const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
);


internalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetID = this.getAttribute("href");

        const targetElement = document.querySelector(targetID);


        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =====================================================
   5. SCROLL REVEAL ANIMATIONS
===================================================== */

const revealElements = document.querySelectorAll(".reveal-ready");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.15

        }

    );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    // Fallback for browsers without IntersectionObserver

    revealElements.forEach(function (element) {

        element.classList.add("revealed");

    });

}


/* =====================================================
   6. CURRENT YEAR IN FOOTER
===================================================== */

const currentYear = document.getElementById("currentYear");


if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =====================================================
   7. NAVIGATION SCROLL EFFECT
===================================================== */

const navbar = document.querySelector(".navbar");


window.addEventListener("scroll", function () {

    if (!navbar) {

        return;

    }


    if (window.scrollY > 80) {

        navbar.style.backdropFilter = "blur(10px)";

        navbar.style.background = "rgba(25, 37, 29, 0.94)";

    } else {

        navbar.style.backdropFilter = "none";

        navbar.style.background = "transparent";

    }

});


/* =====================================================
   END OF JAVASCRIPT
   WILDLIFE & NATURE – RUPALI JHALA
===================================================== */
