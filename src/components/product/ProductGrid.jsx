import EmptyState from "../ui/EmptyState.jsx";
import ErrorState from "../ui/ErrorState.jsx";
import { SkeletonCards } from "../ui/Skeleton.jsx";

/**
 * Grid that handles the loading / error / empty states around a list of items.
 * `renderItem(item)` draws one card; `empty` is the EmptyState props for no results.
 */
export default function ProductGrid({
  items,
  loading,
  error,
  onRetry,
  renderItem,
  empty,
  className = "grid grid--4",
  skeletonCount = 4,
  id,
}) {
  let content;
  if (error) content = <ErrorState error={error} onRetry={onRetry} />;
  else if (loading || !items) content = <SkeletonCards count={skeletonCount} />;
  else if (!items.length) content = <EmptyState {...empty} />;
  else content = items.map(renderItem);

  return (
    <div className={className} id={id} aria-live="polite" aria-busy={loading || undefined}>
      {content}
    </div>
  );
}
