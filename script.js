/* =================================
   1. CARROUSEL DES SKINS
================================= */

// Récupérer les éléments du carrousel
const carrousel = document.querySelector(".carrousel");

if (carrousel) {

    const images = carrousel.querySelector(".images");
    const precedent = carrousel.querySelector(".precedent");
    const suivant = carrousel.querySelector(".suivant");
    const numero = document.getElementById("numero");
    const total = document.getElementById("total");

    if (images && precedent && suivant) {

        // Récupérer les 24 images
        const listeImages = images.querySelectorAll("img");

        // Position de l'image actuelle
        let imageActuelle = 0;

        // Créer une fenêtre autour des images
        const fenetre = document.createElement("div");
        fenetre.className = "fenetre-carrousel";

        images.parentNode.insertBefore(fenetre, images);
        fenetre.appendChild(images);

        // Afficher le nombre total d'images
        if (total) {
            total.textContent = listeImages.length;
        }

        // Fonction pour afficher la bonne image
        function afficherImage() {

            const largeurImage = listeImages[0].getBoundingClientRect().width;
            const espace = parseFloat(getComputedStyle(images).gap) || 0;

            const decalage =
                fenetre.clientWidth / 2
                - (imageActuelle * (largeurImage + espace) + largeurImage / 2);

            images.style.transform = "translateX(" + decalage + "px)";

            // Actualiser le compteur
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

        // Permettre de swiper sur téléphone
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

        // Recentrer les images si la taille de l'écran change
        window.addEventListener("resize", afficherImage);

        // Afficher la première image
        afficherImage();
    }
}


/* =================================
   2. FILTRES DES JEUX
================================= */

// Récupérer les sections qui contiennent des jeux
const sectionsJeux = document.querySelectorAll("main > section");

const genres = [];

sectionsJeux.forEach(function (section) {

    // Vérifier que la section contient des articles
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

// Créer les filtres uniquement si des genres existent
if (genres.length > 0) {

    // Créer la zone des boutons
    const filtres = document.createElement("div");
    filtres.className = "filtres-jeux";

    // Ajouter le bouton "Tous"
    const boutonTous = document.createElement("button");
    boutonTous.textContent = "Tous";
    boutonTous.classList.add("filtre-actif");

    filtres.appendChild(boutonTous);

    // Créer un bouton pour chaque genre
    genres.forEach(function (genre) {

        const bouton = document.createElement("button");
        bouton.textContent = genre.nom;

        filtres.appendChild(bouton);

        // Filtrer les jeux quand on clique
        bouton.addEventListener("click", function () {

            genres.forEach(function (element) {

                // Cacher ou afficher les sections
                if (element === genre) {
                    element.section.style.display = "";
                } else {
                    element.section.style.display = "none";
                }
            });

            // Changer le bouton sélectionné
            document.querySelectorAll(".filtres-jeux button").forEach(function (b) {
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

        document.querySelectorAll(".filtres-jeux button").forEach(function (b) {
            b.classList.remove("filtre-actif");
        });

        boutonTous.classList.add("filtre-actif");
    });

    // Placer les filtres avant les sections de jeux
    const premiereSection = genres[0].section;
    premiereSection.parentNode.insertBefore(filtres, premiereSection);
}

/* =================================
   3. MODE SOMBRE ET MODE CLAIR
================================= */

// Récupérer le bouton du mode
const boutonTheme = document.getElementById("theme");

// Vérifier si un mode était déjà enregistré
let modeSombre = localStorage.getItem("modeSombre");

// Activer le mode enregistré
if (modeSombre === "oui") {
    document.body.classList.add("mode-sombre");
}

// Changer le mode quand on clique
if (boutonTheme) {

    // Afficher le bon symbole
    boutonTheme.textContent = modeSombre === "oui" ? "☀" : "☾";

    boutonTheme.addEventListener("click", function () {

        document.body.classList.toggle("mode-sombre");

        // Vérifier le mode actuel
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
   4. CHANGER LA TAILLE DU TEXTE
================================= */

// Récupérer les boutons
const boutonPlus = document.getElementById("augmenter");
const boutonMoins = document.getElementById("diminuer");

// Récupérer la taille enregistrée
let tailleTexte = Number(localStorage.getItem("tailleTexte")) || 1;

// Fonction pour appliquer la taille
function appliquerTaille() {

    document.body.style.setProperty(
        "--taille-texte",
        tailleTexte
    );

    // Enregistrer la taille choisie
    localStorage.setItem("tailleTexte", tailleTexte);
}

// Appliquer la taille au chargement
appliquerTaille();

// Augmenter la taille du texte
if (boutonPlus) {

    boutonPlus.addEventListener("click", function () {

        if (tailleTexte < 1.4) {
            tailleTexte += 0.1;
            appliquerTaille();
        }
    });
}

// Diminuer la taille du texte
if (boutonMoins) {

    boutonMoins.addEventListener("click", function () {

        if (tailleTexte > 0.8) {
            tailleTexte -= 0.1;
            appliquerTaille();
        }
    });
}
