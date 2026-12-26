"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";

import Blog25 from "@/components/ui/blog25";
import MetallicButton from "@/components/ui/metallic-button";
import { blogPosts, type BlogPost } from "@/data/blogs";

type BlogsSectionProps = {
  compact?: boolean;
  showViewAll?: boolean;
  initialBlogs?: BlogPost[];
};

export function BlogsSection({
  compact = false,
  showViewAll = false,
  initialBlogs,
}: BlogsSectionProps) {
  const router = useRouter();
  const allBlogs =
    initialBlogs && initialBlogs.length > 0 ? initialBlogs : blogPosts;

  const displayedBlogs = useMemo(
    () => (showViewAll ? allBlogs.slice(0, 4) : allBlogs),
    [allBlogs, showViewAll],
  );

  const featuredPost = displayedBlogs[0] || allBlogs[0];

  const mappedPosts = useMemo(
    () =>
      displayedBlogs.map((post) => ({
        image: {
          src: post.image,
          alt: post.title,
        },
        title: post.title,
        summary: post.description,
        date: post.date,
        readTime: post.readTime,
        tags: [{ label: post.tags?.[0] || post.category, href: post.href }],
        href: post.href,
      })),
    [displayedBlogs],
  );

  if (compact) {
    return (
      <section
        id="blogs"
        className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-black/40 p-3"
      >
        <h2 className="mb-2 shrink-0 text-base font-semibold leading-none tracking-tight text-white">
          Blogs
        </h2>
        <p className="text-xs text-white/50">
          Open on desktop for full articles.
        </p>
      </section>
    );
  }

  return (
    <div id="blogs" className="w-full">
      <Blog25
        badge={{ label: "Blogs", variant: "default" }}
        heading="Engineering Notes & Stories"
        description="Deep dives on backend architecture, full-stack systems, and shipping real products."
        featuredImage={
          featuredPost
            ? {
                src: featuredPost.image,
                alt: featuredPost.title,
              }
            : undefined
        }
        posts={mappedPosts}
        className="py-12 md:py-16"
      />

      {showViewAll && (
        <div className="mb-12 flex justify-center">
          <MetallicButton
            label="View All Blogs"
            onClick={() => router.push("/blogs")}
          />
        </div>
      )}
    </div>
  );
}
