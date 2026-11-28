import { useState, type KeyboardEvent } from "react";
import type { ChatMessage, CvAssistantClient } from "../../../services/cvAssistant";
import ChatMessageList from "./ChatMessageList";
import ChatInput from "./ChatInput";
import styles from "./CvAssistant.module.css";

type CvAssistantPanelProps = {
    client: CvAssistantClient;
    greeting: string;
    onClose: () => void;
};

const CvAssistantPanel = ({ client, greeting, onClose }: CvAssistantPanelProps) => {
    const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: greeting }]);
    const [pending, setPending] = useState(false);

    const send = async (question: string) => {
        const history = messages;
        setMessages([...history, { role: "user", content: question }]);
        setPending(true);
        try {
            const reply = await client.ask(question, history);
            setMessages(current => [...current, { role: "assistant", content: reply }]);
        } catch {
            setMessages(current => [
                ...current,
                { role: "assistant", content: "Sorry, something went wrong. Please try again." },
            ]);
        } finally {
            setPending(false);
        }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") onClose();
    };

    return (
        <section role="dialog" aria-label="Ask about my CV" className={styles.panel} onKeyDown={handleKeyDown}>
            <div className={styles.panelHeader}>
                <h2 className={styles.panelTitle}>Ask about my CV</h2>
                <button type="button" className={styles.close} onClick={onClose} aria-label="Close chat">×</button>
            </div>
            <ChatMessageList messages={messages} pending={pending} />
            <ChatInput disabled={pending} onSend={send} />
        </section>
    );
};

export default CvAssistantPanel;
