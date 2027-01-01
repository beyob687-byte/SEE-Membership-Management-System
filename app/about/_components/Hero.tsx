import Link from 'next/link';
import { ArrowRight, ExternalLink, UsersRound } from 'lucide-react';
import { Container, Eyebrow, Section } from './primitives';

const SEE_WEBSITE = 'https://socialenterpriseethiopia.org/';

export function Hero() {
  return (
    <Section className="bg-surface">
      <Container className="grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <Eyebrow>SEE Membership</Eyebrow>

          <h1 className="text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
            About Membership
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            Explore SEE membership categories, eligibility requirements, and annual fees. Find the
            membership type that best describes you or your organization.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/member-preview" className="btn-primary px-6 py-3">
              Explore Membership
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SEE_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-6 py-3"
            >
              Learn more about SEE
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
                <UsersRound className="h-5 w-5" />
              </div>
              <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-primary">
                4 Categories
              </span>
            </div>
            <p className="text-2xl font-bold leading-snug text-primary">
              Connect. Collaborate.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              Join a diverse community working to strengthen Ethiopia’s social enterprise ecosystem.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-xs font-semibold uppercase tracking-wider text-accent">
              Four membership categories
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
