import {
  CheckInMetricDefinition,
  EnrolledProduct,
  Product,
  ProductCategory,
  ProductGuideInfo,
} from '../types';

function matchesKeywords(product: Product, keywords: string[]): boolean {
  const haystack = `${product.name} ${product.productType} ${product.summary} ${product.concerns.join(' ')}`.toLowerCase();
  return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
}

/**
 * Universal Product Tracking Engine
 * Automatically configures self-assessment questions according to product category,
 * product type, and tracked concerns without requiring per-product hardcoded trackers.
 */
export function resolveBaseMetricsForProduct(product: Product): CheckInMetricDefinition[] {
  if (product.metricOverrides && product.metricOverrides.length > 0) {
    return product.metricOverrides;
  }

  const metrics: CheckInMetricDefinition[] = [];

  switch (product.category) {
    case 'Face Care': {
      if (matchesKeywords(product, ['acne', 'salicylic', 'breakout', 'pimple', 'pore'])) {
        metrics.push({
          key: 'breakoutFrequency',
          label: 'Acne & breakout observations',
          lowAnchor: 'Frequent flare-ups',
          midAnchor: 'Occasional spots',
          highAnchor: 'Calm / minimal spots',
          helperText: 'Observe active blemishes or congestion compared with your baseline.',
        });
      }
      if (matchesKeywords(product, ['pigmentation', 'vitamin c', 'dark spot', 'bright', 'tone'])) {
        metrics.push({
          key: 'pigmentationTone',
          label: 'Pigmentation & tone clarity',
          lowAnchor: 'Uneven / dull',
          midAnchor: 'Unchanged',
          highAnchor: 'More even / bright',
          helperText: 'Evaluate dark spots or dullness under consistent natural daylight.',
        });
      }
      metrics.push({
        key: 'hydration',
        label: 'Skin hydration & barrier feel',
        lowAnchor: 'Tight / dehydrated',
        midAnchor: 'Moderate',
        highAnchor: 'Supple & hydrated',
        helperText: 'Notice whether skin feels comfortable and balanced hours after application.',
      });
      if (matchesKeywords(product, ['oil', 'sebum', 'salicylic', 'cleanser', 'face wash'])) {
        metrics.push({
          key: 'oiliness',
          label: 'Oiliness & sebum balance',
          lowAnchor: 'Excess shine / greasy',
          midAnchor: 'Moderate T-zone oil',
          highAnchor: 'Well-balanced finish',
          helperText: 'Assess midday shine across forehead, nose, and chin.',
        });
      }
      metrics.push({
        key: 'skinTexture',
        label: 'Skin texture & smoothness',
        lowAnchor: 'Rough / congested',
        midAnchor: 'Average',
        highAnchor: 'Smooth & refined',
        helperText: 'Check surface smoothness and pore congestion.',
      });
      metrics.push({
        key: 'irritationComfort',
        label: 'Irritation or sensitivity',
        lowAnchor: 'Stinging / redness',
        midAnchor: 'Mild tightness',
        highAnchor: 'Completely calm',
        helperText: 'Higher score means less irritation and stronger tolerance.',
      });
      return metrics.slice(0, 4);
    }

    case 'Hair Care': {
      metrics.push({
        key: 'hairFall',
        label: 'Hair fall observations',
        lowAnchor: 'Heavy shedding',
        midAnchor: 'Moderate / unchanged',
        highAnchor: 'Minimal shedding',
        helperText: 'Note shedding on your comb, pillow, or during hair wash.',
      });
      if (matchesKeywords(product, ['dandruff', 'ketoconazole', 'zpto', 'flake', 'scalp'])) {
        metrics.push({
          key: 'dandruffFlaking',
          label: 'Dandruff & scalp flaking',
          lowAnchor: 'Visible flakes / itch',
          midAnchor: 'Mild occasional flakes',
          highAnchor: 'Clear & flake-free',
          helperText: 'Observe visible flaking and scalp itchiness between washes.',
        });
      } else {
        metrics.push({
          key: 'thicknessDensity',
          label: 'Perceived hair density',
          lowAnchor: 'Sparse / wide part',
          midAnchor: 'Unchanged',
          highAnchor: 'Fuller / denser feel',
          helperText: 'Check ponytail volume or fullness along the part line.',
        });
      }
      metrics.push({
        key: 'scalpCondition',
        label: 'Scalp comfort & balance',
        lowAnchor: 'Oily / itchy / dry',
        midAnchor: 'Average',
        highAnchor: 'Calm & balanced',
        helperText: 'Assess scalp comfort, itchiness, and buildup.',
      });
      metrics.push({
        key: 'overallHairCondition',
        label: 'Overall hair condition',
        lowAnchor: 'Brittle / frizzy',
        midAnchor: 'Manageable',
        highAnchor: 'Strong & resilient',
        helperText: 'Consider strand smoothness, frizz, and breakage.',
      });
      return metrics.slice(0, 4);
    }

    case 'Body Care': {
      if (matchesKeywords(product, ['stretch mark'])) {
        metrics.push({
          key: 'stretchMarkAppearance',
          label: 'Stretch mark appearance',
          lowAnchor: 'Prominent / unchanged',
          midAnchor: 'Subtle softening',
          highAnchor: 'More blended / softer',
          helperText: 'Observe texture and visual contrast under consistent lighting.',
        });
      }
      if (matchesKeywords(product, ['foot', 'heel', 'cracked'])) {
        metrics.push({
          key: 'heelRoughness',
          label: 'Heel dryness & roughness',
          lowAnchor: 'Cracked / very rough',
          midAnchor: 'Moderately dry',
          highAnchor: 'Soft & smooth',
          helperText: 'Feel for softened calluses and reduced heel roughness.',
        });
      }
      if (matchesKeywords(product, ['acne', 'salicylic', 'strawberry', 'aha', 'exfoliat'])) {
        metrics.push({
          key: 'bodyAcne',
          label: 'Body acne & bumps',
          lowAnchor: 'Frequent flare-ups',
          midAnchor: 'Moderate / unchanged',
          highAnchor: 'Clear / minimal bumps',
          helperText: 'Observe bumps on shoulders, back, chest, arms, or legs.',
        });
      }
      if (matchesKeywords(product, ['pigmentation', 'underarm', 'fold', 'roll-on', 'aha', 'bha'])) {
        metrics.push({
          key: 'pigmentationChange',
          label: 'Perceived pigmentation clarity',
          lowAnchor: 'Darker / uneven',
          midAnchor: 'No noticeable change',
          highAnchor: 'Noticeably more even',
          helperText: 'Evaluate under consistent daylight compared with Week 0.',
        });
      }
      if (matchesKeywords(product, ['underarm', 'odour', 'odor', 'roll-on'])) {
        metrics.push({
          key: 'odourFreshness',
          label: 'Odour & freshness experience',
          lowAnchor: 'Short-lived freshness',
          midAnchor: 'Moderate',
          highAnchor: 'All-day comfort',
          helperText: 'Rate how fresh and odour-free you feel through the day.',
        });
      }
      metrics.push({
        key: 'drynessHydration',
        label: 'Skin dryness & hydration',
        lowAnchor: 'Dry / flaky',
        midAnchor: 'Adequate',
        highAnchor: 'Soft & nourished',
        helperText: 'Check whether treated areas stay supple between applications.',
      });
      metrics.push({
        key: 'skinTexture',
        label: 'Skin texture & smoothness',
        lowAnchor: 'Rough / bumpy',
        midAnchor: 'Slightly uneven',
        highAnchor: 'Smooth & even',
        helperText: 'Feel for smoother texture and reduced roughness.',
      });
      metrics.push({
        key: 'irritationComfort',
        label: 'Irritation or discomfort',
        lowAnchor: 'Stinging / redness',
        midAnchor: 'Mild sensitivity',
        highAnchor: 'Zero irritation',
        helperText: 'Higher score indicates comfortable, calm skin.',
      });
      return metrics.slice(0, 4);
    }

    case 'Sun Protection': {
      return [
        {
          key: 'applicationConsistency',
          label: 'Daily application consistency',
          lowAnchor: 'Frequently skipped',
          midAnchor: 'Applied most mornings',
          highAnchor: 'Consistent daily + reapply',
          helperText: 'Reflect on how reliably you applied adequate coverage.',
        },
        {
          key: 'finishComfort',
          label: 'White-cast & texture comfort',
          lowAnchor: 'Greasy / heavy cast',
          midAnchor: 'Acceptable finish',
          highAnchor: 'Weightless / zero cast',
          helperText: 'Evaluate absorption speed and feel under humid weather or makeup.',
        },
        {
          key: 'skinObservations',
          label: 'Skin condition & tan prevention',
          lowAnchor: 'New dullness / spots',
          midAnchor: 'Stable',
          highAnchor: 'Calm & protected feel',
          helperText: 'Self-reported observation of skin tone stability during sun exposure.',
        },
        {
          key: 'irritationComfort',
          label: 'Eye & skin comfort',
          lowAnchor: 'Stinging / clogged pores',
          midAnchor: 'Mild discomfort',
          highAnchor: 'Zero stinging / calm',
          helperText: 'Higher score means comfortable wear without eye sting or breakouts.',
        },
      ];
    }

    case 'Health and Fitness': {
      return [
        {
          key: 'routineConsistency',
          label: 'Routine adherence',
          lowAnchor: 'Missed several days',
          midAnchor: 'Mostly consistent',
          highAnchor: 'Steady every scheduled day',
          helperText: 'Self-reported adherence to your intended wellness schedule.',
        },
        {
          key: 'targetComfort',
          label: 'Personal wellness goal observation',
          lowAnchor: 'High discomfort / off-track',
          midAnchor: 'Unchanged',
          highAnchor: 'Noticeably more comfortable',
          helperText:
            'Personal subjective observation only—never a medical assessment or diagnosis.',
        },
        {
          key: 'energyMood',
          label: 'Daily energy & physical comfort',
          lowAnchor: 'Low / fatigued',
          midAnchor: 'Average',
          highAnchor: 'Balanced & steady',
          helperText: 'Note overall day-to-day physical comfort alongside lifestyle habits.',
        },
        {
          key: 'tolerance',
          label: 'Tolerance & ease of use',
          lowAnchor: 'Digestive / skin discomfort',
          midAnchor: 'Acceptable',
          highAnchor: 'Completely comfortable',
          helperText: 'Track how easily your body tolerates the routine.',
        },
      ];
    }

    case 'Gummies and Supplements': {
      const targetMetric: CheckInMetricDefinition = matchesKeywords(product, [
        'hair',
        'biotin',
      ])
        ? {
            key: 'hairObservation',
            label: 'Hair fall & strand observations',
            lowAnchor: 'Heavy shedding',
            midAnchor: 'Unchanged',
            highAnchor: 'Reduced shedding / stronger',
            helperText:
              'Personal observation only (not a proven clinical outcome); hair cycles span months.',
          }
        : matchesKeywords(product, ['sleep', 'magnesium', 'stress'])
          ? {
              key: 'sleepObservation',
              label: 'Evening wind-down & sleep feel',
              lowAnchor: 'Restless nights',
              midAnchor: 'Unchanged',
              highAnchor: 'More restful routine',
              helperText: 'Self-reported observation of bedtime calm and morning freshness.',
            }
          : matchesKeywords(product, ['skin', 'collagen', 'glutathione'])
            ? {
                key: 'skinObservation',
                label: 'Skin radiance & hydration feel',
                lowAnchor: 'Dull / dry',
                midAnchor: 'Unchanged',
                highAnchor: 'Fresh & supple feel',
                helperText:
                  'Personal subjective observation—distinct from clinically proven skin outcomes.',
              }
            : matchesKeywords(product, ['acv', 'cider', 'digestion', 'weight'])
              ? {
                  key: 'digestionObservation',
                  label: 'Digestive comfort & cravings feel',
                  lowAnchor: 'Bloated / sluggish',
                  midAnchor: 'Unchanged',
                  highAnchor: 'Light & balanced',
                  helperText: 'Personal day-to-day digestive comfort observation.',
                }
              : {
                  key: 'wellnessObservation',
                  label: 'Target wellness observation',
                  lowAnchor: 'No positive shift',
                  midAnchor: 'Unchanged',
                  highAnchor: 'Feels supportive',
                  helperText: 'Personal subjective observation rather than proven health outcome.',
                };

      return [
        {
          key: 'intakeConsistency',
          label: 'Supplement intake consistency',
          lowAnchor: 'Missed multiple days',
          midAnchor: 'Most days taken',
          highAnchor: 'Taken consistently daily',
          helperText: 'Supplements rely heavily on regular daily intake over 8–12+ weeks.',
        },
        targetMetric,
        {
          key: 'digestiveTolerance',
          label: 'Taste & digestive comfort',
          lowAnchor: 'Stomach upset / unpleasant',
          midAnchor: 'Neutral',
          highAnchor: 'Easy & comfortable',
          helperText: 'Track whether taking the supplement after meals feels comfortable.',
        },
        {
          key: 'perceivedChange',
          label: 'Perceived change over time',
          lowAnchor: 'Worse than start',
          midAnchor: 'Too early / unchanged',
          highAnchor: 'Noticeable personal shift',
          helperText: 'Remember that nutrition complements sleep, hydration, and diet.',
        },
      ];
    }

    case 'Product Kits and Combos':
    default: {
      return [
        {
          key: 'kitConsistency',
          label: 'Combined kit routine consistency',
          lowAnchor: 'Using steps sporadically',
          midAnchor: 'Following partial kit',
          highAnchor: 'Consistent across all steps',
          helperText: 'Track how smoothly all kit items fit together in your routine.',
        },
        {
          key: 'targetOutcome',
          label: 'Overall target concern observation',
          lowAnchor: 'Worse than baseline',
          midAnchor: 'Unchanged',
          highAnchor: 'Clear positive shift',
          helperText: 'Overall personal perception across your combined regimen.',
        },
        {
          key: 'tolerance',
          label: 'Combined routine tolerance',
          lowAnchor: 'Irritation or dryness',
          midAnchor: 'Manageable',
          highAnchor: 'Balanced & comfortable',
          helperText: 'Ensure layering multiple products stays gentle and tolerable.',
        },
      ];
    }
  }
}

