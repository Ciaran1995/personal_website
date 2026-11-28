import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import ExternalLink from "./ExternalLink";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonClasses = (variant: ButtonVariant, className?: string) =>
    [styles.button, styles[variant], className].filter(Boolean).join(" ");

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};

export const Button = ({ variant = "primary", className, type = "button", ...buttonProps }: ButtonProps) => (
    <button type={type} className={buttonClasses(variant, className)} {...buttonProps} />
);

// Internal links use `to` (client-side routing); external links use `href` (new tab).
type LinkButtonProps = {
    variant?: ButtonVariant;
    className?: string;
    children: ReactNode;
} & ({ to: string; href?: never } | { href: string; to?: never; download?: boolean | string });

export const LinkButton = ({ variant = "primary", className, children, ...target }: LinkButtonProps) => {
    const classes = buttonClasses(variant, className);
    if (target.to !== undefined) {
        return <Link to={target.to} className={classes}>{children}</Link>;
    }
    if ("download" in target && target.download) {
        return <a href={target.href} download={target.download} className={classes}>{children}</a>;
    }
    return <ExternalLink href={target.href} className={classes}>{children}</ExternalLink>;
};

export default Button;
