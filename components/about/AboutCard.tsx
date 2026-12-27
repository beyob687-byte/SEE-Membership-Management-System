import Link from "next/link";

type AboutCardProps = {
  title: string;
  description: string;
  href: string;
  number: string;
};

export default function AboutCard({
  title,
  description,
  href,
  number,
}: AboutCardProps) {
  return (
    <article className="about-card">
      <div className="about-card-number">{number}</div>

      <div className="about-card-content">
        <h2>{title}</h2>

        <p>{description}</p>

        <Link href={href} className="about-card-button">
          See Details
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}