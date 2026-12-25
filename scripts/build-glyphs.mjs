/**
 * Transforme des mots arabes en tracés SVG, lettre par lettre et voyelle par voyelle.
 *
 * Pourquoi : dans une page web, isoler une lettre pour l'agrandir casse souvent
 * sa liaison avec les voisines. Ici HarfBuzz met le mot en forme en entier, puis on
 * garde le tracé de chaque signe : on peut animer une lettre sans déformer le mot.
 *
 * Usage : npm run glyphs
 */
import { readFile, writeFile } from "node:fs/promises";
import * as hb from "harfbuzzjs";

const WORDS = {
  kataba: "كَتَبَ",
  bataka: "بَتَكَ",
  kitab: "كِتَاب",
};

const isMark = (char) => /\p{M}/u.test(char);

const fontFile = await readFile("assets/fonts/ScheherazadeNew-Regular.ttf");
const fontBuffer = fontFile.buffer.slice(
  fontFile.byteOffset,
  fontFile.byteOffset + fontFile.byteLength,
);
const font = new hb.Font(new hb.Face(new hb.Blob(fontBuffer)));

/** Déplace un tracé HarfBuzz (y vers le haut) vers un repère SVG (y vers le bas). */
function place(path, dx, dy, bounds) {
  return path.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, command, args) => {
    const values = args.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    const placed = values.map((value, index) => {
      const isX = index % 2 === 0;
      const result = isX ? value + dx : -(value + dy);
      const [min, max] = isX ? ["minX", "maxX"] : ["minY", "maxY"];
      bounds[min] = Math.min(bounds[min], result);
      bounds[max] = Math.max(bounds[max], result);
      return Math.round(result);
    });
    return command + placed.join(" ");
  });
}

const emptyBounds = () => ({
  minX: Infinity,
  minY: Infinity,
  maxX: -Infinity,
  maxY: -Infinity,
});

function shapeWord(text) {
  const buffer = new hb.Buffer();
  buffer.addText(text);
  buffer.guessSegmentProperties();
  // Un groupe par caractère : les voyelles restent séparées de leur lettre.
  buffer.setClusterLevel(hb.ClusterLevel.MONOTONE_CHARACTERS);
  hb.shape(font, buffer);

  const infos = buffer.getGlyphInfos();
  const positions = buffer.getGlyphPositions();
  const wordBounds = emptyBounds();
  const parts = new Map();
  let penX = 0;

  infos.forEach((info, index) => {
    const { xAdvance, xOffset, yOffset } = positions[index];
    const bounds = emptyBounds();
    const d = place(
      font.glyphToPath(info.codepoint),
      penX + xOffset,
      yOffset,
      bounds,
    );
    penX += xAdvance;
    if (!d) return;

    const previous = parts.get(info.cluster);
    const merged = previous
      ? {
          d: previous.d + d,
          bounds: mergeBounds(previous.bounds, bounds),
        }
      : { d, bounds };
    parts.set(info.cluster, merged);
    Object.assign(wordBounds, mergeBounds(wordBounds, bounds));
  });

  let letterIndex = -1;
  const signs = [...text].map((char, cluster) => {
    if (!isMark(char)) letterIndex += 1;
    const part = parts.get(cluster);
    if (!part) throw new Error(`Aucun tracé pour ${char} dans ${text}`);
    const { minX, maxX, minY, maxY } = part.bounds;
    return {
      char,
      kind: isMark(char) ? "mark" : "letter",
      letterIndex,
      center: [Math.round((minX + maxX) / 2), Math.round((minY + maxY) / 2)],
      d: part.d,
    };
  });

  const margin = 160;
  const viewBox = [
    wordBounds.minX - margin,
    wordBounds.minY - margin,
    wordBounds.maxX - wordBounds.minX + margin * 2,
    wordBounds.maxY - wordBounds.minY + margin * 2,
  ].map(Math.round);

  return { text, viewBox, signs };
}

function mergeBounds(a, b) {
  return {
    minX: Math.min(a.minX, b.minX),
    minY: Math.min(a.minY, b.minY),
    maxX: Math.max(a.maxX, b.maxX),
    maxY: Math.max(a.maxY, b.maxY),
  };
}

for (const [name, text] of Object.entries(WORDS)) {
  const output = `src/content/glyphs/${name}.json`;
  await writeFile(output, JSON.stringify(shapeWord(text), null, 2) + "\n");
  console.log(`${text} → ${output}`);
}
