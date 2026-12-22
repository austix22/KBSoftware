import { useState } from 'react';
import { ArrowUpRight, FolderKanban, Layers, Smartphone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash, type PageRoute } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

export function HomeExploreStrip() {
  const { t } = useLanguage();
  const { navigate, openContact } = useRouter();
  const [imgFailed, setImgFailed] = useState(false);

  const featuredProject = t.projects.items[0];
  const secondProject = t.projects.items[1];

  const handleGo = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#10B981]">
              {t.nav.exploreSection}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              {t.projects.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={openContact}
            onMouseEnter={() => soundEngine.playHover()}
            className="inline-flex items-center gap-2 font-mono-code text-xs font-medium text-[#A7F3D0] transition-colors hover:text-[#10B981] whitespace-nowrap"
          >
            <Mail className="h-3.5 w-3.5 text-[#10B981]" />
            <span>KoraBase.dev@gmail.com</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3 Distinct Destination Cards leading to dedicated pages */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Dedicated Projects Page Preview */}
          <motion.a
            href={routeToHash('projects')}
            onClick={(e) => handleGo(e, 'projects')}
            onMouseEnter={() => soundEngine.playHover()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#161C1A] transition-colors duration-200 hover:border-[#10B981]/50 lg:col-span-6"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D1110]">
              {!imgFailed && featuredProject ? (
                <img
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161C1A] to-[#0D1110]">
                  <FolderKanban className="h-10 w-10 text-[#10B981]" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161C1A] via-[#161C1A]/20 to-transparent"
              />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold text-[#A7F3D0]">
                  {featuredProject?.name} · {secondProject?.name}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-code text-xs text-[#10B981]">
                    01 · {t.nav.projects}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]" />
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F3F4F6]">
                  {t.projects.eyebrow}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {t.projects.subheading}
                </p>
              </div>
            </div>
          </motion.a>

          {/* Card 2: Dedicated Android Engineering Page */}
          <motion.a
            href={routeToHash('android')}
            onClick={(e) => handleGo(e, 'android')}
            onMouseEnter={() => soundEngine.playHover()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#161C1A] p-6 transition-colors duration-200 hover:border-[#10B981]/50 lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]" />
              </div>

              <span className="mt-5 block font-mono-code text-xs text-[#10B981]">
                02 · {t.nav.android}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F3F4F6]">
                {t.android.eyebrow}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {t.android.imageCaption}
              </p>
            </div>

            {/* Animated 60fps Frame Cadence Mini Visualizer */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0D1110] p-3.5">
              <div className="flex items-center justify-between font-mono-code text-[10px] text-[#9CA3AF]">
                <span>Kotlin · Compose</span>
                <span className="text-[#10B981]">60 / 120 fps</span>
              </div>
              <div className="mt-2.5 flex items-end gap-1.5 h-8">
                {[0.55, 0.85, 0.65, 1, 0.72, 0.9, 0.6, 0.88].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      scaleY: [h * 0.65, h, h * 0.7],
                      opacity: [0.45, 1, 0.55],
                    }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      delay: i * 0.14,
                      ease: 'easeInOut',
                    }}
                    style={{ originY: 1 }}
                    className="h-full flex-1 rounded-sm bg-gradient-to-t from-[#10B981] to-[#A7F3D0]"
                  />
                ))}
              </div>
            </div>
          </motion.a>

          {/* Card 3: Dedicated Services & Architecture Topology Page */}
          <motion.a
            href={routeToHash('services')}
            onClick={(e) => handleGo(e, 'services')}
            onMouseEnter={() => soundEngine.playHover()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#161C1A] p-6 transition-colors duration-200 hover:border-[#10B981]/50 lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Layers className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]" />
              </div>

              <span className="mt-5 block font-mono-code text-xs text-[#A7F3D0]">
                03 · {t.nav.architecture}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#F3F4F6]">
                {t.engineering.eyebrow}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {t.engineering.heading}
              </p>
            </div>

            {/* Animated 4-node System Topology Mini Pulse */}
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0D1110] p-3.5">
              <svg viewBox="0 0 200 44" className="h-10 w-full" aria-hidden="true">
                <line
                  x1="20"
                  y1="22"
                  x2="180"
                  y2="22"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cy="22"
                  r="3.2"
                  fill="#10B981"
                  animate={{ cx: [20, 180] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                {[20, 74, 128, 180].map((cx, i) => (
                  <g key={cx}>
                    <circle
                      cx={cx}
                      cy="22"
                      r="6"
                      fill="#161C1A"
                      stroke={i % 2 === 0 ? '#10B981' : '#A7F3D0'}
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={cx}
                      cy="22"
                      r="2"
                      fill={i % 2 === 0 ? '#10B981' : '#A7F3D0'}
                    />
                  </g>
                ))}
              </svg>
              <p className="mt-1 font-mono-code text-[10px] text-[#9CA3AF]">
                UI → API → Data → Cloud
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
