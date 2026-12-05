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
      role: 'Associate Technology Consultant',
      company: 'IBM',
      period: 'Jul 2022 - Present',
      location: 'Hong Kong',
    },
    {
      role: 'Summer Internship',
      company: 'CLP',
      period: 'Jul 2021 - Sep 2021',
      location: 'Hong Kong',
    },
    {
      role: 'Project Coordinator',
      company: 'Hong Kong RFID',
      period: 'Jul 2020 - Jun 2021, Oct 2021 - May 2022',
      location: 'Hong Kong',
    },
  ],
  skills: [
    {
      category: 'Java',
      items: ['Spring', 'Spring Boot', 'Hibernate'],
    },
    {
      category: 'SQL & NoSQL',
      items: ['MongoDB', 'MySQL', 'OracleDB'],
    },
    {
      category: 'Python',
      items: ['PyTorch', 'Pandas', 'Matplotlib'],
    },
    {
      category: 'JavaScript',
      items: ['React.js'],
    },
  ],
  languages: ['Cantonese', 'English', 'Mandarin'],
};

export default profile;
