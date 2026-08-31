"use client";

import { useState, type ReactNode } from "react";
import { CoverImage } from "./CoverImage";

export function TrackRow({
  index,
  title,
  subtitle,
  coverImage,
  meta,
  id,
  children,
}: {
  index: number;
  title: string;
  subtitle: string;
  coverImage: string;
  meta?: string;
  id?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const hasContent = children !== undefined && children !== null && children !== false;
  const panelId = id ? `${id}-panel` : undefined;

  const rowInner = (
    <>
      <span className="w-6 text-sm text-text-muted">{index}</span>
      <CoverImage src={coverImage} alt={title} className="h-12 w-12 shrink-0 rounded" />
      <span className="flex-1">
        <span className="block font-medium text-text-primary">{title}</span>
        {subtitle && <span className="block text-sm text-text-muted">{subtitle}</span>}
      </span>
      {meta && <span className="text-sm text-text-muted">{meta}</span>}
    </>
  );

  return (
    <div id={id} className="border-b border-text-muted/10">
      {hasContent ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center gap-4 py-3 text-left"
          onClick={() => setOpen((prev) => !prev)}
        >
          {rowInner}
        </button>
      ) : (
        <div className="flex w-full items-center gap-4 py-3 text-left">{rowInner}</div>
      )}
      {hasContent && open && (
        <div id={panelId} className="pb-4 pl-10">
          {children}
        </div>
      )}
    </div>
  );
}
