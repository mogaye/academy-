import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_INDEX, type NavSectionId, type SearchEntry } from '../data/designSystem';
import { filterSearchEntries } from '../utils/motion';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectSection: (section: NavSectionId) => void;
  onJumpToAnchor: (anchor: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectSection,
  onJumpToAnchor,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => filterSearchEntries(SEARCH_INDEX, query), [query]);

  if (!open) return null;

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    if (entry.anchor) {
      onJumpToAnchor(entry.anchor);
    } else if (entry.targetSection) {
      onSelectSection(entry.targetSection);
    }
  };

  return (
    <div
      className="anim-fade-in fixed inset-0 z-50 flex items-start justify-center bg-[#3c463d]/40 px-4 pt-[10vh]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search Wise Design"
    >
      <div className="anim-drawer-in w-full max-w-[640px] overflow-hidden rounded-[36px] bg-white text-[#3c463d]">
        <div className="flex items-center gap-3 border-b border-[#657166]/15 px-6 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#3c463d]" strokeWidth={2} />
          <label htmlFor="wise-design-search" className="sr-only">
            Search tokens, typography, and sections
          </label>
          <input
            id="wise-design-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search colors, typography, or sections..."
            className="w-full bg-transparent text-[17px] text-[#3c463d] placeholder:text-[#657166] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-[#657166]/10"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="px-4 py-10 text-center text-[15px] text-[#657166]">
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(entry)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[24px] px-4 py-3 text-left transition-colors duration-150 hover:bg-[#DAEBE3]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[16px] font-semibold text-[#3c463d]">
                        {entry.title}
                      </p>
                      <p className="truncate text-[13px] text-[#657166]">
                        {entry.category} · {entry.detail}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {entry.value && entry.value.startsWith('#') && (
                        <span
                          aria-hidden="true"
                          className="h-5 w-5 rounded-full border border-[#657166]/25"
                          style={{ backgroundColor: entry.value }}
                        />
                      )}
                      <ArrowRight className="h-4 w-4 text-[#3c463d]" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