export function resolveMetricsForEnrolled(
  product: Product,
  enrolled?: EnrolledProduct
): CheckInMetricDefinition[] {
  const base = resolveBaseMetricsForProduct(product);
  const custom = enrolled?.customMetrics ?? [];
  return [...base, ...custom];
}

export function getSuggestedCustomQuestions(product: Product): CheckInMetricDefinition[] {
  if (product.suggestedCustomMetrics && product.suggestedCustomMetrics.length > 0) {
    return product.suggestedCustomMetrics;
  }

  const suggestions: CheckInMetricDefinition[] = [];
  if (matchesKeywords(product, ['stretch mark'])) {
    suggestions.push({
      key: 'custom_stretch_marks',
      label: 'Appearance of stretch marks',
      lowAnchor: 'Very noticeable',
      midAnchor: 'Moderate',
      highAnchor: 'Visibly softer',
      helperText: 'Custom metric for tracking stretch mark tone and texture.',
      isCustom: true,
    });
  }
  if (matchesKeywords(product, ['dandruff', 'ketoconazole', 'zpto'])) {
    suggestions.push({
      key: 'custom_scalp_flaking',
      label: 'Scalp flaking & itchiness',
      lowAnchor: 'Heavy flaking/itch',
      midAnchor: 'Mild flakes',
      highAnchor: 'Calm & clear',
      helperText: 'Custom metric for anti-dandruff scalp response.',
      isCustom: true,
    });
  }
  if (matchesKeywords(product, ['foot', 'heel', '20% urea'])) {
    suggestions.push({
      key: 'custom_heel_cracks',
      label: 'Heel cracking & dryness',
      lowAnchor: 'Deep dryness/cracks',
      midAnchor: 'Softening',
      highAnchor: 'Smooth heels',
      helperText: 'Custom metric for tracking heel repair.',
      isCustom: true,
    });
  }
  if (matchesKeywords(product, ['pigmentation', 'underarm', 'dark'])) {
    suggestions.push({
      key: 'custom_friction_chafing',
      label: 'Skin fold friction & comfort',
      lowAnchor: 'Frequent chafing',
      midAnchor: 'Occasional',
      highAnchor: 'Comfortable',
      helperText: 'Custom metric to track whether clothing friction affects dark patches.',
      isCustom: true,
    });
  }

  // Always offer two universal custom templates
  suggestions.push(
    {
      key: `custom_confidence_${product.id}`,
      label: 'Confidence in continuing routine',
      lowAnchor: 'Unsure / reconsidering',
      midAnchor: 'Neutral',
      highAnchor: 'Confident continuing',
      helperText: 'Personal confidence check on whether the product feels worthwhile.',
      isCustom: true,
    },
    {
      key: `custom_convenience_${product.id}`,
      label: 'Application & texture convenience',
      lowAnchor: 'Messy / hard to stick to',
      midAnchor: 'Manageable',
      highAnchor: 'Effortless daily habit',
      helperText: 'Track whether packaging and texture help you stay consistent.',
      isCustom: true,
    }
  );

  return suggestions;
}

