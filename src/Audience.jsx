function Audience() {
  const cards = [
    {
      badge: 'Biggest savings',
      title: 'Families moving to Canada',
      featured: true,
      items: [
        'Consultants charge per adult — our route is one curriculum',
        'Spouse French CLB 4+ adds CRS points too',
        'Kids included free on PR application',
        'Typical family-of-4 saves ₹15L+'
      ]
    },
    {
      badge: 'Biggest CRS lift',
      title: 'IT professionals',
      featured: true,
      items: [
        'Express Entry already favors NOC TEER 0/1',
        'French +50 points pushes past the draw cutoff',
        'Category-based French draws cut off ~100 lower',
        'Evenings-and-weekends friendly format'
      ]
    },
    {
      badge: 'Also a strong fit',
      title: 'Others who qualify',
      neutral: true,
      items: [
        'Healthcare workers (nurses, pharmacists)',
        'Recent graduates aged 20–29',
        'Returned students - like Kush',
        'Spouses of principal applicants'
      ]
    }
  ];

  return (
    <section className="audience" id="success-stories">
      <div className="container">
        <Reveal>
          <div className="eyebrow">Who this is for</div>
          <h2 className="h2-display">Works for anyone.<br />Two groups win big.</h2>
          <p className="section-sub">The French-to-PR route is open to any eligible applicant. Families save the most. IT professionals get the biggest CRS lift.</p>
        </Reveal>

        <div className="audience-grid">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i + 1}>
              <div className={`aud-card${c.featured ? ' featured' : ''}${c.neutral ? ' neutral' : ''}`}>
                <div className="aud-badge">{c.badge}</div>
                <div className="aud-title">{c.title}</div>
                <ul className="aud-list">
                  {c.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Audience = Audience;
