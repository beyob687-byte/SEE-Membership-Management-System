import { Layers } from 'lucide-react';
import { CORE_AREAS, SECTORS, type CoreAreaData } from '../_data/about-content';
import { Container, Eyebrow, Section, headingClass } from './primitives';
import { cardMotion, dotPattern } from './styles';

export function CoreAreas() {
  return (
    <Section className="bg-[#FAFDFC]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={dotPattern({
          color: 'rgba(4,120,87,0.16)',
          mask: 'radial-gradient(ellipse at 90% 0%, black, transparent 55%)',
        })}
      />

      <Container className="space-y-12 py-14 sm:space-y-14 sm:py-20">
        <div>
          <div className="mb-7 space-y-3 sm:mb-8">
            <Eyebrow>HOW WE SUPPORT MEMBERS</Eyebrow>
            <h2 className={headingClass}>Three Core Areas of Work</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
    <div
      className={`${cardMotion} group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 hover:border-[#047857]/40 sm:p-7 sm:last:col-span-2 lg:last:col-span-1`}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F4F0] text-[#047857] transition-colors duration-300 group-hover:bg-[#047857] group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mb-2 text-base font-bold text-[#0F2942]">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{body}</p>
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#047857] to-[#10B981] transition-all duration-500 group-hover:w-full"
      />
    </div>
  );
}

function SectorList() {
  return (
    <div>
      <div className="mb-4">
        <Eyebrow icon={<Layers className="h-3.5 w-3.5" />}>SECTORS IN THE DIRECTORY</Eyebrow>
      </div>
      <ul className="flex flex-wrap gap-2 sm:gap-2.5">
        {SECTORS.map((sector) => (
          <li
            key={sector}
            className="inline-flex cursor-default items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0F2942] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#047857]/50 hover:bg-[#F4FAF8] sm:px-4"
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            {sector}
          </li>
        ))}
      </ul>
    </div>
  );
}
