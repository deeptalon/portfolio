// export type ProjectCategory = 'All' | 'AI & LLMs' | 'Data Analytics' | 'Machine Learning' | 'Deep Learning' | 'NLP';

// export interface ProjectItem {
//   id: string;
//   index: string;
//   title: string;
//   subtitle: string;
//   category: Exclude<ProjectCategory, 'All'>;
//   image?: string;
//   visualVariant?: 'mobile-analysis' | 'imdb-sentiment';
//   imageAlt: string;
//   shortDescription: string;
//   problemStatement: string;
//   keyFeatures: string[];
//   technologies: string[];
//   datasetNote?: string;
//   githubRepoUrl?: string; // Intentionally omitted unless verified
//   liveDemoUrl?: string; // Intentionally omitted unless verified
//   featured?: boolean;
// }

// export const PROJECT_CATEGORIES: ProjectCategory[] = [
//   'All',
//   'AI & LLMs',
//   'Data Analytics',
//   'Machine Learning',
//   'Deep Learning',
//   'NLP',
// ];



// export const PROJECTS: ProjectItem[] = [
//   {
//     id: 'sannidhya',
//     index: '01',
//     title: 'Sannidhya',
//     subtitle: 'AI-Powered Voice Intelligence & Business Analytics Platform',
//     category: 'AI & LLMs',
//     image: '/src/assets/images/project_sannidhya_1798604957853.jpg',
//     imageAlt: 'Sannidhya project visual',
//     shortDescription: 'A voice-first business assistant that turns customer conversations into clear insights for faster, better-informed decisions.',
//     problemStatement: 'Valuable feedback and intent signals in spoken customer interactions often remain locked inside unstructured audio.',
//     keyFeatures: ['Processes conversations using speech processing and LLM reasoning.', 'Extracts key themes and interaction insights in a structured form.', 'Connects a Python/FastAPI backend to a React interface.'],
//     technologies: ['Python', 'FastAPI', 'React', 'AI / LLMs', 'Speech Processing'],
//     featured: true,
//   },
//   {
//     id: 'sparx',
//     index: '02',
//     title: 'SparX — Smart Policing Crime Explorer',
//     subtitle: 'Large-Scale Crime Pattern & Geospatial Analytics',
//     category: 'Data Analytics',
//     image: '/src/assets/images/project_sparx_1798604959768.jpg',
//     imageAlt: 'SparX — Smart Policing Crime Explorer project visual',
//     shortDescription: 'Turns about 1 million crime records into visual insights that show recurring patterns and high-risk locations.',
//     problemStatement: 'Spatial and temporal crime trends in large datasets need structured preprocessing and clear visual exploration.',
//     keyFeatures: ['Explored approximately 1 million crime records.', 'Identified recurring patterns and high-risk areas.', 'Built interactive views for investigative exploration.'],
//     datasetNote: 'Dataset scale: ~1 million crime records',
//     technologies: ['Python', 'Data Analytics', 'Visualization', 'EDA'],
//     featured: true,
//   },
//   {
//     id: 'uidai',
//     index: '03',
//     title: 'UIDAI Data Hackathon 2026',
//     subtitle: 'Spatio-Temporal Analysis of Aadhaar Enrolment',
//     category: 'Data Analytics',
//     image: 'src\assets\images\UIDAI.jpeg',
//     imageAlt: 'UIDAI Data Hackathon 2026 project visual',
//     shortDescription: 'Team analysis of 10 lakh+ Aadhaar enrolment records, showing where and among whom enrolment is concentrated.',
//     problemStatement: 'Enrolment data must be compared across regions and periods to reveal useful patterns.',
//     keyFeatures: ['Analysed 1,006,029 records across regions and time.', 'Surfaced that the 0–5 age group made up 62.56% of enrolments.', 'Contributed as AI/ML Specialist in a team of four.'],
//     technologies: ['Python', 'Data Analytics', 'EDA'],
//     githubRepoUrl: 'https://github.com/deeptalon/UIDAI_Data_Hackathon_2026',
//     featured: true,
//   },
//   {
//     id: 'quantum-ml',
//     index: '04',
//     title: 'Quantum Machine Learning on MNIST',
//     subtitle: 'Planck’d 2025 — HackWizard',
//     category: 'Machine Learning',
//     image: 'src\assets\images\quantum.jpeg',
//     imageAlt: 'Quantum Machine Learning on MNIST project visual',
//     shortDescription: 'Benchmarked classical and quantum-hybrid models on MNIST: CNN 99.12%, SVM 98.37%, quantum hybrid 97.12% test accuracy.',
//     problemStatement: 'How do hybrid quantum models perform against classical techniques?',
//     keyFeatures: ['Built a variational quantum circuit model with PennyLane.', 'Compared accuracy and training time across three approaches.', 'Visualised learning curves and confusion matrices.'],
//     technologies: ['Python', 'PennyLane', 'PyTorch', 'TensorFlow'],
//     githubRepoUrl: 'https://github.com/deeptalon/Planckd2025-HackWizard',
//     featured: true,
//   },
//   {
//     id: 'cognify',
//     index: '05',
//     title: 'Cognify — AI Tutor',
//     subtitle: 'Personalized AI Learning Assistant',
//     category: 'AI & LLMs',
//     image: '/src/assets/images/project_cognify_1798604960762.jpg',
//     imageAlt: 'Cognify — AI Tutor project visual',
//     shortDescription: 'An AI learning system with personalized explanations, quizzes, videos and study paths.',
//     problemStatement: 'Learners progress at different paces and need tailored explanations.',
//     keyFeatures: ['Next.js frontend, FastAPI backend and PostgreSQL.', 'Powered by GPT-4o and Claude.'],
//     technologies: ['Next.js', 'FastAPI', 'PostgreSQL', 'LLMs'],
//     githubRepoUrl: 'https://github.com/deeptalon/Cognify---AI---Personalized---Tutor',
//   },
//   {
//     id: 'imdb-sentiment',
//     index: '06',
//     title: 'IMDb Sentiment Analysis',
//     subtitle: 'NLP Classification',
//     category: 'NLP',
//     image: 'src\assets\images\imdb sentiment.jpeg',
//     imageAlt: 'IMDb Sentiment Analysis project visual',
//     shortDescription: 'Classifies movie reviews as positive or negative with 85.5% accuracy and 0.93 AUC on 10,000 test reviews.',
//     problemStatement: 'Free-form text needs preprocessing and vectorization before classification.',
//     keyFeatures: ['Built a text cleaning pipeline with NLTK and spell checking.', 'Trained a Multinomial Naive Bayes classifier.', 'Evaluated with F1-score, AUC-ROC and a classification report.'],
//     technologies: ['Python', 'NLTK', 'Scikit-learn', 'Naive Bayes'],
//     githubRepoUrl: 'https://github.com/deeptalon/IMDB---Sentiment---Analysis',
//   },
//   {
//     id: 'hyperliquid-dashboard',
//     index: '07',
//     title: 'Hyperliquid Fear & Greed Trader Analysis',
//     subtitle: 'Market Sentiment & Trading Analytics',
//     category: 'Data Analytics',
//     image: '/src/assets/images/project_hyperliquid_1798604960444.jpg',
//     imageAlt: 'Hyperliquid Fear & Greed Trader Analysis project visual',
//     shortDescription: 'Relating trader behaviour on Hyperliquid to the Fear & Greed Index.',
//     problemStatement: 'Trading records alone do not show how market mood affects decisions.',
//     keyFeatures: ['Merges sentiment data with trader activity.', 'Compares performance and risk-taking across sentiment regimes.'],
//     technologies: ['Python', 'Pandas', 'Market Sentiment', 'Analytics'],
//     githubRepoUrl: 'https://github.com/deeptalon/trader-sentiment-analysis',
//   },
//   {
//     id: 'spam-detector',
//     index: '08',
//     title: 'Email Spam Detector',
//     subtitle: 'Text Classification',
//     category: 'NLP',
//     imageAlt: 'Email Spam Detector project visual',
//     image: 'src\assets\images\spam.jpeg',
//     shortDescription: 'Detects spam with 97% accuracy and 0.99 AUC on 1,115 test messages.',
//     problemStatement: 'Unwanted mail needs to be filtered automatically from genuine mail.',
//     keyFeatures: ['Preprocessed message text with NLTK.', 'Trained a Multinomial Naive Bayes classifier.', 'Achieved a 0.88 F1-score on the test set.'],
//     technologies: ['Python', 'NLTK', 'Scikit-learn'],
//     githubRepoUrl: 'https://github.com/deeptalon/Yeera-Projects',
//   },
//   {
//     id: 'ibm-churn',
//     index: '09',
//     title: 'IBM Customer Churn Analysis',
//     subtitle: 'Exploratory Analysis of Telco Customers',
//     category: 'Data Analytics',
//     image: '/src/assets/images/project_churn_1798604960219.jpg',
//     imageAlt: 'IBM Customer Churn Analysis project visual',
//     shortDescription: 'An exploratory study of customer attributes linked to churn.',
//     problemStatement: 'Spotting what drives churn is the first step towards retaining customers.',
//     keyFeatures: ['Data loading and inspection of Telco churn records.', 'EDA with statistical charts.'],
//     technologies: ['Python', 'Pandas', 'Seaborn', 'Plotly', 'EDA'],
//     githubRepoUrl: 'https://github.com/deeptalon/IBM---Customer---Churn---Prediction',
//   },
//   {
//     id: 'churn-modeling',
//     index: '10',
//     title: 'Bank Churn Modeling',
//     subtitle: 'Neural Network Classification',
//     category: 'Deep Learning',
//     image: 'src/assets/images/churn.jpeg',
//     imageAlt: 'Bank Churn Modeling project visual',
//     shortDescription: 'A neural network that predicts which customers are likely to leave.',
//     problemStatement: 'Early identification of churn risk helps target retention efforts.',
//     keyFeatures: ['Preprocessing of tabular customer data.', 'Model built with TensorFlow.'],
//     technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas'],
//     githubRepoUrl: 'https://github.com/deeptalon/Churn-Modeling',
//   },
//   {
//     id: 'telco-churn',
//     index: '11',
//     title: 'Telco Churn Prediction',
//     subtitle: 'Profiling, Data Preparation & Modeling',
//     category: 'Machine Learning',
//     visualVariant: 'mobile-analysis',
//     imageAlt: 'Telco Churn Prediction project visual',
//     shortDescription: 'An end-to-end churn workflow from data profiling to modeling.',
//     problemStatement: 'Raw telecom records need profiling and preparation before reliable prediction.',
//     keyFeatures: ['Automated EDA report with ydata-profiling.', 'Separate data preparation and modeling notebooks.'],
//     technologies: ['Python', 'Pandas', 'TensorFlow', 'Scikit-learn'],
//     githubRepoUrl: 'https://github.com/deeptalon/Telco-Churn-Prediction',
//   },
//   {
//     id: 'google-stock',
//     index: '12',
//     title: 'Google Stock Forecasting',
//     subtitle: 'LSTM Time-Series Forecasting',
//     category: 'Machine Learning',
//     image: '/src/assets/images/project_stock_1798604960228.jpg',
//     imageAlt: 'Google Stock Forecasting project visual',
//     shortDescription: 'Forecasting Google stock prices from 2020–2025 data with an LSTM.',
//     problemStatement: 'Financial time series are volatile and need careful temporal preprocessing.',
//     keyFeatures: ['Historical data collected with yfinance.', 'LSTM-based sequence modeling.'],
//     technologies: ['Python', 'LSTM', 'yfinance', 'Time-Series Analysis'],
//     githubRepoUrl: 'https://github.com/deeptalon/Google-Stock-Forecasting',
//   },
//   {
//     id: 'mobile-phone-analysis',
//     index: '13',
//     title: 'Mobile Phone Data Analysis',
//     subtitle: 'Web Scraping, Specs & Pricing Study',
//     category: 'Data Analytics',
//     visualVariant: 'mobile-analysis',
//     imageAlt: 'Mobile Phone Data Analysis project visual',
//     shortDescription: 'Scraping and analysing e-commerce data on phone specifications and prices.',
//     problemStatement: 'Comparing hardware trade-offs across price tiers needs structured analysis.',
//     keyFeatures: ['Web scraping scripts for Flipkart and Amazon.', 'Cleaning and comparative analysis with Pandas.'],
//     technologies: ['Python', 'Web Scraping', 'Pandas', 'EDA'],
//     githubRepoUrl: 'https://github.com/deeptalon/Mobile---Phone---Data---Analysis',
//   },
//   {
//     id: 'rap-generator',
//     index: '14',
//     title: 'Hinglish Rap Generator',
//     subtitle: 'Neural Text Generation',
//     category: 'Deep Learning',
//     image: 'src\assets\images\rap.jpeg',
//     imageAlt: 'Hinglish Rap Generator project visual',
//     shortDescription: 'A model that continues Hinglish rap lyrics from a seed line.',
//     problemStatement: 'Code-mixed Hinglish text is a challenging input for language generation.',
//     keyFeatures: ['Custom tokenizer and TensorFlow model.', 'Streamlit app for live generation.'],
//     technologies: ['Python', 'TensorFlow', 'Streamlit', 'NLP'],
//     githubRepoUrl: 'https://github.com/deeptalon/Hinglish-Rap-Generator',
//   },
//   {
//     id: 'breast-cancer',
//     index: '15',
//     title: 'Breast Cancer Prediction',
//     subtitle: 'Neural Network Classifier with Web App',
//     category: 'Deep Learning',
//     image : 'src\assets\images\breast.jpeg',
//     imageAlt: 'Breast Cancer Prediction project visual',
//     shortDescription: 'A neural network with about 95% test accuracy, served through a simple Streamlit web app.',
//     problemStatement: 'Structured diagnostic features can be used to study classification models.',
//     keyFeatures: ['Scaled 30 input features and trained a TensorFlow model.', 'Built a Streamlit interface for predictions.', 'Educational project, not for medical diagnosis.'],
//     technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Streamlit'],
//     githubRepoUrl: 'https://github.com/deeptalon/Breast-Cancer-Prediction',
//   },
//   {
//     id: 'object-detection',
//     index: '16',
//     title: 'Real-Time Object Detection',
//     subtitle: 'YOLOv3 with OpenCV',
//     category: 'Deep Learning',
//     visualVariant: 'imdb-sentiment',
//     imageAlt: 'Real-Time Object Detection project visual',
//     shortDescription: 'Detecting objects in images using a pre-trained YOLOv3 model.',
//     problemStatement: 'Locating and labelling many objects in one image requires an efficient detector.',
//     keyFeatures: ['OpenCV DNN inference.', 'Bounding boxes, labels and confidence scores.'],
//     technologies: ['Python', 'OpenCV', 'YOLOv3'],
//     githubRepoUrl: 'https://github.com/deeptalon/object-detection-opencv',
//   },
//   {
//     id: 'titanic',
//     index: '17',
//     title: 'Titanic Survival Prediction',
//     subtitle: 'Classic ML Classification',
//     category: 'Machine Learning',
//     image: 'src\assets\images\titanic.jpeg',
//     imageAlt: 'Titanic Survival Prediction project visual',
//     shortDescription: 'Predicts passenger survival with 82% accuracy using a clean, interpretable Logistic Regression model.',
//     problemStatement: 'Missing values and mixed features need handling before modeling.',
//     keyFeatures: ['Handled missing values and explored survival factors.', 'Evaluated on 179 test passengers with a confusion matrix.'],
//     technologies: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn'],
//     githubRepoUrl: 'https://github.com/deeptalon/Titanic-Survival-Prediction',
//   },
// ];


