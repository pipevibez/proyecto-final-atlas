document.addEventListener("DOMContentLoaded", () => {
  const toggler = document.querySelector(".alg-navbar__toggler");
  const collapseEl = document.getElementById("navbarMain");

  if (!toggler || !collapseEl) return;

  // Abrir / cerrar menú hamburguesa sin depender de Bootstrap JS
  toggler.addEventListener("click", () => {
    const isOpen = collapseEl.classList.contains("show");

    if (isOpen) {
      collapseEl.classList.remove("show");
      toggler.setAttribute("aria-expanded", "false");
    } else {
      collapseEl.classList.add("show");
      toggler.setAttribute("aria-expanded", "true");
    }
  });

  // Cerrar menú al tocar un link en mobile
  const navLinks = collapseEl.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      collapseEl.classList.remove("show");
      toggler.setAttribute("aria-expanded", "false");
    });
  });
});