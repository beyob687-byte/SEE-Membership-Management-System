'use client';

import { useEffect, useState } from 'react';
import { CATEGORIES } from '../_data/about-content';
import { CategoryCard } from './CategoryCard';

const CENTER_BAND = '-45% 0px -45% 0px';


export function CategoryList() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: CENTER_BAND },
    );

    CATEGORIES.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {CATEGORIES.map((category, index) => (
        <CategoryCard
          key={category.id}
          category={category}
          isActive={category.id === activeId}
          showIntro={index === 0}
        />
      ))}
    </>
  );
}
