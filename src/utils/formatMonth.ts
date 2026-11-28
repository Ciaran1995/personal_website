// Formats an ISO date (YYYY-MM-DD) as e.g. "November 2026".
export const formatMonth = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
