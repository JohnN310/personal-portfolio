import { CoxWalkthrough, AuditWalkthrough } from "@/components/demos/WorkExperienceDemos";
import { Hero } from "@/components/hero/Hero";
import { Container } from "@/components/ui";
import { ProjectFeature } from "@/components/work/ProjectFeature";
import { RemeliDiagram } from "@/components/work/RemeliDiagram";
import { AgentPipeline } from "@/components/work/AgentPipeline";
import { ResearchSection } from "@/components/research/ResearchSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { LeadershipSection } from "@/components/leadership/LeadershipSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { projects } from "@/content/projects";
import { CaptionStudio } from "@/components/demos/CaptionStudio";

const previews = {
  captionalign: <CaptionStudio />,
  remeli: <RemeliDiagram />,
  "agentic-migration": <AgentPipeline compact />,
  "cox-automotive": <CoxWalkthrough />,
  "norfolk-southern": <AuditWalkthrough />,
};

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <section id="work" className="work-section section-space" aria-label="Selected projects">
        <Container>
          {projects.filter(p => p.slug in previews).map((project, index) => (
            <ProjectFeature key={project.slug} project={project} reverse={index % 2 === 1}>
              {previews[project.slug as keyof typeof previews]}
            </ProjectFeature>
          ))}
        </Container>
      </section>
      <ResearchSection />
      <ExperienceTimeline />
      <LeadershipSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
