/* shutupqtz profile: vanilla JS, no dependencies */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Toast for placeholder links */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(el.dataset.placeholder);
    });
  });

  /* Avatar fallback if the remote image fails */
  const avatar = document.querySelector(".avatar");
  if (avatar) {
    avatar.addEventListener("error", () => avatar.classList.add("is-broken"));
  }

  /* Soft cursor glow (desktop with a fine pointer only) */
  const glow = document.querySelector(".cursor-glow");

  if (glow && finePointer && !reduceMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        glow.classList.add("on");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => glow.classList.remove("on"));

    const frame = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  }
})();
