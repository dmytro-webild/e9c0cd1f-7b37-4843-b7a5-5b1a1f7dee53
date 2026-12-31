const GLYPHS: Record<string, [number, ...string[]]> = {
  A: [46, "M2 84 L26 14 L42 86", "M6 60 C20 54 36 52 52 50"],
  B: [44, "M8 14 L8 86", "M4 20 C42 8 46 44 10 48 C52 44 50 88 4 84"],
  C: [46, "M42 28 C32 8 4 20 4 52 C4 88 32 92 48 72"],
  D: [48, "M8 14 L8 86", "M2 20 C54 8 60 82 2 84"],
  E: [42, "M42 17 L10 19 L8 84 L44 81", "M9 50 L36 48"],
  F: [40, "M8 86 L10 19 L46 15", "M9 51 L36 48"],
  G: [48, "M42 28 C32 8 4 20 4 52 C4 88 38 90 42 57", "M24 58 L46 56 L43 88"],
  H: [48, "M8 16 L8 84", "M42 12 L42 88", "M0 54 C16 49 36 47 54 46"],
  I: [16, "M8 14 L8 86"],
  J: [32, "M26 14 L26 66 C26 90 6 92 2 72"],
  K: [44, "M8 14 L8 86", "M44 14 L10 54 L46 87"],
  L: [40, "M8 12 L8 84 L44 80"],
  M: [60, "M4 86 L10 16 L30 66 L50 14 L56 87"],
  N: [50, "M6 86 L8 16 L42 84 L44 12"],
  O: [50, "M28 16 C-4 14 -4 84 25 84 C56 84 54 18 20 17"],
  P: [40, "M8 14 L8 88", "M4 20 C46 6 50 54 9 53"],
  Q: [52, "M28 16 C-4 14 -4 84 25 84 C56 84 54 18 20 17", "M30 64 L52 90"],
  R: [44, "M8 14 L8 88", "M4 20 C46 6 50 54 9 53 L44 87"],
  S: [44, "M40 26 C32 8 4 14 8 34 C12 52 42 48 40 68 C38 92 10 90 3 72"],
  T: [48, "M24 16 L24 87", "M0 20 C18 15 36 14 50 14"],
  U: [48, "M6 14 L6 62 C6 92 42 90 42 60 L42 12"],
  V: [48, "M4 14 L24 86 L48 10"],
  W: [64, "M2 14 L16 86 L32 32 L46 86 L64 10"],
  X: [46, "M6 14 L42 86", "M46 12 L2 87"],
  Y: [46, "M4 14 L25 50", "M48 11 L14 89"],
  Z: [46, "M4 19 L42 16 L4 84 L48 81"],
};

const SMALL_WORDS = /^(and|of|the|for|de|do|da|la|le|et|und|y|e)$/i;

export default function monogram(name: string) {
  const all = name.normalize("NFD").replace(/\p{M}/gu, "").match(/[\p{L}\p{N}]+/gu) ?? [];
  const main = all.filter((word) => !SMALL_WORDS.test(word));
  const text = (main.length ? main : all).slice(0, 3).map((word) => [...word][0].toUpperCase()).join("");
  let x = 14;
  const letters = [...text].flatMap((letter) => {
    const glyph = GLYPHS[letter];
    if (!glyph) return [];
    const [width, ...strokes] = glyph;
    const at = x;
    x += width + 8;
    return [strokes.map((d) => ({ d, x: at }))];
  });
  return { text, strokes: letters.length === text.length ? letters.flat() : [], viewBox: `0 0 ${x + 4} 100` };
}
