export const skillsPageData = {
  eyebrow: 'Capabilities & Toolset',
  heading: 'Technical Skills',
  subheading:
    'Technologies, tools and concepts I explore to build intelligent digital solutions.',
  description:
    'My technical interests span software development, artificial intelligence, data analytics and modern web technologies. I continuously work on strengthening my fundamentals while exploring tools and frameworks through practical implementation.',
};

export const skillFilterOptions = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'data', label: 'Data' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'core', label: 'Core CS' },
  { id: 'tools', label: 'Tools' },
];

export const skillCategories = [
  {
    id: 'programming-languages',
    number: '01',
    filterGroup: 'programming',
    title: 'Programming Languages',
    description:
      'Languages I use to approach programming challenges, application development and data-related tasks.',
    icon: 'Terminal',
    items: ['JavaScript', 'Python', 'SQL', 'Java'],
  },
  {
    id: 'frontend-development',
    number: '02',
    filterGroup: 'frontend',
    title: 'Frontend Development',
    description:
      'Building responsive user interfaces, reusable components and interactive web experiences.',
    icon: 'Layout',
    items: ['React.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend-development',
    number: '03',
    filterGroup: 'backend',
    title: 'Backend Development',
    description:
      'Exploring backend application development, APIs, server-side functionality and data exchange.',
    icon: 'Server',
    items: ['FastAPI', 'Flask', 'Node.js', 'JSON'],
  },
  {
    id: 'data-analytics',
    number: '04',
    filterGroup: 'data',
    title: 'Data Analytics',
    description:
      'Working with data analysis, visualization, exploration and extracting meaningful insights.',
    icon: 'LineChart',
    items: ['Power BI', 'Microsoft Excel', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'databases',
    number: '05',
    filterGroup: 'data',
    title: 'Databases',
    description:
      'Understanding database systems, data organization, querying and storage.',
    icon: 'Database',
    items: ['MySQL', 'DBMS', 'MongoDB'],
  },
  {
    id: 'ai-machine-learning',
    number: '06',
    filterGroup: 'ai-ml',
    title: 'AI & Machine Learning',
    description:
      'Exploring machine learning approaches, language technologies and generative AI applications.',
    icon: 'BrainCircuit',
    items: [
      'Scikit-learn',
      'Natural Language Processing (NLP)',
      'Generative AI',
      'Retrieval-Augmented Generation (RAG)',
    ],
  },
  {
    id: 'data-engineering',
    number: '07',
    filterGroup: 'data',
    title: 'Data Engineering',
    description:
      'Understanding data preparation, transformation workflows and structured data processing.',
    icon: 'Workflow',
    items: [
      'ETL',
      'Data Cleaning',
      'Data Transformation',
      'Data Modeling',
      'Exploratory Data Analysis (EDA)',
    ],
  },
  {
    id: 'core-computer-science',
    number: '08',
    filterGroup: 'core',
    title: 'Core Computer Science',
    description:
      'Strengthening computer science fundamentals and problem-solving concepts.',
    icon: 'Cpu',
    items: [
      'Data Structures and Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Computer Networks',
    ],
  },
  {
    id: 'tools-environment',
    number: '09',
    filterGroup: 'tools',
    title: 'Tools & Development Environment',
    description:
      'Tools I use for development, version control, experimentation and collaborative workflows.',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'Visual Studio Code', 'Google Colab'],
  },
];
