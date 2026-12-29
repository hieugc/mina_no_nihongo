import { ReactNode } from 'react';

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export function SectionCard({ children, className = '' }: SectionCardProps) {
  return (
    <section
      className={`rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${className}`}
    >
      {children}
    </section>
  );
}
