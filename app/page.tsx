import AccessToggle from "@/components/AccessToggle";
import HeroTabsPanel from "@/components/HeroTabsPanel";

const metrics = [
  { value: "640", label: "screened developers" },
  { value: "8.3 GW", label: "pipeline capacity" },
  { value: "3.1x", label: "faster capital match" },
  { value: "18", label: "active jurisdictions" },
];

const features = [
  {
    title: "Signal-rich pipeline",
    copy:
      "Track verified project milestones, landfill feedstock agreements, and offtake optionality in one stream.",
  },
  {
    title: "Counterparty DNA",
    copy:
      "Layer ESG posture, debt appetite, and historical returns to pick serious partners before diligence.",
  },
  {
    title: "Deal room light",
    copy:
      "Share key docs, term sheets, and sensitivities without pulling the whole data room online.",
  },
  {
    title: "API-first",
    copy:
      "Push matched counterparties directly to your existing workflows via REST or flat-file exports.",
  },
];

const steps = [
  {
    title: "01 · Map",
    copy:
      "Search the universe by ticket size, sovereign risk, or gas upgrade tech.",
  },
  {
    title: "02 · Qualify",
    copy:
      "Filter based on ESG disclosures, digestate strategy, or carbon intensity targets.",
  },
  {
    title: "03 · Engage",
    copy:
      "Send curated dossiers to investors or lenders ready to move this quarter.",
  },
  {
    title: "04 · Close",
    copy:
      "Track commitments and documentation status in a minimal activity log.",
  },
];

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <header className="hero">
        <nav className="hero__nav">
          <div className="brand">
            <span className="brand__dot" />
            <span className="brand__wordmark">stratus</span>
          </div>
          <div className="nav__links">
            <a href="#platform">Platform</a>
            <a href="#use-cases">Use cases</a>
            <a href="#resources">Resources</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav__cta">
            <AccessToggle />
            <button className="ghost" type="button">
              Log in
            </button>
            <button className="solid" type="button">
              Launch console
            </button>
          </div>
        </nav>

        <div className="hero__grid">
          <div className="hero__text">
            <p className="eyebrow">Scaling biogas adoption across the globe</p>
            <h1>
              Find the right capital partner for your next{" "}
              <span>biogas project</span>
            </h1>
            <p className="lead">
              Map investors, developers, and lenders focused on anaerobic
              digestion and RNG assets in seconds. Built for teams that value
              speed, transparency, and verifiable data.
            </p>
            <div className="hero__actions">
              <button className="solid glow" type="button">
                Start matching
              </button>
              <button className="ghost" type="button">
                Schedule a walkthrough
              </button>
            </div>
            <div className="hero__trust">
              Trusted by 120+ renewable gas investors across 18 countries.
            </div>
          </div>
          <HeroTabsPanel />
        </div>
      </header>

      <main>
        <div className="overlay__metrics" aria-hidden="true" />

        <section id="platform" className="metrics">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric">
              <p className="metric__value">{metric.value}</p>
              <p className="metric__label">{metric.label}</p>
            </div>
          ))}
        </section>

        <section id="use-cases" className="features">
          <div className="section__header">
            <p className="eyebrow">Why stratus</p>
            <h2>Purpose-built infrastructure for biogas projects</h2>
            <p className="lede">
              No generic CRM baggage. Lightweight data objects, automated processes, auditable
              sources, and a straightforward UI so teams can focus on outcomes and impact.
            </p>
          </div>
          <div className="feature__grid">
            {features.map((feature) => (
              <article key={feature.title} className="card">
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pipeline">
          <div className="section__header">
            <p className="eyebrow">Deal flow radar</p>
            <h2>Understand where the capital is moving</h2>
            <p className="lede">
              Transparent summaries highlight build stages, biogas yields, and
              credit appetite so your next outreach is intentional.
            </p>
          </div>
          <div className="pipeline__steps">
            {steps.map((step) => (
              <div key={step.title} className="step">
                <p className="step__title">{step.title}</p>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="resources" className="cta">
          <div className="cta__content">
            <p>
              Spin up a sandbox workspace or drop us a note for a guided tour.
            </p>
          </div>
          <div className="cta__actions">
            <button className="solid glow" type="button">
              Create sandbox
            </button>
            <button className="ghost" type="button">
              Download spec sheet
            </button>
          </div>
        </section>
      </main>

      <footer id="contact">
        <p>© {currentYear} stratus. Built for the biogas community.</p>
      </footer>
    </>
  );
}

