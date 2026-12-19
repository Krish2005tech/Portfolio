export const portfolio = {
  name: 'Krish Teckchandani',
  role: 'Software Engineer / Builder',
  email: 'krish2005tech@gmail.com',

  links: {
    github: 'https://github.com/krish2005tech',
    linkedin: 'https://linkedin.com/in/krish-teckchandani',
    linktree: 'https://links.krish.codes',
    resume: 'https://resume.krish.codes/resume_krish_teckchandani.pdf'
  },

  hero: {
    description: 'I build software, explore systems, and turn ideas into working products.'
  },

  about: {
    paragraph:
      'Computer Science and Engineering student at IIT Jodhpur with a deep interest in software engineering, distributed systems, machine learning, cybersecurity, and product development.'
  },

  experience: [
    {
      company: 'Google',
      role: 'Software Engineering Intern',
      duration: '05/2026 – 07/2026',
      bullets: [
        'Developed cross-platform reliability features for Android and iOS versions of the Google Home App, leveraging 30-day rolling metrics to provide accurate, context-aware service status information.',
        'Designed and implemented client-side telemetry pipelines to measure latency and availability SLOs across 3+ core user journeys, introducing custom telemetry dimensions for granular performance monitoring and debugging.',
        'Enhanced application reliability through repository-level state management and local caching, reducing redundant data retrieval and enabling resilient user experiences during intermittent service disruptions.'
      ]
    }
  ],

  work: [
    {
      title: 'VoidShare',
      metric: 'End-to-end encrypted P2P',
      description:
        'Encrypted decentralized peer-to-peer file sharing system using WebRTC, featuring chunked file streaming, session recovery, secure communication, and a modular architecture designed for scalability and fault tolerance.',
      technologies: [
        'React',
        'Node.js',
        'WebRTC',
        'Web Crypto API',
        'MongoDB',
        'Redis',
        'AES-256',
        'ECC',
        'RSA'
      ]
    },
    {
      title: 'Skribix',
      metric: '81% accuracy',
      description:
        'Hand-drawn sketch recognition pipeline combining classical computer vision techniques including HOG, BoVW, edge detection, PCA and SVM with CNN-based approaches, achieving 81% accuracy.',
      technologies: [
        'Python',
        'OpenCV',
        'PCA',
        'SVM',
        'CNN',
        'Flask',
        'Google Cloud Platform'
      ]
    },
    {
      title: 'Sensor Array App',
      metric: '95%+ anomaly precision',
      description:
        'Real-time environmental monitoring application for distributed gas-sensing hardware nodes, with live visualization across ESP32 and Raspberry Pi platforms and automated anomaly detection achieving 95%+ precision.',
      technologies: [
        'React Native',
        'Expo',
        'Golang',
        'Chart Kit',
        'ESP32',
        'Raspberry Pi'
      ]
    },
    {
      title: 'Ignus/TEDx',
      metric: '−34% load time · 10k+ users',
      description:
        'Contributed to the development, optimization, accessibility, and performance of official Ignus and TEDx IIT Jodhpur websites, reducing load time by 34% and optimizing the experience for 10,000+ users.',
      technologies: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Django'
      ]
    }
  ],

  skills: {
    languages: [
      'C/C++',
      'Python',
      'JavaScript',
      'Golang',
      'Java',
      'Kotlin',
      'Swift'
    ],

    frameworks: [
      'React',
      'Jetpack Compose',
      'Node.js',
      'Flask',
      'FastAPI',
      'Django',
      'MongoDB',
      'Next.js',
      'React Native'
    ],

    systems: [
      'Linux',
      'Bazel',
      'Git',
      'Docker',
      'Redis',
      'Kubernetes',
      'Postman',
      'Jupyter',
      'RPC'
    ],

    cloud: [
      'Google Cloud Platform',
      'AWS'
    ]
  },

  leadership: [
    {
      title: 'Vice President',
      org: 'Board of Academic Interaction, IIT Jodhpur',
      duration: '04/2025 – 04/2026'
    },
    {
      title: 'Head, Web Development',
      org: 'TEDx IIT Jodhpur 2026',
      duration: '02/2025 – 03/2026'
    },
    {
      title: 'Festival Chief',
      org: 'Varchas (Annual Sports Fest of IIT Jodhpur)',
      duration: '09/2025 – 11/2025'
    }
  ],

  achievements: [
    'Department Rank 1 in CSE — 2026',
    'Grade A in all CSE Core Courses — Top 1% among 250+ students',
    '10.0 SGPA in Second Semester — Highest GPA in the entire B.Tech. second semester',
    'Google Cloud Cybersecurity Certificate — 2024',
    'JEE Advanced Rank 3113 — 2023'
  ]
};