import styles from "./ViewToggle.module.css";

type ViewOption<T extends string> = {
    value: T;
    label: string;
};

type ViewToggleProps<T extends string> = {
    label: string;
    options: ViewOption<T>[];
    value: T;
    onChange: (value: T) => void;
};

// Segmented control for switching between alternative views of the same content.
const ViewToggle = <T extends string>({ label, options, value, onChange }: ViewToggleProps<T>) => (
    <div className={styles.toggle} role="group" aria-label={label}>
        {options.map(option => (
            <button
                key={option.value}
                type="button"
                className={styles.option}
                aria-pressed={option.value === value}
                onClick={() => onChange(option.value)}
            >
                {option.label}
            </button>
        ))}
    </div>
);

export default ViewToggle;
