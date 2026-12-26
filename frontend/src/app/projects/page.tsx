import type { Metadata } from "next";

import { PageShell } from "@/components/page-shell";
import { ProjectsGrid } from "@/components/projects-grid";
import { RecentWorkSection } from "@/components/recent-work-section";
import { siteConfig } from "@/data/site";

import { BreadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Projects by Ganesh Shah — Full-Stack & Software Portfolio",
  description:
    "Explore production software projects built by Ganesh Shah (ganeshshah.com) — including Scrim, NotesChaiyo, BolKharcha, RestroPRO, NayaMenu, and P2P Share.",
  keywords: [
    "Ganesh Shah projects",
    "Projects by Ganesh Shah",
    "Ganesh Shah portfolio",
    "Scrim Ganesh Shah",
    "NotesChaiyo Ganesh Shah",
    "BolKharcha Ganesh Shah",
    "RestroPRO Ganesh Shah",
    "Ganesh Shah developer",
    "ganeshshah.com",
  ],
  alternates: { canonical: `${siteConfig.url}/projects` },
  openGraph: {
    title: "Projects by Ganesh Shah — Full-Stack & Software Portfolio",
    description:
      "Explore production software projects built by Ganesh Shah (ganeshshah.com) — Scrim, NotesChaiyo, BolKharcha, RestroPRO, and more.",
    url: `${siteConfig.url}/projects`,
    siteName: "Ganesh Shah — Official Website",
    images: [{ url: "/projects/bolkharcha.jpg", alt: "Ganesh Shah Software Projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects by Ganesh Shah — Full-Stack & Software Portfolio",
    description: "Explore software projects built by Ganesh Shah on ganeshshah.com.",
    images: ["/projects/bolkharcha.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Projects", url: `${siteConfig.url}/projects` },
        ]}
      />
      <RecentWorkSection />

      <section className="border-t border-white/10 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center text-2xl font-semibold text-white sm:text-3xl">
            All Projects
          </h2>
          <ProjectsGrid />
        </div>
      </section>
    </PageShell>
  );
}
