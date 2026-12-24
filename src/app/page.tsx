import { ProjectPreview } from "@/components/project-preview";
import { SakuraPostcard } from "@/components/sakura-postcard";
import { RailwayBanner } from "@/components/railway-banner";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, ChevronDown, Database, PanelsTopLeft, Github, Linkedin, Mail, Trophy } from "lucide-react";
import { ContributionGraph } from "@/components/contribution-graph";
import { ToolPin } from "@/components/tool-pin";
import { TechIcon } from "@/components/tech-icon";
import { notes, projects } from "@/data/projects";

const stack = [
  { label: "Languages", icon: Braces, items: ["Go", "TypeScript", "Python", "C++"] },
  { label: "Backend & data", icon: Database, items: ["Node.js", "PostgreSQL", "Redis", "MongoDB", "NestJS", "Socket.IO"] },
  { label: "Tools & interface", icon: PanelsTopLeft, items: ["Docker", "AWS", "Linux", "Git", "React", "Next.js"] },
];

export default function Home() {
  return <main id="content" className="page-shell">
    <section className="intro profile-panel" aria-labelledby="intro-heading">
      <RailwayBanner />
      <div className="profile-body">
      <div className="profile-heading">
        <div>
          <h1 id="intro-heading">Abhijit Kumar<span className="name-period">.</span></h1>
          <p className="profile-bio">I build backend systems in Go and TypeScript.</p>
          <Link className="profile-role" href="/experience">SDE Intern at <strong>Medhwan (Prajwal)</strong><ArrowUpRight size={12} aria-hidden="true" /></Link>
        </div>
        <a className="portrait-link" href="https://github.com/abhijit1859" target="_blank" rel="noopener noreferrer" aria-label="Abhijit Kumar on GitHub" title="View my GitHub profile">
          <Image className="avatar" src="https://avatars.githubusercontent.com/u/172739183?v=4&s=256" alt="" width={94} height={94} priority unoptimized />
        </a>
      </div>
      <div className="profile-actions">
        <a className="profile-resume" href="/abhijit-kumar-resume.pdf" download><ArrowDownToLine size={15} /> Résumé</a>
        <a href="mailto:kumarabhijit936@gmail.com"><Mail size={16} /> Email me</a>
        <div className="profile-social">
          <a href="https://github.com/abhijit1859" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/abhijit-kumar-b10080318/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn"><Linkedin size={17} /></a>
        </div>
      </div>
      </div>
      <p className="profile-award"><Trophy size={16} /><span><strong>1st place · DevFusion</strong><span className="award-context">IIT Bombay · 650+ participants</span></span></p>
    </section>

    <section className="section-block currently" aria-labelledby="current-heading"><div className="section-kicker"><span>01 / RIGHT NOW</span><span className="small-rule" /></div><div className="current-grid"><div><p className="mini-label muted-label">CURRENTLY BUILDING</p><h2 id="current-heading">Murphy<span className="section-period">.</span></h2><p className="current-caption">An AI agent harness, written in Go.</p></div><div><p>I built a Go CLI that <strong>asks before reading files</strong>, keeps conversation context, and delegates independent questions to subagents.</p><div className="current-actions"><Link href="/projects/murphy" className="text-link">Read the case study <ArrowRight size={15} /></Link><a href="https://github.com/abhijit1859/Murphy" target="_blank" rel="noopener noreferrer" className="muted-link">Source ↗</a></div></div></div><div className="current-flow" aria-label="Murphy's current agent flow"><span>01 <strong>agent loop</strong></span><span>02 <strong>tool approval</strong></span><span>03 <strong>delegated work</strong></span></div></section>

    <section id="work" className="section-block" aria-labelledby="work-heading"><div className="section-kicker"><span>02 / SELECTED WORK</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="work-heading">Things I’ve built<span className="section-period">.</span></h2><p>How I handle overloaded queues, concurrent workers, and dropped connections.</p></div><a className="section-side-link" href="https://github.com/abhijit1859?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="All GitHub repositories">All repositories <ArrowUpRight size={14} /></a></div>
      <div className="project-list">
        {projects.filter(project => project.slug !== "murphy").map(project => (
          <div key={project.slug} className={project.slug === "iskribble" ? "game-project" : undefined}>
            <Link href={`/projects/${project.slug}`} className="project-row" data-project={project.slug}>
              <ProjectPreview slug={project.slug} />
              <div className="project-content">
                <div className="project-title-line"><h3>{project.name}</h3><ArrowUpRight size={16} aria-hidden="true" /></div>
                <p>{project.summary}</p>
                <div className="project-meta"><span>{project.technologies.join(" · ")}</span><span>{project.status} · {project.year}</span></div>
              </div>
            </Link>
            {project.slug === "iskribble" && (
              <a className="game-play inline-link" href="https://is-kribble.vercel.app/" target="_blank" rel="noopener noreferrer">
                Play isKribble <ArrowUpRight size={14} aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>

    <section id="about" className="section-block" aria-labelledby="about-heading"><div className="section-kicker"><span>03 / ABOUT</span><span className="small-rule" /></div><div className="about-layout"><div><h2 id="about-heading">Curious about<br />how systems work<span className="section-period">.</span></h2><SakuraPostcard /></div><div className="about-copy"><p>I like finding out what happens when the queue fills, the socket drops, or two workers try to claim the same job. Those questions shape the projects I build.</p><p>At IIIT Bhagalpur, I mentor students on technical projects as Technical Lead at Unnati Welfare Society. I also earned the <strong>Best AI Implementation Award</strong> at the IIIT Ranchi Hackathon.</p></div></div></section>

    <section className="section-block" aria-labelledby="stack-heading"><div className="section-kicker"><span>04 / TOOLBOX</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="stack-heading">A working set<span className="section-period">.</span></h2><p>Tools I use and keep learning, shaped by the work above.</p></div></div>
      <div className="tool-cabinet">
        {stack.map(({ label, icon: Icon, items }) => (
          <details className="tool-drawer" key={label} open>
            <summary>
              <span className="drawer-label"><Icon size={15} aria-hidden="true" />{label}</span>
              <span className="drawer-pull" aria-hidden="true" />
              <ChevronDown className="drawer-chevron" size={15} aria-hidden="true" />
            </summary>
            <ul className="tool-tray">
              {items.map(item => <li key={item}><ToolPin name={item}><TechIcon name={item} /></ToolPin></li>)}
            </ul>
          </details>
        ))}
      </div>
    </section>

    <section id="activity" className="section-block" aria-labelledby="activity-heading"><div className="section-kicker"><span>05 / ACTIVITY</span><span className="small-rule" /></div><ContributionGraph /></section>

    <section id="notes" className="section-block" aria-labelledby="notes-heading"><div className="section-kicker"><span>06 / ENGINEERING NOTES</span><span className="small-rule" /></div><div className="section-heading-row"><div><h2 id="notes-heading">Notes from the work<span className="section-period">.</span></h2><p>Short reflections on the systems I’m building.</p></div></div><div className="notes-list">{notes.map(note => <article className="note-row" key={note.slug}><Link href={`/notes/${note.slug}`}><span className="note-tag">{note.tag} · {note.date}</span><span className="note-main"><strong>{note.title}</strong><span>{note.description}</span></span><ArrowUpRight size={17} /></Link></article>)}</div></section>

    <section id="contact" className="contact-section" aria-labelledby="contact-heading"><p className="mini-label">HAVE SOMETHING IN MIND?</p><h2 id="contact-heading">Let’s talk about it<span className="section-period">.</span></h2><p>Questions, collaborations, or a good systems problem—my inbox is open.</p><a href="mailto:kumarabhijit936@gmail.com" className="contact-email">kumarabhijit936@gmail.com <ArrowUpRight size={19} /></a></section>
  </main>;
}
