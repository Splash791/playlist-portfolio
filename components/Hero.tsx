export function Hero({
  name,
  tagline,
  imageSrc,
}: {
  name: string;
  tagline: string;
  imageSrc: string;
}) {
  return (
    <section className="relative h-[420px] w-full overflow-hidden rounded-2xl">
      {imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center border-2 border-dashed border-text-muted/40 text-text-muted">
          [photo]
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <div className="absolute bottom-6 left-6 flex items-center gap-4">
        <button
          type="button"
          aria-label="Play"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-bg shadow-lg transition hover:bg-accent-hover"
        >
          &#9654;
        </button>
        <div>
          <h1 className="text-5xl font-semibold text-text-primary">{name}</h1>
          <p className="text-text-muted">{tagline}</p>
        </div>
      </div>
    </section>
  );
}
