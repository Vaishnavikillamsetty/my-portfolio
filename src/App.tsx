import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRight, Award, Download, Mail, Menu, Play, Plus, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAV_LINKS,
  PROJECTS,
  SKILL_CATEGORIES
} from "./data";
import type { Project } from "./data";

type OpenDemo = (project: Project, event: MouseEvent) => void;

const LIVE = PROJECTS.filter((p) => p.demo);
const MORE = PROJECTS.filter((p) => !p.demo);

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-night transition-colors hover:bg-accent-soft";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-body/50 px-5 py-3 font-semibold text-ink transition-colors hover:border-accent hover:text-accent";
const textLink =
  "inline-flex items-center gap-1 py-2 font-semibold text-accent underline-offset-4 hover:underline";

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
        <li key={item} className="text-sm text-body after:ml-3 after:text-line after:content-['/'] last:after:hidden">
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
          <ol className="mt-3 list-decimal space-y-1.5 border-l-2 border-line pl-9 marker:font-semibold marker:text-accent">
            {project.steps.map((step) => (
              <li key={step} className="pl-1">{step}</li>
            ))}
          </ol>
        )}
      </CaseSection>
      <CaseSection title="Main features">
        <ul className="list-disc space-y-1 pl-5 marker:text-accent">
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

/** Sample data drawn in HTML, not a screenshot of real cases. */
function PayProofPreview() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 bg-[#101626] p-6 text-left text-sm text-slate-300 sm:p-8">
      <p className="flex justify-between gap-3 font-semibold text-white">
        PayProof AI <span className="font-normal text-slate-400">Sample case</span>
      </p>
      <p className="flex justify-between gap-3 rounded-lg bg-white/5 p-3">
        Product not received <span className="text-emerald-300">Evidence 80/100</span>
      </p>
      <p className="flex justify-between gap-3 rounded-lg bg-white/5 p-3">
        Rule check <span className="text-amber-300">1 flag</span>
      </p>
      <p className="hidden rounded-lg bg-white/5 p-3 sm:block">Delivery record shows delivered. Needs human review.</p>
    </div>
  );
}

const newTab = (project: Project) => (project.demoNewTab ? { target: "_blank", rel: "noreferrer" } : {});

