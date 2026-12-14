import { useState } from 'react';
import {
  GraduationCap,
  Award,
  BarChart3,
  ShieldCheck,
  Database,
  HeartHandshake,
  BookOpen,
  Calendar,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { InteractiveCard } from './InteractiveCard';
import { MagneticDotGrid } from './MagneticDotGrid';
import { getCvData } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';

const academicAccents: ('coral' | 'aqua')[] = ['coral', 'aqua'];
const academicIconText = ['text-[#FF8360]', 'text-[#3CDBD3]'];
const academicDotColors = ['bg-[#FF8360]', 'bg-[#3CDBD3]'];
const groupTitleColors: Record<string, string> = {
  dados: 'text-[#3CDBD3]',
  'projetos-qualidade': 'text-[#7DCE82]',
  'gestao-especializada': 'text-[#E8E288]',
  relacionais: 'text-[#FF8360]',
};
const groupAccentKey: Record<string, 'aqua' | 'sage' | 'citron' | 'coral'> = {
  dados: 'aqua',
  'projetos-qualidade': 'sage',
  'gestao-especializada': 'citron',
  relacionais: 'coral',
};

function renderGroupIcon(id: string) {
  const cls = 'w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110';
  switch (id) {
    case 'dados':
      return <BarChart3 className={`${cls} text-[#3CDBD3]`} />;
    case 'projetos-qualidade':
      return <ShieldCheck className={`${cls} text-[#7DCE82]`} />;
    case 'gestao-especializada':
      return <Database className={`${cls} text-[#E8E288]`} />;
    default:
      return <HeartHandshake className={`${cls} text-[#FF8360]`} />;
  }
}

export function EducationSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const { lang, t } = useLanguage();
  const { academicQualifications, certificationGroups } = getCvData(lang);

  const displayedGroups =
    selectedCategory === 'todas'
      ? certificationGroups
      : certificationGroups.filter((g) => g.id === selectedCategory);

  return (
    <section
      id="formacao"
      className="relative overflow-hidden py-16 md:py-24 bg-[#111918] text-white border-b border-white/10"
    >
      <MagneticDotGrid variant="dark" className="opacity-70" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#3CDBD3] tracking-wide mb-2">
              <BookOpen className="w-4 h-4" />
              <span>{t.education.sectionLabel}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-white text-balance">
              {t.education.heading}
            </h2>
          </div>
        </Reveal>

        {/* Habilitações Académicas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {academicQualifications.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.06}>
              <InteractiveCard
                dark
                accentColor={academicAccents[index % academicAccents.length]}
                className="h-full p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span
                        className={`inline-flex items-center gap-2 text-xs font-medium ${
                          academicIconText[index % academicIconText.length]
                        }`}
                      >
                        <GraduationCap className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                        <span>{t.education.degreeBadge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-xs text-[#C5D0CD]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.date}</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-medium text-white mb-1.5">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-normal text-[#C5D0CD] mb-5">{edu.institution}</p>
                  </div>

                  <ul className="pt-4 border-t border-white/10 space-y-2 text-sm font-normal text-[#C5D0CD] leading-relaxed">
                    {edu.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            academicDotColors[index % academicDotColors.length]
                          }`}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>

        {/* Certificações e Formações */}
        <Reveal delay={0.08}>
          <div className="pt-10 border-t border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#E8E288] shrink-0" />
                <h3 className="text-xl font-medium text-white">{t.education.certificationsTitle}</h3>
              </div>

              <div
                role="group"
                aria-label={t.education.filterAriaLabel}
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#182523] border border-white/10 rounded-lg self-start lg:self-auto w-full lg:w-auto"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory('todas')}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3] ${
                    selectedCategory === 'todas'
                      ? 'bg-[#FF8360] text-[#111918]'
                      : 'text-[#C5D0CD] hover:text-white'
                  }`}
                >
                  {t.education.allCategories}
                </button>
                {certificationGroups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedCategory(group.id)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3] ${
                      selectedCategory === group.id
                        ? 'bg-[#FF8360] text-[#111918]'
                        : 'text-[#C5D0CD] hover:text-white'
                    }`}
                  >
                    {group.category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {displayedGroups.map((group) => (
                <InteractiveCard
                  key={group.id}
                  dark
                  accentColor={groupAccentKey[group.id] ?? 'aqua'}
                  className="p-6"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    {renderGroupIcon(group.id)}
                    <h4
                      className={`text-sm font-medium ${
                        groupTitleColors[group.id] ?? 'text-[#3CDBD3]'
                      }`}
                    >
                      {group.category}
                    </h4>
                  </div>
                  <ul className="divide-y divide-white/10">
                    {group.items.map((cert) => (
                      <li
                        key={`${cert.title}-${cert.year}`}
                        className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                      >
                        <div className="text-sm font-normal text-white min-w-0">
                          <span className="font-medium">{cert.title}</span>
                          {cert.detail && (
                            <span className="text-[#9AA8A5]"> · {cert.detail}</span>
                          )}
                        </div>
                        <span className="font-mono tabular-nums text-xs text-[#C5D0CD] shrink-0">
                          {cert.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
