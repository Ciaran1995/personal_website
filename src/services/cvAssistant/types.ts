export type ChatMessage = {
    role: "user" | "assistant";
    content: string;
};

// The UI only depends on this interface, so the mock can be swapped for a
// FastAPI-backed client (e.g. POST /api/cv-chat) without UI changes.
export interface CvAssistantClient {
    ask(question: string, history: ChatMessage[]): Promise<string>;
}
