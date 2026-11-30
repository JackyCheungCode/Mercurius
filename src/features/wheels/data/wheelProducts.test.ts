import { describe, expect, it } from 'vitest';
import { filterWheelProducts, type WheelProduct } from './wheelProducts';
import { emptyWheelFilters } from './wheelTaxonomy';

const products: WheelProduct[] = [
  {
    id: 'MC-MSH-001',
    name: 'Cross Mesh 001',
    structure: ['Mesh'],
    style: ['Classic'],
    application: 'Luxury & Executive',
    visualFeatures: ['Deep Concave', 'Deep Dish'],
    construction: 'Monoblock',
  },
  {
    id: 'MC-SPL-001',
    name: 'Y Split 001',
    structure: 'Split-Spoke',
    style: 'Sport',
    application: 'Street Performance',
    visualFeatures: ['Flat Face'],
    construction: 'Two-Piece',
  },
];

describe('filterWheelProducts', () => {
  it('returns all products when no filters are selected', () => {
    expect(filterWheelProducts(products, emptyWheelFilters, '')).toHaveLength(2);
  });

  it('combines category and feature filters using AND semantics', () => {
    const result = filterWheelProducts(
      products,
      {
        ...emptyWheelFilters,
        structure: 'Mesh',
        style: 'Classic',
        visualFeatures: ['Deep Dish'],
      },
      '',
    );

    expect(result.map((product) => product.id)).toEqual(['MC-MSH-001']);
  });

  it('searches product identity and descriptive attributes', () => {
    const result = filterWheelProducts(products, emptyWheelFilters, 'y split');

    expect(result.map((product) => product.id)).toEqual(['MC-SPL-001']);
  });

  it('returns no results for incompatible filters', () => {
    const result = filterWheelProducts(
      products,
      { ...emptyWheelFilters, structure: ['Mesh'], construction: ['Two-Piece'] },
      '',
    );

    expect(result).toHaveLength(0);
  });
});
