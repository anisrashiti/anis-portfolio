export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      AR<span className="brand-mark-dot">.</span>
    </span>
  );
}
