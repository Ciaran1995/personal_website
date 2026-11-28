import piDots from "../../assets/images/pi_dots_autumn.png";
import styles from "./PiDotsDivider.module.css";

const PiDotsDivider = () => (
    <div
        className={styles.divider}
        style={{ backgroundImage: `url(${piDots})` }}
        role="presentation"
        aria-hidden="true"
    />
);

export default PiDotsDivider;
