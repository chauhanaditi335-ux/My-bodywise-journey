import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Database,
  Lock,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';

export const ProfileView: React.FC = () => {
  const {
    mode,
    dataset,
    catalogue,
    customCatalogueCount,
    productMap,
    updatePreferences,
    enterDemoMode,
    switchToPersonalMode,
    resetDemoData,
    clearPersonalData,
    purgeAllPhotos,
    setCurrentView,
    setIsImportModalOpen,
  } = useJourney();

  const { enrolledProducts, preferences, checkIns } = dataset;
  const [aliasInput, setAliasInput] = useState(preferences.displayAlias);
  const [confirmClearPersonal, setConfirmClearPersonal] = useState(false);

  const storedPhotoCount = checkIns.filter((ci) => Boolean(ci.photoDataUrl)).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updatePreferences({
      displayAlias: aliasInput.trim() || 'My Routine',
    });
  };

  return (
    <div className="space-y-6">
      {/* Privacy First Banner */}
      <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FC] text-[#174F80]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#174F80]">
              Profile &amp; Privacy Controls
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4A6078]">
              My Bodywise Journey never asks for your real name, phone number, address, or sensitive personal identifiers. All routines, check-ins, and preferences stay strictly in your browser&apos;s localStorage.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Preferences Form */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6"
          >
            <h3 className="font-display text-base font-bold text-[#0F2942]">
              Tracking Preferences
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="display-alias"
                  className="block text-xs font-semibold text-[#0F2942]"
                >
                  Non-identifying workspace label (optional)
                </label>
                <input
                  id="display-alias"
                  type="text"
                  maxLength={32}
                  value={aliasInput}
                  onChange={(e) => setAliasInput(e.target.value)}
                  placeholder="e.g., Morning Routine"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0F2942]">
                  Check-in reminder cadence
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(['weekly', 'biweekly'] as const).map((cadence) => (
                    <button
                      key={cadence}
                      type="button"
                      onClick={() => updatePreferences({ reminderCadence: cadence })}
                      className={`rounded-xl border py-2.5 text-xs font-semibold capitalize transition-all ${
                        preferences.reminderCadence === cadence
                          ? 'border-[#174F80] bg-[#174F80] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#0F2942] hover:border-[#347DB7]'
                      }`}
                    >
                      {cadence === 'weekly' ? 'Every 7 Days (Weekly)' : 'Every 14 Days (Biweekly)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Photo Diary Privacy Control */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2942]">
                      <Camera className="h-4 w-4 text-[#347DB7]" />
                      Optional Local Photo Diary
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A6078]">
                      Disabled by default. When enabled, you can optionally attach a local photo to weekly check-ins. Images stay inside your browser and are never uploaded.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={preferences.allowOptionalPhotos}
                    onClick={() =>
                      updatePreferences({
                        allowOptionalPhotos: !preferences.allowOptionalPhotos,
                      })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      preferences.allowOptionalPhotos ? 'bg-[#347DB7]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.allowOptionalPhotos ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {storedPhotoCount > 0 && (
                  <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
                    <span className="text-[#4A6078] tabular-nums">
                      {storedPhotoCount} local photo{storedPhotoCount === 1 ? '' : 's'} saved
                    </span>
                    <button
                      type="button"
                      onClick={purgeAllPhotos}
                      className="font-semibold text-red-600 hover:underline"
                    >
                      Delete all local photos
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Preferences
              </button>
            </div>
          </form>

          {/* Active Routines Summary */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0F2942]">
                Active Routines ({enrolledProducts.length})
              </h3>
              <button
                type="button"
                onClick={() => setCurrentView('routine')}
                className="text-xs font-semibold text-[#347DB7] hover:text-[#174F80]"
              >
                Manage Routine →
              </button>
            </div>

            {enrolledProducts.length === 0 ? (
              <p className="mt-3 text-xs text-[#6B7E93]">
                No active products in this mode.
              </p>
            ) : (
              <div className="mt-3 divide-y divide-[#E2E8F0]">
                {enrolledProducts.map((ep) => {
                  const p = productMap[ep.productId];
                  return (
                    <div
                      key={ep.id}
                      className="flex items-center justify-between gap-3 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#0F2942]">
                          {p?.name ?? ep.productId}
                        </p>
                        <p className="text-[#4A6078]">
                          {ep.primaryConcern} · {ep.frequency}
                        </p>
                      </div>
                      <span className="font-mono text-[#6B7E93] tabular-nums">
                        Started {ep.startDate}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Data, Catalogue Maintenance & Demo Mode Management */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center gap-2 text-base font-bold text-[#174F80]">
              <Database className="h-4 w-4 text-[#347DB7]" />
              Catalogue &amp; Storage Management
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A6078]">
              Active catalogue contains {catalogue.length} products ({customCatalogueCount} custom imported). Demo Mode uses a separate fictional dataset so your personal tracking records stay intact.
            </p>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#347DB7] bg-white py-2.5 text-xs font-semibold text-[#174F80] hover:bg-[#EAF3FC]"
              >
                <Upload className="h-3.5 w-3.5 text-[#347DB7]" />
                Import / Add Catalogue Product
              </button>

              {mode === 'demo' ? (
                <button
                  type="button"
                  onClick={switchToPersonalMode}
                  className="w-full rounded-xl bg-[#174F80] py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
                >
                  Switch to My Personal Journey
                </button>
              ) : (
                <button
                  type="button"
                  onClick={enterDemoMode}
                  className="w-full rounded-xl border border-[#347DB7] bg-[#EAF3FC] py-2.5 text-xs font-semibold text-[#174F80] hover:bg-[#D6E7F8]"
                >
                  Open Fictional Demo Mode
                </button>
              )}

              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white py-2.5 text-xs font-semibold text-[#0F2942] hover:bg-[#F8FAFC]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#347DB7]" />
                Reset Demo Data to Defaults
              </button>

              <div className="border-t border-[#E2E8F0] pt-3">
                {!confirmClearPersonal ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClearPersonal(true)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear Saved Personal Information
                  </button>
                ) : (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3.5">
                    <p className="text-xs font-semibold text-red-800">
                      Clear all saved personal routines and check-ins?
                    </p>
                    <p className="mt-1 text-[11px] text-red-700">
                      This permanently removes personal entries stored in your browser.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          clearPersonalData();
                          setConfirmClearPersonal(false);
                        }}
                        className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        Yes, Clear Personal Data
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearPersonal(false)}
                        className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
