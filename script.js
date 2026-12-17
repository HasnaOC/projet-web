
/* =================================
   CARROUSEL DES SKINS
================================= */
// Cette partie permet de faire fonctionner le carrousel d'images des skins.

const carrousel = document.querySelector(".carrousel");
// Sélectionne le premier élément HTML qui possède la classe "carrousel".

if (carrousel) {
    // Vérifie que le carrousel existe sur la page avant d'exécuter le code.

    const images = carrousel.querySelector(".images");
    // Récupère le conteneur qui contient toutes les images.

    const precedent = carrousel.querySelector(".precedent");
    // Récupère le bouton permettant de revenir à l'image précédente.

    const suivant = carrousel.querySelector(".suivant");
    // Récupère le bouton permettant de passer à l'image suivante.

    const numero = document.getElementById("numero");
    // Récupère l'élément qui affiche le numéro de l'image actuelle.

    const total = document.getElementById("total");
    // Récupère l'élément qui affiche le nombre total d'images.

    if (images && precedent && suivant) {
        // Vérifie que les images et les deux boutons existent.

        const listeImages = images.querySelectorAll("img");
        // Récupère toutes les images présentes dans le carrousel.

        let imageActuelle = 0;
        // Crée une variable qui indique l'image affichée.
        // 0 correspond à la première image, car les tableaux commencent à zéro en JavaScript.

        // Créer la fenêtre du carrousel
        const fenetre = document.createElement("div");
        // Crée un nouvel élément HTML div directement avec JavaScript.

        fenetre.className = "fenetre-carrousel";
        // Donne la classe CSS "fenetre-carrousel" à cette nouvelle div.

        images.parentNode.insertBefore(fenetre, images);
        // Insère la nouvelle fenêtre juste avant le conteneur des images.

        fenetre.appendChild(images);
        // Déplace le conteneur des images à l'intérieur de la nouvelle fenêtre.

        // Afficher le nombre total d'images
        if (total) {
            // Vérifie que l'élément destiné au nombre total existe.

            total.textContent = listeImages.length;
            // Affiche le nombre d'images présentes dans le carrousel.
        }

        // Afficher une seule image à la fois
        function afficherImage() {
            // Crée une fonction qui permet de positionner le carrousel sur la bonne image.

            const largeur = fenetre.clientWidth;
            // Récupère la largeur visible de la fenêtre du carrousel.

            images.style.transform =
                "translateX(-" + imageActuelle * largeur + "px)";
            // Déplace horizontalement le conteneur des images.
            // Le déplacement dépend du numéro de l'image et de la largeur de la fenêtre.

            if (numero) {
                // Vérifie que l'élément affichant le numéro existe.

                numero.textContent = imageActuelle + 1;
                // Affiche le numéro de l'image.
                // On ajoute 1 parce que le compteur commence à zéro.
            }
        }

        // Image précédente
        precedent.addEventListener("click", function () {
            // Détecte un clic sur le bouton précédent et exécute la fonction.

            imageActuelle--;
            // Diminue de 1 le numéro de l'image actuelle.

            if (imageActuelle < 0) {
                // Vérifie si on est arrivé avant la première image.

                imageActuelle = listeImages.length - 1;
                // Si c'est le cas, revient à la dernière image du carrousel.
            }

            afficherImage();
            // Met à jour l'affichage pour montrer la nouvelle image.
        });

        // Image suivante
        suivant.addEventListener("click", function () {
            // Détecte un clic sur le bouton suivant.

            imageActuelle++;
            // Augmente de 1 le numéro de l'image actuelle.

            if (imageActuelle >= listeImages.length) {
                // Vérifie si on a dépassé le nombre total d'images.

                imageActuelle = 0;
                // Si c'est le cas, revient à la première image.
            }

            afficherImage();
            // Actualise le carrousel pour afficher la nouvelle image.
        });

        // Glisser avec le doigt sur téléphone
        let debutSwipe = 0;
        // Crée une variable qui mémorise la position de départ du doigt.

        fenetre.addEventListener("touchstart", function (event) {
            // Détecte le moment où l'utilisateur commence à toucher l'écran.

            debutSwipe = event.touches[0].clientX;
            // Enregistre la position horizontale du doigt au début du geste.
        });

        fenetre.addEventListener("touchend", function (event) {
            // Détecte le moment où l'utilisateur arrête de toucher l'écran.

            const finSwipe = event.changedTouches[0].clientX;
            // Récupère la position horizontale du doigt à la fin du geste.

            const difference = debutSwipe - finSwipe;
            // Calcule la différence entre la position de départ et celle d'arrivée.

            if (difference > 50) {
                // Si le doigt a suffisamment glissé vers la gauche...

                suivant.click();
                // ...simule un clic sur le bouton suivant.
            }

            if (difference < -50) {
                // Si le doigt a suffisamment glissé vers la droite...

                precedent.click();
                // ...simule un clic sur le bouton précédent.
            }
        });

        // Adapter le carrousel à la taille de l'écran
        window.addEventListener("resize", afficherImage);
        // Relance la fonction d'affichage lorsque la taille de la fenêtre change.

        // Afficher la première image
        afficherImage();
        // Affiche correctement la première image dès le chargement.
    }
}


