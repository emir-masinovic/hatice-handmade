export interface Photo {
  src: string;
  alt: string;
  focus?: string;
  width: number;
  height: number;
}

export function imageKitUrl(source: string, width: number): string {
  const url = new URL(source);
  url.searchParams.set('tr', `w-${width},q-82`);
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
  return { width, height, atWidth: (size: number) => imageKitUrl(src, size) };
}
