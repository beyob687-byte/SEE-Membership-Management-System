import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { CategoryData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';

interface CategoryCardProps {
  category: CategoryData;
  isActive: boolean;
  showIntro: boolean;
}

export function CategoryCard({ category, isActive, showIntro }: CategoryCardProps) {
  return (
    <Section id={category.id} className={category.sectionBg}>
      <Container className="py-14 sm:py-16">
        {showIntro && <CategoriesIntro />}

        <article
          className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
            isActive ? 'border-primary/35 shadow-sm' : 'border-line'
          }`}
        >
          <CategoryHeader category={category} />

          <div className="grid grid-cols-1 items-start gap-8 p-6 lg:grid-cols-12 lg:p-8">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <SubHeading>Category Detail</SubHeading>
                <p className="text-sm leading-relaxed text-foreground/80">{category.overview}</p>
              </div>
              <WhoCanApply items={category.whoCanApply} />
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-line lg:pl-8">
              <SubHeading>What You Benefit From Being Part of This Category</SubHeading>
              <BenefitList benefits={category.benefits} />
              <ReviewNote />
            </div>
          </div>
        </article>
      </Container>
    </Section>
  );
}

function CategoriesIntro() {
  return (
    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div className="space-y-2">
        <Eyebrow>Membership Categories</Eyebrow>
        <h2 className={headingClass}>Find the Right Category for You</h2>
      </div>
      <span className="self-start rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-primary sm:self-auto">
        4 dedicated membership categories
      </span>
    </div>
  );
}

function CategoryHeader({ category }: { category: CategoryData }) {
  const Icon = category.icon;

  return (
    <header className="flex flex-col gap-4 border-b border-line bg-surface px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${category.accentBg} ${category.accentText}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
            <span className="font-semibold text-accent">Category {category.code} of 04</span>
            <span aria-hidden className="text-foreground/30">
              •
            </span>
            <span className="text-foreground/65">{category.tagline}</span>
          </div>
          <h3 className="mt-1 text-xl font-semibold text-primary sm:text-2xl">
            {category.title}
          </h3>
        </div>
      </div>

      <Link href={category.registerHref} className="btn-primary w-full shrink-0 sm:w-auto">
        Apply Now
        <ArrowRight className="h-4 w-4" />
      </Link>
    </header>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </h4>
  );
}

function WhoCanApply({ items }: { items: string[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
        Who Can Apply
      </h4>
      <ul className="space-y-2.5 text-sm text-foreground/80">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 leading-snug">
            <span
              aria-hidden
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BenefitList({ benefits }: { benefits: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {benefits.map((benefit) => (
        <li
          key={benefit}
          className="flex items-start gap-3 rounded-xl border border-line bg-white p-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-light">
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </span>
          <p className="pt-0.5 text-sm leading-snug text-foreground/85">{benefit}</p>
        </li>
      ))}
    </ul>
  );
}

function ReviewNote() {
  return (
    <div className="mt-5 flex flex-col gap-1.5 rounded-lg border border-line bg-surface px-4 py-3 text-xs text-foreground/70 sm:flex-row sm:items-center sm:justify-between">
      <span>Reviewed online by the SEE team</span>
      <span className="font-semibold text-primary">Reply in 1–5 business days</span>
    </div>
  );
}
