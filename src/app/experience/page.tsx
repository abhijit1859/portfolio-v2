import { ArrowDownToLine, Cloud, Radio } from "lucide-react";

export const metadata = { title: "Experience" };

const experience = [
  {
    company: "Medhwan (Prajwal)",
    role: "SDE Intern · Remote",
    dates: "Oct 2026 – Present",
    icon: Cloud,
    work: [
      ["REST APIs", "I build endpoints that apply business rules to incoming requests."],
      ["AWS", "I configure runtime environments and deploy backend services."],
    ],
  },
  {
    company: "Turiyum Creation",
    role: "Backend Development Intern",
    dates: "May – Jul 2026",
    icon: Radio,
    work: [
      ["Voice & chat", "I built NestJS APIs for an AI voice pipeline and a chatbot."],
      ["Retrieval & caching", "I grounded chatbot replies in retrieved context and cached responses in Redis for repeat questions."],
    ],
  },
];

export default function ExperiencePage() {
  return (
    <main id="content" className="page-shell experience-page">
      <header className="experience-header">
        <h1>Experience<span className="section-period">.</span></h1>
        <a href="/abhijit-kumar-resume.pdf" download><ArrowDownToLine size={15} /> Résumé</a>
      </header>
      <ol className="experience-timeline" aria-label="Work history, most recent first">
        {experience.map(({ company, role, dates, icon: Icon, work }) => (
          <li key={company}>
            <span className="experience-marker" aria-hidden="true"><Icon size={18} /></span>
            <article>
              <p className="experience-dates">{dates}</p>
              <h2>{company}</h2>
              <p className="experience-role">{role}</p>
              <dl>{work.map(([label, description]) => (
                <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
              ))}</dl>
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}
