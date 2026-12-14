import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone, FileText, Award, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { PROGRAMS } from '../data/programs';
import { INSTITUTION, ENDOWMENT_AWARDS } from '../data/institutionalInfo';

export default function Admissions() {
  return (
    <div>
      <PageHeader
        eyebrow="Admissions · Academic Year 2026–27"
        title="Admissions & Academic Intake"
        subtitle="Applications are open for B.Tech, M.Tech (AI & ML), MBA, and MCA programmes affiliated with BPUT Odisha and approved by AICTE."
        breadcrumb="Admissions"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <SectionHeading
                eyebrow="Approved Seat Matrix"
                title="Programmes & Intake Capacity (2026–27)"
                subtitle="All degree programmes are governed by BPUT Odisha & AICTE admission norms."
              />

              <div className="mt-8 bg-white border border-[#101D35]/10 overflow-x-auto">
                <table className="w-full text-left text-sm sm:text-base min-w-[600px]">
                  <thead className="bg-[#101D35] text-white text-xs sm:text-sm uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-3.5">Programme</th>
                      <th className="px-5 py-3.5">Level</th>
                      <th className="px-5 py-3.5">Duration</th>
                      <th className="px-5 py-3.5">Approved Intake</th>
                      <th className="px-5 py-3.5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101D35]/10">
                    {PROGRAMS.map((p) => (
                      <tr key={p.slug} className="hover:bg-[#F7F6F2]/70">
                        <td className="px-5 py-3.5 font-medium text-[#101D35]">{p.name}</td>
                        <td className="px-5 py-3.5 text-[#555E6B]">{p.level}</td>
                        <td className="px-5 py-3.5 text-[#555E6B]">{p.duration}</td>
                        <td className="px-5 py-3.5 font-semibold text-[#183D66]">{p.intake} Seats</td>
                        <td className="px-5 py-3.5">
                          <Link
                            to={`/academics/${p.slug}`}
                            className="text-xs sm:text-sm font-semibold text-[#183D66] hover:underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Scholarships & Endowments */}
            <div>
              <SectionHeading
                eyebrow="Merit Recognition & Financial Support"
                title="Scholarships, Fellowships & Endowment Awards"
                subtitle="IIMT supports meritorious and deserving students through institutional scholarships, government portals, and sponsored endowment awards."
              />

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {ENDOWMENT_AWARDS.map((aw) => (
                  <div key={aw.title} className="bg-white border border-[#101D35]/10 p-6">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A46A] font-semibold mb-2">
                      <Award className="w-4 h-4" />
                      <span>{aw.category}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#101D35]">{aw.title}</h3>
                    <p className="text-sm text-[#555E6B] mt-2 leading-relaxed">{aw.criteria}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Admissions Helpdesk Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#101D35] text-white p-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                Apply Online
              </p>
              <h3 className="font-serif text-2xl text-white">Admission Registration 2026–27</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Complete your admission inquiry or registration directly on the official IIMT /
                Interscience registration portal.
              </p>
              <a
                href={INSTITUTION.portals.registration}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C6A46A] hover:bg-[#D9BE8C] text-[#101D35] font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] py-3.5 transition-colors"
              >
                <span>Open Official Registration</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="pt-5 border-t border-white/10 space-y-3 text-sm">
                <p className="text-[#C6A46A] uppercase tracking-wider font-semibold text-xs">
                  Admissions Helpline
                </p>
                <p className="flex items-center gap-2 text-white/95">
                  <Phone className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  <span>+91-7381067748 / 7381067752</span>
                </p>
                <p className="text-white/80 break-all">Email: admission@iimt.ac.in / info@iimt.ac.in</p>
              </div>
            </div>

            <div className="bg-white border border-[#101D35]/10 p-6 space-y-3">
              <h4 className="font-serif text-xl text-[#101D35] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C6A46A]" />
                Official Admission Documents
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Govt. Approved Fee Structure (PDF)', url: 'https://www.iimt.ac.in/pdf/IIMT_Fee_Structure.pdf' },
                  { label: 'IIMT Information Brochure (PDF)', url: 'https://www.iimt.ac.in/pdf/InformationBrochure.pdf' },
                  { label: 'AICTE EOA Report 2026–27 (PDF)', url: 'https://www.iimt.ac.in/pdf/IIMT_EOA_Report_2026-27.PDF' },
                  { label: 'Odisha State Scholarship Portal', url: 'https://scholarship.odisha.gov.in/' },
                  { label: 'AICTE Scholarship Schemes', url: 'https://www.aicte.gov.in/bureaus/rifd/Scholarship-Schemes' },
                ].map((doc) => (
                  <li key={doc.label}>
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-2 text-[#183D66] hover:underline py-1"
                    >
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0" />
                        {doc.label}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
