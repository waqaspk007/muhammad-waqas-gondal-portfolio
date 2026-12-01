export interface KeyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface Competency {
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
  iconKey: 'store' | 'globe' | 'audit' | 'erp' | 'cost' | 'analytics';
}

export interface CaseStudy {
  id: string;
  index: string;
  organization: string;
  region: string;
  timeframe: string;
  title: string;
  headlineMetric: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  challenge: string;
  intervention: string[];
  governanceControls: string[];
  outcomes: { metric: string; label: string }[];
}

export interface CareerRole {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  mandate: string;
  highlights: string[];
}

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  program: string;
  issueDate: string;
  credentialId: string;
  verifyUrl?: string;
  pdfUrl: string;
  domain: string;
  highlights: string[];
}

export interface TargetMarketShowcase {
  id: string;
  region: string;
  sectorFocus: string;
  title: string;
  description: string;
  industries: string[];
  imageUrl: string;
  imageAlt: string;
}

export const EXECUTIVE_PROFILE = {
  name: 'Muhammad Waqas',
  title: 'Senior Management & Operations Executive',
  location: 'Hafizabad, Pakistan',
  regions: 'Pakistan · Uganda & Kenya (East Africa)',
  email: 'waqas.akash@gmail.com',
  phone: '+92-332-8554085',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-waqas-operations/',
  cvUrl:
    'https://docs.google.com/document/d/1EP-zxV4yzQIPZx2IDxgW3uQRAUvPUYgq/edit?usp=sharing&ouid=104993789826775251683&rtpof=true&sd=true',
  heroImage: '/assets/aistudio/Gemini_Generated_Image__153b9b94.png',
  executiveBannerImage: '/assets/aistudio/waqas_supermarket_2a6a7aed.jpg',
};

export const TARGET_MARKET_SHOWCASES: TargetMarketShowcase[] = [
  {
    id: 'eu-food-confectionery',
    region: 'European Union (EU)',
    sectorFocus: 'Non-Engineering Plant & Commercial Leadership',
    title: 'European Food, Rice, Candy, Cookies & Chocolate Manufacturing',
    description:
      'Targeting Operations Director, Head of Department, and Plant Administration mandates across European food processing, confectionery, chocolate factories, biscuit/cookie lines, and packaged FMCG supply chains.',
    industries: ['Food & Beverage', 'Chocolate & Candy Factories', 'Cookies & Bakery', 'FMCG Operations'],
    imageUrl: '/assets/aistudio/waqas_EU_e2176baa.jpg',
    imageAlt:
      'M Waqas Gondal targeting top European food, rice, and chocolate manufacturers including Nestle, Ferrero, Lindt, Barry Callebaut, and Mondelez',
  },
  {
    id: 'gcc-rice-food-manufacturing',
    region: 'GCC Region',
    sectorFocus: 'Agro-Industrial & High-Volume Processing',
    title: 'GCC Rice Mills, Food Processing & Distribution Leadership',
    description:
      'Applying 18+ years of milling turnaround, batch yield control, procurement governance, and ERP-driven cost reduction to Gulf food security, rice milling, dairy, and packaged food producers.',
    industries: ['Rice Mills', 'Food Manufacturing', 'Cold & Dry Warehousing', 'Quality & Audit'],
    imageUrl: '/assets/aistudio/waqas_manfacturing_75942edf.jpg',
    imageAlt:
      'M Waqas Gondal targeting GCC food and rice manufacturing leaders including Almarai and Nadec',
  },
  {
    id: 'gcc-retail-fmcg-hypermarkets',
    region: 'GCC Region',
    sectorFocus: 'Store Operations, FMCG & Loss Prevention',
    title: 'GCC Retail Chains, FMCG & Hypermarket Logistics',
    description:
      'Driving POS inventory accuracy, shrinkage elimination, store-level P&L optimization, and omnichannel fulfillment across high-velocity supermarket and hypermarket networks.',
    industries: ['Hypermarkets & Retail', 'FMCG Supply Chain', 'Loss Prevention & POS', 'ERP Inventory Control'],
    imageUrl: '/assets/aistudio/waqas_GCC_supermarket_c79a9d01.jpg',
    imageAlt:
      'M Waqas Gondal targeting GCC retail and hypermarket leaders including noon.com, BinDawood, Carrefour, LuLu Hypermarket, and Spinneys',
  },
  {
    id: 'vertical-industrial-mills',
    region: 'Global & Regional Mills',
    sectorFocus: 'Cross-Functional Operations & ERP Command',
    title: 'Multi-Site Industrial Manufacturing & Global Logistics',
    description:
      'Full-cycle operational supervision uniting factory floor productivity, internal financial audits, custom ERP reporting, and cross-border freight execution.',
    industries: ['Plant Operations', 'Accounting & Finance', 'Internal Audit', 'Project Management'],
    imageUrl: '/assets/aistudio/waqas_supermarket_2a6a7aed.jpg',
    imageAlt:
      'M Waqas Gondal Senior Management and Operations overview for industrial manufacturing and global logistics',
  },
];

