"use client";

import React, { useState, useEffect, useMemo } from "react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { RESEARCH_RESOURCES, ResearchResource } from "@/lib/content";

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
    document.title = "Research | Delegato";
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            MUN Research
          </h1>
          <p className="text-lg text-blue-100 mt-3 max-w-2xl">
            Primary sources, UN treaty archives, and committee reading lists for preparing your position papers and speeches.
          </p>

          <div className="mt-8 space-y-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search UNSC, ICJ, AIPPM, treaties, position papers..."
              className="w-full max-w-xl bg-white text-[#0B1B33] rounded-xl px-4 py-3.5 text-base font-medium outline-none placeholder:text-neutral-400"
            />

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-base font-bold transition-colors cursor-pointer ${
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

      <section className="bg-white text-[#0B1B33] py-12 sm:py-16 flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="py-10">
              <p className="text-lg font-bold text-[#0B1B33]">No research guides match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 bg-[#1560BD] text-white px-5 py-2.5 rounded-lg font-bold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div>
              {filtered.map((item, idx) => (
                <article
                  key={item.id}
                  className={`py-8 sm:py-10 border-t border-neutral-200 ${
                    idx === filtered.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="text-base font-bold text-[#1560BD]">
                    {item.category}
                  </div>

                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B1B33] mt-1">
                    {item.title}
                  </h2>

                  <p className="text-base sm:text-lg text-neutral-700 mt-3 leading-relaxed max-w-3xl">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-1 text-base text-neutral-800">
                    {item.keyTopics.map((topic) => (
                      <li key={topic}>• {topic}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {item.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#1560BD] hover:underline"
                      >
                        {l.label} ({l.source}) →
                      </a>
                    ))}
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
