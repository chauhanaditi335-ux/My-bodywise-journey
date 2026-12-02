import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppView,
  CheckInMetricDefinition,
  EnrolledProduct,
  JourneyDataset,
  JourneyMode,
  Product,
  SupportSubmission,
  UsageFrequency,
  UserPreferences,
  WeeklyCheckIn,
} from '../types';
import {
  loadCustomCatalogueProducts,
  OFFICIAL_CATALOGUE,
  saveCustomCatalogueProducts,
} from '../data/catalogue';
import { createDemoDataset, createEmptyPersonalDataset } from '../data/demoData';
import { getDefaultScheduleDays } from '../utils/routineStats';

interface PersistedStorage {
  activeMode: JourneyMode;
  currentView: AppView;
  personal: JourneyDataset;
  demo: JourneyDataset;
}

const STORAGE_KEY = 'my_bodywise_journey_storage_v1';

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info';
}

interface JourneyContextValue {
  mode: JourneyMode;
  currentView: AppView;
  dataset: JourneyDataset;
  catalogue: Product[];
  productMap: Record<string, Product>;
  customCatalogueCount: number;
  selectedTrackerEnrolledId: string | null;
  detailProduct: Product | null;
  onboardingProduct: Product | null;
  isImportModalOpen: boolean;
  isSupportOpen: boolean;
  toasts: ToastMessage[];
  setCurrentView: (view: AppView) => void;
  setSelectedTrackerEnrolledId: (id: string | null) => void;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;
  startOnboarding: (product: Product) => void;
  closeOnboarding: () => void;
  setIsImportModalOpen: (open: boolean) => void;
  setIsSupportOpen: (open: boolean) => void;
  startPersonalJourney: () => void;
  enterDemoMode: () => void;
  switchToPersonalMode: () => void;
  resetDemoData: () => void;
  clearPersonalData: () => void;
  enrollProduct: (payload: {
    productId: string;
    primaryConcern: string;
    startDate: string;
    baselineScores: Record<string, number>;
    baselineOverall: number;
    baselineNotes: string;
    frequency: UsageFrequency;
    scheduleDays: number[];
    goal: string;
    targetWeeks: number;
    customMetrics?: CheckInMetricDefinition[];
    kitGroupId?: string;
    kitProductId?: string;
  }) => EnrolledProduct;
  removeEnrolledProduct: (enrolledId: string) => void;
  updateProductSchedule: (
    enrolledId: string,
    frequency: UsageFrequency,
    scheduleDays: number[]
  ) => void;
  addCustomMetricToEnrolled: (
    enrolledId: string,
    metric: CheckInMetricDefinition
  ) => void;
  removeCustomMetricFromEnrolled: (enrolledId: string, metricKey: string) => void;
  addCheckIn: (payload: {
    enrolledProductId: string;
    productId: string;
    date: string;
    scores: Record<string, number>;
    overallScore: number;
    notes: string;
    photoDataUrl?: string;
  }) => WeeklyCheckIn;
  updateCheckIn: (
    checkInId: string,
    updates: {
      date: string;
      scores: Record<string, number>;
      overallScore: number;
      notes: string;
      photoDataUrl?: string;
    }
  ) => void;
  toggleRoutineLog: (enrolledProductId: string, date?: string) => void;
  updatePreferences: (updates: Partial<UserPreferences>) => void;
  purgeAllPhotos: () => void;
  addSupportSubmission: (
    submission: Omit<SupportSubmission, 'id' | 'submittedAt'>
  ) => void;
  importProductToCatalogue: (product: Product) => void;
  importCatalogueBatch: (products: Product[]) => number;
  removeImportedProduct: (productId: string) => void;
  showToast: (title: string, description?: string, type?: 'success' | 'info') => void;
  dismissToast: (id: string) => void;
}

const JourneyContext = createContext<JourneyContextValue | undefined>(undefined);

function loadInitialState(): PersistedStorage {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedStorage>;
      if (parsed && parsed.personal && parsed.demo) {
        return {
          activeMode: parsed.activeMode === 'demo' ? 'demo' : 'personal',
          currentView: parsed.currentView || 'welcome',
          personal: parsed.personal,
          demo: parsed.demo,
        };
      }
    }
  } catch {
    // Fallback cleanly if storage is corrupted or unavailable
  }
  return {
    activeMode: 'personal',
    currentView: 'welcome',
    personal: createEmptyPersonalDataset(),
    demo: createDemoDataset(),
  };
}

