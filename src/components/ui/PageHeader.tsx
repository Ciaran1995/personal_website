import type { ReactNode } from "react";
import styles from "./PageHeader.module.css";

type PageHeaderProps = {
    title: string;
    eyebrow?: string;
    intro?: ReactNode;
    actions?: ReactNode;
};

const PageHeader = ({ title, eyebrow, intro, actions }: PageHeaderProps) => (
    <header className={styles.pageHeader}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
    </header>
);

export default PageHeader;
