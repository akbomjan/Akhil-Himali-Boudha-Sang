import {
  BookOpen,
  ClipboardList,
  HeartHandshake,
  HeartPulse,
  Landmark,
} from "lucide-react";
import { Content } from "v0-cms/react";
import { getImpactContent } from "@/lib/impact";

export async function OurImpactPageContent() {
  const impact = await getImpactContent();

  const areas = [
    {
      id: "education",
      heading: impact.educationHeading,
      body: impact.educationBody,
      icon: BookOpen,
    },
    {
      id: "healthcare",
      heading: impact.healthcareHeading,
      body: impact.healthcareBody,
      icon: HeartPulse,
    },
    {
      id: "heritage",
      heading: impact.heritageHeading,
      body: impact.heritageBody,
      icon: Landmark,
    },
    {
      id: "humanitarian",
      heading: impact.humanitarianHeading,
      body: impact.humanitarianBody,
      icon: HeartHandshake,
    },
  ];

  return (
    <main id="main-content" className="impact-page">
      <header className="page-intro page-shell">
        <div className="page-intro-inner">
          <p className="section-kicker font-mono">OUR IMPACT</p>
          <h1 className="font-serif text-balance">{impact.title}</h1>
          <p className="page-intro-subtitle font-serif text-balance">{impact.subtitle}</p>
        </div>
      </header>

      <section className="impact-approach section-pad" aria-labelledby="impact-approach-title">
        <div className="page-shell split-inner">
          <div className="split-heading">
            <p className="section-kicker font-mono">HOW WE THINK ABOUT IMPACT</p>
            <h2 id="impact-approach-title" className="font-serif text-balance">{impact.approachHeading}</h2>
          </div>
          <Content markdown={impact.approachBody} className="page-prose" />
        </div>
      </section>

      <section className="impact-areas section-pad" aria-label="Areas of impact">
        <div className="page-shell">
          <div className="impact-card-grid">
            {areas.map((area) => {
              const Icon = area.icon;

              return (
                <article className="impact-card" id={area.id} key={area.id}>
                  <span className="impact-card-icon">
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h2 className="font-serif text-balance">{area.heading}</h2>
                  <Content markdown={area.body} className="impact-card-prose" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="impact-reporting section-pad" aria-labelledby="impact-reporting-title">
        <div className="page-shell split-inner">
          <div className="split-heading">
            <p className="section-kicker font-mono">TRANSPARENCY &amp; ACCOUNTABILITY</p>
            <h2 id="impact-reporting-title" className="font-serif text-balance">{impact.reportingHeading}</h2>
          </div>
          <div>
            <Content markdown={impact.reportingBody} className="page-prose" />
            <div className="impact-report-empty">
              <ClipboardList size={22} strokeWidth={1.5} aria-hidden="true" />
              <p>{impact.reportingEmptyMessage}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
