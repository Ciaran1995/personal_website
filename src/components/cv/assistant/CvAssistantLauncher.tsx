import { lazy, Suspense, useRef, useState } from "react";
import { Button } from "../../ui/Button";
import { cvAssistant, type CvAssistantClient } from "../../../services/cvAssistant";
import profile from "../../../data/profile";
import styles from "./CvAssistant.module.css";

// Loaded on first open so the chat code isn't in the initial bundle.
const CvAssistantPanel = lazy(() => import("./CvAssistantPanel"));

type CvAssistantLauncherProps = {
    client?: CvAssistantClient;
};

const CvAssistantLauncher = ({ client = cvAssistant }: CvAssistantLauncherProps) => {
    const [open, setOpen] = useState(false);
    const launcherRef = useRef<HTMLButtonElement>(null);

    const close = () => {
        setOpen(false);
        launcherRef.current?.focus();
    };

    return (
        <>
            {open && (
                <Suspense fallback={null}>
                    <CvAssistantPanel
                        client={client}
                        greeting={`Hi! Ask me anything about ${profile.firstName}'s CV.`}
                        onClose={close}
                    />
                </Suspense>
            )}
            <Button
                ref={launcherRef}
                className={styles.launcher}
                aria-expanded={open}
                onClick={() => (open ? close() : setOpen(true))}
            >
                {open ? "Hide chat" : "Ask about my CV"}
            </Button>
        </>
    );
};

export default CvAssistantLauncher;
