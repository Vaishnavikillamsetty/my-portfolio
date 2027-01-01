import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { ArrowUpRight, Download, Mail, Menu, Play, Plus, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAV_LINKS,
  PROJECTS
} from "./data";
import type { Project } from "./data";
import { LedSign } from "./LedSign";
import { Reveal, ScrollLitText } from "./motion";
import { ProjectIcon, SCENES } from "./Scenes";
import { SkillBin, SkillKey } from "./SkillBin";

type OpenDemo = (project: Project, event: MouseEvent) => void;

const LIVE = PROJECTS.filter((p) => p.demo);
const MORE = PROJECTS.filter((p) => !p.demo);

const primaryButton =
  "push inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 font-bold text-ink";
const secondaryButton =
  "push inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-ink";
const textLink =
  "inline-flex items-center gap-1 py-2 font-bold text-cobalt underline-offset-4 hover:underline";

function External({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Built with">
      {items.map((item) => (
        <li key={item} className="text-sm font-semibold after:ml-3 after:opacity-40 after:content-['/'] last:after:hidden">
          {item}
        </li>
      ))}
    </ul>
  );
}

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-1 font-display text-lg font-semibold text-ink">{title}</h4>
      {children}
    </div>
  );
}

/** The full story of a project. Used in the details window and in "More projects". */
function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="space-y-6 leading-relaxed">
      <CaseSection title="The problem">
        <p>{project.problem}</p>
      </CaseSection>
      <CaseSection title="How it works">
        <p>{project.solution}</p>
        {project.steps && (
          <ol className="mt-3 list-decimal space-y-1.5 border-l-2 border-line pl-9 marker:font-semibold marker:text-cobalt">
            {project.steps.map((step) => (
              <li key={step} className="pl-1">{step}</li>
            ))}
          </ol>
        )}
      </CaseSection>
      <CaseSection title="Main features">
        <ul className="list-disc space-y-1 pl-5 marker:text-cobalt">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </CaseSection>
      {project.results && (
        <CaseSection title="Results">
          <p>{project.results}</p>
        </CaseSection>
      )}
      {project.limits && (
        <CaseSection title="Current limits">
          <p>{project.limits}</p>
        </CaseSection>
      )}
      {project.contribution && (
        <CaseSection title="What I did">
          <p>{project.contribution}</p>
        </CaseSection>
      )}
      <Tech items={project.tech} />
    </div>
  );
}

const newTab = (project: Project) => (project.demoNewTab ? { target: "_blank", rel: "noreferrer" } : {});

/** Native <dialog>: Escape to close and keyboard focus handling come built in. */
function Modal({ label, onClose, className, children }: { label: string; onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && closeDialog(e.currentTarget, onClose)}
      className={`m-auto bg-white text-body shadow-2xl ${className}`}
    >
      {children}
    </dialog>
  );
}

/** Close now (which returns keyboard focus) instead of waiting for the later "close" event. */
function closeDialog(element: Element, onClose: () => void) {
  element.closest("dialog")?.close();
  onClose();
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => closeDialog(e.currentTarget, onClose)}
      aria-label="Close"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink hover:bg-paper"
    >
      <X className="h-5 w-5" />
    </button>
  );
}

function DemoViewer({ project, onClose }: { project: Project; onClose: () => void }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Modal
      label={`${project.title} live demo`}
      onClose={onClose}
      className="h-dvh max-h-none w-screen max-w-none overflow-hidden sm:h-[92dvh] sm:w-[94vw] sm:max-w-7xl sm:rounded-2xl"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-line py-2 pl-4 pr-2 sm:pl-5">
          <p className="mr-auto min-w-0 truncate font-display text-lg font-semibold text-ink">{project.title}</p>
          <External href={project.demo!} className={`${textLink} shrink-0 px-2 text-sm`}>
            New tab <ArrowUpRight className="h-4 w-4" aria-hidden />
          </External>
          <CloseButton onClose={onClose} />
        </div>
        {project.demoNote && <p className="bg-paper px-4 py-2 text-sm text-ink sm:px-5">{project.demoNote}</p>}
        <div className="relative flex-1 bg-paper">
          {!loaded && <p className="absolute inset-0 grid place-items-center">Loading the live site…</p>}
          <iframe
            src={project.demo}
            title={`${project.title} live site`}
            onLoad={() => setLoaded(true)}
            className="relative h-full w-full border-0"
          />
        </div>
      </div>
    </Modal>
  );
}

