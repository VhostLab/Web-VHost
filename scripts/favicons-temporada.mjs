// Genera los favicons de temporada definidos en src/data/promos.ts: el isotipo
// decorado del tema (logos.icon, p. ej. con gorro de Papá Noel) o, si no tiene,
// el isotipo con su adorno pixel-art (sombrero de bruja, corazón…).
// Uso (Node 22.6+ por el import de .ts):
//   node --experimental-strip-types scripts/favicons-temporada.mjs
// Salida: public/favicon/temporada/<tema>-{96,180,192}.png
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { THEMES, ACCESSORIES } from "../src/data/promos.ts";

const BASE = "public/favicon/web-app-manifest-512x512.png";
const OUT = "public/favicon/temporada";
mkdirSync(OUT, { recursive: true });

// Rejilla pixel-art → SVG, ocupando `size` px de ancho y girado `deg` grados.
function accessorySvg({ grid, palette }, size, deg) {
  const w = grid[0].length;
  const h = grid.length;
  const px = size / w;
  const rects = grid.flatMap((row, y) =>
    [...row].flatMap((c, x) =>
      c === "." ? [] : [`<rect x="${x * px}" y="${y * px}" width="${px + 0.5}" height="${px + 0.5}" fill="${palette[c]}"/>`],
    ),
  );
  const side = Math.ceil(Math.hypot(size, h * px)) + 4;
  const off = (side - size) / 2;
  const offY = (side - h * px) / 2;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}" shape-rendering="crispEdges">` +
      `<g transform="rotate(${deg} ${side / 2} ${side / 2}) translate(${off} ${offY})">${rects.join("")}</g></svg>`,
  );
}

// Encaja una imagen en un cuadrado de 512 transparente.
const square = (input) =>
  sharp(input).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();

for (const [name, theme] of Object.entries(THEMES)) {
  if (theme.logos) {
    const canvas = await square(`public${theme.logos.icon}`);
    for (const size of [96, 180, 192]) await sharp(canvas).resize(size).png().toFile(`${OUT}/${name}-${size}.png`);
    console.log(`✔ ${name} (logo)`);
    continue;
  }
  if (!theme.accessory) continue;
  const acc = ACCESSORIES[theme.accessory];
  // Sobre el lienzo de 512: isotipo un poco reducido y bajado para dejar sitio al adorno.
  const iso = await sharp(BASE).resize(430).toBuffer();
  const deco = accessorySvg(acc, 230, -16);
  const canvas = await sharp({ create: { width: 512, height: 512, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: iso, left: 41, top: 70 },
      { input: deco, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
  for (const size of [96, 180, 192]) {
    await sharp(canvas).resize(size).png().toFile(`${OUT}/${name}-${size}.png`);
  }
  console.log(`✔ ${name}`);
}
