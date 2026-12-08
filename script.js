const translations = {

    fr: {
        nav_home: "Accueil",
        nav_services: "Services",
        nav_about: "À propos",
        nav_prices: "Tarifs",
        nav_contact: "Contact",

        hero_title: "Votre vision. Notre innovation.",
        hero_text: "Nous créons des sites Internet modernes, élégants et professionnels pour développer votre présence en ligne.",
        hero_button: "Découvrir nos services",

        services_title: "Nos services",
        services_intro: "Des solutions digitales adaptées à vos besoins.",

        service1_title: "Site vitrine",
        service1_text: "Un site élégant pour présenter votre entreprise et vos activités.",
        service2_title: "Site professionnel",
        service2_text: "Une présence en ligne complète et adaptée à votre entreprise.",
        service3_title: "Refonte de site",
        service3_text: "Modernisez votre site existant avec un nouveau design.",
        service4_title: "Maintenance",
        service4_text: "Gardez votre site à jour et entretenu.",

        about_title: "À propos de BONVIN DIGITAL",
        about_text: "BONVIN DIGITAL est un projet spécialisé dans la création et la modernisation de sites Internet professionnels. Notre ambition est de proposer des solutions digitales modernes, élégantes et adaptées aux besoins de chaque client.",
        slogan: "Votre vision. Notre innovation.",

        prices_title: "Nos tarifs",
        prices_intro: "Des prestations adaptées à vos projets.",
        price1_title: "Site vitrine",
        price1_text: "Présentation professionnelle de votre activité.",
        price2_title: "Site professionnel",
        price2_text: "Un site complet adapté à vos besoins.",
        price3_title: "Refonte",
        price3_text: "Modernisation de votre site Internet.",
        price4_title: "Maintenance Standard",
        price4_text: "Entretien régulier de votre site.",
        price5_title: "Maintenance Premium",
        price5_text: "Accompagnement et maintenance avancée.",
        from: "À partir de",

        contact_title: "Parlons de votre projet",
        contact_text: "Vous souhaitez créer un site Internet ? Contactez-nous pour discuter de votre projet.",
        email_button: "Nous contacter par e-mail",

        rights: "Tous droits réservés.",
        footer_slogan: "Votre vision. Notre innovation."
    },

    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_about: "About",
        nav_prices: "Pricing",
        nav_contact: "Contact",

        hero_title: "Your vision. Our innovation.",
        hero_text: "We create modern, elegant and professional websites to grow your online presence.",
        hero_button: "Discover our services",

        services_title: "Our services",
        services_intro: "Digital solutions tailored to your needs.",

        service1_title: "Showcase website",
        service1_text: "An elegant website to present your business and activities.",
        service2_title: "Professional website",
        service2_text: "A complete online presence tailored to your business.",
        service3_title: "Website redesign",
        service3_text: "Modernise your existing website with a new design.",
        service4_title: "Maintenance",
        service4_text: "Keep your website updated and maintained.",

        about_title: "About BONVIN DIGITAL",
        about_text: "BONVIN DIGITAL specialises in creating and modernising professional websites. Our ambition is to provide modern, elegant digital solutions tailored to every client's needs.",
        slogan: "Your vision. Our innovation.",

        prices_title: "Our pricing",
        prices_intro: "Services tailored to your projects.",
        price1_title: "Showcase website",
        price1_text: "Professional presentation of your business.",
        price2_title: "Professional website",
        price2_text: "A complete website tailored to your needs.",
        price3_title: "Redesign",
        price3_text: "Modernisation of your website.",
        price4_title: "Standard maintenance",
        price4_text: "Regular website maintenance.",
        price5_title: "Premium maintenance",
        price5_text: "Advanced support and maintenance.",
        from: "Starting at",

        contact_title: "Let's discuss your project",
        contact_text: "Want to create a website? Contact us to discuss your project.",
        email_button: "Contact us by email",

        rights: "All rights reserved.",
        footer_slogan: "Your vision. Our innovation."
    },

    de: {
        nav_home: "Startseite",
        nav_services: "Leistungen",
        nav_about: "Über uns",
        nav_prices: "Preise",
        nav_contact: "Kontakt",

        hero_title: "Ihre Vision. Unsere Innovation.",
        hero_text: "Wir erstellen moderne, elegante und professionelle Websites, um Ihre Online-Präsenz zu stärken.",
        hero_button: "Unsere Leistungen entdecken",

        services_title: "Unsere Leistungen",
        services_intro: "Digitale Lösungen, die auf Ihre Bedürfnisse zugeschnitten sind.",

        service1_title: "Unternehmenswebsite",
        service1_text: "Eine elegante Website zur Präsentation Ihres Unternehmens.",
        service2_title: "Professionelle Website",
        service2_text: "Ein umfassender Online-Auftritt für Ihr Unternehmen.",
        service3_title: "Website-Neugestaltung",
        service3_text: "Modernisieren Sie Ihre bestehende Website mit einem neuen Design.",
        service4_title: "Wartung",
        service4_text: "Halten Sie Ihre Website aktuell und gepflegt.",

        about_title: "Über BONVIN DIGITAL",
        about_text: "BONVIN DIGITAL ist auf die Erstellung und Modernisierung professioneller Websites spezialisiert. Unser Ziel sind moderne, elegante digitale Lösungen, die auf die Bedürfnisse jedes Kunden zugeschnitten sind.",
        slogan: "Ihre Vision. Unsere Innovation.",

        prices_title: "Unsere Preise",
        prices_intro: "Leistungen passend zu Ihren Projekten.",
        price1_title: "Unternehmenswebsite",
        price1_text: "Professionelle Präsentation Ihres Unternehmens.",
        price2_title: "Professionelle Website",
        price2_text: "Eine vollständige Website nach Ihren Bedürfnissen.",
        price3_title: "Neugestaltung",
        price3_text: "Modernisierung Ihrer Website.",
        price4_title: "Standard-Wartung",
        price4_text: "Regelmässige Pflege Ihrer Website.",
        price5_title: "Premium-Wartung",
        price5_text: "Erweiterte Betreuung und Wartung.",
        from: "Ab",

        contact_title: "Sprechen wir über Ihr Projekt",
        contact_text: "Möchten Sie eine Website erstellen lassen? Kontaktieren Sie uns.",
        email_button: "Kontakt per E-Mail",

        rights: "Alle Rechte vorbehalten.",
        footer_slogan: "Ihre Vision. Unsere Innovation."
    }
};

function changeLanguage(language) {

    const selectedTranslations = translations[language];

    if (!selectedTranslations) return;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (selectedTranslations[key]) {
            element.textContent = selectedTranslations[key];
        }

    });

    document.documentElement.lang = language;

    localStorage.setItem("bonvin-language", language);

    document.querySelectorAll(".languages button").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `.languages button[onclick="changeLanguage('${language}')"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }
}

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("year").textContent =
        new Date().getFullYear();

    const savedLanguage =
        localStorage.getItem("bonvin-language") || "fr";

    changeLanguage(savedLanguage);

});
