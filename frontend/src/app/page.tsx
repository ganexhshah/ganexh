import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { HeroSection } from "@/components/hero-section";
import { RecentWorkSection } from "@/components/recent-work-section";
import { getBlogPost, type BlogPost } from "@/data/blogs";
import { siteConfig } from "@/data/site";
import { sanityFetch } from "@/sanity/lib/client";
import { blogsQuery } from "@/sanity/lib/queries";

const AboutSection = dynamic(() =>
  import("@/components/about-section").then((m) => m.AboutSection),
);
const BlogsSection = dynamic(() =>
  import("@/components/blogs-section").then((m) => m.BlogsSection),
);
const Footer = dynamic(() =>
  import("@/components/footer").then((m) => m.Footer),
);

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ganesh Shah — Full-Stack Developer & Software Engineer",
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Ganesh Shah — Full-Stack Developer & Software Engineer | Official Website",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Ganesh Shah — Official Website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Ganesh Shah — Full-Stack Developer & Software Engineer",
      },
    ],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganesh Shah — Full-Stack Developer & Software Engineer",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.twitterHandle,
  },
};

export default async function Home() {
  let sanityBlogs: BlogPost[] | undefined;

  try {
    const bData = await sanityFetch({ query: blogsQuery });

    if (Array.isArray(bData) && bData.length > 0) {
      sanityBlogs = bData.map((b: any) => {
        const fallbackBlog = getBlogPost(b.slug || b.id);
        return {
          id: b.slug || b.id || b._id,
          title: b.title,
          description: b.description || fallbackBlog?.description || "",
          image: b.coverImage || fallbackBlog?.image || "/blogs/thumb-1.jpg",
          href: `/blogs/${b.slug || b.id}`,
          category: (b.tags?.[0] || fallbackBlog?.category || "develop") as any,
          accent: fallbackBlog?.accent || "from-red-500/30 to-rose-700/20",
          date: b.publishedAt
            ? new Date(b.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : fallbackBlog?.date || "2026",
          readTime: b.readTime || fallbackBlog?.readTime || "5 min read",
          content:
            typeof b.content === "string"
              ? b.content.split("\n\n")
              : b.content || fallbackBlog?.content || [],
          tags: Array.isArray(b.tags) && b.tags.length > 0 ? b.tags : fallbackBlog?.tags || [],
        };
      });
    }
  } catch (err) {
    console.warn("Sanity fetch fallback:", err);
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 transition-colors duration-300 dark:bg-black dark:text-white">
      <HeroSection />

      <RecentWorkSection />

      <AboutSection />

      <BlogsSection showViewAll initialBlogs={sanityBlogs} />

      <Footer />
    </div>
  );
}
