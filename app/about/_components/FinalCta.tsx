import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Container, Section } from './primitives';

const SEE_WEBSITE = 'https://socialenterpriseethiopia.org/';

export function FinalCta() {
  return (
    <Section bordered={false} className="bg-white py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl bg-primary p-8 text-white sm:p-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/75">
            Join the SEE Community
          </p>
          <h2 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">
            Ready to find your place in the SEE network?
          </h2>
          <p className="mb-0 max-w-2xl text-base leading-relaxed text-white/80">
            Choose the membership category that fits you and take the next step toward connection,
            collaboration, and shared ecosystem development.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/member-preview" className="btn-light">
              Explore Membership
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SEE_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              SEE Official Website
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
