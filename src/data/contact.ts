import type { ContactDetails } from "../types";

// Email and location live in profile.ts. TODO: review the placeholders below.
const contact: ContactDetails = {
    timeZone: "UK (GMT/BST)",
    responseTime: "I usually reply within a few days.",
    availability: {
        status: "open",
        headline: "Open to conversations",
        openTo: ["Collaborations", "Speaking", "Mentoring"],
    },
};

export default contact;
