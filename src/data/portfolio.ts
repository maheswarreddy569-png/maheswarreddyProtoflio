export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Full Stack" | "QA Automation" | "Java & Desktop";
  description: string;
  features: string[];
  technologies: string[];
  accentColor: string;
  previewType:
    | "ecommerce"
    | "roommate"
    | "sriramu"
    | "samba"
    | "automation"
    | "library"
    | "atm";
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    visualLevel: number; // Visual indicator only, not a verified proficiency percentage
  }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  focus: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  icon: string;
  items: string[];
}

export const PROFILE = {
  name: "Mula Maheswar Reddy",
  shortName: "MAHESWAR REDDY",
  monogram: "MR.",
  brandTagline: "Code. Create. Innovate. Deliver.",
  heroTagline: "Building Digital Experiences Through Code, Creativity & Innovation.",
  title: "QA Automation Engineer | Full Stack Web Developer | Software Developer",
  location: "India",
  email: "maheswarreddy569@gmail.com",
  phones: ["+91 9381467461", "+91 8186845464"],
  typingRoles: [
    "Full Stack Web Developer",
    "QA Automation Engineer",
    "Java Developer",
    "Automation Tester",
    "E-Commerce Website Developer",
  ],
  aboutParagraphs: [
    "I'm a Computer Science graduate with a genuine interest in software development and software testing. I enjoy understanding how applications work, building useful digital experiences, and identifying problems through systematic testing.",
    "I have practical experience in manual and automation testing using Selenium WebDriver, Java, TestNG, and Maven. I also have hands-on experience developing modern web applications using frontend and backend technologies.",
    "I enjoy developing responsive websites, e-commerce platforms, database-driven applications, and automation solutions.",
    "My goal is to continuously improve my technical skills and build scalable, reliable, and user-friendly software applications.",
  ],
  highlights: [
    {
      label: "Technical Interests",
      value: "QA Manual & Automation, Full-Stack Web Development, E-Commerce & Database Systems",
    },
    {
      label: "Development Experience",
      value: "Node.js, React, MERN Stack, Java/JDBC, REST APIs & Payment Integrations",
    },
    {
      label: "Testing Expertise",
      value: "Selenium WebDriver, TestNG, Maven, Manual & Regression Test Suites",
    },
    {
      label: "Career Goal",
      value: "Build scalable, reliable, and user-friendly software applications",
    },
  ],
  stats: [
    { label: "Projects Built", value: "7", suffix: "+" },
    { label: "Certifications", value: "4", suffix: "" },
    { label: "B.Tech CSE CGPA", value: "7.79", suffix: "" },
    { label: "Core Disciplines", value: "3", suffix: "" },
  ],
};

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Annamacharya Institute of Technology and Science, Kadapa",
    duration: "2020 – 2025",
    cgpa: "7.79",
    highlights: [
      "Strong foundation in Object-Oriented Programming, Data Structures, and Database Management Systems.",
      "Applied Software Development Life Cycle (SDLC) and Software Testing Life Cycle (STLC) across academic and practical projects.",
      "Completed specialized training and certifications in Cloud Computing, AWS, SQL, and QA Automation.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "Code2",
    description: "Core languages for application logic, scripting, and test automation.",
    skills: [
      { name: "Java", visualLevel: 90 },
      { name: "JavaScript", visualLevel: 88 },
      { name: "Python", visualLevel: 78 },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Layout",
    description: "Modern, responsive interfaces with component-driven architecture.",
    skills: [
      { name: "HTML5", visualLevel: 94 },
      { name: "CSS3", visualLevel: 90 },
      { name: "JavaScript", visualLevel: 88 },
      { name: "React.js", visualLevel: 88 },
      { name: "Next.js", visualLevel: 86 },
      { name: "Responsive Web Design", visualLevel: 92 },
      { name: "Tailwind CSS", visualLevel: 90 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "Server",
    description: "Scalable server-side architectures and RESTful API design.",
    skills: [
      { name: "Node.js", visualLevel: 85 },
      { name: "Express.js", visualLevel: 84 },
      { name: "REST APIs", visualLevel: 88 },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: "Database",
    description: "Relational and NoSQL data modeling, ORM, and query validation.",
    skills: [
      { name: "MongoDB", visualLevel: 85 },
      { name: "MySQL", visualLevel: 86 },
      { name: "PostgreSQL", visualLevel: 84 },
      { name: "SQL", visualLevel: 88 },
      { name: "Prisma ORM", visualLevel: 82 },
      { name: "JDBC", visualLevel: 80 },
    ],
  },
  {
    id: "testing",
    title: "Automation Testing",
    icon: "ShieldCheck",
    description: "End-to-end automated verification and systematic manual QA.",
    skills: [
      { name: "Selenium WebDriver", visualLevel: 90 },
      { name: "TestNG", visualLevel: 88 },
      { name: "Maven", visualLevel: 85 },
      { name: "Manual Testing", visualLevel: 92 },
      { name: "Functional Testing", visualLevel: 90 },
      { name: "Regression Testing", visualLevel: 90 },
      { name: "Smoke Testing", visualLevel: 88 },
      { name: "Sanity Testing", visualLevel: 88 },
      { name: "Test Case Design", visualLevel: 91 },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    icon: "Wrench",
    description: "Version control, IDEs, API testing, and cloud deployment.",
    skills: [
      { name: "Git", visualLevel: 88 },
      { name: "GitHub", visualLevel: 88 },
      { name: "VS Code", visualLevel: 92 },
      { name: "Eclipse IDE", visualLevel: 86 },
      { name: "Postman", visualLevel: 87 },
      { name: "Render", visualLevel: 82 },
    ],
  },
  {
    id: "concepts",
    title: "Concepts",
    icon: "Cpu",
    description: "Engineering methodologies, quality lifecycles, and OOP principles.",
    skills: [
      { name: "SDLC", visualLevel: 90 },
      { name: "STLC", visualLevel: 92 },
      { name: "Agile/Scrum", visualLevel: 85 },
      { name: "Defect Lifecycle", visualLevel: 90 },
      { name: "Database Validation", visualLevel: 86 },
      { name: "Object-Oriented Programming", visualLevel: 89 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "ecommerce-platform",
    title: "Modern Full-Stack E-Commerce Platform",
    subtitle: "E-Commerce Website Development",
    category: "Full Stack",
    description:
      "Developed a modern e-commerce website with product management, product galleries, shopping cart, wishlist, checkout, customer authentication, and admin dashboard.",
    features: [
      "Modern product listings",
      "Product image galleries",
      "Shopping cart",
      "Wishlist functionality",
      "Customer authentication",
      "Admin product management",
      "Order management",
      "Inventory management",
      "Secure online payment integration",
      "Responsive design",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "GitHub",
      "Render",
    ],
    accentColor: "#E50914",
    previewType: "ecommerce",
  },
  {
    id: "roommate-pro",
    title: "Room Management & Expense Tracking Application",
    subtitle: "Roommate Pro",
    category: "Full Stack",
    description:
      "Developed a room management platform that helps administrators and members manage shared expenses, room funds, payments, and financial records.",
    features: [
      "Admin and member dashboards",
      "Member management",
      "Room fund management",
      "Expense tracking",
      "Payment management",
      "Payment approval and rejection",
      "Carryover balance management",
      "Financial summaries",
      "Monthly reports",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
    ],
    accentColor: "#E50914",
    previewType: "roommate",
  },
  {
    id: "sri-ramu-digital",
    title: "Digital Services Management Platform",
    subtitle: "Sri Ramu Digital",
    category: "Full Stack",
    description:
      "Developed a digital services management application with administrative functionality and backend integration.",
    features: [
      "Admin management",
      "Service management",
      "Database integration",
      "Backend API integration",
    ],
    technologies: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
    accentColor: "#E50914",
    previewType: "sriramu",
  },
  {
    id: "samba-tractors",
    title: "Tractor Booking & Management Platform",
    subtitle: "Samba Tractors",
    category: "Full Stack",
    description:
      "Developed a tractor booking and management application with booking and rider management functionality.",
    features: [
      "Booking management",
      "Rider management",
      "Earning calculation models",
      "Administrative functionality",
      "Database integration",
    ],
    technologies: [
      "MERN Stack",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
    accentColor: "#E50914",
    previewType: "samba",
  },
  {
    id: "ecommerce-test-automation",
    title: "E-Commerce Website Test Automation",
    subtitle: "Selenium WebDriver & TestNG Suite",
    category: "QA Automation",
    description:
      "Automated real-world e-commerce user workflows using Selenium WebDriver and Java.",
    features: [
      "Login automation",
      "Product search automation",
      "Add-to-cart automation",
      "Checkout workflow automation",
      "TestNG test execution",
      "Regression test automation",
      "Assertions and validations",
    ],
    technologies: ["Java", "Selenium WebDriver", "TestNG", "Maven"],
    accentColor: "#E50914",
    previewType: "automation",
  },
  {
    id: "library-management-system",
    title: "Library Management System",
    subtitle: "Desktop Database Application",
    category: "Java & Desktop",
    description:
      "Developed a desktop-based library management application to add and search books, register members, and track issued and returned books.",
    features: [
      "Add and search book catalog",
      "Member registration & lookup",
      "Book issue & return tracking",
      "Relational database persistence via JDBC",
    ],
    technologies: ["Java", "MySQL", "JDBC"],
    accentColor: "#E50914",
    previewType: "library",
  },
  {
    id: "atm-banking-system",
    title: "ATM Banking System",
    subtitle: "Object-Oriented Console Simulation",
    category: "Java & Desktop",
    description:
      "Developed a console-based ATM simulation with balance checking, deposits, withdrawals, and input validation using Java and object-oriented programming.",
    features: [
      "Balance inquiry",
      "Deposit & withdrawal transactions",
      "Robust input validation",
      "Clean OOP architecture",
    ],
    technologies: ["Java", "OOP"],
    accentColor: "#E50914",
    previewType: "atm",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "qspiders",
    title: "Manual and Automation Testing",
    issuer: "QSpiders",
    focus: "Selenium WebDriver, Java, TestNG, Maven, STLC, Defect Lifecycle",
  },
  {
    id: "sql-great-learning",
    title: "SQL",
    issuer: "Great Learning Academy",
    date: "2024",
    focus: "Relational Queries, Joins, Aggregations, Database Validation",
  },
  {
    id: "cloud-nptel",
    title: "Web Development Internship",
    issuer: "codeTech solutions",
    date: "2025",
    focus: "Frontend, Backend, DataBases",
  },
  {
    id: "aws-brainovision",
    title: "AWS Internship",
    issuer: "Brain O Vision Solutions",
    date: "2024",
    focus: "AWS Core Services, Cloud Deployment, Infrastructure Basics",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    title: "Full Stack Web Development",
    tagline: "End-to-end modern web applications built for speed and scale.",
    icon: "Globe",
    items: [
      "Responsive website development",
      "Frontend development",
      "Backend API development",
      "Database integration",
      "E-commerce development",
      "Admin dashboard development",
    ],
  },
  {
    id: "qa-testing",
    title: "QA & Automation Testing",
    tagline: "Systematic quality engineering to ship reliable software.",
    icon: "Bug",
    items: [
      "Manual testing",
      "Automation testing",
      "Selenium automation",
      "Test case creation",
      "Regression testing",
      "Bug identification",
    ],
  },
  {
    id: "software-dev",
    title: "Software Development",
    tagline: "Clean object-oriented systems and database-driven solutions.",
    icon: "Terminal",
    items: [
      "Java development",
      "Python programming",
      "SQL database management",
      "Application development",
      "Problem-solving",
    ],
  },
];

export const BEYOND_EXPERIMENTS = [
  {
    id: "ai-creative",
    title: "AI-Powered Creative Experiments",
    tag: "AI & Automation",
    description:
      "Exploring generative workflows, intelligent UI assistants, and automated test-case synthesis.",
  },
  {
    id: "modern-web",
    title: "Modern Web Design",
    tag: "Visual Craft",
    description:
      "Pushing glassmorphism, kinetic typography, and micro-interactions for memorable digital products.",
  },
  {
    id: "ui-ux",
    title: "UI/UX Exploration",
    tag: "Human-Centered",
    description:
      "Designing intuitive dashboards, accessible navigation patterns, and friction-free user flows.",
  },
  {
    id: "creative-digital",
    title: "Creative Digital Experiences",
    tag: "3D & WebGL",
    description:
      "Blending Three.js, React Three Fiber, and spatial motion to turn interfaces into interactive worlds.",
  },
  {
    id: "tech-exploration",
    title: "Technology Exploration",
    tag: "Continuous Learning",
    description:
      "Experimenting with emerging full-stack frameworks, cloud-native tooling, and modern QA pipelines.",
  },
];
