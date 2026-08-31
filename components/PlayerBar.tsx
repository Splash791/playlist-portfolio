export function PlayerBar() {
  return (
    <footer className="sticky bottom-0 flex items-center justify-between border-t border-text-muted/20 bg-bg-elevated px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded border-2 border-dashed border-text-muted/40" />
        <div>
          <p className="text-sm font-medium text-text-primary">Nothing queued</p>
          <p className="text-xs text-text-muted">Pick a track from any playlist</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-text-muted">
        <button type="button" aria-label="Previous" disabled className="opacity-40">
          &#9198;&#xFE0E;
        </button>
        <button
          type="button"
          aria-label="Play"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg"
        >
          &#9654;
        </button>
        <button type="button" aria-label="Next" disabled className="opacity-40">
          &#9197;&#xFE0E;
        </button>
      </div>
    </footer>
  );
}
