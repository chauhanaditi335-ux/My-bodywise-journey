import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  Edit3,
  Info,
  Layers,
  Plus,
  Send,
  Sliders,
  Trash2,
} from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useJourney } from '../context/JourneyContext';
import { CheckInMetricDefinition, WeeklyCheckIn } from '../types';
import { generatePersonalInsights } from '../utils/insights';
import { formatShortDate, getTodayStr } from '../utils/routineStats';
import {
  getSuggestedCustomQuestions,
  resolveMetricsForEnrolled,
} from '../utils/trackingEngine';
import { ProductImage } from './ProductImage';

const LINE_COLORS = ['#174F80', '#347DB7', '#0EA5E9', '#64748B', '#0D9488', '#4F46E5'];

export const ProgressTrackerView: React.FC = () => {
  const {
    mode,
    dataset,
    productMap,
    selectedTrackerEnrolledId,
    setSelectedTrackerEnrolledId,
    setCurrentView,
    addCheckIn,
    updateCheckIn,
    addCustomMetricToEnrolled,
    removeCustomMetricFromEnrolled,
    setIsSupportOpen,
  } = useJourney();

  const { enrolledProducts, checkIns, preferences } = dataset;

  const activeEnrolled =
    enrolledProducts.find((ep) => ep.id === selectedTrackerEnrolledId) ??
    enrolledProducts[0] ??
    null;

  const activeProduct = activeEnrolled ? productMap[activeEnrolled.productId] : null;
  const resolvedMetrics =
    activeProduct && activeEnrolled
      ? resolveMetricsForEnrolled(activeProduct, activeEnrolled)
      : [];

  const [chartMode, setChartMode] = useState<'overall' | 'breakdown'>('overall');
  const [editingCheckIn, setEditingCheckIn] = useState<WeeklyCheckIn | null>(null);
  const [checkInDate, setCheckInDate] = useState<string>(getTodayStr());
  const [scores, setScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState<string>('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);

  // Custom Question Builder drawer inside tracker
  const [showCustomBuilder, setShowCustomBuilder] = useState(false);
  const [customLabel, setCustomLabel] = useState('');
  const [customLow, setCustomLow] = useState('Poor / severe');
  const [customHigh, setCustomHigh] = useState('Clear / improved');

  useEffect(() => {
    if (activeProduct && activeEnrolled && !editingCheckIn) {
      const metrics = resolveMetricsForEnrolled(activeProduct, activeEnrolled);
      const defaults: Record<string, number> = {};
      metrics.forEach((m) => {
        defaults[m.key] = 3;
      });
      setScores(defaults);
      setCheckInDate(getTodayStr());
      setNotes('');
      setPhotoDataUrl(undefined);
      setFormError(null);
    }
  }, [activeEnrolled?.id, activeEnrolled?.customMetrics?.length, activeProduct, editingCheckIn]);

  if (!activeEnrolled || !activeProduct) {
    return (
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-10 text-center">
        <h2 className="font-display text-xl font-bold text-[#174F80]">
          No active products in your tracker yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4A6078]">
          Select any Be Bodywise product from the catalogue and complete your baseline onboarding to unlock dynamic weekly progress graphs and personalized insights.
        </p>
        <button
          type="button"
          onClick={() => setCurrentView('products')}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-5 py-3 text-sm font-semibold text-white hover:bg-[#347DB7]"
        >
          <Plus className="h-4 w-4" />
          Browse Product Catalogue
        </button>
      </div>
    );
  }

  // Kit siblings if enrolled as part of a Product Kit / Combo
  const kitSiblings = activeEnrolled.kitGroupId
    ? enrolledProducts.filter((ep) => ep.kitGroupId === activeEnrolled.kitGroupId)
    : [];
  const kitParentProduct = activeEnrolled.kitProductId
    ? productMap[activeEnrolled.kitProductId]
    : null;

  const productCheckIns = checkIns
    .filter((c) => c.enrolledProductId === activeEnrolled.id)
    .sort((a, b) => a.date.localeCompare(b.date));

  const chartData = [
    {
      label: 'Baseline',
      date: activeEnrolled.startDate,
      overall: activeEnrolled.baselineOverall,
      ...activeEnrolled.baselineScores,
      notes: activeEnrolled.baselineNotes || 'Starting baseline',
    },
    ...productCheckIns.map((ci, index) => ({
      label: `Log ${index + 1}`,
      date: ci.date,
      overall: ci.overallScore,
      ...ci.scores,
      notes: ci.notes || 'Weekly check-in recorded',
    })),
  ];

  const latestOverall =
    productCheckIns.length > 0
      ? productCheckIns[productCheckIns.length - 1].overallScore
      : activeEnrolled.baselineOverall;
  const deltaFromBaseline = Number(
    (latestOverall - activeEnrolled.baselineOverall).toFixed(1)
  );

  const productInsights = generatePersonalInsights([activeEnrolled], checkIns, productMap);
  const primaryInsight = productInsights[0];
  const suggestedCustom = getSuggestedCustomQuestions(activeProduct);

  const computeCurrentAverage = () => {
    if (resolvedMetrics.length === 0) return 3;
    const vals = resolvedMetrics.map((m) => scores[m.key] ?? 3);
    const sum = vals.reduce((a, b) => a + b, 0);
    return Number((sum / vals.length).toFixed(1));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      setFormError('Please select a JPEG, PNG, WebP, or GIF image file.');
      return;
    }
    if (file.size > 1024 * 1024 * 2) {
      setFormError('Please keep optional local photos under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const today = getTodayStr();
    if (!checkInDate) {
      setFormError('Please select a check-in date.');
      return;
    }
    if (checkInDate > today) {
      setFormError('Check-in date cannot be in the future.');
      return;
    }
    if (checkInDate < activeEnrolled.startDate) {
      setFormError(
        `Check-in date cannot be earlier than your start date (${activeEnrolled.startDate}).`
      );
      return;
    }

    const overallScore = computeCurrentAverage();

    if (editingCheckIn) {
      updateCheckIn(editingCheckIn.id, {
        date: checkInDate,
        scores,
        overallScore,
        notes: notes.trim(),
        photoDataUrl,
      });
      setEditingCheckIn(null);
    } else {
      addCheckIn({
        enrolledProductId: activeEnrolled.id,
        productId: activeProduct.id,
        date: checkInDate,
        scores,
        overallScore,
        notes: notes.trim(),
        photoDataUrl,
      });
    }

    const resetScores: Record<string, number> = {};
    resolvedMetrics.forEach((m) => {
      resetScores[m.key] = 3;
    });
    setScores(resetScores);
    setNotes('');
    setPhotoDataUrl(undefined);
    setCheckInDate(getTodayStr());
  };

  const handleAddCustomQuestion = (preset?: CheckInMetricDefinition) => {
    const metric: CheckInMetricDefinition = preset
      ? { ...preset, isCustom: true }
      : {
          key: `custom_${Date.now()}`,
          label: customLabel.trim(),
          lowAnchor: customLow.trim() || 'Poor',
          midAnchor: 'Unchanged',
          highAnchor: customHigh.trim() || 'Improved',
          helperText: 'Custom personal tracking metric.',
          isCustom: true,
        };
    if (!metric.label) return;
    addCustomMetricToEnrolled(activeEnrolled.id, metric);
    setScores((prev) => ({ ...prev, [metric.key]: 3 }));
    if (!preset) {
      setCustomLabel('');
    }
  };

  const startEditing = (ci: WeeklyCheckIn) => {
    setEditingCheckIn(ci);
    setCheckInDate(ci.date);
    setScores({ ...ci.scores });
    setNotes(ci.notes);
    setPhotoDataUrl(ci.photoDataUrl);
    setFormError(null);
  };

  const cancelEditing = () => {
    setEditingCheckIn(null);
    const resetScores: Record<string, number> = {};
    resolvedMetrics.forEach((m) => {
      resetScores[m.key] = 3;
    });
    setScores(resetScores);
    setNotes('');
    setPhotoDataUrl(undefined);
    setCheckInDate(getTodayStr());
    setFormError(null);
  };

  return (
    <div className="space-y-6">
      {/* Product Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {enrolledProducts.map((ep) => {
            const p = productMap[ep.productId];
            if (!p) return null;
            const active = ep.id === activeEnrolled.id;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => {
                  setEditingCheckIn(null);
                  setSelectedTrackerEnrolledId(ep.id);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'border-[#174F80] bg-[#174F80] text-white'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F2942] hover:border-[#347DB7]'
                }`}
              >
                {p.shortName}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCurrentView('products')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
        >
          <Plus className="h-3.5 w-3.5" />
          Track another product
        </button>
      </div>

      {/* Kit / Combo Overall Routine Summary (when product belongs to a kit) */}
      {kitSiblings.length > 1 && (
        <div className="rounded-2xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#174F80]">
              <Layers className="h-4 w-4 text-[#347DB7]" />
              Kit Summary: {kitParentProduct?.name ?? 'Combined Kit Routine'}
            </div>
            <span className="text-xs font-medium text-[#4A6078] tabular-nums">
              {kitSiblings.length} products tracked individually in this kit
            </span>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {kitSiblings.map((sibling) => {
              const sibProd = productMap[sibling.productId];
              const sibChecks = checkIns
                .filter((c) => c.enrolledProductId === sibling.id)
                .sort((a, b) => b.date.localeCompare(a.date));
              const sibLatest =
                sibChecks.length > 0 ? sibChecks[0].overallScore : sibling.baselineOverall;
              const isSelected = sibling.id === activeEnrolled.id;
              return (
                <button
                  key={sibling.id}
                  type="button"
                  onClick={() => setSelectedTrackerEnrolledId(sibling.id)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-[#174F80] bg-white shadow-xs'
                      : 'border-[#D6E4F0] bg-white/70 hover:bg-white'
                  }`}
                >
                  <p className="truncate text-xs font-bold text-[#0F2942]">
                    {sibProd?.shortName ?? sibling.productId}
                  </p>
                  <p className="mt-1 text-[11px] text-[#4A6078] tabular-nums">
                    Latest {sibLatest}/5 · {sibChecks.length} log
                    {sibChecks.length === 1 ? '' : 's'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Product Context Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D6E4F0] bg-white p-6">
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0]">
            <ProductImage product={activeProduct} compact aspectClass="h-full w-full" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#347DB7]">
              {activeProduct.category} · {activeProduct.productType} · Started{' '}
              {formatShortDate(activeEnrolled.startDate)}
              {mode === 'demo' ? ' · DEMO DATA' : ''}
            </p>
            <h2 className="truncate font-display text-xl font-bold text-[#174F80]">
              {activeProduct.name}
            </h2>
            <p className="mt-0.5 text-xs text-[#4A6078]">
              Focus:{' '}
              <span className="font-semibold text-[#0F2942]">
                {activeEnrolled.primaryConcern}
              </span>{' '}
              · Goal: {activeEnrolled.goal}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="text-[11px] text-[#6B7E93]">Baseline</p>
            <p className="font-mono text-lg font-bold text-[#4A6078] tabular-nums">
              {activeEnrolled.baselineOverall}/5
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7E93]">Latest</p>
            <p className="font-mono text-lg font-bold text-[#174F80] tabular-nums">
              {latestOverall}/5
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7E93]">Net Change</p>
            <p
              className={`font-mono text-lg font-bold tabular-nums ${
                deltaFromBaseline > 0
                  ? 'text-emerald-700'
                  : deltaFromBaseline < 0
                    ? 'text-red-700'
                    : 'text-[#4A6078]'
              }`}
            >
              {deltaFromBaseline > 0 ? `+${deltaFromBaseline}` : deltaFromBaseline}
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Interactive Recharts Progress Graph */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F2942]">
                  Progress Trajectory
                </h3>
                <p className="text-xs text-[#6B7E93]">
                  Comparing Week 0 baseline to weekly recorded observations
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-[#F6F8FB] p-1">
                <button
                  type="button"
                  onClick={() => setChartMode('overall')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    chartMode === 'overall'
                      ? 'bg-white text-[#174F80] shadow-xs'
                      : 'text-[#4A6078]'
                  }`}
                >
                  Overall Average
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode('breakdown')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    chartMode === 'breakdown'
                      ? 'bg-white text-[#174F80] shadow-xs'
                      : 'text-[#4A6078]'
                  }`}
                >
                  By Parameter
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-[#D6E4F0] bg-[#EAF3FC]/70 px-3 py-2 text-[11px] font-semibold tracking-wide text-[#174F80]">
              SELF-REPORTED CUSTOMER OBSERVATIONS, NOT CLINICAL MEASUREMENTS
            </div>

            <div className="mt-5 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -16, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: '#6B7E93' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[1, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tick={{ fontSize: 11, fill: '#6B7E93' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #D6E4F0',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(23,79,128,0.1)',
                    }}
                    formatter={(value: unknown, name: unknown) => [
                      `${value} / 5`,
                      String(name),
                    ]}
                    labelFormatter={(label, payload) => {
                      const entry = payload?.[0]?.payload;
                      return entry ? `${label} (${formatShortDate(entry.date)})` : String(label);
                    }}
                  />
                  <ReferenceLine
                    y={activeEnrolled.baselineOverall}
                    stroke="#94A3B8"
                    strokeDasharray="4 4"
                    label={{
                      value: 'Baseline',
                      position: 'insideTopRight',
                      fill: '#64748B',
                      fontSize: 10,
                    }}
                  />

                  {chartMode === 'overall' ? (
                    <Line
                      type="monotone"
                      dataKey="overall"
                      name="Overall Self-Reported Condition"
                      stroke="#174F80"
                      strokeWidth={3}
                      dot={{ r: 5, fill: '#347DB7', stroke: '#FFFFFF', strokeWidth: 2 }}
                      activeDot={{ r: 7 }}
                    />
                  ) : (
                    <>
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                      {resolvedMetrics.map((m, idx) => (
                        <Line
                          key={m.key}
                          type="monotone"
                          dataKey={m.key}
                          name={m.label}
                          stroke={LINE_COLORS[idx % LINE_COLORS.length]}
                          strokeWidth={2.2}
                          dot={{ r: 3.5 }}
                        />
                      ))}
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* YOUR PROGRESS, YOUR INSIGHTS */}
          {primaryInsight && (
            <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#174F80]">
                YOUR PROGRESS, YOUR INSIGHTS
              </h3>
              <div
                className={`mt-3 rounded-xl border p-4 ${
                  primaryInsight.tone === 'positive'
                    ? 'border-emerald-200 bg-emerald-50/75'
                    : primaryInsight.tone === 'caution'
                      ? 'border-red-200 bg-red-50/75'
                      : primaryInsight.tone === 'reminder'
                        ? 'border-amber-200 bg-amber-50/75'
                        : 'border-[#D6E4F0] bg-[#EAF3FC]/65'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F2942]">
                  {primaryInsight.tone === 'positive' && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  )}
                  {primaryInsight.tone === 'caution' && (
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  )}
                  {primaryInsight.tone === 'reminder' && (
                    <Clock className="h-4 w-4 text-amber-600" />
                  )}
                  {primaryInsight.tone === 'neutral' && (
                    <Info className="h-4 w-4 text-[#347DB7]" />
                  )}
                  <span>{primaryInsight.headline}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F2942]">
                  {primaryInsight.message}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentView('guide')}
                    className="text-xs font-semibold text-[#174F80] underline underline-offset-2"
                  >
                    Review Product Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsSupportOpen(true)}
                    className="text-xs font-semibold text-[#347DB7] underline underline-offset-2"
                  >
                    Open Support Assistant
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Recorded Check-in History */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <h3 className="font-display text-base font-bold text-[#0F2942]">
              Progress History for {activeProduct.shortName}
            </h3>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#174F80]">
                    Starting Baseline · {formatShortDate(activeEnrolled.startDate)}
                  </span>
                  <span className="font-mono font-bold text-[#0F2942] tabular-nums">
                    {activeEnrolled.baselineOverall} / 5
                  </span>
                </div>
                {activeEnrolled.baselineNotes && (
                  <p className="mt-1.5 text-xs text-[#4A6078]">
                    {activeEnrolled.baselineNotes}
                  </p>
                )}
              </div>

              {productCheckIns.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#6B7E93]">
                  No weekly check-ins submitted yet. Use the form to record your first observation.
                </p>
              ) : (
                [...productCheckIns].reverse().map((ci, idx) => (
                  <div
                    key={ci.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      editingCheckIn?.id === ci.id
                        ? 'border-[#347DB7] bg-[#EAF3FC]/50'
                        : 'border-[#E2E8F0] bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs">
                        <span className="font-semibold text-[#0F2942]">
                          Check-in #{productCheckIns.length - idx}
                        </span>
                        <span className="mx-1.5 text-[#94A3B8]">·</span>
                        <span className="text-[#4A6078] tabular-nums">
                          {formatShortDate(ci.date)}
                        </span>
                        {ci.updatedAt && (
                          <span className="ml-2 text-[11px] text-[#6B7E93]">(Edited)</span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#174F80] tabular-nums">
                          {ci.overallScore} / 5
                        </span>
                        <button
                          type="button"
                          onClick={() => startEditing(ci)}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-[#347DB7] hover:bg-[#EAF3FC]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#6B7E93]">
                      {resolvedMetrics.map((m) => (
                        <span key={m.key} className="tabular-nums">
                          {m.label}:{' '}
                          <strong className="text-[#0F2942]">
                            {ci.scores[m.key] ?? '—'}
                          </strong>
                        </span>
                      ))}
                    </div>

                    {ci.notes && (
                      <p className="mt-2 text-xs leading-relaxed text-[#4A6078]">
                        {ci.notes}
                      </p>
                    )}

                    {ci.photoDataUrl && (
                      <div className="mt-2.5">
                        <img
                          src={ci.photoDataUrl}
                          alt="Optional local progress diary entry"
                          className="h-20 w-24 rounded-lg border border-[#E2E8F0] object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Submit / Edit Weekly Check-in Form + Custom Questions Config */}
        <div className="lg:col-span-5 space-y-4">
          <form
            onSubmit={handleSubmitCheckIn}
            className="rounded-2xl border border-[#D6E4F0] bg-white p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#174F80]">
                  {editingCheckIn ? 'Edit Weekly Check-in' : 'Submit Weekly Check-in'}
                </h3>
                <p className="mt-0.5 text-xs text-[#4A6078]">
                  Auto-configured for {activeProduct.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {editingCheckIn && (
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="text-xs font-semibold text-[#6B7E93] hover:text-[#0F2942]"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowCustomBuilder(!showCustomBuilder)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D6E4F0] bg-[#EAF3FC]/70 px-2.5 py-1.5 text-[11px] font-semibold text-[#174F80] hover:bg-[#EAF3FC]"
                >
                  <Sliders className="h-3 w-3" />
                  Custom Questions
                </button>
              </div>
            </div>

            {/* Inline Custom Question Builder */}
            {showCustomBuilder && (
              <div className="mt-4 rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-4">
                <p className="text-xs font-bold text-[#174F80]">
                  Configure Custom Tracking Questions
                </p>
                <p className="mt-0.5 text-[11px] text-[#4A6078]">
                  Add personal metrics specific to your goals (e.g., stretch mark contrast, scalp flaking, heel dryness).
                </p>

                {suggestedCustom.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {suggestedCustom.map((sug) => {
                      const exists = resolvedMetrics.some(
                        (m) => m.label.toLowerCase() === sug.label.toLowerCase()
                      );
                      if (exists) return null;
                      return (
                        <button
                          key={sug.key}
                          type="button"
                          onClick={() => handleAddCustomQuestion(sug)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#D6E4F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#174F80] hover:border-[#347DB7]"
                        >
                          <Plus className="h-3 w-3 text-[#347DB7]" />
                          {sug.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                    placeholder="New tracking question..."
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs outline-hidden focus:border-[#347DB7]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customLow}
                      onChange={(e) => setCustomLow(e.target.value)}
                      placeholder="1 = Low anchor"
                      className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs outline-hidden"
                    />
                    <input
                      type="text"
                      value={customHigh}
                      onChange={(e) => setCustomHigh(e.target.value)}
                      placeholder="5 = High anchor"
                      className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs outline-hidden"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={!customLabel.trim()}
                    onClick={() => handleAddCustomQuestion()}
                    className="w-full rounded-lg bg-[#174F80] py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    Add Custom Question to Tracker
                  </button>
                </div>
              </div>
            )}

            <div className="mt-4 space-y-4">
              {/* Date */}
              <div>
                <label
                  htmlFor="checkin-date"
                  className="block text-xs font-semibold text-[#0F2942]"
                >
                  Date of check-in
                </label>
                <input
                  id="checkin-date"
                  type="date"
                  max={getTodayStr()}
                  min={activeEnrolled.startDate}
                  value={checkInDate}
                  onChange={(e) => {
                    setCheckInDate(e.target.value);
                    setFormError(null);
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2942] tabular-nums outline-hidden focus:border-[#347DB7]"
                />
              </div>

              {/* Dynamic Self-Assessment Scales */}
              {resolvedMetrics.map((metric) => {
                const val = scores[metric.key] ?? 3;
                return (
                  <div
                    key={metric.key}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F2942]">
                        {metric.label}
                        {metric.isCustom && (
                          <span className="ml-1.5 text-[10px] font-medium text-[#347DB7]">
                            (Custom)
                          </span>
                        )}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#174F80] tabular-nums">
                          {val} / 5
                        </span>
                        {metric.isCustom && (
                          <button
                            type="button"
                            onClick={() =>
                              removeCustomMetricFromEnrolled(activeEnrolled.id, metric.key)
                            }
                            aria-label={`Remove ${metric.label}`}
                            className="text-[#6B7E93] hover:text-red-600"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#6B7E93]">{metric.helperText}</p>
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() =>
                            setScores((prev) => ({ ...prev, [metric.key]: num }))
                          }
                          className={`rounded-lg border py-1.5 text-xs font-semibold tabular-nums transition-all ${
                            val === num
                              ? 'border-[#174F80] bg-[#174F80] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#0F2942] hover:border-[#347DB7]'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] text-[#6B7E93]">
                      <span>{metric.lowAnchor}</span>
                      <span>{metric.highAnchor}</span>
                    </div>
                  </div>
                );
              })}

              {/* Written observations */}
              <div>
                <label
                  htmlFor="checkin-notes"
                  className="block text-xs font-semibold text-[#0F2942]"
                >
                  Written observations (optional)
                </label>
                <textarea
                  id="checkin-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Note any visible changes, routine adjustments, or how your skin/hair felt this week..."
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                />
              </div>

              {/* Optional Photo Diary */}
              {preferences.allowOptionalPhotos && (
                <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942]">
                      <Camera className="h-3.5 w-3.5 text-[#347DB7]" />
                      Optional local photo note
                    </span>
                    {photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => setPhotoDataUrl(undefined)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                        Remove
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-[#6B7E93]">
                    Stored exclusively in your browser localStorage. Never uploaded.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="mt-2 block w-full text-xs text-[#4A6078] file:mr-3 file:rounded-lg file:border-0 file:bg-[#EAF3FC] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#174F80]"
                  />
                  {photoDataUrl && (
                    <img
                      src={photoDataUrl}
                      alt="Local check-in preview"
                      className="mt-2 h-20 w-24 rounded-lg border border-[#E2E8F0] object-cover"
                    />
                  )}
                </div>
              )}

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174F80] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
              >
                <Send className="h-4 w-4" />
                {editingCheckIn ? 'Save Updated Check-in' : 'Submit Check-in'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
