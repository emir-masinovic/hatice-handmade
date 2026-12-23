import collection from './collections.json';
import home from './home.json';
import { resolvePhoto, type Photo } from '../components/images/photos';

interface Piece {
  id: string;
  category: 'bags' | 'clothing';
  name: string;
  featured: boolean;
  editorial: { headline: string; emphasis: string; description: string };
  material?: string;
  detail?: string;
  primary: Photo & { view: string };
  supporting: Array<Photo & { view: string }>;
}

const { viewer } = collection;
if (!Array.isArray(collection.pieces) || !collection.pieces.length) {
  throw new Error('collections.json needs at least one piece.');
}

const pieces: Piece[] = collection.pieces.map(piece => {
  if (piece?.category !== 'bags' && piece?.category !== 'clothing') {
    throw new Error(`collections.json, ${piece?.id}: set category to bags or clothing.`);
  }
  return { ...piece, category: piece.category };
});
for (const key of ['open', 'previous', 'next', 'close', 'error'] as const) {
  if (typeof viewer?.[key] !== 'string' || !viewer[key].trim()) {
    throw new Error(`collections.json: provide text for viewer.${key}.`);
  }
}
const ids = new Set<string>();
const photos = new Map<string, { piece: Piece; photo: Photo }>();
for (const [index, piece] of pieces.entries()) {
  const entry = `collections.json, piece ${index + 1}`;
  if (typeof piece?.id !== 'string' || !/^[a-z0-9-]+$/.test(piece.id) ||
      piece.id === 'main' || ids.has(piece.id)) {
    throw new Error(`${entry}: use a unique lowercase id other than "main".`);
  }
  ids.add(piece.id);
  if (typeof piece.featured !== 'boolean') {
    throw new Error(`${entry}: featured must be true or false without quotes.`);
  }
  for (const field of ['headline', 'emphasis', 'description'] as const) {
    if (typeof piece.editorial?.[field] !== 'string' || !piece.editorial[field].trim()) {
      throw new Error(`${entry}: provide text for editorial.${field}.`);
    }
  }
  for (const field of ['name', 'material', 'detail'] as const) {
    const value = piece[field];
    if (field !== 'name' && value === undefined) continue;
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`${entry}: provide text for ${field}.`);
    }
  }
  if (!piece.primary || !Array.isArray(piece.supporting)) {
    throw new Error(`${entry}: supply a primary photograph and a supporting array.`);
  }
  for (const photo of [piece.primary, ...piece.supporting]) {
    if (typeof photo?.view !== 'string' || !photo.view.trim()) {
      throw new Error(`${entry}: each photo needs a view label.`);
    }
    resolvePhoto(photo);
    const file = photo.src.split('/').pop()!;
    if (!file || photos.has(file)) throw new Error(`${entry}: use a unique filename for ${photo.src}.`);
    photos.set(file, { piece, photo });
  }
}

// Refer to the same source and alt text from any page, independent of display order.
export function findPhoto(file: string) {
  const match = photos.get(file);
  if (!match) throw new Error(`Unknown photograph "${file}". Check collections.json.`);
  return match;
}

// A maker portrait can be supplied directly without adding it to a product.
export function aboutPhoto(image: string | Photo): Photo {
  return typeof image === 'string' ? findPhoto(image).photo : image;
}

if (!Array.isArray(home.carousel) || !home.carousel.length ||
    new Set(home.carousel).size !== home.carousel.length) {
  throw new Error('home.json needs a carousel array of unique photograph filenames.');
}

export const selected = pieces.filter(piece => piece.featured);
export const slides = home.carousel.map(findPhoto);
const collectionOrder = (['bags', 'clothing'] as const).flatMap(category =>
  pieces.filter(piece => piece.category === category)
);
export default { ...collection, pieces: collectionOrder };
