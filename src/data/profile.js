import profilePhoto from '../assets/images/Mahesh.jpg';

export const profileData = {
  initials: 'LMS',
  name: 'Lova Mahesh Siriki',
  shortName: 'Lova Mahesh',
  roleTags: [
    'Software Developer',
    'AI & Machine Learning',
    'Computer Vision',
    'Data Science Student',
  ],
  headline:
    'Building intelligent software at the intersection of code, data, and visual perception.',
  introduction:
    'Computer Science undergraduate exploring the intersection of software engineering, artificial intelligence and intelligent digital experiences. I enjoy turning ideas into practical applications through code, experimentation and creative problem-solving.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    specialization: 'Data Science',
    institution: 'MVGR College of Engineering',
    expectedGraduation: '2027',
  },
  portrait: {
    imageSrc: profilePhoto,
    alt: 'Portrait of Lova Mahesh Siriki',
    aspectRatio: '4 / 5',
    caption: 'B.Tech CSE (Data Science) · Class of 2027',
  },
  contact: {
    email: 'lovamaheshsiriki@gmail.com',
    phone: '+91 9391237283',
    phoneHref: 'tel:+919391237283',
    whatsappUrl: 'https://wa.me/919391237283',
    github: 'https://github.com/lovamaheshsiriki',
    linkedin: 'https://www.linkedin.com/in/lovamahesh/',
  },
  focusAreas: [
    {
      id: '01',
      title: 'Computer Vision & Perception',
      domain: 'AI / Deep Learning',
      summary:
        'Exploring how models interpret visual scenes, spatial context, and real-world signals to power assistive and analytical tools.',
    },
    {
      id: '02',
      title: 'Machine & Deep Learning',
      domain: 'Model Experimentation',
      summary:
        'Building and evaluating neural architectures, NLP pipelines, and classical ML workflows with PyTorch and Scikit-learn.',
    },
    {
      id: '03',
      title: 'Software Engineering & Web',
      domain: 'Full-Stack Foundations',
      summary:
        'Writing clean, modular Python, Java, and JavaScript codebases while developing modern interactive interfaces with React.',
    },
    {
      id: '04',
      title: 'Data Science & Intelligent Apps',
      domain: 'Applied Systems',
      summary:
        'Bridging exploratory data analysis in Pandas and NumPy with interactive user-facing prototypes and practical workflows.',
    },
  ],
};
