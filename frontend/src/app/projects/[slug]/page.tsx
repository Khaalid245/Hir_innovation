import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getProject, getProjects, fallbackProjects, getMediaUrl } from "@/lib/api";
import ProjectMediaViewer from "@/components/projects/ProjectMediaViewer";

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    if (projects && projects.length > 0) {
      return projects.map((p) => ({ slug: p.slug }));
    }
  } catch {
    // Fall back to local mock dataset
  }
  return fallbackProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProject(params.slug);
  if (!project) {
    return {
      title: "Project Not Found | HIR Media & Innovation Hub",
    };
  }

  const title = project.seo_title_en || project.title_en || project.title;
  const description =
    project.seo_description_en || project.summary_en || project.summary;

  return {
    title: `${title} | Case Studies | HIR Media & Innovation Hub`,
    description: description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [project, allProjects] = await Promise.all([
    getProject(params.slug),
    getProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const title = project.title_en || project.title;
  const titleSo = project.title_so;
  const summary = project.summary_en || project.summary;
  const summarySo = project.summary_so;
  const description = project.description_en || summary;
  const descriptionSo = project.description_so;
  const client = project.client_en || project.client || "Institutional Partner";
  const category = project.category_en || project.category || "Case Study";
  const completionDate = project.completion_date || project.completionDate || "2026";
  const coverImage = getMediaUrl(project.cover_image || project.coverImage);
  const videoUrl = project.video_url || project.videoUrl;
  const mediaItems = project.media_items || [];

  const divisionDisplay =
    project.division_display ||
    (project.division === "both"
      ? "Shared / Institutional"
      : project.division === "media"
      ? "HIR Media Production"
      : "Innovation Hub Cohort");

  // Related projects
  const relatedProjects = allProjects
    .filter((p) => p.slug !== params.slug)
    .slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-hir-canvas">
      <Header />

      <main className="flex-grow">
        {/* Breadcrumb & Navigation */}
        <div className="w-full bg-[#F5EFE6] border-b border-hir-cream py-4">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center justify-between text-xs text-hir-neutral">
            <Link
              href="/projects"
              className="inline-flex items-center space-x-2 text-hir-deep hover:text-hir-supporting font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Projects Catalog</span>
            </Link>
            <span className="uppercase tracking-wider font-bold text-hir-gold">
              {divisionDisplay}
            </span>
          </div>
        </div>

        {/* Project Header Overview */}
        <section className="w-full pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-hir-cream bg-white">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <div className="max-w-3xl">
              <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-3">
                {category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-hir-deep mb-6 leading-tight">
                {title}
              </h1>
              {summary && (
                <p className="text-lg text-hir-neutral leading-relaxed">
                  {summary}
                </p>
              )}
            </div>

            {/* Metadata Lockup */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-hir-cream text-xs">
              <div>
                <span className="text-hir-neutral block mb-1">Division</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <Tag className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{divisionDisplay}</span>
                </span>
              </div>
              <div>
                <span className="text-hir-neutral block mb-1">Client / Partner</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <User className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{client}</span>
                </span>
              </div>
              <div>
                <span className="text-hir-neutral block mb-1">Delivered</span>
                <span className="font-bold text-hir-charcoal flex items-center space-x-1.5 text-sm">
                  <Calendar className="w-3.5 h-3.5 text-hir-gold" />
                  <span>{completionDate}</span>
                </span>
              </div>
              <div>
                <span className="text-hir-neutral block mb-1">Location</span>
                <span className="font-bold text-hir-charcoal text-sm">Hargeisa, Somaliland</span>
              </div>
            </div>
          </div>
        </section>

        {/* Media Showcase, Behind-The-Scenes Gallery & Narrative */}
        <section className="w-full py-12 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
            <ProjectMediaViewer
              titleEn={title}
              titleSo={titleSo}
              summaryEn={summary}
              summarySo={summarySo}
              descriptionEn={description}
              descriptionSo={descriptionSo}
              coverImage={coverImage}
              videoUrl={videoUrl}
              mediaItems={mediaItems}
            />
          </div>
        </section>

        {/* Related Case Studies Section */}
        {relatedProjects.length > 0 && (
          <section className="w-full py-16 bg-white border-t border-hir-cream">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-hir-cream">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.2em] text-hir-supporting uppercase block mb-1">
                    PORTFOLIO EXPANSION
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-hir-deep">
                    More Projects &amp; Case Studies
                  </h3>
                </div>
                <Link
                  href="/projects"
                  className="text-xs font-semibold text-hir-gold hover:text-hir-deep flex items-center space-x-1"
                >
                  <span>View all projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedProjects.map((rel) => {
                  const relTitle = rel.title_en || rel.title;
                  const relSummary = rel.summary_en || rel.summary;
                  const relCategory = rel.category_en || rel.category;
                  const relImage = getMediaUrl(rel.cover_image || rel.coverImage);

                  return (
                    <div
                      key={rel.id}
                      className="bg-hir-canvas/40 border border-hir-cream hover:border-hir-gold rounded-hir-panel overflow-hidden p-6 flex flex-col sm:flex-row gap-5 items-start group transition-colors shadow-sm"
                    >
                      <div className="w-full sm:w-44 h-32 shrink-0 rounded overflow-hidden bg-hir-charcoal relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={relImage}
                          alt={relTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-grow space-y-2">
                        <span className="text-[10px] font-bold text-hir-supporting uppercase">
                          {relCategory}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-hir-charcoal group-hover:text-hir-deep transition-colors line-clamp-2">
                          <Link href={`/projects/${rel.slug}`}>{relTitle}</Link>
                        </h4>
                        <p className="text-xs text-hir-neutral line-clamp-2 leading-relaxed">
                          {relSummary}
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
