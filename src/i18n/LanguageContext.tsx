import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'pt' | 'en';

export interface UiDictionary {
  nav: {
    about: string;
    experience: string;
    education: string;
    skills: string;
    projects: string;
    contact: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    mainNavAria: string;
    mobileNavAria: string;
    langSwitchAria: string;
    langLabel: string;
  };
  hero: {
    contactBtn: string;
    downloadCvBtn: string;
    downloadedCvBtn: string;
    portraitAltPrefix: string;
  };
  about: {
    sectionLabel: string;
    complementaryTitle: string;
  };
  experience: {
    sectionLabel: string;
    heading: string;
    filterAriaLabel: string;
    filters: {
      todos: string;
      financas: string;
      projetos: string;
      direcao: string;
    };
  };
  education: {
    sectionLabel: string;
    heading: string;
    degreeBadge: string;
    certificationsTitle: string;
    filterAriaLabel: string;
    allCategories: string;
  };
  skills: {
    sectionLabel: string;
    heading: string;
    hardTitle: string;
    softTitle: string;
  };
  projects: {
    viewDetail: string;
  };
  contact: {
    sectionLabel: string;
    heading: string;
    lead: string;
    emailLabel: string;
    phoneLabel: string;
    copyBtn: string;
    copiedBtn: string;
    copyEmailAria: string;
    copyPhoneAria: string;
    linkedinLabel: string;
    linkedinTitle: string;
    cvLabel: string;
    cvTitle: string;
    cvDownloaded: string;
    formTitle: string;
    formLeadPrefix: string;
    nameLabel: string;
    namePlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    copyMsgBtn: string;
    copiedMsgBtn: string;
    validationError: string;
    copyMsgError: string;
    mailtoPrepared: string;
    mailtoFallbackLink: string;
    copyMsgSuccess: string;
    mailtoDefaultSubject: string;
    mailtoGreeting: string;
    mailtoClosing: string;
    mailtoToLabel: string;
    mailtoSubjectLabel: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    linkedin: string;
    cvAts: string;
  };
  ats: {
    titleSuffix: string;
    subjectDoc: string;
    emailLabel: string;
    phoneLabel: string;
    summaryHeading: string;
    experienceHeading: string;
    educationHeading: string;
    certificationsHeading: string;
    skillsHeading: string;
    additionalHeading: string;
    filename: string;
  };
}

