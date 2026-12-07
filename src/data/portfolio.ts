import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
} from '@/types/portfolio'

export const PROFILE = {
  name: 'Anugrah Bhuinya Munda',
  shortName: 'Anugrah',
  title: 'AI & Machine Learning Engineer | Generative AI Developer',
  location: 'Ranchi, Jharkhand, India',
  email: 'anugrahbhuinya007@gmail.com',
  phone: '+91 6200765072',
  githubUrl: 'https://github.com/Anugrahbhuinya',
  githubHandle: 'github.com/Anugrahbhuinya',
  availability: 'Open to AI/ML opportunities',
  summary:
    'AI and Machine Learning undergraduate at BIT Mesra with hands-on experience building AI-powered applications, machine learning models, and LLM-based systems. Skilled in Python, TensorFlow, LangChain, Hugging Face, and FastAPI, with practical experience in Retrieval-Augmented Generation (RAG), vector databases, deep learning, and API integration.',
} as const

export const EDUCATION: EducationItem = {
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  institution: 'Birla Institute of Technology, Mesra',
  location: 'Ranchi, Jharkhand',
  period: 'August 2023 – May 2027 (Expected)',
  cgpa: '7.3',
  coursework: [
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Artificial Intelligence',
    'Database Systems',
    'Data Structures',
  ],
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Bluestock Fintech',
    role: 'Frontend Developer Intern',
    domain: 'Fintech Domain',
    mode: 'Remote',
    period: 'May 2025 – July 2025',
    highlights: [
      'Developed responsive fintech interfaces by converting Figma designs into production-ready components using HTML, CSS, and JavaScript.',
      'Integrated REST APIs for real-time IPO data visualization and improved accessibility of financial information.',
      'Optimized frontend performance, reducing page load time by 20%.',
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bitatlas',
    index: '01',
    title: 'BITAtlas',
    category: 'Generative AI · Hybrid RAG',
    summary:
      'Multi-stage hybrid Retrieval-Augmented Generation system with intent-based routing across 346 faculty profiles.',
    highlights: [
      'Built a multi-stage hybrid RAG pipeline combining vector search, lexical matching, and Cross-Encoder reranking, achieving 96% Precision@1 across 25 benchmark queries.',
      'Optimized retrieval to 61 ms mean latency and developed concurrent context orchestration with intent-based routing across 346 faculty profiles.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'FastAPI',
      'LangChain',
      'ChromaDB',
      'Hugging Face',
      'Google Gemini',
      'MongoDB',
    ],
    githubUrl: 'https://github.com/Anugrahbhuinya/BITAtlas',
    badgeStyle: {
      chip: 'bg-[#efdfbf]',
      dot: 'bg-[#c99a45]',
    },
  },
  {
    id: 'brain-tumor-detection',
    index: '02',
    title: 'Brain Tumor Detection using Deep Learning',
    category: 'Computer Vision · Medical Imaging',
    summary:
      'MRI brain tumor classification pipeline built with CNNs and transfer learning, deployed for real-time prediction visualization.',
    highlights: [
      'Developed MRI brain tumor classification pipeline using CNN architectures and transfer learning models including ResNet50, DenseNet121, and EfficientNetB0.',
      'Achieved 95% classification accuracy and deployed a Streamlit application for real-time MRI prediction visualization.',
    ],
    stack: [
      'Python',
      'TensorFlow',
      'CNN',
      'Transfer Learning',
      'ResNet50',
      'DenseNet121',
      'EfficientNetB0',
      'Streamlit',
    ],
    githubUrl: 'https://github.com/Anugrahbhuinya/brain_tumor_prediction',
    badgeStyle: {
      chip: 'bg-[#f0cfc6]',
      dot: 'bg-[#cf5f4c]',
    },
  },
  {
    id: 'shopper-spectrum',
    index: '03',
    title: 'Shopper Spectrum: Customer Segmentation & Recommendation System',
    category: 'Machine Learning · Recommender Systems',
    summary:
      'RFM customer segmentation and item-based collaborative filtering system for e-commerce transactions.',
    highlights: [
      'Performed EDA and RFM analysis on e-commerce transactions to identify purchasing patterns and segment customers into four groups using KMeans.',
      'Built an item-based collaborative filtering system using cosine similarity to recommend the top 5 similar products, deployed through an interactive Streamlit application.',
    ],
    stack: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'KMeans',
      'RFM Analysis',
      'Collaborative Filtering',
      'Streamlit',
    ],
    githubUrl: 'https://github.com/Anugrahbhuinya/shopper-spectrum',
    badgeStyle: {
      chip: 'bg-[#d6dcdf]',
      dot: 'bg-[#6f7d86]',
    },
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'SQL'],
    accent: 'bg-[#c99a45]',
  },
  {
    category: 'Generative AI',
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'Hugging Face',
      'Gemini API',
      'Prompt Engineering',
      'Vector Databases',
    ],
    accent: 'bg-[#cf5f4c]',
  },
  {
    category: 'Machine Learning & Deep Learning',
    items: [
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'CNNs',
      'Transfer Learning',
      'Model Evaluation',
      'Feature Engineering',
    ],
    accent: 'bg-[#5a9a4e]',
  },
  {
    category: 'Backend & Frontend',
    items: ['FastAPI', 'REST APIs', 'React.js', 'TypeScript', 'Tailwind CSS'],
    accent: 'bg-[#6f7d86]',
  },
  {
    category: 'Databases & Tools',
    items: [
      'MongoDB',
      'MySQL',
      'ChromaDB',
      'Docker',
      'Git',
      'AWS ECS',
      'Jupyter',
      'VS Code',
    ],
    accent: 'bg-[#a27b54]',
  },
]
