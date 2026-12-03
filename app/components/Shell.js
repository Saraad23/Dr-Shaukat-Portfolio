import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import Motion from './Motion';

// Everything around the page content, shared by the English and Urdu layouts; c is that language's content module.
export default function Shell({ c, children }) {
  return (
    <>
      <a className="skip-link" href="#main">{c.ui.skip}</a>
      <Header site={c.site} nav={c.nav} ui={c.ui} />
      <main id="main">{children}</main>
      <Footer c={c} />
      <a className="wa-float" href={c.site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={c.ui.chatWhatsApp}>
        <Icon name="whatsapp" size={24} /><span>{c.ui.whatsapp}</span>
      </a>
      <Motion />
    </>
  );
}
