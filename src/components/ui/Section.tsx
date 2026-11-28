import { useId, type ReactNode } from "react";
import SectionHeading from "./SectionHeading";
import styles from "./Section.module.css";

type SectionProps = {
    title?: string;
    eyebrow?: string;
    id?: string;
    className?: string;
    children: ReactNode;
};

const Section = ({ title, eyebrow, id, className, children }: SectionProps) => {
    const headingId = useId();
    return (
        <section
            id={id}
            className={className ? `${styles.section} ${className}` : styles.section}
            aria-labelledby={title ? headingId : undefined}
        >
            {title && <SectionHeading id={headingId} title={title} eyebrow={eyebrow} />}
            {children}
        </section>
    );
};

export default Section;
