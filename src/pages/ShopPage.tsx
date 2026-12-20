import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Heart, SlidersHorizontal, X } from 'lucide-react';
import { JewelryImage } from '../components/JewelryImage';
import { useStore } from '../context/StoreContext';
import type { ProductCategory } from '../types';
import { formatPKR } from '../utils/format';

const ALL_CATEGORIES: ProductCategory[] = ['Necklaces', 'Rings', 'Earrings', 'Bracelets', 'Bridal'];
const ALL_METALS = ['22K Gold', '18K White Gold', 'Rose Gold', 'Platinum'];
const ALL_GEMSTONES = ['Diamond', 'Emerald', 'Ruby', 'Pearl'];
const ITEMS_PER_PAGE = 9;

export function ShopPage() {
  const {
    products,
    filters,
    setFilters,
    resetFilters,
    wishlist,
    toggleWishlist,
    openQuickView,
    navigate,
  } = useStore();

  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleArrayValue = <T extends string>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_CATEGORIES.forEach((cat) => {
      counts[cat] = products.filter((p) => p.category === cat).length;
    });
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();
    const result = products.filter((p) => {
      if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false;
      if (filters.metals.length > 0 && !filters.metals.includes(p.metal)) return false;
      if (filters.gemstones.length > 0 && !filters.gemstones.includes(p.gemstone)) return false;
      if (p.price > filters.maxPrice) return false;
      if (
        q &&
        !`${p.name} ${p.collection} ${p.category} ${p.metal} ${p.gemstone} ${p.sku}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') return [...result].sort((a, b) => a.price - b.price);
    if (filters.sortBy === 'price-desc') return [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const activeChips: { label: string; onRemove: () => void }[] = [
    ...filters.categories.map((cat) => ({
      label: cat,
      onRemove: () => {
        setFilters((prev) => ({ ...prev, categories: prev.categories.filter((c) => c !== cat) }));
        setCurrentPage(1);
      },
    })),
    ...filters.metals.map((metal) => ({
      label: metal,
      onRemove: () => {
        setFilters((prev) => ({ ...prev, metals: prev.metals.filter((m) => m !== metal) }));
        setCurrentPage(1);
      },
    })),
    ...filters.gemstones.map((gem) => ({
      label: gem,
      onRemove: () => {
        setFilters((prev) => ({ ...prev, gemstones: prev.gemstones.filter((g) => g !== gem) }));
        setCurrentPage(1);
      },
    })),
    ...(filters.searchQuery.trim()
      ? [
          {
            label: `"${filters.searchQuery.trim()}"`,
            onRemove: () => {
              setFilters((prev) => ({ ...prev, searchQuery: '' }));
              setCurrentPage(1);
            },
          },
        ]
      : []),
    ...(filters.maxPrice < 1000000
      ? [
          {
            label: `Up to ${formatPKR(filters.maxPrice)}`,
            onRemove: () => {
              setFilters((prev) => ({ ...prev, maxPrice: 1000000 }));
              setCurrentPage(1);
            },
          },
        ]
      : []),
  ];

  const filterSidebarContent = (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
        <span className="text-[13px] font-medium text-on-surface uppercase tracking-[0.06em]">
          Filter By
        </span>
        <button
          type="button"
          onClick={() => {
            resetFilters();
            setCurrentPage(1);
          }}
          className="text-[11px] font-medium text-primary hover:text-on-primary-fixed-variant transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Category */}
      <div className="space-y-3 border-b border-outline-variant/40 pb-6">
        <h2 className="text-[13px] font-medium text-on-surface">Category</h2>
        <div className="space-y-2.5">
          {ALL_CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => {
                  setFilters((prev) => ({
                    ...prev,
                    categories: toggleArrayValue(prev.categories, cat),
                  }));
                  setCurrentPage(1);
                }}
                className="w-4 h-4 rounded-xs border-outline text-secondary accent-secondary"
              />
              <span className="text-[14px] text-on-surface-variant group-hover:text-on-surface">
                {cat}
              </span>
              <span className="ml-auto text-[11px] text-outline tabular-nums">
                {categoryCounts[cat]}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Metal */}
      <div className="space-y-3 border-b border-outline-variant/40 pb-6">
        <h2 className="text-[13px] font-medium text-on-surface">Metal</h2>
        <div className="space-y-2.5">
          {ALL_METALS.map((metal) => (
            <label key={metal} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.metals.includes(metal)}
                onChange={() => {
                  setFilters((prev) => ({
                    ...prev,
                    metals: toggleArrayValue(prev.metals, metal),
                  }));
                  setCurrentPage(1);
                }}
                className="w-4 h-4 rounded-xs border-outline accent-secondary"
              />
              <span className="text-[14px] text-on-surface-variant group-hover:text-on-surface">
                {metal}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Gemstone */}
      <div className="space-y-3 border-b border-outline-variant/40 pb-6">
        <h2 className="text-[13px] font-medium text-on-surface">Gemstone</h2>
        <div className="space-y-2.5">
          {ALL_GEMSTONES.map((gem) => (
            <label key={gem} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.gemstones.includes(gem)}
                onChange={() => {
                  setFilters((prev) => ({
                    ...prev,
                    gemstones: toggleArrayValue(prev.gemstones, gem),
                  }));
                  setCurrentPage(1);
                }}
                className="w-4 h-4 rounded-xs border-outline accent-secondary"
              />
              <span className="text-[14px] text-on-surface-variant group-hover:text-on-surface">
                {gem}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-medium text-on-surface">Price Range (PKR)</h2>
          <span className="text-[11px] font-medium text-primary tabular-nums">
            {filters.maxPrice >= 1000000 ? 'All' : formatPKR(filters.maxPrice)}
          </span>
        </div>
        <div className="space-y-3">
          <input
            type="range"
            min={50000}
            max={1000000}
            step={25000}
            value={filters.maxPrice}
            onChange={(e) => {
              setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }));
              setCurrentPage(1);
            }}
            aria-label="Maximum price in PKR"
            className="bazaar-range"
          />
          <div className="flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
            <span>PKR 50,000</span>
            <span>PKR 1,000,000+</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 animate-fade-in">
      {/* Page Header */}
      <div className="pb-6 border-b border-outline-variant/60 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium text-primary uppercase tracking-[0.12em] mb-2">
              Atelier Curations
            </p>
            <h1 className="font-editorial text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-normal text-on-surface">
              Fine Jewelry Collection
            </h1>
          </div>
          <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md">
            Handcrafted heirlooms in 22K gold, platinum, and ethically sourced gemstones. Designed for quiet permanence.
          </p>
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-outline-variant rounded-lg text-[13px] font-medium text-on-surface bg-surface-container-lowest"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filter Pieces'}</span>
        </button>
        {mobileFiltersOpen && (
          <div className="mt-4 p-5 bg-surface-container-low border border-outline-variant/60 rounded-lg animate-fade-in">
            {filterSidebarContent}
          </div>
        )}
      </div>

      {/* 12-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 pr-4">{filterSidebarContent}</aside>

        {/* Main Product Area */}
        <section className="lg:col-span-9 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/60">
            <div className="flex flex-wrap items-center gap-2">
              {activeChips.length > 0 ? (
                <>
                  <span className="text-[11px] font-medium text-outline mr-1">Active:</span>
                  {activeChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-container-low border border-outline-variant/60 text-[11px] font-medium text-on-surface hover:border-primary transition-colors"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3 h-3 text-on-surface-variant" />
                    </button>
                  ))}
                </>
              ) : (
                <span className="text-[12px] text-on-surface-variant">
                  Showing entire atelier catalog
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 self-end sm:self-auto shrink-0">
              <span className="text-[11px] font-medium text-outline tabular-nums whitespace-nowrap">
                {filteredProducts.length} of {products.length} Pieces
              </span>
              <div className="relative">
                <select
                  aria-label="Sort products"
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value as 'featured' | 'price-asc' | 'price-desc',
                    }))
                  }
                  className="appearance-none bg-surface border border-outline-variant rounded-lg pl-3 pr-8 py-1.5 text-[13px] font-medium text-on-surface focus:outline-none focus:border-primary"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown className="w-4 h-4 text-on-surface-variant absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {paginatedProducts.length === 0 ? (
            <div className="py-20 text-center bg-surface-container-low border border-outline-variant/50 rounded-lg px-6">
              <p className="font-editorial text-[24px] text-on-surface mb-2">
                No pieces match your selection
              </p>
              <p className="text-[14px] text-on-surface-variant mb-6">
                Adjust your metal, gemstone, or price filters to explore more creations.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setCurrentPage(1);
                }}
                className="px-6 py-2.5 bg-on-surface text-surface text-[13px] font-medium rounded-lg hover:bg-secondary transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {paginatedProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <article key={product.id} className="group flex flex-col">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container-low border border-outline-variant/30 mb-4">
                      <button
                        type="button"
                        onClick={() => navigate('product', { productId: product.id })}
                        className="block w-full h-full"
                        aria-label={`View ${product.name}`}
                      >
                        <JewelryImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>

                      <button
                        type="button"
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                        onClick={() => toggleWishlist(product.id)}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-xs flex items-center justify-center transition-colors ${
                          isWishlisted
                            ? 'text-primary'
                            : 'text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        <Heart
                          className={`w-[18px] h-[18px] stroke-[1.6] ${
                            isWishlisted ? 'fill-primary' : ''
                          }`}
                        />
                      </button>

                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-secondary text-on-secondary text-[11px] font-medium">
                          {product.badge}
                        </span>
                      )}

                      <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          className="w-full py-2.5 rounded-lg bg-on-surface text-surface text-[13px] font-medium hover:bg-secondary transition-colors"
                        >
                          Quick View
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: product.id })}
                      className="text-left space-y-1"
                    >
                      <p className="text-[11px] font-medium text-outline tracking-[0.04em]">
                        {product.metal} · {product.gemstone}
                      </p>
                      <h3 className="font-editorial text-[21px] leading-[28px] font-medium text-on-surface group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[14px] text-on-surface-variant tabular-nums">
                        {formatPKR(product.price)}
                      </p>
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between pt-8 mt-8 border-t border-outline-variant/60"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-on-surface disabled:text-outline disabled:cursor-not-allowed hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-lg text-[13px] font-medium tabular-nums transition-colors ${
                      page === safePage
                        ? 'bg-on-surface text-surface'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-on-surface disabled:text-outline disabled:cursor-not-allowed hover:text-primary transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
