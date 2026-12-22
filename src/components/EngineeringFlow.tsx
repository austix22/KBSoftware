import { useState } from 'react';
import {
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { soundEngine } from '../utils/soundEngine';

const NODE_ICONS = [
  Terminal,
  Cpu,
  Database,
  Server,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
];

export function EngineeringFlow() {
  const { t } = useLanguage();
  const modes = t.engineering.modes;
  const [selectedId, setSelectedId] = useState<string>('software');
  const current = modes.find((m) => m.id === selectedId) ?? modes[0];
  const currentIdx = modes.findIndex((m) => m.id === current.id);

  return (
    <section
      id="arquitectura"
      className="relative border-b border-white/[0.08] bg-[#111614]/65 backdrop-blur-[2px] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header + Interactive Segmented Control */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981]">{t.engineering.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              {t.engineering.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.engineering.eyebrow}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#161C1A] p-1"
          >
            {modes.map((mode) => {
              const active = mode.id === selectedId;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    soundEngine.playTab();
                    setSelectedId(mode.id);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? 'text-[#0D1110]' : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="arch-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#10B981]"
                    />
                  )}
                  <span className="relative z-10">{mode.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Animated Architecture Board */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-2xl border border-white/[0.09] bg-[#161C1A] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F3F4F6]">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                    {current.summary}
                  </p>
                </div>

                <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-6">
                  {current.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#F3F4F6]/90"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: current.accent }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-8">
                <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0D1110] p-6 sm:p-8">
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-12 top-1/2 hidden h-12 -translate-y-1/2 sm:block"
                    viewBox="0 0 600 40"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="20"
                      x2="600"
                      y2="20"
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="0"
                      y1="20"
                      x2="600"
                      y2="20"
                      stroke={current.accent}
                      strokeWidth="2.5"
                      className="animate-kora-dash"
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {current.nodes.map((node, idx) => {
                      const IconComp =
                        NODE_ICONS[(Math.max(0, currentIdx) * 2 + idx) % NODE_ICONS.length];
                      return (
                        <motion.div
                          key={node.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileHover={{ y: -3 }}
                          onMouseEnter={() => soundEngine.playHover()}
                          className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#161C1A] p-4 transition-colors hover:border-[#10B981]/35"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-lg"
                              style={{
                                backgroundColor: `${current.accent}1F`,
                                color: current.accent,
                              }}
                            >
                              <IconComp className="h-4 w-4" />
                            </span>
                            <span className="font-mono-code text-[11px] text-[#9CA3AF]">
                              0{idx + 1}
                            </span>
                          </div>

                          <div className="mt-5">
                            <p className="text-[11px] font-medium text-[#9CA3AF]">
                              {node.role}
                            </p>
                            <p className="mt-1 font-display text-sm font-semibold text-[#F3F4F6]">
                              {node.title}
                            </p>
                          </div>

                          <div className="mt-4 border-t border-white/[0.06] pt-2.5">
                            <span
                              className="font-mono-code text-[11px] font-medium"
                              style={{ color: current.accent }}
                            >
                              {node.metric}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
