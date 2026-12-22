import { useState } from 'react';
import { ArrowRight, Gamepad2, Layers, Smartphone, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

export function AndroidSection() {
  const { t } = useLanguage();
  const { navigate, openContact } = useRouter();
  const pillars = t.android.pillars;
  const miniTiles = t.android.miniTiles;

  const [activePillar, setActivePillar] = useState<string>('kotlin');
  const [focusedTile, setFocusedTile] = useState<string>('t1');
  const [imgFailed, setImgFailed] = useState<boolean>(false);

  const selectedPillar =
    pillars.find((p) => p.id === activePillar) ?? pillars[0];

  return (
    <section id="android" className="border-b border-white/[0.08] py-16 md:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
          
          {/* Left: Hardware visual + Interactive Android Mini-Focus Lab */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#161C1A] w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/3]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/android_engineering_studio_1797950212799.jpg"
                  alt={t.android.heading}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161C1A] via-[#0D1110] to-[#111A17] p-8 text-center">
                  <Smartphone className="h-12 w-12 text-[#10B981]" />
                  <p className="mt-4 font-display text-base md:text-lg font-semibold text-[#F3F4F6]">
                    {t.android.eyebrow}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1110]/92 via-[#0D1110]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="font-mono-code text-[10px] sm:text-xs text-[#A7F3D0]">
                  Android SDK · Kotlin · Jetpack Compose · Google Play
                </p>
                <p className="mt-1.5 font-display text-sm sm:text-lg font-semibold text-[#F3F4F6]">
                  {t.android.imageCaption}
                </p>
              </div>
            </div>

            {/* Interactive Android Focus-Grid Micro-Demo */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#161C1A] p-4 sm:p-5 w-full">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#F3F4F6]">
                  <Gamepad2 className="h-4 w-4 text-[#10B981] shrink-0" />
                  <span className="truncate">{t.android.focusSimTitle}</span>
                </div>
                <span className="font-mono-code text-[10px] sm:text-[11px] text-[#9CA3AF]">
                  {t.android.focusSimHint}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {miniTiles.map((tile) => {
                  const active = focusedTile === tile.id;
                  return (
                    <motion.button
                      key={tile.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        soundEngine.playTab();
                        setFocusedTile(tile.id);
                      }}
                      onMouseEnter={() => soundEngine.playHover()}
                      className={`relative rounded-xl border p-2.5 sm:p-3 text-left transition-all duration-150 ${
                        active
                          ? 'border-[#10B981]/60 bg-[#10B981]/12'
                          : 'border-white/[0.06] bg-[#0D1110] hover:border-white/15'
                      }`}
                    >
                      <span
                        className="block h-1.5 w-6 sm:w-8 rounded-full"
                        style={{ backgroundColor: tile.accent }}
                        aria-hidden="true"
                      />
                      <p className="mt-2 sm:mt-3 font-display text-xs sm:text-sm font-semibold text-[#F3F4F6] truncate">
                        {tile.label}
                      </p>
                      <p className="mt-0.5 font-mono-code text-[10px] sm:text-[11px] text-[#9CA3AF] truncate">
                        {tile.count}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Android Expertise + Interactive Pillar Selector */}
          <div className="flex flex-col justify-center lg:col-span-6 w-full">
            <p className="text-xs sm:text-sm font-medium text-[#10B981]">{t.android.eyebrow}</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F3F4F6]">
              {t.android.heading}
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-[#9CA3AF]">
              {t.android.description}
            </p>

            <div className="mt-6 sm:mt-8 space-y-3 w-full">
              {pillars.map((pillar, idx) => {
                const isSelected = activePillar === pillar.id;
                const IconComp = idx === 0 ? Layers : idx === 1 ? Zap : Smartphone;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActivePillar(pillar.id);
                    }}
                    onMouseEnter={() => soundEngine.playHover()}
                    className={`w-full rounded-xl border p-4 sm:p-5 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#10B981]/60 bg-[#1B2521]'
                        : 'border-white/[0.08] bg-[#161C1A] hover:border-[#10B981]/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <span
                          className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg ${
                            isSelected
                              ? 'bg-[#10B981]/20 text-[#10B981]'
                              : 'bg-white/[0.05] text-[#9CA3AF]'
                          }`}
                        >
                          <IconComp className="h-4 w-4" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-sm sm:text-base font-semibold text-[#F3F4F6] truncate">
                            {pillar.title}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-[#9CA3AF] truncate">{pillar.subtitle}</p>
                        </div>
                      </div>
                      <span className="hidden sm:inline font-mono-code text-[11px] text-[#A7F3D0] whitespace-nowrap mt-1 sm:mt-0">
                        {pillar.metric}
                      </span>
                    </div>

                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 sm:mt-4 border-t border-white/[0.07] pt-3 sm:pt-4"
                      >
                        <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
                          {pillar.description}
                        </p>
                        <div className="mt-3 w-full overflow-x-auto rounded-lg bg-[#0D1110] p-3 font-mono-code text-[10px] sm:text-xs text-[#A7F3D0]">
                          <pre className="whitespace-pre-wrap sm:whitespace-pre break-words sm:break-normal">{pillar.codeSnippet}</pre>
                        </div>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/[0.08] pt-5 w-full">
              <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                <span>{t.android.currentFocusLabel}</span>
                <span className="font-mono-code text-[#A7F3D0]">{selectedPillar.metric}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <a
                  href={routeToHash('projects')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('projects');
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#161C1A] px-3.5 py-3 sm:py-2 text-xs font-medium text-[#F3F4F6] transition-colors hover:border-[#10B981]/45"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#10B981]" />
                </a>
                <button
                  type="button"
                  onClick={openContact}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="flex-1 sm:flex-none justify-center inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-3 sm:py-2 text-xs font-semibold text-[#0D1110] transition-colors hover:bg-[#34D399]"
                >
                  <span>{t.nav.cta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
