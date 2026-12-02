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
    <footer className="bg-[#101D35] text-[#F7F6F2] pt-20 pb-10 border-t border-[#C6A46A]/30">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Editorial Identity Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 bg-white p-2 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="IIMT Bhubaneswar Crest"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A46A] font-semibold">
                  Established {INSTITUTION.established}
                </p>
                <h2 className="font-serif text-lg sm:text-xl text-white leading-snug">
                  Interscience Institute of Management &amp; Technology
                </h2>
              </div>
            </div>

            <p className="text-xs text-white/65 leading-relaxed">{INSTITUTION.odiaName}</p>
            <p className="text-sm text-white/80 leading-relaxed">
              AICTE approved and affiliated with Biju Patnaik University of Technology (BPUT),
              Odisha. Grounded in entrepreneurship, academic excellence, and holistic student
              formation.
            </p>

            {/* Helplines */}
            <div className="bg-[#183D66]/60 border border-white/10 p-4 space-y-2">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A46A] font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Campus Support Helplines
              </p>
              {INSTITUTION.helplines.map((h) => (
                <div key={h.number} className="text-xs text-white/85">
                  <span className="font-semibold text-white">{h.number}</span> — {h.label}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-1">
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
                    className="h-9 w-9 border border-white/15 flex items-center justify-center text-white/80 hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Academic & Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-semibold font-sans">
              Institution
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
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
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-semibold font-sans">
              Regulatory &amp; Policies
            </h3>
            <ul className="space-y-2 text-xs text-white/75">
              {REGULATORY_LINKS.slice(0, 9).map((doc) => (
                <li key={doc.label}>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{doc.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-50 shrink-0" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={INSTITUTION.portals.grievance}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C6A46A] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Online Grievance Portal</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Committees & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#C6A46A] font-semibold font-sans">
                Statutory Committees
              </h3>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-white/75">
                {STATUTORY_COMMITTEES.slice(0, 7).map((c) => (
                  <a
                    key={c.label}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors truncate"
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-white/10 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A46A] shrink-0 mt-0.5" />
                <span>{INSTITUTION.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <span>+91-7381067748 / 7381067741 / 7381067752</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A46A] shrink-0" />
                <a href="mailto:info@iimt.ac.in" className="hover:text-white">
                  info@iimt.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Interscience Institute of Management &amp; Technology (IIMT),
            Bhubaneswar. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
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
