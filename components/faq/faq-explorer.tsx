"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { FAQ_ITEMS, FAQ_CATEGORIES } from "@/constants/faq";
import { Accordion } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function FaqExplorer() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        item.question.toLowerCase().includes(query.toLowerCase()) ||
        item.answer.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a question..."
          className="pl-11"
        />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        {filtered.length > 0 ? (
          <Accordion items={filtered} />
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            No questions matched your search. Try a different keyword.
          </p>
        )}
      </div>
    </div>
  );
}