/* =================================
   FILTRES DES JEUX
================================= */
// Cette partie crée automatiquement des boutons pour filtrer les genres de jeux.

const sectionsJeux = document.querySelectorAll("main > section");
// Récupère toutes les sections qui sont directement à l'intérieur de main.

const genres = [];
// Crée un tableau vide qui servira à stocker les différents genres de jeux.

sectionsJeux.forEach(function (section) {
    // Parcourt chaque section de la page une par une.

    if (section.querySelector("article")) {
        // Vérifie si la section contient au moins un élément article.

        const titre = section.querySelector("h2");
        // Récupère le titre h2 de cette section.

        if (titre) {
            // Vérifie que le titre existe.

            genres.push({
                // Ajoute un nouvel objet dans le tableau genres.

                nom: titre.textContent.trim(),
                // Stocke le texte du titre en supprimant les espaces inutiles au début et à la fin.

                section: section
                // Stocke également la section HTML correspondante.
            });
        }
    }
});

if (genres.length > 0) {
    // Vérifie qu'au moins un genre de jeu a été trouvé.

    const filtres = document.createElement("div");
    // Crée une nouvelle div qui contiendra les boutons de filtrage.

    filtres.className = "filtres-jeux";
    // Donne une classe CSS à cette div.

    // Bouton Tous
    const boutonTous = document.createElement("button");
    // Crée un bouton HTML.

    boutonTous.textContent = "Tous";
    // Définit le texte affiché sur le bouton.

    boutonTous.classList.add("filtre-actif");
    // Ajoute la classe qui indique que le filtre est actuellement sélectionné.

    filtres.appendChild(boutonTous);
    // Place le bouton dans le conteneur des filtres.

    // Bouton pour chaque genre
    genres.forEach(function (genre) {
        // Parcourt chaque genre enregistré dans le tableau.

        const bouton = document.createElement("button");
        // Crée un bouton pour le genre actuel.

        bouton.textContent = genre.nom;
        // Utilise le nom du genre comme texte du bouton.

        filtres.appendChild(bouton);
        // Ajoute le bouton dans le conteneur des filtres.

        bouton.addEventListener("click", function () {
            // Détecte un clic sur ce bouton.

            genres.forEach(function (element) {
                // Parcourt tous les genres pour modifier leur visibilité.

                element.section.style.display =
                    element === genre ? "" : "none";
                // Affiche la section sélectionnée et masque les autres.
                // Le symbole ? : est un opérateur conditionnel.
            });

            filtres.querySelectorAll("button").forEach(function (b) {
                // Récupère tous les boutons de filtre.

                b.classList.remove("filtre-actif");
                // Retire la classe qui indique qu'un bouton est sélectionné.
            });

            bouton.classList.add("filtre-actif");
            // Ajoute la classe au bouton qui vient d'être cliqué.
        });
    });

    // Afficher tous les genres
    boutonTous.addEventListener("click", function () {
        // Détecte un clic sur le bouton Tous.

        genres.forEach(function (genre) {
            // Parcourt tous les genres.

            genre.section.style.display = "";
            // Réaffiche toutes les sections de jeux.
        });

        filtres.querySelectorAll("button").forEach(function (b) {
            // Parcourt tous les boutons de filtre.

            b.classList.remove("filtre-actif");
            // Retire la classe active de tous les boutons.
        });

        boutonTous.classList.add("filtre-actif");
        // Indique que le bouton Tous est maintenant sélectionné.
    });

    // Placer les filtres avant les jeux
    const premiereSection = genres[0].section;
    // Récupère la première section contenant un genre de jeu.

    premiereSection.parentNode.insertBefore(filtres, premiereSection);
    // Insère les boutons de filtre juste avant cette première section.
}


