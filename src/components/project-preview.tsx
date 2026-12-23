import Image from "next/image";
import { Mail, Ticket } from "lucide-react";

const illustrations: Record<string, string> = {
  dispatch: "A Go gopher dispatches job envelopes at a cherry-blossom railway station.",
  "job-platform": "A blue elephant supervises two mechanical workers claiming separate task slips.",
  iskribble: "A kitsune paints a calligraphy stroke as two players’ cursors gather on the paper.",
};

export function ProjectPreview({ slug }: { slug: string }) {
  const description = illustrations[slug];
  if (!description) return null;

  return (
    <span className="project-art">
      <Image src={`/projects/${slug}.webp`} alt={description} width={440} height={440}
        sizes="(max-width: 520px) 92px, 168px" />
      <span className="project-scene-motion" aria-hidden="true">
        {slug === "dispatch" && <Mail className="dispatch-letter" />}
        {slug === "job-platform" && <>
          <Ticket className="worker-slip worker-slip-left" />
          <Ticket className="worker-slip worker-slip-right" />
        </>}
        {slug === "iskribble" && <svg viewBox="0 0 100 100" className="brush-flourish">
          <path d="M48 74 Q37 86 57 80 T81 83" pathLength="1" />
        </svg>}
      </span>
    </span>
  );
}
