import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Database, Github, Linkedin, Mail, MapPin, Network, PencilLine } from "lucide-react";
import { ContributionGraph } from "@/components/contribution-graph";
import { TechIcon } from "@/components/tech-icon";
import { notes, projects } from "@/data/projects";

const stack = [
  { label: "Languages", items: ["Go", "TypeScript", "Python"] },
  { label: "Backend & data", items: ["Node.js", "PostgreSQL", "Redis", "MongoDB", "NestJS", "Socket.IO"] },
  { label: "Tools & interface", items: ["Docker", "AWS", "Linux", "Git", "React", "Next.js"] },
];

const projectVisuals: Record<string, typeof Network> = {
  dispatch: Network,
  "job-platform": Database,
  iskribble: PencilLine,
};

export default function Home() {
  return <main id="content" className="page-shell">
    <section className="intro" aria-labelledby="intro-heading">
      <div className="intro-top"><p className="eyebrow">BACKEND ENGINEERING <span className="eyebrow-divider">/</span> DISTRIBUTED SYSTEMS</p><p className="location"><MapPin size={13} /> Siliguri, India</p></div>
      <div className="intro-main"><div className="intro-copy"><p className="mini-label">HELLO, I’M</p><h1 id="intro-heading">Abhijit Kumar<span className="name-period">.</span></h1><p className="intro-lede">I like finding out what happens when the queue fills, the socket drops, or the database row is locked.</p></div><div className="avatar-monogram" aria-hidden="true"><span>ak</span><span className="monogram-period">.</span></div></div>
      <p className="intro-detail">I’m a Mathematics and Computing student at IIIT Bhagalpur, building backend systems, real-time software, and practical AI tools.</p>
      <div className="intro-links"><a href="/abhijit-kumar-resume.pdf" download className="primary-link"><ArrowDownToLine size={15} /> Resume</a><a href="https://github.com/abhijit1859" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a><a href="https://www.linkedin.com/in/abhijit-kumar-b10080318/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a><a href="mailto:kumarabhijit936@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={12} /></a></div>
    </section>

    <section className="section-block currently" aria-labelledby="current-heading"><div className="section-kicker"><span>01 / RIGHT NOW</span><span className="small-rule" /></div><div className="current-grid"><div><p className="mini-label muted-label">CURRENTLY BUILDING</p><h2 id="current-heading">Murphy<span className="section-period">.</span></h2><p className="current-caption">An AI agent harness, written in Go.</p></div><div><p>Exploring the less glamorous parts of agents: keeping context, asking before a tool runs, and deciding when independent work should be delegated.</p><div className="current-actions"><Link href="/projects/murphy" className="text-link">Read the case study <ArrowRight size={15} /></Link><a href="https://github.com/abhijit1859/Murphy" target="_blank" rel="noopener noreferrer" className="muted-link">Source ↗</a></div></div></div><div className="current-flow" aria-label="Murphy's current agent flow"><span>01 <strong>agent loop</strong></span><span>02 <strong>tool approval</strong></span><span>03 <strong>delegated work</strong></span></div></section>

    <section id="work" className="section-block" aria-labelledby="work-heading"><div className="section-kicker"><span>02 / SELECTED WORK</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="work-heading">Things I’ve built<span className="section-period">.</span></h2><p>A few projects where the interesting work is under the surface.</p></div><a className="section-side-link" href="https://github.com/abhijit1859?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="All GitHub repositories">All repositories <ArrowUpRight size={14} /></a></div><div className="project-list">{projects.filter(project => project.slug !== "murphy").map((project, index) => { const Visual = projectVisuals[project.slug] ?? Network; return <article key={project.slug} className="project-row"><div className="project-art" aria-hidden="true"><span className="project-art-index">0{index + 1} / {project.eyebrow}</span><span className="project-art-icon"><Visual size={42} strokeWidth={1.2} /></span><span className="project-art-name">{project.name}</span></div><div className="project-number">{String(index + 1).padStart(2, "0")}</div><div className="project-content"><div className="project-title-line"><Link href={`/projects/${project.slug}`}><h3>{project.name}</h3><ArrowUpRight size={17} /></Link><span className="project-status">{project.status}</span></div><p>{project.summary}</p><div className="project-meta"><span>{project.eyebrow}</span><span className="meta-divider">/</span><span>{project.year}</span></div></div></article>; })}</div></section>

    <section id="about" className="section-block" aria-labelledby="about-heading"><div className="section-kicker"><span>03 / ABOUT</span><span className="small-rule" /></div><div className="about-layout"><h2 id="about-heading">Curious about<br />how systems work<span className="section-period">.</span></h2><div className="about-copy"><p>I’m a software engineer in training who likes understanding what happens after a request leaves the browser. I enjoy backend architecture, database internals, infrastructure, and the small decisions that make a system easier to operate.</p><p>At <strong>Prajwal</strong>, I work as a Software Development Engineer Intern on REST endpoints and AWS deployed backend services. Earlier, at <strong>Turiyum Creation</strong>, I worked on NestJS APIs for an AI voice pipeline and chatbot, including retrieval and Redis caching.</p><p>When I’m not working on an application, I’m usually learning more about Go, PostgreSQL, or distributed systems.</p></div></div></section>

    <section className="section-block" aria-labelledby="stack-heading"><div className="section-kicker"><span>04 / TOOLBOX</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="stack-heading">A working set<span className="section-period">.</span></h2><p>Tools I use and keep learning, shaped by the work above.</p></div></div><div className="stack-list">{stack.map(group => <div className="stack-row" key={group.label}><h3>{group.label}</h3><div className="stack-items">{group.items.map(item => <span key={item} className="stack-item"><TechIcon name={item} />{item}</span>)}</div></div>)}</div></section>

    <section className="section-block" aria-labelledby="activity-heading"><div className="section-kicker"><span>05 / ACTIVITY</span><span className="small-rule" /></div><h2 id="activity-heading" className="visually-hidden">GitHub activity</h2><ContributionGraph /></section>

    <section id="notes" className="section-block" aria-labelledby="notes-heading"><div className="section-kicker"><span>06 / ENGINEERING NOTES</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="notes-heading">Notes from the work<span className="section-period">.</span></h2><p>Short reflections on the systems I’m building.</p></div></div><div className="notes-list">{notes.map(note => <article className="note-row" key={note.slug}><Link href={`/notes/${note.slug}`}><span className="note-tag">{note.tag} · {note.date}</span><span className="note-main"><strong>{note.title}</strong><span>{note.description}</span></span><ArrowUpRight size={17} /></Link></article>)}</div></section>

    <section id="contact" className="contact-section" aria-labelledby="contact-heading"><p className="mini-label">HAVE SOMETHING IN MIND?</p><h2 id="contact-heading">Let’s talk about it<span className="section-period">.</span></h2><p>Questions, collaborations, or a good systems problem—my inbox is open.</p><a href="mailto:kumarabhijit936@gmail.com" className="contact-email">kumarabhijit936@gmail.com <ArrowUpRight size={19} /></a></section>
  </main>;
}
