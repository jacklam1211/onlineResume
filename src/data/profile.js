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
    { id: 'skill', label: '03. skills' },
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
          tracks: [
            {
              heading: 'Technical Lead | Data & Operations (Aviation Sector)',
              highlights: [
                'Architected a modern Data ETL Pipeline using Dagster, replacing legacy solution with a more resilient and observable data workflow.',
                'Acted as a technical advisor to client stakeholders, providing technical decisions on infrastructure estimation on cloud resources and DevSecOps integration.',
                'Designed microservices solutions for legacy application modernization, focusing on improving scalability and system maintainability for a major airline.',
                'Led a cross-functional team of 9+ through the full software development lifecycle (SDLC) using Agile practices to deliver three concurrent system enhancements.',
              ],
            },
            {
              heading: 'DevOps Engineer | DevOps Enterprise Suite (Aviation Sector)',
              highlights: [
                'Streamlined CI/CD processes by designing and implementing 30+ GitHub Actions workflows, enhancing the developer experience and deployment speed.',
                'Strengthened platform security by configuring CyberArk Conjur for automated secret management within RedHat OpenShift environments.',
                'Managed container security and data protection by implementing specialized plugins for OpenShift, ensuring compliance with enterprise security standards.',
              ],
            },
          ],
          skills: [
            'Spring Batch',
            'Dagster',
            'Red Hat OpenShift',
            'GitHub Actions',
            'CyberArk Conjur',
            'DevSecOps',
          ],
        },
        {
          title: 'Consultant',
          period: 'Jul 2023 - Dec 2024',
          location: 'Hong Kong SAR · On-site',
          skills: ['Microservices', 'Java EE'],
        },
        {
          title: 'Associate Consultant',
          period: 'Jul 2022 - Jun 2023',
          location: 'Hong Kong SAR · On-site',
          skills: ['Java EE', 'JavaScript'],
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
        'Hibernate',
        'Microservices',
      ],
    },
    {
      category: 'Data Engineering & Python',
      items: [
        'Python',
        'Dagster',
        'Data ETL Pipelines',
        'PyTorch',
        'Pandas',
        'Matplotlib',
      ],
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
