function CostTable() {
  const rows = [
  { path: 'Consultant (typical) without PR', lang: '₹0', cons: '₹4,00,000 (that too general draws has been on hold from last 2 years)', govt: '₹1,80,000', total: '₹9,80,000', langStrike: true, totalStrike: true },
  { path: 'Study visa — college (not university)', lang: '₹0', cons: '₹30,000 (normally)', govt: '₹18,00,000+', total: '₹20,50,000+', govtStrike: true, totalStrike: true },
  { path: "Kush's path (French → PR)", lang: '₹1,80,000', cons: '₹0', govt: '₹1,80,000', total: '₹3,60,000', highlight: true }];


  return (
    <section className="cost" id="canada-path">
      <div className="container">
        <Reveal>
          <div className="eyebrow">The real numbers</div>
          <h2 className="h2-display">The real cost of moving abroad - in one table.</h2>
          <p className="section-sub">Every number is transparent. The highlighted row is the path Kush took - and now teaches.</p>
        </Reveal>

        <Reveal delay={1}>
          <div className="cost-table-wrap">
            <table className="cost-table">
              <thead>
                <tr>
                  <th>Path</th>
                  <th>Language + tight docs</th>
                  <th>Consultant</th>
                  <th>Govt fees</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) =>
                <tr key={i} className={r.highlight ? 'highlight-row' : ''}>
                    <td>{r.path}</td>
                    <td className={r.langStrike ? 'strike' : ''}>{r.lang}</td>
                    <td>{r.cons}</td>
                    <td className={r.govtStrike ? 'strike' : ''}>{r.govt}</td>
                    <td className={r.totalStrike ? 'strike' : ''}>{r.total}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="savings-line">You keep ₹6,20,000 ↗</div>
        </Reveal>
      </div>
    </section>);

}

window.CostTable = CostTable;