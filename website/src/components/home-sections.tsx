import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  HeartPulse,
  Landmark,
} from "lucide-react";
import { getAcademyContent } from "@/lib/academy";
import { getPublishedNews } from "@/lib/news";

const pillars = [
  {
    title: "Education & Child Welfare",
    description: "Creating space for learning, care, and the confidence to shape a brighter future.",
    icon: BookOpen,
  },
  {
    title: "Buddhist Heritage & Preservation",
    description: "Honouring the traditions, places, and teachings that connect generations.",
    icon: Landmark,
  },
  {
    title: "Healthcare & Medical Services",
    description: "Supporting wellbeing through compassionate care and community health.",
    icon: HeartPulse,
  },
  {
    title: "Humanitarian & Community Development",
    description: "Working alongside communities with dignity, solidarity, and respect.",
    icon: HeartHandshake,
  },
];

function SectionKicker({ children }: { children: React.ReactNode }) {
  return <p className="section-kicker font-mono">{children}</p>;
}

export function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-media">
        <Image
          className="hero-image"
          src="/images/hero-himalayan-village.png"
          alt="A traditional Himalayan Buddhist monastery with gilded roofs surrounded by stone village houses, terraced green hillsides and distant snow-capped peaks."
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-content page-shell">
        <SectionKicker>ALL NEPAL HIMALAYAN BUDDHIST ASSOCIATION</SectionKicker>
        <h1 id="hero-title" className="font-serif text-balance">Compassion Beyond Boundaries.</h1>
        <p className="hero-supporting">Preserving Buddhist heritage and creating opportunities for education, healthcare and a better life for every Nepali.</p>
        <div className="hero-actions">
          <Link className="button button-gold" href="/#work">Explore Our Work <ArrowDown size={16} aria-hidden="true" /></Link>
          <Link className="button button-outline" href="/about">About Us <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function IntroductionSection() {
  return (
    <section className="intro-section page-shell" id="about" aria-labelledby="intro-title">
      <div className="intro-heading">
        <SectionKicker>WHO WE ARE</SectionKicker>
        <h2 id="intro-title" className="font-serif text-balance">A shared commitment to people, heritage, and compassion.</h2>
      </div>
      <div className="intro-copy">
        <p className="intro-lead">Rooted in Buddhist values, the Association preserves Himalayan heritage and serves people throughout Nepal through education, healthcare, child welfare, and humanitarian support.</p>
        <Link className="text-link" href="/about">Learn about the Association <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="work-section section-pad" id="work" aria-labelledby="work-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <div>
            <SectionKicker>OUR WORK</SectionKicker>
            <h2 id="work-title" className="font-serif text-balance">Rooted in compassion.<br />Focused on people.</h2>
          </div>
          <p className="section-heading-note">Four connected areas guide the Association’s service and long-term commitment to communities throughout Nepal.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map(({ title, description, icon: Icon }) => (
            <article className="pillar-item" key={title}>
              <span className="pillar-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="pillar-link" href="/#involved" aria-label={`Learn how to support ${title}`}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HeritageSection() {
  return (
    <section className="feature-section section-pad" id="heritage" aria-labelledby="heritage-title">
      <div className="page-shell feature-grid">
        <div className="feature-image-wrap">
          <Image
            src="/images/heritage-path-placeholder.png"
            alt="A stone path and stupa in a forested Himalayan landscape; representative image, not a documented Association site."
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="feature-copy">
          <SectionKicker>OUR HERITAGE</SectionKicker>
          <h2 id="heritage-title" className="font-serif text-balance">Buddhist Heritage</h2>
          <p className="feature-lead">Preserving Our Heritage, Inspiring Future Generations.</p>
          <p>Rooted in the timeless teachings of Lord Buddha, the Association is committed to preserving and promoting Buddhist philosophy, Himalayan Buddhist culture, traditions and spiritual heritage. Through awareness, education and cultural preservation, we seek to pass this valuable legacy on to future generations.</p>
          <Link className="text-link" href="/buddhist-heritage">Explore Buddhist Heritage <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function NepalSection() {
  return (
    <section className="nepal-section" aria-labelledby="nepal-title">
      <div className="nepal-photo">
        <Image
          src="/images/himalayan-valley-placeholder.png"
          alt="A representative Himalayan valley and mountain monastery; not a confirmed Association project location."
          fill
          sizes="(max-width: 800px) 100vw, 52vw"
        />
      </div>
      <div className="nepal-copy">
        <SectionKicker>A COMMITMENT ACROSS NEPAL</SectionKicker>
        <h2 id="nepal-title" className="font-serif text-balance">Serving communities, wherever care is needed.</h2>
        <p>The Association’s vision is national in spirit and grounded in compassion. Its work brings together education, heritage, healthcare, and community development—guided by the needs and dignity of people.</p>
        <Link className="text-link" href="/about">Our commitment in action <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export async function AcademySection() {
  const academy = await getAcademyContent();

  return (
    <section className="feature-section section-pad" id="academy" aria-labelledby="academy-title">
      <div className="page-shell feature-grid academy-grid">
        <div className="feature-copy">
          <SectionKicker>LEARNING & CULTURE</SectionKicker>
          <h2 id="academy-title" className="font-serif text-balance">{academy.title}</h2>
          <p className="feature-lead">{academy.subtitle}</p>
          <p>{academy.descriptionOne}</p>
          <p>{academy.descriptionTwo}</p>
          <p>{academy.descriptionThree}</p>
          <span className="text-link" data-future-url={academy.futureWebsite}>Learn about the Academy <ArrowRight size={16} aria-hidden="true" /></span>
        </div>
        <div className="feature-image-wrap">
          <Image
            src="/images/buddha-academy-school-courtyard.png"
            alt="Illustrative school courtyard scene: a teacher helping students study together at a Himalayan school."
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

export function ImpactSection() {
  const impactAreas = [
    "Learning and opportunity",
    "Heritage and cultural continuity",
    "Health and wellbeing",
    "Resilient, connected communities",
  ];

  return (
    <section className="impact-section section-pad" id="impact" aria-labelledby="impact-title">
      <div className="page-shell impact-layout">
        <div className="impact-intro">
          <SectionKicker>OUR IMPACT</SectionKicker>
          <h2 id="impact-title" className="font-serif text-balance">A commitment measured in lives touched—not numbers invented.</h2>
          <p>We will share clear, verified information about our work as it becomes available. For now, our impact framework reflects the areas where the Association is committed to making a difference.</p>
        </div>
        <ul className="impact-list">
          {impactAreas.map((area) => (
            <li key={area}><span>{area}</span><ArrowUpRight size={18} aria-hidden="true" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function NewsSection() {
  const news = await getPublishedNews();

  return (
    <section className="news-section section-pad" id="news" aria-labelledby="news-title">
      <div className="page-shell">
        <div className="section-heading-row news-heading">
          <div>
            <SectionKicker>NEWS & ACTIVITIES</SectionKicker>
            <h2 id="news-title" className="font-serif text-balance">Stories of service and shared purpose.</h2>
          </div>
          {news.length > 0 && <span className="news-note">Updates will be shared as they are confirmed.</span>}
        </div>
        {news.length > 0 ? (
          <div className="news-grid">
            {news.slice(0, 3).map((entry) => (
              <article className="news-card" key={entry.slug}>
                <p className="news-date">{entry.data.date}</p>
                <h3>{entry.data.title}</h3>
                {entry.data.description && <p>{entry.data.description}</p>}
              </article>
            ))}
          </div>
        ) : (
          <div className="news-empty">
            <span className="news-empty-icon"><BookOpen size={22} strokeWidth={1.5} aria-hidden="true" /></span>
            <div>
              <h3>Updates will appear here.</h3>
              <p>Verified news and activity stories will be added as they are ready to share.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function GetInvolvedSection() {
  return (
    <section className="involved-section" id="involved" aria-labelledby="involved-title">
      <div className="page-shell involved-inner">
        <div className="involved-copy">
          <h2 id="involved-title" className="font-serif text-balance">Be Part of a Meaningful Journey</h2>
          <p>Every meaningful change begins with compassion and a shared commitment to humanity.</p>
          <p>The All Nepal Himalayan Buddhist Association welcomes individuals, organizations, well-wishers and partners who share our commitment to preserving Buddhist heritage, supporting education and child welfare, expanding access to healthcare, and serving communities across Nepal.</p>
          <p>Whether through collaboration, knowledge, resources or support, your involvement can help us extend our work and create opportunities for those who need them most.</p>
        </div>
        <aside className="involved-contact" aria-labelledby="involved-contact-title">
          <h3 id="involved-contact-title">Interested in connecting with us?</h3>
          <p>We are always open to meaningful conversations, new partnerships and opportunities to work together.</p>
          <p className="involved-email"><strong>Email:</strong> <a href="mailto:contact@himalayanbuddhist.org">contact@himalayanbuddhist.org</a></p>
        </aside>
      </div>
    </section>
  );
}
