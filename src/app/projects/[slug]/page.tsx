import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getMdxHtml } from "@/lib/content";

export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = projects.find(x => x.slug === slug); return { title: p?.name ?? "Project", description: p?.summary }; }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  const html = await getMdxHtml("projects", slug);
  if (!project || !html) notFound();
  return <main id="content" className="page-shell article-page"><Link className="back-link" href="/#work"><ArrowLeft size={15} /> Back to work</Link><div className="article-header"><p className="mini-label">PROJECT / {project.year} / {project.status.toUpperCase()}</p><h1>{project.name}<span className="section-period">.</span></h1><p>{project.detail}</p><div className="article-tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div></div><div className="article-body" dangerouslySetInnerHTML={{ __html: html }} /><div className="article-source"><span>Source: {project.source}</span><a href={project.repository} target="_blank" rel="noopener noreferrer">View repository <ArrowUpRight size={15} /></a></div></main>;
}