export const JourneyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storage, setStorage] = useState<PersistedStorage>(() => loadInitialState());
  const [customProducts, setCustomProducts] = useState<Product[]>(() =>
    loadCustomCatalogueProducts()
  );
  const [selectedTrackerEnrolledId, setSelectedTrackerEnrolledId] = useState<string | null>(null);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [onboardingProduct, setOnboardingProduct] = useState<Product | null>(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [storage]);

  useEffect(() => {
    saveCustomCatalogueProducts(customProducts);
  }, [customProducts]);

  const catalogue = useMemo(() => {
    const officialIds = new Set(OFFICIAL_CATALOGUE.map((p) => p.id));
    const mergedCustom = customProducts.filter((cp) => !officialIds.has(cp.id));
    return [...OFFICIAL_CATALOGUE, ...mergedCustom];
  }, [customProducts]);

  const productMap = useMemo(
    () => Object.fromEntries(catalogue.map((p) => [p.id, p])),
    [catalogue]
  );

  const dataset = storage.activeMode === 'demo' ? storage.demo : storage.personal;

  const showToast = useCallback(
    (title: string, description?: string, type: 'success' | 'info' = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateActiveDataset = useCallback(
    (updater: (prev: JourneyDataset) => JourneyDataset) => {
      setStorage((prev) => {
        const key = prev.activeMode === 'demo' ? 'demo' : 'personal';
        return {
          ...prev,
          [key]: updater(prev[key]),
        };
      });
    },
    []
  );

  const setCurrentView = useCallback((view: AppView) => {
    setStorage((prev) => ({ ...prev, currentView: view }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startPersonalJourney = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      activeMode: 'personal',
      currentView: prev.personal.enrolledProducts.length > 0 ? 'dashboard' : 'products',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const enterDemoMode = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      activeMode: 'demo',
      currentView: 'dashboard',
    }));
    setSelectedTrackerEnrolledId(null);
    showToast(
      'Demo Mode activated',
      'Exploring fictional sample journeys for Biotin Gummies and 1% Salicylic Body Wash.',
      'info'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showToast]);

  const switchToPersonalMode = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      activeMode: 'personal',
      currentView: 'dashboard',
    }));
    setSelectedTrackerEnrolledId(null);
    showToast('Switched to your personal journey', 'Your personal entries are saved locally.', 'info');
  }, [showToast]);

  const resetDemoData = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      demo: createDemoDataset(),
      activeMode: 'demo',
    }));
    setSelectedTrackerEnrolledId(null);
    showToast('Demo data reset', 'Sample journeys restored to their initial baseline state.');
  }, [showToast]);

  const clearPersonalData = useCallback(() => {
    setStorage((prev) => ({
      ...prev,
      personal: createEmptyPersonalDataset(),
      activeMode: 'personal',
    }));
    setSelectedTrackerEnrolledId(null);
    showToast('Personal data cleared', 'All locally stored personal entries have been removed.', 'info');
  }, [showToast]);

  const openProductDetail = useCallback((product: Product) => {
    setDetailProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setDetailProduct(null);
  }, []);

  const startOnboarding = useCallback((product: Product) => {
    setDetailProduct(null);
    setOnboardingProduct(product);
  }, []);

  const closeOnboarding = useCallback(() => {
    setOnboardingProduct(null);
  }, []);

  const enrollProduct = useCallback(
    (payload: {
      productId: string;
      primaryConcern: string;
      startDate: string;
      baselineScores: Record<string, number>;
      baselineOverall: number;
      baselineNotes: string;
      frequency: UsageFrequency;
      scheduleDays: number[];
      goal: string;
      targetWeeks: number;
      customMetrics?: CheckInMetricDefinition[];
      kitGroupId?: string;
      kitProductId?: string;
    }): EnrolledProduct => {
      const newEnrolled: EnrolledProduct = {
        id: `enrolled-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        productId: payload.productId,
        primaryConcern: payload.primaryConcern,
        startDate: payload.startDate,
        baselineScores: payload.baselineScores,
        baselineOverall: payload.baselineOverall,
        baselineNotes: payload.baselineNotes,
        frequency: payload.frequency,
        scheduleDays:
          payload.scheduleDays.length > 0
            ? payload.scheduleDays
            : getDefaultScheduleDays(payload.frequency),
        goal: payload.goal,
        targetWeeks: payload.targetWeeks,
        addedAt: new Date().toISOString(),
        customMetrics: payload.customMetrics,
        kitGroupId: payload.kitGroupId,
        kitProductId: payload.kitProductId,
      };

      updateActiveDataset((prev) => ({
        ...prev,
        enrolledProducts: [...prev.enrolledProducts, newEnrolled],
      }));
      setSelectedTrackerEnrolledId(newEnrolled.id);
      return newEnrolled;
    },
    [updateActiveDataset]
  );

  const removeEnrolledProduct = useCallback(
    (enrolledId: string) => {
      updateActiveDataset((prev) => ({
        ...prev,
        enrolledProducts: prev.enrolledProducts.filter((p) => p.id !== enrolledId),
        checkIns: prev.checkIns.filter((c) => c.enrolledProductId !== enrolledId),
        routineLogs: prev.routineLogs.filter((l) => l.enrolledProductId !== enrolledId),
      }));
      if (selectedTrackerEnrolledId === enrolledId) {
        setSelectedTrackerEnrolledId(null);
      }
      showToast('Product removed from routine', 'Associated tracking records were cleared.', 'info');
    },
    [selectedTrackerEnrolledId, showToast, updateActiveDataset]
  );

  const updateProductSchedule = useCallback(
    (enrolledId: string, frequency: UsageFrequency, scheduleDays: number[]) => {
      updateActiveDataset((prev) => ({
        ...prev,
        enrolledProducts: prev.enrolledProducts.map((p) =>
          p.id === enrolledId ? { ...p, frequency, scheduleDays } : p
        ),
      }));
      showToast('Routine schedule updated', `Schedule set to ${frequency}.`);
    },
    [showToast, updateActiveDataset]
  );

  const addCustomMetricToEnrolled = useCallback(
    (enrolledId: string, metric: CheckInMetricDefinition) => {
      updateActiveDataset((prev) => ({
        ...prev,
        enrolledProducts: prev.enrolledProducts.map((ep) => {
          if (ep.id !== enrolledId) return ep;
          const existing = ep.customMetrics ?? [];
          if (existing.some((m) => m.key === metric.key)) return ep;
          return {
            ...ep,
            customMetrics: [...existing, { ...metric, isCustom: true }],
            baselineScores: {
              ...ep.baselineScores,
              [metric.key]: ep.baselineScores[metric.key] ?? 3,
            },
          };
        }),
      }));
      showToast('Custom tracking question added', `"${metric.label}" is now part of your weekly check-ins.`);
    },
    [showToast, updateActiveDataset]
  );

  const removeCustomMetricFromEnrolled = useCallback(
    (enrolledId: string, metricKey: string) => {
      updateActiveDataset((prev) => ({
        ...prev,
        enrolledProducts: prev.enrolledProducts.map((ep) => {
          if (ep.id !== enrolledId) return ep;
          return {
            ...ep,
            customMetrics: (ep.customMetrics ?? []).filter((m) => m.key !== metricKey),
          };
        }),
      }));
      showToast('Custom question removed', 'Existing check-in notes remain preserved.', 'info');
    },
    [showToast, updateActiveDataset]
  );

  const addCheckIn = useCallback(
    (payload: {
      enrolledProductId: string;
      productId: string;
      date: string;
      scores: Record<string, number>;
      overallScore: number;
      notes: string;
      photoDataUrl?: string;
    }): WeeklyCheckIn => {
      const checkIn: WeeklyCheckIn = {
        id: `ci-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      updateActiveDataset((prev) => ({
        ...prev,
        checkIns: [...prev.checkIns, checkIn],
      }));
      showToast('Weekly check-in saved', 'Your progress graph and personal insights are updated.');
      return checkIn;
    },
    [showToast, updateActiveDataset]
  );

  const updateCheckIn = useCallback(
    (
      checkInId: string,
      updates: {
        date: string;
        scores: Record<string, number>;
        overallScore: number;
        notes: string;
        photoDataUrl?: string;
      }
    ) => {
      updateActiveDataset((prev) => ({
        ...prev,
        checkIns: prev.checkIns.map((ci) =>
          ci.id === checkInId
            ? { ...ci, ...updates, updatedAt: new Date().toISOString() }
            : ci
        ),
      }));
      showToast('Check-in updated', 'Your revised observations have been saved.');
    },
    [showToast, updateActiveDataset]
  );

  const toggleRoutineLog = useCallback(
    (enrolledProductId: string, date?: string) => {
      const targetDate = date || new Date().toISOString().slice(0, 10);
      let becameCompleted = false;
      updateActiveDataset((prev) => {
        const existingIdx = prev.routineLogs.findIndex(
          (l) => l.enrolledProductId === enrolledProductId && l.date === targetDate
        );
        if (existingIdx >= 0) {
          const nextLogs = [...prev.routineLogs];
          becameCompleted = !nextLogs[existingIdx].completed;
          nextLogs[existingIdx] = {
            ...nextLogs[existingIdx],
            completed: becameCompleted,
          };
          return { ...prev, routineLogs: nextLogs };
        }
        becameCompleted = true;
        return {
          ...prev,
          routineLogs: [
            ...prev.routineLogs,
            {
              id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              enrolledProductId,
              date: targetDate,
              completed: true,
            },
          ],
        };
      });
      if (becameCompleted) {
        showToast('Routine marked complete', `Logged for ${targetDate}.`);
      }
    },
    [showToast, updateActiveDataset]
  );

  const updatePreferences = useCallback(
    (updates: Partial<UserPreferences>) => {
      updateActiveDataset((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...updates },
      }));
      showToast('Preferences saved');
    },
    [showToast, updateActiveDataset]
  );

  const purgeAllPhotos = useCallback(() => {
    updateActiveDataset((prev) => ({
      ...prev,
      checkIns: prev.checkIns.map((ci) => ({ ...ci, photoDataUrl: undefined })),
    }));
    showToast('Optional photo entries removed', 'All local check-in photos have been deleted.', 'info');
  }, [showToast, updateActiveDataset]);

  const addSupportSubmission = useCallback(
    (submission: Omit<SupportSubmission, 'id' | 'submittedAt'>) => {
      const entry: SupportSubmission = {
        ...submission,
        id: `sup-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      };
      updateActiveDataset((prev) => ({
        ...prev,
        supportSubmissions: [entry, ...prev.supportSubmissions],
      }));
    },
    [updateActiveDataset]
  );

  const importProductToCatalogue = useCallback(
    (product: Product) => {
      setCustomProducts((prev) => [
        ...prev.filter((p) => p.id !== product.id),
        { ...product, isUserImported: true },
      ]);
      showToast('Product added to catalogue', `${product.name} is now ready to track.`);
    },
    [showToast]
  );

  const importCatalogueBatch = useCallback(
    (products: Product[]): number => {
      const officialIds = new Set(OFFICIAL_CATALOGUE.map((p) => p.id));
      const valid = products.filter((p) => p && p.id && p.name && !officialIds.has(p.id));
      if (valid.length === 0) return 0;
      setCustomProducts((prev) => {
        const map = new Map(prev.map((p) => [p.id, p]));
        valid.forEach((item) => map.set(item.id, { ...item, isUserImported: true }));
        return Array.from(map.values());
      });
      showToast(
        `Imported ${valid.length} product${valid.length === 1 ? '' : 's'}`,
        'Existing products and tracking progress remain preserved.'
      );
      return valid.length;
    },
    [showToast]
  );

  const removeImportedProduct = useCallback(
    (productId: string) => {
      setCustomProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Imported product removed from catalogue', undefined, 'info');
    },
    [showToast]
  );

  return (
    <JourneyContext.Provider
      value={{
        mode: storage.activeMode,
        currentView: storage.currentView,
        dataset,
        catalogue,
        productMap,
        customCatalogueCount: customProducts.length,
        selectedTrackerEnrolledId,
        detailProduct,
        onboardingProduct,
        isImportModalOpen,
        isSupportOpen,
        toasts,
        setCurrentView,
        setSelectedTrackerEnrolledId,
        openProductDetail,
        closeProductDetail,
        startOnboarding,
        closeOnboarding,
        setIsImportModalOpen,
        setIsSupportOpen,
        startPersonalJourney,
        enterDemoMode,
        switchToPersonalMode,
        resetDemoData,
        clearPersonalData,
        enrollProduct,
        removeEnrolledProduct,
        updateProductSchedule,
        addCustomMetricToEnrolled,
        removeCustomMetricFromEnrolled,
        addCheckIn,
        updateCheckIn,
        toggleRoutineLog,
        updatePreferences,
        purgeAllPhotos,
        addSupportSubmission,
        importProductToCatalogue,
        importCatalogueBatch,
        removeImportedProduct,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
};

export function useJourney(): JourneyContextValue {
  const ctx = useContext(JourneyContext);
  if (!ctx) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return ctx;
}
