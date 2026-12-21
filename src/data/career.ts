// Public profile. The website and one-page PDF share the same dates and results.
export const contact = {
  location: 'Bengaluru, India',
  email: 'teja@gowlla.in',
  linkedin: 'https://www.linkedin.com/in/tejakg/',
  github: 'https://github.com/tejakg',
  website: 'https://teja.gowlla.in/',
  pdf: '/Teja-K-G-Resume.pdf',
};

export const profile = 'Teja K G is a Strategic Sourcing Leader at GE HealthCare. He supports X-ray tube production in India and China and leads sourcing decisions for assigned new product and manufacturing transfer programs.';

export const resumeSummary = 'I lead supplier selection and negotiations for X-ray tube programs. At Lam Research, I built a fixture that cut alignment time by about 90% and became part of the standard assembly procedure.';

export const education = {
  degree: 'Bachelor of Engineering in Mechanical Engineering',
  institution: 'The National Institute of Engineering',
  location: 'Mysuru, India',
  year: '2021'
};

export const credentials = [
  { name: 'Google Project Management Professional Certificate', issuer: 'Google', date: 'May 2025' },
  { name: 'Lean Six Sigma Yellow Belt', issuer: 'The Council for Six Sigma Certification', date: 'Nov 2024' },
  { name: 'SEMI S2/S8 Compliance Training', issuer: 'Lam Research', date: 'Aug 2021' }
];
export const resumeCredentials = 'Google Project Management Professional Certificate (2025)  ·  Lean Six Sigma Yellow Belt (2024)';

export const priorities = [
  { icon: 'globe', title: 'Global sourcing', detail: 'I negotiate terms and manage contract execution with suppliers in the US, Europe, India and China. I contribute quotes and recommendations to business cases.' },
  { icon: 'layers', title: 'Product development', detail: 'At a small hardware startup, I took responsibility for the electronics and software and helped the team bring its product into production.' },
  { icon: 'cost', title: 'Manufacturing automation', detail: 'I built the electronics, embedded software and live Python display for a fixture that became part of the standard assembly procedure.' }
] as const;

export const experience = [
  {
    id: 'sourcing', company: 'GE HealthCare', role: 'Strategic Sourcing Leader',
    period: 'Sep 2026 – Present', location: contact.location,
    bullets: [
      'Support production in India and China and serve as the China plant’s sourcing contact for X-ray tubes.',
      'Work with suppliers in the US, Europe, India and China on negotiations, contract execution and delivery.',
      'Select suppliers and award business for assigned new product introduction (NPI) and manufacturing transfer programs. Use should-cost analysis to challenge quotes.',
      'Contribute quotes and sourcing recommendations to business cases. Built a Smartsheet dashboard to track part costs, supplier quotes and decisions for new products.'
    ],
    link: { href: '/projects/#supplier-negotiation', label: 'How I challenged a supplier quote' }
  },
  {
    id: 'imaging', company: 'GE HealthCare', role: 'VCP Design Engineer – Mechanical',
    period: 'Apr 2025 – Aug 2026', location: contact.location,
    bullets: [
      'Supported three supplier transfers across mobile X-ray and mammography, including localization of a mobile X-ray subsystem with an Indian supplier.',
      'Planned verification for a mammography supplier change. Recreated a fixture with a technician, ran hardware checks and took full responsibility for the software tests.',
      'Secured design change board approval and closed the change request. Received a Founder’s Mentality award for the mammography work.'
    ],
    link: { href: '/projects/#mammography-verification', label: 'Mammography verification case study' }
  },
  {
    id: 'startup', company: 'Early-stage engineering startup', role: 'Head of Engineering',
    period: 'Dec 2024 – Mar 2025', location: 'India',
    bullets: [
      'Owned electronics and software from circuit board design through firmware integration, helping the team bring the product into production.'
    ]
  },
  {
    id: 'manufacturing-2', company: 'Lam Research', role: 'Manufacturing engineering',
    period: 'Mar 2021 – Oct 2024', location: contact.location,
    progression: [
      { id: 'senior-manufacturing', title: 'Senior Manufacturing Engineer', dates: 'Apr 2024 – Oct 2024' },
      { id: 'manufacturing-ii', title: 'Manufacturing Engineer II', dates: 'Apr 2023 – Mar 2024' },
      { id: 'manufacturing-1', title: 'Manufacturing Engineer', dates: 'Aug 2021 – Mar 2023' },
      { id: 'internship', title: 'Engineering Intern', dates: 'Mar 2021 – Aug 2021' }
    ],
    bullets: [
      'Supported deposition equipment manufacturing in the US, South Korea and Malaysia. Led a project that cut wet deposition equipment build time in Malaysia by 5%.',
      'Designed and built a two-sensor fixture that cut alignment time by about 90%. Received a Lam Research Spot Award for the fixture.',
      'Built the electronics, programmed the controller in embedded C and developed a Python interface to display live angle readings.',
      'Mentored two interns who later joined Lam Research full time.'
    ],
    link: { href: '/projects/#imu-fixture', label: 'How the alignment fixture reached production' }
  }
];

