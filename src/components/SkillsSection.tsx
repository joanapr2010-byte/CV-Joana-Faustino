import {
  FileSpreadsheet,
  Database,
  Layers,
  CalendarRange,
  Globe,
  BarChart3,
  FileBarChart2,
  RefreshCw,
  Compass,
  Users,
  Handshake,
  FolderCheck,
  ArrowUpRight,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { InteractiveCard } from './InteractiveCard';
import { getCvData, HardSkillItem } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';

const skillAccentPalette: ('coral' | 'aqua' | 'sage' | 'citron')[] = [
  'coral',
  'aqua',
  'sage',
  'citron',
];

const iconSurfaceStyles = [
  'bg-[#FF8360]/15 text-[#B93C19] border-[#FF8360]/35',
  'bg-[#3CDBD3]/15 text-[#116964] border-[#3CDBD3]/40',
  'bg-[#7DCE82]/18 text-[#226327] border-[#7DCE82]/40',
  'bg-[#E8E288]/30 text-[#5B5510] border-[#D4CC5E]/50',
];

function renderSkillIcon(iconName: HardSkillItem['iconName']) {
  const iconClass = 'w-5 h-5 transition-transform duration-200 group-hover:scale-110';
  switch (iconName) {
    case 'spreadsheet':
      return <FileSpreadsheet className={iconClass} />;
    case 'database':
      return <Database className={iconClass} />;
    case 'layers':
      return <Layers className={iconClass} />;
    case 'calendar':
      return <CalendarRange className={iconClass} />;
    case 'globe':
      return <Globe className={iconClass} />;
    case 'chart':
      return <BarChart3 className={iconClass} />;
    case 'file':
      return <FileBarChart2 className={iconClass} />;
  }
}

function renderSoftSkillIcon(index: number) {
  const cls = 'w-4 h-4 text-[#1B6B65] transition-transform duration-200 group-hover:scale-110';
  switch (index) {
    case 0:
      return <RefreshCw className={cls} />;
    case 1:
      return <Compass className={cls} />;
    case 2:
      return <Users className={cls} />;
    case 3:
      return <Handshake className={cls} />;
    case 4:
      return <FolderCheck className={cls} />;
    default:
      return <ArrowUpRight className={cls} />;
  }
}

export function SkillsSection() {
  const { lang, t } = useLanguage();
  const { hardSkills, softSkills } = getCvData(lang);

  return (
    <section id="competencias" className="py-16 md:py-24 bg-[#F8F7F3] border-b border-[#E0E3DD]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1B6B65] tracking-wide mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.skills.sectionLabel}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-[#111918] text-balance">
              {t.skills.heading}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Hard Skills */}
          <div className="lg:col-span-7 min-w-0">
            <Reveal>
              <div className="flex items-center gap-2 text-base font-medium text-[#111918] mb-5 pb-3 border-b border-[#E0E3DD]">
                <Wrench className="w-4 h-4 text-[#C24D2D]" />
                <h3>{t.skills.hardTitle}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hardSkills.map((skill, idx) => (
                  <InteractiveCard
                    key={skill.name}
                    accentColor={skillAccentPalette[idx % skillAccentPalette.length]}
                    className="p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-3 ${
                          iconSurfaceStyles[idx % iconSurfaceStyles.length]
                        }`}
                      >
                        {renderSkillIcon(skill.iconName)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium text-[#111918] mb-1">{skill.name}</h4>
                        <p className="text-xs font-normal leading-relaxed text-[#465350]">
                          {skill.context}
                        </p>
                      </div>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Soft Skills */}
          <div className="lg:col-span-5 min-w-0">
            <Reveal delay={0.08}>
              <div className="flex items-center gap-2 text-base font-medium text-[#111918] mb-5 pb-3 border-b border-[#E0E3DD]">
                <Users className="w-4 h-4 text-[#1B6B65]" />
                <h3>{t.skills.softTitle}</h3>
              </div>
              <div className="bg-white border border-[#E0E3DD] rounded-xl divide-y divide-[#E0E3DD]">
                {softSkills.map((skill, idx) => (
                  <div
                    key={skill.index}
                    className="group p-5 flex items-start gap-4 transition-colors duration-150 hover:bg-[#FAF9F6]"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#F1F5F2] border border-[#E0E3DD] flex items-center justify-center shrink-0">
                      {renderSoftSkillIcon(idx)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium text-[#111918]">{skill.name}</h4>
                        <span className="font-mono tabular-nums text-[11px] text-[#465350]">
                          {skill.index}
                        </span>
                      </div>
                      <p className="text-xs font-normal leading-relaxed text-[#465350]">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
