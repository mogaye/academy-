import React, { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import {
  COLOR_TOKENS,
  NAV_ITEMS,
  SPACING_TOKENS,
  TYPOGRAPHY_SCALE,
  type NavSectionId,
} from '../data/designSystem';
import { WiseSansWord } from './WiseBrand';

interface SectionDrawerProps {
  section: NavSectionId | null;
  onClose: () => void;
  onJumpToAnchor: (anchor: string) => void;
}

const CSS_SNIPPET = `:root {
  --color-powder-sky: #99CDD8;
  --color-mist-mint: #DAEBE3;
  --color-cream-peach: #FDE8D3;
  --color-blush-clay: #F3C3B2;
  --color-sage-stone: #CFD6C4;
  --color-olive-slate: #657166;
  --color-slate-ink: #3c463d;
  --color-white: #ffffff;
  --radius-cards: 86px;
  --radius-buttons: 9999px;
}`;

export const SectionDrawer: React.FC<SectionDrawerProps> = ({
  section,
  onClose,
  onJumpToAnchor,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activePill, setActivePill] = useState<'Components' | 'Flags' | 'Tone of voice'>('Components');

  useEffect(() => {
    if (!section) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [section, onClose]);

  if (!section) return null;

  const meta = NAV_ITEMS.find((item) => item.id === section);
  if (!meta) return null;

  const copyValue = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const isDarkRoom = meta.roomBg === '#657166';

  return (
    <div
      className="anim-fade-in fixed inset-0 z-50 flex flex-col bg-[#3c463d]/35"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={meta.label}
    >
      <div
        className="anim-drawer-in max-h-[88vh] w-full overflow-y-auto px-6 py-8 md:px-12 md:py-12"
        style={{ backgroundColor: meta.roomBg, color: meta.roomInk }}
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex items-start justify-between gap-6 border-b pb-8" style={{ borderColor: `${meta.roomInk}26` }}>
            <div className="max-w-[740px]">
              <p className="text-[14px] font-medium tracking-[-0.01em] opacity-80">{meta.label}</p>
              <h2 className="mt-2 text-[clamp(1.75rem,3.6vw,2.8125rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-balance">
                {meta.tagline}
              </h2>
              <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.5] opacity-85">
                {meta.description}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${meta.label} panel`}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150"
              style={{
                backgroundColor: isDarkRoom ? 'rgba(253,232,211,0.16)' : 'rgba(60,70,61,0.09)',
                color: meta.roomInk,
              }}
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          <div className="pt-8">
            {section === 'design-at-wise' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  { title: 'Bold Poster Energy', body: 'Full-bleed color rooms communicate hierarchy without shadows or borders.', anchor: 'hero' },
                  { title: 'Made For Everyone', body: 'Multilingual scripts from Latin to CJK and Gujarati share a single calm rhythm.', anchor: 'multilingual' },
                  { title: 'Flat Tactile Precision', body: 'Sharp unrounded frames contrast with 86px blocks and 9999px pill controls.', anchor: 'real-to-rio' },
                ].map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToAnchor(card.anchor);
                    }}
                    className="flex cursor-pointer flex-col justify-between rounded-[36px] bg-white p-8 text-left text-[#3c463d] transition-transform duration-150 hover:-translate-y-1"
                  >
                    <div>
                      <h3 className="text-[22px] font-semibold tracking-[-0.012em]">{card.title}</h3>
                      <p className="mt-3 text-[16px] leading-[1.5] text-[#3c463d]/80">{card.body}</p>
                    </div>
                    <span className="mt-8 text-[15px] font-semibold underline underline-offset-4">
                      Jump to section
                    </span>
                  </button>
                ))}
              </div>
            )}

            {section === 'foundations' && (
              <div className="space-y-12">
                <div>
                  <h3 className="mb-5 text-[20px] font-semibold tracking-[-0.015em]">Color Tokens</h3>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {COLOR_TOKENS.map((token) => (
                      <button
                        key={token.name}
                        type="button"
                        onClick={() => copyValue(token.name, token.hex)}
                        aria-label={`Copy ${token.name} hex ${token.hex}`}
                        className="flex min-h-[132px] cursor-pointer flex-col justify-between rounded-[28px] border border-[#657166]/18 p-5 text-left transition-transform duration-150 hover:-translate-y-0.5"
                        style={{ backgroundColor: token.hex, color: token.ink }}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-[15px] font-semibold">{token.name}</span>
                          {copiedKey === token.name ? (
                            <Check className="h-4 w-4 shrink-0" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 shrink-0 opacity-70" />
                          )}
                        </div>
                        <div className="text-[13px] font-medium tabular-nums opacity-90">
                          {copiedKey === token.name ? 'Copied' : token.hex}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-5 text-[20px] font-semibold tracking-[-0.015em]">Typography Scale</h3>
                  <div className="divide-y divide-[#657166]/15 border-y border-[#657166]/15">
                    {TYPOGRAPHY_SCALE.map((step) => (
                      <div
                        key={step.token}
                        className="grid grid-cols-1 items-baseline gap-2 py-4 md:grid-cols-[180px_1fr_200px]"
                      >
                        <span className="text-[14px] font-semibold text-[#3c463d]">{step.token}</span>
                        <span
                          className="truncate text-[#3c463d]"
                          style={{
                            fontSize: step.size === '72px' || step.size === '58px' ? 'clamp(28px, 3vw, 44px)' : step.size,
                            fontWeight: step.weight,
                            lineHeight: 1.15,
                            letterSpacing: step.letterSpacing,
                          }}
                        >
                          {step.sample}
                        </span>
                        <span className="text-[13px] tabular-nums text-[#657166] md:text-right">
                          {step.size} · {step.weight} · {step.letterSpacing}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {section === 'components' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="flex flex-col justify-between rounded-[48px] bg-[#556056] p-8 md:p-12">
                  <div className="w-full max-w-[340px]">
                    <WiseSansWord word="WISE" color="#FDE8D3" tracking={8} />
                    <div className="mt-3">
                      <WiseSansWord word="SANS" color="#FDE8D3" tracking={8} />
                    </div>
                  </div>
                  <div className="mt-10 flex flex-wrap gap-3">
                    {(['Components', 'Flags', 'Tone of voice'] as const).map((label) => {
                      const active = activePill === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setActivePill(label)}
                          className={`cursor-pointer rounded-full px-6 py-[11px] text-[16px] whitespace-nowrap transition-colors duration-150 ${
                            active
                              ? 'bg-[#FDE8D3] font-semibold text-[#3c463d]'
                              : 'bg-transparent text-[#FDE8D3] ring-1 ring-[#FDE8D3]/50 hover:bg-[#FDE8D3]/15'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-[48px] bg-white p-8 text-[#3c463d] md:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-[18px] font-semibold">Transactions</h3>
                      <span className="text-[15px] underline underline-offset-4">See all</span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div className="flex items-center justify-between gap-4 border-b border-[#657166]/15 pb-5">
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#657166]/25">
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <div>
                            <p className="text-[16px] font-semibold">Global transfer</p>
                            <p className="text-[14px] text-[#657166]">Sent · Tuesday</p>
                          </div>
                        </div>
                        <span className="text-[16px] font-semibold tabular-nums">-1,250.00 EUR</span>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#657166]/25">
                            <ArrowDownLeft className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <div>
                            <p className="text-[16px] font-semibold">Client payout</p>
                            <p className="text-[14px] text-[#657166]">Received · Monday</p>
                          </div>
                        </div>
                        <span className="text-[16px] font-semibold tabular-nums text-[#456b56]">+3,420.00 GBP</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-8 text-[14px] text-[#657166]">
                    Active filter preview: <span className="font-semibold text-[#3c463d]">{activePill}</span>
                  </p>
                </div>
              </div>
            )}

            {section === 'patterns' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Hero Poster', anchor: 'hero', bg: '#99CDD8', ink: '#3c463d' },
                  { label: 'Editorial Pause', anchor: 'multilingual', bg: '#ffffff', ink: '#3c463d' },
                  { label: 'Real To Rio', anchor: 'real-to-rio', bg: '#657166', ink: '#FDE8D3' },
                  { label: 'Real Fast', anchor: 'real-fast', bg: '#F3C3B2', ink: '#3c463d' },
                ].map((room) => (
                  <button
                    key={room.label}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToAnchor(room.anchor);
                    }}
                    className="flex min-h-[168px] cursor-pointer flex-col justify-between rounded-[36px] p-7 text-left transition-transform duration-150 hover:-translate-y-1"
                    style={{ backgroundColor: room.bg, color: room.ink }}
                  >
                    <span className="text-[22px] font-semibold tracking-[-0.015em]">{room.label}</span>
                    <span className="text-[14px] font-medium underline underline-offset-4">View room</span>
                  </button>
                ))}
              </div>
            )}

            {section === 'resources' && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[36px] bg-[#657166] p-7 text-[#FDE8D3]">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="text-[15px] font-semibold">CSS Custom Properties</span>
                    <button
                      type="button"
                      onClick={() => copyValue('css-snippet', CSS_SNIPPET)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FDE8D3] px-4 py-2 text-[14px] font-semibold text-[#3c463d]"
                    >
                      {copiedKey === 'css-snippet' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copiedKey === 'css-snippet' ? 'Copied' : 'Copy tokens'}
                    </button>
                  </div>
                  <pre className="overflow-x-auto text-[13px] leading-[1.6] tabular-nums">{CSS_SNIPPET}</pre>
                </div>

                <div className="rounded-[36px] bg-white p-7 text-[#3c463d]">
                  <h3 className="text-[18px] font-semibold">Spacing Scale (4px base)</h3>
                  <div className="mt-5 space-y-2.5">
                    {SPACING_TOKENS.map((sp) => (
                      <div key={sp.name} className="flex items-center gap-4">
                        <span className="w-20 text-[13px] tabular-nums text-[#657166]">{sp.value}</span>
                        <div className="h-3 rounded-full bg-[#657166]" style={{ width: `${Math.min(sp.px * 2.1, 210)}px` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
