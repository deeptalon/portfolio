export interface ExperienceItem {
  id: string;
  organization: string;
  department?: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  focusAreas: string[];
  technologies: string[];
  note?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'CSIR-4PI, SPARK',
    organization: 'CSIR - Fourth Paradigm Institute (CSIR-4PI)',
    department: 'SPARK - Student Programme for Advancement of Research Knowledge',
    location: 'Online',
    role: 'Selected Student Project Intern - SPARK Programme',
    period: 'December 2026 – Upcoming',
    current: false,
    summary:
      'Selected for the SPARK student programme at CSIR-4PI for online student project work under the guidance of an institute mentor.',
    focusAreas: [
      'Mentored Student Research Project Work.',
      'Research Knowledge Development.',
      'Technical Learning and Academic Exploration.',
    ],
    technologies: ['Research', 'Technical Analysis'],
    note: 'Selected subject to submission and verification of required documents.',
  },
  {
    id: 'iitp-dl-research',
    organization: 'Indian Institute of Technology Patna',
    location: 'Patna',
    role: 'Deep Learning Research Intern',
    period: 'June 2026 – September 2026',
    summary:
      'Conducted undergraduate deep learning research focused on LLM hallucination detection and mitigation, examining factuality and reliability in large language models.',
    focusAreas: [
      'Large Language Models (LLMs) behavior and reliability analysis.',
      'Factuality evaluation and hallucination detection workflows.',
      'Exploring mitigation approaches grounded in structured experimentation.',
      'Deep learning model evaluation using modern transformer tooling.',
    ],
    technologies: ['Python', 'PyTorch', 'Hugging Face', 'Transformers'],
  },
  {
    id: 'bluestock-fintech',
    organization: 'Bluestock Fintech',
    location: 'Remote',
    role: 'Data Analyst Intern',
    period: 'February 2026 – April 2026',
    summary:
      'Worked on analytical workflows spanning raw data preparation, exploratory analysis, dashboarding, and communicating data-driven insights.',
    focusAreas: [
      'Data cleaning and preprocessing for structured analytical datasets.',
      'Exploratory Data Analysis (EDA) to surface patterns and trends.',
      'Querying and analysis with SQL and Python.',
      'Reporting and visualization using Excel and Power BI dashboards.',
      'Translating quantitative observations into clear data-driven insights.',
    ],
    technologies: ['Python', 'SQL', 'Excel', 'Power BI', 'EDA', 'ML'],
  },
];