function ProjectDetails({ project, onClose, onOpenDemo }: { project: Project; onClose: () => void; onOpenDemo: OpenDemo }) {
  return (
    <Modal
      label={`${project.title} case study`}
      onClose={onClose}
      className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto rounded-3xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-3xl font-bold">{project.title}</h3>
            <p className="mt-1">{project.subtitle}</p>
          </div>
          <CloseButton onClose={onClose} />
        </div>
        <div className="mt-6">
          <CaseStudy project={project} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo} {...newTab(project)} onClick={(e) => onOpenDemo(project, e)} className={primaryButton}>
              <Play className="h-4 w-4 fill-current" aria-hidden /> Live demo
            </a>
          )}
          {project.github && (
            <External href={project.github} className={secondaryButton}>
              View code <ArrowUpRight className="h-4 w-4" aria-hidden />
            </External>
          )}
        </div>
      </div>
    </Modal>
  );
}

const CARD_COLORS: Record<string, string> = {
  smartgriev: "bg-coral text-ink",
  "payproof-ai": "on-dark bg-ink text-white [&_h3]:text-white",
  "gpt-genie": "bg-sky text-ink",
  "hr-assistant": "bg-mint text-ink",
  "iomt-ids": "on-dark bg-cobalt text-white [&_h3]:text-white",
  "pharma-chain": "bg-sky text-ink",
  codemorph: "bg-lilac text-ink",
  "ai-mock-interview": "bg-coral text-ink",
  "sunshine-gym": "bg-lilac text-ink"
};

/** A large project card with its own moving illustration. */
function ProjectCard({ project, index, onDetails, onOpenDemo }: { project: Project; index: number; onDetails: (p: Project) => void; onOpenDemo: OpenDemo }) {
  const Illustration = SCENES[project.id];
  const plainLink = "py-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-4";
  return (
    <li style={{ "--i": index } as CSSProperties}>
      <article className={`pile-card grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 lg:min-h-[min(33rem,76dvh)] lg:grid-cols-[1fr_1.15fr] lg:gap-12 ${CARD_COLORS[project.id] ?? "bg-white text-ink"}`}>
        <div>
          <h3 className="text-3xl font-extrabold leading-[1.05] sm:text-5xl">{project.title}</h3>
          <p className="mt-2 font-semibold">{project.badge ?? project.subtitle}</p>
          <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
          <div className="mt-5"><Tech items={project.tech} /></div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={project.demo}
              {...newTab(project)}
              onClick={(e) => onOpenDemo(project, e)}
              aria-label={`Open the ${project.title} live demo${project.demoNewTab ? " in a new tab" : ""}`}
              className={secondaryButton}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden /> Open live demo
            </a>
            <button type="button" onClick={() => onDetails(project)} aria-label={`${project.title} case study`} className={plainLink}>Case study</button>
            {project.github && <External href={project.github} className={plainLink}>Code<span className="sr-only"> for {project.title}</span></External>}
          </div>
          {project.demoNote && <p className="mt-4 text-sm font-semibold">{project.demoNote}</p>}
        </div>
        {Illustration && <Illustration />}
      </article>
    </li>
  );
}

/** One row of the "More projects" list. Native <details>, so it works with keyboard and search. */
function ProjectRow({ project, color }: { project: Project; color: string }) {
  return (
    <details className="group overflow-hidden rounded-3xl bg-white">
      <summary className="flex cursor-pointer list-none items-center gap-5 p-4 sm:gap-7 sm:p-5 [&::-webkit-details-marker]:hidden">
        <div className={`${color} rounded-2xl p-3 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105`}><ProjectIcon id={project.id} /></div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold sm:text-2xl">{project.title}</h3>
          <p className="mt-1">{project.subtitle}</p>
        </div>
        <Plus className="h-7 w-7 shrink-0 text-ink transition-transform duration-300 group-open:rotate-45" aria-hidden />
      </summary>
      <div className="max-w-3xl space-y-6 px-5 pb-8 leading-relaxed sm:px-8">
        <p className="text-lg text-ink">{project.description}</p>
        <CaseStudy project={project} />
        {project.github && (
          <External href={project.github} className={textLink}>
            View code<span className="sr-only"> for {project.title}</span> <ArrowUpRight className="h-4 w-4" aria-hidden />
          </External>
        )}
      </div>
    </details>
  );
}

/** What the internship app did: type on the phone, and the LED board shows it. */
function MessageBoard() {
  const [message, setMessage] = useState("HELLO FROM IIIT HYDERABAD");
  return (
    <div className="on-dark rounded-[2rem] bg-cobalt p-6 text-white sm:p-10">
      <div className="rounded-2xl border-[10px] border-ink bg-ink p-2 shadow-[0_22px_0_-8px_rgb(16_20_58/0.35)]">
        <LedSign lines={[{ text: message.trim() || "TYPE A MESSAGE", color: "#ff6a55", scroll: 16 }]} columns={64} rows={13} waveColor="#8fd0ff" />
      </div>
      <label className="mt-9 block text-lg font-bold" htmlFor="board-message">Send a message to the LED board</label>
      <input
        id="board-message"
        value={message}
        maxLength={40}
        autoComplete="off"
        onChange={(e) => setMessage(e.target.value)}
        className="mt-3 w-full rounded-full bg-white px-6 py-4 text-lg font-semibold text-ink"
      />
      <p className="mt-4">A small copy of what I worked on: the real app sends text to LED boards through ESP32 and ESP8266 chips.</p>
    </div>
  );
}

