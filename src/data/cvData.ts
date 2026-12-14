import profilePt from '../content/profile.json';
import experiencePt from '../content/experience.json';
import educationPt from '../content/education.json';
import skillsPt from '../content/skills.json';
import projectsPt from '../content/projects.json';

import profileEn from '../content/en/profile.json';
import experienceEn from '../content/en/experience.json';
import educationEn from '../content/en/education.json';
import skillsEn from '../content/en/skills.json';
import projectsEn from '../content/en/projects.json';

import type { Language } from '../i18n/LanguageContext';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationDetail?: string;
  period: string;
  category: 'financas' | 'projetos' | 'direcao';
  categoryLabel: string;
  highlights: string[];
  toolsOrContext: string[];
}

export interface AcademicItem {
  id: string;
  degree: string;
  institution: string;
  date: string;
  details: string[];
}

export interface CertificationItem {
  title: string;
  year: string;
  detail?: string;
}

export interface CertificationGroup {
  id: string;
  category: string;
  items: CertificationItem[];
}

export interface HardSkillItem {
  name: string;
  context: string;
  iconName: 'spreadsheet' | 'database' | 'layers' | 'calendar' | 'globe' | 'chart' | 'file';
}

export interface SoftSkillItem {
  index: string;
  name: string;
  description: string;
}

export interface AdditionalInfoItem {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  organization?: string;
  period?: string;
  summary: string;
  image?: string;
  url?: string;
  tags?: string[];
}

function normalizeAssetPath(pathValue?: string): string {
  if (!pathValue) return '';
  if (
    pathValue.startsWith('/') ||
    pathValue.startsWith('http://') ||
    pathValue.startsWith('https://')
  ) {
    return pathValue;
  }
  if (pathValue.startsWith('public/')) {
    return `/${pathValue.slice('public/'.length)}`;
  }
  return `/${pathValue}`;
}

function buildDataset(
  pJson: typeof profilePt,
  expJson: typeof experiencePt,
  eduJson: typeof educationPt,
  skJson: typeof skillsPt,
  projJson: typeof projectsPt
) {
  const profileInfo = {
    ...pJson,
    portraitUrl: normalizeAssetPath(pJson.portraitUrl),
    cvPdfUrl: normalizeAssetPath(pJson.cvPdfUrl),
    headline: [pJson.headlinePrefix, pJson.headlineHighlight, pJson.headlineSuffix]
      .filter(Boolean)
      .join(' '),
  };

  const experiences: ExperienceItem[] = expJson.items.map((item) => ({
    ...item,
    category: item.category as ExperienceItem['category'],
    organizationDetail: item.organizationDetail || undefined,
  }));

  const academicQualifications: AcademicItem[] = eduJson.academic;

  const certificationGroups: CertificationGroup[] = eduJson.certifications.map((group) => ({
    ...group,
    items: group.items.map((cert) => ({
      ...cert,
      detail: cert.detail || undefined,
    })),
  }));

  const hardSkills: HardSkillItem[] = skJson.hardSkills.map((skill) => ({
    ...skill,
    iconName: skill.iconName as HardSkillItem['iconName'],
  }));

  const softSkills: SoftSkillItem[] = skJson.softSkills;

  const projectsSectionMeta = {
    sectionTitle: projJson.sectionTitle,
    sectionHeading: projJson.sectionHeading,
  };

  const projects: ProjectItem[] = (projJson.items as ProjectItem[]).map((item) => ({
    ...item,
    image: item.image ? normalizeAssetPath(item.image) : undefined,
  }));

  return {
    profileInfo,
    proofStrip: pJson.proofStrip,
    focusPillars: pJson.focusPillars,
    additionalInfo: pJson.additionalInfo as AdditionalInfoItem[],
    experiences,
    academicQualifications,
    certificationGroups,
    hardSkills,
    softSkills,
    projectsSectionMeta,
    projects,
  };
}

const ptData = buildDataset(profilePt, experiencePt, educationPt, skillsPt, projectsPt);
const enData = buildDataset(profileEn, experienceEn, educationEn, skillsEn, projectsEn);

export function getCvData(lang: Language) {
  return lang === 'en' ? enData : ptData;
}

export const {
  profileInfo,
  proofStrip,
  focusPillars,
  additionalInfo,
  experiences,
  academicQualifications,
  certificationGroups,
  hardSkills,
  softSkills,
  projectsSectionMeta,
  projects,
} = ptData;
