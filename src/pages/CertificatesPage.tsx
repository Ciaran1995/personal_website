import Certificate, { type CertificateData } from "../components/Certificate"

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


