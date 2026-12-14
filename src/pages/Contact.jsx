import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { INSTITUTION } from '../data/institutionalInfo';

export default function Contact() {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setSubmittedData(data);
    reset();
  };

  return (
    <div>
      <PageHeader
        eyebrow="Campus Communication & Inquiries"
        title="Contact IIMT Bhubaneswar"
        subtitle="Reach our admissions office, academic departments, or campus support helplines at Kantabada, Bhubaneswar."
        breadcrumb="Contact Us"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101D35] text-white p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                  Campus Address
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-2">
                  Interscience Institute of Management &amp; Technology
                </h2>
                <p className="text-sm text-white/75 mt-1">{INSTITUTION.odiaName}</p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-white/90 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5" />
                  <span>{INSTITUTION.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5" />
                  <div>
                    <p>+91-7381067748 / +91-7381067741</p>
                    <p>+91-7381067742 / +91-7381067752</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5" />
                  <div className="break-all">
                    <p>info@iimt.ac.in</p>
                    <p>admission@iimt.ac.in · principal@iimt.ac.in</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#101D35]/10 p-6 space-y-4">
              <h3 className="font-serif text-xl text-[#101D35] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C6A46A]" />
                24x7 Student &amp; Campus Support Helplines
              </h3>
              {INSTITUTION.helplines.map((h) => (
                <div key={h.number} className="bg-[#F7F6F2] p-4 border border-[#101D35]/10">
                  <p className="text-xs sm:text-sm font-semibold text-[#183D66]">{h.label}</p>
                  <p className="font-serif text-xl sm:text-2xl text-[#101D35] mt-0.5">{h.number}</p>
                  <p className="text-xs sm:text-sm text-[#555E6B] mt-0.5">{h.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#101D35]/10 p-6 sm:p-10">
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.18em] text-[#183D66] font-semibold">
                Send an Inquiry
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-2">
                Get in Touch With Us
              </h2>
            </div>

            <div className="mt-4 mb-6 p-4 bg-[#F7F6F2] border border-[#101D35]/10 flex items-start gap-2.5 text-sm text-[#555E6B]">
              <AlertCircle className="w-4 h-4 text-[#183D66] shrink-0 mt-1" />
              <span>
                This redesigned frontend validates your inquiry locally. Connecting live form
                delivery requires integrating your institutional mail server or form backend API.
                For immediate admissions registration, use the{' '}
                <a
                  href={INSTITUTION.portals.registration}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#183D66] font-semibold underline"
                >
                  official portal
                </a>
                .
              </span>
            </div>

            {submittedData && (
              <div className="mb-6 p-4 bg-[#101D35] text-white text-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">
                    Form validated for {submittedData.fullName} ({submittedData.email}).
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">
                    Subject: &ldquo;{submittedData.subject}&rdquo;. Please connect a backend
                    endpoint to dispatch emails directly, or email info@iimt.ac.in / call
                    +91-7381067748.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101D35] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    {...register('fullName', { required: 'Full name is required.' })}
                    className="w-full border border-[#101D35]/20 px-4 py-3 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
                    placeholder="Your full name"
                  />
                  {errors.fullName && (
                    <p className="text-xs sm:text-sm text-red-700 mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101D35] mb-2">
                    Mobile Number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    {...register('mobile', {
                      required: 'Mobile number is required.',
                      pattern: {
                        value: /^[0-9+\-\s]{10,15}$/,
                        message: 'Enter a valid 10–15 digit phone number.',
                      },
                    })}
                    className="w-full border border-[#101D35]/20 px-4 py-3 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
                    placeholder="+91 98XXXXXXXX"
                  />
                  {errors.mobile && (
                    <p className="text-xs sm:text-sm text-red-700 mt-1">{errors.mobile.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101D35] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email address is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    })}
                    className="w-full border border-[#101D35]/20 px-4 py-3 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs sm:text-sm text-red-700 mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101D35] mb-2">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register('subject', { required: 'Subject is required.' })}
                    className="w-full border border-[#101D35]/20 px-4 py-3 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
                    placeholder="Admissions / Academics / General"
                  />
                  {errors.subject && (
                    <p className="text-xs sm:text-sm text-red-700 mt-1">{errors.subject.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#101D35] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', {
                    required: 'Please enter your message.',
                    minLength: { value: 10, message: 'Message must be at least 10 characters.' },
                  })}
                  className="w-full border border-[#101D35]/20 px-4 py-3 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
                  placeholder="Write your query regarding programmes, admissions, or institutional matters..."
                />
                {errors.message && (
                  <p className="text-xs sm:text-sm text-red-700 mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 transition-colors"
              >
                Validate &amp; Preview Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
