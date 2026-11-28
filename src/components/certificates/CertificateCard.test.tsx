import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CertificateCard from "./CertificateCard";
import type { CertificateData } from "../../types";

const certificate: CertificateData = {
    title: "React Essential Training",
    issuer: "LinkedIn Learning",
    completed: "2025-11-17",
    skills: ["React.js"],
    image: "/thumb.png",
    file: "/cert.pdf",
};

describe("CertificateCard", () => {
    it("links to the online credential when there is one", () => {
        render(<CertificateCard certificate={{ ...certificate, url: "https://example.com/cred" }} />);
        expect(screen.getByRole("link", { name: /View credential/ })).toHaveAttribute("href", "https://example.com/cred");
    });

    it("falls back to the PDF", () => {
        render(<CertificateCard certificate={certificate} />);
        expect(screen.getByRole("link", { name: /View certificate/ })).toHaveAttribute("href", "/cert.pdf");
        expect(screen.getByText(/November 2025/)).toBeInTheDocument();
    });
});
