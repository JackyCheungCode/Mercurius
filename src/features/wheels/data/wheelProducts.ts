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

export const wheelProducts: WheelProduct[] = [];

export function filterWheelProducts(
  products: WheelProduct[],
  filters: WheelFilters,
  query: string,
): WheelProduct[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return products.filter((product) => {
    const matchesFilters =
      (!filters.structure || product.structure === filters.structure) &&
      (!filters.style || product.style === filters.style) &&
      (!filters.application || product.application === filters.application) &&
      (!filters.visualFeatures || product.visualFeatures.includes(filters.visualFeatures)) &&
      (!filters.construction || product.construction === filters.construction);

    if (!matchesFilters) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      product.id,
      product.name,
      product.structure,
      product.style,
      product.application,
      product.construction,
      ...product.visualFeatures,
    ]
      .join(' ')
      .toLocaleLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}
