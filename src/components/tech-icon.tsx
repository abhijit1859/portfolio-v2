import {
  siGo, siTypescript, siPostgresql, siRedis, siDocker, siNodedotjs,
  siReact, siNextdotjs, siLinux, siGit, siNestjs,
  siMongodb, siSocketdotio, siPython,
} from "simple-icons";
import { Cloud } from "lucide-react";

const icons = [
  ["Go", siGo], ["TypeScript", siTypescript], ["PostgreSQL", siPostgresql],
  ["Redis", siRedis], ["Docker", siDocker], ["Node.js", siNodedotjs],
  ["React", siReact], ["Next.js", siNextdotjs],
  ["Linux", siLinux], ["Git", siGit], ["NestJS", siNestjs],
  ["MongoDB", siMongodb], ["Socket.IO", siSocketdotio], ["Python", siPython],
] as const;

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  if (name === "AWS") return <Cloud size={size} strokeWidth={1.8} aria-hidden="true" />;
  const match = icons.find(([label]) => label === name);
  if (!match) return <span className="tech-glyph" aria-hidden="true">↗</span>;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={match[1].path} /></svg>;
}