export const transferCase = {
  id: 'sourcing-transfers', title: 'Local sourcing and manufacturing transfers',
  company: 'GE HealthCare', field: 'Work in progress',
  supplier: 'The program team builds the business case for local sourcing. I take engineering specifications to suppliers, obtain quotes and recommend a sourcing approach. With guidance from my manager, I select suppliers for my programs and decide when to pursue a second source.',
  manufacturing: 'I’m taking over sourcing for an existing manufacturing transfer. In a negotiation for that program, I checked the raw material stock a supplier proposed against what the part required. That gave me a specific assumption to challenge in the quote.'
};

export const projects = [
  {
    id: 'supplier-negotiation', company: 'GE HealthCare', field: 'Supplier negotiation',
    title: 'What should a coating cost?',
    summary: 'I checked the coating thickness, material use and expected losses behind a should-cost estimate. I used those calculations to negotiate a lower prototype quote.',
    problem: 'The supplier’s quote included a coating operation. Before negotiating, I wanted to know how much material the process actually needed for one part.',
    action: 'I built a should-cost estimate and checked the assumptions against the engineering requirements. I checked the specified coating thickness and calculated chemical use and likely process losses. Those calculations gave me a basis for challenging the quote.',
    result: 'I negotiated a prototype unit price 31% below the supplier’s initial quote. We issued a purchase order for prototypes. The production contract is still pending.'
  },
  {
    id: 'mammography-verification', company: 'GE HealthCare', field: 'Mammography verification',
    title: 'Recreating a test fixture for a supplier change',
    summary: 'A mammography supplier change required a test fixture with little documentation. I worked out how it functioned and worked with a technician in India to build it.',
    problem: 'After the sourcing team selected a supplier, I worked with engineering to identify which mammography tests we needed to repeat. One test required a fixture for which we had very little documentation.',
    action: 'I compared the system and subsystem verification plans, selected the tests affected by the change and secured approval for that scope. I worked out how the fixture functioned and rebuilt it with an engineering technician in India. I ran the hardware checks and took full responsibility for the software tests.',
    result: 'I presented the results to the design change board, secured approval and closed the engineering change request. I received a Founder’s Mentality award for this work. The team continued implementation after I moved into sourcing.'
  },
  {
    id: 'imu-fixture', company: 'Lam Research', field: 'Precision assembly',
    title: 'Checking alignment before a shaft jams',
    summary: 'A jam could take two to three days to fix. I built a fixture that let technicians check the angle of both halves of a deposition tool before lowering one onto the other.',
    problem: 'Technicians used tape measures and mechanical checks to line up two halves of a deposition tool. If the halves were slightly tilted relative to each other, the shaft could jam in the opening. Separating the parts and repeating the assembly could take two to three days.',
    action: 'I mounted an inertial measurement unit (IMU) on each half and built the electronics and software to compare their angles. A live Python display showed technicians when the two halves were parallel. Several colleagues doubted the idea. With support from my manager, mentor and director, I demonstrated it on the bench during the pandemic and later verified it on site.',
    result: 'The fixture cut alignment time by about 90%. Most of the remaining time went into setting up the fixture. The check became part of the standard assembly procedure. Lam Research recognized the work with a Spot Award in January 2023.'
  },
  {
    id: 'npi-tracker', company: 'GE HealthCare', field: 'Program tracking',
    title: 'One place to track sourcing decisions',
    summary: 'I built a Smartsheet workspace to track sourcing for a new product, from the first request for a quote through each decision.',
    problem: 'To check the status of a part, I had to piece together information from several Excel sheets. Each person tracked the work differently.',
    action: 'I used AI to help build a Smartsheet template for my own new product introduction work. Each part number connects to its timeline, requests for quotes, supplier responses, costs, risks and decisions. A dashboard shows the status of the whole program.',
    result: 'I use it for my own programs. After the first review, sourcing directors asked about extending it to more teams. A wider rollout is still under discussion.'
  },
  {
    id: 'tpi-automation', company: 'Lam Research', field: 'Test documentation',
    title: 'Drafting circuit board test instructions',
    summary: 'I worked on an AI prototype to help engineers draft test instructions for printed circuit board assemblies.',
    problem: 'Engineers had to document the steps for testing printed circuit board assemblies. Writing those instructions involved repetitive work.',
    action: 'I defined the logic for a prototype that used computer vision and a language model to draft test instructions from engineering schematics. I used AI to help write the code.',
    result: 'The prototype reached the finals and earned a Hackathon Excellence award from Lam Research in November 2023.'
  }
];

