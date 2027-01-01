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
              <FeeList fees={category.fees} />
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-line lg:pl-8">
              <SubHeading>Membership Benefits</SubHeading>
              <BenefitList benefits={category.benefits} />
              {category.notes?.length ? <Notes items={category.notes} /> : null}
              <RegistrationProcess categoryId={category.id} />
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
        <p className="max-w-2xl text-sm leading-relaxed text-foreground/75">
          Review the eligibility criteria, membership levels, and annual fees before choosing the
          category that best describes you or your organization.
        </p>
      </div>
      <span className="self-start rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-primary sm:self-auto">
        4 membership categories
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
        Eligibility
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

function FeeList({ fees }: { fees: CategoryData['fees'] }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <SubHeading>Membership Levels & Annual Fees</SubHeading>
      <ul className="space-y-3">
        {fees.map((fee) => (
          <li
            key={fee.label}
            className="flex flex-col gap-1 border-b border-line pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-primary">{fee.label}</p>
              {fee.detail ? (
                <p className="mt-0.5 text-xs leading-relaxed text-foreground/70">{fee.detail}</p>
              ) : null}
            </div>
            <p className="shrink-0 text-sm font-semibold text-accent">{fee.amount}</p>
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

function Notes({ items }: { items: string[] }) {
  return (
    <div className="mt-5 rounded-xl border border-line bg-surface px-4 py-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
        Please note
      </p>
      <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/75">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

function RegistrationProcess({ categoryId }: { categoryId: string }) {
  const isFoundingHonorary = categoryId === 'founding-honorary-members';

  return (
    <div className="mt-5 rounded-xl border border-line bg-surface px-4 py-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
        {isFoundingHonorary ? 'Recognition process' : 'Registration and verification'}
      </p>
      <p className="text-xs leading-relaxed text-foreground/75">
        {isFoundingHonorary
          ? 'This category follows a separate nomination or application process. The SEE Board reviews eligibility and supporting information, and the decision is formally recorded.'
          : 'Registration is automatic once the application is complete, required documents are uploaded, and the annual fee is paid or an applicable exemption is completed. SEE verifies submitted information after registration, within 30 days. If information is incomplete or inaccurate, SEE may request supporting documents or correct the membership category in line with its membership terms. Membership runs for 12 months from activation. Renewal reminders are sent at least 30 days before expiry, followed by a 30-day grace period. Each person or legal entity may hold one membership.'}
      </p>
    </div>
  );
}
