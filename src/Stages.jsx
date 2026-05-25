function Stages() {
  const stages = [
  { n: '01', title: 'Assess', desc: 'CRS audit · profile fit · recommended country and language. Free, 30 minutes.' },
  { n: '02', title: 'Learn', desc: 'French A1 → B2 in 9 months. CLB-mapped lessons. Weekly mock tests with scored feedback.' },
  { n: '03', title: 'Test', desc: 'TEF Canada booking, test-day prep, retake policy. Target CLB 7+.' },
  { n: '04', title: 'Apply', desc: 'Express Entry with French bonus. You file directly — no middleman, no markup.' }];


  return (
    <section className="stages" id="founder">
      <div className="container">
        <Reveal>
          <div className="eyebrow">The process</div>
          <h2 className="h2-display">From assessment to PR in four stages.</h2>
          <p className="section-sub">Every stage has a clear deliverable. If you don't clear the test, we don't move forward — no pressure, no upsell.</p>
        </Reveal>

        <div className="stages-grid">
          {stages.map((s, i) =>
          <Reveal key={s.n} delay={i + 1}>
              <div className="stage-card">
                <div className="stage-num">Stage {s.n}</div>
                <div className="stage-title">{s.title}</div>
                <div className="stage-desc">{s.desc}</div>
                <div className="stage-bg-num">{s.n}</div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

function CTA() {
  return (
    <section className="cta-band" id="assessment">
      <div className="container">
        <Reveal>
          <div className="cta-inner">
            <div>
              <h2>Find your most reasonable path in 5 minutes.</h2>
              <p>Free assessment. Kush reads every submission personally. No sales pitch — if your profile fits, we'll tell you. If it doesn't, we'll tell you that too.</p>
            </div>
            <a href="https://calendly.com/connect-kushgupta/consultation" target="_blank" rel="noopener noreferrer" className="btn-light">Start free assessment →</a>
          </div>
        </Reveal>
      </div>
    </section>);

}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand-block">
            <div className="footer-brand">Kush Overseas Opportunities</div>
            <div className="footer-tagline">Helping Indian students get Canada PR - without spending ₹20 lakh + 5 years of wait time.</div>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h5>Paths</h5>
              <ul>
                <li>Canada (French)</li>
                <li>Germany</li>
                <li>France</li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Learn</h5>
              <ul>
                <li>How it works</li>
                <li>Blog</li>
              </ul>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <ul>
                <li>Founder</li>
                <li>Success stories</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Kush Overseas Opportunities · Terms · Privacy</span>
          <span>Built by a student, for students.</span>
        </div>
        <p className="footer-disclaimer">Kush Overseas Opportunities is a language-education and self-service immigration-guidance program. We do not guarantee permanent residency and are not licensed immigration consultants. All government applications are filed by you, directly.</p>
      </div>
    </footer>);

}

window.Stages = Stages;
window.CTA = CTA;
window.Footer = Footer;