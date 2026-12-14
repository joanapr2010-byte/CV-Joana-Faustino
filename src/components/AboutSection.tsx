import {
  Calculator,
  Target,
  FlaskConical,
  Users,
  Award,
  Building2,
  Car,
  GraduationCap,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { InteractiveCard } from './InteractiveCard';
import { getCvData } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';

const pillarAccents: ('coral' | 'citron' | 'sage' | 'aqua')[] = [
  'coral',
  'citron',
  'sage',
  'aqua',
];

const pillarIconSurface = [
  'bg-[#FF8360]/15 text-[#B93C19] border-[#FF8360]/35',
  'bg-[#E8E288]/30 text-[#5B5510] border-[#D4CC5E]/50',
  'bg-[#7DCE82]/18 text-[#226327] border-[#7DCE82]/40',
  'bg-[#3CDBD3]/15 text-[#116964] border-[#3CDBD3]/40',
];

function renderPillarIcon(index: number) {
  const cls = 'w-4 h-4 transition-transform duration-200 group-hover:scale-110';
  switch (index) {
    case 0:
      return <Calculator className={cls} />;
    case 1:
      return <Target className={cls} />;
    case 2:
      return <FlaskConical className={cls} />;
    default:
      return <Users className={cls} />;
  }
}

function renderAdditionalIcon(index: number) {
  const cls = 'w-4 h-4 text-[#1B6B65] shrink-0 mt-0.5';
  switch (index) {
    case 0:
      return <Award className={cls} />;
    case 1:
      return <Users className={cls} />;
    case 2:
      return <Building2 className={cls} />;
    default:
      return <Car className={cls} />;
  }
}

export function AboutSection() {
  const { lang, t } = useLanguage();
  const { additionalInfo, focusPillars, profileInfo } = getCvData(lang);

  return (
    <section id="sobre" className="py-16 md:py-24 bg-[#F8F7F3] border-b border-[#E0E3DD]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 min-w-0">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1B6B65] tracking-wide mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>{t.about.sectionLabel}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-[#111918] text-balance mb-6">
                {profileInfo.aboutTitle}
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base font-normal leading-relaxed text-[#465350]">
                {profileInfo.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Additional Info cleanly separated by hairline */}
              <div className="mt-8 pt-6 border-t border-[#E0E3DD] space-y-3.5">
                <h3 className="text-xs font-medium tracking-wide text-[#111918]">
                  {t.about.complementaryTitle}
                </h3>
                <dl className="space-y-3 text-sm">
                  {additionalInfo.map((item, idx) => (
                    <div key={item.label} className="flex items-start gap-3">
                      {renderAdditionalIcon(idx)}
                      <div className="min-w-0">
                        <dt className="font-medium text-[#111918]">{item.label}</dt>
                        <dd className="text-[#465350] leading-snug">{item.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Right 2x2 Architectural Focus Grid */}
          <div className="lg:col-span-7 min-w-0">
            <Reveal delay={0.08}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {focusPillars.map((pillar, idx) => (
                  <InteractiveCard
                    key={pillar.number}
                    accentColor={pillarAccents[idx % pillarAccents.length]}
                    className="p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-transform duration-200 group-hover:rotate-3 ${
                          pillarIconSurface[idx % pillarIconSurface.length]
                        }`}
                      >
                        {renderPillarIcon(idx)}
                      </div>
                      <span className="font-mono tabular-nums text-xs font-normal text-[#465350]">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-[#111918] mb-2">{pillar.title}</h3>
                    <p className="text-sm font-normal leading-relaxed text-[#465350]">
                      {pillar.summary}
                    </p>
                  </InteractiveCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
