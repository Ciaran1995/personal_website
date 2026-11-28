import { Button, type ButtonVariant } from "./Button";
import useCopyToClipboard from "../../hooks/useCopyToClipboard";

type CopyButtonProps = {
    text: string;
    label?: string;
    variant?: ButtonVariant;
};

const statusLabels = {
    copied: "Copied!",
    error: "Couldn't copy",
} as const;

const CopyButton = ({ text, label = "Copy", variant = "secondary" }: CopyButtonProps) => {
    const { status, copy } = useCopyToClipboard();
    return (
        <Button variant={variant} onClick={() => copy(text)}>
            <span aria-live="polite">{status === "idle" ? label : statusLabels[status]}</span>
        </Button>
    );
};

export default CopyButton;