export const KEY_METRICS: KeyMetric[] = [
  {
    value: '18+ Years',
    label: 'Executive Leadership',
    detail: 'General management, P&L stewardship, and multi-site turnarounds',
  },
  {
    value: '35% Growth',
    label: 'Revenue Turnaround Achieved',
    detail: 'Delivered at Rosh Rice Mills through operational discipline',
  },
  {
    value: '3 Countries',
    label: 'Pakistan, Uganda & Kenya (East Africa)',
    detail: 'Domestic industrial leadership and East African cross-border trade',
  },
  {
    value: 'Custom ERP',
    label: 'Real-Time Audit & Control',
    detail: 'End-to-end "Accounting Made Easy (AME)" rolled out in 3 months',
  },
];

export const CORE_COMPETENCIES: Competency[] = [
  {
    index: '01',
    title: 'Store & Commercial Operations',
    summary:
      'Directing high-volume retail branches, commercial distribution hubs, and factory floor teams with clear daily accountability and SLA execution.',
    focusAreas: ['Multi-branch governance', 'Commercial P&L ownership', 'Sales & margin velocity'],
    iconKey: 'store',
  },
  {
    index: '02',
    title: 'Supply Chain & Cross-Border Logistics',
    summary:
      'Managing regional procurement, warehousing, customs compliance, and multi-corridor distribution networks across South Asia and East Africa.',
    focusAreas: ['East African corridor trade', 'Procurement & dispatch sync', 'Lead-time compression'],
    iconKey: 'globe',
  },
  {
    index: '03',
    title: 'Financial Planning & Internal Audit',
    summary:
      'Designing chart-of-accounts structures, separating owner/business ledgers, and institutionalizing full-cycle audit controls that eliminate blind spots.',
    focusAreas: ['Ledger standardization', 'Cash-flow & working capital', 'Forensic variance audits'],
    iconKey: 'audit',
  },
  {
    index: '04',
    title: 'Custom ERP & POS Deployment',
    summary:
      'Translating complex floor-level workflows into tailored ERP and POS architectures, backed by structured staff training and zero-disruption cutovers.',
    focusAreas: ['Production-to-finance sync', 'POS inventory reconciliation', '90-day staff onboarding'],
    iconKey: 'erp',
  },
  {
    index: '05',
    title: 'Cost Reduction & Loss Prevention',
    summary:
      'Identifying hidden operational leakages across procurement, milling yields, shrinkage, and overhead—converting waste directly into EBITDA.',
    focusAreas: ['Shrinkage & pilferage control', 'Yield & batch optimization', 'Vendor rate renegotiation'],
    iconKey: 'cost',
  },
  {
    index: '06',
    title: 'Data Analytics & Digital CRM',
    summary:
      'Applying structured business intelligence, CRM discipline, and automated reporting cadences to give leadership real-time commercial visibility.',
    focusAreas: ['Executive KPI dashboards', 'Customer retention tracking', 'Demand & margin forecasting'],
    iconKey: 'analytics',
  },
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'rosh-rice-turnaround',
    index: 'Case Study 01',
    organization: 'Rosh Rice Mills',
    region: 'Pakistan',
    timeframe: 'Operational Turnaround',
    title: '35% Revenue Growth & Operational Turnaround',
    headlineMetric: '+35% Revenue Growth',
    summary:
      'Spearheaded a comprehensive operational restructuring combining process automation, tighter inventory controls, and disciplined cost-reduction frameworks across milling and commercial dispatch.',
    imageUrl: '/src/assets/images/project_rice_mills_operations_1796121959224.jpg',
    imageAlt: 'Automated commercial rice milling and processing floor at Rosh Rice Mills',
    challenge:
      'Fragmented production scheduling, unstandardized raw paddy inventory tracking, and rising unit processing costs were compressing net margins and limiting throughput capacity during peak harvest windows.',
    intervention: [
      'Audited end-to-end milling workflows from raw grain intake and moisture grading through hulling, sorting, bagging, and commercial dispatch.',
      'Instituted batch-level inventory reconciliation and automated weighbridge-to-ledger capture to eliminate unrecorded yield losses.',
      'Restructured procurement timing, shift utilization, and energy/maintenance schedules to lower unit conversion costs while expanding commercial fulfillment capacity.',
    ],
    governanceControls: [
      'Daily batch yield vs. dispatch variance reporting',
      'Segregated raw stock, work-in-progress, and finished-goods controls',
      'Weekly P&L margin reviews by grade and buyer segment',
    ],
    outcomes: [
      { metric: '+35%', label: 'Net Revenue Growth' },
      { metric: '100%', label: 'Batch Stock Traceability' },
      { metric: 'Zero', label: 'Unreconciled Dispatch Gaps' },
    ],
  },
  {
    id: 'ame-custom-erp',
    index: 'Case Study 02',
    organization: 'Accounting Made Easy (AME)',
    region: 'Pakistan',
    timeframe: '3-Month Design & Rollout',
    title: 'Custom ERP Software Deployment ("Accounting Made Easy - AME")',
    headlineMetric: '3-Month Full Rollout',
    summary:
      'Designed, tested, and deployed a custom ERP platform with full floor-level staff training in under 90 days—unifying production, finance, and commercial sales in real time.',
    imageUrl: '/src/assets/images/project_erp_systems_1796121959220.jpg',
    imageAlt: 'Executive operations monitor displaying real-time ERP financial ledgers and inventory flows',
    challenge:
      'Off-the-shelf accounting software failed to reflect agro-industrial processing nuances, leaving finance teams waiting weeks to reconcile factory production logs against sales invoices and receivables.',
    intervention: [
      'Architected the business logic and chart-of-accounts workflow for "Accounting Made Easy (AME)" directly around live factory, warehouse, and sales-desk transactions.',
      'Conducted rigorous parallel-run testing against legacy manual ledgers to verify zero trial-balance drift prior to full cutover.',
      'Designed role-based SOPs and led hands-on training for clerks, storekeepers, and finance officers—achieving full operational adoption within 3 months.',
    ],
    governanceControls: [
      'Real-time coupling of inventory movements to general ledger postings',
      'Role-based approval gates for credit limits and purchase vouchers',
      'Automated daily closing summaries for executive review',
    ],
    outcomes: [
      { metric: '3 Months', label: 'Design to Live Adoption' },
      { metric: 'Real-Time', label: 'Production-Finance Sync' },
      { metric: '3 Depts', label: 'Unified on Single Ledger' },
    ],
  },
  {
    id: 'east-africa-audits-logistics',
    index: 'Case Study 03',
    organization: 'Chatha Investments & Smart Com Ltd',
    region: 'Uganda & Kenya (East Africa)',
    timeframe: 'Regional Mandate',
    title: 'Cross-Border Logistics & Full-Cycle Internal Audits',
    headlineMetric: '2-Country Audit & Compliance',
    summary:
      'Standardized financial ledgers, cleanly separated personal and corporate accounts, and instituted compliant cross-border distribution controls across Uganda and Kenya.',
    imageUrl: '/src/assets/images/project_east_africa_logistics_1796121959793.jpg',
    imageAlt: 'East African containerized freight and regional distribution hub at golden hour',
    challenge:
      'Rapid commercial growth across East African corridors had outpaced back-office controls, resulting in commingled owner-company cash flows, inconsistent branch ledgers, and cross-border compliance friction.',
    intervention: [
      'Executed full-cycle internal audits across multi-currency receivables, warehouse stock, and regional distribution branches in Uganda and Kenya.',
      'Formally decoupled personal and corporate accounts, establishing clean equity, drawings, and inter-branch reconciliation ledgers.',
      'Standardized cross-border dispatch documentation, customs compliance checklists, and transit-loss verification protocols.',
    ],
    governanceControls: [
      'Monthly branch-level trial balance & bank reconciliation sign-off',
      'Strict segregation of personal drawings from operating working capital',
      'End-to-end waybill and customs clearance audit trail',
    ],
    outcomes: [
      { metric: '2 Nations', label: 'Uganda & Kenya Harmonized' },
      { metric: '100%', label: 'Account Separation Clarity' },
      { metric: 'Full-Cycle', label: 'Audit Readiness Restored' },
    ],
  },
];

