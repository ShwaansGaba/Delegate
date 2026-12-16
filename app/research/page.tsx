"use client";

import React, { useState, useEffect, useMemo } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { RESEARCH_RESOURCES, ResearchResource } from "@/lib/content";
import { ExternalLink, BookOpen, Search } from "lucide-react";

const CATEGORIES: ("All" | ResearchResource["category"])[] = [
  "All",
  "Procedural",
  "UNSC & Security",
  "Human Rights",
  "Indian Committees",
  "Economics & Treaties",
];

export default function ResearchPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ResearchResource["category"]>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "MUN Research Hub | Delegato";
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_RESOURCES.filter((res) => {
      if (selectedCategory !== "All" && res.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.summary.toLowerCase().includes(q) ||
        res.keyTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-[#1560BD] text-white font-body flex flex-col">
      <PublicNavbar />

      <section className="bg-[#1560BD] pt-12 sm:pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            MUN Research Hub
          </h1>
          <p className="text-lg text-blue-100 mt-3 max-w-2xl">
            Curated primary sources, UN treaty archives, and committee briefs for preparing strong position papers and speeches.
          </p>

          {/* Search & Category Filters */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search UNSC, ICJ, AIPPM, treaties, position papers..."
                className="w-full bg-white text-[#0B1B33] rounded-xl pl-12 pr-4 py-3.5 text-base font-medium outline-none placeholder:text-neutral-400"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#FFD23F] text-[#0B1B33]"
                      : "bg-[#0F4C96] text-white border border-white/20 hover:bg-white/15"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F8FE] text-[#0B1B33] py-12 sm:py-16 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#D6E6F9]">
              <p className="text-lg font-bold text-[#0B1B33]">No research guides match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 bg-[#1560BD] text-white px-5 py-2.5 rounded-xl font-bold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D0E1F9] flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 bg-[#EAF1FB] text-[#1560BD] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-lg">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{item.category}</span>
                    </div>

                    <h2 className="font-heading font-extrabold text-2xl text-[#0B1B33] mt-3">
                      {item.title}
                    </h2>

                    <p className="text-base text-neutral-700 mt-3 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="mt-5">
                      <div className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        Key Study Topics
                      </div>
                      <ul className="space-y-1.5 text-sm sm:text-base text-[#1F3554] font-medium">
                        {item.keyTopics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="text-[#1560BD] font-extrabold">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-neutral-100 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Verified Official Sources
                    </div>
                    <div className="flex flex-col gap-2">
                      {item.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 bg-[#F8FBFF] hover:bg-[#EAF1FB] border border-[#D6E6F9] rounded-xl px-4 py-2.5 text-sm sm:text-base font-bold text-[#1560BD] transition-colors"
                        >
                          <span className="truncate">{l.label}</span>
                          <span className="flex items-center gap-1 text-xs text-neutral-500 shrink-0">
                            {l.source}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
