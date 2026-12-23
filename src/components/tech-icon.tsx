import type { CSSProperties } from "react";
import {
  siGo, siTypescript, siPostgresql, siRedis, siDocker, siNodedotjs,
  siReact, siNextdotjs, siLinux, siGit, siNestjs,
  siMongodb, siSocketdotio, siPython, siCplusplus,
} from "simple-icons";
import { Cloud } from "lucide-react";

const icons = [
  ["Go", siGo], ["TypeScript", siTypescript], ["PostgreSQL", siPostgresql],
  ["Redis", siRedis], ["Docker", siDocker], ["Node.js", siNodedotjs],
  ["React", siReact], ["Next.js", siNextdotjs],
  ["Linux", siLinux], ["Git", siGit], ["NestJS", siNestjs],
  ["MongoDB", siMongodb], ["Socket.IO", siSocketdotio], ["Python", siPython], ["C++", siCplusplus],
] as const;

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const icon = icons.find(([label]) => label === name)?.[1];
  const isCloud = name === "AWS";
  const brand = isCloud ? "#ff9900" : icon && `#${icon.hex}`;
  const tone = brand && brand !== "#000000" ? brand : "var(--ink)";

  return (
    <span className="tech-icon" style={{ "--tech-color": tone } as CSSProperties} aria-hidden="true">
      {isCloud ? <Cloud size={size} strokeWidth={2} /> : icon ? (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d={icon.path} />
        </svg>
      ) : "↗"}
    </span>
  );
}
