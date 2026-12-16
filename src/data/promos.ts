// src/data/promos.ts
// Temas de temporada de toda la web: banner final (CTAFinal), barra superior,
// partículas, adorno del logo y favicon, NPCs y detalles de tarjetas/botones.
// El tema se elige solo según la fecha del build; fuera de temporada, "default".
//
// Para forzar un tema (p. ej. probar Halloween en diciembre), pon FORCE_THEME.
// Para anunciar un cupón, rellena COUPON: desaparece solo en el navegador
// cuando pasa `until`, aunque no se vuelva a desplegar.

export type PromoTheme =
  | "default"
  | "navidad"
  | "sanvalentin"
  | "pascua"
  | "halloween"
  | "blackfriday";

export type DecoShape = "square" | "heart" | "egg" | "bat";

// Figuras pixel-art: cada "X" es un píxel del color de la figura (currentColor);
// "W" es un detalle blanco (las rayas del huevo pintado), ver SHAPE_PALETTE.
export const SHAPES: Record<DecoShape, string[]> = {
  square: ["X"],
  heart: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
  egg: [
    "...XX...",
    "..XXXX..",
    ".XXXXXX.",
    ".WWWWWW.",
    "XXXXXXXX",
    "XXXXXXXX",
    "WWWWWWWW",
    "XXXXXXXX",
    ".XXXXXX.",
    "..XXXX..",
  ],
  bat: ["XX.....XX", "XXX.X.XXX", "XXXXXXXXX", ".X.XXX.X.", "....X...."],
};

export const SHAPE_PALETTE = { W: "#ffffff" } as const;

// Adornos de varios colores para el logo y el favicon. Cada letra es un color.
export const ACCESSORIES = {
  witch: {
    palette: { K: "#2b1a3d", O: "#fc7c04" },
    grid: [
      "........KK....",
      ".......KKK....",
      "......KKKK....",
      "......KKKK....",
      ".....KKKKKK...",
      ".....OOOOOO...",
      "....KKKKKKKK..",
      "KKKKKKKKKKKKKK",
      ".KKKKKKKKKKKK.",
    ],
  },
  heart: {
    palette: { H: "#e64980", L: "#ffc9de" },
    grid: [".HH.HH.", "HLHHHHH", "HHHHHHH", ".HHHHH.", "..HHH..", "...H..."],
  },
  bunny: {
    palette: { W: "#ffffff", P: "#ffb3c7" },
    grid: [".WW....WW.", "WPPW..WPPW", "WPPW..WPPW", "WPPW..WPPW", "WPPW..WPPW", ".WW....WW.", "WWWWWWWWWW"],
  },
} as const;
export type Accessory = keyof typeof ACCESSORIES;

export interface Theme {
  title: string;
  highlight: string;
  text: string;
  bg: string;
  ink: string; // color del texto sobre bg
  pillBg: string;
  pillInk: string;
  rays: string; // color de los rayos de fondo
  deco: DecoShape;
  decoColors: string[];
  snow?: boolean;
  btnStripes?: [string, string]; // colores del borde decorativo: botón del banner, botones con borde y franja del menú
  edge?: "stripes" | "gradient"; // cómo se pintan: rayas de bastón de caramelo (por defecto) o degradado
  mascot: string; // NPC saludando, fondo transparente (banner final y /soporte)
  mascotSupport?: string; // NPC "pensando" de los banners de soporte de tienda
  mascotHeight?: string; // alto del NPC en el banner (por defecto 132%). Más si el lienzo lleva sitio extra arriba (orejas…)
  footerScene?: boolean; // paisaje nevado en pixel art (pinos y casitas) apoyado sobre el footer
  // Resto de la web (solo temas de temporada):
  bar?: string; // mensaje de la barra superior
  particles?: { shape: DecoShape; colors: string[]; rise?: boolean };
  accessory?: Accessory; // adorno pixel-art sobre el logo del header y el favicon
  // Logos ya decorados (sustituyen al adorno): header (blanco), footer (isotipo
  // naranja) e isotipo para el favicon. viewBox "566 203 1549 510": el logo de
  // siempre más 84 unidades arriba para el adorno.
  logos?: { header: string; footer: string; icon: string };
}

