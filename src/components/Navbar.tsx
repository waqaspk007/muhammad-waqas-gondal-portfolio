import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onMissingCvUrl: () => void;
}

const NAV_LINKS = [
  { label: 'Executive Summary', id: 'executive-summary' },
  { label: 'Impact & Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Insights (Blog)', id: 'insights' },
];

export function Navbar({ onNavigate, onMissingCvUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const hasCvUrl = Boolean(EXECUTIVE_PROFILE.cvUrl.trim());

  const renderCvButton = (mobile = false) => {
    const baseClasses = mobile
      ? 'group mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#D97706] bg-amber-50/70 px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#D97706] hover:text-white cursor-pointer'
      : 'group hidden sm:inline-flex items-center justify-center gap-1.5 rounded-md border border-[#D97706] bg-amber-50/70 px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#D97706] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]';

    if (hasCvUrl) {
      return (
        <a
          href={EXECUTIVE_PROFILE.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          className={baseClasses}
        >
          <Download className="h-4 w-4 text-[#B45309] transition-colors group-hover:text-white" />
          <span>Download CV</span>
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          setMobileOpen(false);
          onMissingCvUrl();
        }}
        className={baseClasses}
      >
        <Download className="h-4 w-4 text-[#B45309] transition-colors group-hover:text-white" />
        <span>Download CV</span>
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element brand wordmark */}
        <a
          href="#executive-summary"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('executive-summary');
          }}
          className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
        >
          Muhammad Waqas
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 text-slate-600 transition-colors duration-150 hover:text-[#0F172A] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#D97706] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Download CV + Contact CTA + mobile drawer button */}
        <div className="flex items-center gap-2.5 shrink-0">
          {renderCvButton(false)}

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            Schedule Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-50 lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0F172A]"
              >
                {item.label}
              </a>
            ))}
            {renderCvButton(true)}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer"
            >
              Schedule Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
