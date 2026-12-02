import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Info,
  Package,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { PRODUCT_CATEGORIES, ProductCategory } from '../types';
import { generatePersonalInsights } from '../utils/insights';
import {
  calculateRoutineConsistency,
  formatShortDate,
  getNextCheckInInfo,
  getTodayStr,
  getTotalDaysTracked,
} from '../utils/routineStats';
import { ProductImage } from './ProductImage';

export const DashboardView: React.FC = () => {
  const {
    mode,
    dataset,
    productMap,
    setCurrentView,
    setSelectedTrackerEnrolledId,
    enterDemoMode,
    toggleRoutineLog,
    setIsSupportOpen,
  } = useJourney();

  const { enrolledProducts, checkIns, routineLogs, preferences } = dataset;

  const [categoryFilter, setCategoryFilter] = useState<'All' | ProductCategory>('All');
  const [productFilter, setProductFilter] = useState<string>('all');

  const filteredEnrolled = useMemo(() => {
    return enrolledProducts.filter((ep) => {
      const prod = productMap[ep.productId];
      if (!prod) return false;
      if (categoryFilter !== 'All' && prod.category !== categoryFilter) return false;
      if (productFilter !== 'all' && ep.id !== productFilter) return false;
      return true;
    });
  }, [enrolledProducts, productMap, categoryFilter, productFilter]);

  const filteredEnrolledIds = useMemo(
    () => new Set(filteredEnrolled.map((e) => e.id)),
    [filteredEnrolled]
  );

  const filteredCheckIns = useMemo(
    () => checkIns.filter((ci) => filteredEnrolledIds.has(ci.enrolledProductId)),
    [checkIns, filteredEnrolledIds]
  );

  const daysTracked = getTotalDaysTracked(filteredEnrolled);
  const consistency = calculateRoutineConsistency(filteredEnrolled, routineLogs, 14);
  const upcoming = getNextCheckInInfo(
    filteredEnrolled,
    filteredCheckIns,
    preferences.reminderCadence
  );
  const insights = generatePersonalInsights(filteredEnrolled, checkIns, productMap);
  const todayStr = getTodayStr();

  const recentCheckIns = [...filteredCheckIns]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  // Empty State for new customer in personal mode
  if (enrolledProducts.length === 0) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#D6E4F0] bg-white p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3FC] text-[#174F80]">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-[#174F80]">
            Welcome, {preferences.displayAlias}
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#4A6078]">
            Your universal routine dashboard is ready. Browse the Be Bodywise catalogue to add any skincare, haircare, body care, sun protection, supplement, or combo kit and begin tracking weekly observations.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentView('products')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
            >
              <Plus className="h-4 w-4" />
              Browse Product Catalogue
            </button>
            <button
              type="button"
              onClick={enterDemoMode}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#174F80] transition-colors hover:bg-[#EAF3FC]"
            >
              Explore Fictional Demo
            </button>
          </div>
        </div>

        {/* 4 Zeroed Metric Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Active Products', value: '0', sub: 'No routine started yet' },
            { label: 'Days Tracked', value: '0', sub: 'Starts on first product' },
            { label: 'Weekly Check-ins', value: '0', sub: 'Log weekly observations' },
            { label: 'Routine Consistency', value: '—', sub: 'Calculated from logs' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5"
            >
              <p className="text-xs font-medium text-[#6B7E93]">{stat.label}</p>
              <p className="mt-2 font-display text-2xl font-bold text-[#174F80] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#4A6078]">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const upcomingProduct = upcoming.productId ? productMap[upcoming.productId] : null;
  const activeCategoriesPresent = Array.from(
    new Set(
      enrolledProducts
        .map((e) => productMap[e.productId]?.category)
        .filter((c): c is ProductCategory => Boolean(c))
    )
  );

  return (
    <div className="space-y-6">
      {/* Welcome Banner + Quick Actions */}
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#347DB7]">
              {mode === 'demo' ? 'DEMO DATA · Fictional Routine Overview' : 'Personal Routine Overview'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#174F80]">
              Welcome back, {preferences.displayAlias}
            </h2>
            <p className="mt-1 text-sm text-[#4A6078]">
              Tracking {enrolledProducts.length} active product
              {enrolledProducts.length === 1 ? '' : 's'} · Self-reported observations saved locally.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCurrentView('tracker')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#347DB7] whitespace-nowrap"
            >
              <Activity className="h-4 w-4" />
              Log Weekly Check-in
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('routine')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-[#EAF3FC] whitespace-nowrap"
            >
              <CalendarCheck2 className="h-4 w-4 text-[#347DB7]" />
              Today&apos;s Checklist
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('products')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-[#EAF3FC] whitespace-nowrap"
            >
              <Plus className="h-4 w-4 text-[#347DB7]" />
              Browse Catalogue
            </button>
          </div>
        </div>

        {/* Universal Dashboard Filters: Category & Individual Product */}
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-4">
          <span className="text-xs font-semibold text-[#4A6078]">Filter Dashboard:</span>
          <select
            aria-label="Filter dashboard by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value as 'All' | ProductCategory);
              setProductFilter('all');
            }}
            className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
          >
            <option value="All">All Categories ({activeCategoriesPresent.length})</option>
            {PRODUCT_CATEGORIES.filter((c) => activeCategoriesPresent.includes(c)).map(
              (cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              )
            )}
          </select>

          <select
            aria-label="Filter dashboard by individual product"
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
          >
            <option value="all">All Active Products</option>
            {enrolledProducts.map((ep) => (
              <option key={ep.id} value={ep.id}>
                {productMap[ep.productId]?.shortName ?? ep.productId}
              </option>
            ))}
          </select>

          {(categoryFilter !== 'All' || productFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setProductFilter('all');
              }}
              className="text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
            >
              Clear filter
            </button>
          )}
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => setCurrentView('products')}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:border-[#4A91C9]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B7E93]">Active Products</span>
            <Package className="h-4 w-4 text-[#347DB7]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#174F80] tabular-nums">
            {filteredEnrolled.length}
          </p>
          <p className="mt-1 text-xs text-[#4A6078]">Matching current view</p>
        </button>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B7E93]">Days Tracked</span>
            <Calendar className="h-4 w-4 text-[#347DB7]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#174F80] tabular-nums">
            {daysTracked}
          </p>
          <p className="mt-1 text-xs text-[#4A6078]">Since earliest start date</p>
        </div>

        <button
          type="button"
          onClick={() => setCurrentView('tracker')}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:border-[#4A91C9]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B7E93]">Weekly Check-ins</span>
            <TrendingUp className="h-4 w-4 text-[#347DB7]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#174F80] tabular-nums">
            {filteredCheckIns.length}
          </p>
          <p className="mt-1 text-xs text-[#4A6078]">Self-reported observations</p>
        </button>

        <button
          type="button"
          onClick={() => setCurrentView('routine')}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left transition-all hover:border-[#4A91C9]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6B7E93]">Routine Consistency</span>
            <CalendarCheck2 className="h-4 w-4 text-[#347DB7]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-[#174F80] tabular-nums">
            {filteredEnrolled.length === 0 ? '—' : `${consistency.percentage}%`}
          </p>
          <p className="mt-1 text-xs text-[#4A6078] tabular-nums">
            {consistency.completedCount}/{consistency.scheduledCount} logged (14d)
          </p>
        </button>
      </div>

      {/* Main 2-column grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {upcoming.nextDate && upcomingProduct && (
            <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#347DB7]">
                    <Clock className="h-4 w-4" />
                    Upcoming Check-in
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0F2942]">
                    {upcomingProduct.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    {upcoming.isDueOrOverdue ? (
                      <span className="font-semibold text-amber-700">
                        Due now (scheduled {formatShortDate(upcoming.nextDate)})
                      </span>
                    ) : (
                      <span>
                        Scheduled for{' '}
                        <span className="font-semibold text-[#0F2942] tabular-nums">
                          {formatShortDate(upcoming.nextDate)}
                        </span>{' '}
                        ({upcoming.daysUntil} day{upcoming.daysUntil === 1 ? '' : 's'} remaining)
                      </span>
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrackerEnrolledId(upcoming.enrolledProductId);
                    setCurrentView('tracker');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#174F80] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7] whitespace-nowrap"
                >
                  Log Check-in
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Active Products & Progress by Product */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#0F2942]">
                Progress by Product
              </h3>
              <button
                type="button"
                onClick={() => setCurrentView('routine')}
                className="text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
              >
                Full Schedule →
              </button>
            </div>

            {filteredEnrolled.length === 0 ? (
              <p className="mt-4 text-xs text-[#6B7E93]">
                No active products match the selected filter.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[#E2E8F0]">
                {filteredEnrolled.map((enrolled) => {
                  const product = productMap[enrolled.productId];
                  if (!product) return null;
                  const productCheckIns = checkIns
                    .filter((c) => c.enrolledProductId === enrolled.id)
                    .sort((a, b) => b.date.localeCompare(a.date));
                  const latestScore =
                    productCheckIns.length > 0
                      ? productCheckIns[0].overallScore
                      : enrolled.baselineOverall;
                  const delta = Number((latestScore - enrolled.baselineOverall).toFixed(1));
                  const loggedToday = routineLogs.some(
                    (l) =>
                      l.enrolledProductId === enrolled.id &&
                      l.date === todayStr &&
                      l.completed
                  );

                  return (
                    <div
                      key={enrolled.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-2 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0]">
                          <ProductImage product={product} compact aspectClass="h-full w-full" />
                        </div>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTrackerEnrolledId(enrolled.id);
                              setCurrentView('tracker');
                            }}
                            className="truncate text-left font-display text-sm font-bold text-[#0F2942] hover:text-[#347DB7]"
                          >
                            {product.shortName}
                          </button>
                          <p className="mt-0.5 truncate text-xs text-[#4A6078]">
                            {product.category} · {enrolled.primaryConcern}
                          </p>
                          <p className="mt-0.5 text-xs text-[#6B7E93] tabular-nums">
                            Baseline {enrolled.baselineOverall}/5 · Latest {latestScore}/5 (
                            {delta > 0 ? `+${delta}` : delta})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleRoutineLog(enrolled.id, todayStr)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                            loggedToday
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border-[#CBD5E1] bg-white text-[#0F2942] hover:bg-[#EAF3FC]'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {loggedToday ? 'Used Today' : 'Mark Used'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTrackerEnrolledId(enrolled.id);
                            setCurrentView('tracker');
                          }}
                          className="rounded-lg bg-[#EAF3FC] px-3 py-2 text-xs font-semibold text-[#174F80] hover:bg-[#D6E7F8]"
                        >
                          Graph
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
            <h3 className="font-display text-base font-bold text-[#174F80]">
              YOUR PROGRESS, YOUR INSIGHTS
            </h3>
            <p className="mt-1 text-xs text-[#6B7E93]">
              Self-reported customer observations, not clinical measurements.
            </p>

            <div className="mt-4 space-y-3">
              {insights.map((ins) => {
                const toneConfig = {
                  positive: {
                    bg: 'bg-emerald-50/80 border-emerald-200',
                    text: 'text-emerald-800',
                    icon: CheckCircle2,
                  },
                  neutral: {
                    bg: 'bg-[#EAF3FC]/70 border-[#D6E4F0]',
                    text: 'text-[#174F80]',
                    icon: Info,
                  },
                  caution: {
                    bg: 'bg-red-50/80 border-red-200',
                    text: 'text-red-800',
                    icon: AlertTriangle,
                  },
                  reminder: {
                    bg: 'bg-amber-50/80 border-amber-200',
                    text: 'text-amber-800',
                    icon: Clock,
                  },
                }[ins.tone];

                const ToneIcon = toneConfig.icon;

                return (
                  <div key={ins.id} className={`rounded-xl border p-4 ${toneConfig.bg}`}>
                    <div className={`flex items-center gap-2 text-xs font-bold ${toneConfig.text}`}>
                      <ToneIcon className="h-4 w-4 shrink-0" />
                      <span>
                        {ins.productName} · {ins.headline}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0F2942]">
                      {ins.message}
                    </p>
                    <div className="mt-2.5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (ins.actionType === 'checkin') {
                            setSelectedTrackerEnrolledId(ins.enrolledProductId);
                            setCurrentView('tracker');
                          } else if (ins.actionType === 'guide') {
                            setCurrentView('guide');
                          } else if (ins.actionType === 'support') {
                            setIsSupportOpen(true);
                          } else {
                            setCurrentView('routine');
                          }
                        }}
                        className="text-xs font-semibold text-[#174F80] underline decoration-[#347DB7]/50 underline-offset-2 hover:text-[#347DB7]"
                      >
                        {ins.actionLabel}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Observations */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F2942]">
                Recent Observations
              </h3>
              <button
                type="button"
                onClick={() => setCurrentView('history')}
                className="text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
              >
                Full History →
              </button>
            </div>

            {recentCheckIns.length === 0 ? (
              <p className="mt-3 text-xs text-[#4A6078]">
                No weekly check-ins logged yet for the current filter.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-[#E2E8F0]">
                {recentCheckIns.map((ci) => {
                  const prod = productMap[ci.productId];
                  return (
                    <div key={ci.id} className="py-3 first:pt-1 last:pb-0">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#0F2942]">
                          {prod?.shortName ?? ci.productId}
                        </span>
                        <span className="font-mono text-[#174F80] tabular-nums">
                          {ci.overallScore} / 5
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#6B7E93] tabular-nums">
                        {formatShortDate(ci.date)}
                      </p>
                      {ci.notes && (
                        <p className="mt-1 line-clamp-2 text-xs text-[#4A6078]">
                          {ci.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
