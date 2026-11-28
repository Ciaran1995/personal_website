import Card from "../ui/Card";
import Tag from "../ui/Tag";
import ExternalLink from "../ui/ExternalLink";
import type { CertificateData } from "../../types";
import { formatMonth } from "../../utils/formatMonth";
import { certificateLink } from "./certificateLink";
import styles from "./CertificateCard.module.css";

type CertificateCardProps = {
    certificate: CertificateData;
};

const CertificateCard = ({ certificate }: CertificateCardProps) => {
    const link = certificateLink(certificate);
    return (
        <Card as="article" interactive className={styles.card}>
            <img src={certificate.image} alt="" className={styles.thumbnail} loading="lazy" />
            <h2 className={styles.title}>{certificate.title}</h2>
            <p className={styles.meta}>
                {certificate.issuer} · <time dateTime={certificate.completed}>{formatMonth(certificate.completed)}</time>
            </p>
            {certificate.skills.length > 0 && (
                <ul className={styles.skills} aria-label="Skills covered">
                    {certificate.skills.map(skill => <li key={skill}><Tag>{skill}</Tag></li>)}
                </ul>
            )}
            {link && (
                <ExternalLink href={link} className={styles.link}>
                    {certificate.url ? "View credential" : "View certificate"}
                </ExternalLink>
            )}
        </Card>
    );
};

export default CertificateCard;
