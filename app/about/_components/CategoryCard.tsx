import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { CategoryData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';
import { cardMotion, focusRing } from './styles';

interface CategoryCardProps {
  category: CategoryData;
  isActive: boolean;
  showIntro: boolean;
}

export function CategoryCard({ category, isActive, showIntro }: CategoryCardProps) {
  return (
    <Section id={category.id} className={category.sectionBg}>
      <Container className="py-16 sm:py-20 lg:py-24">
        {showIntro && <CategoriesIntro />}
        <article className={`${cardMotion} overflow-hidden rounded-3xl border bg-white transition-colors ${
          isActive ? 'border-[#007a6e]/50 shadow-[0_20px_44px_-24px_rgba(0,122,110,0.25)]' : 'border-slate-200/90 shadow-sm'
        }`}>
          <div className={`h-2 w-full bg-gradient-to-r ${category.topBar}`} />
          <CategoryHeader category={category} />
          <div className="grid grid-cols-1 items-start gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <SubHeading>Category Detail</SubHeading>
                <p className="text-sm leading-relaxed text-slate-600">{category.overview}</p>
              </div>
              <WhoCanApply items={category.whoCanApply} />
              <FeeList fees={category.fees} />
            </div>
            <div className="lg:col-span-7 lg:border-l lg:border-slate-100 lg:pl-8">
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
    <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
      <div className="space-y-2">
        <Eyebrow>MEMBERSHIP CATEGORIES</Eyebrow>
        <h2 className={headingClass}>Find the Right Category for You</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          Review the eligibility criteria, membership levels, and annual fees before choosing the category that best describes you or your organization.
        </p>
      </div>
      <span className="self-start rounded-full border border-[#007a6e]/15 bg-[#e6f3f1] px-3 py-1.5 text-xs font-semibold text-[#007a6e] sm:self-auto">
        4 membership categories
      </span>
    </div>
  );
}

function CategoryHeader({ category }: { category: CategoryData }) {
  const Icon = category.icon;
  return (
    <header className="relative flex flex-col gap-4 overflow-hidden border-b border-slate-200/70 bg-gradient-to-r from-[#f0f8f7] to-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-7">
      <span aria-hidden className="pointer-events-none absolute -top-4 right-0 select-none text-7xl font-black leading-none text-[#007a6e]/[0.05] sm:-top-6 sm:text-[7rem]">{category.code}</span>
      <div className="relative flex items-center gap-3.5 sm:gap-4">
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm ring-1 ring-[#007a6e]/10 sm:h-12 sm:w-12 ${category.accentBg} ${category.accentText}`}>
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <span className="font-bold text-[#007a6e]">CATEGORY {category.code} OF 04</span>
            <span aria-hidden className="hidden text-slate-300 sm:inline">•</span>
            <span className="text-slate-500">{category.tagline}</span>
          </div>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#16324f] sm:text-xl md:text-2xl">{category.title}</h3>
        </div>
      </div>
      <Link href={category.registerHref} className={`group relative inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#007a6e] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#007a6e]/20 transition-all hover:bg-[#006359] hover:shadow-lg sm:w-auto ${focusRing}`}>
        Apply Now <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </header>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#007a6e] sm:mb-3">{children}</h4>;
}

function WhoCanApply({ items }: { items: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#007a6e]/15 bg-[#f0f8f7] p-4 sm:p-5">
      <span aria-hidden className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#007a6e] to-[#72c8bd]" />
      <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#16324f]"><Sparkles className="h-3.5 w-3.5 text-[#007a6e]" />Eligibility</h4>
      <ul className="space-y-2.5 text-sm text-slate-600">
        {items.map((item) => <li key={item} className="flex items-start gap-2.5 leading-snug"><span aria-hidden className="mt-1.5 flex h-2 w-2 shrink-0 items-center justify-center rounded-full bg-[#007a6e]/20"><span className="h-1 w-1 rounded-full bg-[#007a6e]" /></span><span>{item}</span></li>)}
      </ul>
    </div>
  );
}

function FeeList({ fees }: { fees: CategoryData['fees'] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <SubHeading>Membership Levels & Annual Fees</SubHeading>
      <ul className="space-y-3">
        {fees.map((fee) => <li key={fee.label} className="flex flex-col gap-1 border-b border-slate-100 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
          <div><p className="text-sm font-semibold text-[#16324f]">{fee.label}</p>{fee.detail ? <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{fee.detail}</p> : null}</div>
          <p className="shrink-0 text-sm font-bold text-[#007a6e]">{fee.amount}</p>
        </li>)}
      </ul>
    </div>
  );
}

function BenefitList({ benefits }: { benefits: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
      {benefits.map((benefit) => <li key={benefit} className={`${cardMotion} flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 hover:border-[#007a6e]/40`}>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#e6f3f1]"><CheckCircle2 className="h-4 w-4 text-[#007a6e]" /></span>
        <p className="pt-1 text-sm leading-snug text-slate-700">{benefit}</p>
      </li>)}
    </ul>
  );
}

function Notes({ items }: { items: string[] }) {
  return <div className="mt-5 rounded-xl border border-[#007a6e]/10 bg-[#f0f8f7] px-4 py-3">
    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#007a6e]">Please note</p>
    <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600">{items.map((item) => <li key={item}>• {item}</li>)}</ul>
  </div>;
}


function RegistrationProcess({ categoryId }: { categoryId: string }) {
  const isFoundingHonorary = categoryId === 'founding-honorary-members';

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#007a6e]">
        {isFoundingHonorary ? 'Recognition process' : 'Registration and verification'}
      </p>
      <p className="text-xs leading-relaxed text-slate-600">
        {isFoundingHonorary
          ? 'This category follows a separate nomination or application process. The SEE Board reviews eligibility and supporting information, and the decision is formally recorded.'
          : 'Registration is automatic once the application is complete, required documents are uploaded, and the annual fee is paid or an applicable exemption is completed. SEE verifies submitted information after registration, within 30 days. If information is incomplete or inaccurate, SEE may request supporting documents or correct the membership category in line with its membership terms. Membership runs for 12 months from activation. Renewal reminders are sent at least 30 days before expiry, followed by a 30-day grace period. Each person or legal entity may hold one membership.'}
      </p>
    </div>
  );
}
