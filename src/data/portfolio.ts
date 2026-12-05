export interface PortfolioConfig {
  /** Set to true to display the mobile number in the Contact section. */
  showPhone: boolean;
  /** Base site URL used for Open Graph, sitemap, robots, and JSON-LD. */
  siteUrl: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface ProjectCaseStudy {
  problem: string;
  whatIBuilt: string;
  keyFeatures: string[];
  hasArchitectureDiagram?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  featured: boolean;
  summary: string;
  tech: string[];
  /** TODO: Add the public GitHub repository URL when available. Button hides automatically while empty. */
  githubUrl: string;
  /** TODO: Add the live deployed demo URL when available. Button hides automatically while empty. */
  demoUrl: string;
  /** TODO: Add a screenshot path under /public/images/projects/... (e.g. "/images/projects/nova-ai.png"). */
  screenshot: string;
  screenshotAlt: string;
  caseStudy: ProjectCaseStudy;
}

export interface TrainingItem {
  title: string;
  provider: string;
  date: string;
  duration: string;
  highlights: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  /** TODO: Optional credential verification URL. Link hides automatically while empty. */
  credentialUrl: string;
}

export interface BeyondCodeItem {
  title: string;
  category: string;
  description: string;
  organization?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
  current?: boolean;
}

export interface PortfolioData {
  config: PortfolioConfig;
  identity: {
    name: string;
    initials: string;
    roleLine: string;
    headline: string;
    pitch: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumePath: string;
    resumeFilename: string;
  };
  about: {
    paragraph: string;
    focusNote: string;
    stats: StatItem[];
  };
  skills: SkillGroup[];
  projects: ProjectItem[];
  training: TrainingItem[];
  certificates: CertificateItem[];
  beyondCode: BeyondCodeItem[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  config: {
    showPhone: true,
    // Reads NEXT_PUBLIC_SITE_URL in production/Vercel, falls back to placeholder for local/static builds.
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
      "https://kharshita-portfolio.vercel.app",
  },
  identity: {
    name: "K Harshita",
    initials: "KH",
    roleLine: "B.Tech CSE student | AI/ML | Full-stack developer",
    headline: "Building full-stack, AI-powered products that ship.",
    pitch:
      "Second-year Computer Science & Engineering student at Lovely Professional University (9.32 CGPA). I engineer end-to-end web applications powered by LLMs, computer vision, and clean REST APIs.",
    location: "Phagwara, Punjab, India",
    email: "kharshita9a17@gmail.com",
    phone: "+91-7991136067",
    github: "https://github.com/Harshita45618",
    linkedin: "https://www.linkedin.com/in/harshita-k04/",
    resumePath: "/Harshita_CV.pdf",
    resumeFilename: "Harshita_CV.pdf",
  },
  about: {
    paragraph:
      "I am a second-year B.Tech Computer Science and Engineering student at Lovely Professional University with a 9.32 CGPA, focused on building practical AI/ML and full-stack software. From deploying LLM-powered study workspaces with Next.js and FastAPI to training convolutional neural networks and simulating operating system algorithms, I enjoy taking ideas from model and backend architecture to clean, usable interfaces.",
    focusNote:
      "Beyond coursework and product builds, I have issued a research paper on Ethical Bias in Generative AI and conducted local cybersecurity awareness sessions under WNS Cares Foundation's CyberSmart initiative.",
    stats: [
      {
        value: "9.32",
        label: "CGPA",
        detail: "B.Tech CSE at LPU",
      },
      {
        value: "3",
        label: "Projects",
        detail: "AI, CV & Systems",
      },
      {
        value: "60 hrs",
        label: "AI Training",
        detail: "Basics to Agentic AI",
      },
      {
        value: "4",
        label: "Certificates",
        detail: "AI, DBMS, ML & Ops",
      },
    ],
  },
  skills: [
    {
      category: "Languages",
      description: "Core programming languages for systems, DSA, and AI backends.",
      items: ["C++", "Java", "C", "Python"],
    },
    {
      category: "Frameworks",
      description: "Full-stack web and API frameworks used across shipped builds.",
      items: ["Next.js", "React", "FastAPI", "Tailwind CSS"],
    },
    {
      category: "Tools & Platforms",
      description: "Data persistence, version control, and daily engineering tooling.",
      items: ["PostgreSQL", "VS Code", "GitHub"],
    },
    {
      category: "Soft Skills",
      description: "How I collaborate, plan milestones, and adapt across stacks.",
      items: [
        "Problem-solving",
        "Team player",
        "Project management",
        "Adaptability",
      ],
    },
  ],
  projects: [
    {
      slug: "nova-ai",
      title: "NOVA AI",
      subtitle: "AI-Powered Student Workspace",
      date: "Jun 2026",
      featured: true,
      summary:
        "Full-stack LLM workspace built with Next.js and FastAPI that turns PDFs and academic queries into structured notes, quizzes, flashcards, and personalized study plans via the Groq API.",
      tech: ["Next.js", "FastAPI", "Python", "Groq API", "PyMuPDF"],
      githubUrl: "https://github.com/Harshita45618/NOVA-AI",
      demoUrl: "https://nova-ai-azure.vercel.app/dashboard",
      screenshot: "/images/projects/nova-ai.jpg",
      screenshotAlt: "NOVA AI intelligent study workspace dashboard showing AI Notes, AI Quiz, Flashcards, Study Assistant, and Study Planner",
      caseStudy: {
        problem:
          "Students studying from dense PDFs and lecture materials often switch between separate note-taking tools, flashcard apps, and search engines, losing context and spending more time organizing content than mastering it.",
        whatIBuilt:
          "Built and deployed NOVA AI, a full-stack AI-powered student workspace combining a Next.js frontend with a FastAPI backend. The service extracts document text with PyMuPDF and connects via RESTful APIs to Groq LLM inference with tailored prompt engineering for context-aware academic outputs.",
        keyFeatures: [
          "Generates intelligent study notes, quizzes, flashcards, and personalized study plans from academic context.",
          "Extracts and structures text from uploaded PDFs using PyMuPDF for grounded, document-aware responses.",
          "Applies prompt engineering over the Groq API to produce consistent, academically relevant answers.",
          "Separates Next.js UI and FastAPI AI services cleanly behind RESTful API endpoints.",
        ],
        hasArchitectureDiagram: true,
      },
    },
    {
      slug: "handwritten-digit-recognizer",
      title: "Handwritten Digit Recognizer using CNN",
      subtitle: "Real-Time MNIST Computer Vision Web App",
      date: "Mar 2026",
      featured: false,
      summary:
        "Convolutional Neural Network trained on MNIST with TensorFlow and Keras, paired with OpenCV preprocessing, a Flask REST API, and an interactive canvas to draw or upload digits.",
      tech: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "Flask",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      githubUrl:
        "https://github.com/Harshita45618/Handwritten-Digit-Recognizer-using-CNN",
      // TODO: Add Handwritten Digit Recognizer live demo URL
      demoUrl: "",
      // TODO: Add Handwritten Digit Recognizer screenshot path
      screenshot: "",
      screenshotAlt: "Handwritten Digit Recognizer web interface preview",
      caseStudy: {
        problem:
          "Handwritten inputs from canvases and uploaded images vary in scale, contrast, and alignment, requiring consistent image preprocessing and low-latency inference before a model can classify them accurately in the browser.",
        whatIBuilt:
          "Built a Convolutional Neural Network using TensorFlow and Keras trained on the MNIST dataset, connected to an OpenCV preprocessing pipeline and served via a Flask REST API to an interactive HTML, CSS, and JavaScript frontend.",
        keyFeatures: [
          "CNN model designed and trained on MNIST using TensorFlow and Keras.",
          "OpenCV preprocessing pipeline for normalizing drawn and uploaded digit images prior to inference.",
          "Flask REST API delivering real-time classification predictions.",
          "Interactive web interface supporting both freehand digit drawing and image upload.",
        ],
      },
    },
    {
      slug: "page-replacement-simulator",
      title: "Page Replacement Simulator",
      subtitle: "Operating Systems Memory Management Visualizer",
      date: "Apr 2026",
      featured: false,
      summary:
        "Python desktop simulator implementing FIFO, LRU, and Optimal page replacement algorithms with a step-by-step Tkinter GUI, hit-ratio metrics, and Matplotlib comparison graphs.",
      tech: [
        "Python",
        "Tkinter",
        "Matplotlib",
        "Operating Systems",
        "Memory Management",
      ],
      githubUrl: "https://github.com/Harshita45618/Page-Replacement-Simulator",
      // TODO: Add Page Replacement Simulator demo/release URL
      demoUrl: "",
      // TODO: Add Page Replacement Simulator screenshot path
      screenshot: "",
      screenshotAlt: "Page Replacement Simulator GUI and Matplotlib chart preview",
      caseStudy: {
        problem:
          "Comparing how classic Operating System page replacement policies behave across different frame counts and reference strings is difficult without stepping through frame transitions and visualizing fault patterns.",
        whatIBuilt:
          "Developed a Python Operating Systems simulator featuring FIFO, LRU, and Optimal page replacement algorithms inside a Tkinter GUI with step-by-step frame execution and Matplotlib analytical graphs.",
        keyFeatures: [
          "Implements FIFO, Least Recently Used (LRU), and Optimal page replacement policies.",
          "Computes page faults, page hits, hit ratios, and complete frame-by-frame state transitions.",
          "Interactive Tkinter GUI with step-by-step execution for inspecting memory behavior.",
          "Matplotlib visualizations comparing algorithm performance side by side.",
        ],
      },
    },
  ],
  training: [
    {
      title: "Artificial Intelligence: From Basics to Agentic AI",
      provider: "Lovely Professional University",
      date: "Jul 2026",
      duration: "60 hours",
      highlights: [
        "Completed 60 hours of practical training across AI, Machine Learning, NLP, Generative AI, and LLMs.",
        "Practiced prompt engineering and end-to-end AI application development.",
        "Studied Agentic AI concepts including agents, reasoning loops, tool integration, and autonomous task execution.",
        "Reinforced concepts through hands-on implementation exercises.",
      ],
    },
  ],
  certificates: [
    {
      title: "Artificial Intelligence: From Basics to Agentic AI",
      issuer: "Lovely Professional University",
      date: "Jul 2026",
      credentialUrl:
        "https://drive.google.com/file/d/18tzlGoeTyf2XfN9VVEDMaBTJuHcocvqB/view",
    },
    {
      title: "Database Management System Part 1",
      issuer: "Infosys Springboard",
      date: "Jun 2026",
      credentialUrl:
        "https://drive.google.com/file/d/1rdTAqzRuhGY9EOliJAudfjYZ9FZbYn2h/view",
    },
    {
      title: "Time Management Course",
      issuer: "Master Union",
      date: "Oct 2024",
      credentialUrl:
        "https://drive.google.com/file/d/14TtMM5Z31nMjFEfbdCqGQK5NXKizPN6m/view",
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "Kaggle",
      date: "Completed",
      credentialUrl:
        "https://drive.google.com/file/d/1LcbTufIcIFRGbB4dc_u9epJkKYYVwIIe/view",
    },
  ],
  beyondCode: [
    {
      title: "Research Paper on Ethical Bias in Generative AI",
      category: "Research & AI Ethics",
      description:
        "Issued a research paper examining ethical bias in Generative AI systems, exploring how bias emerges and why responsible model evaluation matters in real-world deployments.",
    },
    {
      title: "CyberSmart Community Awareness Sessions",
      category: "Cybersecurity Outreach",
      organization: "WNS Cares Foundation",
      description:
        "Conducted cybersecurity awareness sessions in the local community under WNS Cares Foundation's CyberSmart initiative to promote safer digital practices.",
    },
  ],
  education: [
    {
      institution: "Lovely Professional University",
      location: "Phagwara, Punjab",
      degree: "B.Tech Computer Science and Engineering",
      score: "CGPA 9.32",
      period: "Aug 2024 – Present",
      current: true,
    },
    {
      institution: "J H Tarapore School",
      location: "Jamshedpur, Jharkhand",
      degree: "Intermediate (Class XII)",
      score: "92%",
      period: "Apr 2022 – Mar 2024",
    },
    {
      institution: "J H Tarapore School",
      location: "Jamshedpur, Jharkhand",
      degree: "Matriculation (Class X)",
      score: "95%",
      period: "Apr 2020 – Mar 2022",
    },
  ],
};
