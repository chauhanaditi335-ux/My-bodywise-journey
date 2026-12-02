export type ProductCategory =
  | 'Face Care'
  | 'Hair Care'
  | 'Body Care'
  | 'Sun Protection'
  | 'Health and Fitness'
  | 'Gummies and Supplements'
  | 'Product Kits and Combos';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Face Care',
  'Hair Care',
  'Body Care',
  'Sun Protection',
  'Health and Fitness',
  'Gummies and Supplements',
  'Product Kits and Combos',
];

export type AppView =
  | 'welcome'
  | 'dashboard'
  | 'products'
  | 'tracker'
  | 'routine'
  | 'guide'
  | 'history'
  | 'profile';

export type JourneyMode = 'personal' | 'demo';

export type UsageFrequency =
  | 'Daily (Once a day)'
  | 'Twice Daily'
  | '3x per Week'
  | 'Every Other Day'
  | 'Custom Weekly Schedule';

export interface CheckInMetricDefinition {
  key: string;
  label: string;
  lowAnchor: string;
  midAnchor: string;
  highAnchor: string;
  helperText: string;
  isCustom?: boolean;
}

export interface ProductGuideInfo {
  usageInstructions: string[];
  precautions: string[];
  whatToMonitor: string[];
  howToRecordProgress: string[];
  whyResultsVary: string;
  verificationNote: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  productType: string; // e.g. "Facial Cleanser", "Scalp Serum", "Supplement Gummies", "Combo Kit"
  featured?: boolean; // True for the 6 original customer-research products
  isUserImported?: boolean;
  imageUrl?: string; // Authentic official product image URL when available
  officialUrl: string; // Official Be Bodywise product/shop URL
  summary: string;
  keyActives?: string[];
  concerns: string[];
  suggestedGoals: string[];
  defaultFrequency: UsageFrequency;
  usageOverview: string;
  // Optional overrides; otherwise the Universal Tracking Engine builds metrics automatically
  metricOverrides?: CheckInMetricDefinition[];
  suggestedCustomMetrics?: CheckInMetricDefinition[];
  kitItems?: string[]; // Product IDs included if category === 'Product Kits and Combos'
  guide?: ProductGuideInfo;
}

export interface EnrolledProduct {
  id: string;
  productId: string;
  primaryConcern: string;
  startDate: string; // YYYY-MM-DD
  baselineScores: Record<string, number>;
  baselineOverall: number;
  baselineNotes: string;
  frequency: UsageFrequency;
  scheduleDays: number[]; // 0 (Sun) to 6 (Sat)
  goal: string;
  targetWeeks: number;
  addedAt: string; // ISO timestamp
  // Custom & kit tracking extensions
  customMetrics?: CheckInMetricDefinition[];
  kitGroupId?: string;
  kitProductId?: string;
}

export interface WeeklyCheckIn {
  id: string;
  enrolledProductId: string;
  productId: string;
  date: string; // YYYY-MM-DD
  scores: Record<string, number>;
  overallScore: number;
  notes: string;
  photoDataUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface RoutineLog {
  id: string;
  enrolledProductId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

export interface SupportSubmission {
  id: string;
  topic: string;
  productName?: string;
  durationUsed?: string;
  changesNoticed?: string;
  rating?: number;
  message: string;
  submittedAt: string;
}

export interface UserPreferences {
  displayAlias: string;
  reminderCadence: 'weekly' | 'biweekly';
  allowOptionalPhotos: boolean;
}

export interface JourneyDataset {
  enrolledProducts: EnrolledProduct[];
  checkIns: WeeklyCheckIn[];
  routineLogs: RoutineLog[];
  supportSubmissions: SupportSubmission[];
  preferences: UserPreferences;
}

export type InsightTone = 'positive' | 'neutral' | 'caution' | 'reminder';

export interface PersonalInsight {
  id: string;
  enrolledProductId: string;
  productName: string;
  tone: InsightTone;
  headline: string;
  message: string;
  actionLabel: string;
  actionType: 'checkin' | 'guide' | 'support' | 'routine';
  deltaFromBaseline: number | null;
  daysSinceLastCheckIn: number | null;
}
