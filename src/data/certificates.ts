import reactThumb from "../assets/images/certificates/thumbnails/react-essential-training.png";
import reactPdf from "../assets/images/certificates/CertificateOfCompletion_React Essential Training.pdf";
import javascriptImage from "../assets/images/certificates/CertificateOfCompletion_JavaScript_Essential_Training.png";
import cssThumb from "../assets/images/certificates/thumbnails/css-essential-training-2023.png";
import cssPdf from "../assets/images/certificates/CertificateOfCompletion_CSS Essential Training 2023.pdf";
import htmlThumb from "../assets/images/certificates/thumbnails/html-essential-training.png";
import htmlPdf from "../assets/images/certificates/CertificateOfCompletion_HTML Essential Training (1).pdf";
import llmThumb from "../assets/images/certificates/thumbnails/finetuning-for-llms-from-beginner-to-advanced.png";
import llmPdf from "../assets/images/certificates/CertificateOfCompletion_FineTuning for LLMs from Beginner to Advanced.pdf";
import type { CertificateData } from "../types";

/*
 * Newest first. `completed` is an ISO date (YYYY-MM-DD). Cards link to `url`
 * (online credential) if set, otherwise to `file` (the PDF).
 * Thumbnails for PDF certificates live in certificates/thumbnails/.
 */
const certificates: CertificateData[] = [
    {
        title: "React Essential Training",
        issuer: "LinkedIn Learning",
        completed: "2025-11-17",
        skills: ["Web Development", "React.js", "Front-End Development"],
        image: reactThumb,
        file: reactPdf,
    },
    {
        title: "JavaScript Essential Training",
        issuer: "LinkedIn Learning",
        completed: "2025-10-06",
        skills: ["JavaScript"],
        image: javascriptImage,
        url: "https://www.linkedin.com/learning/certificates/2930027f19e72ec8dc698401599851bce7bbd0ca60419dfca2db24aad6df0417?trk=share_certificate",
    },
    {
        title: "CSS Essential Training (2023)",
        issuer: "LinkedIn Learning",
        completed: "2025-08-28",
        skills: ["CSS"],
        image: cssThumb,
        file: cssPdf,
    },
    {
        title: "HTML Essential Training",
        issuer: "LinkedIn Learning",
        completed: "2025-07-29",
        skills: ["Web Development", "Front-End Development", "HTML"],
        image: htmlThumb,
        file: htmlPdf,
    },
    {
        title: "Fine-Tuning for LLMs: from Beginner to Advanced",
        issuer: "LinkedIn Learning",
        completed: "2024-10-31",
        skills: ["Large Language Models (LLM)", "Artificial Intelligence (AI)", "Generative AI"],
        image: llmThumb,
        file: llmPdf,
    },
];

export default certificates;
