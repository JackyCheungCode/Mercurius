import {
  PButton,
  PDivider,
  PFlyout,
  PHeading,
  PInputSearch,
  PSelect,
  PSelectOption,
  PCheckbox,
  PText,
} from '@porsche-design-system/components-react';
import { useMemo, useState } from 'react';
import {
  filterWheelProducts,
  wheelProducts,
  type WheelSortOption,
} from '../data/wheelProducts';
import {
  emptyWheelFilters,
  wheelTaxonomy,
  type WheelFilterKey,
  type WheelFilters,
} from '../data/wheelTaxonomy';

const filterGroups: { key: WheelFilterKey; label: string }[] = [
  { key: 'structure', label: 'Structure' },
  { key: 'style', label: 'Design Style' },
  { key: 'application', label: 'Application' },
  { key: 'visualFeatures', label: 'Visual Features' },
  { key: 'construction', label: 'Wheel Construction' },
];

const sortOptions: { value: WheelSortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];

export default function WheelProductCatalog() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<WheelFilters>(emptyWheelFilters);
  const [filters, setFilters] = useState<WheelFilters>(emptyWheelFilters);
  const [query, setQuery] = useState('');
  const [optionQuery, setOptionQuery] = useState('');
  const [sort, setSort] = useState<WheelSortOption>('recommended');

  const visibleProducts = useMemo(
    () => filterWheelProducts(wheelProducts, filters, query, sort),
    [filters, query, sort],
  );
  const draftVisibleProducts = useMemo(
    () => filterWheelProducts(wheelProducts, draftFilters, query, sort),
    [draftFilters, query, sort],
  );

  const selectedCount = Object.values(filters).reduce(
    (count, selected) => count + selected.length,
    0,
  );

  const openFilters = () => {
    setDraftFilters(filters);
    setFilterOpen(true);
  };

  const closeFilters = () => {
    setFilterOpen(false);
    setDraftFilters(filters);
    setOptionQuery('');
  };

  const applyFilters = () => {
    setFilters(draftFilters);
    setFilterOpen(false);
    setOptionQuery('');
  };

  const resetDraftFilters = () => setDraftFilters(emptyWheelFilters);

  const resetAllFilters = () => {
    setFilters(emptyWheelFilters);
    setDraftFilters(emptyWheelFilters);
    setQuery('');
    setOptionQuery('');
  };

  const toggleFilter = (key: WheelFilterKey, value: string, checked: boolean) => {
    setDraftFilters((current) => ({
      ...current,
      [key]: checked
        ? [...current[key], value]
        : current[key].filter((selected) => selected !== value),
    }));
  };

  const handleProductSearch = (event: CustomEvent) => {
    setQuery((event.target as HTMLInputElement).value);
  };

  const handleOptionSearch = (event: CustomEvent) => {
    setOptionQuery((event.target as HTMLInputElement).value);
  };

  const handleSortChange = (
    event: CustomEvent<{ value: string | number | null | undefined }>,
  ) => {
    setSort(String(event.detail.value ?? 'recommended') as WheelSortOption);
  };

  return (
    <main id="wheel-catalog">
      <header>
        <PText>MERCURIUS / WHEELS</PText>
        <PHeading tag="h1" size="2xl">
          Wheel Product Catalog
        </PHeading>
        <PText>
          Explore wheel designs by structure, style and application. Select a design
          first; configure manufacturing options separately.
        </PText>
      </header>

      <PDivider />

      <section aria-label="Product discovery controls">
        <div className="flex flex-wrap items-center justify-between gap-fluid-sm">
          <PButton
            type="button"
            variant="secondary"
            aria={{ 'aria-haspopup': 'dialog', 'aria-expanded': filterOpen }}
            onClick={openFilters}
          >
            Filter{selectedCount > 0 ? ` (${selectedCount})` : ''}
          </PButton>
          <PSelect
            name="wheel-sort"
            label="Sort"
            value={sort}
            onChange={handleSortChange}
          >
            {sortOptions.map((option) => (
              <PSelectOption key={option.value} value={option.value}>
                {option.label}
              </PSelectOption>
            ))}
          </PSelect>
        </div>
        <PText>{visibleProducts.length} products found</PText>
      </section>

      <PFlyout
        open={filterOpen}
        position="start"
        fullscreen={{ base: true, m: false }}
        footerBehavior="fixed"
        aria={{ 'aria-label': 'Filter wheel products' }}
        onDismiss={closeFilters}
      >
        <PHeading slot="header" tag="h2" size="xl">
          Filter
        </PHeading>

        <section aria-label="Filter search">
          <PInputSearch
            name="wheel-product-search"
            label="Search products"
            placeholder="Search by ID, name or design feature"
            value={query}
            clear
            indicator
            onInput={handleProductSearch}
          />
          <PInputSearch
            name="wheel-filter-search"
            label="Search filter options"
            placeholder="Find a filter option"
            value={optionQuery}
            clear
            onInput={handleOptionSearch}
          />
        </section>

        {filterGroups.map(({ key, label }) => {
          const options = wheelTaxonomy[key].filter((option) =>
            option.toLocaleLowerCase().includes(optionQuery.trim().toLocaleLowerCase()),
          );
          return (
            <section key={key} aria-label={label}>
              <PHeading tag="h3" size="lg">
                {label}
              </PHeading>
              {options.map((option) => (
                <PCheckbox
                  key={option}
                  name={`wheel-filter-${key}-${option}`}
                  label={option}
                  checked={draftFilters[key].includes(option)}
                  onChange={(event) =>
                    toggleFilter(key, option, (event.currentTarget as HTMLElement & { checked: boolean }).checked)
                  }
                />
              ))}
            </section>
          );
        })}

        <div slot="footer" className="flex flex-wrap items-center justify-between gap-fluid-sm">
          <PButton type="button" variant="secondary" onClick={resetDraftFilters}>
            Reset
          </PButton>
          <PButton type="button" onClick={applyFilters}>
            Show {draftVisibleProducts.length} results
          </PButton>
        </div>
      </PFlyout>

      <PDivider />

      <section aria-live="polite" aria-label="Wheel products">
        {visibleProducts.length === 0 ? (
          <>
            <PHeading tag="h2" size="lg">
              No published designs yet
            </PHeading>
            <PText>
              The category and filter system is ready. Approved wheel designs will
              appear here when product records are added to the catalog.
            </PText>
          </>
        ) : (
          visibleProducts.map((product) => (
            <article key={product.id}>
              <PHeading tag="h3" size="lg">
                {product.name}
              </PHeading>
              <PText>{product.id}</PText>
              <PText>
                {product.structure} · {product.style} · {product.application}
              </PText>
            </article>
          ))
        )}
      </section>

      {selectedCount > 0 && (
        <PButton type="button" variant="secondary" onClick={resetAllFilters}>
          Clear all filters
        </PButton>
      )}
    </main>
  );
}
