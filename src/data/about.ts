// Content for the About page. TODO: replace placeholders.
import type { JourneyStep } from "../types";

export const aboutIntro: string[] = [
    "A few paragraphs introducing yourself: who you are, what you do day to day, and what drives you.",
    "A second paragraph on what you enjoy most about your work, and the kinds of problems you like solving.",
];

// Most recent first.
export const journey: JourneyStep[] = [
    {
        period: "Year – present",
        title: "Senior Data Scientist",
        description: "What you focus on now and the impact you have.",
    },
    {
        period: "Year – Year",
        title: "First data science role",
        description: "How you made the move from physics into data science, and what you learned.",
    },
    {
        period: "Year – Year",
        title: "Ph.D. in Theoretical Physics, University of Nottingham",
        description: "Your research area in a sentence, and the skills it gave you.",
    },
];
