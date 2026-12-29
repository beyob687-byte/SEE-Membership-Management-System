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

        <article
          className={`${cardMotion} overflow-hidden rounded-3xl border bg-white transition-colors ${
            isActive
              ? 'border-[#163149]/50 shadow-[0_20px_44px_-24px_rgba(22, 49, 73,0.25)]'
              : 'border-slate-200/90 shadow-sm'
          }`}
        >
          <div className={`h-2 w-full bg-gradient-to-r ${category.topBar}`} />
          <CategoryHeader category={category} />

          <div className="grid grid-cols-1 items-start gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <SubHeading>Category Detail</SubHeading>
                <p className="text-sm leading-relaxed text-slate-600">{category.overview}</p>
              </div>
              <WhoCanApply items={category.whoCanApply} />
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-slate-100 lg:pl-8">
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
    <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
      <div className="space-y-2">
        <Eyebrow>MEMBERSHIP CATEGORIES</Eyebrow>
        <h2 className={headingClass}>Find the Right Category for You</h2>
      </div>
      <span className="self-start rounded-full border border-[#163149]/15 bg-[#f6eddd] px-3 py-1.5 text-xs font-semibold text-[#163149] sm:self-auto">
        4 dedicated membership categories
      </span>
    </div>
  );
}

function CategoryHeader({ category }: { category: CategoryData }) {
  const Icon = category.icon;

  return (
    <header className="relative flex flex-col gap-4 overflow-hidden border-b border-slate-200/70 bg-gradient-to-r from-[#edf1f2] to-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-7">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-4 right-0 select-none text-7xl font-black leading-none text-[#163149]/[0.05] sm:-top-6 sm:text-[7rem]"
      >
        {category.code}
      </span>

      <div className="relative flex items-center gap-3.5 sm:gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm ring-1 ring-[#163149]/10 sm:h-12 sm:w-12 ${category.accentBg} ${category.accentText}`}
        >
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <span className="font-bold text-[#163149]">CATEGORY {category.code} OF 04</span>
            <span aria-hidden className="hidden text-slate-300 sm:inline">
              •
            </span>
            <span className="text-slate-500">{category.tagline}</span>
          </div>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#16324f] sm:text-xl md:text-2xl">
            {category.title}
          </h3>
        </div>
      </div>

      <Link
        href={category.registerHref}
        className={`group relative inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#163149] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#163149]/20 transition-all hover:bg-[#102538] hover:shadow-lg sm:w-auto ${focusRing}`}
      >
        Apply Now
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </header>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#163149] sm:mb-3">
      {children}
    </h4>
  );
}

function WhoCanApply({ items }: { items: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#163149]/15 bg-[#edf1f2] p-4 sm:p-5">
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#163149] to-[#72c8bd]"
      />
      <h4 className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#16324f]">
        <Sparkles className="h-3.5 w-3.5 text-[#163149]" />
        Who Can Apply
      </h4>
      <ul className="space-y-2.5 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 leading-snug">
            <span
              aria-hidden
              className="mt-1.5 flex h-2 w-2 shrink-0 items-center justify-center rounded-full bg-[#163149]/20"
            >
              <span className="h-1 w-1 rounded-full bg-[#163149]" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BenefitList({ benefits }: { benefits: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
      {benefits.map((benefit) => (
        <li
          key={benefit}
          className={`${cardMotion} flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 hover:border-[#163149]/40`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f6eddd]">
            <CheckCircle2 className="h-4 w-4 text-[#163149]" />
          </span>
          <p className="pt-1 text-sm leading-snug text-slate-700">{benefit}</p>
        </li>
      ))}
    </ul>
  );
}

function ReviewNote() {
  return (
    <div className="mt-5 flex flex-col gap-1.5 rounded-xl border border-[#163149]/10 bg-[#edf1f2] px-4 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
      <span className="inline-flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#72c8bd]" />
        Reviewed online by the SEE team
      </span>
      <span className="font-semibold text-[#16324f]">Reply in 1–5 business days</span>
    </div>
  );
}
