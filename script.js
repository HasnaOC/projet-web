/* =================================
   CARROUSEL DES SKINS
================================= */

const carrousel = document.querySelector(".carrousel");

if (carrousel) {
    const images = carrousel.querySelector(".images");
    const precedent = carrousel.querySelector(".precedent");
    const suivant = carrousel.querySelector(".suivant");
    const numero = document.getElementById("numero");
    const total = document.getElementById("total");

    if (images && precedent && suivant) {
        const listeImages = images.querySelectorAll("img");
        let imageActuelle = 0;

        // Créer la fenêtre du carrousel
        const fenetre = document.createElement("div");
        fenetre.className = "fenetre-carrousel";

        images.parentNode.insertBefore(fenetre, images);
        fenetre.appendChild(images);

        // Afficher le nombre total d'images
        if (total) {
            total.textContent = listeImages.length;
        }

        // Afficher une seule image à la fois
        function afficherImage() {
            const largeur = fenetre.clientWidth;

            images.style.transform =
                "translateX(-" + imageActuelle * largeur + "px)";

            if (numero) {
                numero.textContent = imageActuelle + 1;
            }
        }

        // Image précédente
        precedent.addEventListener("click", function () {
            imageActuelle--;

            if (imageActuelle < 0) {
                imageActuelle = listeImages.length - 1;
            }

            afficherImage();
        });

        // Image suivante
        suivant.addEventListener("click", function () {
            imageActuelle++;

            if (imageActuelle >= listeImages.length) {
                imageActuelle = 0;
            }

            afficherImage();
        });

        // Glisser avec le doigt sur téléphone
        let debutSwipe = 0;

        fenetre.addEventListener("touchstart", function (event) {
            debutSwipe = event.touches[0].clientX;
        });

        fenetre.addEventListener("touchend", function (event) {
            const finSwipe = event.changedTouches[0].clientX;
            const difference = debutSwipe - finSwipe;

            if (difference > 50) {
                suivant.click();
            }

            if (difference < -50) {
                precedent.click();
            }
        });

        // Adapter le carrousel à la taille de l'écran
        window.addEventListener("resize", afficherImage);

        // Afficher la première image
        afficherImage();
    }
}


/* =================================
   FILTRES DES JEUX
================================= */

const sectionsJeux = document.querySelectorAll("main > section");
const genres = [];

sectionsJeux.forEach(function (section) {
    if (section.querySelector("article")) {
        const titre = section.querySelector("h2");

        if (titre) {
            genres.push({
                nom: titre.textContent.trim(),
                section: section
            });
        }
    }
});

if (genres.length > 0) {
    const filtres = document.createElement("div");
    filtres.className = "filtres-jeux";

    // Bouton Tous
    const boutonTous = document.createElement("button");
    boutonTous.textContent = "Tous";
    boutonTous.classList.add("filtre-actif");
    filtres.appendChild(boutonTous);

    // Bouton pour chaque genre
    genres.forEach(function (genre) {
        const bouton = document.createElement("button");
        bouton.textContent = genre.nom;
        filtres.appendChild(bouton);

        bouton.addEventListener("click", function () {
            genres.forEach(function (element) {
                element.section.style.display =
                    element === genre ? "" : "none";
            });

            filtres.querySelectorAll("button").forEach(function (b) {
                b.classList.remove("filtre-actif");
            });

            bouton.classList.add("filtre-actif");
        });
    });

    // Afficher tous les genres
    boutonTous.addEventListener("click", function () {
        genres.forEach(function (genre) {
            genre.section.style.display = "";
        });

        filtres.querySelectorAll("button").forEach(function (b) {
            b.classList.remove("filtre-actif");
        });

        boutonTous.classList.add("filtre-actif");
    });

    // Placer les filtres avant les jeux
    const premiereSection = genres[0].section;
    premiereSection.parentNode.insertBefore(filtres, premiereSection);
}


/* =================================
   MODE SOMBRE ET MODE CLAIR
================================= */

const boutonTheme = document.getElementById("theme");

let modeSombre = localStorage.getItem("modeSombre");

if (modeSombre === "oui") {
    document.body.classList.add("mode-sombre");
}

if (boutonTheme) {
    boutonTheme.textContent =
        modeSombre === "oui" ? "☀" : "☾";

    boutonTheme.addEventListener("click", function () {
        document.body.classList.toggle("mode-sombre");

        if (document.body.classList.contains("mode-sombre")) {
            localStorage.setItem("modeSombre", "oui");
            boutonTheme.textContent = "☀";
        } else {
            localStorage.setItem("modeSombre", "non");
            boutonTheme.textContent = "☾";
        }
    });
}


/* =================================
   CHANGER LA TAILLE DU TEXTE
================================= */

const boutonPlus = document.getElementById("augmenter");
const boutonMoins = document.getElementById("diminuer");

let tailleTexte =
    Number(localStorage.getItem("tailleTexte")) || 1;

// Appliquer la taille choisie
function appliquerTaille() {
    document.body.style.setProperty(
        "--taille-texte",
        tailleTexte
    );

    localStorage.setItem("tailleTexte", tailleTexte);
}

// Appliquer au chargement
appliquerTaille();

// Augmenter
if (boutonPlus) {
    boutonPlus.addEventListener("click", function () {
        if (tailleTexte < 1.4) {
            tailleTexte = Math.min(1.4, tailleTexte + 0.1);
            appliquerTaille();
        }
    });
}

// Diminuer
if (boutonMoins) {
    boutonMoins.addEventListener("click", function () {
        if (tailleTexte > 0.8) {
            tailleTexte = Math.max(0.8, tailleTexte - 0.1);
            appliquerTaille();
        }
    });
}

/* =================================
TRADUCTION FRANCAIS / ANGLAIS
================================= */

const boutonLangue = document.getElementById("langue");

if (boutonLangue) {

    let langueActuelle = localStorage.getItem("langue") || "fr";

    function traduirePage() {

        const textes = document.querySelectorAll("[data-fr][data-en]");

        textes.forEach(function(element) {

            element.textContent = element.getAttribute("data-" + langueActuelle);

        });

        boutonLangue.textContent = langueActuelle === "fr" ? "EN" : "FR";

        document.documentElement.lang = langueActuelle;

    }

    boutonLangue.addEventListener("click", function() {

        langueActuelle = langueActuelle === "fr" ? "en" : "fr";

        localStorage.setItem("langue", langueActuelle);

        traduirePage();

    });

    traduirePage();
}
