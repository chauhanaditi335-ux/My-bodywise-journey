import { EnrolledProduct, PersonalInsight, Product, WeeklyCheckIn } from '../types';

function daysBetween(dateStrA: string, dateStrB: string): number {
  const a = new Date(dateStrA + 'T00:00:00');
  const b = new Date(dateStrB + 'T00:00:00');
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function generatePersonalInsights(
  enrolledProducts: EnrolledProduct[],
  checkIns: WeeklyCheckIn[],
  productMap: Record<string, Product>
): PersonalInsight[] {
  const today = new Date().toISOString().slice(0, 10);
  const insights: PersonalInsight[] = [];

  for (const enrolled of enrolledProducts) {
    const product = productMap[enrolled.productId];
    if (!product) continue;

    const productCheckIns = checkIns
      .filter((ci) => ci.enrolledProductId === enrolled.id)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (productCheckIns.length === 0) {
      const daysSinceStart = daysBetween(enrolled.startDate, today);
      if (daysSinceStart >= 7) {
        insights.push({
          id: `insight-${enrolled.id}`,
          enrolledProductId: enrolled.id,
          productName: product.shortName,
          tone: 'reminder',
          headline: 'Ready for your first weekly check-in',
          message:
            "It's been a while since your starting baseline. Record your latest self-reported experience to keep your progress history current.",
          actionLabel: 'Log Weekly Check-in',
          actionType: 'checkin',
          deltaFromBaseline: null,
          daysSinceLastCheckIn: daysSinceStart,
        });
      } else {
        insights.push({
          id: `insight-${enrolled.id}`,
          enrolledProductId: enrolled.id,
          productName: product.shortName,
          tone: 'neutral',
          headline: 'Baseline established',
          message:
            'Your starting observations are saved. Log your first weekly check-in after 7 days of routine tracking to begin charting changes.',
          actionLabel: 'View Routine',
          actionType: 'routine',
          deltaFromBaseline: 0,
          daysSinceLastCheckIn: daysSinceStart,
        });
      }
      continue;
    }

    const latest = productCheckIns[productCheckIns.length - 1];
    const daysSinceLast = daysBetween(latest.date, today);
    const deltaFromBaseline = Number((latest.overallScore - enrolled.baselineOverall).toFixed(1));

    const comfortKeys = ['irritationComfort', 'irritation', 'tolerance', 'digestiveTolerance'];
    const lowComfortScore = comfortKeys.some(
      (key) => typeof latest.scores[key] === 'number' && latest.scores[key] <= 2
    );

    if (deltaFromBaseline <= -0.4 || lowComfortScore) {
      insights.push({
        id: `insight-${enrolled.id}`,
        enrolledProductId: enrolled.id,
        productName: product.shortName,
        tone: 'caution',
        headline: 'Reported worsening or lower comfort',
        message:
          'You have reported a worsening condition or lower comfort score. Review your product experience and consider stopping use if irritation or an adverse reaction occurs. Seek appropriate professional advice if needed.',
        actionLabel: 'Review Precautions',
        actionType: 'guide',
        deltaFromBaseline,
        daysSinceLastCheckIn: daysSinceLast,
      });
      continue;
    }

    if (daysSinceLast >= 9) {
      insights.push({
        id: `insight-${enrolled.id}`,
        enrolledProductId: enrolled.id,
        productName: product.shortName,
        tone: 'reminder',
        headline: `Update overdue (${daysSinceLast} days since last log)`,
        message:
          "It's been a while since your last update. Record your latest experience to keep your progress history current.",
        actionLabel: 'Log Check-in Now',
        actionType: 'checkin',
        deltaFromBaseline,
        daysSinceLastCheckIn: daysSinceLast,
      });
      continue;
    }

    const supplementDisclaimer =
      product.category === 'Gummies and Supplements' ||
      product.category === 'Health and Fitness'
        ? ' Note: These reflect personal observations rather than proven clinical health outcomes.'
        : '';

    if (deltaFromBaseline >= 0.4) {
      insights.push({
        id: `insight-${enrolled.id}`,
        enrolledProductId: enrolled.id,
        productName: product.shortName,
        tone: 'positive',
        headline: 'Positive shift in reported observations',
        message: `Your recent check-ins indicate a positive change in your reported experience compared to your baseline. Continue recording your observations.${supplementDisclaimer}`,
        actionLabel: 'Log Next Check-in',
        actionType: 'checkin',
        deltaFromBaseline,
        daysSinceLastCheckIn: daysSinceLast,
      });
    } else {
      insights.push({
        id: `insight-${enrolled.id}`,
        enrolledProductId: enrolled.id,
        productName: product.shortName,
        tone: 'neutral',
        headline: 'No significant change reported yet',
        message: `You haven't noticed significant changes yet. Review your product instructions, check your routine consistency, and consider contacting support if you'd like guidance.${supplementDisclaimer}`,
        actionLabel: 'Review Product Guide',
        actionType: 'guide',
        deltaFromBaseline,
        daysSinceLastCheckIn: daysSinceLast,
      });
    }
  }

  return insights;
}
