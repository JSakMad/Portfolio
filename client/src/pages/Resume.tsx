/** Blue Hour Systems résumé: structured, editorial, and consistent with the portfolio's midnight field. */
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { assetPath } from "@/lib/assets";

const resumePdf = assetPath("joshua-sakolsky-madaras-resume_e1626b92.pdf");

const experience = [
  {
    organization: "University of Pittsburgh",
    location: "Pittsburgh, PA",
    role: "Teaching Assistant & Peer Tutor",
    period: "Aug 2025 — Present",
    bullets: [
      "Served as a Teaching Assistant for Systems Software and Computer Organization & Assembly Language, hosting five weekly office hours and leading recitations for 56 students.",
      "Tutor students in Systems Software, Computer Organization & Assembly Language, and Data Structures & Algorithms I and II for six hours weekly.",
    ],
  },
  {
    organization: "BNY",
    location: "Pittsburgh, PA",
    role: "Enterprise Transformation Hub Intern",
    period: "Jun 2026 — Aug 2026",
    bullets: [
      "Built and shipped a React, HTML/CSS, and JavaScript training webpage to BNY internal infrastructure using GitHub Copilot and Figma, scaling onboarding resources to 250+ ETH employees.",
      "Delivered an average of 16 story points per sprint across four two-week Agile sprints, partnering with engineers, agile coaches, and designers to close feature tickets on schedule.",
      "Earned BNY’s Level 3 AI Pioneer certification by independently designing and building an enterprise-grade AI agent to automate an internal workflow.",
    ],
  },
  {
    organization: "East End Cooperative Ministry",
    location: "Pittsburgh, PA",
    role: "Software Engineering Intern",
    period: "Sep 2024 — Dec 2024",
    bullets: [
      "Administered the Raiser’s Edge CRM database and automated three manual tasks with scripts, including an 11-year dataset audit and donor data entry, cutting report processing time by approximately 30 minutes per report.",
    ],
  },
  {
    organization: "University of Pittsburgh",
    location: "Pittsburgh, PA",
    role: "Undergraduate Data Analytics Research Intern",
    period: "Aug 2023 — May 2024",
    bullets: [
      "Analyzed all 50 states’ housing markets and 1,700+ ZIP codes, managing a 30,000+ record dataset through a five-step normalization process to identify COVID-19-driven home-price surges for investment and risk analysis.",
      "Presented research findings at the 2024 SPACE Presentation to 200+ students and faculty.",
    ],
  },
];

export default function Resume() {
  return (
    <main className="resume-page">
      <header className="resume-nav">
        <a className="resume-wordmark" href="#/" aria-label="Return to portfolio"><img src={assetPath("jsm-signal-mark_1ccd833a.webp")} alt="JSM signal mark" /><span>JSM <i>/</i> RESUME</span></a>
        <div><a href="#/">Portfolio <ArrowUpRight size={14} /></a><a className="resume-download" href={resumePdf} target="_blank" rel="noreferrer"><Download size={14} /> PDF</a></div>
      </header>

      <section className="resume-hero">
        <p>JOSHUA SAKOLSKY-MADARAS / PITTSBURGH, PENNSYLVANIA</p>
        <h1>Resume<br /><em>and record.</em></h1>
        <div className="resume-contact-row">
          <a href="tel:+14122188628"><Phone size={15} /> 412-218-8628</a>
          <a href="mailto:JSakMad7@gmail.com"><Mail size={15} /> JSakMad7@gmail.com</a>
          <a href="https://www.linkedin.com/in/JSakMad" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
          <a href="https://github.com/JSakMad" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
        </div>
      </section>

      <section className="resume-body">
        <div className="resume-section resume-education">
          <div className="resume-section-label">01 / Education</div>
          <div className="resume-section-content">
            <article className="education-item"><div><h2>University of Pittsburgh</h2><p>School of Computing and Information · Pittsburgh, PA</p></div><div className="education-meta"><strong>B.S. Computer Science</strong><span>Expected May 2028 · GPA 3.97/4.00</span></div></article>
            <article className="education-item"><div><h2>University of Pittsburgh</h2><p>School of Business · Pittsburgh, PA</p></div><div className="education-meta"><strong>B.S. Business Administration, Finance</strong><span>Expected May 2028 · GPA 4.00/4.00</span></div></article>
          </div>
        </div>

        <div className="resume-section">
          <div className="resume-section-label">02 / Experience</div>
          <div className="resume-section-content experience-list">
            {experience.map((item) => <article className="resume-role" key={`${item.organization}-${item.role}`}><header><div><h2>{item.role}</h2><p>{item.organization} · {item.location}</p></div><time>{item.period}</time></header><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>)}
          </div>
        </div>

        <div className="resume-section">
          <div className="resume-section-label">03 / Leadership</div>
          <div className="resume-section-content"><article className="resume-role"><header><div><h2>Co-Captain, University of Pittsburgh Valorant Team</h2><p>University of Pittsburgh · Pittsburgh, PA</p></div><time>Aug 2023 — Present</time></header><ul><li>Coordinate 8+ hours of weekly strategy planning and practice for a five-person team; ranked top 200 in the U.S. and led back-to-back playoff appearances in 2023 and 2024 within a 30+ team collegiate conference.</li></ul></article></div>
        </div>

        <div className="resume-section">
          <div className="resume-section-label">04 / Project</div>
          <div className="resume-section-content"><article className="resume-role"><header><div><h2>Fundal</h2><p>Full-stack financial assistant</p></div><time>Next.js · TypeScript · Supabase</time></header><ul><li>Architected and deployed a full-stack financial assistant with secure authentication and real-time chat syncing using Next.js, TypeScript, and Supabase (PostgreSQL).</li><li>Integrated Together AI’s Llama model with Yahoo Finance and Alpha Vantage APIs for real-time stock lookups and AI-generated financial insights; deployed on Vercel.</li></ul></article></div>
        </div>

        <div className="resume-section resume-skills">
          <div className="resume-section-label">05 / Skills</div>
          <div className="resume-section-content"><p>Python (pandas, NumPy, Matplotlib), SQL, Java, JavaScript, Node.js, React, MongoDB, CRM Database Management, Git, GitLab, GitHub Copilot, Claude, Cursor, Data Visualization, Financial Modeling, and AWS.</p></div>
        </div>
      </section>
      <footer className="resume-footer"><span>JSM / 2026</span><a href={resumePdf} target="_blank" rel="noreferrer">Download original PDF <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
