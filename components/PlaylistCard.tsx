import Link from "next/link";
import { CoverImage } from "./CoverImage";

export function PlaylistCard({
  slug,
  title,
  coverImage,
  trackCount,
  size = "md",
}: {
  slug: string;
  title: string;
  coverImage: string;
  trackCount: number;
  size?: "lg" | "md";
}) {
  return (
    <Link href={`/playlist/${slug}`} className={`group block ${size === "lg" ? "col-span-2 row-span-2" : ""}`}>
      <CoverImage
        src={coverImage}
        alt={title}
        className={`w-full rounded-xl transition group-hover:scale-[1.02] ${
          size === "lg" ? "aspect-[4/3]" : "aspect-square"
        }`}
      />
      <h3 className="mt-2 font-medium text-text-primary">{title}</h3>
      <p className="text-sm text-text-muted">{trackCount} tracks</p>
    </Link>
  );
}
