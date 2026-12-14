import { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  Check,
  User,
  Briefcase,
  Layers,
  BarChart3,
  Globe2,
  Compass,
  Globe,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MagneticDotGrid } from './MagneticDotGrid';
import { getCvData } from '../data/cvData';
import { downloadAtsCvPdf } from '../utils/generateAtsCv';
import { useLanguage } from '../i18n/LanguageContext';

const proofAccentBorder = [
  'border-[#FF8360]/45',
  'border-[#E8E288]/45',
  'border-[#7DCE82]/45',
  'border-[#3CDBD3]/45',
];

const proofIconColors = [
  'text-[#FF8360]',
  'text-[#E8E288]',
  'text-[#7DCE82]',
  'text-[#3CDBD3]',
];

function renderProofIcon(index: number) {
  const cls = `w-4 h-4 ${proofIconColors[index % proofIconColors.length]}`;
  switch (index) {
    case 0:
      return <Briefcase className={cls} />;
    case 1:
      return <Layers className={cls} />;
    case 2:
      return <BarChart3 className={cls} />;
    default:
      return <Globe2 className={cls} />;
  }
}

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { lang, setLang, t } = useLanguage();
  const { profileInfo, proofStrip } = getCvData(lang);

  const heroEnter = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
      };

  const photoEnter = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.98 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const },
      };

  const scrollToContact = () => {
    const el = document.getElementById('contactos');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#111918] text-white pt-6 pb-14 md:pt-10 md:pb-20 border-b border-white/10"
    >
      {/* Interactive Magnetic Dot Grid + Constellation + Cursor Spotlight + Click Ripples */}
      <MagneticDotGrid variant="dark" />

      {/* Subtle ambient depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111918]/35 via-transparent to-[#111918]/85"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top Utility Row: Kicker + Unmistakable PT / EN Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 md:pb-8">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-normal text-[#3CDBD3] tracking-wide">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{profileInfo.kicker}</span>
          </div>

          <div
            role="group"
            aria-label={t.nav.langSwitchAria}
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#182523]/95 border border-white/15 shrink-0"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 text-xs text-[#C5D0CD]">
              <Globe className="w-3.5 h-3.5 text-[#3CDBD3]" />
              <span className="hidden sm:inline">{t.nav.langLabel}:</span>
            </span>
            <button
              type="button"
              onClick={() => setLang('pt')}
              aria-pressed={lang === 'pt'}
              className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3] ${
                lang === 'pt'
                  ? 'bg-[#FF8360] text-[#111918]'
                  : 'text-[#C5D0CD] hover:text-white hover:bg-white/5'
              }`}
            >
              PT · Português
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3] ${
                lang === 'en'
                  ? 'bg-[#3CDBD3] text-[#111918]'
                  : 'text-[#C5D0CD] hover:text-white hover:bg-white/5'
              }`}
            >
              EN · English
            </button>
          </div>
        </div>

        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Impact Elegant Typographic Hierarchy */}
          <motion.div
            {...heroEnter}
            className="lg:col-span-7 flex flex-col justify-between py-2 min-w-0"
          >
            <div>
              <h1 className="font-display text-[clamp(2.45rem,4.9vw,4.35rem)] leading-[1.08] font-normal tracking-tight text-white text-balance mb-6">
                {profileInfo.headlinePrefix}{' '}
                {profileInfo.headlineHighlight && (
                  <span className="italic text-[#E8E288]">{profileInfo.headlineHighlight}</span>
                )}{' '}
                {profileInfo.headlineSuffix}
              </h1>

              <p className="text-base sm:text-lg font-normal leading-relaxed text-[#C5D0CD] max-w-[56ch] mb-8">
                {profileInfo.summary}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
              <a
                href="#contactos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-medium text-[#111918] bg-[#FF8360] hover:bg-[#3CDBD3] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3]"
              >
                <span>{t.hero.contactBtn}</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={profileInfo.cvPdfUrl}
                download={t.ats.filename}
                onClick={(e) => {
                  if (downloadAtsCvPdf(lang)) {
                    e.preventDefault();
                    setCvDownloaded(true);
                    window.setTimeout(() => setCvDownloaded(false), 2600);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-normal text-white bg-[#182523]/90 border border-white/20 hover:border-[#E8E288] hover:text-[#E8E288] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3]"
              >
                {cvDownloaded ? (
                  <>
                    <Check className="w-4 h-4 text-[#7DCE82]" />
                    <span>{t.hero.downloadedCvBtn}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{t.hero.downloadCvBtn}</span>
                  </>
                )}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Full Uncropped Portrait with Hover Effect */}
          <motion.div {...photoEnter} className="lg:col-span-5 flex justify-center lg:justify-end min-w-0">
            <div className="group relative w-full max-w-[340px] lg:max-w-[365px] bg-[#182523]/95 border border-white/15 hover:border-[#3CDBD3]/60 rounded-xl p-3 transition-all duration-300 hover:-translate-y-1">
              {/* Subtle radial sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(280px_circle_at_top_right,rgba(60,219,211,0.16),transparent_70%)]"
              />

              {/* Exact 263:338 aspect ratio container so nothing is cropped */}
              <div className="relative w-full aspect-[263/338] overflow-hidden rounded-lg bg-[#0E1514]">
                {!imgFailed ? (
                  <img
                    src={profileInfo.portraitUrl}
                    alt={`${t.hero.portraitAltPrefix} ${profileInfo.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#111918] text-white p-8 text-center">
                    <User className="w-14 h-14 mb-3 text-[#3CDBD3]" />
                    <span className="font-display text-2xl font-normal">{profileInfo.name}</span>
                    <span className="text-xs text-[#E8E288] mt-1">{profileInfo.kicker}</span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111918]/25 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300"
                />
              </div>

              <div className="relative z-10 pt-3.5 pb-1 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5D0CD]">
                <span className="font-medium text-white">{profileInfo.name}</span>
                <span>{profileInfo.portraitSubtitle}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Factual Proof Strip with Cohesive Icons */}
        <div className="mt-12 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {proofStrip.map((item, idx) => (
            <div
              key={item.value}
              className={`pt-3.5 border-t ${proofAccentBorder[idx % proofAccentBorder.length]} space-y-1.5`}
            >
              <div className="flex items-center gap-2">
                {renderProofIcon(idx)}
                <div className="font-mono tabular-nums text-base sm:text-lg font-normal text-white">
                  {item.value}
                </div>
              </div>
              <p className="text-sm text-[#A8B8B5] leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
