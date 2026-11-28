import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import DownloadCvButton from "./DownloadCvButton";

describe("DownloadCvButton", () => {
    it("offers the PDF as a download when one is available", () => {
        render(<DownloadCvButton pdfUrl="/cv.pdf" />);
        const link = screen.getByRole("link", { name: "Download PDF" });
        expect(link).toHaveAttribute("href", "/cv.pdf");
        expect(link).toHaveAttribute("download");
    });

    it("shows a disabled placeholder until a PDF is added", () => {
        render(<DownloadCvButton />);
        expect(screen.getByRole("button", { name: "PDF coming soon" })).toBeDisabled();
        expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
});
