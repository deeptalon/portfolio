export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status: string;
  location: string;
  highlights: string[];
  featured?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'iit-patna',
    institution: 'Indian Institute of Technology, Patna',
    degree: 'B.Sc. in Computer Science and Data Analytics',
    period: 'Expected Graduation: July 2027',
    scoreLabel: 'Current CPI',
    scoreValue: '8.54/10',
    status: 'Third-year undergraduate student',
    location: 'Patna, Bihar',
    highlights: [
      'Core focus on Data Science, Artificial Intelligence, Machine Learning, and Analytics.',
      'Coursework spanning Programming, Data Structures & Algorithms, Statistics, Probability, and Databases.',
      'Combined academic study with undergraduate research in Deep Learning and LLM reliability.',
    ],
    featured: true,
  },
  {
    id: 'class-xii',
    institution: 'Jharkhand Academic Council (Class XII)',
    degree: 'Higher Secondary — Physics, Chemistry & Mathematics (PCM)',
    period: '2021 – 2023',
    scoreLabel: 'Score',
    scoreValue: '75.4%',
    status: 'Completed',
    location: 'Jharkhand',
    highlights: [
      'Analytical grounding in Physics and Mathematics.',
    ],
  },
  {
    id: 'class-x',
    institution: 'Secondary School Examination (Class X)',
    degree: 'Matriculation',
    period: '2021',
    scoreLabel: 'Score',
    scoreValue: '91%',
    status: 'Completed',
    location: 'Jharkhand',
    highlights: [
      'Strong academic foundation across core mathematics and science subjects.',
    ],
  },
];
