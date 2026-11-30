import type { WheelFilters } from './wheelTaxonomy';

export interface WheelProduct {
  id: string;
  name: string;
  structure: string;
  style: string;
  application: string;
  visualFeatures: string[];
  construction: string;
}

export type WheelSortOption = 'recommended' | 'newest' | 'name-asc' | 'name-desc';

export const wheelProducts: WheelProduct[] = [];

export function filterWheelProducts(
  products: WheelProduct[],
  filters: WheelFilters,
  query: string,
  sort: WheelSortOption = 'recommended',
): WheelProduct[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filtered = products.filter((product) => {
    const matchesFilters = Object.entries(filters).every(([key, selected]) => {
      if (selected.length === 0) return true;
      const productValue = product[key as keyof WheelProduct];
      const values = Array.isArray(productValue) ? productValue : [productValue];
      return selected.some((value) => values.includes(value));
    });
    if (!matchesFilters) return false;
    if (!normalizedQuery) return true;
    const searchableText = [
      product.id, product.name, product.structure, product.style,
      product.application, product.construction, ...product.visualFeatures,
    ].join(' ').toLocaleLowerCase();
    return searchableText.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (sort === 'name-asc') return a.name.localeCompare(b.name);
    if (sort === 'name-desc') return b.name.localeCompare(a.name);
    return 0;
  });
}