export const CAREER_TIMELINE: CareerRole[] = [
  {
    id: 'md-rosh',
    period: 'Senior Executive Tenure',
    role: 'Managing Director',
    organization: 'Rosh Rice Mills',
    location: 'Hafizabad, Pakistan',
    mandate:
      'Full P&L, manufacturing operations, procurement strategy, and commercial growth leadership for high-capacity rice milling and distribution.',
    highlights: [
      'Delivered 35% revenue growth through process automation, batch inventory controls, and disciplined margin optimization.',
      'Spearheaded the design, testing, and 3-month deployment of the custom "Accounting Made Easy (AME)" ERP unifying production, sales, and finance.',
      'Built resilient supplier relationships and tightened working-capital cycles across seasonal harvest procurement.',
    ],
  },
  {
    id: 'fin-ops-mgr',
    period: 'Executive Operations & Finance',
    role: 'Finance & Operations Manager',
    organization: 'Industrial & Commercial Operations',
    location: 'Pakistan',
    mandate:
      'Bridging corporate financial planning with daily plant and commercial execution—ensuring cost discipline, vendor governance, and reliable reporting.',
    highlights: [
      'Established structured budgeting, variance tracking, and cost-per-unit benchmarks across operations.',
      'Streamlined accounts payable/receivable cycles and instituted preventive controls to curb operational leakage.',
      'Partnered with leadership to translate floor-level operational data into actionable cash-flow forecasts.',
    ],
  },
  {
    id: 'branch-mgr-telecom',
    period: 'East Africa Telecom Leadership',
    role: 'Branch Manager',
    organization: 'Orange & Warid Telecom Uganda',
    location: 'Uganda (East Africa)',
    mandate:
      'Directed frontline retail and commercial branch operations, customer acquisition targets, POS stock accountability, and team performance in a competitive telecom market.',
    highlights: [
      'Managed high-volume retail store operations, subscriber onboarding, and dealer network fulfillment.',
      'Enforced strict POS inventory reconciliation, cash-handling protocols, and daily branch compliance audits.',
      'Coached sales and customer-care teams to exceed commercial KPIs while maintaining high service standards.',
    ],
  },
  {
    id: 'internal-auditor',
    period: 'Regional Audit & Governance',
    role: 'Internal Auditor',
    organization: 'Chatha Investments & Smart Com Ltd',
    location: 'Uganda & Kenya (East Africa)',
    mandate:
      'Led full-cycle internal audits, ledger standardization, and cross-border distribution compliance across East African commercial entities.',
    highlights: [
      'Audited multi-branch financial statements, stock movements, and vendor settlements across Uganda and Kenya.',
      'Separated commingled personal and corporate accounts into transparent, audit-ready financial ledgers.',
      'Designed standard operating procedures for cross-border logistics documentation and loss prevention.',
    ],
  },
];

