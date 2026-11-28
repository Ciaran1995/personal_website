import type { CertificateData } from "../../types";

// Prefer the online credential; fall back to the PDF.
export const certificateLink = (certificate: CertificateData): string | undefined =>
    certificate.url ?? certificate.file;
