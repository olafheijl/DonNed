import ContactForm from '../components/ContactForm';
import { pages } from '../content';
import { siteUrl } from '../sitePaths';

export default function ContactPage() {
  return (
    <section className="section shell">
      <header className="section-heading">
        <h1>{pages.contact.title}</h1>
        <p>{pages.contact.intro}</p>
      </header>
      <div className="contact-layout">
        <div>
          <h2>Uw bericht voorbereiden</h2>
          <ContactForm />
        </div>
        <aside>
          <h2>Wat wilt u bespreken?</h2>
          <p>Vertel kort hoe u nu werkt en waar u tegenaan loopt. Met één concrete vraag kunnen we al beginnen.</p>
          <a className="text-link" href={siteUrl('/ai-in-uw-praktijk/#vragen')}>
            Veelgestelde vragen over AI voor zorgverleners
          </a>
        </aside>
      </div>
    </section>
  );
}
