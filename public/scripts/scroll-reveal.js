// Animaciones de entrada al hacer scroll, automáticas para toda la web.
// Se animan solos: los títulos de sección (h2 + el párrafo que le sigue) y los
// hijos de cualquier grid dentro de <main>. Para otros elementos: data-reveal
// ("up" por defecto, "zoom", "left", "right"). Para excluir algo: data-no-reveal.
// Lo que ya se ve al cargar no se toca (sin parpadeos) y se respeta
// prefers-reduced-motion.

const FROM = {
  up: { translate: "0 28px" },
  left: { translate: "-40px 0" },
  right: { translate: "40px 0" },
  zoom: { scale: "0.94", translate: "0 16px" },
};
const TO = { up: { translate: "0 0" }, left: { translate: "0 0" }, right: { translate: "0 0" }, zoom: { scale: "1", translate: "0 0" } };

function collect() {
  const main = document.querySelector("main");
  const set = new Set();
  if (main) {
    const sections = [...main.querySelectorAll("section")].filter((s, i) => i > 0); // el hero no
    for (const s of sections) {
      s.querySelectorAll("h2").forEach((h) => {
        set.add(h);
        const p = h.nextElementSibling;
        if (p && p.tagName === "P") set.add(p);
      });
      s.querySelectorAll(".grid > *").forEach((el) => set.add(el));
    }
  }
  document.querySelectorAll("[data-reveal]").forEach((el) => set.add(el));
  // Fuera lo excluido y lo que ya está dentro de otro elemento animado.
  return [...set].filter(
    (el) =>
      !el.closest("[data-no-reveal]") &&
      ![...set].some((o) => o !== el && o.contains(el)) &&
      getComputedStyle(el).display !== "none"
  );
}

function init() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("animate" in Element.prototype)) return;

  const vh = innerHeight;
  const pending = collect().filter((el) => {
    if (el.dataset.revealed) return false;
    const r = el.getBoundingClientRect();
    return r.top > vh * 0.9; // lo que ya está en pantalla se queda como está
  });

  const io = new IntersectionObserver(
    (entries) => {
      const visibles = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      // Ya mostrados por otra vía (p. ej. un filtro animado): solo dejar de observarlos
      for (const el of visibles.filter((v) => v.dataset.revealed)) io.unobserve(el);
      visibles.splice(0, visibles.length, ...visibles.filter((v) => !v.dataset.revealed));
      // Escalonado entre los que entran a la vez (una fila de cards, título + párrafo...)
      visibles
        .sort((a, b) => {
          const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        })
        .forEach((el, i) => {
          io.unobserve(el);
          const kind = FROM[el.dataset.reveal] ? el.dataset.reveal : "up";
          el.classList.remove("rv-pending");
          el.dataset.revealed = "1";
          el.animate(
            [{ opacity: 0, ...FROM[kind] }, { opacity: 1, ...TO[kind] }],
            { duration: kind === "zoom" ? 750 : 650, delay: Math.min(i, 6) * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
          );
        });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  pending.forEach((el) => {
    el.classList.add("rv-pending");
    io.observe(el);
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
