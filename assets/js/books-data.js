/* ==========================================================================
   Carvinowledge Press — Books & Publications Catalogue Data
   ISBNs sourced from CNP List of Titles_December 2016.xls & catalogue records;
   Descriptions sourced from Contents PDFs & cover flyers.
   ========================================================================== */

window.CARVI_BOOKS = [
  // --- LATEST 5.0 RELEASES ---
  {
    id: 'fm-mentor-5',
    title: 'Financial Management — Mentor 5.0',
    author: 'Prof. Om Trivedi',
    edition: 'Edition 5.0',
    language: 'English',
    binding: 'Paperback',
    pages: 'Comprehensive Practice Edition',
    isbn13: '978-93-84833-92-3',
    price: 'Enquire for Latest MRP',
    cover: 'assets/img/books/fm-mentor-5.png',
    amazonUrl: 'https://www.amazon.in/s?k=Carvinowledge+Press+Om+Trivedi',
    description: 'A structured Financial Management question bank and mentoring companion designed for analytical clarity, step-by-step numerical practice, and exam mastery.',
    highlights: [
      'Structured problem-solving approach with step-by-step workings',
      'Chapter-wise weightage and exam-pattern practice',
      'Curated by Prof. Om Trivedi'
    ],
    contents: [
      'Scope & Objectives of Financial Management',
      'Time Value of Money & Cost of Capital',
      'Capital Structure & Leverage Decisions',
      'Capital Budgeting & Investment Appraisal',
      'Working Capital & Dividend Decisions'
    ]
  },
  {
    id: 'fm-simplified-5',
    title: 'Financial Management — Simplified 5.0',
    author: 'Prof. Om Trivedi',
    edition: 'Edition 5.0',
    language: 'English',
    binding: 'Paperback',
    pages: 'Concept & Formula Compendium',
    isbn13: '978-93-84833-88-6',
    price: 'Enquire for Latest MRP',
    cover: 'assets/img/books/fm-simplified-5.png',
    amazonUrl: 'https://www.amazon.in/s?k=Carvinowledge+Press+Om+Trivedi',
    description: 'Core concepts, visual graphs, and formula summaries for Financial Management, pairing lucid theory with worked examples for rapid self-study.',
    highlights: [
      'Lucid concept notes with visual graphs and tables',
      'Formula summaries for fast exam revision',
      'Worked examples bridging theory and numerical application'
    ],
    contents: [
      'Financial Analysis & Planning',
      'Financing Decisions & Cost of Capital',
      'Investment Decisions & Risk Analysis',
      'Management of Working Capital & Cash',
      'Quick Revision Formula Charts'
    ]
  },
  {
    id: 'sm-mentor-5',
    title: 'Strategic Management — Mentor 5.0 (Question Bank)',
    author: 'Prof. Om Trivedi',
    edition: 'Edition 5.0',
    language: 'English',
    binding: 'Paperback',
    pages: 'Question Bank & Analytics',
    isbn13: 'Latest 5.0 Series',
    price: 'Enquire for Latest MRP',
    cover: 'assets/img/books/sm-mentor-5.png',
    amazonUrl: 'https://www.amazon.in/s?k=Carvinowledge+Press+Om+Trivedi',
    description: 'Strategic Management question bank featuring chapter-wise study analytics, case-based MCQs, and structured exam answers with key terminology.',
    highlights: [
      'Chapter-wise exam analytics ("Focus More Here" insights)',
      'Case scenarios & MCQs aligned with exam pattern',
      'Model answers written with key exam keywords'
    ],
    contents: [
      'Introduction to Strategic Management',
      'Strategic Analysis: External & Internal Environment',
      'Strategic Choices & Competitive Advantage',
      'Strategy Implementation & Evaluation',
      'Case-Based Integrated Question Sets'
    ]
  },
  {
    id: 'sm-simplified-5',
    title: 'Strategic Management — Simplified 5.0 (Talk-Book)',
    author: 'Prof. Om Trivedi',
    edition: 'Edition 5.0',
    language: 'English',
    binding: 'Paperback',
    pages: 'Talk-Book Edition',
    isbn13: 'Latest 5.0 Series',
    price: 'Enquire for Latest MRP',
    cover: 'assets/img/books/sm-simplified-5.png',
    amazonUrl: 'https://www.amazon.in/s?k=Carvinowledge+Press+Om+Trivedi',
    description: 'An engaging conversational Talk-Book translating strategic management frameworks into real-world corporate stories and structured revision notes.',
    highlights: [
      'Conversational Talk-Book format for effortless reading',
      'Real-world corporate strategy examples',
      'Structured headings, memory cues, and bulleted takeaways'
    ],
    contents: [
      'Strategic Management Foundations',
      'Dynamics of Competitive Strategy',
      'Strategic Analysis Tools & Matrices',
      'Corporate, Business & Functional Strategies',
      'Strategic Control & Leadership'
    ]
  },
  {
    id: 'sm-booster-5',
    title: 'Strategic Management — Booster 5.0 (Chart Book)',
    author: 'Prof. Om Trivedi',
    edition: 'Edition 5.0',
    language: 'English',
    binding: 'Paperback',
    pages: 'Visual Chart Book',
    isbn13: 'Latest 5.0 Series',
    price: 'Enquire for Latest MRP',
    cover: 'assets/img/books/sm-booster-5.png',
    amazonUrl: 'https://www.amazon.in/s?k=Carvinowledge+Press+Om+Trivedi',
    description: 'A high-impact visual chart book built for fast pre-exam revision of Strategic Management frameworks, flow diagrams, and key statutory terms.',
    highlights: [
      'Visual charts, mind maps, and flow diagrams',
      'Built for rapid pre-exam revision',
      'Highlights high-scoring terminology and keywords'
    ],
    contents: [
      'One-Page Chapter Mind Maps',
      'BCG, Ansoff & Porter Framework Charts',
      'Strategy Execution Flowcharts',
      'Rapid Keyword Recall Sheets'
    ]
  },

  // --- TITLES FROM CNP LIST OF TITLES & CONTENTS PDFs ---
  {
    id: 'cpt-practice-kit',
    title: "Carvinowledge's CPT Practice Kit (6 Modules)",
    author: 'Carvinowledge',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback (6-Module Set)',
    pages: '6 Modules • 11,000+ MCQs',
    isbn13: '978-93-5143-429-0',
    price: '₹945 (Set of 6 Modules)',
    cover: 'assets/img/books/cpt-practice-kit.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351434290',
    description: 'Six-module self-practice kit with over 11,000 MCQs across Accounting, Mercantile Laws, Economics, and Quantitative Aptitude, plus 2,000+ solved past-year MCQs and 12 MTPs.',
    highlights: [
      'Over 11,000 MCQs & 2,000+ solved past-year MCQs (Solved Analyzer 1 & 2)',
      'Concept-wise "Chapter at a Glance" summaries for quick recap',
      '12 Model Test Papers (MTPs) with Answer Keys & 12 OMR sheets'
    ],
    contents: [
      'Module 1: Fundamentals of Accounting (2,500+ MCQs)',
      'Module 2: Mercantile Laws (2,000+ MCQs)',
      'Module 3: General Economics (3,000+ MCQs)',
      'Module 4: Quantitative Aptitude (3,500+ MCQs)',
      'Module 5: Solved Analyzer 1 & 2 (Step-wise Solutions & Trend Analysis)',
      'Module 6: 12 Model Test Papers & OMR Sheets'
    ]
  },
  {
    id: 'cpt-question-bank',
    title: "Carvinowledge's CPT Question Bank (MCQs) — Vol. 1 & 2",
    author: 'Jha, Katheria & Trivedi (Ed. CA Jaspreet Singh Johar)',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback (2 Volumes)',
    pages: '2 Volumes • 11,000+ MCQs',
    isbn13: '978-93-84833-32-9',
    price: '₹925 (Set of 2 Volumes)',
    cover: 'assets/img/books/cpt-question-bank.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833329',
    description: 'Two-volume practice bank covering Accounting, Mercantile Laws, General Economics, and Quantitative Aptitude with chapter summaries, trend analysis, and 11 Model Test Papers.',
    highlights: [
      'Vol. 1 covers Fundamentals of Accounting (3,000+ MCQs) & Mercantile Laws (2,000+ MCQs)',
      'Vol. 2 covers General Economics (3,000+ MCQs) & Quantitative Aptitude (3,500+ MCQs)',
      'Includes 11 Model Test Papers, 2,200 curated MCQs & 11 OMR sheets'
    ],
    contents: [
      'Part 1: Fundamentals of Accounting (60 Marks)',
      'Part 2: Mercantile Laws (40 Marks)',
      'Part 3: General Economics (50 Marks)',
      'Part 4: Quantitative Aptitude (50 Marks)',
      'Part 5: 11 Model Test Papers, Answer Keys & OMR Sheets'
    ]
  },
  {
    id: 'cost-accounting-ipc',
    title: 'Cost Accounting — Theory and Practice',
    author: 'CA Rajesh Makkar',
    edition: '15th Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '15 Chapters + Glossary',
    isbn13: '978-93-5143-674-4',
    price: '₹650',
    cover: 'assets/img/books/cost-accounting-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351436744',
    description: 'Explains cost concepts, material, labour, overheads, cost sheets, job/contract/process costing, marginal & standard costing, and budgetary control with 500+ solved problems.',
    highlights: [
      '15 comprehensive chapters from Basic Concepts to Budgetary Control',
      'Costing Snapshots, Author’s Notes & 500+ solved practice problems',
      'Solved questions of past 30 examinations + Costing Glossary'
    ],
    contents: [
      'Basic Concepts, Material Cost, Labour & Overheads',
      'Cost Sheet, Integrated & Non-integrated Accounts, Reconciliation',
      'Job & Batch, Contract, Process, Joint & By-Products, Operating Costing',
      'Marginal Costing, Standard Costing & Budgets and Budgetary Control'
    ]
  },
  {
    id: 'financial-management-ipc',
    title: 'Financial Management — Theory and Practice',
    author: 'CA Rajesh Makkar',
    edition: '15th Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '12 Chapters + Tables & Glossary',
    isbn13: '978-93-5143-673-7',
    price: '₹675',
    cover: 'assets/img/books/financial-management-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351436737',
    description: 'Covers time value of money, ratio & cash flow analysis, cost of capital, capital budgeting, working capital, treasury, and debtors management with 600+ solved problems.',
    highlights: [
      '12 structured chapters plus CVF/CVFA/PVF/PVFA financial tables',
      'Finance Snapshots, Author’s Notes & 600+ solved practice problems',
      'Solved questions of past 30 examinations + Glossary'
    ],
    contents: [
      'Scope of FM, Time Value of Money, Financial Analysis & Cash/Fund Flow',
      'Cost of Capital, Capital Structure, Business & Financial Risk',
      'Types of Financing & Investment Decisions (Capital Budgeting)',
      'Working Capital, Treasury & Cash, and Sundry Debtors Management'
    ]
  },
  {
    id: 'information-technology-ipc',
    title: 'Understanding Information Technology (A Self-Study Module)',
    author: 'Om S Trivedi',
    edition: '3rd Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '5 Parts • 11 Chapters + Glossary',
    isbn13: '978-93-5143-678-2',
    price: '₹360',
    cover: 'assets/img/books/information-technology-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351436782',
    description: 'Covers Business Process Management, computing & DBMS fundamentals, telecommunications, OSI networking, ERP/CRM/CBS business systems, and business process automation.',
    highlights: [
      '5 structured parts across 11 chapters with ER diagrams & flowcharts',
      'Covers BPM, Cloud/Grid Computing, E-Commerce, ERP, CRM, SCM & CBS',
      'Includes IT focus boxes, caselets & dedicated IT Glossary'
    ],
    contents: [
      'Part 1: Business Process Management (BPM), Role of IT & Mapping Systems',
      'Part 2: Information Systems, Computing, DBMS & SDLC',
      'Part 3: Telecommunications, OSI Model, Network Security & E-Commerce',
      'Part 4 & 5: TPS, MIS, ERP/CRM/AIS & Business Process Automation'
    ]
  },
  {
    id: 'strategic-management-ipc',
    title: 'Understanding Strategic Management (A Self-Study Module)',
    author: 'Om S Trivedi & Foram Atul Doshi',
    edition: '5th Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '7 Chapters + Strategic Snapshots',
    isbn13: '978-93-5143-747-5',
    price: '₹250',
    cover: 'assets/img/books/strategic-management-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351437475',
    description: 'Self-study guide covering business environment, PESTLE & Porter’s Five Forces, SWOT/BCG/GE portfolio analysis, corporate & functional strategies, BPR, TQM, and Six Sigma.',
    highlights: [
      '7 comprehensive chapters with exam weightage bar charts',
      'Covers PESTLE, SWOT, BCG, ADL, GE Matrix, BPR, TQM & Six Sigma',
      'Includes Strategic Snapshots for quick revision & Glossary'
    ],
    contents: [
      'Ch 1–2: Business Environment, Policy & Strategic Management Process',
      'Ch 3–4: Strategic Analysis (SWOT, BCG, GE) & Corporate Strategic Planning',
      'Ch 5–6: Functional Strategy, Structure, Leadership & Control',
      'Ch 7: Reaching Strategic Edge (BPR, Benchmarking, TQM, Six Sigma)'
    ]
  },
  {
    id: 'company-law-ipc',
    title: 'Company Law Made Easy',
    author: 'CA Rajiv Singh',
    edition: '2nd Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '14 Chapters • Companies Act, 2013',
    isbn13: '978-93-5143-398-9',
    price: '₹250',
    cover: 'assets/img/books/company-law-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351433989',
    description: 'Explains Companies Act, 2013 provisions across 14 chapters—from incorporation, MOA/AOA, prospectus, and share capital to deposits, debentures, charges, and general meetings.',
    highlights: [
      'Covers Sections 1 to 122 of the Companies Act, 2013 across 14 chapters',
      'Includes flowcharts, diagrams, tables & Author’s Notes',
      'Incorporates last 25 exams’ solved questions & computerised environment'
    ],
    contents: [
      'Nature, Classification & Incorporation of Companies; MOA & AOA',
      'Prospectus, Allotment, Shares, Share Capital & Transfer/Transmission',
      'Membership, Public Deposits, Debentures & Registration of Charges',
      'General Meetings & Company Law in a Computerised Environment'
    ]
  },
  {
    id: 'ethics-communication-ipc',
    title: 'Understanding Ethics and Communication (A Self-Study Module)',
    author: 'Eesha Narang & Om S Trivedi',
    edition: '3rd Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '16 Chapters + Language Appendix',
    isbn13: '978-93-5143-372-9',
    price: '₹225',
    cover: 'assets/img/books/ethics-communication-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351433729',
    description: 'Two-part module covering business ethics, CSR, corporate governance, and workplace ethics alongside business communication, group dynamics, and legal deeds & documents.',
    highlights: [
      '16 chapters split cleanly across Ethics (Ch 1–6) and Communication (Ch 7–16)',
      'Includes Summary for Quick Revision & previous year exam questions',
      'Dedicated Appendix on Learning Language Skills for Better Communication'
    ],
    contents: [
      'Part 1 (Ethics): Business Ethics, Corporate Governance, CSR, Workplace & Finance Ethics',
      'Part 2 (Communication): Media, Barriers, Written & Interpersonal Communication',
      'Group Dynamics, Corporate Culture & Legal Deeds/Documents',
      'Appendix: Learning Language Skills for Better Communication'
    ]
  },
  {
    id: 'direct-tax-ipc',
    title: 'Taxation — Direct Tax (A Student’s Guide)',
    author: 'CA Arvind Dubey',
    edition: '14th Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '16 Chapters • 500+ Problems',
    isbn13: '978-93-5143-397-2',
    price: '₹560',
    cover: 'assets/img/books/direct-tax-ipc.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351433972',
    description: 'Covers Income Tax Act, 1961 across 16 chapters—residential status, five heads of income, clubbing, set-off, Chapter VI-A deductions, TDS, advance tax, trusts, and returns.',
    highlights: [
      '16 structured chapters with nearly 500 practical problems',
      'Detailed section-by-section coverage of all five heads of income',
      'Includes topic-wise past exam questions & Income Exempt Appendix'
    ],
    contents: [
      'Basic Concepts & Residential Status (Sections 5 to 9)',
      'Salary, House Property, PGBP, Capital Gains & Other Sources',
      'Agricultural Income, Clubbing, Set-Off & Chapter VI-A Deductions',
      'TDS/TCS, Advance Tax, Charitable Trusts, HUF/Firms & Return of Income'
    ]
  },
  {
    id: 'sfm-ca-final',
    title: 'Strategic Financial Management — Theory, Problems & Solutions',
    author: 'CA Rajesh Makkar',
    edition: '4th Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '16 Chapters • 1,000+ Problems',
    isbn13: '978-93-84833-00-8',
    price: '₹925',
    cover: 'assets/img/books/sfm-ca-final.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833008',
    description: 'Exhaustive 16-chapter SFM reference covering capital budgeting, leasing, derivatives, bond & equity valuation, portfolio theory, mutual funds, forex risk, M&A, and EVA.',
    highlights: [
      'Over 1,000 solved problems across 16 detailed chapters',
      'Covers Black-Scholes, CAPM, Markowitz, Forex Hedging & M&A Valuation',
      'Past 34 exams’ solved papers, Author’s Notes & Glossary'
    ],
    contents: [
      'Financial Policy, Capital Budgeting under Risk, Leasing & Dividend Policy',
      'Derivatives (Futures, Options, Swaps), Bond Valuation & Portfolio Theory',
      'Mutual Funds, Foreign Exchange Exposure & Risk Management',
      'Mergers & Acquisitions, Business Valuation, Money Market & FDI/FII'
    ]
  },
  {
    id: 'ama-ca-final',
    title: 'A Practical Approach to Advanced Management Accounting (Set of 3 Vols.)',
    author: 'CA Rajesh Makkar & CA Sanjay Kumar Pandey',
    edition: '2nd Edition',
    language: 'English',
    binding: 'Paperback (3-Volume Set)',
    pages: '3 Volumes • 900+ Problems',
    isbn13: '978-93-5143-364-4',
    price: '₹975 (Set of 3 Vols.)',
    cover: 'assets/img/books/ama-ca-final.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351433644',
    description: 'Three-volume set splitting Cost Management (TQM, ABC, TOC, CVP, Pricing, Standard Costing, Transfer Pricing), Operations Research (LPP, PERT-CPM, Simulation), and Theory.',
    highlights: [
      'Vol. 1: Cost Management (9 chapters including Balanced Scorecard & TOC)',
      'Vol. 2: Operations Research (LPP, Transportation, Assignment, PERT-CPM)',
      'Vol. 3: Dedicated Theory module + 900+ solved problems & 48 past papers'
    ],
    contents: [
      'Vol. 1: TQM, ABC, Target Costing, JIT, TOC, CVP, Pricing, Standard Costing & Transfer Pricing',
      'Vol. 2: Linear Programming, Transportation, Assignment, PERT-CPM, Simulation & Learning Curve',
      'Vol. 3: Complete Conceptual & Theoretical Framework'
    ]
  },
  {
    id: 'indirect-tax-ca-final',
    title: 'Exploring Indirect Tax Laws (Set of 3 Vols.)',
    author: 'CA Uttam Prakash Agarwal & CA Mahesh Gour',
    edition: '7th Edition',
    language: 'English',
    binding: 'Paperback (3-Volume Set)',
    pages: '3 Volumes • 300+ Cases',
    isbn13: '978-93-84833-30-5',
    price: '₹775 (Set of 3 Vols.)',
    cover: 'assets/img/books/indirect-tax-ca-final.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833305',
    description: 'Three-volume Indirect Tax set covering Central Excise & CENVAT Credit Rules, Customs Law with Foreign Trade Policy, and Service Tax with common statutory provisions.',
    highlights: [
      'Authored by former ICAI President CA Uttam Prakash Agarwal & CA Mahesh Gour',
      '300+ solved problems, landmark judgments & 22+ past exam papers',
      'Diagrammatic charts, summary tables & memory keys for quick recall'
    ],
    contents: [
      'Vol. 1: Central Excise Act, Classification, Valuation, CENVAT Credit & SSI',
      'Vol. 2: Customs Law, Duty Valuation & Foreign Trade Policy (FTP)',
      'Vol. 3: Service Tax Laws, Point of Taxation & Common Indirect Tax Provisions'
    ]
  },
  {
    id: 'direct-tax-ca-final',
    title: 'A Handbook on Direct Tax Laws (Set of 3 Vols.)',
    author: 'Prof. Nihit Jhaveri',
    edition: '2nd Edition',
    language: 'English',
    binding: 'Paperback (3-Volume Set)',
    pages: '3 Volumes • 38 Chapters',
    isbn13: '978-93-84833-36-7',
    price: '₹700 (Set of 3 Vols.)',
    cover: 'assets/img/books/direct-tax-ca-final.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833367',
    description: 'Three-volume Direct Tax handbook spanning 38 chapters across NRI taxation, DTAA, TDS/TCS, MAT/AMT, Transfer Pricing, Trusts, Search & Seizure, Appeals, and solved problems.',
    highlights: [
      'Vol. 1 & 2 cover 38 statutory chapters of Direct Tax Theory & Practices',
      'Vol. 3 dedicated exclusively to 500+ Problems & Solutions',
      'Covers past 25 exam papers with flowcharts, diagrams & case laws'
    ],
    contents: [
      'Part 1: NRI Taxation, DTAA, TDS/TCS, Advance Tax, DDT, MAT & Transfer Pricing',
      'Part 2: AMT, Trusts, Search & Seizure, Assessment, Appeals, AAR & Penalties',
      'Part 3: Comprehensive Practical Problems & Solutions'
    ]
  },
  {
    id: 'capital-markets-cs',
    title: 'Capital Markets and Securities Laws',
    author: 'CS Amit Vohra',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '22 Chapters + Past Papers',
    isbn13: '978-93-84833-35-0',
    price: '₹495',
    cover: 'assets/img/books/capital-markets-cs.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833350',
    description: 'Covers 22 chapters on Indian financial systems, SEBI Act, SCRA, Depositories Act, Mutual Funds, AIFs, Corporate Governance, Insider Trading, Money Markets, and Takeovers.',
    highlights: [
      '22 structured chapters plus Abbreviations & Past Year Question Papers',
      'Aligned with Companies Act, 2013 & SEBI regulatory framework',
      'Diagrammatic presentation of concepts & Master Summary for recap'
    ],
    contents: [
      'Ch 1–6: Financial System, Credit Rating, SEBI Act, SCRA & Depositories Act',
      'Ch 7–14: Intermediaries, Mutual Funds, AIFs, Listing & Corporate Governance',
      'Ch 15–22: Capital Market Instruments, IDR, Debt Markets, Insider Trading & Takeovers'
    ]
  },
  {
    id: 'cost-mgmt-accounting-cs',
    title: 'Cost and Management Accounting — Theory, Practice & MCQs',
    author: 'CA Sunil Keswani',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '19 Chapters • 2,000+ MCQs',
    isbn13: '978-93-5143-381-1',
    price: '₹475',
    cover: 'assets/img/books/cost-mgmt-accounting-cs.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351433811',
    description: 'MCQ-focused costing & management accounting guide spanning 19 chapters—from Cost Sheet and ABC to Marginal/Standard Costing, Ratio, Fund Flow, Cash Flow, and Cost Audit.',
    highlights: [
      'Over 2,000 chapter-wise MCQs with clear solutions',
      '19 detailed chapters including Activity Based Costing & Cost Audit',
      'Includes Master Summary & full-length 100-MCQ Sample Test Paper'
    ],
    contents: [
      'Ch 1–10: Cost Sheet, Material, Labour, Overheads, ABC, Job, Contract & Process Costing',
      'Ch 11–15: Reconciliation, Integrated Accounts, Budgetary, Marginal & Standard Costing',
      'Ch 16–19: Financial Statement Analysis, Funds Flow, Cash Flow & Cost Audit'
    ]
  },
  {
    id: 'industrial-labour-laws-cs',
    title: 'Industrial, Labour and General Laws (Theory, Cases & MCQs)',
    author: 'CS Amit Vohra',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '28 Chapters • 2,500+ MCQs',
    isbn13: '978-93-5143-428-3',
    price: '₹495',
    cover: 'assets/img/books/industrial-labour-laws-cs.png',
    amazonUrl: 'https://www.amazon.in/s?k=9789351434283',
    description: 'Covers 28 chapters spanning Indian labour enactments (Factories, Gratuity, Bonus, PF, ESI, Wages), Constitution of India, Torts, RTI, CPC, CrPC, and Evidence Act with 6 MTPs.',
    highlights: [
      '28 comprehensive chapters plus Legal Maxims & 6 Model Test Papers',
      '2,500+ Multiple Choice Questions (MCQs) with solutions & OMR sheets',
      'Master Summary for rapid pre-exam legal recap'
    ],
    contents: [
      'Ch 1–19: Labour Laws (Apprentices, Maternity, Trade Union, Wages, ESI, Factories, EPF)',
      'Ch 20–24: Constitution of India, Law of Torts, Limitation, Statutes & RTI Act',
      'Ch 25–28: Specific Relief Act, CPC, CrPC, Indian Evidence Act & 6 Model Test Papers'
    ]
  },
  {
    id: 'mercantile-law-cpt',
    title: 'Mercantile Law Made Easy',
    author: 'CA Ankit Oberoi',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '3 Parts • 1,000+ MCQs',
    isbn13: '978-93-5143-403-0',
    price: '₹290',
    cover: '',
    typoColor: '#1E3A5F',
    amazonUrl: 'https://www.amazon.in/s?k=9789351434030',
    description: 'Explains the Indian Contract Act, 1872, Sale of Goods Act, 1930, and Indian Partnership Act, 1932 with 200+ landmark cases, flowcharts, diagrams, and 1,000+ MCQs.',
    highlights: [
      'Over 1,000 practice MCQs and 200+ incorporated case laws',
      'Clear statutory interpretation with flowcharts & summary tables',
      'Structured across all three core mercantile statutes'
    ],
    contents: [
      'Part I: The Indian Contract Act, 1872',
      'Part II: The Sale of Goods Act, 1930',
      'Part III: The Indian Partnership Act, 1932'
    ]
  },
  {
    id: 'corporate-allied-laws-final',
    title: 'Corporate and Allied Laws',
    author: 'CA Ankit Oberoi',
    edition: '2nd Edition',
    language: 'English',
    binding: 'Paperback',
    pages: 'Comprehensive Edition',
    isbn13: '978-93-5143-746-8',
    price: '₹695',
    cover: '',
    typoColor: '#163D5C',
    amazonUrl: 'https://www.amazon.in/s?k=9789351437468',
    description: 'In-depth commentary on Corporate and Allied Laws incorporating Companies Act, 2013 amendments, SEBI regulations, FEMA, PMLA, and landmark judicial rulings.',
    highlights: [
      'Updated as per Companies Act, 2013 & allied corporate statutes',
      'Case law analysis, flowcharts, and tabular summaries',
      'Includes past examination questions and Author’s Notes'
    ],
    contents: [
      'Corporate Laws under the Companies Act, 2013',
      'SEBI, FEMA, Competition Act & Banking/Insurance Allied Laws',
      'Solved Past Examination Questions'
    ]
  },
  {
    id: 'law-ethics-governance',
    title: 'Exploring Law, Ethics and Governance',
    author: 'CA Ankit Oberoi (Ed. Eesha Narang)',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: '3 Parts • Past 25 Exams',
    isbn13: '978-93-5143-404-7',
    price: '₹595',
    cover: '',
    typoColor: '#4A2B5B',
    amazonUrl: 'https://www.amazon.in/s?k=9789351434047',
    description: 'Three-part textbook covering Industrial & Economic Laws (Contract, LLP, PMLA, Labour Laws), Corporate Laws & Governance under Companies Act 2013, and Business Ethics.',
    highlights: [
      'Covers 16 Industrial & Economic enactments plus Corporate Governance & Ethics',
      'Includes last 25 exams’ solved questions & Author’s Notes',
      'Useful for students as well as corporate & legal practitioners'
    ],
    contents: [
      'Part I: Industrial & Economic Laws (Contract, Partnership, LLP, PMLA, Labour Acts)',
      'Part II: Corporate Laws (Companies Act, 2013), Governance & Internal Audit',
      'Part III: Business Ethics & Professional Conduct'
    ]
  },
  {
    id: 'democratization-delegated-legislation',
    title: 'Democratization of Delegated Legislation',
    author: 'Dr. Sushma Sharma',
    edition: '1st Edition',
    language: 'English',
    binding: 'Hardcover / Paperback',
    pages: 'Academic Monograph',
    isbn13: '978-93-84833-39-8',
    price: 'Available via Carvinowledge / Amazon',
    cover: '',
    typoColor: '#14284B',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833398',
    description: 'A scholarly legal monograph examining parliamentary control, public consultation, and democratic accountability in delegated legislation in India.',
    highlights: [
      'In-depth constitutional and administrative law research',
      'Examines legislative scrutiny and judicial safeguards',
      'Reference monograph for law universities and libraries'
    ],
    contents: [
      'Evolution and Constitutional Validity of Delegated Legislation',
      'Parliamentary Scrutiny & Procedural Safeguards',
      'Judicial Review and Democratic Accountability'
    ]
  },
  {
    id: 'doctrines-administrative-law',
    title: 'Doctrines of Administrative Law',
    author: 'Dr. Sushma Sharma',
    edition: '1st Edition',
    language: 'English',
    binding: 'Hardcover / Paperback',
    pages: 'Academic Monograph',
    isbn13: '978-93-84833-40-4',
    price: 'Available via Carvinowledge / Amazon',
    cover: '',
    typoColor: '#1D4D4F',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833404',
    description: 'An authoritative study of foundational doctrines in Administrative Law, natural justice, proportionality, legitimate expectation, and judicial review.',
    highlights: [
      'Detailed case law synthesis for LL.B., LL.M., and legal research',
      'Structured reference format for academic libraries',
      'Clear examination of administrative discretion & fairness'
    ],
    contents: [
      'Rule of Law & Separation of Powers',
      'Principles of Natural Justice & Fair Hearing',
      'Doctrine of Proportionality & Legitimate Expectation'
    ]
  },
  {
    id: 'renaissance-short-stories',
    title: 'Renaissance: A Collection of Short Stories',
    author: 'Carvinowledge Literary Anthology',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: 'Literary Anthology',
    isbn13: '978-93-84833-18-3',
    price: 'Available via Carvinowledge / Amazon',
    cover: '',
    typoColor: '#5B3256',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833183',
    description: 'A curated anthology of contemporary short fiction showcasing diverse voices, storytelling craft, and human perspectives.',
    highlights: [
      'Curated short fiction from emerging and established writers',
      'Professionally edited and typeset print edition',
      'Published under Carvinowledge Press'
    ],
    contents: [
      'Curated Short Fiction Anthology',
      'Contemporary Narratives & Thematic Essays'
    ]
  },
  {
    id: 'african-safari-margaret-laurence',
    title: 'The African Safari of Margaret Laurence',
    author: 'Literary Criticism & Studies',
    edition: '1st Edition',
    language: 'English',
    binding: 'Paperback',
    pages: 'Literary Study',
    isbn13: '978-93-84833-15-2',
    price: 'Available via Carvinowledge / Amazon',
    cover: '',
    typoColor: '#7A3E1D',
    amazonUrl: 'https://www.amazon.in/s?k=9789384833152',
    description: 'A critical literary study tracing Margaret Laurence’s African writings, cross-cultural encounters, and thematic evolution.',
    highlights: [
      'Academic reference for English literature scholars',
      'Carefully copy-edited and indexed publication',
      'Published under Carvinowledge Press'
    ],
    contents: [
      'Biographical & Historical Context',
      'Post-Colonial & Cross-Cultural Themes',
      'Critical Evaluation of African Works'
    ]
  }
];
