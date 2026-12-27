import AboutCard from "@/components/about/AboutCard";
import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Introduction */}
      <section className="about-hero">
        <span className="about-eyebrow">
          SOCIAL ENTERPRISE ETHIOPIA
        </span>

        <h1>About SEE</h1>

        <p>
          Discover Social Enterprise Ethiopia, our work, and our commitment
          to strengthening the social enterprise ecosystem in Ethiopia.
        </p>
      </section>

      {/* About navigation cards */}
      <section className="about-content">
        <div className="about-section-heading">
          <h2>Discover SEE</h2>

          <p>
            Learn about our organization and explore membership opportunities
            within the social enterprise ecosystem.
          </p>
        </div>

        <div className="about-card-grid">
          <AboutCard
            number="01"
            title="Who We Are"
            description="Learn about Social Enterprise Ethiopia, its purpose, its work, and its role in supporting the social enterprise ecosystem."
            href="/about/who-we-are"
          />

          <AboutCard
            number="02"
            title="Membership Categories"
            description="Explore our membership categories, understand who they are designed for, and find the membership that fits you or your organization."
            href="/about/membership"
          />
        </div>
      </section>
    </main>
  );
}