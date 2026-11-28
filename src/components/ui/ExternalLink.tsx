import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./ExternalLink.module.css";

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
    href: string;
    children: ReactNode;
};

const ExternalLink = ({ children, ...anchorProps }: ExternalLinkProps) => (
    <a {...anchorProps} target="_blank" rel="noopener noreferrer">
        {children}
        <span className={styles.visuallyHidden}> (opens in a new tab)</span>
    </a>
);

export default ExternalLink;
