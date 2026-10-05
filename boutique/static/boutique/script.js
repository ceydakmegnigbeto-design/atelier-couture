const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
        menu.classList.toggle("ouvert");
    });

    const liens = menu.querySelectorAll("a");

    liens.forEach(function (lien) {
        lien.addEventListener("click", function () {
            menu.classList.remove("ouvert");
        });
    });
}

const elementsAAnimer = document.querySelectorAll(
    ".titre-section, .filtres, .carte, .a-propos > div, .contact"
);

elementsAAnimer.forEach(function (element) {
    element.classList.add("reveal");
});

const observerOptions = {
    threshold: 0.12,
};

const observer = new IntersectionObserver(
    function (elements) {
        elements.forEach(function (element) {
            if (element.isIntersecting) {
                element.target.classList.add("visible");
                observer.unobserve(element.target);
            }
        });
    },
    observerOptions
);

elementsAAnimer.forEach(function (element) {
    observer.observe(element);
});