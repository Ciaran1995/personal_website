import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "error";

// Copies text to the clipboard and reports the result for `resetMs`.
const useCopyToClipboard = (resetMs = 2000) => {
    const [status, setStatus] = useState<CopyStatus>("idle");
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setStatus("copied");
        } catch {
            setStatus("error");
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus("idle"), resetMs);
    }, [resetMs]);

    return { status, copy };
};

export default useCopyToClipboard;
