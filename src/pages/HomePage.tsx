import Hero from "../components/home/Hero";
import InterestGrid from "../components/home/InterestGrid";
import FeaturedProjects from "../components/home/FeaturedProjects";
import NowCard from "../components/home/NowCard";
import ContactCta from "../components/home/ContactCta";
import Section from "../components/ui/Section";
import PiDotsDivider from "../components/ui/PiDotsDivider";
import profile from "../data/profile";
import interests from "../data/interests";
import now from "../data/now";
import { contactCta, heroActions } from "../data/home";
import useProjects from "../hooks/useProjects";

const HomePage = () => {
  const { status, projects } = useProjects();

  return (
    <>
      <Hero profile={profile} actions={heroActions} />
      <Section title="What I do" eyebrow="Focus">
        <InterestGrid interests={interests} />
      </Section>
      <Section title="Featured projects" eyebrow="Selected work">
        <FeaturedProjects projects={projects} loading={status === "loading"} />
      </Section>
      <Section title="Now" eyebrow="Currently">
        <NowCard now={now} />
      </Section>
      <PiDotsDivider />
      <ContactCta {...contactCta} />
    </>
  );
};

export default HomePage;
