import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ShieldCheck,
  Facebook,
  Linkedin,
  Youtube,
  Instagram,
  Twitter,
} from 'lucide-react';
import { INSTITUTION, REGULATORY_LINKS, STATUTORY_COMMITTEES } from '../data/institutionalInfo';

export default function Footer() {
  return (
    <footer className="bg-[#101D35] text-[#F7F6F2] pt-16 sm:pt-20 pb-10 border-t border-[#C6A46A]/30">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Responsive Multi-Column Grid: 1 col mobile, 2 cols tablet, 12 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-white/10 text-center md:text-left">
          {/* Brand, Helplines & Socials */}
          <div className="md:col-span-2 xl:col-span-4 space-y-5">
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <div className="h-14 w-14 sm:h-16 sm:w-16 bg-white p-2 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="IIMT Bhubaneswar Crest"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-semibold">
                  Established {INSTITUTION.established}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl text-white leading-snug">
                  Interscience Institute of Management &amp; Technology
                </h2>
              </div>
            </div>

            <p className="text-sm text-white/70 leading-relaxed">{INSTITUTION.odiaName}</p>
            <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-xl mx-auto md:mx-0">
              AICTE approved and affiliated with Biju Patnaik University of Technology (BPUT),
              Odisha. Grounded in entrepreneurship, academic excellence, and holistic student
              formation.
            </p>

            {/* Helplines */}
            <div className="bg-[#183D66]/60 border border-white/15 p-4 sm:p-5 space-y-2.5 text-left">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Campus Support Helplines
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
                {INSTITUTION.helplines.map((h) => (
                  <div key={h.number} className="text-sm text-white/90 leading-snug">
                    <span className="font-semibold text-white">{h.number}</span> — {h.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              {[
                { icon: Facebook, href: INSTITUTION.socials.facebook, label: 'Facebook' },
                { icon: Twitter, href: INSTITUTION.socials.twitter, label: 'Twitter' },
                { icon: Linkedin, href: INSTITUTION.socials.linkedin, label: 'LinkedIn' },
                { icon: Youtube, href: INSTITUTION.socials.youtube, label: 'YouTube' },
                { icon: Instagram, href: INSTITUTION.socials.instagram, label: 'Instagram' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="h-10 w-10 border border-white/20 flex items-center justify-center text-white/85 hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Academic & Quick Navigation */}
          <div className="md:col-span-1 xl:col-span-2 space-y-4">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#C6A46A] font-semibold font-sans">
              Institution
            </h3>
            <ul className="space-y-3 text-sm sm:text-[15px] text-white/80">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About IIMT
                </Link>
              </li>
              <li>
                <Link to="/vision-mission" className="hover:text-white transition-colors">
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-white transition-colors">
                  Academic Programmes
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors">
                  Faculty &amp; Departments
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors">
                  Admissions 2026–27
                </Link>
              </li>
              <li>
                <Link to="/placement" className="hover:text-white transition-colors">
                  SD&amp;P Placement Cell
                </Link>
              </li>
              <li>
                <Link to="/campus-life" className="hover:text-white transition-colors">
                  Campus Life &amp; Facilities
                </Link>
              </li>
              <li>
                <Link to="/project-simulation" className="hover:text-[#C6A46A] transition-colors">
                  Group Project Simulation
                </Link>
              </li>
            </ul>
          </div>

          {/* Regulatory & Disclosures */}
          <div className="md:col-span-1 xl:col-span-3 space-y-4">
            <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#C6A46A] font-semibold font-sans">
              Regulatory &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {REGULATORY_LINKS.slice(0, 9).map((doc) => (
                <li key={doc.label}>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors inline-flex items-start gap-1.5 leading-snug"
                  >
                    <span>{doc.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0 mt-1" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={INSTITUTION.portals.grievance}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C6A46A] hover:underline inline-flex items-center gap-1.5 font-medium"
                >
                  <span>Online Grievance Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Committees & Contact */}
          <div className="md:col-span-2 xl:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#C6A46A] font-semibold font-sans">
                Statutory Committees
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5 text-sm text-white/80">
                {STATUTORY_COMMITTEES.slice(0, 7).map((c) => (
                  <a
                    key={c.label}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors leading-snug"
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-sm text-white/85">
              <div className="flex items-start justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                <span className="leading-relaxed">{INSTITUTION.address}</span>
              </div>
              <div className="flex items-start justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                <span>+91-7381067748 / 7381067741 / 7381067752</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <a href="mailto:info@iimt.ac.in" className="hover:text-white break-all">
                  info@iimt.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-white/70 text-center lg:text-left">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} Interscience Institute of Management &amp; Technology (IIMT),
            Bhubaneswar. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-6 gap-y-2">
            <a
              href="https://www.aicte.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              AICTE
            </a>
            <a
              href="https://www.bput.ac.in/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              BPUT Odisha
            </a>
            <a
              href="https://nad.digilocker.gov.in/dashboard"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              National Academic Depository
            </a>
            <a
              href="https://www.iimt.ac.in/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Official Portal (iimt.ac.in)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
