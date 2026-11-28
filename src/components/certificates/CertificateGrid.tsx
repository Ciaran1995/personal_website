import CertificateCard from "./CertificateCard";
import type { CertificateData } from "../../types";
import styles from "./CertificateGrid.module.css";

type CertificateGridProps = {
    certificates: CertificateData[];
};

const CertificateGrid = ({ certificates }: CertificateGridProps) => (
    <ul className={styles.grid}>
        {certificates.map(certificate => (
            <li key={certificate.title}>
                <CertificateCard certificate={certificate} />
            </li>
        ))}
    </ul>
);

export default CertificateGrid;
