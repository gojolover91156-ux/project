(() => {
  const year = document.getElementById("year");
  const dialog = document.getElementById("links-dialog");
  const openButton = document.getElementById("open-links");
  const closeButton = document.getElementById("close-links");
  const toast = document.getElementById("toast");
  const cursorGlow = document.querySelector(".cursor-glow");
  let toastTimer;

  year.textContent = new Date().getFullYear();

  openButton.addEventListener("click", () => {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  });

  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(link.dataset.placeholder || "This link is coming soon.");
    });
  });

  if (window.matchMedia("(pointer: fine)").matches && cursorGlow) {
    window.addEventListener("pointermove", (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }
})();
