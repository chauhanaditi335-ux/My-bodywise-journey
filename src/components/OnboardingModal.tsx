import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Edit3,
  Layers,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { CheckInMetricDefinition, UsageFrequency } from '../types';
import { getDefaultScheduleDays, getTodayStr } from '../utils/routineStats';
import {
  getSuggestedCustomQuestions,
  resolveBaseMetricsForProduct,
} from '../utils/trackingEngine';
import { ProductImage } from './ProductImage';

const FREQUENCY_OPTIONS: { value: UsageFrequency; subtitle: string }[] = [
  { value: 'Daily (Once a day)', subtitle: 'Every day at a consistent time' },
  { value: 'Twice Daily', subtitle: 'Morning and evening application' },
  { value: 'Every Other Day', subtitle: 'Alternating days (e.g., 3–4x weekly)' },
  { value: '3x per Week', subtitle: 'Three scheduled days per week' },
  { value: 'Custom Weekly Schedule', subtitle: 'Choose specific days of the week' },
];

const WEEKDAYS = [
  { day: 0, label: 'Sun' },
  { day: 1, label: 'Mon' },
  { day: 2, label: 'Tue' },
  { day: 3, label: 'Wed' },
  { day: 4, label: 'Thu' },
  { day: 5, label: 'Fri' },
  { day: 6, label: 'Sat' },
];

