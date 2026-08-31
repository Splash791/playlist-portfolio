import { travelEntries } from "@/content/travel";
import { TravelMap } from "@/components/travel/TravelMap";
import { TravelFeedEntry } from "@/components/travel/TravelFeedEntry";

export default function TravelPlaylistPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm uppercase tracking-wide text-text-muted">Playlist</p>
        <h1 className="font-serif text-4xl text-text-primary">On the Road</h1>
      </header>

      <TravelMap entries={travelEntries} />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {travelEntries.map((entry, i) => (
          <TravelFeedEntry key={entry.slug} entry={entry} size={i % 3 === 0 ? "lg" : "sm"} />
        ))}
      </div>
    </div>
  );
}
