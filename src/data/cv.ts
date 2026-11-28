import type { Cv } from "../types";

/*
 * Single source of truth for the CV. The CV page renders it, and the future
 * CV assistant will use it as context, so the two can't drift apart.
 *
 * TODO: replace placeholders. `updated` is an ISO date (YYYY-MM-DD).
 * To enable the download button, put the PDF in `public/` and set `pdfUrl`
 * (e.g. "/ciaran-mcdonnell-cv.pdf").
 */
const cv: Cv = {
    updated: "2026-11-28",
    summary: "A two or three sentence professional summary: your current focus, the kinds of problems you solve, and what you bring to a team.",
    experience: [
        {
            role: "Senior Data Scientist",
            organisation: "Company name",
            period: "Year – present",
            location: "City",
            highlights: [
                "A key achievement, ideally with a measurable outcome.",
                "Another responsibility or result.",
            ],
            tags: ["Python", "Machine learning"],
        },
        {
            role: "Data Scientist",
            organisation: "Company name",
            period: "Year – Year",
            location: "City",
            highlights: [
                "A key achievement, ideally with a measurable outcome.",
                "Another responsibility or result.",
            ],
            tags: ["SQL", "Statistics"],
        },
    ],
    education: [
        {
            qualification: "Ph.D. in Theoretical Physics",
            institution: "University of Nottingham",
            period: "Year – Year",
            details: "Thesis title or research area.",
        },
        {
            qualification: "Undergraduate degree",
            institution: "University name",
            period: "Year – Year",
        },
    ],
    publications: [
        {
            title: "Publication title",
            authors: "Author A, Author B",
            venue: "Journal name",
            year: 2020,
        },
        {
            title: "Publication title",
            authors: "Author A, Author B",
            venue: "Journal name",
            year: 2019,
        },
    ],
    skills: [
        { name: "Languages", skills: ["Python", "SQL"] },
        { name: "Machine learning", skills: ["scikit-learn", "PyTorch"] },
        { name: "Tools", skills: ["Git", "Docker"] },
    ],
};

export default cv;
