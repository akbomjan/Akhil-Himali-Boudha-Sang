import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Content } from "v0-cms/react";
import { getAcademyContent } from "@/lib/academy";

export async function BuddhaAcademyPageContent() {
  const academy = await getAcademyContent();

  return (
    <main id="main-content" className="academy-page">
      <header className="page-intro page-shell">
        <div className="page-intro-inner">
          <p className="section-kicker font-mono">BUDDHA ACADEMY</p>
          <h1 className="font-serif text-balance">{academy.title}</h1>
          <p className="page-intro-subtitle font-serif text-balance">{academy.subtitle}</p>
        </div>
      </header>

      <section className="feature-section academy-about" aria-labelledby="academy-about-title">
        <div className="page-shell feature-grid">
          <div className="feature-copy">
            <p className="section-kicker font-mono">ABOUT THE ACADEMY</p>
            <h2 id="academy-about-title" className="font-serif text-balance">About the Academy</h2>
            <Content markdown={academy.about} className="page-prose" />
          </div>
          <div className="feature-image-wrap">
            <Image
              src="/images/buddha-academy-school-courtyard.png"
              alt="Illustrative school courtyard scene: a teacher helping students study together at a Himalayan school."
              fill
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="academy-philosophy section-pad" aria-labelledby="academy-philosophy-title">
        <div className="page-shell split-inner">
          <div className="split-heading">
            <p className="section-kicker font-mono">OUR EDUCATIONAL PHILOSOPHY</p>
            <h2 id="academy-philosophy-title" className="font-serif text-balance">{academy.philosophyHeading}</h2>
          </div>
          <Content markdown={academy.philosophyBody} className="page-prose academy-philosophy-prose" />
        </div>
      </section>

      <section className="guiding-section section-pad" aria-labelledby="academy-commitment-title">
        <div className="page-shell guiding-inner">
          <div>
            <p className="section-kicker font-mono">OUR COMMITMENT TO CHILDREN</p>
            <h2 id="academy-commitment-title" className="font-serif text-balance">{academy.commitmentHeading}</h2>
          </div>
          <Content markdown={academy.commitmentBody} className="guiding-prose" />
        </div>
      </section>

      <section className="academy-values section-pad" aria-labelledby="academy-values-title">
        <div className="page-shell split-inner">
          <div className="split-heading">
            <p className="section-kicker font-mono">EDUCATION AND BUDDHIST VALUES</p>
            <h2 id="academy-values-title" className="font-serif text-balance">{academy.valuesHeading}</h2>
          </div>
          <Content markdown={academy.valuesBody} className="page-prose" />
        </div>
      </section>

      <section className="academy-visit section-pad" aria-labelledby="academy-visit-title">
        <div className="page-shell academy-visit-inner">
          <p className="section-kicker font-mono">VISIT AND LEARN MORE</p>
          <h2 id="academy-visit-title" className="font-serif text-balance">{academy.visitHeading}</h2>
          <span
            className="button button-gold academy-pending-link"
            data-future-url={academy.futureWebsite}
          >
            {academy.visitButtonLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </span>
          <p className="academy-visit-note">{academy.visitLinkNote}</p>
        </div>
      </section>
    </main>
  );
}
