export const profile = {
  name: 'Nikhil Thipparthi',
  roles: ['Full Stack Developer', 'React Specialist', 'Mobile App Developer'],
  summary:
    'Full Stack Developer building production web and mobile products—from React UIs to Flask, Django, and Node APIs—then shipping them on AWS.',
  highlights: [
    'Turning ideas into full-fledged digital products',
    'Building seamless experiences from backend to frontend',
    'Focused on clean code, real-time systems, and reliable delivery',
  ],
  availability: ['Full-time', 'Part-time', 'Contract'],
};

export const about = {
  intro:
    'I currently work as a Full Stack Developer at Zaktis IT Solutions (April 2025 – Present), building production applications across web and mobile. I develop React frontends, Android and iOS apps, and scalable backends with Flask, Django REST APIs, Node.js, and Express. I also handle project deployment on AWS and collaborate with teams to deliver reliable, real-time products.',
  openTo:
    'I am available for full-time, part-time, and contract-based engagements—especially full-stack web and mobile (Android & iOS) projects.',
  specialties: [
    {
      title: 'Frontend Development',
      text: 'Responsive, dynamic UIs with React, HTML, CSS, and JavaScript.',
    },
    {
      title: 'Mobile Development',
      text: 'Android and iOS applications with React Native and native workflows.',
    },
    {
      title: 'Backend Development',
      text: 'APIs and server logic with Python (Django, Flask), Node.js, and Express.',
    },
    {
      title: 'Cloud & Deployment',
      text: 'Production-ready AWS deployments and REST integrations tested with Postman.',
    },
  ],
};

