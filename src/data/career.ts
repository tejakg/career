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

export const resumeSummary = 'I lead supplier selection and negotiations for assigned X-ray tube programs. At Lam Research, I built an alignment fixture that saved over US$1 million a year.';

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
    id: 'manufacturing-2', company: 'Lam Research', role: 'Manufacturing Engineer 2',
    period: 'Mar 2024 – Oct 2024', location: contact.location,
    bullets: [
      'Developed precision fixtures and improved assembly and test processes for semiconductor equipment using automation and simulation.'
    ]
  },
  {
    id: 'manufacturing-1', company: 'Lam Research', role: 'Manufacturing Engineer 1',
    period: 'Aug 2021 – Feb 2024', location: contact.location,
    bullets: [
      'Developed a sensor-based alignment fixture that cut assembly cycle time by 90% and saved more than US$1 million per year.',
      'Reduced hardware test cycles by 50% with Python automation and cut physical trial-and-error time by 30% with DELMIA assembly simulations.',
      'Reduced wet-deposition tool cycle time by 5% through value stream mapping and ZBRA analysis.',
      'Coordinated manufacturing projects as Scrum Master.'
    ],
    link: { href: '/projects/#imu-fixture', label: 'Precision assembly case study' }
  },
  {
    id: 'internship', company: 'Lam Research', role: 'Manufacturing Engineering Intern',
    period: 'Mar 2021 – Aug 2021', location: contact.location,
    bullets: ['Supported the manufacturing engineering team on semiconductor equipment builds.']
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
    id: 'imu-fixture', company: 'Lam Research', field: 'Manufacturing cost',
    title: 'Saving over US$1 million a year in assembly',
    summary: 'A shaft kept jamming during assembly. I built a sensor fixture that let technicians check alignment before fitting the parts, cutting cycle time by 90%.',
    problem: 'A top plate could look aligned while its shaft was still offset from the chamber opening. When the shaft jammed, technicians had to repeat the work and production could stop.',
    action: 'I designed a fixture with an inertial measurement unit (IMU) to measure the relative alignment of the two parts. Production technicians used the fixture across repeated builds. We compared assembly time and labor hours with the original process.',
    result: 'Cycle time fell by 90%, annual savings exceeded US$1 million and this jam stopped causing line shutdowns.'
  },
  {
    id: 'hardware-validation', company: 'Lam Research', field: 'Hardware validation',
    title: 'Cutting hardware test cycles by 50%',
    summary: 'I automated repetitive hardware checks in Python to free up engineering time.',
    problem: 'Engineers had to repeat the same manual checks across hardware validation runs, limiting how much testing they could complete.',
    action: 'I wrote a Python test system to run the repeatable steps and checked the automated sequence against the required hardware test process.',
    result: 'Hardware test cycles fell by 50%. The system also supported testing related to SEMI S2 and S8.'
  },
  {
    id: 'assembly-simulation', company: 'Lam Research', field: 'Process planning',
    title: 'Testing assembly sequences before the build',
    summary: 'Simulating the assembly sequence in DELMIA cut time spent on physical trial and error by 30%.',
    problem: 'The team relied on physical builds to find problems in the order of assembly. Each change took more time on the equipment.',
    action: 'I modeled the workflow in DELMIA to identify steps that would cause problems and revise the sequence before technicians began the physical build.',
    result: 'The team spent 30% less time on physical trial and error.'
  },
  {
    id: 'tpi-automation', company: 'Hackathon finalist', field: 'Documentation prototype',
    title: 'Drafting test instructions from visual inputs',
    summary: 'A hackathon prototype combined computer vision and a language model to draft test procedure instructions.',
    problem: 'Preparing test procedure instructions required engineers to document similar steps repeatedly.',
    action: 'I built a prototype that used computer vision and a large language model to draft the instructions.',
    result: 'The project reached the hackathon finals. The estimated opportunity was US$120,000 per year.'
  }
];

export const competencies = [
  {title: 'Global category management', text: 'I assess supplier capability against technical requirements, evaluate localization options and weigh potential savings against supply risk.', href: '/experience/#sourcing', label: 'X-ray tube sourcing at GE HealthCare'},
  {title: 'Business cases and contract execution', text: 'I work on contract execution with suppliers in the US, Europe, India and China. I contribute supplier quotes and sourcing recommendations to the program team’s business cases.', href: '/projects/#sourcing-transfers', label: 'Current business cases'},
  {title: 'Supplier development and transfers', text: 'I have worked directly with suppliers on prototype builds, assembly guidance and documentation to prepare mechanical components for production.', href: '/projects/#mammography-verification', label: 'Mammography verification'},
  {title: 'Cost and process improvement', text: 'I use process mapping, cycle-time studies and fixture design to find where labor and rework add cost. At Lam Research, one alignment fixture saved over US$1 million annually.', href: '/projects/#imu-fixture', label: 'Assembly cost case study'},
  {title: 'Verification and validation', text: 'I supported mobile X-ray localization and planned and executed hardware and software verification for a mammography supplier transfer.', href: '/medical-device-engineering/', label: 'Medical imaging experience'},
  {title: 'Automation and simulation', text: 'I use Python for hardware testing, DELMIA for assembly planning and sensor data for precision manufacturing. I have also developed circuit boards and firmware for an early-stage product.', href: '/manufacturing-automation/', label: 'Automation projects'}
];
