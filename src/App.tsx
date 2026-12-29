import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { CrystalBackground } from './components/CrystalBackground';
import { DrifterScrollCompanion } from './components/DrifterScrollCompanion';
import { Footer } from './components/Footer';
import { EDITORIAL_EASE, MOTION_DURATION } from './components/motion/motionConfig';
import { MotionProvider } from './components/motion/ScrollReveal';
import { Navbar, PageRoute } from './components/Navbar';
import { PROJECTS, ProjectCategory } from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { CharacterSheetPage } from './pages/CharacterSheetPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { SelectedWorkPage } from './pages/SelectedWorkPage';

function parseHash(): { route: PageRoute; slug: string | null; category?: ProjectCategory } {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home' || hash === 'top') return { route: 'home', slug: null };
  if (hash === 'work') return { route: 'work', slug: null, category: 'All' };
  if (hash === 'work/social-media-creatives') {
    return { route: 'work', slug: null, category: 'Social Media Creatives' };
  }
  if (hash === 'work/video-editing-motion-graphics') {
    return { route: 'work', slug: null, category: 'Video Editing & Motion Graphics' };
  }
  if (hash === 'about') return { route: 'about', slug: null };
  if (hash === 'contact') return { route: 'contact', slug: null };
  if (hash === 'drifter') return { route: 'drifter', slug: null };
  if (hash.startsWith('work/')) {
    const slug = hash.slice(5);
    if (PROJECTS.some((p) => p.slug === slug)) {
      return { route: 'project', slug };
    }
    return { route: 'work', slug: null, category: 'All' };
  }
  return { route: 'home', slug: null };
}

export default function App() {
  const initial = useMemo(() => parseHash(), []);
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initial.slug || PROJECTS[0].slug
  );
  const [workCategory, setWorkCategory] = useState<ProjectCategory>(
    initial.category || 'All'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [forceReducedMotion, setForceReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setRoute(parsed.route);
      if (parsed.slug) setSelectedSlug(parsed.slug);
      if (parsed.category) setWorkCategory(parsed.category);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: PageRoute) => {
      if (nextRoute === 'work') {
        setWorkCategory('All');
      }
      if (nextRoute === route && nextRoute !== 'project') {
        window.scrollTo({ top: 0, behavior: forceReducedMotion ? 'auto' : 'smooth' });
        return;
      }
      setRoute(nextRoute);
      window.location.hash = nextRoute;
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [route, forceReducedMotion]
  );

  const handleOpenCategory = useCallback((category: ProjectCategory) => {
    setWorkCategory(category);
    setRoute('work');
    window.location.hash =
      category === 'Social Media Creatives'
        ? 'work/social-media-creatives'
        : category === 'Video Editing & Motion Graphics'
          ? 'work/video-editing-motion-graphics'
          : 'work';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectProject = useCallback((slug: string) => {
    setSelectedSlug(slug);
    setRoute('project');
    window.location.hash = `work/${slug}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.slug === selectedSlug) || PROJECTS[0],
    [selectedSlug]
  );

  const pageKey = route === 'project' ? `project-${activeProject.slug}` : route;

  return (
    <MotionProvider forceReducedMotion={forceReducedMotion}>
      <div className="relative min-h-screen flex flex-col bg-surface text-on-surface font-body">
        <CrystalBackground
          currentRoute={route}
          forceReducedMotion={forceReducedMotion}
        />

        <Navbar
          currentRoute={route}
          onNavigate={handleNavigate}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <main id="top" className="relative z-10 flex-1">
          <motion.div
            key={pageKey}
            initial={forceReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.page, ease: EDITORIAL_EASE }}
          >
            {route === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onSelectProject={handleSelectProject}
                onOpenCategory={handleOpenCategory}
                forceReducedMotion={forceReducedMotion}
              />
            )}
            {route === 'work' && (
              <SelectedWorkPage
                onSelectProject={handleSelectProject}
                selectedCategory={workCategory}
                onCategoryChange={handleOpenCategory}
                forceReducedMotion={forceReducedMotion}
              />
            )}
            {route === 'project' && (
              <ProjectDetailPage
                project={activeProject}
                onBack={() =>
                  activeProject.category === 'Social Media Creatives'
                    ? handleOpenCategory('Social Media Creatives')
                    : activeProject.category === 'Video Editing & Motion Graphics'
                      ? handleOpenCategory('Video Editing & Motion Graphics')
                      : handleNavigate('work')
                }
                onSelectProject={handleSelectProject}
              />
            )}
            {route === 'about' && <AboutPage />}
            {route === 'contact' && (
              <ContactPage forceReducedMotion={forceReducedMotion} />
            )}
            {route === 'drifter' && (
              <CharacterSheetPage
                onNavigate={handleNavigate}
                forceReducedMotion={forceReducedMotion}
                onToggleReducedMotion={() => setForceReducedMotion((v) => !v)}
              />
            )}
          </motion.div>
        </main>

        <Footer onNavigate={handleNavigate} />

        {/* Fixed Bottom-Right Drifter Scroll Companion */}
        <DrifterScrollCompanion
          currentRoute={route}
          onNavigate={handleNavigate}
          forceReducedMotion={forceReducedMotion}
        />
      </div>
    </MotionProvider>
  );
}
