import { FolderKanban, ArrowUpRight, Calendar } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { InteractiveCard } from './InteractiveCard';
import { getCvData } from '../data/cvData';
import { useLanguage } from '../i18n/LanguageContext';

const cardAccents: ('coral' | 'aqua' | 'sage' | 'citron')[] = ['aqua', 'coral', 'sage', 'citron'];

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const { projects, projectsSectionMeta } = getCvData(lang);

  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="projetos" className="py-16 md:py-24 bg-white border-b border-[#E0E3DD]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1B6B65] tracking-wide mb-2">
              <FolderKanban className="w-4 h-4" />
              <span>{projectsSectionMeta.sectionTitle}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-[#111918] text-balance">
              {projectsSectionMeta.sectionHeading}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <Reveal key={project.id || project.title} delay={idx * 0.05}>
              <InteractiveCard
                accentColor={cardAccents[idx % cardAccents.length]}
                className="h-full flex flex-col overflow-hidden bg-[#FAF9F6]"
              >
                {project.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEEE9] border-b border-[#E0E3DD]">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {(project.period || project.organization) && (
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#465350] mb-2">
                        {project.period && (
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#111918]">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{project.period}</span>
                          </span>
                        )}
                        {project.period && project.organization && <span aria-hidden="true">·</span>}
                        {project.organization && <span>{project.organization}</span>}
                      </div>
                    )}

                    <h3 className="text-xl font-medium text-[#111918] mb-2">{project.title}</h3>
                    <p className="text-sm leading-relaxed text-[#465350] mb-4">{project.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E0E3DD] flex flex-wrap items-center justify-between gap-3">
                    {project.tags && project.tags.length > 0 && (
                      <span className="text-xs text-[#465350]">{project.tags.join(' · ')}</span>
                    )}
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#111918] hover:text-[#C24D2D] transition-colors"
                      >
                        <span>{t.projects.viewDetail}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
