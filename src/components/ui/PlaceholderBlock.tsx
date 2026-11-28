import type { ReactNode } from "react";
import styles from "./PlaceholderBlock.module.css";

type PlaceholderBlockProps = {
    title?: string;
    children?: ReactNode;
};

// Clearly marked stand-in for content that hasn't been written yet.
const PlaceholderBlock = ({ title = "Coming soon", children }: PlaceholderBlockProps) => (
    <div className={styles.placeholder}>
        <p className={styles.label}>{title}</p>
        {children && <div className={styles.body}>{children}</div>}
    </div>
);

export default PlaceholderBlock;
