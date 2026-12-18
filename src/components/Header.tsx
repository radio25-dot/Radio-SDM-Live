import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenEditor: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'En direct', target: 'en-direct' },
  { label: 'Actualités', target: 'articles' },
  { label: 'Sport', target: 'sport' },
  { label: 'Programmes', target: 'programmes' },
  { label: 'Rédaction', target: 'redaction' },
];

export function Header({ onOpenEditor, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#en-direct"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('en-direct');
          }}
          className="font-serif text-lg font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b91c1c] sm:text-xl"
        >
          Radio Sidi Maârouf
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#b91c1c] hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b91c1c]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenEditor}
            className="hidden min-h-[38px] cursor-pointer items-center justify-center rounded-md bg-[#b91c1c] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Publier un article
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-[#b91c1c] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-b border-stone-200 bg-white px-4 py-4 shadow-md md:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-stone-800 transition-colors hover:bg-stone-100"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEditor();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
            >
              Publier un article
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
