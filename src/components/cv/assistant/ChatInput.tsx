import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../../ui/Button";
import styles from "./CvAssistant.module.css";

type ChatInputProps = {
    disabled: boolean;
    onSend: (text: string) => void;
};

const ChatInput = ({ disabled, onSend }: ChatInputProps) => {
    const [text, setText] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        const question = text.trim();
        if (!question || disabled) return;
        onSend(question);
        setText("");
    };

    return (
        <form className={styles.inputRow} onSubmit={handleSubmit}>
            <label htmlFor="cv-assistant-input" className={styles.srOnly}>Your question</label>
            <input
                id="cv-assistant-input"
                ref={inputRef}
                className={styles.input}
                value={text}
                onChange={event => setText(event.target.value)}
                placeholder="Ask about experience, skills…"
                autoComplete="off"
            />
            <Button type="submit" disabled={disabled || !text.trim()}>Send</Button>
        </form>
    );
};

export default ChatInput;
