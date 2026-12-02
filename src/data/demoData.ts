import { JourneyDataset } from '../types';

function daysAgoDate(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export function createDemoDataset(): JourneyDataset {
  const routineLogs: JourneyDataset['routineLogs'] = [];

  // Generate 21 days of realistic fictional routine logs for Biotin Hair Gummies (daily)
  for (let i = 20; i >= 1; i--) {
    // Occasional missed day (e.g., day 14 and day 6)
    const completed = i !== 14 && i !== 6;
    routineLogs.push({
      id: `demo-log-biotin-${i}`,
      enrolledProductId: 'demo-enrolled-biotin',
      date: daysAgoDate(i),
      completed,
    });
  }

  // Generate routine logs for Body Wash (Every Other Day: Mon/Wed/Fri/Sun pattern -> indices 1,3,5,7...)
  for (let i = 20; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dow = d.getDay();
    if ([1, 3, 5, 0].includes(dow)) {
      const completed = i !== 9 && i !== 3;
      routineLogs.push({
        id: `demo-log-bodywash-${i}`,
        enrolledProductId: 'demo-enrolled-bodywash',
        date: daysAgoDate(i),
        completed,
      });
    }
  }

  return {
    enrolledProducts: [
      {
        id: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        primaryConcern: 'Hair Fall & Shedding',
        startDate: daysAgoDate(70),
        baselineScores: {
          hairFall: 2,
          thicknessDensity: 2,
          overallCondition: 3,
          perceivedChange: 2,
        },
        baselineOverall: 2.3,
        baselineNotes:
          'Starting baseline (DEMO DATA): Noticing moderate hair fall during brushing and after washes. Wanting an objective 12-week record.',
        frequency: 'Daily (Once a day)',
        scheduleDays: [0, 1, 2, 3, 4, 5, 6],
        goal: 'Track whether daily shedding reduces over 12 weeks',
        targetWeeks: 12,
        addedAt: daysAgoIso(70),
      },
      {
        id: 'demo-enrolled-bodywash',
        productId: 'salicylic-body-wash',
        primaryConcern: 'Strawberry Skin (Rough Pores)',
        startDate: daysAgoDate(35),
        baselineScores: {
          bodyAcne: 2,
          strawberryTexture: 2,
          skinCondition: 3,
          irritationComfort: 3,
        },
        baselineOverall: 2.5,
        baselineNotes:
          'Starting baseline (DEMO DATA): Rough bumps on upper arms and occasional shoulder breakouts.',
        frequency: 'Every Other Day',
        scheduleDays: [0, 1, 3, 5],
        goal: 'Monitor smoother skin texture on arms and legs',
        targetWeeks: 8,
        addedAt: daysAgoIso(35),
      },
    ],
    checkIns: [
      // Biotin Hair Gummies fictional journey (6 weekly check-ins across 10 weeks)
      {
        id: 'demo-ci-biotin-1',
        enrolledProductId: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        date: daysAgoDate(56),
        scores: {
          hairFall: 2,
          thicknessDensity: 2,
          overallCondition: 3,
          perceivedChange: 3,
        },
        overallScore: 2.5,
        notes: 'DEMO DATA: Week 2 — Too early to notice structural changes; consistent after breakfast.',
        createdAt: daysAgoIso(56),
      },
      {
        id: 'demo-ci-biotin-2',
        enrolledProductId: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        date: daysAgoDate(42),
        scores: {
          hairFall: 2,
          thicknessDensity: 2,
          overallCondition: 3,
          perceivedChange: 3,
        },
        overallScore: 2.5,
        notes: 'DEMO DATA: Week 4 — Shedding feels similar to start; hair feels slightly easier to detangle.',
        createdAt: daysAgoIso(42),
      },
      {
        id: 'demo-ci-biotin-3',
        enrolledProductId: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        date: daysAgoDate(28),
        scores: {
          hairFall: 3,
          thicknessDensity: 2,
          overallCondition: 3,
          perceivedChange: 3,
        },
        overallScore: 2.8,
        notes: 'DEMO DATA: Week 6 — Slightly fewer strands in brush this week, though density looks unchanged.',
        createdAt: daysAgoIso(28),
      },
      {
        id: 'demo-ci-biotin-4',
        enrolledProductId: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        date: daysAgoDate(14),
        scores: {
          hairFall: 3,
          thicknessDensity: 3,
          overallCondition: 3,
          perceivedChange: 4,
        },
        overallScore: 3.3,
        notes: 'DEMO DATA: Week 8 — Modest improvement in hair wash shedding; continuing through week 12.',
        createdAt: daysAgoIso(14),
      },
      {
        id: 'demo-ci-biotin-5',
        enrolledProductId: 'demo-enrolled-biotin',
        productId: 'biotin-gummies',
        date: daysAgoDate(3),
        scores: {
          hairFall: 3,
          thicknessDensity: 3,
          overallCondition: 4,
          perceivedChange: 4,
        },
        overallScore: 3.5,
        notes: 'DEMO DATA: Week 10 — Hair feels stronger with less mid-length breakage during combing.',
        createdAt: daysAgoIso(3),
      },

      // 1% Salicylic Acid Exfoliating Body Wash fictional journey (no significant improvement scenario)
      {
        id: 'demo-ci-bw-1',
        enrolledProductId: 'demo-enrolled-bodywash',
        productId: 'salicylic-body-wash',
        date: daysAgoDate(28),
        scores: {
          bodyAcne: 2,
          strawberryTexture: 2,
          skinCondition: 3,
          irritationComfort: 3,
        },
        overallScore: 2.5,
        notes: 'DEMO DATA: Week 1 — Pleasant lather; arms feel slightly dry right after showering without lotion.',
        createdAt: daysAgoIso(28),
      },
      {
        id: 'demo-ci-bw-2',
        enrolledProductId: 'demo-enrolled-bodywash',
        productId: 'salicylic-body-wash',
        date: daysAgoDate(19),
        scores: {
          bodyAcne: 2,
          strawberryTexture: 2,
          skinCondition: 2,
          irritationComfort: 3,
        },
        overallScore: 2.3,
        notes: 'DEMO DATA: Week 2 — Bumps on upper arms still feel rough; added moisturizer after shower.',
        createdAt: daysAgoIso(19),
      },
      {
        id: 'demo-ci-bw-3',
        enrolledProductId: 'demo-enrolled-bodywash',
        productId: 'salicylic-body-wash',
        date: daysAgoDate(10),
        scores: {
          bodyAcne: 2,
          strawberryTexture: 2,
          skinCondition: 3,
          irritationComfort: 3,
        },
        overallScore: 2.5,
        notes: 'DEMO DATA: Week 4 — Skin comfort stabilized, but minimal visible change in strawberry skin texture.',
        createdAt: daysAgoIso(10),
      },
    ],
    routineLogs,
    supportSubmissions: [],
    preferences: {
      displayAlias: 'Demo Explorer',
      reminderCadence: 'weekly',
      allowOptionalPhotos: false,
    },
  };
}

export function createEmptyPersonalDataset(): JourneyDataset {
  return {
    enrolledProducts: [],
    checkIns: [],
    routineLogs: [],
    supportSubmissions: [],
    preferences: {
      displayAlias: 'My Routine',
      reminderCadence: 'weekly',
      allowOptionalPhotos: false,
    },
  };
}
