import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck,
  GraduationCap,
  Shield,
  Bell,
  MessageSquare,
  CalendarDays,
  Send,
  Filter,
  Building2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Layers,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const CONCEPT_MODULES = [
  { num: '01', title: 'Student Communication Portal', desc: 'Single interface for notices, timetables, faculty advisories, and query tracking.' },
  { num: '02', title: 'Faculty Communication Portal', desc: 'Department-level circulars, course announcements, and direct student responses.' },
  { num: '03', title: 'Administration Dashboard', desc: 'Centralized oversight for institutional notices, approvals, and departmental routing.' },
  { num: '04', title: 'Digital Notice Board', desc: 'Categorized, searchable official circulars replacing fragmented paper postings.' },
  { num: '05', title: 'Academic Announcements', desc: 'Structured updates on BPUT syllabi, lab schedules, seminars, and lecture notes.' },
  { num: '06', title: 'Event Notifications', desc: 'Timely alerts for workshops, hackathons, cultural programmes, and SD&P drives.' },
  { num: '07', title: 'Student Feedback & Queries', desc: 'Tracked academic and administrative query routing with transparent status updates.' },
  { num: '08', title: 'Department-Wise Communication', desc: 'Targeted messaging scoped to CSE, AI & ML, Cyber Security, Civil, EE, ME, MBA, and MCA.' },
  { num: '09', title: 'Important Institutional Updates', desc: 'Priority broadcast lane for statutory circulars, scholarships, and emergency helplines.' },
];

const INITIAL_NOTICES = [
  {
    id: 'sim-1',
    title: 'Sample Circular: B.Tech. & MCA Odd Semester Internal Assessment Schedule',
    category: 'Examinations',
    department: 'All Engineering & MCA',
    date: 'Demo · 14 Oct',
    priority: 'High',
    author: 'Academic Office (Sample)',
  },
  {
    id: 'sim-2',
    title: 'Sample Update: Workshop on Technical Communication & Aptitude Readiness',
    category: 'Placement',
    department: 'SD&P Cell',
    date: 'Demo · 18 Oct',
    priority: 'Standard',
    author: 'Training & Placement (Sample)',
  },
  {
    id: 'sim-3',
    title: 'Sample Event: Inter-Departmental Paper Presentation & Innovation Forum',
    category: 'Events',
    department: 'CSE & MBA',
    date: 'Demo · 22 Oct',
    priority: 'Standard',
    author: 'IIC Student Chapter (Sample)',
  },
  {
    id: 'sim-4',
    title: 'Sample Notice: Library Book Bank Renewal & Digital Journal Orientation',
    category: 'Academic',
    department: 'Learning Resource Centre',
    date: 'Demo · 24 Oct',
    priority: 'Standard',
    author: 'Central Library (Sample)',
  },
  {
    id: 'sim-5',
    title: 'Sample Circular: Updated Bus Route Timing for Kantabada Campus Shuttle',
    category: 'Administration',
    department: 'Transport & Campus Admin',
    date: 'Demo · 26 Oct',
    priority: 'High',
    author: 'Administration Office (Sample)',
  },
];

const INITIAL_QUERIES = [
  {
    id: 'Q-104',
    student: 'Demo Student (B.Tech. CSE, Sem V)',
    subject: 'Clarification on Mini-Project Synopsis Format',
    department: 'Dept. of CSE',
    status: 'Responded',
  },
  {
    id: 'Q-105',
    student: 'Demo Student (MBA, Sem III)',
    subject: 'Internship NOC Letter Request for SD&P Verification',
    department: 'SD&P Cell',
    status: 'Under Review',
  },
];

const DEPARTMENT_METRICS = [
  { dept: 'CSE & Specializations', notices: 8, openQueries: 2, sync: 'Active' },
  { dept: 'MBA (Business Admin.)', notices: 6, openQueries: 1, sync: 'Active' },
  { dept: 'MCA (Computer App.)', notices: 5, openQueries: 1, sync: 'Active' },
  { dept: 'Civil / EE / Mechanical', notices: 7, openQueries: 2, sync: 'Active' },
];

