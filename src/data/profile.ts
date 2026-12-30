export const PROFILE = {
  fullName: 'Deepak Prasad Gond',
  firstName: 'Deepak',
  monogram: 'DPG',
  brandMark: 'DP.',
  tagline: 'Data Science · AI · Machine Learning',
  availability: '🟢 OPEN TO INTERNSHIP OPPORTUNITIES',
  location: 'Patna & Ahmedabad, India',
  institution: 'Indian Institute of Technology (IIT) Patna',
  institutionShort: 'IIT Patna',
  degree: 'B.Sc. in Computer Science and Data Analytics',
  academicStatus: 'Third-year undergraduate student',
  expectedGraduation: 'July 2027',
  cpi: '8.54/10',
profilePhotoUrl: '/assets/aistudio/profile.jpeg',  email: 'deepak_24a12res907@iitp.ac.in',
  githubUrl: 'https://github.com/deeptalon',
  linkedinUrl: 'https://www.linkedin.com/in/deepak-prasad-gond/',
  resumeUpdated: 'Last Updated: Dec 2026',
  resumePdfUrl: '/assets/aistudio/Deepak_IITPatna_DS_ML_Intern_Resume_51dbc844.pdf',
  resumeDownloadName: 'Deepak_IITPatna_DS_ML_Intern_Resume.pdf',
  heroHeadline: "Hi, I'm Deepak.",
  heroSubheadline: 'Turning Data Into Insights. Building Intelligence With AI.',
  heroDescription:
    "I am pursuing a Bachelor's degree in Computer Science and Data Analytics at IIT Patna, with a strong interest in Data Science, Machine Learning, and Artificial Intelligence. I focus on solving complex problems, extracting meaningful insights from data, and developing intelligent, data-driven solutions to address real-world challenges.",
  aboutParagraphs: [
    "I'm Deepak Prasad Gond, an undergraduate student pursuing a B.Sc. in Computer Science and Data Analytics at IIT Patna. My interests lie at the intersection of data science, artificial intelligence, and real-world problem solving.",
    'I enjoy exploring datasets, developing machine learning models, experimenting with AI technologies, and building practical applications that address meaningful questions.',
    'My academic journey and research experiences have strengthened my analytical thinking, technical foundations, and curiosity to explore emerging technologies. Outside technology, I enjoy photography, exploring new places, and teaching.',
    "As a Data Analyst Intern at Bluestock Fintech, I cleaned and explored data using Python, SQL and Excel, and built Power BI dashboards. As a Deep Learning Research Intern at IIT Patna, I studied how to detect and reduce hallucinations in large language models, which taught me to question every output before trusting it.",
    "I'm looking for data analyst opportunities where I can solve real business problems and keep learning. Let's connect.",
  ],
  careerObjective:
    'Building intelligent, data-driven solutions through Data Science, Machine Learning, and Artificial Intelligence. Passionate about solving real-world problems, exploring emerging technologies, and contributing to impactful research.',
};

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'uidai-hackathon',
    title: 'UIDAI Hackathon Participation',
    organization: 'Unique Identification Authority of India (UIDAI)',
    period: '2026',
    category: 'Hackathon',
    description:
      'Participated in the UIDAI Hackathon, applying analytical thinking and data-driven problem solving to real-world public-scale challenges.',
  },
  {
    id: 'planckd-hackwizard',
    title: 'Planckd HackWizard',
    organization: 'Planckd',
    period: '2026',
    category: 'Hackathon',
    description:
      'Competed in Planckd HackWizard, collaborating on rapid technical prototyping and structured software solutions under timed conditions.',
  },
  {
    id: 'iitp-research-selection',
    title: 'Deep Learning Research Internship',
    organization: 'Indian Institute of Technology Patna',
    period: 'June 2026',
    category: 'Research',
    description:
      'Selected for undergraduate research focused on LLM hallucination detection, factuality, and reliability using PyTorch and Hugging Face.',
  },
  {
    id: 'academic-standing',
    title: 'Strong Academic Standing (8.54/10 CPI)',
    organization: 'IIT Patna',
    period: '2024 – Present',
    category: 'Academic',
    description:
      'Maintaining an 8.54/10 CPI in the B.Sc. Computer Science and Data Analytics program while balancing research and technical internships.',
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  detail?: string;
}

export const JOURNEY_TIMELINE: TimelineEntry[] = [
  {
    year: '2021 – 2023',
    title: 'Higher Secondary Education (PCM)',
    description:
      'Completed Class XI and XII with Physics, Chemistry, and Mathematics under the Jharkhand Academic Council.',
    detail: 'Class XII: 75.4% · Class X: 91%',
  },
  {
    year: '2023 – 2024',
    title: 'Beginning the Undergraduate Journey',
    description:
      'Started pursuing higher education and building a structured approach to quantitative reasoning and computing.',
  },
  {
    year: '2024 – 2025',
    title: 'Core Programming & Computer Science Foundations',
    description:
      'Developed solid foundations in Python, C++, SQL, data structures, algorithms, probability, and statistics at IIT Patna.',
  },
  {
    year: '2025 – 2026',
    title: 'Data Science, Machine Learning & Applied Builds',
    description:
      'Transitioned into end-to-end analytics, machine learning modeling, and NLP projects — from crime pattern exploration to sentiment analysis and AI applications.',
  },
  {
    year: '2026',
    title: 'Industry & Deep Learning Research Experience',
    description:
      'Completed a Data Analyst Internship at Bluestock Fintech (Feb–Apr 2026) and a Deep Learning Research Internship at IIT Patna (Jun–Sep 2026) focusing on LLM hallucination detection and mitigation.',
  },
  {
    year: '2027',
    title: 'Expected Degree Completion',
    description:
      'On track to complete the B.Sc. in Computer Science and Data Analytics at IIT Patna in July 2027.',
  },
];

export interface BeyondItem {
  id: 'photography' | 'travel' | 'teaching';
  title: string;
  subtitle: string;
  description: string;
}

export const BEYOND_CODING: BeyondItem[] = [
  {
    id: 'photography',
    title: 'Photography',
    subtitle: 'Composition & Visual Perspective',
    description:
      'I enjoy capturing moments, light, perspectives, and subtle everyday details through photography.',
  },
  {
    id: 'travel',
    title: 'Exploring Places',
    subtitle: 'Travel & Observation',
    description:
      'I enjoy travelling, discovering new places, and experiencing unfamiliar environments and cultures.',
  },
  {
    id: 'teaching',
    title: 'Teaching & Sharing Knowledge',
    subtitle: 'Physics & Mathematics · Classes 8–10',
    description:
      'I have experience teaching Physics and Mathematics to students from Classes 8–10. Breaking complex concepts into intuitive ideas strengthens both clarity and understanding.',
  },
];
