import Image from "next/image";
import {
  BookOpen,
  Flower2,
  HandHeart,
  HeartHandshake,
  Landmark,
  Users,
} from "lucide-react";
import { Content } from "v0-cms/react";
import { getAboutContent } from "@/lib/about";

const valueIcons = [HeartHandshake, BookOpen, Users, Flower2, HandHeart, Landmark];

function splitParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export async function AboutPageContent() {
  const about = await getAboutContent();

  return (
    <main id="main-content" className="about-page">
      <section className="about-intro page-shell" aria-labelledby="about-title">
        <div className="about-intro-copy">
          <p className="section-kicker font-mono">ABOUT THE ASSOCIATION</p>
          <h1 id="about-title" className="font-serif text-balance">{about.title}</h1>
          <p className="about-intro-lede">{about.pageIntro}</p>
          <div className="about-history rich-content">
            <h2 className="font-serif">{about.historyHeading}</h2>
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
              <p className="section-kicker font-mono">VISION</p>
              <h2 className="font-serif">Our Vision</h2>
              <p>{about.vision}</p>
            </article>
            <article className="about-value-card">
              <p className="section-kicker font-mono">MISSION</p>
              <h2 className="font-serif">Our Mission</h2>
              {splitParagraphs(about.mission).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className="values-section section-pad" aria-labelledby="values-title">
        <div className="page-shell">
          <div className="values-heading">
            <p className="section-kicker font-mono">OUR GUIDING PRINCIPLES</p>
            <h2 id="values-title" className="font-serif text-balance">{about.valuesHeading}</h2>
          </div>
          <div className="values-grid">
            {about.values.map((value, index) => {
              const Icon = valueIcons[index] ?? HeartHandshake;

              return (
                <article className="value-card" key={value.title}>
                  <span className="value-icon">
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="objectives-section section-pad" aria-labelledby="objectives-title">
        <div className="page-shell objectives-inner">
          <div className="objectives-heading">
            <p className="section-kicker font-mono">OUR COMMITMENTS</p>
            <h2 id="objectives-title" className="font-serif text-balance">{about.objectivesHeading}</h2>
          </div>
          <Content markdown={about.coreObjectives} className="about-objectives-content" />
        </div>
      </section>

      <section className="guiding-section section-pad" aria-labelledby="commitment-title">
        <div className="page-shell guiding-inner">
          <div>
            <p className="section-kicker font-mono">OUR COMMITMENT TO SOCIETY</p>
            <h2 id="commitment-title" className="font-serif text-balance">{about.commitmentHeading}</h2>
          </div>
          <Content markdown={about.commitment} className="guiding-prose" />
        </div>
      </section>
    </main>
  );
}
