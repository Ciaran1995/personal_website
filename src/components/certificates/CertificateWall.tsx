import wallImage from "../../assets/images/certificates/blank_wall.jpg";
import ExternalLink from "../ui/ExternalLink";
import type { CertificateData } from "../../types";
import { certificateLink } from "./certificateLink";
import styles from "./CertificateWall.module.css";

type CertificateWallProps = {
    certificates: CertificateData[];
};

// Certificates hung as framed prints on a gallery wall.
const CertificateWall = ({ certificates }: CertificateWallProps) => (
    <div className={styles.wall} style={{ backgroundImage: `url(${wallImage})` }}>
        <ul className={styles.frames}>
            {certificates.map(certificate => {
                const link = certificateLink(certificate);
                const frame = (
                    <>
                        <span className={styles.frame}>
                            <img src={certificate.image} alt="" className={styles.print} loading="lazy" />
                        </span>
                        <span className={styles.plaque}>{certificate.title}</span>
                    </>
                );
                return (
                    <li key={certificate.title}>
                        {link ? (
                            <ExternalLink href={link} className={styles.item}>
                                {frame}
                            </ExternalLink>
                        ) : (
                            <div className={styles.item}>{frame}</div>
                        )}
                    </li>
                );
            })}
        </ul>
    </div>
);

export default CertificateWall;
