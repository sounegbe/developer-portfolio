import type { Metadata } from "next";
import Link from "next/link";
import PrintCvButton from "@/components/print-cv-button";

export const metadata: Metadata = {
  title: "CV | Solomon Unegbe — AI Engineer",
  description: "Curriculum vitae of Solomon Unegbe, aspiring AI Engineer and Python Developer.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "CV | Solomon Unegbe — AI Engineer",
    description: "Experience, technical skills, selected software projects, and education.",
    url: "/cv",
    type: "profile",
  },
};

const skills = [
  ["Programming", "Python, JavaScript, TypeScript"],
  ["Frontend", "React, Next.js, HTML, CSS, Tailwind CSS"],
  ["Backend", "FastAPI, REST API design, request validation"],
  ["Data", "PostgreSQL, Supabase, Neon, SQLModel, CSV processing"],
  ["Tools", "Git, GitHub, Linux, Node.js"],
  ["Engineering", "Testing, debugging, error handling, input validation, security fundamentals"],
];

const projects = [
  {
    name: "NOVA Research Lab",
    stack: "Python, FastAPI, Pydantic, Pytest",
    details: "An experimental research environment that structures questions into hypotheses, predictions, experiment design, observations, comparisons, conclusions, and model updates. Implemented request validation and capability checks; the current arithmetic experiment workflow is covered by automated tests.",
    link: "https://github.com/sounegbe/NOVA",
  },
  {
    name: "Football Pulse AI Studio",
    stack: "Python, FastAPI, Web Technologies",
    details: "A football-focused research and content workspace concept for organizing research into scripts, articles, and multimedia. The project explores trusted information workflows and AI-assisted content production.",
    link: "https://github.com/sounegbe/football-pulse-AI-studio",
  },
  {
    name: "Foundation Platform",
    stack: "Python, FastAPI, SQLModel, Jinja2, Supabase, Neon",
    details: "A community-focused platform designed around member registration, programme applications and review, administrative workflows, and notifications.",
    link: "https://github.com/sounegbe/foundation-platform",
  },
  {
    name: "CleanSheet CSV Cleaner",
    stack: "Python standard library, unittest",
    details: "A lightweight CSV utility for data cleaning, duplicate detection, missing-value reporting, and malformed-row validation. Includes an automated unit-test suite.",
    link: "https://github.com/sounegbe/bulle-cleansheetcsv-cleaner1",
  },
];

export default function CvPage() {
  return (
    <main className="min-h-screen px-4 py-10 text-slate-900 sm:px-6 sm:py-16">
      <div className="cv-toolbar mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link href="/" className="font-semibold text-teal-300 hover:text-teal-200">← Back to portfolio</Link>
        <PrintCvButton />
      </div>

      <article className="mx-auto max-w-4xl bg-white px-7 py-9 shadow-2xl shadow-black/20 sm:px-12 sm:py-12 print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b-2 border-teal-600 pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal-700">Curriculum Vitae</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Solomon Unegbe</h1>
          <p className="mt-2 text-lg font-semibold text-slate-700">AI Engineer | Python Developer | Software Engineering Intern</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
            <span>Nigeria</span>
            <a href="tel:08083176849">08083176849</a>
            <a href="mailto:unegbesolomon9991@gmail.com">unegbesolomon9991@gmail.com</a>
            <a href="https://github.com/sounegbe">github.com/sounegbe</a>
          </div>
        </header>

        <section className="mt-7">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">Professional Profile</h2>
          <p className="mt-3 text-[0.94rem] leading-7 text-slate-700">
            Aspiring AI Engineer and software developer focused on building practical applications, backend services, and research-driven tools. Hands-on experience developing Python projects, REST APIs, web applications, data-processing utilities, and automated tests. Interested in solving real problems through careful experimentation, reliable software, and continuous learning. Seeking an internship opportunity to contribute to a development team and grow through practical engineering work.
          </p>
        </section>

        <section className="mt-7">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">Technical Skills</h2>
          <div className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {skills.map(([label, value]) => (
              <p key={label} className="text-sm leading-6 text-slate-700"><strong className="text-slate-900">{label}: </strong>{value}</p>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">Selected Projects</h2>
          <div className="mt-3 space-y-5">
            {projects.map((project) => (
              <article key={project.name} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="font-bold text-slate-900">{project.name}</h3>
                  <span className="text-xs font-medium text-slate-500">{project.stack}</span>
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-700">{project.details}</p>
                <a className="mt-1 inline-block text-xs font-semibold text-teal-800 underline" href={project.link}>{project.link.replace("https://", "")}</a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7 break-inside-avoid">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">Education</h2>
          <h3 className="mt-3 font-bold text-slate-900">Delta State School of Marine Technology</h3>
          <p className="text-sm text-slate-700">Burutu, Delta State, Nigeria</p>
          <p className="mt-1 text-sm text-slate-700">Programme: Electrical/Electronic Engineering</p>
          <p className="mt-2 text-sm font-extrabold text-amber-800">Academic Result: AWAITING RESULT</p>
          <p className="mt-1 text-xs text-slate-500">Final academic result is pending.</p>
        </section>

        <section className="mt-7 break-inside-avoid">
          <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-teal-800">Career Interests</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">Artificial intelligence and machine learning, Python development, backend and API engineering, data processing, automation, and practical technology solutions.</p>
        </section>

        <footer className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-500">
          Portfolio: developer-portfolio-nine-swart-22.vercel.app
        </footer>
      </article>
    </main>
  );
}
