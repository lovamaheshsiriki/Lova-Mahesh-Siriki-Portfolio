export const SITE_URL = 'https://lovamaheshsiriki.cv';
export const SITE_NAME = 'Lova Mahesh Siriki';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const PROFILE_IMAGE_URL = `${SITE_URL}/images/mahesh.jpg`;

export const routeSeoConfig = {
  '/': {
    title: 'Lova Mahesh Siriki | Software Developer & AI/ML Enthusiast',
    description:
      'Portfolio of Lova Mahesh Siriki — Computer Science and Engineering (Data Science) undergraduate, aspiring software developer, and AI/ML enthusiast building intelligent applications.',
    canonical: `${SITE_URL}/`,
    ogTitle: 'Lova Mahesh Siriki | Software Developer & AI/ML Enthusiast',
    ogDescription:
      'Explore the software development, artificial intelligence, machine learning, and computer vision portfolio of Lova Mahesh Siriki.',
    noscriptTitle: 'Lova Mahesh Siriki — Software Developer Portfolio',
    noscriptBody:
      'Computer Science and Engineering (Data Science) undergraduate at MVGR College of Engineering exploring software development, artificial intelligence, machine learning, and computer vision.',
  },
  '/about': {
    title: 'About Lova Mahesh Siriki | Computer Science & Data Science Student',
    description:
      'Learn about Lova Mahesh Siriki, a B.Tech CSE (Data Science) undergraduate at MVGR College of Engineering, his academic background, engineering approach, and AI/ML interests.',
    canonical: `${SITE_URL}/about`,
    ogTitle: 'About Lova Mahesh Siriki | CS & Data Science Undergraduate',
    ogDescription:
      'Academic background, technical curiosity, and problem-solving principles of Lova Mahesh Siriki.',
    noscriptTitle: 'About Lova Mahesh Siriki',
    noscriptBody:
      'B.Tech in Computer Science and Engineering (Data Science) at MVGR College of Engineering (Expected 2027) and Diploma in Computer Engineering from Kakinada Institute of Technology & Science.',
  },
  '/skills': {
    title: 'Technical Skills | Programming, AI, ML & Web Development — Lova Mahesh Siriki',
    description:
      'Technical skills of Lova Mahesh Siriki across JavaScript, Python, Java, SQL, React.js, FastAPI, Flask, Node.js, Data Analytics, Databases, AI/ML, Data Engineering, and Core CS.',
    canonical: `${SITE_URL}/skills`,
    ogTitle: 'Technical Skills | Lova Mahesh Siriki',
    ogDescription:
      'Languages, frontend and backend frameworks, data analytics, databases, AI/ML concepts, and development tools.',
    noscriptTitle: 'Technical Skills — Lova Mahesh Siriki',
    noscriptBody:
      'Programming languages, frontend and backend development, data analytics, databases, AI & machine learning, data engineering, core computer science, and developer tools.',
  },
  '/projects': {
    title: 'Projects | AI, Machine Learning & Software Development — Lova Mahesh Siriki',
    description:
      'Explore nine software engineering, artificial intelligence, machine learning, computer vision, and interactive web projects by Lova Mahesh Siriki.',
    canonical: `${SITE_URL}/projects`,
    ogTitle: 'Selected Projects | Lova Mahesh Siriki',
    ogDescription:
      'AI-powered systems, ML surrogate aerodynamic optimization, NetSage AI, VisionCane, and web applications built by Lova Mahesh Siriki.',
    noscriptTitle: 'Selected Projects — Lova Mahesh Siriki',
    noscriptBody:
      'Featured projects including Social Media Abuse Detection System, AI-Driven Aerodynamics Optimization Platform, JobAlign, VisionCane, NetSage AI, Solar System Simulator, Brain Tumor Classification, Plant Disease Detection System, and Student Performance Predictor.',
  },
  '/publications': {
    title: 'Research & Publications | Lova Mahesh Siriki',
    description:
      'Research interests and future publications archive for Lova Mahesh Siriki, exploring artificial intelligence, machine learning, computer vision, and software systems.',
    canonical: `${SITE_URL}/publications`,
    ogTitle: 'Research & Publications | Lova Mahesh Siriki',
    ogDescription:
      'Exploring technical ideas, investigating machine learning and software systems, and sharing future research publications.',
    noscriptTitle: 'Research & Publications — Lova Mahesh Siriki',
    noscriptBody:
      'No research papers published yet. Currently focused on technical experimentation, building practical projects, and continuous learning.',
  },
  '/experience': {
    title: 'Experience & Achievements | Internships & Hackathons — Lova Mahesh Siriki',
    description:
      'Internship experience at Cisco Networking Academy – AICTE on NetSage AI and First Prize hackathon achievements at Sankalp, Ignite, and Web Development Hackathons.',
    canonical: `${SITE_URL}/experience`,
    ogTitle: 'Experience & Achievements | Lova Mahesh Siriki',
    ogDescription:
      'Artificial Intelligence internship at Cisco Networking Academy – AICTE and First Prize hackathon wins.',
    noscriptTitle: 'Experience & Achievements — Lova Mahesh Siriki',
    noscriptBody:
      'Artificial Intelligence Intern at Cisco Networking Academy – AICTE (June 2026 – August 2026) and First Prize awards at Sankalp Hackathon, Ignite Hackathon, and Web Development Hackathon.',
  },
  '/contact': {
    title: 'Contact Lova Mahesh Siriki | Software Developer & AI/ML Enthusiast',
    description:
      'Get in touch with Lova Mahesh Siriki for software development, AI/ML collaborations, internships, or project enquiries via Email, WhatsApp, GitHub, or LinkedIn.',
    canonical: `${SITE_URL}/contact`,
    ogTitle: 'Contact Lova Mahesh Siriki',
    ogDescription:
      'Connect with Lova Mahesh Siriki via email, WhatsApp, phone, GitHub, or LinkedIn.',
    noscriptTitle: 'Contact Lova Mahesh Siriki',
    noscriptBody:
      'Direct contact via lovamaheshsiriki@gmail.com, +91 9391237283, WhatsApp, GitHub, and LinkedIn.',
  },
};

export function getSeoForPath(pathname) {
  const normalized =
    pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return routeSeoConfig[normalized] || routeSeoConfig['/'];
}
