import Certificate from "../components/Certificate"
import certificates from "../data/certificates"

const CertificatesPage = () => {
  return (
    <div>
      {certificates.map(certificate => (
        <Certificate key={certificate.url} certificate={certificate}/>
      ))}
    </div>
  );
}

export default CertificatesPage;
