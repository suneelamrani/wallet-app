"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import { HELP_ARTICLES, HELP_TRENDING } from "@/lib/constants";

export default function HelpCenterPage() {
  const [query, setQuery] = useState("");

  const articles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_ARTICLES;
    return HELP_ARTICLES.filter((article) =>
      `${article.title} ${article.description} ${article.category}`
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <PageContainer backHref="/services" maxWidth="max-w-[1600px]" glow>
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="wallet-heading text-2xl sm:text-4xl text-white">
            How can we help you?
          </h1>
          <p className="wallet-subtitle mx-auto max-w-lg">
            Demonstration help articles. They do not open live support and never
            ask for secrets.
          </p>

          <label className="relative mx-auto block max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles"
              className="w-full rounded-xl border border-[#292929] bg-[#151515] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-[#777777] focus:border-[#A34DFF]"
            />
          </label>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#999999]">
            Trending topics
          </h2>
          <div className="flex flex-wrap gap-2">
            {HELP_TRENDING.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setQuery(topic)}
                className="rounded-full border border-[#292929] bg-[#151515] px-3 py-1.5 text-xs text-zinc-300 transition hover:border-[#A34DFF]/50 hover:text-white cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-xl border border-[#292929] bg-[#151515] p-5"
            >
              <span className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#A34DFF]">
                {article.category}
              </span>
              <h3 className="mb-2 text-sm font-semibold text-white">
                {article.title}
              </h3>
              <p className="mb-4 flex-1 text-xs leading-relaxed text-[#999999]">
                {article.description}
              </p>
              <span className="text-xs font-medium text-zinc-300">
                View more
              </span>
            </article>
          ))}
        </div>

        {articles.length === 0 ? (
          <p className="text-center text-sm text-[#999999]">
            No demonstration articles match that search.
          </p>
        ) : null}
      </div>
    </PageContainer>
  );
}
