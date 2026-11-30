/* =========================================================
   Estética Alagón — Interacción y animaciones
   ========================================================= */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Navbar: fondo al hacer scroll ---------- */
  const nav = document.getElementById("navbar");
  const onScrollNav = () => {
    if (window.scrollY > 24) {
      nav.classList.add("nav-scrolled", "bg-white/85", "shadow-sm", "backdrop-blur-md");
    } else {
      nav.classList.remove("nav-scrolled", "bg-white/85", "shadow-sm", "backdrop-blur-md");
    }
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Menú móvil ---------- */
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobile-menu");
  const toggleMenu = (open) => {
    const isOpen = open ?? mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", !isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleMenu());
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => toggleMenu(false))
  );

  /* ---------- Scroll reveal con IntersectionObserver ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Resaltar enlace activo del nav ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!prefersReduced && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === "#" + id)
            );
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Respaldo elegante si una imagen no carga ---------- */
  const placeholder = (w, h, label) =>
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>` +
      `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
      `<stop offset='0' stop-color='#E9C4CE'/><stop offset='1' stop-color='#CBBCE0'/>` +
      `</linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/>` +
      `<text x='50%' y='50%' fill='#ffffff' font-family='sans-serif' ` +
      `font-size='${Math.max(14, Math.round(w / 16))}' text-anchor='middle' ` +
      `dominant-baseline='middle' opacity='.9'>${label || "Foto"}</text></svg>`
    );
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function handle() {
      const r = img.getBoundingClientRect();
      const w = Math.max(120, Math.round(r.width) || 400);
      const h = Math.max(120, Math.round(r.height) || 300);
      img.removeEventListener("error", handle);
      img.src = placeholder(w, h, img.alt || "Foto");
    });
  });

  /* ---------- Año dinámico en el footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Parallax muy sutil de los blobs (solo escritorio) ---------- */
  if (!prefersReduced && window.matchMedia("(pointer:fine)").matches) {
    const blobs = document.querySelectorAll(".blob");
    let ticking = false;
    window.addEventListener("mousemove", (e) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        blobs.forEach((b, i) => {
          const depth = (i + 1) * 6;
          b.style.marginLeft = x * depth + "px";
          b.style.marginTop = y * depth + "px";
        });
        ticking = false;
      });
    }, { passive: true });
  }
})();
