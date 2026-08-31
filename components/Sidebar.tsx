"use client";

import { useState } from "react";
import Link from "next/link";
import { PLAYLISTS } from "@/content/playlists";
import { getTopItemsForPlaylist } from "@/lib/content-helpers";

export function Sidebar() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r border-text-muted/20 bg-bg-elevated p-6">
      <Link href="/" className="text-lg font-semibold text-text-primary">
        Tyler Quach
      </Link>

      <Link href="/" className="text-sm text-text-muted hover:text-text-primary">
        Home
      </Link>

      <nav>
        <p className="mb-2 text-xs uppercase tracking-wide text-text-muted">Playlists</p>
        <ul className="space-y-1">
          {PLAYLISTS.map((playlist) => {
            const isOpen = expandedSlug === playlist.slug;
            const items = getTopItemsForPlaylist(playlist.slug);

            return (
              <li key={playlist.slug}>
                <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-bg">
                  <Link href={`/playlist/${playlist.slug}`} className="text-text-primary">
                    {playlist.title}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? "Collapse" : "Expand"} ${playlist.title}`}
                    className="px-2 text-text-muted hover:text-text-primary"
                    onClick={() => setExpandedSlug(isOpen ? null : playlist.slug)}
                  >
                    {isOpen ? "-" : "+"}
                  </button>
                </div>
                {isOpen && (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-text-muted/20 pl-3">
                    {items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="block truncate text-sm text-text-muted hover:text-text-primary">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-bg px-3 py-1 text-xs text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Open to work
        </span>
      </div>
    </aside>
  );
}
