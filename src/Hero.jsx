function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <Reveal>
            <div className="hero-pills">
              <span className="pill accent-pill">For students - by a student</span>
              <span className="pill">Built for the TEF, not classroom French</span>
            </div>
            <h1 className="hero-h1">
              Don't waste lakhs<br />
              on consultants.<br />
              <em>Learn French. Get PR.</em>
            </h1>
            <p className="hero-body">
              Kush spent ₹20+ lakh on a study visa, came back to India, and still got PR through French, without a single consultant. Now he's showing others the exact path he took, for a fraction of the cost.
            </p>
            <div className="hero-ctas">
              <a href="https://calendly.com/connect-kushgupta/consultation" target="_blank" rel="noopener noreferrer" className="btn-primary">Start free assessment →</a>
              <a href="founder.html" className="btn-ghost">Watch Kush's story</a>
            </div>
            <div className="hero-trust">
              <div>↳ Student in 2019 · PR via French · built this for students like you</div>
              <div style={{ marginTop: 4 }}>
                Works for anyone <strong>families save the most</strong> · IT professionals get the biggest CRS lift.
              </div>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="hero-portrait">
              <div className="portrait-img">
                <img src="images/kush.jpg" alt="Kush Gupta" />
              </div>
              <div className="portrait-quote">"No agent. No luck. Just French."</div>
              <div className="portrait-stamp">PR confirmed</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

window.Hero = Hero;