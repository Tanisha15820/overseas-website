function FounderPage() {
  const stats = [
  { n: '2019', l: 'Went as student' },
  { n: 'India', l: 'Applied from home' },
  { n: 'French', l: 'The unlock' },
  { n: '₹0', l: 'Paid to consultants' }];


  return (
    <main className="founder-page">
      {/* HERO */}
      <section className="fp-hero">
        <div className="container">
          <div className="fp-hero-grid">
            <Reveal>
              <div className="eyebrow">Founder story</div>
              <h1 className="fp-name">Kush Gupta</h1>
              <p className="fp-tagline">Went to Canada as a student in 2019. Came back to India. Got PR through French - without a single consultant. Now showing others how to do the same.</p>
              <div className="fp-verified">Verified — IRCC PR holder</div>
            </Reveal>
            <Reveal delay={2}>
              <div className="fp-portrait">
                <img src="images/kush-founder.jpeg" alt="Kush Gupta" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="fp-stats">
        <div className="container">
          <div className="fp-stats-row">
            {stats.map((s, i) =>
            <Reveal key={s.n} delay={i + 1}>
                <div className="fp-stat">
                  <div className="fp-stat-num">{s.n}</div>
                  <div className="fp-stat-label">{s.l}</div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="fp-story">
        <div className="container">
          <div className="fp-story-grid">
            <Reveal>
              <h2 className="h2-display">Student in 2019.<br />PR-holder today.</h2>
              <p className="fp-p">In 2019, Kush flew to Canada on a student visa. Like most Indian students, his family had pulled together lakhs to make it happen — tuition, living costs, and the works. After graduating, the math wasn't working out.</p>
              <p className="fp-p"></p>
              <p className="fp-p">From India, he spent 9 months learning French. Took the TEF Canada exam. Scored CLB 7+. Got the +50 CRS bonus that pushed him over the Express Entry cutoff. Got invited to apply. Got PR. Without leaving home. Without an agent.</p>
              <div className="fp-quote">"No agent. No luck. Just French - and a very specific study plan."</div>
            </Reveal>

            <Reveal delay={2}>
              <h2 className="h2-display">Why he built<br />this - for students.</h2>
              <p className="fp-p">Students are the group that can least afford to waste ₹15-20 lakhs + 5 years of their precious time. Kush was one of them. He watched classmates take on debt, pay consultants, and still not get PR.</p>
              <p className="fp-p">So he built the program he wished he'd had - structured for the TEF Canada exam specifically, not for ordering coffee in Paris. Every lesson is mapped to a CLB level. Every mock test is scored and fed back.</p>
              <p className="fp-p">The assessment is free. The plan is transparent. The application is filed by you, directly - no markup, no middleman, no mystery fees.</p>
              {/* <div className="fp-press"> */}
                {/* <div className="fp-press-label">In the press</div>
                <ul>
                  <li>YourStory — "Bootstrapped founder…"</li>
                  <li>Inc42 — "Language-first immigration…"</li>
                  <li>The Ken — "The anti-consultant playbook"</li>
                </ul>
              </div> */}
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fp-cta">
        <div className="container">
          <Reveal>
            <div className="fp-cta-card">
              <h2>Got questions for Kush?</h2>
              <p>He still reads every message. Book a free 15-minute call — no sales pitch, just an honest look at your profile.</p>
              <a href="https://calendly.com/connect-kushgupta/consultation" target="_blank" rel="noopener noreferrer" className="btn-primary">Book a call with Kush →</a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>);

}

window.FounderPage = FounderPage;