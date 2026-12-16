"use client";

import React, { useState, useEffect } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { BLOG_POSTS, BlogPost } from "@/lib/content";
import { X, Calendar, Clock, ArrowRight } from "lucide-react";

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
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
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
                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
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

      <section className="bg-[#F4F8FE] text-[#0B1B33] py-12 sm:py-16 flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visiblePosts.map((post) => (
            <article
              key={post.slug}
              onClick={() => setActivePost(post)}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D0E1F9] hover:border-[#1560BD] transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="bg-[#EAF1FB] text-[#1560BD] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-lg">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-neutral-500 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="font-heading font-extrabold text-2xl text-[#0B1B33] mt-4 leading-snug">
                  {post.title}
                </h2>
                <p className="text-base text-neutral-700 mt-3 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-1.5 text-[#1560BD] font-heading font-bold text-base">
                <span>Read article</span>
                <ArrowRight className="w-4 h-4" />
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
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-[#EAF1FB] text-[#1560BD] font-bold text-xs uppercase px-3 py-1 rounded-lg">
                  {activePost.category}
                </span>
                <span className="text-xs text-neutral-500 font-semibold">
                  {activePost.date} • {activePost.readTime}
                </span>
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

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33] mt-4 leading-tight">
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
