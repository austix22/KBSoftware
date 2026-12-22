import { ArrowUpRight, Layers, Smartphone, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter, routeToHash, type PageRoute } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

export function HomeExploreStrip() {
  const { t } = useLanguage();
  const { navigate, openContact } = useRouter();

  const handleGo = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <section className="border-b border-white/[0.08] py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#10B981]">
              {t.nav.exploreSection}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              {t.engineering.heading}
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

        {/* 2 Dedicated Deep-Dive Cards (Android Engineering & System Architecture) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Dedicated Android Engineering Page */}
          <motion.a
            href={routeToHash('android')}
            onClick={(e) => handleGo(e, 'android')}
            onMouseEnter={() => soundEngine.playHover()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/50"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]" />
              </div>

              <span className="mt-5 block font-mono-code text-xs text-[#10B981]">
                01 · {t.nav.android}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#F3F4F6]">
                {t.android.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {t.android.imageCaption}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono-code text-xs text-[#9CA3AF]">
              <span>Kotlin · Jetpack Compose · Play Store</span>
              <span className="text-[#10B981]">120 Hz</span>
            </div>
          </motion.a>

          {/* Card 2: Dedicated Services & Architecture Topology Page */}
          <motion.a
            href={routeToHash('services')}
            onClick={(e) => handleGo(e, 'services')}
            onMouseEnter={() => soundEngine.playHover()}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#161C1A] p-7 transition-colors duration-200 hover:border-[#10B981]/50"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A7F3D0]/12 text-[#A7F3D0]">
                  <Layers className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]" />
              </div>

              <span className="mt-5 block font-mono-code text-xs text-[#A7F3D0]">
                02 · {t.nav.architecture}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#F3F4F6]">
                {t.engineering.eyebrow}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {t.services.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono-code text-xs text-[#9CA3AF]">
              <span>UI → API → Database → Cloud</span>
              <span className="text-[#A7F3D0]">Live</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
