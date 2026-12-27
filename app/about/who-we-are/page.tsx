
import Link from "next/link";
import "./who-we-are.css";

export default function WhoWeArePage() {
  return (
    <main className="who-we-are-page">
      {/* Page introduction */}
      <section className="who-hero">
        <div className="who-container">
          <span className="who-eyebrow">
            SOCIAL ENTERPRISE ETHIOPIA
          </span>

          <h1>Who We Are</h1>

          <p className="who-hero-description">
            Building a strong social enterprise ecosystem
            for a sustainable and inclusive economy in Ethiopia.
          </p>

          <Link href="/about" className="who-back-link">
            ← Back to About SEE
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="who-section">
        <div className="who-container who-intro-grid">
          <div className="who-section-heading">
            <span className="who-number">01</span>
            <h2>About Social Enterprise Ethiopia</h2>
          </div>

          <div className="who-section-content">
            <p>
              Social Enterprise Ethiopia (SEE) is a national membership
              organization established in 2018 to support and strengthen
              the social enterprise sector in Ethiopia.
            </p>

            <p>
              SEE brings together social enterprises and stakeholders
              interested in building an inclusive business ecosystem
              that addresses social and environmental challenges.
            </p>

            <p>
              Through its platform, SEE connects social entrepreneurs
              with partners, investors, government, and other
              organizations while supporting the growth and development
              of social enterprises.
            </p>
          </div>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="who-purpose-section">
        <div className="who-container">
          <div className="who-purpose-grid">
            <article className="who-purpose-card">
              <span className="who-number">02</span>

              <h2>Our Vision</h2>

              <p>
                A strong social enterprise ecosystem for a sustainable
                and inclusive economy in Ethiopia.
              </p>
            </article>

            <article className="who-purpose-card">
              <span className="who-number">03</span>

              <h2>Our Mission</h2>

              <p>
                SEE supports the creation of an enabling atmosphere
                where social enterprises can flourish through awareness
                building, policy advocacy, and business capacity-building
                support.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our work */}
      <section className="who-section">
        <div className="who-container">
          <div className="who-work-heading">
            <span className="who-number">04</span>
            <h2>What We Do</h2>

            <p>
              SEE works to strengthen social enterprises and create
              a supportive environment for the sector to grow.
            </p>
          </div>

          <div className="who-work-list">
            <article className="who-work-item">
              <h3>Awareness & Promotion</h3>

              <p>
                Promoting understanding of social enterprises and
                increasing awareness of their role in addressing
                social and environmental challenges.
              </p>
            </article>

            <article className="who-work-item">
              <h3>Policy Advocacy</h3>

              <p>
                Supporting policy development and engaging with
                stakeholders to create a more enabling environment
                for social enterprises.
              </p>
            </article>

            <article className="who-work-item">
              <h3>Capacity Building</h3>

              <p>
                Supporting social enterprises through training,
                mentoring, coaching, advisory services, and
                business development support.
              </p>
            </article>

            <article className="who-work-item">
              <h3>Networking & Partnerships</h3>

              <p>
                Connecting social enterprises with government,
                investors, donors, partners, and other members
                of the ecosystem.
              </p>
            </article>

            <article className="who-work-item">
              <h3>Research & Impact</h3>

              <p>
                Supporting research, impact measurement,
                knowledge sharing, and the development of
                the social enterprise sector.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Closing section */}
      <section className="who-closing">
        <div className="who-container">
          <h2>Growing Together for a Better Future</h2>

          <p>
            SEE works with social enterprises and ecosystem partners
            to build a stronger, more inclusive, and sustainable
            economy in Ethiopia.
          </p>

          <Link href="/about" className="who-closing-link">
            Explore About SEE →
          </Link>
        </div>
      </section>
    </main>
  );
}
