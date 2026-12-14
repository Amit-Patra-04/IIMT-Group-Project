import { useState } from 'react';
import { Search, User, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { DEPARTMENTS_FACULTY } from '../data/institutionalInfo';

export default function Faculty() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [query, setQuery] = useState('');

  const deptNames = ['All', ...DEPARTMENTS_FACULTY.map((d) => d.department)];

  const filteredDepts = DEPARTMENTS_FACULTY.filter(
    (d) => selectedDept === 'All' || d.department === selectedDept
  )
    .map((d) => {
      const q = query.trim().toLowerCase();
      if (!q) return d;
      const members = d.members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.designation.toLowerCase().includes(q) ||
          d.department.toLowerCase().includes(q)
      );
      return { ...d, members };
    })
    .filter((d) => d.members.length > 0);

  return (
    <div>
      <PageHeader
        eyebrow="Academic Departments & Scholars"
        title="Faculty & Departments"
        subtitle="Core faculty directory across Computer Science, AI & ML, Cyber Security, Electrical, Mechanical, Civil, Basic Sciences, MBA, and MCA departments."
        breadcrumb="Faculty & Departments"
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#101D35]/12">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
              <label htmlFor="dept-filter" className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#183D66] shrink-0">
                Department:
              </label>
              <select
                id="dept-filter"
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full sm:w-auto bg-white border border-[#101D35]/15 px-4 py-2.5 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
              >
                {deptNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#555E6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search faculty name or role..."
                aria-label="Search faculty directory"
                className="w-full bg-white border border-[#101D35]/15 pl-10 pr-4 py-2.5 text-sm sm:text-base text-[#101D35] focus:outline-none focus:border-[#183D66]"
              />
            </div>
          </div>

          <div className="space-y-12">
            {filteredDepts.map((dept) => (
              <div key={dept.department} className="bg-white border border-[#101D35]/10 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#101D35]/10 text-center sm:text-left">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#101D35]">{dept.department}</h2>
                    <p className="text-sm text-[#183D66] font-semibold mt-1">
                      Head of Department: {dept.hod}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm text-[#555E6B] bg-[#F7F6F2] px-3 py-1 border border-[#101D35]/10 self-center sm:self-start">
                    {dept.members.length} Faculty Listed
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {dept.members.map((m) => (
                    <div
                      key={m.name}
                      className="bg-[#F7F6F2] border border-[#101D35]/10 p-4 sm:p-5 flex items-center gap-4"
                    >
                      {m.image ? (
                        <img
                          src={m.image}
                          alt={m.name}
                          loading="lazy"
                          className="h-16 w-16 object-cover border border-[#101D35]/15 shrink-0 bg-white"
                        />
                      ) : (
                        <div className="h-16 w-16 bg-[#101D35]/10 text-[#183D66] flex items-center justify-center shrink-0">
                          <User className="w-6 h-6" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-serif text-lg text-[#101D35] font-medium">
                          {m.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#555E6B] mt-0.5 leading-snug">
                          {m.designation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white border border-[#101D35]/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#555E6B]">
              For full BPUT registration IDs, Visiting Professors, and Global Academic Mentors,
              visit the official faculty &amp; mentor directory on iimt.ac.in.
            </p>
            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href="https://www.iimt.ac.in/faculty.php"
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#183D66]"
              >
                <span>Core Faculty</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.iimt.ac.in/vfaculty.php"
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#183D66]"
              >
                <span>Visiting Faculty</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.iimt.ac.in/mentors-list.php"
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#183D66]"
              >
                <span>Global Mentors</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
