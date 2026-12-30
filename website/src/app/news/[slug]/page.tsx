import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticlePageContent } from "@/components/news-article-page-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishedNews, getPublishedNewsEntry } from "@/lib/news";

export const instant = false;

type NewsArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getPublishedNewsEntry(slug);

  if (!entry) {
    return { title: "News & Activities" };
  }

  return {
    title: entry.data.title,
    description:
      entry.data.description ?? "News and activities from the All Nepal Himalayan Buddhist Association.",
  };
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const entry = await getPublishedNewsEntry(slug);

  if (!entry) {
    notFound();
  }

  const related = (await getPublishedNews())
    .filter((item) => item.slug !== entry.slug)
    .slice(0, 4);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader />
      <NewsArticlePageContent entry={entry} related={related} />
      <SiteFooter />
    </>
  );
}
