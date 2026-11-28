// Content for the About page. TODO: replace placeholders.
import type { Hobby, JourneyStep, Principle } from "../types";

export const aboutHeader = {
    eyebrow: "About",
    title: "About me",
    intro: "The longer story behind the CV.",
};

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

export const principles: Principle[] = [
    {
        title: "Principle one",
        description: "A short description of a value or habit that shapes how you work.",
    },
    {
        title: "Principle two",
        description: "A short description of a value or habit that shapes how you work.",
    },
    {
        title: "Principle three",
        description: "A short description of a value or habit that shapes how you work.",
    },
];

export const hobbies: Hobby[] = [
    { title: "Hobby one", description: "A line about something you enjoy outside work." },
    { title: "Hobby two", description: "A line about something you enjoy outside work." },
    { title: "Hobby three", description: "A line about something you enjoy outside work." },
    { title: "Hobby four", description: "A line about something you enjoy outside work." },
];
