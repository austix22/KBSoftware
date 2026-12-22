import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Gamepad2,
  Globe,
  Play,
  Smartphone,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter } from '../router/RouterContext';
import { soundEngine } from '../utils/soundEngine';

export function ProjectsSection() {
  const { t } = useLanguage();
  const { openContact } = useRouter();
  const projects = t.projects.items;

  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activeModal =
    activeModalId ? projects.find((p) => p.id === activeModalId) ?? null : null;

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playClick();
        setActiveModalId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal]);

  const openProject = (id: string) => {
    soundEngine.playClick();
    setActiveModalId(id);
  };

  const closeProject = () => {
    soundEngine.playClick();
    setActiveModalId(null);
  };

  return (
    <section
      id="proyectos"
      className="border-b border-white/[0.08] bg-[#111614]/65 backdrop-blur-[2px] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981]">{t.projects.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              {t.projects.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF]">
            {t.projects.subheading}
          </p>
        </div>

        {/* Projects Showcase Stack */}
        <div className="mt-14 space-y-10">
          {projects.map((project, idx) => {
            const isFeaturedFirst = idx === 0;
            const imgBroken = brokenImages[project.id];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-[#161C1A] transition-colors duration-200 hover:border-[#10B981]/35"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Project Visual */}
                  <div
                    className={`relative overflow-hidden bg-[#0D1110] aspect-[16/10] lg:aspect-auto ${
                      isFeaturedFirst ? 'lg:col-span-7' : 'lg:col-span-6 lg:order-2'
                    }`}
                  >
                    {!imgBroken ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#161C1A] to-[#0D1110] p-8 text-center">
                        {isFeaturedFirst ? (
                          <Gamepad2 className="h-12 w-12 text-[#10B981]" />
                        ) : (
                          <Globe className="h-12 w-12 text-[#A7F3D0]" />
                        )}
                        <p className="mt-4 font-display text-xl font-semibold text-[#F3F4F6]">
                          {project.name}
                        </p>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1110]/70 via-transparent to-transparent"
                    />
                  </div>

                  {/* Project Copy & Actions */}
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-9 lg:p-10 ${
                      isFeaturedFirst ? 'lg:col-span-5' : 'lg:col-span-6 lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#9CA3AF]">
                        <span className="font-mono-code font-semibold text-[#10B981]">
                          {t.projects.projectPrefix} {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
                        {project.name}
                      </h3>

                      <p className="mt-2 font-mono-code text-xs text-[#A7F3D0]">
                        {project.availability}
                      </p>

                      <p className="mt-5 text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                        {project.shortDesc}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                        {project.highlights.slice(0, 3).map((item, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F3F4F6]/90 sm:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <p className="mb-5 font-mono-code text-[11px] text-[#9CA3AF]">
                        {project.stack}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.links.map((link) => {
                          const isExternal = link.href.startsWith('http');
                          return (
                            <a
                              key={link.label}
                              href={isExternal ? link.href : '#contact'}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noopener noreferrer' : undefined}
                              onClick={(e) => {
                                if (!isExternal) {
                                  e.preventDefault();
                                  openContact();
                                } else {
                                  soundEngine.playClick();
                                }
                              }}
                              onMouseEnter={() => soundEngine.playHover()}
                              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 sm:text-sm ${
                                link.primary
                                  ? 'bg-[#10B981] text-[#0D1110] hover:bg-[#34D399]'
                                  : 'border border-white/12 bg-[#0D1110]/70 text-[#F3F4F6] hover:border-[#10B981]/45 hover:bg-[#0D1110]'
                              }`}
                            >
                              {link.kind === 'playstore' ? (
                                <Play className="h-3.5 w-3.5 fill-current" />
                              ) : (
                                <Globe className="h-3.5 w-3.5" />
                              )}
                              <span>{link.label}</span>
                              {isExternal && <ArrowUpRight className="h-3.5 w-3.5" />}
                            </a>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => openProject(project.id)}
                          onMouseEnter={() => soundEngine.playHover()}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium text-[#A7F3D0] whitespace-nowrap transition-colors hover:text-[#F3F4F6] sm:text-sm"
                        >
                          <span>{t.projects.techDetailsBtn}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Accessible Project Detail Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeProject}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#161C1A] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D1110]">
                {!brokenImages[activeModal.id] ? (
                  <img
                    src={activeModal.image}
                    alt={activeModal.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Smartphone className="h-12 w-12 text-[#10B981]" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={closeProject}
                  aria-label={t.projects.closeModalLabel}
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-[#F3F4F6] backdrop-blur-md transition-colors hover:bg-black/90"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono-code text-xs text-[#10B981]">
                  {t.projects.projectPrefix} {activeModal.index} · {activeModal.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl"
                >
                  {activeModal.name}
                </h3>
                <p className="mt-1.5 font-mono-code text-xs text-[#A7F3D0]">
                  {activeModal.availability}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                  {activeModal.fullDesc}
                </p>

                <div className="mt-6 border-t border-white/[0.08] pt-6">
                  <p className="text-xs font-semibold text-[#F3F4F6]">
                    {t.projects.modalFeaturesTitle}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeModal.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#F3F4F6]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <span className="font-mono-code text-xs text-[#9CA3AF]">
                    {activeModal.stack}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    {activeModal.links.map((link) => {
                      const isExternal = link.href.startsWith('http');
                      return (
                        <a
                          key={link.label}
                          href={isExternal ? link.href : '#contact'}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          onClick={(e) => {
                            if (!isExternal) {
                              e.preventDefault();
                              setActiveModalId(null);
                              openContact();
                            } else {
                              soundEngine.playClick();
                            }
                          }}
                          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                            link.primary
                              ? 'bg-[#10B981] text-[#0D1110] hover:bg-[#34D399]'
                              : 'border border-white/15 text-[#F3F4F6] hover:bg-white/[0.06]'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isExternal && <ArrowUpRight className="h-4 w-4" />}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
