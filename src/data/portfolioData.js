export const PERSONAL_INFO = {
  name: 'Chirag R Nayak',
  shortName: 'Chirag Nayak',
  role: 'Third-Year Information Science and Engineering Student',
  subtitle: 'Aspiring Software Developer | ISE Student',
  college: 'Canara Engineering College',
  location: 'Mangalore, Karnataka, India',
  graduation: '2028',
  emailPlaceholder: 'chirag.nayak@example.com',
  github: 'https://github.com/chirurnayak',
  linkedin: 'https://linkedin.com/in/chirag-r-nayak',
  intro:
    'I am an Information Science and Engineering student passionate about software development, problem-solving and building practical technology solutions. I enjoy exploring new technologies, developing applications and continuously improving my technical skills.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CARDS = [
  {
    id: 'education',
    title: 'Education',
    description:
      'Pursuing a B.E. in Information Science and Engineering (2024–2028) at Canara Engineering College, Mangalore.',
    icon: 'GraduationCap',
  },
  {
    id: 'development',
    title: 'Development',
    description:
      'Building practical full-stack web apps, Java database systems, and AI-assisted applications with clean architecture.',
    icon: 'Code2',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description:
      'Applying Data Structures, Object-Oriented Programming, and algorithmic thinking to real-world engineering challenges.',
    icon: 'Cpu',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    description:
      'Actively expanding skills through certifications, technical competitions, and hands-on experimentation with modern tools.',
    icon: 'Sparkles',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Terminal',
    skills: ['Java', 'C', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'React.js'],
  },
  {
    id: 'backend-db',
    title: 'Backend & Database',
    icon: 'Database',
    skills: ['SQL', 'JDBC', 'SQLite'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'BookOpen',
    skills: [
      'Object-Oriented Programming',
      'Data Structures',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const PROJECTS = [
  {
    id: 'exammate-ai',
    title: 'ExamMate AI',
    description:
      'An AI-powered examination preparation assistant that helps students interact with study materials, generate quizzes and practise examination questions.',
    technologies: ['React', 'FastAPI', 'Python', 'SQLite', 'Gemini API'],
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
  },
  {
    id: 'trinetra',
    title: 'Trinetra',
    description:
      'An AI-assisted accessibility solution designed to support visually impaired individuals through object detection, OCR, scene understanding and voice interaction.',
    technologies: ['AI', 'Computer Vision', 'OCR', 'Mobile Application'],
    achievement: 'Runner-up in the Research and Development domain at CEATHERION-2026',
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
  },
  {
    id: 'smart-receipt-analysis',
    title: 'Smart Receipt Analysis System',
    description:
      'A receipt analysis application designed to extract, organize and manage transaction information and generate useful reports.',
    technologies: ['React', 'TypeScript', 'OCR', 'Database'],
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
  },
  {
    id: 'train-seat-reservation',
    title: 'Train Seat Reservation System',
    description:
      'A Java-based application for managing train seat reservations using database integration.',
    technologies: ['Java', 'JDBC', 'SQLite', 'Maven'],
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
  },
  {
    id: 'atm-interface',
    title: 'ATM Interface',
    description:
      'A Java application simulating basic ATM operations and transaction handling.',
    technologies: ['Java', 'OOP'],
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
  },
  {
    id: 'todo-list',
    title: 'To-Do List Application',
    description:
      'A task management application that allows users to organize and track daily activities.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/chirurnayak',
    isPlaceholderRepo: true,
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
      'Recognized as Runner-up in the Research and Development domain for presenting an impactful technology-driven project.',
    accent: 'violet',
  },
  {
    id: 'trinetra-project',
    type: 'Project Innovation',
    title: 'Participated in developing Trinetra',
    organization: 'AI-Powered Assistive Technology Project',
    period: '2026',
    description:
      'Collaborated on building an AI-assisted accessibility solution featuring object detection, OCR, scene understanding, and voice interaction.',
    accent: 'blue',
  },
  {
    id: 'docker-cert',
    type: 'Certification',
    title: 'Spoken Tutorial Docker Certification',
    organization: 'Spoken Tutorial, IIT Bombay',
    period: 'Certification',
    description:
      'Completed foundational training on containerization concepts, Docker images, and container workflows.',
    accent: 'blue',
  },
  {
    id: 'nptel-java',
    type: 'Certification',
    title: 'NPTEL Java Certification',
    organization: 'NPTEL',
    period: 'Certification',
    description:
      'Completed structured coursework covering core Java programming, object-oriented principles, and problem-solving.',
    accent: 'violet',
  },
  {
    id: 'sololearn-java',
    type: 'Certification',
    title: 'SoloLearn Java Intermediate Certification',
    organization: 'SoloLearn',
    period: 'Certification',
    description:
      'Strengthened intermediate Java concepts including collections, exception handling, and object-oriented design.',
    accent: 'blue',
  },
];

export const EDUCATION = [
  {
    id: 'be-ise',
    degree: 'Bachelor of Engineering',
    field: 'Information Science and Engineering',
    institution: 'Canara Engineering College',
    period: '2024–2028',
    detail: 'Currently pursuing third year.',
    badge: 'Undergraduate',
    accent: 'blue',
  },
  {
    id: 'puc',
    degree: 'Pre-University',
    field: 'CBSE Science',
    institution: 'Jawahar Navodaya Vidyalaya',
    period: '2022–2024',
    detail: 'Score: 83%',
    badge: 'Senior Secondary',
    accent: 'violet',
  },
  {
    id: 'secondary',
    degree: 'Secondary Education',
    field: 'CBSE',
    institution: 'Jawahar Navodaya Vidyalaya',
    period: '2017–2022',
    detail: 'Score: 93%',
    badge: 'Secondary',
    accent: 'blue',
  },
];
