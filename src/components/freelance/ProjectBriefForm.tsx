'use client';

import React, { useState, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Plus, Trash2, Paperclip, AlertCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  DYNAMIC_FEATURES_BY_SERVICE,
  PROJECT_TYPE_OPTIONS,
  SERVICE_FORM_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/data/freelance';

interface ReferenceLink {
  label: string;
  url: string;
}

const STEP_LABELS = ['About You', 'Your Project', 'Budget & Timeline', 'Review & Submit'] as const;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
]);

export function ProjectBriefForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service');

  const initialServices = useMemo(() => {
    if (
      preselectedService &&
      (SERVICE_FORM_OPTIONS as readonly string[]).includes(preselectedService)
    ) {
      return [preselectedService];
    }
    return [] as string[];
  }, [preselectedService]);

  const [step, setStep] = useState<number>(1);
  const [honeypot, setHoneypot] = useState('');

  // Step 1: About You
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [location, setLocation] = useState('');
  const [contactMethod, setContactMethod] = useState<'Email' | 'WhatsApp'>('Email');
  const [whatsappNumber, setWhatsappNumber] = useState('');

  // Step 2: Your Project
  const [selectedServices, setSelectedServices] = useState<string[]>(initialServices);
  const [projectType, setProjectType] = useState<string>('New Project');
  const [projectDescription, setProjectDescription] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [referenceLinks, setReferenceLinks] = useState<ReferenceLink[]>([
    { label: 'Reference Website', url: '' },
  ]);

  // Step 3: Budget & Timeline
  const [budget, setBudget] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');
  const [launchDate, setLaunchDate] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [attachment, setAttachment] = useState<File | null>(null);

  // Step 4: Consent & Submission
  const [consentChecked, setConsentChecked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic feature options based on selected services
  const availableFeatures = useMemo(() => {
    const set = new Set<string>();
    selectedServices.forEach((svc) => {
      const list = DYNAMIC_FEATURES_BY_SERVICE[svc] || [];
      list.forEach((f) => set.add(f));
    });
    return Array.from(set);
  }, [selectedServices]);

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((item) => item !== feat) : [...prev, feat]
    );
  };

  const addReferenceLink = () => {
    if (referenceLinks.length >= 5) return;
    setReferenceLinks((prev) => [...prev, { label: 'Design Inspiration', url: '' }]);
  };

  const updateReferenceLink = (idx: number, field: 'label' | 'url', value: string) => {
    setReferenceLinks((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const removeReferenceLink = (idx: number) => {
    setReferenceLinks((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachment(null);
      return;
    }
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Please upload a PDF, Word document, PNG, or JPG file.',
      }));
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'File size must be 5MB or smaller.',
      }));
      e.target.value = '';
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
    setAttachment(file);
  };

  const isValidUrl = (val: string) => {
    if (!val.trim()) return true;
    try {
      const parsed = new URL(val.trim().startsWith('http') ? val.trim() : `https://${val.trim()}`);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
      if (!workEmail.trim()) {
        nextErrors.workEmail = 'Work email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
        nextErrors.workEmail = 'Please enter a valid email address.';
      }
      if (websiteUrl.trim() && !isValidUrl(websiteUrl)) {
        nextErrors.websiteUrl = 'Please enter a valid website URL.';
      }
      if (contactMethod === 'WhatsApp' && !whatsappNumber.trim()) {
        nextErrors.whatsappNumber = 'Please enter your WhatsApp phone number.';
      }
    }

    if (targetStep === 2) {
      if (selectedServices.length === 0) {
        nextErrors.selectedServices = 'Please select at least one service.';
      }
      if (!projectDescription.trim() || projectDescription.trim().length < 15) {
        nextErrors.projectDescription =
          'Please share at least a brief description of your project (15+ characters).';
      }
      const invalidLink = referenceLinks.find((l) => l.url.trim() && !isValidUrl(l.url));
      if (invalidLink) {
        nextErrors.referenceLinks = 'One or more reference URLs appear invalid.';
      }
    }

    if (targetStep === 3) {
      if (!budget) nextErrors.budget = 'Please select an estimated budget range.';
      if (!timeline) nextErrors.timeline = 'Please select a preferred timeline.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!consentChecked) {
      setErrors({ consent: 'Please agree to be contacted regarding this project inquiry.' });
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('honeypot', honeypot);
      formData.append('fullName', fullName.trim());
      formData.append('workEmail', workEmail.trim());
      formData.append('companyName', companyName.trim());
      formData.append('websiteUrl', websiteUrl.trim());
      formData.append('location', location.trim());
      formData.append('contactMethod', contactMethod);
      formData.append('whatsappNumber', whatsappNumber.trim());
      formData.append('selectedServices', JSON.stringify(selectedServices));
      formData.append('projectType', projectType);
      formData.append('projectDescription', projectDescription.trim());
      formData.append('selectedFeatures', JSON.stringify(selectedFeatures));
      formData.append(
        'referenceLinks',
        JSON.stringify(referenceLinks.filter((l) => l.url.trim().length > 0))
      );
      formData.append('budget', budget);
      formData.append('timeline', timeline);
      formData.append('launchDate', launchDate);
      formData.append('additionalInfo', additionalInfo.trim());
      formData.append('consent', String(consentChecked));
      if (attachment) {
        formData.append('attachment', attachment);
      }

      const res = await fetch('/api/freelance-inquiry', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || 'Unable to submit inquiry. Please try again.');
        setIsSubmitting(false);
        return;
      }

      router.push('/freelance/thank-you');
    } catch {
      setSubmitError('Network error while submitting your inquiry. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10" noValidate>
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        name="company_website_hp"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* Progress Indicator */}
      <nav aria-label="Form Progress" className="border-b border-neutral-200 pb-6">
        <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const isCurrent = step === stepNum;
            const isCompleted = step > stepNum;
            return (
              <li
                key={label}
                className={`flex items-center gap-2.5 p-3 rounded-xl border transition-colors ${
                  isCurrent
                    ? 'border-[#1E60FF] bg-[#F0F7FF]'
                    : isCompleted
                    ? 'border-neutral-200 bg-neutral-50'
                    : 'border-neutral-200/70 bg-white'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                    isCurrent
                      ? 'bg-[#1E60FF] text-white'
                      : isCompleted
                      ? 'bg-[#111111] text-white'
                      : 'bg-neutral-100 text-neutral-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : stepNum}
                </span>
                <span
                  className={`text-xs font-medium truncate ${
                    isCurrent ? 'text-[#111111] font-semibold' : 'text-neutral-600'
                  }`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1: ABOUT YOU */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Full Name <span className="text-[#1E60FF]">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
              {errors.fullName && <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="workEmail" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Work Email <span className="text-[#1E60FF]">*</span>
              </label>
              <input
                id="workEmail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
              {errors.workEmail && <p className="mt-1.5 text-xs text-red-600">{errors.workEmail}</p>}
            </div>

            <div>
              <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Company / Business Name <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                id="companyName"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Company or organization"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
            </div>

            <div>
              <label htmlFor="websiteUrl" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Website URL <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                id="websiteUrl"
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
              {errors.websiteUrl && <p className="mt-1.5 text-xs text-red-600">{errors.websiteUrl}</p>}
            </div>

            <div>
              <label htmlFor="location" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Country / Location <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. India, United States, UK"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Preferred Contact Method
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(['Email', 'WhatsApp'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setContactMethod(method)}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                      contactMethod === method
                        ? 'border-[#1E60FF] bg-[#F0F7FF] text-[#1E60FF]'
                        : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {contactMethod === 'WhatsApp' && (
            <div className="max-w-md">
              <label htmlFor="whatsappNumber" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                WhatsApp Phone Number <span className="text-[#1E60FF]">*</span>
              </label>
              <input
                id="whatsappNumber"
                type="tel"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
              {errors.whatsappNumber && (
                <p className="mt-1.5 text-xs text-red-600">{errors.whatsappNumber}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* STEP 2: YOUR PROJECT */}
      {step === 2 && (
        <div className="space-y-8">
          {/* Multi-select Services */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
              Select Services <span className="text-[#1E60FF]">*</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {SERVICE_FORM_OPTIONS.map((svc) => {
                const active = selectedServices.includes(svc);
                return (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => toggleService(svc)}
                    className={`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1E60FF] bg-[#1E60FF] text-white'
                        : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {svc}
                  </button>
                );
              })}
            </div>
            {errors.selectedServices && (
              <p className="mt-2 text-xs text-red-600">{errors.selectedServices}</p>
            )}
          </div>

          {/* Project Type */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
              Project Type
            </span>
            <div className="flex flex-wrap gap-2.5">
              {PROJECT_TYPE_OPTIONS.map((pt) => {
                const active = projectType === pt;
                return (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => setProjectType(pt)}
                    className={`px-4 py-2 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {pt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="projectDescription" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
              Project Description <span className="text-[#1E60FF]">*</span>
            </label>
            <textarea
              id="projectDescription"
              rows={5}
              required
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder="Tell me about your idea, the problem you want to solve, and what you want to achieve."
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
            />
            {errors.projectDescription && (
              <p className="mt-1.5 text-xs text-red-600">{errors.projectDescription}</p>
            )}
          </div>

          {/* Dynamic Required Features */}
          {availableFeatures.length > 0 && (
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
                Relevant Features <span className="text-neutral-400 font-normal">(Select any that apply)</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {availableFeatures.map((feat) => {
                  const active = selectedFeatures.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1E60FF] bg-[#F0F7FF] text-[#1E60FF]'
                          : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300'
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reference Links */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Reference Links <span className="text-neutral-400 font-normal">(Optional)</span>
              </span>
              {referenceLinks.length < 5 && (
                <button
                  type="button"
                  onClick={addReferenceLink}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E60FF] hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Link</span>
                </button>
              )}
            </div>

            {referenceLinks.map((link, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-2.5">
                <select
                  aria-label="Reference link type"
                  value={link.label}
                  onChange={(e) => updateReferenceLink(idx, 'label', e.target.value)}
                  className="sm:w-48 px-3 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs text-neutral-700 focus:outline-none focus:border-[#1E60FF]"
                >
                  <option value="Reference Website">Reference Website</option>
                  <option value="Design Inspiration">Design Inspiration</option>
                  <option value="Existing Application">Existing Application</option>
                </select>
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => updateReferenceLink(idx, 'url', e.target.value)}
                  placeholder="https://..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
                />
                {referenceLinks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeReferenceLink(idx)}
                    aria-label="Remove reference link"
                    className="p-2.5 rounded-xl border border-neutral-200 text-neutral-500 hover:text-red-600 hover:border-red-200 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            {errors.referenceLinks && (
              <p className="text-xs text-red-600">{errors.referenceLinks}</p>
            )}
          </div>
        </div>
      )}

      {/* STEP 3: BUDGET & TIMELINE */}
      {step === 3 && (
        <div className="space-y-8">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
              Estimated Budget <span className="text-[#1E60FF]">*</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {BUDGET_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudget(opt)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium text-left transition-colors cursor-pointer ${
                    budget === opt
                      ? 'border-[#1E60FF] bg-[#F0F7FF] text-[#1E60FF]'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.budget && <p className="mt-2 text-xs text-red-600">{errors.budget}</p>}
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
              Project Timeline <span className="text-[#1E60FF]">*</span>
            </span>
            <div className="flex flex-wrap gap-2.5">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTimeline(opt)}
                  className={`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    timeline === opt
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.timeline && <p className="mt-2 text-xs text-red-600">{errors.timeline}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="launchDate" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Desired Launch Date <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                id="launchDate"
                type="date"
                value={launchDate}
                onChange={(e) => setLaunchDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
              />
            </div>

            <div>
              <label htmlFor="attachment" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                Attachment <span className="text-neutral-400 font-normal">(PDF, DOC, PNG, JPG · Max 5MB)</span>
              </label>
              <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 hover:border-[#1E60FF] cursor-pointer transition-colors">
                <Paperclip className="w-4 h-4 text-neutral-500 shrink-0" />
                <span className="text-xs sm:text-sm text-neutral-600 truncate">
                  {attachment ? attachment.name : 'Attach project brief or reference'}
                </span>
                <input
                  id="attachment"
                  type="file"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {errors.attachment && (
                <p className="mt-1.5 text-xs text-red-600">{errors.attachment}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="additionalInfo" className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
              Additional Information <span className="text-neutral-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="additionalInfo"
              rows={3}
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              placeholder="Anything else you would like me to know before we talk?"
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 bg-white text-sm text-[#111111] focus:outline-none focus:border-[#1E60FF]"
            />
          </div>
        </div>
      )}

      {/* STEP 4: REVIEW & SUBMIT */}
      {step === 4 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFC] p-6 sm:p-8 space-y-6">
            {/* Personal Details */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  01 · Personal Details
                </span>
                <p className="text-sm font-semibold text-[#111111]">{fullName}</p>
                <p className="text-xs text-neutral-600">
                  {workEmail}
                  {companyName ? ` · ${companyName}` : ''}
                  {location ? ` · ${location}` : ''}
                </p>
                <p className="text-xs text-neutral-600">
                  Preferred contact: {contactMethod}
                  {contactMethod === 'WhatsApp' && whatsappNumber ? ` (${whatsappNumber})` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-[#1E60FF] hover:underline cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Project Details */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  02 · Project Details
                </span>
                <p className="text-xs font-medium text-neutral-700">
                  Services: {selectedServices.join(', ')}
                </p>
                <p className="text-xs text-neutral-600">Type: {projectType}</p>
                <p className="text-sm text-neutral-700 leading-relaxed">{projectDescription}</p>
                {selectedFeatures.length > 0 && (
                  <p className="text-xs text-neutral-600">
                    Features: {selectedFeatures.join(', ')}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-semibold text-[#1E60FF] hover:underline cursor-pointer shrink-0"
              >
                Edit
              </button>
            </div>

            {/* Budget & Timeline */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  03 · Budget &amp; Timeline
                </span>
                <p className="text-xs text-neutral-700">
                  Budget: <span className="font-semibold">{budget}</span> · Timeline:{' '}
                  <span className="font-semibold">{timeline}</span>
                </p>
                {launchDate && (
                  <p className="text-xs text-neutral-600">Desired launch: {launchDate}</p>
                )}
                {attachment && (
                  <p className="text-xs text-neutral-600">Attachment: {attachment.name}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs font-semibold text-[#1E60FF] hover:underline cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>

          {/* Consent & Privacy */}
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-neutral-300 text-[#1E60FF] focus:ring-[#1E60FF]"
              />
              <span className="text-sm text-neutral-700">
                I agree to be contacted regarding this project inquiry.
              </span>
            </label>
            {errors.consent && <p className="text-xs text-red-600">{errors.consent}</p>}
            <p className="text-xs text-neutral-500">
              Your inquiry details are used solely to review your project requirements and respond to you.
            </p>
          </div>

          {submitError && (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex items-center justify-between gap-4 pt-6 border-t border-neutral-200">
        {step > 1 ? (
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-300 text-xs font-bold uppercase tracking-[0.15em] text-neutral-700 hover:border-[#111111] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] text-white hover:bg-[#1E60FF] transition-colors text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
          >
            <span>Continue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1E60FF] text-white hover:bg-[#111111] disabled:opacity-60 transition-colors text-xs font-bold uppercase tracking-[0.15em] cursor-pointer"
          >
            <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </form>
  );
}
