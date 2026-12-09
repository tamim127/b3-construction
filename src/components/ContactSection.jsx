import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CircleCheck, Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { submitEstimateForm } from '../lib/wix';

export function ContactSection({ preselectedService, hideHeader = false }) {
  const { settings, services } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: preselectedService || '',
    projectLocation: '',
    projectDetails: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!formState.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!formState.projectLocation.trim()) {
      nextErrors.projectLocation = 'Please enter your city, county, or project site location.';
    }
    if (!formState.projectDetails.trim() || formState.projectDetails.trim().length < 10) {
      nextErrors.projectDetails = 'Please share a brief overview of your project requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError('');
    if (Object.keys(validationErrors).length !== 0) return;

    setIsSubmitting(true);
    try {
      await submitEstimateForm(formState);
      setSubmitted(true);
      setFormState({
        fullName: '',
        email: '',
        phone: '',
        projectType: '',
        projectLocation: '',
        projectDetails: '',
      });
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to submit right now. Please try again or call us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError('');
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#101010] py-14 sm:py-24 lg:py-32 border-b border-white/[0.16]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {!hideHeader && (
              <>
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
                  {settings.contactEyebrow}
                </p>

                <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[32px] sm:text-[46px] md:text-[52px] lg:text-[58px] text-white text-balance">
                  {settings.contactTitle}
                </h2>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[48ch]">
                  {settings.contactSubtitle}
                </p>
              </>
            )}
            <p className={`${hideHeader ? '' : 'mt-3'} text-sm leading-relaxed text-[#929292] max-w-[48ch]`}>
              {settings.contactNote}
            </p>

            <div className={`${hideHeader ? 'mt-6 pt-6' : 'mt-8 pt-7'} border-t border-white/[0.16]`}>
              <h3 className="font-display font-bold uppercase tracking-[0.1em] text-lg text-[#FF6A00] mb-5">
                {settings.heroPrimaryCta}
              </h3>
              <ul className="space-y-4 text-sm text-[#D5D5D5]">
                <li className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{settings.contactPhone}</span>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="break-all sm:break-normal">{settings.contactEmail}</span>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{settings.contactAddress}</span>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#FF6A00] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{settings.contactHours}</span>
                </li>
              </ul>
            </div>

            <div
              aria-hidden="true"
              className="mt-10 hidden lg:flex items-center gap-3 opacity-70"
            >
              <span className="w-16 h-[2px] bg-[#FF6A00]" />
              <span className="w-3 h-3 border border-[#FF6A00] rotate-45" />
              <span className="flex-1 h-[1px] bg-white/[0.16]" />
            </div>
          </motion.div>

          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#171717] border border-white/[0.16] p-5 sm:p-8 lg:p-10"
          >
            {submitted && (
              <div
                role="status"
                className="mb-6 p-4 bg-[#101010] border border-[#FF6A00] flex items-start gap-3"
              >
                <CircleCheck className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold text-white">Estimate Request Received</p>
                  <p className="mt-1 text-[#D5D5D5]">
                    Thank you! Your estimate request has been saved to our team&apos;s CRM and an
                    email notification has been triggered. We&apos;ll follow up shortly.
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 bg-[#101010] border border-red-500/80 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-red-200">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                  >
                    Full Name <span className="text-[#FF6A00]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    value={formState.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="John Miller"
                    aria-invalid={!!errors.fullName}
                    className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-base sm:text-sm text-white placeholder:text-[#929292] transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                  >
                    Email Address <span className="text-[#FF6A00]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={!!errors.email}
                    className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-base sm:text-sm text-white placeholder:text-[#929292] transition-colors"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                  >
                    Phone Number <span className="text-[#FF6A00]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="(555) 234-5678"
                    aria-invalid={!!errors.phone}
                    className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-base sm:text-sm text-white placeholder:text-[#929292] transition-colors"
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-projectType"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                  >
                    Project Type <span className="text-[#FF6A00]">*</span>
                  </label>
                  <select
                    id="contact-projectType"
                    value={formState.projectType}
                    onChange={(e) => handleChange('projectType', e.target.value)}
                    aria-invalid={!!errors.projectType}
                    className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-base sm:text-sm text-white transition-colors cursor-pointer"
                  >
                    <option value="" className="bg-[#101010] text-[#929292]">
                      Select a service category
                    </option>
                    {services.map((service) => (
                      <option
                        key={service.id}
                        value={service.shortLabel}
                        className="bg-[#101010] text-white"
                      >
                        {service.shortLabel}
                      </option>
                    ))}
                    <option value="Other Custom Build" className="bg-[#101010] text-white">
                      Other Custom Build
                    </option>
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.projectType}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-location"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                >
                  Project Location <span className="text-[#FF6A00]">*</span>
                </label>
                <input
                  id="contact-location"
                  type="text"
                  value={formState.projectLocation}
                  onChange={(e) => handleChange('projectLocation', e.target.value)}
                  placeholder="City, County, or Property Area"
                  aria-invalid={!!errors.projectLocation}
                  className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-sm text-white placeholder:text-[#929292] transition-colors"
                />
                {errors.projectLocation && (
                  <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.projectLocation}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] mb-2"
                >
                  Project Details <span className="text-[#FF6A00]">*</span>
                </label>
                <textarea
                  id="contact-details"
                  rows={4}
                  value={formState.projectDetails}
                  onChange={(e) => handleChange('projectDetails', e.target.value)}
                  placeholder="Describe approximate dimensions, bay doors, site clearing needs, or timeline goals..."
                  aria-invalid={!!errors.projectDetails}
                  className="w-full px-4 py-3 bg-[#101010] border border-white/[0.16] focus:border-[#FF6A00] focus:outline-none text-base sm:text-sm text-white placeholder:text-[#929292] transition-colors resize-y"
                />
                {errors.projectDetails && (
                  <p className="mt-1.5 text-xs text-[#FF6A00]">{errors.projectDetails}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#FF6A00] hover:bg-[#FF8126] disabled:opacity-60 disabled:cursor-not-allowed text-white font-display text-[15px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span>SENDING REQUEST...</span>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>SUBMIT PROJECT REQUEST</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
