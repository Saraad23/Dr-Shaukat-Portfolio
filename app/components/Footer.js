import Brand from './Brand';
import Icon from './Icon';

export default function Footer({ c }) {
  const { site, nav, socials, approach, ui } = c;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <a className="brand" href={`${site.home}#top`}><Brand site={site} /></a>
          <p className="tagline">{approach.quote}</p>
          <p className="follow">{ui.follow}</p>
          <ul className="social">
            {socials.map(([label, href, icon]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ui.onSocial.replace('{network}', label)} title={label}>
                  <Icon name={icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={ui.footerNav}>
          <h2>{ui.explore}</h2>
          <ul className="footer-links">
            {nav.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>

        <div>
          <h2>{ui.visit}</h2>
          <address>
            <strong>{site.clinic}</strong>
            {site.address.map((line) => <span key={line}>{line}</span>)}
          </address>
          <a className="text-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
            {ui.getDirections} <Icon name="arrow-up-right" size={16} className="flip" />
          </a>
        </div>

        <div>
          <h2>{ui.contact}</h2>
          <ul className="footer-contact">
            <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> {ui.whatsapp} <span dir="ltr">{site.phone}</span></a></li>
            <li><a href={site.phoneHref}><Icon name="phone" size={18} /> {ui.call} <span dir="ltr">{site.phone}</span></a></li>
          </ul>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name} · {site.clinic}{ui.comma}{site.city}</p>
          <p>{site.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
