import type { ReactNode } from "react";
import styles from "./Timeline.module.css";

type TimelineProps = {
    children: ReactNode;
};

export const Timeline = ({ children }: TimelineProps) => (
    <ol className={styles.timeline}>{children}</ol>
);

type TimelineItemProps = {
    title: string;
    period: string;
    subtitle?: string;
    headingLevel?: "h3" | "h4";
    children?: ReactNode;
};

export const TimelineItem = ({ title, period, subtitle, headingLevel: Heading = "h3", children }: TimelineItemProps) => (
    <li className={styles.item}>
        <p className={styles.period}>{period}</p>
        <Heading className={styles.title}>{title}</Heading>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.body}>{children}</div>}
    </li>
);

export default Timeline;
