import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Users, Building2, Award } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { PROGRAMS } from '../data/programs';
import { INSTITUTION } from '../data/institutionalInfo';

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="py-24 text-center px-4">
        <h1 className="font-serif text-3xl text-[#101D35]">Programme Not Found</h1>
        <p className="text-base text-[#555E6B] mt-2">
          The requested course page could not be located.
        </p>
        <Link
          to="/academics"
          className="inline-flex items-center gap-2 mt-6 bg-[#101D35] text-white px-6 py-3 text-xs sm:text-sm uppercase tracking-widest font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Programmes</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={`${program.level} Programme · ${program.code}`}
        title={program.name}
        subtitle={program.shortDescription}
        breadcrumb={program.shortName}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#183D66] hover:text-[#101D35] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Academic Programmes</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 8 Cols */}
            <div className="lg:col-span-8 space-y-8">
              <div className="aspect-[16/9] bg-[#101D35] overflow-hidden border border-[#101D35]/10">
                <img
                  src={program.image}
                  alt={program.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-white border border-[#101D35]/10 p-6 sm:p-10 space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">
                  Programme Overview
                </h2>
                <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
                  {program.overview}
                </p>

                <div className="pt-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mb-4">
                    Key Academic Highlights
                  </h3>
                  <ul className="space-y-3">
                    {program.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#252A32]">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#101D35]/10">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mb-2">
                    Eligibility &amp; Admission Basis
                  </h3>
                  <p className="text-sm sm:text-base text-[#555E6B] leading-relaxed">{program.eligibility}</p>
                </div>
              </div>
            </div>

            {/* Right 4 Cols Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#101D35] text-white p-6 sm:p-7 space-y-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                  Programme Fact Sheet
                </p>
                <div className="space-y-4 text-sm sm:text-base border-t border-white/10 pt-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white/65 text-xs">Duration</p>
                      <p className="font-medium">{program.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white/65 text-xs">Approved Intake</p>
                      <p className="font-medium">{program.intake} Seats</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white/65 text-xs">Department</p>
                      <p className="font-medium">{program.department}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <div>
                      <p className="text-white/65 text-xs">Head of Department</p>
                      <p className="font-medium">{program.hod}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 space-y-3 border-t border-white/10">
                  <a
                    href={INSTITUTION.portals.registration}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#C6A46A] hover:bg-[#D9BE8C] text-[#101D35] font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] py-3.5 transition-colors"
                  >
                    <span>Apply via Official Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={program.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#C6A46A] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] py-3 transition-colors"
                  >
                    <span>Official iimt.ac.in Page</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {program.secondaryImage && (
                <div className="bg-white border border-[#101D35]/10 p-3">
                  <img
                    src={program.secondaryImage}
                    alt={`${program.shortName} Laboratory`}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <p className="text-xs sm:text-sm text-[#555E6B] mt-2">
                    Departmental laboratory &amp; learning infrastructure
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
