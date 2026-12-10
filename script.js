// Liste principale des diapositives : ajoute un objet { src, alt, caption } pour chaque image
const slides = [
    {
        src: "https://picsum.photos/id/237/600/350",
        alt: "Aperçu du style classique sur Roblox",
        caption: "Style 1 : Classique / Débutant (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1025/600/350",
        alt: "Aperçu d'un style mignon et coloré sur Roblox",
        caption: "Style 2 : Kawaii / Mignon (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1062/600/350",
        alt: "Aperçu d'un style décontracté et urbain sur Roblox",
        caption: "Style 3 : Streetwear / Casual (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1074/600/350",
        alt: "Aperçu d'un style aventurier sur Roblox",
        caption: "Style 4 : Aventure / Fantaisie (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1080/600/350",
        alt: "Aperçu d'un style sportif sur Roblox",
        caption: "Style 5 : Sportif / Énergie (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1084/600/350",
        alt: "Aperçu d'un style futuriste sur Roblox",
        caption: "Style 6 : Futuriste / Sci-Fi (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1003/600/350",
        alt: "Aperçu d'un style nature et animaux sur Roblox",
        caption: "Style 7 : Nature / Animaux (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1011/600/350",
        alt: "Aperçu d'un style été et plage sur Roblox",
        caption: "Style 8 : Été / Plage (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1015/600/350",
        alt: "Aperçu d'un style exploration montagne sur Roblox",
        caption: "Style 9 : Exploration / Montagne (Image aléatoire)"
    },
    {
        src: "https://picsum.photos/id/1020/600/350",
        alt: "Aperçu d'un style créatif et artistique sur Roblox",
        caption: "Style 10 : Créatif / Artistique (Image aléatoire)"
    }
];

// Index de la diapositive actuellement affichée (commence à 0 pour le premier élément)
let currentIndex = 0;

// Récupération des éléments HTML du carrousel
const carouselImage = document.getElementById("carousel-image");
const carouselCaption = document.getElementById("carousel-caption");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// Fonction qui met à jour l'image, le texte alternatif et la légende
function updateCarousel() {
    const currentSlide = slides[currentIndex];
    carouselImage.src = currentSlide.src;
    carouselImage.alt = currentSlide.alt;
    carouselCaption.textContent = currentSlide.caption;
}

// Vérifie que tous les éléments du carrousel sont présents sur la page active
if (carouselImage && carouselCaption && prevBtn && nextBtn) {
    // Affiche la première image dès le chargement
    updateCarousel();

    // Passe à l'image précédente (et revient à la fin si on est au début)
    prevBtn.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    });

    // Passe à l'image suivante (et revient au début si on est à la fin)
    nextBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    });
}