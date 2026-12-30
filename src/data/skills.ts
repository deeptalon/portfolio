export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    description: 'Core languages for analysis, algorithmic thinking, and querying.',
    skills: ['Python', 'C++', 'SQL (PostgreSQL)', 'R'],
  },
  {
    id: 'data-analytics',
    index: '02',
    title: 'Data Analytics',
    description: 'Data wrangling, statistical inspection, and interactive BI reporting.',
    skills: [
      'Pandas',
      'NumPy',
      'SciPy',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Advanced Excel',
      'Power BI',
      'PostgreSQL',
    ],
  },
  {
    id: 'machine-learning',
    index: '03',
    title: 'Machine Learning',
    description: 'Classical modeling, feature design, and rigorous evaluation.',
    skills: [
      'Scikit-learn',
      'XGBoost',
      'CatBoost',
      'Statistical Modeling',
      'Regression',
      'Classification',
      'Model Evaluation',
      'Feature Engineering',
      'Hyperparameter Tunning',
      'Cross Validation',
      'Data Preprocessing',
      'Handling Missing Values',
      'Imbalanced Data Handling',
    ],
  },
  {
    id: 'deep-learning-ai',
    index: '04',
    title: 'Deep Learning & AI',
    description: 'Neural architectures, language modeling, and retrieval workflows.',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Hugging Face',
      'Transformers',
      'CNN',
      'RNN',
      'LSTM',
      'NLP',
      'LLMs',
      'RAG',
    ],
  },
  {
    id: 'development-tools',
    index: '05',
    title: 'Development & Tools',
    description: 'Application serving, versioning, containers, and notebooks.',
    skills: [
      'FastAPI',
      'Streamlit',
      'Git',
      'GitHub',
      'Docker',
      'CI/CD',
      'Jupyter Notebook',
      'Google Colab',
      'VS Code',
      'GCP'
    ],
  },
  {
    id: 'core-concepts',
    index: '06',
    title: 'Core Concepts',
    description: 'Theoretical foundations underpinning practical engineering.',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'DBMS',
      'Operating System',
      'Statistics',
      'Probability',
      'Exploratory Data Analysis',
      'Data Preprocessing',
      'Machine Learning Fundamentals',
    ],
  },
  {
    id: 'soft-skills-&-professional-attributes',
    index: '07',
    title: 'Soft Skills & Professional Attributes',
    description: 'Theoretical foundations underpinning practical engineering.',
    skills: [
      'Problem Solving',
      'Analytical Thinking',
      'Critical Thinking',
      'Communication',
      'Team Collaboration',
      'Adaptability',
      'Time Management',
      'Continuous Learning',
      'Attention to Details',
      'Self-Motivation',
    ],
  },
  
];
