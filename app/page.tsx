import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PlaylistCard } from "@/components/PlaylistCard";
import { TrackRow } from "@/components/TrackRow";
import { projects } from "@/content/projects";
import { experienceEntries } from "@/content/experience";
import { PLAYLISTS } from "@/content/playlists";
import { profile } from "@/content/profile";
import { getLatestProject, getTopTracks, getTrackCount } from "@/lib/content-helpers";

export default function Home() {
  const latest = getLatestProject(projects);
  const topTracks = getTopTracks(projects, experienceEntries);

  return (
    <div className="space-y-12">
      <Hero name={profile.name} tagline={profile.tagline} imageSrc="" />

      {latest && (
        <section>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Latest Release</h2>
          <Link
            href={`/playlist/projects#${latest.slug}`}
            className="block max-w-md rounded-xl border border-text-muted/20 bg-bg-elevated p-4 transition hover:border-accent"
          >
            <p className="text-sm text-text-muted">{latest.dateRange}</p>
            <p className="text-xl font-medium text-text-primary">{latest.title}</p>
            <p className="text-text-muted">{latest.oneLiner}</p>
          </Link>
        </section>
      )}

      {topTracks.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Top Tracks</h2>
          <div>
            {topTracks.map((track, i) => (
              <TrackRow key={track.href} index={i + 1} title={track.title} subtitle={track.subtitle} coverImage={track.coverImage}>
                <Link href={track.href} className="text-sm text-accent">
                  Go to full entry
                </Link>
              </TrackRow>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Playlists</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {PLAYLISTS.map((playlist) => (
            <PlaylistCard
              key={playlist.slug}
              slug={playlist.slug}
              title={playlist.title}
              coverImage={playlist.coverImage}
              trackCount={getTrackCount(playlist.slug)}
              size={playlist.size}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
