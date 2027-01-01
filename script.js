// Proizvode menjate ili dodajete u ovoj listi.
const products = [
  {name:"Domaći beli hleb",price:120,category:"hleb",label:"Hleb",description:"Mekana sredina i zlatna, hrskava korica.",image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80"},
  {name:"Integralni hleb",price:180,category:"hleb",label:"Hleb",description:"Pun ukus pažljivo odabranih žitarica.",image:"https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=700&q=80"},
  {name:"Kroasan sa puterom",price:160,category:"pecivo",label:"Pecivo",description:"Nežni slojevi i miris pravog putera.",image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80"},
  {name:"Čokoladni kroasan",price:190,category:"slatko",label:"Slatki program",description:"Hrskavo testo sa bogatim čokoladnim punjenjem.",image:"https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=700&q=80"},
  {name:"Burek sa sirom",price:220,category:"specijaliteti",label:"Specijaliteti",description:"Slojevi tankog testa i sočan, kremast nadev.",image:"https://images.unsplash.com/photo-1600628422019-8b9b6e4a6f3c?auto=format&fit=crop&w=700&q=80"},
  {name:"Pica-pecivo",price:150,category:"pecivo",label:"Pecivo",description:"Omiljeni ukusi pice u mekanom pecivu.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"},
  {name:"Domaće kiflice",price:140,category:"pecivo",label:"Pecivo",description:"Mekane, mirisne i idealne za svaki deo dana.",image:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=80"},
  {name:"Čokoladni kolač",price:250,category:"slatko",label:"Slatki program",description:"Pun, nežan čokoladni ukus za slatku pauzu.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"}
];

const productGrid = document.querySelector("#product-grid");
function renderProducts(category = "sve") {
  const visible = category === "sve" ? products : products.filter(product => product.category === category);
  productGrid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.label}</span>
      </div>
      <div class="product-meta"><h3>${product.name}</h3><span class="product-price">${product.price} RSD</span></div>
      <p class="product-description">${product.description}</p>
    </article>`).join("");
}
renderProducts();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderProducts(button.dataset.filter);
  });
});

// Mobilna navigacija.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Otvori meni");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  const opening = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(opening));
  menuToggle.setAttribute("aria-label", opening ? "Zatvori meni" : "Otvori meni");
  navLinks.classList.toggle("open", opening);
  document.body.classList.toggle("menu-open", opening);
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

// Pojavljivanje elemenata pri skrolovanju.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:  0.12});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Galerija — uvećani prikaz i kretanje kroz fotografije.
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
let galleryIndex = 0;
function showGalleryImage(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[galleryIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}
galleryItems.forEach((item, index) => item.addEventListener("click", () => {
  showGalleryImage(index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lightbox-close").focus();
}));
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showGalleryImage(galleryIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showGalleryImage(galleryIndex + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
});

// Kontakt forma: validacija u pregledaču. Za stvarno slanje potreban je backend/usluga za forme.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  formStatus.classList.remove("success");
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Proverite označena polja i pokušajte ponovo.";
    return;
  }
  formStatus.textContent = "Hvala na poruci! Forma je proverena, ali slanje još nije povezano. Povežite serversku uslugu da biste primali poruke.";
  formStatus.classList.add("success");
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
