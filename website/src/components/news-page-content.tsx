import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { formatDate } from "v0-cms/react";
import { getPublishedNews } from "@/lib/news";

export async function NewsPageContent() {
  const news = await getPublishedNews();

  return (
    <main id="main-content" className="news-page">
      <header className="page-intro page-shell">
        <div className="page-intro-inner">
          <p className="section-kicker font-mono">STAY CONNECTED</p>
          <h1 className="font-serif text-balance">News &amp; Activities</h1>
          <p className="page-intro-subtitle font-serif text-balance">
            Stories, Updates and Activities from the Association.
          </p>
          <p className="page-intro-lead">
            Stay informed about the Association&apos;s announcements, cultural activities, educational
            initiatives, community programmes and organizational updates.
          </p>
        </div>
      </header>

      <section className="news-listing page-shell" aria-labelledby="news-listing-title">
        <h2 id="news-listing-title" className="sr-only">Published news and activities</h2>
        {news.length > 0 ? (
          <div className="news-listing-grid">
            {news.map((entry) => (
              <article className="news-article-card" key={entry.slug}>
                {entry.data.image ? (
                  <div className="news-article-image">
                    <Link href={`/news/${entry.slug}`} tabIndex={-1} aria-hidden="true">
                      <Image
                        src={entry.data.image}
                        alt={entry.data.imageAlt ?? ""}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      />
                    </Link>
                  </div>
                ) : null}
                <div className="news-article-copy">
                  {(entry.data.category || entry.data.date) ? (
                    <p className="news-meta">
                      {entry.data.category ? <span>{entry.data.category}</span> : null}
                      {entry.data.date ? <time dateTime={entry.data.date}>{formatDate(entry.data.date)}</time> : null}
                    </p>
                  ) : null}
                  <h3><Link href={`/news/${entry.slug}`}>{entry.data.title}</Link></h3>
                  {entry.data.description && <p>{entry.data.description}</p>}
                  <Link
                    className="text-link news-card-link"
                    href={`/news/${entry.slug}`}
                    aria-label={`Read article: ${entry.data.title}`}
                  >
                    Read Article <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="news-empty news-page-empty">
            <span className="news-empty-icon">
              <Newspaper size={22} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p>We are preparing updates about our work and activities. Please visit again to stay connected.</p>
          </div>
        )}
      </section>
    </main>
  );
}
