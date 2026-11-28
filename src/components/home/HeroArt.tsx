import piDots from "../../assets/images/pi_dots_autumn.png";
import styles from "./HeroArt.module.css";

const HeroArt = () => (
    <div className={styles.art} aria-hidden="true">
        <img src={piDots} alt="" className={styles.image} />
    </div>
);

export default HeroArt;
