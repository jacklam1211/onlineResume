const profile = {
  name: 'Jack Lam',
  greeting: 'Hello World!',
  location: 'Hong Kong',
  initialRole: { article: 'A', title: 'Software Developer' },
  roles: [
    { article: 'A', title: 'Software Engineer' },
    { article: 'A', title: 'DevOps Engineer' },
    { article: 'An', title: 'IT Consultant' },
  ],
  sections: [
    { id: 'intro', label: '01. intro' },
    { id: 'experience', label: '02. experience' },
    { id: 'projects', label: '03. projects' },
    { id: 'skill', label: '04. skills' },
  ],
  socials: [
    {
      name: 'GitHub',
      href: 'https://github.com/jacklam1211',
      icon: `${process.env.PUBLIC_URL}/github.png`,
      external: true,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jack-lamkwanho/',
      icon: `${process.env.PUBLIC_URL}/linkedin.svg`,
      external: true,
    },
    {
      name: 'Email',
      href: 'mailto:kwanho.jack.lam@gmail.com',
      icon: `${process.env.PUBLIC_URL}/email.png`,
      external: false,
    },
  ],
  education: [
    {
      degree: 'Bachelor (Hons) in Electronic and Information Engineering',
      institution: 'The Hong Kong Polytechnic University',
      period: '2018 - 2022',
      location: 'Hong Kong',
    },
  ],
  experience: [
    {
      company: 'IBM',
      period: 'Jul 2022 - Present',
      location: 'Hong Kong SAR',
      roles: [
        {
          title: 'Senior Consultant',
          period: 'Jan 2025 - Present',
          location: 'Hong Kong SAR',
          actingRoles: [
            'Technical Lead | Data & Operations (Aviation Sector)',
            'DevOps Engineer | DevOps Enterprise Suite (Aviation Sector)',
          ],
        },
        {
          title: 'Consultant',
          period: 'Jul 2023 - Dec 2024',
          location: 'Hong Kong SAR',
        },
        {
          title: 'Associate Consultant',
          period: 'Jul 2022 - Jun 2023',
          location: 'Hong Kong SAR',
        },
      ],
    },
    {
      company: 'CLP',
      period: 'Jul 2021 - Sep 2021',
      location: 'Hong Kong',
      roles: [
        {
          title: 'Summer Internship',
          period: 'Jul 2021 - Sep 2021',
          location: 'Hong Kong',
        },
      ],
    },
    {
      company: 'Hong Kong RFID',
      period: 'Jul 2020 - Jun 2021, Oct 2021 - May 2022',
      location: 'Hong Kong',
      roles: [
        {
          title: 'Project Coordinator',
          period: 'Jul 2020 - Jun 2021, Oct 2021 - May 2022',
          location: 'Hong Kong',
        },
      ],
    },
  ],
  projects: [
    {
      name: 'gaap3',
      url: 'https://gaap3.pages.dev/',
      tagline: 'Zero-Knowledge Encrypted Squad Planner',
      description:
        'A serverless group trip and gathering planner PWA with client-side AES-256-GCM encryption. Coordinate availability with group heatmaps, track multi-currency expenses with auto FX and receipt photos, and settle up with simplified minimum transfers.',
      tech: [
        'React',
        'Tailwind CSS',
        'Cloudflare Pages & D1',
        'Web Crypto (E2EE)',
        'PWA',
      ],
    },
  ],
  skills: [
    {
      category: 'DevOps & Cloud Security',
      items: [
        'Red Hat OpenShift',
        'GitHub Actions',
        'CI/CD',
        'DevSecOps',
        'CyberArk Conjur',
        'Container Security',
      ],
    },
    {
      category: 'Backend & Architecture',
      items: [
        'Java',
        'Java EE',
        'Spring',
        'Spring Boot',
        'Spring Batch',
        'Express.js',
        'Microservices',
      ],
    },
    {
      category: 'Data Engineering & Python',
      items: ['Python', 'Dagster', 'Data ETL Pipelines', 'Pandas'],
    },
    {
      category: 'Databases',
      items: ['MongoDB', 'MySQL', 'OracleDB'],
    },
    {
      category: 'Frontend & Delivery',
      items: ['JavaScript', 'React.js', 'Agile / SDLC', 'Technical Leadership'],
    },
  ],
  languages: ['Cantonese', 'English', 'Mandarin'],
};

export default profile;
