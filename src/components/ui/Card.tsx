import type { ElementType, ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
    as?: ElementType;
    interactive?: boolean;
    className?: string;
    children: ReactNode;
};

const Card = ({ as: Component = "div", interactive = false, className, children }: CardProps) => {
    const classes = [styles.card, interactive && styles.interactive, className].filter(Boolean).join(" ");
    return <Component className={classes}>{children}</Component>;
};

export default Card;
