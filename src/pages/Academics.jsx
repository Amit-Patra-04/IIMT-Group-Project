import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import ProgramCard from '../components/ProgramCard';
import { PROGRAMS, PROGRAM_CATEGORIES } from '../data/programs';
import { CENTRES } from '../data/institutionalInfo';

export default function Academics() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = PROGRAMS.filter((p) => {
    const matchesCat = category === 'All' || p.level === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <PageHeader
        eyebrow="Academic Catalog · 2026–27"
        title="Academic Programmes"
        subtitle="AICTE-approved and BPUT-affiliated undergraduate and postgraduate programmes across Engineering, Management, and Computer Applications."
        breadcrumb="Academics"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#101D35]/12">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {PROGRAM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] border transition-colors ${
                    category === cat
                      ? 'bg-[#101D35] text-white border-[#101D35]'
                      : 'bg-white text-[#252A32] border-[#101D35]/15 hover:border-[#183D66]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#555E6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter programmes or departments..."
                aria-label="Filter academic programmes"
                className="w-full bg-white border border-[#101D35]/15 pl-10 pr-4 py-2.5 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((program) => (
                <ProgramCard key={program.slug} program={program} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#101D35]/10 p-12 text-center">
              <p className="font-serif text-xl text-[#101D35]">No programmes matched your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#101D35] text-white text-xs sm:text-sm uppercase tracking-widest font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Specialized Academic Centres */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#101D35]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Interdisciplinary Centres"
            title="Centres of Study & Institutional Initiatives"
            subtitle="Specialized academic centres hosted at IIMT Bhubaneswar for human values, governance, continuing education, and sustainability."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CENTRES.map((centre) => (
              <div
                key={centre.name}
                className="bg-[#F7F6F2] border border-[#101D35]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl text-[#101D35] leading-snug">{centre.name}</h3>
                  <p className="text-sm sm:text-[15px] text-[#555E6B] mt-2.5 leading-relaxed">{centre.focus}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#101D35]/10">
                  <a
                    href={centre.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#183D66]"
                  >
                    <span>Official Centre Page</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
