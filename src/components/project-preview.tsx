import { Cpu, Database, Pencil } from "lucide-react";

const projectIcons = {
  dispatch: Cpu,
  "job-platform": Database,
  iskribble: Pencil,
};

export function ProjectPreview({ slug }: { slug: string }) {
  const Icon = projectIcons[slug as keyof typeof projectIcons];
  return Icon ? <span className={`project-mark mark-${slug}`} aria-hidden="true"><Icon size={17} strokeWidth={1.6} /></span> : null;
}
