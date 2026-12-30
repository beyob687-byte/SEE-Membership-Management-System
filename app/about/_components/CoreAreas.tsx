import { Layers } from 'lucide-react';
import { CORE_AREAS, SECTORS, type CoreAreaData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';

export function CoreAreas() {
  return (
    <Section className="bg-surface">
      <Container className="space-y-12 py-16 sm:py-20">
        <div>
          <div className="mb-8 space-y-2">
            <Eyebrow>How We Support Members</Eyebrow>
            <h2 className={headingClass}>Three Core Areas of Work</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_AREAS.map((area) => (
              <CoreAreaCard key={area.title} {...area} />
            ))}
          </div>
        </div>

        <SectorList />
      </Container>
    </Section>
  );
}

function CoreAreaCard({ title, body, icon: Icon }: CoreAreaData) {
  return (
    <div className="card h-full sm:last:col-span-2 lg:last:col-span-1">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-accent-light text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-primary">{title}</h3>
      <p className="text-sm leading-relaxed text-foreground/80">{body}</p>
    </div>
  );
}

function SectorList() {
  return (
    <div>
      <div className="mb-4">
        <Eyebrow icon={<Layers className="h-3.5 w-3.5" />}>Sectors in the Directory</Eyebrow>
      </div>
      <ul className="flex flex-wrap gap-2">
        {SECTORS.map((sector) => (
          <li
            key={sector}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-medium text-foreground"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            {sector}
          </li>
        ))}
      </ul>
    </div>
  );
}
