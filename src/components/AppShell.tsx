import React, { useState } from 'react';
import {
  Activity,
  BookOpen,
  CalendarCheck2,
  History,
  Home,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  RotateCcw,
  Shield,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AppView } from '../types';
import { useJourney } from '../context/JourneyContext';

interface AppShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'My Products', icon: Package },
  { id: 'tracker', label: 'Progress Tracker', icon: Activity },
  { id: 'routine', label: 'My Routine', icon: CalendarCheck2 },
  { id: 'guide', label: 'Product Guide', icon: BookOpen },
  { id: 'history', label: 'Progress History', icon: History },
  { id: 'profile', label: 'Profile & Privacy', icon: Shield },
];

const MOBILE_PRIMARY_NAV: AppView[] = ['dashboard', 'products', 'tracker', 'routine'];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    currentView,
    setCurrentView,
    mode,
    resetDemoData,
    switchToPersonalMode,
    enterDemoMode,
    dataset,
  } = useJourney();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  const activeNavTitle =
    NAV_ITEMS.find((n) => n.id === currentView)?.label ?? 'Dashboard';

  return (
    <div className="flex min-h-screen bg-[#F6F8FB] text-[#0F2942]">
      {/* Desktop Sidebar (260px) */}
      <aside className="hidden w-[260px] shrink-0 flex-col border-r border-[#E2E8F0] bg-white lg:flex">
        <div className="border-b border-[#E2E8F0] px-5 py-5">
          <button
            type="button"
            onClick={() => setCurrentView('welcome')}
            className="text-left"
          >
            <p className="font-display text-base font-bold tracking-tight text-[#174F80]">
              MY BODYWISE JOURNEY
            </p>
            <p className="mt-0.5 text-[11px] text-[#6B7E93]">
              Your routine. Your progress.
            </p>
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#EAF3FC] font-semibold text-[#174F80]'
                    : 'text-[#4A6078] hover:bg-[#F6F8FB] hover:text-[#174F80]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-[#347DB7]' : 'text-[#6B7E93]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#E2E8F0] p-4 space-y-2.5">
          <div className="rounded-xl bg-[#F6F8FB] p-3">
            <p className="text-[11px] font-semibold text-[#174F80]">
              {mode === 'demo' ? 'DEMO DATA MODE' : 'PERSONAL LOCAL STORAGE'}
            </p>
            <p className="mt-0.5 text-xs text-[#4A6078] tabular-nums">
              {dataset.enrolledProducts.length} active product
              {dataset.enrolledProducts.length === 1 ? '' : 's'} · {dataset.checkIns.length} check-in
              {dataset.checkIns.length === 1 ? '' : 's'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCurrentView('welcome')}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#4A6078] transition-colors hover:bg-[#EAF3FC] hover:text-[#174F80]"
          >
            <Home className="h-3.5 w-3.5" />
            Welcome Overview
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        {/* Top Context Header */}
        <header className="sticky top-0 z-20 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xs">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#174F80] hover:bg-[#EAF3FC] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B7E93] lg:hidden">
                  MY BODYWISE JOURNEY
                </p>
                <h1 className="truncate font-display text-lg font-bold text-[#174F80] sm:text-xl">
                  {activeNavTitle}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {mode === 'demo' ? (
                <>
                  <span className="hidden rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-800 sm:inline-block whitespace-nowrap">
                    DEMO DATA
                  </span>
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-[#EAF3FC] whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#347DB7]" />
                    <span className="hidden sm:inline">Reset Demo</span>
                  </button>
                  <button
                    type="button"
                    onClick={switchToPersonalMode}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#174F80] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#347DB7] whitespace-nowrap"
                  >
                    My Journey
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={enterDemoMode}
                    className="hidden rounded-lg border border-[#D6E4F0] bg-white px-3 py-2 text-xs font-semibold text-[#347DB7] transition-colors hover:bg-[#EAF3FC] sm:inline-flex whitespace-nowrap"
                  >
                    Explore Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentView('products')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#174F80] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#347DB7] whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Product
                  </button>
                </>
              )}
            </div>
          </div>

          {mode === 'demo' && (
            <div className="border-t border-amber-200/80 bg-amber-50/90 px-4 py-1.5 text-center text-xs font-medium text-amber-900 sm:px-6">
              DEMO DATA — Fictional sample journeys preloaded for evaluation. Changes here do not affect your personal data.
            </div>
          )}
        </header>

        {/* Main Viewport */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#0F2942]/45"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-72 flex-col bg-white shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
                <span className="font-display text-sm font-bold text-[#174F80]">
                  MY BODYWISE JOURNEY
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4A6078] hover:bg-[#EAF3FC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 space-y-1 p-3">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium ${
                        active
                          ? 'bg-[#EAF3FC] font-semibold text-[#174F80]'
                          : 'text-[#4A6078] hover:bg-[#F6F8FB]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div className="border-t border-[#E2E8F0] p-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('welcome')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] py-2.5 text-xs font-semibold text-[#174F80]"
                >
                  <Home className="h-4 w-4" />
                  Welcome Overview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Compact Bottom Tab Bar (under 15% viewport height) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed right-0 bottom-0 left-0 z-20 grid grid-cols-4 border-t border-[#E2E8F0] bg-white/95 backdrop-blur-xs lg:hidden"
      >
        {MOBILE_PRIMARY_NAV.map((navId) => {
          const item = NAV_ITEMS.find((n) => n.id === navId)!;
          const Icon = item.icon;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium ${
                active ? 'text-[#174F80] font-semibold' : 'text-[#6B7E93]'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-[#347DB7]' : ''}`} />
              <span className="truncate max-w-full">{item.label.replace('My ', '').replace('Progress ', '')}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
