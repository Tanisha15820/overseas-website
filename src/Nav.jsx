function Nav({ currentPage = 'home' }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: 'index.html#how-it-works', label: 'How it works', key: 'how' },
    { href: 'index.html#canada-path', label: 'Canada path', key: 'canada' },
    { href: 'index.html#success-stories', label: 'Success stories', key: 'stories' },
    { href: 'founder.html', label: 'Founder', key: 'founder' }
  ];

  const close = () => setMenuOpen(false);

  return (
    <React.Fragment>
      <nav className={`site-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="index.html" className="nav-logo" onClick={close}>
            Kush Overseas
            <span className="badge">Est. 2025</span>
          </a>
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href} className={currentPage === l.key ? 'active' : ''}><a href={l.href} style={{ color: 'inherit', textDecoration: 'none' }}>{l.label}</a></li>
            ))}
          </ul>
          <a href="https://calendly.com/connect-kushgupta/consultation" target="_blank" rel="noopener noreferrer" className="nav-cta">Book a consultation →</a>
          <button
            className={`nav-toggle${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={close} className={currentPage === l.key ? 'active' : ''}>{l.label}</a>
        ))}
        <a href="https://calendly.com/connect-kushgupta/consultation" target="_blank" rel="noopener noreferrer" className="nav-cta" onClick={close}>Free consult →</a>
      </div>
    </React.Fragment>
  );
}

window.Nav = Nav;
