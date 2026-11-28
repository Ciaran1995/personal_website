import type { ReactNode } from "react";
import styles from "./EmptyState.module.css";

type EmptyStateProps = {
    title: string;
    children?: ReactNode;
    action?: ReactNode;
};

const EmptyState = ({ title, children, action }: EmptyStateProps) => (
    <div className={styles.empty} role="status">
        <p className={styles.title}>{title}</p>
        {children && <div className={styles.body}>{children}</div>}
        {action && <div className={styles.action}>{action}</div>}
    </div>
);

export default EmptyState;
