import React, { useState } from 'react';
import {
  CalendarCheck2,
  Check,
  Clock,
  Edit3,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useJourney } from '../context/JourneyContext';
import { EnrolledProduct, UsageFrequency } from '../types';
import {
  calculateRoutineConsistency,
  formatShortDate,
  getDefaultScheduleDays,
  getRecentDateStrings,
  getTodayStr,
} from '../utils/routineStats';
import { ProductImage } from './ProductImage';

const WEEKDAYS = [
  { day: 0, label: 'Sun' },
  { day: 1, label: 'Mon' },
  { day: 2, label: 'Tue' },
  { day: 3, label: 'Wed' },
  { day: 4, label: 'Thu' },
  { day: 5, label: 'Fri' },
  { day: 6, label: 'Sat' },
];

const FREQUENCIES: UsageFrequency[] = [
  'Daily (Once a day)',
  'Twice Daily',
  'Every Other Day',
  '3x per Week',
  'Custom Weekly Schedule',
];

export const MyRoutineView: React.FC = () => {
  const {
    dataset,
    productMap,
    toggleRoutineLog,
    updateProductSchedule,
    removeEnrolledProduct,
    setCurrentView,
  } = useJourney();

  const { enrolledProducts, routineLogs } = dataset;
  const todayStr = getTodayStr();
  const last7Dates = getRecentDateStrings(7);
  const consistency = calculateRoutineConsistency(enrolledProducts, routineLogs, 14);
  const weeklyConsistency = calculateRoutineConsistency(enrolledProducts, routineLogs, 7);

  const [editingScheduleFor, setEditingScheduleFor] = useState<EnrolledProduct | null>(
    null
  );
  const [editFreq, setEditFreq] = useState<UsageFrequency>('Daily (Once a day)');
  const [editDays, setEditDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  const openScheduleEditor = (ep: EnrolledProduct) => {
    setEditingScheduleFor(ep);
    setEditFreq(ep.frequency);
    setEditDays(ep.scheduleDays);
  };

  const handleSaveSchedule = () => {
    if (!editingScheduleFor || editDays.length === 0) return;
    updateProductSchedule(editingScheduleFor.id, editFreq, editDays);
    setEditingScheduleFor(null);
  };

  if (enrolledProducts.length === 0) {
    return (
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3FC] text-[#174F80]">
          <CalendarCheck2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-[#174F80]">
          Your routine checklist is empty
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4A6078]">
          Add any Be Bodywise product to generate your daily usage checklist, weekly schedule, and adherence consistency score.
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

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#347DB7]">7-Day Routine Consistency</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#174F80] tabular-nums">
                {weeklyConsistency.percentage}%
              </h2>
            </div>
            <p className="text-xs font-medium text-[#4A6078] tabular-nums">
              {weeklyConsistency.completedCount} / {weeklyConsistency.scheduledCount} scheduled uses
            </p>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#EAF3FC]">
            <motion.div
              className="h-full rounded-full bg-[#347DB7]"
              initial={{ width: 0 }}
              animate={{ width: `${weeklyConsistency.percentage}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <p className="mt-2.5 text-xs text-[#6B7E93]">
            Calculated strictly from your recorded routine entries against your scheduled days.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#6B7E93]">14-Day Adherence</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0F2942] tabular-nums">
                {consistency.percentage}%
              </h2>
            </div>
            <p className="text-xs font-medium text-[#4A6078] tabular-nums">
              {consistency.missedEntries.length} missed entr
              {consistency.missedEntries.length === 1 ? 'y' : 'ies'}
            </p>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
            <motion.div
              className="h-full rounded-full bg-[#174F80]"
              initial={{ width: 0 }}
              animate={{ width: `${consistency.percentage}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <p className="mt-2.5 text-xs text-[#6B7E93]">
            Consistent usage makes weekly progress evaluations much easier to interpret.
          </p>
        </div>
      </div>

      {/* Daily Checklist + 7-Day Matrix */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#174F80]">
              Daily Checklist &amp; 7-Day Activity
            </h3>
            <p className="text-xs text-[#4A6078]">
              Mark products as used today ({formatShortDate(todayStr)}) or update recent days.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentView('products')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF3FC] px-3.5 py-2 text-xs font-semibold text-[#174F80] hover:bg-[#D6E7F8]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Product
          </button>
        </div>

        <div className="mt-5 divide-y divide-[#E2E8F0]">
          {enrolledProducts.map((enrolled) => {
            const product = productMap[enrolled.productId];
            if (!product) return null;

            const todayCompleted = routineLogs.some(
              (l) =>
                l.enrolledProductId === enrolled.id &&
                l.date === todayStr &&
                l.completed
            );

            return (
              <div key={enrolled.id} className="py-5 first:pt-2 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0]">
                      <ProductImage product={product} compact aspectClass="h-full w-full" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="truncate font-display text-sm font-bold text-[#0F2942]">
                        {product.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#4A6078]">
                        {enrolled.frequency} · Focus: {enrolled.primaryConcern}
                      </p>
                      <div className="mt-1 flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => openScheduleEditor(enrolled)}
                          className="inline-flex items-center gap-1 font-semibold text-[#347DB7] hover:text-[#174F80]"
                        >
                          <Edit3 className="h-3 w-3" />
                          Edit Schedule
                        </button>

                        {confirmRemoveId === enrolled.id ? (
                          <span className="inline-flex items-center gap-2 text-red-700">
                            <span>Remove?</span>
                            <button
                              type="button"
                              onClick={() => {
                                removeEnrolledProduct(enrolled.id);
                                setConfirmRemoveId(null);
                              }}
                              className="font-bold underline"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveId(null)}
                              className="text-[#4A6078]"
                            >
                              Cancel
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmRemoveId(enrolled.id)}
                            className="inline-flex items-center gap-1 text-[#6B7E93] hover:text-red-600"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleRoutineLog(enrolled.id, todayStr)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      todayCompleted
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-[#174F80] bg-[#174F80] text-white hover:bg-[#347DB7]'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    {todayCompleted ? 'Completed Today' : 'Mark Used Today'}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-7 gap-2">
                  {last7Dates.map((dateStr) => {
                    const d = new Date(dateStr + 'T00:00:00');
                    const dow = d.getDay();
                    const dayShort = d.toLocaleDateString('en-US', { weekday: 'short' });
                    const dayNum = d.getDate();
                    const isScheduled = enrolled.scheduleDays.includes(dow);
                    const isCompleted = routineLogs.some(
                      (l) =>
                        l.enrolledProductId === enrolled.id &&
                        l.date === dateStr &&
                        l.completed
                    );
                    const beforeStart = dateStr < enrolled.startDate;

                    return (
                      <button
                        key={dateStr}
                        type="button"
                        disabled={beforeStart}
                        onClick={() => toggleRoutineLog(enrolled.id, dateStr)}
                        className={`flex flex-col items-center rounded-xl border py-2 text-center transition-all ${
                          beforeStart
                            ? 'cursor-not-allowed border-[#F1F5F9] bg-[#F8FAFC] opacity-40'
                            : isCompleted
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : isScheduled
                                ? 'border-[#D6E4F0] bg-[#EAF3FC]/55 text-[#174F80] hover:border-[#347DB7]'
                                : 'border-[#E2E8F0] bg-white text-[#6B7E93] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <span className="text-[10px] font-medium">{dayShort}</span>
                        <span className="mt-0.5 text-xs font-bold tabular-nums">{dayNum}</span>
                        <span className="mt-1 h-4 flex items-center justify-center">
                          {isCompleted ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : isScheduled && dateStr < todayStr ? (
                            <span className="text-[10px] font-semibold text-amber-700">Missed</span>
                          ) : isScheduled ? (
                            <span className="text-[10px] text-[#347DB7]">Due</span>
                          ) : (
                            <span className="text-[10px] text-[#94A3B8]">Rest</span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Missed Routine Entries Log */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#347DB7]" />
          <h3 className="font-display text-base font-bold text-[#0F2942]">
            Missed Routine Entries (Last 14 Days)
          </h3>
        </div>

        {consistency.missedEntries.length === 0 ? (
          <p className="mt-3 text-xs text-emerald-700 font-medium">
            Zero missed scheduled days recorded in the past 14 days.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[#E2E8F0]">
            {consistency.missedEntries.slice(0, 8).map((entry) => {
              const ep = enrolledProducts.find((e) => e.id === entry.enrolledProductId);
              const prod = ep ? productMap[ep.productId] : null;
              return (
                <div
                  key={`${entry.enrolledProductId}-${entry.date}`}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-semibold text-[#0F2942]">
                      {prod?.shortName ?? 'Product'}
                    </span>
                    <span className="mx-1.5 text-[#94A3B8]">·</span>
                    <span className="text-[#4A6078] tabular-nums">
                      Scheduled on {formatShortDate(entry.date)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleRoutineLog(entry.enrolledProductId, entry.date)}
                    className="rounded-lg border border-[#D6E4F0] bg-[#EAF3FC]/70 px-2.5 py-1 text-[11px] font-semibold text-[#174F80] hover:bg-[#EAF3FC]"
                  >
                    Mark as Used
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Schedule Modal */}
      {editingScheduleFor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={() => setEditingScheduleFor(null)}
            className="fixed inset-0 bg-[#0F2942]/45"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#D6E4F0] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#174F80]">
                Edit Routine Schedule
              </h3>
              <button
                type="button"
                onClick={() => setEditingScheduleFor(null)}
                className="rounded-lg p-1 text-[#4A6078] hover:bg-[#EAF3FC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-[#4A6078]">
              {productMap[editingScheduleFor.productId]?.name}
            </p>

            <div className="mt-4 space-y-3">
              <label className="block text-xs font-semibold text-[#0F2942]">
                Frequency preset
              </label>
              <select
                value={editFreq}
                onChange={(e) => {
                  const val = e.target.value as UsageFrequency;
                  setEditFreq(val);
                  if (val !== 'Custom Weekly Schedule') {
                    setEditDays(getDefaultScheduleDays(val));
                  }
                }}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F2942]"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>

              <div>
                <p className="text-xs font-semibold text-[#0F2942]">Scheduled days</p>
                <div className="mt-2 grid grid-cols-7 gap-1.5">
                  {WEEKDAYS.map((wd) => {
                    const selected = editDays.includes(wd.day);
                    return (
                      <button
                        key={wd.day}
                        type="button"
                        onClick={() => {
                          setEditFreq('Custom Weekly Schedule');
                          setEditDays((prev) =>
                            prev.includes(wd.day)
                              ? prev.filter((d) => d !== wd.day)
                              : [...prev, wd.day].sort((a, b) => a - b)
                          );
                        }}
                        className={`rounded-lg border py-2 text-xs font-semibold ${
                          selected
                            ? 'border-[#174F80] bg-[#174F80] text-white'
                            : 'border-[#CBD5E1] bg-white text-[#4A6078]'
                        }`}
                      >
                        {wd.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingScheduleFor(null)}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-[#4A6078] hover:bg-[#F6F8FB]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={editDays.length === 0}
                onClick={handleSaveSchedule}
                className="rounded-lg bg-[#174F80] px-4 py-2 text-xs font-semibold text-white hover:bg-[#347DB7] disabled:opacity-50"
              >
                Save Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
