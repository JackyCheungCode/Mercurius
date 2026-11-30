import {
  PButton,
  PDivider,
  PHeading,
  PInputSearch,
  PSelect,
  PSelectOption,
  PText,
} from '@porsche-design-system/components-react';
import { useMemo, useState } from 'react';
import { filterWheelProducts, wheelProducts } from '../data/wheelProducts';
import {
  emptyWheelFilters,
  wheelTaxonomy,
  type WheelFilterKey,
  type WheelFilters,
} from '../data/wheelTaxonomy';

type MainMenu = 'all' | 'structure' | 'style' | 'application';

const mainMenus: { id: MainMenu; label: string }[] = [
  { id: 'all', label: 'All Wheels' },
  { id: 'structure', label: 'Structure' },
  { id: 'style', label: 'Design Style' },
  { id: 'application', label: 'Application' },
];

const menuFilterKey: Partial<Record<MainMenu, WheelFilterKey>> = {
  structure: 'structure',
  style: 'style',
  application: 'application',
};

const filterLabels: { key: WheelFilterKey; label: string }[] = [
  { key: 'structure', label: 'Structure' },
  { key: 'style', label: 'Design Style' },
  { key: 'application', label: 'Application' },
  { key: 'visualFeatures', label: 'Visual Features' },
  { key: 'construction', label: 'Wheel Construction' },
];

export default function WheelProductCatalog() {
  const [activeMenu, setActiveMenu] = useState<MainMenu>('all');
  const [filters, setFilters] = useState<WheelFilters>(emptyWheelFilters);
  const [query, setQuery] = useState('');

  const visibleProducts = useMemo(
    () => filterWheelProducts(wheelProducts, filters, query),
    [filters, query],
  );

  const activeFilterKey = menuFilterKey[activeMenu];
  const menuOptions = activeFilterKey ? wheelTaxonomy[activeFilterKey] : [];

  const updateFilter = (key: WheelFilterKey, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const handleSearchInput = (event: CustomEvent) => {
    setQuery((event.target as HTMLInputElement).value);
  };

  const handleSelectChange =
    (key: WheelFilterKey) =>
    (event: CustomEvent<{ value: string | number | null | undefined }>) => {
      updateFilter(key, String(event.detail.value ?? ''));
    };

  const resetFilters = () => {
    setFilters(emptyWheelFilters);
    setQuery('');
    setActiveMenu('all');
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

      <nav aria-label="Wheel product categories">
        {mainMenus.map((menu) => (
          <PButton
            key={menu.id}
            type="button"
            variant={activeMenu === menu.id ? 'primary' : 'secondary'}
            aria-pressed={activeMenu === menu.id}
            onClick={() => setActiveMenu(menu.id)}
          >
            {menu.label}
          </PButton>
        ))}
      </nav>

      {activeFilterKey && (
        <section aria-label={`${mainMenus.find((menu) => menu.id === activeMenu)?.label} categories`}>
          <PHeading tag="h2" size="lg">
            Browse {mainMenus.find((menu) => menu.id === activeMenu)?.label}
          </PHeading>
          {menuOptions.map((option) => (
            <PButton
              key={option}
              type="button"
              variant={filters[activeFilterKey] === option ? 'primary' : 'secondary'}
              aria-pressed={filters[activeFilterKey] === option}
              onClick={() => updateFilter(activeFilterKey, filters[activeFilterKey] === option ? '' : option)}
            >
              {option}
            </PButton>
          ))}
        </section>
      )}

      <PDivider />

      <section aria-labelledby="filter-heading">
        <PHeading tag="h2" size="lg" id="filter-heading">
          Find Your Wheels
        </PHeading>
        <PInputSearch
          name="wheel-search"
          label="Search products"
          placeholder="Search by product ID, name or design feature"
          value={query}
          clear
          indicator
          onInput={handleSearchInput}
        />

        {filterLabels.map(({ key, label }) => (
          <PSelect
            key={key}
            name={`wheel-filter-${key}`}
            label={label}
            value={filters[key]}
            filter
            onChange={handleSelectChange(key)}
          >
            <PSelectOption value="">All {label.toLocaleLowerCase()}</PSelectOption>
            {wheelTaxonomy[key].map((option) => (
              <PSelectOption key={option} value={option}>
                {option}
              </PSelectOption>
            ))}
          </PSelect>
        ))}

        <PText>{visibleProducts.length} products found</PText>
        <PButton type="button" variant="secondary" onClick={resetFilters}>
          Reset filters
        </PButton>
      </section>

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
    </main>
  );
}
