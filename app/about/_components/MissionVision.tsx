import { PURPOSE_CARDS, type PurposeCardData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';
import { cardMotion } from './styles';

const VARIANTS = {
  mission: {
    card: 'bg-white border-slate-200/80',
    iconTile:
      'bg-gradient-to-br from-[#007a6e] to-[#006359] text-white shadow-md shadow-[#007a6e]/25',
    watermark: 'text-[#007a6e]/[0.06]',
    underline: 'from-[#007a6e] to-[#72c8bd]',
  },
  vision: {
    card: 'bg-gradient-to-br from-[#f0f8f7] to-[#e6f3f1] border-[#007a6e]/20',
    iconTile: 'bg-white text-[#007a6e] border border-[#007a6e]/20 shadow-sm',
    watermark: 'text-[#007a6e]/[0.07]',
    underline: 'from-[#16324f] to-[#007a6e]',
  },
} as const;

export function MissionVision() {
  return (
    <Section className="bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#72c8bd]/[0.07] blur-3xl"
      />

      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="mb-10 max-w-2xl space-y-3 sm:mb-12">
          <Eyebrow>MISSION & VISION</Eyebrow>
          <h2 className={headingClass}>What Guides Social Enterprise Ethiopia</h2>
          <p className="text-sm leading-relaxed text-slate-600 md:text-base">
            We exist to champion enterprises that balance financial sustainability with measurable
            social and environmental purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {PURPOSE_CARDS.map((card) => (
            <PurposeCard key={card.id} {...card} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function PurposeCard({ id, title, body, icon: Icon }: PurposeCardData) {
  const variant = VARIANTS[id];

  return (
    <div
      className={`${cardMotion} group relative overflow-hidden rounded-3xl border p-6 sm:p-8 md:p-9 ${variant.card}`}
    >
      <Icon
        aria-hidden
        className={`absolute -bottom-6 -right-6 h-32 w-32 transition-transform duration-500 group-hover:scale-110 sm:h-40 sm:w-40 ${variant.watermark}`}
      />

      <div className="relative mb-4 flex items-center gap-3.5 sm:mb-5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${variant.iconTile}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold text-[#16324f]">{title}</h3>
      </div>

      <p className="relative text-sm leading-relaxed text-slate-600 md:text-base">{body}</p>

      <span
        aria-hidden
        className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r transition-all duration-500 group-hover:w-full ${variant.underline}`}
      />
    </div>
  );
}
