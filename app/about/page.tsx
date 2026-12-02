import { CategoryList } from './_components/CategoryList';
import { CoreAreas } from './_components/CoreAreas';
import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';
import { MissionVision } from './_components/MissionVision';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#16324f] selection:bg-[#007a6e]/15 selection:text-[#007a6e]">
      <Hero />
      <MissionVision />
      <CategoryList />
      <CoreAreas />
      <FinalCta />
    </div>
  );
}
