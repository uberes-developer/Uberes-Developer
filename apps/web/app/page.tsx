export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Uberes home">UBERES<span>.</span></a>
        <span className="environment">DEVELOPMENT FOUNDATION</span>
      </header>

      <section className="hero">
        <p className="eyebrow">A more connected way to get things done</p>
        <h1>Welcome to <span>Uberes.</span></h1>
        <p className="intro">
          An intelligent service platform designed around trusted information,
          clear decisions and secure, human-centred workflows.
        </p>
        <div className="status">
          <span className="status-dot" />
          Foundation environment is ready for development
        </div>
      </section>

      <section className="principles" aria-label="Platform principles">
        <article>
          <span className="number">01</span>
          <h2>Useful by design</h2>
          <p>Start with real user needs and journeys that make a measurable difference.</p>
        </article>
        <article>
          <span className="number">02</span>
          <h2>Grounded in trust</h2>
          <p>Use approved information, clear sources and predictable business rules.</p>
        </article>
        <article>
          <span className="number">03</span>
          <h2>Secure by default</h2>
          <p>Keep people in control with privacy, permissions and accountable actions.</p>
        </article>
      </section>

      <footer>
        <span>UBERES — DEVELOPMENT FOUNDATION</span>
        <span>Early build · Not a production service</span>
      </footer>
    </main>
  );
}
