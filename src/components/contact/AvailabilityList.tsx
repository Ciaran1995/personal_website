import Card from "../ui/Card";
import Tag from "../ui/Tag";
import type { Availability, AvailabilityStatus } from "../../types";
import styles from "./AvailabilityList.module.css";

type AvailabilityListProps = {
    availability: Availability;
};

const statusText: Record<AvailabilityStatus, string> = {
    open: "Available",
    limited: "Limited availability",
    closed: "Not currently available",
};

const AvailabilityList = ({ availability }: AvailabilityListProps) => (
    <Card className={styles.card}>
        <p className={styles.status}>
            <span className={`${styles.dot} ${styles[availability.status]}`} aria-hidden="true" />
            {statusText[availability.status]}
        </p>
        <h2 className={styles.headline}>{availability.headline}</h2>
        {availability.openTo.length > 0 && (
            <>
                <p className={styles.label}>Open to</p>
                <ul className={styles.list}>
                    {availability.openTo.map(item => <li key={item}><Tag>{item}</Tag></li>)}
                </ul>
            </>
        )}
    </Card>
);

export default AvailabilityList;
