import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { resolveBaseMetricsForProduct } from '../utils/trackingEngine';
import { ProductImage } from './ProductImage';

export const ProductDetailModal: React.FC = () => {
  const {
    detailProduct,
    closeProductDetail,
    startOnboarding,
    dataset,
    productMap,
    setCurrentView,
    setSelectedTrackerEnrolledId,
  } = useJourney();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detailProduct) {
        closeProductDetail();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [detailProduct, closeProductDetail]);

  const existingEnrolled = detailProduct
    ? dataset.enrolledProducts.find(
        (ep) =>
          ep.productId === detailProduct.id ||
          ep.kitProductId === detailProduct.id
      )
    : undefined;

  const autoMetrics = detailProduct
    ? resolveBaseMetricsForProduct(detailProduct)
    : [];

  return (
    <AnimatePresence>
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeProductDetail}
            className="fixed inset-0 bg-[#0F2942]/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white shadow-2xl shadow-[#174F80]/15"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4A6078]">
                <span className="font-semibold text-[#347DB7]">{detailProduct.category}</span>
                <span aria-hidden="true">·</span>
                <span>{detailProduct.productType}</span>
                {detailProduct.featured && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#174F80]">Featured Research Item</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={closeProductDetail}
                aria-label="Close product details"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4A6078] transition-colors hover:bg-[#EAF3FC] hover:text-[#174F80]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6">
              <div className="grid gap-6 md:grid-cols-12">
                {/* Image column */}
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F4F9FE]">
                    <ProductImage product={detailProduct} aspectClass="h-[220px] w-full" />
                  </div>
                  <p className="mt-2 text-[11px] leading-snug text-[#6B7E93]">
                    {detailProduct.imageUrl
                      ? 'Official Be Bodywise product photograph.'
                      : 'Image unavailable locally. Click "View Product on Be Bodywise" below to inspect on bebodywise.com.'}
                  </p>

                  {existingEnrolled && (
                    <div className="mt-4 rounded-xl border border-[#D6E4F0] bg-[#EAF3FC] p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#174F80]">
                        <CheckCircle2 className="h-4 w-4 text-[#347DB7]" />
                        Currently in your routine
                      </div>
                      <p className="mt-1 text-xs text-[#4A6078]">
                        Tracking for{' '}
                        <span className="font-medium text-[#0F2942]">
                          {existingEnrolled.primaryConcern}
                        </span>{' '}
                        ({existingEnrolled.frequency}).
                      </p>
                    </div>
                  )}

                  {/* Official Product Link */}
                  <a
                    href={detailProduct.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#174F80] transition-colors hover:bg-[#EAF3FC]"
                  >
                    View Product on Be Bodywise
                    <ExternalLink className="h-3.5 w-3.5 text-[#347DB7]" />
                  </a>
                </div>

                {/* Details column */}
                <div className="md:col-span-7">
                  <h2
                    id="product-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-[#174F80]"
                  >
                    {detailProduct.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A6078]">
                    {detailProduct.summary}
                  </p>

                  {/* Kit Included Items */}
                  {detailProduct.kitItems && detailProduct.kitItems.length > 0 && (
                    <div className="mt-4 rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#174F80]">
                        <Layers className="h-4 w-4 text-[#347DB7]" />
                        Included Products in This Kit (Tracked Separately & Together)
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-[#0F2942]">
                        {detailProduct.kitItems.map((kid) => (
                          <li key={kid} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#347DB7]" />
                            <span>{productMap[kid]?.name ?? kid}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Trackable concerns */}
                  <div className="mt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#0F2942] uppercase">
                      Concerns you can track against
                    </h3>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {detailProduct.concerns.map((concern) => (
                        <li
                          key={concern}
                          className="flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F2942]"
                        >
                          <ClipboardCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#347DB7]" />
                          <span>{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Usage guidance */}
                  <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F6F8FB] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#174F80]">
                      <Info className="h-4 w-4 text-[#347DB7]" />
                      Usage Guidance
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A6078]">
                      {detailProduct.usageOverview}
                    </p>
                  </div>

                  {/* Auto-configured Weekly Metrics Preview */}
                  <div className="mt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#0F2942] uppercase">
                      Auto-configured tracking metrics (+ custom questions supported)
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A6078]">
                      {autoMetrics.map((metric, idx) => (
                        <React.Fragment key={metric.key}>
                          <span>{metric.label}</span>
                          {idx < autoMetrics.length - 1 && (
                            <span aria-hidden="true" className="text-[#94A3B8]">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  closeProductDetail();
                  setCurrentView('guide');
                }}
                className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-[#174F80] transition-colors hover:bg-[#EAF3FC]"
              >
                <BookOpen className="h-4 w-4" />
                View Full Product Guide
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {existingEnrolled && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTrackerEnrolledId(existingEnrolled.id);
                      closeProductDetail();
                      setCurrentView('tracker');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#347DB7] bg-white px-4 py-2.5 text-sm font-semibold text-[#347DB7] transition-colors hover:bg-[#EAF3FC] whitespace-nowrap"
                  >
                    Open Progress Tracker
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startOnboarding(detailProduct)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#174F80] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#347DB7] whitespace-nowrap"
                >
                  {existingEnrolled
                    ? 'Track Another Goal'
                    : detailProduct.kitItems
                      ? 'Add Kit to My Routine'
                      : 'Add to My Routine'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
