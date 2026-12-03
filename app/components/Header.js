'use client';

import { useEffect, useRef, useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';

export default function Header({ site, nav, ui }) {
  const menu = useRef(null);
  const progress = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  // Darken the bar once the page scrolls, fill the reading-progress line, and highlight the last section
  // whose top has passed 40% of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      let current = '';
      for (const [, href] of nav) {
        const section = document.getElementById(href.split('#')[1]);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) current = href;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [nav]);

  // A modal <dialog> gives focus trapping, Escape-to-close and an inert page behind it for free.
  const openMenu = () => menu.current?.showModal();
  const closeMenu = () => menu.current?.close();

  // The language switch keeps the reader on the section they are looking at.
  const switchHref = `${ui.switchTo.href}${active ? `#${active.split('#')[1]}` : ''}`;
  const langSwitch = (className) => (
    <a className={className} href={switchHref} hrefLang={ui.switchTo.lang} lang={ui.switchTo.lang} title={ui.switchTo.title}>
      <Icon name="languages" size={17} /><span>{ui.switchTo.label}</span>
    </a>
  );

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="wrap bar">
        <a className="brand" href={`${site.home}#top`}><Brand site={site} /></a>
        <nav className="nav-links" aria-label={ui.mainNav}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'active' : undefined}>{label}</a>
          ))}
        </nav>
        {langSwitch('lang-switch')}
        <a className="btn btn-gold btn-sm header-cta" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> {ui.whatsapp}
        </a>
        <button className="menu-btn" type="button" aria-label={ui.openMenu} aria-haspopup="dialog" onClick={openMenu}>
          <Icon name="menu" size={22} />
        </button>
      </div>
      <span ref={progress} className="progress" aria-hidden="true" />

      <dialog ref={menu} className="menu" aria-label={ui.menu}>
        <div className="wrap menu-top">
          <span className="brand"><Brand site={site} /></span>
          <button className="menu-btn" type="button" aria-label={ui.closeMenu} onClick={closeMenu}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav className="wrap menu-links" aria-label={ui.sectionsNav}>
          <ol>
            {nav.map(([label, href], i) => (
              <li key={href}><a href={href} onClick={closeMenu}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a></li>
            ))}
          </ol>
        </nav>
        <div className="wrap menu-foot">
          <a className="btn btn-gold" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={20} /> {ui.messageWhatsApp}</a>
          <a className="btn btn-ghost" href={site.phoneHref}><Icon name="phone" size={18} /> {ui.call} <span dir="ltr">{site.phone}</span></a>
          {langSwitch('btn btn-ghost')}
        </div>
      </dialog>
    </header>
  );
}
