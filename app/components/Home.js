// Layout only: the words, links and lists come from content.js (English) or content.ur.js (Urdu).
import { Fragment } from 'react';
import Icon, { Sprig } from './Icon';

// ﷺ isn't in the Latin fonts; its own span keeps the fallback Arabic glyph light and legible.
const honorific = (text) => text.split('ﷺ').flatMap((part, i) => (i ? [<span key={i} className="honorific">{'ﷺ'}</span>, part] : [part]));

// Titles slide up word by word; a hyphenated word is split after its hyphen so it can still wrap there.
const split = (text) => text.split(' ').flatMap((word) => word.split(/(?<=-)/));

function Words({ text, from = 0 }) {
  return split(text).map((word, i) => (
    <Fragment key={i}>
      <span className="word" aria-hidden="true"><span style={{ '--d': from + i }}>{word}</span></span>
      {word.endsWith('-') ? '' : ' '}
    </Fragment>
  ));
}

// Words that brighten one by one as the paragraph scrolls up the screen (CSS scroll-driven; plain text elsewhere).
function Lit({ text }) {
  return text.split(' ').map((word, i) => <Fragment key={i}><span className="lit">{word}</span>{' '}</Fragment>);
}

function Heading({ title, lead }) {
  return (
    <div className="heading reveal words">
      <h2 aria-label={title}><Words text={title} /></h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

function Note({ children }) {
  return <p className="note reveal"><Icon name="info" size={18} />{children}</p>;
}

export default function Home({ c }) {
  const { site, ui, hero, marquee, about, stats, why, journey, education, travel, focus, approach, research, knowledge, recognition, careWell, consultation, contact } = c;
  const last = careWell.pillars.length - 1;

  return (
    <>
      <section id="top" className="hero dark">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker rise reveal"><i aria-hidden="true" />{hero.kicker}</p>
            <h1 className="reveal words" aria-label={`${hero.title} ${hero.accent}`}>
              <Words text={hero.title} /><em><Words text={hero.accent} from={split(hero.title).length} /></em>
            </h1>
            <p className="lead rise d2 reveal">{hero.lead}</p>
            <ul className="hero-tags rise d3 reveal">{hero.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="actions rise d4 reveal">
              <a className="btn btn-gold btn-glow" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /> {ui.messageWhatsApp}</a>
              <a className="btn btn-ghost" href="#journey">{ui.viewJourney} <Icon name="arrow-down" size={18} /></a>
            </div>
          </div>

          <div className={site.photo ? 'hero-art has-photo rise d2 reveal' : 'hero-art rise d2 reveal'}>
            <div className="arch">
              <div className="arch-inner">
                {site.photo ? <img className="arch-photo" src={site.photo[0]} alt={site.photo[1]} /> : (
                  <>
                    <Sprig className="arch-sprig" />
                    <span className="arch-mark" aria-hidden="true">{site.initials}</span>
                    <span className="arch-caption" aria-hidden="true">{site.clinic} · {site.city}</span>
                  </>
                )}
              </div>
            </div>
            <div className="float" aria-hidden="true">
              <span className="float-ico"><Icon name={hero.badge[2]} size={20} /></span>
              <span><small>{hero.badge[0]}</small><strong>{hero.badge[1]}</strong></span>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => <ul key={copy}>{marquee.map((m) => <li key={m}>{m}</li>)}</ul>)}
        </div>
      </div>

      <section id="about">
        <div className="wrap split">
          <div>
            <Heading title={about.title} />
            {about.photo && <figure className="frame reveal"><img src={about.photo[0]} alt={about.photo[1]} loading="lazy" /></figure>}
          </div>
          <div className="prose reveal">
            <p className="intro"><Lit text={about.lead} /></p>
            {about.text.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <div className="wrap">
          <ul className="stats">
            {stats.map(([n, label]) => (
              <li key={label} className="stat reveal"><strong data-count={n}>{n}</strong><span>{label}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="alt">
        <div className="wrap">
          <Heading title={why.title} />
          <ol className="reasons">
            {why.text.map((p) => <li key={p} className="reveal"><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="journey">
        <div className="wrap split">
          <div className="sticky"><Heading title={journey.title} /></div>
          <ol className="timeline">
            {journey.steps.map((s) => <li key={s} className="reveal"><p>{s}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="education" className="dark">
        <div className="wrap">
          <Heading title={education.title} />
          <div className="edu-grid">
            <ul className="degrees">
              {education.degrees.map(([d, u, y]) => (
                <li key={d} className="reveal"><strong>{d}</strong><span>{u}</span><span className="year" dir="ltr">{y}</span></li>
              ))}
            </ul>
            <div className="teach reveal">
              <span className="ico-badge"><Icon name="graduation-cap" size={26} /></span>
              <h3>{education.teaching.title}</h3>
              <p>{education.teaching.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="international">
        <div className="wrap">
          <Heading title={travel.title} />
          <ul className="visits">
            {travel.visits.map(([country, details, year]) => (
              <li key={country} className="card reveal">
                <div className="visit-top"><span className="ico-ring"><Icon name="plane" size={20} /></span><span className="visit-year" dir="ltr">{year}</span></div>
                <h3>{country}</h3>
                <p>{details}</p>
              </li>
            ))}
          </ul>
          <div className="also reveal">
            <p><Icon name="globe" size={18} />{travel.alsoLabel}</p>
            <ul className="chips">{travel.also.map((place) => <li key={place}>{place}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="focus" className="alt">
        <div className="wrap">
          <Heading title={focus.title} lead={focus.lead} />
          <ul className="focus-grid">
            {focus.areas.map((f) => <li key={f} className="reveal"><span className="leaf"><Icon name="leaf" size={22} /></span><h3>{f}</h3></li>)}
          </ul>
          <Note>{focus.note}</Note>
        </div>
      </section>

      <section id="approach" className="dark approach">
        <div className="wrap reveal">
          <Sprig className="approach-sprig draw" />
          <p className="quote">{approach.quote.split(/(?<=[.۔])\s+/).map((line) => <span key={line}>{line}</span>)}</p>
          <p className="approach-text"><Lit text={approach.text} /></p>
        </div>
      </section>

      <section id="research">
        <div className="wrap">
          <Heading title={research.title} lead={research.lead} />
          <ul className="cards cards-4">
            {research.topics.map(([t, d]) => (
              <li key={t} className="card reveal"><h3>{honorific(t)}</h3><p>{d}</p></li>
            ))}
          </ul>
          <Note>{research.note}</Note>
        </div>
      </section>

      <section id="knowledge" className="alt">
        <div className="wrap">
          <Heading title={knowledge.title} />
          <ul className="tiles">
            {knowledge.topics.map(([t, icon]) => (
              <li key={t} className="tile reveal"><span className="tile-ico"><Icon name={icon} size={22} /></span><h3>{t}</h3></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="recognition">
        <div className="wrap split">
          <Heading title={recognition.title} />
          <div className="reveal">
            <div className="award">
              <span className="award-ico"><Icon name="award" size={30} /></span>
              <div><h3>{recognition.award.title}</h3><p>{recognition.award.text}</p></div>
            </div>
            <p className="award-text">{recognition.text}</p>
          </div>
        </div>
      </section>

      <section id="carewell" className="dark carewell">
        <div className="wrap">
          <div className="carewell-top">
            <Heading title={careWell.title} lead={careWell.lead} />
            {careWell.photo && <figure className="frame reveal"><img src={careWell.photo[0]} alt={careWell.photo[1]} loading="lazy" /></figure>}
          </div>
          {/* bento: the first pillar is the large feature tile, the last runs full width */}
          <ul className="bento">
            {careWell.pillars.map(([t, d, icon], i) => (
              <li key={t} className={`card reveal${i === 0 ? ' feature' : i === last ? ' wide' : ''}`}>
                <span className="ico-ring"><Icon name={icon} size={i === 0 ? 28 : 22} /></span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ul>
          {careWell.url && (
            <a className="btn btn-gold" href={careWell.url} target="_blank" rel="noopener noreferrer">{careWell.cta} <Icon name="arrow-up-right" size={18} className="flip" /></a>
          )}
        </div>
      </section>

      <section id="consultation">
        <div className="wrap">
          <div className="callout reveal">
            <span className="callout-ico"><Icon name="globe" size={42} /></span>
            <Heading title={consultation.title} lead={consultation.text} />
          </div>
        </div>
      </section>

      <section id="contact" className="dark contact">
        <div className="wrap split">
          <div>
            <Heading title={contact.title} lead={contact.focus} />
            <div className="actions reveal">
              <a className="btn btn-gold btn-glow" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /> {ui.messageWhatsApp}</a>
              <a className="btn btn-ghost" href={site.phoneHref}><Icon name="phone" size={18} /> {ui.callNow}</a>
            </div>
          </div>
          <ul className="contact-card reveal">
            <li>
              <span className="ico-ring"><Icon name="map-pin" size={20} /></span>
              <div>
                <small>{ui.clinic}</small>
                <strong>{site.clinic}</strong>
                <p>{site.address.join(ui.comma)}</p>
                <a className="text-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">{ui.getDirections} <Icon name="arrow-up-right" size={16} className="flip" /></a>
              </div>
            </li>
            <li>
              <span className="ico-ring"><Icon name="whatsapp" size={20} /></span>
              <div><small>{ui.whatsapp}</small><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" dir="ltr">{site.phone}</a></div>
            </li>
            <li>
              <span className="ico-ring"><Icon name="phone" size={20} /></span>
              <div><small>{ui.phone}</small><a href={site.phoneHref} dir="ltr">{site.phone}</a></div>
            </li>
          </ul>
        </div>
        <div className="wrap">
          <div className="map reveal">
            <iframe title={ui.mapTitle} src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>
    </>
  );
}
