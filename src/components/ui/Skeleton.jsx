import styles from "./Skeleton.module.css";

/** Placeholder shaped like a product card. */
export function ProductCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <span className={`${styles.block} ${styles.media}`} />
      <span className={`${styles.block} ${styles.line} ${styles.short}`} />
      <span className={`${styles.block} ${styles.line} ${styles.medium}`} />
      <span className={`${styles.block} ${styles.line}`} />
    </div>
  );
}

/** `count` card placeholders, for use inside an existing grid container. One status message for screen readers. */
export function SkeletonCards({ count = 4, label = "Loading meals…" }) {
  return (
    <>
      <span className="visually-hidden" role="status">
        {label}
      </span>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </>
  );
}
