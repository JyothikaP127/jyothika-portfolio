// All content here is sourced directly from CV.pdf and Detailed_CV.pdf.
// Do not add facts, dates, metrics, or links that are not present in those files.

export const person = {
  name: "Patcha Jyothika",
  initials: "PJ",
  role: "B.Tech Student, Mathematics and Computing",
  institution: "Indian Institute of Science (IISc), Bengaluru",
  heroTagline:
    "Curious about intelligent systems, passionate about problem-solving, and always building with computing and AI.",
  about: [
    "I'm a B.Tech student in Mathematics and Computing at the Indian Institute of Science (IISc), Bengaluru, graduating in 2028.",
    "I'm interested in machine learning, intelligent systems, and building things that solve real problems. I've explored healthcare ML, OCR and document AI, and representation learning, along with a completed project on digital privacy and surveillance.",
    "Through internships and independent projects, I've enjoyed taking ideas from theory to working systems — experimenting with different approaches, understanding what works, and improving them through evaluation.",
  ],
  photo: "/profile.jpeg",
  cvFile: "/CV.pdf",
}

export const contact = {
  email: "jyothikap32@gmail.com",
  linkedin: "https://www.linkedin.com/in/jyothika-p-74561333b",
  github: "https://github.com/JyothikaP127",
}

export const experience = {
  organization: "TANUH AI Centre of Excellence, Indian Institute of Science",
  roleTitle: "Engineering Intern",
  dateRange: "May 2026 – Jul 2026",
  context:
    "Diabetes Vertical — contributed to multiple AI-driven healthcare projects spanning machine learning, OCR, LLMs, and agentic AI.",
  subprojects: [
    {
      id: "gdm",
      title: "Early Prediction of Gestational Diabetes Mellitus (GDM)",
      status: "completed",
      featured: true,
      summary:
        "Built and evaluated machine learning models to study the role of genetic factors in early GDM prediction, using clinical Electronic Health Record (EHR) and SNP (genetic) datasets.",
      bullets: [
        "Performed preprocessing, feature engineering, missing-value handling, and encoding of genetic polymorphism data.",
        "Evaluated Logistic Regression, XGBoost, and TabNet, comparing Accuracy, Precision, Recall, F1 Score, and ROC-AUC.",
        "Developed Polygenic Risk Score (PRS) based prediction pipelines.",
        "Compared genetics-only, clinical-only, and combined models — found that genetic information alone did not significantly improve early prediction over clinical features.",
      ],
      tech: ["Python", "Scikit-learn", "XGBoost", "TabNet", "Pandas", "NumPy"],
    },
    {
      id: "ocr",
      title: "OCR Pipeline for Handwritten Medical Documents",
      status: "completed",
      featured: true,
      summary:
        "Developed and evaluated OCR pipelines for handwritten medical forms using PaddleOCR and custom-trained recognition models.",
      bullets: [
        "Trained custom SVTR recognition models and generated recognition datasets from detected text regions.",
        "Built preprocessing pipelines for image normalization.",
        "Evaluated OCR performance using Character Error Rate (CER), Word Accuracy, and Character Accuracy.",
        "Experimented with Gemma 4 vision-language models for document understanding and compared outputs across recognition models.",
      ],
      tech: ["PaddleOCR", "PyTorch", "OpenCV", "Gemma 4", "Python"],
    },
  ],
}

export const projects = [
  {
    id: "ssl",
    title: "Self-Supervised Learning",
    type: "Independent Project",
    dateRange: "Mar 2026 – Apr 2026",
    featured: true,
    problem: "Learning useful visual representations without labeled data.",
    approach:
      "Implemented and evaluated four self-supervised representation-learning methods — SimCLR, MoCo, VICReg, and Barlow Twins — with full PyTorch implementations trained on CIFAR-10.",
    bullets: [
      "Evaluated learned embeddings using linear probing, cosine similarity, and feature visualization.",
      "Investigated model robustness under varying levels of label/data corruption, studying how early-training corruption affects learned representations.",
      "Compared self-supervised and supervised learning approaches across multiple experimental settings, evaluating training dynamics and generalization performance.",
    ],
    tech: ["PyTorch", "NumPy", "Matplotlib"],
  },
  {
    id: "privacy",
    title: "Reimagining Human Agency in the Age of Big Tech",
    type: "Research Project",
    dateRange: "May 2026 – Aug 2026",
    supervisor: "Prof. Sanjit Chatterjee, Indian Institute of Science",
    featured: false,
    problem: "Understanding digital privacy, surveillance, and human agency in modern computing systems.",
    approach:
      "Reviewed foundational research on anonymous communication and privacy-preserving technologies, including David Chaum's work on blind signatures and mixnets, and the Nym Network architecture.",
    bullets: [
      "Designed and developed a privacy-awareness survey to assess public understanding of online tracking, data collection, and digital privacy practices.",
      "Studied modern tracking mechanisms, including browser fingerprinting, cookies, and metadata collection.",
      "Analyzed survey responses to identify trends in privacy awareness, informing discussions on human-centric, privacy-preserving digital system design.",
    ],
    tech: [],
  },
]