export const GOOGLE_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'google-bi',
    title: 'Google Business Intelligence',
    issuer: 'Google · Coursera',
    program: 'Professional Certificate (4 Courses)',
    issueDate: 'Aug 26, 2026',
    credentialId: '1K9ET4EJN7LD',
    verifyUrl: 'https://coursera.org/verify/professional-cert/1K9ET4EJN7LD',
    pdfUrl: '/assets/aistudio/Coursera_1K9ET4EJN7LD_c1600515.pdf',
    domain: 'Executive Analytics & BI',
    highlights: [
      'Foundations of Business Intelligence',
      'The Path to Insights: Data Models and Pipelines',
      'Decisions, Decisions: Dashboards and Reports',
      'Accelerate Your Job Search with AI',
    ],
  },
  {
    id: 'google-pm',
    title: 'Google Project Management',
    issuer: 'Google · Coursera',
    program: 'Professional Certificate (7 Courses)',
    issueDate: 'Jun 17, 2026',
    credentialId: 'LT99FNMK7D7Z',
    verifyUrl: 'https://coursera.org/verify/professional-cert/LT99FNMK7D7Z',
    pdfUrl: '/assets/aistudio/Coursera_LT99FNMK7D7Z_c0100532.pdf',
    domain: 'Execution & Delivery',
    highlights: [
      'Foundations of Project Management',
      'Project Initiation, Planning & Execution',
      'Agile Project Management',
      'Capstone: Applying Project Management in the Real World',
    ],
  },
  {
    id: 'google-cybersecurity',
    title: 'Google Cybersecurity',
    issuer: 'Google · Coursera',
    program: 'Professional Certificate (9 Courses)',
    issueDate: 'Nov 27, 2026',
    credentialId: '597E34WFXG6H',
    verifyUrl: 'https://coursera.org/verify/professional-cert/597E34WFXG6H',
    pdfUrl: '/assets/aistudio/Coursera_597E34WFXG6H_0bc31f2e.pdf',
    domain: 'Risk & Controls',
    highlights: [
      'Security Risk Management & Network Security',
      'Linux, SQL & Python Task Automation',
      'Assets, Threats, Vulnerabilities & SIEM',
      'Detection, Response & Mitigation Controls',
    ],
  },
  {
    id: 'google-ai',
    title: 'Google AI',
    issuer: 'Google · Coursera',
    program: 'Professional Certificate (8 Courses)',
    issueDate: 'Nov 29, 2026',
    credentialId: 'HCX0MB87LYM8',
    verifyUrl: 'https://coursera.org/verify/professional-cert/HCX0MB87LYM8',
    pdfUrl: '/assets/aistudio/Coursera_HCX0MB87LYM8_7fd68ce2.pdf',
    domain: 'Applied AI Operations',
    highlights: [
      'AI Fundamentals, Research & Planning',
      'AI for Data Analysis & Communication',
      'AI for App Building & Deployment',
      '20+ Practical Workplace AI Artifacts',
    ],
  },
  {
    id: 'google-it-support',
    title: 'Google IT Support',
    issuer: 'Google · Coursera',
    program: 'Professional Certificate (6 Courses)',
    issueDate: 'May 24, 2026',
    credentialId: 'LLWEXWZ27J5U',
    verifyUrl: 'https://coursera.org/verify/professional-cert/LLWEXWZ27J5U',
    pdfUrl: '/assets/aistudio/Coursera_LLWEXWZ27J5U_50bbad93.pdf',
    domain: 'Systems Infrastructure',
    highlights: [
      'Technical Support Fundamentals',
      'Computer Networking & Operating Systems',
      'System Administration & IT Infrastructure',
      'IT Security Defense Protocols',
    ],
  },
  {
    id: 'google-job-ai',
    title: 'Accelerate Your Job Search with AI',
    issuer: 'Google · Coursera',
    program: 'Specialization Certificate (4 Courses)',
    issueDate: 'May 23, 2026',
    credentialId: '3DXLJZ61OUJ4',
    verifyUrl: 'https://coursera.org/verify/specialization/3DXLJZ61OUJ4',
    pdfUrl: '/assets/aistudio/Coursera_3DXLJZ61OUJ4_9509d30f.pdf',
    domain: 'Executive Career Strategy',
    highlights: [
      'Uncover Transferable Skills with AI',
      'Strategic Positioning with Gemini & NotebookLM',
      'Executive Portfolio & Identity Structuring',
      'Interview Readiness & Leadership Narratives',
    ],
  },
];

