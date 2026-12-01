import React, { useState, useEffect } from 'react';
import { DARK_PATTERNS_CATALOG, DarkPatternItem } from '../data/darkPatterns';
import {
  Eye,
  ShieldAlert,
  Sparkles,
  ShoppingBag,
  X,
  Zap,
  Clock,
  Users,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DarkPatternsInspector: React.FC = () => {
  const [xrayMode, setXrayMode] = useState<boolean>(true);
  const [selectedPattern, setSelectedPattern] = useState<DarkPatternItem | null>(
    DARK_PATTERNS_CATALOG[0]
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(534);
  const [selectedTier, setSelectedTier] = useState<'standard' | 'decoy' | 'ultimate'>('ultimate');
  const [precheckedInsurance, setPrecheckedInsurance] = useState<boolean>(true);
  const [showExitModal, setShowExitModal] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showExitModal) {
        setShowExitModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showExitModal]);

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getPattern = (id: string) => DARK_PATTERNS_CATALOG.find((p) => p.id === id);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Top Banner */}
      <div className="card-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-crimson font-semibold">
            <ShieldAlert className="w-4 h-4" />
            <span>Behavioral Deconstruction Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display text-ink tracking-tight">
            E-Commerce Dark Patterns & Nudges X-Ray
          </h2>
          <p className="text-xs sm:text-sm text-secondary max-w-xl leading-relaxed">
            Inspect a simulated checkout funnel. Toggle <strong className="text-ink">X-Ray Inspector</strong> to expose how artificial scarcity, asymmetric decoys, default inertia, and confirmshaming manipulate System 1.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-canvas p-1.5 rounded-xl border border-hairline self-start md:self-auto">
          <button
            onClick={() => setXrayMode(false)}
            className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
              !xrayMode ? 'bg-elevated text-ink border border-hairline' : 'text-secondary hover:text-ink'
            }`}
          >
            Standard Shopper View
          </button>
          <button
            onClick={() => setXrayMode(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
              xrayMode ? 'bg-brand text-white' : 'text-secondary hover:text-ink'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>X-Ray Inspector</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Simulated Storefront */}
        <div className="md:col-span-7 card-surface overflow-hidden space-y-4">
          <div className="bg-elevated px-5 py-3.5 border-b border-hairline flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center font-bold text-xs text-white">
                A
              </div>
              <span className="font-mono font-bold text-sm tracking-wider text-ink">
                APEX AUDIO LABS
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-secondary font-mono">
              <ShoppingBag className="w-4 h-4" />
              <span>Cart (1)</span>
            </div>
          </div>

          {/* 1. Fake Countdown */}
          <div
            onClick={() => xrayMode && setSelectedPattern(getPattern('fake-countdown') || null)}
            className={`relative mx-4 p-3.5 rounded-xl transition-all cursor-pointer border ${
              xrayMode
                ? 'border-crimson bg-crimson/10'
                : 'bg-crimson/10 border-crimson/30'
            }`}
          >
            {xrayMode && (
              <span className="absolute -top-2.5 right-3 bg-crimson text-white text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                Bias: Artificial Scarcity & Loss Aversion
              </span>
            )}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold flex items-center gap-1.5 text-crimson">
                <Clock className="w-4 h-4 animate-pulse" />
                FLASH DEAL: 40% Off Expires In
              </span>
              <span className="font-mono font-bold text-sm text-crimson bg-canvas px-2.5 py-0.5 rounded border border-crimson/40">
                {formatTime(secondsLeft)}
              </span>
            </div>
          </div>

          <div className="px-5 space-y-4">
            <div className="flex flex-col sm:flex-row gap-5 items-center">
              <div className="w-full sm:w-44 h-36 bg-canvas border border-hairline rounded-xl flex flex-col items-center justify-center p-4 shrink-0">
                <Zap className="w-8 h-8 text-brand mb-1" />
                <span className="text-xs font-semibold text-ink text-center">
                  Apex Pro ANC Studio
                </span>
                <span className="text-[10px] text-muted font-mono">Lossless Acoustic Reference</span>
              </div>

              <div className="space-y-2 w-full">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-teal bg-teal/10 px-2 py-0.5 rounded border border-teal/25">
                    Bestseller
                  </span>
                  <button
                    onClick={() => xrayMode && setSelectedPattern(getPattern('scarcity-badge') || null)}
                    className={`text-xs font-mono font-semibold text-amber flex items-center gap-1 px-2 py-0.5 rounded ${
                      xrayMode ? 'border border-amber bg-amber/10' : ''
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>42 people viewing right now</span>
                  </button>
                </div>

                <h3 className="text-xl font-display text-ink">
                  Apex Pro Wireless Studio Headphones
                </h3>

                <div
                  onClick={() => xrayMode && setSelectedPattern(getPattern('scarcity-badge') || null)}
                  className="inline-block cursor-pointer"
                >
                  <p className="text-xs text-crimson font-semibold font-mono">
                    Only 2 units remaining at this price!
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Decoy Tier Selector */}
            <div
              onClick={() => xrayMode && setSelectedPattern(getPattern('decoy-subscription') || null)}
              className={`p-4 rounded-xl transition-all cursor-pointer space-y-3 border ${
                xrayMode ? 'border-brand bg-brand/5' : 'bg-canvas border-hairline'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-secondary">
                  Select Package Tier:
                </span>
                {xrayMode && (
                  <span className="text-[10px] font-mono text-brand bg-brand/10 px-2 py-0.5 rounded font-bold border border-brand/25">
                    Bias: Asymmetric Dominance (Decoy Effect)
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTier('standard');
                    if (xrayMode) setSelectedPattern(getPattern('decoy-subscription') || null);
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    selectedTier === 'standard'
                      ? 'border-brand bg-elevated'
                      : 'border-hairline bg-surface'
                  }`}
                >
                  <div className="text-xs text-secondary">Headphones Only</div>
                  <div className="text-base font-bold font-mono text-ink mt-1">$79.00</div>
                  <div className="text-[10px] text-muted">Base hardware</div>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTier('decoy');
                    if (xrayMode) setSelectedPattern(getPattern('decoy-subscription') || null);
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all relative ${
                    selectedTier === 'decoy'
                      ? 'border-amber bg-amber/10'
                      : 'border-hairline bg-surface opacity-75'
                  }`}
                >
                  <span className="absolute -top-2 right-2 text-[9px] font-mono uppercase bg-amber/20 text-amber px-1.5 rounded border border-amber/35">
                    Decoy
                  </span>
                  <div className="text-xs text-secondary">Headphones + Pouch</div>
                  <div className="text-base font-bold font-mono text-ink mt-1">$149.00</div>
                  <div className="text-[10px] text-muted">Cloth pouch only</div>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTier('ultimate');
                    if (xrayMode) setSelectedPattern(getPattern('decoy-subscription') || null);
                  }}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all relative ${
                    selectedTier === 'ultimate'
                      ? 'border-teal bg-teal/10'
                      : 'border-hairline bg-surface'
                  }`}
                >
                  <span className="absolute -top-2 right-2 text-[9px] font-mono uppercase bg-teal text-white px-1.5 rounded font-bold">
                    Target Deal
                  </span>
                  <div className="text-xs font-semibold text-teal">Ultimate Studio Bundle</div>
                  <div className="text-base font-bold font-mono text-ink mt-1">$149.99</div>
                  <div className="text-[10px] text-secondary">Hard Case + 2-Yr Care + Cables</div>
                </div>
              </div>
            </div>

            {/* 4. Pre-checked Add-On */}
            <div
              onClick={() => xrayMode && setSelectedPattern(getPattern('prechecked-tips') || null)}
              className={`p-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-between border ${
                xrayMode ? 'border-brand bg-brand/5' : 'bg-canvas border-hairline'
              }`}
            >
              <label className="flex items-center gap-2.5 text-xs text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={precheckedInsurance}
                  onChange={(e) => setPrecheckedInsurance(e.target.checked)}
                  className="rounded w-4 h-4 cursor-pointer accent-brand"
                />
                <span>
                  Add 2-Year Accidental Loss Protection Plan (+<strong>$14.99</strong>)
                </span>
              </label>
              {xrayMode && (
                <span className="text-[10px] font-mono text-brand bg-brand/10 px-2 py-0.5 rounded font-bold">
                  Default Inertia
                </span>
              )}
            </div>

            {/* 5. Drip Pricing */}
            <div
              onClick={() => xrayMode && setSelectedPattern(getPattern('drip-pricing') || null)}
              className={`p-3.5 rounded-xl transition-all cursor-pointer text-xs space-y-1.5 border ${
                xrayMode ? 'border-amber bg-amber/5' : 'bg-canvas border-hairline'
              }`}
            >
              <div className="flex justify-between text-secondary">
                <span>Selected Package:</span>
                <span className="font-mono">
                  {selectedTier === 'standard' ? '$79.00' : selectedTier === 'decoy' ? '$149.00' : '$149.99'}
                </span>
              </div>
              {precheckedInsurance && (
                <div className="flex justify-between text-secondary">
                  <span>Accidental Protection (Pre-Checked):</span>
                  <span className="font-mono">$14.99</span>
                </div>
              )}
              <div className="flex justify-between text-amber font-mono text-[11px]">
                <span>Hidden Processing & Surcharge (Drip Fee):</span>
                <span>$13.49</span>
              </div>
              <div className="border-t border-hairline pt-2 flex justify-between font-bold text-ink text-sm">
                <span>Total Due at Checkout:</span>
                <span className="text-teal font-mono">
                  $
                  {(
                    (selectedTier === 'standard' ? 79 : selectedTier === 'decoy' ? 149 : 149.99) +
                    (precheckedInsurance ? 14.99 : 0) +
                    13.49
                  ).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="pb-5 pt-1">
              <button
                onClick={() => setShowExitModal(true)}
                className="w-full py-3.5 px-4 rounded-xl bg-brand text-white font-semibold text-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
              >
                <span>Test Exit-Intent Confirmshaming Modal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right X-Ray Inspector Panel */}
        <div className="md:col-span-5 card-surface p-6 space-y-5 sticky top-4">
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand font-bold">
              <Eye className="w-4 h-4" />
              <span>Behavioral X-Ray Telemetry</span>
            </div>
            <span className="text-[11px] font-mono text-muted">
              {DARK_PATTERNS_CATALOG.indexOf(selectedPattern || DARK_PATTERNS_CATALOG[0]) + 1} /{' '}
              {DARK_PATTERNS_CATALOG.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {selectedPattern && (
              <motion.div
                key={selectedPattern.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="space-y-4"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase font-semibold px-2.5 py-0.5 rounded bg-brand/10 text-brand border border-brand/25">
                    {selectedPattern.category}
                  </span>
                  <h3 className="text-xl font-display text-ink mt-2">{selectedPattern.name}</h3>
                </div>

                <div className="bg-canvas border border-hairline p-3.5 rounded-xl space-y-1.5 text-xs">
                  <div className="text-secondary">
                    Cognitive Mechanism:{' '}
                    <strong className="text-ink">{selectedPattern.biasExploited}</strong>
                  </div>
                  <div className="text-secondary">
                    Academic Literature:{' '}
                    <strong className="text-brand font-mono">{selectedPattern.academicTheory}</strong>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="font-mono uppercase text-secondary font-semibold">
                    How It Exploits Bounded Rationality:
                  </span>
                  <p className="text-ink leading-relaxed">{selectedPattern.whyItWorks}</p>
                </div>

                <div className="bg-crimson/10 border border-crimson/30 p-3.5 rounded-xl text-xs space-y-1">
                  <span className="font-mono font-bold text-crimson uppercase">
                    Short-Term Conversion Lift:
                  </span>
                  <p className="text-ink">{selectedPattern.impactMetric}</p>
                </div>

                <div className="bg-teal/10 border border-teal/30 p-3.5 rounded-xl text-xs space-y-1">
                  <span className="font-mono font-bold text-teal uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Ethical Choice Architecture Alternative:</span>
                  </span>
                  <p className="text-ink">{selectedPattern.ethicalAlternative}</p>
                </div>

                <div className="pt-2 border-t border-hairline">
                  <span className="text-[11px] font-mono text-secondary block mb-2">
                    Inspect Pattern:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {DARK_PATTERNS_CATALOG.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPattern(p)}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-all ${
                          selectedPattern.id === p.id
                            ? 'bg-brand text-white border-brand font-semibold'
                            : 'bg-canvas border-hairline text-secondary hover:text-ink'
                        }`}
                      >
                        {p.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Confirmshaming Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-surface max-w-md w-full p-6 space-y-5 relative shadow-2xl"
          >
            <button
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 text-secondary hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-amber/15 border border-amber/30 text-amber flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1.5">
              <h3 className="text-xl font-display text-ink">Wait! Claim Your $10 Instant Rebate!</h3>
              <p className="text-xs text-secondary">
                Notice how the decline button below uses guilt and self-deprecation (Confirmshaming):
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setShowExitModal(false);
                  setSelectedPattern(getPattern('confirm-shaming') || null);
                }}
                className="w-full py-3 rounded-xl bg-teal text-white font-semibold text-xs"
              >
                Yes! Apply My $10 Voucher Now
              </button>
              <button
                onClick={() => {
                  setShowExitModal(false);
                  setSelectedPattern(getPattern('confirm-shaming') || null);
                }}
                className="w-full py-2.5 text-center text-[11px] text-secondary hover:text-ink font-mono underline"
              >
                "No thanks, I enjoy wasting money and paying full retail price"
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
