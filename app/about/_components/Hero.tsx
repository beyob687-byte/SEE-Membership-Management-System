
import Link from 'next/link';
import { ArrowRight, ExternalLink, UsersRound } from 'lucide-react';
import styles from '../about.module.css';
import { Container, Section } from './primitives';
import { focusRing, riseDelay } from './styles';

const SEE_WEBSITE = 'https://socialenterpriseethiopia.org/';

export function Hero() {
  return (
    <Section className="bg-gradient-to-br from-[#f0f8f7] via-white to-white">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="space-y-5 sm:space-y-6 lg:col-span-7">
          <div
            className={`${styles.rise} inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#007a6e] shadow-sm`}
          >
            <span className="h-2 w-2 rounded-full bg-[#007a6e]" />
            SEE MEMBERSHIP
          </div>

          <h1
            className={`${styles.rise} text-4xl font-extrabold leading-[1.1] tracking-tight text-[#16324f] sm:text-5xl lg:text-6xl`}
            style={riseDelay(90)}
          >
            About Membership
          </h1>

          <p
            className={`${styles.rise} max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg`}
            style={riseDelay(180)}
          >
            Explore SEE membership categories, eligibility requirements, and
            annual fees. Find the membership type that best describes you or
            your organization.
          </p>

          <div
            className={`${styles.rise} flex flex-col gap-3 pt-2 sm:flex-row`}
            style={riseDelay(270)}
          >
            <Link
              href="/member-preview"
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#007a6e] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#007a6e]/25 transition-all hover:-translate-y-0.5 hover:bg-[#006359] ${focusRing}`}
            >
              Explore Membership
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={SEE_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-[#16324f] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#007a6e]/40 ${focusRing}`}
            >
              Learn more about SEE
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Original Connect & Collaborate card - styling preserved */}
        <div
          className={`${styles.rise} flex justify-center lg:col-span-5 lg:justify-end`}
          style={riseDelay(360)}
        >
          <div className="w-full max-w-sm rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_24px_50px_-20px_rgba(22,50,79,0.25)]">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f3f1] text-[#007a6e]">
              <UsersRound className="h-6 w-6" />
            </div>

            <p className="text-2xl font-extrabold text-[#16324f]">
              Connect.{' '}
              <span className="text-[#007a6e]">Collaborate.</span>
            </p>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Join a diverse community working to strengthen Ethiopia’s social
              enterprise ecosystem.
            </p>

            <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-bold uppercase tracking-wider text-[#007a6e]">
              Four membership categories
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
