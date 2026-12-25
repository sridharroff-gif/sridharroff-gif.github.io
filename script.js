const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

// Subtle pointer-driven 3D tilt for the hero scene.
const aiScene = document.querySelector(".ai-scene");
if (aiScene && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  aiScene.addEventListener("pointermove", (event) => {
    const rect = aiScene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    aiScene.style.setProperty("--tilt-y", `${x * 12}deg`);
    aiScene.style.setProperty("--tilt-x", `${-y * 10}deg`);
  });
  aiScene.addEventListener("pointerleave", () => {
    aiScene.style.setProperty("--tilt-x", "0deg");
    aiScene.style.setProperty("--tilt-y", "0deg");
  });
}


// Lightweight pointer-driven 3D tilt for interactive cards.
const tiltCards = document.querySelectorAll(".skill-card, .project-card, .certificate-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(850px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(850px) rotateY(0deg) rotateX(0deg) translateY(0)";
    });
  });
}
