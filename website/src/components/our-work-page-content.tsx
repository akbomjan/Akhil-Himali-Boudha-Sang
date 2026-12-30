import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  HeartPulse,
  Landmark,
} from "lucide-react";
import { Content } from "v0-cms/react";
import { getWorkContent } from "@/lib/work";

export async function OurWorkPageContent() {
  const work = await getWorkContent();

  const areas = [
    {
      id: "education",
      kicker: work.educationKicker,
      heading: work.educationHeading,
      body: work.educationBody,
      icon: BookOpen,
    },
    {
      id: "healthcare",
      kicker: work.healthcareKicker,
      heading: work.healthcareHeading,
      body: work.healthcareBody,
      icon: HeartPulse,
    },
    {
      id: "heritage-culture",
      kicker: work.heritageKicker,
      heading: work.heritageHeading,
      body: work.heritageBody,
      icon: Landmark,
    },
    {
      id: "humanitarian",
      kicker: work.humanitarianKicker,
      heading: work.humanitarianHeading,
      body: work.humanitarianBody,
      icon: HeartHandshake,
    },
  ];

  return (
    <main id="main-content" className="work-page">
      <header className="page-intro page-shell">
        <div className="page-intro-inner">
          <p className="section-kicker font-mono">OUR WORK</p>
          <h1 className="font-serif text-balance">{work.title}</h1>
          <Content markdown={work.intro} className="page-intro-lead" />
        </div>
      </header>

      <div className="work-areas">
        {areas.map((area, index) => {
          const Icon = area.icon;

          return (
            <section
              id={area.id}
              key={area.id}
              className={`work-area${index % 2 === 1 ? " work-area-alt" : ""}`}
              aria-labelledby={`${area.id}-title`}
            >
              <div className="page-shell work-area-grid">
                <div className="work-area-heading">
                  <span className="work-area-icon">
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="work-area-tag font-mono">
                    Area {String(index + 1).padStart(2, "0")} · {area.kicker}
                  </p>
                  <h2 id={`${area.id}-title`} className="font-serif text-balance">{area.heading}</h2>
                </div>
                <Content markdown={area.body} className="work-area-body" />
              </div>
            </section>
          );
        })}
      </div>

      <section className="guiding-section section-pad" aria-labelledby="work-closing-title">
        <div className="page-shell guiding-inner">
          <div>
            <p className="section-kicker font-mono">ONE COMMITMENT</p>
            <h2 id="work-closing-title" className="font-serif text-balance">{work.closingHeading}</h2>
          </div>
          <div>
            <Content markdown={work.closingBody} className="guiding-prose" />
            <Link className="button button-gold section-action" href="/get-involved">
              Get Involved <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