const RESUME = { href: "/resume.pdf", download: "Killamsetty-Vaishnavi-Resume.pdf" };
const wrap = "mx-auto max-w-[84rem] px-4 sm:px-8";
const sectionTitle = "text-4xl font-extrabold leading-[1.02] sm:text-6xl";
const ROW_COLORS = ["bg-coral", "bg-sky", "bg-mint", "bg-lilac"];

const EDUCATION = [
  ["B.Tech, Information Technology", "Aditya Institute of Technology and Management, Tekkali", "2023 – 2027", "GPA 7.40 / 10"],
  ["Intermediate (Class XII), MPC", "Narayana Junior College, Visakhapatnam", "2021 – 2023", "83.2%"],
  ["Secondary School Certificate (Class X)", "Narayana High School, Visakhapatnam", "2021", "95.83%"]
];

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [details, setDetails] = useState<Project | null>(null);
  const [demo, setDemo] = useState<Project | null>(null);
  const [columns, setColumns] = useState(() => (window.innerWidth < 640 ? 71 : 92));

  useEffect(() => {
    const small = window.matchMedia("(max-width: 639px)");
    const change = () => setColumns(small.matches ? 71 : 92);
    small.addEventListener("change", change);
    return () => small.removeEventListener("change", change);
  }, []);

  // Highlight the section crossing the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openDemo: OpenDemo = (project, event) => {
    if (project.demoNewTab || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setDetails(null);
    setDemo(project);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-ink">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-paper">
        <div className={`${wrap} flex h-[4.5rem] items-center justify-between gap-4`}>
          <a href="#top" className="flex items-center gap-3 font-display text-xl font-extrabold text-ink">
            <img src="/logo.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-xl object-cover" /> Vaishnavi
          </a>
          <nav aria-label="Main" className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full bg-paper px-4 pb-6 shadow-xl lg:static lg:flex lg:bg-transparent lg:p-0 lg:shadow-none`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === link.id ? "true" : undefined}
                className="block rounded-full px-4 py-3 text-lg font-semibold text-ink transition-colors hover:bg-white aria-[current]:bg-ink aria-[current]:text-white lg:py-2 lg:text-base"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a {...RESUME} className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 font-bold text-white transition-colors hover:bg-ink">
              Resume <Download className="h-4 w-4" aria-hidden />
            </a>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen} className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-white lg:hidden">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div className="progress h-1 bg-coral" />
      </header>

      <main id="main">
        <div id="top" className={wrap}>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink">
            <LedSign
              className="h-[36dvh] min-h-60 sm:h-[46dvh]"
              columns={columns}
              waveColor="#ff6a55"
              lines={[
                { text: "KILLAMSETTY", color: "#ffffff" },
                { text: "VAISHNAVI", color: "#8fd0ff" },
                { text: "PYTHON + DJANGO + REACT + FASTAPI + NODE.JS", color: "#2fd0ab", scroll: 14 }
              ]}
            />
          </div>
          <div className="grid items-end gap-6 py-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
            <h1 className="text-4xl font-extrabold leading-[1.02] sm:text-6xl">
              <span className="sr-only">Killamsetty Vaishnavi. </span>I build full-stack and AI‑powered web apps.
            </h1>
            <div>
              <p className="text-lg leading-relaxed sm:text-xl">Final-year IT student at AITAM. Former software intern at the Smart City Research Center, IIIT Hyderabad.</p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href="#projects" className={primaryButton}>See live demos</a>
                <a href="#contact" className={secondaryButton}>Contact me</a>
              </div>
            </div>
          </div>
        </div>

        <section id="about" className={`${wrap} py-20 lg:py-36`}>
          <h2 className="sr-only">About me</h2>
          <ScrollLitText
            className="max-w-6xl font-display text-3xl font-bold leading-[1.18] tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.14]"
            text="I study Information Technology and work mainly with Python, Django, JavaScript, React, REST APIs and databases. I'm looking for a software development role, with a focus on backend and full-stack work."
          />
        </section>

        <section id="experience" className={`${wrap} py-16 lg:py-24`}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className={sectionTitle}>Three months of phones, sensors and LED boards</h2>
              <h3 className="mt-8 text-2xl font-bold">Software Development Intern</h3>
              <p className="mt-1 text-lg">Smart City Research Center (SCRC), IIIT Hyderabad, May 2026 – July 2026</p>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-coral">
                <li>Developed a React Native (Expo) Communication App for real-time announcements.</li>
                <li>Integrated REST APIs, Firebase and Supabase for communication and real-time data synchronization.</li>
                <li>Worked with ESP32/ESP8266 and LED matrix displays to show text received through an API.</li>
                <li>Tested the Crowd Monitoring App: login, GPS and maps, navigation, incident management, SOS alerts and family meeting points.</li>
                <li>Implemented Running Detection and Fall Detection modules for the Smart Living Monitoring (SLM) project.</li>
              </ul>
            </Reveal>
            <Reveal delay={120}><MessageBoard /></Reveal>
          </div>
        </section>

        <section id="projects" className={`${wrap} py-16 lg:py-24`}>
          <h2 className={sectionTitle}>Projects you can open</h2>
          <ol className="pile mt-10 space-y-8">
            {LIVE.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onDetails={setDetails} onOpenDemo={openDemo} />)}
          </ol>

          <h2 className={`${sectionTitle} mt-28`}>More projects</h2>
          <div className="mt-10 grid items-start gap-4 xl:grid-cols-2">
            {MORE.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 90}><ProjectRow project={project} color={ROW_COLORS[index % 4]} /></Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className={`${wrap} py-16 lg:py-24`}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className={sectionTitle}>Skills</h2>
              <p className="mt-3 text-lg motion-reduce:hidden">Pick one up and throw it.</p>
            </div>
            <SkillKey />
          </div>
          <SkillBin />
        </section>

        <section id="education" className={`${wrap} py-16 lg:py-24`}>
          <div className="grid gap-16 xl:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>Education</h2>
              <ul className="mt-8 space-y-4">
                {EDUCATION.map(([course, school, years, score], i) => (
                  <li key={course}>
                    <Reveal delay={i * 90} className="grid gap-4 rounded-3xl bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-center">
                      <div><h3 className="text-xl font-bold">{course}</h3><p className="mt-1">{school}</p><p>{years}</p></div>
                      <p className="font-display text-2xl font-extrabold text-cobalt">{score}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={sectionTitle}>Certifications</h2>
              <ul className="mt-8 divide-y-2 divide-line">
                {CERTIFICATIONS.map((cert, i) => (
                  <li key={cert.name}>
                    <Reveal delay={i * 60} className="flex items-baseline justify-between gap-6 py-4">
                      <p className="text-lg font-bold text-ink">{cert.name}</p>
                      <p className="shrink-0 text-right">{cert.issuer}{cert.date && <span className="block">{cert.date}</span>}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Reveal className="mt-16">
            <div className="flex flex-col items-start gap-8 rounded-[2rem] bg-lilac p-7 text-ink sm:flex-row sm:items-center sm:p-10">
              <svg viewBox="0 0 100 100" aria-hidden className="h-32 w-32 shrink-0 sm:h-44 sm:w-44">
                <circle cx="50" cy="50" r="45" fill="#fff" stroke="#10143a" strokeWidth="5" />
                <path d="M50 50V13A37 37 0 1 1 31.5 82z" fill="#ff6a55" />
                {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 11v7" stroke="#10143a" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />)}
                <path className="clock-hand" d="M50 54V20" stroke="#10143a" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="50" r="5" fill="#10143a" />
              </svg>
              <div>
                <h2 className="text-3xl font-extrabold sm:text-5xl">Seven hours, first prize</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed">Build-A-Thon Hackathon, AITAM, July 2025. Developed a working product from start to finish in 7 hours.</p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <section id="contact" className="mt-10 bg-coral text-ink">
        <div className={`${wrap} py-20 lg:py-32`}>
          <h2 className="max-w-5xl text-5xl font-extrabold leading-[0.98] sm:text-7xl lg:text-8xl">Hiring for a software role? Let's talk.</h2>
          <a href={`mailto:${EMAIL}`} className={`${secondaryButton} mt-10 max-w-full sm:text-lg`}>
            <Mail className="h-5 w-5 shrink-0" aria-hidden /> <span className="min-w-0 break-all">{EMAIL}</span>
          </a>
          <div className="mt-8 flex flex-wrap gap-x-8 text-lg font-bold">
            <External href={LINKEDIN_URL} className="py-2 underline-offset-4 hover:underline">LinkedIn</External>
            <External href={GITHUB_URL} className="py-2 underline-offset-4 hover:underline">GitHub</External>
            <a {...RESUME} className="py-2 underline-offset-4 hover:underline">Resume</a>
          </div>
          <p className="mt-16 font-medium">© {new Date().getFullYear()} Killamsetty Vaishnavi</p>
        </div>
      </section>

      {details && <ProjectDetails project={details} onClose={() => setDetails(null)} onOpenDemo={openDemo} />}
      {demo && <DemoViewer project={demo} onClose={() => setDemo(null)} />}
    </>
  );
}
