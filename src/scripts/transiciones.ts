// Transiciones suaves al cambiar el contenido de una zona de la página
// (filtros de /juegos, selector de gama de las tiendas). Sin librerías:
// Web Animations API + la técnica FLIP. Con prefers-reduced-motion se aplica
// el cambio sin animar.
//
// Se animan las propiedades sueltas `translate`/`scale` (no `transform`) para no
// pisar los transform de Tailwind de los hovers.

const EASE = "cubic-bezier(.22,1,.36,1)";
const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const visible = (el: HTMLElement) => !el.classList.contains("hidden");

/** Lo que ya ha hecho la animación de scroll no debe repetirse después de un cambio. */
function marcarRevelado(el: HTMLElement) {
    if (el.classList.contains("rv-pending")) {
        el.classList.remove("rv-pending");
        el.dataset.revealed = "1";
    }
}

/**
 * Anima la altura de `el` desde `desde` hasta la que tiene ahora, para que lo
 * que hay debajo se desplace suave en vez de pegar un salto.
 */
function animarAltura(el: HTMLElement, desde: number, duracion = 450) {
    const hasta = el.getBoundingClientRect().height;
    if (Math.abs(hasta - desde) < 1) return;
    el.style.overflow = "clip";
    el.style.setProperty("overflow-clip-margin", "24px"); // que no se corten sombras ni el hover
    const anim = el.animate([{ height: `${desde}px` }, { height: `${hasta}px` }], { duration: duracion, easing: EASE });
    anim.onfinish = anim.oncancel = () => {
        el.style.overflow = "";
        el.style.removeProperty("overflow-clip-margin");
    };
}

/**
 * Filtrado con FLIP. `aplicar` debe ocultar/mostrar los `items` con la clase
 * `hidden`. Los que siguen se deslizan a su sitio nuevo, los que se van se
 * desvanecen donde estaban y los nuevos aparecen escalonados.
 */
export function filtrarConAnimacion(contenedor: HTMLElement, items: HTMLElement[], aplicar: () => void) {
    // Copias de una llamada anterior que aún se estuvieran desvaneciendo
    contenedor.querySelectorAll(":scope > [data-fantasma]").forEach((f) => f.remove());
    items = items.filter((el) => !el.dataset.fantasma);

    if (reducido()) return aplicar();

    // FIRST: posiciones actuales (incluida la animación en curso, si la hay)
    const caja0 = contenedor.getBoundingClientRect();
    const antes = new Map(items.filter(visible).map((el) => [el, el.getBoundingClientRect()]));
    // Opacidad/escala a mitad de una animación anterior: se sigue desde ahí, sin saltos
    const estado = new Map(
        [...antes.keys()].map((el) => {
            const cs = getComputedStyle(el);
            return [el, { opacity: cs.opacity, scale: cs.scale === "none" ? "1" : cs.scale }];
        })
    );

    // Cortar lo que estuviera a medias y quitar de enmedio los que se iban
    contenedor.getAnimations().forEach((a) => a.cancel());
    for (const el of items) {
        el.getAnimations().forEach((a) => a.cancel());
        if (el.dataset.saliendo) terminarSalida(el);
        marcarRevelado(el);
    }

    aplicar();

    // LAST
    const caja1 = contenedor.getBoundingClientRect();
    const despues = items.filter(visible);
    let nuevos = 0;

    for (const el of despues) {
        const r0 = antes.get(el);
        const r1 = el.getBoundingClientRect();
        const dy0 = r0 ? r0.top - caja0.top - (r1.top - caja1.top) : 0;
        if (r0 && Math.abs(dy0) > r1.height * 1.5) {
            // Salto largo (más de una fila): deslizarla la haría cruzar por encima de
            // otras cards. Una copia se desvanece donde estaba y ella aparece en su sitio.
            desvanecerCopia(contenedor, el, r0, caja0, estado.get(el)!.opacity);
            el.animate(
                [{ opacity: 0, scale: "0.92", translate: "0 14px" }, { opacity: 1, scale: "1", translate: "0 0" }],
                { duration: 420, delay: 90 + Math.min(nuevos++, 10) * 35, easing: EASE, fill: "backwards" }
            );
        } else if (r0) {
            // INVERT + PLAY: se desliza desde donde estaba
            const dx = r0.left - r1.left;
            const dy = dy0;
            const { opacity, scale } = estado.get(el)!;
            if (dx || dy || opacity !== "1" || scale !== "1") {
                el.animate(
                    [{ translate: `${dx}px ${dy}px`, opacity, scale }, { translate: "0 0", opacity: 1, scale: "1" }],
                    { duration: 500, easing: EASE }
                );
            }
        } else {
            el.animate(
                [{ opacity: 0, scale: "0.92", translate: "0 14px" }, { opacity: 1, scale: "1", translate: "0 0" }],
                { duration: 420, delay: 90 + Math.min(nuevos++, 10) * 35, easing: EASE, fill: "backwards" }
            );
        }
    }

    // Los que se van: fuera del flujo, en su sitio de antes, y se desvanecen
    for (const [el, r0] of antes) {
        if (despues.includes(el)) continue;
        el.dataset.saliendo = "1";
        el.classList.remove("hidden");
        Object.assign(el.style, {
            position: "absolute",
            left: `${r0.left - caja0.left}px`,
            top: `${r0.top - caja0.top}px`,
            width: `${r0.width}px`,
            height: `${r0.height}px`,
            margin: "0",
            pointerEvents: "none",
        });
        el.animate([{ opacity: 1, scale: "1" }, { opacity: 0, scale: "0.9" }], {
            duration: 220,
            easing: "ease-in",
            fill: "forwards",
        }).onfinish = () => terminarSalida(el);
    }

    animarAltura(contenedor, caja0.height);
}