export const OnboardingModal: React.FC = () => {
  const {
    onboardingProduct,
    closeOnboarding,
    enrollProduct,
    productMap,
    setCurrentView,
    setSelectedTrackerEnrolledId,
    showToast,
  } = useJourney();

  const [step, setStep] = useState<number>(1);
  const [primaryConcern, setPrimaryConcern] = useState('');
  const [customConcern, setCustomConcern] = useState('');
  const [startDate, setStartDate] = useState(getTodayStr());
  const [baselineScores, setBaselineScores] = useState<Record<string, number>>({});
  const [customMetrics, setCustomMetrics] = useState<CheckInMetricDefinition[]>([]);
  const [newQuestionLabel, setNewQuestionLabel] = useState('');
  const [newQuestionLow, setNewQuestionLow] = useState('Severe / poor');
  const [newQuestionHigh, setNewQuestionHigh] = useState('Clear / improved');
  const [baselineNotes, setBaselineNotes] = useState('');
  const [frequency, setFrequency] = useState<UsageFrequency>('Daily (Once a day)');
  const [scheduleDays, setScheduleDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [goal, setGoal] = useState('');
  const [targetWeeks, setTargetWeeks] = useState<number>(8);
  const [error, setError] = useState<string | null>(null);
  const [completedEnrolledId, setCompletedEnrolledId] = useState<string | null>(null);

  const baseMetrics = onboardingProduct
    ? resolveBaseMetricsForProduct(onboardingProduct)
    : [];
  const allMetrics = [...baseMetrics, ...customMetrics];
  const suggestedCustom = onboardingProduct
    ? getSuggestedCustomQuestions(onboardingProduct)
    : [];

  useEffect(() => {
    if (onboardingProduct) {
      setStep(1);
      setPrimaryConcern(onboardingProduct.concerns[0] || '');
      setCustomConcern('');
      setStartDate(getTodayStr());
      const initialMetrics = resolveBaseMetricsForProduct(onboardingProduct);
      const initialScores: Record<string, number> = {};
      initialMetrics.forEach((m) => {
        initialScores[m.key] = 3;
      });
      setBaselineScores(initialScores);
      setCustomMetrics([]);
      setNewQuestionLabel('');
      setBaselineNotes('');
      setFrequency(onboardingProduct.defaultFrequency);
      setScheduleDays(getDefaultScheduleDays(onboardingProduct.defaultFrequency));
      setGoal(onboardingProduct.suggestedGoals[0] || '');
      setTargetWeeks(8);
      setError(null);
      setCompletedEnrolledId(null);
    }
  }, [onboardingProduct]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onboardingProduct) {
        closeOnboarding();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onboardingProduct, closeOnboarding]);

  if (!onboardingProduct) return null;

  const todayStr = getTodayStr();

  const computeBaselineOverall = () => {
    const vals = allMetrics.map((m) => baselineScores[m.key] ?? 3);
    if (vals.length === 0) return 3;
    const sum = vals.reduce((acc, v) => acc + v, 0);
    return Number((sum / vals.length).toFixed(1));
  };

  const resolvedConcern =
    primaryConcern === '__custom__' ? customConcern.trim() : primaryConcern;

  const handleAddCustomQuestion = (preset?: CheckInMetricDefinition) => {
    const metric: CheckInMetricDefinition = preset
      ? { ...preset, isCustom: true }
      : {
          key: `custom_${Date.now()}`,
          label: newQuestionLabel.trim(),
          lowAnchor: newQuestionLow.trim() || 'Poor / severe',
          midAnchor: 'Unchanged',
          highAnchor: newQuestionHigh.trim() || 'Improved',
          helperText: 'Custom personal tracking question.',
          isCustom: true,
        };

    if (!metric.label) return;
    if (allMetrics.some((m) => m.label.toLowerCase() === metric.label.toLowerCase())) {
      return;
    }

    setCustomMetrics((prev) => [...prev, metric]);
    setBaselineScores((prev) => ({ ...prev, [metric.key]: 3 }));
    if (!preset) {
      setNewQuestionLabel('');
    }
  };

  const handleRemoveCustomQuestion = (key: string) => {
    setCustomMetrics((prev) => prev.filter((m) => m.key !== key));
  };

  const validateCurrentStep = (): boolean => {
    setError(null);
    if (step === 1) {
      if (!resolvedConcern) {
        setError('Please select or describe your primary concern.');
        return false;
      }
    } else if (step === 2) {
      if (!startDate) {
        setError('Please pick the date you started or plan to start using this product.');
        return false;
      }
      if (startDate > todayStr) {
        setError('Start date cannot be in the future.');
        return false;
      }
    } else if (step === 4) {
      if (scheduleDays.length === 0) {
        setError('Select at least one scheduled day per week.');
        return false;
      }
    } else if (step === 5) {
      if (!goal.trim()) {
        setError('Please enter or select a personal goal to guide your tracking.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step < 6) {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    setError(null);
    if (step > 1 && step <= 6) {
      setStep((s) => s - 1);
    }
  };

  const handleFinish = () => {
    if (!validateCurrentStep()) return;

    // If this is a Product Kit/Combo, enroll each constituent product separately
    // under a shared kitGroupId so the user can track each item individually AND view a kit summary!
    if (onboardingProduct.kitItems && onboardingProduct.kitItems.length > 0) {
      const kitGroupId = `kit-${Date.now()}`;
      let firstId: string | null = null;
      onboardingProduct.kitItems.forEach((itemId) => {
        const itemProduct = productMap[itemId];
        if (!itemProduct) return;
        const itemMetrics = resolveBaseMetricsForProduct(itemProduct);
        const itemBaselineScores: Record<string, number> = {};
        itemMetrics.forEach((m) => {
          itemBaselineScores[m.key] = computeBaselineOverall() >= 3 ? 3 : 2;
        });
        const enrolled = enrollProduct({
          productId: itemProduct.id,
          primaryConcern: resolvedConcern,
          startDate,
          baselineScores: itemBaselineScores,
          baselineOverall: computeBaselineOverall(),
          baselineNotes: baselineNotes.trim()
            ? `[${onboardingProduct.shortName}] ${baselineNotes.trim()}`
            : `Enrolled via ${onboardingProduct.name}`,
          frequency: itemProduct.defaultFrequency,
          scheduleDays: getDefaultScheduleDays(itemProduct.defaultFrequency),
          goal: goal.trim(),
          targetWeeks,
          customMetrics,
          kitGroupId,
          kitProductId: onboardingProduct.id,
        });
        if (!firstId) firstId = enrolled.id;
      });
      setCompletedEnrolledId(firstId);
      showToast(
        'Kit added to your routine',
        `${onboardingProduct.kitItems.length} products enrolled individually under ${onboardingProduct.shortName}.`
      );
      setStep(7);
      return;
    }

    const enrolled = enrollProduct({
      productId: onboardingProduct.id,
      primaryConcern: resolvedConcern,
      startDate,
      baselineScores,
      baselineOverall: computeBaselineOverall(),
      baselineNotes: baselineNotes.trim(),
      frequency,
      scheduleDays,
      goal: goal.trim(),
      targetWeeks,
      customMetrics,
    });
    setCompletedEnrolledId(enrolled.id);
    showToast('Added to your routine', `${onboardingProduct.shortName} is ready to track.`);
    setStep(7);
  };

  const setRelativeStartDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    setStartDate(d.toISOString().slice(0, 10));
    setError(null);
  };

  const toggleDay = (dayIndex: number) => {
    setScheduleDays((prev) =>
      prev.includes(dayIndex)
        ? prev.filter((d) => d !== dayIndex)
        : [...prev, dayIndex].sort((a, b) => a - b)
    );
  };

  const progressPercent = step >= 7 ? 100 : Math.round((step / 6) * 100);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeOnboarding}
          className="fixed inset-0 bg-[#0F2942]/50 backdrop-blur-[2px]"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white shadow-2xl shadow-[#174F80]/15"
        >
          {/* Header */}
          <div className="border-b border-[#E2E8F0] px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#347DB7]">
                  Personal Onboarding · {onboardingProduct.category}
                </p>
                <h2
                  id="onboarding-title"
                  className="truncate font-display text-lg font-bold text-[#174F80]"
                >
                  {onboardingProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeOnboarding}
                aria-label="Close onboarding"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4A6078] transition-colors hover:bg-[#EAF3FC] hover:text-[#174F80]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {step <= 6 && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-[#4A6078]">
                  <span className="font-medium text-[#0F2942]">
                    {step <= 5 ? `Step ${step} of 5` : 'Review & Confirm'}
                  </span>
                  <span className="tabular-nums">{progressPercent}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EAF3FC]">
                  <motion.div
                    className="h-full rounded-full bg-[#347DB7]"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Step Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    What is your primary concern?
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    Select the outcome area you want to focus on when evaluating this product.
                  </p>

                  {onboardingProduct.kitItems && onboardingProduct.kitItems.length > 0 && (
                    <div className="mt-4 rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/65 p-3.5 text-xs text-[#174F80]">
                      <p className="flex items-center gap-1.5 font-bold">
                        <Layers className="h-4 w-4" />
                        Kit Enrollment Mode
                      </p>
                      <p className="mt-1 text-[#0F2942]">
                        Completing onboarding will automatically enroll all{' '}
                        {onboardingProduct.kitItems.length} items inside this kit so you can track each product individually and view a combined kit summary.
                      </p>
                    </div>
                  )}

                  <div className="mt-5 grid gap-2.5">
                    {onboardingProduct.concerns.map((concern) => {
                      const active = primaryConcern === concern;
                      return (
                        <button
                          key={concern}
                          type="button"
                          onClick={() => {
                            setPrimaryConcern(concern);
                            setError(null);
                          }}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                            active
                              ? 'border-[#347DB7] bg-[#EAF3FC] text-[#174F80]'
                              : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#4A91C9] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <span>{concern}</span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#347DB7] bg-[#347DB7] text-white'
                                : 'border-[#CBD5E1]'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => {
                        setPrimaryConcern('__custom__');
                        setError(null);
                      }}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${
                        primaryConcern === '__custom__'
                          ? 'border-[#347DB7] bg-[#EAF3FC] text-[#174F80]'
                          : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#4A91C9] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span>Other personal focus</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          primaryConcern === '__custom__'
                            ? 'border-[#347DB7] bg-[#347DB7] text-white'
                            : 'border-[#CBD5E1]'
                        }`}
                      >
                        {primaryConcern === '__custom__' && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    {primaryConcern === '__custom__' && (
                      <input
                        type="text"
                        value={customConcern}
                        onChange={(e) => setCustomConcern(e.target.value)}
                        placeholder="Describe what you're monitoring..."
                        className="mt-1 w-full rounded-xl border border-[#347DB7] bg-white px-4 py-2.5 text-sm text-[#0F2942] outline-hidden focus:ring-2 focus:ring-[#347DB7]/25"
                      />
                    )}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    When did you start using this product?
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    Your start date anchors your timeline so you can see how many weeks you have consistently tracked.
                  </p>

                  <div className="mt-5">
                    <label
                      htmlFor="onboarding-start-date"
                      className="block text-xs font-semibold text-[#0F2942]"
                    >
                      Routine start date
                    </label>
                    <div className="relative mt-2">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#347DB7]" />
                      <input
                        id="onboarding-start-date"
                        type="date"
                        max={todayStr}
                        value={startDate}
                        onChange={(e) => {
                          setStartDate(e.target.value);
                          setError(null);
                        }}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white py-3 pr-4 pl-10 text-sm font-medium text-[#0F2942] tabular-nums outline-hidden focus:border-[#347DB7] focus:ring-2 focus:ring-[#347DB7]/20"
                      />
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-medium text-[#4A6078]">Quick presets</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {[
                          { label: 'Starting today', days: 0 },
                          { label: '1 week ago', days: 7 },
                          { label: '2 weeks ago', days: 14 },
                          { label: '1 month ago', days: 30 },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setRelativeStartDate(preset.days)}
                            className="rounded-lg border border-[#D6E4F0] bg-[#EAF3FC]/60 px-3 py-1.5 text-xs font-medium text-[#174F80] transition-colors hover:bg-[#EAF3FC]"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    What is your current condition?
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    Establish your starting baseline (1 = poor/severe, 5 = clear/optimal). You can also add custom tracking questions tailored to your product.
                  </p>

                  <div className="mt-5 space-y-4">
                    {allMetrics.map((metric) => {
                      const val = baselineScores[metric.key] ?? 3;
                      return (
                        <div
                          key={metric.key}
                          className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0F2942]">
                              {metric.label}
                              {metric.isCustom && (
                                <span className="ml-2 text-[11px] font-medium text-[#347DB7]">
                                  (Custom)
                                </span>
                              )}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-semibold text-[#174F80] tabular-nums">
                                {val} / 5
                              </span>
                              {metric.isCustom && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveCustomQuestion(metric.key)}
                                  aria-label={`Remove ${metric.label}`}
                                  className="text-[#6B7E93] hover:text-red-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="mt-0.5 text-xs text-[#4A6078]">{metric.helperText}</p>
                          <div className="mt-3 grid grid-cols-5 gap-2">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() =>
                                  setBaselineScores((prev) => ({ ...prev, [metric.key]: num }))
                                }
                                className={`rounded-lg border py-2 text-sm font-semibold tabular-nums transition-all ${
                                  val === num
                                    ? 'border-[#174F80] bg-[#174F80] text-white'
                                    : 'border-[#CBD5E1] bg-white text-[#0F2942] hover:border-[#347DB7]'
                                }`}
                              >
                                {num}
                              </button>
                            ))}
                          </div>
                          <div className="mt-1.5 flex justify-between text-[11px] text-[#6B7E93]">
                            <span>{metric.lowAnchor}</span>
                            <span>{metric.highAnchor}</span>
                          </div>
                        </div>
                      );
                    })}

                    {/* Add Custom Tracking Question Builder */}
                    <div className="rounded-xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-4">
                      <p className="text-xs font-bold text-[#174F80]">
                        Add a custom tracking question (optional)
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#4A6078]">
                        Customize your tracker if you want to record something specific (e.g., stretch mark appearance, scalp flaking, heel cracks).
                      </p>

                      {suggestedCustom.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {suggestedCustom.map((sug) => {
                            const already = allMetrics.some(
                              (m) => m.label.toLowerCase() === sug.label.toLowerCase()
                            );
                            if (already) return null;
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

                      <div className="mt-3 grid gap-2 sm:grid-cols-12">
                        <input
                          type="text"
                          value={newQuestionLabel}
                          onChange={(e) => setNewQuestionLabel(e.target.value)}
                          placeholder="Custom question label..."
                          className="sm:col-span-6 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                        />
                        <input
                          type="text"
                          value={newQuestionLow}
                          onChange={(e) => setNewQuestionLow(e.target.value)}
                          placeholder="1 = ..."
                          className="sm:col-span-2 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F2942] outline-hidden"
                        />
                        <input
                          type="text"
                          value={newQuestionHigh}
                          onChange={(e) => setNewQuestionHigh(e.target.value)}
                          placeholder="5 = ..."
                          className="sm:col-span-2 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#0F2942] outline-hidden"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddCustomQuestion()}
                          disabled={!newQuestionLabel.trim()}
                          className="sm:col-span-2 rounded-lg bg-[#174F80] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="baseline-notes"
                        className="block text-xs font-semibold text-[#0F2942]"
                      >
                        Optional starting observation note
                      </label>
                      <textarea
                        id="baseline-notes"
                        rows={2}
                        value={baselineNotes}
                        onChange={(e) => setBaselineNotes(e.target.value)}
                        placeholder="e.g., Noticing shedding mostly during wash days..."
                        className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7] focus:ring-2 focus:ring-[#347DB7]/20"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    How frequently do you use the product?
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    Your routine checklist and consistency score will calculate directly against this schedule.
                  </p>

                  <div className="mt-5 grid gap-2.5">
                    {FREQUENCY_OPTIONS.map((opt) => {
                      const active = frequency === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setFrequency(opt.value);
                            if (opt.value !== 'Custom Weekly Schedule') {
                              setScheduleDays(getDefaultScheduleDays(opt.value));
                            }
                            setError(null);
                          }}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                            active
                              ? 'border-[#347DB7] bg-[#EAF3FC] text-[#174F80]'
                              : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#4A91C9]'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold">{opt.value}</p>
                            <p className="text-xs text-[#4A6078]">{opt.subtitle}</p>
                          </div>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#347DB7] bg-[#347DB7] text-white'
                                : 'border-[#CBD5E1]'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <p className="text-xs font-semibold text-[#0F2942]">
                      Scheduled days of the week
                    </p>
                    <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                      {WEEKDAYS.map((wd) => {
                        const selected = scheduleDays.includes(wd.day);
                        return (
                          <button
                            key={wd.day}
                            type="button"
                            onClick={() => {
                              setFrequency('Custom Weekly Schedule');
                              toggleDay(wd.day);
                            }}
                            className={`rounded-lg border py-2 text-xs font-semibold transition-all ${
                              selected
                                ? 'border-[#174F80] bg-[#174F80] text-white'
                                : 'border-[#CBD5E1] bg-white text-[#4A6078] hover:border-[#347DB7]'
                            }`}
                          >
                            {wd.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    What would you like to achieve?
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    Set a clear, realistic personal goal and a review checkpoint window.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#0F2942]">Suggested goals</p>
                      <div className="mt-2 flex flex-col gap-2">
                        {onboardingProduct.suggestedGoals.map((sg) => (
                          <button
                            key={sg}
                            type="button"
                            onClick={() => {
                              setGoal(sg);
                              setError(null);
                            }}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                              goal === sg
                                ? 'border-[#347DB7] bg-[#EAF3FC] text-[#174F80]'
                                : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#4A91C9]'
                            }`}
                          >
                            {sg}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="personal-goal-input"
                        className="block text-xs font-semibold text-[#0F2942]"
                      >
                        Your personal goal statement
                      </label>
                      <input
                        id="personal-goal-input"
                        type="text"
                        value={goal}
                        onChange={(e) => {
                          setGoal(e.target.value);
                          setError(null);
                        }}
                        placeholder="Write what success looks like for you..."
                        className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7] focus:ring-2 focus:ring-[#347DB7]/20"
                      />
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#0F2942]">
                        Evaluation checkpoint horizon
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {[4, 8, 12].map((w) => (
                          <button
                            key={w}
                            type="button"
                            onClick={() => setTargetWeeks(w)}
                            className={`rounded-xl border py-2.5 text-xs font-semibold tabular-nums transition-all ${
                              targetWeeks === w
                                ? 'border-[#174F80] bg-[#174F80] text-white'
                                : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#347DB7]'
                            }`}
                          >
                            {w} Weeks
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div
                  key="step-6"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-display text-xl font-bold text-[#0F2942]">
                    Review your routine plan
                  </h3>
                  <p className="mt-1 text-sm text-[#4A6078]">
                    You can edit any answer before adding this product to your routine.
                  </p>

                  <div className="mt-5 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                    {[
                      { label: 'Primary Concern', value: resolvedConcern, editStep: 1 },
                      { label: 'Start Date', value: startDate, editStep: 2 },
                      {
                        label: 'Starting Baseline',
                        value: `${computeBaselineOverall()} / 5.0 average (${allMetrics.length} metrics)`,
                        editStep: 3,
                      },
                      { label: 'Usage Frequency', value: frequency, editStep: 4 },
                      {
                        label: 'Personal Goal',
                        value: `${goal} (${targetWeeks}-week review)`,
                        editStep: 5,
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs text-[#6B7E93]">{row.label}</p>
                          <p className="truncate text-sm font-semibold text-[#0F2942]">
                            {row.value}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(row.editStep)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#347DB7] hover:bg-[#EAF3FC]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 7 && (
                <motion.div
                  key="step-7"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className="py-4 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3FC] text-[#174F80]">
                    <CheckCircle2 className="h-8 w-8 text-[#347DB7]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#174F80]">
                    Added to your routine
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4A6078]">
                    Your baseline for{' '}
                    <span className="font-semibold text-[#0F2942]">
                      {onboardingProduct.shortName}
                    </span>{' '}
                    is saved locally. Log weekly check-ins to chart self-reported progress over your{' '}
                    {targetWeeks}-week review window.
                  </p>

                  <div className="mx-auto mt-6 flex max-w-sm items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-left">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                      <ProductImage product={onboardingProduct} compact aspectClass="h-full w-full" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0F2942]">
                        {onboardingProduct.shortName}
                      </p>
                      <p className="truncate text-xs text-[#4A6078]">
                        {resolvedConcern} · {frequency}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (completedEnrolledId) {
                          setSelectedTrackerEnrolledId(completedEnrolledId);
                        }
                        closeOnboarding();
                        setCurrentView('tracker');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#174F80] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
                    >
                      <Target className="h-4 w-4" />
                      Open Progress Tracker
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeOnboarding();
                        setCurrentView('routine');
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2942] transition-colors hover:bg-[#EAF3FC]"
                    >
                      <Sparkles className="h-4 w-4 text-[#347DB7]" />
                      View My Routine
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}
          </div>

          {/* Footer Navigation */}
          {step <= 6 && (
            <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <button
                type="button"
                onClick={step === 1 ? closeOnboarding : handleBack}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-[#4A6078] transition-colors hover:bg-[#EAF3FC] hover:text-[#174F80]"
              >
                {step > 1 && <ArrowLeft className="h-4 w-4" />}
                {step === 1 ? 'Cancel' : 'Back'}
              </button>

              {step < 6 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#174F80] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
                >
                  Next Step
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#174F80] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Save & Start Tracking
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
