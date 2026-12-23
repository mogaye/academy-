import React from 'react';
import type { DisciplineUniverseMeta, MiniSiteConceptMeta } from '../data/academyData';
import { PALETTE } from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';

interface UniverseWindowProps {
  meta: DisciplineUniverseMeta;
  title: string;
  subtitle: string;
  modules: [string, string, string];
  className?: string;
}

/**
 * Editorial flat mini-site interface representation for each learning discipline.
 * Zero drop shadows, crisp hairline structure, disciplined typography.
 */
export const UniverseWindow: React.FC<UniverseWindowProps> = ({
  meta,
  title,
  subtitle,
  modules,
  className = '',
}) => {
  return (
    <article
      className={`group flex h-full flex-col justify-between border p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 md:p-6 ${className}`}
      style={{
        backgroundColor: meta.bg,
        color: meta.ink,
        borderColor: `${meta.ink}22`,
      }}
    >
      {/* Minimal browser top strip */}
      <div>
        <div
          className="flex items-center justify-between border-b pb-3 text-[11px] font-medium tracking-[0.02em] opacity-78"
          style={{ borderColor: `${meta.ink}24` }}
        >
          <span className="font-mono" dir="ltr">
            {meta.navLabel}
          </span>
          <span dir="ltr">AE</span>
        </div>

        <h3 className="font-display mt-5 text-[clamp(1.15rem,1.8vw,1.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
          {title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.48] opacity-82">{subtitle}</p>
      </div>

      {/* Abstract structural module preview */}
      <div className="mt-6 space-y-2">
        {modules.map((mod, idx) => (
          <div
            key={`${meta.id}-${idx}`}
            className="flex items-center justify-between border-t pt-2 text-[12px] font-medium"
            style={{ borderColor: `${meta.ink}20` }}
          >
            <span className="opacity-88">{mod}</span>
          </div>
        ))}
        <div
          className="mt-3 h-1.5 w-full overflow-hidden"
          style={{ backgroundColor: `${meta.ink}18` }}
        >
          <div
            className="h-full origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 rtl:origin-right"
            style={{
              backgroundColor: meta.accent,
              width: '100%',
              transform: 'scaleX(0.42)',
            }}
          />
        </div>
      </div>
    </article>
  );
};

interface ConceptCanvasProps {
  meta: MiniSiteConceptMeta;
  academy: string;
  domain: string;
  status: string;
}

/**
 * Bespoke architectural interface preview for Section 10 mini-site concepts.
 * Uses distinct layout geometry per concept and reads localized labels live.
 */
export const ConceptCanvas: React.FC<ConceptCanvasProps> = ({
  meta,
  academy,
  domain,
  status,
}) => {
  const { t } = useLanguage();
  const borderCol = `${meta.ink}24`;

  return (
    <div
      className="flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border p-5 md:p-7"
      style={{
        backgroundColor: meta.bg,
        color: meta.ink,
        borderColor: borderCol,
      }}
    >
      {/* Top window chrome */}
      <div
        className="flex items-center justify-between gap-2 border-b pb-3 text-[11px] font-medium tracking-[0.04em] uppercase opacity-78"
        style={{ borderColor: borderCol }}
      >
        <span className="truncate">{academy}</span>
        <span className="shrink-0">{status}</span>
      </div>

      {/* Discipline-specific interior UI geometry */}
      {meta.id === 'excel-lab' && (
        <div
          className="my-auto grid grid-cols-4 gap-px border text-[11px]"
          style={{ borderColor: borderCol, backgroundColor: borderCol }}
        >
          {t.mockups.excelCells.map((cell, i) => (
            <div
              key={`${cell}-${i}`}
              dir={cell.startsWith('=') ? 'ltr' : undefined}
              className="truncate px-2 py-2 md:px-2.5 md:py-2.5"
              style={{
                backgroundColor: i < 4 ? `${meta.ink}14` : meta.bg,
                fontWeight: i < 4 ? 600 : 400,
              }}
            >
              {cell}
            </div>
          ))}
        </div>
      )}

      {meta.id === 'uiux-field' && (
        <div className="my-auto grid grid-cols-12 items-end gap-3">
          <div className="col-span-7 space-y-2.5">
            <div className="font-display text-[clamp(1.2rem,2.4vw,1.95rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
              {t.mockups.uiuxTitle[0]}
              <br />
              {t.mockups.uiuxTitle[1]}
            </div>
            <div className="h-[2px] w-16" style={{ backgroundColor: PALETTE.warmLinen }} />
            <div className="text-[11px] opacity-82">{t.mockups.uiuxMeta}</div>
          </div>
          <div className="col-span-5 grid grid-cols-3 gap-1.5">
            {[42, 74, 56, 88, 36, 66].map((h, i) => (
              <div
                key={i}
                className="w-full"
                style={{
                  height: `${h}px`,
                  backgroundColor: i % 2 === 0 ? PALETTE.warmLinen : PALETTE.softParchment,
                  opacity: i % 2 === 0 ? 0.9 : 0.72,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {meta.id === 'ai-workshop' && (
        <div className="my-auto space-y-3">
          <div
            className="flex items-start justify-between gap-4 border-b pb-3"
            style={{ borderColor: borderCol }}
          >
            <div>
              <div className="text-[10px] uppercase tracking-[0.08em] opacity-70">
                {t.mockups.aiStepLabel}
              </div>
              <div className="font-display mt-1 text-[16px] font-bold">
                {t.mockups.aiHeadline}
              </div>
            </div>
            <span
              className="shrink-0 border px-2 py-0.5 text-[10px] uppercase"
              style={{ borderColor: PALETTE.lichenSand, color: PALETTE.lichenSand }}
            >
              {t.mockups.aiBadge}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {t.mockups.aiSteps.map((step, i) => (
              <div key={`${step}-${i}`} className="border p-2.5" style={{ borderColor: borderCol }}>
                <span className="font-mono text-[10px] opacity-65" dir="ltr">
                  0{i + 1}
                </span>
                <div className="mt-1 font-medium">{step}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {meta.id === 'brand-launch' && (
        <div className="my-auto grid grid-cols-2 gap-4">
          <div className="border-e pe-4" style={{ borderColor: borderCol }}>
            <div className="font-display text-[clamp(1.15rem,2.2vw,1.75rem)] font-extrabold leading-none tracking-[-0.03em]">
              {t.mockups.bizTitle[0]}
              <br />
              {t.mockups.bizTitle[1]}
            </div>
            <p className="mt-2 text-[11px] opacity-78">{t.mockups.bizMeta}</p>
          </div>
          <div className="flex flex-col justify-between gap-2 text-[11px]">
            {t.mockups.bizRows.map(([label, tag], idx) => (
              <div
                key={`${label}-${idx}`}
                className={`flex justify-between gap-2 ${
                  idx < 2 ? 'border-b pb-1.5' : ''
                }`}
                style={idx < 2 ? { borderColor: borderCol } : undefined}
              >
                <span className="truncate">{label}</span>
                <span className="shrink-0 opacity-75">{tag}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer descriptor strip */}
      <div className="flex items-center justify-between gap-2 text-[11px] opacity-75">
        <span className="truncate">{domain}</span>
        <span className="font-display shrink-0 font-bold tracking-[-0.02em]" dir="ltr">
          AE.
        </span>
      </div>
    </div>
  );
};