function desvanecerCopia(contenedor: HTMLElement, el: HTMLElement, r0: DOMRect, caja0: DOMRect, opacidad: string) {
    const copia = el.cloneNode(true) as HTMLElement;
    copia.dataset.fantasma = "1";
    copia.setAttribute("aria-hidden", "true");
    copia.setAttribute("tabindex", "-1");
    copia.removeAttribute("id");
    Object.assign(copia.style, {
        position: "absolute",
        left: `${r0.left - caja0.left}px`,
        top: `${r0.top - caja0.top}px`,
        width: `${r0.width}px`,
        height: `${r0.height}px`,
        margin: "0",
        pointerEvents: "none",
    });
    contenedor.appendChild(copia);
    copia.animate([{ opacity: opacidad, scale: "1" }, { opacity: 0, scale: "0.9" }], {
        duration: 220,
        easing: "ease-in",
        fill: "forwards",
    }).onfinish = () => copia.remove();
}

function terminarSalida(el: HTMLElement) {
    el.getAnimations().forEach((a) => a.cancel());
    el.classList.add("hidden");
    delete el.dataset.saliendo;
    for (const p of ["position", "left", "top", "width", "height", "margin", "pointerEvents"] as const) el.style[p] = "";
}

let turno = 0;

/**
 * Muestra `entrante` y oculta el resto de `bloques` (pestañas de gama): el que
 * se va se desvanece, la altura de `envoltorio` pasa suave de uno a otro y las
 * `tarjetas` del nuevo entran escalonadas. Con clics rápidos manda el último.
 */
export async function cambiarBloque(envoltorio: HTMLElement, bloques: HTMLElement[], entrante: HTMLElement, tarjetas = ".plan-card") {
    const mio = ++turno;
    const otros = bloques.filter((b) => b !== entrante);
    const ocultarOtros = () =>
        otros.forEach((b) => {
            b.getAnimations().forEach((a) => a.cancel());
            b.classList.add("hidden");
        });

    if (reducido()) {
        ocultarOtros();
        entrante.classList.remove("hidden");
        return;
    }

    const h0 = envoltorio.getBoundingClientRect().height;
    envoltorio.getAnimations().forEach((a) => a.cancel());

    const saliente = otros.find(visible);
    if (saliente) {
        const fuera = saliente.animate(
            [{ opacity: getComputedStyle(saliente).opacity, translate: "0 0" }, { opacity: 0, translate: "0 -10px" }],
            { duration: 170, easing: "ease-in", fill: "forwards" }
        );
        await fuera.finished.catch(() => {});
        if (mio !== turno) return; // otro clic mientras tanto: lo resuelve la llamada nueva
    }

    ocultarOtros();
    entrante.getAnimations().forEach((a) => a.cancel());
    entrante.classList.remove("hidden");
    entrante.querySelectorAll<HTMLElement>("*").forEach(marcarRevelado);
    marcarRevelado(entrante);
    animarAltura(envoltorio, h0, 500);

    entrante.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });
    entrante.querySelectorAll<HTMLElement>(tarjetas).forEach((card, i) => {
        card.animate(
            [{ opacity: 0, translate: "0 24px", scale: "0.95" }, { opacity: 1, translate: "0 0", scale: "1" }],
            { duration: 480, delay: i * 55, easing: EASE, fill: "backwards" }
        );
    });
}
