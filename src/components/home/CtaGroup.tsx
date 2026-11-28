import { LinkButton } from "../ui/Button";
import type { CtaLink } from "../../types";
import styles from "./CtaGroup.module.css";

type CtaGroupProps = {
    actions: CtaLink[];
};

const CtaGroup = ({ actions }: CtaGroupProps) => (
    <div className={styles.group}>
        {actions.map(action => (
            <LinkButton key={action.to} to={action.to} variant={action.variant}>
                {action.label}
            </LinkButton>
        ))}
    </div>
);

export default CtaGroup;
