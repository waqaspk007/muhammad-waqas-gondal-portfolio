import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe2,
  Maximize2,
  ShieldAlert,
  Store,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CaseStudyModal } from './components/CaseStudyModal';
import { InsightReaderModal } from './components/InsightReaderModal';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import {
  CAREER_TIMELINE,
  CORE_COMPETENCIES,
  CaseStudy,
  CertificateRecord,
  Competency,
  DIGITAL_CERTIFICATES,
  EXECUTIVE_PROFILE,
  FEATURED_CASE_STUDIES,
  GOOGLE_CERTIFICATES,
  KEY_METRICS,
  TARGET_MARKET_SHOWCASES,
  TargetMarketShowcase,
} from './data/portfolioData';
import { INSIGHT_ARTICLES, InsightArticle, InsightCategory } from './data/insights';

type ExperienceTab = 'timeline' | 'google' | 'digital';
type InsightFilter = 'All' | InsightCategory;
type MarketFilter = 'All' | 'European Union (EU)' | 'GCC Region' | 'Global & Regional Mills';

const COMPETENCY_ICONS: Record<Competency['iconKey'], typeof Store> = {
  store: Store,
  globe: Globe2,
  audit: FileCheck2,
  erp: Cpu,
  cost: ShieldAlert,
  analytics: BarChart3,
};

const INSIGHT_FILTERS: InsightFilter[] = [
  'All',
  'Operations & Supply Chain',
  'ERP & Systems',
  'Audit & Governance',
];

const MARKET_FILTERS: MarketFilter[] = [
  'All',
  'European Union (EU)',
  'GCC Region',
  'Global & Regional Mills',
];

function LinkedInMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [failedBannerImages, setFailedBannerImages] = useState<Record<string, boolean>>({});
  const [selectedBanner, setSelectedBanner] = useState<TargetMarketShowcase | null>(null);
  const [marketFilter, setMarketFilter] = useState<MarketFilter>('All');
  const [failedProjectImages, setFailedProjectImages] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateRecord | null>(null);
  const [experienceTab, setExperienceTab] = useState<ExperienceTab>('timeline');
  const [expandedRoleId, setExpandedRoleId] = useState<string>(CAREER_TIMELINE[0].id);
  const [insightFilter, setInsightFilter] = useState<InsightFilter>('All');
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);
  const [cvNoticeOpen, setCvNoticeOpen] = useState(false);

  const handleMissingCvUrl = () => {
    setCvNoticeOpen(true);
    handleConsultWithTopic('Executive CV / Resume Request');
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultWithTopic = (topic: string) => {
    setSelectedProject(null);
    setSelectedArticle(null);
    setSelectedCertificate(null);
    setContactSubject(topic);
    setTimeout(() => {
      scrollToSection('contact');
    }, 80);
  };

  const filteredArticles =
    insightFilter === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === insightFilter);

  const filteredMarkets =
    marketFilter === 'All'
      ? TARGET_MARKET_SHOWCASES
      : TARGET_MARKET_SHOWCASES.filter((item) => item.region === marketFilter);

  const activeBannerIndex = selectedBanner
    ? TARGET_MARKET_SHOWCASES.findIndex((item) => item.id === selectedBanner.id)
    : -1;

  const renderCertificateGrid = (certificates: CertificateRecord[]) => (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {certificates.map((cert) => (
        <article
          key={cert.id}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#B45309]">{cert.domain}</span>
              <Award className="h-4 w-4 shrink-0 text-[#0F172A]" />
            </div>

            <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#0F172A]">
              {cert.title}
            </h3>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{cert.issuer}</span>
              <span aria-hidden="true">·</span>
              <span>{cert.issueDate}</span>
            </div>

            <div className="mt-1 text-xs font-medium text-slate-600">{cert.program}</div>

            <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
              {cert.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D97706]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="font-mono text-[11px] text-slate-500 truncate">
              ID: {cert.credentialId}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-[#0F172A] whitespace-nowrap"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3 w-3 text-[#B45309]" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedCertificate(cert)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-amber-400" />
                <span>View PDF</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onNavigate={scrollToSection} onMissingCvUrl={handleMissingCvUrl} />

      <main>
        {/* 1. Executive Hero Section */}
        <section
          id="executive-summary"
          className="border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Executive Proposition */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#B45309]">
                    {EXECUTIVE_PROFILE.title} · {EXECUTIVE_PROFILE.regions}
                  </p>

                  <h1 className="mt-4 text-[clamp(2.25rem,3.8vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A] text-balance">
                    Driving Operational Excellence, P&amp;L Optimization &amp; Scalable Growth.
                  </h1>

                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    With 18+ years of executive leadership across Pakistan, Uganda, and Kenya (East
                    Africa), I lead cross-functional operations, cross-border supply chain
                    logistics, custom ERP deployments, and commercial turnarounds that convert
                    operational discipline into measurable bottom-line performance.
                  </p>
                </div>

                {/* Primary Actions + Profile Icon paired with LinkedIn Icon */}
                <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <a
                    href={EXECUTIVE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                  >
                    <img
                      src={EXECUTIVE_PROFILE.heroImage}
                      alt="Muhammad Waqas icon"
                      className="h-7 w-7 rounded-full object-cover object-top ring-1 ring-slate-300"
                    />
                    <LinkedInMark className="h-4 w-4 text-[#0F172A]" />
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#B45309]" />
                  </a>

                  {EXECUTIVE_PROFILE.cvUrl.trim() ? (
                    <a
                      href={EXECUTIVE_PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#D97706] bg-amber-50/75 px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#D97706] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                    >
                      <Download className="h-4 w-4 text-[#B45309] transition-colors group-hover:text-white" />
                      <span>Download CV</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleMissingCvUrl}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-[#D97706] bg-amber-50/75 px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#D97706] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                    >
                      <Download className="h-4 w-4 text-[#B45309] transition-colors group-hover:text-white" />
                      <span>Download CV</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Hexagonal Formal Executive Portrait (matching reference geometry on crisp light background) */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <div className="relative flex w-full max-w-[380px] items-center justify-center">
                  {/* Outer Architectural Navy + Amber Hexagon Accent Layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 scale-[1.03] bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#D97706] shadow-xl"
                    style={{
                      clipPath:
                        'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                    }}
                  />

                  {/* Inner Portrait Hexagon */}
                  <div
                    className="relative aspect-[5/5.6] w-full overflow-hidden bg-slate-200"
                    style={{
                      clipPath:
                        'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
                    }}
                  >
                    {!heroImgError ? (
                      <img
                        src={EXECUTIVE_PROFILE.heroImage}
                        alt="Muhammad Waqas, Senior Management and Operations Executive in navy blue suit"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-slate-800 p-8 text-center">
                        <span className="font-serif text-3xl font-bold text-white">MW</span>
                        <span className="mt-2 text-sm font-medium text-slate-300">
                          {EXECUTIVE_PROFILE.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Clean Caption Below Hexagon */}
                <div className="mt-5 text-center">
                  <div className="text-sm font-bold text-[#0F172A]">{EXECUTIVE_PROFILE.name}</div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    Managing Director · Operations &amp; Audit Strategist
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics Bar (Full-Width 4-Column Row Below Split) */}
            <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="p-6">
                  <div className="font-mono text-2xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#B45309]">{metric.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated EU & GCC Target Sectors Showcase (Non-Engineering Leadership) */}
        <section id="target-sectors" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                  EU &amp; GCC Employer Focus · Non-Engineering Executive Leadership
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
                  Manufacturing, Rice Mills, Food, FMCG, Confectionery &amp; Hypermarket Operations
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Targeting senior operational, general management, administration, and financial
                  control roles across European and GCC non-engineering industrial sectors—including{' '}
                  <span className="font-semibold text-[#0F172A]">
                    Rice Mills, Food Processing, FMCG, Candy, Cookies &amp; Chocolate Factories,
                    and Hypermarket Chains
                  </span>
                  .
                </p>
              </div>

              {/* Region Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto">
                {MARKET_FILTERS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setMarketFilter(region)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      marketFilter === region
                        ? 'bg-[#0F172A] text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {region === 'All' ? 'All Target Sectors' : region}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {filteredMarkets.map((item) => {
                const isFailed = failedBannerImages[item.id];
                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-slate-300"
                  >
                    {/* Crisp 16:9 Executive Visual Banner */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A] border-b border-slate-200">
                      {!isFailed ? (
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedBannerImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          onClick={() => setSelectedBanner(item)}
                          className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0F172A] p-8 text-center text-white">
                          <span>{item.title}</span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedBanner(item)}
                        aria-label={`Enlarge ${item.title} banner`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#0F172A]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-[#D97706] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Full Size</span>
                      </button>
                    </div>

                    {/* Sector Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-[#B45309]">{item.region}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.sectorFocus}</span>
                        </div>
                        <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                        <div className="text-xs font-medium text-slate-500">
                          {item.industries.join(' · ')}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleConsultWithTopic(`${item.region}: ${item.title}`)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:text-[#B45309] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Inquire for Mandate</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Core Competencies Grid */}
        <section id="competencies" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                Core Executive Capabilities &amp; Areas of Expertise
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
                Operational Architecture Built for High-Accountability Environments
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Integrating commercial execution, cross-border supply chain governance, custom ERP
                systems, and forensic financial controls.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#0F172A]">
                <span className="text-[#B45309]">Area of Expertise:</span>
                <span>Head of Department</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Accounting &amp; Finance</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Administrator</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Project Manager</span>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CORE_COMPETENCIES.map((item) => {
                const IconComponent = COMPETENCY_ICONS[item.iconKey];
                return (
                  <div
                    key={item.index}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {item.index}.
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
                          <IconComponent className="h-4 w-4 text-[#B45309]" />
                        </div>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                      {item.focusAreas.join(' · ')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Featured Case Studies / Key Projects */}
        <section id="projects" className="border-y border-slate-200 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                  Verified Operational Impact
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
                  Featured Turnaround &amp; Systems Mandates
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Select any mandate to inspect the execution blueprint and controls.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {FEATURED_CASE_STUDIES.map((project) => {
                const isFailed = failedProjectImages[project.id];
                return (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-all duration-200 hover:border-slate-300"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                      {!isFailed ? (
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedProjectImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] to-slate-800 p-6 text-center">
                          <span className="text-sm font-semibold text-slate-200">
                            {project.organization}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                        <span className="font-mono text-sm font-semibold text-amber-400">
                          {project.headlineMetric}
                        </span>
                        <span className="text-xs font-medium text-slate-200">{project.region}</span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                          <span>{project.organization}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.timeframe}</span>
                        </div>
                        <h3 className="mt-2.5 text-lg font-bold leading-snug tracking-tight text-[#0F172A]">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-slate-200 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex w-full items-center justify-between text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#B45309] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
                        >
                          <span>Inspect Case Study</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Executive Career Timeline & Verified Certifications */}
        <section id="experience" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                  Executive Track Record &amp; Verified Credentials
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
                  18+ Years Leadership &amp; Accredited Certifications
                </h2>
              </div>

              {/* Interactive Tab Switcher: Leadership Chronology | Google Certified | Digital Certifications */}
              <div
                role="tablist"
                aria-label="Experience and certifications view"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === 'timeline'}
                  onClick={() => setExperienceTab('timeline')}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    experienceTab === 'timeline'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Leadership Chronology
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === 'google'}
                  onClick={() => setExperienceTab('google')}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    experienceTab === 'google'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Google Certified ({GOOGLE_CERTIFICATES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={experienceTab === 'digital'}
                  onClick={() => setExperienceTab('digital')}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    experienceTab === 'digital'
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Digital Certifications ({DIGITAL_CERTIFICATES.length})
                </button>
              </div>
            </div>

            {experienceTab === 'timeline' && (
              <div className="mt-8 space-y-4">
                {CAREER_TIMELINE.map((role) => {
                  const isExpanded = expandedRoleId === role.id;
                  return (
                    <div
                      key={role.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedRoleId(isExpanded ? '' : role.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D97706]"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                            <span className="font-mono text-[#B45309]">{role.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>{role.organization}</span>
                            <span aria-hidden="true">·</span>
                            <span>{role.location}</span>
                          </div>
                          <h3 className="mt-1.5 text-lg font-bold text-[#0F172A]">{role.role}</h3>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F8FAFC] text-slate-600">
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-slate-100 bg-[#F8FAFC]/60 px-6 py-5">
                          <p className="text-sm leading-relaxed text-slate-700">{role.mandate}</p>
                          <ul className="mt-4 space-y-2.5">
                            {role.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {experienceTab === 'google' && (
              <div className="mt-6">
                <p className="text-sm text-slate-600">
                  Official Google Career Certificates &amp; Specialization verified via Coursera.
                  Select <span className="font-semibold text-[#0F172A]">View PDF</span> to inspect
                  any certificate directly or <span className="font-semibold text-[#0F172A]">Verify</span> to
                  confirm authenticity on Coursera.
                </p>
                {renderCertificateGrid(GOOGLE_CERTIFICATES)}
              </div>
            )}

            {experienceTab === 'digital' && (
              <div className="mt-6">
                <p className="text-sm text-slate-600">
                  DigiSkills.pk (Ministry of IT &amp; Telecom · Ignite · Virtual University) &amp;
                  IDM Pakistan (Institute of Digital Marketing) verified certificates. Select{' '}
                  <span className="font-semibold text-[#0F172A]">View PDF</span> to inspect any
                  certificate.
                </p>
                {renderCertificateGrid(DIGITAL_CERTIFICATES)}
              </div>
            )}
          </div>
        </section>

        {/* 5. Executive Insights (Thought-Leadership Blog) */}
        <section id="insights" className="border-t border-slate-200 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[#B45309]">
                  Executive Insights (Blog) &amp; Field Notes
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl text-balance">
                  Perspectives on Turnarounds, ERP Adoption &amp; Financial Governance
                </h2>
              </div>

              {/* Interactive Category Filter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-1">
                {INSIGHT_FILTERS.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setInsightFilter(filter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      insightFilter === filter
                        ? 'bg-[#0F172A] text-white'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-slate-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-[#B45309]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-bold leading-snug tracking-tight text-[#0F172A]">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{article.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex w-full items-center justify-between text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#B45309] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-[#D97706]" />
                        <span>Read Full Article</span>
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact & Consultation Section */}
        <ContactSection prefilledSubject={contactSubject} />
      </main>

      {/* Quiet Executive Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-8 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-white">{EXECUTIVE_PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{EXECUTIVE_PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>Pakistan, Uganda &amp; Kenya (East Africa)</span>
          </div>
          <div>© {new Date().getFullYear()} Muhammad Waqas. All rights reserved.</div>
        </div>
      </footer>

      {/* Executive Target Banner Lightbox */}
      {selectedBanner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBanner.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/85 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setSelectedBanner(null)}
        >
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-amber-400">
                  {selectedBanner.region} · {selectedBanner.sectorFocus}
                </div>
                <div className="truncate text-sm font-semibold text-white">
                  {selectedBanner.title}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={activeBannerIndex <= 0}
                  onClick={() => {
                    if (activeBannerIndex > 0) {
                      setSelectedBanner(TARGET_MARKET_SHOWCASES[activeBannerIndex - 1]);
                    }
                  }}
                  aria-label="Previous banner"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={
                    activeBannerIndex < 0 ||
                    activeBannerIndex >= TARGET_MARKET_SHOWCASES.length - 1
                  }
                  onClick={() => {
                    if (
                      activeBannerIndex >= 0 &&
                      activeBannerIndex < TARGET_MARKET_SHOWCASES.length - 1
                    ) {
                      setSelectedBanner(TARGET_MARKET_SHOWCASES[activeBannerIndex + 1]);
                    }
                  }}
                  aria-label="Next banner"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBanner(null)}
                  aria-label="Close banner preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <img
              src={selectedBanner.imageUrl}
              alt={selectedBanner.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Interactive Modals */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestConsultation={handleConsultWithTopic}
      />

      <InsightReaderModal
        article={selectedArticle}
        articles={INSIGHT_ARTICLES}
        onSelectArticle={(article) => setSelectedArticle(article)}
        onClose={() => setSelectedArticle(null)}
        onScheduleConsultation={handleConsultWithTopic}
      />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {cvNoticeOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-lg border border-amber-400/50 bg-[#0F172A] p-4 text-xs text-slate-200 shadow-xl"
        >
          <Download className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div className="flex-1 leading-relaxed">
            <div className="font-semibold text-white">CV Link Pending Google Drive URL</div>
            <p className="mt-1 text-slate-300">
              Share your Google Drive CV link to enable direct download, or submit a request via the
              consultation form below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCvNoticeOpen(false)}
            aria-label="Dismiss CV notice"
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
