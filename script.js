/* =========================================
   1. PODACI O PROIZVODIMA
========================================= */

// Ovde možeš dodavati, brisati ili menjati proizvode.
// Svaki proizvod ima naziv, cenu, kategoriju, opis i fotografiju.

const products = [

    {
        name: "Domaći beli hleb",
        price: 120,
        category: "hleb",
        label: "Hleb",
        description: "Mekana sredina i zlatna, hrskava korica.",
        image: "slike/hleb.jpg"
    },

    {
        name: "Integralni hleb",
        price: 180,
        category: "hleb",
        label: "Hleb",
        description: "Pun ukus pažljivo odabranih žitarica.",
        image: "slike/integralni_hleb.jpg"
    },

    {
        name: "Kroasan sa puterom",
        price: 160,
        category: "pecivo",
        label: "Pecivo",
        description: "Nežni slojevi i miris pravog putera.",
        image: "https://images.unsplash.com/photo-1677740929724-1aa2dc110721?auto=format&fit=crop&w=700&q=85"
    },

    {
        name: "Čokoladni kroasan",
        price: 190,
        category: "slatko",
        label: "Slatki program",
        description: "Hrskavo testo sa bogatim čokoladnim punjenjem.",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85"
    },

    {
        name: "Burek sa sirom",
        price: 220,
        category: "specijaliteti",
        label: "Specijaliteti",
        description: "Slojevi tankog testa i sočan, kremast nadev.",
        image: "slike/burek.jpg"
    },

    {
        name: "Pica-pecivo",
        price: 150,
        category: "pecivo",
        label: "Pecivo",
        description: "Omiljeni ukusi pice u mekanom pecivu.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
    },

    {
        name: "Domaće kiflice",
        price: 140,
        category: "pecivo",
        label: "Pecivo",
        description: "Mekane, mirisne i idealne za svaki deo dana.",
        image: "slike/kiflice.jpg"
    },

    {
        name: "Čokoladni kolač",
        price: 250,
        category: "slatko",
        label: "Slatki program",
        description: "Pun, nežan čokoladni ukus za slatku pauzu.",
        image: "https://images.unsplash.com/photo-1624351773837-115602b18295?auto=format&fit=crop&w=700&q=85"
    }

];


/* =========================================
   2. POMOĆNE FUNKCIJE
========================================= */

// Bezbedno prikazivanje teksta u HTML-u.

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// Rezervna grafika koja se prikazuje ako fotografija ne radi.

const fallbackImage =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg"
             width="600"
             height="600"
             viewBox="0 0 600 600">

            <rect width="600" height="600" fill="#EADCC8"/>

            <circle cx="300" cy="260"
                    r="100"
                    fill="#B96D48"
                    opacity="0.12"/>

            <text x="300"
                  y="275"
                  text-anchor="middle"
                  font-size="70"
                  fill="#B96D48">✳</text>

            <text x="300"
                  y="390"
                  text-anchor="middle"
                  font-family="Georgia"
                  font-size="28"
                  fill="#38251D">Moja Pekara</text>

            <text x="300"
                  y="425"
                  text-anchor="middle"
                  font-family="Arial"
                  font-size="14"
                  fill="#78675C">Fotografija nije dostupna</text>

        </svg>
    `);


// Postavljanje fotografije uz rezervni prikaz ako učitavanje ne uspe.

function setImageSource(imageElement, source) {

    if (!imageElement) {
        return;
    }

    imageElement.onerror = function () {

        if (imageElement.dataset.fallbackApplied === "true") {
            return;
        }

        imageElement.dataset.fallbackApplied = "true";
        imageElement.src = fallbackImage;

    };

    imageElement.dataset.fallbackApplied = "false";
    imageElement.src = source;

}


/* =========================================
   3. PRIKAZ PROIZVODA
========================================= */

const productGrid = document.querySelector("#product-grid");


// Funkcija za prikaz proizvoda u HTML-u.

function renderProducts(category = "sve") {

    if (!productGrid) {
        console.error("Element za prikaz proizvoda nije pronađen.");
        return;
    }

    // Filtriranje proizvoda prema izabranoj kategoriji.

    const visibleProducts = category === "sve"
        ? products
        : products.filter(product => product.category === category);


    // Ako nema proizvoda.

    if (visibleProducts.length === 0) {

        productGrid.innerHTML = `
            <p>Nema proizvoda u ovoj kategoriji.</p>
        `;

        return;
    }


    // Kreiranje HTML elemenata za proizvode.

    productGrid.innerHTML = visibleProducts.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${fallbackImage}"
                    data-image-source="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    decoding="async"
                >

                <span class="product-tag">
                    ${escapeHTML(product.label)}
                </span>

            </div>


            <div class="product-meta">

                <h3>
                    ${escapeHTML(product.name)}
                </h3>

                <span class="product-price">
                    ${product.price.toLocaleString("sr-RS")} RSD
                </span>

            </div>


            <p class="product-description">
                ${escapeHTML(product.description)}
            </p>

        </article>

    `).join("");


    // Učitavanje fotografija proizvoda.

    productGrid.querySelectorAll("img[data-image-source]").forEach(image => {

        const imageSource = image.dataset.imageSource;

        setImageSource(image, imageSource);

    });

}


