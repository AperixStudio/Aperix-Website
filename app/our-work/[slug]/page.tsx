import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/agency/CaseStudy";
import Footer from "@/components/agency/Footer";
import { LIVE_SITES, caseStudyId, siteByCaseStudyId } from "@/lib/liveSites";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export function generateStaticParams() {
  return LIVE_SITES.map((site) => ({ slug: caseStudyId(site.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const site = siteByCaseStudyId(slug);
  if (!site) return {};

  return buildPageMetadata({
    title: `${site.name} case study | Aperix Studio`,
    description: site.summary,
    path: `/our-work/${slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = siteByCaseStudyId(slug);
  if (!site) notFound();

  return (
    <>
      <main id="main-content" className="overflow-x-hidden">
        <CaseStudy site={site} />
      </main>
      <Footer />
    </>
  );
}
