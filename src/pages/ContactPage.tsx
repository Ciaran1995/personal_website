import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import SocialLinks from "../components/ui/SocialLinks";
import PlaceholderBlock from "../components/ui/PlaceholderBlock";
import ContactCard from "../components/contact/ContactCard";
import AvailabilityList from "../components/contact/AvailabilityList";
import profile from "../data/profile";
import contact from "../data/contact";
import socials from "../data/socials";
import { visibleSocials } from "../utils/socials";
import styles from "./ContactPage.module.css";

const ContactPage = () => (
  <>
    <PageHeader
      eyebrow="Contact"
      title="Say hello"
      intro="Whether it's a question, an idea or an opportunity, I'd love to hear from you."
    />
    <Section>
      <div className={styles.grid}>
        <ContactCard
          email={profile.email}
          location={profile.location}
          timeZone={contact.timeZone}
          responseTime={contact.responseTime}
        />
        <AvailabilityList availability={contact.availability} />
      </div>
    </Section>
    <Section title="Elsewhere" eyebrow="Socials">
      {visibleSocials(socials).length > 0
        ? <SocialLinks variant="full" links={socials} />
        : <PlaceholderBlock>Social links coming soon.</PlaceholderBlock>}
    </Section>
  </>
);

export default ContactPage;
