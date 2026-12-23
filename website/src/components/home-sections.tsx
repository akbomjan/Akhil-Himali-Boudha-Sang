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
import { Content } from "v0-cms/react";
import { getAboutContent } from "@/lib/about";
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
      <div className="hero-content">
        <SectionKicker>ALL NEPAL HIMALAYAN BUDDHIST ASSOCIATION</SectionKicker>
        <h1 id="hero-title" className="font-serif text-balance">Compassion<br />Beyond Boundaries.</h1>
        <p className="hero-supporting">Preserving Heritage. Empowering People. Serving Humanity.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#about">Discover our work <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="hero-text-link" href="#work">Explore our focus areas <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-photo">
        <Image
          className="hero-image"
          src="/images/monastery-novices-courtyard.png"
          alt="Five novice monks in maroon and saffron robes reading together in a monastery courtyard, with prayer flags and snow-covered Himalayan mountains behind them."
          width={1248}
          height={832}
          priority
          sizes="(max-width: 800px) 100vw, 52vw"
        />
      </div>
    </section>
  );
}

export async function IntroductionSection() {
  const about = await getAboutContent();

  return (
    <section className="intro-section page-shell" id="about">
      <div className="intro-heading">
        <SectionKicker>WHO WE ARE</SectionKicker>
        <h2 className="font-serif text-balance">A shared commitment to people, heritage, and compassion.</h2>
      </div>
      <div className="intro-copy">
        <p className="intro-lead">All Nepal Himalayan Buddhist Association is rooted in Buddhist values and a belief in service without boundaries.</p>
        <p>Across Nepal, the Association promotes Himalayan Buddhist heritage while working for education, child welfare, healthcare, and humanitarian development—serving people with dignity, regardless of religion, caste, ethnicity, or location.</p>
        <a className="text-link" href="#work">The work we stand for <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      <div className="about-details">
        <div className="about-values-grid">
          <article className="about-value-card">
            <h3 className="font-serif">Vision</h3>
            <p>{about.vision}</p>
          </article>
          <article className="about-value-card">
            <h3 className="font-serif">Mission</h3>
            <p>{about.mission}</p>
          </article>
        </div>
        <section className="about-guiding-principle" aria-labelledby="guiding-principle-title">
          <h3 id="guiding-principle-title" className="font-serif">Guiding Principle</h3>
          <p>{about.guidingPrinciple}</p>
        </section>
        <section className="about-objectives" aria-labelledby="core-objectives-title">
          <h3 id="core-objectives-title" className="font-serif">Core Objectives</h3>
          <Content markdown={about.coreObjectives} className="about-objectives-content" />
        </section>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="page-shell">
        <div className="section-heading-row">
          <div>
            <SectionKicker>OUR WORK</SectionKicker>
            <h2 className="font-serif text-balance">Rooted in compassion.<br />Focused on people.</h2>
          </div>
          <p className="section-heading-note">Four connected areas guide the Association’s service and long-term commitment to communities throughout Nepal.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map(({ title, description, icon: Icon }) => (
            <article className="pillar-item" key={title}>
              <span className="pillar-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="pillar-link" href="#involved" aria-label={`Learn how to support ${title}`}>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AcademyHeritageSection() {
  return (
    <section className="academy-section section-pad" id="academy">
      <div className="page-shell feature-grid">
        <div className="feature-image-wrap">
          <Image
            src="/images/monastery-placeholder.png"
            alt="Illustrative photograph of a traditional Himalayan monastery exterior; replaceable placeholder, not an Association facility."
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <span className="image-tag">Illustrative placeholder</span>
        </div>
        <div className="feature-copy">
          <SectionKicker>LEARNING & CULTURE</SectionKicker>
          <h2 className="font-serif text-balance">Buddha Academy</h2>
          <p className="feature-lead">A place for learning shaped by wisdom, care, and a strong sense of belonging.</p>
          <p>The Academy represents the Association’s commitment to education and the wellbeing of young people. Further information about its learning programmes and approach will be added as verified details are available.</p>
          <a className="text-link" href="#contact">Learn about the Academy <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>

      <div className="page-shell heritage-grid" id="heritage">
        <div className="feature-copy heritage-copy">
          <SectionKicker>HIMALAYAN BUDDHIST HERITAGE</SectionKicker>
          <h2 className="font-serif text-balance">Living heritage, carried forward with care.</h2>
          <p className="feature-lead">Preserving heritage means keeping its meaning alive for the generations to come.</p>
          <p>The Association supports the preservation of Buddhist philosophy, cultural traditions, and sacred heritage. Specific monasteries, places, and programmes will be featured once their details are confirmed.</p>
          <a className="text-link" href="#impact">Explore our heritage commitment <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="feature-image-wrap heritage-image">
          <Image
            src="/images/heritage-path-placeholder.png"
            alt="Illustrative Himalayan heritage path and chorten; replaceable placeholder, not an Association site."
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <span className="image-tag">Illustrative placeholder</span>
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
          src="/images/community-placeholder.png"
          alt="Illustrative photograph of adult community volunteers sharing essential supplies in a rural Himalayan village; not an Association activity."
          fill
          sizes="(max-width: 800px) 100vw, 52vw"
        />
        <span className="image-tag">Illustrative placeholder</span>
      </div>
      <div className="nepal-copy">
        <SectionKicker>A COMMITMENT ACROSS NEPAL</SectionKicker>
        <h2 id="nepal-title" className="font-serif text-balance">Serving communities, wherever care is needed.</h2>
        <p>The Association’s vision is national in spirit and grounded in compassion. Its work brings together education, heritage, healthcare, and community development—guided by the needs and dignity of people.</p>
        <a className="text-link" href="#impact">Our commitment in action <ArrowRight size={16} aria-hidden="true" /></a>
        <p className="photo-caption">Generic illustrative photography. No Association programme is depicted.</p>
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
    <section className="impact-section section-pad" id="impact">
      <div className="page-shell impact-layout">
        <div className="impact-intro">
          <SectionKicker>OUR IMPACT</SectionKicker>
          <h2 className="font-serif text-balance">A commitment measured in lives touched—not numbers invented.</h2>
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
    <section className="news-section section-pad" id="news">
      <div className="page-shell">
        <div className="section-heading-row news-heading">
          <div>
            <SectionKicker>NEWS & ACTIVITIES</SectionKicker>
            <h2 className="font-serif text-balance">Stories of service and shared purpose.</h2>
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
    <section className="involved-section" id="involved">
      <div className="page-shell involved-inner">
        <div>
          <SectionKicker>GET INVOLVED</SectionKicker>
          <h2 className="font-serif text-balance">Compassion grows when we act together.</h2>
          <p>Explore ways to connect with the Association, contribute your skills, or begin a conversation about partnership.</p>
        </div>
        <Link className="button button-light" href="#contact">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
