// Welcome Message
window.onload = function () {
    alert("Welcome to My Data Communication Semester Summary Website");
};

// Smooth Scrolling Navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 60,
            behavior: 'smooth'
        });
    });
});

// Dynamic Footer Year
const footer = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

footer.innerHTML = `Created for Web Technology Class Project © ${currentYear}`;

// Button Interaction
const btn = document.querySelector(".btn");

btn.addEventListener("mouseover", () => {
    btn.innerHTML = "Start Learning Now 🚀";
});

btn.addEventListener("mouseout", () => {
    btn.innerHTML = "Enroll in One Million Coders Program";
});

// Scroll Animation Effect
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

// Initial Card Styling
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.8s ease";
});