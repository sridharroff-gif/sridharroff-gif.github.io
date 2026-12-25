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
const gameScene = document.querySelector(".game-scene");
if (gameScene && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gameScene.addEventListener("pointermove", (event) => {
    const rect = gameScene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    gameScene.style.setProperty("--tilt-y", `${x * 12}deg`);
    gameScene.style.setProperty("--tilt-x", `${-y * 10}deg`);
  });
  gameScene.addEventListener("pointerleave", () => {
    gameScene.style.setProperty("--tilt-x", "0deg");
    gameScene.style.setProperty("--tilt-y", "0deg");
  });
}
