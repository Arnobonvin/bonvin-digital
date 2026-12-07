// Animation d'apparition des éléments

const elements = document.querySelectorAll(
    ".service-card, .price-card, .about, .contact-form"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

elements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});