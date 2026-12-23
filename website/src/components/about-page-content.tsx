import Image from "next/image";
import { Content } from "v0-cms/react";
import { getAboutContent } from "@/lib/about";

export async function AboutPageContent() {
  const about = await getAboutContent();

  return (
    <main id="main-content">
      <section className="about-intro page-shell" aria-labelledby="about-title">
        <div className="about-intro-copy">
          <p className="section-kicker font-mono">ABOUT THE ASSOCIATION</p>
          <h1 id="about-title" className="font-serif text-balance">Rooted in Buddhist wisdom. Open to all.</h1>
          <div className="about-history rich-content">
            <h2 className="font-serif">Introduction and History</h2>
            <Content markdown={about.history} className="rich-content-body" />
          </div>
        </div>
        <div className="about-intro-image">
          <Image
            src="/images/monastery-placeholder.png"
            alt="Representative Himalayan monastery architecture; not an identified Association site."
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </div>
      </section>

      <section className="about-values section-pad" aria-label="Vision and mission">
        <div className="page-shell">
          <div className="about-values-grid">
            <article className="about-value-card">
              <p className="section-kicker font-mono">OUR VISION</p>
              <h2 className="font-serif">Vision</h2>
              <p>{about.vision}</p>
            </article>
            <article className="about-value-card">
              <p className="section-kicker font-mono">OUR PURPOSE</p>
              <h2 className="font-serif">Mission</h2>
              <p>{about.mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="guiding-section section-pad" aria-labelledby="guiding-title">
        <div className="page-shell guiding-inner">
          <div>
            <p className="section-kicker font-mono">A SHARED COMMITMENT</p>
            <h2 id="guiding-title" className="font-serif">Guiding Principle</h2>
          </div>
          <p>{about.guidingPrinciple}</p>
        </div>
      </section>

      <section className="objectives-section section-pad" aria-labelledby="objectives-title">
        <div className="page-shell objectives-inner">
          <div className="objectives-heading">
            <p className="section-kicker font-mono">OUR COMMITMENTS</p>
            <h2 id="objectives-title" className="font-serif">Core Objectives</h2>
          </div>
          <Content markdown={about.coreObjectives} className="about-objectives-content" />
        </div>
      </section>

      <section className="leadership-section section-pad" aria-labelledby="leadership-title">
        <div className="page-shell leadership-inner">
          <div>
            <p className="section-kicker font-mono">THE ASSOCIATION</p>
            <h2 id="leadership-title" className="font-serif">Organization and Leadership</h2>
          </div>
          <Content markdown={about.leadership} className="rich-content-body" />
        </div>
      </section>
    </main>
  );
}
