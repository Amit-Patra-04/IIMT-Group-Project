import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X, ArrowUpRight } from 'lucide-react';
import AnnouncementBar from './AnnouncementBar';
import SearchModal from './SearchModal';
import { INSTITUTION } from '../data/institutionalInfo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'About IIMT', to: '/about' },
      { label: 'Vision & Mission', to: '/vision-mission' },
      { label: 'Institutional Achievements', to: '/achievements' },
      { label: 'Faculty & Departments', to: '/faculty' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'All Academic Programmes', to: '/academics' },
      { label: 'B.Tech. CSE & Specializations', to: '/academics/btech-cse' },
      { label: 'M.Tech. CSE (AI & ML)', to: '/academics/mtech-cse' },
      { label: 'MBA (Management)', to: '/academics/mba' },
      { label: 'MCA (Computer Applications)', to: '/academics/mca' },
      { label: 'Group Project Simulation', to: '/project-simulation' },
    ],
  },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'Placement', to: '/placement' },
  { label: 'Notices', to: '/notices' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <AnnouncementBar />

        <nav
          aria-label="Primary Navigation"
          className={`transition-all duration-300 border-b ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-[#101D35]/10 shadow-sm'
              : 'bg-[#F7F6F2]/95 backdrop-blur-sm border-[#101D35]/10'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
            {/* Institutional Brand */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <div className="h-12 w-12 bg-white border border-[#101D35]/10 p-1.5 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="IIMT Bhubaneswar Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#101D35]">
                    IIMT
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold border-l border-[#101D35]/20 pl-2">
                    Estd. {INSTITUTION.established}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#555E6B] font-medium max-w-[200px] sm:max-w-none truncate">
                  Interscience Institute of Management &amp; Technology
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                if (item.children) {
                  const isOpen = openDropdown === item.label;
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `px-3 py-2 text-[13px] font-medium inline-flex items-center gap-1 transition-colors ${
                            isActive
                              ? 'text-[#183D66] font-semibold'
                              : 'text-[#252A32] hover:text-[#183D66]'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </NavLink>

                      <div
                        className={`absolute left-0 top-full pt-2 w-64 transition-all duration-200 ${
                          isOpen
                            ? 'opacity-100 translate-y-0 pointer-events-auto'
                            : 'opacity-0 translate-y-1 pointer-events-none'
                        }`}
                      >
                        <div className="bg-white border border-[#101D35]/12 shadow-xl py-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              className="block px-4 py-2.5 text-[13px] text-[#252A32] hover:bg-[#F7F6F2] hover:text-[#183D66] transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `px-3 py-2 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'text-[#183D66] font-semibold border-b-2 border-[#C6A46A]'
                          : 'text-[#252A32] hover:text-[#183D66]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#101D35] hover:bg-[#101D35]/5 transition-colors"
                aria-label="Search programmes and notices"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                to="/project-simulation"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#183D66]/25 text-[#183D66] hover:bg-[#183D66] hover:text-white transition-colors"
              >
                <span>Project Demo</span>
              </Link>

              <a
                href={INSTITUTION.portals.registration}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#101D35] hover:bg-[#183D66] text-white text-xs font-semibold tracking-wider uppercase px-4 py-2.5 transition-colors"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A46A]" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="xl:hidden p-2 text-[#101D35] border border-[#101D35]/15"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <div
          className={`xl:hidden fixed inset-x-0 top-[113px] bottom-0 bg-[#F7F6F2] z-40 overflow-y-auto transition-all duration-300 border-t border-[#101D35]/10 ${
            mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="p-6 space-y-2">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="border-b border-[#101D35]/10 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="w-full flex items-center justify-between py-3 text-base font-serif font-medium text-[#101D35]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-4 pb-2 space-y-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className="block py-1.5 text-sm text-[#555E6B] hover:text-[#183D66]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block py-3 text-base font-serif font-medium text-[#101D35] border-b border-[#101D35]/10"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 space-y-3">
              <Link
                to="/project-simulation"
                className="block w-full text-center py-3 border border-[#183D66] text-[#183D66] text-xs font-semibold uppercase tracking-widest"
              >
                Group Project Simulation
              </Link>
              <a
                href={INSTITUTION.portals.registration}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center py-3 bg-[#101D35] text-white text-xs font-semibold uppercase tracking-widest"
              >
                Apply Now (Official Portal)
              </a>
            </div>
          </div>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
