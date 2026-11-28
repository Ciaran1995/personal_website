import Card from "../ui/Card";
import type { Hobby } from "../../types";
import styles from "./HobbyGrid.module.css";

type HobbyGridProps = {
    hobbies: Hobby[];
};

const HobbyGrid = ({ hobbies }: HobbyGridProps) => (
    <ul className={styles.grid}>
        {hobbies.map(hobby => (
            <li key={hobby.title}>
                <Card className={styles.card}>
                    <h3 className={styles.title}>{hobby.title}</h3>
                    <p className={styles.description}>{hobby.description}</p>
                </Card>
            </li>
        ))}
    </ul>
);

export default HobbyGrid;
