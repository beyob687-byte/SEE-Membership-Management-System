import { CategoryList } from './_components/CategoryList';
import { CoreAreas } from './_components/CoreAreas';
import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';
import { MissionVision } from './_components/MissionVision';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#0F2942] selection:bg-[#047857]/15 selection:text-[#047857]">
      <Hero />
      <MissionVision />
      <CategoryList />
      <CoreAreas />
      <FinalCta />
    </div>
  );
}
