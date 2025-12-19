const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
const navLinks = document.querySelectorAll(".nav-link");



const heroSection = document.querySelector(".hero");

const heroImages = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg"
];

let currentIndex = 0;

function changeHeroBackground() {
    heroSection.style.backgroundImage = `url(${heroImages[currentIndex]})`;
    currentIndex = (currentIndex + 1) % heroImages.length;
}

setInterval(changeHeroBackground, 4000);



const tabs = document.querySelectorAll(".tab");
const items = document.querySelectorAll(".menu-item");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const category = tab.getAttribute("data-category");

        items.forEach(item => {
            if (category === "all" || item.classList.contains(category)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});



const galleryItems = document.querySelectorAll(".gallery-item img");

galleryItems.forEach(img => {
    img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,0.8)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "2000";

        const image = document.createElement("img");
        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "20px";

        overlay.appendChild(image);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });
    });
});






const bookingForm = document.getElementById("bookingForm");
const successMsg = document.getElementById("successMsg");

bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    successMsg.style.display = "block";
    bookingForm.reset();

    setTimeout(() => {
        successMsg.style.display = "none";
    }, 4000);
});






const testimonials = document.querySelectorAll(".testimonial");
let tIndex = 0;

setInterval(() => {
    testimonials.forEach(t => t.classList.remove("active"));
    testimonials[tIndex].classList.add("active");
    tIndex = (tIndex + 1) % testimonials.length;
}, 4000);





const year = new Date().getFullYear();
document.querySelector(".footer-bottom p").innerHTML =
    `© ${year} <strong>Spice Garden Restaurant</strong>. Designed & Developed by <span class="highlight">Aman Kumar Singh</span>. All Rights Reserved.`;
