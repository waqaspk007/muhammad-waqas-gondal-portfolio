import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onRequestConsultation: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onRequestConsultation,
}: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Strip */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
            <span className="font-mono text-[#B45309]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.organization}</span>
            <span aria-hidden="true">·</span>
            <span>{project.region}</span>
            <span aria-hidden="true">·</span>
            <span>{project.timeframe}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          {/* Media Banner with Scrim & Fallback */}
          <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#0F172A]">
            {!imgError ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] to-slate-800 px-8 text-center">
                <span className="text-lg font-semibold text-slate-200">{project.organization}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <p className="font-mono text-xs font-medium tracking-wider text-amber-400">
                {project.headlineMetric}
              </p>
              <h2
                id="case-study-modal-title"
                className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance"
              >
                {project.title}
              </h2>
            </div>
          </div>

          {/* Quantified Outcome Row */}
          <div className="grid grid-cols-1 divide-y divide-slate-200 border-b border-slate-200 bg-[#F8FAFC] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.outcomes.map((item) => (
              <div key={item.label} className="px-6 py-4">
                <div className="font-mono text-xl font-semibold text-[#0F172A] tabular-nums">
                  {item.metric}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Executive Breakdown */}
          <div className="space-y-8 p-6 sm:p-8">
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">Operational Context &amp; Mandate</h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{project.challenge}</p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-slate-200 pt-7 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A]">Executive Execution</h3>
                <ul className="mt-3 space-y-3">
                  {project.intervention.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <ShieldCheck className="h-4 w-4 text-[#B45309]" />
                  <span>Governance &amp; Controls Instituted</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.governanceControls.map((control) => (
                    <li
                      key={control}
                      className="border-b border-slate-200/80 pb-2.5 text-sm leading-relaxed text-slate-700 last:border-b-0 last:pb-0"
                    >
                      {control}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4">
          <span className="text-xs text-slate-500">
            Confidential operational benchmarks shared for executive evaluation.
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestConsultation(project.title)}
              className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Discuss Similar Mandate</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
