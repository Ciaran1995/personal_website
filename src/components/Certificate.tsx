export type CertificateData = {
    image: string;
    url: string;
};

type CertificateProps = {
    certificate: CertificateData;
};

const Certificate = ({ certificate }: CertificateProps) => {
    return (
    <div className = "certificate-container">
        <a href = {certificate.url} target="_blank">
        <img className = "certificate" src = {certificate.image}/>
        </a>
    </div>
    )
};

// Return the component
export default Certificate;