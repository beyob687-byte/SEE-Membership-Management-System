import Link from "next/link";

export default function AboutMembershipPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-eyebrow">SOCIAL ENTERPRISE ETHIOPIA</span>
        <h1>Membership Categories</h1>
        <p>
          Explore membership options for individuals and organizations in the
          social enterprise ecosystem.
        </p>
        <Link href="/about" className="about-card-button">
          Back to About SEE
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}