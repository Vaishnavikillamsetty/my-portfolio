export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  description: string;
  tech: string[];
  github?: string;
  /** Deployed site. Projects with a demo appear in the "Live demos" section. */
  demo?: string;
  /** Shown to visitors when part of the demo is slow, offline or needs a login. */
  demoNote?: string;
  /** For sites that do not allow other pages to show them in a frame. */
  demoNewTab?: boolean;
  /** Screenshot in /public/previews, or "payproof" for the drawn sample. */
  preview?: string;
  problem: string;
  solution: string;
  /** What happens from start to finish, in order. */
  steps?: string[];
  features: string[];
  /** Measured outcomes only. */
  results?: string;
  /** What the project does not do yet. */
  limits?: string;
  contribution?: string;
}

export const EMAIL = "killamsettyvaishnavi@gmail.com";
export const GITHUB_URL = "https://github.com/Vaishnavikillamsetty";
export const LINKEDIN_URL = "https://www.linkedin.com/in/vaishnavi-killamsetty-bb0517314";

export const NAV_LINKS = [
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" }
];

export const PROJECTS: Project[] = [
  {
    id: "smartgriev",
    title: "SmartGriev",
    subtitle: "Smart Student Grievance & Accountability System",
    preview: "/previews/smartgriev.webp",
    description:
      "A full-stack system where students submit grievances and follow them from HOD to Principal to the responsible domain admin, with role-based dashboards, file uploads and AI-assisted priority detection.",
    tech: ["Node.js", "Express", "JavaScript", "SQLite", "JWT", "Google Generative AI"],
    demo: "https://smart-student-grievance-redressal-s.vercel.app/",
    demoNote: "Interface preview: sign-in is currently offline.",
    github: "https://github.com/Vaishnavikillamsetty/Smart-Student-Grievance-Redressal-System-SmartGriev-",
    problem:
      "Students often cannot see who is handling a complaint or whether it has moved forward, and urgent issues can get lost among routine ones.",
    solution:
      "SmartGriev gives every grievance a clear path, a status, a priority and a deadline, and shows each role only the grievances it is responsible for.",
    steps: [
      "A student submits a grievance, with a photo if it helps.",
      "The system sets a priority and a deadline from the description.",
      "The HOD reviews it and forwards it to the Principal.",
      "The Principal assigns it to the right domain, such as hostel, exams or transport.",
      "The domain admin resolves it, and the student can rate the outcome."
    ],
    features: [
      "Separate dashboards for students, HODs, the Principal and domain admins",
      "AI priority detection, with keyword rules as a backup when the AI is unavailable",
      "Deadlines that mark late grievances as overdue and raise their escalation level",
      "JWT login and file uploads for evidence"
    ],
    contribution:
      "Built the Express APIs, SQLite database schema, authentication middleware and dashboard pages."
  },
  {
    id: "payproof-ai",
    title: "PayProof AI",
    subtitle: "Payment Risk Analysis Platform",
    badge: "Razorpay AI Buildathon",
    preview: "payproof",
    demoNote: "Interface preview: the case server is currently offline.",
    description:
      "A full-stack platform for reviewing disputed payments. It gathers the evidence for each case, flags risks with fixed rules, adds AI-assisted claim analysis, and leaves the final decision to a human reviewer.",
    tech: ["FastAPI", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "SQLAlchemy", "OpenRouter"],
    demo: "https://payproof-frontend.vercel.app/",
    github: "https://github.com/Vaishnavikillamsetty/payproof-ai",
    problem:
      "When a customer disputes a payment, the proof is scattered across payment, delivery, OTP and communication records, so reviewing a case by hand is slow and evidence is easy to miss.",
    solution:
      "PayProof AI brings that evidence into one case, scores how complete it is, checks it for contradictions, and gives the reviewer an AI recommendation to approve or override.",
    steps: [
      "A dispute is opened and its payment, delivery, OTP and message records are collected.",
      "Fixed rules look for contradictions, such as a \"not received\" claim on a delivered order.",
      "AI checks the claim against the evidence and suggests an action with a confidence score.",
      "A reviewer approves, contests, escalates or asks for more evidence.",
      "Every step is written to the audit log."
    ],
    features: [
      "Rule-based risk flags, such as amount mismatches and conflicting OTP records",
      "Evidence completeness score from 0 to 100",
      "AI-assisted claim analysis with a confidence score",
      "Human review step before a case is resolved",
      "Signature checks on incoming Razorpay webhooks",
      "Case lifecycle tracking and an audit log of every status change"
    ],
    results: "92 backend tests and 10 frontend tests cover the rules, case lifecycle, webhooks and review screens.",
    limits: "The demo uses simulated payment records, not real transactions.",
    contribution:
      "Built the FastAPI REST APIs, the PostgreSQL data model with SQLAlchemy, and the React and TypeScript frontend for reviewing cases, evidence, claims and risk scores."
  },
  {
    id: "gpt-genie",
    title: "GPT-Genie",
    subtitle: "Gemini Chat Interface",
    badge: "Team project",
    demo: "https://vaishnavikillamsetty.github.io/GPT-Genie/",
    demoNote: "Interface preview: AI replies are currently offline.",
    preview: "/previews/gptgenie.webp",
    description:
      "A simple web chat page for sending prompts to the Gemini API through a Google Apps Script backend.",
    tech: ["JavaScript", "HTML", "Tailwind CSS", "Google Apps Script", "Gemini API"],
    github: "https://github.com/Vaishnavikillamsetty/GPT-Genie",
    problem:
      "Calling an AI API straight from a web page exposes the API key to every visitor.",
    solution:
      "The page sends each prompt to a Google Apps Script backend, which calls Gemini and returns the reply.",
    features: [
      "Prompt box with a loading indicator",
      "Replies shown on the same page",
      "Clear error messages when a request fails"
    ]
  },
  {
    id: "hr-assistant",
    title: "AI-Powered HR Assistant",
    subtitle: "Company Policy Chat for New Employees",
    demo: "https://ai-powered-hr-assistant.vercel.app/",
    demoNote: "Interface preview: sign-in is currently offline.",
    preview: "/previews/hr.webp",
    description:
      "A chat assistant that helps new employees find answers about company policies, onboarding and benefits, using a built-in knowledge base.",
    tech: ["React", "TypeScript", "Express", "SQLite", "Gemini API", "Tailwind CSS"],
    github: "https://github.com/Vaishnavikillamsetty/AI-powered-HR-assistant",
    problem:
      "New employees ask the same policy and onboarding questions, and the answers are spread across documents.",
    solution:
      "The assistant finds the matching policy text first, then uses Gemini to answer from it.",
    steps: [
      "The employee signs in with a work email and employee ID.",
      "The app searches the policy knowledge base for text that matches the question.",
      "Gemini writes an answer from that text.",
      "The chat is saved, so the employee can come back to it."
    ],
    features: [
      "Employee check before the chat opens",
      "Answers based on a policy knowledge base",
      "Saved chat sessions and message history"
    ]
  },
  {
    id: "iomt-ids",
    title: "Federated Intrusion Detection for IoMT",
    subtitle: "Final-Year B.Tech Project",
    badge: "Final-year project",
    demo: "https://iomt-intrusion-detection.onrender.com",
    demoNote: "The dashboard needs a login. The site can take about a minute to wake up.",
    demoNewTab: true,
    preview: "/previews/iomt.webp",
    description:
      "A privacy-preserving system that detects cyberattacks on medical devices. Each gateway trains on its own data and shares only protected updates, never the raw records.",
    tech: ["Python", "LightGBM", "Flower", "FastAPI", "React", "Docker"],
    github: "https://github.com/Vaishnavikillamsetty/iomt-federated-intrusion-detection",
    problem:
      "Detecting attacks on connected medical devices usually means sending sensitive data to a central server.",
    solution:
      "Several gateways train one shared LightGBM model through the Flower framework, with secure aggregation and differential privacy protecting what they send.",
    steps: [
      "Each gateway summarizes its own traffic records and adds privacy noise.",
      "Secure aggregation combines the summaries, so the server sees only the total.",
      "The server grows the shared LightGBM model and sends it back to every gateway.",
      "The finished model labels traffic as normal or an attack, shown on the dashboard."
    ],
    features: [
      "Federated training simulated across three gateways",
      "Secure aggregation, so the server sees only combined updates",
      "Differential privacy with a measured privacy budget",
      "Tested on the WUSTL-EHMS-2020, ECU-IoHT and CICIoMT2024 datasets",
      "FastAPI backend and React dashboard that replays recorded traffic"
    ],
    results:
      "With privacy noise on (ε = 10), the model reached an attack F1 score of 99.8% on ECU-IoHT, 99.8% on CICIoMT2024 and 62.1% on WUSTL-EHMS-2020. The WUSTL model is 44 KB.",
    limits:
      "On WUSTL-EHMS-2020 it finds 97% of data alteration attacks but only 5% of spoofing attacks. The three gateways are simulated on one machine, not run on hospital devices."
  },
  {
    id: "ai-resume-builder",
    title: "AI-Driven Resume Builder",
    subtitle: "Resume Creation & Job Match Tool",
    description:
      "A full-stack web app for creating and editing a resume, previewing it, saving it as a PDF, and comparing it with a job description to see which skills match and which are missing.",
    tech: ["Django", "Python", "JavaScript", "HTML", "CSS", "SQLite", "spaCy"],
    github: "https://github.com/Vaishnavikillamsetty/resume-builder",
    problem:
      "Students and freshers find it hard to format a resume well and to tell which skills a job description is really asking for.",
    solution:
      "The app stores resume details in a structured profile, turns them into a formatted resume, and extracts keywords from a pasted job description to compare with the user's skills.",
    steps: [
      "The user logs in and fills in education, experience, skills and certifications.",
      "The app turns the profile into a formatted resume, ready to print or save as a PDF.",
      "The user pastes a job description, and spaCy picks out its main keywords.",
      "The app lists which of those keywords match the user's skills and which are missing."
    ],
    features: [
      "User login with a saved profile for each user",
      "Create, edit and delete education, experience, skills and certifications",
      "Formatted resume preview that prints or saves as a PDF from the browser",
      "Job description analysis showing matching and missing skills"
    ],
    limits: "Skills must match a keyword exactly, so \"REST API\" and \"APIs\" count as different skills.",
    contribution:
      "Built the Django models, forms and views, the resume templates, and the job description analysis."
  },
  {
    id: "ai-mock-interview",
    title: "AI-Powered Mock Interview Platform",
    subtitle: "Interview Practice with Instant Feedback",
    description:
      "An interview practice app that generates questions by topic and difficulty with the Gemini API, then evaluates each answer and gives a score and feedback.",
    tech: ["Google Apps Script", "Gemini API", "JavaScript", "HTML", "Tailwind CSS"],
    github: "https://github.com/Vaishnavikillamsetty/AI-Powered-Mock-Interview-Platform",
    problem:
      "Students preparing for placements need regular interview practice, but quick and specific feedback is hard to get.",
    solution:
      "The app uses Gemini to create new questions for the chosen topic and level, and to explain how good each answer was.",
    steps: [
      "The user picks a topic and a difficulty level.",
      "A Google Apps Script backend asks Gemini for a new question.",
      "The user answers, and Gemini evaluates the answer.",
      "The app shows a score and written feedback."
    ],
    features: [
      "Easy, medium and hard difficulty levels",
      "Technical, behavioral, system design and coding practice",
      "Questions can be read aloud by the browser",
      "Already-asked questions are excluded from new requests",
      "Score and written feedback on answers"
    ],
    contribution:
      "Built the web interface, the Google Apps Script backend, and the Gemini prompts for generating questions and evaluating answers."
  },
  {
    id: "codemorph",
    title: "CodeMorph AI",
    subtitle: "AI Code Conversion Tool",
    description:
      "A web app for converting code from one programming language to another, with a side-by-side view, user accounts and a saved history.",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS", "Docker"],
    github: "https://github.com/Vaishnavikillamsetty/CodeMorph-Ai",
    problem:
      "Moving code to another language by hand is slow, and it is hard to keep track of what changed.",
    solution:
      "CodeMorph sends the code to an OpenAI model and shows the converted version next to the original.",
    steps: [
      "The user signs in, pastes code and picks the target language.",
      "The FastAPI backend sends the code to OpenAI and stores the result.",
      "The app shows both versions, with the differences highlighted."
    ],
    features: [
      "Conversion between 16 programming languages",
      "Difference view between original and converted code",
      "User accounts and conversion history",
      "Admin dashboard with usage figures"
    ],
    limits: "Without an OpenAI key it falls back to simple text rules. The explanation and analysis panels are still placeholders."
  },
  {
    id: "scrc-communication-app",
    title: "SCRC Communication App",
    subtitle: "Smart City Research Center, IIIT Hyderabad",
    badge: "Internship",
    description:
      "A React Native (Expo) app for real-time announcements, developed during my internship and connected to LED matrix displays through ESP32/ESP8266 boards.",
    tech: ["React Native", "Expo", "REST APIs", "Firebase", "Supabase", "ESP32 / ESP8266"],
    problem:
      "Announcements needed to reach people quickly, both on their phones and on physical display boards.",
    solution:
      "A mobile app for sending and receiving announcements, with data synced in real time and text sent to LED matrix displays through an API.",
    features: [
      "Real-time announcements in a mobile app",
      "Data synchronization with Firebase and Supabase",
      "Text display on LED matrix boards using ESP32/ESP8266"
    ],
    contribution:
      "Developed the React Native app, integrated the REST APIs, Firebase and Supabase, and worked on the API-based LED display."
  },
  {
    id: "pharma-chain",
    title: "Pharma Chain Tracker",
    subtitle: "Medicine Inventory & Supply Tracking",
    description:
      "A system for tracking medicine stock and transactions, with alerts for low stock and medicines that will expire soon.",
    tech: ["React", "Node.js", "Express", "SQLite", "JavaScript"],
    github: "https://github.com/Vaishnavikillamsetty/pharma-chain-tracker",
    problem:
      "Without clear records, it is hard to trace a medicine batch or notice stock that is about to expire.",
    solution:
      "Every batch and transaction is recorded, and each transaction is linked to the one before it with a SHA-256 hash.",
    steps: [
      "A medicine is added with its batch number, quantity and expiry date.",
      "Each stock change is saved as a new transaction.",
      "The transaction stores the hash of the one before it, so later edits can be detected.",
      "The dashboard warns about low stock and medicines that expire within 30 days."
    ],
    features: [
      "Drug inventory and transaction history",
      "Low-stock and expiry alerts",
      "Hash-linked transaction records"
    ]
  },
  {
    id: "railway-gate-control",
    title: "Automatic Railway Gate Control System",
    subtitle: "Embedded Automation",
    badge: "Hardware",
    description:
      "An Arduino prototype that moves a model railway gate when an ultrasonic sensor detects something within 20 cm, and moves it back once the track is clear.",
    tech: ["Arduino", "C++", "Ultrasonic Sensor", "Servo Motor"],
    github: "https://github.com/Vaishnavikillamsetty/Automatic-Railway-Gate-Control-System",
    problem:
      "Manually operated railway gates depend on a person acting in time, which is a safety risk.",
    solution:
      "An Arduino measures distance with an ultrasonic sensor and moves the gate with a servo motor.",
    features: [
      "Ultrasonic distance measurement",
      "Automatic gate opening and closing with a servo motor"
    ],
    limits: "It is a tabletop model with one sensor, not a system for a real crossing.",
    contribution:
      "Built the circuit and wrote the Arduino program."
  }
];

