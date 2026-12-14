import { useState } from 'react';
import { Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import NewsCard from '../components/NewsCard';
import { OFFICIAL_NOTICES, NOTICE_CATEGORIES } from '../data/announcements';

export default function Notices() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = OFFICIAL_NOTICES.filter((n) => {
    const matchCat = category === 'All' || n.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div>
      <PageHeader
        eyebrow="Official Circulars & Updates"
        title="Notices & Announcements"
        subtitle="Verified office notices, AICTE Extension of Approval documents, BPUT affiliation updates, and campus event announcements."
        breadcrumb="Notices"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#101D35]/12">
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {NOTICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] border transition-colors ${
                    category === cat
                      ? 'bg-[#101D35] text-white border-[#101D35]'
                      : 'bg-white text-[#252A32] border-[#101D35]/15 hover:border-[#183D66]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#555E6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notices or approvals..."
                aria-label="Search official notices"
                className="w-full bg-white border border-[#101D35]/15 pl-10 pr-4 py-2.5 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((notice) => (
                <NewsCard key={notice.id} notice={notice} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#101D35]/10 p-12 text-center">
              <p className="font-serif text-xl text-[#101D35]">No matching notices found.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#101D35] text-white text-xs sm:text-sm uppercase tracking-widest font-semibold"
              >
                Show All Notices
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