export function resolveGuideForProduct(product: Product): ProductGuideInfo {
  if (product.guide) return product.guide;

  const categoryDefaults: Record<ProductCategory, ProductGuideInfo> = {
    'Face Care': {
      usageInstructions: [
        `General guidance (verify on packaging): Apply ${product.shortName} onto clean skin as directed on the label.`,
        'Introduce active facial treatments gradually (e.g., once daily or alternate days) if you have sensitive skin.',
        'Pair daytime facial routines with broad-spectrum sunscreen.',
      ],
      precautions: [
        'Patch test on the jawline or inner forearm before full facial use.',
        'Avoid eye and lip contours; rinse thoroughly if contact occurs.',
        'Stop use and seek professional dermatological advice if persistent burning, peeling, or rash develops.',
      ],
      whatToMonitor: [
        'Breakout frequency, hydration balance, oiliness, and early barrier dryness.',
        'Any new products added simultaneously that might confound observations.',
      ],
      howToRecordProgress: [
        'Log one weekly check-in under consistent morning lighting.',
        'Add custom questions if you are targeting a specific concern like post-acne marks.',
      ],
      whyResultsVary:
        'Skin renewal cycles, barrier health, climate, hormones, and concurrent skincare products all influence individual timelines.',
      verificationNote:
        'General skincare guidance for self-tracking only. Verify exact usage directions and active percentages on your official Be Bodywise packaging.',
    },
    'Hair Care': {
      usageInstructions: [
        `General guidance (verify on bottle): Use ${product.shortName} consistently as directed on the product packaging.`,
        'Be gentle while detangling wet hair and keep scalp clean without harsh scrubbing.',
      ],
      precautions: [
        'Patch test topical scalp formulas before broad application.',
        'Keep out of eyes; discontinue if persistent scalp itching, redness, or swelling appears.',
      ],
      whatToMonitor: [
        'Weekly shedding during washing and brushing, scalp comfort, flaking, and strand manageability.',
      ],
      howToRecordProgress: [
        'Track weekly under similar wash-day intervals so shedding comparisons remain fair.',
      ],
      whyResultsVary:
        'Hair follicles follow slow growth cycles spanning several months; stress, nutrition, genetics, and scalp health vary widely across individuals.',
      verificationNote:
        'General haircare guidance for tracking purposes. Refer to your official Be Bodywise bottle for exact application timing and precautions.',
    },
    'Body Care': {
      usageInstructions: [
        `General guidance (verify on label): Apply ${product.shortName} evenly to clean target body areas as instructed on packaging.`,
        'Allow leave-on treatments to absorb before dressing, and moisturize dry areas as needed.',
      ],
      precautions: [
        'Avoid applying exfoliating acids or retinoid creams onto freshly shaved, waxed, or broken skin.',
        'Patch test sensitive body folds (underarms, inner thighs, neck) before regular use.',
      ],
      whatToMonitor: [
        'Texture smoothness, raised bumps, tone evenness, hydration, and any redness or chafing.',
      ],
      howToRecordProgress: [
        'Check in weekly and note clothing friction or hair-removal habits that can affect body skin.',
      ],
      whyResultsVary:
        'Friction, humidity, hydration habits, and skin sensitivity strongly shape body care progress.',
      verificationNote:
        'General body-care tracking guidance. Always confirm exact directions and warnings on the physical Be Bodywise packaging.',
    },
    'Sun Protection': {
      usageInstructions: [
        `General guidance (verify on tube): Apply ${product.shortName} generously 15–20 minutes before sun exposure and reapply after sweating or prolonged outdoor time.`,
      ],
      precautions: [
        'Keep away from eyes; patch test if prone to sunscreen sensitivity.',
        'Sunscreen is one layer of sun protection alongside shade and protective clothing.',
      ],
      whatToMonitor: [
        'Daily application consistency, white cast, oiliness, eye comfort, and skin tone stability.',
      ],
      howToRecordProgress: [
        'Record weekly how consistently you wore and reapplied sunscreen and how comfortable it felt.',
      ],
      whyResultsVary:
        'UV index, outdoor hours, humidity, and skin type affect how sunscreen feels and performs day to day.',
      verificationNote:
        'General sun-care tracking guidance. Verify SPF application and reapplication instructions on the official Be Bodywise pack.',
    },
    'Health and Fitness': {
      usageInstructions: [
        `General guidance (verify on pack): Follow the exact serving or usage instructions printed on ${product.shortName}.`,
      ],
      precautions: [
        'Consult a qualified doctor or healthcare provider before starting supplements or wellness routines if pregnant, nursing, managing PCOS/medical conditions, or taking medications.',
        'This app does not diagnose, treat, cure, or prevent any medical condition.',
      ],
      whatToMonitor: [
        'Routine consistency, digestive or physical comfort, and personal day-to-day wellness notes.',
      ],
      howToRecordProgress: [
        'Keep weekly logs grounded in observable habits (sleep, meals, movement) rather than expecting instant shifts.',
      ],
      whyResultsVary:
        'Hormonal, nutritional, and lifestyle factors differ significantly from person to person.',
      verificationNote:
        'General wellness tracking aid only. Not medical advice; verify all label details on your official Be Bodywise product.',
    },
    'Gummies and Supplements': {
      usageInstructions: [
        `General guidance (verify on jar): Take the exact daily serving printed on ${product.shortName}, ideally after a regular meal.`,
        'Do not exceed the recommended daily serving.',
      ],
      precautions: [
        'Check allergen information and consult a physician if pregnant, breastfeeding, or on prescription medication.',
        'Dietary supplements complement—never replace—balanced nutrition and medical care.',
      ],
      whatToMonitor: [
        'Daily intake consistency, digestive tolerance, and gradual personal observations over 8–12+ weeks.',
      ],
      howToRecordProgress: [
        'Log weekly check-ins honestly, distinguishing personal perceptions from clinical proof.',
      ],
      whyResultsVary:
        'Baseline nutrient levels, absorption, diet, sleep, and stress strongly affect individual nutritional responses.',
      verificationNote:
        'Personal observation guide only. Always follow official Be Bodywise supplement facts and dosage instructions.',
    },
    'Product Kits and Combos': {
      usageInstructions: [
        `General guidance: Introduce each item in ${product.shortName} thoughtfully according to its individual label directions.`,
        'Avoid introducing multiple strong active treatments on the exact same day if you have reactive skin—stagger by a few days so you know how your skin responds.',
      ],
      precautions: [
        'Read the individual precautions for every product included in the kit.',
        'If irritation occurs, pause active items and isolate which step caused discomfort.',
      ],
      whatToMonitor: [
        'Both individual item tolerance/consistency and your combined kit routine rhythm.',
      ],
      howToRecordProgress: [
        'Track each product inside the kit separately in the Progress Tracker while reviewing the combined kit summary.',
      ],
      whyResultsVary:
        'Combining multiple products amplifies routine complexity; sticking to each step consistently drives clearer insights.',
      verificationNote:
        'Verify individual directions for every product included in your Be Bodywise kit.',
    },
  };

  return categoryDefaults[product.category];
}
