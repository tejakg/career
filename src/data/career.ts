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

export const priorities = [
  { icon: 'globe', title: 'Category strategy', detail: 'I assess suppliers in the US, Europe, India and China against cost, quality and supply requirements.' },
  { icon: 'cost', title: 'Business cases', detail: 'I provide quotes and sourcing recommendations for the program team’s business cases.' },
  { icon: 'layers', title: 'Contract execution', detail: 'I work with suppliers, engineering and quality teams to put sourcing agreements into practice.' }
] as const;

export const experience = [
  {
    id: 'sourcing', company: 'GE HealthCare', role: 'Strategic Sourcing Leader',
    period: 'Sep 2026 – Present', location: contact.location,
    bullets: [
      'Support production in India and China and serve as the China plant’s sourcing contact for X-ray tubes.',
      'Work with suppliers in the US, Europe, India and China on negotiations, contract execution and delivery.',
      'Select suppliers and award business for assigned new product introduction (NPI) and manufacturing transfer programs. Use should-cost analysis to challenge quotes.',
      'Contribute quotes and sourcing recommendations to business cases. Built an NPI tracker in Smartsheet.'
    ],
    link: { href: '/projects/#sourcing-transfers', label: 'Sourcing for supplier and manufacturing transfers' }
  },
  {
    id: 'imaging', company: 'GE HealthCare', role: 'VCP Design Engineer – Mechanical',
    period: 'Apr 2025 – Aug 2026', location: contact.location,
    bullets: [
      'Supported three supplier transfers across mobile X-ray and mammography, including localization of a mobile X-ray subsystem with an Indian supplier.',
      'Developed the mammography verification plan and executed hardware and software tests. Worked with a technician to recreate a test fixture from limited documentation.',
      'Presented the results to the design change board, obtained approval and closed the change request.'
    ],
    link: { href: '/projects/#mammography-verification', label: 'Mammography verification case study' }
  },
  {
    id: 'startup', company: 'Early-stage engineering startup', role: 'Head of Engineering',
    period: 'Oct 2024 – Mar 2025', location: 'Mysuru, India',
    bullets: [
      'Led electronics and firmware development, from printed circuit board design to integration with the mechanical product.'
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
      'Supported deposition equipment manufacturing in the US, South Korea and Malaysia. Led a cycle time reduction project for the Malaysian plant.',
      'Designed and built a two-sensor fixture that cut alignment time by about 90%. The method became part of the standard assembly procedure.',
      'Built the electronics, programmed the controller in embedded C and developed a Python interface to display live angle readings.',
      'Mentored two interns who later joined Lam Research full time.'
    ],
    link: { href: '/projects/#imu-fixture', label: 'How the alignment fixture reached production' }
  }
];

export const transferCase = {
  id: 'sourcing-transfers', title: 'Supplier localization and manufacturing transfer',
  company: 'GE HealthCare', field: 'Work in progress',
  summary: 'I provide quotes and sourcing recommendations for the program team’s localization business cases. I’m also taking over sourcing for an existing manufacturing transfer.',
  supplier: 'I take engineering specifications to suppliers and obtain quotes. I use those quotes and my assessment of supply risk to recommend a sourcing approach to the program team.',
  manufacturing: 'I’m taking over sourcing for a transfer between manufacturing sites. My work includes reviewing supplier quotes against engineering requirements and negotiating terms.',
};

export const projects = [
  {
    id: 'mammography-verification', company: 'GE HealthCare', field: 'Mammography verification',
    title: 'Recreating a test fixture for a supplier change',
    summary: 'A mammography supplier change required a test fixture with little documentation. I worked out how it functioned and worked with a technician in India to build it.',
    problem: 'After the sourcing team selected a supplier, I worked with engineering to identify which mammography tests we needed to repeat. One test required a fixture for which we had very little documentation.',
    action: 'I reviewed the system and subsystem verification plans and obtained approval for a plan specific to the change. I reconstructed how the fixture worked and teamed up with an engineering technician in India to build it. I carried out the hardware checks and took responsibility for the software tests.',
    result: 'I presented the results to the design change board, secured approval and closed the engineering change request. The team continued implementation after I moved into sourcing.'
  },
  {
    id: 'imu-fixture', company: 'Lam Research', field: 'Precision assembly',
    title: 'Checking alignment before a shaft jams',
    summary: 'A jam could take two to three days to fix. I built a fixture that let technicians check the angle of both halves of a deposition tool before lowering one onto the other.',
    problem: 'Technicians used tape measures and mechanical checks to line up two halves of a deposition tool. If the halves were slightly tilted relative to each other, the shaft could jam in the opening. Separating the parts and repeating the assembly could take two to three days.',
    action: 'I mounted an inertial measurement unit (IMU) on each half and built the electronics and software to compare their angles. A live Python display showed technicians when the two halves were parallel. A bench test helped win support for the approach, and I verified it on site.',
    result: 'The fixture cut alignment time by about 90%. Most of the remaining time went into setting up the fixture. The check became part of the standard assembly procedure.'
  },
  {
    id: 'tpi-automation', company: 'Hackathon finalist', field: 'Test documentation',
    title: 'Drafting circuit board test instructions',
    summary: 'I worked on an AI prototype to help engineers draft test instructions for printed circuit board assemblies.',
    problem: 'Engineers had to document the steps for testing printed circuit board assemblies. Writing those instructions involved repetitive work.',
    action: 'I defined the logic for a tool that used machine learning to draft test procedure instructions. I used AI to help write the code.',
    result: 'The documentation prototype reached the hackathon finals.'
  }
];

export const competencies = [
  {title: 'Global category management', text: 'I assess supplier capability against technical requirements, evaluate localization options and weigh potential savings against supply risk.', href: '/experience/#sourcing', label: 'X-ray tube sourcing at GE HealthCare'},
  {title: 'Business cases and contract execution', text: 'I work on contract execution with suppliers in the US, Europe, India and China. I contribute supplier quotes and sourcing recommendations to the program team’s business cases.', href: '/projects/#sourcing-transfers', label: 'Current business cases'},
  {title: 'Supplier development and transfers', text: 'I have worked directly with suppliers on prototype builds, assembly guidance and documentation to prepare mechanical components for production.', href: '/projects/#mammography-verification', label: 'Mammography verification'},
  {title: 'Precision assembly', text: 'I built a fixture that compared the angles of two parts before assembly. The check cut alignment time by about 90% and became standard practice.', href: '/projects/#imu-fixture', label: 'How the fixture worked'},
  {title: 'Verification and validation', text: 'I supported mobile X-ray localization and planned and executed hardware and software verification for a mammography supplier transfer.', href: '/medical-device-engineering/', label: 'Medical imaging experience'},
  {title: 'Embedded systems and automation', text: 'I used embedded C to process sensor signals and Python to display the readings. I also built a drawing download tool for a 3D cable routing team and worked on AI-assisted test documentation.', href: '/manufacturing-automation/', label: 'Automation projects'}
];
