import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Filter,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory } from '../types';
import { useJourney } from '../context/JourneyContext';
import { ProductImage } from './ProductImage';

export const MyProductsView: React.FC = () => {
  const {
    catalogue,
    dataset,
    openProductDetail,
    startOnboarding,
    setIsImportModalOpen,
    removeImportedProduct,
  } = useJourney();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [selectedConcern, setSelectedConcern] = useState<string>('All');
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  const allConcerns = useMemo(() => {
    const set = new Set<string>();
    catalogue.forEach((p) => p.concerns.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [catalogue]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogue.filter((p) => {
      if (onlyFeatured && !p.featured) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedConcern !== 'All' && !p.concerns.includes(selectedConcern)) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.shortName} ${p.category} ${p.productType} ${p.summary} ${(p.keyActives ?? []).join(' ')} ${p.concerns.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [catalogue, searchQuery, selectedCategory, selectedConcern, onlyFeatured]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedConcern('All');
    setOnlyFeatured(false);
  };

  return (
    <div className="space-y-6">
      {/* Discovery Header + Search + Import CTA */}
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#347DB7]">
              Universal Be Bodywise Product Catalogue · {catalogue.length} Products
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#174F80]">
              Discover & Track Any Be Bodywise Product
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#4A6078]">
              Search by product name, active ingredient, category, or skin/hair/wellness concern. Add any product or kit to automatically configure your personal tracker.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#347DB7] bg-[#EAF3FC] px-4 py-2.5 text-xs font-semibold text-[#174F80] transition-colors hover:bg-[#174F80] hover:text-white whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5" />
            Import / Add Product
          </button>
        </div>

        {/* Search & Concern Filter Row */}
        <div className="mt-5 grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7E93]" />
            <input
              type="search"
              aria-label="Search Be Bodywise products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, ingredients (Salicylic, Redensyl, Urea, Biotin)..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 pr-9 pl-10 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7] focus:ring-2 focus:ring-[#347DB7]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#6B7E93] hover:text-[#174F80]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative md:col-span-4">
            <Filter className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7E93]" />
            <select
              aria-label="Filter by customer concern"
              value={selectedConcern}
              onChange={(e) => setSelectedConcern(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 pr-3 pl-10 text-xs font-semibold text-[#0F2942] outline-hidden focus:border-[#347DB7]"
            >
              <option value="All">All Concerns ({allConcerns.length})</option>
              {allConcerns.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setOnlyFeatured(!onlyFeatured)}
              className={`flex h-full w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                onlyFeatured
                  ? 'border-[#174F80] bg-[#174F80] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#174F80] hover:bg-[#EAF3FC]'
              }`}
            >
              <Star className="h-3.5 w-3.5" />
              Featured (6)
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="mt-4 flex flex-wrap items-center gap-1.5"
        >
          {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'border-[#174F80] bg-[#174F80] text-white'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#4A6078] hover:border-[#347DB7] hover:text-[#174F80]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#4A6078]">
        <span className="tabular-nums">
          Showing <strong className="text-[#0F2942]">{filteredProducts.length}</strong> of{' '}
          {catalogue.length} products
        </span>
        {(searchQuery || selectedCategory !== 'All' || selectedConcern !== 'All' || onlyFeatured) && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-semibold text-[#347DB7] hover:text-[#174F80]"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
          <p className="font-display text-base font-bold text-[#174F80]">
            No matching products found
          </p>
          <p className="mt-1.5 text-xs text-[#4A6078]">
            Try clearing your search filters, or import a custom Be Bodywise product directly into the catalogue.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-xl border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0F2942]"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => setIsImportModalOpen(true)}
              className="rounded-xl bg-[#174F80] px-4 py-2 text-xs font-semibold text-white"
            >
              Import Product
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const enrolled = dataset.enrolledProducts.find(
              (ep) => ep.productId === product.id || ep.kitProductId === product.id
            );

            return (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => openProductDetail(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProductDetail(product);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A91C9] hover:shadow-lg hover:shadow-[#174F80]/8 focus-visible:outline-2 focus-visible:outline-[#347DB7]"
              >
                <ProductImage product={product} />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#347DB7]">{product.category}</span>
                    {enrolled ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Active
                      </span>
                    ) : product.featured ? (
                      <span className="font-semibold text-[#174F80]">Featured</span>
                    ) : product.isUserImported ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImportedProduct(product.id);
                        }}
                        title="Remove imported product"
                        className="inline-flex items-center gap-1 text-[#6B7E93] hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                        Imported
                      </button>
                    ) : (
                      <span className="text-[#6B7E93]">{product.productType}</span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0F2942] group-hover:text-[#174F80]">
                    {product.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4A6078]">
                    {product.summary}
                  </p>

                  <div className="mt-3 text-xs text-[#6B7E93]">
                    <span className="font-medium text-[#0F2942]">Tracks: </span>
                    {product.concerns.slice(0, 2).join(' · ')}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4 mt-5">
                    <a
                      href={product.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A6078] hover:text-[#174F80]"
                    >
                      View Product
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#174F80]">
                        Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startOnboarding(product);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EAF3FC] px-3 py-1.5 text-xs font-semibold text-[#174F80] transition-colors hover:bg-[#174F80] hover:text-white whitespace-nowrap"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {enrolled ? 'Add Goal' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
