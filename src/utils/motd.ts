// Códigos de formato de Minecraft (los § de toda la vida) y su traducción a
// lo que entiende server.properties. Lo usa /utilidades/generador-motd.

export const COLORES: Record<string, { nombre: string; hex: string }> = {
  "0": { nombre: "Negro", hex: "#000000" },
  "1": { nombre: "Azul oscuro", hex: "#0000AA" },
  "2": { nombre: "Verde oscuro", hex: "#00AA00" },
  "3": { nombre: "Cian oscuro", hex: "#00AAAA" },
  "4": { nombre: "Rojo oscuro", hex: "#AA0000" },
  "5": { nombre: "Morado", hex: "#AA00AA" },
  "6": { nombre: "Dorado", hex: "#FFAA00" },
  "7": { nombre: "Gris", hex: "#AAAAAA" },
  "8": { nombre: "Gris oscuro", hex: "#555555" },
  "9": { nombre: "Azul", hex: "#5555FF" },
  a: { nombre: "Verde", hex: "#55FF55" },
  b: { nombre: "Cian", hex: "#55FFFF" },
  c: { nombre: "Rojo", hex: "#FF5555" },
  d: { nombre: "Rosa", hex: "#FF55FF" },
  e: { nombre: "Amarillo", hex: "#FFFF55" },
  f: { nombre: "Blanco", hex: "#FFFFFF" },
};

export const FORMATOS: Record<string, string> = {
  l: "Negrita",
  o: "Cursiva",
  n: "Subrayado",
  m: "Tachado",
  k: "Ofuscado",
  r: "Reiniciar",
};

export interface Tramo {
  texto: string;
  color: string; // hex
  l: boolean;
  o: boolean;
  n: boolean;
  m: boolean;
  k: boolean;
}

// En la lista de servidores el MOTD sin color sale en gris.
const COLOR_INICIAL = COLORES["7"].hex;

const esCodigo = (c: string | undefined) =>
  c !== undefined && (c.toLowerCase() in COLORES || c.toLowerCase() in FORMATOS);

/**
 * Parte una línea en tramos con el mismo estilo. Acepta & y §. Igual que el
 * juego, un color quita los formatos que hubiera y &r vuelve al gris inicial.
 */
export function trocear(linea: string): Tramo[] {
  const tramos: Tramo[] = [];
  let estilo = { color: COLOR_INICIAL, l: false, o: false, n: false, m: false, k: false };
  let texto = "";

  const cerrar = () => {
    if (texto) tramos.push({ texto, ...estilo });
    texto = "";
  };

  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if ((c === "&" || c === "§") && esCodigo(linea[i + 1])) {
      cerrar();
      const codigo = linea[++i].toLowerCase();
      if (codigo in COLORES) {
        estilo = { color: COLORES[codigo].hex, l: false, o: false, n: false, m: false, k: false };
      } else if (codigo === "r") {
        estilo = { color: COLOR_INICIAL, l: false, o: false, n: false, m: false, k: false };
      } else {
        estilo = { ...estilo, [codigo]: true };
      }
      continue;
    }
    texto += c;
  }
  cerrar();
  return tramos;
}

/** Caracteres que se verán en la lista, sin contar los códigos. */
export const visibles = (linea: string) =>
  trocear(linea).reduce((n, t) => n + t.texto.length, 0);

/**
 * El valor para motd= en server.properties. Java lee ese archivo en
 * ISO-8859-1, así que un § o una ñ pegados tal cual salen como "Â§" o "Ã±"
 * en el juego. Todo lo que no es ASCII va como \uXXXX, que funciona siempre,
 * y el salto entre las dos líneas como \n.
 */
export function aServerProperties(linea1: string, linea2: string): string {
  const escapar = (s: string) =>
    s
      .replace(/[&§]([0-9a-fk-or])/gi, "§$1")
      .replace(/\\/g, "\\\\")
      .replace(/[^\x20-\x7e]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0"));

  const valor = linea2 ? `${escapar(linea1)}\\n${escapar(linea2)}` : escapar(linea1);
  // Properties se come los espacios del principio del valor; los de centrar
  // el MOTD a mano tienen que ir escapados.
  return valor.replace(/^ /, "\\ ");
}
