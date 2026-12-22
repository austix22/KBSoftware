import { useEffect, useState, useCallback } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Play,
  Check,
  Workflow,
  Cpu,
  HardDrive,
  Radio,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { soundEngine } from '../utils/soundEngine';

const SOFTWARE_TARGETS = [
  { id: 'web', label: 'Web App', latency: '14ms', throughput: 92, stage: 'SSR + Edge' },
  { id: 'api', label: 'API Core', latency: '9ms', throughput: 98, stage: 'GraphQL / REST' },
  { id: 'sdk', label: 'Mobile SDK', latency: '16ms', throughput: 89, stage: 'Native Runtime' },
] as const;

const AI_STAGES = [
  { id: 0, label: 'Intent Parse', metric: '18ms' },
  { id: 1, label: 'Vector RAG', metric: '24ms' },
  { id: 2, label: 'LLM Synthesis', metric: '140ms' },
  { id: 3, label: 'Action Output', metric: '99.4%' },
] as const;

const REGION_COORDS: Record<string, { x: number; y: number }> = {
  latam: { x: 112, y: 78 },
  na: { x: 86, y: 40 },
  eu: { x: 214, y: 36 },
};

export function ServicesSection() {
  const { t } = useLanguage();
  const [softwareTarget, setSoftwareTarget] = useState<'web' | 'api' | 'sdk'>('web');
  const [aiTick, setAiTick] = useState<number>(0);
  const [dbPulseNode, setDbPulseNode] = useState<number>(0);
  const [activeRegion, setActiveRegion] = useState<string>('latam');
  const [simStep, setSimStep] = useState<number>(-1);
  const [simRunning, setSimRunning] = useState<boolean>(false);

  const automationNodes = t.services.automation.nodes;
  const cloudRegions = t.services.cloud.regions;
  const activeTargetObj =
    SOFTWARE_TARGETS.find((item) => item.id === softwareTarget) ?? SOFTWARE_TARGETS[0];

  // Continuous independent micro-rhythms for AI & Database visualizers
  useEffect(() => {
    const aiInterval = window.setInterval(() => {
      setAiTick((prev) => (prev + 1) % AI_STAGES.length);
    }, 1500);

    const dbInterval = window.setInterval(() => {
      setDbPulseNode((prev) => (prev + 1) % 3);
    }, 1350);

    return () => {
      window.clearInterval(aiInterval);
      window.clearInterval(dbInterval);
    };
  }, []);

  const runAutomationDemo = useCallback(() => {
    if (simRunning) return;
    soundEngine.playClick();
    setSimRunning(true);
    setSimStep(0);

    automationNodes.forEach((_, idx) => {
      window.setTimeout(() => {
        setSimStep(idx);
        if (idx > 0) {
          soundEngine.playStepCheck();
        }
      }, idx * 500);
    });

    window.setTimeout(() => {
      setSimStep(automationNodes.length);
      soundEngine.playBuildSuccess();
      setSimRunning(false);
    }, automationNodes.length * 500 + 260);
  }, [simRunning, automationNodes]);

  const activeRegionCoord = REGION_COORDS[activeRegion] ?? REGION_COORDS.latam;

  return (
    <section id="servicios" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#10B981]">{t.services.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
            {t.services.description}
          </p>
        </div>

        {/* Asymmetric Bento Grid — Each Card Features a Distinct Live Visual Module */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Custom Software & Application Development — Interactive Live Runtime Pipeline */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                  <Code2 className="h-5 w-5" />
                </span>

                {/* Interactive Runtime Mode Switcher */}
                <div className="flex items-center gap-1 rounded-lg bg-[#0D1110] p-1">
                  {SOFTWARE_TARGETS.map((target) => {
                    const active = softwareTarget === target.id;
                    return (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playTab();
                          setSoftwareTarget(target.id);
                        }}
                        className={`rounded-md px-2.5 py-1 font-mono-code text-[11px] font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#10B981] font-semibold text-[#0D1110]'
                            : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                        }`}
                      >
                        {target.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.software.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.software.description}
              </p>
            </div>

            {/* Distinct Animated Software Compilation & Circuit Flow */}
            <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4 sm:p-5">
              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-11">
                <div className="rounded-lg border border-white/[0.08] bg-[#161C1A] px-3.5 py-3 sm:col-span-3">
                  <p className="font-mono-code text-[10px] text-[#A7F3D0]">
                    {t.services.software.node1Label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F3F4F6]">
                    {activeTargetObj.label}
                  </p>
                  <p className="mt-0.5 font-mono-code text-[10px] text-[#9CA3AF]">
                    {activeTargetObj.stage}
                  </p>
                </div>

                {/* Animated Dual-Lane Circuit Signal */}
                <div className="relative flex flex-col items-center justify-center gap-1.5 py-1 sm:col-span-5">
                  <svg className="h-10 w-full" viewBox="0 0 220 40" fill="none">
                    <path
                      d="M6 12 H78 L92 20 H128 L142 12 H214"
                      stroke="rgba(156,163,175,0.18)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M6 12 H78 L92 20 H128 L142 12 H214"
                      stroke="#10B981"
                      strokeWidth="2"
                      className="animate-kora-dash"
                    />
                    <path
                      d="M6 28 H78 L92 20 H128 L142 28 H214"
                      stroke="rgba(156,163,175,0.14)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M6 28 H78 L92 20 H128 L142 28 H214"
                      stroke="#A7F3D0"
                      strokeWidth="1.5"
                      strokeOpacity="0.7"
                      className="animate-kora-dash"
                    />
                    <circle cx="110" cy="20" r="8" fill="#161C1A" stroke="#10B981" strokeWidth="1.5" />
                    <circle cx="110" cy="20" r="3" fill="#A7F3D0" />
                  </svg>
                  <div className="flex w-full items-center justify-between px-1 font-mono-code text-[10px] text-[#9CA3AF]">
                    <span>{t.services.software.node1Title}</span>
                    <span className="text-[#10B981]">{activeTargetObj.latency}</span>
                  </div>
                </div>

                <div className="rounded-lg border border-[#10B981]/30 bg-[#14201C] px-3.5 py-3 sm:col-span-3">
                  <p className="font-mono-code text-[10px] text-[#10B981]">
                    {t.services.software.node2Label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F3F4F6]">
                    {t.services.software.node2Title}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      animate={{ width: `${activeTargetObj.throughput}%` }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[#10B981]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 2: AI Integration — Live Neural Inference & Token Streamer */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                  <Bot className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  LLMs · Agents · RAG
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.ai.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.ai.description}
              </p>
            </div>

            {/* Distinct Live Neural Graph + Cycling Inference Pipeline */}
            <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              {/* Animated 3-Layer Neural Inference SVG */}
              <div className="relative overflow-hidden rounded-lg border border-white/[0.05] bg-[#111614] px-3 py-3">
                <svg
                  className="h-[88px] w-full"
                  viewBox="0 0 300 90"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Layer 1 -> Layer 2 synapses */}
                  {[22, 45, 68].map((y1, i) =>
                    [18, 45, 72].map((y2, j) => {
                      const active = (aiTick + i + j) % 3 === 0;
                      return (
                        <line
                          key={`l1-${i}-${j}`}
                          x1="34"
                          y1={y1}
                          x2="148"
                          y2={y2}
                          stroke={active ? '#10B981' : 'rgba(156,163,175,0.16)'}
                          strokeWidth={active ? 1.5 : 1}
                          className={active ? 'animate-kora-dash' : undefined}
                        />
                      );
                    })
                  )}

                  {/* Layer 2 -> Layer 3 synapses */}
                  {[18, 45, 72].map((y1, i) =>
                    [30, 60].map((y2, j) => {
                      const active = (aiTick + i + j) % 2 === 0;
                      return (
                        <line
                          key={`l2-${i}-${j}`}
                          x1="148"
                          y1={y1}
                          x2="264"
                          y2={y2}
                          stroke={active ? '#A7F3D0' : 'rgba(156,163,175,0.16)'}
                          strokeWidth={active ? 1.5 : 1}
                          className={active ? 'animate-kora-dash' : undefined}
                        />
                      );
                    })
                  )}

                  {/* Input Layer Nodes */}
                  {[22, 45, 68].map((y, idx) => (
                    <circle
                      key={`in-${idx}`}
                      cx="34"
                      cy={y}
                      r={aiTick === 0 ? 5.5 : 4.2}
                      fill={aiTick === 0 ? '#A7F3D0' : '#161C1A'}
                      stroke="#10B981"
                      strokeWidth="1.5"
                    />
                  ))}

                  {/* Reasoning / Hidden Layer Nodes */}
                  {[18, 45, 72].map((y, idx) => {
                    const lit = aiTick === 1 || aiTick === 2;
                    return (
                      <circle
                        key={`mid-${idx}`}
                        cx="148"
                        cy={y}
                        r={lit ? 6 : 4.5}
                        fill={lit ? '#10B981' : '#161C1A'}
                        stroke="#A7F3D0"
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  {/* Output Layer Nodes */}
                  {[30, 60].map((y, idx) => (
                    <circle
                      key={`out-${idx}`}
                      cx="264"
                      cy={y}
                      r={aiTick === 3 ? 6 : 4.5}
                      fill={aiTick === 3 ? '#A7F3D0' : '#161C1A'}
                      stroke="#10B981"
                      strokeWidth="1.5"
                    />
                  ))}
                </svg>

                {/* Live Cycling AI Inference Stage Strip */}
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono-code text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#A7F3D0]">
                    <Cpu className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>{AI_STAGES[aiTick].label}</span>
                  </span>
                  <span className="text-[#10B981]">{AI_STAGES[aiTick].metric}</span>
                </div>
              </div>

              {/* Compact AI Rows */}
              <div className="mt-3 grid grid-cols-3 gap-2 font-mono-code text-[11px]">
                {t.services.ai.rows.map(([label, val], idx) => (
                  <div
                    key={label}
                    className={`rounded-lg border px-2.5 py-2 transition-colors ${
                      aiTick % 3 === idx
                        ? 'border-[#10B981]/45 bg-[#14201C]'
                        : 'border-white/[0.05] bg-[#161C1A]'
                    }`}
                  >
                    <p className="truncate text-[10px] text-[#9CA3AF]">{label}</p>
                    <p className="mt-0.5 truncate font-semibold text-[#A7F3D0]">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 3: Database Architecture — Live Primary/Replica Cluster Visualizer */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Database className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  PostgreSQL · SQL · NoSQL
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.database.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.database.description}
              </p>
            </div>

            {/* Distinct Animated Multi-Shard Database Cluster */}
            <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              <div className="space-y-2">
                {['Primary RW · Shard A', 'Read Replica 01 · Sync', 'Read Replica 02 · Backup'].map(
                  (shard, idx) => {
                    const isSynced = dbPulseNode === idx;
                    return (
                      <div
                        key={shard}
                        className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 transition-colors duration-300 ${
                          isSynced
                            ? 'border-[#10B981]/50 bg-[#14201C]'
                            : 'border-white/[0.05] bg-[#161C1A]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <HardDrive
                            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                              isSynced ? 'text-[#10B981]' : 'text-[#9CA3AF]'
                            }`}
                          />
                          <span className="truncate font-mono-code text-[11px] text-[#F3F4F6]">
                            {shard}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/[0.07]">
                            <motion.div
                              animate={{ width: isSynced ? '94%' : '56%' }}
                              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              className="h-full rounded-full bg-[#10B981]"
                            />
                          </div>
                          <span className="font-mono-code text-[10px] text-[#A7F3D0]">
                            {t.services.database.badges[idx]?.code}
                          </span>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </motion.article>

          {/* Card 4: Cloud, Servers & Modern Websites — Animated Global Edge Radar */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => soundEngine.playHover()}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/35 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Cloud className="h-5 w-5" />
                </span>
                <span className="font-mono-code text-xs text-[#A7F3D0]/85">
                  Cloud · Linux · Docker · Web
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#F3F4F6]">
                {t.services.cloud.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.cloud.description}
              </p>
            </div>

            {/* Distinct Animated Global Edge Routing Canvas + Region Switcher */}
            <div className="mt-8 rounded-xl border border-white/[0.07] bg-[#0D1110] p-4">
              <div className="relative overflow-hidden rounded-lg border border-white/[0.05] bg-[#111614] px-4 py-2">
                <svg
                  className="h-[108px] w-full"
                  viewBox="0 0 320 108"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Subtle lat/lon architectural grid */}
                  {[24, 54, 84].map((y) => (
                    <line
                      key={`h-${y}`}
                      x1="12"
                      y1={y}
                      x2="308"
                      y2={y}
                      stroke="rgba(156,163,175,0.09)"
                      strokeWidth="1"
                    />
                  ))}
                  {[64, 128, 192, 256].map((x) => (
                    <line
                      key={`v-${x}`}
                      x1={x}
                      y1="8"
                      x2={x}
                      y2="100"
                      stroke="rgba(156,163,175,0.09)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Animated curved edge routing arcs between regions */}
                  <path
                    d="M86 40 Q150 12 214 36"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                    className="animate-kora-dash"
                  />
                  <path
                    d="M112 78 Q168 62 214 36"
                    stroke="#A7F3D0"
                    strokeWidth="1.5"
                    strokeOpacity="0.6"
                    className="animate-kora-dash"
                  />
                  <path
                    d="M86 40 Q92 62 112 78"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                    className="animate-kora-dash"
                  />

                  {/* Expanding radar ring on selected edge region */}
                  <motion.circle
                    key={`ring-${activeRegion}`}
                    cx={activeRegionCoord.x}
                    cy={activeRegionCoord.y}
                    initial={{ r: 5, opacity: 0.75 }}
                    animate={{ r: 22, opacity: 0 }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    stroke="#10B981"
                    strokeWidth="1.5"
                  />

                  {/* Region Edge Nodes */}
                  {Object.entries(REGION_COORDS).map(([id, coord]) => {
                    const isSelected = id === activeRegion;
                    return (
                      <g key={id}>
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isSelected ? 5.5 : 3.5}
                          fill={isSelected ? '#A7F3D0' : '#161C1A'}
                          stroke="#10B981"
                          strokeWidth="1.7"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-lg bg-[#161C1A] p-1">
                  {cloudRegions.map((reg) => {
                    const active = activeRegion === reg.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playTab();
                          setActiveRegion(reg.id);
                        }}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#10B981] font-semibold text-[#0D1110]'
                            : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                        }`}
                      >
                        {reg.name}
                      </button>
                    );
                  })}
                </div>

                {cloudRegions
                  .filter((r) => r.id === activeRegion)
                  .map((reg) => (
                    <div
                      key={reg.id}
                      className="flex items-center gap-2.5 font-mono-code text-xs text-[#F3F4F6]"
                    >
                      <Radio className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="text-[#A7F3D0]">{reg.route}</span>
                      <span aria-hidden="true" className="text-[#9CA3AF]/50">
                        ·
                      </span>
                      <span className="text-[#10B981]">{reg.latency}</span>
                    </div>
                  ))}
              </div>
            </div>
          </motion.article>

          {/* Card 5: Interactive Business Automation Strip (Full width 12 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.08] bg-[#161C1A] p-7 lg:col-span-12"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/14 text-[#10B981]">
                    <Workflow className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#F3F4F6]">
                    {t.services.automation.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {t.services.automation.description}
                </p>
              </div>

              <button
                type="button"
                onClick={runAutomationDemo}
                onMouseEnter={() => soundEngine.playHover()}
                disabled={simRunning}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#10B981]/45 bg-[#10B981]/14 px-5 py-2.5 text-sm font-semibold text-[#F3F4F6] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#10B981]/22 disabled:opacity-60"
              >
                <Play className="h-4 w-4 text-[#10B981]" />
                {simRunning
                  ? t.services.automation.runningBtn
                  : t.services.automation.runBtn}
              </button>
            </div>

            {/* Animated Signal Rail behind the 4 Automation Steps */}
            <div className="relative mt-8">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-1/2 hidden h-6 -translate-y-1/2 lg:block"
                viewBox="0 0 800 20"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="10"
                  x2="800"
                  y2="10"
                  stroke="rgba(156,163,175,0.16)"
                  strokeWidth="1.5"
                />
                <line
                  x1="0"
                  y1="10"
                  x2="800"
                  y2="10"
                  stroke="#10B981"
                  strokeWidth="2"
                  className="animate-kora-dash"
                />
              </svg>

              <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {automationNodes.map((node, idx) => {
                  const isActive = simStep === idx;
                  const isDone = simStep > idx;

                  return (
                    <motion.div
                      key={node.id}
                      animate={{
                        y: isActive ? -3 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className={`relative rounded-xl border p-4 transition-all duration-200 ${
                        isActive
                          ? 'border-[#10B981] bg-[#14231E]'
                          : isDone
                            ? 'border-[#10B981]/45 bg-[#121D19]'
                            : 'border-white/[0.07] bg-[#0D1110]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-code text-xs text-[#A7F3D0]">
                          {t.services.automation.stepPrefix} 0{idx + 1}
                        </span>
                        {isDone && (
                          <motion.span
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-[#10B981]"
                          >
                            <Check className="h-4 w-4" />
                          </motion.span>
                        )}
                      </div>
                      <p className="mt-2 font-display text-base font-semibold text-[#F3F4F6]">
                        {node.label}
                      </p>
                      <p className="mt-1 text-xs text-[#9CA3AF]">{node.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