// Početni prikaz svih proizvoda.

renderProducts();


/* =========================================
   4. FILTERI PROIZVODA
========================================= */

const filterButtons = document.querySelectorAll(".filter");


filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Uklanjanje aktivne klase sa svih dugmadi.

        filterButtons.forEach(filter => {

            filter.classList.remove("active");

            filter.setAttribute("aria-pressed", "false");

        });


        // Aktiviranje izabranog dugmeta.

        this.classList.add("active");

        this.setAttribute("aria-pressed", "true");


        // Prikaz proizvoda iz izabrane kategorije.

        const selectedCategory = this.dataset.filter;

        renderProducts(selectedCategory);

    });

});


/* =========================================
   5. MOBILNA NAVIGACIJA
========================================= */

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


function closeMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Otvori meni");

    navLinks.classList.remove("open");

    document.body.classList.remove("menu-open");

}


// Otvaranje i zatvaranje menija.

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpening =
            menuToggle.getAttribute("aria-expanded") !== "true";


        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpening)
        );


        menuToggle.setAttribute(
            "aria-label",
            isOpening ? "Zatvori meni" : "Otvori meni"
        );


        navLinks.classList.toggle("open", isOpening);

        document.body.classList.toggle("menu-open", isOpening);

    });


    // Zatvaranje menija nakon klika na link.

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Zatvaranje menija klikom van njega.

    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navLinks.contains(event.target);

        const clickedMenuButton = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {

            closeMenu();

        }

    });


    // Zatvaranje menija pri promeni veličine prozora.

    window.addEventListener("resize", function () {

        if (window.innerWidth > 720) {

            closeMenu();

        }

    });

}


/* =========================================
   6. ANIMACIJE PRI SKROLOVANJU
========================================= */

const revealElements = document.querySelectorAll(".reveal");


// Provera da li pregledač podržava IntersectionObserver.

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    // Rezervno rešenje za starije pregledače.

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================
   7. REZERVNE FOTOGRAFIJE
========================================= */

// Ovo se odnosi na fotografije koje su direktno
// napisane u index.html fajlu, kao što su fotografije
// u sekciji "O nama" i galeriji.

document.querySelectorAll("img:not([data-image-source])").forEach(image => {

    image.addEventListener("error", function () {

        if (image.dataset.fallbackApplied === "true") {
            return;
        }

        image.dataset.fallbackApplied = "true";

        image.src = fallbackImage;

    }, { once: true });

});


// Provera glavne fotografije u hero sekciji.

const heroPhoto = document.querySelector(".hero-photo");

