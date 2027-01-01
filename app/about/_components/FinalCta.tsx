import Link from 'next/link';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { Container, Section } from './primitives';
import { focusRingOnDark } from './styles';

const SEE_WEBSITE = 'https://socialenterpriseethiopia.org/';

export function FinalCta() {
  return (
    <Section bordered={false} className="bg-gradient-to-b from-[#007a6e] via-[#006359] to-[#16324f] text-white">
      <Container size="narrow" className="flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#e6f3f1]"><Sparkles className="h-3.5 w-3.5" /> JOIN THE SEE COMMUNITY</p>
        <h2 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight sm:mt-6 sm:text-4xl md:text-5xl">Ready to find your place in the SEE network?</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-50/80 sm:mt-5 md:text-lg">Choose the membership category that fits you and take the next step toward connection, collaboration, and shared ecosystem development.</p>
        <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:mt-10 sm:w-auto sm:flex-row">
          <Link href="/member-preview" className={`group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 py-2.5 text-base font-bold text-[#16324f] shadow-xl transition-all hover:-translate-y-0.5 ${focusRingOnDark}`}>Explore Membership <ArrowRight className="h-4 w-4 text-[#007a6e]" /></Link>
          <a href={SEE_WEBSITE} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-base font-semibold text-white transition-colors hover:bg-white/20 ${focusRingOnDark}`}>SEE Official Website <ExternalLink className="h-4 w-4" /></a>
        </div>
      </Container>
    </Section>
  );
}
