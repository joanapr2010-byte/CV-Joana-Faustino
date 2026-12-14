import { useState, FormEvent } from 'react';
import { Mail, Phone, Linkedin, Download, Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { MagneticDotGrid } from './MagneticDotGrid';
import { getCvData } from '../data/cvData';
import { downloadAtsCvPdf } from '../utils/generateAtsCv';
import { useLanguage } from '../i18n/LanguageContext';

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'fixed -left-[9999px] opacity-0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | 'cv' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const { lang, t } = useLanguage();
  const { profileInfo } = getCvData(lang);

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'message') => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      success = copyTextFallback(text);
    }

    if (success) {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const buildMailtoHref = () => {
    const composedSubject =
      subject.trim() || `${t.contact.mailtoDefaultSubject} — ${senderName.trim()}`;
    const composedBody = `${t.contact.mailtoGreeting}\n\n${message.trim()}\n\n${
      t.contact.mailtoClosing
    }\n${senderName.trim()}`;
    return `mailto:${profileInfo.email}?subject=${encodeURIComponent(
      composedSubject
    )}&body=${encodeURIComponent(composedBody)}`;
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormNotice(t.contact.validationError);
      setPreparedMailto(null);
      return;
    }

    const mailtoHref = buildMailtoHref();
    setPreparedMailto(mailtoHref);
    setFormNotice(t.contact.mailtoPrepared);

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!senderName.trim() || !message.trim()) {
      setFormNotice(t.contact.copyMsgError);
      return;
    }
    const text = `${t.contact.mailtoToLabel}: ${profileInfo.email}\n${
      t.contact.mailtoSubjectLabel
    }: ${subject.trim() || `${t.contact.mailtoDefaultSubject} — ${senderName.trim()}`}\n\n${
      t.contact.mailtoGreeting
    }\n\n${message.trim()}\n\n${t.contact.mailtoClosing}\n${senderName.trim()}`;
    await handleCopy(text, 'message');
    setFormNotice(t.contact.copyMsgSuccess);
  };

  return (
    <section id="contactos" className="relative overflow-hidden py-16 md:py-24 bg-[#F1F5F2]">
      <MagneticDotGrid variant="light" className="opacity-70" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 min-w-0">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C24D2D] tracking-wide mb-2">
                <Send className="w-4 h-4" />
                <span>{t.contact.sectionLabel}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.55rem] leading-[1.12] font-normal tracking-tight text-[#111918] text-balance mb-4">
                {t.contact.heading}
              </h2>
              <p className="text-base font-normal leading-relaxed text-[#465350] mb-8">
                {t.contact.lead}
              </p>

              <div className="bg-white border border-[#E0E3DD] rounded-xl divide-y divide-[#E0E3DD]">
                {/* Email */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#FF8360]/15 border border-[#FF8360]/35 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#B93C19]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#465350]">{t.contact.emailLabel}</div>
                      <a
                        href={`mailto:${profileInfo.email}`}
                        className="text-sm font-semibold text-[#111918] hover:text-[#B93C19] truncate block transition-colors duration-150"
                      >
                        {profileInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profileInfo.email, 'email')}
                    aria-label={t.contact.copyEmailAria}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#111918] bg-[#F8F7F3] hover:bg-[#E8E288]/40 border border-[#E0E3DD] rounded-md transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111918]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B6B65]" />
                        <span>{t.contact.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#3CDBD3]/15 border border-[#3CDBD3]/40 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#116964]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#465350]">{t.contact.phoneLabel}</div>
                      <a
                        href={`tel:+351${profileInfo.phone}`}
                        className="font-mono tabular-nums text-sm font-semibold text-[#111918] hover:text-[#116964] transition-colors duration-150"
                      >
                        {profileInfo.phoneFormatted}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profileInfo.phone, 'phone')}
                    aria-label={t.contact.copyPhoneAria}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#111918] bg-[#F8F7F3] hover:bg-[#E8E288]/40 border border-[#E0E3DD] rounded-md transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111918]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1B6B65]" />
                        <span>{t.contact.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={profileInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors duration-150 group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111918]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#7DCE82]/18 border border-[#7DCE82]/40 flex items-center justify-center shrink-0">
                      <Linkedin className="w-5 h-5 text-[#226327]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#465350]">{t.contact.linkedinLabel}</div>
                      <div className="text-sm font-semibold text-[#111918] truncate">
                        {t.contact.linkedinTitle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#465350] group-hover:text-[#111918] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                {/* PDF CV (ATS) */}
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
                      setCopiedField('cv');
                      window.setTimeout(() => setCopiedField(null), 2600);
                    }
                  }}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors duration-150 group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#111918]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#E8E288]/30 border border-[#D4CC5E]/50 flex items-center justify-center shrink-0">
                      {copiedField === 'cv' ? (
                        <Check className="w-5 h-5 text-[#1B6B65]" />
                      ) : (
                        <Download className="w-5 h-5 text-[#5B5510]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#465350]">{t.contact.cvLabel}</div>
                      <div className="text-sm font-semibold text-[#111918] truncate">
                        {copiedField === 'cv' ? t.contact.cvDownloaded : t.contact.cvTitle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#465350] group-hover:text-[#111918] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7 min-w-0">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleComposeSubmit}
                className="bg-white border border-[#E0E3DD] rounded-xl p-5 sm:p-8 space-y-5"
              >
                <div>
                  <h3 className="text-xl font-semibold text-[#111918]">{t.contact.formTitle}</h3>
                  <p className="text-sm text-[#465350] mt-1">
                    {t.contact.formLeadPrefix}{' '}
                    <span className="font-medium text-[#111918] break-all">
                      {profileInfo.email}
                    </span>
                    .
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#111918] mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (formNotice) setFormNotice(null);
                      }}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#111918] bg-[#F8F7F3] border border-[#D4D7D0] rounded-md focus:bg-white focus:border-[#111918] focus:outline-none transition-colors duration-150"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#111918] mb-1.5"
                    >
                      {t.contact.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t.contact.subjectPlaceholder}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#111918] bg-[#F8F7F3] border border-[#D4D7D0] rounded-md focus:bg-white focus:border-[#111918] focus:outline-none transition-colors duration-150"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#111918] mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formNotice) setFormNotice(null);
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#111918] bg-[#F8F7F3] border border-[#D4D7D0] rounded-md focus:bg-white focus:border-[#111918] focus:outline-none transition-colors duration-150 resize-y"
                  />
                </div>

                {formNotice && (
                  <div
                    role="status"
                    className="text-xs font-medium text-[#111918] bg-[#E8E288]/45 border border-[#D4CC5E]/60 px-3.5 py-2.5 rounded-md space-y-1.5"
                  >
                    <p>{formNotice}</p>
                    {preparedMailto && (
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-1 underline font-semibold text-[#111918]"
                      >
                        <span>{t.contact.mailtoFallbackLink}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-[#111918] bg-[#FF8360] hover:bg-[#3CDBD3] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111918]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t.contact.submitBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#111918] bg-[#F8F7F3] hover:bg-[#E8E288]/40 border border-[#D4D7D0] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111918]"
                  >
                    {copiedField === 'message' ? (
                      <>
                        <Check className="w-4 h-4 text-[#1B6B65]" />
                        <span>{t.contact.copiedMsgBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.contact.copyMsgBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
