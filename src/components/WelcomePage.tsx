import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Compass,
  ExternalLink,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useJourney } from '../context/JourneyContext';
import { ProductImage } from './ProductImage';

const HERO_PREVIEW_DATA = [
  { week: 'Baseline', score: 2.3 },
  { week: 'Wk 2', score: 2.5 },
  { week: 'Wk 4', score: 2.5 },
  { week: 'Wk 6', score: 2.8 },
  { week: 'Wk 8', score: 3.3 },
  { week: 'Wk 10', score: 3.5 },
];

export const WelcomePage: React.FC = () => {
  const {
    catalogue,
    startPersonalJourney,
    enterDemoMode,
    openProductDetail,
    setCurrentView,
    dataset,
  } = useJourney();

  const featuredProducts = catalogue.filter((p) => p.featured).slice(0, 6);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F2942]">
      {/* Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-lg font-bold tracking-tight text-[#174F80] whitespace-nowrap shrink-0"
          >
            MY BODYWISE JOURNEY
          </button>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4A6078] md:flex">
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="transition-colors hover:text-[#174F80] whitespace-nowrap shrink-0"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tracked-products')}
              className="transition-colors hover:text-[#174F80] whitespace-nowrap shrink-0"
            >
              Catalogue ({catalogue.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('insights-preview')}
              className="transition-colors hover:text-[#174F80] whitespace-nowrap shrink-0"
            >
              Insights
            </button>
            <button
              type="button"
              onClick={enterDemoMode}
              className="transition-colors hover:text-[#174F80] whitespace-nowrap shrink-0"
            >
              Explore Demo
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={startPersonalJourney}
              className="rounded-lg bg-[#174F80] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#347DB7] whitespace-nowrap shrink-0"
            >
              {dataset.enrolledProducts.length > 0 ? 'Open Dashboard' : 'Start My Journey'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-gradient-to-b from-[#EAF3FC]/70 via-white to-white">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 py-14 lg:grid-cols-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-sm font-semibold tracking-wide text-[#347DB7]">
              Universal Be Bodywise Progress Platform
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#174F80] sm:text-5xl [text-wrap:balance] leading-[1.12]">
              Your routine. Your progress. Your confidence.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A6078] sm:text-lg">
              Track any product across Face Care, Hair Care, Body Care, Sun Protection, Health &amp; Fitness, Gummies, and Kits. Log weekly self-reported observations, customize your questions, and understand realistic timelines.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#174F80]">
              Track your products. Understand your progress. Make informed choices.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={startPersonalJourney}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174F80] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#347DB7] whitespace-nowrap"
              >
                START MY JOURNEY
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={enterDemoMode}
                className="inline-flex items-center gap-2 rounded-xl border border-[#347DB7] bg-white px-6 py-3.5 text-sm font-semibold text-[#174F80] transition-all hover:bg-[#EAF3FC] whitespace-nowrap"
              >
                <Play className="h-4 w-4 text-[#347DB7]" />
                EXPLORE DEMO
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6B7E93]">
              <span>{catalogue.length} Be Bodywise products across 7 categories</span>
              <span aria-hidden="true">·</span>
              <span>Configurable custom questions</span>
              <span aria-hidden="true">·</span>
              <span>Private browser storage</span>
            </div>
          </motion.div>

          {/* Right Live Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6 shadow-xl shadow-[#174F80]/6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#347DB7]">
                    Illustrative Sample Trajectory · Biotin Hair Gummies
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-[#0F2942]">
                    10-Week Self-Reported Trend
                  </h2>
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-bold text-[#174F80] tabular-nums">
                    +1.2 pts
                  </p>
                  <p className="text-[11px] text-[#6B7E93]">vs. Week 0 baseline</p>
                </div>
              </div>

              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={HERO_PREVIEW_DATA}
                    margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="welcomeBlueArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#347DB7" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#347DB7" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="week"
                      tick={{ fontSize: 11, fill: '#6B7E93' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[1, 5]}
                      ticks={[1, 2, 3, 4, 5]}
                      tick={{ fontSize: 11, fill: '#6B7E93' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '10px',
                        border: '1px solid #D6E4F0',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      name="Self-reported condition"
                      stroke="#174F80"
                      strokeWidth={2.5}
                      fill="url(#welcomeBlueArea)"
                      dot={{ r: 4, fill: '#347DB7', strokeWidth: 2, stroke: '#FFFFFF' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-[11px] text-[#6B7E93]">
                <span>SELF-REPORTED CUSTOMER OBSERVATIONS, NOT CLINICAL MEASUREMENTS</span>
                <button
                  type="button"
                  onClick={enterDemoMode}
                  className="font-semibold text-[#347DB7] hover:text-[#174F80]"
                >
                  Open Live Demo →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#174F80] sm:text-3xl">
            One universal tracking engine for every Be Bodywise routine
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4A6078] sm:text-base">
            Whether you are tracking a cleanser, sunscreen, hair serum, gummies, or a multi-step kit, the platform adapts automatically to your product and personal goals.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ClipboardList,
              step: '01. Choose Any Product or Kit',
              title: 'Auto-configured questions + custom metrics',
              desc: 'Pick from 34+ Be Bodywise products across 7 categories (or import your own). The tracking engine configures relevant scales and lets you add custom questions.',
            },
            {
              icon: BarChart3,
              step: '02. Log Weekly Check-ins',
              title: 'Track baseline to weekly progress',
              desc: 'Spend two minutes each week recording self-reported scores, written observations, and actual routine adherence.',
            },
            {
              icon: Compass,
              step: '03. Review Personal Insights',
              title: 'Make informed routine decisions',
              desc: 'Compare your Week 0 baseline against current observations and receive clear rules-based reflections without medical hype.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#4A91C9]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3FC] text-[#174F80]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#347DB7]">{item.step}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#0F2942]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A6078]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Products Showcase + Full Catalogue CTA */}
      <section id="tracked-products" className="border-y border-[#E2E8F0] bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#174F80] sm:text-3xl">
                Featured research products &amp; full Be Bodywise catalogue
              </h2>
              <p className="mt-2 text-sm text-[#4A6078] sm:text-base">
                Start with any of the six featured products below, or open the full {catalogue.length}-product searchable catalogue.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCurrentView('products')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#174F80] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#347DB7]"
            >
              Explore All {catalogue.length} Products
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => openProductDetail(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProductDetail(product);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4A91C9] hover:shadow-lg hover:shadow-[#174F80]/8"
              >
                <ProductImage product={product} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#347DB7]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6B7E93]">Featured</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0F2942] group-hover:text-[#174F80]">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4A6078]">
                    {product.summary}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-[#E2E8F0] pt-3 mt-4 text-xs font-semibold text-[#174F80]">
                    <a
                      href={product.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[#4A6078] hover:text-[#174F80]"
                    >
                      View Product
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span className="inline-flex items-center gap-1">
                      Inspect &amp; Track
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights & Privacy Trust Section */}
      <section id="insights-preview" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 rounded-2xl border border-[#D6E4F0] bg-[#EAF3FC]/55 p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#174F80]">
              <ShieldCheck className="h-4 w-4 text-[#347DB7]" />
              Transparent, private &amp; non-diagnostic
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#174F80]">
              Your Progress, Your Insights
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A6078]">
              Every chart and reflection reflects your own recorded check-ins—never fabricated outcomes or guaranteed timelines. All data stays private in your browser, with zero account registration required.
            </p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {[
                'Covers all 7 Be Bodywise categories & kits',
                'Supports custom product-specific questions',
                'Cautions promptly if irritation is logged',
                'Calculates routine adherence from real logs',
              ].map((point) => (
                <div key={point} className="flex items-start gap-2 text-xs font-medium text-[#0F2942]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#347DB7]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-[#D6E4F0] bg-white p-6 lg:col-span-5">
            <p className="text-xs font-semibold text-[#347DB7]">Ready to explore?</p>
            <h3 className="font-display text-lg font-bold text-[#0F2942]">
              Choose how you would like to begin
            </h3>
            <button
              type="button"
              onClick={startPersonalJourney}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174F80] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#347DB7]"
            >
              Start My Personal Journey
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={enterDemoMode}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#174F80] transition-colors hover:bg-[#EAF3FC]"
            >
              <Play className="h-4 w-4 text-[#347DB7]" />
              Explore Fictional Demo Mode
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E2E8F0] bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#6B7E93]">
          <p className="font-medium text-[#4A6078]">
            MY BODYWISE JOURNEY · Universal Routine &amp; Progress Companion
          </p>
          <p>
            Self-reported progress tracking tool. Not a substitute for medical or dermatological advice.
          </p>
        </div>
      </footer>
    </div>
  );
};
