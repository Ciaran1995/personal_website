import type { CtaLink } from "../types";

export const heroActions: CtaLink[] = [
    { label: "View my CV", to: "/cv", variant: "primary" },
    { label: "See projects", to: "/projects", variant: "secondary" },
];

export const contactCta = {
    title: "Let's talk",
    text: "Have a question, an idea or an opportunity? I'd love to hear from you.",
    action: { label: "Get in touch", to: "/contact" } satisfies CtaLink,
};
