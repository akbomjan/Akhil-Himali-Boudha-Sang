import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Newspaper,
} from "lucide-react";
import { Content, formatDate } from "v0-cms/react";
import { getAcademyContent } from "@/lib/academy";
import { getPublishedNews } from "@/lib/news";

const pillars = [
  {
    title: "Education & Child Welfare",
    description:
      "Supporting access to education and creating opportunities for children, particularly those who are orphaned or from economically disadvantaged backgrounds.",
    linkLabel: "Explore Education Initiatives",
    href: "/our-work#education",
    icon: BookOpen,
  },
  {
    title: "Healthcare & Medical Support",
    description:
      "Working towards better access to healthcare and medical support, particularly for people living in remote and underserved communities.",
    linkLabel: "Explore Healthcare Initiatives",
    href: "/our-work#healthcare",
    icon: HeartPulse,
  },
  {
    title: "Buddhist Heritage & Culture",
    description:
      "Preserving Buddhist philosophy, Himalayan Buddhist traditions, cultural identity, sacred heritage and spiritual knowledge for future generations.",
    linkLabel: "Explore Buddhist Heritage",
    href: "/buddhist-heritage",
    icon: Landmark,
  },
  {
    title: "Humanitarian & Community Development",
    description:
      "Encouraging compassion, cooperation and community support through initiatives that promote dignity, inclusion and the well-being of people.",
    linkLabel: "Explore Our Community Work",
    href: "/our-work#humanitarian",
    icon: HeartHandshake,
  },
];