export default function ProjectSimulation({ embedded = false }) {
  const [role, setRole] = useState('student');
  const [noticeCategory, setNoticeCategory] = useState('All');
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [queries, setQueries] = useState(INITIAL_QUERIES);

  const [querySubject, setQuerySubject] = useState('');
  const [queryDept, setQueryDept] = useState('Dept. of CSE');
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeCat, setNewNoticeCat] = useState('Academic');
  const [demoFeedback, setDemoFeedback] = useState('');

  const filteredNotices =
    noticeCategory === 'All'
      ? notices
      : notices.filter((n) => n.category === noticeCategory);

  const handleQuerySubmit = (e) => {
    e.preventDefault();
    if (!querySubject.trim()) return;
    const next = {
      id: `Q-${106 + queries.length}`,
      student: 'Demo Student (Prototype User)',
      subject: querySubject.trim(),
      department: queryDept,
      status: 'Logged (Demo)',
    };
    setQueries([next, ...queries]);
    setQuerySubject('');
    setDemoFeedback('Sample query logged in the local prototype session.');
    setTimeout(() => setDemoFeedback(''), 3500);
  };

  const handleNoticePublish = (e) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    const created = {
      id: `sim-${Date.now()}`,
      title: `Sample Circular: ${newNoticeTitle.trim()}`,
      category: newNoticeCat,
      department: role === 'faculty' ? 'Departmental Circular (Demo)' : 'Central Administration (Demo)',
      date: 'Demo · Today',
      priority: 'High',
      author: role === 'faculty' ? 'Faculty Member (Sample)' : 'Administrator (Sample)',
    };
    setNotices([created, ...notices]);
    setNewNoticeTitle('');
    setDemoFeedback('Sample announcement added to the interactive prototype notice board.');
    setTimeout(() => setDemoFeedback(''), 3500);
  };

  return (
    <section
      id="group-project-simulation"
      className="py-16 sm:py-24 bg-[#EFECE4] border-y border-[#101D35]/12"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header & Clear Prototype Label */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#101D35]/12 text-center lg:text-left">
          <div className="max-w-3xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 bg-[#101D35] text-[#C6A46A] px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] font-semibold mb-4">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Academic Prototype · Demonstration Data Only</span>
            </div>
            <SectionHeading
              eyebrow="Group Project Simulation"
              title="Developing a Digital Campus Communication System to Improve Communication Between Students, Faculty, and Administration"
              subtitle="An interactive academic group project concept demonstrating how a unified institutional portal can streamline academic notices, department updates, event alerts, and student query resolution. All records shown below are sample demonstration data and do not represent a live deployed IIMT service."
            />
          </div>

          {embedded && (
            <Link
              to="/project-simulation"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#183D66] hover:bg-[#101D35] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors self-center lg:self-auto"
            >
              <span>Open Full Simulation Page</span>
              <ArrowRight className="w-4 h-4 text-[#C6A46A]" />
            </Link>
          )}
        </div>

        {/* Main Concept: 9 Core Modules */}
        <div className="mt-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#183D66] font-semibold mb-5 text-center lg:text-left">
            Proposed System Architecture — 9 Core Modules
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONCEPT_MODULES.map((m) => (
              <div
                key={m.num}
                className="bg-white border border-[#101D35]/10 p-5 sm:p-6 flex items-start gap-4"
              >
                <span className="font-serif text-2xl text-[#C6A46A] font-semibold shrink-0">
                  {m.num}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-[#101D35] font-medium">{m.title}</h3>
                  <p className="text-sm text-[#555E6B] mt-1.5 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Role-Based Dashboard Preview */}
        <div className="mt-14 bg-white border border-[#101D35]/15 shadow-lg overflow-hidden">
          {/* Top Simulation Toolbar */}
          <div className="bg-[#101D35] text-white px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-center lg:text-left">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                Interactive Conceptual Preview (Demonstration Data)
              </p>
              <h3 className="font-serif text-xl sm:text-2xl text-white mt-0.5">
                Select User Role to Preview Interface
              </h3>
            </div>

            <div className="flex flex-wrap sm:inline-flex bg-white/10 p-1 gap-1 w-full lg:w-auto" role="tablist">
              {[
                { id: 'student', label: 'Student', icon: GraduationCap },
                { id: 'faculty', label: 'Faculty', icon: UserCheck },
                { id: 'admin', label: 'Administrator', icon: Shield },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = role === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRole(tab.id)}
                    className={`flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? 'bg-[#C6A46A] text-[#101D35]'
                        : 'text-white/85 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {demoFeedback && (
            <div className="bg-[#183D66] text-white px-6 py-3 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C6A46A] shrink-0" />
              <span>{demoFeedback}</span>
            </div>
          )}

          {/* Role-Specific Dashboard Body */}
          <div className="p-5 sm:p-8 grid grid-cols-1 xl:grid-cols-12 gap-8">
            {/* Left 7 cols: Role Workspace */}
            <div className="xl:col-span-7 space-y-6">
              {role === 'student' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Unread Notices (Demo)
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">{notices.length}</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Upcoming Events (Demo)
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">3</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Active Queries (Demo)
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">{queries.length}</p>
                    </div>
                  </div>

                  {/* Faculty Messages & Upcoming Events */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="border border-[#101D35]/10 p-5">
                      <h4 className="font-serif text-lg text-[#101D35] flex items-center gap-2 mb-3">
                        <MessageSquare className="w-4 h-4 text-[#C6A46A]" />
                        Sample Faculty Messages
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="pb-3 border-b border-[#101D35]/10">
                          <p className="font-semibold text-[#101D35]">
                            Dr. Faculty Advisor (Sample)
                          </p>
                          <p className="text-[#555E6B] mt-0.5 leading-relaxed">
                            &ldquo;Please submit your lab record index prior to Friday&apos;s evaluation.&rdquo;
                          </p>
                        </li>
                        <li>
                          <p className="font-semibold text-[#101D35]">SD&amp;P Coordinator (Sample)</p>
                          <p className="text-[#555E6B] mt-0.5 leading-relaxed">
                            &ldquo;Aptitude practice test slot assigned for Batch A at 2:30 PM.&rdquo;
                          </p>
                        </li>
                      </ul>
                    </div>

                    <div className="border border-[#101D35]/10 p-5">
                      <h4 className="font-serif text-lg text-[#101D35] flex items-center gap-2 mb-3">
                        <CalendarDays className="w-4 h-4 text-[#C6A46A]" />
                        Sample Upcoming Events
                      </h4>
                      <ul className="space-y-3 text-sm">
                        <li className="pb-3 border-b border-[#101D35]/10">
                          <p className="font-semibold text-[#101D35]">Technical Seminar Series</p>
                          <p className="text-[#555E6B]">18 Oct · Auditorium (Sample Entry)</p>
                        </li>
                        <li>
                          <p className="font-semibold text-[#101D35]">IIC Ideation Workshop</p>
                          <p className="text-[#555E6B]">22 Oct · Seminar Hall (Sample Entry)</p>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Student Query Submission Prototype */}
                  <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-5">
                    <h4 className="font-serif text-lg text-[#101D35] mb-3">
                      Student Queries &amp; Feedback (Prototype Form)
                    </h4>
                    <form onSubmit={handleQuerySubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <select
                        value={queryDept}
                        onChange={(e) => setQueryDept(e.target.value)}
                        aria-label="Select target department"
                        className="sm:col-span-4 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      >
                        <option>Dept. of CSE</option>
                        <option>Dept. of MBA</option>
                        <option>Dept. of MCA</option>
                        <option>SD&amp;P Cell</option>
                        <option>Examination Cell</option>
                      </select>
                      <input
                        type="text"
                        value={querySubject}
                        onChange={(e) => setQuerySubject(e.target.value)}
                        placeholder="Enter sample student query..."
                        className="sm:col-span-6 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-3 py-2.5 inline-flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                      </button>
                    </form>

                    <div className="mt-4 space-y-2.5">
                      {queries.map((q) => (
                        <div
                          key={q.id}
                          className="bg-white border border-[#101D35]/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-[#183D66] mr-2">{q.id}</span>
                            <span className="text-[#101D35] font-medium">{q.subject}</span>
                            <span className="text-[#555E6B] ml-2">({q.department})</span>
                          </div>
                          <span className="px-2.5 py-1 bg-[#EFECE4] text-[#101D35] text-xs font-semibold uppercase self-start sm:self-auto shrink-0">
                            {q.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {role === 'faculty' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Dept. Announcements
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">12 (Demo)</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Student Queries
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">{queries.length} Open</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Academic Updates
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">Synced</p>
                    </div>
                  </div>

                  <div className="border border-[#101D35]/10 p-5">
                    <h4 className="font-serif text-lg text-[#101D35] mb-3">
                      Student Communication Queue (Sample Faculty View)
                    </h4>
                    <div className="space-y-3">
                      {queries.map((q) => (
                        <div
                          key={q.id}
                          className="p-4 bg-[#F7F6F2] border border-[#101D35]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                        >
                          <div>
                            <p className="font-semibold text-[#101D35]">
                              {q.id}: {q.subject}
                            </p>
                            <p className="text-[#555E6B]">
                              {q.student} · Routed to {q.department}
                            </p>
                          </div>
                          <span className="text-xs uppercase tracking-wider font-semibold text-[#183D66] bg-white px-3 py-1 border border-[#101D35]/10 self-start">
                            {q.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-5">
                    <h4 className="font-serif text-lg text-[#101D35] mb-3">
                      Post Sample Departmental Announcement
                    </h4>
                    <form onSubmit={handleNoticePublish} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <select
                        value={newNoticeCat}
                        onChange={(e) => setNewNoticeCat(e.target.value)}
                        aria-label="Select notice category"
                        className="sm:col-span-4 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      >
                        <option>Academic</option>
                        <option>Examinations</option>
                        <option>Events</option>
                      </select>
                      <input
                        type="text"
                        value={newNoticeTitle}
                        onChange={(e) => setNewNoticeTitle(e.target.value)}
                        placeholder="Draft sample departmental notice..."
                        className="sm:col-span-6 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 bg-[#183D66] hover:bg-[#101D35] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-3 py-2.5"
                      >
                        Post
                      </button>
                    </form>
                  </div>
                </>
              )}

              {role === 'admin' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Active Channels
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">9 Depts</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Published Circulars
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#101D35] mt-1">{notices.length}</p>
                    </div>
                    <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-4">
                      <p className="text-xs uppercase tracking-[0.14em] text-[#555E6B]">
                        Broadcast Health
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-[#183D66] mt-1">Ready</p>
                    </div>
                  </div>

                  {/* Department-wise Updates Table */}
                  <div className="border border-[#101D35]/10 overflow-x-auto">
                    <div className="px-5 py-3.5 bg-[#F7F6F2] border-b border-[#101D35]/10 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#183D66]" />
                      <h4 className="font-serif text-lg text-[#101D35]">
                        Department-Wise Communication Overview (Sample Data)
                      </h4>
                    </div>
                    <table className="w-full text-left text-sm min-w-[480px]">
                      <thead className="bg-white border-b border-[#101D35]/10 text-[#555E6B] text-xs uppercase tracking-wider">
                        <tr>
                          <th className="px-4 py-3">Department / Unit</th>
                          <th className="px-4 py-3">Sample Notices</th>
                          <th className="px-4 py-3">Open Queries</th>
                          <th className="px-4 py-3">Channel Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#101D35]/10">
                        {DEPARTMENT_METRICS.map((row) => (
                          <tr key={row.dept}>
                            <td className="px-4 py-3 font-medium text-[#101D35]">{row.dept}</td>
                            <td className="px-4 py-3 text-[#555E6B]">{row.notices}</td>
                            <td className="px-4 py-3 text-[#555E6B]">{row.openQueries}</td>
                            <td className="px-4 py-3">
                              <span className="px-2.5 py-0.5 bg-[#EFECE4] text-[#183D66] text-xs font-semibold">
                                {row.sync}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Admin Notice Management */}
                  <div className="bg-[#F7F6F2] border border-[#101D35]/10 p-5">
                    <h4 className="font-serif text-lg text-[#101D35] mb-3">
                      Institutional Notice Management (Prototype Publisher)
                    </h4>
                    <form onSubmit={handleNoticePublish} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <select
                        value={newNoticeCat}
                        onChange={(e) => setNewNoticeCat(e.target.value)}
                        aria-label="Select notice category"
                        className="sm:col-span-4 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      >
                        <option>Administration</option>
                        <option>Academic</option>
                        <option>Examinations</option>
                        <option>Events</option>
                        <option>Placement</option>
                      </select>
                      <input
                        type="text"
                        value={newNoticeTitle}
                        onChange={(e) => setNewNoticeTitle(e.target.value)}
                        placeholder="Publish sample institutional circular..."
                        className="sm:col-span-6 bg-white border border-[#101D35]/15 px-3 py-2.5 text-sm text-[#101D35]"
                      />
                      <button
                        type="submit"
                        className="sm:col-span-2 bg-[#101D35] hover:bg-[#183D66] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-3 py-2.5"
                      >
                        Publish
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>

            {/* Right 5 cols: Interactive Digital Notice Board */}
            <div className="xl:col-span-5 bg-[#F7F6F2] border border-[#101D35]/12 p-5 sm:p-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4 className="font-serif text-xl text-[#101D35] flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#C6A46A]" />
                  Digital Notice Board
                </h4>
                <span className="text-xs uppercase tracking-wider bg-white border border-[#101D35]/15 px-2.5 py-0.5 text-[#555E6B]">
                  Sample Feed
                </span>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-4">
                <Filter className="w-4 h-4 text-[#555E6B] mr-0.5" />
                {['All', 'Academic', 'Examinations', 'Events', 'Placement', 'Administration'].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNoticeCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors border ${
                        noticeCategory === cat
                          ? 'bg-[#101D35] text-white border-[#101D35]'
                          : 'bg-white text-[#252A32] border-[#101D35]/15 hover:border-[#183D66]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto max-h-[420px] pr-1">
                {filteredNotices.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#101D35]/10 p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-wider">
                      <span className="text-[#183D66] font-semibold">{item.category}</span>
                      <span className="text-[#555E6B]">{item.date}</span>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[#101D35] leading-snug">{item.title}</p>
                    <p className="text-xs sm:text-sm text-[#555E6B]">
                      {item.department} · {item.author}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#101D35]/10 flex items-start gap-2.5 text-xs sm:text-sm text-[#555E6B]">
                <AlertCircle className="w-4 h-4 text-[#183D66] shrink-0 mt-0.5" />
                <span>
                  Prototype notice: Interactive posts remain in your browser session only. For
                  official IIMT notices, visit the{' '}
                  <Link to="/notices" className="text-[#183D66] font-semibold underline">
                    Official Notices
                  </Link>{' '}
                  page.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
