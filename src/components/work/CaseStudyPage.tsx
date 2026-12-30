import { CaptionStudio } from "@/components/demos/CaptionStudio";
import { CoxWalkthrough, AuditWalkthrough } from "@/components/demos/WorkExperienceDemos";
import Link from "next/link";
import type { Project } from "@/content/types";
import { Container, EvidenceMetric, TechnologyList } from "@/components/ui";
import { RemeliDemo } from "@/components/demos/RemeliDemo";
import { FraudChart } from "@/components/demos/FraudChart";
import { AgentPipeline } from "./AgentPipeline";
import { MalwareWalkthrough } from "@/components/demos/MalwareWalkthrough";
import { ContactSection } from "@/components/contact/ContactSection";
export function CaseStudyPage({ project }: { project: Project }) { return <main id="main" className="case-study"><Container>
  <Link href="/#work" className="back-link" aria-label="Back to work">
    <svg aria-hidden="true" width="32" height="18" viewBox="0 0 32 18" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 9H3m5.5-5.5L3 9l5.5 5.5" />
    </svg>
  </Link>
  <header className="case-header"><p className="eyebrow">{project.category}</p><h1>{project.headline.replace("\n"," ")}</h1><p className="case-summary">{project.summary}</p><div className="case-meta"><span>{project.role}</span>{project.dates && <span>{project.dates}</span>}{project.website && <a className="case-website" href={project.website} target="_blank" rel="noopener noreferrer">Open CaptionAlign ↗</a>}</div></header><div className="case-body"><div className="case-narrative">{[["The problem",project.problem],["What I built",project.built],["The interesting part",project.challenge],["Outcome & evidence",project.outcome]].filter(([title]) => project.slug !== "norfolk-southern" || title !== "The interesting part").map(([title,text],i) => <section className="story-section" key={title}><span className="eyebrow">0{i+1}</span><h2>{title}</h2><p>{text}</p></section>)}<section className="story-section"><span className="eyebrow">{project.slug === "norfolk-southern" ? "04" : "05"}</span><h2>Built with</h2><TechnologyList items={project.technologies}/></section></div><aside className="case-sidebar">{project.slug === "captionalign" ? <CaptionStudio detailed /> : project.slug === "remeli" ? <RemeliDemo/> : project.slug === "agentic-migration" ? <AgentPipeline/> : project.slug === "fraud-detection" ? <FraudChart/> : project.slug === "cox-automotive" ? <CoxWalkthrough/> : project.slug === "norfolk-southern" ? <AuditWalkthrough/> : <MalwareWalkthrough/>}<div className="case-metrics">{project.metrics.map(metric => <EvidenceMetric key={metric.label} {...metric}/>)}</div></aside></div></Container><ContactSection/></main>; }
