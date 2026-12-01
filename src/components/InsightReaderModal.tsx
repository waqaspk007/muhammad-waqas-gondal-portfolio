import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, X } from 'lucide-react';
import { InsightArticle } from '../data/insights';

interface InsightReaderModalProps {
  article: InsightArticle | null;
  articles: InsightArticle[];
  onSelectArticle: (article: InsightArticle) => void;
  onClose: () => void;
  onScheduleConsultation: (topic: string) => void;
}

export function InsightReaderModal({
  article,
  articles,
  onSelectArticle,
  onClose,
  onScheduleConsultation,
}: InsightReaderModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!article) return;
    setReadProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [article]);

  useEffect(() => {
    if (!article) return;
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
  }, [article, onClose]);

  if (!article) return null;

  const currentIndex = articles.findIndex((item) => item.id === article.id);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.round((el.scrollTop / scrollable) * 100)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-0 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-4xl flex-col overflow-hidden bg-white shadow-2xl sm:max-h-[92vh] sm:rounded-xl sm:border sm:border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Reader Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 truncate">
            <BookOpen className="h-4 w-4 shrink-0 text-[#B45309]" />
            <span className="truncate">Executive Insights (Blog)</span>
            <span aria-hidden="true">·</span>
            <span className="truncate text-[#0F172A]">{article.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Reading Progress Bar */}
        <div className="h-0.5 w-full bg-slate-100" aria-hidden="true">
          <div
            className="h-full bg-[#D97706] transition-all duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>

        {/* Article Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-5 py-8 sm:px-12 sm:py-12"
        >
          <article className="mx-auto max-w-2xl">
            {/* Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-[#B45309]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1
              id="insight-reader-title"
              className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl text-balance"
            >
              {article.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-slate-600">{article.subtitle}</p>

            {/* Author Byline */}
            <div className="mt-6 flex items-center justify-between border-y border-slate-200 py-4 text-sm">
              <div>
                <div className="font-semibold text-[#0F172A]">{article.author}</div>
                <div className="text-xs text-slate-500">{article.authorRole}</div>
              </div>
              <div className="text-xs font-mono text-slate-500">Pakistan · Uganda &amp; Kenya (East Africa)</div>
            </div>

            {/* Key Takeaways Box */}
            <div className="mt-8 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
              <h2 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                Executive Summary &amp; Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Long-Form Essay Sections */}
            <div className="mt-10 space-y-9">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="font-serif text-[17px] leading-[1.8] text-slate-700"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.callout && (
                    <blockquote className="my-6 rounded-lg border border-slate-200 bg-[#0F172A] px-6 py-5 font-serif text-lg italic leading-relaxed text-slate-100">
                      “{section.callout}”
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* End-of-Article CTA */}
            <div className="mt-12 rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Applying these controls to your operation?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Schedule an advisory discussion covering audit readiness, ERP rollout, or P&amp;L turnaround.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onScheduleConsultation(`Article Inquiry: ${article.title}`)}
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer sm:mt-0"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        </div>

        {/* Bottom Prev / Next Article Navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-8">
          <div className="min-w-0 flex-1">
            {prevArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(prevArticle)}
                className="group flex items-center gap-2 text-left text-xs font-medium text-slate-600 transition-colors hover:text-[#0F172A] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#D97706]" />
                <span className="truncate">{prevArticle.title}</span>
              </button>
            )}
          </div>
          <div className="min-w-0 flex-1 text-right">
            {nextArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(nextArticle)}
                className="group ml-auto flex items-center justify-end gap-2 text-right text-xs font-medium text-slate-600 transition-colors hover:text-[#0F172A] cursor-pointer"
              >
                <span className="truncate">{nextArticle.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#D97706]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
