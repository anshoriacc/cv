import type { ResumeData } from '@/data/type'

export const SITE_URL = 'https://resume.anshori.com'

export const RESUME_DATA: ResumeData = {
  name: 'Achmad Anshori',
  description:
    '4+ years building intuitive, user-friendly products with React and TypeScript, from interface to API.',
  title: 'Software Engineer',
  location: 'Jakarta, Indonesia',
  email: 'anshoriacc@gmail.com',
  website: { url: 'https://anshori.com', name: 'anshori.com' },
  social: [
    {
      name: 'LinkedIn',
      link: 'https://www.linkedin.com/in/achmad-anshori',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/anshoriacc',
    },
  ],
  skills: [
    'TypeScript',
    'JavaScript',
    'React',
    'Next.js',
    'TanStack',
    'React Native',
    'Node.js',
    'NestJS',
    'Express',
    'Laravel',
  ],
  experiences: [
    {
      company: 'Sentra Raya Solusi',
      companyUrl: '',
      description:
        'Working on several projects including Integra Brimob, compliance audit-trail dashboards, and Satu SDM.',
      roles: [
        {
          position: 'Full Stack Developer',
          type: 'Full-time',
          startDate: 'May 2026',
          endDate: 'Now',
          responsibilities: [
            'Architecting the frontend foundation for Integra Brimob: project structure, reusable UI components, and conventions for scalable feature development.',
          ],
          technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS'],
        },
        {
          position: 'Frontend Engineer',
          type: 'Part-time',
          startDate: 'Jul 2024',
          endDate: 'Apr 2026',
          responsibilities: [
            'Built compliance-focused audit-trail dashboards for Tugu Insurance and BSI to monitor user activity.',
            'Delivered core features for Satu SDM.',
          ],
          technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS'],
        },
      ],
    },
    {
      company: 'Travelio',
      companyUrl: 'https://www.linkedin.com/company/travelio-com',
      description:
        "Contributed to Travelio's online property rental and management platform.",
      roles: [
        {
          position: 'Software Engineer',
          type: 'Full-time',
          startDate: 'Dec 2025',
          endDate: 'Mar 2026',
          responsibilities: [
            'Delivered features for Travelio Property Management.',
          ],
          technologies: ['Node.js', 'Express', 'React'],
        },
      ],
    },
    {
      company: 'Bithealth',
      companyUrl: 'https://www.linkedin.com/company/bithealth',
      description: 'Contributed to Hospita, a hospital management platform.',
      roles: [
        {
          position: 'Software Engineer',
          type: 'Full-time',
          startDate: 'Mar 2024',
          endDate: 'Nov 2025',
          responsibilities: [
            "Integrated BPJS Kesehatan's E-Klaim service into Hospita.",
            'Improved client and server performance by adopting TanStack Query for data fetching and caching, and optimizing server-side queries.',
            'Investigated and resolved production issues.',
          ],
          technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'NestJS'],
        },
      ],
    },
    {
      company: 'Vorta Siber Indonesia',
      companyUrl: 'https://www.linkedin.com/company/vorta-siber-indonesia',
      description:
        'Delivered web and mobile applications for multiple clients.',
      roles: [
        {
          position: 'Software Engineer',
          type: 'Full-time',
          startDate: 'Jun 2022',
          endDate: 'Mar 2024',
          responsibilities: [
            'Built client web and mobile applications with React and React Native.',
            'Integrated third-party face-recognition services into client applications.',
            'Handled deployments and production support for client projects.',
          ],
          technologies: [
            'React',
            'React Native',
            'TypeScript',
            'PHP',
            'Laravel',
          ],
        },
      ],
    },
  ],
  education: [
    {
      title: 'Bachelor degree in Computer Science',
      university: 'Brawijaya University',
      year: '2016 - 2023',
    },
  ],
  projects: [
    {
      name: 'Diaspora Muda Sumenep',
      url: 'https://diasporamudasumenep.com/',
      description:
        'Home for Diaspora Muda Sumenep, a community for young people from Sumenep.',
      tags: ['React', 'Next.js', 'TypeScript'],
      year: '2024',
    },
    {
      name: 'anshori.com',
      url: 'https://anshori.com',
      description: 'My personal and portfolio website.',
      tags: ['React', 'TanStack', 'TypeScript'],
      year: '2023',
    },
    {
      name: 'G19 Tour & Travel',
      url: '',
      description:
        'Reservation web app for G19 Tour & Travel, built as my final thesis.',
      tags: ['React', 'Next.js', 'TypeScript', 'Node.js'],
      year: '2023',
    },
  ],
}
