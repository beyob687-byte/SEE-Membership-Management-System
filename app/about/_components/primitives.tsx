import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow';
}

const CONTAINER_WIDTH = {
  default: 'max-w-6xl',
  narrow: 'max-w-3xl',
} as const;

export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-6 ${CONTAINER_WIDTH[size]} ${className}`}>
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
      className={`relative isolate scroll-mt-[5.5rem] ${
        bordered ? 'border-b border-line' : ''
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
    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
      {icon}
      {children}
    </p>
  );
}

export const headingClass =
  'text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl';