if (heroPhoto) {

    const backgroundImage = getComputedStyle(heroPhoto).backgroundImage;

    const imageMatch = backgroundImage.match(/url\(["']?(.*?)["']?\)/);

    if (imageMatch) {

        const testImage = new Image();

        testImage.onerror = function () {

            heroPhoto.style.backgroundImage =
                "linear-gradient(135deg, #6B4937, #38251D)";

        };

        testImage.src = imageMatch[1];

    }

}


/* =========================================
   8. GALERIJA
========================================= */

const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const lightbox = document.querySelector("#lightbox");

let lightboxImage = lightbox
    ? lightbox.querySelector("img")
    : null;

let galleryIndex = 0;

let previousFocusedElement = null;

let previousBodyOverflow = "";


// Prikaz izabrane fotografije.

function showGalleryImage(index) {

    if (!galleryItems.length || !lightboxImage) {
        return;
    }


    // Omogućava neprekidno kretanje kroz galeriju.

    galleryIndex =
        (index + galleryItems.length) % galleryItems.length;


    const selectedItem = galleryItems[galleryIndex];

    const selectedImage = selectedItem.querySelector("img");


    const imageSource =
        selectedItem.dataset.full || selectedImage.src;


    const imageAlt = selectedImage.alt;


    // Postavljanje fotografije.

    lightboxImage.alt = imageAlt;

    setImageSource(lightboxImage, imageSource);

}


// Otvaranje galerije.

function openLightbox(index) {

    if (!lightbox || !lightboxImage) {
        return;
    }

    previousFocusedElement = document.activeElement;

    previousBodyOverflow = document.body.style.overflow;


    showGalleryImage(index);


    lightbox.hidden = false;

    document.body.style.overflow = "hidden";


    const closeButton = lightbox.querySelector(".lightbox-close");

    if (closeButton) {

        closeButton.focus();

    }

}


// Zatvaranje galerije.

function closeLightbox() {

    if (!lightbox || lightbox.hidden) {
        return;
    }

    lightbox.hidden = true;

    document.body.style.overflow = previousBodyOverflow;


    // Vraćanje fokusa na fotografiju koja je otvorila galeriju.

    if (
        previousFocusedElement &&
        typeof previousFocusedElement.focus === "function"
    ) {

        previousFocusedElement.focus();

    }

}


// Dodavanje događaja fotografijama.

galleryItems.forEach((item, index) => {

    item.addEventListener("click", function () {

        openLightbox(index);

    });

});


// Dugme za zatvaranje.

if (lightbox) {

    const closeButton = lightbox.querySelector(".lightbox-close");

    const previousButton = lightbox.querySelector(".lightbox-prev");

    const nextButton = lightbox.querySelector(".lightbox-next");


    if (closeButton) {

        closeButton.addEventListener("click", closeLightbox);

    }


    // Prethodna fotografija.

    if (previousButton) {

        previousButton.addEventListener("click", function () {

            showGalleryImage(galleryIndex - 1);

        });

    }


    // Sledeća fotografija.

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            showGalleryImage(galleryIndex + 1);

        });

    }


    // Zatvaranje klikom na pozadinu.

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

}


/* =========================================
   9. KONTROLA GALERIJE POMOĆU TASTATURE
========================================= */

document.addEventListener("keydown", function (event) {

    // Zatvaranje mobilnog menija.

    if (event.key === "Escape") {

        closeMenu();

        closeLightbox();

    }


    // Provera da li je galerija otvorena.

    if (!lightbox || lightbox.hidden) {
        return;
    }


    // Prethodna fotografija strelicom levo.

    if (event.key === "ArrowLeft") {

        showGalleryImage(galleryIndex - 1);

    }


    // Sledeća fotografija strelicom desno.

    if (event.key === "ArrowRight") {

        showGalleryImage(galleryIndex + 1);

    }

});


/* =========================================
   10. SLANJE E-MAIL PORUKA - EMAILJS
========================================= */

// Podaci sa EmailJS naloga.

const EMAILJS_PUBLIC_KEY = "lgTWhvx-ayHqzwUKR";

const EMAILJS_SERVICE_ID = "service_2qg1hxb";

const EMAILJS_TEMPLATE_ID = "template_2sfz86s";


// Povezivanje sa EmailJS nalogom.

emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});


// Pronalaženje kontakt forme.

const contactForm = document.querySelector("#contact-form");

const formStatus = document.querySelector("#form-status");

const submitButton = contactForm.querySelector(
    'button[type="submit"]'
);


// Funkcija za slanje poruke.

contactForm.addEventListener("submit", async function(event) {

    // Sprečavanje standardnog slanja forme.

    event.preventDefault();


    // Provera unetih podataka.

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        formStatus.textContent =
            "Molimo vas da pravilno popunite sva obavezna polja.";

        return;

    }


    // Sprečavanje višestrukog klika.

    submitButton.disabled = true;

    submitButton.textContent = "Slanje u toku...";


    formStatus.classList.remove("success");

    formStatus.textContent =
        "Vaša poruka se šalje. Molimo sačekajte.";


    try {

        // Slanje podataka putem EmailJS servisa.

        await emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            contactForm
        );


        // Poruka je uspešno poslata.

        formStatus.textContent =
            "Uspešno ste poslali poruku! Hvala što ste nas kontaktirali.";

        formStatus.classList.add("success");


        // Brisanje unetih podataka iz forme.

        contactForm.reset();


    } catch (error) {

        // Prikaz greške ako slanje nije uspelo.

        console.error("EMAILJS GREŠKA:", error);

        console.log("Status:", error.status);

        console.log("Detalji:", error.text);

        formStatus.textContent =
            "Poruka nije poslata. Proverite konzolu pregledača.";

    } finally {

        // Vraćanje dugmeta u početno stanje.

        submitButton.disabled = false;

        submitButton.innerHTML =
            'Pošalji poruku <span>↗</span>';

    }

});

/* =========================================
   11. AUTOMATSKA GODINA U PODNOŽJU
========================================= */

const yearElement = document.querySelector("#year");


if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   12. KRAJ JAVASCRIPT FAJLA
========================================= */