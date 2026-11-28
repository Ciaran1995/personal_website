import type { Principle } from "../../types";
import styles from "./PrinciplesList.module.css";

type PrinciplesListProps = {
    principles: Principle[];
};

const PrinciplesList = ({ principles }: PrinciplesListProps) => (
    <ol className={styles.list}>
        {principles.map((principle, index) => (
            <li key={principle.title} className={styles.item}>
                <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.title}>{principle.title}</h3>
                <p className={styles.description}>{principle.description}</p>
            </li>
        ))}
    </ol>
);

export default PrinciplesList;