/** Clickable preview. A normal link, so open-in-new-tab and no-JavaScript still work. */
function DemoPreview({ project, onOpen, eager }: { project: Project; onOpen: OpenDemo; eager?: boolean }) {
  return (
    <a
      href={project.demo}
      {...newTab(project)}
      onClick={(e) => onOpen(project, e)}
      aria-label={`Open the ${project.title} live demo${project.demoNewTab ? " in a new tab" : ""}`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-lg bg-night ring-1 ring-line transition-shadow hover:ring-2 hover:ring-accent"
    >
      {project.preview === "payproof" ? (
        <PayProofPreview />
      ) : (
        <img
          src={project.preview}
          alt=""
          width={1280}
          height={800}
          loading={eager ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-night shadow-lg transition-colors group-hover:bg-accent-soft">
        <Play className="h-3.5 w-3.5 fill-current" aria-hidden /> Open live demo
      </span>
    </a>
  );
}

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
      className={`m-auto bg-card text-body shadow-2xl ${className}`}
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
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink hover:bg-line"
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
        {project.demoNote && <p className="bg-line px-4 py-2 text-sm text-ink sm:px-5">{project.demoNote}</p>}
        <div className="relative flex-1 bg-page">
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
      className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto rounded-2xl"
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

function CardLinks({ project, onDetails }: { project: Project; onDetails: (p: Project) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6">
      <button type="button" onClick={() => onDetails(project)} aria-label={`${project.title} case study`} className={textLink}>
        Case study
      </button>
      {project.github && (
        <External href={project.github} className={textLink}>
          Code<span className="sr-only"> for {project.title}</span> <ArrowUpRight className="h-4 w-4" aria-hidden />
        </External>
      )}
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-accent/60 px-2.5 py-0.5 text-sm font-medium text-accent">{children}</span>;
}

/** One row of the "More projects" list. Native <details>, so it works with keyboard and search. */
function ProjectRow({ project }: { project: Project }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-xl font-semibold transition-colors group-hover:text-accent">{project.title}</h3>
            {project.badge && <Badge>{project.badge}</Badge>}
          </div>
          <p className="mt-1">{project.subtitle}</p>
        </div>
        <Plus className="h-6 w-6 shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden />
      </summary>
      <div className="max-w-3xl space-y-6 pb-7 leading-relaxed">
        <p className="text-ink">{project.description}</p>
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

const RESUME = { href: "/resume.pdf", download: "Killamsetty-Vaishnavi-Resume.pdf" };
const sectionClass = "border-t border-line px-5 py-16 sm:px-10 lg:px-14 lg:py-24";
const sectionTitle = "text-3xl font-bold sm:text-4xl";

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [details, setDetails] = useState<Project | null>(null);
  const [demo, setDemo] = useState<Project | null>(null);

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
    <div className="lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-night focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      {/* Side panel on computers, top bar on phones and tablets */}
      <header className="panel sticky top-0 z-40 bg-accent text-night lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:p-8">
        <div className="flex h-16 items-center justify-between px-5 sm:px-10 lg:h-auto lg:px-0">
          <a href="#top" className="flex items-center gap-3 font-display text-xl font-bold lg:flex-col lg:items-start lg:gap-5 lg:text-3xl">
            <img src="/logo.jpg" alt="" width={64} height={64} className="h-9 w-9 rounded-md object-cover lg:h-16 lg:w-16 lg:rounded-lg" />
            Vaishnavi
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-md hover:bg-night/10 lg:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <p className="mt-2 hidden font-medium lg:block">Full-Stack Developer</p>

        <div
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-accent px-5 pb-6 shadow-2xl sm:px-10 lg:static lg:mt-10 lg:flex lg:max-h-none lg:flex-1 lg:flex-col lg:overflow-visible lg:p-0 lg:shadow-none`}
        >
          <nav aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === link.id ? "true" : undefined}
                className="-mx-3 block rounded-md px-3 py-2.5 text-lg font-medium transition-colors hover:bg-night/10 aria-[current]:bg-night aria-[current]:text-accent"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-6 lg:mt-auto lg:pt-8">
            <a {...RESUME} className="flex items-center justify-center gap-2 rounded-lg bg-night px-4 py-3 font-semibold text-ink transition-colors hover:bg-page">
              Resume <Download className="h-4 w-4" aria-hidden />
            </a>
            <div className="mt-4 flex gap-5 font-semibold">
              <External href={GITHUB_URL} className="py-1 underline-offset-4 hover:underline">GitHub</External>
              <External href={LINKEDIN_URL} className="py-1 underline-offset-4 hover:underline">LinkedIn</External>
              <a href={`mailto:${EMAIL}`} className="py-1 underline-offset-4 hover:underline">Email</a>
            </div>
          </div>
        </div>
      </header>

      <main id="main" className="min-w-0">
        <div id="top" className="flex flex-col justify-center px-5 py-20 sm:px-10 lg:min-h-[88dvh] lg:px-14">
          <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-7xl xl:text-8xl">
            Killamsetty <span className="block text-accent">Vaishnavi</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            I'm a final-year IT student who builds full-stack and AI-powered web apps. You can open some of them right here.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className={primaryButton}>See live demos</a>
            <a {...RESUME} className={secondaryButton}>Download resume</a>
          </div>
        </div>

        <section id="about" className={sectionClass}>
          <h2 className={sectionTitle}>About me</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              I study Information Technology at Aditya Institute of Technology and Management (AITAM). I work mainly with Python, Django, JavaScript, React, REST APIs and databases.
            </p>
            <p>
              In 2026 I completed a Software Development Internship at the Smart City Research Center, IIIT Hyderabad, where I worked on mobile apps and connected displays.
            </p>
            <p className="font-semibold text-ink">
              I'm looking for a software development role, with a focus on backend and full-stack work.
            </p>
          </div>
        </section>

        <section id="experience" className={sectionClass}>
          <h2 className={sectionTitle}>Experience</h2>
          <div className="mt-8 max-w-4xl rounded-lg bg-card p-6 sm:p-9">
            <h3 className="text-2xl font-semibold">Software Development Intern</h3>
            <p className="mt-1 text-lg">Smart City Research Center (SCRC), IIIT Hyderabad</p>
            <p className="mt-1 font-medium text-accent">May 2026 – July 2026</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed marker:text-accent">
              <li>Developed a React Native (Expo) Communication App for real-time announcements.</li>
              <li>Integrated REST APIs, Firebase and Supabase for communication and real-time data synchronization.</li>
              <li>Worked with ESP32/ESP8266 and LED matrix displays to show text received through an API.</li>
              <li>Tested the Crowd Monitoring App: login, GPS and maps, navigation, incident management, SOS alerts and family meeting points.</li>
              <li>Implemented Running Detection and Fall Detection modules for the Smart Living Monitoring (SLM) project.</li>
            </ul>
          </div>
        </section>

        <section id="projects" className={sectionClass}>
          <h2 className={sectionTitle}>Live demos</h2>
          <p className="mt-3 max-w-2xl text-lg">Click a preview to open the deployed project.</p>
          <div className="mt-12 space-y-16 xl:space-y-24">
            {LIVE.map((project, index) => (
              <article key={project.id} className={`grid items-center gap-6 xl:gap-12 ${index % 2 ? "xl:grid-cols-[1fr_1.35fr]" : "xl:grid-cols-[1.35fr_1fr]"}`}>
                <div className={index % 2 ? "xl:order-2" : ""}>
                  <DemoPreview project={project} onOpen={openDemo} eager={index === 0} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-3xl font-bold">{project.title}</h3>
                    {project.badge && <Badge>{project.badge}</Badge>}
                  </div>
                  <p className="mt-3 leading-relaxed">{project.description}</p>
                  {project.demoNote && <p className="mt-3 text-sm font-medium text-ink">{project.demoNote}</p>}
                  <div className="mt-4"><Tech items={project.tech} /></div>
                  <div className="mt-3"><CardLinks project={project} onDetails={setDetails} /></div>
                </div>
              </article>
            ))}
          </div>

          <h2 className={`${sectionTitle} mt-24`}>More projects</h2>
          <p className="mt-3 text-lg">Select a project to read more.</p>
          <div className="mt-6 border-t border-line">
            {MORE.map((project) => <ProjectRow key={project.id} project={project} />)}
          </div>
        </section>

        <section id="skills" className={sectionClass}>
          <h2 className={sectionTitle}>Skills</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title}>
                <dt className="font-display text-xl font-semibold text-accent">{category.title}</dt>
                <dd className="mt-2 text-lg leading-relaxed">{category.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className={sectionClass}>
          <div className="grid gap-14 xl:grid-cols-2">
            <div>
              <h2 className={sectionTitle}>Education</h2>
              <ul className="mt-6 divide-y divide-line">
                {[
                  ["B.Tech, Information Technology", "Aditya Institute of Technology and Management, Tekkali", "2023 – 2027", "GPA 7.40 / 10"],
                  ["Intermediate (Class XII), MPC", "Narayana Junior College, Visakhapatnam", "2021 – 2023", "83.2%"],
                  ["Secondary School Certificate (Class X)", "Narayana High School, Visakhapatnam", "2021", "95.83%"]
                ].map(([course, school, years, score]) => (
                  <li key={course} className="py-4 first:pt-0">
                    <h3 className="text-lg font-semibold">{course}</h3>
                    <p>{school}</p>
                    <p className="mt-1">{years}, <span className="font-semibold text-ink">{score}</span></p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={sectionTitle}>Certifications</h2>
              <ul className="mt-6 divide-y divide-line">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className="py-3 first:pt-0">
                    <p className="font-semibold text-ink">{cert.name}</p>
                    <p>{cert.issuer}{cert.date && `, ${cert.date}`}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-5 rounded-lg bg-card p-6 sm:flex-row sm:items-center sm:p-8">
            <Award className="h-12 w-12 shrink-0 text-accent" aria-hidden />
            <div>
              <h2 className="text-2xl font-bold">First prize, Build-A-Thon Hackathon</h2>
              <p className="mt-1">AITAM, July 2025. Developed a working product from start to finish in 7 hours.</p>
            </div>
          </div>
        </section>

        <section id="contact" className={`${sectionClass} bg-night`}>
          <h2 className="max-w-3xl text-4xl font-extrabold sm:text-6xl">Hiring for a software role? Let's talk.</h2>
          <a href={`mailto:${EMAIL}`} className={`${primaryButton} mt-10 max-w-full sm:text-lg`}>
            <Mail className="h-5 w-5 shrink-0" aria-hidden /> <span className="min-w-0 break-all">{EMAIL}</span>
          </a>
          <div className="mt-6 flex flex-wrap gap-x-8">
            <External href={LINKEDIN_URL} className={textLink}>LinkedIn</External>
            <External href={GITHUB_URL} className={textLink}>GitHub</External>
            <a {...RESUME} className={textLink}>Resume</a>
          </div>
          <p className="mt-16 text-sm">© {new Date().getFullYear()} Killamsetty Vaishnavi</p>
        </section>
      </main>

      {details && <ProjectDetails project={details} onClose={() => setDetails(null)} onOpenDemo={openDemo} />}
      {demo && <DemoViewer project={demo} onClose={() => setDemo(null)} />}
    </div>
  );
}
