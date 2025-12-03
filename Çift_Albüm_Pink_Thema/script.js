// Scroll için animasyonlu geçiş
document.querySelector(".scroll-btn").addEventListener("click", function(e) {
  e.preventDefault();
  document.querySelector("#gallery").scrollIntoView({ behavior: "smooth" });
});

// Lightbox
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");
const prevBtn = document.querySelector(".lightbox .prev");
const nextBtn = document.querySelector(".lightbox .next");

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = "flex";
  lightboxImg.src = images[currentIndex].src;
}
function closeLightbox() { lightbox.style.display = "none"; }
function showNext() {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex].src;
}
function showPrev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
}
images.forEach((img, i) => img.addEventListener("click", () => openLightbox(i)));
closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") closeLightbox();
  }
});

// Guestbook
const form = document.getElementById("guestbook-form");
const messagesContainer = document.getElementById("messages");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  const div = document.createElement("div");
  div.classList.add("message");
  div.innerHTML = `<strong>${name}:</strong> ${message}`;
  messagesContainer.prepend(div);

  form.reset();
});
