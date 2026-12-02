import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Eye,
  Info,
  Plus,
  Search,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { resolveGuideForProduct } from '../utils/trackingEngine';
import { ProductImage } from './ProductImage';

export const ProductGuideView: React.FC = () => {
  const { catalogue, startOnboarding } = useJourney();
  const [selectedId, setSelectedId] = useState<string>(catalogue[0]?.id ?? '');
  const [filterText, setFilterText] = useState('');

  const filteredList = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return catalogue;
    return catalogue.filter((p) =>
      `${p.name} ${p.category} ${p.productType}`.toLowerCase().includes(q)
    );
  }, [catalogue, filterText]);

  const selectedProduct =
    catalogue.find((p) => p.id === selectedId) ?? catalogue[0];

  if (!selectedProduct) return null;

  const guide = resolveGuideForProduct(selectedProduct);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#174F80]">
              Product Education &amp; Tracking Guide
            </h2>
            <p className="mt-1 text-sm text-[#4A6078]">
              Clear general guidance on usage, precautions, what to observe, and why individual timelines vary across the Be Bodywise catalogue.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B7E93]" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Find product guide..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2 pr-3 pl-9 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
            />
          </div>
        </div>

        {/* Product Selector Tabs */}
        <div className="mt-5 flex max-h-36 flex-wrap gap-2 overflow-y-auto pr-1">
          {filteredList.map((product) => {
            const active = product.id === selectedProduct.id;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedId(product.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'border-[#174F80] bg-[#174F80] text-white'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F2942] hover:border-[#347DB7]'
                }`}
              >
                {product.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Product Guide Detail */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
              <ProductImage product={selectedProduct} />
            </div>
            <p className="mt-4 text-xs font-semibold text-[#347DB7]">
              {selectedProduct.category} · {selectedProduct.productType}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#174F80]">
              {selectedProduct.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4A6078]">
              {selectedProduct.summary}
            </p>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => startOnboarding(selectedProduct)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174F80] py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
              >
                <Plus className="h-4 w-4" />
                Add to My Routine
              </button>
              <a
                href={selectedProduct.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#174F80] hover:bg-[#EAF3FC]"
              >
                View Product on Be Bodywise
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Educational Sections */}
        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/75 p-4 text-xs leading-relaxed text-[#174F80]">
            <div className="flex items-center gap-2 font-bold">
              <Info className="h-4 w-4 shrink-0" />
              General Guidance &amp; Verification Notice
            </div>
            <p className="mt-1 text-[#0F2942]">{guide.verificationNote}</p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[#174F80]">
              <BookOpen className="h-4 w-4 text-[#347DB7]" />
              Usage Instructions (General Guidance)
            </div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4A6078]">
              {guide.usageInstructions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[#174F80]">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              Important Precautions
            </div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4A6078]">
              {guide.precautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#174F80]">
                <Eye className="h-4 w-4 text-[#347DB7]" />
                What to Monitor During Usage
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#4A6078]">
                {guide.whatToMonitor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#174F80]">
                <ClipboardCheck className="h-4 w-4 text-[#347DB7]" />
                How to Record Progress
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-[#4A6078]">
                {guide.howToRecordProgress.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <h4 className="font-display text-sm font-bold text-[#174F80]">
              Why Individual Results May Vary
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4A6078]">
              {guide.whyResultsVary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
