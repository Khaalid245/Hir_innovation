import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getArticle, getNews, fallbackNews, getMediaUrl } from "@/lib/api";
import ArticleBody from "@/components/news/ArticleBody";

export async function generateStaticParams() {
  try {
    const articles = await getNews();
    if (articles && articles.length > 0) {
      return articles.map((article) => ({
        slug: article.slug,
      }));
    }
  } catch {
    // Fall back to local fallback
  }
  return fallbackNews.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getArticle(params.slug);
  if (!article) {
    return {
      title: "Article Not Found | HIR Media & Innovation Hub",
    };
  }

  const title = article.seo_title_en || article.title_en || article.title;
  const description =
    article.seo_description_en || article.excerpt_en || article.excerpt;

  return {
    title: `${title} | HIR Dispatches`,
    description: description,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [article, allNews] = await Promise.all([
    getArticle(params.slug),
    getNews(),
  ]);

  if (!article) {
    notFound();
  }

  const title = article.title_en || article.title;
  const titleSo = article.title_so;
  const category = article.category_en || article.category || "Insights";
  const author = article.author_name || article.author || "HIR Editorial Team";
  const excerpt = article.excerpt_en || article.excerpt;
  const excerptSo = article.excerpt_so;
  const content = article.content_en || excerpt;
  const contentSo = article.content_so;
  const readTime = article.reading_time_minutes || article.readTime || 3;
  const publishedDateStr = article.published_at || article.publishedAt;
  const featuredImage = getMediaUrl(article.featured_image || article.featuredImage);

  const formattedDate = publishedDateStr
    ? new Date(publishedDateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently published";

  // Filter 2 related articles excluding the current one
  const relatedArticles = allNews
    .filter((item) => item.slug !== params.slug)
    .slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header />

      <main className="flex-grow">
        {/* Breadcrumb Navigation */}
        <div className="w-full bg-[#F5EFE6] border-b border-hir-cream py-4">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center justify-between text-xs text-hir-neutral">
            <Link
              href="/news"
              className="inline-flex items-center space-x-2 text-hir-deep hover:text-hir-supporting font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to News &amp; Insights</span>
            </Link>
            <span className="uppercase tracking-wider font-bold text-hir-gold">
              HIR Editorial
            </span>
          </div>
        </div>

        {/* Article Header & Main Content */}
        <article className="w-full pt-12 sm:pt-16 pb-16">
          <div className="max-w-[960px] mx-auto px-6 sm:px-12">
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase">
                  {category}
                </span>
                <span className="text-xs text-hir-neutral/40">•</span>
                <span className="text-xs font-semibold text-hir-gold uppercase tracking-wider">
                  {article.division === "media"
                    ? "HIR Media"
                    : article.division === "hub"
                    ? "Innovation Hub"
                    : "Corporate / Ecosystem"}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep leading-tight">
                {title}
              </h1>

              {/* Author & Read Time Meta */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-hir-cream text-xs text-hir-neutral">
                <span className="flex items-center space-x-1.5 font-medium text-hir-charcoal">
                  <User className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{author}</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{formattedDate}</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{readTime} min read</span>
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full rounded-hir-panel overflow-hidden border border-hir-cream mb-10 shadow-sm bg-hir-charcoal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredImage}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Interactive Bilingual Article Body */}
            <ArticleBody
              contentEn={content}
              contentSo={contentSo}
              excerptEn={excerpt}
              excerptSo={excerptSo}
              titleEn={title}
              titleSo={titleSo}
              slug={article.slug}
            />

            {/* Back Button */}
            <div className="mt-12 pt-8 border-t border-hir-cream">
              <Link
                href="/news"
                className="inline-flex items-center space-x-2 text-xs font-bold text-hir-deep uppercase tracking-wider hover:text-hir-supporting"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to all dispatches &amp; insights</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="w-full py-16 bg-white border-t border-hir-cream">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-hir-cream">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-1">
                    MORE EDITORIAL
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-hir-deep">
                    Related Dispatches &amp; Insights
                  </h3>
                </div>
                <Link
                  href="/news"
                  className="text-xs font-semibold text-hir-gold hover:text-hir-deep flex items-center space-x-1"
                >
                  <span>View all articles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedArticles.map((rel) => {
                  const relTitle = rel.title_en || rel.title;
                  const relExcerpt = rel.excerpt_en || rel.excerpt;
                  const relCategory = rel.category_en || rel.category;
                  const relDate = rel.published_at || rel.publishedAt;
                  const relFormattedDate = relDate
                    ? new Date(relDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "";
                  const relImage = getMediaUrl(rel.featured_image || rel.featuredImage);

                  return (
                    <div
                      key={rel.id}
                      className="bg-hir-canvas/40 border border-hir-cream hover:border-hir-gold rounded-hir-panel overflow-hidden p-6 flex flex-col sm:flex-row gap-5 items-start group transition-colors shadow-sm"
                    >
                      <div className="w-full sm:w-36 h-28 shrink-0 rounded overflow-hidden bg-hir-charcoal relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={relImage}
                          alt={relTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow space-y-2">
                        <div className="flex items-center justify-between text-xs text-hir-neutral">
                          <span className="font-bold text-hir-supporting uppercase">
                            {relCategory}
                          </span>
                          <span>{relFormattedDate}</span>
                        </div>
                        <h4 className="font-serif text-lg font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors line-clamp-2">
                          <Link href={`/news/${rel.slug}`}>{relTitle}</Link>
                        </h4>
                        <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed">
                          {relExcerpt}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
