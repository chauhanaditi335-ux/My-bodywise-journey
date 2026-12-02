import { Product } from '../types';

/**
 * Central Official Be Bodywise Product Catalogue
 * ----------------------------------------------
 * Verifiable products sourced from https://bebodywise.com/shop/all,
 * https://bebodywise.com/sitemap-products.xml, and official category pages.
 * The 6 customer-research products are marked `featured: true` and preserve their IDs
 * (`biotin-gummies`, `salicylic-body-wash`, `underarm-cream`, `underarm-rollon`,
 * `redensyl-rollon`, `salicylic-face-wash`) for full backwards compatibility.
 *
 * Product packshots are stored locally under `public/products/` and referenced
 * via `/products/<filename>` so they render reliably with original proportions.
 */
export const OFFICIAL_CATALOGUE: Product[] = [
  // ==========================================================
  // 1. FACE CARE
  // ==========================================================
  {
    id: 'salicylic-face-wash',
    name: 'Be Bodywise 2% Salicylic Acid Face Wash',
    shortName: '2% Salicylic Face Wash',
    category: 'Face Care',
    productType: 'Facial Cleanser',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/2-salicylic-acid-face-wash',
    imageUrl: '/products/salicylic-face-wash.jpg',
    summary:
      'Clarifying facial cleanser formulated with 2% salicylic acid to unclog pores, manage excess oil, and support clearer acne-prone skin.',
    keyActives: ['2% Salicylic Acid'],
    concerns: [
      'Active Facial Acne & Breakouts',
      'Blackheads & Whiteheads',
      'Excess Sebum & Oiliness',
      'Clogged Pores & Congestion',
    ],
    suggestedGoals: [
      'Reduce weekly breakout frequency over 6–8 weeks',
      'Balance oiliness without stripping the skin barrier',
      'Track clearer pores along T-zone and chin',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Massage onto damp facial skin, avoid the eye area, and rinse thoroughly. Follow with moisturizer and daytime sunscreen. Verify directions on your tube.',
    metricOverrides: [
      {
        key: 'breakoutFrequency',
        label: 'Breakout frequency',
        lowAnchor: 'Frequent new spots',
        midAnchor: 'Occasional breakouts',
        highAnchor: 'Rare / calm skin',
        helperText: 'Count new active blemishes appearing over the past 7 days.',
      },
      {
        key: 'overallSkin',
        label: 'Overall skin condition',
        lowAnchor: 'Very oily or flaky',
        midAnchor: 'Mixed balance',
        highAnchor: 'Balanced & clear',
        helperText: 'Consider oil control, pore appearance, and smoothness.',
      },
      {
        key: 'acneImprovement',
        label: 'Perceived acne improvement',
        lowAnchor: 'Worsening',
        midAnchor: 'Unchanged',
        highAnchor: 'Noticeably clearer',
        helperText: 'Compare overall acne severity against your Week 0 baseline.',
      },
      {
        key: 'irritationComfort',
        label: 'Irritation or discomfort',
        lowAnchor: 'Dry / tight / stinging',
        midAnchor: 'Mild tightness',
        highAnchor: 'Calm & hydrated',
        helperText: 'Higher score means comfortable skin without barrier dryness.',
      },
    ],
  },
  {
    id: 'vitamin-c-serum',
    name: 'Be Bodywise 20% Vitamin C Face Serum',
    shortName: '20% Vitamin C Serum',
    category: 'Face Care',
    productType: 'Facial Serum',
    officialUrl: 'https://bebodywise.com/skin',
    imageUrl: '/products/vitamin-c-serum.png',
    summary:
      'Brightening daily facial serum designed to support even skin tone, fade dark spots, and improve overall radiance.',
    keyActives: ['20% Vitamin C'],
    concerns: [
      'Uneven Skin Tone & Dullness',
      'Dark Spots & Post-Acne Marks',
      'Skin Radiance',
      'Fine Texture Support',
    ],
    suggestedGoals: [
      'Observe brighter, more even-looking skin tone over 8 weeks',
      'Monitor gentle daytime tolerance beneath sunscreen',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply 2–3 drops onto clean, dry face before moisturizer and sunscreen. Always verify exact usage on the official dropper bottle.',
  },
  {
    id: 'peptide-ceramide-moisturizer',
    name: 'Be Bodywise 1% Peptide & Ceramide Moisturizer',
    shortName: 'Peptide Ceramide Moisturizer',
    category: 'Face Care',
    productType: 'Facial Moisturizer',
    officialUrl: 'https://bebodywise.com/product/1-peptide-ceramide-moisturizer',
    imageUrl: '/products/peptide-ceramide-moisturizer.jpg',
    summary:
      'Barrier-supporting daily facial moisturizer formulated with 1% peptides and ceramides for lasting hydration without heaviness.',
    keyActives: ['1% Peptides', 'Ceramides'],
    concerns: [
      'Dryness & Dehydrated Skin',
      'Compromised Skin Barrier',
      'Post-Active Tightness',
      'Rough Facial Texture',
    ],
    suggestedGoals: [
      'Keep skin hydrated and calm alongside active cleansers',
      'Reduce dry patches around cheeks and mouth over 4 weeks',
    ],
    defaultFrequency: 'Twice Daily',
    usageOverview:
      'General guidance: Apply an even layer onto clean damp or dry facial skin morning and evening. Check product label for specific directions.',
  },
  {
    id: 'benzoyl-peroxide-facewash',
    name: 'Be Bodywise 2.5% Benzoyl Peroxide Face Wash',
    shortName: '2.5% Benzoyl Peroxide Wash',
    category: 'Face Care',
    productType: 'Targeted Acne Cleanser',
    officialUrl: 'https://bebodywise.com/product/benzoyl-peroxide-facewash',
    imageUrl: '/products/benzoyl-peroxide-facewash.png',
    summary:
      'Targeted acne face wash formulated with 2.5% benzoyl peroxide to combat acne-causing bacteria and stubborn inflammatory breakouts.',
    keyActives: ['2.5% Benzoyl Peroxide'],
    concerns: [
      'Active Facial Acne & Breakouts',
      'Inflamed Pimples & Pustules',
      'Excess Sebum & Oiliness',
    ],
    suggestedGoals: [
      'Reduce inflamed acne flare-ups over 6–8 weeks',
      'Monitor skin barrier tolerance and avoid over-drying',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Gently massage onto damp facial skin, leave briefly if printed on packaging, rinse thoroughly, and follow with moisturizer and SPF.',
  },
  {
    id: 'acne-control-foam-wash',
    name: 'Be Bodywise 1% Salicylic Acid Foam Face Wash',
    shortName: '1% Salicylic Foam Wash',
    category: 'Face Care',
    productType: 'Foaming Cleanser',
    officialUrl: 'https://bebodywise.com/product/acne-control-wash',
    imageUrl: '/products/acne-control-foam-wash.jpg',
    summary:
      'Gentle foam-based 1% salicylic acid cleanser designed to clear mild breakouts and surface oil without stripping sensitive skin.',
    keyActives: ['1% Salicylic Acid'],
    concerns: [
      'Mild Facial Acne & Breakouts',
      'Blackheads & Whiteheads',
      'Excess Sebum & Oiliness',
    ],
    suggestedGoals: [
      'Keep T-zone balanced and clear over 6 weeks',
      'Confirm non-stripping post-wash skin comfort',
    ],
    defaultFrequency: 'Twice Daily',
    usageOverview:
      'General guidance: Pump foam onto wet face, massage in gentle circular motions, rinse clean, and follow with light moisturizer.',
  },
  {
    id: 'hydrocolloid-pimple-patch',
    name: 'Be Bodywise Hydrocolloid Acne Pimple Patch',
    shortName: 'Hydrocolloid Pimple Patch',
    category: 'Face Care',
    productType: 'Spot Treatment Patch',
    officialUrl: 'https://bebodywise.com/product/hydrocolloid-acne-pimple-patch',
    imageUrl: '/products/hydrocolloid-pimple-patch.jpg',
    summary:
      'Protective hydrocolloid spot patches (24N) that absorb impurities from active pimples and shield spots from picking.',
    keyActives: ['Hydrocolloid'],
    concerns: [
      'Whiteheads & Surfaced Pimples',
      'Skin Picking Prevention',
      'Overnight Spot Flattening',
    ],
    suggestedGoals: [
      'Log overnight spot flattening speed and reduced post-acne marks',
    ],
    defaultFrequency: 'Custom Weekly Schedule',
    usageOverview:
      'General guidance: Apply patch onto clean, dry skin directly over surfaced pimple and leave on for 6–8 hours or overnight.',
  },
  {
    id: 'brow-lash-serum',
    name: 'Be Bodywise Brow & Lash Growth Serum',
    shortName: 'Brow & Lash Serum',
    category: 'Face Care',
    productType: 'Lash & Brow Serum',
    officialUrl: 'https://bebodywise.com/product/brow-lash-serum',
    imageUrl: '/products/brow-lash-serum.jpg',
    summary:
      'Conditioning lash and brow serum formulated with Redensyl, Anagain, and Aminexil to support fuller-looking eyebrows and eyelashes.',
    keyActives: ['Redensyl', 'Anagain', 'Aminexil'],
    concerns: [
      'Sparse Eyebrows & Lashes',
      'Lash Breakage',
      'Brow Density Support',
    ],
    suggestedGoals: [
      'Track lash and brow density changes consistently over 12 weeks',
      'Confirm zero eye irritation during nightly application',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Sweep a thin layer onto clean, dry lash line or brows before bedtime; avoid getting serum directly inside the eyes.',
  },

  // ==========================================================
  // 2. HAIR CARE
  // ==========================================================
  {
    id: 'redensyl-rollon',
    name: 'Be Bodywise 3% Redensyl Hair Growth Serum Roll-On',
    shortName: '3% Redensyl Roll-On',
    category: 'Hair Care',
    productType: 'Scalp Serum Roll-On',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/hair-growth-serum-roll-on',
    imageUrl: '/products/redensyl-rollon.jpg',
    summary:
      'Targeted leave-in scalp serum with Redensyl, Rosemary, Anagain, and Aminexil in a convenient precision rollerball applicator for thinning areas.',
    keyActives: ['3% Redensyl', '3% Rosemary', 'Aminexil', 'Anagain'],
    concerns: [
      'Receding Hairline / Widening Part',
      'Localized Thinning Spots',
      'Excessive Hair Fall',
      'Scalp & Root Density Support',
    ],
    suggestedGoals: [
      'Track baby hair appearance and density over 12 weeks',
      'Monitor scalp shedding reduction along the part line',
      'Maintain effortless nightly roll-on consistency',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Roll gently over clean, dry scalp areas of concern and massage lightly with fingertips; leave in without rinsing. Verify instructions on your bottle.',
    metricOverrides: [
      {
        key: 'hairFall',
        label: 'Hair fall observations',
        lowAnchor: 'Heavy shedding',
        midAnchor: 'Moderate / unchanged',
        highAnchor: 'Noticeably reduced',
        helperText: 'Track shedding during washing and combing compared with Week 0.',
      },
      {
        key: 'thicknessDensity',
        label: 'Hair thickness & density',
        lowAnchor: 'Wide part / sparse',
        midAnchor: 'Unchanged',
        highAnchor: 'Visibly fuller / baby hairs',
        helperText: 'Look along your temples, crown, and center part in bright light.',
      },
      {
        key: 'overallCondition',
        label: 'Overall hair & scalp condition',
        lowAnchor: 'Itchy / weighed down',
        midAnchor: 'Balanced',
        highAnchor: 'Healthy & comfortable',
        helperText: 'Assess scalp comfort, residue feel, and root strength.',
      },
      {
        key: 'perceivedChange',
        label: 'Perceived changes over time',
        lowAnchor: 'Worse than start',
        midAnchor: 'Too early / no change',
        highAnchor: 'Clear positive change',
        helperText: 'Evaluate overall satisfaction with serum application and progress.',
      },
    ],
  },
  {
    id: 'advanced-hair-growth-serum',
    name: 'Be Bodywise Advanced Hair Growth Serum',
    shortName: 'Advanced Hair Growth Serum',
    category: 'Hair Care',
    productType: 'Scalp Serum',
    officialUrl: 'https://bebodywise.com/product/advanced-hair-growth-serum',
    imageUrl: '/products/advanced-hair-growth-serum.jpg',
    summary:
      'Concentrated leave-in scalp serum powered by Rosemary, Redensyl, Aminexil, and Anagain to target thinning areas and support scalp vitality.',
    keyActives: ['Rosemary', 'Redensyl', 'Aminexil', 'Anagain'],
    concerns: [
      'Hair Thinning & Low Volume',
      'Excessive Hair Fall',
      'Crown & Part Widening',
      'Weak Hair Roots',
    ],
    suggestedGoals: [
      'Track hair fall reduction and root fullness over 12 weeks',
      'Evaluate lightweight scalp absorption without greasiness',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply directly to clean scalp sections, massage gently with fingertips, and leave overnight or as instructed on bottle.',
  },
  {
    id: 'folli-advanced-rollon',
    name: 'Be Bodywise Folli Advanced+ Hair Growth Serum Roll-On',
    shortName: 'Folli Advanced+ Roll-On',
    category: 'Hair Care',
    productType: 'Advanced Scalp Serum Roll-On',
    officialUrl: 'https://bebodywise.com/product/folli-advanced-plus-hair-growth-serum',
    imageUrl: '/products/folli-advanced-rollon.jpg',
    summary:
      'Upgraded micro-needle assisted rollerball scalp serum combining 3% Redensyl, 3% Rosemary, Procapil, Anagain, and Copper Tripeptide.',
    keyActives: ['3% Redensyl', '3% Rosemary', 'Copper Tripeptide'],
    concerns: [
      'Stubborn Thinning Patches',
      'Hairline & Crown Density',
      'Excessive Hair Fall',
    ],
    suggestedGoals: [
      'Evaluate density and new baby hair growth over 12–16 weeks',
      'Monitor scalp comfort after rollerball application',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Roll cleanly across dry scalp parting areas once daily and massage gently; sanitize roller head periodically as directed.',
  },
  {
    id: 'hair-growth-serum-spray',
    name: 'Be Bodywise Hair Growth Serum Spray',
    shortName: 'Hair Growth Serum Spray',
    category: 'Hair Care',
    productType: 'Scalp Serum Spray',
    officialUrl: 'https://bebodywise.com/product/hair-growth-serum-spray',
    imageUrl: '/products/hair-growth-serum-spray.png',
    summary:
      'Precision mist spray scalp serum with 3% Rosemary, 3% Redensyl, 2% Aminexil, and 2% Anagain for quick full-scalp coverage.',
    keyActives: ['3% Rosemary', '3% Redensyl', '2% Aminexil', '2% Anagain'],
    concerns: [
      'Diffuse Hair Thinning',
      'Excessive Hair Fall',
      'Lightweight Non-Oily Scalp Care',
    ],
    suggestedGoals: [
      'Maintain effortless daily spray coverage for 12 weeks',
      'Monitor shedding trend across wash days',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Mist directly onto parted scalp areas, massage lightly with fingertips, and leave in without rinsing.',
  },
  {
    id: 'keratin-shampoo',
    name: 'Be Bodywise Keratin Shampoo for Hair Fall',
    shortName: 'Keratin Shampoo',
    category: 'Hair Care',
    productType: 'Hair Shampoo',
    officialUrl: 'https://bebodywise.com/product/hair-fall-control-shampoo',
    imageUrl: '/products/keratin-shampoo.jpg',
    summary:
      'Cleansing shampoo designed for frizz control, strand smoothness, and reducing breakage-related hair fall.',
    keyActives: ['Keratin'],
    concerns: [
      'Frizz & Unmanageable Strands',
      'Breakage & Hair Fall',
      'Dryness & Dull Hair',
    ],
    suggestedGoals: [
      'Monitor smoother, less frizzy hair after washes over 6 weeks',
      'Track breakage during wet detangling',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Gently massage into wet scalp and hair lengths, lather, and rinse thoroughly. Verify frequency and pairing on packaging.',
  },
  {
    id: 'keratin-conditioner',
    name: 'Be Bodywise Keratin Deep Moisturizing Conditioner',
    shortName: 'Keratin Conditioner',
    category: 'Hair Care',
    productType: 'Hair Conditioner',
    officialUrl: 'https://bebodywise.com/product/deep-moisturizing-conditioner',
    imageUrl: '/products/keratin-conditioner.jpg',
    summary:
      'Nourishing keratin conditioner crafted to soften rough strands, reduce detangling breakage, and tame post-wash frizz.',
    keyActives: ['Keratin', 'Shea Butter'],
    concerns: [
      'Dry & Brittle Hair Lengths',
      'Tangling & Breakage',
      'Frizz Control',
    ],
    suggestedGoals: [
      'Observe smoother combing and fewer snapped strands over 6 weeks',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Smooth along mid-lengths and ends of damp hair after shampooing, wait 2–3 minutes, and rinse well.',
  },
  {
    id: 'hair-strengthening-serum',
    name: 'Be Bodywise Hair Strengthening Serum (100ml)',
    shortName: 'Hair Strengthening Serum',
    category: 'Hair Care',
    productType: 'Length & Shine Serum',
    officialUrl: 'https://bebodywise.com/product/hair-strengthening-serum',
    imageUrl: '/products/hair-strengthening-serum.jpg',
    summary:
      'Lightweight length-smoothing hair serum enriched with Argan Oil and Olive Oil to shield strands from frizz, dryness, and split ends.',
    keyActives: ['Argan Oil', 'Olive Oil'],
    concerns: [
      'Hair Dryness & Frizziness',
      'Split Ends & Tangled Hair',
      'Dull & Heat-Exposed Strands',
    ],
    suggestedGoals: [
      'Track smoother ends and shine without heavy greasiness over 6 weeks',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Work 2–3 pumps between palms and apply along damp or dry hair lengths, avoiding the scalp.',
  },
  {
    id: 'frizz-control-serum',
    name: 'Be Bodywise Frizz Control & Damage Repair Hair Serum',
    shortName: 'Frizz Control Hair Serum',
    category: 'Hair Care',
    productType: 'Repair Hair Serum',
    officialUrl: 'https://bebodywise.com/product/anti-frizz-serum',
    imageUrl: '/products/frizz-control-serum.png',
    summary:
      'Silky leave-in strand serum engineered to tame humidity frizz and protect chemically or heat-stressed hair cuticles.',
    concerns: [
      'Humidity Frizz & Flyaways',
      'Damaged Hair Cuticles',
      'Dry Ends',
    ],
    suggestedGoals: [
      'Assess all-day frizz control and softness across 4–6 weeks',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Apply small amount evenly to towel-dried lengths before styling or air-drying.',
  },
  {
    id: 'ketoconazole-shampoo',
    name: 'Be Bodywise 1% Ketoconazole Anti-Dandruff Shampoo',
    shortName: '1% Ketoconazole Shampoo',
    category: 'Hair Care',
    productType: 'Anti-Dandruff Shampoo',
    officialUrl: 'https://bebodywise.com/product/1-ketoconazole-dandruff-shampoo-250ml',
    imageUrl: '/products/ketoconazole-shampoo.jpg',
    summary:
      'Targeted anti-dandruff scalp shampoo formulated with 1% ketoconazole to address persistent flaking and scalp discomfort.',
    keyActives: ['1% Ketoconazole'],
    concerns: [
      'Dandruff & Visible Flaking',
      'Itchy Scalp Discomfort',
      'Scalp Buildup',
    ],
    suggestedGoals: [
      'Track reduction in visible scalp flakes over 4–6 weeks',
      'Monitor scalp comfort between wash days',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Apply to wet scalp, massage gently, allow contact time as printed on the bottle, and rinse thoroughly. Check label for exact weekly limit.',
  },
  {
    id: 'zpto-shampoo',
    name: 'Be Bodywise 1% ZPTO Anti-Dandruff Shampoo',
    shortName: '1% ZPTO Shampoo',
    category: 'Hair Care',
    productType: 'Anti-Dandruff Shampoo',
    officialUrl: 'https://bebodywise.com/product/1-zpto-anti-dandruff-shampoo',
    imageUrl: '/products/zpto-shampoo.jpg',
    summary:
      'Soothing anti-dandruff cleansing shampoo formulated with 1% ZPTO to help clear mild-to-moderate flakes and keep the scalp balanced.',
    keyActives: ['1% ZPTO'],
    concerns: [
      'Mild-to-Moderate Dandruff',
      'Scalp Flaking & Oiliness',
      'Scalp Itchiness',
    ],
    suggestedGoals: [
      'Keep scalp flake-free and comfortable across 6 weeks',
      'Avoid dryness along hair lengths',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Lather gently onto wet scalp, leave briefly if directed on label, and rinse well.',
  },
  {
    id: 'anti-dandruff-serum',
    name: 'Be Bodywise Anti-Dandruff Scalp Serum',
    shortName: 'Anti-Dandruff Serum',
    category: 'Hair Care',
    productType: 'Leave-On Scalp Serum',
    officialUrl: 'https://bebodywise.com/product/anti-dandruff-serum',
    imageUrl: '/products/anti-dandruff-serum.jpg',
    summary:
      'Leave-on scalp serum formulated to soothe scalp irritation, reduce flaking buildup, and support balanced scalp comfort.',
    concerns: [
      'Persistent Scalp Flaking',
      'Scalp Redness & Itching',
      'Dryness Between Washes',
    ],
    suggestedGoals: [
      'Calm scalp itching and reduce dry flakes over 4 weeks',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Apply onto clean, dry scalp sections and massage gently without rinsing. Follow official label directions.',
  },

  // ==========================================================
  // 3. BODY CARE
  // ==========================================================
  {
    id: 'salicylic-body-wash',
    name: 'Be Bodywise 1% Salicylic Acid Exfoliating Body Wash',
    shortName: '1% Salicylic Body Wash',
    category: 'Body Care',
    productType: 'Exfoliating Body Wash',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/1-salicylic-acid-body-wash',
    imageUrl: '/products/salicylic-body-wash.jpg',
    summary:
      'Exfoliating body cleanser formulated to target rough texture, clogged body pores, strawberry skin, and blemish-prone areas.',
    keyActives: ['1% Salicylic Acid'],
    concerns: [
      'Body Acne & Bumps',
      'Strawberry Skin (Rough Pores)',
      'Uneven Body Skin Texture',
      'Back & Shoulder Congestion',
    ],
    suggestedGoals: [
      'Evaluate reduction in body acne bumps over 6–8 weeks',
      'Monitor smoother skin texture on arms and legs',
      'Check skin tolerance and hydration balance',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Apply to damp skin in the shower, massage gently onto target areas, and rinse thoroughly. Follow with body moisturizer.',
    metricOverrides: [
      {
        key: 'bodyAcne',
        label: 'Body acne observations',
        lowAnchor: 'Frequent flare-ups',
        midAnchor: 'Moderate / unchanged',
        highAnchor: 'Clear / minimal bumps',
        helperText: 'Observe active bumps on shoulders, back, chest, or legs.',
      },
      {
        key: 'strawberryTexture',
        label: 'Strawberry skin & texture',
        lowAnchor: 'Very rough / dotted',
        midAnchor: 'Slightly textured',
        highAnchor: 'Smooth & even',
        helperText: 'Feel for raised follicles or rough patches on arms and thighs.',
      },
      {
        key: 'skinCondition',
        label: 'Overall skin condition',
        lowAnchor: 'Dry / flaky',
        midAnchor: 'Balanced',
        highAnchor: 'Supple & clear',
        helperText: 'Assess hydration, softness, and general appearance.',
      },
      {
        key: 'irritationComfort',
        label: 'Irritation or discomfort',
        lowAnchor: 'Noticeable dryness/sting',
        midAnchor: 'Mild tightness',
        highAnchor: 'Completely comfortable',
        helperText: 'Higher score means less irritation and better skin comfort.',
      },
    ],
  },
  {
    id: 'salicylic-ceramide-body-wash',
    name: 'Be Bodywise 1% Salicylic Ceramide Body Wash',
    shortName: '1% Salicylic Ceramide Wash',
    category: 'Body Care',
    productType: 'Barrier-Care Body Wash',
    officialUrl: 'https://bebodywise.com/product/salicylic-ceramide-bodywash',
    imageUrl: '/products/salicylic-ceramide-body-wash.jpg',
    summary:
      'Gentle exfoliating body wash combining 1% salicylic acid with barrier-supporting ceramides for blemish-prone yet dry or sensitive body skin.',
    keyActives: ['1% Salicylic Acid', 'Ceramides'],
    concerns: [
      'Body Acne with Dryness',
      'Sensitive Textured Skin',
      'Gentle Daily Exfoliation',
    ],
    suggestedGoals: [
      'Manage body bumps without post-shower tightness',
      'Keep skin barrier soft over 6 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Lather gently onto damp skin during shower and rinse clean. Verify instructions on the bottle.',
  },
  {
    id: 'aha-bha-body-wash',
    name: 'Be Bodywise 5% AHA BHA Exfoliating Body Wash',
    shortName: '5% AHA BHA Body Wash',
    category: 'Body Care',
    productType: 'Deep Exfoliating Body Wash',
    officialUrl: 'https://bebodywise.com/product/5-aha-bha-bodywash',
    imageUrl: '/products/aha-bha-body-wash.jpg',
    summary:
      'Resurfacing body wash formulated with 5% AHA & BHA acids for rough skin texture, stubborn strawberry skin, and body tan.',
    keyActives: ['5% AHA + BHA'],
    concerns: [
      'Rough Skin Texture',
      'Strawberry Skin & Keratosis Pilaris',
      'Uneven Body Tone & Tan',
    ],
    suggestedGoals: [
      'Smooth rough arms and legs over 6–8 weeks',
      'Ensure zero over-exfoliation or stinging',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Use 2–3 times weekly on damp skin, rinse thoroughly, and follow with moisturizer and daytime body sunscreen on exposed skin.',
  },
  {
    id: 'benzoyl-peroxide-bodywash',
    name: 'Be Bodywise 2.5% Benzoyl Peroxide Body Wash',
    shortName: '2.5% Benzoyl Peroxide Body Wash',
    category: 'Body Care',
    productType: 'Acne-Clearing Body Wash',
    officialUrl: 'https://bebodywise.com/product/2-5-benzoyl-peroxide-bodywash',
    imageUrl: '/products/benzoyl-peroxide-bodywash.jpg',
    summary:
      'Targeted bacne and chest-acne wash formulated with 2.5% benzoyl peroxide to clear stubborn body breakouts.',
    keyActives: ['2.5% Benzoyl Peroxide'],
    concerns: [
      'Back & Shoulder Acne (Bacne)',
      'Chest Breakouts',
      'Stubborn Body Bumps',
    ],
    suggestedGoals: [
      'Track reduction in inflamed back and shoulder breakouts over 6–8 weeks',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Lather onto blemish-prone body areas in the shower, leave briefly per bottle instructions, and rinse thoroughly (avoid contact with colored towels).',
  },
  {
    id: 'niacinamide-body-wash',
    name: 'Be Bodywise 5% Niacinamide Body Wash',
    shortName: '5% Niacinamide Body Wash',
    category: 'Body Care',
    productType: 'Brightening Body Wash',
    officialUrl: 'https://bebodywise.com/product/5-niacinamide-body-wash',
    imageUrl: '/products/niacinamide-body-wash.jpg',
    summary:
      'Hydrating body wash infused with 5% niacinamide and aloe vera to gently cleanse dull, dry skin and support an even skin barrier.',
    keyActives: ['5% Niacinamide', 'Aloe Vera'],
    concerns: [
      'Dull & Dry Body Skin',
      'Uneven Body Skin Tone',
      'Post-Shower Barrier Comfort',
    ],
    suggestedGoals: [
      'Maintain soft, calm hydration and radiant body tone over 6 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Lather onto damp skin daily in the shower and rinse thoroughly; follow with body lotion.',
  },
  {
    id: 'triple-milk-body-wash',
    name: 'Be Bodywise Triple Milk Deep Hydrating Body Wash',
    shortName: 'Triple Milk Body Wash',
    category: 'Body Care',
    productType: 'Moisturizing Body Wash',
    officialUrl: 'https://bebodywise.com/product/triple-milk-deep-hydrating-bodywash-xp',
    imageUrl: '/products/triple-milk-body-wash.jpg',
    summary:
      'Creamy moisturizing body wash enriched with oat, almond, and coconut milk extracts to comfort parched, flaky body skin.',
    keyActives: ['Triple Milk Blend'],
    concerns: [
      'Dry & Dehydrated Body Skin',
      'Winter Tightness',
      'Gentle Daily Cleansing',
    ],
    suggestedGoals: [
      'Eliminate post-shower tightness and dryness over 4 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Massage onto damp skin with hands or loofah and rinse cleanly with lukewarm water.',
  },
  {
    id: 'underarm-cream',
    name: 'Be Bodywise Underarm Pigmentation Repair Cream',
    shortName: 'Underarm Repair Cream',
    category: 'Body Care',
    productType: 'Targeted Pigmentation Cream',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/pigmentation-repair-cream',
    imageUrl: '/products/underarm-cream.jpg',
    summary:
      'Targeted underarm care cream aimed at supporting more even underarm skin tone and smoother comfort.',
    concerns: [
      'Underarm Pigmentation / Darkening',
      'Post-Shaving Discoloration',
      'Uneven Underarm Skin Tone',
      'Roughness or Dryness',
    ],
    suggestedGoals: [
      'Track subtle tone brightening over 8–12 weeks',
      'Monitor smoothness without irritation or chafing',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply a thin, even layer onto clean, dry underarms as directed on the tube. Avoid immediately after shaving.',
    metricOverrides: [
      {
        key: 'pigmentationChange',
        label: 'Perceived pigmentation changes',
        lowAnchor: 'Darker / worsened',
        midAnchor: 'No noticeable change',
        highAnchor: 'Noticeably more even',
        helperText: 'Compare underarm tone under consistent natural daylight.',
      },
      {
        key: 'skinTexture',
        label: 'Skin texture',
        lowAnchor: 'Rough / bumpy',
        midAnchor: 'Average',
        highAnchor: 'Soft & smooth',
        helperText: 'Assess smoothness, dryness, or friction-related roughness.',
      },
      {
        key: 'irritation',
        label: 'Irritation & comfort',
        lowAnchor: 'Stinging / redness',
        midAnchor: 'Mild sensitivity',
        highAnchor: 'Calm & comfortable',
        helperText: 'Higher score indicates calm skin without redness or itching.',
      },
      {
        key: 'overallExperience',
        label: 'Overall experience',
        lowAnchor: 'Unsatisfied',
        midAnchor: 'Neutral / still early',
        highAnchor: 'Very satisfied',
        helperText: 'Consider absorption, feel under clothing, and perceived value.',
      },
    ],
  },
  {
    id: 'underarm-rollon',
    name: 'Be Bodywise 4% AHA BHA Underarm Roll-On',
    shortName: '4% AHA BHA Roll-On',
    category: 'Body Care',
    productType: 'Underarm Roll-On',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/4-aha-bha-underarm-roll-on',
    imageUrl: '/products/underarm-rollon.jpg',
    summary:
      'Alcohol-free and aluminum-free exfoliating roll-on with 4% AHA BHA to support odour control, smoother texture, and underarm tone.',
    keyActives: ['4% AHA + BHA'],
    concerns: [
      'Underarm Pigmentation',
      'Odour Control & Freshness',
      'Ingrown Hair & Razor Bumps',
      'Uneven Underarm Texture',
    ],
    suggestedGoals: [
      'Track underarm tone and texture changes over 8 weeks',
      'Monitor ingrown bumps and daily freshness',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Glide onto clean, dry underarms and allow to dry completely before dressing. Avoid right after shaving.',
    metricOverrides: [
      {
        key: 'pigmentationChange',
        label: 'Perceived pigmentation changes',
        lowAnchor: 'Darker / uneven',
        midAnchor: 'No noticeable change',
        highAnchor: 'Brighter / more even',
        helperText: 'Track gradual visual clarity compared with your starting baseline.',
      },
      {
        key: 'skinTexture',
        label: 'Skin texture & bumps',
        lowAnchor: 'Bumpy / ingrowns',
        midAnchor: 'Slightly uneven',
        highAnchor: 'Smooth & clear',
        helperText: 'Observe smoothness and reduction in post-shave bumps.',
      },
      {
        key: 'irritation',
        label: 'Irritation & comfort',
        lowAnchor: 'Stinging / redness',
        midAnchor: 'Mild tingle',
        highAnchor: 'Zero irritation',
        helperText: 'Higher score means comfortable application with no irritation.',
      },
      {
        key: 'overallExperience',
        label: 'Overall experience',
        lowAnchor: 'Dissatisfied',
        midAnchor: 'Neutral',
        highAnchor: 'Very satisfied',
        helperText: 'Rate roll-on convenience, drying time, and freshness.',
      },
    ],
  },
  {
    id: 'underarm-rollon-6',
    name: 'Be Bodywise 6% AHA BHA Underarm Roll-On',
    shortName: '6% AHA BHA Roll-On',
    category: 'Body Care',
    productType: 'Advanced Underarm Roll-On',
    officialUrl: 'https://bebodywise.com/product/6-aha-bha-underarm-roll-on',
    imageUrl: '/products/underarm-rollon-6.jpg',
    summary:
      'Higher-strength alcohol-free and aluminum-free exfoliating roll-on targeting stubborn underarm pigmentation and odour-causing bacteria.',
    keyActives: ['6% AHA + BHA'],
    concerns: [
      'Stubborn Underarm Pigmentation',
      'Long-Lasting Odour Control',
      'Underarm Texture & Ingrowns',
    ],
    suggestedGoals: [
      'Monitor underarm tone brightening over 8–10 weeks',
      'Confirm skin tolerance to 6% acid strength',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Apply on clean, dry underarms; start 3x weekly if new to exfoliating acids and never apply on freshly shaved skin.',
  },
  {
    id: 'pigmentation-repair-cream-body',
    name: 'Be Bodywise Pigmentation Repair Cream (2.5% Lactic Acid + 0.1% Retinol)',
    shortName: 'Body Pigmentation Cream',
    category: 'Body Care',
    productType: 'Body Folds Cream',
    officialUrl: 'https://bebodywise.com/product/pigmentation-repair-cream',
    imageUrl: '/products/pigmentation-repair-cream-body.jpg',
    summary:
      'Targeted body-fold cream with 2.5% Lactic Acid, 0.1% Retinol, and 2% Urea formulated for dark patches on knees, elbows, neck, and thighs (not for facial use).',
    keyActives: ['2.5% Lactic Acid', '0.1% Retinol', '2% Urea'],
    concerns: [
      'Dark Knees & Elbows',
      'Neck & Inner Thigh Pigmentation',
      'Rough Hyperpigmented Body Patches',
    ],
    suggestedGoals: [
      'Track smoother texture and tone clarity on elbows/knees over 10 weeks',
      'Monitor irritation-free tolerance on body folds',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply in the evening onto clean, dry body folds only (not intended for facial use). Use sunscreen on exposed areas during the day.',
  },
  {
    id: 'urea-10-body-lotion',
    name: 'Be Bodywise 10% Urea Body Lotion',
    shortName: '10% Urea Body Lotion',
    category: 'Body Care',
    productType: 'Hydrating Body Lotion',
    officialUrl: 'https://bebodywise.com/product/10-urea-lotion-300ml',
    imageUrl: '/products/urea-10-body-lotion.jpg',
    summary:
      'Deeply hydrating body lotion with 10% urea to soothe dry skin, soften rough patches, and support the skin barrier.',
    keyActives: ['10% Urea'],
    concerns: [
      'Mild-to-Moderate Dry Skin',
      'Rough Arms & Legs',
      'Flaky Body Patches',
    ],
    suggestedGoals: [
      'Maintain all-day body skin softness over 4 weeks',
      'Soothe dryness after exfoliating body washes',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Smooth generously onto slightly damp skin right after showering for best moisture retention.',
  },
  {
    id: 'urea-20-body-lotion',
    name: 'Be Bodywise 20% Urea Intensive Body Lotion',
    shortName: '20% Urea Body Lotion',
    category: 'Body Care',
    productType: 'Intensive Repair Lotion',
    officialUrl: 'https://bebodywise.com/product/20-urea-lotion-xp',
    imageUrl: '/products/urea-20-body-lotion.jpg',
    summary:
      'High-potency 20% urea body lotion engineered to soften severely dry, bumpy, and scaly patches on arms and legs.',
    keyActives: ['20% Urea'],
    concerns: [
      'Very Dry & Scaly Body Skin',
      'Rough Bumpy Patches',
      'Stubborn Flakiness',
    ],
    suggestedGoals: [
      'Smooth very dry elbows, knees, and shins over 4–6 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Massage evenly onto dry or rough body areas after bathing; avoid applying on broken skin.',
  },
  {
    id: 'lactic-acid-body-lotion',
    name: 'Be Bodywise 5% Lactic Acid Body Lotion',
    shortName: '5% Lactic Acid Lotion',
    category: 'Body Care',
    productType: 'Exfoliating Body Lotion',
    officialUrl: 'https://bebodywise.com/product/5-lactic-acid-body-lotion',
    imageUrl: '/products/lactic-acid-body-lotion.jpg',
    summary:
      'Exfoliating and hydrating body lotion powered by 5% lactic acid to visibly smooth strawberry skin and uneven body texture.',
    keyActives: ['5% Lactic Acid'],
    concerns: [
      'Strawberry Skin & Keratosis Pilaris',
      'Uneven Body Tone',
      'Rough Arms & Thighs',
    ],
    suggestedGoals: [
      'Observe smoother leg and arm follicles over 6–8 weeks',
      'Pair consistently with morning SPF on exposed skin',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply evenly in the evening onto clean dry skin; use broad-spectrum SPF on sun-exposed areas next day.',
  },
  {
    id: 'niacinamide-body-lotion',
    name: 'Be Bodywise 10% Niacinamide Body Lotion',
    shortName: '10% Niacinamide Lotion',
    category: 'Body Care',
    productType: 'Tone-Correcting Body Lotion',
    officialUrl: 'https://bebodywise.com/product/niacinamide-body-lotion',
    imageUrl: '/products/niacinamide-body-lotion.jpg',
    summary:
      'Lightweight everyday body lotion formulated with 10% niacinamide to nourish the skin barrier and brighten uneven body tone.',
    keyActives: ['10% Niacinamide'],
    concerns: [
      'Dull & Uneven Body Tone',
      'Post-Acne Body Marks',
      'Daily Lightweight Hydration',
    ],
    suggestedGoals: [
      'Track smoother, brighter-looking body tone over 8 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Smooth generously onto clean body skin morning or night until absorbed.',
  },
  {
    id: 'magnesium-body-lotion',
    name: 'Be Bodywise 10% Magnesium Body Lotion',
    shortName: '10% Magnesium Lotion',
    category: 'Body Care',
    productType: 'Restorative Body Lotion',
    officialUrl: 'https://bebodywise.com/product/10-magnesium-lotion-300ml',
    imageUrl: '/products/magnesium-body-lotion.jpg',
    summary:
      'Calming topical 10% magnesium body lotion designed for evening muscle wind-down and soft overnight skin nourishment.',
    keyActives: ['10% Magnesium'],
    concerns: [
      'Evening Muscle Fatigue',
      'Nighttime Wind-Down Comfort',
      'Dry Skin Hydration',
    ],
    suggestedGoals: [
      'Track evening leg/shoulder comfort and restful wind-down over 4 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Massage onto calves, shoulders, or arms before bedtime on clean dry skin.',
  },
  {
    id: 'aha-scrub-10',
    name: 'Be Bodywise 10% AHA Body Scrub (200g)',
    shortName: '10% AHA Body Scrub',
    category: 'Body Care',
    productType: 'Chemical + Physical Scrub',
    officialUrl: 'https://bebodywise.com/product/10-aha-body-scrub',
    imageUrl: '/products/aha-scrub-10.jpg',
    summary:
      'Resurfacing body scrub blending 10% AHA with fine exfoliants to buff away dead skin buildup and stubborn strawberry skin.',
    keyActives: ['10% AHA'],
    concerns: [
      'Strawberry Skin (Rough Pores)',
      'Ingrown Hair Prevention',
      'Tan & Dead Skin Buildup',
    ],
    suggestedGoals: [
      'Track smoother arms and legs across 6 weekly scrub sessions',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Massage gently onto wet skin 1–2 times per week, rinse thoroughly, and moisturize.',
  },
  {
    id: 'aha-scrub-12',
    name: 'Be Bodywise 12% AHA Exfoliating Scrub (300g)',
    shortName: '12% AHA Scrub',
    category: 'Body Care',
    productType: 'Intensive Body Scrub',
    officialUrl: 'https://bebodywise.com/product/12-aha-scrub',
    imageUrl: '/products/aha-scrub-12.jpg',
    summary:
      'High-strength 12% AHA resurfacing body scrub formulated for rough elbows, knees, and textured strawberry skin.',
    keyActives: ['12% AHA'],
    concerns: [
      'Stubborn Strawberry Skin',
      'Thickened Rough Knees & Elbows',
      'Body Tan & Dullness',
    ],
    suggestedGoals: [
      'Smooth stubborn textured patches over 6–8 weeks without irritation',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'General guidance: Gently buff onto damp body skin 1–2 times a week, rinse well, and always follow with hydrating lotion.',
  },
  {
    id: 'glycolic-acid-stick',
    name: 'Be Bodywise 7% Glycolic Acid Exfoliating Body Stick',
    shortName: '7% Glycolic Body Stick',
    category: 'Body Care',
    productType: 'Exfoliating Body Stick',
    officialUrl: 'https://bebodywise.com/product/glycolic-acid-stick',
    imageUrl: '/products/glycolic-acid-stick.jpg',
    summary:
      'Mess-free 7% glycolic acid glide stick designed for targeted brightening and smoothing on elbows, knees, neck, and underarms.',
    keyActives: ['7% Glycolic Acid'],
    concerns: [
      'Dark Knees, Elbows & Neck',
      'Underarm Texture',
      'Targeted Smoothness',
    ],
    suggestedGoals: [
      'Monitor tone evenness on elbows/knees over 8 weeks',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'General guidance: Swipe onto clean, dry target areas in the evening; avoid broken or freshly shaved skin and wear SPF during daytime.',
  },
  {
    id: 'anti-stretch-mark-rollon',
    name: 'Be Bodywise Anti-Stretch Mark Roll-On',
    shortName: 'Anti-Stretch Mark Roll-On',
    category: 'Body Care',
    productType: 'Targeted Body Roll-On',
    officialUrl: 'https://bebodywise.com/product/anti-stretch-mark-roll-on',
    imageUrl: '/products/anti-stretch-mark-rollon.jpg',
    summary:
      'Mess-free targeted roll-on powered by Regeneryl and Striover to support skin elasticity and soften the appearance of stretch marks.',
    keyActives: ['Regeneryl', 'Striover'],
    concerns: [
      'Stretch Mark Appearance',
      'Skin Elasticity & Firmness',
      'Dryness Over Stretch-Prone Areas',
    ],
    suggestedGoals: [
      'Evaluate stretch mark contrast and skin suppleness over 12 weeks',
      'Keep consistent daily roll-on massage habit',
    ],
    defaultFrequency: 'Twice Daily',
    usageOverview:
      'General guidance: Roll evenly over clean skin in target areas twice daily and massage gently until absorbed. Verify directions on packaging.',
  },
  {
    id: 'urea-20-foot-rollon',
    name: 'Be Bodywise 20% Urea Foot Roll-On',
    shortName: '20% Urea Foot Roll-On',
    category: 'Body Care',
    productType: 'Foot & Heel Roll-On',
    officialUrl: 'https://bebodywise.com/product/20-urea-roll-on-75ml',
    imageUrl: '/products/urea-20-foot-rollon.jpg',
    summary:
      'Mess-free foot care roll-on with 20% urea designed to soften, gently exfoliate, and repair rough or cracked heels.',
    keyActives: ['20% Urea'],
    concerns: [
      'Cracked & Rough Heels',
      'Severe Foot Dryness',
      'Thickened Heel Skin',
    ],
    suggestedGoals: [
      'Soften heel roughness and dryness over 4 weeks',
      'Maintain effortless nightly roll-on foot care',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Roll onto clean, dry heels at bedtime; wear cotton socks if desired. Verify label instructions.',
  },
  {
    id: 'urea-30-foot-rollon',
    name: 'Be Bodywise 30% Urea Foot Roll-On',
    shortName: '30% Urea Foot Roll-On',
    category: 'Body Care',
    productType: 'Intensive Heel Roll-On',
    officialUrl: 'https://bebodywise.com/product/30-urea-foot-roll-on',
    imageUrl: '/products/urea-30-foot-rollon.png',
    summary:
      'Maximum-strength 30% urea foot roll-on formulated to intensively soften deeply cracked heels and thick calloused foot skin.',
    keyActives: ['30% Urea'],
    concerns: [
      'Deeply Cracked Heels',
      'Hard Calloused Foot Skin',
      'Severe Heel Roughness',
    ],
    suggestedGoals: [
      'Repair visible heel fissures and roughness over 4 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Glide cleanly onto dry heels every night before bed; wash hands if spread with fingers.',
  },

  // ==========================================================
  // 4. SUN PROTECTION
  // ==========================================================
  {
    id: 'ultra-light-sunscreen',
    name: 'Be Bodywise Ultra Light Sunscreen SPF 50+',
    shortName: 'Ultra Light Sunscreen SPF 50+',
    category: 'Sun Protection',
    productType: 'Facial Sunscreen Gel',
    officialUrl: 'https://bebodywise.com/product/ultra-light-sunscreen-spf50',
    imageUrl: '/products/ultra-light-sunscreen.jpg',
    summary:
      'Quick-absorbing aqua gel emulsion SPF 50+ sunscreen tailored for acne-prone and oily skin with zero heavy white cast.',
    keyActives: ['SPF 50+', 'ACZERO Technology'],
    concerns: [
      'Daily UV Protection',
      'No White Cast / Lightweight Wear',
      'Acne-Prone & Oily Skin Sunscreen',
    ],
    suggestedGoals: [
      'Wear SPF 50+ consistently every morning for 8 weeks',
      'Confirm zero clogged pores or midday greasiness',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply generously across face and neck 15–20 minutes before sun exposure; reapply every 2–3 hours outdoors.',
  },
  {
    id: 'mineral-sunscreen-spf50',
    name: 'Be Bodywise Lightest Mineral Sunscreen SPF 50+',
    shortName: 'Lightest Mineral SPF 50+',
    category: 'Sun Protection',
    productType: 'Mineral Facial Sunscreen',
    officialUrl: 'https://bebodywise.com/product/lightest-mineral-sunscreen-spf50',
    imageUrl: '/products/mineral-sunscreen-spf50.jpg',
    summary:
      'Lightweight physical mineral SPF 50+ sunscreen crafted for sensitive, reactive, or acne-prone facial skin.',
    keyActives: ['SPF 50+', 'Mineral UV Filters'],
    concerns: [
      'Sensitive Skin Sun Protection',
      'Daily Facial UV Shield',
      'Zero Eye Stinging',
    ],
    suggestedGoals: [
      'Maintain daily mineral UV protection without redness or breakouts',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Blend two-finger amount evenly over face and neck before daytime sun exposure.',
  },
  {
    id: 'detan-body-sunscreen-lotion',
    name: 'Be Bodywise De-Tan SPF 50+ Body Sunscreen Lotion',
    shortName: 'De-Tan Body Sunscreen SPF 50+',
    category: 'Sun Protection',
    productType: 'Body Sunscreen Lotion',
    officialUrl: 'https://bebodywise.com/product/body-sunscreen-lotion-with-spf-50',
    imageUrl: '/products/detan-body-sunscreen-lotion.png',
    summary:
      'Broad-spectrum SPF 50+ body sunscreen lotion formulated for everyday UV protection on arms, neck, and exposed body areas.',
    keyActives: ['SPF 50+'],
    concerns: [
      'Body UV Exposure & Tanning',
      'Protecting Exfoliated Body Skin',
      'Lightweight Daily Body SPF',
    ],
    suggestedGoals: [
      'Protect arms and legs consistently on outdoor days',
      'Support even body skin tone alongside AHA/BHA washes',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Apply generously to exposed body areas prior to sun exposure and reapply after swimming or sweating.',
  },
  {
    id: 'body-sunscreen-spray',
    name: 'Be Bodywise Body Sunscreen Spray SPF 50+',
    shortName: 'Body Sunscreen Spray SPF 50+',
    category: 'Sun Protection',
    productType: 'Sunscreen Spray',
    officialUrl: 'https://bebodywise.com/product/body-sunscreen-spray-with-spf-50',
    imageUrl: '/products/body-sunscreen-spray.jpg',
    summary:
      'Mess-free mist spray sunscreen designed for convenient reapplication and full-body sun protection on the go.',
    keyActives: ['SPF 50+'],
    concerns: [
      'On-the-Go SPF Reapplication',
      'Full-Body UV Protection',
      'Non-Sticky Outdoor Comfort',
    ],
    suggestedGoals: [
      'Improve midday SPF reapplication consistency outdoors',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Mist evenly over exposed skin and spread lightly to ensure full coverage; avoid spraying directly near eyes or inhaling.',
  },

  // ==========================================================
  // 5. HEALTH AND FITNESS
  // ==========================================================
  {
    id: 'pcos-balance-capsules',
    name: 'Be Bodywise PCOS Balance Capsules',
    shortName: 'PCOS Balance Capsules',
    category: 'Health and Fitness',
    productType: 'Hormonal Wellness Supplement',
    officialUrl: 'https://bebodywise.com/pcos',
    imageUrl: '/products/pcos-balance-capsules.jpg',
    summary:
      'Ayurvedic daily supplement formulated with Shatavari, Ashoka, and Lodhra to support structured PCOS wellness routines alongside nutrition and physician guidance.',
    keyActives: ['80mg Shatavari', '60mg Ashoka', '60mg Lodhra'],
    concerns: [
      'Cycle Routine Tracking',
      'Daily Wellness Consistency',
      'Energy & Lifestyle Habits',
    ],
    suggestedGoals: [
      'Maintain consistent daily capsule intake for 12 weeks',
      'Log personal energy and cycle comfort observations for my doctor',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Take as printed on the bottle with meals. Consult your physician or gynecologist regarding PCOS management.',
  },
  {
    id: 'pcos-superfoods',
    name: 'Be Bodywise PCOS Superfoods',
    shortName: 'PCOS Superfoods',
    category: 'Health and Fitness',
    productType: 'Daily Wellness Powder',
    officialUrl: 'https://bebodywise.com/pcos',
    imageUrl: '/products/pcos-superfoods.jpg',
    summary:
      'Daily nutritional superfood blend with Myo-Inositol, D-Chiro-Inositol, and multivitamins formulated to complement balanced meals and active wellness habits.',
    keyActives: ['Myo-Inositol', 'D-Chiro-Inositol', 'Multivitamins'],
    concerns: [
      'Daily Nutrition Consistency',
      'Digestive Comfort',
      'Energy & Lifestyle Routine',
    ],
    suggestedGoals: [
      'Build a steady daily superfood habit for 8 weeks',
      'Track digestive tolerance and daily energy notes',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Mix recommended sachet in water as directed on packaging. Always consult a healthcare provider for medical conditions.',
  },
  {
    id: 'period-pain-relief-patches',
    name: 'Be Bodywise Period Pain Relief Patches',
    shortName: 'Period Pain Relief Patches',
    category: 'Health and Fitness',
    productType: 'Topical Comfort Patches',
    officialUrl: 'https://bebodywise.com/pcos',
    imageUrl: '/products/period-pain-relief-patches.jpg',
    summary:
      'Targeted adhesive herbal patches with Eucalyptus, Boswellia, Menthol, and Evening Primrose Oil designed for localized menstrual cramp comfort during cycle days.',
    keyActives: ['Eucalyptus', 'Boswellia', 'Menthol', 'Evening Primrose Oil'],
    concerns: [
      'Menstrual Cramp Comfort',
      'Cycle-Day Mobility',
      'Skin Tolerance Beneath Patch',
    ],
    suggestedGoals: [
      'Log comfort and ease of use across 3 monthly cycles',
    ],
    defaultFrequency: 'Custom Weekly Schedule',
    usageOverview:
      'General guidance: Apply onto clean, dry lower abdomen or lower back per exact pack instructions; do not apply on irritated skin.',
  },

  // ==========================================================
  // 6. GUMMIES AND SUPPLEMENTS
  // ==========================================================
  {
    id: 'biotin-gummies',
    name: 'Be Bodywise Biotin Hair Gummies',
    shortName: 'Biotin Hair Gummies',
    category: 'Gummies and Supplements',
    productType: 'Hair Supplement Gummies',
    featured: true,
    officialUrl: 'https://bebodywise.com/product/biotin-hair-gummies-120',
    imageUrl: '/products/biotin-gummies.jpg',
    summary:
      'Daily nutritional gummies with biotin, zinc, and multivitamins (including Vitamins B12 & D) to support hair wellness routines over multi-month cycles.',
    keyActives: ['Biotin', 'Zinc', 'Vitamins B12 & D'],
    concerns: [
      'Hair Fall & Shedding',
      'Thinning & Low Volume',
      'Weak or Brittle Strands',
      'Overall Hair Vitality',
    ],
    suggestedGoals: [
      'Track whether daily shedding reduces over 12 weeks',
      'Monitor perceived strand strength and breakage',
      'Evaluate if consistent supplementation fits my routine',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Chew the daily serving printed on your jar/pouch after a meal. Supplements require multi-month consistency and complement balanced nutrition.',
    metricOverrides: [
      {
        key: 'hairFall',
        label: 'Hair fall observations',
        lowAnchor: 'Heavy shedding',
        midAnchor: 'Moderate / unchanged',
        highAnchor: 'Minimal shedding',
        helperText: 'Notice strands on your comb, pillow, or shower drain this week.',
      },
      {
        key: 'thicknessDensity',
        label: 'Hair thickness & density',
        lowAnchor: 'Very thin / sparse',
        midAnchor: 'Unchanged',
        highAnchor: 'Fuller / denser feel',
        helperText: 'Assess ponytail volume, scalp visibility, or fullness near the crown.',
      },
      {
        key: 'overallCondition',
        label: 'Overall hair condition',
        lowAnchor: 'Dry / brittle',
        midAnchor: 'Average',
        highAnchor: 'Resilient / healthy',
        helperText: 'Consider strand smoothness, breakage, and general manageability.',
      },
      {
        key: 'perceivedChange',
        label: 'Perceived changes over time',
        lowAnchor: 'Worse than start',
        midAnchor: 'No clear change yet',
        highAnchor: 'Clear improvement',
        helperText: 'Personal observation only (not a clinical measurement).',
      },
    ],
  },
  {
    id: 'post-pregnancy-hair-gummies',
    name: 'Be Bodywise Hair Gummies for Post-Pregnancy Hair Fall',
    shortName: 'Post-Pregnancy Hair Gummies',
    category: 'Gummies and Supplements',
    productType: 'Post-Partum Hair Gummies',
    officialUrl: 'https://bebodywise.com/product/biotin-hair-gummies-breastfeeding-moms-30n-xp',
    imageUrl: '/products/post-pregnancy-hair-gummies.jpg',
    summary:
      'Gentle biotin and micronutrient hair gummies tailored for post-pregnancy shedding support alongside physician approval.',
    keyActives: ['Biotin', 'Zinc', 'Multivitamins'],
    concerns: [
      'Post-Pregnancy Hair Shedding',
      'Strand Strength Support',
      'Daily Supplement Habit',
    ],
    suggestedGoals: [
      'Track gradual shedding recovery across 12 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Take recommended serving daily after food; consult your OB/GYN or physician if breastfeeding.',
  },
  {
    id: 'collagen-skin-gummies',
    name: 'Be Bodywise Collagen Builder / Skin Gummies',
    shortName: 'Collagen Skin Gummies',
    category: 'Gummies and Supplements',
    productType: 'Skin Supplement Gummies',
    officialUrl: 'https://bebodywise.com/product/collagen-skin-gummies',
    imageUrl: '/products/collagen-skin-gummies.jpg',
    summary:
      'Chewable skin gummies formulated with sea buckthorn, bamboo extract, and curcumin to complement daily skincare routines.',
    keyActives: ['Sea Buckthorn', 'Bamboo Extract', 'Curcumin'],
    concerns: [
      'Skin Radiance & Dullness',
      'Skin Elasticity Support',
      'Daily Nutrition Habit',
    ],
    suggestedGoals: [
      'Maintain daily intake for 12 weeks alongside topical skincare',
      'Record personal observations of skin hydration and glow',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Chew recommended serving daily after a meal; verify exact dosage and ingredients on your pack.',
  },
  {
    id: 'glutathione-gummies',
    name: 'Be Bodywise Glutathione Gummies',
    shortName: 'Glutathione Gummies',
    category: 'Gummies and Supplements',
    productType: 'Antioxidant Skin Gummies',
    officialUrl: 'https://bebodywise.com/product/glutathione-gummies-60',
    imageUrl: '/products/glutathione-gummies.jpg',
    summary:
      'Daily antioxidant supplement gummies designed to complement sun protection and brightening skincare routines.',
    keyActives: ['Glutathione'],
    concerns: [
      'Skin Radiance Support',
      'Uneven Tone Routine',
      'Daily Antioxidant Habit',
    ],
    suggestedGoals: [
      'Log consistent daily intake for 8–12 weeks alongside SPF',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Chew recommended serving daily after food as printed on your pack.',
  },
  {
    id: 'magnesium-sleep-gummies',
    name: 'Be Bodywise 5-in-1 Magnesium Gummies',
    shortName: '5-in-1 Magnesium Gummies',
    category: 'Gummies and Supplements',
    productType: 'Sleep & Relaxation Gummies',
    officialUrl: 'https://bebodywise.com/product/magnesium-glycinate-gummies-60n',
    imageUrl: '/products/magnesium-sleep-gummies.png',
    summary:
      'Evening gummies with magnesium glycinate and Vitamin D3 designed to support relaxation and consistent sleep-cycle routines.',
    keyActives: ['Magnesium Glycinate', 'Vitamin D3'],
    concerns: [
      'Evening Relaxation Routine',
      'Sleep Cycle Consistency',
      'Muscle & Stress Wind-Down',
    ],
    suggestedGoals: [
      'Build a consistent bedtime routine over 4–6 weeks',
      'Track morning restedness alongside screen-free wind-down',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Take in the evening as directed on the official pack. Consult a healthcare professional if taking sleep or blood-pressure medications.',
  },
  {
    id: 'acv-gummies',
    name: 'Be Bodywise Apple Cider Vinegar (ACV) Gummies',
    shortName: 'ACV Gummies',
    category: 'Gummies and Supplements',
    productType: 'Digestive Wellness Gummies',
    officialUrl: 'https://bebodywise.com/nutrition',
    imageUrl: '/products/acv-gummies.png',
    summary:
      'Chewable Apple Cider Vinegar gummies designed as a gentler daily alternative to liquid vinegar for digestion and mindful eating routines.',
    keyActives: ['Apple Cider Vinegar'],
    concerns: [
      'Digestive Comfort',
      'Mindful Cravings Routine',
      'Daily Metabolism Habit',
    ],
    suggestedGoals: [
      'Track post-meal digestive comfort over 6 weeks',
      'Maintain consistent daily routine alongside balanced meals',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Follow exact serving size on the pack; avoid taking on an empty stomach if sensitive.',
  },
  {
    id: 'pms-gummies',
    name: 'Be Bodywise PMS Gummies',
    shortName: 'PMS Gummies',
    category: 'Gummies and Supplements',
    productType: 'Cycle Support Gummies',
    officialUrl: 'https://bebodywise.com/pcos',
    imageUrl: '',
    summary:
      'Chewable supplements formulated to support comfort and mood balance as part of monthly menstrual wellness routines.',
    concerns: [
      'Pre-Menstrual Mood & Comfort',
      'Monthly Cycle Routine',
      'Physical Ease',
    ],
    suggestedGoals: [
      'Track cycle comfort across 2–3 monthly cycles',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Take according to label directions; discuss persistent PMS symptoms with a physician.',
  },
  {
    id: 'multivitamin-calcium-gummies',
    name: 'Be Bodywise Multivitamin & Calcium Gummies',
    shortName: 'Multivitamin Gummies',
    category: 'Gummies and Supplements',
    productType: 'Daily Micronutrient Gummies',
    officialUrl: 'https://bebodywise.com/product/multivitamin-gummies',
    imageUrl: '/products/multivitamin-calcium-gummies.jpg',
    summary:
      'Daily chewable multivitamins formulated to complement everyday immunity, bone support, and energy habits.',
    keyActives: ['Multivitamins', 'Vitamins A, C, D & Zinc'],
    concerns: [
      'Daily Nutrient Consistency',
      'Energy & Immunity Routine',
      'Micronutrient Gap Support',
    ],
    suggestedGoals: [
      'Stay consistent with daily micronutrients for 8 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Chew recommended serving daily after a meal; verify label dosage.',
  },
  {
    id: 'calcium-gummies',
    name: 'Be Bodywise Calcium + Vitamin D3 Gummies',
    shortName: 'Calcium Gummies',
    category: 'Gummies and Supplements',
    productType: 'Bone & Joint Gummies',
    officialUrl: 'https://bebodywise.com/product/calcium-gummies',
    imageUrl: '/products/calcium-gummies.jpg',
    summary:
      'Daily chewable calcium citrate and Vitamin D3 gummies crafted to support bone strength and daily micronutrient consistency.',
    keyActives: ['Calcium Citrate', 'Vitamin D3'],
    concerns: [
      'Bone & Joint Support',
      'Daily Calcium Intake',
      'Physical Stamina Routine',
    ],
    suggestedGoals: [
      'Maintain daily bone-health supplement consistency over 8–12 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'General guidance: Chew recommended gummy serving daily after a meal; verify exact dosage on pack.',
  },

  // ==========================================================
  // 7. PRODUCT KITS AND COMBOS
  // ==========================================================
  {
    id: 'kit-hair-growth-pack',
    name: 'Be Bodywise Hair Growth Pack (Serum + Biotin Gummies)',
    shortName: 'Hair Growth Pack',
    category: 'Product Kits and Combos',
    productType: '2-Step Hair Kit',
    officialUrl: 'https://bebodywise.com/product/hair-growth-pack-rosemary-roll-on-xp-2',
    imageUrl: '/products/kit-hair-growth-pack.jpg',
    summary:
      'Combined hair wellness kit pairing the 3% Redensyl Hair Growth Serum Roll-On with Biotin Hair Gummies—track each product individually while monitoring overall routine consistency.',
    concerns: [
      'Hair Fall & Root Density',
      'Combined Topical + Nutritional Routine',
      '12-Week Hair Growth Tracking',
    ],
    suggestedGoals: [
      'Track both topical roll-on and daily gummies across 12 weeks',
      'Compare adherence between topical and supplement steps',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'Kit tracking: Adding this kit enrolls each individual product separately into your routine so you can log specific metrics and view a combined kit summary.',
    kitItems: ['redensyl-rollon', 'biotin-gummies'],
  },
  {
    id: 'kit-anti-dandruff-strength',
    name: 'Be Bodywise Anti-Dandruff & Hair Strength Kit',
    shortName: 'Anti-Dandruff Kit',
    category: 'Product Kits and Combos',
    productType: '3-Step Scalp & Hair Kit',
    officialUrl: 'https://bebodywise.com/product/dandruff-and-hairfall-kit',
    imageUrl: '/products/kit-anti-dandruff-strength.jpg',
    summary:
      'Complete scalp and hair care kit combining 1% Ketoconazole Shampoo, Anti-Dandruff Scalp Serum, and Biotin Hair Gummies.',
    concerns: [
      'Dandruff & Scalp Flaking',
      'Hair Fall Associated with Buildup',
      'Multi-Step Scalp Consistency',
    ],
    suggestedGoals: [
      'Clear scalp flaking first while supporting overall hair strength over 8 weeks',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'Kit tracking: Track shampoo wash days, leave-on scalp serum, and daily gummies individually under one unified kit summary.',
    kitItems: ['ketoconazole-shampoo', 'anti-dandruff-serum', 'biotin-gummies'],
  },
  {
    id: 'kit-intense-dandruff',
    name: 'Be Bodywise Intense Dandruff Kit',
    shortName: 'Intense Dandruff Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Scalp Kit',
    officialUrl: 'https://bebodywise.com/product/intense-dandruff-kit',
    imageUrl: '/products/kit-intense-dandruff.jpg',
    summary:
      'Targeted 2-step anti-dandruff regimen pairing 1% Ketoconazole Anti-Dandruff Shampoo with Leave-On Anti-Dandruff Scalp Serum.',
    concerns: [
      'Stubborn Dandruff & Flakes',
      'Scalp Itching & Redness',
      'Scalp Microbiome Balance',
    ],
    suggestedGoals: [
      'Monitor flake reduction and itch relief over 6 weeks',
    ],
    defaultFrequency: '3x per Week',
    usageOverview:
      'Kit tracking: Tracks wash-day ketoconazole shampoo alongside between-wash scalp serum comfort.',
    kitItems: ['ketoconazole-shampoo', 'anti-dandruff-serum'],
  },
  {
    id: 'kit-body-acne-texture',
    name: 'Be Bodywise AHA-BHA Body Acne & Texture Kit',
    shortName: 'Body Acne & Texture Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Body Care Kit',
    officialUrl: 'https://bebodywise.com/product/aha-bha-body-pack',
    imageUrl: '/products/kit-body-acne-texture.jpg',
    summary:
      'Balanced exfoliate-and-hydrate body care combo pairing 1% Salicylic Acid Body Wash with 5% Lactic Acid Body Lotion.',
    concerns: [
      'Body Acne & Strawberry Skin',
      'Post-Exfoliation Dryness',
      'Smooth Body Skin Barrier',
    ],
    suggestedGoals: [
      'Improve body skin texture while keeping skin hydrated with lactic lotion',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'Kit tracking: Enrolls both the exfoliating wash and lactic lotion separately so you can monitor texture and barrier comfort together.',
    kitItems: ['salicylic-body-wash', 'lactic-acid-body-lotion'],
  },
  {
    id: 'kit-strawberry-skin',
    name: 'Be Bodywise Strawberry Skin Pack',
    shortName: 'Strawberry Skin Pack',
    category: 'Product Kits and Combos',
    productType: '3-Step Body Resurfacing Kit',
    officialUrl: 'https://bebodywise.com/product/strawberry-skin-pack',
    imageUrl: '/products/kit-strawberry-skin.jpg',
    summary:
      'Comprehensive 3-step strawberry skin kit combining 1% Salicylic Body Wash, 10% AHA Body Scrub, and 5% Lactic Acid Body Lotion.',
    concerns: [
      'Strawberry Skin & Keratosis Pilaris',
      'Rough Arms & Legs',
      'Ingrown Follicles',
    ],
    suggestedGoals: [
      'Smooth bumpy follicles across arms and legs over 8 weeks without over-exfoliating',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'Kit tracking: Tracks shower exfoliation, weekly scrub cadence, and daily lotion hydration together.',
    kitItems: ['salicylic-body-wash', 'aha-scrub-10', 'lactic-acid-body-lotion'],
  },
  {
    id: 'kit-daily-hydration',
    name: 'Be Bodywise Daily Hydration Kit',
    shortName: 'Daily Hydration Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Moisture Kit',
    officialUrl: 'https://bebodywise.com/product/daily-hydration-kit',
    imageUrl: '/products/kit-daily-hydration.jpg',
    summary:
      'Gentle barrier-care duo pairing Triple Milk Deep Hydrating Body Wash with 10% Urea Body Lotion for parched skin.',
    concerns: [
      'Dry & Flaky Body Skin',
      'Post-Shower Tightness',
      'Long-Lasting Skin Softness',
    ],
    suggestedGoals: [
      'Restore supple skin hydration over 4 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'Kit tracking: Tracks non-stripping shower cleansing and daily urea barrier hydration.',
    kitItems: ['triple-milk-body-wash', 'urea-10-body-lotion'],
  },
  {
    id: 'kit-urea-heel-repair',
    name: 'Be Bodywise Urea Skin & Heel Repair Kit',
    shortName: 'Urea Heel Repair Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Dry Skin & Heel Kit',
    officialUrl: 'https://bebodywise.com/product/urea-skin-heel-repair-kit',
    imageUrl: '/products/kit-urea-heel-repair.jpg',
    summary:
      'Targeted dry-skin repair combo pairing 10% Urea Body Lotion with 20% Urea Foot Roll-On for smooth skin and heels.',
    concerns: [
      'Cracked & Rough Heels',
      'Dry Body Skin Patches',
      'Nighttime Foot & Body Care',
    ],
    suggestedGoals: [
      'Repair heel cracks and body dryness consistently over 4 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'Kit tracking: Tracks body skin hydration alongside targeted nightly heel repair.',
    kitItems: ['urea-10-body-lotion', 'urea-20-foot-rollon'],
  },
  {
    id: 'kit-advanced-underarm',
    name: 'Be Bodywise Advanced Underarm Pigmentation Kit',
    shortName: 'Advanced Underarm Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Underarm Care Kit',
    officialUrl: 'https://bebodywise.com/product/advanced-underarm-pigmentation-kit',
    imageUrl: '/products/kit-advanced-underarm.jpg',
    summary:
      'Combined underarm routine pairing 6% AHA BHA Underarm Roll-On with Pigmentation Repair Cream for tone clarity and odour control.',
    concerns: [
      'Stubborn Underarm Pigmentation',
      'Odour & Freshness',
      'Smooth Underarm Texture',
    ],
    suggestedGoals: [
      'Track tone progress across 8–12 weeks while avoiding over-exfoliation',
    ],
    defaultFrequency: 'Every Other Day',
    usageOverview:
      'Kit tracking: Tracks morning roll-on odour/exfoliation and evening repair cream comfort.',
    kitItems: ['underarm-rollon-6', 'underarm-cream'],
  },
  {
    id: 'kit-clear-face-sun',
    name: 'Be Bodywise Clear Face & Sun Protection Combo',
    shortName: 'Clear Face & SPF Combo',
    category: 'Product Kits and Combos',
    productType: '2-Step Face & SPF Combo',
    officialUrl: 'https://bebodywise.com/product/face-body-sunscreen-kit',
    imageUrl: '/products/kit-clear-face-sun.jpg',
    summary:
      'Everyday sun-safe skincare duo pairing 2% Salicylic Acid Face Wash with Ultra Light Sunscreen SPF 50+.',
    concerns: [
      'Facial Breakouts & Oil Control',
      'Daily Sun Protection Without Breakouts',
      'Post-Acne Mark Prevention',
    ],
    suggestedGoals: [
      'Maintain clear pores and daily SPF 50+ protection over 8 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'Kit tracking: Tracks cleanser tolerance/breakouts alongside daily sunscreen consistency.',
    kitItems: ['salicylic-face-wash', 'ultra-light-sunscreen'],
  },
  {
    id: 'kit-body-detan',
    name: 'Be Bodywise Body De-Tan Kit',
    shortName: 'Body De-Tan Kit',
    category: 'Product Kits and Combos',
    productType: '2-Step Body Tone & SPF Kit',
    officialUrl: 'https://bebodywise.com/product/body-de-tan-kit',
    imageUrl: '/products/kit-body-detan.jpg',
    summary:
      'Exfoliate-and-protect body duo pairing 5% AHA BHA Exfoliating Body Wash with De-Tan SPF 50+ Body Sunscreen Lotion.',
    concerns: [
      'Body Tan & Sun Exposure',
      'Uneven Arms & Neck Tone',
      'Safe Exfoliation with UV Protection',
    ],
    suggestedGoals: [
      'Evening exfoliation paired with daily morning body SPF over 8 weeks',
    ],
    defaultFrequency: 'Daily (Once a day)',
    usageOverview:
      'Kit tracking: Tracks resurfacing shower wash alongside morning UV protection compliance.',
    kitItems: ['aha-bha-body-wash', 'detan-body-sunscreen-lotion'],
  },
];

export const CUSTOM_CATALOGUE_STORAGE_KEY = 'my_bodywise_custom_catalogue_v1';

function isSafeHttpUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeLocalOrHttpUrl(url: unknown): string | undefined {
  if (typeof url !== 'string') return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  return isSafeHttpUrl(trimmed) ? trimmed : undefined;
}

export function loadCustomCatalogueProducts(): Product[] {
  try {
    const raw = localStorage.getItem(CUSTOM_CATALOGUE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: Product) => ({
      ...item,
      officialUrl: isSafeHttpUrl(item?.officialUrl)
        ? item.officialUrl.trim()
        : 'https://bebodywise.com/shop/all',
      imageUrl: sanitizeLocalOrHttpUrl(item?.imageUrl),
    }));
  } catch {
    return [];
  }
}

export function saveCustomCatalogueProducts(products: Product[]): void {
  try {
    localStorage.setItem(CUSTOM_CATALOGUE_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage errors gracefully
  }
}
