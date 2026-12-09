import { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: 'coral' | 'aqua' | 'sage' | 'citron';
  dark?: boolean;
}

const glowClassMap = {
  coral: 'bg-[radial-gradient(240px_circle_at_top_right,rgba(255,131,96,0.14),transparent_70%)]',
  aqua: 'bg-[radial-gradient(240px_circle_at_top_right,rgba(60,219,211,0.14),transparent_70%)]',
  sage: 'bg-[radial-gradient(240px_circle_at_top_right,rgba(125,206,130,0.14),transparent_70%)]',
  citron: 'bg-[radial-gradient(240px_circle_at_top_right,rgba(232,226,136,0.18),transparent_70%)]',
};

const borderHoverMap = {
  coral: 'hover:border-[#FF8360]/60',
  aqua: 'hover:border-[#3CDBD3]/60',
  sage: 'hover:border-[#7DCE82]/60',
  citron: 'hover:border-[#D4CC5E]/70',
};

export function InteractiveCard({
  children,
  className = '',
  accentColor = 'aqua',
  dark = false,
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border transition-all duration-200 ${
        dark
          ? `bg-[#182523]/95 border-white/10 ${borderHoverMap[accentColor]}`
          : `bg-white border-[#E0E3DD] ${borderHoverMap[accentColor]}`
      } ${!prefersReducedMotion ? 'hover:-translate-y-0.5' : ''} ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${glowClassMap[accentColor]}`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