export const DIGITAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'idm-pakistan',
    title: 'Advance Digital Marketing Training Program',
    issuer: 'IDM Pakistan (Institute of Digital Marketing)',
    program: 'Certificate of Completion',
    issueDate: 'Aug 08, 2026',
    credentialId: '98092',
    pdfUrl: '/assets/aistudio/idmpakistan_1df449d1.pdf',
    domain: 'IDM Pakistan · Advanced Growth',
    highlights: [
      'Full-funnel digital commercial acquisition strategy',
      'Campaign performance analytics & conversion governance',
      'Completed all advanced digital marketing modules',
    ],
  },
  {
    id: 'digiskills-bi',
    title: 'Data Analytics and Business Intelligence',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-04 (Aug–Oct 2026)',
    issueDate: 'Nov 18, 2026',
    credentialId: 'JRXAHCTMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Data_Analytics___Business_Intelligence__JRXAHCTMK_fc010d3b.pdf',
    domain: 'DigiSkills.pk · Analytics & BI',
    highlights: [
      'Operational reporting models & KPI visualization',
      'Data cleansing, transformation & executive insights',
    ],
  },
  {
    id: 'digiskills-ecommerce',
    title: 'E-Commerce Management',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-03 (Apr–Jul 2026)',
    issueDate: 'Jul 20, 2026',
    credentialId: 'HJ9SB49MK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/E-Commerce_Managment_HJ9SB49MK_e655dab7.pdf',
    domain: 'DigiSkills.pk · Digital Retail',
    highlights: [
      'Digital storefront operations, catalog & fulfillment workflows',
      'Marketplace unit economics & payment reconciliation',
    ],
  },
  {
    id: 'digiskills-digital-marketing',
    title: 'Digital Marketing',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-01 (Aug–Nov 2025)',
    issueDate: 'Dec 17, 2025',
    credentialId: '3J5ZYBKMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Digital_Marketing_3J5ZYBKMK_c7430694.pdf',
    domain: 'DigiSkills.pk · Commercial CRM',
    highlights: [
      'Search, social, and customer acquisition channels',
      'Digital brand positioning & lead attribution',
    ],
  },
  {
    id: 'digiskills-wordpress',
    title: 'WordPress',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-03 (Apr–Jul 2026)',
    issueDate: 'Jul 20, 2026',
    credentialId: 'HYZXRJDMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Wordpress_HYZXRJDMK_b82b35b6.pdf',
    domain: 'DigiSkills.pk · Web Publishing',
    highlights: [
      'Corporate web architecture & WooCommerce integration',
      'CMS governance, performance & content publishing',
    ],
  },
  {
    id: 'digiskills-creative-writing',
    title: 'Creative Writing',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-04 (Aug–Oct 2026)',
    issueDate: 'Nov 18, 2026',
    credentialId: 'TNSCECJMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Creative_Writing__TNSCECJMK_b104dbe8.pdf',
    domain: 'DigiSkills.pk · Executive Communication',
    highlights: [
      'Structured persuasive writing & thought-leadership drafting',
      'Editorial storytelling & business copy clarity',
    ],
  },
  {
    id: 'digiskills-graphic-design',
    title: 'Graphic Design',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-02 (Dec 2025–Mar 2026)',
    issueDate: 'Mar 14, 2026',
    credentialId: '7ECF75AMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Graphic_Design__7ECF75AMK_2a13a857.pdf',
    domain: 'DigiSkills.pk · Brand Presentation',
    highlights: [
      'Visual identity systems & executive deck presentation',
      'Commercial layout composition & branding assets',
    ],
  },
  {
    id: 'digiskills-video',
    title: 'Video Editing, Animation and Vlogging',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-02 (Dec 2025–Mar 2026)',
    issueDate: 'Mar 14, 2026',
    credentialId: '4B3ABJYMK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Video_Editing_Animation___Vlogging__4B3ABJYMK_b8ebfa0f.pdf',
    domain: 'DigiSkills.pk · Media Production',
    highlights: [
      'Corporate storytelling, post-production & motion graphics',
      'Executive briefing & digital training video assembly',
    ],
  },
  {
    id: 'digiskills-freelancing',
    title: 'Freelancing',
    issuer: 'DigiSkills.pk · Ignite · Virtual University',
    program: 'DSTP3.0-Batch-01 (Aug–Nov 2025)',
    issueDate: 'Dec 17, 2025',
    credentialId: '5NTRFX3MK',
    verifyUrl: 'https://digiskills.pk/verify',
    pdfUrl: '/assets/aistudio/Freelancer_5NTRFX3MK_56809709.pdf',
    domain: 'DigiSkills.pk · Remote Advisory',
    highlights: [
      'International client engagement & scope management',
      'Remote operations consulting & milestone delivery',
    ],
  },
];