/* =================================
   MODE SOMBRE ET MODE CLAIR
================================= */
// Cette partie permet de changer l'apparence du site et de mémoriser le choix.

const boutonTheme = document.getElementById("theme");
// Récupère le bouton de changement de thème dans le HTML.

let modeSombre = localStorage.getItem("modeSombre");
// Récupère le choix du thème enregistré dans le navigateur.

if (modeSombre === "oui") {
    // Vérifie si l'utilisateur avait précédemment choisi le mode sombre.

    document.body.classList.add("mode-sombre");
    // Ajoute la classe mode-sombre au body pour appliquer le CSS correspondant.
}

if (boutonTheme) {
    // Vérifie que le bouton de thème existe sur la page.

    boutonTheme.textContent =
        modeSombre === "oui" ? "☀" : "☾";
    // Affiche le symbole du soleil si le mode sombre est actif, sinon celui de la lune.

    boutonTheme.addEventListener("click", function () {
        // Détecte un clic sur le bouton de changement de thème.

        document.body.classList.toggle("mode-sombre");
        // Ajoute la classe si elle n'existe pas et la retire si elle existe déjà.

        if (document.body.classList.contains("mode-sombre")) {
            // Vérifie si le mode sombre est maintenant activé.

            localStorage.setItem("modeSombre", "oui");
            // Enregistre le choix du mode sombre dans le navigateur.

            boutonTheme.textContent = "☀";
            // Change le symbole du bouton pour afficher le soleil.

        } else {
            // S'exécute si le mode sombre n'est pas activé.

            localStorage.setItem("modeSombre", "non");
            // Enregistre le choix du mode clair.

            boutonTheme.textContent = "☾";
            // Affiche le symbole de la lune sur le bouton.
        }
    });
}


/* =================================
   CHANGER LA TAILLE DU TEXTE
================================= */
// Cette partie permet à l'utilisateur d'agrandir ou de réduire le texte.

const boutonPlus = document.getElementById("augmenter");
// Récupère le bouton qui augmente la taille du texte.

const boutonMoins = document.getElementById("diminuer");
// Récupère le bouton qui diminue la taille du texte.

let tailleTexte =
    Number(localStorage.getItem("tailleTexte")) || 1;
// Récupère la taille enregistrée et la transforme en nombre.
// Si aucune valeur n'est enregistrée, la valeur par défaut est 1.

// Appliquer la taille choisie
function appliquerTaille() {
    // Crée une fonction qui applique la taille du texte.

    document.body.style.setProperty(
        "--taille-texte",
        tailleTexte
    );
    // Modifie la variable CSS --taille-texte en utilisant la valeur de tailleTexte.

    localStorage.setItem("tailleTexte", tailleTexte);
    // Enregistre la taille choisie pour la retrouver lors d'une prochaine visite.
}

// Appliquer au chargement
appliquerTaille();
// Applique immédiatement la taille enregistrée au chargement de la page.

