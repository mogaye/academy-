import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { MINI_SITE_CONCEPT_META } from '../data/academyData';
import { useLanguage } from '../i18n/LanguageContext';
import { ConceptCanvas } from './MiniSiteMockups';

interface ConceptPreviewModalProps {
  conceptIndex: number | null;
  onClose: () => void;
}

/**
 * Accessible overlay modal for inspecting a mini-site universe preview
 * dynamically localized to the active language.
 */
export const ConceptPreviewModal: React.FC<ConceptPreviewModalProps> = ({
  conceptIndex,
  onClose,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (conceptIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [conceptIndex, onClose]);

  if (conceptIndex === null) return null;

  const meta = MINI_SITE_CONCEPT_META[conceptIndex];
  const concept = t.s10.concepts[conceptIndex];
  if (!meta || !concept) return null;

  return (
    <div
      className="anim-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#28332B]/65 p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${concept.title} — ${t.s10.conceptBadge}`}
    >
      <div className="anim-drawer-in max-h-[90vh] w-full max-w-[820px] overflow-y-auto border border-[#28332B]/22 bg-[#F7F1E5] p-6 text-[#28332B] md:p-10">
        <div className="flex items-start justify-between gap-4 border-b border-[#28332B]/18 pb-5">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#53634C]">
              {concept.academy} · {t.s10.conceptBadge}
            </p>
            <h3 className="font-display mt-2 text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              {concept.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.s10.closeLabel}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#28332B]/28 transition-colors hover:bg-[#28332B] hover:text-[#F7F1E5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <ConceptCanvas
            meta={meta}
            academy={concept.academy}
            domain={concept.domain}
            status={t.s10.conceptBadge}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[16px] leading-[1.6] text-[#28332B]/90">{concept.summary}</p>
            <p className="mt-4 text-[13px] leading-[1.5] text-[#53634C]">{t.s10.disclaimer}</p>
          </div>
          <div className="border-t border-[#28332B]/18 pt-4 md:border-s md:border-t-0 md:ps-6 md:pt-0">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#53634C]">
              {t.s10.plannedTitle}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {concept.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#53634C]" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
