import profileJson from '../content/profile.json';
import experienceJson from '../content/experience.json';
import educationJson from '../content/education.json';
import skillsJson from '../content/skills.json';
import projectsJson from '../content/projects.json';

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

export const profileInfo = {
  ...profileJson,
  portraitUrl: normalizeAssetPath(profileJson.portraitUrl),
  cvPdfUrl: normalizeAssetPath(profileJson.cvPdfUrl),
  headline: [
    profileJson.headlinePrefix,
    profileJson.headlineHighlight,
    profileJson.headlineSuffix,
  ]
    .filter(Boolean)
    .join(' '),
};

export const proofStrip = profileJson.proofStrip;
export const focusPillars = profileJson.focusPillars;
export const additionalInfo: AdditionalInfoItem[] = profileJson.additionalInfo;

export const experiences: ExperienceItem[] = experienceJson.items.map((item) => ({
  ...item,
  category: item.category as ExperienceItem['category'],
  organizationDetail: item.organizationDetail || undefined,
}));

export const academicQualifications: AcademicItem[] = educationJson.academic;

export const certificationGroups: CertificationGroup[] = educationJson.certifications.map(
  (group) => ({
    ...group,
    items: group.items.map((cert) => ({
      ...cert,
      detail: cert.detail || undefined,
    })),
  })
);

export const hardSkills: HardSkillItem[] = skillsJson.hardSkills.map((skill) => ({
  ...skill,
  iconName: skill.iconName as HardSkillItem['iconName'],
}));

export const softSkills: SoftSkillItem[] = skillsJson.softSkills;

export const projectsSectionMeta = {
  sectionTitle: projectsJson.sectionTitle,
  sectionHeading: projectsJson.sectionHeading,
};

export const projects: ProjectItem[] = (projectsJson.items as ProjectItem[]).map((item) => ({
  ...item,
  image: item.image ? normalizeAssetPath(item.image) : undefined,
}));
