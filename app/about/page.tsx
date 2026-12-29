import { CategoryList } from './_components/CategoryList';
import { CoreAreas } from './_components/CoreAreas';
import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';
import { MissionVision } from './_components/MissionVision';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#16324f] selection:bg-[#163149]/15 selection:text-[#163149]">
      <Hero />
      <MissionVision />
      <CategoryList />
      <CoreAreas />
      <FinalCta />
    </div>
  );
}
