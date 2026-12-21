import lookbook from './collections.json';

const { pieces } = lookbook;
if (!pieces.length) throw new Error('Keep at least one piece in collections.json.');

const ids = new Set<string>();
for (const piece of pieces) {
  if (!/^[a-z0-9-]+$/.test(piece.id) || ids.has(piece.id)) {
    throw new Error(`Use a unique lowercase id for "${piece.name}" in collections.json.`);
  }
  ids.add(piece.id);
}

export const selected = pieces.filter(piece => piece.featured);
export const slides = selected.length ? selected : pieces.slice(0, 1);
export default lookbook;
