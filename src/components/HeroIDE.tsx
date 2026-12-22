import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Blocks,
  Check,
  ChevronDown,
  FileCode2,
  Files,
  GitBranch,
  Globe,
  Search,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

type TokenKind = 'heading' | 'accent' | 'text' | 'detail';

interface SheetToken {
  text: string;
  kind: TokenKind;
}

interface SheetLine {
  lineNum: number;
  stageIdx: number; // -1 for header/blank, 0..3 for stages
  isStagePrimary?: boolean;
  isStageEnd?: boolean;
  isBlank?: boolean;
  tokens: SheetToken[];
}

const TOKEN_COLORS: Record<TokenKind, string> = {
  heading: 'text-[#10B981] font-semibold',
  accent: 'text-[#A7F3D0] font-medium',
  text: 'text-[#F3F4F6]',
  detail: 'text-[#9CA3AF]',
};

function renderSlicedTokens(tokens: SheetToken[], maxChars: number) {
  let remaining = maxChars;
  return tokens.map((tok, idx) => {
    if (remaining <= 0) return null;
    const slice = tok.text.slice(0, remaining);
    remaining -= slice.length;
    return (
      <span key={idx} className={TOKEN_COLORS[tok.kind]}>
        {slice}
      </span>
    );
  });
}

function lineLength(line: SheetLine): number {
  return line.tokens.reduce((acc, tok) => acc + tok.text.length, 0);
}

/**
 * Gives the leading word a subtle mint code-sheet tint while keeping the
 * full sentence plain, clean, and free of symbols like // or brackets.
 */
function tokenizePlainLine(sentence: string): SheetToken[] {
  const firstSpace = sentence.indexOf(' ');
  if (firstSpace === -1) {
    return [{ text: sentence, kind: 'text' }];
  }
  return [
    { text: sentence.slice(0, firstSpace), kind: 'accent' },
    { text: sentence.slice(firstSpace), kind: 'text' },
  ];
}

