// Public profile. The website and one-page PDF share the same dates and results.
export const contact = {
  location: 'Bengaluru, India',
  email: 'teja@gowlla.in',
  linkedin: 'https://www.linkedin.com/in/tejakg/',
  github: 'https://github.com/tejakg',
  website: 'https://teja.gowlla.in/',
  pdf: '/Teja-K-G-Resume.pdf',
};

export const profile = 'Strategic Sourcing Leader at GE HealthCare for the X-ray tube portfolio supporting India and China. I work with suppliers in the US, Europe, India and China on contract execution and develop business cases for supplier localization and manufacturing transfers.';

export const resumeSummary = 'I lead sourcing for X-ray tubes at GE HealthCare, combining global supplier development and contract execution with experience in manufacturing engineering and medical device validation. At Lam Research, my assembly fixture saved over US$1 million per year.';

export const education = {
  degree: 'Bachelor of Engineering in Mechanical Engineering',
  institution: 'The National Institute of Engineering',
  location: 'Mysuru, India',
  year: '2021'
};

export const priorities = [
  { icon: 'globe', title: 'Category strategy', detail: 'I assess suppliers in the US, Europe, India and China against cost, quality and supply requirements.' },
  { icon: 'cost', title: 'Business cases', detail: 'I build business cases for supplier localization and for moving manufacturing between GE sites.' },
  { icon: 'layers', title: 'Contract execution', detail: 'I work with suppliers, engineering and quality teams to put sourcing agreements into practice.' }
] as const;

export const experience = [
  {
    id: 'sourcing', company: 'GE HealthCare', role: 'Strategic Sourcing Leader – X-ray Tubes',
    period: 'Sep 2026 – Present', location: contact.location,
    bullets: [
      'Lead sourcing strategy and supplier development for the X-ray tube portfolio supporting India and China.',
      'Work with suppliers across the US, Europe, India and China on contract execution and capability assessments.',
      'Develop business cases for supplier transfers to localize sourcing and for a proposed manufacturing transfer from another GE site to GE BEL in India.',
      'Assess cost reduction opportunities and supply risks with engineering, quality and supply chain teams.'
    ],
    link: { href: '/projects/#sourcing-transfers', label: 'Supplier localization and manufacturing transfer' }
  },
  {
    id: 'imaging', company: 'GE HealthCare', role: 'VCP Design Engineer – Mechanical',
    period: 'Apr 2025 – Aug 2026', location: contact.location,
    bullets: [
      'Led verification and validation for mobile radiography and mammography systems.',
      'Supported supplier transfers and localization to reduce variable costs. Reviewed supplier documentation and tested prototype mechanical assemblies.',
      'Designed a fixture-based method for field engineers to complete an assembly step during commissioning so a mobile X-ray tool could ship despite a shortage.'
    ],
    link: { href: '/projects/#mobile-xray-transition', label: 'Mobile X-ray supplier transition' }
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
  company: 'GE HealthCare', field: 'Business cases in progress',
  summary: 'I’m evaluating a shift to local suppliers and a proposed transfer of manufacturing from another GE site to GE BEL in India.',
  supplier: 'For localization, I’m building the business case for changing which supplier makes a component. The key question is whether the cost benefit holds up after accounting for qualification work and the risk of interrupting supply.',
  manufacturing: 'I’m also developing the business case for moving manufacturing from another GE site to GE BEL in India. The question is what it would take for the receiving site to meet production and validation requirements without disrupting supply.',
};

export const projects = [
  {
    id: 'mobile-xray-transition', company: 'GE HealthCare', field: 'Supplier transition',
    title: 'Protecting a mobile X‑ray delivery date',
    summary: 'When a shortage threatened commissioning, I designed a way for field engineers to complete one assembly step at the customer site.',
    problem: 'During a supplier transition, a shortage prevented the factory from completing one assembly step on a mobile X-ray tool. Waiting for the part would put the customer’s commissioning date at risk.',
    action: 'In my design engineering role, I worked with the supplier on prototype assembly, documentation and testing. I designed a fixture that would allow field engineers to complete the step during commissioning. The change preserved the required verification and validation work.',
    result: 'The tool could ship while the team kept the customer’s commissioning schedule intact.'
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
  {title: 'Business cases and contract execution', text: 'I work on contract execution with suppliers in the US, Europe, India and China. I’m also building business cases for supplier localization and a proposed manufacturing transfer to GE BEL in India.', href: '/projects/#sourcing-transfers', label: 'Current business cases'},
  {title: 'Supplier development and transfers', text: 'I have worked directly with suppliers on prototype builds, assembly guidance and documentation to prepare mechanical components for production.', href: '/projects/#mobile-xray-transition', label: 'Supplier transition case study'},
  {title: 'Cost and process improvement', text: 'I use process mapping, cycle-time studies and fixture design to find where labor and rework add cost. At Lam Research, one alignment fixture saved over US$1 million annually.', href: '/projects/#imu-fixture', label: 'Assembly cost case study'},
  {title: 'Verification and validation', text: 'I led verification and validation for mobile radiography and mammography systems. My work included testing supplier changes and documenting how the team addressed technical risks.', href: '/medical-device-engineering/', label: 'Medical imaging experience'},
  {title: 'Automation and simulation', text: 'I use Python for hardware testing, DELMIA for assembly planning and sensor data for precision manufacturing. I have also developed circuit boards and firmware for an early-stage product.', href: '/manufacturing-automation/', label: 'Automation projects'}
];
