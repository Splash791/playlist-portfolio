export function PhotoPlaceholder({
  label = "photo",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center border-2 border-dashed border-text-muted/40 text-xs uppercase tracking-wide text-text-muted ${className}`}
    >
      [{label}]
    </div>
  );
}
