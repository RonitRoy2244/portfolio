export const personalInfo = {
  name: "Ronit Roy",
  role: "Full Stack Java Developer",
  tagline: "Spring Boot · React.js · REST APIs · MySQL · JUnit",
  email: "royr2866@gmail.com",
  phone: "+91 7908356364",
  location: "Siliguri, India",
  github: "https://github.com/RonitRoy2244",
  githubUsername: "RonitRoy2244",
  linkedin: "https://linkedin.com/in/ronit-roy-a60268225",
  linkedinDisplay: "linkedin.com/in/ronit-roy-a60268225",
  status: "Open to Full-Time Roles",
  summary:
    "Full Stack Java Developer who builds secure REST APIs and responsive web applications with Java, Spring Boot, React.js, and MySQL. Currently works as a Web Developer at Groveus Informatics, delivering client websites with 100% client satisfaction. Applies JWT authentication, role-based access control, and JUnit testing to write clean, reliable, and maintainable code.",
  indexMetrics: [
    {
      key: "Current Role",
      value: "Web Developer",
      sub: "Groveus Informatics · Siliguri",
    },
    {
      key: "Client Rating",
      value: "100%",
      sub: "Client satisfaction across deliveries",
    },
    {
      key: "API & Testing",
      value: "21+ / 25",
      sub: "REST endpoints & JUnit 5 tests",
    },
    {
      key: "Education",
      value: "B.Tech CSE",
      sub: "Techno India University · 7.8 GPA",
    },
  ],
};

export const experienceData = [
  {
    role: "Web Developer",
    company: "Groveus Informatics and Private Limited",
    location: "Siliguri, India",
    period: "August 2026 – Present",
    bullets: [
      "Delivered client-ready websites with 100% client satisfaction, converting client design requirements into responsive HTML5, CSS3, JavaScript (ES6+), and Bootstrap pages.",
      "Debugged front-end issues and optimized page performance in collaboration with the development team, following coding best practices.",
      "Developed interactive JavaScript UI elements that improved user experience across client-facing pages.",
    ],
    workflowSteps: [
      "Client Design Spec",
      "HTML5 / CSS3 / ES6+ / Bootstrap",
      "Performance & Cross-Browser QA",
      "100% Client Sign-Off",
    ],
  },
];

