import Certificate from "../components/Certificate"
import type { CertificateData } from "../types"

type CertificatesPageProps = {
  certificate: CertificateData;
};

const CertificatesPage = ({ certificate }: CertificatesPageProps) => {
  return (
    <div>
      <Certificate certificate={certificate}/>
    </div>
  );
}

export default CertificatesPage;


