import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { notes } from "@/data/projects";
import { getMdxHtml } from "@/lib/content";

export function generateStaticParams() { return notes.map(n => ({ slug: n.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const n = notes.find(x => x.slug === slug); return { title: n?.title ?? "Note", description: n?.description }; }

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = notes.find(n => n.slug === slug);
  const html = await getMdxHtml("notes", slug);
  if (!note || !html) notFound();
  return <main id="content" className="page-shell article-page"><Link className="back-link" href="/#notes"><ArrowLeft size={15} /> Back to notes</Link><div className="article-header"><p className="mini-label">ENGINEERING NOTE / {note.tag.toUpperCase()}</p><h1>{note.title}<span className="section-period">.</span></h1><p>{note.description}</p></div><div className="article-body" dangerouslySetInnerHTML={{ __html: html }} /></main>;
}
