import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import styles from '../about.module.css';
import { Container, Section } from './primitives';
import { dotPattern, focusRingOnDark, riseDelay } from './styles';

const RINGS = [
  { size: 'h-[18rem] w-[18rem] sm:h-[26rem] sm:w-[26rem]', border: 'border-white/15', delay: 0 },
  { size: 'h-[30rem] w-[30rem] sm:h-[42rem] sm:w-[42rem]', border: 'border-white/10', delay: 1500 },
  { size: 'h-[44rem] w-[44rem] sm:h-[60rem] sm:w-[60rem]', border: 'border-white/[0.06]', delay: 3000 },
];

export function FinalCta() {
  return (
    <Section
      bordered={false}
      className="bg-gradient-to-b from-[#047857] via-[#065F46] to-[#0F2942] text-white"
    >
      <CtaBackground />

      <Container size="narrow" className="flex flex-col items-center py-16 text-center sm:py-24 md:py-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#A7F3D0] backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          GET STARTED
        </p>

        <h2 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight sm:mt-6 sm:text-4xl md:text-5xl">
          Ready to be part of Social Enterprise Ethiopia?
        </h2>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-50/80 sm:mt-5 md:text-lg">
          Register online and our team will reach out within 1–5 business days.
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="/register"
            className={`group inline-flex items-center justify-between gap-3 rounded-full bg-white py-2.5 pl-7 pr-2.5 text-base font-bold text-[#0F2942] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-12px_rgba(0,0,0,0.5)] sm:justify-center ${focusRingOnDark}`}
          >
            Register Now
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#047857] text-white transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="/contact"
            className={`inline-flex min-h-[3.5rem] items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 ${focusRingOnDark}`}
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </Section>
  );
}

function CtaBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {RINGS.map(({ size, border, delay }) => (
        <div
          key={size}
          className={`${styles.ring} absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${size} ${border}`}
          style={riseDelay(delay)}
        />
      ))}
      <div className="absolute -top-24 left-1/2 h-60 w-[28rem] max-w-full -translate-x-1/2 rounded-full bg-[#34D399]/25 blur-3xl sm:h-72 sm:w-[36rem]" />
      <div
        className="absolute inset-0"
        style={dotPattern({
          color: 'rgba(255,255,255,0.14)',
          size: 26,
          mask: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
        })}
      />
    </div>
  );
}
