import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS, type NavSectionId } from '../data/designSystem';
import { WiseLogo } from './WiseBrand';

interface HeaderProps {
  activeSection: NavSectionId | null;
  onSelectSection: (section: NavSectionId | null) => void;
  onOpenSearch: () => void;
  onGoHome: () => void;
}

/**
 * Seamless Powder Sky (#99CDD8) top bar merged with the hero:
 * Wise wordmark left | 5 single-line nav links | Search magnifier right.
 */
export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
  onOpenSearch,
  onGoHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onSelectSection(activeSection === id ? null : id);
  };

  return (
    <header className="anim-nav-drop relative z-40 w-full bg-[#99CDD8]">
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[80px] md:gap-8 md:px-12 lg:px-14">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onGoHome();
          }}
          aria-label="Wise Design home"
          className="shrink-0 cursor-pointer rounded-sm py-1 transition-opacity duration-150 hover:opacity-75"
        >
          <WiseLogo color="#3c463d" className="h-[21px] w-auto md:h-[24px]" title="Wise" />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-expanded={isActive}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-[15px] tracking-[-0.008em] text-[#3c463d] transition-opacity duration-150 ${
                  isActive ? 'font-semibold opacity-100' : 'font-normal opacity-95 hover:opacity-100'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#3c463d] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search trigger + mobile menu button */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Wise Design"
            className="flex h-10 w-10 min-w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3c463d] transition-colors duration-150 hover:bg-[#3c463d]/10"
          >
            <Search className="h-[20px] w-[20px] shrink-0" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 min-w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3c463d] transition-colors duration-150 hover:bg-[#3c463d]/10 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 shrink-0" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5 shrink-0" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="anim-drawer-in border-t border-[#3c463d]/15 bg-[#99CDD8] px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-full px-4 text-left text-[16px] text-[#3c463d] transition-colors ${
                      isActive ? 'bg-[#657166] font-semibold text-[#FDE8D3]' : 'hover:bg-[#3c463d]/10'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
