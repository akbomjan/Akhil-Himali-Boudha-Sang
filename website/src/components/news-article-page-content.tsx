import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Content, formatDate } from "v0-cms/react";
import { NewsCard } from "@/components/news-card";
import type { NewsListEntry } from "@/lib/news";

type ArticleEntry = NewsListEntry;

export function NewsArticlePageContent({
  entry,
  related,
}: {
  entry: ArticleEntry;
  related: NewsListEntry[];
}) {
  const { data, body } = entry;

  return (
    <main id="main-content" className="news-article-page">
      <article className="page-shell news-article">
        <header className="news-article-header">
          <p className="section-kicker font-mono">NEWS &amp; ACTIVITIES</p>
          <h1 className="font-serif text-balance">{data.title}</h1>
          {(data.category || data.date) && (
            <p className="news-meta news-article-meta">
              {data.category ? <span>{data.category}</span> : null}
              {data.date ? <time dateTime={data.date}>{formatDate(data.date)}</time> : null}
            </p>
          )}
        </header>
        {data.image ? (
          <figure className="news-article-hero">
            <Image src={data.image} alt={data.imageAlt ?? ""} fill priority sizes="100vw" />
          </figure>
        ) : null}
        <Content markdown={body} className="article-prose" />
        <Link className="text-link news-article-back" href="/news">
          <ArrowLeft size={15} aria-hidden="true" /> Back to News &amp; Activities
        </Link>
      </article>

      {related.length > 0 ? (
        <section className="page-shell news-related" aria-labelledby="related-articles-title">
          <div className="news-related-heading">
            <p className="section-kicker font-mono">NEWS &amp; ACTIVITIES</p>
            <h2 id="related-articles-title" className="font-serif text-balance">
              Related Articles
            </h2>
          </div>
          <div className="news-related-grid" data-count={related.length}>
            {related.map((item) => (
              <NewsCard
                key={item.slug}
                entry={item}
                imageSizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
              />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
