import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';
import { Container, Eyebrow, Section } from './primitives';

export function Hero() {
  return (
    <Section className="bg-surface">
      <Container className="grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          <Eyebrow>About Social Enterprise Ethiopia</Eyebrow>

          <h1 className="text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
            Doing Good Business Across Ethiopia
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            Social Enterprise Ethiopia (SEE) is the national membership organization supporting
            businesses with a social or environmental mission—helping purpose-driven enterprises
            grow, connect, and create lasting community impact.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/register" className="btn-primary px-6 py-3">
              Join SEE
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline px-6 py-3">
              Talk to Us
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-primary">
                4 Categories
              </span>
            </div>
            <p className="text-2xl font-bold leading-snug text-primary">
              We Impact. We Profit.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              Sustainable business models solving local needs across Ethiopia, uniting 700+ members
              and ecosystem supporters.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
