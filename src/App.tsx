import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { LanguageProvider } from './i18n/LanguageContext';
import { RouterProvider, useRouter } from './router/RouterContext';
import { AnimatedDotGridBg } from './components/AnimatedDotGridBg';
import { Navbar } from './components/Navbar';
import { HeroIDE } from './components/HeroIDE';
import { ServicesSection } from './components/ServicesSection';
import { EngineeringFlow } from './components/EngineeringFlow';
import { AndroidSection } from './components/AndroidSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HomeExploreStrip } from './components/HomeExploreStrip';
import { ContactModal, SiteFooter } from './components/ContactFooter';

function AppPages() {
  const { route, isContactOpen, closeContact } = useRouter();

  return (
    <div className="relative flex min-h-screen flex-col text-[#F3F4F6]">
      <AnimatedDotGridBg />
      <div className="relative z-10 flex flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === 'home' && (
                <>
                  <HeroIDE />
                  <ServicesSection />
                  <ProjectsSection />
                  <HomeExploreStrip />
                </>
              )}

              {route === 'services' && (
                <>
                  <ServicesSection />
                  <EngineeringFlow />
                </>
              )}

              {route === 'android' && <AndroidSection />}

              {route === 'projects' && <ProjectsSection />}
            </motion.div>
          </AnimatePresence>
        </main>
        <SiteFooter />
      </div>

      {/* On-demand Contact Window ("What would you like to build?") */}
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <MotionConfig reducedMotion="user">
          <AppPages />
        </MotionConfig>
      </RouterProvider>
    </LanguageProvider>
  );
}
