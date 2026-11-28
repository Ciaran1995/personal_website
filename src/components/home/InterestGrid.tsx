import InterestCard from "./InterestCard";
import type { Interest } from "../../types";
import styles from "./InterestGrid.module.css";

type InterestGridProps = {
    interests: Interest[];
};

const InterestGrid = ({ interests }: InterestGridProps) => (
    <ul className={styles.grid}>
        {interests.map(interest => (
            <li key={interest.title}>
                <InterestCard interest={interest} />
            </li>
        ))}
    </ul>
);

export default InterestGrid;
