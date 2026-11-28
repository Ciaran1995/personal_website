import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import PiDotsDivider from "../components/ui/PiDotsDivider";
import AboutIntro from "../components/about/AboutIntro";
import JourneyTimeline from "../components/about/JourneyTimeline";
import PrinciplesList from "../components/about/PrinciplesList";
import HobbyGrid from "../components/about/HobbyGrid";
import Bookshelf from "../components/about/Bookshelf";
import profile from "../data/profile";
import bookshelf from "../data/bookshelf";
import { aboutHeader, aboutIntro, hobbies, journey, principles } from "../data/about";

const AboutMePage = () => (
  <>
    <PageHeader {...aboutHeader} />
    <Section>
      <AboutIntro profile={profile} paragraphs={aboutIntro} />
    </Section>
    <Section title="From physics to data" eyebrow="Journey">
      <JourneyTimeline steps={journey} />
    </Section>
    <Section title="How I work" eyebrow="Principles">
      <PrinciplesList principles={principles} />
    </Section>
    <Section title="Outside work" eyebrow="Off the clock">
      <HobbyGrid hobbies={hobbies} />
    </Section>
    <PiDotsDivider />
    <Section title="Bookshelf" eyebrow="Reading">
      <Bookshelf books={bookshelf} />
    </Section>
  </>
);

export default AboutMePage;
