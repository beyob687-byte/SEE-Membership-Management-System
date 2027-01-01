import { CategoryList } from './_components/CategoryList';
import { FinalCta } from './_components/FinalCta';
import { Hero } from './_components/Hero';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#16324f] selection:bg-[#163149]/15 selection:text-[#163149]">
      <Hero />
      <CategoryList />
      <FinalCta />
    </div>
  );
}
