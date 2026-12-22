export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  detail: string;
  status: string;
  year: string;
  technologies: string[];
  repository: string;
  source: string;
};

export const projects: Project[] = [
  {
    slug: "murphy",
    name: "Murphy",
    eyebrow: "AI agent harness · Go",
    summary: "A terminal agent that keeps context, asks before reading files, and delegates independent questions.",
    detail: "A small Go CLI exploring the seams of an agent loop: model calls, tool approval, bounded steps, conversation compaction, and subagents.",
    status: "In development",
    year: "2026",
    technologies: ["Go", "Gemini API", "CLI"],
    repository: "https://github.com/abhijit1859/Murphy",
    source: "Murphy repository README",
  },
  {
    slug: "dispatch",
    name: "Dispatch",
    eyebrow: "Background jobs · Go",
    summary: "A bounded worker pool and HTTP API for asynchronous jobs, with explicit overload handling.",
    detail: "A single-process prototype with goroutines, channels, an executor registry, in-memory task state, and 503 backpressure when the queue is full.",
    status: "Prototype",
    year: "2026",
    technologies: ["Go", "net/http", "Concurrency"],
    repository: "https://github.com/abhijit1859/Dispatch-Distributed-Job-Execution-Engine",
    source: "Dispatch repository README",
  },
  {
    slug: "job-platform",
    name: "Distributed Job Platform",
    eyebrow: "Queue architecture · TypeScript",
    summary: "An HTTP job engine with PostgreSQL locking, worker roles, retry paths, and SSRF checks.",
    detail: "The repository documents a database-backed queue using SELECT FOR UPDATE SKIP LOCKED, an API and worker process model, and a scheduler still in progress.",
    status: "In development",
    year: "2026",
    technologies: ["TypeScript", "PostgreSQL", "Prisma", "Docker"],
    repository: "https://github.com/abhijit1859/Distributed-Job-Processing-Platform",
    source: "Distributed Job Processing Platform repository README",
  },
  {
    slug: "iskribble",
    name: "isKribble",
    eyebrow: "Real-time systems · Node.js",
    summary: "A multiplayer drawing game with room state, reconnectable sessions, and server-owned timers.",
    detail: "Socket.IO carries drawings and guesses, Redis persists room state, and session IDs let returning players keep their place and scores.",
    status: "Project",
    year: "2026",
    technologies: ["Node.js", "Socket.IO", "Redis"],
    repository: "https://github.com/abhijit1859/isKribble",
    source: "isKribble repository README and latest resume",
  },
];

export const notes = [
  { slug: "on-backpressure", title: "When the queue is full", description: "Why Dispatch returns a clear 503 instead of pretending every job can be accepted.", tag: "Systems", date: "2026" },
  { slug: "reconnecting-realtime-sessions", title: "A reconnecting game session", description: "Separating a player's stable identity from an ephemeral socket connection.", tag: "Realtime", date: "2026" },
];
