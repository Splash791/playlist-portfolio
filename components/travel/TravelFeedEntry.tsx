"use client";

import { useState } from "react";
import { CoverImage } from "@/components/CoverImage";
import type { TravelEntry } from "@/content/travel";

export function TravelFeedEntry({ entry, size }: { entry: TravelEntry; size: "lg" | "md" }) {
  const [open, setOpen] = useState(false);
  const isLong = entry.story.length > 140;

  return (
    <article id={entry.slug} className={size === "lg" ? "sm:col-span-2" : ""}>
      <CoverImage
        src={entry.coverPhoto}
        alt={entry.place}
        className={size === "lg" ? "aspect-[16/9] w-full rounded-xl" : "aspect-[4/3] w-full rounded-xl"}
      />
      <h3 className="mt-3 font-serif text-xl text-text-primary">{entry.place}</h3>
      <p className="text-sm text-text-muted">{entry.dateRange}</p>
      <p className="mt-2 text-text-primary">{open || !isLong ? entry.story : `${entry.story.slice(0, 140)}...`}</p>
      {isLong && (
        <button type="button" className="mt-1 text-sm text-accent" onClick={() => setOpen((prev) => !prev)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}
