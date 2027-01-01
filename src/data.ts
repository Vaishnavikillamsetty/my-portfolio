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
    id: "codemorph",
    title: "CodeMorph",
    subtitle: "Code Converter That Checks Itself",
    description:
      "Turns JavaScript into Python and Python into JavaScript, then runs both programs in the browser to see if they print the same thing.",
    tech: ["React", "TypeScript", "Web Workers", "Pyodide", "FastAPI", "PostgreSQL"],
    demo: "https://vaishnavikillamsetty.github.io/CodeMorph-Ai/",
    github: "https://github.com/Vaishnavikillamsetty/CodeMorph-Ai",
    problem:
      "Converted code often looks right but behaves differently, and nobody notices until later.",
    solution:
      "CodeMorph reads the program into a syntax tree, writes it again in the other language, and compares what the two programs print.",
    steps: [
      "The user pastes JavaScript or Python, or picks a sample.",
      "The code is parsed: JavaScript with acorn, Python with Python's own parser running in the browser.",
      "The converter writes the program in the other language, and shared words fly across to their new place.",
      "Both programs run in web workers and their output is compared."
    ],
    features: [
      "Works in the browser with no account or server",
      "Covers functions, closures, classes, collections, comprehensions, sorting and errors",
      "Stops at code it does not cover and names the line, instead of guessing",
      "Endless loops are stopped after 6 seconds",
      "Optional FastAPI server for accounts, history and more languages through OpenAI"
    ],
    results: "More than 50 test programs are converted, run in both languages and compared on every change.",
    limits: "Async code, generators and regular expressions are not covered. The server is not hosted, so the live site offers JavaScript and Python only."
  },
  {
    id: "iomt-ids",
    title: "Federated Intrusion Detection for IoMT",
    subtitle: "Final-Year B.Tech Project",
    badge: "Final-year project",
    demo: "https://iomt-intrusion-detection.onrender.com",
    demoNote: "The dashboard needs a login. The site can take about a minute to wake up.",
    demoNewTab: true,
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
    id: "pharma-chain",
    title: "Pharma Chain",
    subtitle: "Medicine Stock With a Tamper-Evident Record",
    description:
      "Keeps track of medicine batches from arrival to patient. Every movement is linked to the one before it, so a changed record shows at once.",
    tech: ["React", "JavaScript", "Node.js", "Express", "SQLite", "SHA-256"],
    demo: "https://vaishnavikillamsetty.github.io/pharma-chain-tracker/",
    demoNote: "This demo keeps its data in your browser. Nothing is sent to a server.",
    github: "https://github.com/Vaishnavikillamsetty/pharma-chain-tracker",
    problem:
      "Without clear records, it is hard to trace a medicine batch or notice stock that is about to expire.",
    solution:
      "Every batch and movement is recorded, and each record carries the SHA-256 hash of the one before it.",
    steps: [
      "A batch is added with its code, quantity and expiry date.",
      "Each movement is written as a new entry in the record.",
      "The entry stores the hash of the one before it.",
      "The app checks the whole chain and points to the first entry that was changed."
    ],
    features: [
      "Stock, low-stock and expiry views",
      "Expired medicine cannot be given out",
      "Try it yourself: change an old entry in the demo and watch the chain break",
      "Server version with accounts, hashed passwords and a login limit"
    ],
    limits: "It is a linked record in one database, not a blockchain shared between companies."
  },
  {
    id: "ai-mock-interview",
    title: "Interview Pal",
    subtitle: "AI-Powered Mock Interview Platform",
    description:
      "Practise four kinds of interview round with Pal, an animated interviewer. Answers are checked at once, and coding answers run against real test cases.",
    tech: ["JavaScript", "HTML", "CSS", "Web Workers", "Google Apps Script", "Gemini API"],
    demo: "https://vaishnavikillamsetty.github.io/AI-Powered-Mock-Interview-Platform/",
    github: "https://github.com/Vaishnavikillamsetty/AI-Powered-Mock-Interview-Platform",
    problem:
      "Students preparing for placements need regular interview practice, but quick and specific feedback is hard to get.",
    solution:
      "Each round checks answers in the way that suits it: a reason for every choice, the STAR method for stories, a checklist for designs and test cases for code.",
    steps: [
      "The user picks a round, a topic and a level.",
      "Pal asks a question and can read it aloud.",
      "The page checks the answer and explains it.",
      "The score is saved in the browser with past rounds."
    ],
    features: [
      "Technical, behavioural, system design and coding rounds",
      "90 technical questions across 10 topics",
      "JavaScript and Python answers run safely in the browser",
      "Works without an account or a key",
      "Optional Gemini connection for new questions"
    ],
    limits: "The live site uses the built-in questions. The Gemini connection needs your own key."
  },
  {
    id: "hr-assistant",
    title: "AI-Powered HR Assistant",
    subtitle: "Company Policy Chat for New Employees",
    demo: "https://ai-powered-hr-assistant.vercel.app/",
    demoNote: "Sign in with a sample employee shown on the page. The first sign-in can take about a minute while the server wakes up.",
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
    id: "gpt-genie",
    title: "GPT-Genie",
    subtitle: "Gemini Chat Interface",
    badge: "Team project",
    demo: "https://vaishnavikillamsetty.github.io/GPT-Genie/",
    demoNote: "Interface preview: AI replies are currently offline.",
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
    id: "sunshine-gym",
    title: "Sunshine Gym Tracker",
    subtitle: "Workout Log With a Moving Coach",
    description:
      "Write down each gym visit and see how often you really go. A drawn figure performs the exercise you choose.",
    tech: ["JavaScript", "HTML", "CSS", "SVG"],
    demo: "https://vaishnavikillamsetty.github.io/sunshine-gym-tracker/",
    github: "https://github.com/Vaishnavikillamsetty/sunshine-gym-tracker",
    problem:
      "It is easy to forget what you trained and how often you went.",
    solution:
      "A short form records the time and the exercises, and a chart shows one sun for every day trained in the last 12 weeks.",
    features: [
      "16 animated movements for 27 exercises",
      "Several exercises in one visit, with sets and reps or minutes",
      "Download all visits as a CSV file",
      "Data stays in the visitor's browser"
    ]
  },
  {
    id: "ai-resume-builder",
    title: "Resume Press",
    subtitle: "AI-Driven Resume Builder and Job Check",
    description:
      "Write a resume and watch the page take shape as you type, print it, and compare it with a job advert to see which skills match.",
    tech: ["Django", "Python", "spaCy", "PostgreSQL", "JavaScript", "CSS"],
    github: "https://github.com/Vaishnavikillamsetty/resume-builder",
    problem:
      "Students and freshers find it hard to format a resume well and to tell which skills a job description is really asking for.",
    solution:
      "The app keeps each resume as structured data, lays it out for printing, and picks the skills out of a pasted job advert to compare with the user's own.",
    steps: [
      "The user creates an account and fills in experience, education, skills and certificates.",
      "The finished page updates beside the form.",
      "The user prints it or saves it as a PDF.",
      "The user pastes a job advert and sees skills that are listed, only mentioned, or missing."
    ],
    features: [
      "Live page preview while typing",
      "Knows about 150 skills and their other spellings, so \"REST API\" and \"RESTful APIs\" match",
      "spaCy adds other words that the advert repeats",
      "Text stays on the server and is not sent to an AI company"
    ],
    limits: "Not hosted yet. The code page explains how to run it.",
    contribution:
      "Built the Django models, forms and views, the resume templates, and the job description analysis."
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
