import { PURPOSE_CARDS, type PurposeCardData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';

export function MissionVision() {
  return (
    <Section className="bg-white">
      <Container className="py-16 sm:py-20">
        <div className="mb-10 max-w-2xl space-y-3">
          <Eyebrow>Mission &amp; Vision</Eyebrow>
          <h2 className={headingClass}>What Guides Social Enterprise Ethiopia</h2>
          <p className="text-base leading-relaxed text-foreground/75 sm:text-lg">
            We exist to champion enterprises that balance financial sustainability with measurable
            social and environmental purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PURPOSE_CARDS.map((card) => (
            <PurposeCard key={card.id} {...card} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function PurposeCard({ id, title, body, icon: Icon }: PurposeCardData) {
  const isVision = id === 'vision';

  return (
    <div className={`card h-full ${isVision ? 'bg-surface' : 'bg-white'}`}>
      <div className="mb-4 flex items-center gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
            isVision ? 'bg-accent-light text-primary' : 'bg-primary text-white'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-semibold text-primary">{title}</h3>
      </div>

      <p className="text-base leading-relaxed text-foreground/80">{body}</p>
    </div>
  );
}
