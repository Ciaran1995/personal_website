import styles from "./CardSkeleton.module.css";

// Loading placeholder shaped like a content card.
const CardSkeleton = () => (
    <div className={styles.skeleton} aria-hidden="true">
        <span className={`${styles.line} ${styles.short}`} />
        <span className={`${styles.line} ${styles.title}`} />
        <span className={styles.line} />
        <span className={styles.line} />
        <span className={`${styles.line} ${styles.medium}`} />
    </div>
);

export default CardSkeleton;