export const projectsData = [
  {
    id: "codearena",
    number: "01",
    title: "CodeArena",
    subtitle: "Online Code Judge & Competitive Programming Platform",
    github: "https://github.com/RonitRoy2244/codearena",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Hibernate (JPA)",
      "MySQL",
      "JUnit 5",
      "MockMvc",
      "React.js",
      "Vite",
    ],
    highlights: [
      "Built a LeetCode-style online judge with Spring Boot and React that runs submitted Java and JavaScript code in isolated OS subprocesses, with time limits, process-tree termination, and a 64 KB output cap.",
      "Designed 11 REST API endpoints on MySQL across 4 entities, secured with stateless JWT authentication, BCrypt, and role-based access control for admin endpoints.",
      "Added per-user rate limiting (1 submission per 5 seconds) and a semaphore capping concurrent runs at 3; hidden test cases never leave the server.",
      "Wrote 25 automated tests with JUnit 5 and Spring MockMvc covering authentication, problems, submissions, and the code runner.",
    ],
    pipelineStages: [
      {
        id: "auth",
        step: "01",
        title: "JWT & RBAC Gate",
        mechanism: "Spring Security · BCrypt",
        detail:
          "Validates stateless Bearer token on submission and enforces role-based access control across user and admin routes.",
      },
      {
        id: "throttle",
        step: "02",
        title: "Rate Limit & Semaphore",
        mechanism: "1 sub / 5s · Semaphore(3)",
        detail:
          "Blocks rapid per-user bursts beyond 1 submission every 5 seconds and caps active concurrent runner executions at 3.",
      },
      {
        id: "sandbox",
        step: "03",
        title: "Isolated OS Subprocess",
        mechanism: "Time Limit · Process-Tree Kill · 64 KB Cap",
        detail:
          "Executes Java 17 or JavaScript inside an isolated OS subprocess, kills the full process tree on timeout, and caps stdout at 64 KB.",
      },
      {
        id: "verify",
        step: "04",
        title: "Server-Only Test Evaluation",
        mechanism: "Hidden Test Cases · MySQL",
        detail:
          "Compares output against hidden test cases entirely on the server so hidden inputs and expected outputs never reach the client.",
      },
    ],
    specRows: [
      {
        component: "REST API Surface",
        specification: "11 endpoints across 4 MySQL entities",
        verification: "Protected with stateless JWT, BCrypt, and admin RBAC",
      },
      {
        component: "Execution Sandbox",
        specification: "Isolated OS subprocesses (Java 17 & JavaScript)",
        verification: "Time limits, process-tree termination, 64 KB output cap",
      },
      {
        component: "Concurrency & Abuse",
        specification: "Semaphore cap of 3 concurrent runs",
        verification: "Per-user rate limiting at 1 submission per 5 seconds",
      },
      {
        component: "Automated QA Suite",
        specification: "25 JUnit 5 & Spring MockMvc tests",
        verification: "Covers authentication, problems, submissions, and code runner",
      },
    ],
  },
  {
    id: "meridian",
    number: "02",
    title: "Meridian",
    subtitle: "Full-Stack E-Commerce Platform",
    github: "https://github.com/RonitRoy2244/meridian-ecommerce",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Hibernate (JPA)",
      "MySQL",
      "React.js",
      "Bootstrap",
      "AWS (EC2, RDS)",
      "Nginx",
    ],
    highlights: [
      "Designed, built, and deployed a full-stack e-commerce platform covering 4 core flows: user registration, product browsing, cart management, and order checkout.",
      "Built 10+ RESTful API endpoints with Spring Boot and Hibernate (JPA) on MySQL, secured with stateless JWT authentication and BCrypt password hashing.",
      "Developed a responsive React.js frontend with Bootstrap, and deployed the application on AWS (EC2, RDS) with Nginx and security groups.",
    ],
    coreFlows: [
      {
        step: "01",
        title: "User Registration & Auth",
        layer: "Spring Security · BCrypt · JWT",
        detail:
          "Handles account creation with BCrypt password hashing and stateless JWT authentication for protected user sessions.",
      },
      {
        step: "02",
        title: "Product Browsing",
        layer: "React.js · Bootstrap · Hibernate (JPA)",
        detail:
          "Responsive product catalog UI backed by RESTful Spring Boot endpoints querying normalized MySQL tables.",
      },
      {
        step: "03",
        title: "Cart Management",
        layer: "10+ RESTful Endpoints · MySQL",
        detail:
          "Manages item additions, updates, and removals synced against persistent relational storage.",
      },
      {
        step: "04",
        title: "Order Checkout",
        layer: "Spring Boot · AWS RDS",
        detail:
          "Completes order placement end-to-end across the Spring Boot service tier and managed AWS RDS MySQL database.",
      },
    ],
    topologyNodes: [
      {
        tier: "Edge / Client",
        node: "React.js + Bootstrap UI",
        role: "Responsive storefront consumed over HTTPS",
      },
      {
        tier: "Reverse Proxy",
        node: "Nginx on AWS EC2",
        role: "Routes incoming traffic and serves static frontend assets",
      },
      {
        tier: "Application Tier",
        node: "Spring Boot + JWT + JPA",
        role: "10+ RESTful APIs enforcing stateless JWT & BCrypt security",
      },
      {
        tier: "Database Tier",
        node: "AWS RDS (MySQL)",
        role: "Isolated via AWS Security Groups for relational persistence",
      },
    ],
  },
];

export const skillsGroups = [
  {
    id: "languages",
    label: "Languages",
    items: ["Java (Core & Advanced)", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Hibernate (JPA)",
      "JDBC",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
    ],
  },
  {
    id: "testing",
    label: "Testing",
    items: ["JUnit 5", "Spring MockMvc", "Integration Testing", "Unit Testing"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Vite", "Bootstrap", "Responsive Web Design"],
  },
  {
    id: "databases",
    label: "Databases",
    items: ["MySQL", "Oracle", "MongoDB"],
  },
  {
    id: "core",
    label: "Core Concepts",
    items: [
      "Object-Oriented Programming (OOP)",
      "Data Structures",
      "MVC Architecture",
      "Concurrency Control",
    ],
  },
  {
    id: "ai",
    label: "AI-Assisted Development",
    items: ["Claude", "Antigravity"],
  },
];

export const educationData = [
  {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    institution: "Techno India University",
    period: "2020 – 2024",
    score: "GPA: 7.8 / 10.0",
  },
  {
    degree: "Class XII (CBSE Science)",
    institution: "Delhi Public School, Siliguri",
    period: "2020",
    score: "75%",
  },
  {
    degree: "Class X (ICSE)",
    institution: "Don Bosco School, Siliguri",
    period: "2018",
    score: "83%",
  },
];

export const certificationsData = [
  {
    name: "Full Stack Java Developer",
    issuer: "NareshIT Hyderabad",
  },
  {
    name: "Introduction to Web Development with HTML, CSS, JavaScript",
    issuer: "IBM",
  },
];
