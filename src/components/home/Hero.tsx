import HeroIntro from "./HeroIntro";
import CtaGroup from "./CtaGroup";
import HeroArt from "./HeroArt";
import SocialLinks from "../ui/SocialLinks";
import type { CtaLink, Profile } from "../../types";
import styles from "./Hero.module.css";

type HeroProps = {
    profile: Profile;
    actions: CtaLink[];
};

const Hero = ({ profile, actions }: HeroProps) => (
    <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.content}>
            <HeroIntro profile={profile} titleId="hero-title" />
            <CtaGroup actions={actions} />
            <SocialLinks variant="compact" />
        </div>
        <HeroArt />
    </section>
);

export default Hero;
