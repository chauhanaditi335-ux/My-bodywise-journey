import React, { useState } from 'react';
import {
  Activity,
  CalendarCheck2,
  CheckCircle2,
  History,
  Package,
  Plus,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { formatShortDate } from '../utils/routineStats';

interface TimelineEvent {
  id: string;
  date: string;
  sortKey: string;
  type: 'enrolled' | 'checkin' | 'routine';
  productId: string;
  productName: string;
  title: string;
  detail: string;
  metricBadge?: string;
}

export const ProgressHistoryView: React.FC = () => {
  const { dataset, mode, productMap, setCurrentView, setSelectedTrackerEnrolledId } =
    useJourney();
  const { enrolledProducts, checkIns, routineLogs } = dataset;

  const [productFilter, setProductFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'enrolled' | 'checkin' | 'routine'>(
    'all'
  );

  if (enrolledProducts.length === 0) {
    return (
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3FC] text-[#174F80]">
          <History className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-[#174F80]">
          No progress history recorded yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4A6078]">
          Once you add a product and log routine entries or weekly check-ins, your chronological timeline will appear here.
        </p>
        <button
          type="button"
          onClick={() => setCurrentView('products')}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#347DB7]"
        >
          <Plus className="h-4 w-4" />
          Add Your First Product
        </button>
      </div>
    );
  }

  const events: TimelineEvent[] = [];

  for (const ep of enrolledProducts) {
    const product = productMap[ep.productId];
    if (!product) continue;

    events.push({
      id: `ev-enroll-${ep.id}`,
      date: ep.startDate,
      sortKey: `${ep.startDate}-1`,
      type: 'enrolled',
      productId: ep.productId,
      productName: product.shortName,
      title: `Started tracking ${product.name}`,
      detail: `Onboarding completed for "${ep.primaryConcern}" (${ep.frequency}). Goal: ${ep.goal}.`,
      metricBadge: `Baseline ${ep.baselineOverall}/5`,
    });

    const epCheckIns = checkIns.filter((ci) => ci.enrolledProductId === ep.id);
    for (const ci of epCheckIns) {
      const delta = Number((ci.overallScore - ep.baselineOverall).toFixed(1));
      const deltaLabel = delta > 0 ? `+${delta} vs baseline` : `${delta} vs baseline`;
      events.push({
        id: `ev-ci-${ci.id}`,
        date: ci.date,
        sortKey: `${ci.date}-3`,
        type: 'checkin',
        productId: ep.productId,
        productName: product.shortName,
        title: `Weekly check-in logged (${ci.overallScore}/5)`,
        detail: ci.notes || 'Self-reported ratings recorded with no additional written notes.',
        metricBadge: deltaLabel,
      });
    }
  }

  for (const log of routineLogs) {
    if (!log.completed) continue;
    const ep = enrolledProducts.find((e) => e.id === log.enrolledProductId);
    const product = ep ? productMap[ep.productId] : null;
    if (!ep || !product) continue;

    events.push({
      id: `ev-log-${log.id}`,
      date: log.date,
      sortKey: `${log.date}-2`,
      type: 'routine',
      productId: ep.productId,
      productName: product.shortName,
      title: `Routine completed · ${product.shortName}`,
      detail: `Marked as used on scheduled ${ep.frequency} routine.`,
    });
  }

  const filteredEvents = events
    .filter((ev) => (productFilter === 'all' ? true : ev.productId === productFilter))
    .filter((ev) => (typeFilter === 'all' ? true : ev.type === typeFilter))
    .sort((a, b) => b.sortKey.localeCompare(a.sortKey));

  const uniqueProductIds = Array.from(new Set(enrolledProducts.map((e) => e.productId)));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#174F80]">
              Chronological Progress History
            </h2>
            <p className="mt-1 text-sm text-[#4A6078]">
              {mode === 'demo' ? 'DEMO DATA · ' : ''}Review onboarding milestones, weekly check-ins, and routine logs in one timeline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter timeline by product"
              value={productFilter}
              onChange={(e) => setProductFilter(e.target.value)}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2942]"
            >
              <option value="all">All Active Products</option>
              {uniqueProductIds.map((pid) => (
                <option key={pid} value={pid}>
                  {productMap[pid]?.shortName ?? pid}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 rounded-xl bg-[#F6F8FB] p-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'checkin', label: 'Check-ins' },
                { id: 'enrolled', label: 'Onboarding' },
                { id: 'routine', label: 'Routine' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setTypeFilter(t.id as 'all' | 'enrolled' | 'checkin' | 'routine')
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    typeFilter === t.id
                      ? 'bg-white text-[#174F80] shadow-xs'
                      : 'text-[#4A6078]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        {filteredEvents.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#6B7E93]">
            No events match your current filters.
          </p>
        ) : (
          <div className="divide-y divide-[#E2E8F0]">
            {filteredEvents.map((ev) => {
              const Icon =
                ev.type === 'enrolled'
                  ? Package
                  : ev.type === 'checkin'
                    ? Activity
                    : CalendarCheck2;
              const enrolledMatch = enrolledProducts.find(
                (e) => e.productId === ev.productId
              );

              return (
                <div
                  key={ev.id}
                  className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        ev.type === 'checkin'
                          ? 'bg-[#EAF3FC] text-[#174F80]'
                          : ev.type === 'enrolled'
                            ? 'bg-[#174F80] text-white'
                            : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7E93]">
                        <span className="font-mono tabular-nums">
                          {formatShortDate(ev.date)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#347DB7]">
                          {ev.productName}
                        </span>
                      </div>
                      <h3 className="mt-0.5 font-display text-sm font-bold text-[#0F2942]">
                        {ev.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A6078]">
                        {ev.detail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {ev.metricBadge && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#174F80] tabular-nums">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#347DB7]" />
                        {ev.metricBadge}
                      </span>
                    )}
                    {ev.type === 'checkin' && enrolledMatch && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTrackerEnrolledId(enrolledMatch.id);
                          setCurrentView('tracker');
                        }}
                        className="text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
                      >
                        View Graph →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
