import type { Profile } from "../../types";
import styles from "./HeroIntro.module.css";

type HeroIntroProps = {
    profile: Profile;
    titleId?: string;
};

const HeroIntro = ({ profile, titleId }: HeroIntroProps) => (
    <div>
        <p className={styles.eyebrow}>{profile.role}</p>
        <h1 id={titleId} className={styles.title}>
            Hi, I'm <span className={styles.name}>{profile.firstName}</span>.
        </h1>
        <p className={styles.bio}>{profile.bio}</p>
    </div>
);

export default HeroIntro;
