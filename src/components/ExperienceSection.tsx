import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Briefcase,
  FlaskConical,
  Recycle,
  Cpu,
  Building2,
  Landmark,
  Calendar,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Reveal } from './MotionPrimitives';
import { getCvData, ExperienceItem } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';

type FilterType = 'todos' | ExperienceItem['category'];

const categoryMarkerClass: Record<ExperienceItem['category'], string> = {
  financas: 'bg-[#3CDBD3]',
  projetos: 'bg-[#7DCE82]',
  direcao: 'bg-[#FF8360]',
};

const categoryIconSurface: Record<ExperienceItem['category'], string> = {
  financas: 'bg-[#3CDBD3]/15 text-[#116964] border-[#3CDBD3]/40',
  projetos: 'bg-[#7DCE82]/18 text-[#226327] border-[#7DCE82]/40',
  direcao: 'bg-[#FF8360]/15 text-[#B93C19] border-[#FF8360]/35',
};

function renderExperienceIcon(id: string) {
  const cls = 'w-5 h-5 transition-transform duration-200 group-hover:scale-110';
  switch (id) {
    case 'isise-uc':
      return <FlaskConical className={cls} />;
    case 'ersuc':
      return <Recycle className={cls} />;
    case 'critical-software':
      return <Cpu className={cls} />;
    case 'five-senses-hostel':
      return <Building2 className={cls} />;
    default:
      return <Landmark className={cls} />;
  }
}

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('todos');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'isise-uc': true,
    ersuc: true,
    'critical-software': true,
    'five-senses-hostel': true,
    'lbc-luanda': true,
  });
  const prefersReducedMotion = useReducedMotion();
  const { lang, t } = useLanguage();
  const { experiences } = getCvData(lang);

  const filterOptions: { id: FilterType; label: string }[] = [
    { id: 'todos', label: t.experience.filters.todos },
    { id: 'financas', label: t.experience.filters.financas },
    { id: 'projetos', label: t.experience.filters.projetos },
    { id: 'direcao', label: t.experience.filters.direcao },
  ];

  const filteredExperiences =
    activeFilter === 'todos'
      ? experiences
      : experiences.filter((item) => item.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experiencia" className="py-16 md:py-24 bg-white border-b border-[#E0E3DD]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C24D2D] tracking-wide mb-2">
                <Briefcase className="w-4 h-4" />
                <span>{t.experience.sectionLabel}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-[#111918] text-balance">
                {t.experience.heading}
              </h2>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label={t.experience.filterAriaLabel}
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4F5F2] border border-[#E0E3DD] rounded-lg self-start lg:self-auto w-full lg:w-auto"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111918] ${
                      isActive
                        ? 'bg-[#111918] text-white'
                        : 'text-[#465350] hover:text-[#111918] hover:bg-white/70'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          {filteredExperiences.map((exp, idx) => {
            const isExpanded = expandedIds[exp.id] ?? true;
            const markerBg = categoryMarkerClass[exp.category];
            const iconSurface = categoryIconSurface[exp.category];

            return (
              <Reveal key={exp.id} delay={idx * 0.04}>
                <article className="group bg-[#FAF9F6] border border-[#E0E3DD] rounded-xl overflow-hidden transition-all duration-200 hover:border-[#111918]/30 hover:bg-white">
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111918]"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        className={`hidden sm:flex w-11 h-11 rounded-lg border items-center justify-center shrink-0 mt-1 transition-transform duration-200 group-hover:rotate-3 ${iconSurface}`}
                      >
                        {renderExperienceIcon(exp.id)}
                      </div>

                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#465350]">
                          <Calendar className="w-3.5 h-3.5 text-[#465350]" />
                          <span className="font-mono tabular-nums text-[#111918] font-normal">
                            {exp.period}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.categoryLabel}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-medium text-[#111918] tracking-tight">
                          {exp.role}
                        </h3>

                        <p className="text-sm sm:text-base font-medium text-[#2A3533]">
                          {exp.organization}
                          {exp.organizationDetail && (
                            <span className="font-normal text-[#465350]">
                              {' '}
                              — {exp.organizationDetail}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pt-2 md:pt-0">
                      <span className="text-xs text-[#465350] hidden md:inline">
                        {exp.toolsOrContext.join(' · ')}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E0E3DD] bg-white text-[#111918] transition-transform duration-200 group-hover:border-[#111918]/30"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="px-5 sm:px-7 pb-6 sm:pb-7"
                      >
                        <div className="pt-5 border-t border-[#E0E3DD]">
                          <ul className="space-y-2.5 text-[15px] font-normal text-[#2A3533] leading-relaxed">
                            {exp.highlights.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${markerBg}`}
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 pt-3 border-t border-[#E8EAE5] md:hidden text-xs text-[#465350]">
                            {exp.toolsOrContext.join(' · ')}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
