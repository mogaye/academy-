import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { NAV_LINKS, PALETTE, SECTION_THEMES } from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES } from '../i18n/types';
import { AcademyLogo } from './AcademyBrand';

interface HeaderProps {
  activeSectionId: string;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onNavigate: (id: string) => void;
  onOpenExplore: () => void;
}

/**
 * Minimalist sticky navigation bar that adapts its surface and ink tone
 * cleanly to the active section's color room, with a hairline scroll-progress indicator
 * and a live multilingual switcher (no numeric count displayed in the UI).
 */
export const Header: React.FC<HeaderProps> = ({
  activeSectionId,
  progressBarRef,
  onNavigate,
  onOpenExplore,
}) => {
  const { lang, meta, t, setLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeTheme =
    SECTION_THEMES.find((item) => item.id === activeSectionId) ?? SECTION_THEMES[0];

  useEffect(() => {
    if (!langOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [langOpen]);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    setLangOpen(false);
    onNavigate(id);
  };

  return (
    <header
      data-dark-room={activeTheme.dark ? 'true' : 'false'}
      className="anim-nav-drop fixed left-0 right-0 top-0 z-50 w-full transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.ink,
        borderBottom: `1px solid ${activeTheme.ink}1A`,
      }}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-3 px-5 md:h-[74px] md:px-10 lg:px-14">
        {/* Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('identity')}
          aria-label="ACADEMY ELEVATE"
          className="shrink-0 cursor-pointer py-1 transition-opacity duration-150 hover:opacity-75"
          dir="ltr"
        >
          <AcademyLogo className="hidden text-[15px] sm:inline-flex md:text-[16px]" />
          <AcademyLogo compact className="inline-flex text-[18px] sm:hidden" />
        </button>

        {/* Desktop navigation links */}
        <nav aria-label={t.footer.navTitle} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSectionId === link.id ||
              (link.id === 'vision' &&
                (activeSectionId === 'world' ||
                  activeSectionId === 'concept' ||
                  activeSectionId === 'experience' ||
                  activeSectionId === 'skills' ||
                  activeSectionId === 'freedom' ||
                  activeSectionId === 'people')) ||
              (link.id === 'future' && activeSectionId === 'beginning');

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-[14px] tracking-[-0.01em] transition-opacity duration-200 ${
                  isActive ? 'font-semibold opacity-100' : 'font-normal opacity-80 hover:opacity-100'
                }`}
              >
                {t.nav[link.key]}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 start-0 h-[1.5px] w-full origin-left transition-transform duration-300 rtl:origin-right"
                  style={{
                    backgroundColor: activeTheme.ink,
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Language selector + Primary CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Clean globe + code dropdown (native names only, never writes count) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label={t.nav.languageAria}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 border px-2.5 text-[12px] font-semibold tracking-[0.04em] transition-opacity duration-150 hover:opacity-80"
              style={{
                borderColor: `${activeTheme.ink}38`,
                color: activeTheme.ink,
              }}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span dir="ltr">{meta.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.nav.languageAria}
                className="anim-drawer-in absolute end-0 top-[calc(100%+8px)] z-50 w-[184px] border py-1.5"
                style={{
                  backgroundColor: PALETTE.softParchment,
                  borderColor: `${PALETTE.deepPine}28`,
                  color: PALETTE.deepPine,
                }}
              >
                {LANGUAGES.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-start text-[13px] transition-colors ${
                        selected
                          ? 'bg-[#28332B] font-semibold text-[#F7F1E5]'
                          : 'hover:bg-[#E1D8BC]/65'
                      }`}
                    >
                      <span dir={item.dir}>{item.nativeName}</span>
                      {selected ? (
                        <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
                      ) : (
                        <span className="font-mono text-[10px] opacity-60" dir="ltr">
                          {item.shortLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setLangOpen(false);
              onOpenExplore();
            }}
            className="hidden h-[38px] cursor-pointer items-center gap-1.5 border px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition-colors duration-200 sm:inline-flex"
            style={{
              backgroundColor: activeTheme.dark ? PALETTE.softParchment : PALETTE.deepPine,
              color: activeTheme.dark ? PALETTE.deepPine : PALETTE.softParchment,
              borderColor: activeTheme.dark ? PALETTE.softParchment : PALETTE.deepPine,
            }}
          >
            <span>{t.nav.explore}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileOpen}
            className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center border transition-opacity duration-150 hover:opacity-75 lg:hidden"
            style={{ borderColor: `${activeTheme.ink}38`, color: activeTheme.ink }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline scroll-progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{ backgroundColor: `${activeTheme.ink}12` }}
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform rtl:origin-right"
          style={{
            backgroundColor: activeTheme.ink,
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Animated mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label={t.footer.navTitle}
          className="anim-drawer-in max-h-[calc(100svh-70px)] overflow-y-auto border-t px-6 py-6 lg:hidden"
          style={{
            backgroundColor: activeTheme.bg,
            borderColor: `${activeTheme.ink}20`,
            color: activeTheme.ink,
          }}
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="font-display flex w-full cursor-pointer items-center justify-between border-b py-3.5 text-start text-[22px] font-bold tracking-[-0.025em] transition-opacity hover:opacity-75"
                  style={{ borderColor: `${activeTheme.ink}18` }}
                >
                  <span>{t.nav[link.key]}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-65 rtl:-scale-x-100" />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setLangOpen(false);
                onOpenExplore();
              }}
              className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em]"
              style={{
                backgroundColor: activeTheme.dark ? PALETTE.softParchment : PALETTE.deepPine,
                color: activeTheme.dark ? PALETTE.deepPine : PALETTE.softParchment,
              }}
            >
              <span>{t.nav.explore}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
