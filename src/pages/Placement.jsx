import { CheckCircle2, ArrowUpRight, Briefcase } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { RECRUITERS, INTERNSHIP_PARTNERS } from '../data/institutionalInfo';

const SDP_FUNCTIONS = [
  'Career Development and Employability Training',
  'Personality Development and Soft Skills Enhancement',
  'Aptitude, Reasoning, and Communication Skills Training',
  'Internship and Industrial Exposure Programmes',
  'Industry–Institute Collaboration Activities (IIIC)',
  'Corporate Interaction Sessions and Expert Talks',
  'Entrepreneurship and Innovation Support',
  'Campus Recruitment and Placement Assistance',
  'Faculty Development and Skill Upgradation Programmes',
  'Student Mentoring and Career Guidance Services',
];

const PLACEMENT_PHOTOS = [
  '/images/placement/placement.jpg',
  '/images/placement/3.jpg',
  '/images/placement/4.jpg',
  '/images/placement/5.jpg',
  '/images/placement/6.jpg',
  '/images/placement/7.jpg',
];

export default function Placement() {
  return (
    <div>
      <PageHeader
        eyebrow="Training & Career Readiness"
        title="Self Development & Placement (SD&P) Cell"
        subtitle="Empowering students for careers, leadership, and lifelong success through structured employability training, corporate interaction, and internships."
        breadcrumb="Placement Cell"
      />

      {/* SD&P Overview & Head */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Institutional Philosophy"
              title="Beyond Degrees: Preparing Future-Ready Professionals"
              subtitle="At IIMT Bhubaneswar, true education combines academic excellence with the skills, attitude, communication clarity, and confidence required for a fulfilling career."
            />

            <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
              The Self Development &amp; Placement (SD&amp;P) Cell works alongside the Industry
              Institute Interaction Cell (IIIC) to connect students with industry practitioners,
              workshops, summer internships, paid training, industrial visits, and campus
              recruitment drives.
            </p>

            <div className="bg-white border border-[#101D35]/10 p-6 sm:p-8">
              <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#C6A46A]" />
                Major Functions of the SD&amp;P Cell
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm sm:text-[15px] text-[#252A32]">
                {SDP_FUNCTIONS.map((fn) => (
                  <li key={fn} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0 mt-1" />
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101D35] text-white p-6 sm:p-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                Professor-In-Charge (Training &amp; Placement)
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <img
                  src="/images/leadership/smita.jpg"
                  alt="Ms. Smita Ray"
                  className="h-20 w-20 object-cover border border-white/20 shrink-0"
                />
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white">Ms. Smita Ray</h3>
                  <p className="text-xs sm:text-sm text-[#C6A46A] mt-0.5">
                    Assistant Professor &amp; Head – Training &amp; Placement
                  </p>
                  <p className="text-xs text-white/75 mt-1">
                    MBA (HR) · Ph.D. in HRM (Pursuing) · BPUT Reg. ID: T240644005
                  </p>
                </div>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                With around ten years of corporate and academic experience across HR operations,
                corporate training, recruitment, and SAP HCM consulting (Orimark Technology, GLeaf
                Solutions, Magna InfoTech), Ms. Ray leads student employability mentoring and
                industry partnerships at IIMT.
              </p>
              <a
                href="https://www.iimt.ac.in/placement_cell.php"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#C6A46A] hover:text-white"
              >
                <span>Official SD&amp;P Cell Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white border border-[#101D35]/10 p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#183D66] font-semibold mb-2">
                Note on Verified Records
              </p>
              <p className="text-sm text-[#555E6B] leading-relaxed">
                In accordance with institutional transparency, only verified corporate recruiters,
                internship partners, and training activities published by IIMT Bhubaneswar are
                presented below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Recruiters & Internship Partners */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Corporate Association"
              title="Our Verified Recruiters"
              subtitle="Organizations associated with IIMT Bhubaneswar campus recruitment and corporate interaction drives."
            />
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {RECRUITERS.map((r) => (
                <div
                  key={r.name}
                  className="bg-white border border-[#101D35]/10 p-5 flex flex-col items-center justify-center gap-3 h-32 hover:border-[#183D66]/40 transition-colors"
                >
                  <img
                    src={r.logo}
                    alt={r.name}
                    loading="lazy"
                    className="max-h-12 max-w-full object-contain"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[#555E6B] text-center">
                    {r.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Summer Internships & Paid Training"
              title="Internship & Training Partners"
              subtitle="Industry organizations facilitating summer internships and practical exposure for IIMT students."
            />
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INTERNSHIP_PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className="bg-[#F7F6F2] border border-[#101D35]/10 p-5 flex flex-col items-center justify-center gap-3 h-32"
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    loading="lazy"
                    className="max-h-12 max-w-full object-contain"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[#101D35] text-center">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Placement Activity Photos */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Campus Drives & Workshops"
            title="SD&P Cell Activities"
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLACEMENT_PHOTOS.map((src, idx) => (
              <div key={src} className="aspect-[16/10] bg-[#101D35] overflow-hidden border border-[#101D35]/10">
                <img
                  src={src}
                  alt={`IIMT Placement Activity ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
