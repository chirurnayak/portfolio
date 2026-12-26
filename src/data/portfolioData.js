export const PERSONAL_INFO = {
  name: 'Chirag R Nayak',
  shortName: 'Chirag Nayak',
  role: 'Third-Year B.E. Information Science and Engineering Student',
  subtitle: 'Third-Year ISE Student | Aspiring Software Developer',
  college: 'Canara Engineering College, Benjanapadavu',
  location: 'Mangalore, Karnataka, India',
  graduation: '2028',
  cgpa: '8.36',
  email: 'chirurnayak@gmail.com',
  phone: '6360939706',
  github: 'https://github.com/chirurnayak',
  linkedin: 'https://www.linkedin.com/in/chirag-r-nayak',
  intro:
    'Motivated Information Science and Engineering student seeking a software development internship. Eager to apply technical skills and contribute to real-world projects. Committed to gaining industry experience and strengthening problem-solving abilities.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Activities' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CARDS = [
  {
    id: 'education',
    title: 'Academic Foundation',
    description:
      'Pursuing B.E. in Information Science and Engineering (2024–2028) at Canara Engineering College with a 8.36 CGPA.',
    icon: 'GraduationCap',
  },
  {
    id: 'development',
    title: 'Application Development',
    description:
      'Building practical AI-powered chatbots, OCR receipt analyzers, assistive apps, and responsive web applications.',
    icon: 'Code2',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving & Core CS',
    description:
      'Grounded in Data Structures, OOP, DBMS, Operating Systems, and Computer Networks for structured engineering.',
    icon: 'Cpu',
  },
  {
    id: 'leadership',
    title: 'Leadership & Teamwork',
    description:
      'Led a four-member hackathon/mini-project team, captained regional hockey, and served as MC at college events.',
    icon: 'Sparkles',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: 'Terminal',
    skills: ['Java', 'C', 'JavaScript', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    icon: 'Layout',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Flutter', 'TypeScript'],
  },
  {
    id: 'databases',
    title: 'Databases & Persistence',
    icon: 'Database',
    skills: ['SQL', 'JDBC', 'SQLite'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'BookOpen',
    skills: [
      'Object-Oriented Programming (OOP)',
      'Data Structures (DS)',
      'DBMS',
      'Operating Systems (OS)',
      'Computer Networks (CN)',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    icon: 'Users',
    skills: ['Leadership', 'Teamwork', 'Communication', 'Problem-Solving'],
  },
];

export const PROJECTS = [
  {
    id: 'examprep',
    title: 'ExamPrep – AI-Powered Exam Preparation Chatbot',
    description:
      'Developed an AI-powered educational chatbot integrating Gemini AI for document-based question generation, personalized study planning, voice input and timed mock examinations.',
    role: 'Full-Stack & AI Integration',
    technologies: ['Python', 'Gemini AI', 'React', 'SQLite'],
    githubUrl: 'https://github.com/chirurnayak/Exam-prep-bot',
    liveUrl: null,
  },
  {
    id: 'trinetra',
    title: 'Trinetra – AI Assistive Application',
    description:
      'Developed a voice-controlled assistive app using Flutter, Gemini AI, and computer vision, featuring object detection, OCR, obstacle awareness, navigation, and emergency assistance for visually impaired users.',
    role: 'App & AI Assistive Features',
    achievement: 'Runner-up in the Research and Development domain at CEATHERION-2026',
    technologies: ['Flutter', 'Gemini AI', 'Computer Vision', 'OCR', 'TypeScript'],
    githubUrl: 'https://github.com/chirurnayak/Trinetra',
    liveUrl: null,
  },
  {
    id: 'smart-receipt',
    title: 'Smart Receipt Scanning and Payment Analysis System',
    description:
      'Developed an OCR-based receipt management system for transaction extraction, receipt editing, search, filtering, financial analytics, and Excel/PDF report generation.',
    role: 'OCR Pipeline & Analytics',
    technologies: ['Python', 'OCR', 'Gemini AI', 'Excel/PDF Reports'],
    githubUrl: 'https://github.com/chirurnayak/smart-receipt-analysis-system',
    liveUrl: null,
  },
  {
    id: 'advanced-todo',
    title: 'Advanced To-Do List',
    description:
      'Developed a task management web application featuring priority-based organization, filtering, search, and local storage for persistent task management.',
    role: 'Frontend Developer',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    githubUrl: 'https://github.com/chirurnayak/todo-list',
    liveUrl: null,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-cn',
    title: 'Computer Network',
    issuer: 'NPTEL',
    verificationUrl: 'https://beta.nptel.ac.in/verify/NOC-MRH4-JYK7-5W50N',
    accent: 'blue',
  },
  {
    id: 'nptel-java',
    title: 'JAVA',
    issuer: 'NPTEL',
    verificationUrl: 'https://nptel.ac.in/noc/E_Certificate/NPTEL26CS36S86050057504819858',
    accent: 'violet',
  },
  {
    id: 'sololearn-java',
    title: 'JAVA Intermediate',
    issuer: 'SoloLearn',
    verificationUrl: 'https://www.sololearn.com/en/certificates/CC-RJOQUA7S',
    accent: 'blue',
  },
  {
    id: 'spoken-tutorial-docker',
    title: 'Docker',
    issuer: 'Spoken Tutorial, IIT-B',
    verificationUrl: null,
    accent: 'violet',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ceatherion-2026',
    type: 'Achievement',
    title: 'Runner-up, Research and Development Domain – CEATHERION-2026',
    organization: 'Canara Engineering College',
    period: '2026',
    description:
      'Recognized as Runner-up in the Research and Development domain for developing Trinetra, an AI-powered assistive technology project.',
    accent: 'violet',
  },
  {
    id: 'project-leadership',
    type: 'Project Leadership',
    title: 'Mini-Project & Hackathon Team Lead',
    organization: 'Canara Engineering College',
    period: 'College',
    description:
      'Led a four-member team for a college mini-project and hackathons, coordinating tasks and ensuring effective collaboration.',
    accent: 'blue',
  },
  {
    id: 'sports-hockey',
    type: 'Sports',
    title: 'Hockey Team Captain – Regional-Level Competition',
    organization: 'Puducherry',
    period: 'Regional Level',
    description:
      'Served as hockey team captain and represented at the regional-level hockey competition in Puducherry.',
    accent: 'violet',
  },
  {
    id: 'school-leadership',
    type: 'Leadership',
    title: 'House Captain & Band Master',
    organization: 'Jawahar Navodaya Vidyalaya',
    period: 'School',
    description:
      'Served as House Captain and Band Master at school, demonstrating leadership, discipline, and team coordination.',
    accent: 'blue',
  },
  {
    id: 'public-speaking',
    type: 'Public Speaking',
    title: 'Master of Ceremonies (MC)',
    organization: 'Canara Engineering College',
    period: 'College',
    description:
      'Served as Master of Ceremonies (MC) for various college events.',
    accent: 'violet',
  },
  {
    id: 'tcs-quiz',
    type: 'Quiz',
    title: 'TCS Regional-Level Quiz Participant',
    organization: 'Sahyadri Engineering College',
    period: 'Regional Level',
    description:
      'Participated in the TCS Regional-Level Quiz at Sahyadri Engineering College.',
    accent: 'blue',
  },
];

export const EDUCATION = [
  {
    id: 'be-ise',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Information Science and Engineering',
    institution: 'Canara Engineering College, Benjanapadavu',
    location: 'Mangalore',
    period: '2024 – 2028',
    status: 'Third Year – Information Science and Engineering',
    score: 'CGPA: 8.36',
    badge: 'Undergraduate',
    accent: 'blue',
  },
  {
    id: 'puc',
    degree: 'Senior Secondary (XII)',
    field: 'CBSE — Science',
    institution: 'Jawahar Navodaya Vidyalaya, Dakshina Kannada',
    location: 'Mangalore',
    period: '2022 – 2024',
    status: 'Completed',
    score: 'Percentage: 83.02%',
    badge: 'Senior Secondary',
    accent: 'violet',
  },
  {
    id: 'secondary',
    degree: 'Secondary (X)',
    field: 'CBSE',
    institution: 'Jawahar Navodaya Vidyalaya, Dakshina Kannada',
    location: 'Mangalore',
    period: '2017 – 2022',
    status: 'Completed',
    score: 'Percentage: 92.04%',
    badge: 'Secondary',
    accent: 'blue',
  },
];
