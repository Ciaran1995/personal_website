import type { ReactNode } from "react";
import styles from "./Tag.module.css";

type TagProps = {
    children: ReactNode;
};

const Tag = ({ children }: TagProps) => <span className={styles.tag}>{children}</span>;

export default Tag;
