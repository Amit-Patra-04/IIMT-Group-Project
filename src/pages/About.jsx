import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import { INSTITUTION, LEADERSHIP, REGULATORY_LINKS } from '../data/institutionalInfo';

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="About The Institution · Est. 2007"
        title="Interscience Institute of Management & Technology, Bhubaneswar"
        subtitle="Over nearly two decades of academic dedication in management, computer applications, and engineering in Odisha."
        breadcrumb="About IIMT"
      />

      {/* Institutional Story */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <SectionHeading
              eyebrow="Heritage & Evolution"
              title="From a Pioneer B-School in 2007 to a Multidisciplinary Technical & Management Hub"
            />
            <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
              {INSTITUTION.aboutSummary}
            </p>
            <p className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
              Founded in 2007 with the AICTE-approved Post Graduate Diploma in Management (PGDM),
              IIMT achieved a historic milestone in 2024 upon coming under the affiliation of Biju
              Patnaik University of Technology (BPUT), Rourkela, Odisha, introducing full-time MBA
              (180 seats) and MCA (120 seats) programmes. In 2025, with AICTE approval, IIMT
              expanded into undergraduate B.Tech and postgraduate M.Tech engineering education.
            </p>
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-6">
              <Link
                to="/vision-mission"
                className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#183D66]"
              >
                <span>Read Vision &amp; Mission</span>
                <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
              </Link>
              <Link
                to="/achievements"
                className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#101D35]"
              >
                <span>View MoUs &amp; Achievements</span>
                <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <img
              src="/images/campus/campus6.jpg"
              alt="IIMT Campus Building"
              className="w-full h-64 object-cover border border-[#101D35]/10"
            />
            <img
              src="/images/campus/lib1.jpg"
              alt="IIMT Library"
              className="w-full h-64 object-cover border border-[#101D35]/10 sm:mt-6"
            />
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Institutional Leadership"
            title="Messages from Chairman, Director & Principal"
          />

          <div className="mt-12 space-y-10">
            {LEADERSHIP.map((leader) => (
              <article
                key={leader.name}
                className="bg-[#F7F6F2] border border-[#101D35]/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-3 max-w-xs mx-auto lg:mx-0 text-center lg:text-left">
                  <div className="aspect-[4/5] bg-white border border-[#101D35]/10 overflow-hidden">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold mt-4">
                    {leader.role}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#101D35] mt-1">{leader.name}</h3>
                  <p className="text-xs sm:text-sm text-[#555E6B] mt-1">{leader.credentials}</p>
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <blockquote className="font-serif text-xl sm:text-2xl text-[#101D35] italic border-l-2 border-[#C6A46A] pl-5">
                    &ldquo;{leader.excerpt}&rdquo;
                  </blockquote>
                  {leader.fullMessage.map((para, i) => (
                    <p key={i} className="text-base sm:text-[17px] text-[#555E6B] leading-relaxed">
                      {para}
                    </p>
                  ))}
                  <div className="pt-2">
                    <a
                      href={leader.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#183D66]"
                    >
                      <span>View Official Message Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Mandatory Disclosures */}
      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Governance & Transparency"
            title="Statutory Disclosures & Institutional Policies"
            subtitle="Official AICTE, BPUT, and institutional governance documents published by IIMT Bhubaneswar."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REGULATORY_LINKS.map((doc) => (
              <a
                key={doc.label}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="bg-white border border-[#101D35]/10 p-5 flex items-center justify-between gap-4 hover:border-[#183D66] transition-colors"
              >
                <span className="text-sm sm:text-base font-medium text-[#101D35]">{doc.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C6A46A] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