const dictionaries: Record<Language, UiDictionary> = {
  pt: {
    nav: {
      about: 'Sobre mim',
      experience: 'Experiência',
      education: 'Formação',
      skills: 'Competências',
      projects: 'Projetos',
      contact: 'Contactos',
      contactCta: 'Contactar',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      mainNavAria: 'Navegação principal',
      mobileNavAria: 'Navegação móvel',
      langSwitchAria: 'Selecionar idioma do portefólio',
      langLabel: 'Idioma',
    },
    hero: {
      contactBtn: 'Entrar em contacto',
      downloadCvBtn: 'Descarregar CV (ATS · PDF)',
      downloadedCvBtn: 'CV ATS descarregado',
      portraitAltPrefix: 'Retrato profissional de',
    },
    about: {
      sectionLabel: 'Sobre mim',
      complementaryTitle: 'Percurso Complementar e Afiliações',
    },
    experience: {
      sectionLabel: 'Experiência Profissional',
      heading: 'Percurso contínuo em cinco organizações.',
      filterAriaLabel: 'Filtrar experiência por área',
      filters: {
        todos: 'Todas as funções',
        financas: 'Controlo & Finanças',
        projetos: 'Projetos & Consultoria',
        direcao: 'Direção & Operações',
      },
    },
    education: {
      sectionLabel: 'Formação',
      heading: 'Base académica sólida e atualização contínua em analítica e gestão.',
      degreeBadge: 'Habilitação Académica',
      certificationsTitle: 'Certificações e Formações',
      filterAriaLabel: 'Filtrar certificações por tema',
      allCategories: 'Todas',
    },
    skills: {
      sectionLabel: 'Competências',
      heading: 'Domínio técnico e capacidade de articulação estratégica.',
      hardTitle: 'Hard Skills',
      softTitle: 'Soft Skills',
    },
    projects: {
      viewDetail: 'Ver detalhe',
    },
    contact: {
      sectionLabel: 'Contactos',
      heading: 'Disponível para novos desafios e projetos.',
      lead: 'Para oportunidades em controlo de gestão, análise financeira ou coordenação de projetos, entre em contacto direto por email, telefone ou LinkedIn.',
      emailLabel: 'Email',
      phoneLabel: 'Telefone',
      copyBtn: 'Copiar',
      copiedBtn: 'Copiado',
      copyEmailAria: 'Copiar endereço de email',
      copyPhoneAria: 'Copiar número de telefone',
      linkedinLabel: 'Perfil Profissional',
      linkedinTitle: 'LinkedIn — Joana Patrícia Faustino',
      cvLabel: 'Documento · Norma ATS',
      cvTitle: 'Descarregar Curriculum Vitae (PDF ATS)',
      cvDownloaded: 'CV ATS descarregado',
      formTitle: 'Enviar mensagem',
      formLeadPrefix: 'Preencha os campos abaixo para preparar um email direto para',
      nameLabel: 'O seu nome',
      namePlaceholder: 'Ex.: Maria Silva',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex.: Oportunidade em Controlo de Gestão',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Escreva a sua mensagem ou proposta de reunião...',
      submitBtn: 'Abrir no cliente de email',
      copyMsgBtn: 'Copiar mensagem',
      copiedMsgBtn: 'Mensagem copiada',
      validationError: 'Por favor, indique o seu nome e a mensagem antes de prosseguir.',
      copyMsgError: 'Preencha o seu nome e a mensagem para poder copiar o texto.',
      mailtoPrepared: 'Mensagem preparada. A abrir o cliente de email ou utilize as opções abaixo.',
      mailtoFallbackLink: 'Abrir ligação mailto manualmente',
      copyMsgSuccess: 'Texto da mensagem copiado para a área de transferência.',
      mailtoDefaultSubject: 'Contacto profissional',
      mailtoGreeting: 'Olá Joana,',
      mailtoClosing: 'Com os melhores cumprimentos,',
      mailtoToLabel: 'Para',
      mailtoSubjectLabel: 'Assunto',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      backToTop: 'Voltar ao topo',
      linkedin: 'LinkedIn',
      cvAts: 'CV ATS (PDF)',
    },
    ats: {
      titleSuffix: 'Curriculum Vitae (ATS)',
      subjectDoc: 'Curriculum Vitae - Controlo de Gestão, Análise Financeira e Gestão de Projetos',
      emailLabel: 'Email',
      phoneLabel: 'Telefone',
      summaryHeading: 'RESUMO PROFISSIONAL',
      experienceHeading: 'EXPERIÊNCIA PROFISSIONAL',
      educationHeading: 'HABILITAÇÕES ACADÉMICAS',
      certificationsHeading: 'CERTIFICAÇÕES E FORMAÇÕES',
      skillsHeading: 'COMPETÊNCIAS',
      additionalHeading: 'INFORMAÇÕES ADICIONAIS',
      filename: 'Joana_Faustino_CV_ATS.pdf',
    },
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      contactCta: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      langSwitchAria: 'Select portfolio language',
      langLabel: 'Language',
    },
    hero: {
      contactBtn: 'Get in touch',
      downloadCvBtn: 'Download CV (ATS · PDF)',
      downloadedCvBtn: 'ATS CV downloaded',
      portraitAltPrefix: 'Professional portrait of',
    },
    about: {
      sectionLabel: 'About me',
      complementaryTitle: 'Additional Background & Affiliations',
    },
    experience: {
      sectionLabel: 'Professional Experience',
      heading: 'Continuous track record across five organizations.',
      filterAriaLabel: 'Filter experience by area',
      filters: {
        todos: 'All roles',
        financas: 'Control & Finance',
        projetos: 'Projects & Consulting',
        direcao: 'Leadership & Operations',
      },
    },
    education: {
      sectionLabel: 'Education',
      heading: 'Strong academic foundation and continuous upskilling in analytics and management.',
      degreeBadge: 'Academic Degree',
      certificationsTitle: 'Certifications & Training',
      filterAriaLabel: 'Filter certifications by topic',
      allCategories: 'All',
    },
    skills: {
      sectionLabel: 'Skills',
      heading: 'Technical proficiency and strategic stakeholder alignment.',
      hardTitle: 'Hard Skills',
      softTitle: 'Soft Skills',
    },
    projects: {
      viewDetail: 'View details',
    },
    contact: {
      sectionLabel: 'Contact',
      heading: 'Open to new challenges and projects.',
      lead: 'For opportunities in management control, financial analysis, or project coordination, reach out directly by email, phone, or LinkedIn.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copyEmailAria: 'Copy email address',
      copyPhoneAria: 'Copy phone number',
      linkedinLabel: 'Professional Profile',
      linkedinTitle: 'LinkedIn — Joana Patrícia Faustino',
      cvLabel: 'Document · ATS Standard',
      cvTitle: 'Download Curriculum Vitae (ATS PDF)',
      cvDownloaded: 'ATS CV downloaded',
      formTitle: 'Send a message',
      formLeadPrefix: 'Fill in the fields below to prepare a direct email to',
      nameLabel: 'Your name',
      namePlaceholder: 'E.g. Mary Smith',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'E.g. Management Control Opportunity',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message or meeting request...',
      submitBtn: 'Open in email client',
      copyMsgBtn: 'Copy message',
      copiedMsgBtn: 'Message copied',
      validationError: 'Please enter your name and message before proceeding.',
      copyMsgError: 'Fill in your name and message so you can copy the text.',
      mailtoPrepared: 'Message prepared. Opening your email client or use the options below.',
      mailtoFallbackLink: 'Open mailto link manually',
      copyMsgSuccess: 'Message text copied to clipboard.',
      mailtoDefaultSubject: 'Professional inquiry',
      mailtoGreeting: 'Hello Joana,',
      mailtoClosing: 'Best regards,',
      mailtoToLabel: 'To',
      mailtoSubjectLabel: 'Subject',
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      linkedin: 'LinkedIn',
      cvAts: 'ATS CV (PDF)',
    },
    ats: {
      titleSuffix: 'Curriculum Vitae (ATS)',
      subjectDoc: 'Curriculum Vitae - Management Control, Financial Analysis, and Project Management',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      summaryHeading: 'PROFESSIONAL SUMMARY',
      experienceHeading: 'PROFESSIONAL EXPERIENCE',
      educationHeading: 'EDUCATION',
      certificationsHeading: 'CERTIFICATIONS & TRAINING',
      skillsHeading: 'SKILLS',
      additionalHeading: 'ADDITIONAL INFORMATION',
      filename: 'Joana_Faustino_CV_ATS_EN.pdf',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: UiDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt',
  setLang: () => {},
  t: dictionaries.pt,
});

const STORAGE_KEY = 'cv_joana_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch {
      // Ignore storage errors in restricted sandboxes
    }
    return 'pt';
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function getUiDictionary(lang: Language): UiDictionary {
  return dictionaries[lang];
}
