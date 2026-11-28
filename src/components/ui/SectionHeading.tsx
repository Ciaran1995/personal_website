import type { ElementType } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
    title: string;
    eyebrow?: string;
    id?: string;
    as?: ElementType;
};

const SectionHeading = ({ title, eyebrow, id, as: Heading = "h2" }: SectionHeadingProps) => (
    <div className={styles.heading}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <Heading id={id} className={styles.title}>{title}</Heading>
    </div>
);

export default SectionHeading;
