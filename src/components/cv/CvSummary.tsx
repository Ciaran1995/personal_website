import styles from "./CvSummary.module.css";

type CvSummaryProps = {
    summary: string;
};

const CvSummary = ({ summary }: CvSummaryProps) => <p className={styles.summary}>{summary}</p>;

export default CvSummary;