const impactAreas = [
  { label: "Education and child welfare", href: "/our-impact#education" },
  { label: "Healthcare and community well-being", href: "/our-impact#healthcare" },
  { label: "Cultural preservation", href: "/our-impact#heritage" },
  { label: "Humanitarian commitment", href: "/our-impact#humanitarian" },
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
        <p className="hero-supporting">Preserving Heritage. Empowering People. Serving Humanity.</p>
        <p className="hero-description">
          Rooted in Buddhist wisdom and guided by compassion, the All Nepal Himalayan Buddhist Association works to preserve Himalayan Buddhist heritage and support education, healthcare and humanitarian development across Nepal.
        </p>
        <div className="hero-actions">
          <Link className="button button-gold" href="/our-work">Explore Our Work <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="button button-outline" href="/about">About Us <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function IntroductionSection() {
  return (
    <section className="intro-section page-shell" id="about" aria-labelledby="intro-title">
      <div className="intro-content">
        <div className="intro-heading">
          <SectionKicker>WHO WE ARE</SectionKicker>
          <h2 id="intro-title" className="font-serif text-balance">A Commitment to Heritage and Humanity</h2>
        </div>
        <div className="intro-copy">
          <p>The All Nepal Himalayan Buddhist Association is a national organization established with a vision of preserving Buddhist heritage while contributing to the well-being of society.</p>
          <p>Inspired by the teachings of Lord Buddha, the Association believes in compassion, wisdom, equality and service to humanity. Its work brings together cultural preservation, education, healthcare and humanitarian initiatives.</p>
          <p>Based in Boudha, Kathmandu, the Association seeks to create opportunities, support communities and preserve the cultural and spiritual traditions that form an important part of Nepal&apos;s heritage.</p>
          <p>Our commitment is not limited by religion, caste, ethnicity or geography. We believe that compassion and humanity belong to everyone.</p>
          <Link className="button button-gold section-action" href="/about">
            Discover Our Association <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="intro-media">
        <Image
          src="/images/who-we-are-himalayan-community.png"
          alt="A Buddhist monk sharing an open book with four smiling schoolchildren below a golden Buddha statue, with a Himalayan monastery, snow-capped peaks and community members gathered in the sunrise light."
          width={1536}
          height={1024}
          sizes="(max-width: 900px) 100vw, 50vw"
        />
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
            <h2 id="work-title" className="font-serif text-balance">Our Areas of Work</h2>
          </div>
          <p className="section-heading-note">
            Our commitment to society is reflected in four important areas. Each represents our belief that preserving heritage and improving human well-being must go hand in hand.
          </p>
        </div>
        <div className="pillar-grid">
          {pillars.map(({ title, description, linkLabel, href, icon: Icon }) => (
            <article className="pillar-item" key={title}>
              <span className="pillar-icon"><Icon size={22} strokeWidth={1.5} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link className="pillar-link" href={href}>
                {linkLabel} <ArrowUpRight size={15} aria-hidden="true" />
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
            src="/images/buddhist-heritage-monasteries.png"
            alt="A Himalayan monastery set among forested mountains."
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="feature-copy">
          <SectionKicker>BUDDHIST HERITAGE</SectionKicker>
          <h2 id="heritage-title" className="font-serif text-balance">Preserving Our Heritage, Inspiring Future Generations.</h2>
          <p className="feature-lead">
            Nepal holds a special place in the history of Buddhism as the birthplace of Siddhartha Gautama, Lord Buddha. Its Buddhist heritage lives through monasteries, sacred places, traditional art, languages, festivals, rituals and the everyday practices of Himalayan communities.
          </p>
          <p>The Association is committed to promoting Buddhist philosophy and preserving the cultural and spiritual traditions passed down through generations.</p>
          <p>We believe that protecting heritage is not only about preserving historical places and objects. It is also about keeping wisdom, compassion, traditions and cultural identity alive.</p>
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
        <SectionKicker>OUR WORK ACROSS NEPAL</SectionKicker>
        <h2 id="nepal-title" className="font-serif text-balance">Serving Communities Beyond Boundaries</h2>
        <p>The Association&apos;s vision extends beyond its home in Boudha, Kathmandu. We believe that meaningful social development requires attention to communities in cities, villages, remote Himalayan regions and underserved parts of Nepal.</p>
        <p>Our commitment is to support initiatives that improve access to education, healthcare, cultural preservation and humanitarian assistance.</p>
        <p>Through cooperation, community engagement and responsible partnerships, we aspire to extend opportunities and support to people who need them most.</p>
        <Link className="button button-gold section-action" href="/our-work">
          Explore Our Work <ArrowRight size={16} aria-hidden="true" />
        </Link>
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
          <SectionKicker>BUDDHA ACADEMY</SectionKicker>
          <h2 id="academy-title" className="font-serif text-balance">{academy.subtitle}</h2>
          <Content markdown={academy.homeSummary} className="feature-prose" />
          <Link className="text-link" href="/buddha-academy">Discover Buddha Academy <ArrowRight size={16} aria-hidden="true" /></Link>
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
  return (
    <section className="impact-section section-pad" id="impact" aria-labelledby="impact-title">
      <div className="page-shell impact-layout">
        <div className="impact-intro">
          <SectionKicker>OUR IMPACT</SectionKicker>
          <h2 id="impact-title" className="font-serif text-balance">Creating Meaningful Change Through Compassion</h2>
          <p>The true value of an organization is reflected in the lives it seeks to support and the positive change it works towards.</p>
          <p>The Association believes that access to education, healthcare, cultural identity and community support can contribute to a stronger and more compassionate society.</p>
          <p>Our impact is guided by a long-term commitment to people, heritage and community well-being. We aim to build meaningful initiatives that respond to real needs and create opportunities for future generations.</p>
          <Link className="button button-gold section-action" href="/our-impact">
            Discover Our Impact <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="impact-list">
          {impactAreas.map((area) => (
            <li key={area.href}>
              <Link href={area.href}>
                <span>{area.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function NewsSection() {
  const news = await getPublishedNews();
  const latestNews = news.slice(0, 3);

  return (
    <section className="news-section section-pad" id="news" aria-labelledby="news-title">
      <div className="page-shell">
        <div className="news-intro">
          <div className="news-intro-content">
            <div className="news-intro-heading">
              <SectionKicker>NEWS &amp; ACTIVITIES</SectionKicker>
              <h2 id="news-title" className="font-serif text-balance">News, Activities &amp; Updates</h2>
            </div>
            <div className="news-intro-copy">
              <p>Stay connected with the All Nepal Himalayan Buddhist Association through our latest news, organizational updates, educational initiatives, cultural events and community activities.</p>
              <p>Discover the stories, events and developments that reflect our continued commitment to preserving Buddhist heritage and serving humanity.</p>
            </div>
          </div>
          <div className="news-intro-media">
            <Image
              src="/images/buddhist-heritage-hero-monastery.png"
              alt="Young novice monks playing football in a monastery courtyard beneath colorful prayer flags, with a traditional Himalayan monastery and green hills behind them."
              width={1672}
              height={941}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>

        {latestNews.length > 0 ? (
          <div className="news-grid" data-count={latestNews.length}>
            {latestNews.map((entry) => (
              <article className="news-card" key={entry.slug}>
                {entry.data.image ? (
                  <div className="news-card-image">
                    <Image
                      src={entry.data.image}
                      alt={entry.data.imageAlt ?? ""}
                      fill
                      sizes={
                        latestNews.length === 1
                          ? "(max-width: 700px) 100vw, 50vw"
                          : "(max-width: 700px) 100vw, (max-width: 900px) 50vw, 33vw"
                      }
                    />
                  </div>
                ) : null}
                <div className="news-card-body">
                  {(entry.data.category || entry.data.date) ? (
                    <p className="news-meta">
                      {entry.data.category ? <span>{entry.data.category}</span> : null}
                      {entry.data.date ? <time dateTime={entry.data.date}>{formatDate(entry.data.date)}</time> : null}
                    </p>
                  ) : null}
                  <h3><Link href={`/news/${entry.slug}`}>{entry.data.title}</Link></h3>
                  {entry.data.description && <p className="news-card-summary">{entry.data.description}</p>}
                  <Link
                    className="text-link news-card-link"
                    href={`/news/${entry.slug}`}
                    aria-label={`Read more: ${entry.data.title}`}
                  >
                    Read More <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="news-empty news-empty-panel">
            <span className="news-empty-icon">
              <Newspaper size={24} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h3>Stories Are on the Way</h3>
              <p>Published news, activities and community updates from the Association will appear here. Please visit again soon.</p>
            </div>
          </div>
        )}

        <div className="news-actions">
          <Link className="button button-gold" href="/news">
            View All News &amp; Activities <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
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
