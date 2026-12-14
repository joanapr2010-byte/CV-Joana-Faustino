/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { getCvData } from './data/cvData';
import { downloadAtsCvPdf } from './utils/generateAtsCv';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function PortfolioContent() {
  const { lang, setLang, t } = useLanguage();
  const { profileInfo } = getCvData(lang);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#111918]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/10 bg-[#111918] text-[#C5D0CD] py-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p>
            © {new Date().getFullYear()} {profileInfo.name}. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              {t.footer.backToTop}
            </a>
            <a
              href={profileInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#3CDBD3] transition-colors duration-150 whitespace-nowrap"
            >
              {t.footer.linkedin}
            </a>
            <a
              href={
                profileInfo.cvPdfUrl ||
                (lang === 'en'
                  ? '/assets/Joana_Faustino_CV_ATS_EN.pdf'
                  : '/assets/Joana_Faustino_CV_ATS.pdf')
              }
              download={t.ats.filename}
              onClick={(e) => {
                if (downloadAtsCvPdf(lang)) {
                  e.preventDefault();
                }
              }}
              className="hover:text-[#E8E288] transition-colors duration-150 whitespace-nowrap"
            >
              {t.footer.cvAts}
            </a>

            <div
              role="group"
              aria-label={t.nav.langSwitchAria}
              className="inline-flex items-center gap-1 p-0.5 rounded bg-white/5 border border-white/15"
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors duration-150 ${
                  lang === 'pt'
                    ? 'bg-[#FF8360] text-[#111918]'
                    : 'text-[#C5D0CD] hover:text-white'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-[#3CDBD3] text-[#111918]'
                    : 'text-[#C5D0CD] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </MotionConfig>
  );
}
