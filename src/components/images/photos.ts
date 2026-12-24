interface PhotoCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Photo {
  src: string;
  alt: string;
  focus?: string;
  width: number;
  height: number;
  crop?: PhotoCrop;
  thumbnail?: {
    fit: string;
    position: string;
  };
}

export function imageKitUrl(source: string, width: number, crop?: PhotoCrop): string {
  const url = new URL(source);
  const resize = `w-${width},q-82`;
  url.searchParams.set('tr', crop
    ? `w-${crop.width},h-${crop.height},cm-extract,x-${crop.x},y-${crop.y}:${resize}`
    : resize);
  return url.href;
}

export function resolvePhoto(photo: Photo) {
  if (typeof photo?.src !== 'string' || typeof photo.alt !== 'string' || !photo.alt.trim()) {
    throw new Error('Every photograph needs a source (src) and a description (alt).');
  }
  const { width, height, src } = photo;
  if (!/^https:\/\/ik\.imagekit\.io\/haticehandmade\/[^\s?#]+$/.test(src)) {
    throw new Error('Use a public Hatice Handmade ImageKit URL for ' + src);
  }
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 2 || height < 2) {
    throw new Error('Set the original width and height for ' + src);
  }
  if (photo.focus !== undefined && (typeof photo.focus !== 'string' || !photo.focus.trim())) {
    throw new Error('Provide a crop position as text or omit focus for ' + src);
  }
  const { crop, thumbnail } = photo;
  if (crop !== undefined && (!crop || ![crop.x, crop.y, crop.width, crop.height].every(Number.isInteger)
    || crop.x < 0 || crop.y < 0 || crop.width < 2 || crop.height < 2
    || crop.x + crop.width > width || crop.y + crop.height > height)) {
    throw new Error('Provide an extraction rectangle inside the original dimensions for ' + src);
  }
  if (thumbnail !== undefined && (!thumbnail || !['contain', 'cover'].includes(thumbnail.fit)
    || !/^(?:100|[1-9]?\d)% (?:100|[1-9]?\d)%$/.test(thumbnail.position))) {
    throw new Error('Provide a thumbnail fit of cover or contain and two percentage coordinates for ' + src);
  }
  return { width, height, atWidth: (size: number) => imageKitUrl(src, size) };
}

export function photoSources(photo: Photo, useCrop = false) {
  resolvePhoto(photo);
  const crop = useCrop ? photo.crop : undefined;
  const { width, height } = crop ?? photo;
  const atWidth = (size: number) => imageKitUrl(photo.src, size, crop);
  const largest = Math.min(width, 2400);
  const widths = [160, 240, 320, 400, 640, 828, 1080, 1280, 1600, 1920].filter(size => size < largest);
  widths.push(largest);

  return {
    width,
    height,
    src: atWidth(widths.find(size => size >= Math.min(1080, largest))!),
    srcset: widths.map(size => `${atWidth(size)} ${size}w`).join(', '),
  };
}

export function collectionPrimarySizes(photo: Photo) {
  const { width, height } = photo.crop ?? photo;
  const ratio = width / height;
  return `(min-width: 48.0625rem) min(42vw, ${42 * ratio}rem), min(88vw, 25rem, ${32 * ratio}rem)`;
}
