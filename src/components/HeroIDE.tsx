import { useEffect, useState, useCallback } from 'react';
import {
  ArrowRight,
  Blocks,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  FileCode2,
  Files,
  FolderOpen,
  GitBranch,
  Globe,
  Loader2,
  RotateCcw,
  Search,
  Server,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

type StepPhase = 'idle' | 'typing' | 'verifying' | 'done';

function StepIcon({
  icon,
  className,
}: {
  icon: 'code' | 'db' | 'server' | 'cloud';
  className?: string;
}) {
  switch (icon) {
    case 'code':
      return <Code2 className={className} />;
    case 'db':
      return <Database className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'cloud':
      return <Cloud className={className} />;
  }
}

export function HeroIDE() {
  const { lang, t } = useLanguage();
  const { navigate, openContact } = useRouter();
  const steps = t.hero.ide.steps;

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [stepPhase, setStepPhase] = useState<StepPhase>('typing');
  const [activeActivity, setActiveActivity] = useState<
    'explorer' | 'search' | 'git' | 'cloud'
  >('explorer');
  const [runCycle, setRunCycle] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    soundEngine.isEnabled()
  );

  useEffect(() => {
    return soundEngine.subscribe(setSoundEnabled);
  }, []);

  // Letter-by-letter left-to-right typewriter & stage progression engine
  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timeouts.push(id);
      });

    const runSequence = async () => {
      setCurrentStep(0);
      setTypedChars(0);
      setStepPhase('typing');

      for (let stepIdx = 0; stepIdx < steps.length; stepIdx++) {
        if (cancelled) return;
        const step = steps[stepIdx];
        setCurrentStep(stepIdx);
        setStepPhase('typing');
        setTypedChars(0);

        for (let charIdx = 1; charIdx <= step.typedText.length; charIdx++) {
          if (cancelled) return;
          setTypedChars(charIdx);
          if (charIdx % 3 === 0) {
            soundEngine.playKeystroke();
          }
          await wait(30);
        }

        if (cancelled) return;
        setStepPhase('verifying');
        await wait(520);

        if (cancelled) return;
        setStepPhase('done');
        soundEngine.playStepCheck();
        await wait(420);
      }

      if (cancelled) return;
      setCurrentStep(steps.length);
      soundEngine.playBuildSuccess();

      await wait(6500);
      if (!cancelled) {
        setRunCycle((c) => c + 1);
      }
    };

    runSequence();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [runCycle, lang, steps]);

  const handleReplay = useCallback(() => {
    soundEngine.playClick();
    setRunCycle((c) => c + 1);
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const allCompleted = currentStep >= steps.length;
  const completedCount = allCompleted
    ? steps.length
    : stepPhase === 'done'
      ? currentStep + 1
      : currentStep;

  const progressPercent = (completedCount / steps.length) * 100;
  const activeStepData = steps[Math.min(currentStep, steps.length - 1)];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#10B981]/[0.08] blur-[130px]"
      />

      <div className="mx-auto max-w-[1160px] px-6 pt-10 pb-16 lg:px-10 lg:pt-14 lg:pb-20">
        {/* Top Centered Title */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-wide text-[#A7F3D0]"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 font-display text-[clamp(2rem,4vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F3F4F6]"
          >
            {t.hero.headlineBefore}
            <span className="bg-gradient-to-r from-[#A7F3D0] via-[#34D399] to-[#10B981] bg-clip-text text-transparent">
              {t.hero.headlineAccent}
            </span>
            {t.hero.headlineAfter}
          </motion.h1>
        </div>

        {/* Primary Focal Module First: Visual Studio Code–Inspired Animated Build Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 w-full max-w-[960px]"
        >
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#161C1A] shadow-[0_28px_90px_-24px_rgba(0,0,0,0.88)]">
              {/* VS Code Title Bar & Command Center */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#111614] px-4 py-2.5">
                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    aria-hidden="true"
                    className="flex h-5 w-5 items-center justify-center rounded bg-[#10B981]/18 text-[#10B981]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="hidden sm:inline text-xs font-medium text-[#F3F4F6]">
                    KoraBase Studio
                  </span>
                </div>

                {/* VS Code Command Center */}
                <div className="flex max-w-[270px] flex-1 items-center justify-center gap-2 rounded-md border border-white/[0.08] bg-[#1A211F] px-3 py-1 text-xs text-[#9CA3AF]">
                  <Search className="h-3 w-3 shrink-0 text-[#9CA3AF]" />
                  <span className="truncate font-mono-code text-[11px] text-[#F3F4F6]">
                    {t.hero.ide.workspaceLabel}
                  </span>
                </div>

                {/* Audio & Replay controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleSound}
                    title={
                      soundEnabled
                        ? t.hero.ide.audioToggleOnTitle
                        : t.hero.ide.audioToggleOffTitle
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#1D2522] px-2.5 py-1 text-[11px] font-medium text-[#F3F4F6] whitespace-nowrap transition-colors hover:border-[#10B981]/35"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#10B981]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5 text-[#9CA3AF]" />
                    )}
                    <span className="hidden sm:inline">
                      {soundEnabled ? t.hero.ide.audioOn : t.hero.ide.audioOff}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    title={t.hero.ide.replayTitle}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#10B981]/15 px-2.5 py-1 text-[11px] font-medium text-[#A7F3D0] whitespace-nowrap transition-colors hover:bg-[#10B981]/25 hover:text-[#F3F4F6]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              {/* VS Code Main Body: Activity Bar + Explorer Sidebar + Editor Canvas */}
              <div className="flex flex-1 min-h-[430px]">
                {/* Left VS Code Activity Bar */}
                <div className="hidden sm:flex w-11 shrink-0 flex-col items-center gap-1 border-r border-white/[0.06] bg-[#111614] py-2.5">
                  {[
                    { id: 'explorer' as const, icon: Files, label: 'Explorer' },
                    { id: 'search' as const, icon: Search, label: 'Search' },
                    { id: 'git' as const, icon: GitBranch, label: 'Source Control' },
                    { id: 'cloud' as const, icon: Blocks, label: 'Cloud Deploy' },
                  ].map((item) => {
                    const isActive = activeActivity === item.id;
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={item.label}
                        onClick={() => {
                          soundEngine.playTab();
                          setActiveActivity(item.id);
                        }}
                        className={`relative flex h-9 w-full items-center justify-center transition-colors ${
                          isActive ? 'text-[#F3F4F6]' : 'text-[#9CA3AF]/60 hover:text-[#F3F4F6]'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-1.5 left-0 w-[2px] bg-[#10B981]"
                          />
                        )}
                        <IconComp className="h-4 w-4" />
                      </button>
                    );
                  })}
                </div>

                {/* VS Code Compact Explorer Sidebar */}
                <aside className="hidden md:flex w-44 shrink-0 flex-col border-r border-white/[0.06] bg-[#121816] py-3">
                  <div className="px-3 text-[10px] font-semibold tracking-wider text-[#9CA3AF]">
                    EXPLORER
                  </div>

                  <div className="mt-2.5 flex items-center gap-1.5 px-2.5 text-xs font-semibold text-[#F3F4F6]">
                    <ChevronDown className="h-3.5 w-3.5 text-[#9CA3AF]" />
                    <span>KORABASE</span>
                  </div>

                  <div className="mt-2 space-y-0.5 px-2">
                    {steps.map((step, idx) => {
                      const isDone =
                        allCompleted ||
                        idx < currentStep ||
                        (idx === currentStep && stepPhase === 'done');
                      const isCurrent = !allCompleted && idx === currentStep;

                      return (
                        <div
                          key={step.id}
                          className={`flex items-center justify-between gap-2 rounded px-2 py-1.5 font-mono-code text-[11px] transition-colors ${
                            isCurrent
                              ? 'bg-[#10B981]/18 text-[#F3F4F6]'
                              : isDone
                                ? 'text-[#F3F4F6]/85'
                                : 'text-[#9CA3AF]/70'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <FolderOpen
                              className="h-3.5 w-3.5 shrink-0"
                              style={{
                                color: isCurrent || isDone ? step.accentHex : '#6B7280',
                              }}
                            />
                            <span className="truncate">
                              {step.folder}/{step.file}
                            </span>
                          </div>
                          {isDone && (
                            <Check className="h-3 w-3 shrink-0 text-[#10B981]" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-auto border-t border-white/[0.06] px-3 pt-3">
                    <p className="text-[10px] font-medium text-[#9CA3AF]">
                      {t.hero.ide.activeEnvLabel}
                    </p>
                    <p className="mt-1 font-mono-code text-[11px] text-[#A7F3D0]">
                      Production Cloud
                    </p>
                  </div>
                </aside>

                {/* Main VS Code Editor Surface */}
                <div className="flex flex-1 flex-col bg-[#161C1A]">
                  {/* VS Code Editor Tab Strip */}
                  <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#111614]">
                    <div className="flex items-center">
                      <div className="relative flex items-center gap-2 border-r border-white/[0.06] bg-[#161C1A] px-4 py-2.5 text-xs font-medium text-[#F3F4F6]">
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-[#10B981]"
                        />
                        <FileCode2 className="h-3.5 w-3.5 text-[#10B981]" />
                        <span className="font-mono-code">Building software</span>
                      </div>
                    </div>

                    <div className="px-4 font-mono-code text-[11px] text-[#9CA3AF]">
                      {completedCount}/{steps.length} {t.hero.ide.stagesLabel}
                    </div>
                  </div>

                  {/* Interactive Typewriter Build Execution Canvas */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-md ${
                              allCompleted
                                ? 'bg-[#10B981]/20 text-[#10B981]'
                                : 'bg-[#10B981]/15 text-[#A7F3D0]'
                            }`}
                          >
                            {allCompleted ? (
                              <Check className="h-4 w-4 stroke-[2.5]" />
                            ) : (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            )}
                          </span>
                          <div>
                            <p className="font-display text-lg font-semibold text-[#F3F4F6]">
                              {allCompleted
                                ? t.hero.ide.readyTitle
                                : t.hero.ide.buildingTitle}
                            </p>
                            <p className="font-mono-code text-[11px] text-[#9CA3AF]">
                              {allCompleted
                                ? t.hero.ide.readySubtitle
                                : activeStepData.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-mono-code text-xs font-semibold ${
                            allCompleted ? 'text-[#10B981]' : 'text-[#A7F3D0]'
                          }`}
                        >
                          {Math.round(progressPercent)}%
                        </span>
                      </div>

                      {/* VS Code Progress Bar */}
                      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <motion.div
                          className="h-full rounded-full"
                          animate={{
                            width: `${allCompleted ? 100 : Math.max(8, progressPercent)}%`,
                            backgroundColor: allCompleted
                              ? '#10B981'
                              : activeStepData.accentHex,
                          }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>

                      {/* Letter-by-Letter Animated Stage Stack */}
                      <div className="mt-6 space-y-3">
                        {steps.map((step, idx) => {
                          const isPast = allCompleted || idx < currentStep;
                          const isCurrent = !allCompleted && idx === currentStep;
                          const isDone = isPast || (isCurrent && stepPhase === 'done');
                          const isFuture = !allCompleted && idx > currentStep;

                          const displayText =
                            isPast || (isCurrent && stepPhase !== 'typing')
                              ? step.typedText
                              : isCurrent
                                ? step.typedText.slice(0, typedChars)
                                : '';

                          return (
                            <motion.div
                              key={step.id}
                              initial={false}
                              animate={{
                                opacity: isFuture ? 0.35 : 1,
                              }}
                              transition={{ duration: 0.2 }}
                              className={`rounded-xl border px-4 py-3.5 transition-colors duration-200 ${
                                isCurrent && !isDone
                                  ? 'border-[#10B981]/55 bg-[#1B2421]'
                                  : isDone
                                    ? 'border-[#10B981]/30 bg-[#14201C]'
                                    : 'border-white/[0.06] bg-[#111614]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                      isDone
                                        ? 'bg-[#10B981]/20 text-[#10B981]'
                                        : isCurrent
                                          ? 'bg-[#10B981]/16 text-[#A7F3D0]'
                                          : 'bg-white/[0.04] text-[#9CA3AF]'
                                    }`}
                                  >
                                    {isDone ? (
                                      <motion.span
                                        initial={{ scale: 0.4, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{
                                          type: 'spring',
                                          stiffness: 520,
                                          damping: 22,
                                        }}
                                      >
                                        <Check className="h-4 w-4 stroke-[2.5]" />
                                      </motion.span>
                                    ) : isCurrent && stepPhase === 'verifying' ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                      <StepIcon icon={step.icon} className="h-3.5 w-3.5" />
                                    )}
                                  </span>

                                  <div className="min-w-0">
                                    <p className="font-mono-code text-xs sm:text-[13px] font-medium text-[#F3F4F6] leading-snug">
                                      {isFuture ? (
                                        <span className="text-[#9CA3AF]">{step.subtitle}</span>
                                      ) : (
                                        <>
                                          <span>{displayText}</span>
                                          {isCurrent && stepPhase === 'typing' && (
                                            <span
                                              aria-hidden="true"
                                              className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-[#10B981] animate-kora-caret"
                                            />
                                          )}
                                        </>
                                      )}
                                    </p>

                                    {!isFuture && (
                                      <p className="mt-0.5 font-mono-code text-[11px] text-[#9CA3AF]">
                                        {step.subtitle}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  {isDone ? (
                                    <motion.span
                                      initial={{ opacity: 0, x: 6 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.2 }}
                                      className="font-mono-code text-xs font-semibold text-[#10B981]"
                                    >
                                      ✓ {step.statusDone}
                                    </motion.span>
                                  ) : isCurrent && stepPhase === 'verifying' ? (
                                    <span className="font-mono-code text-[11px] text-[#A7F3D0]">
                                      {t.hero.ide.verifying}
                                    </span>
                                  ) : isCurrent ? (
                                    <span className="font-mono-code text-[11px] text-[#9CA3AF]">
                                      {t.hero.ide.inProgress}
                                    </span>
                                  ) : (
                                    <span className="font-mono-code text-[11px] text-[#9CA3AF]/60">
                                      {t.hero.ide.queued}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Completion Summary Footer inside Editor */}
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-3.5 font-mono-code text-[11px]">
                      <span className={allCompleted ? 'text-[#10B981]' : 'text-[#9CA3AF]'}>
                        {allCompleted
                          ? t.hero.ide.footerCompleted
                          : t.hero.ide.footerRunning}
                      </span>
                      <span className="hidden sm:inline text-[#9CA3AF]/80">
                        {allCompleted ? t.hero.ide.totalTime : 'VS Code Runner'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature VS Code Bottom Status Bar */}
              <div className="flex items-center justify-between gap-4 bg-[#10B981] px-3.5 py-1.5 font-mono-code text-[11px] font-semibold text-[#0D1110]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <GitBranch className="h-3 w-3" />
                    <span>main</span>
                  </span>
                  <span className="hidden sm:inline opacity-60">·</span>
                  <span className="truncate">
                    {allCompleted
                      ? t.hero.ide.deploySuccessful
                      : `Task: ${activeStepData.folder}/${activeStepData.file}`}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Globe className="h-3 w-3" />
                    <span>KoraBase Cloud</span>
                  </span>
                </div>
            </div>
          </div>
        </motion.div>

        {/* Below Workbench: Description, Primary Actions & Factual Spec Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-10 max-w-3xl text-center"
        >
          <p className="mx-auto max-w-2xl text-[16px] leading-relaxed text-[#9CA3AF]">
            {t.hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openContact}
              onMouseEnter={() => soundEngine.playHover()}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#0D1110] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#34D399] active:scale-[0.98]"
            >
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href={routeToHash('projects')}
              onClick={(e) => {
                e.preventDefault();
                navigate('projects');
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#161C1A]/80 px-5 py-3 text-sm font-medium text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#10B981]/40 hover:bg-[#161C1A]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
            {t.hero.specs.map((spec) => (
              <div key={spec.title}>
                <p className="font-mono-code text-lg font-semibold text-[#F3F4F6]">
                  {spec.title}
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">{spec.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Full-width subtle animated capability marquee strip */}
      <div className="border-t border-white/[0.08] bg-[#161C1A]/75 backdrop-blur-sm py-4 overflow-hidden">
        <div className="flex w-max animate-kora-marquee items-center gap-10">
          {[...t.hero.ribbon, ...t.hero.ribbon].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-sm font-medium tracking-wide text-[#F3F4F6]">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#10B981]/60">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
