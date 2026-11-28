import type { Cv } from "../../types";
import type { CvAssistantClient } from "./types";

type MockOptions = {
    name: string;
    delayMs?: number;
};

const list = (items: string[]) => items.join("; ");

// Keyword-matched canned answers built from the CV data. Stand-in until the
// real LLM-backed endpoint exists.
export const createMockCvAssistant = (cv: Cv, { name, delayMs = 400 }: MockOptions): CvAssistantClient => {
    const answer = (question: string): string => {
        const q = question.toLowerCase();
        if (/skill|tool|language|stack|tech/.test(q)) {
            return `${name}'s skills include: ${list(cv.skills.map(group => `${group.name}: ${group.skills.join(", ")}`))}.`;
        }
        if (/educat|phd|ph\.d|degree|universit|stud/.test(q)) {
            return `${name}'s education: ${list(cv.education.map(entry => `${entry.qualification}, ${entry.institution} (${entry.period})`))}.`;
        }
        if (/publi|paper|research|journal/.test(q)) {
            return `${name}'s publications: ${list(cv.publications.map(p => `"${p.title}" (${p.venue}, ${p.year})`))}.`;
        }
        if (/experience|work|role|job|career|company/.test(q)) {
            return `${name}'s experience: ${list(cv.experience.map(job => `${job.role} at ${job.organisation} (${job.period})`))}.`;
        }
        return "I'm a demo assistant for now. Try asking about skills, experience, education or publications.";
    };

    return {
        ask: question =>
            new Promise(resolve => setTimeout(() => resolve(answer(question)), delayMs)),
    };
};
