import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRight, Award, Download, Mail, Menu, Play, X } from "lucide-react";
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
  "inline-flex items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 font-semibold text-white transition-colors hover:bg-violet-dark";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 bg-card px-5 py-3 font-semibold text-ink transition-colors hover:border-ink";
const textLink =
  "inline-flex items-center gap-1 py-2 font-semibold text-violet underline-offset-4 hover:underline";

function External({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-page px-2 py-1 text-sm text-body ring-1 ring-line">
          {item}
        </li>
      ))}
    </ul>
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

/** Clickable preview. A normal link, so open-in-new-tab and no-JavaScript still work. */
function DemoPreview({ project, onOpen, eager }: { project: Project; onOpen: OpenDemo; eager?: boolean }) {
  return (
    <a
      href={project.demo}
      onClick={(e) => onOpen(project, e)}
      aria-label={`Open the ${project.title} live demo`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-xl bg-ink ring-1 ring-line"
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
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition-colors group-hover:bg-violet group-hover:text-white">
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
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink hover:bg-lilac"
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
        {project.demoNote && <p className="bg-lilac px-4 py-2 text-sm text-ink sm:px-5">{project.demoNote}</p>}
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
      label={`${project.title} details`}
      onClose={onClose}
      className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto rounded-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">{project.title}</h2>
            <p className="mt-1">{project.subtitle}</p>
          </div>
          <CloseButton onClose={onClose} />
        </div>
        <div className="mt-6 space-y-6 leading-relaxed">
          <div>
            <h3 className="mb-1 text-lg font-semibold">The problem</h3>
            <p>{project.problem}</p>
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">How it works</h3>
            <p>{project.solution}</p>
          </div>
          <div>
            <h3 className="mb-1 text-lg font-semibold">Main features</h3>
            <ul className="list-disc space-y-1 pl-5">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          {project.contribution && (
            <div>
              <h3 className="mb-1 text-lg font-semibold">What I did</h3>
              <p>{project.contribution}</p>
            </div>
          )}
          <Tech items={project.tech} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo} onClick={(e) => onOpenDemo(project, e)} className={primaryButton}>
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
      <button type="button" onClick={() => onDetails(project)} aria-label={`${project.title} details`} className={textLink}>
        Details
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
  return <span className="rounded-full bg-lilac px-3 py-1 text-sm font-semibold text-violet-dark">{children}</span>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [details, setDetails] = useState<Project | null>(null);
  const [demo, setDemo] = useState<Project | null>(null);
  const lead = LIVE[0];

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
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setDetails(null);
    setDemo(project);
  };

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-page/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-3 font-display text-lg font-bold text-ink">
            <img src="/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-lg object-cover" />
            Vaishnavi
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className="border-b-2 border-transparent py-1 font-medium transition-colors hover:text-violet aria-[current]:border-violet aria-[current]:text-violet"
              >
                {link.name}
              </a>
            ))}
            <a href="/resume.pdf" download="Killamsetty-Vaishnavi-Resume.pdf" className={`${secondaryButton} !py-2`}>
              Resume <Download className="h-4 w-4" aria-hidden />
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-lilac lg:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="absolute inset-x-0 border-b border-line bg-card px-5 pb-5 shadow-xl lg:hidden">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMenuOpen(false)} className="block border-b border-line py-3 text-lg font-medium text-ink">
                {link.name}
              </a>
            ))}
            <a href="/resume.pdf" download="Killamsetty-Vaishnavi-Resume.pdf" className={`${primaryButton} mt-5 w-full`}>
              Download resume
            </a>
          </nav>
        )}
      </header>

      <main id="main">
        <div id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1fr_1.05fr] lg:pb-28 lg:pt-20">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">Killamsetty Vaishnavi</h1>
            <p className="mt-5 max-w-lg text-xl leading-relaxed">
              I'm a final-year IT student who builds full-stack and AI-powered web apps. You can open some of them right here and try them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={primaryButton}>See live demos</a>
              <a href="/resume.pdf" download="Killamsetty-Vaishnavi-Resume.pdf" className={secondaryButton}>
                Download resume
              </a>
            </div>
            <div className="mt-6 flex gap-6">
              <External href={GITHUB_URL} className={textLink}>GitHub</External>
              <External href={LINKEDIN_URL} className={textLink}>LinkedIn</External>
              <a href={`mailto:${EMAIL}`} className={textLink}>Email</a>
            </div>
          </div>
          <div className="rounded-3xl bg-lilac p-4 sm:p-6">
            <DemoPreview project={lead} onOpen={openDemo} eager />
            <p className="mt-4 text-ink">
              <strong className="font-semibold">{lead.title}</strong>: students report a problem and follow it until it is solved.
            </p>
          </div>
        </div>

        <section id="about" className="border-y border-line bg-card">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 lg:grid-cols-[1fr_2fr] lg:py-20">
            <h2 className="text-3xl font-bold sm:text-4xl">About me</h2>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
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
          </div>
        </section>

        <section id="experience" className="mx-auto grid max-w-6xl gap-6 px-5 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Experience</h2>
            <p className="mt-3">May 2026 – July 2026</p>
          </div>
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold">Software Development Intern</h3>
            <p className="mt-1 text-lg">Smart City Research Center (SCRC), IIIT Hyderabad</p>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed marker:text-violet">
              <li>Developed a React Native (Expo) Communication App for real-time announcements.</li>
              <li>Integrated REST APIs, Firebase and Supabase for communication and real-time data synchronization.</li>
              <li>Worked with ESP32/ESP8266 and LED matrix displays to show text received through an API.</li>
              <li>Tested the Crowd Monitoring App: login, GPS and maps, navigation, incident management, SOS alerts and family meeting points.</li>
              <li>Implemented Running Detection and Fall Detection modules for the Smart Living Monitoring (SLM) project.</li>
            </ul>
          </div>
        </section>

        <section id="projects" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
            <h2 className="text-3xl font-bold sm:text-4xl">Live demos</h2>
            <p className="mt-3 max-w-2xl text-lg">Click a preview to open the deployed project without leaving this page.</p>
            <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {LIVE.map((project) => (
                <article key={project.id}>
                  <DemoPreview project={project} onOpen={openDemo} />
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    {project.badge && <Badge>{project.badge}</Badge>}
                  </div>
                  <p className="mt-2 leading-relaxed">{project.description}</p>
                  {project.demoNote && <p className="mt-2 text-sm font-medium text-ink">{project.demoNote}</p>}
                  <div className="mt-4"><Tech items={project.tech} /></div>
                  <div className="mt-2"><CardLinks project={project} onDetails={setDetails} /></div>
                </article>
              ))}
            </div>

            <h2 className="mt-24 text-3xl font-bold sm:text-4xl">More projects</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {MORE.map((project, index) => (
                <article
                  key={project.id}
                  className={`flex flex-col rounded-2xl border border-line bg-card p-6 ${index === 0 ? "md:col-span-2 md:p-8" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    {project.badge && <Badge>{project.badge}</Badge>}
                  </div>
                  <p className="mb-5 mt-2 max-w-3xl leading-relaxed">{project.description}</p>
                  <div className="mt-auto">
                    <Tech items={project.tech} />
                    <div className="mt-2"><CardLinks project={project} onDetails={setDetails} /></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="border-y border-line bg-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
            <h2 className="text-3xl font-bold sm:text-4xl">Skills</h2>
            <dl className="divide-y divide-line">
              {SKILL_CATEGORIES.map((category) => (
                <div key={category.title} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold text-ink">{category.title}</dt>
                  <dd className="text-lg">{category.skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
          <div className="flex flex-col gap-5 rounded-3xl bg-lilac p-6 sm:flex-row sm:items-center sm:p-8">
            <Award className="h-12 w-12 shrink-0 text-violet" aria-hidden />
            <div>
              <h2 className="text-2xl font-bold">First prize, Build-A-Thon Hackathon</h2>
              <p className="mt-1 text-ink">AITAM, July 2025. Developed a working product from start to finish in 7 hours.</p>
            </div>
          </div>
          <div className="mt-16 grid gap-14 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Education</h2>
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
              <h2 className="text-3xl font-bold">Certifications</h2>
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
        </section>

        <section id="contact" className="bg-ink text-[#d6d0e6]">
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <h2 className="max-w-2xl text-4xl font-extrabold text-white sm:text-5xl">Hiring for a software role? Let's talk.</h2>
            <a href={`mailto:${EMAIL}`} className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-white px-5 py-4 font-semibold text-ink transition-colors hover:bg-lilac sm:px-6 sm:text-lg">
              <Mail className="h-5 w-5 shrink-0" aria-hidden /> <span className="min-w-0 break-all">{EMAIL}</span>
            </a>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-white">
              <External href={LINKEDIN_URL} className="py-2 underline-offset-4 hover:underline">LinkedIn</External>
              <External href={GITHUB_URL} className="py-2 underline-offset-4 hover:underline">GitHub</External>
              <a href="/resume.pdf" download="Killamsetty-Vaishnavi-Resume.pdf" className="py-2 underline-offset-4 hover:underline">Resume</a>
            </div>
            <p className="mt-16 text-sm">© 2026 Killamsetty Vaishnavi</p>
          </div>
        </section>
      </main>

      {details && <ProjectDetails project={details} onClose={() => setDetails(null)} onOpenDemo={openDemo} />}
      {demo && <DemoViewer project={demo} onClose={() => setDemo(null)} />}
    </div>
  );
}
