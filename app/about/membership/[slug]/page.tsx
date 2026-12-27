import Link from "next/link";

export default function MembershipCategoryPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-eyebrow">SOCIAL ENTERPRISE ETHIOPIA</span>
        <h1>Membership Category</h1>
        <p>Membership category details are not available yet.</p>
        <Link href="/about/membership" className="about-card-button">
          Back to Membership Categories
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}