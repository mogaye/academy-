/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { type NavSectionId } from './data/designSystem';
import { Header } from './components/Header';
import {
  BottomSplitSection,
  CardShowcaseSection,
  DifferentlySection,
  HeroSection,
  LogoColorRoomSection,
  MultilingualSection,
  RealFastSection,
  RealToRioSection,
} from './components/HomeSections';
import { SectionDrawer } from './components/SectionDrawer';
import { SearchModal } from './components/SearchModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleJumpToAnchor = (anchor: string) => {
    const target = document.getElementById(anchor);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGoHome = () => {
    setActiveSection(null);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#3c463d]">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onOpenSearch={() => setSearchOpen(true)}
        onGoHome={handleGoHome}
      />

      <main>
        <HeroSection />
        <MultilingualSection />
        <CardShowcaseSection />
        <LogoColorRoomSection />
        <RealToRioSection />
        <RealFastSection />
        <DifferentlySection />
        <BottomSplitSection />
      </main>

      <SectionDrawer
        section={activeSection}
        onClose={() => setActiveSection(null)}
        onJumpToAnchor={handleJumpToAnchor}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectSection={(sec) => setActiveSection(sec)}
        onJumpToAnchor={handleJumpToAnchor}
      />
    </div>
  );
}
