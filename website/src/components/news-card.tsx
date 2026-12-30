import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate } from "v0-cms/react";
import type { NewsListEntry } from "@/lib/news";

export function NewsCard({ entry, imageSizes }: { entry: NewsListEntry; imageSizes: string }) {
  const { data, slug } = entry;
  const href = `/news/${slug}`;

  return (
    <article className="news-card">
      {data.image ? (
        <div className="news-card-image">
          <Link className="news-card-image-link" href={href} tabIndex={-1} aria-hidden="true">
            <Image src={data.image} alt={data.imageAlt ?? ""} fill sizes={imageSizes} />
          </Link>
        </div>
      ) : null}
      <div className="news-card-body">
        {(data.category || data.date) && (
          <p className="news-meta">
            {data.category ? <span>{data.category}</span> : null}
            {data.date ? <time dateTime={data.date}>{formatDate(data.date)}</time> : null}
          </p>
        )}
        <h3>
          <Link href={href}>{data.title}</Link>
        </h3>
        {data.description ? <p className="news-card-summary">{data.description}</p> : null}
        <Link
          className="text-link news-card-link"
          href={href}
          aria-label={`Read article: ${data.title}`}
        >
          Read Article <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
