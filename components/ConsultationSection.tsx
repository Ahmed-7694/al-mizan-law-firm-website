'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  IMAGES,
  PRACTICE_AREAS,
  SITE_COPY,
  type Locale,
  type PracticeAreaId,
} from '@/lib/content';

interface ConsultationSectionProps {
  locale: Locale;
  selectedPracticeArea: PracticeAreaId;
  onPracticeAreaChange: (area: PracticeAreaId) => void;
}

type ErrorState =
  | { type: 'name' | 'phone' | 'summary' | 'network' }
  | { type: 'server'; message: string; locale: Locale };

export function ConsultationSection({
  locale,
  selectedPracticeArea,
  onPracticeAreaChange,
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [summary, setSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorState, setErrorState] = useState<ErrorState | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const resolvedErrorMsg = (() => {
    if (!errorState) return null;
    switch (errorState.type) {
      case 'name':
        return locale === 'ar'
          ? 'يرجى إدخال الاسم الكامل بشكل صحيح.'
          : 'Please enter a valid full name.';
      case 'phone':
        return locale === 'ar'
          ? 'يرجى إدخال رقم هاتف أو واتساب صحيح (٨ إلى ١٥ رقماً).'
          : 'Please enter a valid phone or WhatsApp number (8–15 digits).';
      case 'summary':
        return locale === 'ar'
          ? 'يرجى كتابة ملخص موجز لا يقل عن ١٠ أحرف.'
          : 'Please enter a brief summary of at least 10 characters.';
      case 'network':
        return locale === 'ar'
          ? 'حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.'
          : 'Network error while submitting. Please try again.';
      case 'server':
        return errorState.locale === locale
          ? errorState.message
          : locale === 'ar'
            ? 'تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.'
            : 'Unable to submit request. Please try again.';
    }
  })();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorState(null);

    if (fullName.trim().length < 2) {
      setErrorState({ type: 'name' });
      return;
    }

    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      setErrorState({ type: 'phone' });
      return;
    }

    if (summary.trim().length < 10) {
      setErrorState({ type: 'summary' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          practiceArea: selectedPracticeArea,
          summary: summary.trim(),
          locale,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorState({
          type: 'server',
          locale,
          message:
            data.error ||
            (locale === 'ar'
              ? 'تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.'
              : 'Unable to submit request. Please try again.'),
        });
        return;
      }

      setReferenceId(data.referenceId);
      setFullName('');
      setPhone('');
      setSummary('');
    } catch {
      setErrorState({ type: 'network' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getContactIcon = (icon: 'call' | 'mail' | 'location' | 'schedule') => {
    const cls = 'w-5 h-5 text-secondary-fixed-dim shrink-0 mt-0.5';
    switch (icon) {
      case 'call':
        return <Phone className={cls} aria-hidden="true" />;
      case 'mail':
        return <Mail className={cls} aria-hidden="true" />;
      case 'location':
        return <MapPin className={cls} aria-hidden="true" />;
      case 'schedule':
        return <Clock className={cls} aria-hidden="true" />;
    }
  };

  return (
    <section id="consultation-form" className="w-full bg-surface pb-16 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-surface-container-lowest rounded-xl shadow-md border border-outline-variant/50 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-secondary tracking-wide">
                {SITE_COPY.consultationSection.kicker[locale]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-primary tracking-tight">
                {SITE_COPY.consultationSection.title[locale]}
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                {SITE_COPY.consultationSection.subtitle[locale]}
              </p>
            </div>

            {referenceId ? (
              <div
                role="status"
                className="bg-surface-container-low border border-outline-variant rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-primary">
                      {SITE_COPY.consultationSection.successTitle[locale]}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {SITE_COPY.consultationSection.successBody[locale]}
                    </p>
                    <p className="text-sm font-medium text-primary pt-1 tabular-nums">
                      {SITE_COPY.consultationSection.referenceLabel[locale]}{' '}
                      <span dir="ltr" className="font-mono text-secondary">
                        {referenceId}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReferenceId(null)}
                  className="bg-primary-container text-on-primary hover:bg-primary px-4 py-2.5 rounded text-sm font-medium transition-colors cursor-pointer"
                >
                  {SITE_COPY.consultationSection.anotherRequest[locale]}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="full-name"
                      className="block text-sm font-medium text-primary"
                    >
                      {SITE_COPY.consultationSection.fields.fullName.label[locale]}
                    </label>
                    <input
                      id="full-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        SITE_COPY.consultationSection.fields.fullName.placeholder[locale]
                      }
                      className="w-full bg-surface-container-low text-on-surface placeholder:text-outline px-4 py-2.5 rounded border border-outline-variant/60 text-base focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-sm font-medium text-primary">
                      {SITE_COPY.consultationSection.fields.phone.label[locale]}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={
                        SITE_COPY.consultationSection.fields.phone.placeholder[locale]
                      }
                      className={`w-full bg-surface-container-low text-on-surface placeholder:text-outline px-4 py-2.5 rounded border border-outline-variant/60 text-base focus:outline-none focus:border-secondary transition-colors ${
                        locale === 'ar' ? 'text-right' : 'text-left'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="practice-area"
                    className="block text-sm font-medium text-primary"
                  >
                    {SITE_COPY.consultationSection.fields.practiceArea.label[locale]}
                  </label>
                  <select
                    id="practice-area"
                    name="practiceArea"
                    value={selectedPracticeArea}
                    onChange={(e) => onPracticeAreaChange(e.target.value as PracticeAreaId)}
                    className="w-full bg-surface-container-low text-on-surface px-4 py-2.5 rounded border border-outline-variant/60 text-base focus:outline-none focus:border-secondary transition-colors"
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.title[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="summary" className="block text-sm font-medium text-primary">
                    {SITE_COPY.consultationSection.fields.summary.label[locale]}
                  </label>
                  <textarea
                    id="summary"
                    name="summary"
                    rows={4}
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder={
                      SITE_COPY.consultationSection.fields.summary.placeholder[locale]
                    }
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline px-4 py-2.5 rounded border border-outline-variant/60 text-base focus:outline-none focus:border-secondary transition-colors resize-y"
                  />
                </div>

                {resolvedErrorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 bg-error-container text-error px-4 py-3 rounded text-sm font-medium"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{resolvedErrorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-secondary text-on-secondary hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-60 px-7 py-3.5 rounded text-sm font-medium transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {isSubmitting
                      ? SITE_COPY.consultationSection.submittingBtn[locale]
                      : SITE_COPY.consultationSection.submitBtn[locale]}
                  </span>
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Card */}
          <div className="lg:col-span-5 bg-primary-container text-on-primary p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-semibold text-on-primary">
                {SITE_COPY.consultationSection.contactCardTitle[locale]}
              </h3>

              <div className="space-y-4">
                {SITE_COPY.consultationSection.contactDetails.map((detail) => (
                  <div key={detail.icon} className="flex items-start gap-3">
                    {getContactIcon(detail.icon)}
                    <div>
                      <p className="text-xs text-on-primary-container">
                        {detail.label[locale]}
                      </p>
                      <p
                        dir={detail.forceLtr ? 'ltr' : undefined}
                        className="text-base text-on-primary mt-0.5 tabular-nums"
                      >
                        {detail.value[locale]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full h-44 rounded-lg overflow-hidden relative bg-primary">
              <Image
                src={IMAGES.riyadhKafd}
                alt={SITE_COPY.consultationSection.locationImageAlt[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
