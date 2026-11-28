import type { ChatMessage } from "../../../services/cvAssistant";
import styles from "./CvAssistant.module.css";

type ChatMessageListProps = {
    messages: ChatMessage[];
    pending: boolean;
};

const ChatMessageList = ({ messages, pending }: ChatMessageListProps) => (
    <ol className={styles.messages} aria-live="polite">
        {messages.map((message, index) => (
            <li key={index} className={`${styles.message} ${styles[message.role]}`}>
                <span className={styles.srOnly}>{message.role === "user" ? "You: " : "Assistant: "}</span>
                {message.content}
            </li>
        ))}
        {pending && <li className={`${styles.message} ${styles.assistant} ${styles.pending}`}>Thinking…</li>}
    </ol>
);

export default ChatMessageList;
