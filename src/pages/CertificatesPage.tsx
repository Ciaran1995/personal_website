import Certificate, { type CertificateData } from "../components/Certificate"

type CertificatesPageProps = {
  certificate: CertificateData;
};

const CertificatesPage = ({ certificate }: CertificatesPageProps) => {
  const example = "can do something here";
  return (
    <div>
      <Certificate certificate={certificate}/>
    </div>
  );
}

export default CertificatesPage;