const NPC = "/images/VhostNPC.webp";

export const THEMES: Record<PromoTheme, Theme> = {
  default: {
    title: "¿Listo para",
    highlight: "comenzar",
    text: "Elige tu juego, confirma el pago y recibe los datos de acceso al panel en minutos. Desde 0,75 €/mes, sin permanencia y con soporte 24/7.",
    bg: "#fc7c04",
    ink: "#101010",
    pillBg: "#101010",
    pillInk: "#ffffff",
    rays: "rgba(255,255,255,.16)",
    deco: "square",
    decoColors: ["#101010", "#ffffff", "#ffb000"],
    mascot: NPC,
  },
  navidad: {
    title: "¿Listo para",
    highlight: "estas fiestas",
    text: "Monta tu servidor y juega estas navidades con tus amigos. Activo en minutos, desde 0,75 €/mes y con soporte 24/7.",
    bg: "#c62828",
    ink: "#ffffff",
    pillBg: "#ffffff",
    pillInk: "#c62828",
    rays: "rgba(255,255,255,.14)",
    deco: "square",
    decoColors: ["#ffffff", "#2e7d32", "#ffb000"],
    snow: true,
    footerScene: true,
    btnStripes: ["#e53935", "#ffffff"],
    mascot: "/images/promo/npc-navidad.webp",
    mascotSupport: "/images/promo/npc-soporte-navidad.webp",
    bar: "¡Felices fiestas! Monta tu servidor y juega estas navidades con tus amigos",
    particles: { shape: "square", colors: ["#ffffff"] },
    logos: {
      header: "/images/promo/logo-navidad-blanco.svg",
      footer: "/images/promo/logo-navidad-naranja.svg",
      icon: "/images/promo/isotipo-navidad.svg",
    },
  },
  sanvalentin: {
    title: "¿Listo para jugar",
    highlight: "en pareja",
    text: "Un servidor privado para dos (o para todo el grupo). Activo en minutos, desde 0,75 €/mes.",
    bg: "#e64980",
    ink: "#ffffff",
    pillBg: "#ffffff",
    pillInk: "#e64980",
    rays: "rgba(255,255,255,.12)",
    deco: "heart",
    decoColors: ["#ffffff", "#ffc9de", "#a61e4d"],
    mascot: "/images/promo/npc-sanvalentin.webp",
    mascotSupport: "/images/promo/npc-soporte-sanvalentin.webp",
    btnStripes: ["#ff8fab", "#c2255c"],
    edge: "gradient",
    bar: "San Valentín en VHost: un servidor para jugar en pareja (o con todo el grupo)",
    particles: { shape: "heart", colors: ["#ff8fab", "#ffc9de"], rise: true },
  },
  pascua: {
    title: "¿Listo para",
    highlight: "Semana Santa",
    text: "Aprovecha las vacaciones para montar ese servidor que tenías pendiente. Activo en minutos, desde 0,75 €/mes.",
    bg: "#63c7a1",
    ink: "#101010",
    pillBg: "#101010",
    pillInk: "#ffffff",
    rays: "rgba(255,255,255,.18)",
    deco: "egg",
    decoColors: ["#ffffff", "#ffd6e0", "#ffe08a", "#b8c0ff"],
    mascot: "/images/promo/npc-pascua.webp",
    mascotHeight: "152%", // lienzo 1024x1179: las orejas no encogen al personaje
    mascotSupport: "/images/promo/npc-soporte-pascua.webp",
    bar: "Semana Santa en VHost: aprovecha las vacaciones para montar tu servidor",
    particles: { shape: "egg", colors: ["#ff8fab", "#ffc61a", "#8f9cff", "#40c070"] },
    btnStripes: ["#ffe08a", "#b8c0ff"],
    edge: "gradient",
  },
  halloween: {
    title: "¿Listo para",
    highlight: "pasar miedo",
    text: "Mods de terror, noches eternas y tus amigos gritando en el Discord. Activo en minutos, desde 0,75 €/mes.",
    bg: "#2b1a3d",
    ink: "#ffffff",
    pillBg: "#fc7c04",
    pillInk: "#101010",
    rays: "rgba(252,124,4,.10)",
    deco: "bat",
    decoColors: ["#fc7c04", "#7ac943", "#101010"],
    mascot: NPC,
    btnStripes: ["#fc7c04", "#2b1a3d"],
    bar: "Halloween en VHost: servidores de miedo, activos en minutos",
    particles: { shape: "bat", colors: ["#fc7c04", "#9b6bd6"] },
    accessory: "witch",
  },
  blackfriday: {
    title: "¿Listo para el",
    highlight: "Black Friday",
    text: "El mejor momento del año para montar tu servidor. Activo en minutos y con soporte 24/7.",
    bg: "#181818",
    ink: "#ffffff",
    pillBg: "#fc7c04",
    pillInk: "#101010",
    rays: "rgba(252,124,4,.08)",
    deco: "square",
    decoColors: ["#fc7c04", "#ffffff", "#2a2a2a"],
    mascot: NPC,
    bar: "Black Friday en VHost: el mejor momento del año para montar tu servidor",
  },
};

