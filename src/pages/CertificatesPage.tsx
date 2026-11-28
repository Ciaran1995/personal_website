import { useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import EmptyState from "../components/ui/EmptyState";
import CertificateGrid from "../components/certificates/CertificateGrid";
import CertificateWall from "../components/certificates/CertificateWall";
import ViewToggle from "../components/certificates/ViewToggle";
import certificates from "../data/certificates";
import styles from "./CertificatesPage.module.css";

type View = "grid" | "wall";

const viewOptions: { value: View; label: string }[] = [
  { value: "grid", label: "Grid" },
  { value: "wall", label: "Wall" },
];

const CertificatesPage = () => {
  const [view, setView] = useState<View>("grid");

  return (
    <>
      <PageHeader
        eyebrow="Certificates"
        title="Certificates"
        intro="Courses I've completed to keep learning."
      />
      <Section>
        {certificates.length === 0 ? (
          <EmptyState title="Certificates coming soon" />
        ) : (
          <>
            <div className={styles.toolbar}>
              <ViewToggle label="Certificate view" options={viewOptions} value={view} onChange={setView} />
            </div>
            {view === "grid"
              ? <CertificateGrid certificates={certificates} />
              : <CertificateWall certificates={certificates} />}
          </>
        )}
      </Section>
    </>
  );
};

export default CertificatesPage;
