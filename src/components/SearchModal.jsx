import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen, Bell, Building2 } from 'lucide-react';
import { PROGRAMS } from '../data/programs';
import { OFFICIAL_NOTICES } from '../data/announcements';
import { DEPARTMENTS_FACULTY } from '../data/institutionalInfo';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedPrograms = PROGRAMS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q)
  ).slice(0, q ? 6 : 4);

  const matchedNotices = OFFICIAL_NOTICES.filter(
    (n) =>
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q)
  ).slice(0, q ? 6 : 3);

  const matchedDepts = DEPARTMENTS_FACULTY.filter(
    (d) =>
      !q ||
      d.department.toLowerCase().includes(q) ||
      d.hod.toLowerCase().includes(q) ||
      d.members.some((m) => m.name.toLowerCase().includes(q))
  ).slice(0, q ? 4 : 0);

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#101D35]/75 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-20 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search IIMT programs, notices, and departments"
    >
      <div
        className="bg-[#F7F6F2] w-full max-w-2xl border border-[#101D35]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#101D35]/10">
          <Search className="w-5 h-5 text-[#183D66] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search B.Tech, MBA, MCA, notices, AICTE EOA, faculty..."
            className="w-full bg-transparent text-[#101D35] placeholder:text-[#555E6B] text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#555E6B] hover:text-[#101D35] transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {matchedPrograms.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#183D66] font-semibold mb-2.5 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#C6A46A]" />
                Academic Programmes
              </p>
              <div className="divide-y divide-[#101D35]/10 bg-white border border-[#101D35]/10">
                {matchedPrograms.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/academics/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3.5 hover:bg-[#F7F6F2] transition-colors group"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-[#101D35] group-hover:text-[#183D66]">
                        {p.name}
                      </p>
                      <p className="text-xs sm:text-sm text-[#555E6B]">
                        {p.level} · {p.duration} · Intake: {p.intake} Seats
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedNotices.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#183D66] font-semibold mb-2.5 flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#C6A46A]" />
                Notices &amp; Approvals
              </p>
              <div className="divide-y divide-[#101D35]/10 bg-white border border-[#101D35]/10">
                {matchedNotices.map((n) => (
                  <Link
                    key={n.id}
                    to="/notices"
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3.5 hover:bg-[#F7F6F2] transition-colors"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[#101D35]">{n.title}</p>
                      <p className="text-xs sm:text-sm text-[#555E6B]">
                        {n.category} · {n.date}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedDepts.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#183D66] font-semibold mb-2.5 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#C6A46A]" />
                Departments &amp; Faculty
              </p>
              <div className="divide-y divide-[#101D35]/10 bg-white border border-[#101D35]/10">
                {matchedDepts.map((d) => (
                  <Link
                    key={d.department}
                    to="/faculty"
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3.5 hover:bg-[#F7F6F2] transition-colors"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[#101D35]">{d.department}</p>
                      <p className="text-xs sm:text-sm text-[#555E6B]">HOD: {d.hod}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C6A46A] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedPrograms.length === 0 &&
            matchedNotices.length === 0 &&
            matchedDepts.length === 0 && (
              <div className="text-center py-8 bg-white border border-[#101D35]/10">
                <p className="text-base font-medium text-[#101D35]">No matching institutional records found.</p>
                <p className="text-sm text-[#555E6B] mt-1">
                  Try searching for B.Tech, MBA, MCA, AICTE, BPUT, or a department name.
                </p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
