import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    repo: "Clinical-RAG",
    title: "clinical RAG",
    description: "finds similar cases among 30,000 clinical notes and uses them to generate a response to a patient’s complaint.",
  },
  {
    repo: "Automated_Short_Answer_Grading",
    title: "automated short answer grading",
    description: "compares two ways to grade short answers by measuring how closely their meaning matches a reference answer.",
  },
  {
    repo: "tailortex",
    title: "TailorTeX",
    description: "suggests edits to tailor a LaTeX resume to a job description. you can review each change and preview the PDF with the original formatting.",
  },
  {
    repo: "State-Level-CPI-Rural-Urban-February-2024",
    title: "rural and urban consumer prices",
    description: "compares rural and urban consumer price indices by state for February 2024.",
  },
  {
    repo: "Sahaayi",
    title: "Sahaayi",
    description: "makes learning materials more accessible by converting text and YouTube transcripts into Braille.",
  },
  {
    repo: "Internship-Tracker-using-n8n-",
    title: "internship tracker with n8n",
    description: "uses Gemini to extract internship details from Telegram messages and logs them in Google Sheets through a self-hosted n8n workflow.",
  },
];

export function Projects() {
  return (
    <section className="mt-24 md:mt-32" aria-labelledby="projects">
      <h2 id="projects" className="mb-6 font-mono text-lg font-semibold uppercase tracking-widest text-muted-foreground">
        pinned projects
      </h2>
      <div className="divide-y divide-border border-y border-border">
        {projects.map(({ repo, title, description }) => (
          <details key={repo} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-8 [&::-webkit-details-marker]:hidden">
              <span className="text-lg md:text-xl leading-relaxed opacity-80 font-dm">{title}</span>
              <span aria-hidden="true" className="relative grid size-6 shrink-0 place-items-center rounded-full border border-border">
                <span className="absolute h-px w-3 bg-current" />
                <span className="absolute h-3 w-px bg-current group-open:hidden" />
              </span>
            </summary>
            <div className="pb-6 pr-8">
              <p className="text-lg md:text-xl leading-relaxed opacity-80 font-dm">{description}</p>
              <a
                href={`https://github.com/Lanaanvar/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 font-mono text-sm transition-colors hover:text-cinnamon dark:hover:text-muted-teal"
              >
                view on github<span className="sr-only"> for {title}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
