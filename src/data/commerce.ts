import settings from './commerce.json';
import lookbook from './lookbook';

interface ProductPrice {
  unitPriceMinor: number;
  available?: boolean;
}

export const currency = settings.currency;
const prices: Partial<Record<string, ProductPrice>> = settings.products;
const formatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency,
  currencyDisplay: 'narrowSymbol',
});

export function formatPrice(unitPriceMinor: number) {
  return formatter.format(unitPriceMinor / 100);
}

export const maxQuantity = 99;
const maxPrice = Math.floor(Number.MAX_SAFE_INTEGER / (maxQuantity * lookbook.pieces.length));
for (const [id, price] of Object.entries(prices)) {
  if (!lookbook.pieces.some(piece => piece.id === id)) {
    throw new Error(`commerce.json: unknown product ID "${id}".`);
  }
  if (!price || !Number.isSafeInteger(price.unitPriceMinor) ||
      price.unitPriceMinor < 0 || price.unitPriceMinor > maxPrice ||
      (price.available !== undefined && typeof price.available !== 'boolean')) {
    throw new Error(`commerce.json: provide a valid minor-unit price and optional availability for "${id}".`);
  }
}

export function productPrice(id: string) {
  return Object.hasOwn(prices, id) ? prices[id] : undefined;
}

export const bagProducts = lookbook.pieces.flatMap(piece => {
  const price = productPrice(piece.id);
  return price && price.available !== false ? [{ ...piece, unitPriceMinor: price.unitPriceMinor }] : [];
});
