import ExternalLink from "../ui/ExternalLink";
import type { Publication } from "../../types";
import styles from "./PublicationList.module.css";

type PublicationListProps = {
    publications: Publication[];
};

const PublicationList = ({ publications }: PublicationListProps) => (
    <ol className={styles.list}>
        {publications.map(publication => (
            <li key={`${publication.title}-${publication.year}-${publication.venue}`} className={styles.item}>
                <p className={styles.title}>
                    {publication.url
                        ? <ExternalLink href={publication.url}>{publication.title}</ExternalLink>
                        : publication.title}
                </p>
                <p className={styles.meta}>
                    {publication.authors} · <cite>{publication.venue}</cite> · {publication.year}
                </p>
            </li>
        ))}
    </ol>
);

export default PublicationList;
