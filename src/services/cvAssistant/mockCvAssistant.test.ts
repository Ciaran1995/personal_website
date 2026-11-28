import { describe, expect, it } from "vitest";
import { createMockCvAssistant } from "./mockCvAssistant";
import type { Cv } from "../../types";

const cv: Cv = {
    updated: "2026-01-01",
    summary: "",
    experience: [{ role: "Data Scientist", organisation: "Acme", period: "2020 – 2022", highlights: [] }],
    education: [{ qualification: "Ph.D. in Physics", institution: "Nottingham", period: "2016 – 2020" }],
    publications: [{ title: "Paper", authors: "A", venue: "Journal", year: 2019 }],
    skills: [{ name: "Languages", skills: ["Python", "SQL"] }],
};

const assistant = createMockCvAssistant(cv, { name: "Jane", delayMs: 0 });

describe("mock CV assistant", () => {
    it("answers from the CV data based on the question topic", async () => {
        expect(await assistant.ask("What skills do you have?", [])).toBe("Jane's skills include: Languages: Python, SQL.");
        expect(await assistant.ask("Where did you do your PhD?", [])).toContain("Ph.D. in Physics, Nottingham (2016 – 2020)");
        expect(await assistant.ask("Any publications?", [])).toContain('"Paper" (Journal, 2019)');
        expect(await assistant.ask("Tell me about your work", [])).toContain("Data Scientist at Acme");
    });

    it("falls back to a hint for unrelated questions", async () => {
        expect(await assistant.ask("What's your favourite colour?", [])).toMatch(/demo assistant/);
    });
});
