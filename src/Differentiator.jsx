function Differentiator() {
  const cards = [
    {
      title: 'Generic French class',
      items: [
        'Ordering croissants in Paris',
        'Grammar drills forever',
        'No test alignment whatsoever',
        '₹60k+ with no immigration outcome'
      ]
    },
    {
      title: 'Our French',
      featured: true,
      items: [
        'Mapped to TEF Canada sections precisely',
        'CLB 7 / 8 / 9 vocab and formats',
        'Test-specific speaking drills',
        'Score you need → path we take'
      ]
    },
    {
      title: 'Also structured for',
      items: [
        'TEF Québec - Arrima points',
        'TCF — France naturalisation',
        'TestDaF / Goethe - Germany',
        'IELTS General — CLB backup'
      ]
    }
  ];

  return (
    <section className="diff" id="how-it-works">
      <div className="container">
        <Reveal>
          <div className="eyebrow">Why our French is different</div>
          <h2 className="h2-display">Structured for immigration.<br />Not for tourism.</h2>
          <p className="section-sub">Most French classes teach you to order coffee in Paris. Ours teaches you to pass the TEF Canada at CLB 7+.</p>
        </Reveal>

        <div className="diff-grid">
          {cards.map((c, i) => (
            <Reveal key={i} delay={i + 1}>
              <div className={`diff-card${c.featured ? ' featured' : ''}`}>
                <h4>{c.title}</h4>
                <ul className="diff-list">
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

window.Differentiator = Differentiator;
