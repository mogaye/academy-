/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { SECTION_THEMES } from './data/academyData';
import { LanguageProvider } from './i18n/LanguageContext';
import { useScrollNavigation } from './hooks/useMotion';
import { Header } from './components/Header';
import {
  ConceptSection,
  ExperienceSection,
  IdentitySection,
  SkillsSection,
  VisionSection,
  WorldSection,
} from './components/SectionsUpper';
import {
  AcademiesSection,
  BeginningSection,
  DiscoverySection,
  FreedomSection,
  FutureSection,
  PeopleSection,
} from './components/SectionsLower';
import { ConceptPreviewModal } from './components/ConceptPreviewModal';
import { ExplorePage } from './components/ExplorePage';

function AcademyApp() {
  const sectionIds = useMemo(() => SECTION_THEMES.map((s) => s.id), []);
  const { activeId, progressBarRef } = useScrollNavigation(sectionIds);
  const [activeConceptIndex, setActiveConceptIndex] = useState<number | null>(null);
  const [isExploreOpen, setIsExploreOpen] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.location.hash === '#explore' ||
        window.location.hash.startsWith('#explore/'))
  );

  useEffect(() => {
    const syncHash = () => {
      setIsExploreOpen(
        window.location.hash === '#explore' ||
          window.location.hash.startsWith('#explore/')
      );
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleOpenExplore = () => {
    window.location.hash = 'explore';
    setIsExploreOpen(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleCloseExplore = () => {
    if (
      window.location.hash === '#explore' ||
      window.location.hash.startsWith('#explore/')
    ) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setIsExploreOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isExploreOpen) {
    return <ExplorePage onBack={handleCloseExplore} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#F7F1E5] text-[#28332B]">
      <Header
        activeSectionId={activeId}
        progressBarRef={progressBarRef}
        onNavigate={handleNavigate}
        onOpenExplore={handleOpenExplore}
      />

      <main>
        <IdentitySection onScrollNext={() => handleNavigate('vision')} />
        <VisionSection />
        <WorldSection />
        <ConceptSection />
        <ExperienceSection />
        <SkillsSection />
        <FreedomSection />
        <PeopleSection />
        <AcademiesSection />
        <DiscoverySection onSelectConceptIndex={setActiveConceptIndex} />
        <FutureSection />
        <BeginningSection onNavigate={handleNavigate} />
      </main>

      <ConceptPreviewModal
        conceptIndex={activeConceptIndex}
        onClose={() => setActiveConceptIndex(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AcademyApp />
    </LanguageProvider>
  );
}
