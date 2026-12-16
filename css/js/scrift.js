// =================================
// PRODUCT SEARCH AND FILTER
// =================================

const searchInput = document.getElementById("productSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const productItems = document.querySelectorAll(".product-item");

const noProducts = document.getElementById("noProducts");

let selectedCategory = "all";


// Function to Filter Products

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    let visibleProducts = 0;

    productItems.forEach(function(product) {

        const productName = product.querySelector("h3").textContent.toLowerCase();

        const category = product.dataset.category;

        const matchesSearch = productName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            product.style.display = "";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });

    if (visibleProducts === 0) {

        noProducts.style.display = "block";

    } else {

        noProducts.style.display = "none";

    }

}


// Search Event

if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

}


// Category Filter Event

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.filter;

        filterProducts();

    });

});
// =========================
// GALLERY LIGHTBOX
// =========================

function openLightbox(image) {

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (lightbox && lightboxImage) {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.style.display = "flex";

    }

}


function closeLightbox() {

    const lightbox = document.getElementById("galleryLightbox");

    if (lightbox) {
        lightbox.style.display = "none";
    }

}


// Close when clicking outside the image
const galleryLightbox = document.getElementById("galleryLightbox");

if (galleryLightbox) {

    galleryLightbox.addEventListener("click", function(event) {

        if (event.target === galleryLightbox) {
            closeLightbox();
        }

    });

}


// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

});
// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Error elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const messageError = document.getElementById("messageError");

        const successMessage = document.getElementById("formSuccess");

        // Clear previous errors
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        successMessage.style.display = "none";

        let isValid = true;

        // Name validation
        if (name === "") {
            nameError.textContent = "Please enter your name.";
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            emailError.textContent = "Please enter your email.";
            isValid = false;
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Message validation
        if (message.length < 10) {
            messageError.textContent = "Message must contain at least 10 characters.";
            isValid = false;
        }

        // Final result
        if (isValid) {

            successMessage.style.display = "block";

            contactForm.reset();

        }

    });

}
