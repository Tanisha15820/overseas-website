function App() {
  return (
    <React.Fragment>
      <Nav />
      <main>
        <Hero />
        <CostTable />
        <Differentiator />
        <Audience />
        <Stages />
        <CTA />
      </main>
      <Footer />
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
