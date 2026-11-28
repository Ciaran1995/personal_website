import Card from "../ui/Card";
import CopyButton from "../ui/CopyButton";
import styles from "./ContactCard.module.css";

type ContactCardProps = {
    email: string;
    location: string;
    timeZone: string;
    responseTime: string;
};

const ContactCard = ({ email, location, timeZone, responseTime }: ContactCardProps) => (
    <Card className={styles.card}>
        <p className={styles.label}>Email</p>
        <a href={`mailto:${email}`} className={styles.email}>{email}</a>
        <div className={styles.actions}>
            <CopyButton text={email} label="Copy email" />
        </div>
        <dl className={styles.details}>
            <div>
                <dt>Location</dt>
                <dd>{location}</dd>
            </div>
            <div>
                <dt>Time zone</dt>
                <dd>{timeZone}</dd>
            </div>
        </dl>
        <p className={styles.note}>{responseTime}</p>
    </Card>
);

export default ContactCard;
