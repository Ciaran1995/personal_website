import Card from "../ui/Card";
import type { Now } from "../../types";
import styles from "./NowCard.module.css";

type NowCardProps = {
    now: Now;
};

const formatMonth = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const NowCard = ({ now }: NowCardProps) => (
    <Card className={styles.card}>
        <dl className={styles.list}>
            {now.items.map(item => (
                <div key={item.label} className={styles.row}>
                    <dt className={styles.label}>{item.label}</dt>
                    <dd className={styles.text}>{item.text}</dd>
                </div>
            ))}
        </dl>
        <p className={styles.updated}>
            Last updated <time dateTime={now.updated}>{formatMonth(now.updated)}</time>
        </p>
    </Card>
);

export default NowCard;
