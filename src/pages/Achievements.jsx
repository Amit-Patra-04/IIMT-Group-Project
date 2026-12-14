import { Award, Globe } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { AFFILIATIONS, MOUS, ENDOWMENT_AWARDS } from '../data/institutionalInfo';

export default function Achievements() {
  return (
    <div>
      <PageHeader
        eyebrow="Institutional Standing & Collaborations"
        title="Achievements, Affiliations & MoUs"
        subtitle="Verified national and international recognitions, UNESCO UniTwin association, academic MoUs, and student endowment awards."
        breadcrumb="Achievements"
      />

      {/* AICTE UHV Highlight */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.2em] text-[#183D66] font-semibold">
              AICTE Recognition (2025–2027)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#101D35]">
              Potential Nodal Centre for Universal Human Values (UHV)
            </h2>
            <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
              IIMT Bhubaneswar is recognized by the All India Council for Technical Education
              (AICTE) as a Potential Nodal Centre for Universal Human Values (UHV) for the period
              2025–2027, reinforcing our commitment to ethics, character development, and holistic
              living alongside technical education.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#101D35]/10 p-3">
              <img
                src="/images/achievements_iimt_bbsr.jpg"
                alt="IIMT Bhubaneswar AICTE UHV Recognition"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Memberships */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Memberships & Councils"
            title="Verified National & Global Associations"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AFFILIATIONS.map((aff) => (
              <div key={aff.id} className="bg-[#F7F6F2] border border-[#101D35]/10 p-6 space-y-4">
                <div className="aspect-[16/10] bg-white border border-[#101D35]/10 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={aff.certificate}
                    alt={aff.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                    {aff.short}
                  </p>
                  <h3 className="font-serif text-xl text-[#101D35] mt-1">{aff.title}</h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#183D66] mt-1">{aff.membership}</p>
                  <p className="text-sm text-[#555E6B] mt-2 leading-relaxed">{aff.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MoUs Table */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Academic & Global Agreements"
            title="Memoranda of Understanding (MoUs)"
            subtitle="Institutional collaborations strengthening skill development, student & faculty exchange, and joint research."
          />

          <div className="mt-8 bg-white border border-[#101D35]/10 overflow-x-auto">
            <table className="w-full text-left text-sm sm:text-base min-w-[680px]">
              <thead className="bg-[#101D35] text-white text-xs sm:text-sm uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Sl.</th>
                  <th className="px-5 py-3.5">Collaborating Institution</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Major Areas of Collaboration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101D35]/10">
                {MOUS.map((m) => (
                  <tr key={m.sl} className="hover:bg-[#F7F6F2]/60">
                    <td className="px-5 py-3.5 font-semibold text-[#C6A46A]">{m.sl}</td>
                    <td className="px-5 py-3.5 font-medium text-[#101D35]">
                      <div className="flex items-start gap-2">
                        <Globe className="w-4 h-4 text-[#183D66] shrink-0 mt-1" />
                        <span>{m.institution}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[#555E6B]">{m.type}</td>
                    <td className="px-5 py-3.5 text-[#555E6B] whitespace-nowrap">{m.date}</td>
                    <td className="px-5 py-3.5 text-[#555E6B]">{m.areas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Student Endowments */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Sponsored Academic Excellence"
            title="Endowments & Merit Awards"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENDOWMENT_AWARDS.map((aw) => (
              <div key={aw.title} className="bg-[#F7F6F2] border border-[#101D35]/10 p-6">
                <Award className="w-5 h-5 text-[#C6A46A] mb-3" />
                <p className="text-xs uppercase tracking-[0.14em] text-[#183D66] font-semibold">
                  {aw.category}
                </p>
                <h3 className="font-serif text-lg text-[#101D35] mt-1">{aw.title}</h3>
                <p className="text-sm text-[#555E6B] mt-2 leading-relaxed">{aw.criteria}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
