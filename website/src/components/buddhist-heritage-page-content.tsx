import Image from "next/image";
import { Content } from "v0-cms/react";
import { getHeritageContent } from "@/lib/heritage";

export async function BuddhistHeritagePageContent() {
  const heritage = await getHeritageContent();
  const cards = [
    {
      title: heritage.monasteriesTitle,
      description: heritage.monasteriesDescription,
      image: heritage.monasteriesImage,
      alt: "A Himalayan monastery set among forested mountains.",
    },
    {
      title: heritage.traditionsTitle,
      description: heritage.traditionsDescription,
      image: heritage.traditionsImage,
      alt: "Monks taking part in a traditional Buddhist ceremony with long horns.",
    },
    {
      title: heritage.artTitle,
      description: heritage.artDescription,
      image: heritage.artImage,
      alt: "An artist painting a traditional Buddhist thangka.",
    },
    {
      title: heritage.wisdomTitle,
      description: heritage.wisdomDescription,
      image: heritage.wisdomImage,
      alt: "Young monks reading Buddhist teachings together.",
    },
  ];

  return (
    <main id="main-content" className="heritage-page">
      <section className="heritage-hero" aria-labelledby="heritage-page-title">
        <div className="page-shell heritage-hero-copy">
          <p className="section-kicker font-mono">BUDDHIST HERITAGE</p>
          <h1 id="heritage-page-title" className="font-serif text-balance">{heritage.title}</h1>
          <p className="heritage-hero-subtitle font-serif">{heritage.subtitle}</p>
        </div>
        <figure className="heritage-hero-figure">
          <div className="heritage-hero-media">
            <Image
              src={heritage.heroImage}
              alt={heritage.heroImageAlt}
              fill
              priority
              sizes="100vw"
            />
          </div>
          <figcaption className="page-shell heritage-hero-caption font-serif">
            {heritage.heroImageCaption}
          </figcaption>
        </figure>
      </section>

      <div className="page-shell heritage-article-column">
        <section className="heritage-copy-section" aria-labelledby="heritage-living-title">
          <h2 id="heritage-living-title" className="font-serif">{heritage.livingHeading}</h2>
          <Content markdown={heritage.livingBody} className="heritage-prose" />
        </section>

        <section className="heritage-copy-section" aria-labelledby="heritage-preserving-title">
          <h2 id="heritage-preserving-title" className="font-serif">{heritage.preservingHeading}</h2>
          <Content markdown={heritage.preservingBody} className="heritage-prose" />
        </section>

        <section className="heritage-copy-section" aria-labelledby="heritage-passing-title">
          <h2 id="heritage-passing-title" className="font-serif">{heritage.passingHeading}</h2>
          <Content markdown={heritage.passingBody} className="heritage-prose" />
        </section>

        <section className="heritage-copy-section" aria-labelledby="heritage-commitment-title">
          <h2 id="heritage-commitment-title" className="font-serif">{heritage.commitmentHeading}</h2>
          <Content markdown={heritage.commitmentBody} className="heritage-prose" />
        </section>

        <section className="heritage-gallery" aria-label="Himalayan Buddhist heritage in practice">
          {cards.map((card) => (
            <article className="heritage-card" key={card.title}>
              <div className="heritage-card-image">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 25vw"
                />
              </div>
              <div className="heritage-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </section>
      </div>

      <section className="heritage-closing" aria-label="Closing statement">
        <div className="page-shell heritage-closing-inner">
          <blockquote className="font-serif">{heritage.closingStatement}</blockquote>
        </div>
      </section>
    </main>
  );
}
