"use client";

import React, { useState, useEffect } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { BLOG_POSTS, BlogPost } from "@/lib/content";
import { X } from "lucide-react";

const BLOG_CATEGORIES: ("All" | BlogPost["category"])[] = ["All", "Delegates", "Secretariat", "Procedure"];

export default function BlogPage() {
  const [category, setCategory] = useState<"All" | BlogPost["category"]>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    document.title = "The Delegato Weekly Blog | Delegato";
  }, []);

  const visiblePosts = BLOG_POSTS.filter(
    (p) => category === "All" || p.category === category
  );

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      <section className="bg-[#1560BD] pt-12 sm:pt-16 pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            The Delegato Weekly Blog
          </h1>
          <p className="text-lg text-blue-100 mt-3 max-w-2xl">
            Weekly notes on MUN strategy, committee procedure, and running conferences without chaos.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-base font-bold transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#FFD23F] text-[#0B1B33]"
                    : "bg-[#0F4C96] text-white border border-white/20 hover:bg-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#0B1B33] py-12 sm:py-16 flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {visiblePosts.map((post, idx) => (
            <article
              key={post.slug}
              onClick={() => setActivePost(post)}
              className={`py-8 sm:py-10 border-t border-neutral-200 cursor-pointer group ${
                idx === visiblePosts.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="text-base font-bold text-[#1560BD]">
                {post.category} · {post.date} · {post.readTime}
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33] group-hover:text-[#1560BD] mt-2 leading-snug">
                {post.title}
              </h2>

              <p className="text-base sm:text-lg text-neutral-700 mt-3 leading-relaxed max-w-3xl">
                {post.summary}
              </p>

              <div className="mt-4 text-base font-bold text-[#1560BD] group-hover:underline">
                Read article →
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1B33]/80 flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fadeIn"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white text-[#0B1B33] w-full max-w-2xl rounded-t-3xl sm:rounded-3xl p-6 sm:p-10 max-h-[90vh] overflow-y-auto animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="text-base font-bold text-[#1560BD]">
                {activePost.category} · {activePost.date} · {activePost.readTime}
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-[#0B1B33] cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33] mt-3 leading-tight">
              {activePost.title}
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-neutral-800 leading-relaxed">
              {activePost.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <PublicFooter />
    </div>
  );
}
