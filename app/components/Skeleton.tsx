/**
 * Skeleton primitive — shimmering block placeholder for content that's
 * still loading. Pass `dark` for use on dark surfaces.
 */
export default function Skeleton({
  className = "",
  dark = false,
  style,
}: {
  className?: string;
  dark?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`${dark ? "skeleton-dark" : "skeleton"} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}
