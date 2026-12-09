const translations = {

    fr: {
        home: "Accueil",
        services: "Nos services",
        about: "À propos",
        prices: "Tarifs",
        contact: "Contact",

        heroTitle: "Votre vision. Notre innovation.",
        heroText: "Création de sites Internet modernes, élégants et professionnels.",
        discover: "Découvrir nos services",

        servicesTitle: "Nos services",
        servicesIntro: "Des solutions digitales adaptées à vos besoins.",

        service1: "Création de sites vitrines",
        service1Text: "Présentez votre entreprise avec un site moderne et professionnel.",
        service2: "Sites professionnels",
        service2Text: "Développez votre présence en ligne avec un site adapté à vos besoins.",
        service3: "Refonte de sites",
        service3Text: "Modernisez votre site existant avec un nouveau design.",
        service4: "Maintenance",
        service4Text: "Gardez votre site à jour et entretenu.",

        aboutTitle: "À propos de BONVIN DIGITAL",
        aboutText: "BONVIN DIGITAL accompagne les entreprises, indépendants et entrepreneurs dans la création et la modernisation de leur présence en ligne. Notre objectif est de proposer des solutions digitales modernes, élégantes et adaptées à chaque projet.",
        slogan: "Votre vision. Notre innovation.",

        pricesTitle: "Nos tarifs",
        pricesIntro: "Des prestations adaptées à vos projets.",
        price1: "Site vitrine",
        price2: "Site professionnel",
        price3: "Refonte",
        price4: "Maintenance Standard",
        price5: "Maintenance Premium",
        starting: "À partir de 500 CHF",

        contactTitle: "Parlons de votre projet",
        contactText: "Vous souhaitez créer un site Internet ? Contactez-nous pour discuter de votre projet.",
        emailButton: "Nous contacter par e-mail",

        rights: "Tous droits réservés.",
        footerSlogan: "Votre vision. Notre innovation."
    },

    en: {
        home: "Home",
        services: "Services",
        about: "About",
        prices: "Pricing",
        contact: "Contact",

        heroTitle: "Your vision. Our innovation.",
        heroText: "Creating modern, elegant and professional websites.",
        discover: "Discover our services",

        servicesTitle: "Our services",
        servicesIntro: "Digital solutions tailored to your needs.",

        service1: "Showcase websites",
        service1Text: "Present your business with a modern and professional website.",
        service2: "Professional websites",
        service2Text: "Grow your online presence with a website tailored to your needs.",
        service3: "Website redesign",
        service3Text: "Modernise your existing website with a new design.",
        service4: "Maintenance",
        service4Text: "Keep your website updated and maintained.",

        aboutTitle: "About BONVIN DIGITAL",
        aboutText: "BONVIN DIGITAL helps businesses, freelancers and entrepreneurs create and modernise their online presence. Our goal is to provide modern, elegant digital solutions tailored to every project.",
        slogan: "Your vision. Our innovation.",

        pricesTitle: "Our pricing",
        pricesIntro: "Services tailored to your projects.",
        price1: "Showcase website",
        price2: "Professional website",
        price3: "Redesign",
        price4: "Standard maintenance",
        price5: "Premium maintenance",
        starting: "Starting at CHF 500",

        contactTitle: "Let's discuss your project",
        contactText: "Would you like a website? Contact us to discuss your project.",
        emailButton: "Contact us by email",

        rights: "All rights reserved.",
        footerSlogan: "Your vision. Our innovation."
    },

    de: {
        home: "Startseite",
        services: "Leistungen",
        about: "Über uns",
        prices: "Preise",
        contact: "Kontakt",

        heroTitle: "Ihre Vision. Unsere Innovation.",
        heroText: "Erstellung moderner, eleganter und professioneller Websites.",
        discover: "Unsere Leistungen entdecken",

        servicesTitle: "Unsere Leistungen",
        servicesIntro: "Digitale Lösungen, die auf Ihre Bedürfnisse zugeschnitten sind.",

        service1: "Unternehmenswebsites",
        service1Text: "Präsentieren Sie Ihr Unternehmen mit einer modernen und professionellen Website.",
        service2: "Professionelle Websites",
        service2Text: "Stärken Sie Ihre Online-Präsenz mit einer Website nach Ihren Bedürfnissen.",
        service3: "Website-Neugestaltung",
        service3Text: "Modernisieren Sie Ihre bestehende Website mit einem neuen Design.",
        service4: "Wartung",
        service4Text: "Halten Sie Ihre Website aktuell und gepflegt.",

        aboutTitle: "Über BONVIN DIGITAL",
        aboutText: "BONVIN DIGITAL unterstützt Unternehmen, Selbstständige und Unternehmer bei der Erstellung und Modernisierung ihrer Online-Präsenz. Unser Ziel sind moderne, elegante digitale Lösungen, die auf jedes Projekt zugeschnitten sind.",
        slogan: "Ihre Vision. Unsere Innovation.",

        pricesTitle: "Unsere Preise",
        pricesIntro: "Leistungen passend zu Ihren Projekten.",
        price1: "Unternehmenswebsite",
        price2: "Professionelle Website",
        price3: "Neugestaltung",
        price4: "Standard-Wartung",
        price5: "Premium-Wartung",
        starting: "Ab CHF 500",

        contactTitle: "Sprechen wir über Ihr Projekt",
        contactText: "Möchten Sie eine Website erstellen lassen? Kontaktieren Sie uns.",
        emailButton: "Kontakt per E-Mail",

        rights: "Alle Rechte vorbehalten.",
        footerSlogan: "Ihre Vision. Unsere Innovation."
    }

};

function changeLanguage(language) {

    const selected = translations[language];

    if (!selected) return;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (selected[key]) {
            element.textContent = selected[key];
        }

    });

    document.documentElement.lang = language;

    localStorage.setItem("bonvin-language", language);

    document.querySelectorAll(".language-selector button").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `.language-selector button[onclick="changeLanguage('${language}')"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }
}

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("year").textContent = new Date().getFullYear();

    const savedLanguage = localStorage.getItem("bonvin-language") || "fr";

    changeLanguage(savedLanguage);

});