export function HeroIDE() {
  const { lang, t } = useLanguage();
  const { navigate, openContact } = useRouter();
  const steps = t.hero.ide.steps;

  const sheetLines: SheetLine[] = useMemo(() => {
    const lines: SheetLine[] = [
      {
        lineNum: 1,
        stageIdx: -1,
        tokens: [{ text: t.hero.ide.buildingTitle, kind: 'heading' }],
      },
      { lineNum: 2, stageIdx: -1, isBlank: true, tokens: [] },
    ];

    let num = 3;
    steps.forEach((step, idx) => {
      lines.push({
        lineNum: num++,
        stageIdx: idx,
        isStagePrimary: true,
        tokens: tokenizePlainLine(step.typedText),
      });
      lines.push({
        lineNum: num++,
        stageIdx: idx,
        isStageEnd: true,
        tokens: [{ text: `  ${step.subtitle}`, kind: 'detail' }],
      });
      if (idx < steps.length - 1) {
        lines.push({
          lineNum: num++,
          stageIdx: idx,
          isBlank: true,
          tokens: [],
        });
      }
    });

    return lines;
  }, [steps, t.hero.ide.buildingTitle]);

  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [typedChars, setTypedChars] = useState<number>(0);
  const [completedStages, setCompletedStages] = useState<number>(0);
  const [isDoneAll, setIsDoneAll] = useState<boolean>(false);
  const [activeActivity, setActiveActivity] = useState<
    'explorer' | 'search' | 'git' | 'cloud'
  >('explorer');

  // Single-run left-to-right typewriter engine (stays static when done)
  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => resolve(), ms);
        timeouts.push(id);
      });

    const runTyping = async () => {
      setActiveLineIdx(0);
      setTypedChars(0);
      setCompletedStages(0);
      setIsDoneAll(false);

      for (let i = 0; i < sheetLines.length; i++) {
        if (cancelled) return;
        const line = sheetLines[i];
        setActiveLineIdx(i);
        setTypedChars(0);

        if (line.isBlank) {
          await wait(110);
          continue;
        }

        const fullText = line.tokens.map((tok) => tok.text).join('');
        const totalLen = fullText.length;
        const speedMs = line.tokens[0]?.kind === 'detail' ? 16 : 26;

        for (let c = 1; c <= totalLen; c++) {
          if (cancelled) return;
          setTypedChars(c);
          const ch = fullText[c - 1];
          if (ch === ' ') {
            soundEngine.playKeystroke(true);
          } else if (c % 3 === 1) {
            soundEngine.playKeystroke(false);
          }
          await wait(speedMs);
        }

        if (line.isStageEnd && line.stageIdx >= 0) {
          await wait(300);
          if (cancelled) return;
          setCompletedStages(line.stageIdx + 1);
          soundEngine.playStepCheck();
          await wait(240);
        } else {
          await wait(120);
        }
      }

      if (cancelled) return;
      setActiveLineIdx(sheetLines.length);
      setIsDoneAll(true);
      soundEngine.playBuildSuccess();
    };

    runTyping();

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [lang, sheetLines]);

  const currentLine = sheetLines[Math.min(activeLineIdx, sheetLines.length - 1)];
  const currentStageIdx = isDoneAll
    ? steps.length - 1
    : Math.max(0, currentLine?.stageIdx ?? 0);
  const activeStepData = steps[Math.min(currentStageIdx, steps.length - 1)];
  const progressPercent = (completedStages / steps.length) * 100;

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

        {/* Primary Focal Module: Visual Studio Code–Styled Sheet with Readable Stages */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 w-full max-w-[960px]"
        >
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.11] bg-[#161C1A] shadow-[0_28px_90px_-24px_rgba(0,0,0,0.88)]">
            {/* VS Code Main Body: Activity Bar + Explorer Sidebar + Code-Styled Sheet */}
            <div className="flex flex-1 min-h-[415px]">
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
                    const isDone = isDoneAll || idx < completedStages;
                    const isCurrent =
                      !isDoneAll && currentLine?.stageIdx === idx && !isDone;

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
                          <FileCode2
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
                    Global Edge
                  </p>
                </div>
              </aside>

              {/* Right Side: Code-Sheet Styled Editor Canvas */}
              <div className="flex flex-1 flex-col bg-[#141A18] min-w-0">
                {/* Editor Tab Strip + Slim Progress Edge */}
                <div className="relative flex items-center justify-between border-b border-white/[0.06] bg-[#111614]">
                  <div className="flex items-center">
                    <div className="relative flex items-center gap-2 border-r border-white/[0.06] bg-[#141A18] px-4 py-2.5 text-xs font-medium text-[#F3F4F6]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[2px] bg-[#10B981]"
                      />
                      <FileCode2 className="h-3.5 w-3.5 text-[#10B981]" />
                      <span className="font-mono-code">{t.hero.ide.workspaceLabel}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 px-4 font-mono-code text-[11px]">
                    <span className="text-[#9CA3AF]">
                      {completedStages}/{steps.length} {t.hero.ide.stagesLabel}
                    </span>
                    <span
                      className={`font-semibold ${
                        isDoneAll ? 'text-[#10B981]' : 'text-[#A7F3D0]'
                      }`}
                    >
                      {Math.round(progressPercent)}%
                    </span>
                  </div>

                  {/* Subtle progress track under editor tab */}
                  <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]">
                    <motion.div
                      className="h-full bg-[#10B981]"
                      animate={{
                        width: `${isDoneAll ? 100 : Math.max(4, progressPercent)}%`,
                      }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                {/* Live Typewriter Code-Sheet Canvas with Original Readable Texts */}
                <div className="flex flex-1 flex-col justify-between overflow-x-auto py-4">
                  <div className="min-h-[312px] font-mono-code text-[12px] sm:text-[13px] leading-[1.78]">
                    {sheetLines.map((line, idx) => {
                      const isFuture = !isDoneAll && idx > activeLineIdx;
                      if (isFuture) return null;

                      const isCurrent = !isDoneAll && idx === activeLineIdx;
                      const isPast = isDoneAll || idx < activeLineIdx;

                      if (isCurrent && !line.isBlank && typedChars === 0) {
                        return null;
                      }

                      const totalLen = lineLength(line);
                      const visibleChars = isPast ? totalLen : typedChars;
                      const stageDone =
                        line.isStagePrimary &&
                        line.stageIdx >= 0 &&
                        (isDoneAll || completedStages > line.stageIdx);

                      return (
                        <div
                          key={`${lang}-sheet-${line.lineNum}`}
                          className={`flex items-baseline gap-4 px-4 sm:px-5 transition-colors ${
                            isCurrent && !line.isBlank
                              ? 'bg-[#10B981]/[0.07]'
                              : ''
                          }`}
                        >
                          {/* Line number gutter */}
                          <span
                            aria-hidden="true"
                            className={`w-5 shrink-0 select-none text-right text-[11px] ${
                              isCurrent ? 'text-[#10B981]' : 'text-[#9CA3AF]/40'
                            }`}
                          >
                            {line.lineNum}
                          </span>

                          {/* Clean readable line in VS Code sheet style */}
                          {line.isBlank ? (
                            <span className="select-none">&nbsp;</span>
                          ) : (
                            <div className="flex flex-1 items-baseline justify-between gap-4 whitespace-pre">
                              <span>
                                {renderSlicedTokens(line.tokens, visibleChars)}
                                {isCurrent && (
                                  <span
                                    aria-hidden="true"
                                    className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-[#10B981] animate-kora-caret"
                                  />
                                )}
                              </span>

                              {stageDone && (
                                <motion.span
                                  initial={{ opacity: 0, x: 4 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="shrink-0 text-[11px] font-semibold text-[#10B981]"
                                >
                                  ✓ {steps[line.stageIdx]?.statusDone ?? 'Successful'}
                                </motion.span>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Subtle Output Footer Bar inside Editor */}
                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.06] px-5 pt-3 font-mono-code text-[11px]">
                    <span className={isDoneAll ? 'text-[#10B981]' : 'text-[#9CA3AF]'}>
                      {isDoneAll
                        ? t.hero.ide.footerCompleted
                        : t.hero.ide.footerRunning}
                    </span>
                    <span className="hidden sm:inline text-[#9CA3AF]/80">
                      {isDoneAll ? t.hero.ide.totalTime : 'KoraBase Runner'}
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
                  {isDoneAll
                    ? t.hero.ide.deploySuccessful
                    : `${activeStepData.folder}/${activeStepData.file}`}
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

        {/* Below Workbench: Concise Value Proposition & Primary Actions */}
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
        </motion.div>
      </div>
    </section>
  );
}
