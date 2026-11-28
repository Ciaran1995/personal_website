import Card from "../ui/Card";
import type { Interest } from "../../types";
import styles from "./InterestCard.module.css";

type InterestCardProps = {
    interest: Interest;
};

const InterestCard = ({ interest }: InterestCardProps) => (
    <Card className={styles.card}>
        {interest.icon && <img src={interest.icon} alt="" className={styles.icon} />}
        <h3 className={styles.title}>{interest.title}</h3>
        <p className={styles.info}>{interest.info}</p>
    </Card>
);

export default InterestCard;