export const skillCategories = [
  {
    title: 'Current Stack',
    icon: 'fas fa-briefcase',
    skills: ['React', 'React Native', 'Node.js', 'Express', 'AWS'],
  },
  {
    title: 'Languages',
    icon: 'fas fa-code',
    skills: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Mobile',
    icon: 'fas fa-mobile-alt',
    skills: ['React Native', 'Android', 'iOS'],
  },
  {
    title: 'Frameworks & Backend',
    icon: 'fas fa-cube',
    skills: ['React.js', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI'],
  },
  {
    title: 'Core Concepts',
    icon: 'fas fa-brain',
    skills: ['Data Structures', 'Object-Oriented Programming'],
  },
  {
    title: 'Databases',
    icon: 'fas fa-database',
    skills: ['MySQL'],
  },
  {
    title: 'APIs, Cloud & DevOps',
    icon: 'fas fa-cloud',
    skills: ['RESTful APIs', 'Postman', 'AWS', 'Project Deployment'],
  },
  {
    title: 'Tools',
    icon: 'fas fa-tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Python Libraries',
    icon: 'fas fa-chart-bar',
    skills: ['NumPy', 'Pandas', 'Matplotlib'],
  },
];

export const experiences = [
  {
    company: 'Zaktis IT Solutions',
    role: 'Full Stack Developer',
    duration: 'April 2025 – July 2026',
    current: false,
    description:
      'Building production-grade applications: React web frontends, cross-platform Android and iOS apps, and backends with Flask and Django REST APIs. I own AWS deployment and collaborate with teams to ship scalable, real-time solutions.',
    skills: ['React', 'Android & iOS', 'AWS', 'Flask', 'Django REST APIs', 'Full Stack'],
  },
  {
    company:'Cognizant Technology Solutions',
    role: "Senior Process Executive",
    duration: 'August 2026 – September 2026',
    description: 
    "Performed web scraping to extract required information from websites for operational processing, and  Organized, formatted and validated extracted records in Excel spreadsheets for submission through the Apple platforms, delivering 100% of mockups as polished production interfaces on schedule",
    skills: ['Python', 'Web Scraping', 'Excel', 'Apple Platforms'],
  },
  
 
];

export const internships = [
  {
    company: 'Naresh i Technologies',
    duration: 'August 2024 – January 2025',
    description:
      'Completed 6-month Full Stack Python Developer training, building skills in Python, Django, REST APIs, and MySQL, and shipping scalable Django web applications.',
    skills: ['Python', 'Django', 'MySQL', 'REST API', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    company: 'Zidio Development',
    duration: 'April 2024 – July 2024',
    description:
      'Built a responsive portfolio section for a web application with HTML, CSS, and JavaScript, focusing on clean layout, navigation, and presenting project work clearly.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    company: 'SmartInternz',
    role: 'Data Analyst Intern',
    duration: 'Final Year',
    description:
      'Applied machine learning and data analysis for final-year work: Walmart sales forecasting and holiday impact analysis, plus Opti Crop, an agricultural optimization engine using Python, NumPy, Pandas, and Matplotlib.',
    skills: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Machine Learning', 'Data Analysis'],
  },
];

export const projects = [
  {
    title: 'AI Code Reviewer',
    description:
      'Developed an AI-powered Code Review Platform using Next.js, TypeScript, FastAPI, and Google Gemini API to automate code analysis across multiple programming languages, including JavaScript, TypeScript, JSX/TSX, Python, Java, and C++. The platform provides real-time streamed reviews, identifies bugs, security vulnerabilities, performance issues, and coding standard violations, and generates actionable refactoring suggestions to improve code quality, readability, and maintainability. Integrated Firebase Authentication and Firestore for secure user authentication and data management, with multiple review modes tailored to different developer needs.',
    skills: ['Python', 'Next.js', 'React js', 'Generative AI', 'Firebase', 'FastAPI', 'Vercel AI SDK'],
    liveUrl: 'https://ai-code-reviewer-bfm7.onrender.com',
  },
  {
    title: 'Mini AI E-Commerce Store',
    description:
      'E-commerce store with role-based login for customers and admins. An AI chatbot powered by LLM and RAG answers user queries—available products, prices, and newly added items—so shoppers can find catalog details in natural language.',
    
  },
  {
    title: 'AI-Powered Email Generator',
    description:
      'Full-stack app that generates professional emails with the Google Gemini API. Users describe purpose, choose tone and length, then copy or download as TXT/PDF.',
    liveUrl: 'https://ai-email-generator-mqdy.onrender.com',
  },
  {
    title: 'HOMi 365 — Society Management App',
    description:
      'Society management web app built at HOMi 365. Streamlines residential operations with member management, notices, billing, and admin dashboards.',
    liveUrl: 'https://homi365.in/',
  },
  {
    title: 'Walmart Sales Analysis',
    description:
      'Machine learning project from SmartInternz and final-year work. Forecasts Walmart sales from historical data and evaluates holiday impact using Python, NumPy, Pandas, and Matplotlib.',
  },
  {
    title: 'Opti Crop',
    description:
      'ML system that combines NPK, soil temperature, humidity, pH, rainfall, and crop types to recommend yield and resource-efficient farming decisions.',
  },
  {
    title: 'Django Email API',
    description:
      'Email notification system with Django, REST APIs, and cookies for real-time tracking, automated notifications, and session management.',
    link: 'https://github.com/Nikhil1120/Django-Email-API',
  },
  {
    title: 'Product Management System',
    description:
      'Django and MySQL inventory app with CRUD operations so administrators can manage product data through a simple interface.',
    link: 'https://github.com/Nikhil1120/Product-management-Django-Mysql',
  },
  {
    title: 'Data Portal Django',
    description:
      'Django and MySQL portal for employee/student records with CRUD, authentication, validation, search, and filters.',
    link: 'https://github.com/Nikhil1120/Data_Portal_Django',
  },
  {
    title: 'Google Play Store Data Analysis',
    description:
      'Analyzes 10,000+ Play Store apps, trains a prediction model, and deploys it in a Django web app. Built during Naresh i Technologies training.',
    badge: 'Naresh i Technologies',
  },
];

export const socialLinks = [
  {
    name: 'LinkedIn',
    icon: 'fab fa-linkedin-in',
    url: 'https://www.linkedin.com/in/nikhil-thipparthi/',
  },
  {
    name: 'GitHub',
    icon: 'fab fa-github',
    url: 'https://github.com/Nikhil1120',
  },
  {
    name: 'HackerRank',
    icon: 'fab fa-hackerrank',
    url: 'https://www.hackerrank.com/profile/nikhilt1120',
  },
];
