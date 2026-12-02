import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { useJourney } from '../context/JourneyContext';
import { resolveGuideForProduct } from '../utils/trackingEngine';

type SupportFlow =
  | 'menu'
  | 'no-results'
  | 'how-to-use'
  | 'feedback'
  | 'question'
  | 'confirmed';

export const SupportWidget: React.FC = () => {
  const {
    catalogue,
    productMap,
    isSupportOpen,
    setIsSupportOpen,
    addSupportSubmission,
    setCurrentView,
    showToast,
  } = useJourney();

  const [flow, setFlow] = useState<SupportFlow>('menu');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    catalogue[0]?.id ?? 'biotin-gummies'
  );
  const [durationUsed, setDurationUsed] = useState<string>('4–8 weeks');
  const [changesNoticed, setChangesNoticed] = useState<string>('No noticeable change yet');
  const [concernText, setConcernText] = useState<string>('');
  const [feedbackRating, setFeedbackRating] = useState<number>(4);
  const [questionTopic, setQuestionTopic] = useState<string>('Expected timelines');
  const [confirmationText, setConfirmationText] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  const resetFlow = () => {
    setFlow('menu');
    setConcernText('');
    setFormError(null);
  };

  const selectedProduct = productMap[selectedProductId] || catalogue[0];
  const selectedGuide = selectedProduct ? resolveGuideForProduct(selectedProduct) : null;

  const handleSubmitNoResults = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concernText.trim()) {
      setFormError('Please briefly describe what you have observed so far.');
      return;
    }
    addSupportSubmission({
      topic: "My product isn't showing results",
      productName: selectedProduct.name,
      durationUsed,
      changesNoticed,
      message: concernText.trim(),
    });
    setConfirmationText(
      `Your observation summary for ${selectedProduct.shortName} (${durationUsed}, "${changesNoticed}") has been recorded in this simulated support session. Consider checking your routine consistency and usage instructions in the Product Guide.`
    );
    setFlow('confirmed');
    showToast('Simulated support feedback recorded', 'Viewable in your local session.');
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concernText.trim()) {
      setFormError('Please share a short note before submitting.');
      return;
    }
    addSupportSubmission({
      topic: 'Product experience feedback',
      productName: selectedProduct.name,
      rating: feedbackRating,
      message: concernText.trim(),
    });
    setConfirmationText(
      `Thank you for sharing your ${feedbackRating}/5 experience feedback for ${selectedProduct.shortName}. This has been saved in your simulated support history.`
    );
    setFlow('confirmed');
    showToast('Feedback saved', 'Thank you for sharing your experience.');
  };

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concernText.trim()) {
      setFormError('Please type your question.');
      return;
    }
    addSupportSubmission({
      topic: `Question: ${questionTopic}`,
      productName: selectedProduct.name,
      message: concernText.trim(),
    });
    setConfirmationText(
      `Your question about ${selectedProduct.shortName} (${questionTopic}) has been logged in this simulated support interface. For urgent skin reactions or medical questions, please consult a qualified healthcare professional.`
    );
    setFlow('confirmed');
    showToast('Question logged in simulated support');
  };

  return (
    <div className="fixed right-4 bottom-16 z-40 sm:right-6 sm:bottom-6 lg:bottom-6">
      <AnimatePresence>
        {isSupportOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#D6E4F0] bg-white shadow-2xl shadow-[#174F80]/20"
            role="dialog"
            aria-label="Customer Support Assistant"
          >
            <div className="flex items-center justify-between bg-[#174F80] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                {flow !== 'menu' && (
                  <button
                    type="button"
                    onClick={resetFlow}
                    aria-label="Back to support menu"
                    className="rounded-md p-1 text-white/80 hover:bg-white/10 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <p className="font-display text-sm font-bold">Bodywise Care Support</p>
                  <p className="text-[11px] text-[#EAF3FC]/85">
                    Simulated guidance · Not live team
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsSupportOpen(false)}
                aria-label="Close support window"
                className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#E2E8F0] bg-[#EAF3FC]/65 px-4 py-2 text-[11px] leading-snug text-[#174F80]">
              Simulated support interface for routine guidance. Not connected to the official Be Bodywise support team.
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {flow === 'menu' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-[#F6F8FB] p-3 text-xs leading-relaxed text-[#0F2942]">
                    How can we help with your routine today? Select a topic below:
                  </div>

                  <div className="grid gap-2">
                    {[
                      {
                        id: 'no-results' as SupportFlow,
                        label: "My product isn't showing results.",
                      },
                      {
                        id: 'how-to-use' as SupportFlow,
                        label: 'How should I use my product?',
                      },
                      {
                        id: 'feedback' as SupportFlow,
                        label: 'I want to share feedback.',
                      },
                      {
                        id: 'question' as SupportFlow,
                        label: 'I have a product-related question.',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setFormError(null);
                          setConcernText('');
                          setFlow(opt.id);
                        }}
                        className="flex items-center justify-between rounded-xl border border-[#D6E4F0] bg-white px-3.5 py-3 text-left text-xs font-semibold text-[#174F80] transition-all hover:border-[#347DB7] hover:bg-[#EAF3FC]"
                      >
                        <span>{opt.label}</span>
                        <HelpCircle className="h-4 w-4 shrink-0 text-[#347DB7]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {flow === 'no-results' && (
                <form onSubmit={handleSubmitNoResults} className="space-y-3">
                  <p className="text-xs font-semibold text-[#174F80]">
                    Let&apos;s review your experience
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Which product are you using?
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      {catalogue.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      How long have you been using it?
                    </label>
                    <select
                      value={durationUsed}
                      onChange={(e) => setDurationUsed(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      <option value="Under 2 weeks">Under 2 weeks</option>
                      <option value="2–4 weeks">2–4 weeks</option>
                      <option value="4–8 weeks">4–8 weeks</option>
                      <option value="8–12 weeks">8–12 weeks</option>
                      <option value="3+ months">3+ months</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Have you noticed any changes?
                    </label>
                    <select
                      value={changesNoticed}
                      onChange={(e) => setChangesNoticed(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      <option value="No noticeable change yet">No noticeable change yet</option>
                      <option value="Very slight / mixed change">Very slight / mixed change</option>
                      <option value="Condition feels worse or irritated">
                        Condition feels worse or irritated
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Describe your concern
                    </label>
                    <textarea
                      rows={3}
                      value={concernText}
                      onChange={(e) => {
                        setConcernText(e.target.value);
                        setFormError(null);
                      }}
                      placeholder="Share what you expected versus what you've observed..."
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>

                  {formError && <p className="text-[11px] text-red-600">{formError}</p>}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#174F80] py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Feedback
                  </button>
                </form>
              )}

              {flow === 'how-to-use' && selectedGuide && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#174F80]">
                    General Usage Guidance
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Select product
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      {catalogue.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#0F2942]">
                    <p className="font-semibold text-[#174F80]">{selectedProduct.shortName}</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[#4A6078]">
                      {selectedGuide.usageInstructions.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-[11px] text-[#6B7E93]">
                      {selectedGuide.verificationNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsSupportOpen(false);
                      setCurrentView('guide');
                    }}
                    className="w-full rounded-lg border border-[#347DB7] py-2 text-xs font-semibold text-[#174F80] hover:bg-[#EAF3FC]"
                  >
                    Open Full Product Guide
                  </button>
                </div>
              )}

              {flow === 'feedback' && (
                <form onSubmit={handleSubmitFeedback} className="space-y-3">
                  <p className="text-xs font-semibold text-[#174F80]">
                    Share product experience feedback
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Product
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      {catalogue.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Experience rating
                    </label>
                    <div className="mt-1 grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setFeedbackRating(r)}
                          className={`rounded-lg border py-1.5 text-xs font-semibold tabular-nums ${
                            feedbackRating === r
                              ? 'border-[#174F80] bg-[#174F80] text-white'
                              : 'border-[#CBD5E1] text-[#0F2942]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Your feedback
                    </label>
                    <textarea
                      rows={3}
                      value={concernText}
                      onChange={(e) => {
                        setConcernText(e.target.value);
                        setFormError(null);
                      }}
                      placeholder="What worked well or could be improved?"
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                  {formError && <p className="text-[11px] text-red-600">{formError}</p>}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#174F80] py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Feedback
                  </button>
                </form>
              )}

              {flow === 'question' && (
                <form onSubmit={handleSubmitQuestion} className="space-y-3">
                  <p className="text-xs font-semibold text-[#174F80]">
                    Ask a product-related question
                  </p>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Product
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      {catalogue.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Question topic
                    </label>
                    <select
                      value={questionTopic}
                      onChange={(e) => setQuestionTopic(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F2942]"
                    >
                      <option value="Expected timelines">Expected timelines</option>
                      <option value="Sensitivity or irritation">Sensitivity or irritation</option>
                      <option value="Combining with other products">
                        Combining with other products
                      </option>
                      <option value="Other question">Other question</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#4A6078]">
                      Your question
                    </label>
                    <textarea
                      rows={3}
                      value={concernText}
                      onChange={(e) => {
                        setConcernText(e.target.value);
                        setFormError(null);
                      }}
                      placeholder="Type your question here..."
                      className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F2942] outline-hidden focus:border-[#347DB7]"
                    />
                  </div>
                  {formError && <p className="text-[11px] text-red-600">{formError}</p>}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#174F80] py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Question
                  </button>
                </form>
              )}

              {flow === 'confirmed' && (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-[#0F2942]">
                    Recorded in Simulated Support
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A6078]">
                    {confirmationText}
                  </p>
                  <button
                    type="button"
                    onClick={resetFlow}
                    className="mt-4 w-full rounded-lg bg-[#174F80] py-2 text-xs font-semibold text-white hover:bg-[#347DB7]"
                  >
                    Ask Another Question
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsSupportOpen(!isSupportOpen)}
        aria-label={isSupportOpen ? 'Close customer support' : 'Open customer support'}
        className="ml-auto flex h-12 items-center gap-2 rounded-full bg-[#174F80] px-4 text-sm font-semibold text-white shadow-lg shadow-[#174F80]/25 transition-all hover:scale-[1.03] hover:bg-[#347DB7]"
      >
        {isSupportOpen ? (
          <>
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Close Support</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Need Help?</span>
          </>
        )}
      </button>
    </div>
  );
};
