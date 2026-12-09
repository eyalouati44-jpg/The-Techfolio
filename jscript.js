
/* ================================
   1. THEME : DARK / LIGHT
================================ */

// Récupérer le bouton du thème
const themeButton = document.getElementById("theme-toggle");

// Appliquer le thème enregistré
const savedTheme = localStorage.getItem("theme");

if (themeButton) {

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
        themeButton.textContent = "☀️";
    } else {
        document.body.classList.remove("light-theme");
        themeButton.textContent = "🌙";
    }

    // Changer de thème au clic
    themeButton.addEventListener("click", function() {

        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            themeButton.textContent = "☀️";
            localStorage.setItem("theme", "light");
        } else {
            themeButton.textContent = "🌙";
            localStorage.setItem("theme", "dark");
        }

    });
}


/* ================================
   2. LANGUAGE
================================ */

let translations = {};
let currentLanguage = "fr";

async function initLanguage() {

    const savedLanguage = localStorage.getItem("language");
    currentLanguage = savedLanguage === "en" ? "en" : "fr";

    try {

        // Charger les deux fichiers JSON depuis le serveur du site
        const loadTranslations = async function(path) {
            const response = await fetch(path);

            if (!response.ok) {
                throw new Error(
                    `Impossible de charger ${path} (HTTP ${response.status}).`
                );
            }

            return response.json();
        };

        const french = await loadTranslations("locales/fr/translation.json");
        const english = await loadTranslations("locales/en/translation.json");

        translations = { fr: french, en: english };

        updateLanguage();

        const languageButton = document.getElementById("lang-toggle");

        if (languageButton) {

            languageButton.addEventListener("click", function() {
                currentLanguage = currentLanguage === "fr" ? "en" : "fr";
                localStorage.setItem("language", currentLanguage);
                updateLanguage();
            });

        }

    } catch (error) {

        console.error("Erreur de chargement des traductions :", error);
        console.info(
            "Ouvrez le projet via un serveur HTTP local (par exemple « py -m http.server 8000 »), " +
            "puis accédez à http://localhost:8000/accueil.html."
        );

    }
}


// Fonction pour afficher les traductions
function updateLanguage() {

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        let value = translations[currentLanguage];

        key.split(".").forEach(part => {
            value = value && value[part];
        });

        if (typeof value === "string") {
            element.textContent = value;
        } else {
            console.warn(`Traduction introuvable pour « ${key} » (${currentLanguage}).`);
        }

    });

    document.documentElement.lang = currentLanguage;

}


// Lancer le système de traduction
initLanguage();


/* ================================
   3. CONTACT FORM : FORMSPREE
================================ */

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        const status = document.getElementById("form-status");
        const button = contactForm.querySelector(".send-btn");

        button.disabled = true;
        button.textContent = "Envoi en cours...";

        const formData = new FormData(contactForm);

        try {

            const response = await fetch(
                "https://formspree.io/f/mpprqjlj",
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {

                status.textContent =
                    "Votre message a été envoyé avec succès ! ✨";

                status.style.color = "green";

                contactForm.reset();

            } else {

                status.textContent =
                    "Une erreur est survenue. Veuillez réessayer.";

                status.style.color = "red";

            }

        } catch (error) {

            status.textContent =
                "Impossible d'envoyer le message. Vérifiez votre connexion.";

            status.style.color = "red";

        }

        button.disabled = false;
        button.textContent = "Envoyer le message ↗";

    });

}
