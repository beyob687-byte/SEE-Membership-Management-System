import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow';
}

const CONTAINER_WIDTH = {
  default: 'max-w-7xl',
  narrow: 'max-w-3xl',
} as const;

export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${CONTAINER_WIDTH[size]} ${className}`}>
      {children}
    </div>
  );
}

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  bordered?: boolean;
}


export function Section({ children, id, className = '', bordered = true }: SectionProps) {
  return (
    <section
      id={id}
      className={`relative isolate scroll-mt-[4.5rem] overflow-hidden ${
        bordered ? 'border-b border-slate-200/70' : ''
      } ${className}`}
    >
      {children}
    </section>
  );
}

interface EyebrowProps {
  children: ReactNode;
  icon?: ReactNode;
}

export function Eyebrow({ children, icon }: EyebrowProps) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#007a6e]">
      {icon ?? <span aria-hidden className="h-px w-8 bg-[#007a6e]" />}
      {children}
    </p>
  );
}

export const headingClass =
  'text-2xl font-extrabold tracking-tight text-[#16324f] sm:text-3xl md:text-4xl';