// Augmenter
if (boutonPlus) {
    // Vérifie que le bouton d'augmentation existe.

    boutonPlus.addEventListener("click", function () {
        // Détecte un clic sur le bouton.

        if (tailleTexte < 1.4) {
            // Vérifie que la taille n'a pas encore atteint sa limite maximale.

            tailleTexte = Math.min(1.4, tailleTexte + 0.1);
            // Augmente la taille de 0.1 sans dépasser 1.4.

            appliquerTaille();
            // Applique et enregistre la nouvelle taille.
        }
    });
}

// Diminuer
if (boutonMoins) {
    // Vérifie que le bouton de diminution existe.

    boutonMoins.addEventListener("click", function () {
        // Détecte un clic sur le bouton.

        if (tailleTexte > 0.8) {
            // Vérifie que la taille est supérieure à la limite minimale.

            tailleTexte = Math.max(0.8, tailleTexte - 0.1);
            // Diminue la taille de 0.1 sans passer sous 0.8.

            appliquerTaille();
            // Applique et enregistre la nouvelle taille.
        }
    });
}

/* =================================
TRADUCTION FRANCAIS / ANGLAIS
================================= */
// Cette partie permet de traduire automatiquement les textes du site.

const boutonLangue = document.getElementById("langue");
// Récupère le bouton qui permet de changer de langue.

if (boutonLangue) {
    // Vérifie que le bouton de langue existe.

    let langueActuelle = localStorage.getItem("langue") || "fr";
    // Récupère la langue précédemment choisie.
    // Si aucune langue n'a été enregistrée, le français est utilisé par défaut.

    function traduirePage() {
        // Crée une fonction qui traduit les éléments de la page.

        const textes = document.querySelectorAll("[data-fr][data-en]");
        // Sélectionne tous les éléments qui possèdent les attributs data-fr et data-en.

        textes.forEach(function(element) {
            // Parcourt chaque élément qui peut être traduit.

            element.textContent = element.getAttribute("data-" + langueActuelle);
            // Récupère le texte correspondant à la langue actuelle et remplace le contenu de l'élément.
        });

        boutonLangue.textContent = langueActuelle === "fr" ? "EN" : "FR";
        // Change le texte du bouton pour indiquer la langue vers laquelle on peut basculer.

        document.documentElement.lang = langueActuelle;
        // Met à jour la langue déclarée dans la balise HTML.
    }

    boutonLangue.addEventListener("click", function() {
        // Détecte un clic sur le bouton de langue.

        langueActuelle = langueActuelle === "fr" ? "en" : "fr";
        // Inverse la langue actuelle : français devient anglais et anglais devient français.

        localStorage.setItem("langue", langueActuelle);
        // Enregistre la langue choisie dans le navigateur.

        traduirePage();
        // Met à jour tous les textes de la page.
    });

    traduirePage();
    // Traduit la page dès son chargement selon la langue enregistrée.
}



/* =================================
   DARK PATTERN
================================= */
// Cette partie gère la démonstration du dark pattern avec une option pré-cochée.

const formulaireNotifications = document.getElementById("form-notifications");
// Récupère le formulaire des notifications.

const caseNotifications = document.getElementById("notifications");
// Récupère la case à cocher des notifications.

const messageNotifications = document.getElementById("message-notifications");
// Récupère le paragraphe qui affichera le résultat du choix.

if (formulaireNotifications && caseNotifications && messageNotifications) {
    // Vérifie que les trois éléments nécessaires existent.

    formulaireNotifications.addEventListener("submit", function(event) {
        // Détecte l'envoi du formulaire.

        event.preventDefault();
        // Empêche le rechargement automatique de la page lors de l'envoi.

        if (caseNotifications.checked) {
            // Vérifie si la case des notifications est cochée.

            messageNotifications.textContent =
                "Votre choix est enregistré : vous avez accepté les notifications ! (Démonstration uniquement)";
            // Affiche un message indiquant que l'utilisateur a accepté.

        } else {
            // S'exécute si la case n'est pas cochée.

            messageNotifications.textContent =
                "Votre choix est enregistré : vous ne recevrez pas de notifications. (Démonstration uniquement)";
            // Affiche un message indiquant que l'utilisateur a refusé.
        }
    });
}
