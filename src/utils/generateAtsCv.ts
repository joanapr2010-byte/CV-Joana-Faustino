import { jsPDF } from 'jspdf';
import { getCvData } from '../data/cvData';
import { getUiDictionary, Language } from '../i18n/LanguageContext';

function sanitizeForAts(text: string): string {
  return text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-');
}

export function buildAtsCvDocument(lang: Language = 'pt'): jsPDF {
  const {
    profileInfo,
    experiences,
    academicQualifications,
    certificationGroups,
    hardSkills,
    softSkills,
    additionalInfo,
  } = getCvData(lang);
  const { ats } = getUiDictionary(lang);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    putOnlyUsedFonts: true,
  });

  doc.setProperties({
    title: `${profileInfo.name} - ${ats.titleSuffix}`,
    subject: ats.subjectDoc,
    author: profileInfo.name,
    keywords:
      lang === 'en'
        ? 'Management Control, Financial Controller, Project Management, PMO, SAP, Power BI, SQL, Horizon Europe'
        : 'Controlo de Gestão, Controller Financeiro, Gestão de Projetos, PMO, SAP, Power BI, SQL, PRR, Horizonte Europa',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 18;
  const marginTop = 18;
  const marginBottom = 18;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = marginTop;

  const ensureSpace = (neededHeight: number) => {
    if (cursorY + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      cursorY = marginTop;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(14);
    cursorY += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(17, 24, 39);
    doc.text(sanitizeForAts(title), marginX, cursorY);
    cursorY += 1.8;
    doc.setDrawColor(160, 165, 172);
    doc.setLineWidth(0.3);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 5;
  };

  const addWrappedParagraph = (
    text: string,
    options?: {
      fontSize?: number;
      fontStyle?: 'normal' | 'bold';
      color?: [number, number, number];
      indentX?: number;
      lineHeight?: number;
      spaceAfter?: number;
    }
  ) => {
    const fontSize = options?.fontSize ?? 10;
    const fontStyle = options?.fontStyle ?? 'normal';
    const color = options?.color ?? [35, 40, 48];
    const indentX = options?.indentX ?? 0;
    const lineHeight = options?.lineHeight ?? 4.6;
    const spaceAfter = options?.spaceAfter ?? 2;

    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(sanitizeForAts(text), contentWidth - indentX) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, marginX + indentX, cursorY);
      cursorY += lineHeight;
    }
    cursorY += spaceAfter;
  };

  const addBulletLine = (text: string) => {
    const fontSize = 9.8;
    const lineHeight = 4.4;
    const bulletIndent = 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(35, 40, 48);

    const lines = doc.splitTextToSize(
      sanitizeForAts(text),
      contentWidth - bulletIndent
    ) as string[];

    ensureSpace(lines.length * lineHeight + 1.5);
    lines.forEach((line, idx) => {
      if (idx === 0) {
        doc.text('-', marginX + 1, cursorY);
      }
      doc.text(line, marginX + bulletIndent, cursorY);
      cursorY += lineHeight;
    });
    cursorY += 0.8;
  };

  // --- CABEÇALHO ATS ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(17, 24, 39);
  doc.text(sanitizeForAts(profileInfo.name.toUpperCase()), marginX, cursorY);
  cursorY += 6;

  addWrappedParagraph(profileInfo.kicker.replace(/·/g, '|'), {
    fontSize: 10.5,
    fontStyle: 'bold',
    color: [55, 65, 81],
    lineHeight: 4.5,
    spaceAfter: 1.5,
  });

  addWrappedParagraph(
    `${ats.emailLabel}: ${profileInfo.email} | ${ats.phoneLabel}: ${profileInfo.phoneFormatted} | LinkedIn: ${decodeURIComponent(
      profileInfo.linkedinUrl
    )}`,
    {
      fontSize: 9.2,
      fontStyle: 'normal',
      color: [55, 65, 81],
      lineHeight: 4.2,
      spaceAfter: 3,
    }
  );

  // --- RESUMO PROFISSIONAL ---
  addSectionHeading(ats.summaryHeading);
  addWrappedParagraph(profileInfo.summary, {
    fontSize: 9.8,
    lineHeight: 4.5,
    spaceAfter: 2.5,
  });

  // --- EXPERIÊNCIA PROFISSIONAL ---
  addSectionHeading(ats.experienceHeading);
  for (const exp of experiences) {
    ensureSpace(18);
    const orgLine = exp.organizationDetail
      ? `${exp.role} | ${exp.organization} (${exp.organizationDetail})`
      : `${exp.role} | ${exp.organization}`;

    addWrappedParagraph(orgLine, {
      fontSize: 10.2,
      fontStyle: 'bold',
      color: [17, 24, 39],
      lineHeight: 4.5,
      spaceAfter: 0.5,
    });

    addWrappedParagraph(exp.period, {
      fontSize: 9.2,
      fontStyle: 'normal',
      color: [75, 85, 99],
      lineHeight: 4.2,
      spaceAfter: 1.5,
    });

    for (const bullet of exp.highlights) {
      addBulletLine(bullet);
    }
    cursorY += 2.2;
  }

  // --- HABILITAÇÕES ACADÉMICAS ---
  addSectionHeading(ats.educationHeading);
  for (const edu of academicQualifications) {
    ensureSpace(14);
    addWrappedParagraph(`${edu.degree} | ${edu.institution} | ${edu.date}`, {
      fontSize: 10.2,
      fontStyle: 'bold',
      color: [17, 24, 39],
      lineHeight: 4.5,
      spaceAfter: 1.2,
    });

    for (const detail of edu.details) {
      addBulletLine(detail);
    }
    cursorY += 1.5;
  }

  // --- CERTIFICAÇÕES E FORMAÇÕES ---
  addSectionHeading(ats.certificationsHeading);
  for (const group of certificationGroups) {
    const formattedItems = group.items
      .map((item) =>
        item.detail
          ? `${item.title} (${item.detail}, ${item.year})`
          : `${item.title} (${item.year})`
      )
      .join('; ');
    addBulletLine(`${group.category}: ${formattedItems}`);
  }
  cursorY += 1.5;

  // --- COMPETÊNCIAS ---
  addSectionHeading(ats.skillsHeading);
  const hardSkillsText = hardSkills.map((s) => s.name).join('; ');
  const softSkillsText = softSkills.map((s) => s.name).join('; ');

  addWrappedParagraph(`Hard Skills: ${hardSkillsText}.`, {
    fontSize: 9.8,
    lineHeight: 4.5,
    spaceAfter: 1.8,
  });
  addWrappedParagraph(`Soft Skills: ${softSkillsText}.`, {
    fontSize: 9.8,
    lineHeight: 4.5,
    spaceAfter: 2,
  });

  // --- INFORMAÇÕES ADICIONAIS ---
  addSectionHeading(ats.additionalHeading);
  for (const info of additionalInfo) {
    addBulletLine(`${info.label}: ${info.value}`);
  }

  return doc;
}

export const ATS_CV_FILENAME = 'Joana_Faustino_CV_ATS.pdf';

export function downloadAtsCvPdf(lang: Language = 'pt'): boolean {
  try {
    const doc = buildAtsCvDocument(lang);
    const { ats } = getUiDictionary(lang);
    const blob = doc.output('blob');
    const pdfBlob = new Blob([blob], { type: 'application/pdf' });
    const url = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = ats.filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 15000);

    return true;
  } catch {
    return false;
  }
}
