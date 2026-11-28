import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import type { NavItem } from "../types";
import styles from "./MobileNav.module.css";

type MobileNavProps = {
    items: readonly NavItem[];
};

const MobileNav = ({ items }: MobileNavProps) => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <div className={styles.mobileNav}>
            <button
                type="button"
                className={styles.toggle}
                aria-expanded={open}
                aria-controls="mobile-nav-panel"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen(current => !current)}
            >
                <span className={open ? `${styles.bars} ${styles.barsOpen}` : styles.bars} aria-hidden="true" />
            </button>
            {open && (
                <nav id="mobile-nav-panel" aria-label="Mobile" className={styles.panel}>
                    <ul className={styles.list}>
                        {items.map(item => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    end
                                    className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </div>
    );
};

export default MobileNav;
