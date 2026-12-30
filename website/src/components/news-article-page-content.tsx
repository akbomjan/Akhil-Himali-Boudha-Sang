import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Content, formatDate } from "v0-cms/react";
import type { getPublishedNewsEntry } from "@/lib/news";

type NewsEntry = NonNullable<Awaited<ReturnType<typeof getPublishedNewsEntry>>>;

export function NewsArticlePageContent({ entry }: { entry: NewsEntry }) {
  const { data, body } = entry;

  return (
    <main id="main-content" className="news-article-page">
      <article className="page-shell news-article">
        <header className="news-article-header">
          <p className="section-kicker font-mono">NEWS &amp; ACTIVITIES</p>
          <h1 className="font-serif text-balance">{data.title}</h1>
          {(data.category || data.date) ? (
            <p className="news-meta news-article-meta">
              {data.category ? <span>{data.category}</span> : null}
              {data.date ? <time dateTime={data.date}>{formatDate(data.date)}</time> : null}
            </p>
          ) : null}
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
    </main>
  );
}