export const competencies = [
  {
    title: 'Supplier selection and contracts',
    role: 'Strategic sourcing · GE HealthCare',
    text: 'On assigned programs I select suppliers, negotiate payment terms and lead times, award business and sign agreements within my authority. I also set up blanket purchase agreements and approve purchase orders.',
    href: '/experience/#sourcing', label: 'My sourcing responsibilities'
  },
  {
    title: 'Should-cost analysis',
    role: 'Strategic sourcing · GE HealthCare',
    text: 'I use engineering specifications, historical prices and AI-assisted estimates to question what a supplier is charging for materials and processing. In one negotiation I focused on the cost of a single finishing step.',
    href: '/projects/#supplier-negotiation', label: 'The supplier negotiation'
  },
  {
    title: 'Category strategy and program sourcing',
    role: 'Strategic sourcing · GE HealthCare',
    text: 'I work with my manager on the long-term X-ray tube strategy. For individual programs, I provide quotes and sourcing recommendations for the program team’s business cases and assess the risks of localization and dual sourcing.',
    href: '/projects/#sourcing-transfers', label: 'My role in sourcing transfers'
  },
  {
    title: 'Production support and program tracking',
    role: 'Strategic sourcing · GE HealthCare',
    text: 'I run supplier discussions on delivery issues and coordinate with plant planners, engineering, commodity sourcing and program teams. I built two Smartsheet trackers. The first showed the engineering team’s cost reduction projects. The second brings parts, quotes and decisions together for new product sourcing. I also use Oracle, Excel and Power BI.',
    href: '/projects/#npi-tracker', label: 'How the sourcing tracker works'
  },
  {
    title: 'Supplier transfers and validation',
    role: 'Design engineering · GE HealthCare',
    text: 'I supported the transfer of a mobile X-ray subsystem to an Indian supplier. For a mammography supplier change, I developed the verification plan, ran hardware and software tests and presented the results for approval.',
    href: '/projects/#mammography-verification', label: 'Mammography verification'
  },
  {
    title: 'Embedded systems and instrumentation',
    role: 'Manufacturing engineering · Lam Research',
    text: 'I designed and assembled the electronics for a two-sensor alignment fixture. I worked with 4–20 mA signals, analog-to-digital conversion, I²C and signal filtering. I used embedded C and built a Python interface to display the readings in real time.',
    href: '/projects/#imu-fixture', label: 'How the fixture worked'
  },
  {
    title: 'Engineering workflow automation',
    role: 'Manufacturing engineering · Lam Research',
    text: 'I built a tool that downloaded engineering drawings for the 3D cable routing team. For a separate project, I defined the logic for an AI tool that drafted circuit board test instructions and used AI to help write the code.',
    href: '/projects/#tpi-automation', label: 'Test documentation prototype'
  },
  {
    title: 'AI-assisted coding and automation',
    role: 'Colleague support and personal projects',
    text: 'When colleagues have questions about Copilot or other AI tools, I connect them with the right internal experts. At home, I use AI to help me write code and automate tasks on a Raspberry Pi server.',
    href: '/manufacturing-automation/#personal', label: 'How I use AI outside work'
  },
  {
    title: 'Project leadership and mentoring',
    role: 'Manufacturing engineering · Lam Research',
    text: 'I led a project in Malaysia that used value stream mapping to find bottlenecks and cut wet deposition tool build time by 5%. I also mentored two engineering interns who later joined Lam full time.',
    href: '/experience/#manufacturing-2', label: 'My progression at Lam'
  },
  {
    title: 'Electronics and firmware',
    role: 'Head of Engineering · Startup',
    text: 'I took responsibility for the electronics and software of a hardware product. I designed circuit boards, wrote firmware and worked with the team to get the product into production.',
    href: '/experience/#startup', label: 'My startup role'
  }
];