export type ProjectCategory =
  | 'All'
  | 'AI & LLMs'
  | 'Data Analytics'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'NLP';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  image?: string;
  visualVariant?: 'mobile-analysis' | 'imdb-sentiment';
  imageAlt: string;
  shortDescription: string;
  problemStatement: string;
  keyFeatures: string[];
  technologies: string[];
  datasetNote?: string;
  githubRepoUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & LLMs',
  'Data Analytics',
  'Machine Learning',
  'Deep Learning',
  'NLP',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sannidhya',
    index: '01',
    title: 'Sannidhya',
    subtitle: 'AI-Powered Voice Intelligence & Business Analytics Platform',
    category: 'AI & LLMs',
    image: '/src/assets/images/project_sannidhya_1798604957853.jpg',
    imageAlt: 'Sannidhya project visual',
    shortDescription:
      'A voice-first business assistant that turns customer conversations into clear insights for faster, better-informed decisions.',
    problemStatement:
      'Valuable feedback and intent signals in spoken customer interactions often remain locked inside unstructured audio.',
    keyFeatures: [
      'Processes conversations using speech processing and LLM reasoning.',
      'Extracts key themes and interaction insights in a structured form.',
      'Connects a Python/FastAPI backend to a React interface.',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'AI / LLMs', 'Speech Processing'],
    featured: true,
  },
  {
    id: 'sparx',
    index: '02',
    title: 'SparX — Smart Policing Crime Explorer',
    subtitle: 'Large-Scale Crime Pattern & Geospatial Analytics',
    category: 'Data Analytics',
    image: '/src/assets/images/project_sparx_1798604959768.jpg',
    imageAlt: 'SparX — Smart Policing Crime Explorer project visual',
    shortDescription:
      'Turns about 1 million crime records into visual insights that show recurring patterns and high-risk locations.',
    problemStatement:
      'Spatial and temporal crime trends in large datasets need structured preprocessing and clear visual exploration.',
    keyFeatures: [
      'Explored approximately 1 million crime records.',
      'Identified recurring patterns and high-risk areas.',
      'Built interactive views for investigative exploration.',
    ],
    datasetNote: 'Dataset scale: ~1 million crime records',
    technologies: ['Python', 'Data Analytics', 'Visualization', 'EDA'],
    featured: true,
  },
  {
    id: 'uidai',
    index: '03',
    title: 'UIDAI Data Hackathon 2026',
    subtitle: 'Spatio-Temporal Analysis of Aadhaar Enrolment',
    category: 'Data Analytics',
    image: '/src/assets/images/UIDAI.jpg',
    imageAlt: 'UIDAI Data Hackathon 2026 project visual',
    shortDescription:
      'Team analysis of 10 lakh+ Aadhaar enrolment records, showing where and among whom enrolment is concentrated.',
    problemStatement:
      'Enrolment data must be compared across regions and periods to reveal useful patterns.',
    keyFeatures: [
      'Analysed 1,006,029 records across regions and time.',
      'Surfaced that the 0–5 age group made up 62.56% of enrolments.',
      'Contributed as AI/ML Specialist in a team of four.',
    ],
    technologies: ['Python', 'Data Analytics', 'EDA'],
    githubRepoUrl: 'https://github.com/deeptalon/UIDAI_Data_Hackathon_2026',
    featured: true,
  },
  {
    id: 'quantum-ml',
    index: '04',
    title: 'Quantum Machine Learning on MNIST',
    subtitle: 'Planck’d 2025 — HackWizard',
    category: 'Machine Learning',
    image: '/src/assets/images/quantum.jpeg',
    imageAlt: 'Quantum Machine Learning on MNIST project visual',
    shortDescription:
      'Benchmarked classical and quantum-hybrid models on MNIST: CNN 99.12%, SVM 98.37%, quantum hybrid 97.12% test accuracy.',
    problemStatement:
      'How do hybrid quantum models perform against classical techniques?',
    keyFeatures: [
      'Built a variational quantum circuit model with PennyLane.',
      'Compared accuracy and training time across three approaches.',
      'Visualised learning curves and confusion matrices.',
    ],
    technologies: ['Python', 'PennyLane', 'PyTorch', 'TensorFlow'],
    githubRepoUrl: 'https://github.com/deeptalon/Planckd2025-HackWizard',
    featured: true,
  },
  {
    id: 'cognify',
    index: '05',
    title: 'Cognify — AI Tutor',
    subtitle: 'Personalized AI Learning Assistant',
    category: 'AI & LLMs',
    image: '/src/assets/images/project_cognify_1798604960762.jpg',
    imageAlt: 'Cognify — AI Tutor project visual',
    shortDescription:
      'An AI learning system with personalized explanations, quizzes, videos and study paths.',
    problemStatement:
      'Learners progress at different paces and need tailored explanations.',
    keyFeatures: [
      'Next.js frontend, FastAPI backend and PostgreSQL.',
      'Powered by GPT-4o and Claude.',
    ],
    technologies: ['Next.js', 'FastAPI', 'PostgreSQL', 'LLMs'],
    githubRepoUrl: 'https://github.com/deeptalon/Cognify---AI---Personalized---Tutor',
  },
  {
    id: 'imdb-sentiment',
    index: '06',
    title: 'IMDb Sentiment Analysis',
    subtitle: 'NLP Classification',
    category: 'NLP',
    image: '/src/assets/images/imdb%20sentiment.jpeg',
    imageAlt: 'IMDb Sentiment Analysis project visual',
    shortDescription:
      'Classifies movie reviews as positive or negative with 85.5% accuracy and 0.93 AUC on 10,000 test reviews.',
    problemStatement:
      'Free-form text needs preprocessing and vectorization before classification.',
    keyFeatures: [
      'Built a text cleaning pipeline with NLTK and spell checking.',
      'Trained a Multinomial Naive Bayes classifier.',
      'Evaluated with F1-score, AUC-ROC and a classification report.',
    ],
    technologies: ['Python', 'NLTK', 'Scikit-learn', 'Naive Bayes'],
    githubRepoUrl: 'https://github.com/deeptalon/IMDB---Sentiment---Analysis',
  },
  {
    id: 'hyperliquid-dashboard',
    index: '07',
    title: 'Hyperliquid Fear & Greed Trader Analysis',
    subtitle: 'Market Sentiment & Trading Analytics',
    category: 'Data Analytics',
    image: '/src/assets/images/project_hyperliquid_1798604960444.jpg',
    imageAlt: 'Hyperliquid Fear & Greed Trader Analysis project visual',
    shortDescription:
      'Relating trader behaviour on Hyperliquid to the Fear & Greed Index.',
    problemStatement:
      'Trading records alone do not show how market mood affects decisions.',
    keyFeatures: [
      'Merges sentiment data with trader activity.',
      'Compares performance and risk-taking across sentiment regimes.',
    ],
    technologies: ['Python', 'Pandas', 'Market Sentiment', 'Analytics'],
    githubRepoUrl: 'https://github.com/deeptalon/trader-sentiment-analysis',
  },
  {
    id: 'spam-detector',
    index: '08',
    title: 'Email Spam Detector',
    subtitle: 'Text Classification',
    category: 'NLP',
    image: '/src/assets/images/spam.jpeg',
    imageAlt: 'Email Spam Detector project visual',
    shortDescription:
      'Detects spam with 97% accuracy and 0.99 AUC on 1,115 test messages.',
    problemStatement:
      'Unwanted mail needs to be filtered automatically from genuine mail.',
    keyFeatures: [
      'Preprocessed message text with NLTK.',
      'Trained a Multinomial Naive Bayes classifier.',
      'Achieved a 0.88 F1-score on the test set.',
    ],
    technologies: ['Python', 'NLTK', 'Scikit-learn'],
    githubRepoUrl: 'https://github.com/deeptalon/Yeera-Projects',
  },
  {
    id: 'ibm-churn',
    index: '09',
    title: 'IBM Customer Churn Analysis',
    subtitle: 'Exploratory Analysis of Telco Customers',
    category: 'Data Analytics',
    image: '/src/assets/images/project_churn_1798604960219.jpg',
    imageAlt: 'IBM Customer Churn Analysis project visual',
    shortDescription:
      'An exploratory study of customer attributes linked to churn.',
    problemStatement:
      'Spotting what drives churn is the first step towards retaining customers.',
    keyFeatures: [
      'Data loading and inspection of Telco churn records.',
      'EDA with statistical charts.',
    ],
    technologies: ['Python', 'Pandas', 'Seaborn', 'Plotly', 'EDA'],
    githubRepoUrl: 'https://github.com/deeptalon/IBM---Customer---Churn---Prediction',
  },
  {
    id: 'churn-modeling',
    index: '10',
    title: 'Bank Churn Modeling',
    subtitle: 'Neural Network Classification',
    category: 'Deep Learning',
    image: '/src/assets/images/churn.jpeg',
    imageAlt: 'Bank Churn Modeling project visual',
    shortDescription:
      'A neural network that predicts which customers are likely to leave.',
    problemStatement:
      'Early identification of churn risk helps target retention efforts.',
    keyFeatures: [
      'Preprocessing of tabular customer data.',
      'Model built with TensorFlow.',
    ],
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas'],
    githubRepoUrl: 'https://github.com/deeptalon/Churn-Modeling',
  },
  {
    id: 'telco-churn',
    index: '11',
    title: 'Telco Churn Prediction',
    subtitle: 'Profiling, Data Preparation & Modeling',
    category: 'Machine Learning',
    visualVariant: 'mobile-analysis',
    imageAlt: 'Telco Churn Prediction project visual',
    shortDescription:
      'An end-to-end churn workflow from data profiling to modeling.',
    problemStatement:
      'Raw telecom records need profiling and preparation before reliable prediction.',
    keyFeatures: [
      'Automated EDA report with ydata-profiling.',
      'Separate data preparation and modeling notebooks.',
    ],
    technologies: ['Python', 'Pandas', 'TensorFlow', 'Scikit-learn'],
    githubRepoUrl: 'https://github.com/deeptalon/Telco-Churn-Prediction',
  },
  {
    id: 'google-stock',
    index: '12',
    title: 'Google Stock Forecasting',
    subtitle: 'LSTM Time-Series Forecasting',
    category: 'Machine Learning',
    image: '/src/assets/images/project_stock_1798604960228.jpg',
    imageAlt: 'Google Stock Forecasting project visual',
    shortDescription:
      'Forecasting Google stock prices from 2020–2025 data with an LSTM.',
    problemStatement:
      'Financial time series are volatile and need careful temporal preprocessing.',
    keyFeatures: [
      'Historical data collected with yfinance.',
      'LSTM-based sequence modeling.',
    ],
    technologies: ['Python', 'LSTM', 'yfinance', 'Time-Series Analysis'],
    githubRepoUrl: 'https://github.com/deeptalon/Google-Stock-Forecasting',
  },
  {
    id: 'mobile-phone-analysis',
    index: '13',
    title: 'Mobile Phone Data Analysis',
    subtitle: 'Web Scraping, Specs & Pricing Study',
    category: 'Data Analytics',
    visualVariant: 'mobile-analysis',
    imageAlt: 'Mobile Phone Data Analysis project visual',
    shortDescription:
      'Scraping and analysing e-commerce data on phone specifications and prices.',
    problemStatement:
      'Comparing hardware trade-offs across price tiers needs structured analysis.',
    keyFeatures: [
      'Web scraping scripts for Flipkart and Amazon.',
      'Cleaning and comparative analysis with Pandas.',
    ],
    technologies: ['Python', 'Web Scraping', 'Pandas', 'EDA'],
    githubRepoUrl: 'https://github.com/deeptalon/Mobile---Phone---Data---Analysis',
  },
  {
    id: 'rap-generator',
    index: '14',
    title: 'Hinglish Rap Generator',
    subtitle: 'Neural Text Generation',
    category: 'Deep Learning',
    image: '/src/assets/images/rap.jpeg',
    imageAlt: 'Hinglish Rap Generator project visual',
    shortDescription:
      'A model that continues Hinglish rap lyrics from a seed line.',
    problemStatement:
      'Code-mixed Hinglish text is a challenging input for language generation.',
    keyFeatures: [
      'Custom tokenizer and TensorFlow model.',
      'Streamlit app for live generation.',
    ],
    technologies: ['Python', 'TensorFlow', 'Streamlit', 'NLP'],
    githubRepoUrl: 'https://github.com/deeptalon/Hinglish-Rap-Generator',
  },
  {
    id: 'breast-cancer',
    index: '15',
    title: 'Breast Cancer Prediction',
    subtitle: 'Neural Network Classifier with Web App',
    category: 'Deep Learning',
    image: '/src/assets/images/breast.jpeg',
    imageAlt: 'Breast Cancer Prediction project visual',
    shortDescription:
      'A neural network with about 95% test accuracy, served through a simple Streamlit web app.',
    problemStatement:
      'Structured diagnostic features can be used to study classification models.',
    keyFeatures: [
      'Scaled 30 input features and trained a TensorFlow model.',
      'Built a Streamlit interface for predictions.',
      'Educational project, not for medical diagnosis.',
    ],
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Streamlit'],
    githubRepoUrl: 'https://github.com/deeptalon/Breast-Cancer-Prediction',
  },
  {
    id: 'object-detection',
    index: '16',
    title: 'Real-Time Object Detection',
    subtitle: 'YOLOv3 with OpenCV',
    category: 'Deep Learning',
    visualVariant: 'imdb-sentiment',
    imageAlt: 'Real-Time Object Detection project visual',
    shortDescription:
      'Detecting objects in images using a pre-trained YOLOv3 model.',
    problemStatement:
      'Locating and labelling many objects in one image requires an efficient detector.',
    keyFeatures: [
      'OpenCV DNN inference.',
      'Bounding boxes, labels and confidence scores.',
    ],
    technologies: ['Python', 'OpenCV', 'YOLOv3'],
    githubRepoUrl: 'https://github.com/deeptalon/object-detection-opencv',
  },
  {
    id: 'titanic',
    index: '17',
    title: 'Titanic Survival Prediction',
    subtitle: 'Classic ML Classification',
    category: 'Machine Learning',
    image: '/src/assets/images/titanic.jpeg',
    imageAlt: 'Titanic Survival Prediction project visual',
    shortDescription:
      'Predicts passenger survival with 82% accuracy using a clean, interpretable Logistic Regression model.',
    problemStatement:
      'Missing values and mixed features need handling before modeling.',
    keyFeatures: [
      'Handled missing values and explored survival factors.',
      'Evaluated on 179 test passengers with a confusion matrix.',
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn'],
    githubRepoUrl: 'https://github.com/deeptalon/Titanic-Survival-Prediction',
  },
];