import PageSection from '../components/PageSection';
import HeroSection from '../components/HeroSection';
import ContactForm from '../components/ContactForm';
import { pages, ui } from '../content';

export default function ContactPage() {
  const page = pages['contact'];
  return (
    <>
      <HeroSection title={page.title} intro={page.intro} />
      <PageSection title={ui.contact}>
        <div className="contact-layout">
          <ContactForm />
          <aside>
            <h3>Over dit formulier</h3>
            <p>U kunt het formulier uitproberen. Ingevulde gegevens worden op dit moment niet naar DonNed verstuurd.</p>
          </aside>
        </div>
      </PageSection>
    </>
  );
}
