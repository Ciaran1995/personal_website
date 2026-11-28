import PageHeader from "../components/ui/PageHeader";
import Section from "../components/ui/Section";
import CvSummary from "../components/cv/CvSummary";
import DownloadCvButton from "../components/cv/DownloadCvButton";
import ExperienceTimeline from "../components/cv/ExperienceTimeline";
import EducationTimeline from "../components/cv/EducationTimeline";
import PublicationList from "../components/cv/PublicationList";
import SkillGroups from "../components/cv/SkillGroups";
import CvAssistantLauncher from "../components/cv/assistant/CvAssistantLauncher";
import cv from "../data/cv";
import { features } from "../config/features";
import { formatMonth } from "../utils/formatMonth";

const CVPage = () => (
  <>
    <PageHeader
      eyebrow="CV"
      title="Curriculum vitae"
      intro={<>Last updated <time dateTime={cv.updated}>{formatMonth(cv.updated)}</time></>}
      actions={<DownloadCvButton pdfUrl={cv.pdfUrl} />}
    />
    <Section>
      <CvSummary summary={cv.summary} />
    </Section>
    <Section title="Experience" eyebrow="Work">
      <ExperienceTimeline experience={cv.experience} />
    </Section>
    <Section title="Education" eyebrow="Study">
      <EducationTimeline education={cv.education} />
    </Section>
    <Section title="Publications" eyebrow="Research">
      <PublicationList publications={cv.publications} />
    </Section>
    <Section title="Skills" eyebrow="Toolkit">
      <SkillGroups groups={cv.skills} />
    </Section>
    {features.cvAssistant && <CvAssistantLauncher />}
  </>
);

export default CVPage;
