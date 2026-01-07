const app = document.getElementById("app");

/* ---------- ROUTES ---------- */
const routes = {
  "/": `
    <h1>Home</h1>
    <p>Welcome to my SPA application 🚀</p>
  `,
  "/about": `
    <h1>About</h1>
    <p>This is a simple SPA built with pure JavaScript.</p>
  `,
  "/gallery": `
    <h1>Gallery</h1>
    <div class="gallery" id="gallery"></div>
  `,
  "/contact": `
    <h1>Contact</h1>
    <form id="contactForm">
      <input type="text" id="name" placeholder="Name" required />
      <input type="email" id="email" placeholder="Email" required />
      <textarea id="message" placeholder="Message" required></textarea>
      <label>
        <input type="checkbox" id="captcha" /> I'm not a robot
      </label>
      <br><br>
      <button type="submit">Send</button>
    </form>
  `
};

/* ---------- ROUTER ---------- */
function router() {
  const path = location.hash.replace("#", "") || "/";
  app.innerHTML = routes[path] || "<h1>404</h1>";

  if (path === "/gallery") loadGallery();
  if (path === "/contact") initForm();
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);

/* ---------- LAZY LOADING ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.src = entry.target.dataset.src;
      observer.unobserve(entry.target);
    }
  });
});

/* ---------- GALLERY ---------- */
function loadGallery() {
  const gallery = document.getElementById("gallery");

  for (let i = 1; i <= 9; i++) {
    const img = document.createElement("img");
    img.dataset.src = `images/${i}.jpg`;
    img.loading = "lazy";

    observer.observe(img);
    img.addEventListener("click", () => openModal(img.src));

    gallery.appendChild(img);
  }
}

/* ---------- MODAL ---------- */
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

function openModal(src) {
  modalImage.src = src;
  modal.classList.remove("hidden");
}

closeModal.onclick = () => modal.classList.add("hidden");
modal.onclick = e => {
  if (e.target === modal) modal.classList.add("hidden");
};

/* ---------- FORM ---------- */
function initForm() {
  const form = document.getElementById("contactForm");
  const captcha = document.getElementById("captcha");

  form.addEventListener("submit", e => {
    e.preventDefault();

    if (!captcha.checked) {
      alert("Confirm reCAPTCHA!");
      return;
    }

    alert("Form sent ✅");
    form.reset();
  });
}