export const skillGroups = [
  { category: "Machine Learning", items: ["Scikit-learn", "PyTorch", "XGBoost", "TabNet"] },
  {
    category: "Deep Learning",
    items: [
      "CNNs",
      "Self-Supervised Learning",
      "Contrastive Learning",
      "Representation Learning",
      "Transfer Learning",
    ],
  },
  {
    category: "Generative & Agentic AI",
    items: ["LangGraph", "LangChain", "OpenAI API", "Ollama", "Prompt Engineering"],
  },
  {
    category: "OCR & Document AI",
    items: ["PaddleOCR", "SVTR", "Gemma 4", "Image Preprocessing", "OCR Evaluation"],
  },
  { category: "Software Engineering", items: ["Git", "Linux", "VS Code", "Virtual Environments"] },
  { category: "Programming Languages", items: ["Python", "C", "Java", "Bash"] },
  { category: "Data Science", items: ["NumPy", "Pandas", "Matplotlib", "Hypothesis"] },
  {
    category: "Core CS",
    items: [
      "Data Structures",
      "Algorithms",
      "Operating Systems",
      "Computer Architecture",
      "Memory Management",
      "Performance Optimization",
      "Automata Theory",
    ],
  },
]

export const education = {
  primary: {
    institution: "Indian Institute of Science (IISc), Bengaluru",
    program: "B.Tech in Mathematics and Computing",
    detail: "CGPA: 7.2 / 10.0",
    year: "Expected 2028",
  },
  secondary: [
    {
      institution: "Sri Chaitanya Junior College",
      board: "Board of Intermediate Education, Andhra Pradesh",
      level: "Class XII",
      detail: "96.4%",
      year: "2024",
    },
    {
      institution: "Loyola Public School",
      board: "CISCE",
      level: "Class X",
      detail: "95.66%",
      year: "2022",
    },
  ],
  coursework: [
    "Algorithms and Programming",
    "Analysis and Linear Algebra I",
    "Analysis and Linear Algebra II",
    "Computer Systems and Architecture",
    "Discrete Mathematics",
    "Numerical Methods",
    "Data Structures and Algorithms",
    "Probability and Statistics",
    "Introduction to AI-ML",
    "Automata Theory and Computability",
    "Introduction to Basic Analysis",
    "Introduction to Algebraic Structures",
  ],
}

export const activities = [
  {
    title: "Workshop Volunteer",
    org: "Systems for Machine Learning (SysML 2.0), IISc ACM Student Chapter",
    description:
      "Helped organize a three-day workshop on machine learning systems and distributed AI, coordinating registration, session logistics, and on-site operations.",
  },
  {
    title: "Volunteer",
    org: "AI by HER, IISc",
    description:
      "Assisted in coordinating AI-focused workshops, keynote talks, and panel discussions, and supported event logistics and participant management.",
  },
  {
    title: "Open Day Volunteer",
    org: "IISc",
    description:
      "Demonstrated graph algorithms and visual cryptography concepts to visitors through interactive demonstrations.",
  },
  {
    title: "Event Coordinator",
    org: "Footprints (Culturals), Pravega, IISc",
    description:
      "Coordinated planning and execution of cultural events, managing logistics, scheduling, and cross-team communication.",
  },
  {
    title: "Cultural Coordinator",
    org: "Telugu Samskrutika Samiti (TSS), IISc",
    description:
      "Organized cultural events for the Telugu student community, managing volunteer coordination and on-ground logistics.",
  },
]

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]
