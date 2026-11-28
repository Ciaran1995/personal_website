import { LinkButton } from "../ui/Button";
import type { CtaLink } from "../../types";
import styles from "./ContactCta.module.css";

type ContactCtaProps = {
    title: string;
    text: string;
    action: CtaLink;
};

const ContactCta = ({ title, text, action }: ContactCtaProps) => (
    <section className={styles.band} aria-labelledby="contact-cta-title">
        <h2 id="contact-cta-title" className={styles.title}>{title}</h2>
        <p className={styles.text}>{text}</p>
        <LinkButton to={action.to} variant={action.variant ?? "primary"}>{action.label}</LinkButton>
    </section>
);

export default ContactCta;
