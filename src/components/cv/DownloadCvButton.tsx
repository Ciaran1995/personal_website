import { Button, LinkButton } from "../ui/Button";

type DownloadCvButtonProps = {
    pdfUrl?: string;
};

const DownloadCvButton = ({ pdfUrl }: DownloadCvButtonProps) =>
    pdfUrl ? (
        <LinkButton href={pdfUrl} download>Download PDF</LinkButton>
    ) : (
        <Button variant="secondary" disabled>PDF coming soon</Button>
    );

export default DownloadCvButton;
