// Comprobación de src/utils/motd.ts. Se ejecuta con: node src/utils/motd.check.ts
import assert from "node:assert/strict";
import { aServerProperties, trocear, visibles } from "./motd.ts";

// Un color quita la negrita; & suelto se queda como texto.
const t = trocear("&6&lHola &aR&Z &rfin");
assert.deepEqual(
  t.map((x) => [x.texto, x.color, x.l]),
  [
    ["Hola ", "#FFAA00", true],
    ["R&Z ", "#55FF55", false],
    ["fin", "#AAAAAA", false],
  ],
);
assert.equal(visibles("&6&lHola &aR&Z &rfin"), 12);

// § escapado, ñ escapada, salto de línea y barra invertida.
assert.equal(aServerProperties("&aEspaña", "a\\b"), "\\u00A7aEspa\\u00F1a\\na\\\\b");
// Los espacios iniciales sobreviven a Properties.
assert.equal(aServerProperties("  Hola", ""), "\\  Hola");

console.log("motd ok");
