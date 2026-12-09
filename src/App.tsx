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
import { profileInfo } from './data/cvData';
import { downloadAtsCvPdf } from './utils/generateAtsCv';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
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
            <p>© {new Date().getFullYear()} {profileInfo.name}. Todos os direitos reservados.</p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-white transition-colors duration-150 whitespace-nowrap"
              >
                Voltar ao topo
              </a>
              <a
                href={profileInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#3CDBD3] transition-colors duration-150 whitespace-nowrap"
              >
                LinkedIn
              </a>
              <a
                href={profileInfo.cvPdfUrl || '/assets/Joana_Faustino_CV_ATS.pdf'}
                download="Joana_Faustino_CV_ATS.pdf"
                onClick={(e) => {
                  if (downloadAtsCvPdf()) {
                    e.preventDefault();
                  }
                }}
                className="hover:text-[#E8E288] transition-colors duration-150 whitespace-nowrap"
              >
                CV ATS (PDF)
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
