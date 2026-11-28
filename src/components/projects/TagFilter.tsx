import styles from "./TagFilter.module.css";

type TagFilterProps = {
    tags: string[];
    selected: string | null;
    onChange: (tag: string | null) => void;
};

const TagFilter = ({ tags, selected, onChange }: TagFilterProps) => {
    const chip = (label: string, value: string | null) => (
        <li key={label}>
            <button
                type="button"
                className={styles.chip}
                aria-pressed={selected === value}
                onClick={() => onChange(value)}
            >
                {label}
            </button>
        </li>
    );

    return (
        <ul className={styles.filter} role="group" aria-label="Filter projects by tag">
            {chip("All", null)}
            {tags.map(tag => chip(tag, tag))}
        </ul>
    );
};

export default TagFilter;
