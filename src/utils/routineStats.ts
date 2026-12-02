import { EnrolledProduct, RoutineLog, UsageFrequency, WeeklyCheckIn } from '../types';

export function getDefaultScheduleDays(frequency: UsageFrequency): number[] {
  switch (frequency) {
    case 'Daily (Once a day)':
    case 'Twice Daily':
      return [0, 1, 2, 3, 4, 5, 6];
    case 'Every Other Day':
      return [0, 1, 3, 5];
    case '3x per Week':
      return [1, 3, 5];
    default:
      return [1, 3, 5];
  }
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function daysBetweenDates(startStr: string, endStr: string): number {
  const a = new Date(startStr + 'T00:00:00');
  const b = new Date(endStr + 'T00:00:00');
  return Math.max(0, Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)));
}

export function getRecentDateStrings(count: number): string[] {
  const result: string[] = [];
  const today = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push(d.toISOString().slice(0, 10));
  }
  return result;
}

export interface ConsistencySummary {
  percentage: number;
  completedCount: number;
  scheduledCount: number;
  missedEntries: Array<{
    enrolledProductId: string;
    date: string;
  }>;
}

export function calculateRoutineConsistency(
  enrolledProducts: EnrolledProduct[],
  routineLogs: RoutineLog[],
  lookbackDays = 14
): ConsistencySummary {
  if (enrolledProducts.length === 0) {
    return { percentage: 0, completedCount: 0, scheduledCount: 0, missedEntries: [] };
  }

  const today = getTodayStr();
  const windowDates = getRecentDateStrings(lookbackDays);
  const logMap = new Map<string, boolean>();
  for (const log of routineLogs) {
    logMap.set(`${log.enrolledProductId}_${log.date}`, log.completed);
  }

  let scheduledCount = 0;
  let completedCount = 0;
  const missedEntries: Array<{ enrolledProductId: string; date: string }> = [];

  for (const enrolled of enrolledProducts) {
    for (const dateStr of windowDates) {
      if (dateStr < enrolled.startDate) continue;
      // Don't count today as "missed" before the day is over unless already logged,
      // though if logged completed today, count it in both scheduled and completed.
      const dow = new Date(dateStr + 'T00:00:00').getDay();
      const isScheduled = enrolled.scheduleDays.includes(dow);
      if (!isScheduled) continue;

      const isCompleted = logMap.get(`${enrolled.id}_${dateStr}`) === true;

      if (dateStr === today) {
        if (isCompleted) {
          scheduledCount += 1;
          completedCount += 1;
        }
        continue;
      }

      scheduledCount += 1;
      if (isCompleted) {
        completedCount += 1;
      } else {
        missedEntries.push({ enrolledProductId: enrolled.id, date: dateStr });
      }
    }
  }

  const percentage =
    scheduledCount === 0 ? 100 : Math.round((completedCount / scheduledCount) * 100);

  return {
    percentage,
    completedCount,
    scheduledCount,
    missedEntries: missedEntries.sort((a, b) => b.date.localeCompare(a.date)),
  };
}

export function getNextCheckInInfo(
  enrolledProducts: EnrolledProduct[],
  checkIns: WeeklyCheckIn[],
  cadence: 'weekly' | 'biweekly' = 'weekly'
): {
  nextDate: string | null;
  productId: string | null;
  enrolledProductId: string | null;
  daysUntil: number | null;
  isDueOrOverdue: boolean;
} {
  if (enrolledProducts.length === 0) {
    return {
      nextDate: null,
      productId: null,
      enrolledProductId: null,
      daysUntil: null,
      isDueOrOverdue: false,
    };
  }

  const interval = cadence === 'biweekly' ? 14 : 7;
  const today = getTodayStr();
  let earliestNext: {
    nextDate: string;
    productId: string;
    enrolledProductId: string;
    daysUntil: number;
  } | null = null;

  for (const enrolled of enrolledProducts) {
    const ciList = checkIns
      .filter((c) => c.enrolledProductId === enrolled.id)
      .sort((a, b) => b.date.localeCompare(a.date));

    const anchorDate = ciList.length > 0 ? ciList[0].date : enrolled.startDate;
    const d = new Date(anchorDate + 'T00:00:00');
    d.setDate(d.getDate() + interval);
    const nextDate = d.toISOString().slice(0, 10);

    const diffMs =
      new Date(nextDate + 'T00:00:00').getTime() - new Date(today + 'T00:00:00').getTime();
    const daysUntil = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (!earliestNext || daysUntil < earliestNext.daysUntil) {
      earliestNext = {
        nextDate,
        productId: enrolled.productId,
        enrolledProductId: enrolled.id,
        daysUntil,
      };
    }
  }

  return {
    nextDate: earliestNext?.nextDate ?? null,
    productId: earliestNext?.productId ?? null,
    enrolledProductId: earliestNext?.enrolledProductId ?? null,
    daysUntil: earliestNext?.daysUntil ?? null,
    isDueOrOverdue: earliestNext ? earliestNext.daysUntil <= 0 : false,
  };
}

export function getTotalDaysTracked(enrolledProducts: EnrolledProduct[]): number {
  if (enrolledProducts.length === 0) return 0;
  const today = getTodayStr();
  let earliest = enrolledProducts[0].startDate;
  for (const p of enrolledProducts) {
    if (p.startDate < earliest) earliest = p.startDate;
  }
  return Math.max(1, daysBetweenDates(earliest, today) + 1);
}
