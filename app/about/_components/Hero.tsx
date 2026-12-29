import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';
import styles from '../about.module.css';
import { Container, Section } from './primitives';
import { cardMotion, dotPattern, focusRing, riseDelay } from './styles';

export function Hero() {
  return (
    <Section className="bg-gradient-to-br from-[#edf1f2] via-white to-white">
      <HeroBackground />

      <Container className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="space-y-5 sm:space-y-6 lg:col-span-7">
          <div
            className={`${styles.rise} inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#163149] shadow-sm backdrop-blur`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#72c8bd] opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#163149]" />
            </span>
            About Social Enterprise Ethiopia
          </div>

          <h1
            className={`${styles.rise} text-4xl font-extrabold leading-[1.1] tracking-tight text-[#16324f] sm:text-5xl lg:text-6xl`}
            style={riseDelay(90)}
          >
            Doing Good Business Across Ethiopia
          </h1>

          <p
            className={`${styles.rise} max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg`}
            style={riseDelay(180)}
          >
            Social Enterprise Ethiopia (SEE) is the national membership organization supporting
            businesses with a social or environmental mission—helping purpose-driven enterprises
            grow, connect, and create lasting community impact.
          </p>

          <div
            className={`${styles.rise} flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-3.5`}
            style={riseDelay(270)}
          >
            <Link
              href="/register"
              className={`group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#163149] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#163149]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#102538] hover:shadow-xl hover:shadow-[#163149]/30 sm:w-auto ${focusRing}`}
            >
              Join SEE
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-[#16324f] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#163149]/40 hover:bg-slate-50 sm:w-auto ${focusRing}`}
            >
              Talk to Us
            </Link>
          </div>
        </div>

        <div
          className={`${styles.rise} flex justify-center lg:col-span-5 lg:justify-end`}
          style={riseDelay(360)}
        >
          <ImpactCard />
        </div>
      </Container>
    </Section>
  );
}

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#72c8bd]/15 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-[#16324f]/10 blur-3xl sm:h-[30rem] sm:w-[30rem]" />
      <div
        className="absolute inset-0"
        style={dotPattern({
          color: 'rgba(22, 49, 73,0.12)',
          mask: 'radial-gradient(ellipse at 20% 10%, black, transparent 65%)',
        })}
      />
    </div>
  );
}

function ImpactCard() {
  return (
    <div className={`${styles.float} relative w-full max-w-[320px]`}>
      {/* layered cards behind, for depth */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-3 translate-y-4 rotate-3 rounded-3xl bg-[#163149]/10"
      />
      <div
        aria-hidden
        className="absolute inset-0 -translate-x-2 translate-y-6 -rotate-2 rounded-3xl bg-[#16324f]/[0.06]"
      />

      <div
        className={`${cardMotion} relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_24px_50px_-20px_rgba(22,50,79,0.25)] sm:p-7`}
      >
        <div
          aria-hidden
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#72c8bd]/10"
        />
        <div className="relative mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#163149] to-[#102538] text-white shadow-md shadow-[#163149]/30">
            <Building2 className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-[#163149]/15 bg-[#edf1f2] px-3 py-1 text-xs font-bold text-[#163149]">
            4 Categories
          </span>
        </div>
        <p className="relative text-2xl font-extrabold leading-tight text-[#16324f]">
          We Impact. <span className="text-[#163149]">We Profit.</span>
        </p>
        <p className="relative mt-2 text-sm leading-relaxed text-slate-500">
          Sustainable business models solving local needs across Ethiopia.
        </p>
      </div>
    </div>
  );
}