/** Fondo CSS del borde decorativo del tema (null si no tiene).
 *  band = franja sobre el menú, btn = anillo de los botones con borde, cta = botón del banner. */
export function edgeBg(t: Theme, part: "band" | "btn" | "cta"): string | null {
  if (!t.btnStripes) return null;
  const [a, b] = t.btnStripes;
  if (t.edge === "gradient") {
    return part === "band"
      ? `linear-gradient(90deg,${a},${t.bg},${b},${t.bg},${a})`
      : `linear-gradient(135deg,${a},${t.bg} 45%,${b})`;
  }
  const w = { band: 8, btn: 6, cta: 7 }[part];
  return `repeating-linear-gradient(-45deg,${a} 0 ${w}px,${b} ${w}px ${w * 2}px)`;
}

/** null = automático por fecha. */
export const FORCE_THEME: PromoTheme | null = null;

/** Cupón opcional, mostrado en el texto y en el sello. Ejemplo:
 *  { code: "VHOSTNAVIDAD", discount: "20%", note: "1.er mes", until: "2026-12-31" } */
export const COUPON: { code: string; discount: string; note: string; until: string } | null = null;

// Domingo de Pascua (algoritmo de Meeus/Butcher, calendario gregoriano).
function easter(y: number): Date {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(y, month - 1, ((h + l - 7 * m + 114) % 31) + 1);
}

// Black Friday: el día siguiente al 4.º jueves de noviembre.
function blackFriday(y: number): Date {
  const firstThu = (4 - new Date(y, 10, 1).getDay() + 7) % 7 + 1;
  return new Date(y, 10, firstThu + 21 + 1);
}

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export function getTheme(now = new Date()): PromoTheme {
  if (FORCE_THEME) return FORCE_THEME;
  const y = now.getFullYear();
  const today = new Date(y, now.getMonth(), now.getDate());
  const inRange = (from: Date, to: Date) => today >= from && today <= to;

  if (inRange(new Date(y, 11, 1), new Date(y, 11, 31)) || inRange(new Date(y, 0, 1), new Date(y, 0, 6))) return "navidad";
  if (inRange(new Date(y, 1, 7), new Date(y, 1, 14))) return "sanvalentin";
  const e = easter(y);
  if (inRange(addDays(e, -7), addDays(e, 1))) return "pascua";
  if (inRange(new Date(y, 9, 20), new Date(y, 9, 31))) return "halloween";
  const bf = blackFriday(y);
  if (inRange(addDays(bf, -7), addDays(bf, 3))) return "blackfriday";
  return "default";
}