export const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL"]
  },
  {
    title: "Web & Mobile",
    skills: ["HTML", "CSS", "React.js", "React Native (Expo)", "Tailwind CSS"]
  },
  {
    title: "Backend & APIs",
    skills: ["Django", "FastAPI", "Node.js", "REST APIs", "Google Apps Script"]
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQLite", "Firebase", "Supabase"]
  },
  {
    title: "Tools & Hardware",
    skills: ["Git", "GitHub", "Postman", "Arduino", "ESP32 / ESP8266"]
  },
  {
    title: "Software Engineering",
    skills: ["OOP", "MVC Architecture", "CRUD Operations", "API Integration"]
  }
];

export const CERTIFICATIONS: { name: string; issuer: string; date?: string }[] = [
  { name: "The Joy of Computing Using Python (Silver Badge)", issuer: "NPTEL", date: "2025" },
  { name: "Database Management Systems", issuer: "NPTEL", date: "2026" },
  { name: "Cyber Security and Privacy", issuer: "NPTEL", date: "2026" },
  { name: "Web Development Using Django", issuer: "APSSDC", date: "Jan 2025" },
  { name: "Advanced UI Development with JavaScript", issuer: "AITAM", date: "Sept 2024" },
  { name: "Generative AI Foundations", issuer: "AWS Academy" }
];
